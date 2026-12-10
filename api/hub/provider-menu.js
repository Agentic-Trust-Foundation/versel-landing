/* V8 public provider menu lookup — read-only, disabled until explicitly approved upstream. */
const valid=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(x);
const string=(x,n=160)=>typeof x==="string"?x.replace(/[\x00-\x1f\x7f]/g," ").trim().slice(0,n):"";
const object=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
const send=(res,status,body)=>{res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","private, no-store");return res.status(status).json(body)};
function approvedEndpoint(env){
 if(env.HUB_PUBLIC_MENU_APPROVED!=="true"||!env.HUB_PROVIDER_MENU_ENDPOINT||!env.HUB_PROVIDER_MENU_ALLOWED_HOST)throw Error("unconfigured");
 const host=env.HUB_PROVIDER_MENU_ALLOWED_HOST;
 if(!/^[a-z0-9][a-z0-9.-]{2,253}$/i.test(host)||!host.includes(".")||/\.(local|internal|localhost)$/i.test(host)||/^\d+(?:\.\d+){3}$/.test(host))throw Error("unsafe_host");
 const url=new URL(env.HUB_PROVIDER_MENU_ENDPOINT);
 if(url.protocol!=="https:"||url.hostname!==host.toLowerCase()||url.port||url.username||url.password||url.search||url.hash)throw Error("unsafe_endpoint");
 return url;
}
const date=x=>{const t=typeof x==="string"&&x.length<64?Date.parse(x):NaN;return Number.isFinite(t)?new Date(t).toISOString():null};
const urlOf=x=>{try{const u=new URL(String(x));return u.protocol==="https:"&&!u.username&&!u.password&&!u.port?u.href.slice(0,800):null}catch{return null}};
function itemPrice(x){const a=typeof x.price_amount==="number"&&Number.isFinite(x.price_amount)?String(x.price_amount):string(x.price_amount,32),u=string(x.price_unit,32);return u&&/^\d{1,18}(?:\.\d{1,4})?$/.test(a)?{price_amount:a,price_unit:u}:{price_amount:null,price_unit:null}}
function normalize(x,p,s){
 if(!object(x)||x.provider_id!==p||x.service_id!==s||!valid(x.catalog_revision)||!Array.isArray(x.items))throw Error("contract_mismatch");
 const seen=new Set(),items=[];
 for(const a of x.items){if(!object(a)||!valid(a.id)||!string(a.title)||seen.has(a.id))continue;seen.add(a.id);items.push({id:a.id,title:string(a.title),description:string(a.description,240),...itemPrice(a),source_url:urlOf(a.source_url),last_seen:date(a.last_seen),availability:"unknown",order_allowed:false});if(items.length>=30)break}
 return{provider_id:p,service_id:s,catalog_revision:x.catalog_revision,provider_name:string(x.provider_name),service_name:string(x.service_name),terms:string(x.terms,500),source_url:urlOf(x.source_url),last_seen:date(x.last_seen),items,partial:x.items.length>30,order_allowed:false}
}
async function bounded(response){
 if(Number(response.headers.get("content-length"))>200000||!response.body)throw Error("body");
 const reader=response.body.getReader(),decoder=new TextDecoder();let bytes=0,s="";
 try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>200000){await reader.cancel();throw Error("oversize")}s+=decoder.decode(value,{stream:true})}return JSON.parse(s+decoder.decode())}finally{reader.releaseLock()}
}
export function createHandler({env=process.env,fetcher=globalThis.fetch}={}){return async(req,res)=>{
 if(req.method!=="GET"){res.setHeader("Allow","GET");return send(res,405,{mode:"error",error:"method_not_allowed"})}
 const p=req.query?.provider_id,s=req.query?.service_id;
 if(!valid(p)||!valid(s))return send(res,400,{mode:"error",error:"invalid_provider_or_service_id"});
 let u;try{u=approvedEndpoint(env)}catch{return send(res,503,{mode:"unconfigured",error:"provider_menu_not_configured"})}
 u.searchParams.set("provider_id",p);u.searchParams.set("service_id",s);
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),6000);
 try{
  const headers={Accept:"application/json"};if(env.HUB_PROVIDER_MENU_READ_TOKEN)headers.Authorization="Bearer "+env.HUB_PROVIDER_MENU_READ_TOKEN;
  const r=await fetcher(u,{method:"GET",headers,redirect:"error",signal:c.signal,cache:"no-store"});
  if(!r.ok||!/^application\/(?:json|[^;]+\+json)\b/i.test(r.headers.get("content-type")||""))throw Error("upstream");
  const parsed=normalize(await bounded(r),p,s);
  return send(res,200,{mode:"connected_provider_read_only",...parsed,disclaimer:"Published menu and terms are not current stock, price or order eligibility. No order/payment is made."});
 }catch{return send(res,502,{mode:"unavailable",error:c.signal.aborted?"upstream_timeout":"provider_menu_unavailable"})}finally{clearTimeout(timer)}
}}
export default createHandler();