import type { HelpGroup, Resource } from './types';

/**
 * Browse labels and the 211 / InformUSA-aligned category each group maps to.
 *
 * 211 uses the InformUSA Taxonomy of Human Services (ten general categories,
 * about 1,800 service terms). We keep a small set of browse groups, but every
 * group is mapped to the national category so the directory can be compared
 * with 211 Brevard's search and future bulk exports.
 */
export const HELP_GROUP_LABELS: Record<HelpGroup, string> = {
  food: 'Food',
  shelter: 'Shelter & Housing',
  health: 'Health',
  money: 'Money & Benefits',
  gas: 'Gas & Transportation',
  basics: 'Basics',
  crisis: 'Crisis & Emergency',
  technology: 'Technology & Digital Access',
  education: 'Education',
  work: 'Work & Jobs',
  legal: 'Legal Aid',
  family: 'Family & Children',
  mental: 'Mental Health',
  veterans: 'Veterans',
};

export const HELP_GROUP_211: Record<HelpGroup, string> = {
  food: 'Food Assistance',
  shelter: 'Housing & Shelter',
  health: 'Health Services / Behavioral Health',
  money: 'Basic Needs & Financial',
  gas: 'Transportation / Utilities',
  basics: 'Basic Needs & Financial',
  crisis: 'Crisis & Emergency',
  technology: 'Digital Access / Community Information',
  education: 'Education / Childcare & Employment',
  work: 'Employment',
  legal: 'Legal',
  family: 'Children & Family / Family Services',
  mental: 'Mental Health & Substance Abuse',
  veterans: 'Veterans Services',
};

export const SERVICE_TERMS_BY_GROUP: Record<HelpGroup, string[]> = {
  food: ['Food assistance', 'Food pantry', 'SNAP/WIC application help'],
  shelter: ['Emergency shelter', 'Transitional housing', 'Housing counseling'],
  health: ['Primary care', 'Dental', 'Prescription help', 'Care navigation'],
  money: ['Benefits application', 'Financial counseling', 'Emergency assistance'],
  gas: ['Transportation assistance', 'Gas/utility help', 'Rides'],
  basics: ['Basic needs', 'Hygiene/hygiene supplies', 'Clothing'],
  crisis: ['Crisis hotline', 'Disaster response', 'Suicide/crisis line'],
  technology: ['Digital access', 'Device/internet help', 'Digital skills'],
  education: ['Tutoring', 'Early childhood', 'Life skills'],
  work: ['Job search', 'Employment training', 'Career counseling'],
  legal: ['Legal aid', 'Benefits/immigration legal help'],
  family: ['Family support', 'Childcare/referral', 'Respite'],
  mental: ['Counseling', 'Support groups', 'Crisis/mental health'],
  veterans: ['Veteran benefits', 'Veteran employment', 'Veteran support'],
};

export function serviceTerms(resource: Resource): string[] {
  return SERVICE_TERMS_BY_GROUP[resource.group] ?? [resource.category];
}

export function taxonomy211(resource: Resource): string {
  return HELP_GROUP_211[resource.group] ?? resource.category;
}
