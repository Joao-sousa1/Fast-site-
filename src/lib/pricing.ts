import { ComplexityAnalysis, SiteFormData, PRICE_CONFIG } from "./types";

/**
 * Analisa a complexidade do site baseado na descrição e tipo.
 * Retorna features detectadas, preço calculado e nível.
 * @param formData - Dados do formulário do cliente
 */
export function analyzeComplexity(formData: SiteFormData): ComplexityAnalysis {
  const { descricao, tipo, precoMax } = formData;
  const config = PRICE_CONFIG[tipo];
  const desc = descricao.toLowerCase();

  const featureMap: Record<string, string[]> = {
    landing: [
      "hero",
      "depoimentos",
      "galeria",
      "formulário de contato",
      "FAQ",
      "newsletter",
      "animações",
      "vídeo",
    ],
    ecommerce: [
      "catálogo",
      "carrinho",
      "filtros",
      "busca",
      "avaliações",
      "cupom",
      "checkout",
      "favoritos",
    ],
    blog: [
      "listagem",
      "categorias",
      "busca",
      "comentários",
      "tags",
      "newsletter",
      "sidebar",
      "paginação",
    ],
  };

  const keywords: Record<string, string[]> = {
    hero: ["hero", "banner", "destaque", "principal"],
    depoimentos: ["depoimento", "testemunho", "review", "avaliação", "opinião"],
    galeria: ["galeria", "imagem", "foto", "portfólio", "portfolio"],
    "formulário de contato": ["contato", "formulário", "form", "mensagem"],
    FAQ: ["faq", "pergunta", "dúvida"],
    newsletter: ["newsletter", "email", "inscrição", "assinatura"],
    animações: ["animação", "animado", "efeito", "transição"],
    vídeo: ["vídeo", "video", "youtube"],
    catálogo: ["catálogo", "produto", "item", "listagem"],
    carrinho: ["carrinho", "cart", "compra"],
    filtros: ["filtro", "ordenar", "categorizar"],
    busca: ["busca", "pesquisa", "search"],
    avaliações: ["avaliação", "estrela", "rating", "nota"],
    cupom: ["cupom", "desconto", "promoção"],
    checkout: ["checkout", "pagamento", "finalizar"],
    favoritos: ["favorito", "wishlist", "salvar"],
    listagem: ["listagem", "posts", "artigos"],
    categorias: ["categoria", "seção", "tema"],
    comentários: ["comentário", "discussão"],
    tags: ["tag", "etiqueta", "label"],
    sidebar: ["sidebar", "lateral", "menu lateral"],
    paginação: ["paginação", "página", "próximo"],
  };

  const detectedFeatures: string[] = [];
  const possibleFeatures = featureMap[tipo] || [];

  for (const feature of possibleFeatures) {
    const featureKeywords = keywords[feature] || [feature];
    if (featureKeywords.some((kw) => desc.includes(kw))) {
      detectedFeatures.push(feature);
    }
  }

  // Mínimo: 1 feature básica
  if (detectedFeatures.length === 0) {
    detectedFeatures.push(possibleFeatures[0]);
  }

  const extraFeatures = Math.max(0, detectedFeatures.length - 1);
  let preco = config.base + extraFeatures * config.perFeature;

  // Limitar ao preço máximo do cliente
  preco = Math.min(preco, precoMax);

  let nivel: ComplexityAnalysis["nivel"] = "basico";
  if (preco >= 300) {
    nivel = "premium";
  } else if (preco >= 150) {
    nivel = "intermediario";
  }

  return {
    features: detectedFeatures,
    preco,
    nivel,
  };
}
