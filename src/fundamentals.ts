export function demoFundamentals(): void {
  console.log("Problemas da comunicação síncrona e acoplada:");
  console.log("- Acoplamento rígido entre serviços (chamadas REST/RPC em cadeia).");
  console.log("- Escalabilidade limitada: um serviço lento derruba toda a cadeia.");
  console.log("- Resiliência baixa: falha em um componente propaga para os demais.");
  console.log("- Comunicação ponto a ponto difícil de evoluir.");

  console.log("\nEDA (Event-Driven Architecture) em alto nível:");
  console.log("- Eventos são a forma primária de comunicação entre componentes.");
  console.log("- Processamento assíncrono: produtor não espera o consumidor.");
  console.log("- Desacoplamento: produtor não conhece consumidores.");
  console.log("- Escalabilidade e resiliência aprimoradas através de filas, tópicos e logs de eventos.");
}
