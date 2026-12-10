/* Agentic Hub staged V7/V8 — strict read-only discovery. No ordering, reservation or payment. */
const MAX_BYTES=250000, RECENT_MS=86400000;
const clean=(v,n=160)=>typeof v==="string"?v.replace(/[\x00-\x1f\x7f]/g," ").trim().slice(0,n):"";
const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const iso=x=>{if(typeof x!=="string"||x.length>60)return null;const t=Date.parse(x);return Number.isFinite(t)?new Date(t).toISOString():null};
const safeURL=x=>{try{if(typeof x!=="string"||x.length>800)return null;const u=new URL(x);return u.protocol==="https:"&&!u.username&&!u.password&&!u.port?u.href:null}catch{return null}};
const validId=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(x);
function price(x){const unit=clean(x.price_unit,32),amount=typeof x.price_amount==="number"&&Number.isFinite(x.price_amount)?String(x.price_amount):clean(x.price_amount,32);return unit&&/^\d{1,18}(?:\.\d{1,4})?$/.test(amount)?{price_amount:amount,price_unit:unit}:{price_amount:null,price_unit:null}}
function record(x,kind,now){
 if(!obj(x))return null;
 const title=clean(x.title||x.name),id=clean(x.item_id||x.offer_id||x.id,128);
 if(!title||!id)return null;
 const seen=iso(x.last_seen),validSeen=seen&&Date.parse(seen)<=now+300000?seen:null;
 const publicRef=kind==="published_offer"&&x.discovery_only!==true&&validId(x.provider_id)&&validId(x.service_id)&&validId(x.offer_id)?{provider_id:x.provider_id,service_id:x.service_id,offer_id:x.offer_id}:null;
 const source=safeURL(x.source_url);
 return {id,title,provider_name:clean(x.business_name||x.brand||x.provider_name),description:clean(x.description,240),address:clean(x.address,180),category:clean(x.category,110),...price(x),last_seen:validSeen,freshness:validSeen?(now-Date.parse(validSeen)>RECENT_MS?"older_observation":"recent_observation"):"unknown",source_url:source,source_status:source?"attributed":"source_unspecified",source_type:clean(x.source_type,60)||"unspecified",record_kind:kind,provider_reference:publicRef,provider_availability_claim:clean(x.availability,60)||"unspecified",availability:"unknown",discovery_only:true,order_allowed:false};
}
function normalized(body,limit,now){
 if(!obj(body)||["items","offers"].some(k=>body[k]!==undefined&&!Array.isArray(body[k]))||body.public_menu_matches!==undefined&&(!obj(body.public_menu_matches)||!Array.isArray(body.public_menu_matches.items)))throw Error("invalid_contract");
 const direct=body.items??body.offers, menus=body.public_menu_matches?.items;
 if(!Array.isArray(direct)&&!Array.isArray(menus))throw Error("invalid_contract");
 const all=[...(direct||[]).map(x=>record(x,"published_offer",now)),...(menus||[]).map(x=>record(x,"public_menu_item",now))].filter(Boolean);
 const seen=new Set(),distinct=all.filter(x=>{const key=x.record_kind+":"+x.id;if(seen.has(key))return false;seen.add(key);return true});
 const items=distinct.slice(0,limit),next=Number.isSafeInteger(body.next_offset)&&body.next_offset>=0?body.next_offset:null;
 return {items,next_offset:next,partial:distinct.length>limit||next!==null,returned_counts:{published_offers:items.filter(x=>x.record_kind==="published_offer").length,public_menus:items.filter(x=>x.record_kind==="public_menu_item").length},location_status:clean(body.public_menu_matches?.location_status||body.location_status,80)||"unspecified"};
}
function trusted(env){
 if(!env.HUB_SEARCH_ENDPOINT)throw Error("live_hub_endpoint_not_configured");
 const host=env.HUB_SEARCH_ALLOWED_HOST;
 if(!host||!/^[a-z0-9][a-z0-9.-]{2,253}$/i.test(host)||!host.includes(".")||/\.(local|internal|localhost)$/i.test(host)||/^\d+(?:\.\d+){3}$/.test(host))throw Error("trusted_hub_host_not_configured");
 const u=new URL(env.HUB_SEARCH_ENDPOINT);
 if(u.protocol!=="https:"||u.hostname!==host.toLowerCase()||u.username||u.password||u.port||u.hash||u.search)throw Error("invalid_upstream_configuration");
 return u;
}
async function bounded(r){
 const declared=Number(r.headers.get("content-length"));if(declared>MAX_BYTES||!r.body)throw Error("too_large");
 const reader=r.body.getReader(),decoder=new TextDecoder();let bytes=0,text="";
 try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>MAX_BYTES){await reader.cancel();throw Error("too_large")}text+=decoder.decode(value,{stream:true})}return JSON.parse(text+decoder.decode())}finally{reader.releaseLock()}
}
function reply(res,status,data){res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","private, no-store");res.setHeader("X-Content-Type-Options","nosniff");return res.status(status).json(data)}
export function createHandler({env=process.env,fetcher=globalThis.fetch,now=Date.now}={}){return async(req,res)=>{
 if(req.method!=="GET"){res.setHeader("Allow","GET");return reply(res,405,{mode:"error",error:"method_not_allowed"})}
 const {query,location,limit="8",offset="0"}=req.query||{};
 if(typeof query!=="string"||query.trim().length<2||query.length>160)return reply(res,400,{mode:"error",error:"invalid_query"});
 if(location!==undefined&&(typeof location!=="string"||location.length>120))return reply(res,400,{mode:"error",error:"invalid_location"});
 if(typeof limit!=="string"||!/^\d{1,2}$/.test(limit)||+limit<1||+limit>20||typeof offset!=="string"||!/^\d{1,7}$/.test(offset))return reply(res,400,{mode:"error",error:"invalid_pagination"});
 let u;try{u=trusted(env)}catch(e){return reply(res,503,{mode:"unconfigured",items:[],error:e.message})}
 u.searchParams.set("query",query.trim());u.searchParams.set("limit",limit);u.searchParams.set("offset",offset);if(location?.trim())u.searchParams.set("location",location.trim());
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
 try{
  const headers={Accept:"application/json"};if(env.HUB_SEARCH_READ_TOKEN)headers.Authorization="Bearer "+env.HUB_SEARCH_READ_TOKEN;
  const r=await fetcher(u,{method:"GET",headers,redirect:"error",signal:controller.signal,cache:"no-store"});
  if(!r.ok||!/^application\/(?:json|[^;]+\+json)\b/i.test(r.headers.get("content-type")||""))throw Error("upstream_error");
  const b=normalized(await bounded(r),+limit,now());
  return reply(res,200,{mode:"connected_read_only",...b,observed_at:new Date(now()).toISOString(),disclaimer:"Published information only. Prices, stock and order eligibility are not verified."});
 }catch(e){return reply(res,502,{mode:"unavailable",items:[],error:controller.signal.aborted?"upstream_timeout":"hub_read_only_search_unavailable"})}finally{clearTimeout(timer)}
}}
export default createHandler();