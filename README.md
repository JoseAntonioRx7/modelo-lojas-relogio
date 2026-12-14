# Modelo Relógios — Website modelo para relojoarias

Template demonstrativo de website premium para lojas de relógios: apresentação cinematográfica com relógio 3D controlado pelo scroll, catálogo editorial, páginas de produto, institucional, journal e contato.

> **Website modelo.** Marca, produtos, especificações, preços e textos são ilustrativos. Nenhum dado de contato real está cadastrado.

---

## Stack e justificativas

| Tecnologia | Por quê |
|---|---|
| React 19 + TypeScript + Vite 8 | Componentização, tipagem dos dados do catálogo e build rápido com code-splitting. |
| React Router 7 | Rotas reais (`/colecao/:slug`, `/journal/:slug`) e filtros via query string. |
| Three.js + React Three Fiber + Drei | Relógio 3D com componentes separados; R3F cuida do ciclo de vida/limpeza de recursos WebGL. Drei fornece `Environment`/`Lightformer` (iluminação de estúdio sem HDR externo), `RoundedBox` e `OrbitControls`. |
| GSAP + ScrollTrigger | Timeline do filme sincronizada (e reversível) com o scroll. |
| Lenis | Scroll suave integrado ao ticker do GSAP. Desligado com `prefers-reduced-motion`. |
| CSS com design tokens | Identidade trocável editando `src/styles/variables.css`. Tailwind não foi usado: o projeto é editorial e de poucos componentes; tokens CSS deixam a troca de marca mais direta. |
| @fontsource | Cormorant Garamond e Jost servidas localmente (sem dependência de CDN). |

Não há biblioteca de animação duplicada: GSAP cobre o scroll; microinterações são CSS.

## Como rodar

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # build de produção (URLs limpas — exige fallback para index.html no servidor)
npm run build:static # build com hash router e base relativa — funciona em qualquer hospedagem estática
npm run preview
```

## Estrutura

```
src/
  config/site.ts            ← marca, contatos, redes, endpoint do formulário, módulos comerciais
  data/                     ← produtos, journal, textos editoriais, capítulos do filme, navegação
  services/                 ← catálogo (troque por CMS/API aqui) e envio de contato
  types/                    ← tipos do catálogo e contratos de comércio (sacola/checkout/estoque)
  styles/                   ← variables.css (tokens), global, layout, home, pages
  animations/
    gsap/setup.ts           ← registro do ScrollTrigger
    scroll/filmTimeline.ts  ← quadros-chave de câmera/relógio por capítulo (desktop e mobile)
    scroll/smoothScroll.ts  ← Lenis
  three/
    models/ProceduralWatch.tsx ← relógio 3D com partes nomeadas (PART_NAMES) e vista explodida
    models/variants.ts         ← variantes visuais dos 3 modelos
    materials/                 ← materiais PBR e texturas de mostrador geradas em canvas
    scenes/                    ← FilmScene (home), ViewerScene (produto), RenderScene (renders)
  components/               ← layout, navegação, filme 3D, seções, coleção, produto, contato, UI
  pages/                    ← Home, Collection, Product, Maison, Journal (+Article), Contact, NotFound
public/assets/
  watches/model-0X/{hero,components,exploded,editorial}/  ← renders do catálogo (WebP 800/1600)
  editorial/                ← fotografias enviadas, otimizadas
scripts/render-watches.mjs  ← gera os renders a partir do modelo 3D
```

## Personalização para uma loja

1. **Marca e contatos** — `src/config/site.ts`. Campos vazios exibem "A configurar"; nada finge funcionar.
2. **Cores e tipografia** — `src/styles/variables.css` (e os imports de fonte em `src/main.tsx`).
3. **Logotipo** — `src/components/navigation/Logo.tsx` (troque o wordmark por um SVG).
4. **Produtos** — `src/data/products.ts`. Especificações e materiais vêm daqui para todas as páginas.
5. **Imagens** — substitua os arquivos em `public/assets/...` mantendo os nomes (`nome-800.webp` e `nome-1600.webp`). Nenhum rebuild de código é necessário para trocar imagens.
6. **Formulário** — defina `contact.formEndpoint` (POST JSON com `name, email, phone, subject, product, message`). Sem endpoint, o formulário informa que o envio não está configurado.
7. **WhatsApp** — defina `contact.whatsapp` (só dígitos, com DDI). Os botões de WhatsApp só aparecem quando configurado.
8. **Modo demonstrativo** — `site.demo = false` remove as marcações de website modelo.
9. **SEO** — `index.html` vem com `noindex` (é uma demo). Remova a meta `robots` ao publicar uma loja real.

## Experiência 3D

- **Modelo procedural.** Nenhum arquivo GLB/GLTF foi fornecido, então o relógio é construído em código: caixa e luneta por torno (lathe) com arestas vivas, alças afuniladas, coroa canelada, mostrador com textura gerada, índices, ponteiros, cristal, fundo de safira, movimento (platina, tambor, trem de engrenagens, escape, balanço com espiral, pontes com rubis, rotor) e pulseira. É uma **representação estilizada**, não um calibre real.
- **Capítulos** (`src/data/film.ts` + `filmTimeline.ts`): The Watch → The Details → The Movement → Exploded View → Reconstruction → Final Presentation. Tudo reversível.
- **Trocar por um modelo oficial:** carregue o GLB com `useGLTF` e mapeie as malhas para os grupos de `PART_NAMES` em `ProceduralWatch.tsx`. Os deslocamentos da vista explodida estão na constante `EXPLODE`.
- **Performance:** cena 3D carregada sob demanda; render pausado (`frameloop="never"`) quando a seção sai da tela; qualidade reduzida (DPR, sombras, segmentos) em dispositivos modestos; materiais, texturas e geometrias liberados ao desmontar.
- **Fallbacks:** sem WebGL ou com `prefers-reduced-motion`, a Home exibe uma versão estática com os renders.

### Regenerar os renders do catálogo

```bash
npm run dev
npx playwright install chromium   # primeira vez
npm run render                    # ou: node scripts/render-watches.mjs model-02
```

## Imagens fornecidas — atenção antes do uso comercial

- As fotografias em `public/assets/editorial/` vieram do briefing. **Confirme a origem e a licença** antes de usar comercialmente.
- `case-profile` mostra uma coroa com emblema ("N" em escudo) que pode pertencer a uma marca existente — substitua antes de publicar.
- Uma imagem do briefing exibia o logotipo e o nome de uma marca real (Breitling) e **não foi incluída**.
- Os renders dos produtos são do modelo 3D procedural e estão identificados como "renderização ilustrativa".

## Preparado para (não implementado nesta versão)

Sacola, favoritos, checkout, pagamentos, estoque e CMS: ver `src/types/commerce.ts`, `site.commerce` e `src/services/catalog.ts`. Não há pagamentos ou envios simulados.

---

Desenvolvido por TIentrega.
