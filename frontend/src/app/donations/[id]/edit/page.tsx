import { DonationForm } from "@/components/donations/donation-form";

interface EditDonationPageProps {
  params: {
    id: string;
  };
}

export default function EditDonationPage({ params }: EditDonationPageProps) {
  return (
    <div className="container py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Editar Doação</h1>
        <p className="text-muted-foreground">
          Atualize as informações da doação
        </p>
      </div>
      <DonationForm
        isEditing={true}
        initialData={{
          id: params.id,
          type: "food_basket",
          items: [],
          recipientType: "registered",
          recipientName: "",
          donationDate: new Date(),
          status: "pending",
          createdBy: "",
          createdAt: new Date(),
        }}
      />
    </div>
  );
}
