# Vitrine inicial e Como encomendar

Branch: `feature/home-destaques-encomendas`, criada a partir da main aprovada. Prévia: http://localhost:5174/#produtos. Painel: http://localhost:5173/admin/produtos.

## Comportamento

- A página inicial exibe até seis produtos, em três colunas no computador. As escolhas marcadas pela Ana vêm primeiro; espaços restantes são completados por rodadas entre as categorias visíveis, sem repetir produtos.
- No painel, Produtos → Destacar/Remover destaque; a edição do produto também tem a opção “Destacar na página inicial”. O contador mostra quantas escolhas estão selecionadas.
- Até seis escolhas podem ser salvas. O servidor protege esse limite mesmo com alterações simultâneas em abas diferentes. Produtos arquivados perdem a marcação; produtos em categorias ocultas não podem ser marcados.
- Categorias ocultas e produtos indisponíveis continuam fora da vitrine. Se uma categoria de um destaque for ocultada posteriormente, ele continua administrável e pode ser desmarcado no painel.
- A seção Como encomendar explica escolha, personalização e conversa no WhatsApp. O fluxo continua sem processamento de pagamento online.

## Validação

- 67 testes passaram, incluindo seleção variada/prioridade, preservação de PATCH, publicação obrigatória, autenticação e concorrência no limite de seis.
- Build de loja, painel e API e lint passaram.
- Navegador: seis cartões e três colunas no computador; marcação no painel mudou o primeiro produto da loja; marcação de teste desfeita. Celular de 390 px sem transbordamento horizontal.

## Arquivos de suporte e futura publicação

O repositório Git existente cobre somente `apps/store`. Os arquivos da API e do painel ficam fora desse repositório, na pasta principal do projeto. As mudanças de suporte desta entrega estão preservadas em `docs/home-featured-support.patch`, com caminhos relativos à pasta principal. O patch permite reproduzir essas mudanças sem reestruturar o repositório agora. Na pasta principal, confira com `git apply --check apps/store/docs/home-featured-support.patch` antes de aplicá-lo em uma cópia da base anterior. Na cópia atual as mudanças já estão aplicadas.

A migração `20261210170000_featured_products` adiciona `Product.isFeatured`, iniciando como false. Foi aplicada somente no banco local. Uma futura publicação precisa aplicar essa migração no banco hospedado e publicar loja, painel e API juntos. Nenhuma alteração desta branch foi enviada à main, à Vercel ou ao banco de produção.
