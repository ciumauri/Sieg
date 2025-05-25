import { DonationForm } from "@/components/donations/donation-form";

export default async function EditDonationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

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
          id,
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
