window.GTA6_DATA = window.GTA6_DATA || {};

window.GTA6_DATA.siteConfig = {
  title: 'GTA 6 (PS5 한국어판) 해피엔딩 핵심 공략',
  subtitle: 'Leonida Happy-Ending Tactical Guide',
  version: 'v4.0',
  lastUpdated: '2026-12-08',
  repoUrl: 'https://github.com/keimania/GTA6',
  liveUrl: 'https://keimania.github.io/GTA6/',
  majorGuides: [
    {
      name: 'GTA 6 인벤 (Inven) 공략·팁 게시판',
      badge: '한국 최우선',
      region: 'kr',
      desc: '한국어판 공식 번역명, 챕터별 상세 공략, 금고·수집품 유저 팁이 가장 빠르게 모이는 국내 1티어 허브.',
      url: 'https://www.inven.co.kr/board/gta6/6553'
    },
    {
      name: '루리웹 (Ruliweb) GTA 6 게시판',
      badge: '한국 커뮤니티',
      region: 'kr',
      desc: 'PS5 콘솔 유저 비중이 높고 스토리 소감, 엔딩 조건 검증, 패치 정보 소통이 활발한 게시판.',
      url: 'https://bbs.ruliweb.com/game/86608'
    },
    {
      name: '나무위키 Grand Theft Auto VI',
      badge: '한국 백과',
      region: 'kr',
      desc: '지명·앱·인물·패러디 총정리 및 챕터 흐름 확인에 유용한 한국어 위키.',
      url: 'https://namu.wiki/w/Grand%20Theft%20Auto%20VI'
    },
    {
      name: 'PowerPyx GTA 6 100% 공략',
      badge: '미국 영문 1티어',
      region: 'us',
      desc: '트로피·한정 무기·엔딩 분기 정확한 트리거 조건을 가장 신뢰도 높게 검증한 영문 공략.',
      url: 'https://www.powerpyx.com/gta-6-walkthrough-all-missions/'
    },
    {
      name: 'IGN GTA 6 Wiki & 공략',
      badge: '미국 대형 위키',
      region: 'us',
      desc: '미션별 단계 요약과 선택지 결과, 이스터에그 및 문화 패러디 해설 참고용.',
      url: 'https://www.ign.com/wikis/gta-6'
    },
    {
      name: 'MapGenie / GTA6Map 인터랙티브 맵',
      badge: '실시간 지도',
      region: 'map',
      desc: '수집품·금고·랜덤 인카운터·잡지·차량 위치를 핀으로 필터링해 찾는 지도 사이트.',
      url: 'https://mapgenie.io/grand-theft-auto-6'
    },
    {
      name: 'GTA6Map.io 레오니다 지도',
      badge: '보조 지도',
      region: 'map',
      desc: '지역별 마커 및 스냅매틱 핀 좌표 대조용 인터랙티브 맵.',
      url: 'https://gta6map.io/'
    }
  ],
  happyEndingPillars: [
    {
      id: 'pillar-profile',
      title: '① 범죄 프로파일: 프로페셔널 / 하든드 유지',
      short: '불필요한 민간인 살상·비살상 대상 처형 금지 → [사이코(Psycho)] 방지',
      detail: 'Ch.1 "안녕! 아놀드" 살려두기, Ch.3 은행 로비 경비원 비살상 제압, 자유 탐험 중 무차별 학살 자제'
    },
    {
      id: 'pillar-relationship',
      title: '② 관계도 최고 등급: 뜨거운 동행 (Hot Together 4/4)',
      short: '루시아 출소 전 5종 준비 + 데이트/선물 + 긍정 대화 선택',
      detail: '하단 4단계(Running on Empty → Not So Hot → Crazy in Love → Hot Together) 중 최고치 유지'
    },
    {
      id: 'pillar-savings',
      title: '③ 벅미 가족 저축 (Family Savings): $2,000,000 이상',
      short: '출금 불가능한 "가족 저축"에 200만 달러 예치 (일반 체크 계좌 X)',
      detail: 'Ch.1 챕터 전환 직전·Ch.3/4 대형 강도·난파선/항공 밀수 수익을 벅미 앱 [가족 저축]에 꾸준히 적립'
    },
    {
      id: 'pillar-ch5',
      title: '④ Ch.5 최종 2대 선택 고정',
      short: '[보호 구금: 멘데스 사살] → [여정의 끝: 헤엄쳐 탈출 + 출구]',
      detail: '타이머 기다리지 말고 즉시 멘데스를 사살해 다리 루트로 진입 후, 다리에서 [헤엄쳐 탈출] 선택'
    }
  ],
  missableTimeline: [
    { id: 'ms-1', when: 'Ch.1 상시 (키 렌토)', item: '셜리의 럼주 서브 이벤트 완료', benefit: '영구 포커스(Focus) 최대치 상승 (Ch.1 마감 후 소멸)' },
    { id: 'ms-2', when: 'Ch.1 [사라진 도니]', item: '빨간 차량 트렁크 [도니의 H&L .38 리볼버]', benefit: '스토리 한정 황금 리볼버 영구 해금' },
    { id: 'ms-3', when: 'Ch.1 [관광 사기] 직전', item: '주머니 현금 → 벅미 [가족 저축] 이체 & 수동 저장', benefit: '챕터 전환 시 지갑 현금 증발 피해 방지' },
    { id: 'ms-4', when: 'Ch.2 시작 직후', item: '[구급차 추격자] 최우선 클리어 & 야간 UFO 이벤트', benefit: '경찰 히트 패널티 방지 + 3대 스탯 영구 상승' },
    { id: 'ms-5', when: 'Ch.3 [보안 전문가] & [미싱 링크]', item: '북동쪽 침실 시계 & 사진 촬영실 [몬티의 1922 피스톨]', benefit: '놓치기 쉬운 귀중품 및 한정 피스톨 확보' },
    { id: 'ms-6', when: 'Ch.3 [카르텔 습격]', item: '은행 로비 경비원 포커스 손 사격(비살상 무장해제)', benefit: '동료 니콜 생존 + 프로페셔널 성향 유지' },
    { id: 'ms-7', when: 'Ch.4 [VCIA 테이크다운] & [석양] 전', item: '활주로 [프란시스코의 LMG-6] 회수 & 수동 저장', benefit: '한정 중화기 영구 해금 + 계좌 동결 대비' },
    { id: 'ms-8', when: 'Ch.5 [에이브 수수료 송금] 직전', item: '별도 슬롯 수동 저장 + 3대 조건(4/4·프로파일·$200만) 점검', benefit: '진엔딩 확정 및 전체 7대 멀티 엔딩 회수용 분기 세이브' }
  ],
  updateLogs: [
    {
      date: '2026-12-08',
      version: 'v4.0',
      notes: [
        'PS5 조작법 & 실전 팁 백과 전면 대폭 보강: 시작 직후 필수 설정(이동 속도 달리기·30FPS 모션블러/Camera Bob·데드존·조준 곡선·HDR), 듀얼센스 전체 조작표 4종 및 숨겨진 단축키 16선(△ 2연타 시동 유지/보트 자동항해·L3+□ 뒤집힌 차 세우기·L2+←/→ 숄더스왑·□ 차문 공격·←+R↑ 차량 제어 등)',
        '생존·회복·상점 털이 전술 신설: L1+□ 좀빅스(내성 주의)·L1+△ 아드레날린·주황 하트 오버힐 음식·방탄복 3티어·파트너 장총 전달(→+○) 및 더플백 최대 4개 운반법',
        '2026.12 최신 공략 반영: 월드 히든 영구 스탯 업그레이드 6종(UFO·#NOFLUSHERS·버섯 환각·지옥의 고리·셜리 럼주·이구아나 사격), 무료 0티어 무기 9종 & 무료 슈퍼카 2종(에메루스 5800·황금 토로스), 고정 비밀번호 21곳(0420·2008·7700·CLEAVES/0072·5800 등) 완벽 수록'
      ]
    },
    {
      date: '2026-12-06',
      version: 'v3.0',
      notes: [
        '대문(index.html) 종합 허브 업그레이드: 전 페이지 통합 검색기, Ch.1~5 진행률 로드맵 카드, 회차 한정 영구 소실(Missables) 8대 타임라인 체크리스트 신설',
        '엔딩 페이지 전면 확충: 범죄 프로파일 5단계 복구(세탁)법, 멘데스 타이머 함정 해설, 7대 엔딩 비교 매트릭스, 엔딩 후 프리롬 & [A Long Road] 100% 달성 35개 조건 완벽 정리',
        '팁 & 문화 추가 보강: 6성 경찰 BOLO 증거 시스템·Pay ’n’ Spray 슈퍼카 등록·스탯 육성 & 히든 영구 버프 3종(셜리 럼주·UFO·지옥의 고리), 문화 아티클 24편·슬랭 20선·브랜드 16선으로 확대'
      ]
    },
    {
      date: '2026-12-06',
      version: 'v2.1',
      notes: [
        '무스포 팁 페이지 대폭 보강: ① $200만 가족 저축 최단 돈벌이 로드맵(극초반 창고 $2만 → 보석·슈퍼카 → Ch.4 대형 은행 금고 5분 $6.5만~$20.5만 파밍) ② 무기 3등급(파랑/흰색/황금)·트렁크 시스템 및 무료 0티어 유니크 무기 6종 획득처 ③ PS5 비살상 기절(○→R2→□)·포커스 노란색 손 무장해제·케이블타이·L2 하프풀 고급 조작법 추가'
      ]
    },
    {
      date: '2026-12-06',
      version: 'v2.0',
      notes: [
        '전 101개 미션(메인 94 + 추천 사이드 7) 클릭 시 열리는 [막힘 없는 단계별 상세 공략 모달] 신설 (시작 조건 · 단계별 조작 · 막힘 방지 팁 · 이전/다음 미션 바로 이동)',
        '미국 문화 해설집 대폭 확충: 노스캐롤라이나(NC) vs 플로리다 비교 특집, Sunshine Law, 핀테크/IRS/FinCEN, 가석방·민간 전자발찌, 경찰 4중 관할, Homestead 부동산법, Donk vs Carolina Squat, 플로리다 슬랭 14선, 브랜드 12선 수록',
        '향후 빠른 부분 업데이트를 위해 미션 데이터를 챕터별 모듈(missions-ch1-2.js / ch3.js / ch4-5.js)로 분리'
      ]
    },
    {
      date: '2026-12-06',
      version: 'v1.0',
      notes: [
        '모바일·태블릿 최적화 5페이지 구조(대문/공략/무스포팁/미국문화/엔딩분기) 최초 오픈',
        'Ch.1~Ch.5 전체 메인 미션 + S급 추천 사이드 7종, 해피엔딩 단일 직진 가이드 탑재',
        '고정 금고 비밀번호 9종, 한정 무기 3종, PS5 듀얼센스 조작법, 레오니다 전술 SVG 지도 수록'
      ]
    }
  ]
};
