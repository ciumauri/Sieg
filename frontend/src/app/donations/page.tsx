import { DonationList } from "@/components/donations/donation-list"

export default function DonationsPage() {
  return (
    <div className="container py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gerenciamento de Doações</h1>
        <p className="text-muted-foreground">
          Registre e acompanhe doações para famílias cadastradas e beneficiários avulsos
        </p>
      </div>
      <DonationList />
    </div>
  )
}
