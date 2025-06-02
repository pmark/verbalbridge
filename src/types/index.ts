
import type { CommunicationStyle, IssueType, PreferredChannel } from "@/lib/constants";

export interface UserCredentials {
  email: string;
  password?: string; // Password might not be needed for Google Sign-In display
}

export interface UserSignupCredentials extends UserCredentials {
  password_confirmation?: string; // Example if you add password confirmation
}

// Represents the user profile stored in Firestore
export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null; // If you store it from Google Sign-In
  isPremium: boolean;
  createdAt?: string; // ISO date string
  // You can add more app-specific user preferences here
}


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
