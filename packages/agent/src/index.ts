export { createSalesAgent, gatewayEmbedder, instructions, DEFAULT_MODEL, DEFAULT_EMBEDDING_MODEL, type SalesAgent, type SalesAgentOptions } from "./agent";
export { createTools, card, type AgentDeps, type ProductCard, type SalesTools } from "./tools";
export { CatalogIndex, documentOf, type Embedder, type SearchFilters } from "./search";
export { adviseSize, nearestAvailable, SIZES, type Body, type SizeAdvice } from "./size";
export { normalize } from "./normalize";
export type { AgentItem, Category, Channel, L4, OrderSummary, StoreInfo } from "./types";
export { summarizeRun, mentionedProducts, trimHistory, type RunSummary } from "./run";
