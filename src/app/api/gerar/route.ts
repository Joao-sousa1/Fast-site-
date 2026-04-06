import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { validateFormData } from "@/lib/validation";
import { analyzeComplexity } from "@/lib/pricing";
import { generateSite } from "@/lib/generator";
import { saveOrder } from "@/lib/store";
import { SiteFormData, Order, GenerateResponse, ApiError } from "@/lib/types";

/**
 * POST /api/gerar
 * Recebe dados do formulário, valida, analisa complexidade,
 * gera o site e retorna os arquivos + preço.
 */
export async function POST(request: NextRequest): Promise<NextResponse<GenerateResponse | ApiError>> {
  try {
    const body = await request.json() as SiteFormData;

    // Validar dados
    const validation = validateFormData(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.errors.join(" "), sugestoes: validation.sugestoes },
        { status: 400 }
      );
    }

    // Analisar complexidade e calcular preço
    const complexity = analyzeComplexity(body);

    // Gerar site
    const files = generateSite(body, complexity);

    // Criar pedido
    const order: Order = {
      id: uuidv4(),
      formData: body,
      complexity,
      files,
      status: "completed",
      createdAt: new Date().toISOString(),
      stripeSessionId: null,
    };

    saveOrder(order);

    return NextResponse.json({
      orderId: order.id,
      files,
      complexity,
    });
  } catch {
    return NextResponse.json(
      { error: "Erro interno ao gerar o site. Tente novamente." },
      { status: 500 }
    );
  }
}
