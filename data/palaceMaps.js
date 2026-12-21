// V41 original schematic map background + accessible tap targets. All coordinates are editorial layout units, not GPS.
const palettePalaceMaps={"g":{"height":1240,"nodes":[["광화문","광화문",390,1160,180,"gate"],["흥례문과 영제교","흥례문·영제교",390,1025,204,"bridgegate"],["근정전","근정전",390,885,190,"grand"],["사정전","사정전",390,745,175,"hall"],["강녕전","강녕전",390,610,175,"hall"],["교태전·아미산","교태전·아미산",390,472,210,"hall"],["경회루","경회루",153,520,184,"pavilion"],["향원정","향원정",390,272,176,"pavilion"],["수정전","수정전",145,745,175,"hall"],["자경전","자경전",611,454,175,"hall"],["건청궁","건청궁",405,113,185,"compound"],["집옥재와 팔우정","집옥재·팔우정",155,132,210,"compound"],["풍기대","풍기대",610,303,164,"stone"],["자선당·비현각","자선당·비현각",615,745,214,"compound"]],"image":"images/maps/gyeongbokgung.webp"},"d":{"height":990,"nodes":[["돈화문","돈화문",280,900,178,"gate"],["금천교","금천교",352,750,169,"bridge"],["인정전","인정전",183,510,187,"grand"],["선정전","선정전",410,520,171,"bluehall"],["희정당","희정당",395,391,171,"hall"],["낙선재","낙선재",615,625,178,"compound"],["함양문","함양문",630,190,165,"gate"],["대조전과 흥복헌","대조전·흥복헌",395,234,207,"compound"],["회화나무와 궐내각사","회화나무·궐내각사",135,660,228,"compound"],["성정각","성정각",620,378,169,"hall"]],"image":"images/maps/changdeokgung.webp"},"c":{"height":1210,"nodes":[["통명전","통명전",151,586,180,"hall"],["환경전과 경춘전","환경전·경춘전",145,715,214,"compound"],["명정전","명정전",330,845,174,"grand"],["춘당지","춘당지",395,283,180,"pond"],["대온실","대온실",385,104,205,"glass"],["홍화문","홍화문",665,845,140,"gate"],["문정전","문정전",340,995,175,"hall"],["옥천교","옥천교",516,845,124,"bridge"],["빈양문·숭문당","빈양문·숭문당",139,865,202,"compound"],["관천대","관천대",640,1090,175,"stone"],["함인정","함인정",350,650,170,"pavilion"],["양화당·영춘헌·집복헌","양화당·영춘헌·집복헌",143,445,230,"compound"],["풍기대·성종 태실","풍기대·성종 태실",382,459,216,"stone"],["팔각칠층석탑","팔각칠층석탑",616,388,205,"pagoda"],["관덕정","관덕정",617,169,165,"pavilion"]],"image":"images/maps/changgyeonggung.webp"},"s":{"height":1130,"nodes":[["역사전시관","역사전시관",444,700,228,"museum"],["민족저항실","민족저항실",444,837,225,"exhibit"],["중앙사","중앙사",455,535,178,"central"],["옥사","옥사",499,390,202,"cells"],["공작사","공작사",603,155,205,"workshop"],["격벽장","격벽장",135,388,192,"yard"],["추모 공간","추모 공간",140,155,202,"memorial"],["독립문","독립문",380,1040,206,"gate"]],"image":"images/maps/seodaemun.webp"}};

// V43 thematic street, floor and neighborhood guides.
Object.assign(palettePalaceMaps,{"i":{"height":940,"nodes":[["인사동 문화거리","인사동 문화거리",382,483,225,"street"],["쌈지길","쌈지길",380,277,190,"shop"],["필방 거리","필방 거리",140,480,218,"brush"],["운현궁","운현궁",610,172,220,"hanok"],["우정총국","우정총국",140,327,220,"post"],["인사도시유적전시관","인사도시유적전시관",140,790,238,"museum"],["탑골공원","탑골공원",610,778,220,"park"],["승동교회","승동교회",610,630,218,"church"],["태화관 터","태화관 터",140,635,218,"stone"]],"image":"images/maps/insadong.webp"},"w":{"height":900,"nodes":[["유엔실","유엔실",491,96,359,"flags"],["6·25전쟁실","6·25전쟁실",491,277,359,"exhibit"],["전쟁역사실","전쟁역사실",491,458,359,"exhibit"],["전사자 명비","전사자 명비",135,746,216,"wall"],["형제의 상","형제의 상",380,746,216,"statue"],["야외 기념 공간","야외 기념 공간",625,746,216,"stone"]],"image":"images/maps/war-memorial.webp"},"m":{"height":408,"nodes":[["독립문 주변","독립문 주변",190,212,292,"gate"],["영천시장","영천시장",569,212,292,"market"]],"image":"images/maps/yeongcheon-market.webp"}});

