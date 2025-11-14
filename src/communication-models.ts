export function demoCommunicationModels(): void {
  console.log("REST/RPC síncrono:");
  console.log("- Cliente chama serviço e espera resposta.");
  console.log("- Forte acoplamento temporal (ambos precisam estar online).");
  console.log("- Propenso a cascatas de falha em cadeias longas.");

  console.log("\nPub/Sub (RabbitMQ, SNS/SQS, etc.):");
  console.log("- Produtores publicam em tópicos/canais.");
  console.log("- Consumidores se inscrevem e recebem cópias das mensagens.");
  console.log("- Mensagens geralmente transitórias (consumiu, removeu).");
  console.log("- Desacoplamento temporal: produtor e consumidor não precisam estar ativos ao mesmo tempo.");

  console.log("\nEvent Streaming (Kafka, Kinesis, Pulsar):");
  console.log("- Eventos gravados em log imutável, ordenado por partição.");
  console.log("- Consumidores leem a partir de offsets e podem fazer replay.");
  console.log("- Alta durabilidade e throughput, ideal para cenários de dados e analytics em tempo real.");
}
