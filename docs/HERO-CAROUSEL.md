# Hero experimental com três cenas

Branch: `feature/hero-ana-carousel`. Prévia local: http://localhost:5174/.

A primeira arte aprovada permanece em `src/assets/hero-ana-reference.webp`. As outras duas foram refinadas com a ferramenta integrada de geração de imagens, mantendo os originais e a hero de produção em `Hero.tsx`.

Arquivos novos: `src/assets/hero-ana-keychains-v2.jpg` e `src/assets/hero-ana-packaging-v2.jpg`. Os PNGs gerados foram codificados em JPEG de qualidade 90 para uso no site (aproximadamente 210 KB e 241 KB). Nenhuma imagem de produto do catálogo foi alterada.

O componente `HeroAna.tsx` agora tem três cenas, textos em HTML, três indicadores discretos, sem barra, setas ou botão de pausa, e troca automática a cada oito segundos e navegação por gesto horizontal. A troca automática pausa durante foco, ponteiro sobre a hero e toque; respeita redução de movimento. Tablet e celular colocam a arte acima do texto para preservar rosto e produtos.

Validação: build, lint e conferência visual no navegador em desktop, celular de 390 px e tablet de 768 px. As três imagens carregaram; seleção dos três indicadores e botão de pausa funcionaram. Produção não publicada nesta alteração.

## Prompts finais — ferramenta integrada

### Chaveiros

Edit target IMAGE 1, keychain banner. IMAGE 2 is the approved style and composition reference. Create the OTHER matching banner for this AnaCraft website collection, polished warm semi-realistic cute digital illustration with the EXACT SAME Ana character: warm medium brown skin, dark curly hair high messy bun, loose curls, big brown eyes, black sweater, small stud earrings. Preserve her keychain demonstration concept from IMAGE 1, silver hardware, square custom keychain and mirror back, tasteful pink craft desk, wooden studio shelves, leafy plants. Refine anatomy of hands and metal hardware, natural face proportions, coherent product details, sophisticated soft lighting, less visual clutter. MATCH IMAGE 2 WIDE panoramic approx 2.6:1 framing, character and keychains fully on LEFT 48 percent, softly fade studio at center to clean blush-pink negative space on RIGHT 50 percent for HTML text overlay. Put NO typography or letters ANYWHERE, no labels, arrows, stickers, watermarks, buttons or UI. Keychain front can have small delicate handdrawn heart motif without words. Keep image sharp and premium, not photoreal human, preserve illustrated identity. Bottom of illustrated scene should include tabletop, don't clip head or keychain. The right half must be truly calm pale blush pink with very subtle texture. Not a mockup of a webpage, only the finished background illustration.

Referências: `hero1.webp` como alvo e `hero-ana-reference.webp` como estilo.

### Embalagem

Edit IMAGE 1 packaging/gift scene to create the third AnaCraft website banner. IMAGES 2 and 3 are approved style and composition references: match their warm premium illustrated aesthetic and same character identity EXACTLY (medium warm brown skin, dark curly hair in high bun and loose ringlets, brown eyes, small studs, black knit sweater). Preserve IMAGE 1's idea: Ana presenting a lovingly wrapped large pink gift box with satin bow in her cozy pastel pink craft studio. Refine graceful natural hands and coherent fingers, bow and gift edges, polish lighting and face detail, less clutter. Recompose to the SAME very wide 2.6:1 panoramic framing as IMAGES 2/3: illustrated Ana and full gift box together in LEFT 48%, wood tabletop, small pink packages, a little keychain and plants; studio gently blends at center into clean pale blush-pink negative space covering RIGHT 50 percent. Keep character head, hands and gift within left side mobile crop. NO TEXT whatsoever, no labels, badges, arrows, lettering, logos, watermarks, UI or buttons. Gift tag may contain only a simple heart symbol. Soft warm light, detailed painterly digital illustration, not photoreal person. Calm professional illustration intended behind HTML text, same tone and palette as references. Do not show webpage mockup, just finished background artwork.

Referências: `hero3.webp` como alvo, arte aprovada e novo banner dos chaveiros como estilo.

## Refinamento de escrita e composição

Textos mais afetivos, títulos com destaque manuscrito, passagem gradual da arte ao fundo rosa por máscara suave, tanto na lateral do desktop quanto na base do celular. Controles reduzidos a três pontos pequenos, mantendo alvos de toque de 44 px e foco visível. Build e lint passaram; composição e navegação conferidas no navegador.
