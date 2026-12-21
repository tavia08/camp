// V41: touch targets aligned to the original illustrated map; no geographic navigation claims.
function mapHotspotRect(k,node){
 const [name,label,x,y,w]=node;
 const half=k==='i'?50:62;
 const trimTop=k==='i'?(name==='보성사 터(수송공원)'?32:name==='천도교 중앙대교당'?23:0):0;
 const trimWidth=0;
 return {left:x-(w-trimWidth)/2,top:y-half+trimTop,width:w-trimWidth,height:2*half-trimTop};
}
function locationPalaceMap(k){
 const m=palettePalaceMaps[k];if(!m)return '';
 const mem=menuMemory(k),g=groups[k];
 const areaTitles={s:'역사관 공간 안내도',i:'인사동 골목 안내도',w:'층별 관람 안내도',m:'독립문·영천시장 안내도'};
 const areaNotes={s:'역사관 시설의 모습을 단순화하고 주제별로 배열한 학습용 안내도예요. 실제 배치나 통행 경로는 아래 공식 안내도를 확인해요. 독립문은 역사관 밖에 있어요.',i:'비짓서울 3·1운동 도보 지도와 서울시 위치 안내를 참고해 새로 그린 학습용 지도예요. 건물은 특징을 단순화한 삽화이며 실제 축척이나 정밀 동선이 아니에요.',w:'실내 전시를 층별로, 야외 관람 공간을 별도로 모은 학습용 안내도예요. 그림은 전시 주제를 표현하며 실제 전시실의 배치와 동선을 나타내지는 않아요. 전시 개선으로 공개 구역이 달라질 수 있으니 당일 안내판을 확인해요.',m:'독립공원과 영천시장을 구분한 학습용 안내도예요. 인솔교사가 지정한 이동 범위 안에서 관람해요.'};
 const scale=mapScale(mem);
 const prisonRoute=k==='s'?prisonRoutePanel(g)+`<details class="v58-official-map"><summary>공식 안내도 원본 참고</summary><button class="photo-zoom" type="button" onclick="showPhoto(this.querySelector('img'))" aria-label="공식 안내도 확대"><img src="images/maps/seodaemun-official.webp" alt="서대문형무소역사관 공식 리플렛의 안내도" loading="lazy"></button><p class="map-note">공식 리플렛(2019) 자료예요. 현재 배치와 관람 제한은 현장 안내를 우선해요. <a href="credits.html#prison-guide" target="_blank" rel="noopener">출처</a></p></details>`:'';
 const buttons=m.nodes.map(([name,label,x,y,w])=>{
  const i=g.items.findIndex(a=>a[0]===name);if(i<0)return '';
  const rect=mapHotspotRect(k,[name,label,x,y,w]);
  const stop=g.items[i],visited=!!saved[k+i],type=stop[3]==='사진 해설'?'photo':stop[3]?'optional':'core';
  return `<button type="button" class="palace-hotspot ${type} ${visited?'visited':''} ${label.length>7?'long-label':''}" style="left:${100*rect.left/760}%;top:${100*rect.top/m.height}%;width:${100*rect.width/760}%;height:${100*rect.height/m.height}%" onclick="jump(${i})" aria-label="${escPhoto(name)} ${visited?'관람함, ':''}해설 열기" data-map-stop="${i}"><span>${visited?'<b class="map-visited-mark" aria-hidden="true">✓ </b>':''}${escPhoto(label).replaceAll('·','·<wbr>')}</span></button>`;
 }).join('');
 return `<section id="illustrated-map" class="palace-map-card" aria-label="${escPhoto(g.name)} 일러스트 지도"><div class="palace-map-heading"><div><h2>${areaTitles[k]||'궁궐 지도'}</h2><p>${areaTitles[k]?'관람 장소나 이름을 눌러 해설을 열어요.':'건물이나 이름을 눌러 해설을 열어요.'}</p></div><button class="secondary map-list-shortcut" type="button" onclick="openMapPlaceList()">목록 보기 ↓</button></div><div class="map-scale-controls" role="group" aria-label="지도 크기">${[["fit","전체"],["large","크게"],["detail","더 크게"]].map(([v,t])=>`<button type="button" data-map-scale="${v}" aria-pressed="${scale===v}" onclick="setMapScale('${k}','${v}')">${t}</button>`).join('')}</div><p class="map-scale-hint" id="map-scale-hint" aria-live="polite">${mapScaleHint(scale,k)}</p><div class="palace-map-scroll scale-${scale}" id="palace-map-scroll" tabindex="0" role="region" aria-label="터치하여 이동하는 관람 지도" onscroll="rememberMapPosition('${k}',this.scrollLeft,this.scrollTop)"><div class="palace-map-stage ${k==='s'?'prison-illustrated':k==='i'?'insadong-illustrated':''}" style="aspect-ratio:760/${m.height}"><img class="palace-map-background" src="${m.image}" width="760" height="${m.height}" alt="" decoding="async" draggable="false">${buttons}</div></div>${prisonRoute}${k==='i'?insaRoutePanel(g):''}<div class="map-key"><span class="map-key-core">핵심</span><span class="map-key-optional">선택</span>${k==='d'?'<span class="map-key-photo">사진 해설</span>':''}<span class="map-key-visited">✓ 관람함</span></div><p class="map-note">${areaNotes[k]||'전각의 상대적인 배치를 단순화했어요.'} 실제 거리와 통행로는 공식 지도 및 현장 안내를 따라요.</p>${k==='d'?'<p class="map-note">돈화문은 보수 중이에요. 금호문 쪽 입장 안내를 따르고, 후원은 관람에서 제외해요.</p>':k==='c'?'<p class="map-note">함양문 쪽에서 들어오는 경우 인솔교사의 안내를 따라요.</p>':''}<div class="palace-map-actions"><button class="secondary" onclick="openMapPlaceList()">장소 목록 바로 보기 ↓</button>${link(officialMaps[k]||(k==='m'?'https://korean.visitseoul.net/attractions/%EC%98%81%EC%B2%9C%EC%8B%9C%EC%9E%A5/KOP028253':sources[k]),areaTitles[k]?'공식 관람 안내':'공식 지도')}</div></section>`;
}

