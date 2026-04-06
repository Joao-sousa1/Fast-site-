import { NextRequest, NextResponse } from "next/server";
import { getOrder, updateOrder } from "@/lib/store";

/**
 * POST /api/webhooks/stripe
 * Webhook mock do Stripe para processar eventos de pagamento.
 * Em produção, verificar assinatura do webhook com stripe.webhooks.constructEvent().
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json() as {
      type: string;
      data: {
        object: {
          id: string;
          metadata?: { orderId?: string };
        };
      };
    };

    const { type, data } = body;

    if (type === "checkout.session.completed") {
      const orderId = data.object.metadata?.orderId;
      if (orderId) {
        const order = getOrder(orderId);
        if (order) {
          updateOrder(orderId, {
            status: "paid",
            stripeSessionId: data.object.id,
          });
          return NextResponse.json({ received: true, status: "paid" });
        }
      }
    }

    if (type === "checkout.session.expired") {
      const orderId = data.object.metadata?.orderId;
      if (orderId) {
        updateOrder(orderId, { status: "failed" });
        return NextResponse.json({ received: true, status: "failed" });
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 400 }
    );
  }
}
