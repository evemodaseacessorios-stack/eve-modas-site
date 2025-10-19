# EVE Modas e Acessórios — Site (Vite + React + Tailwind)

## Rodar localmente
```bash
npm install
npm run dev
```

## Build para produção (Vercel)
```bash
npm run build
```
Crie um novo projeto na Vercel e importe este repositório.

### Domínio personalizado
**Opção A — Nameservers Vercel (recomendado):**
- Transfira o DNS para a Vercel no painel *Project → Settings → Domains → Transfer to Vercel*.

**Opção B — Manter DNS no registrador (manual):**
- Registros DNS no seu provedor:
  - A (apex): `@ → 76.76.21.21`
  - CNAME (www): `www → cname.vercel-dns.com`
- Volte na Vercel e clique **Verify** no domínio.

### Arquivos estáticos
Coloque estes na pasta `public/`:
- `logo-eve.png` (substituir pelo seu logo)
- `favicon.ico` (32x32)
- `apple-touch-icon.png` (180x180)
- `og-image.jpg` (1200x630)

As referências já estão no `index.html` e no `Schema.org` dentro da App.
