'use strict';
const http = require('node:http');
const { createReadStream } = require('node:fs');
const fs = require('node:fs/promises');
const path = require('node:path');
const PORT = Number(process.env.PORT || 3000);
const BASE = 'https://api.audius.co/v1';
const files = new Map([['/','index.html'],['/index.html','index.html'],['/style.css','style.css'],['/app.js','app.js'],['/player-v06.js','player-v06.js'],['/release-06.html','release-06.html'],['/stream-07.html','stream-07.html'],['/louvores-08.html','louvores-08.html'],['/youtube-louvores.html','youtube-louvores.html'],['/icon.svg','icon.svg'],['/manifest.webmanifest','manifest.webmanifest'],['/sw.js','sw.js'],['/catalog-v11.js','catalog-v11.js'],['/vendor/fflate-0.8.2.js','vendor/fflate-0.8.2.js'],['/icon-192.png','icon-192.png'],['/icon-512.png','icon-512.png'],['/cover-salmos.png','cover-salmos.png'],['/cover-hinos.png','cover-hinos.png'],['/cover-adoracao.png','cover-adoracao.png']]);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.png':'image/png'};
const cache=new Map();
function worshipText(value){return (Array.isArray(value)?value.join(' '):String(value??'')).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function isWorship(t){const text=worshipText([t.genre,t.tags,t.title,t.description,t.user?.name,t.artist].filter(Boolean).join(' '));if(/\b(?:non[- ]?christian|anti[- ]?christian|satanic|parody|parodia)\b/.test(text))return false;return /\b(?:gospel|worship|christian|cristaos?|cristas?|louvores?|adoracao|harpa crista|jesus cristo|christian hymns?|praise and worship|musica crista|hinos? cristaos?|cantor cristao)\b/.test(text)}
function freelyStreamable(t){return !!t?.id&&t.is_streamable!==false&&t.is_streamable!=='false'&&t.is_available!==false&&!t.is_delete&&!t.is_scheduled_release&&!t.is_unlisted&&!t.is_purchaseable&&!t.is_premium&&!t.is_stream_gated&&!(Array.isArray(t.allowed_api_keys)&&t.allowed_api_keys.length)&&!(t.stream_conditions&&Object.keys(t.stream_conditions).length)&&t.access?.stream!==false}
function eligible(t){return freelyStreamable(t)&&isWorship(t)}


function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data))}
async function provider(kind,q,limit){
  const u=new URL(BASE+'/tracks/search');u.searchParams.set('limit',String(limit));u.searchParams.set('app_name','AcrediteMusic');u.searchParams.set('query',q||'louvor');u.searchParams.set('includePurchaseable','false');u.searchParams.set('gate_condition','ungated');
  const key=u.href,old=cache.get(key);if(old&&Date.now()-old.at<30000)return old.data;
  const headers={Accept:'application/json'};if(process.env.AUDIUS_API_KEY)headers['x-api-key']=process.env.AUDIUS_API_KEY;
  const upstream=await fetch(u,{headers,signal:AbortSignal.timeout(10000)});
  if(!upstream.ok)throw new Error('Provedor indisponível: '+upstream.status);
  const body=await upstream.json();
  const data={data:(Array.isArray(body.data)?body.data:[]).filter(eligible).map(t=>({id:t.id,title:t.title,user:{name:t.user?.name},artwork:t.artwork,duration:t.duration,is_streamable:t.is_streamable,genre:t.genre,tags:t.tags,description:t.description,stream:t.stream,access:t.access}))};
  if(cache.size>=100)cache.delete(cache.keys().next().value);
  cache.set(key,{at:Date.now(),data});return data;
}

async function serveAudio(req,res,file){
  const stat=await fs.stat(file).catch(err=>{
    if(err.code==='ENOENT')return null;
    throw err;
  });
  if(!stat?.isFile())return json(res,404,{error:'Faixa não encontrada'});
  const size=stat.size;
  const headers={'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Cache-Control':'public, max-age=3600'};
  const range=req.headers.range;
  let start=0,end=size-1,status=200;
  if(range){
    const match=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(match&&(match[1]||match[2])){
      start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
      end=match[1]&&match[2]?Math.min(Number(match[2]),end):end;
    }else start=size;
    if(start>=size||end<start){
      res.writeHead(416,{...headers,'Content-Range':'bytes */'+size});
      return res.end();
    }
    status=206;
    headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
  }
  res.writeHead(status,{...headers,'Content-Length':end-start+1});
  if(req.method==='HEAD')return res.end();
  const stream=createReadStream(file,{start,end});
  res.on('close',()=>stream.destroy());
  stream.on('error',error=>res.destroy(error));
  stream.pipe(res);
}

async function handler(req,res){
  if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD');return json(res,405,{error:'Método não permitido'})}
  let u;try{u=new URL(req.url,'http://localhost')}catch{return json(res,400,{error:'URL inválida'})}
  try{
    if(u.pathname==='/api/health')return json(res,200,{status:'ok',service:'Acredite Music',provider:'Audius'});
    if(u.pathname==='/api/tracks/search'||u.pathname==='/api/tracks/trending'){
      const search=u.pathname.endsWith('/search'),q=(u.searchParams.get('query')||'').trim();
      if(search&&(!q||q.length>160))return json(res,400,{error:'Informe uma busca de até 160 caracteres'});
      const limit=Math.min(50,Math.max(1,Number.parseInt(u.searchParams.get('limit')||'30',10)||30));
      return json(res,200,await provider(search?'search':'trending',q,limit));
    }
    const m=u.pathname.match(/^\/api\/tracks\/([a-zA-Z0-9_-]{1,100})\/stream$/);
    if(m){const target=new URL(BASE+'/tracks/'+encodeURIComponent(m[1])+'/stream');target.searchParams.set('app_name','AcrediteMusic');if(u.searchParams.get('no_redirect')==='true'){target.searchParams.set('no_redirect','true');const upstream=await fetch(target,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(7000)});const result=await upstream.json();return json(res,upstream.status,result)}res.writeHead(302,{Location:target.href,'Cache-Control':'no-store'});return res.end()}
    if(u.pathname==='/config.js'){res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'no-cache'});return res.end('window.ACREDITE_API_BASE = "/api";')}
    if(/^\/media\/(?:salmos|ecos)\/[a-z0-9-]+\.mp3$/.test(u.pathname)){
      return await serveAudio(req,res,path.join(__dirname,u.pathname.slice(1)));
    }
    const file=files.get(u.pathname);
    if(!file)return json(res,404,{error:'Não encontrado'});
    const body=await fs.readFile(path.join(__dirname,file));
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Content-Length':body.length});return res.end(req.method==='HEAD'?undefined:body);
  }catch(e){console.error(e.message);return json(res,502,{error:'Serviço de catálogo indisponível no momento'})}
}
const server=http.createServer(handler);server.listen(PORT,'0.0.0.0',()=>console.log('Acredite Music na porta '+server.address().port));
