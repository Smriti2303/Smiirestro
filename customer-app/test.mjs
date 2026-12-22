import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {amountFor,validSignature,server} from './server.mjs';
test('restaurant totals include transparent fee',()=>assert.equal(amountFor({brand:'restaurant',cart:{2:2},mode:'Delivery',promo:'DIRECT10'}),53100));
test('retail free delivery and capped promo',()=>assert.equal(amountFor({brand:'shop',cart:{0:2},mode:'Delivery',promo:'DIRECT10'}),169800));
test('reject invalid quantities, unknown products and modes',()=>{for(const payload of [{brand:'shop',cart:{0:99},mode:'Pickup',promo:''},{brand:'restaurant',cart:{9:1},mode:'Pickup',promo:''},{brand:'shop',cart:{0:1},mode:'Invalid',promo:''},{brand:'shop',cart:{0:1.5},mode:'Pickup',promo:''}])assert.throws(()=>amountFor(payload))});
test('constant-time signature check rejects tampering',()=>{const s=crypto.createHmac('sha256','fixture').update('order_A|pay_B').digest('hex');assert.equal(validSignature('order_A','pay_B',s,'fixture'),true);assert.equal(validSignature('order_A','pay_C',s,'fixture'),false);assert.equal(validSignature('order_A','pay_B','bad','fixture'),false)});
test('disabled integrations fail safely without credentials',async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const url='http://127.0.0.1:'+server.address().port,c=await(await fetch(url+'/api/config')).json();assert.equal(c.razorpayTest,false);assert.equal(c.verifyProvider,false);for(const path of ['/api/order','/api/send-code','/api/verify','/api/check-code'])assert.equal((await fetch(url+path,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,503)}finally{await new Promise(r=>server.close(r))}});
