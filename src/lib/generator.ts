import { SiteFormData, ComplexityAnalysis, GeneratedFiles } from "./types";

/**
 * Gera os arquivos HTML, CSS e JS do site com base nos dados do formulário.
 * Versão mock que gera sites estáticos sem chamar API de IA.
 * @param formData - Dados do formulário do cliente
 * @param complexity - Análise de complexidade calculada
 */
export function generateSite(
  formData: SiteFormData,
  complexity: ComplexityAnalysis
): GeneratedFiles {
  const generators: Record<string, () => GeneratedFiles> = {
    landing: () => generateLanding(formData, complexity),
    ecommerce: () => generateEcommerce(formData, complexity),
    blog: () => generateBlog(formData, complexity),
  };

  const generator = generators[formData.tipo];
  if (!generator) {
    return generateLanding(formData, complexity);
  }

  return generator();
}

function generateLanding(
  formData: SiteFormData,
  complexity: ComplexityAnalysis
): GeneratedFiles {
  const hasContact = complexity.features.includes("formulário de contato");
  const hasTestimonials = complexity.features.includes("depoimentos");
  const hasFaq = complexity.features.includes("FAQ");
  const hasGallery = complexity.features.includes("galeria");

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(formData.descricao.slice(0, 60))}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="hero">
    <nav class="nav">
      <div class="logo">Meu Site</div>
      <ul class="nav-links">
        <li><a href="#sobre">Sobre</a></li>
        ${hasGallery ? '<li><a href="#galeria">Galeria</a></li>' : ""}
        ${hasTestimonials ? '<li><a href="#depoimentos">Depoimentos</a></li>' : ""}
        ${hasContact ? '<li><a href="#contato">Contato</a></li>' : ""}
      </ul>
    </nav>
    <div class="hero-content">
      <h1>${escapeHtml(formData.descricao.slice(0, 80))}</h1>
      <p>Seu site profissional, criado com inteligência artificial.</p>
      <a href="#sobre" class="btn-primary">Saiba Mais</a>
    </div>
  </header>

  <section id="sobre" class="section">
    <h2>Sobre</h2>
    <p>${escapeHtml(formData.descricao)}</p>
  </section>

  ${
    hasGallery
      ? `<section id="galeria" class="section section-alt">
    <h2>Galeria</h2>
    <div class="gallery">
      <div class="gallery-item"><div class="placeholder">Imagem 1</div></div>
      <div class="gallery-item"><div class="placeholder">Imagem 2</div></div>
      <div class="gallery-item"><div class="placeholder">Imagem 3</div></div>
      <div class="gallery-item"><div class="placeholder">Imagem 4</div></div>
    </div>
  </section>`
      : ""
  }

  ${
    hasTestimonials
      ? `<section id="depoimentos" class="section">
    <h2>Depoimentos</h2>
    <div class="testimonials">
      <div class="testimonial-card">
        <p>"Excelente serviço! Recomendo a todos."</p>
        <span>— Maria S.</span>
      </div>
      <div class="testimonial-card">
        <p>"Profissional e rápido. Superou minhas expectativas."</p>
        <span>— João P.</span>
      </div>
      <div class="testimonial-card">
        <p>"O melhor investimento que fiz para meu negócio."</p>
        <span>— Ana L.</span>
      </div>
    </div>
  </section>`
      : ""
  }

  ${
    hasFaq
      ? `<section id="faq" class="section section-alt">
    <h2>Perguntas Frequentes</h2>
    <div class="faq-list">
      <div class="faq-item">
        <h3 class="faq-question">Como funciona?</h3>
        <p class="faq-answer">Nosso serviço é simples e rápido. Basta descrever o que precisa.</p>
      </div>
      <div class="faq-item">
        <h3 class="faq-question">Qual o prazo de entrega?</h3>
        <p class="faq-answer">Sites são gerados em menos de 2 minutos.</p>
      </div>
    </div>
  </section>`
      : ""
  }

  ${
    hasContact
      ? `<section id="contato" class="section">
    <h2>Contato</h2>
    <form class="contact-form" id="contactForm">
      <input type="text" placeholder="Seu nome" required>
      <input type="email" placeholder="Seu email" required>
      <textarea placeholder="Sua mensagem" rows="4" required></textarea>
      <button type="submit" class="btn-primary">Enviar</button>
    </form>
  </section>`
      : ""
  }

  <footer class="footer">
    <p>&copy; ${new Date().getFullYear()} - Todos os direitos reservados</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

  const css = generateCSS("landing");
  const js = generateJS(hasContact);

  return { html, css, js };
}

