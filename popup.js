const toggle=document.getElementById('toggle'), status=document.getElementById('status');
function show(enabled){toggle.checked=enabled;status.textContent=enabled?'Ligado':'Desligado';}
(async()=>{const {enabled=true}=await chrome.storage.local.get('enabled');show(enabled);toggle.disabled=false;})();
toggle.addEventListener('change',async()=>{toggle.disabled=true;try{const result=await chrome.runtime.sendMessage({type:'toggle',enabled:toggle.checked});if(!result?.ok)throw Error(result?.error);show(toggle.checked);}catch(e){status.textContent='Erro';console.error(e);}finally{toggle.disabled=false;}});
