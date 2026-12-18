// V41: touch targets aligned to the original illustrated map; no geographic navigation claims.
function interactivePalaceMap(k){
 const m=palettePalaceMaps[k];if(!m)return '';
 const mem=menuMemory(k),g=groups[k];
 const areaTitles={s:'역사관 지도',i:'인사동 골목 안내도',w:'층별 관람 안내도',m:'독립문·영천시장 안내도'};
 const areaNotes={s:'역사관 공식 리플렛(2019) 안내도예요. 민족저항실과 지하 전시실은 전시관 내부 메뉴에서 선택해요. 독립문은 역사관 밖에 있어요.',i:'인사동길 주변의 위치를 단순화한 학습용 안내도예요. 필방은 거리 곳곳에 있어요. 모든 장소를 방문할 필요는 없어요.',w:'실내 전시를 층별로, 야외 관람 공간을 별도로 모았어요. 전시 개선으로 공개 구역이 달라질 수 있으니 당일 안내판을 확인해요.',m:'독립공원과 영천시장을 구분한 학습용 안내도예요. 인솔교사가 지정한 이동 범위 안에서 관람해요.'};
 const scale=mapScale(mem);
 const prisonRoute=k==='s'?prisonRoutePanel(g):'';
 const buttons=m.nodes.map(([name,label,x,y,w])=>{
  const i=g.items.findIndex(a=>a[0]===name);if(i<0)return '';
  const stop=g.items[i],visited=!!saved[k+i],type=stop[3]==='사진 해설'?'photo':stop[3]?'optional':'core';
  return `<button type="button" class="palace-hotspot ${type} ${visited?'visited':''} ${label.length>7?'long-label':''}" style="left:${100*(x-w/2)/760}%;top:${100*(y-(k==='s'?18:65))/m.height}%;width:${100*w/760}%;height:${100*(k==='s'?36:124)/m.height}%" onclick="jump(${i})" aria-label="${escPhoto(name)} ${visited?'관람함, ':''}해설 열기" data-map-stop="${i}"><span>${visited?'<b class="map-visited-mark" aria-hidden="true">✓ </b>':''}${escPhoto(label).replaceAll('·','·<wbr>')}</span></button>`;
 }).join('');
 return `<section id="illustrated-map" class="palace-map-card" aria-label="${escPhoto(g.name)} 일러스트 지도"><div class="palace-map-heading"><div><h2>${areaTitles[k]||'궁궐 지도'}</h2><p>${areaTitles[k]?'관람 장소나 이름을 눌러 해설을 열어요.':'건물이나 이름을 눌러 해설을 열어요.'}</p></div><button class="secondary map-list-shortcut" type="button" onclick="openMapPlaceList()">목록 보기 ↓</button></div><div class="map-scale-controls" role="group" aria-label="지도 크기">${[["fit","전체"],["large","크게"],["detail","더 크게"]].map(([v,t])=>`<button type="button" data-map-scale="${v}" aria-pressed="${scale===v}" onclick="setMapScale('${k}','${v}')">${t}</button>`).join('')}</div><p class="map-scale-hint" id="map-scale-hint" aria-live="polite">${mapScaleHint(scale)}</p><div class="palace-map-scroll scale-${scale}" id="palace-map-scroll" tabindex="0" role="region" aria-label="터치하여 이동하는 관람 지도" onscroll="rememberMapPosition('${k}',this.scrollLeft,this.scrollTop)"><div class="palace-map-stage ${k==='s'?'prison-official':''}" style="aspect-ratio:760/${m.height}"><img class="palace-map-background" src="${m.image}" width="760" height="${m.height}" alt="" decoding="async" draggable="false">${buttons}</div></div>${prisonRoute}<div class="map-key"><span class="map-key-core">핵심</span><span class="map-key-optional">선택</span>${k==='d'?'<span class="map-key-photo">사진 해설</span>':''}<span class="map-key-visited">✓ 관람함</span></div><p class="map-note">${areaNotes[k]||'전각의 상대적인 배치를 단순화했어요.'} 실제 거리와 통행로는 공식 지도 및 현장 안내를 따라요.</p>${k==='d'?'<p class="map-note">돈화문은 보수 중이에요. 금호문 쪽 입장 안내를 따르고, 후원은 관람에서 제외해요.</p>':k==='c'?'<p class="map-note">함양문 쪽에서 들어오는 경우 인솔교사의 안내를 따라요.</p>':''}<div class="palace-map-actions"><button class="secondary" onclick="openMapPlaceList()">장소 목록 바로 보기 ↓</button>${link(officialMaps[k]||(k==='m'?'https://korean.visitseoul.net/attractions/%EC%98%81%EC%B2%9C%EC%8B%9C%EC%9E%A5/KOP028253':sources[k]),areaTitles[k]?'공식 관람 안내':'공식 지도')}</div></section>`;
}

function mapScale(mem){return ['fit','large','detail'].includes(mem.mapScale)?mem.mapScale:'fit'}
function mapScaleHint(scale){return scale==='fit'?'건물 이름을 누르거나, 글씨가 작으면 지도를 확대해 보세요.':'지도를 상하좌우로 밀어서 살펴보세요.'}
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
 const hint=document.getElementById('map-scale-hint');if(hint)hint.textContent=mapScaleHint(scale);
 if(scale==='fit'){scroll.scrollLeft=0;scroll.scrollTop=0;}
 else {
  scroll.scrollLeft=Math.max(0,stage.offsetWidth*cx-scroll.clientWidth/2);
  scroll.scrollTop=old==='fit'?0:Math.max(0,stage.offsetHeight*cy-scroll.clientHeight/2);
 }
 rememberMapPosition(k,scroll.scrollLeft,scroll.scrollTop);
}

function prisonRoutePanel(g){const order=['역사전시관','민족저항실','지하 전시실','중앙사','옥사','공작사','한센병사','추모 공간','사형장','시구문','격벽장','여옥사','망루와 담장','취사장','독립문'];return `<section class="prison-route"><h3>추천 관람 순서 · 약 60분</h3><p>공식 추천 코스를 앱의 장소 구성에 맞게 재구성했어요. 현장 안내와 인솔교사의 지시를 우선해요.</p><div class="prison-route-grid">${order.map((name,n)=>{const i=g.items.findIndex(a=>a[0]===name);return i<0?'':`<button class="secondary" onclick="jump(${i})">${n+1}. ${escPhoto(name)}</button>`}).join('')}</div><p class="map-note">지도 출처: 서대문형무소역사관 공식 리플렛 1쪽 (2019). 공개 재배포 권한 확인 필요.</p></section>`}
