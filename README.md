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

## v1.1.0 — Catálogo e biblioteca

A versão usa o player HTML5 e a Media Session das versões anteriores. A fila passa à próxima faixa automaticamente. Em falhas de rede, o player tenta recuperar a faixa e avança pela fila se a fonte continuar indisponível. Favoritos, playlists e arquivos importados são guardados neste navegador.

O catálogo inicial reúne 237 gravações cantadas em português e 266 instrumentais. Trinta gravações vocais são hospedadas pelo projeto no GitHub Pages, com reprodução direta em MP3. As demais são servidas pelos publicadores. O aplicativo não insere publicidade. A seção de vídeos usa o player oficial do YouTube.

| Faixas | Origem e condições |
| --- | --- |
| 161 | [Comissão Brasileira de Salmodia](https://salterio.com.br/), incluindo 10 gravações do álbum de 2016. CC0 1.0. |
| 6 | [Saltério de Genebra em Português](https://salteriodegenebra.com.br/). CC0 1.0. |
| 70 | [Ecos da Liberdade](https://www.ecosdaliberdade.com.br/download_musicas_ecosdaliberdade.php). O publicador autoriza livre distribuição na internet. |
| 266 | [AudioTreasure](https://publicdomainaudiobibles.com/Hymns.html). Gravações instrumentais disponibilizadas em domínio público. |

As gravações CC0 hospedadas em \`media/salmos/\` vieram dos ZIPs vocais dos respectivos publicadores. Quando havia várias partes de um salmo, as partes disponíveis foram reunidas em um único MP3. Os MP3 em \`media/ecos/\` foram mantidos como publicados e seu endereço de origem também consta no catálogo. A categoria Harpa Cristã identifica músicas do hinário interpretadas pelos artistas creditados. As capas do aplicativo identificam as categorias.

A importação aceita vários arquivos e ZIPs com entradas armazenadas ou comprimidas com Deflate. Quando a descompressão nativa do navegador está indisponível, o aplicativo usa a biblioteca fflate 0.8.2, distribuída sob licença MIT. O aplicativo confere a integridade das entradas ZIP, verifica se o navegador reconhece o áudio e identifica arquivos repetidos pelo conteúdo, inclusive quando têm nomes diferentes. As gravações ficam no IndexedDB. Abra o aplicativo online uma vez, aguarde sua instalação e depois acesse **Meus louvores** para reproduzir os arquivos importados offline.

O service worker prepara uma versão completa da interface, remove caches antigos do Acredite Music e busca a página atualizada em novos acessos online. Enquanto o aplicativo está aberto, **Atualizar** fica disponível após a troca do service worker. A página só recarrega ao tocar no botão ou ao abrir novamente. Streaming e requisições de faixa de bytes passam direto para a fonte.

Execute \`npm test\` para conferir a integridade do catálogo, a versão e os arquivos essenciais da PWA. Em um iPhone físico, instale pelo Safari e valide reprodução com a tela bloqueada, controles de mídia, pausa e retomada, avanço automático e áudio local em modo avião.

## v1.1.1 — Acesso ao catálogo MP3

**Ouvir catálogo MP3** inicia os louvores diretamente no player nativo. A seção de vídeos mantém o player incorporado e oferece links diretos para o YouTube. No iPhone, a reprodução em segundo plano dos vídeos é um recurso do aplicativo oficial com YouTube Premium. [Ajuda do YouTube para iPhone e iPad](https://support.google.com/youtube/answer/7437614?co=GENIE.Platform%3DiOS&hl=pt-419)
