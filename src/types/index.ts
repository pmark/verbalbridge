import type { CommunicationStyle, IssueType, PreferredChannel } from "@/lib/constants";

export interface CommunicationPreferencesData {
  style: CommunicationStyle | "";
  topicsOfInterest: string; // Stored as comma-separated string, parsed by AI or component
  sensitivities: string;    // Stored as comma-separated string, parsed by AI or component
}

export interface ProfileData extends CommunicationPreferencesData {
  name: string;
  preferredChannel: PreferredChannel | ""; 
}

export interface UserProfileData extends ProfileData {}

export interface PartnerProfileData extends CommunicationPreferencesData {
  name: string;
}


export interface IncidentData {
  id: string;
  date: string; // ISO string
  description: string;
  issueType: IssueType | "";
  userResponse: string;
  partnerResponse?: string;
  outcome: string;
  learnings?: string;
}
