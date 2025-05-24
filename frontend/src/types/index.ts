export type UserRole = "admin" | "social_worker" | "psychologist"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: Date
}

export interface Family {
  id: string
  responsibleName: string
  cep: string
  address: string
  neighborhood: string
  members: FamilyMember[]
  socialSituation?: SocialSituation
  documents: Document[]
  createdAt: Date
}

export interface FamilyMember {
  id: string
  name: string
  birthDate: Date
  relationship: string
  phone?: string
  school?: string
  grade?: string
  shift?: "morning" | "afternoon" | "fulltime"
  clinicalFactors?: string[]
  medications?: string[]
  allergies?: string[]
  specialNeeds?: string
  hobbies?: string[]
  familyId?: string
  isChild?: boolean
  observations?: string
}

export interface SocialSituation {
  id: string
  familyId: string
  benefits: string[]
  housingType: string
  housingCondition?: "good" | "regular" | "poor"
  income?: {
    amount: number
    source: string[]
  }
  crasRegistration: boolean
  crasRegistrationDate?: Date
  hasWater: boolean
  hasElectricity: boolean
  hasSewage: boolean
  hasGarbage: boolean
  familyComposition?: string
  vulnerabilities?: string[]
  observations: string
  createdAt: Date
  updatedAt?: Date
  createdBy: string
}

export interface Document {
  id: string
  familyId: string
  memberId?: string
  type: string
  category: "identification" | "income" | "residence" | "education" | "health" | "other"
  fileName: string
  fileSize: number
  fileType: string
  fileUrl?: string
  status: "pending" | "approved" | "rejected"
  comments?: string
  uploadedAt: Date
  updatedAt?: Date
  uploadedBy: string
  reviewedBy?: string
}

export interface SocialNote {
  id: string
  familyId: string
  type: "home_visit" | "office_meeting" | "phone_call" | "referral" | "follow_up" | "emergency" | "other"
  title: string
  content: string
  participants?: string[]
  referrals?: {
    service: string
    reason: string
    date: Date
  }[]
  nextSteps?: string
  attachments?: string[]
  author: string
  authorName?: string
  createdAt: Date
  updatedAt?: Date
}

export interface PsychologicalNote {
  id: string
  childId: string
  content: string
  author: string
  createdAt: Date
}

export interface PsychologicalReferral {
  id: string
  childId: string
  familyId: string
  referredBy: string // ID do assistente social
  referredByName: string // Nome do assistente social
  referredTo: string // ID do psicólogo
  referredToName: string // Nome do psicólogo
  reason: string
  status: "pending" | "accepted" | "in_progress" | "completed" | "canceled"
  observations?: string
  createdAt: Date
  updatedAt?: Date
  completedAt?: Date
}
