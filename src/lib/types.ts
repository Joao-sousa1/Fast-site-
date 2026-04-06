/** Tipos de site disponíveis para geração */
export type SiteType = "landing" | "ecommerce" | "blog";

/** Status do pedido */
export type OrderStatus = "pending" | "generating" | "completed" | "payment_pending" | "paid" | "failed";

/** Dados do formulário de criação */
export interface SiteFormData {
  descricao: string;
  tipo: SiteType;
  precoMax: number;
  email: string;
}

/** Resultado da análise de complexidade */
export interface ComplexityAnalysis {
  features: string[];
  preco: number;
  nivel: "basico" | "intermediario" | "premium";
}

/** Arquivos gerados para o site */
export interface GeneratedFiles {
  html: string;
  css: string;
  js: string;
}

/** Pedido completo */
export interface Order {
  id: string;
  formData: SiteFormData;
  complexity: ComplexityAnalysis;
  files: GeneratedFiles | null;
  status: OrderStatus;
  createdAt: string;
  stripeSessionId: string | null;
}

/** Resposta da API de geração */
export interface GenerateResponse {
  orderId: string;
  files: GeneratedFiles;
  complexity: ComplexityAnalysis;
}

/** Resposta de erro da API */
export interface ApiError {
  error: string;
  sugestoes?: string[];
}

/** Labels em PT-BR para tipos de site */
export const SITE_TYPE_LABELS: Record<SiteType, string> = {
  landing: "Landing Page",
  ecommerce: "E-commerce",
  blog: "Blog",
};

/** Configuração de preço por tipo */
export const PRICE_CONFIG: Record<SiteType, { base: number; perFeature: number }> = {
  landing: { base: 50, perFeature: 50 },
  ecommerce: { base: 200, perFeature: 100 },
  blog: { base: 100, perFeature: 50 },
};
