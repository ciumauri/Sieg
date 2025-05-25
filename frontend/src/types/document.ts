export interface Document {
    id: string;
    familyId: string;
    memberId?: string;
    type: string;
    category:
      | "identification"
      | "income"
      | "residence"
      | "education"
      | "health"
      | "other";
    fileName: string;
    fileSize: number;
    fileType: string;
    fileUrl?: string;
    status: "pending" | "approved" | "rejected";
    comments?: string;
    uploadedAt: Date;
    updatedAt?: Date;
    uploadedBy: string;
    reviewedBy?: string;
  }
  