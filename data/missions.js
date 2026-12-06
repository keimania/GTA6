window.GTA6_DATA = window.GTA6_DATA || {};

window.GTA6_DATA.chapters = [
  {
    id: 'ch1',
    number: 1,
    koTitle: '챕터 1: 낙원처럼',
    enTitle: 'Just Like Paradise',
    region: '레오니다 키스 / 키 렌토 (Leonida Keys / Key Lento)',
    summary: '루시아의 가석방 출소와 제이슨의 초반 밀수·생활 기반 다지기. Ch.1 마감 전 한정 무기와 벅미 가족 저축 이체를 반드시 챙기세요.'
  },
  {
    id: 'ch2',
    number: 2,
    koTitle: '챕터 2: 잃어버린 낙원',
    enTitle: 'Paradise Lost',
    region: '포트 겔혼 (Port Gellhorn)',
    summary: '스탈렛 모텔을 거점으로 본격적인 2인조 범죄 시작. [아침 식사 심부름] 이후 자유 캐릭터 전환이 열립니다.'
  },
  {
    id: 'ch3',
    number: 3,
    koTitle: '챕터 3: 유흥, 욕망, 마약 자금',
    enTitle: 'Tits, Ass, Drug Money',
    region: '바이스 시티 (Vice City)',
    summary: '드레콴·부비 아이크·라울과 합류해 대도시로 진출하는 구간. 피날레 [카르텔 습격] 무살상 제압으로 프로페셔널 성향을 지키세요.'
  },
  {
    id: 'ch4',
    number: 4,
    koTitle: '챕터 4: 바이스 시티, 베이비',
    enTitle: 'Vice City, Baby',
    region: '오션 비치 & 바이스 시티 국제공항 (VCIA)',
    summary: 'Y호텔 701호를 거점으로 국제공항 대규모 습격 [VCIA 테이크다운]을 수행합니다. 진엔딩 $200만 자금의 핵심 구간입니다.'
  },
  {
    id: 'ch5',
    number: 5,
    koTitle: '챕터 5: 세상의 꼭대기에서, 엄마',
    enTitle: 'Top of the World, Ma',
    region: '바이스 시티 & 키 렌토 (최종장)',
    summary: '모든 복선이 수렴하는 최종장. [수수료 송금] 직전 수동 저장 후 ❤️ 표시된 2대 고정 선택을 따라가면 진엔딩에 도달합니다.'
  }
];

