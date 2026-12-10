/**
 * Conservative topic -> directory taxonomy mapping for imported records.
 *
 * The directory groups are a help taxonomy ("what does the person need?"),
 * while `category` describes the kind of organization. An imported topic label
 * often names neither, so these rules only fire on strong keywords and fall
 * back to the least misleading bucket.
 */

const RULES = [
  { group: 'crisis', category: 'Charity Free Services', test: /suicide|hot ?line|crisis|domestic violence|sexual violence|988/i },
  { group: 'shelter', category: 'Shelters & Housing', test: /emergency shelter|transitional housing|rapid rehousing|safe housing|housing placement|overnight shelter|cold night/i },
  { group: 'money', category: 'Charity Free Services', test: /rent (payment|assistance|help)|mortgage (payment|assistance|help)|utility (assistance|payment|help)|electric payment|gas payment|water payment|move-in|move in|financial assistance|emergency assistance|benefits assistance|child support|liheap|energy assistance/i },
  { group: 'gas', category: 'Gas & Transportation Assistance', test: /gas card|fuel (assistance|card|help)|transportation assistance|ride (program|to)|transit pass|bus pass|disabled.*ride/i },
  { group: 'food', category: 'Food Banks', test: /food pantry|pantr(y|ies)|food (distribution|assistance|bank)|meal (site|sources|delivery)|grocery|snap|food stamps|wic|baby food/i },
  { group: 'work', category: 'Charity Free Services', test: /job (search|placement|readiness|training)|career (coaching|counseling)|résumé|resume|employment (service|assistance|training)|vocational|apprenticeship|interview/i },
  { group: 'education', category: 'Charity Free Services', test: /head start|early childhood|college|financial aid|federal student aid|tutoring|mentoring|school supplies|educational (institution|program)|adult education|esl/i },
  { group: 'technology', category: 'Charity Free Services', test: /internet (assist|discount)|lifeline|assurance wireless|device (program|access)|computer (access|lending)|digital literacy|tech (help|support)|hotspot/i },
  { group: 'legal', category: 'Charity Free Services', test: /legal aid|legal (assistance|help|counsel)|attorney|law (help|clinic)|tenant (rights|law)|public records/i },
  { group: 'health', category: 'Charity Free Services', test: /primary care|dental|health (care|insurance|clinic)|medical|mental (health|illness)|counseling|therap|substance|detox|hiv|std|immunization|medicaid|medicare|prescription|vision|blind|disability (services|support)|developmental disability/i },
  { group: 'basics', category: 'Charity Free Services', test: /clothing|identification|id card|basic (needs|needs assistance)|showers?|hygiene|toilets?|furniture|household goods|unconditional love/i },
];

export function classify(topicText, extraText = '') {
  const text = `${topicText || ''} ${extraText || ''}`.trim();
  for (const rule of RULES) {
    if (rule.test.test(text)) return { group: rule.group, category: rule.category };
  }
  return { group: 'basics', category: 'Charity Free Services' };
}