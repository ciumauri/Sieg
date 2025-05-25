export interface PsychologicalNote {
    id: string;
    childId: string;
    content: string;
    author: string;
    createdAt: Date;
  }
  
  export interface PsychologicalReferral {
    id: string;
    childId: string;
    familyId: string;
    referredBy: string;
    referredByName: string;
    referredTo: string;
    referredToName: string;
    reason: string;
    status: "pending" | "accepted" | "in_progress" | "completed" | "canceled";
    observations?: string;
    createdAt: Date;
    updatedAt?: Date;
    completedAt?: Date;
  }
  