function generateEcommerce(
  formData: SiteFormData,
  complexity: ComplexityAnalysis
): GeneratedFiles {
  const hasCart = complexity.features.includes("carrinho");
  const hasFilters = complexity.features.includes("filtros");
  const hasSearch = complexity.features.includes("busca");

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(formData.descricao.slice(0, 60))} - Loja</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="shop-header">
    <nav class="nav">
      <div class="logo">🛍️ Minha Loja</div>
      <div class="nav-actions">
        ${hasSearch ? '<input type="search" placeholder="Buscar produtos..." class="search-bar">' : ""}
        ${hasCart ? '<button class="cart-btn" id="cartBtn">🛒 <span id="cartCount">0</span></button>' : ""}
      </div>
    </nav>
  </header>

  <main class="shop-layout">
    ${
      hasFilters
        ? `<aside class="filters">
      <h3>Filtros</h3>
      <div class="filter-group">
        <h4>Categoria</h4>
        <label><input type="checkbox" checked> Todos</label>
        <label><input type="checkbox"> Eletrônicos</label>
        <label><input type="checkbox"> Roupas</label>
        <label><input type="checkbox"> Acessórios</label>
      </div>
      <div class="filter-group">
        <h4>Preço</h4>
        <label><input type="radio" name="price" checked> Todos</label>
        <label><input type="radio" name="price"> Até R$50</label>
        <label><input type="radio" name="price"> R$50 - R$200</label>
        <label><input type="radio" name="price"> Acima de R$200</label>
      </div>
    </aside>`
        : ""
    }

    <div class="products-grid">
      ${[1, 2, 3, 4, 5, 6]
        .map(
          (i) => `
      <div class="product-card">
        <div class="product-image placeholder">Produto ${i}</div>
        <div class="product-info">
          <h3>Produto ${i}</h3>
          <p class="product-price">R$ ${(i * 49.9).toFixed(2)}</p>
          ${hasCart ? `<button class="btn-primary add-to-cart" data-id="${i}">Adicionar ao Carrinho</button>` : `<button class="btn-primary">Comprar</button>`}
        </div>
      </div>`
        )
        .join("")}
    </div>
  </main>

  <footer class="footer">
    <p>&copy; ${new Date().getFullYear()} - Todos os direitos reservados</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

  const css = generateCSS("ecommerce");
  const js = generateEcommerceJS(hasCart, hasSearch);

  return { html, css, js };
}

