// Fetches a direct audio/video file link for the SauceLab converter (CORS helper).
// Only audio/video files, max 100 MB, no streaming sites, no private addresses.
const BLOCK=/(^|\.)(youtube\.com|youtu\.be|googlevideo\.com|ytimg\.com|tiktokcdn\.com|tiktokcdn-us\.com|cdninstagram\.com|fbcdn\.net|scdn\.co|sndcdn\.com|tiktok\.com|instagram\.com|spotify\.com|soundcloud\.com|music\.apple\.com|twitter\.com|x\.com|facebook\.com|fb\.watch|snapchat\.com|twitch\.tv|vimeo\.com|audiomack\.com|deezer\.com|tidal\.com|pandora\.com)$/i;
const PRIV=/^(localhost|0\.|10\.|127\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|\[?::1\]?|\[?f[cd]|\[?fe80)/i;
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Expose-Headers':'Content-Type, Content-Length, Content-Disposition'};
const err=(m,s=400)=>new Response(JSON.stringify({error:m}),{status:s,headers:{...cors,'Content-Type':'application/json'}});
export default async req=>{
  if(req.method==='OPTIONS')return new Response(null,{headers:{...cors,'Access-Control-Allow-Methods':'GET'}});
  const raw=new URL(req.url).searchParams.get('url');let u;try{u=new URL(raw)}catch(e){return err('That isn’t a valid link.')}
  if(!/^https?:$/.test(u.protocol))return err('Only http and https links work.');
  if(PRIV.test(u.hostname))return err('That address isn’t allowed.');
  if(BLOCK.test(u.hostname)||u.searchParams.get('source')==='youtube')return err('SauceLab can’t download from streaming sites. Use a direct file link.');
  let r;try{r=await fetch(u.href,{redirect:'follow',headers:{'User-Agent':'SauceLab-Converter/1.0'}})}catch(e){return err('Couldn’t reach that link.',502)}
  if(!r.ok)return err('That link returned an error ('+r.status+').',502);
  try{const fin=new URL(r.url);if(PRIV.test(fin.hostname)||BLOCK.test(fin.hostname))return err('That link redirects somewhere that isn’t allowed.')}catch(e){}
  const ct=(r.headers.get('content-type')||'').toLowerCase(),len=+(r.headers.get('content-length')||0);
  if(!/^(audio|video)\//.test(ct)&&!/octet-stream|binary/.test(ct))return err(/html/.test(ct)?'That link opens a web page, not a file. Use a direct download link.':'That link isn’t an audio or video file.');
  if(len>100e6)return err('That file is over 100 MB.');
  const h={...cors,'Content-Type':ct||'application/octet-stream','Cache-Control':'no-store'};if(len)h['Content-Length']=String(len);const cd=r.headers.get('content-disposition');if(cd)h['Content-Disposition']=cd;
  return new Response(r.body,{status:200,headers:h});
};
export const config={path:'/api/media'};
