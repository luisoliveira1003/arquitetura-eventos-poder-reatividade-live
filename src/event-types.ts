export type EventScope = "DOMAIN" | "INTEGRATION";

export interface BaseEvent<TPayload = any> {
  eventType: string;
  version: string;
  timestamp: string;
  correlationId: string;
  scope: EventScope;
  payload: TPayload;
}

export interface CartItemAddedPayload {
  cartId: string;
  productId: string;
  quantity: number;
}

export type CartItemAdded = BaseEvent<CartItemAddedPayload> & {
  eventType: "CartItemAdded";
  scope: "DOMAIN";
};

export interface OrderCreatedPayload {
  orderId: string;
  userId: string;
  total: number;
}

export type OrderCreated = BaseEvent<OrderCreatedPayload> & {
  eventType: "OrderCreated";
  scope: "INTEGRATION";
};

export function demoEventTypes(): void {
  const domainEvent: CartItemAdded = {
    eventType: "CartItemAdded",
    version: "1.0",
    timestamp: new Date().toISOString(),
    correlationId: "corr-123",
    scope: "DOMAIN",
    payload: {
      cartId: "cart-1",
      productId: "prod-1",
      quantity: 2,
    },
  };

  const integrationEvent: OrderCreated = {
    eventType: "OrderCreated",
    version: "1.0",
    timestamp: new Date().toISOString(),
    correlationId: "corr-123",
    scope: "INTEGRATION",
    payload: {
      orderId: "order-1",
      userId: "user-1",
      total: 150,
    },
  };

  console.log("Exemplo de Domain Event:", domainEvent);
  console.log("Exemplo de Integration Event:", integrationEvent);
}
