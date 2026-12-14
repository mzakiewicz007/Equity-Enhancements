import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import {formEndpoint} from '../src/contact-config.js';
import {initializeContact} from '../public/contact.js';
function mock(){const fields={disabled:true},status={hidden:false},form={action:'',addEventListener(_,fn){this.onSubmit=fn;}};return {fields,status,form,doc:{getElementById(id){return {'lead-form':form,'form-status':status,fields}[id];}}};}
test('endpoint allowlist',()=>{assert.equal(formEndpoint('abc12345'),'https://formspree.io/f/abc12345');for(const x of [null,'','https://evil.example','abc/123','abc?x=y',' abc12345 '])assert.equal(formEndpoint(x),null);});
test('config route off by default and method restricted',async()=>{let r=await worker.fetch(new Request('https://example.com/api/contact-config'),{});assert.deepEqual(await r.json(),{endpoint:null});r=await worker.fetch(new Request('https://example.com/api/contact-config',{method:'POST'}),{});assert.equal(r.status,405);});
test('config route uses only valid form ID',async()=>{const r=await worker.fetch(new Request('https://example.com/api/contact-config'),{FORMSPREE_FORM_ID:'abc12345'});assert.deepEqual(await r.json(),{endpoint:'https://formspree.io/f/abc12345'});});
test('contact form fails closed and blocks submit',async()=>{const m=mock();assert.equal(await initializeContact(m.doc,async()=>({ok:true,json:async()=>({endpoint:'https://evil.example'})}),'https:'),false);assert.equal(m.fields.disabled,true);let blocked=false;m.form.onSubmit({preventDefault(){blocked=true;}});assert.equal(blocked,true);});
test('contact form enables verified endpoint only',async()=>{const m=mock();assert.equal(await initializeContact(m.doc,async()=>({ok:true,json:async()=>({endpoint:'https://formspree.io/f/abc12345'})}),'https:'),true);assert.equal(m.fields.disabled,false);assert.equal(m.status.hidden,true);assert.equal(m.form.action,'https://formspree.io/f/abc12345');});
