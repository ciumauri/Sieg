import type { SocialSituation } from "./socialSituation";
import type { Document } from "./document";

export interface Family {
  id: string;
  responsibleName: string;
  cep: string;
  address: string;
  neighborhood: string;
  members: FamilyMember[];
  socialSituation?: SocialSituation;
  documents: Document[];
  createdAt: Date;
}

export interface FamilyMember {
  id: string;
  name: string;
  birthDate: Date;
  relationship: string;
  phone?: string;
  school?: string;
  grade?: string;
  shift?: "morning" | "afternoon" | "fulltime";
  clinicalFactors?: string[];
  medications?: string[];
  allergies?: string[];
  specialNeeds?: string;
  hobbies?: string[];
  familyId?: string;
  isChild?: boolean;
  observations?: string;
}

export interface Child extends Omit<FamilyMember, "isChild" | "relationship"> {
  isChild: true;
  relationship: "filho" | "filha";
}
