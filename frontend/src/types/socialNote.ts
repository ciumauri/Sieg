export interface SocialNote {
    id: string;
    familyId: string;
    type:
      | "home_visit"
      | "office_meeting"
      | "phone_call"
      | "referral"
      | "follow_up"
      | "emergency"
      | "other";
    title: string;
    content: string;
    participants?: string[];
    referrals?: {
      service: string;
      reason: string;
      date: Date;
    }[];
    nextSteps?: string;
    attachments?: string[];
    author: string;
    authorName?: string;
    createdAt: Date;
    updatedAt?: Date;
  }
  