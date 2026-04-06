import { describe, it, expect } from "vitest";
import { generateSite } from "../generator";
import { SiteFormData, ComplexityAnalysis } from "../types";

describe("generateSite", () => {
  const baseFormData: SiteFormData = {
    descricao: "Site para minha empresa de tecnologia com hero e contato",
    tipo: "landing",
    precoMax: 200,
    email: "test@test.com",
  };

  it("should generate HTML, CSS, and JS for landing page", () => {
    const complexity: ComplexityAnalysis = {
      features: ["hero", "formulário de contato"],
      preco: 100,
      nivel: "basico",
    };
    const result = generateSite(baseFormData, complexity);

    expect(result.html).toContain("<!DOCTYPE html>");
    expect(result.html).toContain('lang="pt-BR"');
    expect(result.html).toContain("styles.css");
    expect(result.html).toContain("script.js");
    expect(result.css).toContain("body");
    expect(result.js).toContain("DOMContentLoaded");
  });

  it("should include contact form when feature is detected", () => {
    const complexity: ComplexityAnalysis = {
      features: ["hero", "formulário de contato"],
      preco: 100,
      nivel: "basico",
    };
    const result = generateSite(baseFormData, complexity);
    expect(result.html).toContain("contactForm");
    expect(result.html).toContain("Contato");
  });

  it("should include testimonials when feature is detected", () => {
    const complexity: ComplexityAnalysis = {
      features: ["hero", "depoimentos"],
      preco: 100,
      nivel: "basico",
    };
    const result = generateSite(baseFormData, complexity);
    expect(result.html).toContain("Depoimentos");
    expect(result.html).toContain("testimonial-card");
  });

  it("should generate ecommerce site with products", () => {
    const formData: SiteFormData = { ...baseFormData, tipo: "ecommerce" };
    const complexity: ComplexityAnalysis = {
      features: ["catálogo", "carrinho"],
      preco: 300,
      nivel: "premium",
    };
    const result = generateSite(formData, complexity);
    expect(result.html).toContain("Produto");
    expect(result.html).toContain("product-card");
    expect(result.html).toContain("Adicionar ao Carrinho");
  });

  it("should generate blog site with posts", () => {
    const formData: SiteFormData = { ...baseFormData, tipo: "blog" };
    const complexity: ComplexityAnalysis = {
      features: ["listagem", "categorias", "sidebar"],
      preco: 200,
      nivel: "intermediario",
    };
    const result = generateSite(formData, complexity);
    expect(result.html).toContain("Artigo");
    expect(result.html).toContain("post-card");
    expect(result.html).toContain("Categorias");
    expect(result.html).toContain("sidebar");
  });

  it("should escape HTML in description to prevent XSS", () => {
    const formData: SiteFormData = {
      ...baseFormData,
      descricao: '<script>alert("xss")</script> Site de teste com hero section',
    };
    const complexity: ComplexityAnalysis = {
      features: ["hero"],
      preco: 50,
      nivel: "basico",
    };
    const result = generateSite(formData, complexity);
    expect(result.html).not.toContain("<script>alert");
    expect(result.html).toContain("&lt;script&gt;");
  });

  it("should generate responsive CSS", () => {
    const complexity: ComplexityAnalysis = {
      features: ["hero"],
      preco: 50,
      nivel: "basico",
    };
    const result = generateSite(baseFormData, complexity);
    expect(result.css).toContain("@media");
    expect(result.css).toContain("768px");
  });
});
