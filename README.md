# Arquitetura Orientada a Eventos – O Poder da Reatividade

Exemplos utilizados/planejados para a live **Arquitetura Orientada a Eventos – O Poder da Reatividade**.

Baseado nos tópicos dos slides:
- Problemas da comunicação síncrona e acoplada
- Fundamentos de EDA (evento, produtor, consumidor, broker, desacoplamento)
- Pub/Sub x Event Streaming
- Domain Events x Integration Events
- Boas práticas de design de payload (imutabilidade, versionamento, correlationId)
- Event-Carried State Transfer (ECST)
- Sagas e consistência eventual (conceito)
- Ferramentas: brokers, event streaming, serviços gerenciados
- Observabilidade, tracing e IDs de correlação
- Reatividade no frontend (Redux, etc.)

## Requisitos

- Node.js 18+
- npm, yarn ou pnpm

## Como rodar

```bash
# instalar dependências
npm install

# rodar todos os exemplos conceituais
npm run dev

# rodar testes (focados em design de eventos)
npm test

# compilar para JavaScript
npm run build

# executar a versão compilada
npm start
```

## Arquivos principais

- `src/fundamentals.ts` — problemas da comunicação síncrona e definição de EDA
- `src/communication-models.ts` — comparação REST/RPC x Pub/Sub x Event Streaming
- `src/event-types.ts` — Domain Events x Integration Events, com tipos TypeScript
- `src/event-payload-design.ts` — helpers para criar eventos imutáveis, versionados e com correlationId
- `src/ecst-pattern.ts` — exemplo de Event-Carried State Transfer em fluxo de pedido
- `src/observability.ts` — simulação de logs e tracing distribuído com correlationId
- `src/tools-ecosystem.ts` — visão das principais ferramentas citadas (brokers, streaming, serverless)
- `src/frontend-reactivity.ts` — explicação de integração de eventos com estado reativo no frontend
- `src/index.ts` — ponto de entrada que executa os demos em ordem didática

Os testes em `tests/event-design.test.ts` validam a criação de eventos com payload, versionamento e correlationId.
