#!/usr/bin/env python3
"""Check every listing URL in D1 and write a CSV audit.

Usage: python3 scripts/audit-resource-links.py [output.csv] [--local]

Classification is based on the actual HTTP response: ok (2xx), redirect (3xx),
blocked (403/429 or bot wall), broken (404/410), server (5xx), cert (TLS
certificate hostname/CN mismatch — check the host, not reachability), error
(network). A 403 is NOT treated as broken: many providers block datacenter
agents but the same link opens for a visitor in a browser. If the local DNS
resolver fails but public DNS resolves the host, the fetch retries on the
public IP while keeping the hostname for SNI/certificate verification.

HEAD is tried first. Some hosts misreport HEAD (404/5xx) while serving GET, so
those statuses fall back to GET before being called broken. A 200 that lands on
a /404 path is also treated as a broken soft-404. Use --local to read the local
D1 snapshot instead of production (remote).
"""
import csv
import json
import os
import re
import socket
import ssl
import subprocess
import sys
import argparse
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'docs', 'resource-link-audit.csv')
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'

_DIG_CACHE = {}
_SOCKET_CREATE = socket.create_connection


def _public_ipv4(host):
    """Resolve host through public DNS (1.1.1.1, then 8.8.8.8).

    Some sandboxes/resolvers return NXDOMAIN or temporary failures for domains
    that public DNS resolves. Used only as a fallback when the local resolver
    fails, so the audit does not report a reachable link as broken.
    """
    if host in _DIG_CACHE:
        return _DIG_CACHE[host]
    ips = []
    for server in ('1.1.1.1', '8.8.8.8'):
        try:
            out = subprocess.run(['dig', '+short', f'@{server}', host, 'A'],
                                 capture_output=True, text=True, timeout=5).stdout
            ips = [ln.strip() for ln in out.splitlines()
                   if re.fullmatch(r'\d{1,3}(\.\d{1,3}){3}', ln.strip())]
            if ips:
                break
        except Exception:
            continue
    _DIG_CACHE[host] = ips[0] if ips else None
    return _DIG_CACHE[host]


def _create_connection_public_dns(address, *args, **kwargs):
    """http.client connects to (host, port); retry on a public DNS IP on NXDOMAIN.

    TLS still uses the original hostname for SNI and certificate verification,
    because http.client passes host (not the IP) to wrap_socket.
    """
    try:
        return _SOCKET_CREATE(address, *args, **kwargs)
    except OSError as exc:
        host = address[0] if isinstance(address, tuple) else address
        if isinstance(host, str):
            ip = _public_ipv4(host)
            if ip:
                port = address[1] if isinstance(address, tuple) else kwargs.get('port', 80)
                return _SOCKET_CREATE((ip, port), *args, **kwargs)
        raise


socket.create_connection = _create_connection_public_dns


def _dns_failure(exc):
    reason = getattr(exc, 'reason', exc)
    text = str(reason).lower()
    return isinstance(reason, socket.gaierror) or (
        'name or service not known' in text or 'temporary failure in name resolution' in text)


def _fetch(method, url):
    req = urllib.request.Request(url, method=method, headers={'User-Agent': UA, 'Accept': '*/*'})
    with urllib.request.urlopen(req, timeout=9) as r:
        return r.status, r.url


def fetch_rows(local=False):
    env = dict(os.environ)
    node_bin = '/home/ubuntu/.hermes/tools/node-26.12.1-linux-x64/bin'
    if not os.path.isdir(node_bin):
        node_bin = '/home/eric/.hermes/tools/node-26.12.1-linux-x64/bin'
    env['PATH'] = node_bin + ':' + env.get('PATH', '')
    target = '--local' if local else '--remote'
    cmd = [
        'npx', 'wrangler', 'd1', 'execute', 'baseimpact-verify', target, '--json',
        '--command', 'SELECT id,name,website,service_url,source_url FROM resources ORDER BY id',
    ]
    raw = subprocess.run(cmd, cwd=ROOT, env=env, capture_output=True, text=True, timeout=180).stdout
    data = json.loads(raw)
    return [r for block in data for r in block.get('results', [])]


