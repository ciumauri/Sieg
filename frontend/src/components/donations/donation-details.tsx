"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useToast } from "@/hooks/use-toast";
import {
  Package,
  Calendar,
  User,
  Phone,
  FileText,
  Edit,
  Trash2,
  ArrowLeft,
  Check,
  X,
  Clock,
  Printer,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  type Donation,
  type DonationStatus,
  DONATION_TYPE_LABELS,
  DONATION_STATUS_LABELS,
  RECIPIENT_TYPE_LABELS,
} from "@/types/donations";

interface DonationDetailsProps {
  donationId: string;
}

// Dados de exemplo para uma doação específica
const MOCK_DONATION: Donation = {
  id: "1",
  type: "food_basket",
  items: [
    { id: "item1", name: "Arroz 5kg", quantity: 1, unit: "pacote" },
    { id: "item2", name: "Feijão 1kg", quantity: 2, unit: "pacote" },
    { id: "item3", name: "Óleo de soja", quantity: 1, unit: "garrafa" },
    { id: "item4", name: "Macarrão", quantity: 2, unit: "pacote" },
    { id: "item5", name: "Açúcar", quantity: 1, unit: "kg" },
    { id: "item6", name: "Café", quantity: 1, unit: "pacote" },
  ],
  recipientType: "registered",
  recipientId: "1",
  recipientName: "Maria Silva",
  donationDate: new Date(2023, 5, 15),
  deliveryDate: new Date(2023, 5, 16),
  status: "delivered",
  observations:
    "Entrega realizada no endereço cadastrado. Família com 4 membros, incluindo 2 crianças em idade escolar.",
  createdBy: "user1",
  createdAt: new Date(2023, 5, 15),
};

