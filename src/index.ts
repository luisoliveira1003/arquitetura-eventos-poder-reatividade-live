import { demoFundamentals } from "./fundamentals";
import { demoCommunicationModels } from "./communication-models";
import { demoEventTypes } from "./event-types";
import { demoEventPayloadDesign } from "./event-payload-design";
import { demoEcstPattern } from "./ecst-pattern";
import { demoObservability } from "./observability";
import { demoToolsEcosystem } from "./tools-ecosystem";
import { demoFrontendReactivity } from "./frontend-reactivity";

async function main() {
  console.log("=== Fundamentos de EDA ===");
  demoFundamentals();

  console.log("\n=== Modelos de Comunicação (REST x Pub/Sub x Streaming) ===");
  demoCommunicationModels();

  console.log("\n=== Tipos de Eventos (Domain x Integration) ===");
  demoEventTypes();

  console.log("\n=== Design de Payload de Evento ===");
  demoEventPayloadDesign();

  console.log("\n=== Event-Carried State Transfer (ECST) ===");
  await demoEcstPattern();

  console.log("\n=== Observabilidade e CorrelationId ===");
  demoObservability();

  console.log("\n=== Ecossistema de Ferramentas para EDA ===");
  demoToolsEcosystem();

  console.log("\n=== Gerenciamento de Estado Reativo no Frontend ===");
  demoFrontendReactivity();
}

main().catch((err) => {
  console.error("[main] Erro inesperado:", err);
});
