import { DonationDetails } from "@/components/donations/donation-details";

interface DonationPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DonationPage({ params }: DonationPageProps) {
  const { id } = await params;

  return (
    <div className="container py-6">
      <DonationDetails donationId={id} />
    </div>
  );
}
