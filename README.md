# Mila | Body Piercing Piracicaba (prévia LRGZ)

Prévia em https://azeugral.github.io/mila-piercer/ (noindex). Feita a partir do Instagram @mila.piercerr em 27/11/2026.

- **Hero (v2, 27/11):** vitrine detalhada da loja Nuvemshop. 6 joias em destaque (produtos com a tag "destaque") trocam sozinhas a cada 5,5 s até a pessoa mexer; cada uma com foto grande reescalada + close de detalhe, preço, parcelas, variação, estoque, quantidade, "Adicionar à sacola" e ficha (material, indicação, garantia, entrega). v3 (27/11): site em 100% da largura. Hero começa direto na vitrine (lista | foto de ponta a ponta | ficha de compra); logo depois a história dela com o agendamento na mesma seção (foto fixa à esquerda); depois todas as joias, perfurações, cuidados, dúvidas (2 colunas) e estúdio (mapa de ponta a ponta).
- **Loja:** simulação de integração com a Nuvemshop. Os dados ficam em `js/loja.js`, no formato da API de produtos (variantes, estoque, preço). Tem vitrine com filtros, "Sem estoque" + "Avise-me" pelo WhatsApp, "Últimas unidades", variação prata/dourado e 14K/18K sob encomenda, e "Comprar na loja", que abre a joia na loja da Nuvemshop já na variação escolhida (`store.url` em `js/loja.js`; vazio na prévia = mostra um aviso).
- **Escopo da integração (27/11, Daniel):** só LEITURA da Nuvemshop: catálogo, preços, estoque e disponibilidade. Sem sacola, frete ou checkout no site; tudo isso fica na loja dela.
- **Formulário:** "Agendar perfuração" envia para wa.me/5519982014669.

## CONFIRMAR
- Catálogo, preços e estoque reais da loja. Os de hoje são ilustrativos, tirados das fotos das joias do perfil.
- Parcelamento (4x sem juros?): a simulação usa valor de exemplo.
- Endereço da loja Nuvemshop dela (para `store.url`).
- Se a loja vende só para perfuração cicatrizada (texto atual) e se faz envio.
- Horários de atendimento.
- Nome no site: "Mila", "Mila Piercer" ou "Mila Piercing".
- Quais joias ficam em destaque no topo e o "Indicada para" de cada uma.
- Uso das fotos de clientes (todas já publicadas no perfil dela).

## v4 (27/11)
- Hero enxuto: título + "Comprar na loja" / "Agendar perfuração" à esquerda, foto emoldurada no centro passando 12 joias a cada 2,4 s (pausa com o mouse em cima), nome + preço + "Comprar esta joia" (abre a joia) à direita.
- História + agendamento logo acima de Dúvidas, com o retrato da pinça (post 001, fundo limpo).
- Todas as fotos com moldura (passe-partout branco + filete dourado).

## Pronto para a loja real (03/12)
- Filtro **Por furo** na vitrine, montado sozinho a partir das tags `furo:<local>` da Nuvemshop (via Hub, campo `local`). Só aparece se houver 2 furos ou mais. O furo também aparece no card, na ficha e no hero ("Para hélix, flat ou conch").
- Site blindado para dados reais: joia sem foto ou sem variação não entra; categoria vazia some; variação com mais de um atributo aparece inteira ("Dourado · 8 mm"); sem destaques, o hero usa as primeiras joias com estoque; esgotadas vão para o fim da vitrine; parcelas vêm da loja (1x = "no Pix ou cartão").
- O aviso "Prévia" da vitrine some sozinho quando o catálogo vem do Hub.
- Textos: sem retirada no estúdio (ela não quer); 2 dúvidas novas sobre a loja (joia não é para perfuração nova; compra, frete e rastreio).
- Dados do negócio (schema.org) para o Google.

## Para ir ao ar (quando a loja e o domínio existirem)
1. Loja criada e app do Hub instalado (convite `ns:convite:<código>` → cliente `mila`). Conferir `https://hub.lrgz.com.br/v1/catalogo/mila`.
2. `index.html`: `data-hub-loja="mila"`.
3. Atualizar a cópia fixa `js/loja.js` com o catálogo real (reserva se o Hub cair), com `store.url` da loja.
4. Domínio: arquivo `CNAME` com o domínio; no Registro.br, `A`/`AAAA` do GitHub Pages (185.199.108-111.153) e `CNAME www → azeugral.github.io`; ativar HTTPS no Pages.
5. Trocar `noindex, nofollow` por indexação, `og:image` e `canonical` com URL absoluta do domínio, criar `robots.txt` e `sitemap.xml`.
6. Ver de novo no celular (390 px) e testar uma compra até o checkout.

## Provador "Monte seu projeto" (03/12)
- Seção logo depois das joias (`#provador`). Desenho em traço (SVG, sem foto): orelha com 11 furos (hélix, mid-hélix, forward hélix, flat, rook, daith, conch, trágus, lóbulo 1–3) e tronco com mamilos e umbigo.
- Tocar num furo lista as joias da loja que servem nele, pelas tags `furo:<local>` da Nuvemshop (mesmo campo `local` do filtro). Sem joia para o furo: "Quero indicação da Mila".
- A joia aparece no desenho na cor da variação (prata ou dourado) e no formato do tipo: argola, cluster, ponto de luz ou pendente.
- "Seu projeto": lista com preço, "Ver joia" (abre a ficha com o link da loja), total e parcelas; escolha "quero fazer / já tenho os furos"; envio pelo WhatsApp com a lista pronta.
- Furos e posições em `SPOTS` (js/main.js). Nome do furo na tag precisa bater com `t` (sem diferença de acento/maiúscula): "furo:Hélix", "furo:Mid-hélix", "furo:Forward hélix", "furo:Mamilo", "furo:Umbigo"...
