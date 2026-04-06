import { NextRequest, NextResponse } from "next/server";
import { getOrder } from "@/lib/store";

/**
 * GET /api/order/[id]
 * Retorna dados de um pedido pelo ID.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const { id } = await params;
  const order = getOrder(id);

  if (!order) {
    return NextResponse.json(
      { error: "Pedido não encontrado" },
      { status: 404 }
    );
  }

  return NextResponse.json(order);
}
