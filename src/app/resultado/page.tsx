"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { GenerateResponse } from "@/lib/types";

function ResultadoContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");
  const [data, setData] = useState<GenerateResponse | null>(null);
  const [activeTab, setActiveTab] = useState<"preview" | "html" | "css" | "js">("preview");
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "processing" | "paid" | "failed">("pending");

  useEffect(() => {
    if (!orderId) return;
    const stored = sessionStorage.getItem(`order-${orderId}`);
    if (stored) {
      setData(JSON.parse(stored) as GenerateResponse);
    }
  }, [orderId]);

  const handleDownload = useCallback(async () => {
    if (!data) return;

    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    zip.file("index.html", data.files.html);
    zip.file("styles.css", data.files.css);
    zip.file("script.js", data.files.js);

    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `site-${orderId?.slice(0, 8)}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data, orderId]);

  const handlePayment = useCallback(() => {
    setPaymentStatus("processing");
    // Mock Stripe checkout
    setTimeout(() => {
      setPaymentStatus("paid");
    }, 2000);
  }, []);

  const handleRetryPayment = useCallback(() => {
    setPaymentStatus("pending");
  }, []);

  if (!orderId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Pedido nao encontrado</h1>
          <Link href="/criar" className="text-[#6c63ff] font-medium">
            Criar novo site
          </Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-[#6c63ff] border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-600">Carregando resultado...</p>
        </div>
      </div>
    );
  }

  const previewSrc = `data:text/html;charset=utf-8,${encodeURIComponent(
    data.files.html
      .replace(
        '<link rel="stylesheet" href="styles.css">',
        `<style>${data.files.css}</style>`
      )
      .replace(
        '<script src="script.js"></script>',
        `<script>${data.files.js}</script>`
      )
  )}`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <Link href="/" className="text-2xl font-bold text-[#6c63ff]">
          SiteGen AI
        </Link>
        <Link
          href="/criar"
          className="text-[#6c63ff] font-medium hover:underline"
        >
          Criar outro site
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1">Seu site esta pronto!</h1>
            <p className="text-gray-600">
              {data.complexity.features.length} features detectadas &bull; Nivel:{" "}
              <span className="font-semibold capitalize">
                {data.complexity.nivel}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-gray-500">Preco calculado</div>
              <div className="text-2xl font-bold text-[#6c63ff]">
                R${data.complexity.preco}
              </div>
            </div>
          </div>
        </div>

        {/* Features detected */}
        <div className="flex flex-wrap gap-2 mb-6">
          {data.complexity.features.map((f) => (
            <span
              key={f}
              className="bg-[#6c63ff]/10 text-[#6c63ff] px-3 py-1 rounded-full text-sm font-medium"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-4 bg-white rounded-xl p-1 shadow-sm w-fit">
          {(["preview", "html", "css", "js"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-[#6c63ff] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab === "preview"
                ? "Preview"
                : tab.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          {activeTab === "preview" ? (
            <iframe
              srcDoc={decodeURIComponent(previewSrc.replace("data:text/html;charset=utf-8,", ""))}
              className="w-full h-[600px] border-0"
              title="Preview do site"
              sandbox="allow-scripts"
            />
          ) : (
            <pre className="p-6 overflow-auto max-h-[600px] text-sm bg-gray-900 text-gray-100">
              <code>
                {activeTab === "html" && data.files.html}
                {activeTab === "css" && data.files.css}
                {activeTab === "js" && data.files.js}
              </code>
            </pre>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleDownload}
            className="flex-1 bg-[#6c63ff] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[#4834d4] transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#6c63ff]/30"
          >
            Baixar ZIP
          </button>

          {paymentStatus === "pending" && (
            <button
              onClick={handlePayment}
              className="flex-1 bg-white border-2 border-[#6c63ff] text-[#6c63ff] py-4 rounded-xl font-semibold text-lg hover:bg-[#6c63ff]/5 transition-colors"
            >
              Pagar R${data.complexity.preco} (Sandbox)
            </button>
          )}

          {paymentStatus === "processing" && (
            <button
              disabled
              className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-xl font-semibold text-lg cursor-not-allowed"
            >
              Processando pagamento...
            </button>
          )}

          {paymentStatus === "paid" && (
            <div className="flex-1 bg-green-50 border-2 border-green-300 text-green-700 py-4 rounded-xl font-semibold text-lg text-center">
              Pagamento confirmado!
            </div>
          )}

          {paymentStatus === "failed" && (
            <div className="flex-1 flex flex-col gap-2">
              <div className="bg-red-50 border border-red-200 text-red-600 py-3 rounded-xl text-center text-sm">
                Pagamento falhou. Tente novamente.
              </div>
              <button
                onClick={handleRetryPayment}
                className="bg-white border-2 border-red-400 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors"
              >
                Tentar novamente
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function ResultadoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin h-8 w-8 border-4 border-[#6c63ff] border-t-transparent rounded-full" />
        </div>
      }
    >
      <ResultadoContent />
    </Suspense>
  );
}
