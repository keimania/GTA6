window.GTA6_DATA = window.GTA6_DATA || {};

window.GTA6_DATA.endings = {
  warning: '이 페이지는 엔딩 스포일러를 포함합니다. 스포일러 없이 해피엔딩만 보고 싶다면 [메인 공략] 페이지의 ❤️ 표시대로만 따라가세요!',
  savePointGuide: {
    mission: 'Ch.5 [정직한 에이브 / 수수료 송금 (Honest Abe / Pay Abe’s Fee)] 직전',
    reason: '[보호 구금(Protective Custody)]에 진입하면 엔딩까지 연속 시퀀스로 이어지며, GTA 6에는 임무 다시하기가 없습니다. 모든 분기를 다 보고 싶다면 에이브 수수료를 내기 직전에 반드시 별도 수동 저장 슬롯을 만들어 두세요.'
  },
  happyEnding: {
    title: '진엔딩 (해피엔딩): "2년 후 재회 (Happily Ever After / Two Years Later)"',
    summary: '제이슨과 루시아가 모두 생존하고 관계를 지키며, 아들 토미와 함께 새로운 삶으로 떠나는 유일한 완전체 해피엔딩입니다.',
    checklist: [
      '관계도(Relationship): 최고 4/4단계 [뜨거운 동행 (Hot Together)] 달성',
      '범죄 프로파일(Criminal Profile): 제이슨·루시아 모두 [프로페셔널] 또는 [하든드] 유지 ([사이코/교화불가] 금지)',
      '벅미 가족 저축(BuckMe Family Savings): $2,000,000 이상 입금 완료',
      'Ch.5 [보호 구금]: 루시아와 헤어지지 않고, 멘데스 대치 시 타이머 기다리지 말고 즉시 [멘데스 사살 (Shoot Méndez)]',
      'Ch.5 [여정의 끝]: 키 렌토 남쪽 다리에서 [헤엄쳐 탈출 (Swim For It)] 선택 → 타이밍 QTE [출구 (Exit)] 성공'
    ],
    outcome: '루시아가 무사히 탈출한 뒤, 제이슨이 잠시 수감되지만 모아둔 200만 달러 가족 저축금과 탄탄한 신뢰를 바탕으로 루시아가 법적 수단을 동원해 2년 만에 제이슨을 석방시킵니다. 이후 아들 토미와 재회하며 석양 속으로 떠납니다.'
  },
  branches: [
    {
      id: 'end-1',
      name: '① 진엔딩: 2년 후 재회 (다리 루트 · 최고 해피엔딩)',
      badge: 'best',
      conditions: '관계도 4/4(뜨거운 동행) + 프로파일 양호 + 가족 저축 $200만 이상 + 멘데스 사살 + 헤엄쳐 탈출 + 출구(Exit)',
      result: '루시아 도주 성공 → 제이슨 2년 복역 후 $200만 자금으로 석방 → 가족 완전체 재회'
    },
    {
      id: 'end-2',
      name: '② 다리 루트 변형: 제이슨 독박 수감 (저축 부족)',
      badge: 'mixed',
      conditions: '멘데스 사살 + 헤엄쳐 탈출 선택했으나, 벅미 [가족 저축]이 $2,000,000 미만',
      result: '루시아만 탈출에 성공하고 제이슨을 빼낼 자금이 부족해 제이슨은 장기 복역 상태로 남음'
    },
    {
      id: 'end-3',
      name: '③ 다리 루트 배드: 항복 거부 (No Surrender)',
      badge: 'bad',
      conditions: '다리에서 [헤엄쳐 탈출] 대신 [항복 거부 (No Surrender)] 선택',
      result: '경찰 포위망과 정면 충돌해 사망 또는 무기징역 수준의 최악 결말로 귀결'
    },
    {
      id: 'end-4',
      name: '④ 다리 루트 배드: 사이코(Psycho) 헤엄 탈출',
      badge: 'bad',
      conditions: '헤엄쳐 탈출을 선택했으나, 누적 범죄 프로파일이 [사이코/교화불가] 상태',
      result: '경찰의 무자비한 대응과 치명적 매복으로 비극적 결말 발생'
    },
    {
      id: 'end-5',
      name: '⑤ 타워/거래 루트: 멘데스의 거래 & 늪지대 배신',
      badge: 'bad',
      conditions: '멘데스 앞에서 쏘지 않고 타이머를 기다려 [거래 수락(Take Deal)] 선택 (관계 유지 상태)',
      result: '조르조 타워/늪지대 루트로 이어지며 멘데스가 거래를 뒤집어 기습 매복을 당함'
    },
    {
      id: 'end-6',
      name: '⑥ 타워 결별 루트: 로코와 함께 제이슨 탈출',
      badge: 'mixed',
      conditions: '보호 구금 초반 루시아와 결별 선택 + 멘데스 거래 수락 + 프로페셔널 성향 + 충분한 저축',
      result: '루시아와 완전히 갈라서고 제이슨이 로코(Rocco)와 함께 바이스 시티를 빠져나감'
    },
    {
      id: 'end-7',
      name: '⑦ 타워 결별·대치 루트: 희생(Stay Down) / 동반 사망(Defend Jason)',
      badge: 'bad',
      conditions: '관계도 낮음/결별 상태에서 멘데스를 사살해 타워 옥상 대치로 진입',
      result: '[엎드리기(Stay Down)] 선택 시 제이슨 희생·루시아 생존 / [제이슨 엄호(Defend Jason)] 선택 시 총격전 끝에 둘 다 사망'
    }
  ]
};
