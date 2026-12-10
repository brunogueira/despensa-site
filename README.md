# despensa-site

Landing page da Despensa: https://despensa.online

Astro 7.4.8, site estático, sem cookies. O único script de terceiros é o Cloudflare Web Analytics (conta visitas de forma agregada, sem cookies e sem identificar quem visita), lido pelo painel da Quintal.

```bash
npm install
npm run dev          # desenvolvimento
npm run build        # gera dist/ e confere que não há branco puro
npm run og           # regera og.png e favicons (ICONE=/caminho/icon.png para o apple-touch-icon)
```

- Capturas do app: `src/assets/telas/{ios,android}/<nome>.png` (a versão escura é `escuro-<nome>.png`); o componente `Tela` (dentro de `Phone`) gera webp otimizado. Guarde ali só as capturas que alguma página usa: o Astro copia para o build, sem otimizar, a captura que ninguém usa, e o `lint:colors` reprova o branco da barra de status. As de `public/telas/android/play` são as da ficha do Google Play.
- Cores: espelho de `src/theme/tokens.ts` do app (`src/styles/global.css`). Nada de branco puro (`npm run lint:colors`).
- `/privacidade` e `/termos` vêm de `src/content/*.md`, copiados de `docs/` do repositório do app (a fonte da verdade continua lá). Os `[A PREENCHER]` foram mantidos.
- `/convite/` (`src/pages/convite.astro`): página do convite, `https://despensa.online/convite/#code=ABCD2345`. O código fica no fragmento e nunca chega ao servidor: não ponha script de terceiros nela nem mude o código para query string. Fica sem o contador de visitas (`privada` em `Base.astro`), com noindex e fora do sitemap.
- `public/.well-known/assetlinks.json`: liga o site ao app no Android (App Links do convite), com o SHA-256 da App signing key do Play Console. Como conferir: `docs/seguranca/android.md` do repositório do app, "App Links do convite". O deploy publica pastas que começam com ponto (`withastro/action@v6` usa `include-hidden-files: true`).
- Deploy: GitHub Actions (`.github/workflows/deploy.yml`) para o GitHub Pages; domínio em `public/CNAME`.