def _classify_get(url, note):
    try:
        status, effective = _fetch('GET', url)
    except urllib.error.HTTPError as e:
        if e.code in (403, 429):
            return e.code, url, 'blocked', note, ''
        if e.code in (404, 410):
            return e.code, url, 'broken', note, ''
        if 300 <= e.code < 400:
            return e.code, e.headers.get('Location', ''), 'redirect', note, ''
        if 500 <= e.code < 600:
            return e.code, url, 'server', note, ''
        return e.code, url, 'other-http', note, ''
    except urllib.error.URLError as e:
        reason = getattr(e, 'reason', e)
        if isinstance(reason, ssl.SSLCertVerificationError):
            return '', url, 'cert', str(reason)[:120], note
        if _dns_failure(e):
            return '', url, 'error', str(reason)[:120], note + ' (DNS)'
        return '', url, 'error', str(reason)[:120], note
    except ssl.SSLCertVerificationError as e:
        return '', url, 'cert', str(e)[:120], note
    except Exception as e:
        return '', url, 'error', str(e)[:120], note
    # Soft-404: the server returns 200 but lands on a /404 path.
    if status == 200 and re.search(r'/404/?$', effective or '', re.I):
        return status, effective, 'broken', 'soft-404 redirect', note
    if 300 <= status < 400:
        return status, effective, 'redirect', note, ''
    if 500 <= status < 600:
        return status, effective, 'server', note, ''
    return status, effective, 'ok' if status < 400 else 'other-http', note, ''


def classify(url):
    if not url or not isinstance(url, str):
        return '', '', 'missing', '', ''
    try:
        status, effective = _fetch('HEAD', url)
    except urllib.error.HTTPError as e:
        # Some hosts reject HEAD or report 404 for HEAD while serving GET.
        if e.code in (404, 410) or 500 <= e.code < 600:
            return _classify_get(url, 'GET fallback')
        if e.code in (403, 429):
            return e.code, url, 'blocked', e.reason, ''
        if 300 <= e.code < 400:
            return e.code, e.headers.get('Location', ''), 'redirect', '', ''
        return e.code, url, 'other-http', e.reason, ''
    except Exception:
        # Some hosts reject HEAD entirely; retry once with GET.
        return _classify_get(url, 'GET fallback')

    if status in (404, 410) or 500 <= status < 600:
        return _classify_get(url, 'GET fallback')
    if status == 200 and re.search(r'/404/?$', effective or '', re.I):
        return status, effective, 'broken', 'soft-404 redirect', ''
    if 300 <= status < 400:
        return status, effective, 'redirect', '', ''
    if 500 <= status < 600:
        return status, effective, 'server', '', ''
    return status, effective, 'ok' if status < 400 else 'other-http', '', ''


def main():
    parser = argparse.ArgumentParser(description='Audit every listing URL in D1 and write a CSV report.')
    parser.add_argument('--local', action='store_true',
                        help='read the local D1 snapshot instead of production (remote)')
    parser.add_argument('out', nargs='?', default=None,
                        help='output CSV path (default: docs/resource-link-audit.csv)')
    args = parser.parse_args()
    out = args.out or os.path.join(ROOT, 'docs', 'resource-link-audit.csv')
    global OUT
    OUT = out

    rows = fetch_rows(local=args.local)
    print('TARGET', 'local D1' if args.local else 'production D1 (remote)', flush=True)
    tasks = []
    for r in rows:
        for field in ('website', 'service_url', 'source_url'):
            url = (r.get(field) or '').strip()
            if url:
                tasks.append((r['id'], r['name'], field, url))
    # Dedupe identical URLs so shared provider pages are fetched once.
    unique = {}
    for t in tasks:
        unique.setdefault(t[3], t)
    print(f'{len(rows)} rows, {len(tasks)} URL slots, {len(unique)} unique URLs', flush=True)

    results = {}
    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = {pool.submit(classify, u): u for u in unique}
        for i, fut in enumerate(as_completed(futures), 1):
            u = futures[fut]
            try:
                results[u] = fut.result()
            except Exception as e:
                results[u] = ('', u, 'error', str(e)[:120], '')
            if i % 50 == 0:
                print(f'checked {i}/{len(unique)}', flush=True)

    counts = {}
    with open(OUT, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        w.writerow(['id', 'name', 'field', 'url', 'status', 'effective_url', 'classification', 'detail', 'detail2'])
        for rid, name, field, url in tasks:
            status, effective, kind, d1, d2 = results.get(url, ('', '', 'error', '', ''))
            counts[kind] = counts.get(kind, 0) + 1
            w.writerow([rid, name, field, url, status, effective, kind, d1, d2])
    print('COUNTS', json.dumps(counts, sort_keys=True), flush=True)
    print('WROTE', OUT, flush=True)


if __name__ == '__main__':
    main()
