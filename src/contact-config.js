export function formEndpoint(id){return typeof id==='string'&&/^[a-zA-Z0-9]{5,64}$/.test(id)?'https://formspree.io/f/'+id:null;}
