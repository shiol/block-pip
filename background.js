const script = {id:'block-pip', matches:['<all_urls>'], js:['block.js'], runAt:'document_start', world:'MAIN', allFrames:true, matchOriginAsFallback:true, persistAcrossSessions:true};
async function apply(enabled) {
  const registered = await chrome.scripting.getRegisteredContentScripts({ids:[script.id]});
  if (enabled && !registered.length) await chrome.scripting.registerContentScripts([script]);
  if (!enabled && registered.length) await chrome.scripting.unregisterContentScripts({ids:[script.id]});
  await chrome.action.setBadgeText({text:enabled?'ON':'OFF'});
  await chrome.action.setBadgeBackgroundColor({color:enabled?'#16834b':'#777777'});
  const tabs = await chrome.tabs.query({});
  await Promise.allSettled(tabs.map(tab => chrome.scripting.executeScript({target:{tabId:tab.id,allFrames:true},world:'MAIN', ...(enabled?{files:['block.js']}:{func:()=>window[Symbol.for('block-pip.restore')]?.()})})));
}
let queue = Promise.resolve();
function sync() { const job = queue.catch(()=>{}).then(async()=>{const {enabled=true}=await chrome.storage.local.get('enabled'); await apply(enabled);}); queue=job; return job; }
chrome.runtime.onInstalled.addListener(()=>sync());
chrome.runtime.onStartup.addListener(()=>sync());
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(msg.type!=='toggle') return;
  chrome.storage.local.set({enabled:!!msg.enabled}).then(sync).then(()=>reply({ok:true}),e=>reply({ok:false,error:String(e)}));
  return true;
});
