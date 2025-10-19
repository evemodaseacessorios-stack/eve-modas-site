import React, { useState } from "react";
import { motion } from "framer-motion";

// Caminhos do logo e imagem OG (trocar pelo upload final)
const LOGO_URL = "/logo-eve.png";
const OG_IMAGE_URL = "/og-image.jpg";

type Product = { id: number; name: string; price: number; tag: string; img: string };

const products: Product[] = [
  { id: 1, name: "Vestido Midi Floral", price: 189.9, tag: "Lançamento", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, name: "Blazer Alfaiataria", price: 259.9, tag: "Essencial", img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, name: "Bolsa Tiracolo", price: 149.9, tag: "Best‑seller", img: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop" },
  { id: 4, name: "Conjunto Acessórios", price: 89.9, tag: "Kit", img: "https://images.unsplash.com/photo-1520962918287-7448c2878f65?q=80&w=1200&auto=format&fit=crop" },
  { id: 5, name: "Calça Wide Leg", price: 219.9, tag: "Trend", img: "https://images.unsplash.com/photo-1548883354-7622d3df9b42?q=80&w=1200&auto=format&fit=crop" },
  { id: 6, name: "Brincos Argola Lux", price: 59.9, tag: "Novo", img: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1200&auto=format&fit=crop" },
];

function PaymentBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-4 py-2 backdrop-blur shadow-sm">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="opacity-90" aria-hidden>
        <path d="M4 7h16M4 12h10M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function StarRating() {
  return (
    <div className="flex" aria-label="Avaliação 5 de 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.402 8.173L12 18.896l-7.336 3.873 1.402-8.173L.132 9.21l8.2-1.192z" />
        </svg>
      ))}
    </div>
  );
}

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [email, setEmail] = useState("");

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    alert(`Obrigada(o)! ${email} foi cadastrado na newsletter da EVE.`);
    setEmail("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-fuchsia-50 to-indigo-50 text-slate-800">
      {/* TOP BAR */}
      <div className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-2 text-[13px] md:flex-row">
          <p className="opacity-90">Frete grátis acima de R$ 100,00 • Troca em 7 dias</p>
          <div className="flex items-center gap-3">
            <a href="#pagamentos" className="underline underline-offset-2">Pagamentos seguros</a>
            <a href="https://wa.me/5511939036981" target="_blank" rel="noreferrer noopener" className="rounded-full bg-black px-3 py-1 font-semibold text-white hover:bg-black/80 ring-1 ring-white/10" aria-label="Fale no WhatsApp (11) 93903-6981">WhatsApp</a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-white/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Logo EVE Modas e Acessórios" title="EVE Modas e Acessórios" className="h-9 w-9 rounded-xl bg-white/60 p-1 object-contain ring-1 ring-black/5" />
            <div className="leading-tight">
              <h1 className="text-xl font-extrabold tracking-tight">EVE Modas e Acessórios</h1>
              <p className="text-xs uppercase tracking-widest text-slate-500">Moda feminina • Acessórios • Estilo</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 md:flex text-sm font-medium">
            <a href="#colecoes" className="hover:text-slate-900">Coleções</a>
            <a href="#pagamentos" className="hover:text-slate-900">Pagamentos</a>
            <a href="#novidades" className="hover:text-slate-900">Novidades</a>
            <a href="#faq" className="hover:text-slate-900">Dúvidas</a>
            <a href="#contato" className="hover:text-slate-900">Contato</a>
            <a href="https://instagram.com/evemodas427" target="_blank" rel="noreferrer noopener" className="hover:text-slate-900" aria-label="Instagram @evemodas427">Instagram</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50">Entrar</button>
            <button onClick={() => setCartCount((c) => c + 1)} className="relative rounded-full bg-slate-900 px-4 py-2 text-sm text-white shadow hover:bg-slate-800" aria-label="Abrir carrinho">
              Carrinho
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 rounded-full bg-black px-2 py-0.5 text-xs text-white shadow" aria-label={`Itens no carrinho: ${cartCount}`}>{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-fuchsia-300/40 blur-3xl" />
        <div className="absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-200 bg-white/60 px-3 py-1 text-xs font-medium text-fuchsia-700 backdrop-blur">
              Nova Coleção Primavera ✿
            </span>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
              Estilo que celebra você
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              Na <strong>EVE Modas e Acessórios</strong>, cada peça é escolhida para destacar sua personalidade. 
              <span className="ml-1 font-semibold text-fuchsia-700">Você, além de bem‑vindo, é muito especial.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#colecoes" className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-slate-800">Compre agora</a>
              <a href="#contato" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Fale com a Loja</a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs text-slate-500">
              <div className="flex items-center gap-2"><StarRating /> <span>+2.4k clientes felizes</span></div>
              <div>Envio para todo o Brasil</div>
              <div>Troca fácil em 7 dias</div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.05 }}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
              <img
                src="https://images.unsplash.com/photo-1540998145333-e2eef1a9829b?q=80&w=1600&auto=format&fit=crop"
                alt="Coleção EVE Modas e Acessórios"
                loading="lazy"
                className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 right-3 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-700 backdrop-blur">Lookbook 2025</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* COLEÇÕES / PRODUTOS */}
      <section id="colecoes" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight">Destaques da Loja</h3>
            <p className="mt-1 text-sm text-slate-600">Escolhas queridinhas da EVE para você brilhar.</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <button className="rounded-full border border-slate-300 bg-white px-3 py-1.5 hover:bg-slate-50">Todos</button>
            <button className="rounded-full border border-slate-300 bg-white px-3 py-1.5 hover:bg-slate-50">Roupas</button>
            <button className="rounded-full border border-slate-300 bg-white px-3 py-1.5 hover:bg-slate-50">Acessórios</button>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="group overflow-hidden rounded-3xl border border-white/60 bg-white/60 backdrop-blur shadow hover:shadow-md">
              <div className="relative">
                <img src={p.img} alt={p.name} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-white">{p.tag}</span>
                <span className="absolute right-3 top-3 rounded-full bg-black/85 px-3 py-1 text-[11px] font-semibold text-white" aria-label="Frete grátis acima de R$ 100,00">Frete grátis R$100+</span>
                <button onClick={() => setCartCount((c) => c + 1)} className="absolute bottom-3 right-3 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white shadow hover:bg-black/80">Adicionar</button>
              </div>
              <div className="space-y-1 p-4">
                <h4 className="font-semibold leading-tight">{p.name}</h4>
                <p className="text-sm text-slate-600">Disponível em tamanhos P ao GG</p>
                <p className="text-lg font-extrabold tracking-tight">R$ {p.price.toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PAGAMENTOS */}
      <section id="pagamentos" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold tracking-tight">Pagamentos que cabem no seu bolso</h3>
          <p className="mt-1 text-sm text-slate-600">Aceitamos os principais meios de pagamento para sua segurança e praticidade.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <PaymentBadge label="Pix (à vista)" />
          <PaymentBadge label="Cartão de Crédito (Visa, MasterCard, Elo, Amex)" />
          <PaymentBadge label="Cartão de Débito" />
          <PaymentBadge label="Boleto Bancário" />
          <PaymentBadge label="Carteiras Digitais (Apple Pay, Google Pay)" />
          <PaymentBadge label="Link de Pagamento (Mercado Pago, PagSeguro, Stripe)" />
        </div>
        <div className="mt-6 rounded-3xl border border-fuchsia-200 bg-gradient-to-br from-white to-fuchsia-50 p-6">
          <p className="text-sm text-slate-700">
            <strong>Dica:</strong> para ativar os pagamentos online, integre sua loja a um provedor como <em>Mercado Pago</em>, <em>PagSeguro</em> ou <em>Stripe</em>. 
            Você também pode oferecer pagamento pelo WhatsApp enviando um link seguro.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#" className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm hover:bg-slate-50">Conectar Mercado Pago</a>
            <a href="#" className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm hover:bg-slate-50">Conectar PagSeguro</a>
            <a href="#" className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm hover:bg-slate-50">Conectar Stripe</a>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="mx-auto max-w-7xl px-6 py-12" aria-labelledby="depoimentos">
        <div className="mb-6">
          <h3 id="depoimentos" className="text-2xl font-extrabold tracking-tight">Amor em cada detalhe</h3>
          <p className="mt-1 text-sm text-slate-600">Quem compra, volta e recomenda ♥</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Larissa", text: "Peças lindas, bem embaladas e chegaram rapidinho!" },
            { name: "Camila", text: "Atendimento impecável, virei cliente fiel." },
            { name: "Bianca", text: "Qualidade excelente e preço justo. Amei!" },
          ].map((d, i) => (
            <div key={i} className="rounded-3xl border border-white/60 bg-white/70 p-5 backdrop-blur shadow">
              <StarRating />
              <p className="mt-3 text-sm text-slate-700">“{d.text}”</p>
              <p className="mt-2 text-xs font-semibold text-slate-500">— {d.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="novidades" className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid items-center gap-6 rounded-3xl border border-fuchsia-200 bg-gradient-to-br from-white to-fuchsia-50 p-6 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight">Novidades da EVE</h3>
            <p className="mt-1 text-sm text-slate-600">Ganhe 10% de desconto no primeiro pedido. Receba lançamentos, promos e tendências.</p>
          </div>
          <form onSubmit={handleNewsletter} className="flex w-full max-w-md items-center gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none ring-fuchsia-300 focus:ring"
              placeholder="Seu melhor e-mail"
              aria-label="Email para assinar newsletter"
            />
            <button type="submit" className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800">Assinar</button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold tracking-tight">Dúvidas Frequentes</h3>
          <p className="mt-1 text-sm text-slate-600">Tudo para sua experiência ser perfeita.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/60 bg-white/70 p-5 backdrop-blur">
            <h4 className="font-semibold">Quais são os prazos de envio?</h4>
            <p className="mt-1 text-sm text-slate-600">Postamos em até 2 dias úteis. O prazo dos Correios/transportadora varia por região.</p>
          </div>
          <div className="rounded-3xl border border-white/60 bg-white/70 p-5 backdrop-blur">
            <h4 className="font-semibold">Existe frete grátis?</h4>
            <p className="mt-1 text-sm text-slate-600">Sim. Oferecemos frete grátis em pedidos acima de <strong>R$ 100,00</strong>. Abaixo desse valor, o frete é calculado no checkout conforme sua região e transportadora. <em>*Observação:</em> condições e prazos podem variar por CEP e dimensões/peso do pedido; ajuste esta política conforme sua operadora logística.</p>
          </div>
          <div className="rounded-3xl border border-white/60 bg-white/70 p-5 backdrop-blur">
            <h4 className="font-semibold">Quais formas de pagamento?</h4>
            <p className="mt-1 text-sm text-slate-600">Pix, cartões de crédito/débito, boleto e carteiras digitais. Parcelamento conforme regras do emissor.</p>
          </div>
          <div className="rounded-3xl border border-white/60 bg-white/70 p-5 backdrop-blur">
            <h4 className="font-semibold">Como falo com a loja?</h4>
            <p className="mt-1 text-sm text-slate-600">Use o formulário abaixo ou fale pelo WhatsApp (adicione seu número oficial).</p>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold tracking-tight">Fale com a EVE</h3>
          <p className="mt-1 text-sm text-slate-600">Dúvidas sobre tamanhos, cores ou pedidos? Estamos por aqui.</p>
        </div>
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
          <a href="https://instagram.com/evemodas427" target="_blank" rel="noreferrer noopener" className="rounded-full border border-slate-300 bg-white px-3 py-1.5 hover:bg-slate-50" aria-label="Abrir Instagram @evemodas427">@evemodas427</a>
          <a href="mailto:eve.modas.e.acessorios@gmail.com" className="rounded-full border border-slate-300 bg-white px-3 py-1.5 hover:bg-slate-50" aria-label="Enviar e-mail para eve.modas.e.acessorios@gmail.com">eve.modas.e.acessorios@gmail.com</a>
          <a href="https://wa.me/5511939036981" target="_blank" rel="noreferrer noopener" className="rounded-full border border-slate-300 bg-white px-3 py-1.5 hover:bg-slate-50" aria-label="Conversar no WhatsApp (11) 93903-6981">WhatsApp (11) 93903‑6981</a>
        </div>
        <form className="grid gap-4 rounded-3xl border border-white/60 bg-white/70 p-6 backdrop-blur md:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-xs font-semibold">Nome</label>
            <input className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-fuchsia-300 focus:ring" placeholder="Seu nome" />
          </div>
          <div className="grid gap-1">
            <label className="text-xs font-semibold">WhatsApp ou Email</label>
            <input className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-fuchsia-300 focus:ring" placeholder="(11) 9 9999‑9999" />
          </div>
          <div className="md:col-span-2 grid gap-1">
            <label className="text-xs font-semibold">Mensagem</label>
            <textarea rows={4} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-fuchsia-300 focus:ring" placeholder="Como podemos te ajudar?" />
          </div>
          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">Ao enviar, você concorda com nossa política de privacidade.</p>
            <button type="button" className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800">Enviar mensagem</button>
          </div>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/70 bg-white/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Logo EVE" className="h-7 w-7 rounded-lg bg-white/60 p-1 object-contain ring-1 ring-black/5" />
              <h5 className="font-extrabold">EVE Modas e Acessórios</h5>
            </div>
            <p className="mt-2 text-sm text-slate-600">Moda que abraça sua essência. Você, além de bem‑vindo, é muito especial.</p>
          </div>
          <div>
            <h6 className="text-xs font-semibold uppercase tracking-widest text-slate-600">Loja</h6>
            <ul className="mt-2 space-y-1 text-sm">
              <li><a href="#colecoes" className="hover:text-slate-900">Coleções</a></li>
              <li><a href="#pagamentos" className="hover:text-slate-900">Pagamentos</a></li>
              <li><a href="#novidades" className="hover:text-slate-900">Novidades</a></li>
              <li><a href="#faq" className="hover:text-slate-900">Dúvidas</a></li>
              <li><a href="#contato" className="hover:text-slate-900">Contato</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-xs font-semibold uppercase tracking-widest text-slate-600">Atendimento</h6>
            <ul className="mt-2 space-y-1 text-sm">
              <li>Seg a Sex — 9h às 18h</li>
              <li>Envio Brasil inteiro</li>
              <li>Frete grátis acima de R$ 100,00</li>
              <li><a href="mailto:eve.modas.e.acessorios@gmail.com" className="underline underline-offset-2">eve.modas.e.acessorios@gmail.com</a></li>
              <li><a href="https://wa.me/5511939036981" target="_blank" rel="noreferrer noopener" className="underline underline-offset-2">WhatsApp (11) 93903‑6981</a></li>
              <li><a href="https://instagram.com/evemodas427" target="_blank" rel="noreferrer noopener" className="underline underline-offset-2">@evemodas427</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-xs font-semibold uppercase tracking-widest text-slate-600">Pagamentos</h6>
            <ul className="mt-2 space-y-1 text-sm">
              <li>Pix • Cartões • Boleto</li>
              <li>Apple Pay • Google Pay</li>
              <li>Mercado Pago • PagSeguro • Stripe</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/70 bg-white/60">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} EVE Modas e Acessórios — Todos os direitos reservados.</p>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-slate-700">Termos</a>
              <a href="#" className="hover:text-slate-700">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE WHATSAPP */}
      <a
        href="https://wa.me/5511939036981?text=Ol%C3%A1%20EVE%20Modas%2C%20gostei%20de%20um%20produto!"
        target="_blank"
        rel="noreferrer noopener"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-black px-4 py-3 text-white shadow-lg ring-1 ring-white/10 hover:bg-black/80"
        aria-label="Falar no WhatsApp (11) 93903-6981"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
          <path d="M20.52 3.48A11.8 11.8 0 0012.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.56 4.17 1.64 5.98L0 24l6.25-1.64a11.88 11.88 0 005.81 1.5h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.49-8.44zM12.07 21.1a9.1 9.1 0 01-4.64-1.27l-.33-.2-3.71.97.99-3.62-.22-.37a9.04 9.04 0 01-1.38-4.81c0-5 4.06-9.06 9.06-9.06 2.42 0 4.7.94 6.41 2.65a9.01 9.01 0 012.65 6.4c0 5-4.06 9.06-9.06 9.06zm5.24-6.77c-.29-.14-1.7-.84-1.96-.94-.26-.1-.45-.14-.63.14-.18.29-.72.94-.89 1.13-.16.18-.33.21-.62.07-.29-.14-1.22-.45-2.32-1.44-.86-.77-1.44-1.72-1.61-2-.17-.29-.02-.45.12-.6.12-.12.29-.33.43-.5.14-.17.18-.29.27-.48.09-.18.05-.36-.02-.5-.07-.14-.63-1.52-.86-2.08-.22-.53-.45-.46-.63-.47l-.54-.01c-.18 0-.48.07-.73.36-.25.29-.96.94-.96 2.29 0 1.35.99 2.66 1.13 2.85.14.18 1.96 2.99 4.75 4.19.66.28 1.17.45 1.57.57.66.21 1.26.18 1.73.11.53-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.2-.55-.34z"/>
        </svg>
        <span className="text-sm font-semibold">Fale conosco</span>
      </a>

      {/* Schema.org simples (mova para o <head> numa app real) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            name: "EVE Modas e Acessórios",
            slogan: "Você, além de bem‑vindo, é muito especial.",
            url: "https://evemodas.com.br",
            email: "eve.modas.e.acessorios@gmail.com",
            telephone: "+55 11 93903-6981",
            sameAs: ["https://instagram.com/evemodas427"],
            logo: "https://evemodas.com.br/logo-eve.png",
            image: "https://evemodas.com.br/og-image.jpg",
          }),
        }}
      />
    </div>
  );
}
