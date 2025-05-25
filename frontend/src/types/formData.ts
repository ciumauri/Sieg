import type { FamilyMember } from "@/types/family";
import type { SocialSituation } from "@/types/socialSituation";

interface FormDocument {
  id: string;
  type: string;
  file: File | null;
  fileName: string;
  status: "pending" | "approved" | "rejected";
}

export interface FormData {
  responsible: {
    name: string;
    cpf: string;
    phone: string;
    address: string;
  };
  family: {
    familyName: string;
    cep: string;
    address: string;
    neighborhood: string;
    members: FamilyMember[];
  };
  socialSituation: Omit<
    SocialSituation,
    "id" | "familyId" | "createdAt" | "createdBy" | "updatedAt"
  >;
  documents: {
    documents: FormDocument[];
  };
}