Object.assign(palettePalaceMaps.s,{"height": 509, "nodes": [["시구문", "시구문", 60, 80, 65, "site"], ["사형장", "사형장", 125, 93, 75, "site"], ["추모 공간", "추모 공간", 279, 101, 100, "site"], ["한센병사", "한센병사", 407, 85, 100, "site"], ["공작사", "공작사", 561, 96, 100, "site"], ["격벽장", "격벽장", 245, 192, 100, "site"], ["옥사", "10·11옥사", 545, 187, 110, "site"], ["옥사", "12옥사", 614, 286, 100, "site"], ["중앙사", "중앙사", 473, 273, 100, "site"], ["역사전시관", "전시관", 371, 350, 100, "site"], ["여옥사", "여옥사", 248, 417, 90, "site"], ["취사장", "취사장", 580, 385, 100, "site"], ["망루와 담장", "망루·담장", 331, 436, 105, "site"], ["독립문", "독립문 방향", 60, 462, 120, "site"]], "image": "images/maps/seodaemun-official.webp"});

// V55: independently drawn Insadong learning map based on Visit Seoul street relationships.
Object.assign(palettePalaceMaps.i,{"height": 890, "nodes": [["인사동 문화거리", "인사동 문화거리", 470, 483, 190, "street"], ["쌈지길", "쌈지길", 366, 344, 140, "shop"], ["탑골공원", "탑골공원", 653, 759, 172, "park"], ["운현궁", "운현궁", 643, 163, 160, "hanok"], ["우정총국", "우정총국", 162, 196, 165, "post"], ["필방 거리", "필방 거리", 640, 423, 150, "brush"], ["태화관 터", "태화관 터", 269, 558, 154, "stone"], ["승동교회", "승동교회", 461, 645, 160, "church"], ["인사도시유적전시관", "인사도시유적전시관", 242, 742, 222, "museum"], ["보성사 터(수송공원)", "보성사 터·수송공원", 96, 413, 182, "memorial"], ["천도교 중앙대교당", "천도교 중앙대교당", 478, 243, 214, "church"]], "image": "images/maps/insadong.webp"});

Object.assign(palettePalaceMaps.i,{
  "height": 1030,
  "nodes": [
    [
      "인사동 문화거리",
      "인사동 문화거리",
      470,
      483,
      190,
      "street"
    ],
    [
      "쌈지길",
      "쌈지길",
      366,
      344,
      140,
      "shop"
    ],
    [
      "탑골공원",
      "탑골공원",
      653,
      759,
      172,
      "park"
    ],
    [
      "운현궁",
      "운현궁",
      643,
      163,
      160,
      "hanok"
    ],
    [
      "우정총국",
      "우정총국",
      162,
      196,
      165,
      "post"
    ],
    [
      "필방 거리",
      "필방 거리",
      640,
      423,
      150,
      "brush"
    ],
    [
      "태화관 터",
      "태화관 터",
      269,
      558,
      154,
      "stone"
    ],
    [
      "승동교회",
      "승동교회",
      461,
      645,
      160,
      "church"
    ],
    [
      "인사도시유적전시관",
      "인사도시유적전시관",
      242,
      742,
      222,
      "museum"
    ],
    [
      "보성사 터(수송공원)",
      "보성사 터·수송공원",
      96,
      413,
      182,
      "memorial"
    ],
    [
      "천도교 중앙대교당",
      "천도교 중앙대교당",
      478,
      243,
      214,
      "church"
    ],
    [
      "조계사",
      "조계사",
      174,
      342,
      116,
      "hanok"
    ],
    [
      "보신각",
      "보신각",
      145,
      962,
      175,
      "pavilion"
    ]
  ],
  "image": "images/maps/insadong.webp"
});

