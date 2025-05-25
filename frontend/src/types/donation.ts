export type DonationStatus = "pending" | "delivered" | "canceled"
export type RecipientType = "registered" | "unregistered"
export type DonationType =
  | "food_basket"
  | "clothing"
  | "furniture"
  | "hygiene"
  | "school_supplies"
  | "medicine"
  | "other"

export interface DonationItem {
  id: string
  name: string
  quantity: number
  unit?: string
  observations?: string
}

export interface Donation {
  id: string
  type: DonationType
  items: DonationItem[]
  recipientType: RecipientType
  recipientId?: string // ID da família se for cadastrada
  recipientName: string
  recipientDocument?: string // CPF ou outro documento para doações avulsas
  recipientContact?: string // Telefone ou email para doações avulsas
  donationDate: Date
  deliveryDate?: Date
  status: DonationStatus
  observations?: string
  createdBy: string
  createdAt: Date
  updatedAt?: Date
}

export const DONATION_TYPE_LABELS: Record<DonationType, string> = {
  food_basket: "Cesta Básica",
  clothing: "Vestuário",
  furniture: "Móveis",
  hygiene: "Produtos de Higiene",
  school_supplies: "Material Escolar",
  medicine: "Medicamentos",
  other: "Outros",
}

export const DONATION_STATUS_LABELS: Record<DonationStatus, string> = {
  pending: "Pendente",
  delivered: "Entregue",
  canceled: "Cancelada",
}

export const RECIPIENT_TYPE_LABELS: Record<RecipientType, string> = {
  registered: "Família Cadastrada",
  unregistered: "Beneficiário Avulso",
}
