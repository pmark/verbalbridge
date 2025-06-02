export const APP_NAME = "Verbal Bridge";

export const ISSUE_TYPES = [
  "Household Chores",
  "Finances",
  "Quality Time",
  "Parenting",
  "Intimacy",
  "Communication Styles",
  "Future Plans",
  "Work/Life Balance",
  "Personal Habits",
  "External Stressors",
  "Boundaries",
  "Appreciation & Affection",
  "Conflict Resolution",
  "Other",
] as const;

export const COMMUNICATION_STYLES = [
  "Direct and Clear",
  "Indirect and Subtle",
  "Analytical and Logical",
  "Empathetic and Supportive",
  "Collaborative and Solution-Oriented",
  "Expressive and Emotional",
  "Reserved and Reflective",
  "Assertive",
  "Passive",
  "Aggressive", // To identify and avoid
  "Passive-Aggressive", // To identify and avoid
] as const;

export const PREFERRED_CHANNELS = [
  "In-Person Conversation",
  "Text Message",
  "Phone Call",
  "Video Call",
  "Email",
  "Written Note",
] as const;

export type IssueType = typeof ISSUE_TYPES[number];
export type CommunicationStyle = typeof COMMUNICATION_STYLES[number];
export type PreferredChannel = typeof PREFERRED_CHANNELS[number];
