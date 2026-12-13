import fs from 'node:fs';import assert from 'node:assert/strict';
const f='public/agentic-contact.css';let css=fs.readFileSync(f,'utf8');
assert(css.includes('left:-10000px!important'));
css=css.replace('left:-10000px!important','inset:0 auto auto 0!important;clip-path:inset(50%)!important');
fs.writeFileSync(f,css);console.log('[contact-honeypot-layout] Hidden anti-spam field no longer affects RTL overflow.');
