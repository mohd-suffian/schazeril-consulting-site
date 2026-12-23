// "I'm interested in" options on the contact form. Values are stored on inquiries, so keep them stable;
// labels follow the offer names from SC's 20 Dec 2026 feedback. Shared by the form and the alert email.
export const INTEREST_OPTIONS = [
  ['General', 'A general conversation'],
  ['OED', 'Organizational Effectiveness Diagnosis (OED)'],
  ['Dialogue', 'Conversation & Executive Dialogue'],
  ['Transform', 'Enterprise Transformation Orchestration'],
  ['Advisory', 'Executive Advisory'],
  ['Program', 'A capability program'],
] as const

export const interestLabel = (value?: string | null): string =>
  INTEREST_OPTIONS.find(([v]) => v === value)?.[1] ?? INTEREST_OPTIONS[0][1]
