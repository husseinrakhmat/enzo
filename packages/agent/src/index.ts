export { createSalesAgent, aiEmbedder, EMBEDDING_DIMENSIONS, instructions, type SalesAgent, type SalesAgentOptions } from "./agent";
export { defaultModel, hasAi, hasGateway, hasGoogle, resolveModel, EMBEDDING_MODEL, GATEWAY_MODEL, GOOGLE_MODEL } from "./models";
export { createTools, card, type AgentDeps, type ProductCard, type SalesTools } from "./tools";
export { CatalogIndex, documentOf, hashText, type Embedder, type SearchFilters, type VectorStore } from "./search";
export { adviseSize, nearestAvailable, SIZES, type Body, type SizeAdvice } from "./size";
export { normalize } from "./normalize";
export type { AgentItem, Category, Channel, L4, OrderSummary, StoreInfo } from "./types";
export { summarizeRun, mentionedProducts, trimHistory, type RunSummary } from "./run";
