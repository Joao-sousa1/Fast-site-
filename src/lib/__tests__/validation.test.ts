import { describe, it, expect } from "vitest";
import { validateFormData } from "../validation";
import { SiteFormData } from "../types";

describe("validateFormData", () => {
  const validData: SiteFormData = {
    descricao: "Quero uma landing page para minha loja de roupas com hero e contato",
    tipo: "landing",
    precoMax: 150,
    email: "joao@exemplo.com",
  };

  it("should pass with valid data", () => {
    const result = validateFormData(validData);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("should fail when descricao is empty", () => {
    const result = validateFormData({ ...validData, descricao: "" });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("A descrição do site é obrigatória.");
  });

  it("should fail when descricao is too short", () => {
    const result = validateFormData({ ...validData, descricao: "curto" });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("A descrição deve ter pelo menos 20 caracteres.");
    expect(result.sugestoes.length).toBeGreaterThan(0);
  });

  it("should suggest improvements for short descriptions", () => {
    const result = validateFormData({
      ...validData,
      descricao: "Quero uma landing page simples",
    });
    expect(result.valid).toBe(true);
    expect(result.sugestoes.length).toBeGreaterThan(0);
  });

  it("should fail with invalid tipo", () => {
    const result = validateFormData({
      ...validData,
      tipo: "invalid" as SiteFormData["tipo"],
    });
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain("Tipo de site inválido");
  });

  it("should fail when precoMax is below 50", () => {
    const result = validateFormData({ ...validData, precoMax: 30 });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("O preço mínimo é R$50.");
  });

  it("should fail when precoMax is above 500", () => {
    const result = validateFormData({ ...validData, precoMax: 600 });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("O preço máximo é R$500.");
  });

  it("should fail with invalid email", () => {
    const result = validateFormData({ ...validData, email: "invalid" });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Formato de email inválido.");
  });

  it("should fail when email is empty", () => {
    const result = validateFormData({ ...validData, email: "" });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("O email é obrigatório.");
  });
});
