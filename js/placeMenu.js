// V40: dedicated views; place menu, building, discovery point are independent pages.
const placeMenuMemory={};
const menuMemory=k=>placeMenuMemory[k]??=( {tab:'places',scroll:0,query:''} );
function currentHistory(){return {...state,camp:true}}
function recordMenuScroll(){if(state.view==='place'){menuMemory(state.key).scroll=window.scrollY;const map=document.getElementById('palace-map-scroll');if(map)rememberMapPosition(state.key,map.scrollLeft,map.scrollTop);}}
function navigateDetail(k,i,point=null){
 if(!groups[k]?.items[i])return;
 if(point&&!discoveryData[k]?.some(p=>p[0]===point&&p[1]===groups[k].items[i][0]))return;
 recordMenuScroll();
 history.replaceState({...history.state,scroll:window.scrollY},'');
 state={...state,key:k,view:point?'point':'stop',stop:i,point,fromBuilding:point&&state.view==='stop'&&state.key===k&&state.stop===i};
 render();history.pushState(currentHistory(),'');window.scrollTo(0,0);
}
function returnPlaceMenu(k){
 const mem=menuMemory(k);go('place',k);restoreMapPosition();window.scrollTo(0,mem.scroll||0);
}
function selectPlaceTab(tab){
 if(!['places','points','guide'].includes(tab))return;
 const m=menuMemory(state.key);m.tab=tab;m.scroll=0;render();if(palettePalaceMaps[state.key])skipToPalaceList();else window.scrollTo(0,0);
 history.replaceState({...currentHistory(),scroll:window.scrollY,menuTab:tab},'');
}
function placeList(k){
 const g=groups[k],q=menuMemory(k).query.trim().toLowerCase();
 const rows=g.items.map((x,i)=>({x,i})).filter(({x})=>!q||x[0].toLowerCase().includes(q));
 return rows.length?rows.map(({x,i})=>{
 const pic=photoData[k+'|'+x[0]]?.[0],n=(stories[k]||[]).filter(y=>y[0]===x[0]).length,p=discoveryData[k]?.filter(y=>y[1]===x[0]).length||0;
 return `<div class="menu-stop-wrap"><button class="menu-stop ${saved[k+i]?'menu-visited':''}" onclick="jump(${i})"><span class="menu-stop-thumb">${pic?`<img src="${thumbnails[pic[1]]||pic[1]}" alt="" loading="lazy" decoding="async">`:`<span>${String(i+1).padStart(2,'0')}</span>`}</span><span class="menu-stop-text"><small>${x[3]==='사진 해설'?'사진 해설':x[3]?'선택 관람':'핵심 관람'}${saved[k+i]?' · ✓ 관람함':''}</small><strong>${escPhoto(x[0])}</strong><small>${p?'관람 포인트 '+p+'개 · ':''}이야기 ${n}편</small></span><span class="menu-chevron" aria-hidden="true">›</span></button>${pic?`<span class="menu-picture-credit">${creditLink(pic)}</span>`:''}</div>`;
 }).join(''):'<p class="note">해당하는 장소가 없어요.</p>';
}
function searchPlace(q){menuMemory(state.key).query=q;document.getElementById('menu-place-list').innerHTML=placeList(state.key)}
function pointMenuRow(p){
 const s=discoveryStatus(p[0]),pic=pointPhotos(p[0])[0];
 return `<button class="menu-point v52-menu-point" onclick="openDiscoverySpot('${p[0]}')"><span class="v52-point-thumb">${pic?`<img src="${thumbnails[pic.path]||pic.path}" alt="" loading="lazy" decoding="async">`:'<span>공식 자료 참고</span>'}</span><span class="v52-point-text"><small>${escPhoto(p[1])} · ${discoveryLabel(p)}</small><strong>${escPhoto(p[2])}</strong><small class="v52-photo-type">${pic?pointVisualKind[pic.kind]:'공식 자료 참고'}</small></span><span class="point-state ${s}">${s==='found'?'✓ 발견':s==='limited'?'관람 제한':'보기 ›'}</span></button>`;
}
function menuPointList(k){
 const f=discoveryFilter[k],rows=discoveryData[k].filter(p=>f==='all'||(f==='core'&&p[3]==='core')||(f==='pending'&&discoveryStatus(p[0])==='unseen')||(f==='limited'&&discoveryStatus(p[0])==='limited'));
 return rows.length?rows.map(pointMenuRow).join(''):'<p class="note">해당하는 관람 포인트가 없어요.</p>';
}
function menuPointFilter(k,f){if(!['core','all','pending','limited'].includes(f))return;discoveryFilter[k]=f;document.getElementById('menu-point-list').innerHTML=menuPointList(k);document.querySelectorAll('[data-menu-point]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.menuPoint===f)))}
function menuDiscovery(k){
 const s=discoveryStats(k);return `<section class="card menu-point-panel">${k==='w'?'<p class="note">약 1시간 관람: 2층 6·25전쟁실, 3층 유엔실, 야외 명비를 중심으로 살펴보세요. 핵심 5개 중 가능한 것만 찾아요. 당일 공개 여부와 집결 시간이 우선이에요.</p>':k==='i'?'<p class="note">점심 후 가까운 장소의 포인트 1~2개만 골라 살펴봐요. 핵심 목록은 추천이며 모두 찾아야 하는 과제가 아니에요. 구매하거나 상점에 들어갈 필요는 없어요. 집결 시간을 우선해요.</p>':''}<div class="point-meter"><strong>핵심 발견 ${s.coreFound}/${s.available}</strong><small>관람 제한 ${s.coreLimited}개</small></div><progress max="${s.available||1}" value="${s.coreFound}"></progress><div class="dn-filters" aria-label="관람 포인트 필터">${[['core','핵심'],['all','전체'],['pending','미발견'],['limited','관람 제한']].map(([v,t])=>`<button type="button" data-menu-point="${v}" aria-pressed="${v===discoveryFilter[k]}" onclick="menuPointFilter('${k}','${v}')">${t}</button>`).join('')}</div><div id="menu-point-list">${menuPointList(k)}</div></section><details class="card"><summary>놓친 핵심 포인트 확인하기</summary>${discoveryReview(k)}</details>`;
}
function placeGuide(k){
 const g=groups[k];return `<section class="card"><h2>관람 지도</h2><div class="links">${link(officialMaps[k]||sources[k],officialMaps[k]?'공식 관람지도 열기':'공식 관람 안내')}${link(maplink(g.name),'네이버 지도')}</div><p class="note">아래 목록의 번호를 누르면 해당 장소만 열려요. 실제 위치와 통행 경로는 공식 지도 및 현장 안내를 따르세요.</p>${visitAudit(k)}${zoneMap(k)}${k==='w'?localMap(k)+warPhotoGallery():''}</section><details class="card"><summary>추천 관람 순서</summary>${diagram(k)}</details>${k==='i'?`<div class="observe"><strong>인사동 역사 탐방 · 탑골공원</strong><p>점심 후 여유 시간에 탑골공원, 운현궁·우정총국, 필방 거리, 태화관 터·승동교회·보성사 터·천도교 중앙대교당·조계사·보신각 또는 인사도시유적전시관 중 가까운 곳을 선택해 살펴보세요. 모든 장소를 방문할 필요는 없어요. 인솔교사가 지정한 이동 범위와 집결 시간을 우선하세요.</p>${link(maplink('서울 탑골공원'),'탑골공원 위치 확인')}${link(maplink('서울 운현궁'),'운현궁 위치 확인')}${link(maplink('서울 우정총국'),'우정총국 위치 확인')}${link('https://archives.seoul.go.kr/contents/topgolpark','탑골공원 역사 자료')}</div>`:''}${k==='s'?`<p class="note">전시관에서 중앙사, 옥사, 공작사 순으로 관람하는 안내를 참고하세요.</p><div class="links">${link('https://mediahub.seoul.go.kr/archives/1220148','서울시 관람 동선 참고')}</div>`:k==='w'?`<p class="note">공식 리플렛 기준: 1층 전쟁역사실 I·II, 2층 6·25전쟁실 I·II, 3층 6·25전쟁실 III(유엔실), 야외 전사자 명비예요. 당일 개방 여부와 인솔교사의 이동 안내를 따르세요. 전시실에서 플래시나 삼각대를 사용하지 말고 조용히 관람해요.</p>`:''}<details class="card"><summary>역사 자료와 참고 출처</summary>${storySources(k)}${auditSources()}${discoveryData[k]?(k==='s'?'<p class="note">서대문형무소역사관 국문 리플렛 2쪽 및 현장체험학습 자료 참고.</p>':k==='w'?'<p class="note">전쟁기념관 국문 리플렛(2025)과 만화로 보는 전쟁기념관을 참고했어요. <a href="credits.html#war-leaflet" target="_blank" rel="noopener">자료 출처</a></p>':k==='i'?'<p class="note">인사동 현장 발견 노트: 비짓서울, 서울시, 국가유산청, 서울역사박물관 자료 참고. <a href="credits.html#insa-v56" target="_blank" rel="noopener">출처와 자료 확인</a></p>':'<p class="note">발견 노트 참고: 쏭내관의 재미있는 궁궐기행 및 국가유산청 궁능유적본부 공식 관람코스.</p>'):''}</details>`;
}
function renderPlaceMenu(k){
 const g=groups[k],m=menuMemory(k),n=g.items.filter((_,i)=>saved[k+i]).length;
 const tabs=[['places','장소·건물'],...(discoveryData[k]?[['points','관람 포인트']]:[]),['guide','지도·안내']];
 if(!tabs.some(t=>t[0]===m.tab))m.tab='places';
 return `<div class="place-top"><button class="secondary menu-back" onclick="go('course')">← 내 코스</button><button class="secondary" onclick="go('safety')">안전 안내</button></div><header class="compact-place-head"><h1>${escPhoto(g.name)}</h1><p>${escPhoto(timings[k])}</p><div class="mini-progress"><strong>내가 본 장소 ${n}/${g.items.length}</strong><progress max="${g.items.length}" value="${n}"></progress></div></header>${interactivePalaceMap(k)}<div id="place-tabs" class="place-tabs" role="group" aria-label="관람 메뉴">${tabs.map(([id,name])=>`<button aria-pressed="${m.tab===id}" onclick="selectPlaceTab('${id}')">${name}</button>`).join('')}</div><div class="map-return-row"><button type="button" class="secondary" onclick="returnToMap()">↑ 지도 다시 보기</button></div>${m.tab==='places'?`<section class="menu-list-section"><label class="sr-only" for="menu-search">장소 이름 검색</label><input id="menu-search" type="search" placeholder="장소 이름으로 찾기" value="${escPhoto(m.query)}" oninput="searchPlace(this.value)"><div id="menu-place-list">${placeList(k)}</div></section>`:m.tab==='points'?menuDiscovery(k):placeGuide(k)}${m.tab==='places'?nextPlace(k)+`<div class="menu-actions"><button class="secondary" onclick="go('share')">답사 사진 공유</button><button class="secondary" onclick="go('schedule')">전체 일정</button></div>`:''}`;
}
function detailTop(k,sub,title){
 return `<div class="detail-sticky"><button class="secondary" onclick="returnPlaceMenu('${k}')">← ${escPhoto(groups[k].name)} 메뉴</button><button class="secondary" onclick="go('safety')">안전</button></div><header class="compact-place-head detail-heading"><small>${escPhoto(sub)}</small><h1>${escPhoto(title)}</h1></header>`;
}
function renderStop(k,i){
 const g=groups[k],x=g.items[i];if(!x)return renderPlaceMenu(k);
 const points=discoveryData[k]?.filter(p=>p[1]===x[0])||[], rows=(stories[k]||[]).filter(y=>y[0]===x[0]);
 const data=photoData[k+'|'+x[0]]||(k==='m'&&x[0]==='독립문 주변'?photoData['s|독립문']:[])||[];
 const primary=data[0], first=rows[0];
 const fallback=!primary?points.flatMap(p=>pointPhotos(p[0]).filter(v=>v.kind==='detail').map(v=>({v,p}))).find(Boolean):null;
 const preview=first?first[2].split(/(?<=[.!?。])\s+/)[0]:'';
 return detailTop(k,x[3]==='사진 해설'?'사진 해설':x[3]?'선택 관람':'핵심 관람',x[0])+`<article id="stop-${i}" class="card stop-focus v45-stop">${primary?`<figure class="stop-primary-photo"><button class="photo-zoom" type="button" aria-label="${escPhoto(primary[0])} 사진 확대" onclick="showPhoto(this.querySelector('img'))"><img src="${thumbnails[primary[1]]||primary[1]}" data-full="${primary[1]}" alt="${escPhoto(primary[0])}" decoding="async"></button><figcaption>${escPhoto(primary[0])} · ${creditLink(primary)}</figcaption></figure>`:fallback?`<div class="v57-point-preview"><p class="note">관람 포인트 참고 사진 · ${escPhoto(fallback.p[2])}</p>${pointPhotoFigure(fallback.v,pointGuides[fallback.p[0]])}</div>`:points.length?'<p class="note">장소 대표 사진은 없어요. 아래 관람 포인트에서 참고 자료를 확인해 보세요.</p>':'<p class="note">장소 사진은 아직 확보하지 못했어요. 현장 안내를 참고하세요.</p>'}<p class="stop-summary">${escPhoto(x[1])}</p>${first?`<section class="v45-preview"><small>대표 역사 이야기</small><h2>${escPhoto(first[1])}</h2><p>${escPhoto(preview)}</p><button class="secondary" onclick="openStory(${i},0)">이야기 읽기 →</button></section>`:''}<div class="observe"><strong>직접 살펴보기</strong><p>${escPhoto(x[2])}</p></div>${points.length?`<details class="v45-fold"><summary>관람 포인트 (${points.length}개)</summary>${points.map(pointMenuRow).join('')}</details>`:''}${rows.length?`<details class="v45-fold detail-stories"><summary>역사 이야기 전체 (${rows.length}편)</summary>${storyCards(k,x[0])}</details>`:''}${data.length>1?`<details class="v45-fold photo-box"><summary>다른 관찰 사진 (${data.length-1}장)</summary>${data.slice(1).map(photoFigure).join('')}</details>`:''}${longInfo[k+'|'+x[0]]?`<details class="v45-fold"><summary>장소 상세 해설</summary><p>${escPhoto(longInfo[k+'|'+x[0]])}</p></details>`:''}<div class="v45-actions"><button class="${saved[k+i]?'done':'secondary'} visit-button" aria-pressed="${!!saved[k+i]}" onclick="toggle('${k}',${i})">${saved[k+i]?'✓ 관람했어요':'관람 확인'}</button><button class="secondary" onclick="returnPlaceMenu('${k}')">← 지도로 돌아가기</button></div></article>`;
}
function renderPoint(k,id){
 const p=discoveryData[k]?.find(x=>x[0]===id);if(!p)return renderPlaceMenu(k);
 const i=discoveryStop(k,p[1]),storyN=(stories[k]||[]).filter(y=>y[0]===p[1]).length;
 return detailTop(k, p[1]+' · '+discoveryLabel(p),p[2])+`<section class="card point-focus">${discoveryRow(k,p,true)}</section><button class="secondary whole-building" onclick="navigateDetail('${k}',${i})">${escPhoto(p[1])} 전체 해설 보기</button>${storyN?`<details class="card detail-stories"><summary>${escPhoto(p[1])}의 역사 이야기 (${storyN}편)</summary>${storyCards(k,p[1])}</details>`:''}<div class="detail-bottom"><button class="secondary" onclick="returnPlaceMenu('${k}')">← 관람 메뉴로 돌아가기</button></div>`;
}
