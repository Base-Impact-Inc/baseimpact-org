/**
 * Every listing, grouped by the county it serves.
 *
 * Entries live in one file per county so that adding a state, or reviewing Brevard
 * without reading Volusia, does not mean opening a single 1,500-line array.
 */

import type { Resource } from '../types';
// Re-exported as well as imported: the validator checks the per-county split adds up
// to ALL_RESOURCES, and tooling otherwise has to reach past this barrel to see them.
export { BREVARD_RESOURCES } from './brevard';
export { VOLUSIA_RESOURCES } from './volusia';
export { ORANGE_RESOURCES } from './orange';
export { STATEWIDE_RESOURCES } from './statewide';
export { IMPORT_FINDHELP_EXPANDED } from './import-findhelp-expanded';
export { IMPORT_SERVICES_EXPANDED } from './import-services-expanded';
export { IMPORT_211_BREVARD } from './import-211brevard';

import { BREVARD_RESOURCES } from './brevard';
import { VOLUSIA_RESOURCES } from './volusia';
import { ORANGE_RESOURCES } from './orange';
import { STATEWIDE_RESOURCES } from './statewide';
import { IMPORT_FINDHELP_EXPANDED } from './import-findhelp-expanded';
import { IMPORT_SERVICES_EXPANDED } from './import-services-expanded';
import { IMPORT_211_BREVARD } from './import-211brevard';
import { RESEARCH_ADDITIONS, RESEARCH_OVERRIDES } from './research-overrides';
import { CLASSIFICATION_FIXES } from '../classification-fixes';

const THIRD_PARTY_CATEGORY: Record<Resource['group'], Resource['category']> = {
  food: 'Food Banks',
  shelter: 'Shelters & Housing',
  health: 'Charity Free Services',
  money: 'Charity Free Services',
  gas: 'Gas & Transportation Assistance',
  basics: 'Showers & Hygiene',
  crisis: 'Charity Free Services',
  technology: 'Charity Free Services',
  education: 'Charity Free Services',
  work: 'Charity Free Services',
  legal: 'Charity Free Services',
  family: 'Charity Free Services',
  mental: 'Charity Free Services',
  veterans: 'Charity Free Services',
};

// Third-party imports carry a coarse category from the source site. Keep the
// reviewed group/category fix, then put every imported listing on the same
// category vocabulary so cards and exports stay comparable across
// findhelp.org and 211brevard.org. Service terms are derived at display time
// from the group, so a listing never claims services its source did not list.
function normalizeThirdParty(resource: Resource): Resource {
  if (!/^(cand-|import-)/i.test(resource.id)) return resource;
  return {
    ...resource,
    category: THIRD_PARTY_CATEGORY[resource.group] ?? resource.category,
  };
}

const BASE_RESOURCES: Resource[] = [
  ...BREVARD_RESOURCES,
  ...VOLUSIA_RESOURCES,
  ...ORANGE_RESOURCES,
  ...STATEWIDE_RESOURCES,
  ...IMPORT_FINDHELP_EXPANDED,
  ...IMPORT_SERVICES_EXPANDED,
  ...IMPORT_211_BREVARD,
];

// Reviewed corrections and notes override the bulk import. Keeping them in
// one file makes the classification fixes auditable without editing 40 entries
// scattered through the generated import files.
export const ALL_RESOURCES: Resource[] = [
  ...BASE_RESOURCES.map((resource) => {
    const override = CLASSIFICATION_FIXES[resource.id] ?? RESEARCH_OVERRIDES[resource.id];
    return normalizeThirdParty(override ? { ...resource, ...override } : resource);
  }),
  ...RESEARCH_ADDITIONS,
];
