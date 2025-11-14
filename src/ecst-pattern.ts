import { createEvent } from "./event-payload-design";

export interface OrderShippedState {
  orderId: string;
  userId: string;
  total: number;
  items: Array<{ productId: string; name: string; quantity: number; price: number }>;
  shippingAddress: {
    street: string;
    city: string;
    country: string;
    zipCode: string;
  };
  status: "SHIPPED";
}

export async function demoEcstPattern(): Promise<void> {
  console.log("ECST (Event-Carried State Transfer):");
  console.log("- O evento carrega o estado necessário para o consumidor reagir.");
  console.log("- Consumidor não precisa chamar o serviço de origem via REST para buscar dados.");

  const state: OrderShippedState = {
    orderId: "order-ecst-1",
    userId: "user-ecst-1",
    total: 349.9,
    items: [
      { productId: "p1", name: "Camiseta", quantity: 1, price: 99.9 },
      { productId: "p2", name: "Calça Jeans", quantity: 1, price: 250 },
    ],
    shippingAddress: {
      street: "Rua Exemplo, 123",
      city: "São José do Rio Preto",
      country: "BR",
      zipCode: "15000-000",
    },
    status: "SHIPPED",
  };

  const event = createEvent<OrderShippedState>({
    eventType: "OrderShipped",
    payload: state,
  });

  console.log("\nEvento OrderShipped com estado carregado (ECST):");
  console.log(event);

  console.log("\nConsumidor (ex.: serviço de Notificação) consegue enviar e-mail apenas com o evento:");
  console.log(`Email para usuário ${event.payload.userId} informando envio do pedido ${event.payload.orderId} para ${event.payload.shippingAddress.city}.`);
}
