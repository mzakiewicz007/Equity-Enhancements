export async function initializeContact(doc,fetcher,protocol){
  const form=doc.getElementById('lead-form'),status=doc.getElementById('form-status'),fields=doc.getElementById('fields');
  if(!form||!status||!fields)return false;
  let ready=false;
  fields.disabled=true;
  form.addEventListener('submit',event=>{if(!ready||fields.disabled){event.preventDefault();}});
  if(protocol==='file:')return false;
  try{
    const response=await fetcher('/api/contact-config',{cache:'no-store'});
    if(!response.ok)return false;
    const config=await response.json();
    if(typeof config.endpoint!=='string'||!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]{5,64}$/.test(config.endpoint))return false;
    form.action=config.endpoint;
    ready=true;fields.disabled=false;status.hidden=true;return true;
  }catch{return false;}
}
