export interface SocialSituation {
    id: string;
    familyId: string;
    benefits: string[];
    housingType: string;
    housingCondition?: "good" | "regular" | "poor";
    income?: {
      amount: number;
      source: string[];
    };
    crasRegistration: boolean;
    crasRegistrationDate?: Date;
    hasWater: boolean;
    hasElectricity: boolean;
    hasSewage: boolean;
    hasGarbage: boolean;
    familyComposition?: string;
    vulnerabilities?: string[];
    observations: string;
    createdAt: Date;
    updatedAt?: Date;
    createdBy: string;
  }
  