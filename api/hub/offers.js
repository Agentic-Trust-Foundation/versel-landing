/**
 * Agentic Hub V5 - a READ-ONLY adapter. Disabled until a separately approved
 * upstream HTTPS search endpoint and its contract are configured by the owner.
 * This route never prepares, authorizes or settles orders, reservations or money.
 * No MCP user credentials are available or assumed in a public website.
 */
const json=(res,status,body)=>{
  res.setHeader("Content-Type","application/json; charset=utf-8");
  res.setHeader("Cache-Control","private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options","nosniff");
  return res.status(status).json(body);
};
const clean=(value,max=200)=>String(value??"").replace(/[\x00-\x1F\x7F]/g," ").slice(0,max);
const sourceUrl=(value)=>{
  try{const u=new URL(String(value));return u.protocol==="https:"?u.toString().slice(0,800):null;}catch(e){return null;}
};
const timestamp=(value)=>{
  if(typeof value!=="string"||value.length>60)return null;
  const parsed=Date.parse(value);
  return Number.isFinite(parsed)?new Date(parsed).toISOString():null;
};
const isSafeHost=(name)=>name&&name!=="localhost"&&!/\.(local|internal|localhost)$/i.test(name)
  &&!/^127\.|^0\.|^10\.|^192\.168\.|^169\.254\.|^172\.(1[6-9]|2[0-9]|3[01])\./.test(name)
  &&!name.includes(":")&&!/^\d+\.\d+\.\d+\.\d+$/.test(name);
function normalize(item,kind){
  if(!item||typeof item!=="object")return null;
  const discovery=kind==="public_menu_item"||item.discovery_only===true||item.order_allowed!==true;
  const title=clean(item.name||item.title,160);
  if(!title)return null;
  const amount=typeof item.price_amount==="number"||typeof item.price_amount==="string"?
    clean(item.price_amount,28):null;
  return {
    id:clean(item.item_id||item.offer_id||item.id,128),
    title,provider_name:clean(item.business_name||item.brand||item.provider_name,160),
    category:clean(item.category,110),
    description:clean(item.description,240),
    address:clean(item.address,180),
    price_amount:amount,
    price_unit:amount?clean(item.price_unit,32):null,
    price_display:clean(item.price_display,80),
    source_url:sourceUrl(item.source_url),
    last_seen:timestamp(item.last_seen),
    availability:clean(item.availability||"unknown",60),
    record_kind:kind,
    discovery_only:discovery,
    order_allowed:false // UI cannot create orders even when an offer is eligible elsewhere.
  };
}
export default async function handler(req,res) {
  if(req.method!=="GET") {res.setHeader("Allow","GET");return json(res,405,{mode:"error",error:"method_not_allowed"});}
  const rawQuery=req.query?.query,rawLocation=req.query?.location,rawLimit=req.query?.limit;
  if(typeof rawQuery!=="string"||rawQuery.trim().length<2||rawQuery.length>160)
    return json(res,400,{mode:"error",error:"query_must_be_2_to_160_characters"});
  if(rawLocation!==undefined&&(typeof rawLocation!=="string"||rawLocation.length>120))
    return json(res,400,{mode:"error",error:"invalid_location"});
  const parsedLimit=Number(rawLimit||8);
  if(!Number.isInteger(parsedLimit)||parsedLimit<1||parsedLimit>20)
    return json(res,400,{mode:"error",error:"invalid_limit"});
  const endpoint=process.env.HUB_SEARCH_ENDPOINT;
  if(!endpoint)return json(res,503,{mode:"unconfigured",items:[],error:"live_hub_endpoint_not_configured"});
  // Fail closed until an operator explicitly pins the exact HTTPS upstream hostname.
  const allowedHost=process.env.HUB_SEARCH_ALLOWED_HOST;
  if(!allowedHost || !/^[a-z0-9][a-z0-9.-]{2,253}$/i.test(allowedHost) ||
      !allowedHost.includes(".") || !isSafeHost(allowedHost))
    return json(res,503,{mode:"unconfigured",items:[],error:"trusted_hub_host_not_configured"});
  let upstream;
  try {
    upstream=new URL(endpoint);
    if(upstream.protocol!=="https:"||!isSafeHost(upstream.hostname)||
       upstream.hostname!==allowedHost.toLowerCase()||
       upstream.username||upstream.password||upstream.port)
      throw Error("untrusted_endpoint");
  } catch(e) {return json(res,503,{mode:"unconfigured",items:[],error:"invalid_upstream_configuration"});}
  upstream.searchParams.set("query",rawQuery.trim());
  upstream.searchParams.set("limit",String(parsedLimit));
  if(rawLocation?.trim())upstream.searchParams.set("location",rawLocation.trim());
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),6000);
  try{
    const headers={"Accept":"application/json"};
    if(process.env.HUB_SEARCH_READ_TOKEN)headers.Authorization="Bearer "+process.env.HUB_SEARCH_READ_TOKEN;
    const response=await fetch(upstream,{method:"GET",headers,redirect:"error",signal:controller.signal,cache:"no-store"});
    if(!response.ok)return json(res,502,{mode:"unavailable",items:[],error:"upstream_not_ready"});
    const raw=await response.text();
    if(raw.length>250000)return json(res,502,{mode:"unavailable",items:[],error:"upstream_response_too_large"});
    let body;
    try{body=JSON.parse(raw)}catch(e){return json(res,502,{mode:"unavailable",items:[],error:"invalid_upstream_json"});}
    if(!body||(!Array.isArray(body.items)&&!Array.isArray(body.offers)&&
      !Array.isArray(body.public_menu_matches?.items)))
      return json(res,502,{mode:"unavailable",items:[],error:"unrecognized_upstream_contract"});
    const offers=(Array.isArray(body.items)?body.items:Array.isArray(body.offers)?body.offers:[])
      .slice(0,parsedLimit).map(x=>normalize(x,"published_offer")).filter(Boolean);
    const menus=(body.public_menu_matches?.items||[])
      .slice(0,parsedLimit).map(x=>normalize(x,"public_menu_item")).filter(Boolean);
    return json(res,200,{
      mode:"connected_read_only",items:[...offers,...menus].slice(0,parsedLimit),
      observed_at:new Date().toISOString(),
      disclaimer:"Published provider records are not a guarantee of current price, availability or order eligibility. No order has been placed."
    });
  }catch(e){return json(res,502,{mode:"unavailable",items:[],error:"hub_read_only_search_unavailable"});}
  finally{clearTimeout(timer);}
}