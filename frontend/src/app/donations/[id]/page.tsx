import { DonationDetails } from "@/components/donations/donation-details"

interface DonationPageProps {
  params: {
    id: string
  }
}

export default function DonationPage({ params }: DonationPageProps) {
  return (
    <div className="container py-6">
      <DonationDetails donationId={params.id} />
    </div>
  )
}
