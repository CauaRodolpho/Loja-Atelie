# Prévia da hero AnaCraft

Branch: `feature/hero-ana-reference`. O carrossel anterior permanece em
`src/layout/Hero.tsx`; a nova versão está em `src/layout/HeroAna.tsx`.
Somente a importação da hero em App.tsx muda para ativar a experiência.
A versão online não foi publicada ou alterada neste trabalho.

## Arte

Gerada com a ferramenta integrada ImageGen usando a referência fornecida pelo
usuário, sem textos ou botões incorporados. Arquivo do projeto:
`src/assets/hero-ana-reference.webp` (2022 × 778, aproximadamente 141 kB).
O PNG original permanece na pasta generated_images do Codex.

Texto, título, coração e botões são HTML/SVG e podem ser alterados sem gerar a
arte novamente. Os botões levam ao catálogo e à página do ateliê.
Esta primeira versão é uma cena estática, sem indicadores de slides fictícios.

## Prompt usado

Create a production website hero background illustration based closely on the attached reference, which is a STYLE AND COMPOSITION REFERENCE, not a request for a website screenshot. Output only the wide background artwork in landscape approximately 2.6:1 aspect ratio. No header, no navigation, NO WORDS, no typography, no lettering, no buttons, no dots, no watermark. The left 50% shows Ana, a friendly adult young Brazilian artisan woman with warm medium brown skin, large expressive brown eyes, beautiful dark curly hair in a high voluminous bun with loose ringlets, wearing a black knit sweater, leaning at her warm wood craft counter, holding a white mug decorated with a cute pink bow kitten illustration, other hand supporting her cheek. Polished charming 3D stylized illustration exactly like reference, warm artisan workshop with shelves, trailing green plants, pastel pink gift boxes, mugs. Foreground wooden keychain rack with pink bow/paw/doll charms and a pink gift with ribbon. Keep face and hands anatomically coherent. Left scene rich and detailed but tasteful. On the RIGHT HALF keep broad uncluttered soft blush-pink subtly luminous negative space for separately coded HTML headline and buttons. The workshop softly dissolves into pink at the center, no hard vertical split. Compose face near x=25%, y=40%, full bun visible, mug visible, foreground objects below. Rightmost 45% must contain only soft pale pink gradient, no props or figures. Match reference warm pink, burgundy aesthetic. This is the background only; every text element will be rendered later by actual HTML.

## Prévia local

`pnpm --filter loja-atelie exec vite --config vite.hero-preview.config.ts`
abre http://localhost:5175. O catálogo é consultado da loja online, com
requisições de escrita bloqueadas pelo proxy da prévia. O servidor normal e a
produção mantêm suas configurações.