// V58: independently illustrated education guides; existing place names remain unchanged.
Object.assign(palettePalaceMaps,{"s":{"height":1100,"nodes":[["시구문","시구문",135,158,198,"passage"],["사형장","사형장",380,158,198,"execution"],["추모 공간","추모 공간",625,158,198,"memorial"],["격벽장","격벽장",135,320,198,"yard"],["한센병사","한센병사",380,320,198,"hospital"],["공작사","공작사",625,320,198,"workshop"],["중앙사","중앙사",135,482,198,"central"],["옥사","10·11옥사",380,482,198,"cell"],["옥사","12옥사",625,482,198,"cell"],["여옥사","여옥사",135,644,198,"women"],["역사전시관","역사전시관",380,644,198,"museum"],["취사장","취사장",625,644,198,"kitchen"],["민족저항실","민족저항실",240,814,200,"exhibit"],["지하 전시실","지하 전시실",520,814,200,"interior"],["망루와 담장","망루·담장",240,1001,200,"tower"],["독립문","독립문",520,1001,200,"gate"]],"image":"images/maps/seodaemun-v58.webp"},"w":{"height":875,"nodes":[["유엔실","유엔실",515,151,370,"flags"],["6·25전쟁실","6·25전쟁실",515,329,370,"exhibit"],["전쟁역사실","전쟁역사실",515,507,370,"exhibit"],["전사자 명비","전사자 명비",135,785,214,"wall"],["형제의 상","형제의 상",380,785,214,"statue"],["야외 기념 공간","야외 기념 공간",625,785,214,"stone"]],"image":"images/maps/war-memorial.webp"}});
const v58MapShortLabels={"g": {"흥례문과 영제교": "흥례문", "교태전·아미산": "교태전", "집옥재와 팔우정": "집옥재·팔우정", "자선당·비현각": "자선당·비현각"}, "d": {"대조전과 흥복헌": "대조전·흥복헌", "회화나무와 궐내각사": "회화나무·각사"}, "c": {"환경전과 경춘전": "환경전·경춘전", "빈양문·숭문당": "빈양문 일대", "양화당·영춘헌·집복헌": "양화당 일대", "풍기대·성종 태실": "풍기대·태실", "팔각칠층석탑": "팔각칠층석탑"}, "i": {"보성사 터(수송공원)": "보성사 터", "인사도시유적전시관": "인사 유적전시관", "인사동 문화거리": "인사동길", "천도교 중앙대교당": "천도교 교당"}};
for(const [key,labels] of Object.entries(v58MapShortLabels)){for(const node of palettePalaceMaps[key].nodes){if(labels[node[0]])node[1]=labels[node[0]];}}

// V58 exterior orientation illustration above the floor guide.
palettePalaceMaps.w.height+=148;
for(const node of palettePalaceMaps.w.nodes)node[3]+=148;

// V59: watercolor learning illustrations. Coordinates identify recognizable artwork only,
// not actual geographic positions. V58's complete stop map remains available unchanged.
const watercolorMaps={
 g:{image:'images/maps/gyeongbokgung-v59.webp',width:1086,height:1448,pins:[
  ['광화문','광화문',50,93],['흥례문과 영제교','흥례문',50,79],
  ['근정전','근정전',50,55],['경회루','경회루',18,37],['향원정','향원정',49,16]
 ]},
 d:{image:'images/maps/changdeokgung-v59.webp',width:1086,height:1448,pins:[]},
 c:{image:'images/maps/changgyeonggung-v59.webp',width:1086,height:1448,pins:[
  ['대온실','대온실',79,23],['춘당지','춘당지',45,31],['팔각칠층석탑','팔각칠층석탑',17,17]
 ]},
 i:{image:'images/maps/insadong-v59.webp',width:1254,height:1254,printed:true,pins:[
  ['운현궁','운현궁',79,20],['천도교 중앙대교당','천도교 중앙대교당',57,22],
  ['쌈지길','쌈지길',46,39],['필방 거리','필방 거리',64,47],
  ['보성사 터(수송공원)','보성사 터',8.5,46],['조계사','조계사',26.5,42],
  ['태화관 터','태화관 터',44,62],['승동교회','승동교회',62,69],
  ['탑골공원','탑골공원',83,82],['보신각','보신각',37,91]
 ]}
};
