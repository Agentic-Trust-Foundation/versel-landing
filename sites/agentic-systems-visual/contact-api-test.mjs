import assert from 'node:assert/strict';import handler from './api/contact.js';
const env=process.env.AGENTMAIL_API_KEY;const old=globalThis.fetch;process.env.AGENTMAIL_API_KEY='local-test-not-a-real-key';
const headers={origin:'https://agentic-systems-visual.vercel.app','content-type':'application/json','x-forwarded-for':'192.0.2.1'};
let payload={name:'QA',email:'qa@example.com',phone:'',message:'API check',topic:'enterprise',lang:'en',requestId:'00000000-0000-4000-8000-000000000001',website:''};
const calls=[];let fail=false;
globalThis.fetch=async(url,opt)=>{calls.push({url,opt});if(url.includes('/messages?'))return new Response(JSON.stringify({messages:[]}));return new Response(JSON.stringify(fail?{error:'failed'}:{message_id:'mock-message',thread_id:'mock-thread'}),{status:fail?503:200})};
async function run(method,body,more={}){const out={};const res={setHeader(){},status(s){out.status=s;return this},json(b){out.body=b;return this}};await handler({method,headers:{...headers,...more},body},res);return out}
try{
 assert.equal((await run('POST',payload,{origin:'https://evil.example'})).status,403);
 assert.equal((await run('POST',{...payload,email:'a@b.com\r\nBcc: spam@example.com'})).status,400);
 assert.equal((await run('POST',{...payload,website:'trap'})).status,400);
 assert.equal(calls.length,0);
 const ok=await run('POST',payload);assert.equal(ok.status,200);assert.equal(ok.body.ok,true);
 const sent=JSON.parse(calls.at(-1).opt.body);assert.deepEqual(sent.to,['info@agentichub.ir']);assert.deepEqual(sent.reply_to,['qa@example.com']);assert(sent.text.includes('API check'));assert(sent.labels.includes('website-contact'));
 fail=true;const bad=await run('POST',{...payload,requestId:'00000000-0000-4000-8000-000000000002'});assert.equal(bad.status,502);assert.equal(bad.body.ok,false);
 console.log('[contact-api-test] PASS validation, fixed mailbox, reply-to, provider acceptance and failure; mocked transport, no mail sent.');
}finally{globalThis.fetch=old;if(env===undefined)delete process.env.AGENTMAIL_API_KEY;else process.env.AGENTMAIL_API_KEY=env}
