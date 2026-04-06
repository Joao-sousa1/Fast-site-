import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="text-2xl font-bold text-[#6c63ff]">SiteGen AI</div>
        <Link
          href="/criar"
          className="bg-[#6c63ff] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#4834d4] transition-colors"
        >
          Criar Meu Site
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white">
        <div className="max-w-3xl mx-auto text-center px-6 py-20">
          <div className="inline-block bg-[#6c63ff]/20 text-[#a8a3ff] px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            Powered by AI
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Seu site profissional
            <br />
            <span className="text-[#6c63ff]">em minutos</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Descreva o que precisa e nossa IA gera um site completo, responsivo
            e pronto para publicar. De R$50 a R$500.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/criar"
              className="bg-[#6c63ff] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#4834d4] transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#6c63ff]/30"
            >
              Criar Meu Site
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Como Funciona
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "1",
                title: "Descreva",
                desc: "Conte o que precisa: tipo de site, funcionalidades e estilo desejado.",
              },
              {
                icon: "2",
                title: "IA Gera",
                desc: "Nossa IA analisa e cria um site completo com HTML, CSS e JavaScript.",
              },
              {
                icon: "3",
                title: "Publique",
                desc: "Baixe os arquivos ou publique direto. Pronto para o mundo ver.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-10 h-10 rounded-full bg-[#6c63ff] text-white flex items-center justify-center text-lg font-bold mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#f0f0ff] to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Preco Dinamico
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
            O preco e calculado automaticamente baseado na complexidade do seu
            site. Voce define o limite.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Landing Page",
                base: "R$50",
                features: [
                  "Hero section",
                  "Secao sobre",
                  "Responsivo",
                  "+R$50 por secao extra",
                ],
              },
              {
                name: "Blog",
                base: "R$100",
                features: [
                  "Listagem de posts",
                  "Layout responsivo",
                  "Navegacao",
                  "+R$50 por feature",
                ],
                popular: true,
              },
              {
                name: "E-commerce",
                base: "R$200",
                features: [
                  "Catalogo de produtos",
                  "Layout de loja",
                  "Responsivo",
                  "+R$100 por feature",
                ],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-2xl p-8 border-2 ${
                  plan.popular
                    ? "border-[#6c63ff] shadow-lg shadow-[#6c63ff]/10"
                    : "border-gray-100"
                } relative`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#6c63ff] text-white px-4 py-1 rounded-full text-sm font-medium">
                    Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-[#6c63ff] mb-6">
                  {plan.base}
                  <span className="text-base text-gray-400 font-normal">
                    {" "}
                    a partir
                  </span>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-gray-600">
                      <span className="text-[#6c63ff] font-bold">&#10003;</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a2e] text-gray-400 py-8 px-6 text-center">
        <p>
          &copy; {new Date().getFullYear()} SiteGen AI — Todos os direitos
          reservados
        </p>
      </footer>
    </div>
  );
}
