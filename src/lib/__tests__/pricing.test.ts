import { describe, it, expect } from "vitest";
import { analyzeComplexity } from "../pricing";
import { SiteFormData } from "../types";

describe("analyzeComplexity", () => {
  it("should return base price for landing page with no extra features", () => {
    const data: SiteFormData = {
      descricao: "Um site simples para meu negócio local de artesanato",
      tipo: "landing",
      precoMax: 500,
      email: "test@test.com",
    };
    const result = analyzeComplexity(data);
    expect(result.preco).toBe(50);
    expect(result.nivel).toBe("basico");
    expect(result.features.length).toBeGreaterThanOrEqual(1);
  });

  it("should detect contact form feature for landing page", () => {
    const data: SiteFormData = {
      descricao: "Landing page com formulário de contato e depoimentos de clientes",
      tipo: "landing",
      precoMax: 500,
      email: "test@test.com",
    };
    const result = analyzeComplexity(data);
    expect(result.features).toContain("formulário de contato");
    expect(result.features).toContain("depoimentos");
    expect(result.preco).toBeGreaterThan(50);
  });

  it("should return base price for ecommerce", () => {
    const data: SiteFormData = {
      descricao: "Uma loja online básica para vender camisetas personalizadas",
      tipo: "ecommerce",
      precoMax: 500,
      email: "test@test.com",
    };
    const result = analyzeComplexity(data);
    expect(result.preco).toBeGreaterThanOrEqual(200);
  });

  it("should detect cart and search for ecommerce", () => {
    const data: SiteFormData = {
      descricao: "Loja com carrinho de compras, busca de produtos e filtros por categoria",
      tipo: "ecommerce",
      precoMax: 500,
      email: "test@test.com",
    };
    const result = analyzeComplexity(data);
    expect(result.features).toContain("carrinho");
    expect(result.features).toContain("busca");
    expect(result.features).toContain("filtros");
  });

  it("should cap price at user's precoMax", () => {
    const data: SiteFormData = {
      descricao: "Loja com carrinho, busca, filtros, avaliações, cupom, checkout e favoritos",
      tipo: "ecommerce",
      precoMax: 100,
      email: "test@test.com",
    };
    const result = analyzeComplexity(data);
    expect(result.preco).toBeLessThanOrEqual(100);
  });

  it("should classify as premium for high prices", () => {
    const data: SiteFormData = {
      descricao: "Loja completa com carrinho, busca, filtros, avaliações e checkout",
      tipo: "ecommerce",
      precoMax: 500,
      email: "test@test.com",
    };
    const result = analyzeComplexity(data);
    expect(result.preco).toBeGreaterThanOrEqual(300);
    expect(result.nivel).toBe("premium");
  });

  it("should detect blog features", () => {
    const data: SiteFormData = {
      descricao: "Blog com categorias, busca de artigos e sidebar com newsletter",
      tipo: "blog",
      precoMax: 500,
      email: "test@test.com",
    };
    const result = analyzeComplexity(data);
    expect(result.features).toContain("categorias");
    expect(result.features).toContain("busca");
    expect(result.features).toContain("sidebar");
  });
});