function generateBlog(
  formData: SiteFormData,
  complexity: ComplexityAnalysis
): GeneratedFiles {
  const hasSearch = complexity.features.includes("busca");
  const hasCategories = complexity.features.includes("categorias");
  const hasSidebar = complexity.features.includes("sidebar");

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(formData.descricao.slice(0, 60))} - Blog</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="blog-header">
    <nav class="nav">
      <div class="logo">📝 Meu Blog</div>
      <ul class="nav-links">
        <li><a href="#">Início</a></li>
        ${hasCategories ? '<li><a href="#categorias">Categorias</a></li>' : ""}
        <li><a href="#">Sobre</a></li>
      </ul>
      ${hasSearch ? '<input type="search" placeholder="Buscar artigos..." class="search-bar">' : ""}
    </nav>
  </header>

  <main class="blog-layout">
    <div class="posts-list">
      ${[1, 2, 3, 4]
        .map(
          (i) => `
      <article class="post-card">
        <div class="post-image placeholder">Artigo ${i}</div>
        <div class="post-content">
          ${hasCategories ? `<span class="post-category">Categoria ${i}</span>` : ""}
          <h2>Título do Artigo ${i}</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <div class="post-meta">
            <span>📅 ${new Date().toLocaleDateString("pt-BR")}</span>
            <a href="#" class="read-more">Ler mais →</a>
          </div>
        </div>
      </article>`
        )
        .join("")}
    </div>

    ${
      hasSidebar
        ? `<aside class="sidebar">
      <div class="sidebar-widget">
        <h3>Sobre o Blog</h3>
        <p>${escapeHtml(formData.descricao.slice(0, 120))}</p>
      </div>
      ${
        hasCategories
          ? `<div class="sidebar-widget">
        <h3>Categorias</h3>
        <ul class="category-list">
          <li><a href="#">Tecnologia (5)</a></li>
          <li><a href="#">Negócios (3)</a></li>
          <li><a href="#">Lifestyle (7)</a></li>
          <li><a href="#">Dicas (4)</a></li>
        </ul>
      </div>`
          : ""
      }
      <div class="sidebar-widget">
        <h3>Newsletter</h3>
        <form class="newsletter-form">
          <input type="email" placeholder="Seu email">
          <button type="submit" class="btn-primary">Inscrever</button>
        </form>
      </div>
    </aside>`
        : ""
    }
  </main>

  <footer class="footer">
    <p>&copy; ${new Date().getFullYear()} - Todos os direitos reservados</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

  const css = generateCSS("blog");
  const js = `document.addEventListener('DOMContentLoaded', function() {
  // Search functionality
  const searchBar = document.querySelector('.search-bar');
  if (searchBar) {
    searchBar.addEventListener('input', function(e) {
      const query = e.target.value.toLowerCase();
      document.querySelectorAll('.post-card').forEach(function(card) {
        const title = card.querySelector('h2').textContent.toLowerCase();
        card.style.display = title.includes(query) || query === '' ? 'flex' : 'none';
      });
    });
  }

  // Newsletter form
  const nlForm = document.querySelector('.newsletter-form');
  if (nlForm) {
    nlForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Inscrição realizada com sucesso!');
      nlForm.reset();
    });
  }
});`;

  return { html, css, js };
}

function generateCSS(type: string): string {
  const base = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  color: #1a1a2e;
  background: #fafafa;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: #6c63ff;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-links a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #6c63ff;
}

