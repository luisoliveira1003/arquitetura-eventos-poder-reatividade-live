import { describe, it, expect } from "vitest";
import { createEvent } from "../src/event-payload-design";
import type { BaseEvent } from "../src/event-types";

describe("Design de eventos - helper createEvent", () => {
  it("deve criar evento com version padrão e correlationId gerado", () => {
    const event = createEvent({
      eventType: "UserCreated",
      payload: { userId: "u1", email: "user@example.com" },
    }) as BaseEvent<{ userId: string; email: string }>;

    expect(event.eventType).toBe("UserCreated");
    expect(event.version).toBe("1.0");
    expect(event.timestamp).toBeTypeOf("string");
    expect(event.correlationId).toBeTypeOf("string");
    expect(event.scope).toBe("INTEGRATION");
    expect(event.payload.userId).toBe("u1");
  });

  it("deve respeitar correlationId informado", () => {
    const event = createEvent({
      eventType: "OrderCreated",
      correlationId: "corr-fixed",
      payload: { orderId: "o1" },
    });

    expect(event.correlationId).toBe("corr-fixed");
  });
});
