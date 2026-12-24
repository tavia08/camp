/* V36. Independent observation statuses; existing building visit IDs unchanged. */
const discoveryOfficial={"g-ring": ["국가유산 디지털 서비스 · 근정전", "https://digital.khs.go.kr/heri/heriDetail.do?ctptUid=13898859666526200071"], "g-animals": ["궁능유적본부 · 근정전과 근정문", "https://royal.khs.go.kr/user/board/R101020000_view_storyBoard.ajax?id=20231025073425298233&siteCode=ROYAL"], "g-throne": ["궁능유적본부 · 근정전 용상과 일월오봉도", "https://royal.khs.go.kr/ROYAL/contents/R303000000.do?id=20231218123649176945&page=3&schBdcode=gbg&schFld=0&schGroupCode=gbg&schM=view&viewCount=9"], "g-pillars": ["궁능유적본부 · 근정전과 근정문", "https://royal.khs.go.kr/user/board/R101020000_view_storyBoard.ajax?id=20231025073425298233&siteCode=ROYAL"], "g-pavilion": ["궁능유적본부 · 경회루", "https://royal.khs.go.kr/user/board/R101020000_view_storyBoard.ajax?id=20231025073255005504&siteCode=ROYAL"], "g-japsang": ["궁능유적본부 · 경회루", "https://royal.khs.go.kr/user/board/R101020000_view_storyBoard.ajax?id=20231025073255005504&siteCode=ROYAL"], "g-wall": ["궁능유적본부 · 자경전", "https://royal.khs.go.kr/user/board/R101020000_view_storyBoard.ajax?id=20231025073009082635&siteCode=ROYAL"], "g-wind": ["국가유산 디지털 서비스 · 경복궁 풍기대", "https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1121108470000&ctptUid=13898859671589200490"], "g-pond": ["궁능유적본부 · 향원정", "https://royal.khs.go.kr/user/board/R101020000_view_storyBoard.ajax?id=20231025072728085365&siteCode=ROYAL"], "d-trees": ["궁능유적본부 · 궁궐의 나무", "https://royal.khs.go.kr/ROYAL/contents/R311070000.do"], "d-court": ["궁능유적본부 · 인정전", "https://royal.khs.go.kr/user/board/R102020000_view_storyBoard.ajax?id=20231113071803223180&siteCode=ROYAL"], "d-modern": ["궁능유적본부 · 인정전", "https://royal.khs.go.kr/user/board/R102020000_view_storyBoard.ajax?id=20231113071803223180&siteCode=ROYAL"], "d-blue": ["궁능유적본부 · 선정전", "https://royal.khs.go.kr/user/board/R102020000_view_storyBoard.ajax?id=20231113071723617140&siteCode=ROYAL"], "d-car": ["궁능유적본부 · 희정당", "https://royal.khs.go.kr/user/board/R102020000_view_storyBoard.ajax?id=20231113071650856324&siteCode=ROYAL"], "d-simple": ["궁능유적본부 · 낙선재", "https://royal.khs.go.kr/user/board/R102020000_view_storyBoard.ajax?id=20231113071443463912&siteCode=ROYAL"], "d-pattern": ["궁능유적본부 · 낙선재", "https://royal.khs.go.kr/user/board/R102020000_view_storyBoard.ajax?id=20231113071443463912&siteCode=ROYAL"], "d-garden": ["궁능유적본부 · 낙선재", "https://royal.khs.go.kr/user/board/R102020000_view_storyBoard.ajax?id=20231113071443463912&siteCode=ROYAL"], "c-hall": ["궁능유적본부 · 명정전", "https://royal.khs.go.kr/user/board/R103020000_view_storyBoard.ajax?id=20231026072820420572&siteCode=ROYAL"], "c-throne": ["궁능유적본부 · 명정전", "https://royal.khs.go.kr/user/board/R103020000_view_storyBoard.ajax?id=20231026072820420572&siteCode=ROYAL"], "c-roof": ["궁능유적본부 · 통명전", "https://royal.khs.go.kr/user/board/R103020000_view_storyBoard.ajax?id=20231026072317678214&siteCode=ROYAL"], "c-pool": ["궁능유적본부 · 통명전", "https://royal.khs.go.kr/user/board/R103020000_view_storyBoard.ajax?id=20231026072317678214&siteCode=ROYAL"], "c-wind": ["국가유산 디지털 서비스 · 창경궁 풍기대", "https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1121108460000&ctptUid=13898859671577200489"], "c-pond": ["궁능유적본부 · 춘당지와 팔각칠층석탑", "https://royal.khs.go.kr/user/board/R103020000_view_storyBoard.ajax?id=20231026072042731607&siteCode=ROYAL"], "c-pagoda": ["궁능유적본부 · 춘당지와 팔각칠층석탑", "https://royal.khs.go.kr/user/board/R103020000_view_storyBoard.ajax?id=20231026072042731607&siteCode=ROYAL"]};
const discoveryOfficialGeneral={"g": ["궁능유적본부 · 경복궁 관람코스", "https://royal.khs.go.kr/ROYAL/contents/R701000000.do?schGroupCode=gbg"], "d": ["궁능유적본부 · 창덕궁 관람코스", "https://royal.khs.go.kr/ROYAL/contents/R701000000.do?schGroupCode=cdg"], "c": ["궁능유적본부 · 창경궁 관람코스", "https://royal.khs.go.kr/ROYAL/contents/R701000000.do?schGroupCode=cgg"]};
function discoveryOfficialLink(k,p){const data=discoveryOfficial[p[0]]||discoveryOfficialGeneral[k]||(k==='s'?['서대문형무소역사관 공식 안내',sources.s]:k==='w'?['전쟁기념관 공식 안내',sources.w]:null);return data?`<details class="dn-official"><summary>공식 사진·해설 참고</summary><p>해당 기관의 자료를 새 창에서 열어요. 관찰 대상의 세부 사진이 없을 수도 있어요.</p>${link(data[1],data[0])}</details>`:'';}
const discoveryFilter={g:'core',d:'core',c:'core',s:'core',w:'core'};
function initDiscovery(){
  if(!saved.discovery||typeof saved.discovery!=='object'||Array.isArray(saved.discovery))saved.discovery={};
  const valid=new Set(Object.values(discoveryData).flat().map(p=>p[0]));
  for(const id of Object.keys(saved.discovery))if(!valid.has(id)||!['found','limited'].includes(saved.discovery[id]))delete saved.discovery[id];
  for(const [k,name,title,body,observe] of discoveryNewStories){
    stories[k].push([name,title,body,observe]);
  }
  for(const [k,name,title,body,observe] of advancedStories) stories[k].push([name,title,body,observe]);
  for(const [k,names] of Object.entries(discoveryExtraStops)){
    const indexes=[];
    for(const name of names){
      if(groups[k].items.some(x=>x[0]===name))continue;
      const rows=discoveryData[k].filter(x=>x[1]===name);
      indexes.push(groups[k].items.length);
      groups[k].items.push([name,rows[0][5],rows[0][4],'추가']);
      // Core point and building-level status intentionally remain independent.
    }
    for(const i of indexes)if(typeof saved[k+i]!=='boolean')delete saved[k+i];
    if(indexes.length)mapZones[k].push(['발견 노트 · 추가 관찰 지점',indexes]);
  }
}
function discoveryStatus(id){return saved.discovery?.[id]||'unseen'}
function discoveryStats(k){const rows=discoveryData[k]||[],core=rows.filter(p=>p[3]==='core');return {total:rows.length,found:rows.filter(p=>discoveryStatus(p[0])==='found').length,limited:rows.filter(p=>discoveryStatus(p[0])==='limited').length,core:core.length,available:core.filter(p=>discoveryStatus(p[0])!=='limited').length,coreFound:core.filter(p=>discoveryStatus(p[0])==='found').length,coreLimited:core.filter(p=>discoveryStatus(p[0])==='limited').length,pending:core.filter(p=>discoveryStatus(p[0])==='unseen')}}
function discoveryStop(k,name){return groups[k].items.findIndex(x=>x[0]===name)}
function discoveryPhoto(k,p){
  const exact=p[6]&&Object.values(photoData).flat().find(d=>d[1].endsWith('/'+p[6]));
  const fallback=photoData[k+'|'+p[1]]?.find(d=>!/(옛 기록|보수공사 이전|미확인|세부 확인 필요)/.test(d[0]));
  return exact||(discoveryData[k].find(x=>x[1]===p[1])===p?fallback:null)||null;
}
function discoveryControls(p){
  let s=discoveryStatus(p[0]);return `<div class="dn-controls" data-dn-controls="${p[0]}"><button class="dn-status ${s==='found'?'dn-selected':''}" type="button" aria-pressed="${s==='found'}" onclick="setDiscovery('${p[0]}','found')">${s==='found'?'✓ 발견했어요':'발견했어요'}</button><button class="dn-status dn-limit ${s==='limited'?'dn-selected':''}" type="button" aria-pressed="${s==='limited'}" onclick="setDiscovery('${p[0]}','limited')">${s==='limited'?'✓ 관람 제한':'관람 제한'}</button></div>`;
}
function discoveryLabel(p){return p[3]==='core'?'핵심':p[3]==='conditional'?'공개 시':'선택'}
// V52. Explicitly audited photographs; never substitute an unrelated building picture.
const pointVisualKind={detail:'관찰 대상 사진',context:'장소 참고 사진',historic:'옛 기록·자료',form:'형태 참고 사진',illustration:'공식 안내 삽화'};
function pointPhotos(id){
 const book=(bookPoints[id]||[]).map(([label,path,page,kind])=>({label,path,page,kind,origin:koglPhotoSources[path]?'kogl':path.includes('/prison-guide/')?'leaflet':path.includes('/war-guide/')?'war-leaflet':'book'}));
 const reused=(pointPhotoRefs[id]||[]).map(([path,kind,label])=>{const pic=Object.values(photoData).flat().find(row=>row[1]===path);return {label,path,kind,pic,origin:'existing'}});
 // Lead with a direct observation; otherwise the audited place reference comes first.
 const ordered=id==='g-throne'?[...reused,...book]:[...book,...reused];
 return ordered.sort((a,b)=>(a.kind==='detail'?0:1)-(b.kind==='detail'?0:1));
}
function pointPhotoFigure(v,guide){
 const src=thumbnails[v.path]||v.path;
 const credit=koglPhotoSources[v.path]?koglCreditLink(v.path):v.origin==='book'?'책 속 참고 사진 · '+v.page+'쪽 · 2005년 출판 자료 · <a href="credits.html#book-points" target="_blank" rel="noopener">출처</a>':v.origin==='leaflet'?'역사관 공식 리플렛 · 2쪽 · <a href="credits.html#prison-guide" target="_blank" rel="noopener">출처</a>':v.origin==='war-leaflet'?'전쟁기념관 공식 리플렛 · '+v.page+'면 · <a href="credits.html#war-leaflet" target="_blank" rel="noopener">출처</a>':v.pic?creditLink(v.pic):'';
 return `<figure class="dn-figure v52-visual"><button class="photo-zoom" type="button" aria-label="${escPhoto(v.label)} 사진 확대" onclick="showPhoto(this.querySelector('img'))"><img src="${src}" data-full="${v.path}" alt="${escPhoto(v.label)}" loading="lazy" decoding="async"></button><figcaption><span class="v52-kind ${v.kind}">${pointVisualKind[v.kind]||'참고 사진'}</span><strong>${escPhoto(v.label)}</strong>${guide?.cue?.[v.path]?`<p class="v53-cue"><span>${v.kind==='illustration'?'그림 단서':'사진 단서'}</span> ${escPhoto(guide.cue[v.path])}</p>`: ''}<small>${credit}</small></figcaption></figure>`;
}
// V53: photo evidence, historical meaning and an optional thinking prompt.
function pointGuideStory(p,guide){
 if(!guide)return `<details class="dn-why"><summary>왜 살펴볼까요?</summary><p>${escPhoto(p[5])}</p></details>`;
 return `<section class="v53-story"><h3>이런 역사가 있어요</h3><p>${escPhoto(guide.story)}</p></section><section class="v53-think"><h3>생각해 볼 질문</h3><p>${escPhoto(guide.question)}</p><details class="v53-hint"><summary>생각의 힌트</summary><p>${escPhoto(guide.hint)}</p></details></section>`;
}
function discoveryRow(k,p,showPhoto=false){
 const idx=discoveryStop(k,p[1]),guide=pointGuides[p[0]],refs=showPhoto?pointPhotos(p[0]):[];
 const note=refs.some(v=>v.kind==='detail')?'':refs.some(v=>v.kind==='illustration')?'공식 안내 삽화예요. 실제 사진이 아니므로 현장에서 위치와 형태를 확인해 보세요.':refs.length?'세부 사진이 충분하지 않아요. 참고 사진으로 장소나 형태를 찾고, 실제 관찰 대상은 현장 안내에서 확인해 보세요.':'세부 참고 사진을 확보하지 못했어요. 아래 공식 자료를 참고하세요.';
 return `<div class="dn-item" id="${showPhoto?'spot-':'list-'}${p[0]}"><div class="dn-item-head"><span class="dn-level ${p[3]}">${discoveryLabel(p)}</span><small>${escPhoto(p[1])}</small></div>${showPhoto?'':`<strong>${escPhoto(p[2])}</strong>`}${showPhoto?'<div class="v53-field-label">현장에서 찾아보기</div>':''}<p class="v52-observe">${escPhoto(p[4])}</p>${showPhoto?`${refs.map(v=>pointPhotoFigure(v,guide)).join('')}${note?`<p class="v52-photo-note">${note}</p>`:''}${refs.some(v=>v.origin==='book'||v.kind==='historic')?'<p class="note">옛 자료는 복원이나 전시 변경 전의 모습일 수 있어요. 지금의 위치와 공개 여부는 현장 안내를 따르세요.</p>':''}${pointGuideStory(p,guide)}${discoveryOfficialLink(k,p)}`:(idx>=0?`<button class="dn-link" type="button" onclick="openDiscoverySpot('${p[0]}')">현장 해설 보기 →</button>`:'')}${discoveryControls(p)}</div>`;
}
function discoveryList(k){const f=discoveryFilter[k],rows=discoveryData[k].filter(p=>f==='all'||(f==='core'&&p[3]==='core')||(f==='pending'&&discoveryStatus(p[0])==='unseen')||(f==='limited'&&discoveryStatus(p[0])==='limited'));return rows.length?rows.map(p=>discoveryRow(k,p)).join(''):'<p class="note">이 항목에 해당하는 관람 포인트가 없어요.</p>'}
function discoveryTop(k){if(!discoveryData[k])return '';let s=discoveryStats(k);return `<section class="card dn-panel" id="discovery-panel"><div class="dn-heading"><div><small>${k==='w'||k==='s'||k==='i'?'직접 찾아보는 역사':'직접 찾아보는 궁궐'}</small><h2>${k==='w'||k==='s'||k==='i'?'현장 발견 노트':'궁궐 발견 노트'}</h2></div><span class="dn-score" id="dn-count">${s.coreFound}/${s.available}</span></div><div id="dn-progress-text" class="dn-caption">핵심 발견 ${s.coreFound}개 · 관람 제한 ${s.coreLimited}개 · 전체 발견 ${s.found}개</div><div class="dn-meter" role="progressbar" aria-label="핵심 관람 발견" aria-valuemin="0" aria-valuemax="${s.available||1}" aria-valuenow="${s.coreFound}"><span style="width:${100*s.coreFound/(s.available||1)}%"></span></div><details id="dn-open"><summary>관람 포인트 확인하기 (${s.total}개)</summary><p class="note">실제로 발견한 것만 표시해요. 통제되거나 볼 수 없었던 곳은 관람 제한으로 표시하고, 꼭 다 찾을 필요는 없어요. 실제 이동은 인솔교사 안내를 따라요.</p><div class="dn-filters" role="group" aria-label="관람 포인트 필터">${[['core','핵심'],['all','전체'],['pending','미발견'],['limited','관람 제한']].map(([v,t])=>`<button type="button" data-dn-filter="${v}" aria-pressed="${v===discoveryFilter[k]}" onclick="filterDiscovery('${k}','${v}')">${t}</button>`).join('')}</div><div id="dn-list">${discoveryList(k)}</div><small>기록은 이 기기에 저장돼요. 관람 제한 항목은 핵심 발견 목표에서 제외돼요. 다시 누르면 표시를 취소할 수 있어요.</small><div class="links">${link(officialMaps[k]||sources[k],officialMaps[k]?"공식 관람지도 보기":"공식 관람 안내")}</div></details><button class="secondary dn-end-link" onclick="document.getElementById('discovery-review').scrollIntoView({block:'start',behavior:'smooth'})">놓친 핵심 확인하기 ↓</button></section>`}
function discoveryAtStop(k,name){const rows=discoveryData[k]?.filter(p=>p[1]===name);if(!rows?.length)return '';return `<section class="dn-at-stop"><h4>이곳에서 찾아볼 것</h4>${rows.map(p=>discoveryRow(k,p,true)).join('')}</section>`}
function discoveryReviewBody(k){const s=discoveryStats(k);return `<div class="dn-summary"><div><strong>${s.found}</strong><small>발견</small></div><div><strong>${s.total-s.found-s.limited}</strong><small>미발견</small></div><div><strong>${s.limited}</strong><small>관람 제한</small></div></div><h4>아직 못 찾은 핵심 포인트 (${s.pending.length}개)</h4>${s.pending.length?s.pending.map(p=>`<button class="dn-pending" onclick="openDiscoverySpot('${p[0]}')"><span>${escPhoto(p[2])}<small>${escPhoto(p[1])}</small></span><span aria-hidden="true">→</span></button>`).join(''):'<p class="note">더 확인할 핵심 미발견 항목은 없어요. 수고했어요!</p>'}<p class="note">집결 시간이 우선이에요. 지나친 장소를 다시 찾기 위해 일행에서 벗어나지 마세요. 다음 이동 전 가장 인상 깊었던 발견을 골라 보세요.</p>`;}
function discoveryReview(k){return discoveryData[k]?`<section class="card dn-review" id="discovery-review"><h2>${k==='w'||k==='s'||k==='i'?'탐방을 마치기 전에':'궁궐을 나가기 전에'}</h2><div id="dn-review-body">${discoveryReviewBody(k)}</div><p class="note">하단 답사 기록 메뉴에서 가장 인상 깊었던 발견의 사진과 감상을 공유해 보세요.</p></section>`:''}
function filterDiscovery(k,f){if(!['core','all','pending','limited'].includes(f))return;discoveryFilter[k]=f;const el=document.getElementById('dn-list');if(el)el.innerHTML=discoveryList(k);document.querySelectorAll('[data-dn-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dnFilter===f)))}
function setDiscovery(id,next){
  const k=state.key,p=discoveryData[k]?.find(r=>r[0]===id);if(!p||!['found','limited'].includes(next))return;
  if(discoveryStatus(id)===next)delete saved.discovery[id];else saved.discovery[id]=next;save();
  const s=discoveryStats(k),count=document.getElementById('dn-count'),cap=document.getElementById('dn-progress-text'),bar=document.querySelector('.dn-meter');
  if(count)count.textContent=s.coreFound+'/'+s.available;if(cap)cap.textContent=`핵심 발견 ${s.coreFound}개 · 관람 제한 ${s.coreLimited}개 · 전체 발견 ${s.found}개`;
  if(bar){bar.setAttribute('aria-valuenow',s.coreFound);bar.setAttribute('aria-valuemax',s.available||1);bar.firstElementChild.style.width=100*s.coreFound/(s.available||1)+'%'}
  const review=document.getElementById('dn-review-body');if(review)review.innerHTML=discoveryReviewBody(k);
  const list=document.getElementById('dn-list');if(list&&['pending','limited'].includes(discoveryFilter[k])){list.innerHTML=discoveryList(k);document.querySelector('[data-dn-filter][aria-pressed="true"]')?.focus({preventScroll:true})}
  document.querySelectorAll('[data-dn-controls="'+id+'"]').forEach(el=>{const a=el.children[0],b=el.children[1],status=discoveryStatus(id);a.setAttribute('aria-pressed',String(status==='found'));b.setAttribute('aria-pressed',String(status==='limited'));a.classList.toggle('dn-selected',status==='found');b.classList.toggle('dn-selected',status==='limited');a.textContent=status==='found'?'✓ 발견했어요':'발견했어요';b.textContent=status==='limited'?'✓ 관람 제한':'관람 제한'});
}
function openDiscoverySpot(id){const k=state.key,p=discoveryData[k]?.find(x=>x[0]===id);if(p)navigateDetail(k,discoveryStop(k,p[1]),id)}

Object.assign(discoveryOfficial,{
  "i-pavilion": [
    "서울기록원 · 탑골공원",
    "https://archives.seoul.go.kr/contents/topgolpark"
  ],
  "i-pagoda": [
    "국가유산청 · 원각사지 십층석탑",
    "https://www.heritage.go.kr/heri/cul/culGuidePostDetail.do?ccbaCpno=1111100020000&ccgbGbtype=IND&ccgbGbtypeNo=1&pageNo=1_5_0_0"
  ],
  "i-stele": [
    "국가유산청 · 대원각사비",
    "https://heritage.go.kr/heri/cul/culGuidePostDetail.do?ccbaCpno=1121100030000&ccgbGbtype=IND&ccgbGbtypeNo=1&pageNo=1_5_0_0"
  ],
  "i-relief": [
    "서울기록원 · 탑골공원",
    "https://archives.seoul.go.kr/contents/topgolpark"
  ],
  "i-noan": [
    "서울한옥포털 · 운현궁",
    "https://hanok.seoul.go.kr/front/kor/town/town04.do"
  ],
  "i-norak": [
    "서울한옥포털 · 운현궁",
    "https://hanok.seoul.go.kr/front/kor/town/town04.do"
  ],
  "i-iro": [
    "서울한옥포털 · 운현궁",
    "https://hanok.seoul.go.kr/front/kor/town/town04.do"
  ],
  "i-post": [
    "서울시 · 우정총국 역사",
    "https://mediahub.seoul.go.kr/archives/2018653"
  ],
  "i-stamp": [
    "서울시 · 우정총국 역사",
    "https://mediahub.seoul.go.kr/archives/2018653"
  ],
  "i-jogye": [
    "비짓서울 · 조계사",
    "https://korean.visitseoul.net/attractions1/%EC%A1%B0%EA%B3%84%EC%82%AC/KOP002586"
  ],
  "i-pine": [
    "한국민족문화대백과사전 · 조계사 백송",
    "https://encykorea.aks.ac.kr/Article/E0028016"
  ],
  "i-door": [
    "국가유산청 · 조계사 대웅전",
    "https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=2111101270000&pageNo=1_1_1_1&sngl=Y"
  ],
  "i-sign": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-pottery": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-paper": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-tea": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-ssam": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-craft": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-tools": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-brush": [
    "서울시 · 인사동 전통문화",
    "https://love.seoul.go.kr/articles/10497"
  ],
  "i-tae": [
    "비짓서울 · 3·1운동 도보 코스",
    "https://korean.visitseoul.net/walking-tour/%EA%B0%80%EC%A1%B1%EC%BD%94%EC%8A%A4-%EC%9D%B8%EC%82%AC%EB%8F%99/KON042115"
  ],
  "i-church": [
    "비짓서울 · 3·1운동 도보 코스",
    "https://korean.visitseoul.net/walking-tour/%EA%B0%80%EC%A1%B1%EC%BD%94%EC%8A%A4-%EC%9D%B8%EC%82%AC%EB%8F%99/KON042115"
  ],
  "i-bos": [
    "서울시 · 보성사 터",
    "https://mediahub.seoul.go.kr/archives/2009543"
  ],
  "i-cheon": [
    "서울기록원 · 천도교 중앙대교당",
    "https://archives.seoul.go.kr/contents/central"
  ],
  "i-road": [
    "서울역사박물관 · 인사도시유적전시관",
    "https://museum.seoul.go.kr/www/intro/annexIntro/annex_insadosi/annex_insadosi_02.jsp?sso=ok"
  ],
  "i-water": [
    "서울역사박물관 · 인사도시유적전시관",
    "https://museum.seoul.go.kr/www/intro/annexIntro/annex_insadosi/annex_insadosi_02.jsp?sso=ok"
  ],
  "i-type": [
    "서울역사박물관 · 인사도시유적전시관",
    "https://museum.seoul.go.kr/www/intro/annexIntro/annex_insadosi/annex_insadosi_02.jsp?sso=ok"
  ],
  "i-science": [
    "서울역사박물관 · 인사도시유적전시관",
    "https://museum.seoul.go.kr/www/intro/annexIntro/annex_insadosi/annex_insadosi_02.jsp?sso=ok"
  ],
  "i-bospav": [
    "서울시 · 보신각 소개",
    "https://culture.seoul.go.kr/culture/main/contents.do?menuNo=200147"
  ],
  "i-bell": [
    "서울시 · 보신각 소개",
    "https://culture.seoul.go.kr/culture/main/contents.do?menuNo=200147"
  ]
});
discoveryFilter.i="core";

discoveryOfficial["i-road"][0]="서울역사박물관 · 3.5존 옛길에서 보는 인사동 유적 사진·해설";

discoveryOfficial["i-water"][0]="서울역사박물관 · 2존 한양의 우물 사진·해설";

discoveryOfficial["i-type"][0]="서울역사박물관 · 4존 귀중한 금속 사진·해설";

discoveryOfficial["i-science"][0]="서울역사박물관 · 5존 조선 전기의 과학문화 사진·해설";
