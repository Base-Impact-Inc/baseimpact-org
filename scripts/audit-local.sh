#!/usr/bin/env bash
# Run the static preflight locally in the same pinned image the runner uses.
set -euo pipefail
cd "$(dirname "$0")/.."
IMAGE=ghcr.io/catthehacker/ubuntu@sha256:f46a11de5ba0ec7293a30b47ca395c5ff7b9099e8b13c6f999547b664d786d75
exec docker run --rm -v "$PWD:/workspace" -w /workspace "$IMAGE" bash scripts/preflight.sh
