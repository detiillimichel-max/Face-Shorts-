# Face Shorts

PWA de feed vertical para biblioteca de vídeos salvos.

## Uso
Publique em HTTPS ou rode um servidor local. Abra index.html pela URL do servidor. O arquivo salvos.json deve ficar na raiz. O app filtra links de vídeos e remove duplicatas; páginas Facebook são abertas externamente quando não há mídia direta.

## Privacidade
salvos.json pode conter dados pessoais. Não publique dados privados em repositório público sem autorização; prefira biblioteca anonimizada.

## Estrutura
- index.html: tela
- style.css: visual
- js/library.js: leitura e filtragem
- js/feed.js: cards e interação
- js/app.js: inicialização
- manifest.webmanifest: instalação
- sw.js: cache da interface, não do JSON
- icon.svg: ícone
