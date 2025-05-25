import { DonationForm } from "@/components/donations/donation-form"

export default function NewDonationPage() {
  return (
    <div className="container py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Nova Doação</h1>
        <p className="text-muted-foreground">
          Registre uma nova doação para uma família cadastrada ou beneficiário avulso
        </p>
      </div>
      <DonationForm />
    </div>
  )
}
