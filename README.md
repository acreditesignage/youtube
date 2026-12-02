# Acredite Music
PWA pessoal em português. Player HTML5, Media Session, favoritos, fila e biblioteca local (IndexedDB). Catálogo Audius por API pública, sujeito à disponibilidade e requisitos do serviço. Também suporta arquivos e URLs HTTPS de áudio autorizados. Não extrai áudio do YouTube nem depende da App Store.

## Publicação
Em Settings > Pages, escolha Deploy from a branch, branch master, pasta /(root), Save. Abra o endereço exibido pelo GitHub Pages no Safari. Compartilhar > Adicionar à Tela de Início.

## Validação
Use Testar áudio (amostra original gerada localmente), bloqueie a tela, teste pausa, retomada e troca de faixa. Depois teste busca e reprodução no catálogo. Teste real em iPhone necessário; nenhum comportamento em segundo plano é garantido.

## API própria opcional
Node.js 20+ (sem dependências): `npm start`. O servidor fornece a interface, `GET /api/health`, `GET /api/tracks/search?query=...`, `GET /api/tracks/trending` e `GET /api/tracks/:id/stream` (redirecionamento ao fluxo autorizado do provedor). Se necessário, configure `AUDIUS_API_KEY` no servidor, nunca no código público. No GitHub Pages, `config.js` usa a API pública diretamente; o backend requer hospedagem Node e não roda no Pages. Nenhum serviço pago foi provisionado.

## Catálogo de louvores (v0.2)
A descoberta e a busca usam consultas gospel, louvor e worship e filtram os resultados pelos metadados cristãos declarados pelo provedor. A classificação é conservadora, mas não constitui revisão humana da letra. Conteúdo pago e não reproduzível é excluído. A biblioteca de arquivos e links é curada pelo usuário. Favoritos antigos não são apagados; os sem identificação cristã ficam fora da lista. O teste de áudio e a lógica do player são preservados. O servidor opcional também filtra a busca e não usa tendências genéricas.

## v0.3 — Indicadores de carregamento
Loader inicial não bloqueante; skeletons durante a busca e troca de categoria; spinner e mensagem do player durante início da reprodução e buffering. Os indicadores refletem eventos reais do áudio, podem ser cancelados e têm feedback de demora/erro. Suporte a prefers-reduced-motion. A reprodução em segundo plano usa a mesma estrutura HTML5 e Media Session; precisa ser retestada no iPhone após a publicação.

## v0.7 — Catálogo independente de hinos
266 gravações instrumentais identificadas no manifesto publicado em https://publicdomainaudiobibles.com/content/mp3/Hymns/chapters.json. O publicador AudioTreasure declara essas gravações em domínio público: https://publicdomainaudiobibles.com/Hymns.html. Catálogo local estático, busca em português para hinos selecionados, MP3 direto por HTTPS do servidor do publicador, favoritos, fila, rádio e biblioteca de arquivos locais. O áudio não foi copiado nem hospedado no GitHub. O catálogo Audius permanece experimental. Página isolada stream-07.html e index.html com script e CSS incorporados; cache v8. Nenhum novo serviço de hospedagem provisionado.

## v0.8 — Louvores cantados em português
14 salmos cantados da Comissão Brasileira de Salmodia (CC0 1.0, https://salterio.com.br/), com links MP3 oficiais e créditos. Catálogo de 280 faixas (266 instrumentais + 14 cantadas), categoria vocal e filtro instrumental. A função de reprodução permanece idêntica à v0.7 validada no iPhone. As gravações continuam hospedadas em seus publicadores. O catálogo de artistas contemporâneos ainda é experimental.

## v0.9 — Louvores em vídeo
Seção separada com seleção de vídeos, busca local, favoritos e links para pesquisa no YouTube. Incorporação pelo player oficial, sem extração de áudio, sem ocultar o vídeo ou seus controles, sem prometer reprodução em segundo plano. O catálogo MP3 continua independente, preservado da versão anterior. Inspiração funcional: Video Lite (navegador nativo para iOS); não foi copiado código proprietário.