window.GTA6_DATA.missions = [
  // ==================== CHAPTER 1 (24 Main + 3 Side) ====================
  {
    id: 'c1-m01', chapter: 'ch1', order: '1-01', type: 'main',
    koTitle: '프롤로그', enTitle: 'Prologue', character: '루시아', region: '교도소 / 은행',
    summaryBullets: [
      '루시아의 과거 은행 강도 시퀀스 및 가석방 심사 도입부.',
      '기본 엄폐(R1), 조준(L2), 사격(R2) 조작을 익히며 진행합니다.'
    ]
  },
  {
    id: 'c1-m02', chapter: 'ch1', order: '1-02', type: 'main',
    koTitle: '낚으러 가기', enTitle: 'Gone Fishing', character: '제이슨', region: '키 렌토',
    summaryBullets: [
      '도니를 구출하고 밀수 화물을 회수한 뒤 루시아의 가석방 소식을 듣습니다.',
      '보트 조종과 수중/해상 이동 기초를 익힙니다.'
    ]
  },
  {
    id: 'c1-m03', chapter: 'ch1', order: '1-03', type: 'main',
    koTitle: '무장하기', enTitle: 'Gear Up', character: '제이슨', region: '키 렌토 아뮤네이션',
    summaryBullets: [
      '아뮤네이션에서 총기를 구매한 뒤 매복한 적들을 제압합니다.',
      '여유 자금이 생기면 권총 소음기(Suppressor)를 미리 장착해 두면 편합니다.'
    ]
  },
  {
    id: 'c1-m04', chapter: 'ch1', order: '1-04', type: 'main',
    koTitle: '살짝 긁힌 상처', enTitle: 'Just a Scratch', character: '제이슨', region: '키 렌토',
    summaryBullets: [
      '차량 수리 및 기초 주행 튜토리얼 임무.',
      '파손된 차량을 정비소까지 안전하게 몰고 가면 완료됩니다.'
    ]
  },
  {
    id: 'c1-s01', chapter: 'ch1', order: 'S-01', type: 'side',
    koTitle: '조이의 정비소: 코스탈 오토 케어', enTitle: 'Coastal Auto Care (Joey)', character: '제이슨/루시아', region: '키 렌토',
    sideReason: 'S급 편의성: 차량 무료 수리 & 원격 소환 해금',
    summaryBullets: [
      '휴대폰 메시지로 안내되는 조이의 정비소에 최대한 빨리 방문하세요.',
      '개방 즉시 차량 무료 수리 및 원하는 위치로의 차량 견인(소환) 기능이 열립니다.'
    ]
  },
  {
    id: 'c1-m05', chapter: 'ch1', order: '1-05', type: 'main',
    koTitle: '제조실 비용', enTitle: 'Lab Fees', character: '제이슨', region: '키 렌토',
    summaryBullets: [
      '브라이언을 대신해 임대료/수금 문제를 해결하는 초반 생활형 임무.'
    ]
  },
  {
    id: 'c1-m06', chapter: 'ch1', order: '1-06', type: 'main',
    koTitle: '관심은 꺼 줘', enTitle: 'Unwanted Attention', character: '제이슨', region: '경찰 압류 차고지',
    summaryBullets: [
      '경찰 압류 차고지에 잠입해 차량(피닉스)을 탈취하고 번호판/도색을 바꿉니다.',
      '경찰 시야 콘(미니맵 부채꼴) 밖으로 빠져 골목에 숨어 수배를 푸세요.'
    ]
  },
  {
    id: 'c1-m07', chapter: 'ch1', order: '1-07', type: 'main',
    koTitle: '배관 작업', enTitle: 'Pipework', character: '제이슨', region: '맨디의 집',
    summaryBullets: [
      '맨디의 임대료를 수금하고 주변 문제를 정리하는 짧은 임무.'
    ]
  },
  {
    id: 'c1-m08', chapter: 'ch1', order: '1-08', type: 'main',
    koTitle: '안녕! 아놀드', enTitle: 'Hey Arnold!', character: '제이슨', region: '마룬 키 레이더 기지',
    summaryBullets: [
      '남부 키 렌토 당구장 바에서 브라이언을 만나 칼(Cal)을 태운 뒤 마룬 키(Maroon Key) 레이더 기지로 이동합니다.',
      '작은 건물에서 아놀드 일당과 교전 후, 아놀드 처분 타이머 선택지가 뜹니다.'
    ],
    happyEndingNote: '❤️ 해피엔딩 고정 선택: 타이머가 끝나기 전에 반드시 [살려두기 (Spare)]를 선택하세요! 화면에 [절제(Restrained)]가 뜨며 프로페셔널 프로파일 유지에 필수입니다.'
  },
  {
    id: 'c1-m09', chapter: 'ch1', order: '1-09', type: 'main',
    koTitle: '아일랜드 드림즈', enTitle: 'Island Dreams', character: '제이슨', region: '레오니다 키스 해안',
    summaryBullets: [
      '켄튼(Kenton)을 도와 탐지기로 해안 보물을 찾고 돕스를 구출합니다.',
      '완료 후 켄튼의 난파선 보물 잠수 사이드 라인이 열립니다.'
    ]
  },
  {
    id: 'c1-s02', chapter: 'ch1', order: 'S-02', type: 'side',
    koTitle: '켄튼의 난파선 보물 잠수', enTitle: 'Kenton’s Shipwreck Diving', character: '제이슨/루시아', region: '레오니다 전역 해역',
    sideReason: 'S급 자금원: 7개 난파선(33개 탐색) 고액 현금 파밍',
    summaryBullets: [
      '[아일랜드 드림즈] 이후 해역별 난파선 다이빙 포인트를 탐사할 수 있습니다.',
      '진엔딩 $200만 가족 저축이 부족할 때 틈틈이 회수하면 큰 보탬이 됩니다.'
    ]
  },
  {
    id: 'c1-m10', chapter: 'ch1', order: '1-10', type: 'main',
    koTitle: '풍수지리', enTitle: 'Feng Shui', character: '제이슨', region: '제이슨의 집',
    summaryBullets: [
      '칼을 만나고 제이슨의 은신처(난간·가구 등)를 정비합니다.',
      '이 임무 다음날 아침 루시아의 출소 연락이 옵니다.'
    ],
    missableNote: '루시아 마중을 가기 전에 집 수리를 끝내두면 추후 관계도 보너스를 받기 좋습니다.'
  },
  {
    id: 'c1-m11', chapter: 'ch1', order: '1-11', type: 'main',
    koTitle: '루시아의 출소', enTitle: 'Lucia’s Release', character: '제이슨', region: '햄릿 교도소',
    summaryBullets: [
      '햄릿 교도소로 가기 전 선택적 5대 준비(식료품, 꽃, 목걸이 구매, 새 옷, 이발)를 챙길 수 있습니다.',
      '교도소 경비원과 대화 후 루시아를 차에 태워 북쪽 러스티 앵커(Rusty Anchor) 바로 이동합니다.'
    ],
    happyEndingNote: '❤️ 해피엔딩 팁: 출소 전 5가지 준비(특히 루시아 목걸이·꽃)와 집 수리를 해두면 관계도 게이지가 초반부터 크게 상승합니다.'
  },
  {
    id: 'c1-m12', chapter: 'ch1', order: '1-12', type: 'main',
    koTitle: '귀가', enTitle: 'Coming Home', character: '제이슨/루시아', region: '러스티 앵커 바 → 해변',
    summaryBullets: [
      '바 안에서 술을 주문하고 루시아 쪽으로 왼쪽 스틱을 밀어 함께 춤을 춥니다.',
      '뒤뜰에서 당구 한 판 후 에비에이터즈(Aviators) 무리와 주먹다짐(막기/공격)을 벌이고 경찰을 피해 해변으로 도주합니다.'
    ]
  },
  {
    id: 'c1-s03', chapter: 'ch1', order: 'S-03', type: 'side',
    koTitle: '루시아 관계도 데이트 & 선물 활동', enTitle: 'Relationship Activities', character: '제이슨/루시아', region: '은신처 / 상점',
    sideReason: '해피엔딩 필수 조건: 관계도 4/4 [뜨거운 동행] 달성',
    summaryBullets: [
      '스토리 틈틈이 식사·바·당구·의류/목걸이 선물을 챙기고 긍정적인 대화 선택지를 고르세요.',
      '일시정지 메뉴 또는 [방향키 우측 홀드]로 현재 관계도(최고치: 뜨거운 동행 / Hot Together)를 수시로 확인하세요.'
    ]
  },
  {
    id: 'c1-m13', chapter: 'ch1', order: '1-13', type: 'main',
    koTitle: '벅미', enTitle: 'Buck Me', character: '제이슨/루시아', region: '은행 / 스마트폰 앱',
    summaryBullets: [
      '은행을 방문해 모바일 금융 앱 [벅미(BuckMe)]와 공동 저축 계좌를 개설합니다.'
    ],
    happyEndingNote: '❤️ 해피엔딩 필수 시스템: 체크 계좌가 아닌 [가족 저축(Family Savings)]에 입금한 금액만 진엔딩($2,000,000) 조건으로 인정됩니다. (단, 한 번 넣으면 출금 불가!)'
  },
  {
    id: 'c1-m14', chapter: 'ch1', order: '1-14', type: 'main',
    koTitle: '분실된 마약 찾기 (도니 뒤처리)', enTitle: 'Clean Up After Donnie', character: '제이슨', region: '햄릿 남서쪽 늪지',
    summaryBullets: [
      '집 뒤 보트를 타고 햄릿 남서쪽 핑크 탐색 구역으로 이동해 부두 어부에게 단서를 묻습니다.',
      '오두막으로 이동해 킹피셔스(Kingfishers) 3명을 사살하고 파란 아이스박스에서 화물을 회수해 도니 트레일러에 전달합니다.'
    ]
  },
  {
    id: 'c1-m15', chapter: 'ch1', order: '1-15', type: 'main',
    koTitle: '현실 직시', enTitle: 'Down to Earth', character: '제이슨/루시아', region: '키 렌토',
    summaryBullets: [
      '가석방 및 자택 구금 제약 속에서 두 사람이 현실적인 자금 확보 방안을 모색하는 임무.'
    ]
  },
  {
    id: 'c1-m16', chapter: 'ch1', order: '1-16', type: 'main',
    koTitle: '맑은 하늘', enTitle: 'Clear Skies', character: '제이슨/루시아', region: '레오니다 키스',
    summaryBullets: [
      '항공/해상 감시를 피해 다음 작업 기반을 다지는 1장 중반부 임무.'
    ]
  },
  {
    id: 'c1-m17', chapter: 'ch1', order: '1-17', type: 'main',
    koTitle: '삶 일구기', enTitle: 'Building a Life', character: '루시아/제이슨', region: '키 렌토',
    summaryBullets: [
      '루시아의 재활 및 생계형 작전을 진행하며 1장 후반부 사건과 연결됩니다.'
    ]
  },
  {
    id: 'c1-m18', chapter: 'ch1', order: '1-18', type: 'main',
    koTitle: '외출 허가', enTitle: 'Day Release', character: '루시아', region: '레오니다 키스',
    summaryBullets: [
      '제한 시간 내에 외부 목표를 완수하고 무사히 귀환해야 하는 임무.'
    ]
  },
  {
    id: 'c1-m19', chapter: 'ch1', order: '1-19', type: 'main',
    koTitle: '늪에 빠지다', enTitle: 'Swamped', character: '제이슨/루시아', region: '그래스리버스 경계',
    summaryBullets: [
      '늪지대 수로를 따라 이동하며 적대 세력과 교전하는 액션 임무.'
    ]
  },
  {
    id: 'c1-m20', chapter: 'ch1', order: '1-20', type: 'main',
    koTitle: '사라진 도니', enTitle: 'Don Gone', character: '제이슨', region: '키 렌토',
    summaryBullets: [
      '사라진 도니의 행적을 쫓아 현장을 수습하는 임무.'
    ],
    missableNote: '⚠️ 한정 무기 필수 회수: 임무 현장 차량 트렁크에서 [도니의 H&L .38 리볼버 (Donnie’s H&L .38 Revolver)]를 반드시 챙기세요. Ch.1 종료 후 영구 소실됩니다.'
  },
  {
    id: 'c1-m21', chapter: 'ch1', order: '1-21', type: 'main',
    koTitle: '추스르기', enTitle: 'Recalibration', character: '제이슨/루시아', region: '제이슨의 집',
    summaryBullets: [
      '도니 사건의 여파를 정리하고 마티아(Mattia)의 대형 제안을 앞두고 재정비합니다.'
    ]
  },
  {
    id: 'c1-m22', chapter: 'ch1', order: '1-22', type: 'main',
    koTitle: '관광 사기', enTitle: 'Tourist Trap', character: '제이슨/루시아', region: '레오니다 키스',
    summaryBullets: [
      '마티아의 가방을 회수한 뒤 대규모 매복 병력을 엄폐로 뚫고 차량으로 탈출합니다.'
    ],
    missableNote: '🚨 Ch.1 실질적 마감 지점: 진입 전 ① 집 수리·잡지·Ch.1 한정 서브(셜리 럼주·페기 스쿠터) 완료 ② 주머니 현금을 벅미 [가족 저축]에 예치 ③ 별도 수동 저장 슬롯 생성!'
  },
  {
    id: 'c1-m23', chapter: 'ch1', order: '1-23', type: 'main',
    koTitle: '행복한 우리집', enTitle: 'Home Sweet Home', character: '제이슨/루시아', region: '키 렌토',
    summaryBullets: [
      '관광 사기 직후 거처를 둘러싼 위기 상황을 돌파하는 후반 시퀀스.'
    ]
  },
  {
    id: 'c1-m24', chapter: 'ch1', order: '1-24', type: 'main',
    koTitle: '퇴원 시간', enTitle: 'Discharge Time', character: '루시아/제이슨', region: '병원',
    summaryBullets: [
      '병원에서 제이슨의 상태를 확인하고 키스를 떠나 2장 포트 겔혼으로 이동합니다.'
    ]
  },

  // ==================== CHAPTER 2 (11 Main + 2 Side) ====================
  {
    id: 'c2-m01', chapter: 'ch2', order: '2-01', type: 'main',
    koTitle: '가방에 뭐 들었어?', enTitle: 'What’s in the Bag?', character: '제이슨/루시아', region: '포트 겔혼 스탈렛 모텔',
    summaryBullets: [
      '포트 겔혼 스탈렛 모텔에 은신처를 잡고 가방 속 단서와 초반 자금을 확인합니다.'
    ]
  },
  {
    id: 'c2-m02', chapter: 'ch2', order: '2-02', type: 'main',
    koTitle: '구급차 추격자', enTitle: 'Ambulance Chaser', character: '제이슨/루시아', region: '포트 겔혼',
    summaryBullets: [
      '위기 상황을 수습하기 위해 구급차를 추적하고 필요한 물자를 확보합니다.'
    ]
  },
  {
    id: 'c2-m03', chapter: 'ch2', order: '2-03', type: 'main',
    koTitle: '이사 첫날', enTitle: 'Just Moved In', character: '루시아/제이슨', region: '스탈렛 모텔',
    summaryBullets: [
      '모텔 거점 생활용품을 마련하고 주변 상권과 치안 동향을 파악합니다.'
    ]
  },
  {
    id: 'c2-m04', chapter: 'ch2', order: '2-04', type: 'main',
    koTitle: '여자들의 여행', enTitle: 'Girls’ Trip', character: '루시아', region: '포트 겔혼 외곽',
    summaryBullets: [
      '루시아 시점으로 진행되며 인물 간 유대와 지역 범죄 조직 정보를 얻습니다.'
    ]
  },
  {
    id: 'c2-s01', chapter: 'ch2', order: 'S-04', type: 'side',
    koTitle: '커크의 스컹크 에이프 추적', enTitle: 'Kirk’s Skunk Ape Investigation', character: '제이슨/루시아', region: '그래스리버스 늪지',
    sideReason: '유저 호평 S급: 락스타 특유 괴담 서브 + 고액 현금 & 수집품',
    summaryBullets: [
      '러스티 앵커나 모텔 게시판 전단지로 시작하며, 모제스 정비소 근처 창고의 실종자 단서와 함께 챙기세요.',
      '늪지대에서 음향 단서를 따라 미국 남부 빅풋(스컹크 에이프) 괴담을 추적합니다.'
    ]
  },
  {
    id: 'c2-m05', chapter: 'ch2', order: '2-05', type: 'main',
    koTitle: '모제스', enTitle: 'Moses', character: '제이슨/루시아', region: '모제스 정비소',
    summaryBullets: [
      '지역 정비사/브로커 모제스(Moses)를 만나 차량 기반 의뢰를 받습니다.'
    ]
  },
  {
    id: 'c2-m06', chapter: 'ch2', order: '2-06', type: 'main',
    koTitle: '데일리 드라이버', enTitle: 'Daily Driver', character: '제이슨', region: '포트 겔혼',
    summaryBullets: [
      '모제스의 차량 관련 임무로, 추격전을 대비해 기동성 좋은 도주 차량을 확보합니다.'
    ]
  },
  {
    id: 'c2-m07', chapter: 'ch2', order: '2-07', type: 'main',
    koTitle: '슬램덩크 (킹핀 볼링장)', enTitle: 'Slam Dunk', character: '제이슨/루시아', region: '킹핀 볼링장',
    summaryBullets: [
      '포트 겔혼 킹핀 볼링장을 털어 바이스 시티 행 자금을 마련합니다.'
    ],
    safeCode: '0300 (일부 변형 시 0330)'
  },
  {
    id: 'c2-m08', chapter: 'ch2', order: '2-08', type: 'main',
    koTitle: '아침 식사 심부름', enTitle: 'Breakfast Run', character: '제이슨/루시아', region: '포트 겔혼',
    summaryBullets: [
      '완료 시 [방향키 우측(→) 홀드]를 통한 제이슨 ↔ 루시아 자유 캐릭터 전환이 정식으로 열립니다!'
    ]
  },
  {
    id: 'c2-m09', chapter: 'ch2', order: '2-09', type: 'main',
    koTitle: '커피 브레이크', enTitle: 'Coffee Break', character: '제이슨/루시아', region: '포트 겔혼',
    summaryBullets: [
      '대형 도약을 앞두고 정찰과 정보 조율을 마치는 임무. 완료 후 북부 사냥 퀘스트가 해금됩니다.'
    ]
  },
  {
    id: 'c2-s02', chapter: 'ch2', order: 'S-05', type: 'side',
    koTitle: '브렛 보겔의 사냥 덱 (9단계)', enTitle: 'Bret Vogel’s Hunting Decks', character: '제이슨', region: '마운트 칼라가 (Lummox County)',
    sideReason: 'S급 무기 보상: 최고급 저격소총 & 사냥용 소총 무료 해금',
    summaryBullets: [
      '[커피 브레이크] 이후 군대 동기 브렛을 만나 야생동물 추적 의뢰를 수행합니다.',
      '초반 보상 [Killtelligence SM-69 소총], 9번째 사냥 완료 시 [Shrewsbury SMS-01 저격소총]을 얻어 후반 총격전이 매우 쉬워집니다.'
    ]
  },
  {
    id: 'c2-m10', chapter: 'ch2', order: '2-10', type: 'main',
    koTitle: '오후의 환희', enTitle: 'Afternoon Delight', character: '제이슨/루시아', region: '포트 겔혼',
    summaryBullets: [
      '두 사람의 호흡을 극대화해 바이스 시티 입성 자금을 최종 확보하는 작업.'
    ]
  },
  {
    id: 'c2-m11', chapter: 'ch2', order: '2-11', type: 'main',
    koTitle: '체크아웃', enTitle: 'Checking Out', character: '제이슨/루시아', region: '포트 겔혼 → 바이스 시티',
    summaryBullets: [
      '포트 겔혼 경찰의 추적을 따돌리고 스탈렛 모텔을 떠나 바이스 시티로 향하는 2장 피날레.'
    ],
    missableNote: '⚠️ 모래시계(시간 제한) 사이드 미션이 남았다면 체크아웃 시작 전에 처리하고 수동 저장하세요.'
  },

  // ==================== CHAPTER 3 (26 Main + 1 Side) ====================
  {
    id: 'c3-m01', chapter: 'ch3', order: '3-01', type: 'main',
    koTitle: '바이스 시티에 오신 것을 환영합니다', enTitle: 'Welcome to Vice City', character: '제이슨/루시아', region: '크로스타운 / 베이사이드',
    summaryBullets: [
      '드레콴의 클럽(Jack of Hearts) 정문에서 쫓겨난 뒤 뒤편 입구로 들어가 부비 아이크를 만납니다.',
      '댄서들에게 돈을 뿌린 뒤 부비가 제공한 [베이사이드 아파트 201호] 은신처를 확보하면 완료.'
    ]
  },
  {
    id: 'c3-m02', chapter: 'ch3', order: '3-02', type: 'main',
    koTitle: '딜러의 선택', enTitle: 'Dealer’s Choice', character: '제이슨', region: '바이스 시티',
    summaryBullets: [
      '제이슨 시점으로 진행하며 바이스 시티 내 마약·물류 네트워크에 발을 들입니다.'
    ]
  },
  {
    id: 'c3-m03', chapter: 'ch3', order: '3-03', type: 'main',
    koTitle: '헤더 부부 만나기', enTitle: 'Meet the Heders', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '브라이언 & 로리(헤더 부부)와 재회/접촉하며 도시 내 거점을 넓힙니다.'
    ]
  },
  {
    id: 'c3-m04', chapter: 'ch3', order: '3-04', type: 'main',
    koTitle: '수상한 계보', enTitle: 'Dubious Provenance', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '출처 불명의 고가 장물·물자를 회수하고 중개상과 거래를 틉니다.'
    ]
  },
  {
    id: 'c3-m05', chapter: 'ch3', order: '3-05', type: 'main',
    koTitle: '마미가 제일 잘 알아', enTitle: 'Mami Knows Best', character: '루시아', region: '바이스 시티',
    summaryBullets: [
      '루시아의 가족·과거 배경과 연결된 바이스 시티 지역 인물들과 조우합니다.'
    ]
  },
  {
    id: 'c3-m06', chapter: 'ch3', order: '3-06', type: 'main',
    koTitle: '사우스 레오니다 부동산', enTitle: 'South Leonida Real Estate', character: '제이슨/루시아', region: '바이스 시티 남부',
    summaryBullets: [
      '부동산 세력과 얽힌 이권 다툼을 해결하며 본격적인 대도시 자금 벌이가 시작됩니다.'
    ]
  },
  {
    id: 'c3-m07', chapter: 'ch3', order: '3-07', type: 'main',
    koTitle: '타이론', enTitle: 'Tyrone', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '부비 아이크 라인의 현장 실행책 타이론과 함께 세력 다툼을 정리합니다.'
    ]
  },
  {
    id: 'c3-m08', chapter: 'ch3', order: '3-08', type: 'main',
    koTitle: '이리 온, 나비야', enTitle: 'Here, Kitty Kitty', character: '루시아/제이슨', region: '바이스 시티',
    summaryBullets: [
      '키티 리터(Kitty Litter) 관련 조직 작전을 해금하고 목표물을 탈취합니다.'
    ]
  },
  {
    id: 'c3-m09', chapter: 'ch3', order: '3-09', type: 'main',
    koTitle: '로레나에게 송금하기', enTitle: 'Send Money to Lorena', character: '루시아', region: '스마트폰 / 벅미',
    summaryBullets: [
      '벅미 앱을 이용해 로레나에게 지정 금액을 송금하면 다음 연결 임무가 열립니다.'
    ]
  },
  {
    id: 'c3-m10', chapter: 'ch3', order: '3-10', type: 'main',
    koTitle: '암호화된 하드 드라이브', enTitle: 'Encrypted Hard Drive', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '목표 시설에 침투해 암호화된 데이터 드라이브를 확보하고 적의 추격을 따돌립니다.'
    ]
  },
  {
    id: 'c3-m11', chapter: 'ch3', order: '3-11', type: 'main',
    koTitle: '카 서비스', enTitle: 'Car Service', character: '제이슨', region: '바이스 시티',
    summaryBullets: [
      '고급 차량 호송 및 도난 처리 관련 임무. 차량 파손을 최소화하며 이동하세요.'
    ]
  },
  {
    id: 'c3-m12', chapter: 'ch3', order: '3-12', type: 'main',
    koTitle: '톱스타', enTitle: 'Top Billing', character: '제이슨/루시아', region: '바이스 시티 클럽가',
    summaryBullets: [
      '유명 인사·공연계 뒷거래를 처리하며 드레콴의 사업 확장을 돕습니다.'
    ]
  },
  {
    id: 'c3-m13', chapter: 'ch3', order: '3-13', type: 'main',
    koTitle: '부비 타임', enTitle: 'Boobie Time', character: '제이슨', region: '바이스 시티 전역',
    summaryBullets: [
      '부비 아이크의 전속 운전기사가 되어 시내 주요 거점을 돌며 현금을 수금합니다.',
      '수금 지점마다 돌발 교전이 발생할 수 있으니 방탄복을 챙기세요.'
    ]
  },
  {
    id: 'c3-m14', chapter: 'ch3', order: '3-14', type: 'main',
    koTitle: '첫인상', enTitle: 'First Impressions', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '베테랑 은행 강도 [라울 바우티스타(Raul Bautista)]를 만나 대형 강도 작전에 합류합니다.'
    ]
  },
  {
    id: 'c3-m15', chapter: 'ch3', order: '3-15', type: 'main',
    koTitle: '방심의 대가', enTitle: 'Caught Slipping', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '라이벌 세력의 기습을 반격하고 라울 팀 내 입지를 다집니다.'
    ]
  },
  {
    id: 'c3-m16', chapter: 'ch3', order: '3-16', type: 'main',
    koTitle: '도심 교통체증', enTitle: 'Crosstown Traffic', character: '제이슨/루시아', region: '바이스 시티 도심',
    summaryBullets: [
      '라울과 함께 도심 화물 수송 차량을 가로채는 고속 추격전 임무.'
    ]
  },
  {
    id: 'c3-m17', chapter: 'ch3', order: '3-17', type: 'main',
    koTitle: '신용 조회', enTitle: 'Credit Check', character: '제이슨/루시아', region: '신프론테라 일대',
    summaryBullets: [
      '은행 습격에 앞서 목표 은행 주변 보안 동선과 자금 흐름을 정찰합니다.'
    ]
  },
  {
    id: 'c3-m18', chapter: 'ch3', order: '3-18', type: 'main',
    koTitle: '랜디를 위한 조루소 탈취', enTitle: 'Steal the Zorrusso for Randy', character: '제이슨', region: '바이스 시티 고급 주택가',
    summaryBullets: [
      '랜디가 요구한 슈퍼카 조루소(Zorrusso)를 손상 없이 훔쳐 지정 차고로 가져옵니다.'
    ]
  },
  {
    id: 'c3-m19', chapter: 'ch3', order: '3-19', type: 'main',
    koTitle: '신프론테라 국립은행', enTitle: 'Sinfrontera National Bank', character: '제이슨/루시아', region: '신프론테라 국립은행',
    summaryBullets: [
      '은행 외곽 및 내부 구조를 사전 스캔하여 본격적인 4대 준비 임무를 여는 임무.'
    ]
  },
  {
    id: 'c3-m20', chapter: 'ch3', order: '3-20', type: 'main',
    koTitle: '보안 전문가', enTitle: 'Security Expert', character: '루시아/제이슨', region: '바이스 시티',
    summaryBullets: [
      '은행 보안 시스템을 뚫을 전문 해커/장비 요원을 영입하거나 문제를 해결합니다.'
    ]
  },
  {
    id: 'c3-m21', chapter: 'ch3', order: '3-21', type: 'main',
    koTitle: '죽거나 달리거나', enTitle: 'Ride or Die', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '탈출 루트와 합동 작전 호흡을 맞추는 중반 액션 미션.'
    ]
  },
  {
    id: 'c3-m22', chapter: 'ch3', order: '3-22', type: 'main',
    koTitle: '회사 자산 (준비)', enTitle: 'Company Property', character: '제이슨/루시아', region: '파일럿 피트 거점',
    summaryBullets: [
      '파일럿 피트로부터 은행 습격용 중화기와 폭약을 넘겨받습니다.',
      '가져오는 장비 품질과 폭약 개수가 피날레 난이도에 직결됩니다.'
    ]
  },
  {
    id: 'c3-m23', chapter: 'ch3', order: '3-23', type: 'main',
    koTitle: '미싱 링크 (준비)', enTitle: 'The Missing Link', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '강도 작전의 빠진 연결 고리를 회수하는 준비 임무.'
    ],
    missableNote: '⚠️ 한정 무기 필수 회수: 임무 지역에서 [몬티의 1922 피스톨 (Monty’s 1922 Pistol)]을 반드시 챙기고 나가세요.'
  },
  {
    id: 'c3-m24', chapter: 'ch3', order: '3-24', type: 'main',
    koTitle: '세이프 워드 (준비)', enTitle: 'Safe Word', character: '루시아/제이슨', region: '바이스 시티',
    summaryBullets: [
      '금고 해제 코드와 내부 경비 교대 시간 정보를 확보합니다.'
    ]
  },
  {
    id: 'c3-m25', chapter: 'ch3', order: '3-25', type: 'main',
    koTitle: '숨겨진 폭탄 / 쿠티스 (준비)', enTitle: 'Hidden Charges / Cooties', character: '제이슨/루시아', region: '바이스 시티 도심 기지국',
    summaryBullets: [
      '다운타운 기지국에 폭약을 설치해 두면, 본 습격 시 경찰 출동이 지연되어 은행 내 작업 시간이 크게 늘어납니다.'
    ]
  },
  {
    id: 'c3-m26', chapter: 'ch3', order: '3-26', type: 'main',
    koTitle: '카르텔 습격 (3장 피날레)', enTitle: 'The Cartel Heist', character: '제이슨 & 루시아', region: '신프론테라 국립은행',
    summaryBullets: [
      '사전 준비 4종(회사 자산·미싱 링크·세이프 워드·숨겨진 폭탄) 완료 후 진입하는 대형 은행 강도.',
      '대용량 탄창 카빈/샷건을 챙기고, 금고 털이 후 SWAT 포위망을 뚫고 버스로 탈출하세요.'
    ],
    happyEndingNote: '❤️ 해피엔딩/생존 공략: 로비 진입 시 경비원을 바로 죽이지 말고 은신 제압하거나 [손에 든 총기만 사격]해 무력화하세요! 동료 니콜이 생존하고 프로페셔널 성향이 유지됩니다.',
    reward: '$120,000 + 트로피 [Break the Bank] (수익은 벅미 가족 저축 이체 권장)',
    missableNote: '⚠️ 연속 전투이므로 진입 전 수동 저장 및 방탄복 풀충전 필수!',
    mapAsset: './assets/maps/ch3-sinfrontera-heist.svg'
  },
  {
    id: 'c3-s01', chapter: 'ch3', order: 'S-06', type: 'side',
    koTitle: '사탄 결투 히든 미스터리', enTitle: 'The Satan Fight Secret Encounter', character: '제이슨/루시아', region: '비밀 심야 스팟',
    sideReason: 'S급 영구 스펙업: 최대 체력(Max HP) 영구 증가 + 고유 무기',
    summaryBullets: [
      '3~4장 무렵 밤(자정) 특정 조건과 단서를 추적해 발동하는 히든 보스전.',
      '클리어 시 [최대 체력 영구 업그레이드]와 희귀 무기·악마 테마 의상을 획득합니다.'
    ]
  },

  // ==================== CHAPTER 4 (25 Main + 1 Side) ====================
  {
    id: 'c4-m01', chapter: 'ch4', order: '4-01', type: 'main',
    koTitle: '오션 비치', enTitle: 'Ocean Beach', character: '제이슨/루시아', region: '오션 비치 Y호텔 701호',
    summaryBullets: [
      '4장 거점인 오션 비치 [Y호텔 701호]에 입주해 바이스 시티 해안가 세력과 접촉합니다.'
    ]
  },
  {
    id: 'c4-m02', chapter: 'ch4', order: '4-02', type: 'main',
    koTitle: '또 다른 삶', enTitle: 'Another Life', character: '루시아/제이슨', region: '오션 비치',
    summaryBullets: [
      '상류층 위장 신분으로 파티·사교계 정보를 수집하는 도입부 임무.'
    ]
  },
  {
    id: 'c4-m03', chapter: 'ch4', order: '4-03', type: 'main',
    koTitle: '법인 차량', enTitle: 'Company Cars', character: '제이슨', region: '바이스 시티',
    summaryBullets: [
      '작전용 고급 차량을 확보하고 추격자를 따돌립니다.'
    ]
  },
  {
    id: 'c4-m04', chapter: 'ch4', order: '4-04', type: 'main',
    koTitle: '변호사 선임', enTitle: 'Lawyer Up', character: '루시아/제이슨', region: '다운타운 법률사무소',
    summaryBullets: [
      '법적 압박과 수사망을 무마하기 위해 부패/유능 변호사를 포섭합니다.'
    ]
  },
  {
    id: 'c4-m05', chapter: 'ch4', order: '4-05', type: 'main',
    koTitle: '파티 하드', enTitle: 'Party Hard', character: '루시아/제이슨', region: '오션 비치 클럽',
    summaryBullets: [
      'VIP 파티에 잠입해 표적을 감시하고 소동을 뚫고 빠져나옵니다.'
    ]
  },
  {
    id: 'c4-m06', chapter: 'ch4', order: '4-06', type: 'main',
    koTitle: '쇠질', enTitle: 'Heavy Lifting', character: '루시아', region: '바이스 시티 헬스장',
    summaryBullets: [
      '네이트(Nate)와 함께 헬스장에 잠입해 보디빌더 코델(Kordell) 일당과 접점을 만듭니다.'
    ]
  },
  {
    id: 'c4-m07', chapter: 'ch4', order: '4-07', type: 'main',
    koTitle: '포토/슛 (불량 기사!)', enTitle: 'Photo/Shoot (Bad Knight!)', character: '제이슨/루시아', region: '오션 비치',
    summaryBullets: [
      '파파라치/촬영 현장을 정리하고 타겟의 약점 자료를 확보합니다.'
    ]
  },
  {
    id: 'c4-m08', chapter: 'ch4', order: '4-08', type: 'main',
    koTitle: '득근', enTitle: 'Making Gainz', character: '루시아/제이슨', region: '바이스 시티 체육관',
    summaryBullets: [
      '코델 조직 내부로 더 깊숙이 들어가 공항 습격 첩보를 캐내는 빌드업 임무.'
    ]
  },
  {
    id: 'c4-m09', chapter: 'ch4', order: '4-09', type: 'main',
    koTitle: '감시', enTitle: 'Watch It', character: '제이슨', region: '바이스 시티',
    summaryBullets: [
      '공항·항만 물류 이동을 미행하고 감시망을 파악합니다.'
    ]
  },
  {
    id: 'c4-m10', chapter: 'ch4', order: '4-10', type: 'main',
    koTitle: '자금 수혈', enTitle: 'Cash Injections', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '대형 작전 비용 충당을 위해 단기 현금 수송 라인을 습격합니다.'
    ]
  },
  {
    id: 'c4-m11', chapter: 'ch4', order: '4-11', type: 'main',
    koTitle: '아마추어의 시간', enTitle: 'Amateur Hour', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '어설픈 하청 조직의 실수를 수습하고 현장을 정리합니다.'
    ]
  },
  {
    id: 'c4-m12', chapter: 'ch4', order: '4-12', type: 'main',
    koTitle: '더러운 일', enTitle: 'Dirty Work', character: '제이슨', region: '산업 지구',
    summaryBullets: [
      '경쟁 세력의 물류 거점을 파괴해 코델 측의 신뢰를 얻습니다.'
    ]
  },
  {
    id: 'c4-m13', chapter: 'ch4', order: '4-13', type: 'main',
    koTitle: '너무 많은 수하물', enTitle: 'Too Much Baggage', character: '루시아/제이슨', region: 'VCIA 외곽',
    summaryBullets: [
      '공항 수하물 라인을 활용해 잠입 루트를 확보하는 임무.'
    ]
  },
  {
    id: 'c4-m14', chapter: 'ch4', order: '4-14', type: 'main',
    koTitle: '야행', enTitle: 'Adventures in Babysitting', character: '제이슨/루시아', region: '바이스 시티 야간',
    summaryBullets: [
      '야간 경호를 맡았다가 벌어지는 돌발 난전을 돌파합니다.'
    ]
  },
  {
    id: 'c4-m15', chapter: 'ch4', order: '4-15', type: 'main',
    koTitle: '따끈따끈한 증거', enTitle: 'Fresh Evidence', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '경찰·조직 간 뒷거래 증거를 확보해 역공의 발판을 마련합니다.'
    ]
  },
  {
    id: 'c4-m16', chapter: 'ch4', order: '4-16', type: 'main',
    koTitle: '파워 플레이', enTitle: 'Power Play', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '세력 간 주도권 싸움에서 기선을 제압하는 교전 임무.'
    ]
  },
  {
    id: 'c4-m17', chapter: 'ch4', order: '4-17', type: 'main',
    koTitle: '애들 장난', enTitle: 'Child’s Play', character: '루시아/제이슨', region: '바이스 시티',
    summaryBullets: [
      '공항 보안을 무력화할 소형 장비/드론 장비를 확보합니다.'
    ]
  },
  {
    id: 'c4-m18', chapter: 'ch4', order: '4-18', type: 'main',
    koTitle: '헤드라이너 (선행 필수)', enTitle: 'Headliners', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '드레콴(Dre’Quan)의 핵심 퀘스트로, 공항 습격 [VCIA 테이크다운] 해금 필수 조건입니다.'
    ]
  },
  {
    id: 'c4-m19', chapter: 'ch4', order: '4-19', type: 'main',
    koTitle: '밀착 감시 (공항 준비 1)', enTitle: 'Close Surveillance', character: '제이슨/루시아', region: '바이스 시티 국제공항',
    summaryBullets: [
      '드론 정찰 및 내부 데이터 해킹으로 국제공항 보안 취약점을 파악합니다.'
    ]
  },
  {
    id: 'c4-m20', chapter: 'ch4', order: '4-20', type: 'main',
    koTitle: '배달 방식 (공항 준비 2)', enTitle: 'Delivery Method', character: '제이슨', region: 'VCIA 화물 구역',
    summaryBullets: [
      '수하물/화물 운송 차량을 이용해 공항 제한 구역 통과 경로를 뚫습니다.'
    ]
  },
  {
    id: 'c4-m21', chapter: 'ch4', order: '4-21', type: 'main',
    koTitle: '팀 빌딩 (공항 준비 3)', enTitle: 'Team Building', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '라울·네이트·안드레아 등 공항 습격 투입 멤버를 최종 집결시킵니다.'
    ]
  },
  {
    id: 'c4-m22', chapter: 'ch4', order: '4-22', type: 'main',
    koTitle: '기내식 완비 (공항 준비 4)', enTitle: 'Fully Catered', character: '루시아/제이슨', region: '공항 케이팅 업체',
    summaryBullets: [
      '기내식 케이터링 트럭을 탈취해 공항 활주로 위장 침투를 준비합니다.'
    ]
  },
  {
    id: 'c4-m23', chapter: 'ch4', order: '4-23', type: 'main',
    koTitle: 'VCIA 테이크다운 (대형 공항 습격)', enTitle: 'VCIA Takedown', character: '제이슨 & 루시아', region: '바이스 시티 국제공항',
    summaryBullets: [
      '전반부 화물 터미널에서 네이트를 따라 이동하며 [재니스(Janice)]와 [오마르(Omar)]를 무소음 제압하세요.',
      '코델 일당 배신 후 제이슨은 현금을 회수하고, 루시아와 라울은 여객기를 몰고 바이스 시티 만에 비상 착수합니다.'
    ],
    missableNote: '⚠️ 한정 무기 필수 회수: 활주로 교전 중 떨어지는 [프란시스코의 LMG-6]를 반드시 챙기세요!',
    reward: '$250,000 + 트로피 [Hi-Jacked] (수익은 벅미 가족 저축에 예치!)',
    mapAsset: './assets/maps/ch4-vcia-heist.svg'
  },
  {
    id: 'c4-s01', chapter: 'ch4', order: 'S-07', type: 'side',
    koTitle: '파일럿 피트의 항공 밀수 (라스트 마일)', enTitle: 'Pilot Pete: The Last Mile', character: '제이슨', region: '선다운 비행장 (Sundown)',
    sideReason: 'S급 자금 파밍: 5장 진입 전 $200만 가족 저축 부족분 완충',
    summaryBullets: [
      '피트의 전화를 받고 선다운 비행장에서 켈리 카운티·와일드 호그 등 지역 비행장 공수 배달을 수행합니다.',
      '해피엔딩 컷인 [$2,000,000 가족 저축]까지 돈이 모자랄 때 가장 효율적인 자금 수단입니다.'
    ]
  },
  {
    id: 'c4-m24', chapter: 'ch4', order: '4-24', type: 'main',
    koTitle: '석양', enTitle: 'Sunset', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '공항 습격 직후 배신과 추격이 휘몰아치는 4장 전환점 임무.'
    ],
    missableNote: '⚠️ 4장 마감 수동 저장 포인트: 다음 임무 진행 시 5장 최종장으로 이어지므로 별도 저장해 두세요.'
  },
  {
    id: 'c4-m25', chapter: 'ch4', order: '4-25', type: 'main',
    koTitle: '제로에서 다시 시작', enTitle: 'Starting From Zero', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '모든 판이 뒤집힌 상태에서 최종장 반격을 준비하며 4장을 마무리합니다.'
    ]
  },

  // ==================== CHAPTER 5 (8 Main Sequences) ====================
  {
    id: 'c5-m01', chapter: 'ch5', order: '5-01', type: 'main',
    koTitle: '손안의 새', enTitle: 'Bird in the Hand', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '5장 오프닝. 적대 세력의 핵심 표적을 생포/확보해 협상 카드를 쥡니다.'
    ]
  },
  {
    id: 'c5-m02', chapter: 'ch5', order: '5-02', type: 'main',
    koTitle: '자유 침해', enTitle: 'Taking Liberties', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '부패 공권력과 연계된 타겟을 압박하며 시리즈 전작(니코 벨릭) 오마주가 등장합니다.'
    ]
  },
  {
    id: 'c5-m03', chapter: 'ch5', order: '5-03', type: 'main',
    koTitle: '도기 백 (선택 분기/임무)', enTitle: 'Doggie Bag', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '최종 결전을 앞두고 남은 잔당 처리 및 자산을 회수하는 분기 임무.'
    ]
  },
  {
    id: 'c5-m04', chapter: 'ch5', order: '5-04', type: 'main',
    koTitle: 'VC 베이비 (마티아 라인)', enTitle: 'VC Baby', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '마티아와 얽힌 최후의 비즈니스를 매듭짓는 후반 핵심 임무.'
    ]
  },
  {
    id: 'c5-m05', chapter: 'ch5', order: '5-05', type: 'main',
    koTitle: '새비지 글로리 작전', enTitle: 'Operation Savage Glory', character: '제이슨 & 루시아', region: '교량 / 화물선',
    summaryBullets: [
      '비니와 합류해 교량 교각과 화물선 타겟 컨테이너에 폭약을 설치합니다.',
      '구조 헬기에 탑승한 뒤 기내 컨트롤로 다리를 들어 올려 작전을 완수합니다.'
    ],
    safeCode: '2121 (최종장 팜 픽스 메스 연구소 금고)'
  },
  {
    id: 'c5-m06', chapter: 'ch5', order: '5-06', type: 'main',
    koTitle: '정직한 에이브 & 수수료 송금', enTitle: 'Honest Abe / Unfinished Business / Pay Abe’s Fee', character: '제이슨/루시아', region: '바이스 시티',
    summaryBullets: [
      '에이브와 만나 남은 일을 처리한 뒤 벅미 앱으로 수수료를 송금하면 최후의 2연속 피날레로 진입합니다.'
    ],
    happyEndingNote: '🚨 [수수료 송금] 버튼 누르기 전 마지막 3대 체크: ① 관계도 4/4 [뜨거운 동행] ② 범죄 프로파일 [프로페셔널/하든드] ③ 벅미 [가족 저축] $2,000,000 이상!',
    missableNote: '🚨 절대 필수 수동 저장: 여기서 별도 슬롯에 수동 저장해야 나중에 다른 멀티 엔딩도 모두 볼 수 있습니다.'
  },
  {
    id: 'c5-m07', chapter: 'ch5', order: '5-07', type: 'main',
    koTitle: '보호 구금 (엔딩 1차 분기)', enTitle: 'Protective Custody', character: '제이슨 & 루시아', region: '바이스 시티',
    summaryBullets: [
      '조르조의 배신과 부패 경찰의 추격을 피해 탈출한 뒤, 멘데스(Méndez)와 최후의 대치를 벌입니다.'
    ],
    happyEndingNote: '❤️ 해피엔딩 고정 선택 #1: ① 초반 대화에서 루시아와 헤어지지 말고 유대를 유지하세요. ② 멘데스 앞에서 기다리면 "거래 수락" 함정으로 빠지니 타이머를 기다리지 말고 즉시 [멘데스 사살 (Shoot Méndez)]을 선택하세요!',
    mapAsset: './assets/maps/ch5-happy-ending-route.svg'
  },
  {
    id: 'c5-m08', chapter: 'ch5', order: '5-08', type: 'main',
    koTitle: '여정의 끝 (최종 피날레)', enTitle: 'The End of the Road', character: '제이슨 & 루시아', region: '키 렌토 남쪽 해상 다리',
    summaryBullets: [
      '멘데스 사살 시 진입하는 키 렌토 남단 다리 최후의 대치 시퀀스.'
    ],
    happyEndingNote: '❤️ 해피엔딩 고정 선택 #2: 다리 위 선택지에서 반드시 [헤엄쳐 탈출 (Swim For It)] 선택 → 이어지는 QTE [출구 (Exit)] 성공 → 2년 후 $200만 자금으로 제이슨 석방 & 가족 완전체 진엔딩 달성!',
    mapAsset: './assets/maps/ch5-happy-ending-route.svg'
  }
];
