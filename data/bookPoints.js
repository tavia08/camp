/* V52: 사진 원본, 책 쪽수 및 관찰 대상 일치 여부 점검. */
const bookPoints={"g-bridge":[["영제교 물길의 석조 동물","images/book-points/v52-g-bridge.webp",91,"detail"]],"g-rank":[["근정전 조정과 품계석의 배치 (전경)","images/book-points/v49-01.webp",null,"context"]],"g-ring":[["조정 바닥의 쇠고리와 박석","images/book-points/v52-g-ring.webp",112,"detail"],["19세기 궁중 행사 그림 속 차일 (국립중앙박물관 소장, 책에 수록)","images/book-points/v52-g-ring-painting.webp",112,"historic"]],"g-animals":[["물을 담았던 드므","images/book-points/v52-g-animals.webp",113,"detail"],["근정전 월대의 동물 조각","images/book-points/v52-g-animals-animal.webp",117,"detail"],["근정전 상하월대 정면 계단 (흑백 기록 사진)","images/book-points/v52-g-animals-platform.webp",null,"detail"]],"g-throne":[["근정전 천장의 일곱 발톱 용 장식 (2016년)","images/book-points/v52-g-throne-ceiling.webp",null,"detail"]],"g-pillars":[["근정전 행각의 기둥과 주춧돌 (흑백 기록 사진)","images/book-points/v52-g-pillars.webp",null,"detail"]],"g-office":[["사정전 일대 전경 (항공 사진)","images/book-points/v52-g-office.webp",null,"context"],["사정전 내부","images/book-points/v52-g-office-inside.webp",null,"context"]],"g-well":[["어정 (강녕전 보조 건물 응지당 앞)","images/book-points/v52-g-well.webp",245,"detail"]],"g-toad":[["아미산의 굴뚝과 석조 정원 시설 (두꺼비 세부는 보이지 않음)","images/book-points/v52-g-toad.webp",246,"context"]],"g-pavilion":[["경회루 1층 돌기둥","images/book-points/v52-g-pavilion.webp",null,"detail"]],"g-wall":[["자경전 십장생 굴뚝","images/book-points/v52-g-wall.webp",null,"detail"]],"g-wind":[["경복궁 풍기대","images/book-points/v52-g-wind.webp",null,"detail"]],"g-pond":[["향원정 일대 복원 이전 모습 (2005년)","images/book-points/v52-g-pond.webp",null,"historic"]],"g-library":[["집옥재 일대 전경","images/book-points/v52-g-library.webp",null,"context"]],"g-prince":[["자선당 외관","images/book-points/v52-g-prince.webp",null,"detail"],["비현각 외관","images/book-points/v52-g-prince-study.webp",null,"detail"]],"d-trees":[["창덕궁 회화나무군 (2017년)","images/book-points/v52-d-trees.webp",null,"detail"]],"d-offices":[["궐내각사 약방 일대 전경","images/book-points/v52-d-offices.webp",null,"detail"]],"d-modern":[["인정전 내부의 전등과 창호 (2016년)","images/book-points/v52-d-modern.webp",null,"detail"]],"d-car":[["희정당 남행각 돌출 현관 (2019년)","images/book-points/v52-d-car.webp",null,"detail"]],"d-queen":[["대조전 정면 외관 (흑백 기록 사진)","images/book-points/v52-d-queen.webp",null,"detail"]],"d-study":[["성정각 전경 (2024년)","images/book-points/v49-09.webp",null,"detail"]],"d-simple":[["낙선재의 단청 없는 외관","images/book-points/v52-d-simple.webp",null,"detail"]],"d-pattern":[["낙선재 담장 무늬","images/book-points/v52-d-pattern.webp",null,"detail"]],"d-garden":[["낙선재 화계","images/book-points/v52-d-garden.webp",null,"detail"]],"c-bridge":[["옥천교 판석과 돌난간","images/book-points/v52-c-bridge.webp",null,"context"]],"c-throne":[["명정전 어좌와 일월오봉도 (2013년)","images/book-points/v52-c-throne.webp",null,"detail"]],"c-corridor":[["빈양문에서 바라본 복도","images/book-points/v52-c-corridor.webp",254,"detail"]],"c-office":[["문정전 외관","images/book-points/v52-c-office.webp",null,"context"]],"c-sky":[["관천대","images/book-points/v52-c-sky.webp",null,"detail"]],"c-open":[["함인정","images/book-points/v52-c-open.webp",null,"detail"]],"c-life":[["환경전 마루와 창호 (내부 참고 사진)","images/book-points/v52-c-life.webp",null,"context"]],"c-pool":[["통명전 열천과 돌 물길","images/book-points/v52-c-pool.webp",null,"detail"]],"c-yanghwa":[["양화당 외관","images/book-points/v52-c-yanghwa.webp",null,"detail"],["영춘헌과 집복헌 전경","images/book-points/v49-17.webp",null,"detail"]],"c-wind":[["창경궁 풍기대","images/book-points/v52-c-wind.webp",null,"detail"]],"c-taesil":[["성종 태실과 태실비","images/book-points/v52-c-taesil.webp",null,"detail"]],"c-pagoda":[["팔각칠층석탑 (2008년)","images/book-points/v52-c-pagoda.webp",null,"detail"]],"c-archery":[["관덕정","images/book-points/v52-c-archery.webp",null,"detail"]],"s-history":[["형무소역사실 (연혁 수치는 안내판에서 확인)","images/prison-guide/v52-s-history.webp",2,"context"]],"s-records":[["민족저항실 2의 수형기록카드 전시 벽면","images/prison-guide/v52-s-records.webp",2,"context"]],"s-resistance":[["민족저항실 3 전시 공간","images/prison-guide/v52-s-resistance.webp",2,"context"]],"s-interview":[["지하 취조실 전시 공간","images/prison-guide/v52-s-interview.webp",2,"context"]],"s-central":[["중앙사 파놉티콘 구조","images/prison-guide/v52-s-central.webp",2,"detail"]],"s-cells":[["12옥사 복도와 감방 출입문","images/prison-guide/v52-s-cells.webp",2,"detail"]],"s-democracy":[["11옥사 2층 복도 (민주화운동 전시는 현장에서 확인)","images/prison-guide/v52-s-democracy.webp",null,"context"]],"s-labor":[["공작사 노역 전시","images/prison-guide/v52-s-labor.webp",2,"detail"]],"s-memory":[["공작사 기억 1945~1987 전시","images/prison-guide/v52-s-memory.webp",2,"detail"]],"s-hospital":[["한센병사 외관","images/prison-guide/v52-s-hospital.webp",null,"context"]],"s-memorial":[["추모공간 조형물","images/prison-guide/v52-s-memorial.webp",2,"context"]],"s-execution":[["사형장 외관","images/prison-guide/v52-s-execution.webp",null,"context"]],"s-passage":[["시구문 입구","images/prison-guide/v52-s-passage.webp",null,"detail"]],"s-yard":[["격벽장 벽의 배치","images/prison-guide/v52-s-yard.webp",null,"detail"]],"s-women":[["여옥사 내부 복도 (2019년 촬영)","images/prison-guide/v52-s-women.webp",null,"context"]],"s-tower":[["붉은 벽돌 망루 (2019년)","images/prison-guide/v52-s-tower.webp",null,"detail"]],"s-kitchen":[["취사장 외관","images/prison-guide/v52-s-kitchen.webp",null,"context"]],"c-roof":[["통명전 전경과 월대","images/book-points/v53-c-roof.webp",null,"detail"]],"w-remains":[["유해발굴 상징존","images/war-guide/remains.webp",2,"detail"]],"w-flag":[["재일학도의용군 태극기","images/war-guide/flag.webp",2,"detail"]],"w-armistice":[["정전협정 체결 전시","images/war-guide/armistice.webp",2,"detail"]],"w-un-park":[["유엔기념공원 재현 공간","images/war-guide/un-park.webp",2,"detail"]],"w-un-aid":[["유엔 참전국 활동 전시","images/war-guide/un-aid.webp",2,"context"]],"w-tears":[["눈물방울 전시","images/war-guide/tears.webp",2,"detail"]],"w-names":[["전사자 명비 안내 삽화","images/war-guide/names.webp",1,"illustration"]],"w-brothers":[["형제의 상 포옹하는 두 형제 (1996년 촬영)","images/war-guide/brothers.webp",null,"detail"]],"w-independence":[["일제강점기 전시","images/war-guide/independence.webp",2,"context"]],"w-peace":[["평화의 시계탑 공식 안내 삽화","images/war-guide/peace.webp",1,"illustration"]]};
const pointPhotoRefs={"g-gate":[["images/gyeongbokgung/001.webp","detail","광화문"],["images/gyeongbokgung/002.webp","detail","해치 석상"]],"g-bridge":[["images/gyeongbokgung/004.webp","detail","흥례문과 근정문 사이 석조 장식"]],"g-rank":[["images/gyeongbokgung/006.webp","detail","품계석"]],"g-roof":[["images/gyeongbokgung/009.webp","detail","강녕전"]],"g-chimney":[["images/gyeongbokgung/011.webp","detail","아미산 굴뚝"]],"g-pavilion":[["images/gyeongbokgung/012.webp","context","경회루"]],"g-japsang":[["images/gyeongbokgung/013.webp","form","잡상 형태 참고 (경회루 여부 미확인)"],["images/gyeongbokgung/012.webp","context","경회루"]],"g-sujeong":[["images/gyeongbokgung/061.webp","detail","수정전 전경"]],"g-wall":[["images/gyeongbokgung/063.webp","detail","자경전 꽃담 무늬"]],"g-pond":[["images/gyeongbokgung/014.webp","detail","향원정 육각 정자 (촬영 당시 모습, 다리 위치는 현장 확인)"]],"g-modern":[["images/gyeongbokgung/064.webp","historic","건청궁 옥호루 옛 기록 사진 (현재 외관은 현장 확인)"]],"d-bridge":[["images/changdeokgung/016.webp","detail","금천교 아치와 석조 장식"]],"d-court":[["images/changdeokgung/017.webp","detail","인정전"]],"d-blue":[["images/changdeokgung/018.webp","detail","선정전 청기와"]],"d-car":[["images/changdeokgung/020.webp","context","희정당"]],"d-simple":[["images/changdeokgung/021.webp","detail","낙선재"]],"c-gate":[["images/changgyeonggung/029.webp","context","홍화문 외관 (방향은 공식 지도에서 확인)"]],"c-hall":[["images/changgyeonggung/025.webp","detail","명정전"]],"c-life":[["images/changgyeonggung/023.webp","detail","환경전"],["images/changgyeonggung/024.webp","detail","경춘전"]],"c-roof":[["images/changgyeonggung/022.webp","context","통명전 현판과 정면"]],"c-pond":[["images/changgyeonggung/026.webp","detail","춘당지"]],"c-greenhouse":[["images/changgyeonggung/027.webp","detail","대온실"],["images/changgyeonggung/028.webp","detail","대온실 철제 구조"]],"s-records":[["images/seodaemun/070.webp","historic","수형기록 자료 예시: 박금철 (현장 전시 여부 미확인)"]],"g-throne":[["images/gyeongbokgung/007.webp","detail","근정전 어좌와 일월오봉도 (세부는 현장 확인)"]],"s-wall":[["images/seodaemun/042.webp","detail","붉은 벽돌 담장"]]};

