// V60 offline preparation is opt-in. Files are stored only on this browser/device.
let offlineRegistration=null, offlineInit='waiting', offlineJob=null, offlineStatus={}, offlineStatusPending=new Set(), offlineUpdateRequested=false;
function offlineSupported(){return window.isSecureContext===true&&!!navigator.serviceWorker&&location.protocol!=='file:'}
function offlinePanel(){
 const c=state.course,p=offlinePacks[c];
 if(!p)return '';
 return `<section class="card offline-card" aria-label="오프라인 준비">
 <div class="offline-head"><h3>인터넷 없이도 탐방하기</h3><span id="offlineBadge" class="offline-badge">확인 중</span></div>
 <p id="offlineText" class="offline-text" role="status" aria-live="polite">인터넷 연결이 불안정할 때를 대비해 내 코스 지도와 사진을 미리 저장해요.</p>
 <progress id="offlineProgress" hidden max="${p.files.length}" value="0" aria-label="자료 저장 진행률"></progress>
 <div class="offline-actions"><button type="button" id="offlineDownload" class="secondary" onclick="downloadOfflineCourse()">내 코스 자료 저장 · 약 ${Math.ceil(p.bytes/1024/1024)}MB</button><button type="button" id="offlineCancel" class="secondary" hidden onclick="cancelOfflineCourse()">중지</button></div>
 <p class="note">학교 와이파이에서 미리 저장하세요. 패들렛, 외부 지도와 자료는 인터넷 연결이 필요해요.</p>
 <button type="button" class="secondary" id="offlineUpdate" hidden onclick="applyOfflineUpdate()">새 버전 적용</button>
 </section>`;
}
function offlineController(){return offlineSupported()?navigator.serviceWorker.controller:null}
function offlineMessage(worker,message,onMessage,onError,timeout=12000){
 const channel=new MessageChannel();let timer;
 function close(){clearTimeout(timer);channel.port1.close();}
 function arm(){clearTimeout(timer);timer=setTimeout(()=>{close();onError?.()},timeout);}
 channel.port1.onmessage=e=>{
  if(e.data?.type==='progress'){arm();onMessage(e.data);return;}
  close();onMessage(e.data||{type:'error'});
 };
 arm();
 try{worker.postMessage(message,[channel.port2]);}catch{close();onError?.();}
 return close;
}
function refreshOfflineCard(check=true){
 if(typeof state==='undefined'||state.view!=='course'||!Number.isInteger(saved.course))return;
 const badge=document.getElementById('offlineBadge'),text=document.getElementById('offlineText'),bar=document.getElementById('offlineProgress'),button=document.getElementById('offlineDownload'),cancel=document.getElementById('offlineCancel'),update=document.getElementById('offlineUpdate');
 if(!badge||!text||!bar||!button||!cancel||!update)return;
 const course=state.course,p=offlinePacks[course],controller=offlineController(),job=offlineJob;
 if(!p)return;
 const rec=offlineStatus[course];
 const ready=!!controller&&rec?.type==='status'&&rec.done===p.files.length;
 const active=job?.course===course;
 bar.hidden=!active;cancel.hidden=!active;cancel.disabled=!!job?.cancelling;button.disabled=!!job||!controller||!navigator.onLine;
 update.hidden=!offlineRegistration?.waiting;update.disabled=!!job;
 badge.className='offline-badge'+(ready?' ready':'');
 if(active){
  badge.textContent='저장 중';bar.max=p.files.length;bar.value=job.done||0;
  text.textContent='지도와 사진 '+(job.done||0)+' / '+p.files.length+'개 저장 중이에요. 이 화면을 열어 두세요.';
  button.textContent='저장 중…';return;
 }
 if(!offlineSupported()){
  badge.textContent='미지원';text.textContent='이 브라우저 또는 파일 직접 열기에서는 오프라인 저장을 사용할 수 없어요. 웹 주소로 접속해 주세요.';button.disabled=true;return;
 }
 if(!controller){
  badge.textContent=offlineInit==='error'?'준비 실패':'기본 자료 준비 중';
  text.textContent=offlineInit==='error'?'기본 자료를 준비하지 못했어요. 인터넷에 연결한 뒤 다시 열어 주세요.':'기본 앱 자료를 준비하고 있어요. 인터넷에 연결한 채 잠시 기다려 주세요.';
  return;
 }
 if(ready){badge.textContent='저장 완료';text.textContent='내 코스 지도와 사진 '+p.files.length+'개를 이 기기에 저장했어요. 브라우저가 저장 공간을 지우면 다시 저장해야 해요.';button.textContent='저장 완료';button.disabled=true;}
 else{
  badge.textContent=rec?.type==='error'?'확인 필요':rec?'일부 저장':'확인 중';
  if(rec?.notice)text.textContent=rec.notice;
  else if(rec?.type==='status')text.textContent='내 코스 자료 '+rec.done+' / '+p.files.length+'개가 저장되어 있어요. 나머지를 저장하면 연결이 끊겨도 이용할 수 있어요.';
  else if(rec?.type==='error')text.textContent='저장 상태를 확인하지 못했어요. 인터넷에 연결한 뒤 다시 시도하세요.';
  else text.textContent='내 코스 지도와 사진의 저장 상태를 확인하고 있어요.';
  button.textContent='내 코스 자료 저장 · 최대 약 '+Math.ceil(p.bytes/1024/1024)+'MB';
 }
 if(!navigator.onLine&&!ready)text.textContent='인터넷 연결이 끊겼어요. 이미 저장된 자료만 열 수 있어요. 연결 후 저장을 완료하세요.';
 if(check&&!job&&!offlineStatusPending.has(course)){
  offlineStatusPending.add(course);
  offlineMessage(controller,{type:'PACK_STATUS',course},data=>{
   offlineStatusPending.delete(course);
   if(offlineJob?.course===course)return;
   if(data.type==='status'){const notice=offlineStatus[course]?.notice;offlineStatus[course]={...data,notice};}
   else offlineStatus[course]={type:'error'};
   refreshOfflineCard(false);
  },()=>{offlineStatusPending.delete(course);offlineStatus[course]={type:'error'};refreshOfflineCard(false);});
 }
}
function downloadOfflineCourse(){
 const worker=offlineController(),course=state.course;
 if(!worker||offlineJob||!navigator.onLine||!offlinePacks[course])return;
 const job={course,done:offlineStatus[course]?.done||0};offlineJob=job;refreshOfflineCard(false);
 offlineMessage(worker,{type:'PACK_DOWNLOAD',course},data=>{
  if(offlineJob!==job)return;
  if(data.type==='progress'){job.done=data.done;refreshOfflineCard(false);return;}
  offlineJob=null;
  const notice=data.reason==='quota'?'기기의 저장 공간이 부족해요. 가능한 만큼 저장했으니 공간을 확보한 뒤 다시 시도하세요.':data.cancelled?'저장을 중지했어요. 다음에 남은 자료부터 이어서 저장할 수 있어요.':data.failed>0?'일부 자료를 저장하지 못했어요. 와이파이에 연결해 다시 시도하세요.':'';
  offlineStatus[course]=Number.isInteger(data.done)?{type:'status',done:data.done,total:data.total,notice}:{type:'error',notice:notice||'저장이 완료되지 않았어요. 잠시 후 다시 시도하세요.'};
  refreshOfflineCard(true);
 },()=>{if(offlineJob===job){offlineJob=null;offlineStatus[course]={type:'error',notice:'저장 응답이 끊겼어요. 연결을 확인하고 저장 상태를 다시 확인해 주세요.'};refreshOfflineCard(true);}},40000);
}
function cancelOfflineCourse(){
 const worker=offlineController();if(!worker||!offlineJob)return;
 offlineJob.cancelling=true;refreshOfflineCard(false);
 offlineMessage(worker,{type:'PACK_CANCEL'},()=>{},()=>{if(offlineJob)offlineJob.cancelling=false;refreshOfflineCard(false);});
}
function applyOfflineUpdate(){
 if(!offlineRegistration?.waiting||offlineJob)return;
 offlineUpdateRequested=true;offlineRegistration.waiting.postMessage({type:'SKIP_WAITING'});
}
async function initOffline(){
 if(!offlineSupported()){offlineInit='unsupported';refreshOfflineCard(false);return;}
 try{
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
   offlineStatus={};offlineStatusPending.clear();
   if(offlineUpdateRequested){location.reload();return;}
   offlineInit='ready';refreshOfflineCard(true);
  });
  offlineRegistration=await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});
  offlineInit='ready';
  function watchInstall(){
   const worker=offlineRegistration.installing;if(!worker)return;
   const check=()=>{if(worker.state==='redundant'&&!offlineController())offlineInit='error';refreshOfflineCard(false);};
   worker.addEventListener('statechange',check);check();
  }
  offlineRegistration.addEventListener('updatefound',watchInstall);watchInstall();
  setTimeout(()=>{if(!offlineController()&&!offlineRegistration?.waiting){offlineInit='error';refreshOfflineCard(false);}},25000);
  refreshOfflineCard(true);
  navigator.serviceWorker.ready.then(()=>refreshOfflineCard(true)).catch(()=>{});
 }catch{offlineInit='error';refreshOfflineCard(false);}
}
window.addEventListener('load',initOffline);
window.addEventListener('online',()=>refreshOfflineCard(true));
window.addEventListener('offline',()=>refreshOfflineCard(false));
document.addEventListener('click',e=>{
 if(navigator.onLine||!e.target?.closest)return;
 const a=e.target.closest('a[href]');if(!a)return;
 try{const href=new URL(a.href,location.href);if(/^https?:$/.test(href.protocol)&&href.origin!==location.origin){
  e.preventDefault();const notice=document.getElementById('connectionNotice');if(notice){notice.hidden=false;notice.textContent='외부 사이트는 인터넷에 연결한 뒤 이용해 주세요. 저장된 탐방 자료는 계속 확인할 수 있어요.';} 
 }}catch{}
});
