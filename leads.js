/* Pure message composer; no network requests or storage. */
(function(root){function compose(values,context,summary){
 if(values.pincode) {
  return ['Hello Aainath Renewable Energy LLP,','Please call me about solar.', 'Name: '+values.name, 'Mobile: '+values.phone, 'Rajasthan PIN: '+values.pincode].join('\n');
 }
 return ['Hello Aainath Renewable Energy LLP,','Enquiry: '+context,'Name: '+values.name,'Mobile: '+values.phone,'Location: '+values.city+', Rajasthan','Service: '+values.service,'Capacity / pump HP: '+(values.capacity||'To be discussed'),'Preferred language: '+values.language,'Details: '+(values.message||'Please contact me about this project.'),summary?'Planning estimate: '+summary:'','Consent: customer requested contact about this enquiry.'].filter(Boolean).join('\n');}function url(message,phone){if(!/^91[6-9]\d{9}$/.test(phone))throw Error('Invalid business WhatsApp number');return 'https://wa.me/'+phone+'?text='+encodeURIComponent(message)}const api={compose,url};root.SolarLeads=api;if(typeof module!=='undefined')module.exports=api;})(typeof window!=='undefined'?window:globalThis);
