"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SiteType, SITE_TYPE_LABELS } from "@/lib/types";

interface FormErrors {
  descricao?: string;
  tipo?: string;
  precoMax?: string;
  email?: string;
}

export default function CriarPage() {
  const router = useRouter();
  const [descricao, setDescricao] = useState("");
  const [tipo, setTipo] = useState<SiteType>("landing");
  const [precoMax, setPrecoMax] = useState(150);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [sugestoes, setSugestoes] = useState<string[]>([]);

  function validate(): boolean {
    const newErrors: FormErrors = {};

    if (!descricao.trim()) {
      newErrors.descricao = "A descricao e obrigatoria.";
    } else if (descricao.trim().length < 20) {
      newErrors.descricao = "Minimo 20 caracteres. Descreva mais detalhes.";
    }

    if (!tipo) {
      newErrors.tipo = "Selecione um tipo de site.";
    }

    if (precoMax < 50 || precoMax > 500) {
      newErrors.precoMax = "Preco deve ser entre R$50 e R$500.";
    }

    if (!email.trim()) {
      newErrors.email = "O email e obrigatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Formato de email invalido.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setApiError(null);
    setSugestoes([]);

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/gerar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descricao, tipo, precoMax, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.error || "Erro ao gerar o site.");
        if (data.sugestoes) setSugestoes(data.sugestoes);
        return;
      }

      // Salvar resultado no sessionStorage para a pagina de resultado
      sessionStorage.setItem(`order-${data.orderId}`, JSON.stringify(data));
      router.push(`/resultado?id=${data.orderId}`);
    } catch {
      setApiError("Erro de conexao. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f0ff] to-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <Link href="/" className="text-2xl font-bold text-[#6c63ff]">
          SiteGen AI
        </Link>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Criar Meu Site</h1>
        <p className="text-gray-600 mb-8">
          Preencha os campos abaixo e nossa IA gera seu site em segundos.
        </p>

        {apiError && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
            <p className="font-medium">{apiError}</p>
            {sugestoes.length > 0 && (
              <ul className="mt-2 list-disc list-inside text-sm">
                {sugestoes.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Descricao */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Descricao do site *
            </label>
            <textarea
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ex: Quero uma landing page para minha loja de roupas com hero, galeria de produtos, depoimentos de clientes e formulario de contato..."
              rows={5}
              className={`w-full px-4 py-3 rounded-xl border-2 ${
                errors.descricao ? "border-red-400" : "border-gray-200"
              } focus:border-[#6c63ff] focus:outline-none transition-colors resize-none`}
            />
            <div className="flex justify-between mt-1">
              {errors.descricao ? (
                <p className="text-red-500 text-sm">{errors.descricao}</p>
              ) : (
                <span />
              )}
              <span className="text-xs text-gray-400">
                {descricao.length} caracteres
              </span>
            </div>
          </div>

          {/* Tipo */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Tipo de site *
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(["landing", "ecommerce", "blog"] as SiteType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTipo(t)}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${
                    tipo === t
                      ? "border-[#6c63ff] bg-[#6c63ff]/5 text-[#6c63ff]"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-semibold">{SITE_TYPE_LABELS[t]}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {t === "landing" && "A partir de R$50"}
                    {t === "blog" && "A partir de R$100"}
                    {t === "ecommerce" && "A partir de R$200"}
                  </div>
                </button>
              ))}
            </div>
            {errors.tipo && (
              <p className="text-red-500 text-sm mt-1">{errors.tipo}</p>
            )}
          </div>

          {/* Preco */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Preco maximo: <span className="text-[#6c63ff]">R${precoMax}</span>
            </label>
            <input
              type="range"
              min={50}
              max={500}
              step={50}
              value={precoMax}
              onChange={(e) => setPrecoMax(Number(e.target.value))}
              className="w-full accent-[#6c63ff]"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>R$50</span>
              <span>R$500</span>
            </div>
            {errors.precoMax && (
              <p className="text-red-500 text-sm mt-1">{errors.precoMax}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Seu email *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="joao@exemplo.com"
              className={`w-full px-4 py-3 rounded-xl border-2 ${
                errors.email ? "border-red-400" : "border-gray-200"
              } focus:border-[#6c63ff] focus:outline-none transition-colors`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl text-white font-semibold text-lg transition-all ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#6c63ff] hover:bg-[#4834d4] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#6c63ff]/30"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Gerando seu site...
              </span>
            ) : (
              "Gerar Meu Site"
            )}
          </button>
        </form>
      </main>
    </div>
  );
}