// V54: War Memorial official materials

Object.assign(pointPhotoRefs,{
  "w-turtle": [
    [
      "images/war-memorial/050.webp",
      "historic",
      "거북선 전시 모형 전체 (과거 전시)"
    ]
  ]
});

Object.assign(pointPhotoRefs,{
  "i-pavilion": [
    [
      "images/insa-guide/pavilion.webp",
      "detail",
      "팔각정 (2006년 사진)"
    ]
  ],
  "i-pagoda": [
    [
      "images/insadong/039.webp",
      "detail",
      "보호 시설 안의 석탑"
    ],
    [
      "images/insadong/038.webp",
      "historic",
      "십층석탑 (과거 모습)"
    ]
  ],
  "i-stele": [
    [
      "images/insa-guide/stele.webp",
      "detail",
      "대원각사비 (2006년 사진)"
    ]
  ],
  "i-relief": [
    [
      "images/insadong/040.webp",
      "detail",
      "3·1운동 기념 부조 (2004년 사진)"
    ]
  ],
  "i-noan": [
    [
      "images/insa-guide/noan.webp",
      "detail",
      "노안당 외관 (2019년 사진)"
    ]
  ],
  "i-norak": [
    [
      "images/insa-guide/norak.webp",
      "detail",
      "노락당과 마당 (2019년 사진)"
    ]
  ],
  "i-iro": [
    [
      "images/unhyeongung/060.webp",
      "detail",
      "이로당 일대 (과거 사진)"
    ]
  ],
  "i-post": [
    [
      "images/insa-guide/post.webp",
      "detail",
      "우정총국 건물 (과거 촬영)"
    ]
  ],
  "i-stamp": [
    [
      "images/insa-guide/stamp.webp",
      "historic",
      "1884년 5문 우표 자료"
    ]
  ],
  "i-jogye": [
    [
      "images/insa-guide/jogye.webp",
      "context",
      "대웅전 주변 (2006년 사진)"
    ]
  ],
  "i-pine": [
    [
      "images/insa-guide/pine.webp",
      "detail",
      "조계사 백송 (2006년 사진)"
    ]
  ],
  "i-door": [
    [
      "images/insa-guide/door.webp",
      "detail",
      "대웅전 문살 (2006년 사진)"
    ]
  ],
  "i-sign": [
    [
      "images/insadong/031.webp",
      "detail",
      "한글 간판 (과거 사진)"
    ]
  ],
  "i-pottery": [
    [
      "images/insa-guide/teaset.webp",
      "form",
      "인사동 다기 사진 (형태 참고)"
    ]
  ],
  "i-paper": [
    [
      "images/insa-guide/paper.webp",
      "detail",
      "인사동 한지 판매점 (과거 사진)"
    ]
  ],
  "i-tea": [
    [
      "images/insa-guide/tea.webp",
      "context",
      "인사동 찻집 내부 (과거 사진)"
    ],
    [
      "images/insa-guide/teaset.webp",
      "form",
      "인사동 다기 (과거 사진)"
    ]
  ],
  "i-ssam": [
    [
      "images/insadong/035.webp",
      "context",
      "쌈지길 외부 (과거 사진)"
    ]
  ],
  "i-craft": [
    [
      "images/insadong/036.webp",
      "context",
      "쌈지길 상점 안내 (과거 사진)"
    ]
  ],
  "i-tools": [
    [
      "images/insa-guide/paper.webp",
      "form",
      "한지 진열 (종이 참고)"
    ]
  ],
  "i-church": [
    [
      "images/insa-guide/church.webp",
      "context",
      "승동교회 외관 (과거 촬영)"
    ]
  ],
  "i-cheon": [
    [
      "images/insa-guide/cheondo.webp",
      "detail",
      "천도교 중앙대교당 외관"
    ]
  ],
  "i-bospav": [
    [
      "images/insa-guide/bosingak.webp",
      "context",
      "보신각 외부 행사 모습 (2007년 사진)"
    ]
  ],
  "i-bell": [
    [
      "images/insa-guide/bell.webp",
      "detail",
      "보신각에 걸린 종 (2007년 사진)"
    ],
    [
      "images/insa-guide/oldbell.webp",
      "historic",
      "국립중앙박물관의 옛 보신각 동종"
    ]
  ]
});

pointPhotoRefs["i-ssam"].unshift(["images/insa-guide/ssam.webp", "detail", "쌈지길 내부 마당과 층별 통로 (2012년 사진)"]);

pointPhotoRefs["i-bospav"].unshift(["images/insa-guide/bospav2.webp", "detail", "보신각 누각 외관"]);
