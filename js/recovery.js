(()=>{
 const notice=document.getElementById('connectionNotice');
 function network(){notice.hidden=navigator.onLine;if(!navigator.onLine)notice.textContent='인터넷 연결이 끊겼어요. 저장된 탐방 자료는 계속 확인할 수 있어요. 패들렛과 외부 사이트는 연결 후 이용하세요.';}
 window.addEventListener('online',network);window.addEventListener('offline',network);network();
 function failure(){
  if(window.campReady)return;const app=document.getElementById('app');
  app.innerHTML='<section class="card"><h2>탐방 자료를 불러오지 못했어요.</h2><p>인터넷 연결을 확인하고 다시 열어 주세요.</p><button type="button" id="retryApp">다시 불러오기</button></section>';
  document.getElementById('retryApp').onclick=()=>location.reload();
 }
 function imageFailure(img){
  if(img.dataset.failed)return;
  img.dataset.failed='1';
  const isMap=img.classList.contains?.('palace-map-background');
  const stage=isMap?img.closest('.palace-map-stage'):null,scroll=stage?.closest('.palace-map-scroll');
  const note=document.createElement(isMap?'div':'span');note.className=isMap?'map-image-retry':'image-retry';note.setAttribute('role','status');
  note.textContent=isMap?'지도를 불러오지 못했어요. 장소 목록에서 모든 해설을 계속 이용할 수 있어요.':'사진을 불러오지 못했어요.';
  function clear(){
   delete img.dataset.failed;note.remove();if(stage){stage.classList.remove('map-load-failed');img.hidden=false;}
  }
  function retry(){
   const src=img.getAttribute('src');if(!src)return;
   clear();img.src=src;
  }
  if(scroll){
   stage.classList.add('map-load-failed');img.hidden=true;scroll.after(note);
   const list=document.createElement('button');list.type='button';list.className='secondary';list.textContent='장소 목록 열기';list.onclick=()=>openMapPlaceList();note.append(list);
  }else img.after(note);
  img.addEventListener('load',clear,{once:true});
  if(isMap||!img.closest('button')){
   const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent=isMap?'지도 다시 불러오기':'사진 다시 불러오기';btn.onclick=retry;note.append(btn);
  }
 }
 window.addEventListener('error',e=>{
  if(e.target?.tagName==='IMG')imageFailure(e.target);
  else if(e.target?.tagName==='SCRIPT')failure();
 },true);
 window.addEventListener('load',()=>{if(!window.campReady)failure();});
})();
