# CasaDarte — Loja online de revestimentos de parede

Site de loja online **PT + EN**, com estética escura premium, construído com **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** e **Motion**.

> **Estado:** demonstração funcional. Os dados da empresa, preços, avaliações e contactos são **fictícios/provisórios** e estão assinalados no site e neste README. Substituir antes de publicar.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:3000 → redireciona para /pt
npm run build    # build de produção
npm run start    # servir o build
npm run typecheck
```

Requer Node 20.9+ (testado com Node 26).

## O que está incluído

- **Home** com hero animado (parallax de rato e scroll), faixa de confiança, coleção em bento grid, estúdio de acabamentos interativo, texturas em destaque, como funciona com contadores animados, inspiração, avaliações, FAQ em acordeão e CTA final.
- **Loja** (`/pt/loja`, `/en/shop`) com filtros por estilo de painel e família de acabamento e animação de grelha.
- **Página de produto** (`/pt/produto/[slug]`, `/en/product/[slug]`): 30 acabamentos selecionáveis com pré-visualização ao vivo, vista em ambiente/textura, quantidade, preço por painel e m², adicionar ao carrinho, barra fixa em mobile, ficha técnica, instalação, relacionados e avaliações.
- **Simulador de parede** (`/pt/simulador`, `/en/simulator`): estilo (ripado, plano, painel TV, Roger), acabamento, largura/altura da parede em sliders, luz da sala, LED do painel TV, cálculo automático de área, painéis e estimativa de preço, e adição direta ao carrinho.
- **Inspiração** (`/pt/inspiracao`, `/en/inspiration`): comparação antes/depois arrastável e 6 cenas construídas com as texturas reais.
- **Loja completa**: carrinho persistente (localStorage) com gaveta lateral, barra de envio grátis, cupão `CASA10` (10% acima de 100 €), checkout com validação, envio por zona (Portugal/EU) ou recolha, pagamento (cartão, MB WAY, Multibanco), confirmação de encomenda.
- **Páginas de conteúdo**: como funciona/instalação, FAQ, envios e devoluções, garantia, contacto (formulário com API), termos, privacidade, cookies e livro de reclamações.
- **SEO e acessibilidade**: metadados e hreflang por idioma, JSON-LD (Organization e Product), sitemap, robots, skip link, foco visível, `prefers-reduced-motion`.

## Estrutura

```
src/
  app/
    [locale]/            rotas PT/EN (home, loja/shop, produto/product, simulador/simulator, …)
    api/checkout/        valida e cria a encomenda (demo ou Stripe)
    api/contact/         guarda mensagens do formulário
    sitemap.ts, robots.ts, icon.svg
  components/            header, footer, cart provider/drawer, wall-scene (cenas em CSS),
                         simulator, product-configurator, shop-grid, checkout-form, …
  lib/
    catalog.ts           produtos, acabamentos, preços (cêntimos), multiplicadores
    commerce.ts          carrinho, totais, cupões, portes, IVA, formatação
    dictionaries/        pt.ts (fonte do tipo Dict) e en.ts (traduções)
    i18n.ts              locales, rotas localizadas, slugs legais
    orders.ts            persistência local em .data/*.json
    stripe.ts            Checkout Stripe opcional via REST
  views/                 composições de página
public/textures/         texturas otimizadas em WebP (geradas por scripts/prepare-textures.mjs)
scripts/                 preparação de texturas e captura de ecrã (dev)
```

## Dados fictícios a substituir

| O quê | Onde |
| --- | --- |
| Nome legal, NIF `500 000 000`, morada `Rua das Oficinas 42, 4000-123 Porto` | `src/lib/dictionaries/pt.ts` e `en.ts` (contacto, rodapé, páginas legais) |
| E-mail `geral@casadarte.pt`, telefone `+351 220 000 000`, WhatsApp `+351 910 000 000` | `dictionaries/*`, `src/components/footer.tsx`, `contact-view.tsx`, `faq` |
| Produtos, medidas, preços, stock, avaliações | `src/lib/catalog.ts` (preços em cêntimos, IVA incluído) |
| Textos, FAQ, avaliações, prazos, política de garantia/devoluções | `src/lib/dictionaries/pt.ts` (e depois `en.ts`) |
| Documentos legais (modelo) | `src/lib/dictionaries/*.ts` → `legal` |

Os textos PT são a fonte de verdade dos tipos: ao alterar `pt.ts`, o TypeScript indica os campos em falta em `en.ts`.

### Como os preços são calculados

- Cada produto tem `basePricePerM2` (€/m²) e uma área por painel (`areaM2`).
- Cada acabamento tem um tier (`1`, `2`, `3`) com multiplicador `1`, `1,12`, `1,28`.
- `preço/painel = round(preço/m² × multiplicador × área)`; o checkout recalcula sempre os totais no servidor a partir do catálogo (nunca confia nos preços do cliente).
- Portes: Portugal Continental 29,90 € (grátis acima de 349 €), UE 59,90 € (grátis acima de 699 €), recolha no Porto grátis. IVA 23% incluído.

## Texturas

As imagens em `public/textures/` foram geradas a partir de `../texturas/` (24 vinis + 6 acabamentos Roger) por:

```bash
npm run textures
```

Cada textura tem uma versão completa (`<id>.webp`, até 1100 px) e um thumbnail (`<id>-sm.webp`). Para trocar de imagens, atualize `SOURCES` em `scripts/prepare-textures.mjs`, execute o script e ajuste a lista `finishes` em `src/lib/catalog.ts`.

As cenas de ambiente (`RoomScene`) são desenhadas em CSS com as texturas reais — não há fotos de obras nem imagens geradas.

## Pagamentos e encomendas

- **Sem chaves (por defeito):** o checkout funciona em **modo de demonstração**. A encomenda é validada, calculada e guardada em `.data/orders.json`, e a confirmação mostra-a em `/pt/obrigado?encomenda=…` (ou `/en/thank-you`). Nenhum valor é cobrado.
- **Com Stripe:** copie `.env.example` para `.env.local` e defina `STRIPE_SECRET_KEY` (e `NEXT_PUBLIC_SITE_URL`). Com a chave definida, o pagamento por **cartão** cria uma Checkout Session real (Stripe hosted checkout) e redireciona para `/obrigado?session_id=…`; MB WAY e Multibanco continuam em modo demo. Para produção, adicione também um webhook Stripe para marcar a encomenda como paga.
- **Faturação certificada (Moloni/InvoiceXpress/Vendus) e transportadores (CTT/Nacex)** não estão integrados: são os próximos passos naturais antes de abrir ao público.
- `.data/` está no `.gitignore`; em produção use uma base de dados (ex.: Postgres/SQLite) em vez de ficheiros locais.

## Antes de publicar (checklist)

1. Substituir dados da empresa, contactos, textos, preços e avaliações fictícios.
2. Rever os documentos legais com apoio jurídico e ativar o Livro de Reclamações Eletrónico.
3. Ligar Stripe (e webhook), faturação certificada e transportadores.
4. Trocar `.data` por base de dados e configurar e-mail transacional.
5. Definir `NEXT_PUBLIC_SITE_URL`, publicar (ex.: Vercel) e atualizar o domínio no sitemap/robots.
6. Testar com Lighthouse e com leitores de ecrã.

## Utilitário de capturas (desenvolvimento)

`node scripts/shot.mjs <url> <saida.png> [largura] [altura] [full=0|1] [scrollY]` usa `playwright-core` com o Chromium do Playwright instalado localmente (`~/.cache/ms-playwright/chromium-1255`). Não é necessário em produção.
