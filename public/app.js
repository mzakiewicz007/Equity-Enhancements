import { calculate, money } from './calculator.js';
const fields = ['appointments','attendance','close','job','margin','ads','fee'];
function update(){const v=Object.fromEntries(fields.map(k=>[k,Number(document.getElementById(k).value)]));for(const k of fields){document.getElementById(k+'-out').textContent=['job','ads','fee'].includes(k)?money(v[k]):['attendance','close','margin'].includes(k)?v[k]+'%':v[k];}const r=calculate(v);document.getElementById('revenue').textContent=money(r.revenue);document.getElementById('roas').textContent=r.multiple.toFixed(1)+'×';document.getElementById('profit').textContent=money(r.contribution);document.getElementById('cpa').textContent=money(r.costPerAppointment);}
fields.forEach(k=>document.getElementById(k).addEventListener('input',update));update();document.getElementById('year').textContent=new Date().getFullYear();
import { initializeContact } from './contact.js';
initializeContact(document, fetch, location.protocol);