function mapScale(mem){return ['fit','large','detail'].includes(mem.mapScale)?mem.mapScale:'fit'}
function mapScaleHint(scale,k=state.key){return scale==='fit'?'장소 이름을 누르거나, 글씨가 작으면 지도를 확대해 보세요.':'지도를 상하좌우로 밀어서 살펴보세요.'}
function skipToPalaceList(){document.getElementById('place-tabs')?.scrollIntoView?.({block:'start',behavior:'auto'})}
function openMapPlaceList(){
 if(state.view!=='place')return;
 if(menuMemory(state.key).tab!=='places')selectPlaceTab('places');
 else skipToPalaceList();
}
function returnToMap(){document.getElementById('illustrated-map')?.scrollIntoView?.({block:'start',behavior:'auto'})}
function rememberMapPosition(k,x,y){const m=menuMemory(k);m.mapLeft=x;m.mapTop=y;}
function restoreMapPosition(){const mem=menuMemory(state.key),el=document.getElementById('palace-map-scroll');if(el){el.scrollLeft=mem.mapLeft||0;el.scrollTop=mem.mapTop||0;}}
function setMapScale(k,scale){
 if(state.view!=='place'||state.key!==k||!['fit','large','detail'].includes(scale))return;
 const m=menuMemory(k),old=mapScale(m);
 if(old===scale)return;
 const scroll=document.getElementById('palace-map-scroll'),stage=scroll?.querySelector('.palace-map-stage');
 if(!scroll||!stage)return;
 const cx=stage.offsetWidth?(scroll.scrollLeft+scroll.clientWidth/2)/stage.offsetWidth:.5;
 const cy=stage.offsetHeight?(scroll.scrollTop+scroll.clientHeight/2)/stage.offsetHeight:0;
 m.mapScale=scale;scroll.classList.remove('scale-fit','scale-large','scale-detail');scroll.classList.add('scale-'+scale);
 document.querySelectorAll('[data-map-scale]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mapScale===scale)));
 const hint=document.getElementById('map-scale-hint');if(hint)hint.textContent=mapScaleHint(scale,k);
 if(scale==='fit'){scroll.scrollLeft=0;scroll.scrollTop=0;}
 else {
  scroll.scrollLeft=Math.max(0,stage.offsetWidth*cx-scroll.clientWidth/2);
  scroll.scrollTop=old==='fit'?0:Math.max(0,stage.offsetHeight*cy-scroll.clientHeight/2);
 }
 rememberMapPosition(k,scroll.scrollLeft,scroll.scrollTop);
}

function prisonRoutePanel(g){const order=['역사전시관','민족저항실','지하 전시실','중앙사','옥사','공작사','한센병사','추모 공간','사형장','시구문','격벽장','여옥사','망루와 담장','취사장','독립문'];return `<section class="prison-route"><h3>추천 관람 순서 · 약 60분</h3><p>공식 추천 코스를 앱의 장소 구성에 맞게 재구성했어요. 현장 안내와 인솔교사의 지시를 우선해요.</p><div class="prison-route-grid">${order.map((name,n)=>{const i=g.items.findIndex(a=>a[0]===name);return i<0?'':`<button class="secondary" onclick="jump(${i})">${n+1}. ${escPhoto(name)}</button>`}).join('')}</div><p class="map-note">시설 해설과 관람 순서 참고: 서대문형무소역사관 공식 리플렛. 학습용 안내도는 별도로 제작했어요.</p></section>`}

function insaRoutePanel(g){const order=['탑골공원','승동교회','태화관 터','보성사 터(수송공원)','천도교 중앙대교당'];return `<details class="insa-route"><summary>3·1운동의 발자취 · 선택 탐방</summary><p>비짓서울 도보 코스 순서예요. 공식 코스는 약 90분이므로 점심 시간을 고려해 가까운 1~2곳만 선택해요. 이동 경로와 집결은 인솔교사 안내를 따라요.</p><div class="prison-route-grid">${order.map(name=>{const i=g.items.findIndex(a=>a[0]===name);return i<0?'':`<button class="secondary" onclick="jump(${i})">${escPhoto(name)}</button>`}).join('')}</div><p class="map-note"><a href="credits.html#insa-map" target="_blank" rel="noopener">지도와 해설 출처</a></p></details>`;}


 // V63 single interactive watercolor view. Full stop coverage includes unmarked Insadong places
 // in a clearly labelled adjacent list rather than attaching false locations to the artwork.
function interactivePalaceMap(k){return palettePalaceMaps[k]?.watercolor?watercolorPalaceMap(k):locationPalaceMap(k)}
function watercolorPalaceMap(k){
 const m=palettePalaceMaps[k],g=groups[k],scale=mapScale(menuMemory(k));
 const isInsa=k==='i';
 const note=isInsa?'비짓서울 도보 안내도를 수채화로 편집한 학습용 지도예요. 실제 거리와 길 찾기는 공식 지도와 현장 안내를 확인해요.':'전각과 공간을 단순화한 학습용 수채화 지도예요. 실제 건물 모습과 이동 경로는 공식 지도와 현장 안내를 확인해요.';
 const visit=(name)=>{const i=g.items.findIndex(a=>a[0]===name);return {i,visited:!!saved[k+i],type:g.items[i]?.[3]==='사진 해설'?'photo':g.items[i]?.[3]?'optional':'core'}};
 const markers=m.pins.map(([name,label,x,y])=>{
  const {i,visited,type}=visit(name);if(i<0)return '';
  return `<button type="button" class="v63-pin ${type} ${visited?'visited':''}" style="left:${x}%;top:clamp(var(--pin-half,18px), ${y}%, calc(100% - var(--pin-half,18px)))" aria-label="${escPhoto(name)} ${visited?'관람함, ':''}해설 열기" data-map-stop="${i}" onclick="jump(${i})"><span>${escPhoto(label).replaceAll('·','·<wbr>')}</span></button>`;
 }).join('');
 const anchors=isInsa?`<svg class="v63-location-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${m.pins.map(([, ,x,y,ax,ay])=>`<line x1="${ax}" y1="${ay}" x2="${x}" y2="${y}"/><circle cx="${ax}" cy="${ay}" r=".7"/>`).join('')}</svg>`:'';
 const extra=m.extraStops?.length?`<section class="v63-unmarked"><h3>지도 원본에 이름이 없는 장소</h3><p>정확한 위치가 그림에 표시되지 않은 장소예요. 아래에서 해설을 열고 주소와 실제 위치를 확인해요.</p><div class="v63-extra-stops">${m.extraStops.map(([name,label,address])=>{
  const {i,visited,type}=visit(name);if(i<0)return '';
  return `<button type="button" class="v63-extra ${type} ${visited?'visited':''}" onclick="jump(${i})" data-map-stop="${i}" aria-label="${escPhoto(name)} ${visited?'관람함, ':''}해설 열기"><strong>${visited?'✓ ':''}${escPhoto(label)}</strong><small>${escPhoto(address)}</small></button>`;
 }).join('')}</div></section>`:'';
 return `<section id="illustrated-map" class="palace-map-card v63-watercolor" aria-label="${escPhoto(g.name)} 장소 선택 지도">
 <div class="palace-map-heading"><div><h2>${isInsa?'인사동 골목 지도':'궁궐 지도'}</h2><p>장소 이름을 누르면 해설이 열려요.</p></div><button class="secondary map-list-shortcut" type="button" onclick="openMapPlaceList()">목록 보기 ↓</button></div>
 <div class="map-scale-controls" role="group" aria-label="지도 크기">${[['fit','전체'],['large','크게'],['detail','더 크게']].map(([v,t])=>`<button type="button" data-map-scale="${v}" aria-pressed="${scale===v}" onclick="setMapScale('${k}','${v}')">${t}</button>`).join('')}</div>
 <p class="map-scale-hint" id="map-scale-hint" aria-live="polite">${mapScaleHint(scale,k)}</p>
 <div class="palace-map-scroll scale-${scale}" id="palace-map-scroll" tabindex="0" role="region" aria-label="확대 가능한 장소 선택 지도" onscroll="rememberMapPosition('${k}',this.scrollLeft,this.scrollTop)">
 <div class="palace-map-stage v63-art-stage" style="aspect-ratio:${m.width}/${m.height}"><img class="palace-map-background" src="${m.image}" width="${m.width}" height="${m.height}" alt="${escPhoto(g.name)} 학습용 수채화 지도" decoding="async" draggable="false">${anchors}${markers}</div></div>
 <div class="map-key"><span class="map-key-core">핵심</span><span class="map-key-optional">선택</span>${k==='d'?'<span class="map-key-photo">사진 해설</span>':''}<span class="map-key-visited">✓ 관람함</span></div>
 <p class="map-note">${note} <a href="credits.html#v63-maps" target="_blank" rel="noopener">지도 출처</a></p>
 ${k==='d'?'<p class="map-note">금호문 쪽 입장 안내와 돈화문 보수 여부는 당일 현장 안내를 따라요. 후원은 이번 관람에서 제외해요.</p>':k==='c'?'<p class="map-note">함양문 쪽에서 들어오는 경우 인솔교사의 안내를 따라요.</p>':''}
 ${extra}${isInsa?insaRoutePanel(g):''}
 <div class="palace-map-actions"><button class="secondary" type="button" onclick="openMapPlaceList()">장소 목록 바로 보기 ↓</button>${link(officialMaps[k]||sources[k],isInsa?'공식 관람 안내':'공식 지도')}</div>
 </section>`;
}
