"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Package,
  Eye,
  Edit,
  Trash2,
  Search,
  Check,
  X,
  Clock,
  Filter,
  Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  type Donation,
  type DonationStatus,
  DONATION_TYPE_LABELS,
  DONATION_STATUS_LABELS,
} from "@/types/donations";

// Dados de exemplo para doações
const MOCK_DONATIONS: Donation[] = [
  {
    id: "1",
    type: "food_basket",
    items: [
      { id: "item1", name: "Cesta Básica", quantity: 1, unit: "unidade" },
    ],
    recipientType: "registered",
    recipientId: "1",
    recipientName: "Maria Silva",
    donationDate: new Date(2023, 5, 15),
    deliveryDate: new Date(2023, 5, 16),
    status: "delivered",
    observations: "Entrega realizada no endereço cadastrado",
    createdBy: "user1",
    createdAt: new Date(2023, 5, 15),
  },
  {
    id: "2",
    type: "furniture",
    items: [
      { id: "item2", name: "Cama de Solteiro", quantity: 1, unit: "unidade" },
      { id: "item3", name: "Colchão", quantity: 1, unit: "unidade" },
    ],
    recipientType: "registered",
    recipientId: "2",
    recipientName: "João Santos",
    donationDate: new Date(2023, 6, 20),
    status: "pending",
    observations: "Aguardando disponibilidade para entrega",
    createdBy: "user1",
    createdAt: new Date(2023, 6, 20),
  },
  {
    id: "3",
    type: "hygiene",
    items: [
      { id: "item4", name: "Absorventes", quantity: 3, unit: "pacote" },
      { id: "item5", name: "Sabonetes", quantity: 5, unit: "unidade" },
    ],
    recipientType: "unregistered",
    recipientName: "Ana Oliveira",
    recipientDocument: "123.456.789-00",
    recipientContact: "(11) 98765-4321",
    donationDate: new Date(2023, 7, 5),
    deliveryDate: new Date(2023, 7, 5),
    status: "delivered",
    createdBy: "user2",
    createdAt: new Date(2023, 7, 5),
  },
  {
    id: "4",
    type: "clothing",
    items: [
      { id: "item6", name: "Agasalhos", quantity: 10, unit: "unidade" },
      { id: "item7", name: "Cobertores", quantity: 5, unit: "unidade" },
    ],
    recipientType: "unregistered",
    recipientName: "Campanha do Agasalho",
    recipientContact: "campanha@exemplo.com",
    donationDate: new Date(2023, 4, 10),
    status: "canceled",
    observations: "Doação cancelada por duplicidade",
    createdBy: "user1",
    createdAt: new Date(2023, 4, 10),
    updatedAt: new Date(2023, 4, 12),
  },
];

export function DonationList() {
  const [donations, setDonations] = useState<Donation[]>(MOCK_DONATIONS);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [donationToDelete, setDonationToDelete] = useState<string | null>(null);

  // Filtrar doações com base nos critérios
  const filteredDonations = donations.filter((donation) => {
    const matchesSearch =
      donation.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donation.items.some((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesStatus =
      statusFilter === "all" || donation.status === statusFilter;
    const matchesType = typeFilter === "all" || donation.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const handleStatusChange = async (
    donationId: string,
    newStatus: DonationStatus
  ) => {
    // Simulação de atualização de status
    setDonations(
      donations.map((donation) =>
        donation.id === donationId
          ? { ...donation, status: newStatus, updatedAt: new Date() }
          : donation
      )
    );
  };

  const handleDeleteClick = (donationId: string) => {
    setDonationToDelete(donationId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (donationToDelete) {
      // Simulação de exclusão
      setDonations(
        donations.filter((donation) => donation.id !== donationToDelete)
      );
      setDeleteDialogOpen(false);
      setDonationToDelete(null);
    }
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

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por nome ou item..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" title="Filtros avançados">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os status</SelectItem>
              <SelectItem value="pending">Pendente</SelectItem>
              <SelectItem value="delivered">Entregue</SelectItem>
              <SelectItem value="canceled">Cancelada</SelectItem>
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os tipos</SelectItem>
              {Object.entries(DONATION_TYPE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button asChild>
            <Link href="/donations/new">
              <Plus className="mr-2 h-4 w-4" />
              Nova Doação
            </Link>
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tipo</TableHead>
              <TableHead>Destinatário</TableHead>
              <TableHead>Itens</TableHead>
              <TableHead>Data</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDonations.length > 0 ? (
              filteredDonations.map((donation) => (
                <TableRow key={donation.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      <span>{DONATION_TYPE_LABELS[donation.type]}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{donation.recipientName}</p>
                      <p className="text-xs text-muted-foreground">
                        {donation.recipientType === "registered"
                          ? "Família Cadastrada"
                          : "Beneficiário Avulso"}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      {donation.items.slice(0, 2).map((item) => (
                        <p key={item.id} className="text-sm">
                          {item.quantity} {item.unit} - {item.name}
                        </p>
                      ))}
                      {donation.items.length > 2 && (
                        <p className="text-xs text-muted-foreground">
                          + {donation.items.length - 2} itens
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">
                        Registrada:{" "}
                        {format(new Date(donation.donationDate), "dd/MM/yyyy", {
                          locale: ptBR,
                        })}
                      </p>
                      {donation.deliveryDate && (
                        <p className="text-xs text-muted-foreground">
                          Entregue:{" "}
                          {format(
                            new Date(donation.deliveryDate),
                            "dd/MM/yyyy",
                            { locale: ptBR }
                          )}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(donation.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/donations/${donation.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/donations/${donation.id}/edit`}>
                          <Edit className="h-4 w-4" />
                        </Link>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            Status
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusChange(donation.id, "pending")
                            }
                            disabled={donation.status === "pending"}
                          >
                            <Clock className="mr-2 h-4 w-4 text-amber-500" />
                            Marcar como Pendente
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusChange(donation.id, "delivered")
                            }
                            disabled={donation.status === "delivered"}
                          >
                            <Check className="mr-2 h-4 w-4 text-green-500" />
                            Marcar como Entregue
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusChange(donation.id, "canceled")
                            }
                            disabled={donation.status === "canceled"}
                          >
                            <X className="mr-2 h-4 w-4 text-destructive" />
                            Marcar como Cancelada
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteClick(donation.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  Nenhuma doação encontrada.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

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
            <Button variant="destructive" onClick={confirmDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
