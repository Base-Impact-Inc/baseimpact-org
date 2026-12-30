import type { Resource } from './types';

/**
 * Reviewed corrections for the imported third-party set.
 *
 * The bulk imports guessed `group` from keywords, so entries like transitional
 * housing, LIHEAP, family support, and mental-health support groups were
 * landing under food/shelter/gas. These are classification fixes only; the
 * original import and its research notes remain the evidence trail.
 */
export const CLASSIFICATION_FIXES: Record<string, Partial<Resource>> = {
  'cand-findhelp-003': { group: 'health' }, // TOPS weight management
  'cand-findhelp-006': { group: 'health' }, // cancer survivor support
  'cand-findhelp-007': { group: 'health' }, // health & life skills
  'cand-findhelp-008': { group: 'shelter' }, // transitional housing
  'cand-findhelp-009': { group: 'money' }, // benefits outreach
  'cand-findhelp-010': { group: 'education' }, // Head Start
  'cand-findhelp-011': { group: 'crisis' }, // 24-hour hotline
  'cand-findhelp-012': { group: 'money' }, // veteran financial assistance
  'cand-findhelp-013': { group: 'education' }, // safety education
  'cand-findhelp-014': { group: 'family' }, // family support
  'cand-findhelp-015': { group: 'gas' }, // LIHEAP utility assistance
  'cand-findhelp-016': { group: 'money' }, // financial counseling/debt
  'cand-findhelp-017': { group: 'money' }, // pre-purchase housing counseling
  'cand-findhelp-020': { group: 'family' }, // family stability
  'cand-findhelp-022': { group: 'education' }, // child care resource/referral
  'cand-findhelp-023': { group: 'health' }, // Rx outreach
  'cand-findhelp-031': { group: 'mental' }, // Emotions Anonymous
  'cand-findhelp-032': { group: 'crisis' }, // poison control
  'cand-findhelp-036': { group: 'mental' }, // telehealth/online therapy
  'cand-expand-001': { group: 'education' }, // voter registration/education
  'cand-expand-006': { group: 'family' }, // children's wishes
  'cand-expand-007': { group: 'veterans' }, // veteran support network
  'cand-expand-015': { group: 'money' }, // patient aid/financial assistance
  'cand-expand-017': { group: 'mental' }, // spiritual care line
  'cand-expand-018': { group: 'education' }, // poetry groups
  'cand-expand-028': { group: 'mental' }, // Alzheimer's/dementia line
  'cand-expand-029': { group: 'money' }, // ACA enrollment/insurance
};
