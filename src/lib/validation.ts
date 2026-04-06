import { SiteFormData, SiteType } from "./types";

/** Resultado de validação */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  sugestoes: string[];
}

const VALID_TYPES: SiteType[] = ["landing", "ecommerce", "blog"];

/**
 * Valida os dados do formulário de criação de site.
 * Retorna erros e sugestões de melhoria para o prompt.
 * @param data - Dados do formulário
 */
export function validateFormData(data: SiteFormData): ValidationResult {
  const errors: string[] = [];
  const sugestoes: string[] = [];

  // Validar descrição
  if (!data.descricao || data.descricao.trim().length === 0) {
    errors.push("A descrição do site é obrigatória.");
  } else if (data.descricao.trim().length < 20) {
    errors.push("A descrição deve ter pelo menos 20 caracteres.");
    sugestoes.push(
      "Tente descrever mais detalhes: público-alvo, cores preferidas, seções desejadas."
    );
  } else if (data.descricao.trim().length < 50) {
    sugestoes.push(
      "Dica: quanto mais detalhes na descrição, melhor o resultado. Inclua informações sobre seções, cores e funcionalidades desejadas."
    );
  }

  // Validar tipo
  if (!data.tipo || !VALID_TYPES.includes(data.tipo)) {
    errors.push("Tipo de site inválido. Escolha: landing, ecommerce ou blog.");
  }

  // Validar preço
  if (typeof data.precoMax !== "number" || isNaN(data.precoMax)) {
    errors.push("Preço máximo é obrigatório.");
  } else if (data.precoMax < 50) {
    errors.push("O preço mínimo é R$50.");
  } else if (data.precoMax > 500) {
    errors.push("O preço máximo é R$500.");
  }

  // Validar email
  if (!data.email || data.email.trim().length === 0) {
    errors.push("O email é obrigatório.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Formato de email inválido.");
  }

  return {
    valid: errors.length === 0,
    errors,
    sugestoes,
  };
}
