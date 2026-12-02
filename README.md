# Acredite Music
PWA pessoal em português. Player HTML5, Media Session, favoritos, fila e biblioteca local (IndexedDB). Catálogo Audius por API pública, sujeito à disponibilidade e requisitos do serviço. Também suporta arquivos e URLs HTTPS de áudio autorizados. Não extrai áudio do YouTube nem depende da App Store.

## Publicação
Em Settings > Pages, escolha Deploy from a branch, branch master, pasta /(root), Save. Abra o endereço exibido pelo GitHub Pages no Safari. Compartilhar > Adicionar à Tela de Início.

## Validação
Use Testar áudio (amostra original gerada localmente), bloqueie a tela, teste pausa, retomada e troca de faixa. Depois teste busca e reprodução no catálogo. Teste real em iPhone necessário; nenhum comportamento em segundo plano é garantido.

## API própria opcional
Node.js 20+ (sem dependências): `npm start`. O servidor fornece a interface, `GET /api/health`, `GET /api/tracks/search?query=...`, `GET /api/tracks/trending` e `GET /api/tracks/:id/stream` (redirecionamento ao fluxo autorizado do provedor). Se necessário, configure `AUDIUS_API_KEY` no servidor, nunca no código público. No GitHub Pages, `config.js` usa a API pública diretamente; o backend requer hospedagem Node e não roda no Pages. Nenhum serviço pago foi provisionado.