.btn-primary {
  background: linear-gradient(135deg, #6c63ff 0%, #4834d4 100%);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(108, 99, 255, 0.4);
}

.section {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section h2 {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #1a1a2e;
}

.section-alt {
  background: #f0f0ff;
  max-width: 100%;
  padding: 4rem calc((100% - 1200px) / 2 + 2rem);
}

.placeholder {
  background: linear-gradient(135deg, #e8e6ff 0%, #d4d0ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c63ff;
  font-weight: 600;
  border-radius: 8px;
  min-height: 200px;
}

.footer {
  text-align: center;
  padding: 2rem;
  background: #1a1a2e;
  color: #aaa;
  margin-top: 2rem;
}

.search-bar {
  padding: 0.5rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
  width: 250px;
  transition: border-color 0.3s;
}

.search-bar:focus {
  outline: none;
  border-color: #6c63ff;
}

@media (max-width: 768px) {
  .nav { flex-direction: column; gap: 1rem; }
  .nav-links { gap: 1rem; }
  .search-bar { width: 100%; }
}`;

  const typeStyles: Record<string, string> = {
    landing: `
.hero {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
}

.hero .nav { flex: 0; }
.hero .logo { color: white; }
.hero .nav-links a { color: #ddd; }
.hero .nav-links a:hover { color: #6c63ff; }

.hero-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.8;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.gallery-item .placeholder {
  aspect-ratio: 1;
}

.testimonials {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.testimonial-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
}

.testimonial-card p {
  font-style: italic;
  margin-bottom: 1rem;
  color: #555;
}

.testimonial-card span {
  font-weight: 600;
  color: #6c63ff;
}

.faq-list { max-width: 700px; }

.faq-item {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.faq-question {
  cursor: pointer;
  color: #1a1a2e;
  margin-bottom: 0.5rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 500px;
}

.contact-form input,
.contact-form textarea {
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: #6c63ff;
}

@media (max-width: 768px) {
  .hero-content h1 { font-size: 2rem; }
}`,
    ecommerce: `
.shop-header {
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.cart-btn {
  background: #6c63ff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}

.shop-layout {
  display: flex;
  max-width: 1200px;
  margin: 2rem auto;
  gap: 2rem;
  padding: 0 2rem;
}

.filters {
  width: 250px;
  flex-shrink: 0;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  height: fit-content;
  position: sticky;
  top: 80px;
}

.filter-group {
  margin-bottom: 1.5rem;
}

.filter-group h4 {
  margin-bottom: 0.5rem;
  color: #333;
}

.filter-group label {
  display: block;
  padding: 0.25rem 0;
  cursor: pointer;
  color: #555;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  flex: 1;
}

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.product-image {
  aspect-ratio: 1;
  font-size: 1.2rem;
}

.product-info {
  padding: 1rem;
}

.product-info h3 {
  margin-bottom: 0.5rem;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #6c63ff;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .shop-layout { flex-direction: column; }
  .filters { width: 100%; position: static; }
  .products-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
}`,
    blog: `
.blog-header {
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
}

.blog-layout {
  display: flex;
  max-width: 1200px;
  margin: 2rem auto;
  gap: 2rem;
  padding: 0 2rem;
}

.posts-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.post-card {
  display: flex;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  transition: transform 0.2s;
}

.post-card:hover {
  transform: translateY(-2px);
}

.post-image {
  width: 250px;
  min-height: 200px;
  flex-shrink: 0;
}

.post-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.post-category {
  background: #e8e6ff;
  color: #6c63ff;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  width: fit-content;
  margin-bottom: 0.5rem;
}

.post-content h2 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 1rem;
  color: #888;
  font-size: 0.9rem;
}

.read-more {
  color: #6c63ff;
  text-decoration: none;
  font-weight: 600;
}

.sidebar {
  width: 300px;
  flex-shrink: 0;
}

.sidebar-widget {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  margin-bottom: 1.5rem;
}

.sidebar-widget h3 {
  margin-bottom: 1rem;
  color: #1a1a2e;
}

.category-list {
  list-style: none;
}

.category-list li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.category-list a {
  text-decoration: none;
  color: #555;
  transition: color 0.3s;
}

.category-list a:hover {
  color: #6c63ff;
}

.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.newsletter-form input {
  padding: 0.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .blog-layout { flex-direction: column; }
  .sidebar { width: 100%; }
  .post-card { flex-direction: column; }
  .post-image { width: 100%; min-height: 150px; }
}`,
  };

  return base + (typeStyles[type] || typeStyles.landing);
}

function generateJS(hasContact: boolean): string {
  return `document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  ${
    hasContact
      ? `// Contact form
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Mensagem enviada com sucesso!');
      form.reset();
    });
  }`
      : ""
  }

  // FAQ toggle
  document.querySelectorAll('.faq-question').forEach(function(q) {
    q.addEventListener('click', function() {
      var answer = this.nextElementSibling;
      answer.style.display = answer.style.display === 'none' ? 'block' : 'none';
    });
  });
});`;
}

function generateEcommerceJS(hasCart: boolean, hasSearch: boolean): string {
  return `document.addEventListener('DOMContentLoaded', function() {
  ${
    hasCart
      ? `// Cart functionality
  var cartCount = 0;
  var cartCountEl = document.getElementById('cartCount');

  document.querySelectorAll('.add-to-cart').forEach(function(btn) {
    btn.addEventListener('click', function() {
      cartCount++;
      if (cartCountEl) cartCountEl.textContent = cartCount;
      this.textContent = 'Adicionado ✓';
      this.style.background = '#27ae60';
      var self = this;
      setTimeout(function() {
        self.textContent = 'Adicionar ao Carrinho';
        self.style.background = '';
      }, 1500);
    });
  });

  var cartBtn = document.getElementById('cartBtn');
  if (cartBtn) {
    cartBtn.addEventListener('click', function() {
      alert('Carrinho: ' + cartCount + ' item(ns)');
    });
  }`
      : ""
  }

  ${
    hasSearch
      ? `// Search
  var searchBar = document.querySelector('.search-bar');
  if (searchBar) {
    searchBar.addEventListener('input', function(e) {
      var query = e.target.value.toLowerCase();
      document.querySelectorAll('.product-card').forEach(function(card) {
        var name = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = name.includes(query) || query === '' ? 'block' : 'none';
      });
    });
  }`
      : ""
  }
});`;
}

/** Escapa caracteres HTML para prevenir XSS */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
