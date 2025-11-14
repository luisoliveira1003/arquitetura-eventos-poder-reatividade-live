import { randomUUID } from "crypto";
import type { BaseEvent } from "./event-types";

export interface CreateEventOptions<TPayload> {
  eventType: string;
  version?: string;
  correlationId?: string;
  payload: TPayload;
}

export function createEvent<TPayload>(opts: CreateEventOptions<TPayload>): BaseEvent<TPayload> {
  return {
    eventType: opts.eventType,
    version: opts.version ?? "1.0",
    timestamp: new Date().toISOString(),
    correlationId: opts.correlationId ?? randomUUID(),
    scope: "INTEGRATION",
    payload: opts.payload,
  };
}

export function demoEventPayloadDesign(): void {
  console.log("Boas práticas de design de payload:");
  console.log("- Eventos são imutáveis (fatos passados).");
  console.log("- Nomes no passado: UserCreated, PaymentProcessed, OrderShipped.");
  console.log("- Payload com dados suficientes, mas sem exagero.");
  console.log("- Versionamento de schema para evolução segura.");
  console.log("- Metadados importantes: timestamp, correlationId, eventId, etc.");

  const event = createEvent({
    eventType: "PaymentProcessed",
    payload: {
      paymentId: "pay-1",
      orderId: "order-1",
      amount: 200,
      currency: "BRL",
      status: "APPROVED",
    },
  });

  console.log("\nExemplo de evento criado com helper createEvent():");
  console.log(event);
}
