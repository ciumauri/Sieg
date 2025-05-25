"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { v4 as uuidv4 } from "uuid";
import { Plus, Trash2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DatePicker } from "@/components/ui/date-picker";

import {
  type Donation,
  type DonationItem,
  type DonationType,
  type RecipientType,
  DONATION_TYPE_LABELS,
  RECIPIENT_TYPE_LABELS,
} from "@/types/donations";
import type { Family } from "@/types";

// Mock de famílias para seleção
const MOCK_FAMILIES: Family[] = [
  {
    id: "1",
    responsibleName: "Maria Silva",
    cep: "12345-678",
    address: "Rua das Flores, 123",
    neighborhood: "Centro",
    members: [],
    documents: [],
    createdAt: new Date(),
  },
  {
    id: "2",
    responsibleName: "João Santos",
    cep: "87654-321",
    address: "Av. Principal, 456",
    neighborhood: "Jardim",
    members: [],
    documents: [],
    createdAt: new Date(),
  },
];

interface DonationFormProps {
  initialData?: Donation;
  isEditing?: boolean;
}

export function DonationForm({
  initialData,
  isEditing = false,
}: DonationFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [recipientType, setRecipientType] = useState<RecipientType>(
    initialData?.recipientType || "registered"
  );
  const [selectedFamily, setSelectedFamily] = useState<string>(
    initialData?.recipientId || ""
  );
  const [donationType, setDonationType] = useState<DonationType>(
    initialData?.type || "food_basket"
  );
  const [donationDate, setDonationDate] = useState<Date | undefined>(
    initialData?.donationDate || new Date()
  );
  const [deliveryDate, setDeliveryDate] = useState<Date | undefined>(
    initialData?.deliveryDate
  );
  const [recipientName, setRecipientName] = useState(
    initialData?.recipientName || ""
  );
  const [recipientDocument, setRecipientDocument] = useState(
    initialData?.recipientDocument || ""
  );
  const [recipientContact, setRecipientContact] = useState(
    initialData?.recipientContact || ""
  );
  const [observations, setObservations] = useState(
    initialData?.observations || ""
  );
  const [items, setItems] = useState<DonationItem[]>(initialData?.items || []);
  const [newItem, setNewItem] = useState<Partial<DonationItem>>({
    name: "",
    quantity: 1,
    unit: "unidade",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  // Atualiza o nome do destinatário quando uma família é selecionada
  useEffect(() => {
    if (recipientType === "registered" && selectedFamily) {
      const family = MOCK_FAMILIES.find((f) => f.id === selectedFamily);
      if (family) {
        setRecipientName(family.responsibleName);
      }
    }
  }, [recipientType, selectedFamily]);

  const handleAddItem = () => {
    if (!newItem.name || !newItem.quantity) {
      toast({
        title: "Erro ao adicionar item",
        description: "Preencha os campos do item",
      });
      return;
    }

    const item: DonationItem = {
      id: uuidv4(),
      name: newItem.name || "",
      quantity: newItem.quantity || 1,
      unit: newItem.unit,
      observations: newItem.observations,
    };

    setItems([...items, item]);
    setNewItem({
      name: "",
      quantity: 1,
      unit: "unidade",
    });
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      toast({
        title: "Erro ao salvar doação",
        description: "Adicione pelo menos um item",
      });
      return;
    }

    if (!donationDate) {
      toast({
        title: "Erro ao salvar doação",
        description: "Data da doação é obrigatória",
      });
      return;
    }

    if (recipientType === "registered" && !selectedFamily) {
      toast({
        title: "Erro ao salvar doação",
        description: "Selecione uma família",
      });
      return;
    }

    if (recipientType === "unregistered" && !recipientName) {
      toast({
        title: "Erro ao salvar doação",
        description: "Nome do beneficiário é obrigatório",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulação de envio para API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const donationData: Donation = {
        id: initialData?.id || uuidv4(),
        type: donationType,
        items,
        recipientType,
        recipientId:
          recipientType === "registered" ? selectedFamily : undefined,
        recipientName,
        recipientDocument:
          recipientType === "unregistered" ? recipientDocument : undefined,
        recipientContact:
          recipientType === "unregistered" ? recipientContact : undefined,
        donationDate: donationDate || new Date(),
        deliveryDate,
        status: initialData?.status || "pending",
        observations,
        createdBy: "current-user-id", // Seria obtido do contexto de autenticação
        createdAt: initialData?.createdAt || new Date(),
        updatedAt: new Date(),
      };

      console.log("Donation data:", donationData);

      if (isEditing) {
        toast({
          title: "Doação atualizada",
          description: `A doação para ${recipientName} foi atualizada.`,
        });
      } else {
        toast({
          title: "Doação registrada",
          description: `A doação para ${recipientName} foi registrada.`,
        });
      }

      router.push("/donations");
    } catch (error) {
      console.error("Error saving donation:", error);
      toast({
        title: "Erro ao salvar doação",
        description:
          "Ocorreu um erro ao processar sua solicitação. Tente novamente mais tarde.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{isEditing ? "Editar Doação" : "Nova Doação"}</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">Informações Básicas</TabsTrigger>
              <TabsTrigger value="recipient">Destinatário</TabsTrigger>
              <TabsTrigger value="items">Itens da Doação</TabsTrigger>
            </TabsList>

            {/* Tab: Informações Básicas */}
            <TabsContent value="basic" className="space-y-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="donationType">Tipo de Doação</Label>
                  <Select
                    value={donationType}
                    onValueChange={(value) =>
                      setDonationType(value as DonationType)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo de doação" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(DONATION_TYPE_LABELS).map(
                        ([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Data da Doação</Label>
                  <DatePicker
                    date={donationDate}
                    setDate={setDonationDate}
                    placeholder="Selecione a data"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Data de Entrega (opcional)</Label>
                  <DatePicker
                    date={deliveryDate}
                    setDate={setDeliveryDate}
                    placeholder="Selecione a data"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observations">Observações</Label>
                <Textarea
                  id="observations"
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Observações adicionais sobre a doação"
                  rows={4}
                />
              </div>
            </TabsContent>

            {/* Tab: Destinatário */}
            <TabsContent value="recipient" className="space-y-4 pt-4">
              <div className="space-y-4">
                <div>
                  <Label>Tipo de Destinatário</Label>
                  <RadioGroup
                    value={recipientType}
                    onValueChange={(value) =>
                      setRecipientType(value as RecipientType)
                    }
                    className="flex flex-col space-y-1 mt-2"
                  >
                    {Object.entries(RECIPIENT_TYPE_LABELS).map(
                      ([value, label]) => (
                        <div
                          key={value}
                          className="flex items-center space-x-2"
                        >
                          <RadioGroupItem
                            value={value}
                            id={`recipient-${value}`}
                          />
                          <Label htmlFor={`recipient-${value}`}>{label}</Label>
                        </div>
                      )
                    )}
                  </RadioGroup>
                </div>

                {recipientType === "registered" ? (
                  <div className="space-y-2">
                    <Label htmlFor="family">Família Cadastrada</Label>
                    <Select
                      value={selectedFamily}
                      onValueChange={setSelectedFamily}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma família" />
                      </SelectTrigger>
                      <SelectContent>
                        {MOCK_FAMILIES.map((family) => (
                          <SelectItem key={family.id} value={family.id}>
                            {family.responsibleName} - {family.address}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="recipientName">
                        Nome do Beneficiário
                      </Label>
                      <Input
                        id="recipientName"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="Nome completo"
                        required={recipientType === "unregistered"}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recipientDocument">
                        Documento (CPF/RG)
                      </Label>
                      <Input
                        id="recipientDocument"
                        value={recipientDocument}
                        onChange={(e) => setRecipientDocument(e.target.value)}
                        placeholder="Número do documento"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recipientContact">Contato</Label>
                      <Input
                        id="recipientContact"
                        value={recipientContact}
                        onChange={(e) => setRecipientContact(e.target.value)}
                        placeholder="Telefone ou email"
                      />
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Tab: Itens da Doação */}
            <TabsContent value="items" className="space-y-4 pt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Adicionar Item</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="itemName">Nome do Item</Label>
                      <Input
                        id="itemName"
                        value={newItem.name}
                        onChange={(e) =>
                          setNewItem({ ...newItem, name: e.target.value })
                        }
                        placeholder="Ex: Cesta básica, Cobertor, etc."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="itemQuantity">Quantidade</Label>
                      <Input
                        id="itemQuantity"
                        type="number"
                        min={1}
                        value={newItem.quantity}
                        onChange={(e) =>
                          setNewItem({
                            ...newItem,
                            quantity: Number.parseInt(e.target.value) || 1,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="itemUnit">Unidade</Label>
                      <Input
                        id="itemUnit"
                        value={newItem.unit}
                        onChange={(e) =>
                          setNewItem({ ...newItem, unit: e.target.value })
                        }
                        placeholder="Ex: unidade, kg, pacote"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="itemObservations">
                        Observações do Item
                      </Label>
                      <Input
                        id="itemObservations"
                        value={newItem.observations}
                        onChange={(e) =>
                          setNewItem({
                            ...newItem,
                            observations: e.target.value,
                          })
                        }
                        placeholder="Detalhes adicionais sobre o item"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="button"
                    onClick={handleAddItem}
                    className="ml-auto"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Adicionar Item
                  </Button>
                </CardFooter>
              </Card>

              {items.length > 0 ? (
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Itens Adicionados</h3>
                  <div className="border rounded-md divide-y">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 flex justify-between items-center"
                      >
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.quantity} {item.unit}
                            {item.observations && ` - ${item.observations}`}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Nenhum item adicionado</p>
                  <p className="text-sm">
                    Adicione itens à doação usando o formulário acima
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/donations")}
          >
            Cancelar
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              "Salvando..."
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                {isEditing ? "Atualizar Doação" : "Registrar Doação"}
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
