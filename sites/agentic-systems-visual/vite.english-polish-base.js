import base from './vite.wallet-espresso-base.js';
import {defineConfig} from 'vite';
const dict=[["Sample quote for one double espresso","مبلغ نمونه یک اسپرسو دبل"],["One double espresso","یک اسپرسو دبل"],["264,000 toman","۲۶۴٬۰۰۰ تومان"]];
export default defineConfig({...base,plugins:[...(base.plugins||[]),{name:'wallet-espresso-alignment',enforce:'pre',transform(code,id){
const path=id.split('?')[0];
if(path.endsWith('/app.js')){
const start=code.indexOf('const walletGraph='),end=code.indexOf('const personalExamples=',start);
if(start<0||end<0)throw Error('Wallet graph missing');
let block=code.slice(start,end);
for(const [a,b] of [['Sample quote for one espresso','Sample quote for one double espresso'],['One espresso','One double espresso'],['Example coffee shop','Rasha Café'],['45,000 IRR','264,000 toman']]){if(!block.includes(a))throw Error('Missing wallet anchor '+a);block=block.replaceAll(a,b)}
block=block.replace("lines:['264,000 toman','POSTED (example)']","amount:'264,000 toman',lines:['264,000 toman','POSTED (example)']");
code=code.slice(0,start)+block+code.slice(end);
const ledger='<b>45,000 IRR</b>';if(!code.includes(ledger))throw Error('Ledger amount anchor missing');
return code.replace(ledger,'<b>${esc(n.amount||n.lines?.[0]||"45,000 IRR")}</b>');
}
if(path.endsWith('/i18n.js')){const anchor=/new Map\(\s*\[/;if(!anchor.test(code))throw Error('Translation dictionary missing');return code.replace(anchor,m=>m+dict.map(x=>JSON.stringify(x)).join(',')+',')}
}}]});