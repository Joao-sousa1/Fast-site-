import { Order } from "./types";

/**
 * Armazena pedidos em memória (mock).
 * Em produção, usar banco de dados.
 */
const orders = new Map<string, Order>();

/** Salva um pedido */
export function saveOrder(order: Order): void {
  orders.set(order.id, order);
}

/** Busca um pedido por ID */
export function getOrder(id: string): Order | undefined {
  return orders.get(id);
}

/** Atualiza um pedido existente */
export function updateOrder(id: string, updates: Partial<Order>): Order | undefined {
  const order = orders.get(id);
  if (!order) return undefined;
  const updated = { ...order, ...updates };
  orders.set(id, updated);
  return updated;
}
