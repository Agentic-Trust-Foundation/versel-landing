import {createHash} from 'node:crypto';
const inbox='info@agentichub.ir';
const root='https://api.agentmail.to/v0/inboxes/'+encodeURIComponent(inbox);
const topics={project:'New project',enterprise:'Enterprise AI',partnership:'Partnership',help:'Support'};
const recent=new Map();
const normalize=(x,n)=>typeof x==='string'&&x.length<=n?x.trim():null;
const emailRE=/^[a-zA-Z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9.-]{0,251}[a-zA-Z0-9])?\.[a-zA-Z]{2,63}$/;
function reply(res,status,data){res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');return res.status(status).json(data)}
function originOK(req){
 const origin=req.headers.origin;
 if(typeof origin!=='string')return false;
 const allowed=new Set(['https://systems.agentichub.ir','https://agentic-systems-visual.vercel.app']);
 if(process.env.VERCEL_URL)allowed.add('https://'+process.env.VERCEL_URL);
 if(process.env.VERCEL_PROJECT_PRODUCTION_URL)allowed.add('https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL);
 return allowed.has(origin)&&req.headers['sec-fetch-site']!=='cross-site';
}
async function provider(path,key,options={}){
 return fetch(root+path,{...options,headers:{Authorization:'Bearer '+key,'Content-Type':'application/json',...options.headers},signal:AbortSignal.timeout(12000)});
}
function rateOK(req,email){
 const now=Date.now();for(const [k,v] of recent)if(v.until<=now)recent.delete(k);
 if(recent.size>2000)return false;
 const ip=String(req.headers['x-vercel-forwarded-for']||req.headers['x-forwarded-for']||'unknown').split(',')[0].trim();
 const keys=['ip:'+ip,'email:'+email.toLowerCase()];
 if(keys.some(k=>(recent.get(k)?.count||0)>=4))return false;
 for(const k of keys){const v=recent.get(k)||{count:0,until:now+600000};v.count++;recent.set(k,v)}return true;
}
export default async function handler(req,res){
 const key=process.env.AGENTMAIL_API_KEY;
 if(req.method==='GET')return reply(res,key?200:503,{ok:!!key});
 if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return reply(res,405,{ok:false,error:'method'})}
 if(!originOK(req))return reply(res,403,{ok:false,error:'origin'});
 if(!/^application\/json(?:\s*;|$)/i.test(String(req.headers['content-type']||'')))return reply(res,415,{ok:false,error:'content_type'});
 if(Number(req.headers['content-length']||0)>16000)return reply(res,413,{ok:false,error:'size'});
 let v=req.body;try{if(typeof v==='string')v=JSON.parse(v)}catch{return reply(res,400,{ok:false,error:'invalid'})}
 if(!v||typeof v!=='object'||Array.isArray(v))return reply(res,400,{ok:false,error:'invalid'});
 if(typeof v.website==='string'&&v.website.trim())return reply(res,400,{ok:false,error:'invalid'});
 const name=normalize(v.name,160),email=normalize(v.email,254),phone=normalize(v.phone??'',40),message=normalize(v.message,3000),requestId=normalize(v.requestId,80);
 if(!name||!email||!emailRE.test(email)||phone===null||!message||!requestId||!/^[a-z0-9-]{16,80}$/i.test(requestId)||!Object.hasOwn(topics,v.topic)||/[\r\n\x00]/.test(name+email+phone))return reply(res,400,{ok:false,error:'invalid'});
 if(!key)return reply(res,503,{ok:false,error:'unavailable'});
 if(!rateOK(req,email)){res.setHeader('Retry-After','600');return reply(res,429,{ok:false,error:'rate_limit'})}
 const reference=createHash('sha256').update(requestId).digest('hex').slice(0,12);
 const subject='Website contact — '+topics[v.topic]+' — '+reference;
 const text=['Website contact request','Reference: '+reference,'Topic: '+topics[v.topic],'Name / organization: '+name,'Email: '+email,'Phone: '+(phone||'—'),'Language: '+(v.lang==='fa'?'fa':'en'),'','Message:',message].join('\n');
 try{
  // Restrict aggregate contact mail volume as a best-effort safeguard; the mailbox is the only destination.
  const qs=new URLSearchParams({limit:'40',labels:'website-contact',after:new Date(Date.now()-86400000).toISOString()});
  const quota=await provider('/messages?'+qs,key);
  if(!quota.ok){console.error('[contact] quota lookup HTTP',quota.status);return reply(res,503,{ok:false,error:'unavailable'})}
  const q=await quota.json();
  if(!Array.isArray(q.messages))return reply(res,503,{ok:false,error:'unavailable'});
  if(q.messages.length>=40){res.setHeader('Retry-After','3600');return reply(res,429,{ok:false,error:'rate_limit'})}
  const sent=await provider('/messages/send',key,{method:'POST',headers:{'Idempotency-Key':'website-contact-'+reference},body:JSON.stringify({to:[inbox],reply_to:[email],subject,text,labels:['website-contact']})});
  if(!sent.ok){console.error('[contact] AgentMail send HTTP',sent.status);return reply(res,sent.status===429?429:502,{ok:false,error:sent.status===429?'rate_limit':'send_failed'})}
  const result=await sent.json();
  if(typeof result.message_id!=='string'||!result.message_id)return reply(res,502,{ok:false,error:'send_failed'});
  console.log('[contact] accepted reference',reference);
  return reply(res,200,{ok:true,reference});
 }catch(e){console.error('[contact] request failed',e?.name||'Error');return reply(res,502,{ok:false,error:'send_failed'})}
}