export function DonationDetails({ donationId }: DonationDetailsProps) {
  const router = useRouter();
  const [donation, setDonation] = useState<Donation>(MOCK_DONATION);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const { toast } = useToast();

  // Simulação de carregamento de dados
  // useEffect(() => {
  //   const fetchDonation = async () => {
  //     // Aqui seria a chamada para a API
  //     setDonation(MOCK_DONATION)
  //   }
  //   fetchDonation()
  // }, [donationId])

  const handleStatusChange = async (newStatus: DonationStatus) => {
    // Simulação de atualização de status
    setDonation({ ...donation, status: newStatus, updatedAt: new Date() });
    toast({
      title: "Doação atualizada",
      description: "O status da doação foi atualizado com sucesso.",
    });
  };

  const handleDelete = async () => {
    // Simulação de exclusão
    setDeleteDialogOpen(false);
    toast({
      title: "Doação excluída",
      description: "A doação foi removida permanentemente.",
    });
    router.push("/donations");
  };

  const handlePrint = () => {
    toast({
      title: "Preparando impressão",
      description: "O documento será aberto em uma nova janela.",
    });
    // Aqui seria implementada a lógica de impressão
  };

  const getStatusBadge = (status: DonationStatus) => {
    switch (status) {
      case "delivered":
        return (
          <Badge variant="default" className="bg-green-500">
            <Check className="mr-1 h-3 w-3" /> {DONATION_STATUS_LABELS[status]}
          </Badge>
        );
      case "pending":
        return (
          <Badge variant="outline" className="border-amber-500 text-amber-500">
            <Clock className="mr-1 h-3 w-3" /> {DONATION_STATUS_LABELS[status]}
          </Badge>
        );
      case "canceled":
        return (
          <Badge variant="destructive">
            <X className="mr-1 h-3 w-3" /> {DONATION_STATUS_LABELS[status]}
          </Badge>
        );
      default:
        return <Badge>{DONATION_STATUS_LABELS[status]}</Badge>;
    }
  };

  if (!donation) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" asChild>
            <Link href="/donations">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Detalhes da Doação</h1>
          {getStatusBadge(donation.status)}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Imprimir
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Status</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => handleStatusChange("pending")}
                disabled={donation.status === "pending"}
              >
                <Clock className="mr-2 h-4 w-4 text-amber-500" />
                Marcar como Pendente
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleStatusChange("delivered")}
                disabled={donation.status === "delivered"}
              >
                <Check className="mr-2 h-4 w-4 text-green-500" />
                Marcar como Entregue
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleStatusChange("canceled")}
                disabled={donation.status === "canceled"}
              >
                <X className="mr-2 h-4 w-4 text-destructive" />
                Marcar como Cancelada
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" asChild>
            <Link href={`/donations/${donationId}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Editar
            </Link>
          </Button>
          <Button
            variant="destructive"
            onClick={() => setDeleteDialogOpen(true)}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Excluir
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Informações da Doação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Tipo de Doação
                </p>
                <p>{DONATION_TYPE_LABELS[donation.type]}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Status
                </p>
                <p>{getStatusBadge(donation.status)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Data de Registro
                </p>
                <p>
                  {format(
                    new Date(donation.donationDate),
                    "dd 'de' MMMM 'de' yyyy",
                    { locale: ptBR }
                  )}
                </p>
              </div>
              {donation.deliveryDate && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Data de Entrega
                  </p>
                  <p>
                    {format(
                      new Date(donation.deliveryDate),
                      "dd 'de' MMMM 'de' yyyy",
                      { locale: ptBR }
                    )}
                  </p>
                </div>
              )}
            </div>

            {donation.observations && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Observações
                </p>
                <p className="text-sm">{donation.observations}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Destinatário
            </CardTitle>
            <CardDescription>
              {RECIPIENT_TYPE_LABELS[donation.recipientType]}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Nome</p>
              <p>{donation.recipientName}</p>
            </div>

            {donation.recipientType === "registered" &&
              donation.recipientId && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    ID da Família
                  </p>
                  <p className="flex items-center gap-2">
                    {donation.recipientId}
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0"
                      asChild
                    >
                      <Link href={`/families/${donation.recipientId}`}>
                        Ver Família
                      </Link>
                    </Button>
                  </p>
                </div>
              )}

            {donation.recipientType === "unregistered" && (
              <>
                {donation.recipientDocument && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Documento
                    </p>
                    <p>{donation.recipientDocument}</p>
                  </div>
                )}
                {donation.recipientContact && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Contato
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {donation.recipientContact}
                    </p>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Itens Doados
          </CardTitle>
          <CardDescription>
            {donation.items.length}{" "}
            {donation.items.length === 1 ? "item" : "itens"} nesta doação
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-md divide-y">
            {donation.items.map((item) => (
              <div
                key={item.id}
                className="p-3 grid grid-cols-1 sm:grid-cols-4 gap-2"
              >
                <div className="sm:col-span-2">
                  <p className="font-medium">{item.name}</p>
                  {item.observations && (
                    <p className="text-sm text-muted-foreground">
                      {item.observations}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Quantidade
                  </p>
                  <p>
                    {item.quantity} {item.unit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Histórico
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-2">
              <div className="h-2 w-2 mt-2 rounded-full bg-green-500" />
              <div>
                <p className="font-medium">Doação registrada</p>
                <p className="text-sm text-muted-foreground">
                  {format(
                    new Date(donation.createdAt),
                    "dd 'de' MMMM 'de' yyyy 'às' HH:mm",
                    { locale: ptBR }
                  )}
                </p>
              </div>
            </div>

            {donation.deliveryDate && (
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 mt-2 rounded-full bg-green-500" />
                <div>
                  <p className="font-medium">Doação entregue</p>
                  <p className="text-sm text-muted-foreground">
                    {format(
                      new Date(donation.deliveryDate),
                      "dd 'de' MMMM 'de' yyyy",
                      { locale: ptBR }
                    )}
                  </p>
                </div>
              </div>
            )}

            {donation.updatedAt && (
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 mt-2 rounded-full bg-blue-500" />
                <div>
                  <p className="font-medium">Doação atualizada</p>
                  <p className="text-sm text-muted-foreground">
                    {format(
                      new Date(donation.updatedAt),
                      "dd 'de' MMMM 'de' yyyy 'às' HH:mm",
                      { locale: ptBR }
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">
            Criado por: Administrador
          </p>
        </CardFooter>
      </Card>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir esta doação? Esta ação não pode ser
              desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
