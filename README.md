# Face Shorts

PWA de feed vertical para biblioteca de vídeos salvos.

## Uso
Publique em HTTPS ou rode um servidor local. O arquivo salvos.json deve ficar na raiz. O app filtra links de vídeos e remove duplicatas; páginas Facebook são abertas externamente quando não há mídia direta.

## Feed híbrido
Use Importar vídeos para selecionar arquivos do aparelho. O catálogo é salvo em localStorage e os arquivos no Cache Storage do navegador, separados do cache da interface. O navegador pode remover dados sob pressão de espaço; não é armazenamento permanente garantido. O roteador apresenta um vídeo local seguido de até dois Facebook, até uma fila acabar. Sem uma origem, usa a outra. Novos arquivos não assistidos têm prioridade na próxima atualização do feed. A importação é manual; Bluetooth nativo ainda não foi implementado.

## Privacidade
salvos.json pode conter dados pessoais. Não publique dados privados em repositório público sem autorização; prefira biblioteca anonimizada.

## Estrutura
- index.html: tela
- style.css: visual
- js/library.js: leitura Facebook
- js/feed-router.js: mistura das filas
- js/local-library.js: armazenamento local
- js/feed.js: cards e interação
- js/app.js: inicialização
- manifest.webmanifest: instalação
- sw.js: cache da interface, não do JSON nem remoção da biblioteca
- icon.svg: ícone
- tests/feed-router.test.mjs: testes do roteador (node --experimental-default-type=module tests/feed-router.test.mjs)
