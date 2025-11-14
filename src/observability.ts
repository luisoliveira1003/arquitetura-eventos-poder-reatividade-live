import { createEvent } from "./event-payload-design";

export function demoObservability(): void {
  console.log("Observabilidade em EDA:");
  console.log("- Tracing distribuído, logging estruturado e métricas são essenciais.");
  console.log("- correlationId ajuda a rastrear um fluxo de ponta a ponta.");

  const correlationId = "corr-" + Math.random().toString(36).substring(2, 8);

  const orderCreated = createEvent({
    eventType: "OrderCreated",
    correlationId,
    payload: { orderId: "obs-1", userId: "user-obs", total: 100 },
  });

  const paymentProcessed = createEvent({
    eventType: "PaymentProcessed",
    correlationId,
    payload: { paymentId: "pay-obs", orderId: "obs-1", status: "APPROVED" },
  });

  const stockReserved = createEvent({
    eventType: "StockReserved",
    correlationId,
    payload: { orderId: "obs-1" },
  });

  console.log("\nEventos com mesmo correlationId:");
  [orderCreated, paymentProcessed, stockReserved].forEach((evt) => {
    console.log(`[event=${evt.eventType}] correlationId=${evt.correlationId}`, evt.payload);
  });

  console.log("\nEm produção, esses eventos alimentariam logs, metrics e tracing (Prometheus, Jaeger, etc.).");
}
