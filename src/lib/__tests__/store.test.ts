import { describe, it, expect } from "vitest";
import { saveOrder, getOrder, updateOrder } from "../store";
import { Order } from "../types";

describe("store", () => {
  const mockOrder: Order = {
    id: "test-order-123",
    formData: {
      descricao: "Teste de site com hero e contato para empresa",
      tipo: "landing",
      precoMax: 200,
      email: "test@test.com",
    },
    complexity: {
      features: ["hero"],
      preco: 50,
      nivel: "basico",
    },
    files: {
      html: "<html></html>",
      css: "body {}",
      js: "console.log('test')",
    },
    status: "completed",
    createdAt: new Date().toISOString(),
    stripeSessionId: null,
  };

  it("should save and retrieve an order", () => {
    saveOrder(mockOrder);
    const retrieved = getOrder("test-order-123");
    expect(retrieved).toEqual(mockOrder);
  });

  it("should return undefined for non-existent order", () => {
    const result = getOrder("non-existent-id");
    expect(result).toBeUndefined();
  });

  it("should update an existing order", () => {
    saveOrder(mockOrder);
    const updated = updateOrder("test-order-123", {
      status: "paid",
      stripeSessionId: "cs_test_123",
    });
    expect(updated?.status).toBe("paid");
    expect(updated?.stripeSessionId).toBe("cs_test_123");
  });

  it("should return undefined when updating non-existent order", () => {
    const result = updateOrder("non-existent-id", { status: "paid" });
    expect(result).toBeUndefined();
  });
});
