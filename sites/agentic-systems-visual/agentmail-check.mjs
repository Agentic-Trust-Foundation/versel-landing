const key=process.env.AGENTMAIL_API_KEY;
if(!key){console.log('[agentmail-check] No key in build environment; skipping read-only preflight');process.exit(0)}
const inbox='info@agentichub.ir',url='https://api.agentmail.to/v0/inboxes/'+encodeURIComponent(inbox);
const r=await fetch(url,{headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});
if(!r.ok){console.error('[agentmail-check] Inbox verification HTTP '+r.status);process.exit(1)}
const data=await r.json();
if(String(data.email||data.inbox_id).toLowerCase()!==inbox||data.status==='deactivated'){console.error('[agentmail-check] Incorrect or deactivated inbox');process.exit(1)}
const q=await fetch(url+'/messages?limit=1&labels=website-contact',{headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});
if(!q.ok){console.error('[agentmail-check] Message access HTTP '+q.status);process.exit(1)}
const body=await q.json();if(!Array.isArray(body.messages)){console.error('[agentmail-check] Unexpected message-list format');process.exit(1)}
console.log('[agentmail-check] PASS: info@agentichub.ir verified through actual provider; message-list permission verified. No mail sent.');
