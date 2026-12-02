"use strict";

(() => {
  const VERSION = "0.5.0";
  const TOTAL_BUDGET = 500;
  const ANNUAL_BUDGET = 100;
  const ADMIN_CAPACITY = 10;
  const COLLECTION_STORAGE_KEY = "project-earth-collection-v1";
  const ANALYTICS_CONSENT_KEY = "project-earth-analytics-consent-v1";
  const ANALYTICS_MEASUREMENT_ID = "G-489TQ684G7";
  const ANALYTICS_PRODUCTION_HOST = "project-earth.wjh020328.workers.dev";
  const SECTORS = [
    { id: "water", name: "식수 및 위생", icon: "≈", color: "#53d6b1", metric: "안전한 물과 위생", initial: 42, location: "중심·외곽 농촌" },
    { id: "education", name: "교육", icon: "▤", color: "#77b9ef", metric: "교육 기회", initial: 45, location: "마을 학교" },
    { id: "health", name: "보건 및 의료", icon: "+", color: "#f28c82", metric: "건강 서비스", initial: 47, location: "지역 진료소" },
    { id: "agriculture", name: "농업 및 식량", icon: "⌁", color: "#d7b86c", metric: "식량·농업 안정", initial: 39, location: "농촌 평야" },
    { id: "economy", name: "경제 및 산업", icon: "↗", color: "#b69af0", metric: "일자리·소득 기반", initial: 36, location: "시장 마을" },
    { id: "climate", name: "기후 및 환경", icon: "◌", color: "#86c68b", metric: "기후 회복력", initial: 35, location: "강 유역·산간" }
  ];

  const SUPPORT_METRICS = {
    localCapacity: 32,
    inclusion: 38,
    publicTrust: 43,
    externalDependence: 35,
    internationalCooperation: 40
  };
  const SUPPORT_METRIC_LABELS = {
    localCapacity: "현지 행정 역량",
    inclusion: "포용적 참여",
    publicTrust: "주민 신뢰",
    externalDependence: "외부 의존도",
    internationalCooperation: "국제 협력"
  };
  const METRIC_DESCRIPTIONS = {
    localCapacity: "현지 기관이 사업을 운영하고 이어갈 수 있는 역량",
    inclusion: "취약 집단을 포함해 의사결정에 참여하는 정도",
    publicTrust: "이해관계자 평가를 합산한 주민·공공 신뢰",
    externalDependence: "외부 지원에 의존하는 정도. 낮을수록 자립에 유리",
    internationalCooperation: "현지 우선순위에 기반한 국제 협력 수준"
  };
  const STAKEHOLDER_RELATIONS = [
    { min: 65, label: "협력 기반이 탄탄함" },
    { min: 50, label: "협의 가능" },
    { min: 35, label: "관심과 우려가 공존" },
    { min: 0, label: "신뢰 회복이 필요" }
  ];

  const STAKEHOLDERS = [
    { id: "ruralFarmers", name: "농촌 주민·농민", weight: 18, initial: 42 },
    { id: "studentsYouth", name: "학생·청년", weight: 14, initial: 44 },
    { id: "vulnerable", name: "취약계층", weight: 18, initial: 35 },
    { id: "urbanResidents", name: "도시 주민", weight: 12, initial: 48 },
    { id: "localBusinesses", name: "현지 기업인", weight: 12, initial: 46 },
    { id: "environmentCivilSociety", name: "환경·시민사회", weight: 12, initial: 43 },
    { id: "localGovernment", name: "현지 정부", weight: 14, initial: 50 }
  ];

  const TARGET_GROUPS = {
    water: ["ruralFarmers", "vulnerable"],
    education: ["studentsYouth", "vulnerable"],
    health: ["vulnerable", "ruralFarmers"],
    agriculture: ["ruralFarmers", "localBusinesses"],
    economy: ["localBusinesses", "studentsYouth"],
    climate: ["environmentCivilSociety", "ruralFarmers"]
  };

  const STAGES = [
    "현황 조사와 기초 기반",
    "기반시설과 공공서비스 확충",
    "경제 발전과 위기 대응",
    "불평등 해소와 제도 개선",
    "현지 자립과 사업 이관"
  ];

  const SECTOR_LINKS = {
    water: { health: 0.22, education: 0.12, climate: 0.09 },
    education: { economy: 0.2, health: 0.08, inclusion: 0.12 },
    health: { economy: 0.14, education: 0.1, inclusion: 0.08 },
    agriculture: { health: 0.14, economy: 0.16 },
    economy: { education: 0.12, health: 0.08, inclusion: 0.08 },
    climate: { water: 0.16, agriculture: 0.2, health: 0.06 }
  };

  const DEVELOPMENT_PATHS = {
    industry: { name: "산업 성장 중심", icon: "↗" },
    social: { name: "사회서비스 확장", icon: "◎" },
    green: { name: "친환경 자립 전환", icon: "◌" },
    aidDependent: { name: "외부 지원 의존", icon: "⇢" },
    uneven: { name: "불균형 성장", icon: "⚖" },
    resilient: { name: "재난 회복력 강화", icon: "⌂" },
    balanced: { name: "균형 발전 기반", icon: "◇" },
    fragile: { name: "취약한 전환", icon: "△" }
  };

  const RESIDENTS = [
    { id: "amira", name: "아미라", age: 34, job: "초등학교 교사", region: "외곽 농촌", goal: "아이들이 날씨와 가정 형편에 좌우되지 않고 배움을 이어가도록 돕기", challenge: "학교의 물·위생과 긴 통학 거리, 교사 부족", values: "배움의 기회와 지역 교사의 전문성", sectors: ["water", "education"], stakeholder: "studentsYouth", strength: "동료 교사들과 출석 기록을 모아 스스로 학습 모임을 꾸립니다.", storyFocus: ["학생 출석 기록으로 배움의 공백을 살핍니다.", "동료 교사와 교재·연수 시간을 조정합니다.", "우기 통학과 학교 물 문제를 교육청에 함께 제기합니다.", "학생들이 직접 학교 운영 회의에 참여하도록 돕습니다.", "지역 교사들이 지원 종료 뒤에도 학습 모임을 이어갈 방법을 찾습니다."], growth: "학교의 개선을 수업 운영과 동료 연수로 이어갑니다.", setback: "자원 부족을 혼자 메우지 않도록 지역 교육청과 역할을 다시 협의합니다.", mixed: "일부 학생의 통학은 나아졌지만 교사와 운영 여건은 더 보완이 필요합니다." },
    { id: "karim", name: "카림", age: 46, job: "농업협동조합 대표", region: "남부 농촌 평야", goal: "소농이 수확물을 제값에 팔고 가뭄 뒤에도 다음 작기를 준비하게 하기", challenge: "저장 손실, 불안정한 물 배분, 시장 가격 정보 부족", values: "공정한 물 이용과 조합원의 자율적 결정", sectors: ["agriculture", "water", "economy", "climate"], stakeholder: "ruralFarmers", strength: "조합원들과 종자은행과 공동 가격 기록을 운영해 왔습니다.", storyFocus: ["조합원별 작황과 저장 손실을 비교합니다.", "물 배분 규칙을 상·하류 농가와 다시 살핍니다.", "가뭄에 대비해 종자와 공동 비축 계획을 논의합니다.", "여성·소농의 조합 의사결정 참여를 점검합니다.", "다음 작기 운영비와 공동 저장 책임을 조합원과 정합니다."], growth: "협동조합의 규칙과 기술을 인근 농가와 나눕니다.", setback: "취약 농가의 참여를 넓히기 위해 조합의 배분 기준을 다시 공개합니다.", mixed: "생산 기반은 일부 보완됐지만 물·저장 비용을 둘러싼 격차가 남습니다." },
    { id: "leon", name: "레온", age: 22, job: "취업 준비 청년", region: "중심 시장권", goal: "지역에서 배운 기술을 활용해 안정적인 첫 일자리를 찾기", challenge: "훈련 정보와 교통비, 지역 채용 연결 부족", values: "공정한 채용과 실제로 쓸 수 있는 기술", sectors: ["education", "economy"], stakeholder: "studentsYouth", strength: "친구들과 채용 정보를 공유하는 청년 모임을 운영합니다.", storyFocus: ["친구들과 필요한 직무 기술과 채용 정보를 모읍니다.", "훈련과 실제 채용이 연결되는지 후기를 기록합니다.", "불안정한 연료비와 교통비가 구직에 미치는 영향을 나눕니다.", "지역 기업에 청년 채용 기준과 임금 정보를 묻습니다.", "후배 구직자에게 자신이 배운 점과 남은 장벽을 공유합니다."], growth: "훈련 경험을 동료들과 나누고 지역 기업과 후속 협의를 시작합니다.", setback: "단기 훈련만으로 해결되지 않는 채용 장벽을 청년 모임에서 기록합니다.", mixed: "기술을 배울 기회는 늘었지만 안정적인 일자리 연결은 불확실합니다." },
    { id: "mira", name: "미라", age: 39, job: "지역 보건소 간호사", region: "강변 보건권", goal: "마을 보건인력이 필요한 주민에게 꾸준히 닿는 진료 체계를 만들기", challenge: "약품 공급 공백, 인력 과부하, 먼 마을의 이동 비용", values: "신뢰할 수 있는 돌봄과 현지 보건인력의 지속가능한 업무", sectors: ["health", "water"], stakeholder: "vulnerable", strength: "지역 보건요원과 증상·재고 기록을 나눠 대응해 왔습니다.", storyFocus: ["진료소 약품과 물 공급의 반복 공백을 기록합니다.", "지역 보건요원과 감염·예방 정보를 나눕니다.", "이동 진료가 필요한 마을과 인력 부담을 함께 점검합니다.", "취약 가구가 진료비·교통비 때문에 치료를 미루는지 확인합니다.", "사업 종료 뒤 보건소가 감당할 업무와 재원을 협의합니다."], growth: "기록과 동료 교육이 진료소의 일상 운영에 자리잡습니다.", setback: "인력 공백을 개인의 희생으로 메우지 않고 보건당국에 업무량을 알립니다.", mixed: "필수 서비스 접근은 나아졌지만 인력과 운영 예산이 여전히 과제입니다." },
    { id: "sara", name: "사라", age: 16, job: "중등학교 학생", region: "산간 마을", goal: "학교를 계속 다니며 과학 공부와 지역 문제 해결을 이어가기", challenge: "우기 통학로, 위생시설, 계절 노동으로 인한 결석", values: "안전한 학교와 학생의 의견이 반영되는 규칙", sectors: ["education", "water", "climate"], stakeholder: "vulnerable", strength: "친구들과 안전한 통학로와 학교 위생 문제를 학생회에 제안합니다.", storyFocus: ["친구들과 결석 이유가 기록에 담기는지 확인합니다.", "안전한 화장실과 물 이용에 대한 학생 의견을 모읍니다.", "폭우 뒤 통학로와 수업 공백을 학생회에 알립니다.", "장애 학생과 여학생의 학교 경험을 함께 이야기합니다.", "후배들이 학교 개선 논의에 참여할 수 있도록 경험을 나눕니다."], growth: "학교 개선 회의에서 학생들의 경험을 직접 설명합니다.", setback: "결석 원인을 학생 탓으로 돌리지 않도록 친구들과 기록을 남깁니다.", mixed: "학교 환경은 조금 달라졌지만 모든 학생이 같은 기회를 얻지는 못했습니다." },
    { id: "daniel", name: "다니엘", age: 41, job: "현지 소상공인", region: "시장 마을", goal: "지역에서 안정적으로 가게를 운영하고 청년을 정당한 조건으로 고용하기", challenge: "물가와 운송비 변동, 불규칙한 수요와 금융 접근", values: "예측 가능한 시장과 책임 있는 지역 고용", sectors: ["economy", "agriculture"], stakeholder: "localBusinesses", strength: "인근 상점들과 재고·가격 정보를 교환합니다.", storyFocus: ["시장 가격과 운송비 변화를 이웃 상인과 공유합니다.", "지역 농가와 안정적인 납품 일정을 협의합니다.", "물가 충격에 대비해 공동 구매 가능성을 살핍니다.", "청년 채용 조건과 안전한 작업 환경을 점검합니다.", "사업 이후에도 작은 업체가 감당할 수 있는 거래 규칙을 논의합니다."], growth: "지역 공급망을 활용하고 직원 교육에 투자할 여지가 생깁니다.", setback: "비용 충격에 대비해 동료 상인들과 공동 구매를 조직합니다.", mixed: "거래 기회는 늘었지만 비용 상승이 작은 사업자의 몫으로 남을 수 있습니다." },
    { id: "nadia", name: "나디아", age: 31, job: "환경·시민사회 활동가", region: "강 유역·산간", goal: "개발 과정에서 수원과 취약 마을의 목소리가 함께 고려되게 하기", challenge: "환경 정보 공개와 주민 참여가 사업 속도를 따라가지 못함", values: "책임성, 생태계, 정보에 접근할 권리", sectors: ["climate", "water", "agriculture", "economy"], stakeholder: "environmentCivilSociety", strength: "자원봉사자들과 수질·침수 흔적을 기록하고 공개 토론을 엽니다.", storyFocus: ["마을별 수질과 기후 위험 자료의 빈 곳을 표시합니다.", "시설 확대가 하류 주민에게 미치는 영향을 공개 토론합니다.", "재난 뒤 주민 기록을 현지 대응 계획과 연결합니다.", "산업·농업 사업의 환경 부담과 보상 절차를 살핍니다.", "현지 감시 활동이 외부 사업 종료 뒤에도 이어질 방법을 찾습니다."], growth: "현지 자료가 정책 검토와 재난 준비에 활용됩니다.", setback: "사업의 빈틈을 공개적으로 제기하면서도 주민 대안을 함께 제안합니다.", mixed: "일부 위험은 줄었지만 환경 부담과 정보 접근 격차를 계속 감시합니다." },
    { id: "hassan", name: "하산", age: 52, job: "지역 행정 담당자", region: "루메리아 중부", goal: "외부 사업이 끝난 뒤에도 지방정부가 감당할 수 있는 서비스를 남기기", challenge: "제한된 운영 예산과 담당자 교체, 부처 간 조정 부담", values: "현실적인 예산 약속과 주민에게 설명할 수 있는 책임", sectors: ["water", "education", "health", "economy", "climate"], stakeholder: "localGovernment", strength: "마을 단위 예산 협의와 부서 간 운영 회의를 꾸준히 이어갑니다.", storyFocus: ["부처별 자료와 운영 책임자를 한 자리에 모읍니다.", "신규 시설의 유지관리 비용을 다음 예산안과 대조합니다.", "담당자 교체에 대비해 인수인계 자료를 정리합니다.", "주민 민원과 지방정부의 집행 여력을 함께 검토합니다.", "외부 사업 이후 현지 기관이 맡을 업무를 현실적으로 합의합니다."], growth: "현지 담당자와 재원을 연결하는 인수인계 절차를 정착시킵니다.", setback: "감당하기 어려운 약속은 공개하고 우선 운영할 서비스부터 협의합니다.", mixed: "일부 업무는 현지 체계에 남았지만 운영 재원과 인력의 공백이 남아 있습니다." }
  ];

  const RARE_EVENTS = [
    { id: "community-innovation", name: "주민 기술팀의 작은 발명", condition: (state) => state.supportMetrics.localCapacity >= 42 && state.stakeholders.ruralFarmers >= 38, headline: "주민 기술팀, 고장난 관개 장치를 저비용으로 수리", body: "현지 기술자와 농민이 보유 부품을 활용한 수리 방법을 함께 시험했습니다. 외부 계약이나 매출 보장은 없지만 지역 내 수리 역량이 확인됐습니다.", effects: { localCapacity: 2, agriculture: 1 } },
    { id: "research-partnership", name: "현지 연구진의 공동 제안", condition: (state) => state.supportMetrics.internationalCooperation >= 42 && state.supportMetrics.localCapacity >= 38, headline: "현지 대학·국제 연구진, 기후 자료 공동 분석 제안", body: "현지 연구팀이 지역 자료와 전문성을 바탕으로 공동 분석을 제안했습니다. 사업 우선순위와 정보 공개 기준은 현지 파트너와 다시 합의해야 합니다.", effects: { internationalCooperation: 3, climate: 1 } },
    { id: "community-cooperative", name: "주민 주도 협동조합", condition: (state) => state.stakeholders.ruralFarmers >= 43 && state.supportMetrics.inclusion >= 42, headline: "소농 주도의 공동 저장 모임 출범", body: "주민들이 자발적으로 저장 공간과 운영 규칙을 마련했습니다. 참여하지 못한 농가가 생기지 않도록 대표성과 접근 기준을 살피고 있습니다.", effects: { agriculture: 1, inclusion: 2 } },
    { id: "joint-development-offer", name: "국제 공동사업 제안", condition: (state) => state.supportMetrics.internationalCooperation >= 46 && state.stakeholders.localGovernment >= 42, headline: "국제기구, 현지 우선순위를 반영한 공동사업 검토 제안", body: "현지 정부와 국제 파트너가 공동 검토를 제안했습니다. 지원 여부와 조건은 추가 협의가 필요하며 자동적인 예산·기업 계약을 뜻하지 않습니다.", effects: { internationalCooperation: 4, localCapacity: 1 } },
    { id: "climate-finance-window", name: "기후기금 사전 검토 기회", condition: (state) => state.metrics.climate >= 38 && state.supportMetrics.internationalCooperation >= 40, headline: "지역 기후 적응 계획, 국제기금 사전 검토 대상으로 선정", body: "현지 계획의 일부가 사전 검토 대상으로 올라갔습니다. 실제 재원 확정은 아니며, 지역 대표성과 운영 계획에 대한 후속 심사가 남아 있습니다.", effects: { internationalCooperation: 3, climate: 1 } },
    { id: "flood-warning", name: "예상보다 이른 범람", condition: (state) => state.metrics.climate < 58, headline: "이른 범람으로 강변 통행과 일부 농경지에 차질", body: "강 수위가 예상보다 빨리 올라 일부 통행과 농작업이 지연됐습니다. 조기경보와 현지 대응 경험이 있는 지역은 피해가 상대적으로 제한됐습니다.", effects: (state) => ({ agriculture: state.metrics.climate >= 45 ? -1 : -2, water: -1 }) },
    { id: "government-transition", name: "지방 행정 책임자 교체", condition: (state) => state.year >= 3, headline: "담당자 교체로 사업 인수인계 일정 재조정", body: "새 담당자가 자료와 운영 책임을 넘겨받는 동안 일부 협의가 늦어질 수 있습니다. 기록과 현지 제도에 남긴 절차가 연속성에 도움이 됩니다.", effects: (state) => ({ localCapacity: state.supportMetrics.localCapacity >= 45 ? 0 : -1 }) },
    { id: "local-peer-learning", name: "마을 간 자발적 배움 모임", condition: (state) => state.supportMetrics.localCapacity >= 40 && state.supportMetrics.publicTrust >= 40, headline: "주민 조직, 인근 마을과 운영 경험 나눠", body: "사업 참여자들이 스스로 운영 경험을 공유하는 모임을 만들었습니다. 참여하지 못한 지역에도 정보가 닿도록 후속 교류를 준비합니다.", effects: { localCapacity: 2, publicTrust: 1 } }
  ];

  const GOVERNMENT_NEGOTIATIONS = [
    {
      id: "industry-priority",
      title: "정부가 산업·도시 기반사업의 우선권을 요청합니다",
      year: [2, 3, 4],
      condition: (state) => state.metrics.economy >= 42 || state.stakeholders.localGovernment >= 52,
      choices: [
        { id: "accept", title: "정부 요청 수용", cost: 6, effort: 1, effects: { economy: 2, inclusion: -2 }, stakeholder: { localGovernment: 4, vulnerable: -2 }, note: "집행 속도는 쉬워지지만 취약지역의 우선순위는 낮아질 수 있습니다." },
        { id: "balance", title: "공동 부담 절충안", cost: 4, effort: 2, effects: { economy: 1, inclusion: 1 }, stakeholder: { localGovernment: 2, vulnerable: 1 }, note: "예산과 역할을 나누어 정부·주민의 부담을 함께 관리합니다." },
        { id: "resident-first", title: "추가 조사 후 주민 우선 결정", cost: 0, effort: 2, effects: { inclusion: 2, publicTrust: 2 }, stakeholder: { localGovernment: -1, vulnerable: 2 }, note: "협의 기간이 필요하지만 소외 위험과 주민 신뢰는 완화됩니다." }
      ]
    },
    {
      id: "maintenance-sharing",
      title: "현지 정부가 시설 운영 권한과 분담 예산을 제안합니다",
      year: [3, 4, 5],
      condition: (state) => state.supportMetrics.localCapacity >= 38 || state.operationCommitments.length > 0,
      choices: [
        { id: "handover", title: "운영 권한과 예산을 단계적으로 이양", cost: 3, effort: 2, effects: { localCapacity: 3, externalDependence: -2 }, stakeholder: { localGovernment: 3, vulnerable: 1 }, note: "현지 책임이 커지는 대신 외부 의존과 운영 부담을 줄일 수 있습니다." },
        { id: "cooperate", title: "양측 공동 운영 규정 마련", cost: 5, effort: 2, effects: { localCapacity: 2, publicTrust: 1 }, stakeholder: { localGovernment: 2, vulnerable: 1 }, note: "운영 책임을 분명히 하지만 양측의 행정 협력이 필요합니다." },
        { id: "defer", title: "현지 재원과 인력을 먼저 확인", cost: 0, effort: 1, effects: { localCapacity: 1, inclusion: 1 }, stakeholder: { localGovernment: -1, publicTrust: 1 }, note: "약속만 남기는 대신 즉시 이양하지 않아 추가 공백을 줄입니다." }
      ]
    }
  ];

  const COUNTRY_ENDINGS = [
    { id: "lumeria-miracle", name: "루메리아의 기적", icon: "✦", story: "여러 분야의 개선과 현지 운영 기반이 함께 쌓였습니다. 완벽한 해결은 아니지만, 주민과 공공기관이 변화를 이어갈 토대를 만들었습니다." },
    { id: "beautiful-farewell", name: "아름다운 이별", icon: "⌂", story: "외부 사업이 줄어도 현지 파트너가 서비스 운영을 이어갈 기반을 세웠습니다. 떠나는 것 자체보다 책임과 재원이 남았는지가 이 이별의 의미입니다." },
    { id: "growth-shadows", name: "성장의 빛과 그림자", icon: "↗", story: "경제 활동은 커졌지만 환경과 분배 문제도 남았습니다. 성장의 성과를 누구와 나누고 어떤 비용을 감당할지가 다음 과제입니다." },
    { id: "endless-aid", name: "끝나지 않는 원조", icon: "⇢", story: "서비스 일부는 유지되지만 운영 기반이 외부 지원에 크게 기대고 있습니다. 지원의 연속보다 현지 재원과 결정권을 키우는 일이 남았습니다." },
    { id: "stalled-development", name: "멈춰버린 발전", icon: "△", story: "여러 어려움이 겹치며 핵심 서비스가 충분히 회복되지 못했습니다. 실패를 감추기보다 원인과 책임을 나누어 다시 설계해야 합니다." },
    { id: "forgotten-voices", name: "잊혀진 목소리", icon: "◌", story: "일부 지표가 나아졌어도 특정 집단은 변화에서 충분히 배제됐습니다. 평균 성과보다 누구의 경험이 반영되지 않았는지를 먼저 돌아봐야 합니다." },
    { id: "hope-in-crisis", name: "위기 속에서 피어난 희망", icon: "☼", story: "충격과 실패가 있었지만 주민과 현지 기관의 대응이 피해를 줄이고 회복의 실마리를 남겼습니다. 위기를 없애지는 못해도 다음 대응 능력은 자랐습니다." },
    { id: "new-partner", name: "새로운 동반자", icon: "◇", story: "현지 우선순위를 바탕으로 국제 협력의 연결고리가 넓어졌습니다. 제안은 기회일 뿐이며, 다음 단계도 현지의 선택과 책임을 중심에 두어야 합니다." },
    { id: "green-future", name: "녹색 미래", icon: "♧", story: "환경과 기후 회복력이 다른 분야의 발전을 받치는 기반으로 자리잡았습니다. 변화의 지속은 생태계와 지역 운영 역량을 함께 지키는 데 달렸습니다." },
    { id: "two-lumerias", name: "두 개의 루메리아", icon: "◫", story: "성장한 지역과 뒤처진 지역 사이의 간격이 커졌습니다. 다음 계획은 평균 성과보다 소외된 지역에 결정권과 자원을 연결해야 합니다." },
    { id: "unfinished-promise", name: "미완성의 약속", icon: "⌁", story: "몇몇 분야에서는 변화가 시작됐지만 예산·운영·협력의 공백 때문에 약속이 완성되지 못했습니다. 남은 과제와 배운 점을 현지 파트너에게 투명하게 넘겼습니다." },
    { id: "renewed-hope", name: "다시 시작되는 희망", icon: "↻", story: "성과와 한계가 함께 남았습니다. 사업의 끝은 국가 발전의 끝이 아니며, 현지 주체들이 다음 우선순위를 정할 출발점이 되었습니다." }
  ];

  const ACHIEVEMENTS = [
    { id: "water-of-life", name: "생명의 물", icon: "≈", description: "식수 및 위생 지수를 8점 이상 높임", test: (s, n) => n.changes.find((x) => x.id === "water").delta >= 8 },
    { id: "classroom-of-hope", name: "희망의 교실", icon: "▤", description: "교육 지수를 8점 이상 높임", test: (s, n) => n.changes.find((x) => x.id === "education").delta >= 8 },
    { id: "care-that-reaches", name: "곁을 지키는 돌봄", icon: "+", description: "보건 지수를 8점 이상 높임", test: (s, n) => n.changes.find((x) => x.id === "health").delta >= 8 },
    { id: "shared-harvest", name: "함께 거둔 수확", icon: "⌁", description: "농업·식량 지수를 8점 이상 높임", test: (s, n) => n.changes.find((x) => x.id === "agriculture").delta >= 8 },
    { id: "local-livelihood", name: "지역의 일자리", icon: "↗", description: "경제·산업 지수를 8점 이상 높임", test: (s, n) => n.changes.find((x) => x.id === "economy").delta >= 8 },
    { id: "green-foundation", name: "미래를 위한 투자", icon: "♧", description: "기후·환경 지수를 8점 이상 높임", test: (s, n) => n.changes.find((x) => x.id === "climate").delta >= 8 },
    { id: "beautiful-farewell", name: "아름다운 이별", icon: "⌂", description: "현지 역량을 키우고 외부 의존을 낮춤", test: (s) => s.supportMetrics.localCapacity >= 60 && s.supportMetrics.externalDependence <= 32 },
    { id: "leave-no-one", name: "아무도 남겨두지 않기", icon: "◎", description: "취약계층 평가와 포용성을 함께 개선", test: (s) => s.stakeholders.vulnerable - s.initialStakeholders.vulnerable >= 8 && s.supportMetrics.inclusion - s.initialSupportMetrics.inclusion >= 8 },
    { id: "bridge-of-peace", name: "평화의 다리", description: "현지 우선순위를 중심으로 국제협력 기반을 넓힘", test: (s) => s.supportMetrics.internationalCooperation >= 52 },
    { id: "resident-voice", name: "주민의 목소리", description: "참여 방식의 선택을 12회 이상 실행", test: (s) => s.history.filter((x) => x.approach === "partnership").length >= 12 },
    { id: "last-penny", name: "마지막 한 푼", icon: "◈", description: "총 예산의 90% 이상을 집행하고 초과하지 않음", test: (s) => s.totalRemaining <= 50 && s.totalRemaining >= 0 },
    { id: "learn-from-setbacks", name: "실패에서 배우다", description: "실패한 분야에서 이후 사업을 성공적으로 수행", test: (s) => s.projectFailures.some((f) => s.history.some((h) => h.sector === f.sector && h.year > f.year && h.status === "success")) },
    { id: "thirty-decisions", name: "서른 번의 선택", description: "30개 핵심 의사결정을 모두 마침", test: (s) => s.history.length === 30 },
    { id: "maintenance-ready", name: "운영까지 생각하다", description: "유지관리 미납 없이 사업을 마침", test: (s) => s.maintenanceFailures.length === 0 && s.yearOutcomes.every((y) => y.maintenanceFailures.length === 0) },
    { id: "evidence-and-action", name: "근거를 행동으로", description: "근거 조사와 후속 사업을 같은 분야에서 연결", test: (s) => s.history.some((a) => a.approach === "evidence" && s.history.some((b) => b.sector === a.sector && b.year > a.year && b.approach !== "evidence")) },
    { id: "steady-partner", name: "약속을 지키는 파트너", description: "현지 정부 평가를 12점 이상 높임", test: (s) => s.stakeholders.localGovernment - s.initialStakeholders.localGovernment >= 12 },
    { id: "resilience-in-practice", name: "위기 속의 영웅", description: "충격을 겪고도 기후·농업 기반을 초기 수준 이상으로 지킴", test: (s) => s.annualEvents.some((e) => e.kind === "shock" || e.kind === "rare") && s.metrics.climate >= s.initialMetrics.climate && s.metrics.agriculture >= s.initialMetrics.agriculture },
    { id: "independent-initiative", name: "스스로 시작한 변화", description: "주민 주도 특별 사건을 발견", hidden: true, test: (s) => s.annualEvents.some((e) => e.id === "community-cooperative" || e.id === "local-peer-learning") },
    { id: "shared-research", name: "함께 만든 지식", description: "현지 연구진의 국제 공동 제안을 발견", hidden: true, test: (s) => s.annualEvents.some((e) => e.id === "research-partnership" || e.id === "joint-development-offer") },
    { id: "gentle-departure", name: "약속보다 가능한 일", description: "종료 후 유지관리 약정 없이 현지 운영 역량을 확보", test: (s) => s.supportMetrics.localCapacity >= 52 && getFutureMaintenance(s) === 0 },
    { id: "clear-accountability", name: "불편한 사실도 공개", description: "실패가 있어도 집단별 지지 격차를 줄임", hidden: true, test: (s) => s.projectFailures.length > 0 && Math.max(...Object.values(s.stakeholders)) - Math.min(...Object.values(s.stakeholders)) <= 25 }
  ];

  const PROFILE_AXES = [
    { id: "humanInfrastructure", first: "H", second: "I", firstLabel: "인간개발 중심", secondLabel: "인프라 중심" },
    { id: "evidenceParticipation", first: "E", second: "P", firstLabel: "근거 중심", secondLabel: "참여 중심" },
    { id: "longShort", first: "L", second: "S", firstLabel: "장기 발전 중심", secondLabel: "단기 대응 중심" },
    { id: "capacityDirect", first: "C", second: "D", firstLabel: "현지 역량 중심", secondLabel: "직접 지원 중심" }
  ];

  const TYPE_PROFILES = {
    HELC: { name: "지속가능한 설계자", icon: "◇", motto: "사람과 제도가 함께 오래 작동하도록 설계합니다.", strength: "장기 성과와 현지 운영 기반을 함께 고려합니다.", weakness: "합의와 제도 구축에 시간이 걸려 긴급한 필요를 늦게 다룰 수 있습니다.", improve: "작은 규모의 빠른 지원으로 장기 계획의 공백을 보완하세요." },
    HELD: { name: "인간개발 전문가", icon: "✦", motto: "사람의 삶을 바꾸는 서비스를 먼저 세웁니다.", strength: "교육·건강·포용처럼 주민이 체감하는 변화를 중시합니다.", weakness: "직접 지원이 현지 운영체계로 이어지지 않을 수 있습니다.", improve: "사업 종료 뒤 누가 운영할지 초기 설계부터 합의하세요." },
    HESC: { name: "현장 문제 해결사", icon: "⌖", motto: "근거를 살펴 당장 필요한 변화를 오래갈 방식으로 만듭니다.", strength: "현장 자료와 장기적 유지 가능성을 함께 챙깁니다.", weakness: "정보를 더 모으는 사이 대응 시기를 놓칠 수 있습니다.", improve: "불확실성이 남아도 작게 실행하고 결과에 따라 조정하세요." },
    HESD: { name: "긴급구호 전문가", icon: "⚡", motto: "확인된 필요에 빠르게 자원을 투입합니다.", strength: "긴급한 서비스 공백에 직접 대응하는 실행력이 있습니다.", weakness: "단기 지원이 제도와 운영 역량을 남기지 못할 수 있습니다.", improve: "긴급 지원과 함께 현지 인력·유지관리 전환 계획을 세우세요." },
    HPLC: { name: "공동체 육성가", icon: "❋", motto: "주민이 함께 결정하고 지역 안에 역량을 남깁니다.", strength: "참여와 현지 운영 역량을 연결하는 데 강점이 있습니다.", weakness: "대표성이 낮은 모임에 참여가 집중될 위험이 있습니다.", improve: "참여하지 못한 집단의 목소리와 이의 제기 통로도 확인하세요." },
    HPLD: { name: "포용적 개혁가", icon: "✺", motto: "소외된 사람의 목소리를 서비스 변화로 연결합니다.", strength: "형평성과 주민 참여를 구체적인 지원으로 이어갑니다.", weakness: "직접 지원에 집중하면 제도적 지속성이 약해질 수 있습니다.", improve: "현지 기관이 계속 책임질 역할과 재원을 협의하세요." },
    HPSC: { name: "주민 중심 실천가", icon: "◎", motto: "사람들의 경험에서 출발해 지역의 변화를 함께 만듭니다.", strength: "주민 체감과 공동체 기반을 정책 선택에 반영합니다.", weakness: "즉시 필요한 전문 서비스나 기반시설 투자가 늦어질 수 있습니다.", improve: "참여 과정과 함께 실행 가능한 서비스 기준을 정하세요." },
    HPSD: { name: "현장의 수호자", icon: "⬡", motto: "주민이 당장 마주한 위험과 필요를 먼저 돌봅니다.", strength: "현장의 긴급 요구를 빠르게 포착하고 지원합니다.", weakness: "지원이 반복되면 외부 의존과 운영 공백이 커질 수 있습니다.", improve: "지원 종료 조건과 현지 운영 전환을 미리 준비하세요." },
    IELC: { name: "국가 발전 설계자", icon: "⌂", motto: "기반시설과 제도를 연결해 국가의 장기 발전을 설계합니다.", strength: "큰 그림과 장기적인 공공 기반 구축을 중시합니다.", weakness: "국가 단위 계획이 지역 주민의 다양한 필요를 놓칠 수 있습니다.", improve: "지역별 영향과 주민의 접근성을 정기적으로 확인하세요." },
    IELD: { name: "인프라 개척자", icon: "▰", motto: "핵심 기반시설을 빠르게 세워 발전의 토대를 넓힙니다.", strength: "눈에 보이는 공급 기반과 단기 실행에 강점이 있습니다.", weakness: "유지관리, 형평성, 환경 비용이 뒤늦게 드러날 수 있습니다.", improve: "시설 수뿐 아니라 운영비·접근 격차·환경 영향을 점검하세요." },
    IESC: { name: "실용적 혁신가", icon: "⌘", motto: "근거를 바탕으로 작동하는 기반과 제도를 만듭니다.", strength: "자료를 활용해 실행 가능성과 장기 효과를 함께 따집니다.", weakness: "측정하기 쉬운 목표가 주민의 실제 우선순위를 대신할 수 있습니다.", improve: "정량 자료와 현장 경험이 다를 때 그 차이를 조사하세요." },
    IESD: { name: "신속한 실행가", icon: "➤", motto: "검증된 필요에 빠르게 실행력을 집중합니다.", strength: "속도와 실행 책임을 명확히 해 사업을 추진합니다.", weakness: "빠른 집행이 현지 역량과 서비스 품질을 희생시킬 수 있습니다.", improve: "완공 이후 운영 책임자와 품질 확인 절차를 확보하세요." },
    IPLC: { name: "지역사회 건축가", icon: "⌘", motto: "지역의 참여를 기반으로 오래가는 인프라를 세웁니다.", strength: "주민 참여와 현지 운영을 기반시설 계획에 연결합니다.", weakness: "참여 과정이 길어 취약 지역의 긴급한 공급이 늦어질 수 있습니다.", improve: "긴급 기준과 참여 절차를 함께 설계해 대응 시기를 지키세요." },
    IPLD: { name: "협력형 개발자", icon: "⬢", motto: "파트너와 협력해 필요한 기반을 현실로 만듭니다.", strength: "주민 요구와 직접적인 사업 실행을 연결합니다.", weakness: "현지 조직의 권한·예산보다 사업 산출물에 무게가 실릴 수 있습니다.", improve: "운영 인계와 현지 재원 약속을 결과로 추적하세요." },
    IPSC: { name: "현장 조정자", icon: "⌖", motto: "지역의 다양한 요구를 빠른 현장 실행으로 조정합니다.", strength: "현장 의견을 실행 가능한 사업과 연결하는 데 능합니다.", weakness: "빠른 조정이 국가 정책이나 장기 체계와 어긋날 수 있습니다.", improve: "현장 합의가 제도·예산 계획과 연결되는지 확인하세요." },
    IPSD: { name: "행동하는 리더", icon: "✧", motto: "필요가 확인되면 주저 없이 자원을 움직입니다.", strength: "참여를 바탕으로 한 즉각적 실행과 동원력이 있습니다.", weakness: "직접 실행이 파트너의 자율성과 장기 역량을 밀어낼 수 있습니다.", improve: "결정권과 실행 책임을 현지 파트너와 나누세요." }
  };

  const EVENT_SEEDS = [
    { year: 1, sector: "water", title: "보고서에 없는 물길", region: "외곽 농촌", story: "정부 자료는 식수 서비스가 나아졌다고 기록합니다. 하지만 외곽 마을 주민은 건기마다 물을 길으러 더 오래 걷는다고 말합니다. 첫 투자를 어디에 두기 전, 무엇을 더 확인할지 결정해야 합니다.", quote: "“표에는 가까운 우물이 있다고 나와요. 하지만 건기에는 그 우물이 말라서 더 먼 곳까지 가야 해요.”", choices: ["가구 표본과 수질을 함께 조사", "중심 마을 급수시설을 먼저 보수", "마을별 물관리 모임과 우선순위 합의"], costs: [0, 24, 14], power: [0, 7, 4], tradeoffs: ["조사 기간에는 공사 착수가 늦어집니다.", "원격 마을의 접근 격차가 당분간 남습니다.", "참여 범위가 좁으면 일부 주민이 배제될 수 있습니다."] },
    { year: 1, sector: "education", title: "교실에 닿지 않는 아이들", region: "산간 마을 학교", story: "학교 등록 명부에는 아이들이 다니는 것으로 기록돼 있지만, 산간 마을의 계절 노동과 긴 통학 거리로 출석이 불안정합니다. 교실을 늘릴지, 학습 공백부터 확인할지 선택해야 합니다.", quote: "“비가 오면 길이 끊겨서 수업을 여러 날 놓쳐요. 출석부에는 이유가 남지 않아요.”", choices: ["마을·계절별 결석 원인을 조사", "학교 교실과 안전한 통학로를 확충", "지역 학습 모임과 보조교사를 지원"], costs: [0, 25, 15], power: [0, 7, 4], tradeoffs: ["자료 수집 동안 학습 공백이 계속됩니다.", "교사와 운영비가 확보되지 않으면 교실이 비게 됩니다.", "비공식 학습이 정규 교육과 연결되지 않을 수 있습니다."] },
    { year: 1, sector: "health", title: "지도 밖의 진료 거리", region: "산간 진료권", story: "진료소 목록은 충분해 보이지만, 산간 주민은 의료진 부재와 이동 비용 때문에 진료를 미룹니다. 시설 수와 실제 의료 접근은 같은 문제가 아닙니다.", quote: "“진료소 건물은 있지만 의료진이 없는 날이 많아, 아픈 아이를 데리고 돌아오는 날도 있어요.”", choices: ["진료기록·인력 공백을 확인", "지역 진료소에 필수 장비를 보강", "지역 보건인력과 순회 상담을 조직"], costs: [0, 26, 14], power: [0, 7, 4], tradeoffs: ["조사하는 동안 인력 공백은 해소되지 않습니다.", "장비 유지비와 전문 인력이 뒤따라야 합니다.", "지역 인력에게 업무가 과도하게 집중될 수 있습니다."] },
    { year: 1, sector: "agriculture", title: "수확량 통계와 빈 창고", region: "남부 농촌 평야", story: "작황 통계는 평균 수확량이 유지됐다고 하지만, 소농은 종자와 저장 공간 부족으로 다음 계절을 걱정합니다. 평균값이 농가별 위험을 가릴 수 있습니다.", quote: "“수확량 평균은 괜찮다고 하지만, 저장할 곳이 없어 수확 뒤에 손해를 봐요.”", choices: ["소농·저장 손실을 지역별로 조사", "공동 저장고와 관개 기반을 구축", "종자 협동조합과 농민 학습회를 지원"], costs: [0, 27, 15], power: [0, 7, 4], tradeoffs: ["한 계절을 더 보내며 조사 결과를 기다립니다.", "물 사용과 관리비가 예상보다 늘 수 있습니다.", "협동조합 참여에서 영세 농가가 밀려날 수 있습니다."] },
    { year: 1, sector: "economy", title: "시장에 도착하지 못한 일자리", region: "중심 시장권", story: "지역 경제 보고서는 소득 증가를 기록하지만, 청년과 여성은 훈련과 일자리 정보에 접근하기 어렵다고 말합니다. 시장의 성장과 누구에게 돌아가는 기회인지 살펴야 합니다.", quote: "“일자리가 생겼다는 소식은 들었지만, 지원 방법과 필요한 기술을 알기 어려워요.”", choices: ["청년·여성의 고용 장벽을 조사", "시장 연결도로와 디지털 거점을 개선", "지역 기업·직업학교의 채용 협약을 지원"], costs: [0, 26, 16], power: [0, 7, 4], tradeoffs: ["조사 중에는 채용 수요에 대응하기 어렵습니다.", "시설이 생겨도 지역 기업이 활용하지 못할 수 있습니다.", "협약이 단기 인턴십에 그칠 위험이 있습니다."] },
    { year: 1, sector: "climate", title: "사라지는 계절의 경계", region: "강 유역·산간", story: "강우 기록이 부족하고 주민은 우기와 건기의 시점이 달라졌다고 말합니다. 위험 지도가 없으면 기반시설을 잘못된 곳에 세울 수 있습니다.", quote: "“예전과 비가 오는 때가 달라졌어요. 어느 달을 기준으로 준비해야 할지 모르겠어요.”", choices: ["지역 기후·수원 자료를 수집", "배수로와 홍수 취약 지점을 우선 정비", "마을 재난대응 모임과 조기경보를 구축"], costs: [0, 24, 14], power: [0, 7, 4], tradeoffs: ["자료가 쌓이기까지 사업 설계가 늦어집니다.", "정비가 하류 지역의 침수 위험을 옮길 수 있습니다.", "경보가 실제 대피·지원과 연결되지 않을 수 있습니다."] },

    { year: 2, sector: "water", title: "어느 마을에 먼저 연결할까", region: "중심 농촌·외곽 농촌", story: "기반 확충 예산이 승인됐습니다. 중심 마을은 적은 비용으로 더 많은 가구에 도달할 수 있고, 외곽 마을은 서비스가 더 취약하지만 시설별 운영이 어렵습니다.", quote: "“가까운 마을부터 시작하는 게 효율적일 수 있어요. 하지만 멀리 사는 사람도 계속 기다리고 있습니다.”", choices: ["급수망 이용·운영 실태를 조사", "분산형 소규모 수원과 안전관리를 설치", "지방정부·주민 공동 운영기금을 조성"], costs: [0, 24, 16], power: [0, 6, 4], tradeoffs: ["조사 후 우선순위를 합의하기까지 공사 착수가 늦어질 수 있습니다.", "여러 시설의 수질·수리 체계가 필요합니다.", "운영기금 약속이 실제 재정으로 이어지지 않을 수 있습니다."] },
    { year: 2, sector: "education", title: "교실 수와 배움의 질", region: "중심·외곽 학교", story: "학생 수는 늘었지만 교사 배치와 교재 공급이 부족합니다. 교실 건설을 계속할지, 기존 학교의 수업 질을 보강할지 우선순위를 정해야 합니다.", quote: "“새 교실은 생겼지만, 한 교사가 너무 많은 학생을 맡고 있어요.”", choices: ["학교별 교사·교재 공백을 점검", "외곽 학교 교실과 기초 시설을 확충", "현지 교사 멘토링·교재 공동체를 운영"], costs: [0, 29, 17], power: [0, 8, 4], tradeoffs: ["점검 기간에 교사 부족은 그대로입니다.", "교사 배치가 없으면 교실이 수업 개선으로 이어지지 않습니다.", "멘토링이 정규 인력과 예산으로 연결돼야 합니다."] },
    { year: 2, sector: "health", title: "약품은 도착했지만 진료는 멈췄다", region: "지방 진료소", story: "진료소 장비와 기본 약품은 확충됐지만, 재고관리와 냉장 보관이 불안정합니다. 공급량보다 지속적인 서비스 체계가 필요한 시점입니다.", quote: "“약품이 한꺼번에 오기도 하지만, 다음 공급 날짜를 알 수 없을 때가 많아요.”", choices: ["재고·배송 자료를 추적해 병목 확인", "진료소 냉장·보관 설비를 보강", "지역 보건 인력에 재고관리 권한을 이양"], costs: [0, 27, 15], power: [0, 7, 4], tradeoffs: ["자료 개선만으로 약품이 바로 공급되진 않습니다.", "전력·유지관리 비용을 지방정부가 감당해야 합니다.", "담당자 교육과 권한 위임이 함께 이뤄져야 합니다."] },
    { year: 2, sector: "agriculture", title: "관개수로의 첫 분기점", region: "남부 관개지대", story: "관개 기반 확충으로 생산량을 높일 수 있지만, 상류와 하류 농가가 물 배분을 두고 이견을 보입니다. 기술 설계와 물 사용 규칙을 함께 다뤄야 합니다.", quote: "“수로가 생겨도 물을 누가 먼저 쓰는지 합의가 없으면 갈등만 커질 수 있어요.”", choices: ["농가별 물 접근과 분배를 조사", "관개수로와 저장시설을 집중 구축", "농민 물관리 협의회에 배분 규칙을 맡김"], costs: [0, 30, 17], power: [0, 8, 4], tradeoffs: ["한 작기 동안 생산 지원이 늦어질 수 있습니다.", "과잉 취수와 하류 농가 피해가 생길 수 있습니다.", "대표성 없는 협의회가 불공정한 규칙을 만들 수 있습니다."] },
    { year: 2, sector: "economy", title: "도로 끝의 농산물 가격", region: "농촌-시장 회랑", story: "농산물은 생산되지만 시장까지 운송비가 높고 중간 유통 정보가 부족합니다. 도로 투자만으로 농가의 협상력이 높아질지는 불확실합니다.", quote: "“시장에 도착해도 가격을 미리 몰라 제값을 받기 어려워요.”", choices: ["운송비·시장가격 흐름을 조사", "농촌 연결도로와 집하 거점을 정비", "농가조직·시장정보 협동망을 지원"], costs: [0, 28, 16], power: [0, 8, 4], tradeoffs: ["분석하는 동안 높은 운송비가 이어집니다.", "유지관리 재원과 토지 영향이 발생합니다.", "조직에 속하지 않은 농가는 혜택에서 빠질 수 있습니다."] },
    { year: 2, sector: "climate", title: "홍수 뒤에 남은 배수 문제", region: "강변 저지대", story: "지난 우기의 침수 피해가 반복되지 않도록 배수시설을 확충하자는 요구가 나왔습니다. 취약 가구와 하류 지역의 위험도 함께 확인해야 합니다.", quote: "“배수로가 필요하지만, 물이 다른 마을로 흘러가 피해를 주지 않도록 해야 해요.”", choices: ["홍수 흔적·하류 위험을 공동 조사", "배수로·제방 취약 구간을 보강", "마을별 대피계획과 유지관리팀을 구성"], costs: [0, 28, 15], power: [0, 8, 4], tradeoffs: ["다음 우기 전에 공사를 마치지 못할 수 있습니다.", "설계가 주변 지역의 홍수 부담을 키울 수 있습니다.", "조직이 실제 장비와 훈련을 갖추지 못할 수 있습니다."] },

    { year: 3, sector: "water", title: "길어진 건기, 커지는 운영비", region: "외곽 농촌·강 유역", story: "건기가 길어지고 일부 시설의 에너지·수리비가 상승했습니다. 긴급 급수를 늘릴지, 기존 시설의 유지관리와 수원 보호를 우선할지 결정해야 합니다.", quote: "“물을 더 보내는 것도 필요하지만, 고장 난 펌프를 고칠 예산도 남겨야 해요.”", choices: ["취약 가구의 급수 공백·운영비를 확인", "저전력 펌프와 수원 보호에 투자", "지역 수리기금·기술자 네트워크를 운영"], costs: [0, 25, 14], power: [0, 7, 4], tradeoffs: ["조사하는 동안 긴급 급수 대응이 늦어져 단기 공백이 이어질 수 있습니다.", "초기 전환 비용과 기술 지원이 필요합니다.", "기금이 가장 취약한 시설을 우선 지원하지 않을 수 있습니다."] },
    { year: 3, sector: "education", title: "재난으로 닫힌 교실", region: "산간 학교", story: "폭우로 통학로가 끊기고 임시 휴교가 이어집니다. 복구를 서두르면서도 다음 계절의 수업 중단을 줄일 방법을 선택해야 합니다.", quote: "“학교가 닫히면 수업만 멈추는 게 아니라 아이들이 안전하게 머물 곳도 사라져요.”", choices: ["휴교·결석 피해와 안전을 조사", "내재해형 교실과 통학로를 복구", "지역 학습공간·원격 수업 연결을 지원"], costs: [0, 27, 15], power: [0, 7, 4], tradeoffs: ["조사가 끝날 때까지 학습 공백이 이어집니다.", "복구 비용 때문에 다른 학교 지원이 줄어듭니다.", "기기와 통신이 없는 가정은 원격 수업에서 배제됩니다."] },
    { year: 3, sector: "health", title: "감염 확산과 부족한 진료 인력", region: "강변 보건권", story: "강변 마을에서 감염성 질환이 늘었지만 원인과 규모는 충분히 확인되지 않았습니다. 긴급 대응과 지역 보건체계 강화를 어떻게 조합할지 판단해야 합니다.", quote: "“환자가 늘었는데 진료소 인력이 모자라요. 예방 안내도 마을마다 다르게 전달돼요.”", choices: ["발병·수질 자료를 신속히 확인", "이동 진료팀과 필수 치료물품을 투입", "지역 보건요원·감염 감시망을 강화"], costs: [0, 23, 16], power: [0, 7, 4], tradeoffs: ["자료 확인 중 대응 시점을 놓칠 수 있습니다.", "이동팀이 떠난 뒤 치료 접근이 다시 낮아질 수 있습니다.", "지역 보건요원의 업무와 보고 부담이 커집니다."] },
    { year: 3, sector: "agriculture", title: "수확 실패와 식량 가격 급등", region: "남부 농촌 평야", story: "가뭄으로 일부 작물이 줄고 곡물 가격이 올랐습니다. 긴급 식량 지원은 필요하지만 다음 작기의 생산 기반도 무너지지 않도록 해야 합니다.", quote: "“이번 달 식량도 걱정이고, 다음 파종 때 쓸 종자도 남겨야 합니다.”", choices: ["취약 가구·시장 가격을 빠르게 확인", "종자·관개 긴급 패키지를 배포", "농가 저축·종자은행과 기후농법을 지원"], costs: [0, 24, 16], power: [0, 7, 4], tradeoffs: ["조사하는 동안 가격 상승 부담이 계속됩니다.", "배포 기준 오류와 물 부족으로 효과가 제한될 수 있습니다.", "장기 지원은 당장 필요한 식량 공백을 메우지 못합니다."] },
    { year: 3, sector: "economy", title: "연료 충격과 일자리 위축", region: "중심 시장권", story: "연료비 상승으로 운송·생산 비용이 뛰고 소규모 사업장의 고용이 위축됐습니다. 일시적 지원과 구조적인 지역 산업 기반 사이에서 선택해야 합니다.", quote: "“주문은 줄고 운송비는 올랐어요. 임시 지원이 끝나면 가게를 계속 열 수 있을지 모르겠습니다.”", choices: ["업종별 고용·비용 충격을 조사", "소상공인 긴급 운전자금 보증", "지역 공급망·기술 전환 협력사업을 지원"], costs: [0, 24, 18], power: [0, 7, 4], tradeoffs: ["분석 중 사업체 폐업과 소득 감소가 이어집니다.", "상환·선정 기준이 불공정하다는 논란이 생길 수 있습니다.", "성과가 늦어 단기 고용 감소를 바로 막지 못합니다."] },
    { year: 3, sector: "climate", title: "산불 연기와 물의 오염", region: "산간 수원지", story: "산불 뒤 토사와 재가 수원지에 유입될 가능성이 제기됐습니다. 즉시 정수 지원과 유역 복원·감시 중 무엇을 먼저 할지 결정해야 합니다.", quote: "“비가 오면 산에서 내려온 흙이 물에 섞일까 걱정돼요. 언제 확인하는지도 알고 싶어요.”", choices: ["수원지·수질을 긴급 점검", "임시 정수·저장 설비를 배치", "산림 복원과 주민 감시망을 시작"], costs: [0, 22, 16], power: [0, 6, 4], tradeoffs: ["점검만으로 오염 노출을 즉시 막을 수 없습니다.", "임시 설비는 유지비와 폐기물 부담을 남깁니다.", "산림 회복 효과는 시간이 걸려 현재 위험이 남습니다."] },

    { year: 4, sector: "water", title: "완공 숫자와 멀리 사는 주민", region: "원격 농촌", story: "시설 완공 목표는 달성했지만 외곽 주민은 여전히 긴 거리를 걷습니다. 추가 시설 수와 실제 접근성·운영 공정성 중 무엇을 우선할지 논쟁이 생겼습니다.", quote: "“완공식은 있었지만 우리 마을의 물 길어오는 시간은 거의 달라지지 않았어요.”", choices: ["원격 가구의 이용 시간을 재측정", "외곽 수원 연결과 취약 가구 설비를 확대", "주민 물위원회에 요금·수리 결정권을 이양"], costs: [0, 24, 15], power: [0, 7, 4], tradeoffs: ["확인 뒤 보완할 예산이 남지 않을 수 있습니다.", "시설 확대가 수원 고갈과 유지비를 키울 수 있습니다.", "위원회 대표성과 취약 가구의 발언권을 보장해야 합니다."] },
    { year: 4, sector: "education", title: "등록률 뒤의 학습 격차", region: "외곽 학교", story: "등록 학생은 늘었지만 여아와 장애 학생의 학습 참여, 기초 문해 성과는 지역마다 다릅니다. 평균 등록률로는 누가 뒤처졌는지 알기 어렵습니다.", quote: "“학교에 이름은 올라가 있지만, 안전한 화장실과 교재가 없어 매일 다니기 어려운 학생도 있어요.”", choices: ["집단별 출석·학습 자료를 확인", "안전한 위생시설·교재를 학교에 보완", "학부모·학생 참여형 학교개선협약을 운영"], costs: [0, 21, 14], power: [0, 6, 4], tradeoffs: ["자료 수집이 개선을 대신할 수는 없습니다.", "시설만으로 교사의 태도와 학습 지원이 바뀌지 않습니다.", "참여 협약이 학교 운영 책임과 충돌할 수 있습니다."] },
    { year: 4, sector: "health", title: "의료비가 만든 치료 포기", region: "지방 진료권", story: "진료 이용률은 높아졌지만 교통·약값 부담으로 치료를 미루는 가구가 확인됐습니다. 서비스 이용의 형평성과 재정 지속성을 함께 다뤄야 합니다.", quote: "“진료비보다 왕복 교통비가 더 부담돼서, 증상이 심해질 때까지 기다리기도 해요.”", choices: ["가구별 미충족 의료 수요를 조사", "취약 가구 진료·이동비를 한시 지원", "지역 보건기금과 일차의료 운영을 협의"], costs: [0, 22, 16], power: [0, 6, 4], tradeoffs: ["조사가 끝나기 전까지 치료 지연이 계속됩니다.", "지원 종료 뒤 비용 장벽이 다시 높아질 수 있습니다.", "기금 설계가 빈곤층의 부담을 늘리지 않도록 해야 합니다."] },
    { year: 4, sector: "agriculture", title: "농지와 지원에서 밀려난 여성 농민", region: "남부 농촌", story: "농업 지원 실적은 늘었지만 토지 권리와 농업교육 접근에서 여성 농민의 참여가 제한적입니다. 사업 자원과 의사결정권을 어떻게 나눌지 선택해야 합니다.", quote: "“농사를 짓는 사람은 우리인데, 대출과 교육 안내는 땅을 가진 사람에게만 갑니다.”", choices: ["토지·지원 수혜를 성별로 점검", "여성 농민의 저장·가공 장비 접근을 지원", "여성 농민 협의체에 사업 선정권을 부여"], costs: [0, 20, 14], power: [0, 6, 4], tradeoffs: ["점검 결과가 나와도 기존 지원은 바로 달라지지 않습니다.", "장비 소유·관리 권한이 여성에게 남지 않을 수 있습니다.", "협의체가 다양한 여성 농민을 대표하는지 확인해야 합니다."] },
    { year: 4, sector: "economy", title: "성장 혜택은 누구에게 돌아가나", region: "산업 회랑 주변 마을", story: "신규 산업단지가 고용과 세수를 늘렸지만, 인근 주민은 토지·환경 부담에 비해 혜택이 적다고 말합니다. 성장률 외의 분배 결과를 다뤄야 합니다.", quote: "“공장은 가까워졌지만, 안정된 일자리는 외부에서 온 사람에게 더 많이 돌아갑니다.”", choices: ["고용·보상·환경 영향을 공개 점검", "지역 청년 고용 연계 기반시설을 확충", "지역 기업과 주민의 이익공유 협약을 지원"], costs: [0, 24, 16], power: [0, 7, 4], tradeoffs: ["점검이 기업·정부와의 갈등을 키울 수 있습니다.", "훈련과 채용 기준이 없으면 지역 고용으로 이어지지 않습니다.", "협약이 자발적 선언에 그칠 가능성이 있습니다."] },
    { year: 4, sector: "climate", title: "보호구역 경계의 생계 갈등", region: "상류 산간 마을", story: "수원지 생태계를 보호하기 위한 이용 제한이 제안됐습니다. 환경 보전의 이익과 산림에 의존하는 주민의 생계를 함께 고려해야 합니다.", quote: "“물을 지켜야 한다는 데 동의해요. 다만 우리 생계를 위한 대안 없이 출입을 막으면 안 됩니다.”", choices: ["생태·생계 영향 공동조사를 실시", "취약 수원지 보호구역을 우선 지정", "주민 공동관리·대체 생계 협약을 지원"], costs: [0, 23, 17], power: [0, 7, 4], tradeoffs: ["위험을 확인하는 동안 훼손이 이어질 수 있습니다.", "보호 제한이 주민의 생계와 신뢰를 해칠 수 있습니다.", "대체 소득이 충분하지 않으면 협약이 지속되지 않습니다."] },

    { year: 5, sector: "water", title: "수리 열쇠와 운영 예산", region: "중심·외곽 농촌", story: "사업 종료가 다가왔지만 지방정부는 인력과 수리 예산을 확약하지 못했습니다. 누가 시설을 관리하고 주민에게 설명할지 이관 조건을 정해야 합니다.", quote: "“사업이 끝난 뒤에도 고장 신고를 어디에 하고, 수리비는 누가 낼지 알고 싶어요.”", choices: ["시설별 운영비·고장 기록을 검증", "핵심 수원 예비부품·운영비를 지원", "지방정부·주민 공동관리 협약을 체결"], costs: [0, 23, 15], power: [0, 6, 4], tradeoffs: ["검증 후 현지 예산 반영까지 시간이 부족합니다.", "외부 지원이 끝나면 같은 비용 문제가 돌아올 수 있습니다.", "서명한 협약이 실제 예산·책임으로 이어져야 합니다."] },
    { year: 5, sector: "education", title: "지원 종료 뒤에도 남을 교실", region: "농촌 학교망", story: "교사 연수와 교재 사업의 종료를 앞두고 현지 교육청이 운영비를 마련할지 불확실합니다. 자립은 지원 철수만으로 달성되지 않습니다.", quote: "“연수는 도움이 됐어요. 새 교사가 와도 계속 배울 수 있는 체계가 남았으면 합니다.”", choices: ["교육청 예산·교사 유지 현황을 점검", "취약 학교 교재·기초수업을 한시 보강", "현지 교사 연수자·교육청에 운영권을 이양"], costs: [0, 19, 14], power: [0, 5, 4], tradeoffs: ["점검 결과가 예산 편성으로 이어지지 않을 수 있습니다.", "추가 보급이 반복되면 자체 조달이 늦어집니다.", "연수자가 교체되거나 예산이 끊기면 체계가 약해집니다."] },
    { year: 5, sector: "health", title: "의료 서비스 이관과 마지막 공백", region: "지역 진료망", story: "지원 장비와 보건요원 사업이 종료됩니다. 유지보수, 약품 조달, 보건 인력의 급여를 누가 책임질지 정리해야 합니다.", quote: "“장비를 넘겨받는 것만으로는 진료가 이어지지 않아요. 수리와 약품을 맡을 곳도 필요해요.”", choices: ["진료 공백·소모품 재고를 최종 확인", "필수 장비·약품의 전환 지원을 연장", "보건부·지방정부에 운영 예산과 감독권을 이양"], costs: [0, 21, 16], power: [0, 6, 4], tradeoffs: ["확인 후 남은 문제를 해결할 예산이 적을 수 있습니다.", "지원 종료 뒤 공급망이 끊기면 효과가 단기화됩니다.", "현지 재정 우선순위가 바뀌면 약속이 축소될 수 있습니다."] },
    { year: 5, sector: "agriculture", title: "종자은행을 누가 이어갈까", region: "남부 농촌 협동망", story: "종자은행과 농민 학습회가 운영돼 왔지만, 기후 충격 이후 재고와 관리 인력이 줄었습니다. 지역 조직의 권한과 장기 재원을 결정해야 합니다.", quote: "“좋은 종자를 함께 보관해 왔지만, 다음 파종기에도 문을 열 수 있을지는 걱정이에요.”", choices: ["종자 재고·접근성을 최종 점검", "다음 파종기 취약 농가에 종자를 보충", "농민조직에 재고관리·기금 결정권을 이양"], costs: [0, 20, 15], power: [0, 6, 4], tradeoffs: ["확인 중 종자 부족이 더 커질 수 있습니다.", "보충이 지역 저장체계를 대신할 위험이 있습니다.", "관리권을 맡을 조직의 대표성과 재정투명성이 필요합니다."] },
    { year: 5, sector: "economy", title: "사업 일자리에서 지역 산업으로", region: "중심 시장권", story: "사업 종료로 임시 고용이 줄어듭니다. 지역 기업과 노동자가 기술·시장 연결을 이어갈 수 있도록 마지막 투자를 어디에 둘지 정해야 합니다.", quote: "“사업 현장의 일자리는 끝나도, 여기서 배운 기술을 지역에서 계속 쓸 수 있으면 좋겠어요.”", choices: ["지역 고용·기업 생존 자료를 점검", "영세기업의 시장 진입·설비를 한시 지원", "직업교육기관·기업에 훈련·채용 협약을 이양"], costs: [0, 22, 15], power: [0, 6, 4], tradeoffs: ["조사만으로 일자리 전환이 보장되지는 않습니다.", "보조금이 생산성보다 기존 기업 보호에 쓰일 수 있습니다.", "기업의 채용 약속이 경기 변화로 취소될 수 있습니다."] },
    { year: 5, sector: "climate", title: "조기경보 이후의 자립", region: "강 유역·산간 공동체", story: "재난 경보 체계가 마련됐지만 장비, 통신비, 대피 훈련을 현지 기관이 계속 맡을지는 불분명합니다. 사업의 종료 조건을 정해야 합니다.", quote: "“경보를 받는 것만큼, 누가 확인하고 대피를 도울지도 정해져야 합니다.”", choices: ["경보 도달·대피 기록을 공동 평가", "취약 마을의 통신·대피 물자를 보완", "지역 재난위원회에 경보·예산 운영권을 이양"], costs: [0, 20, 14], power: [0, 6, 4], tradeoffs: ["평가 결과가 후속 재원을 자동으로 만들지는 않습니다.", "물자 지원은 유지·교체 비용을 남깁니다.", "위원회 권한이 지방정부 계획과 충돌할 수 있습니다."] }
  ];

  function getChoiceProfile(seed, choiceIndex) {
    const humanDevelopmentSector = ["water", "education", "health"].includes(seed.sector);
    const title = seed.choices[choiceIndex];
    const humanFocus = /주민|가구|학생|여성|보건|진료|소농|영세|취약|청년|농민|학교|환자|노동자|생계|식량|교사|아이|아동/.test(title);
    const infrastructureFocus = /시설|교실|도로|설비|장비|수로|배수|저장|기반|산업|시장|관개|거점/.test(title);
    const humanDevelopment = humanFocus && !infrastructureFocus
      ? true
      : infrastructureFocus && !humanFocus
        ? false
        : humanFocus && infrastructureFocus
          ? choiceIndex === 2
          : humanDevelopmentSector;
    const participatory = choiceIndex === 2 || /공동|주민|협의|협약|협동|위원회|조직|모임|네트워크|이양|학부모/.test(title);
    const shortTerm = seed.year >= 3 && (choiceIndex !== 2 || seed.year === 3);
    const directSupport = choiceIndex === 1 || /지원|보강|확충|배포|보충|비용|시설|교실|설비|장비|물자|투입|공급|이동|보조교사/.test(title);
    return `${humanDevelopment ? "H" : "I"}${participatory ? "P" : "E"}${shortTerm ? "S" : "L"}${directSupport ? "D" : "C"}`;
  }

  function makeEvent(seed, index) {
    const sector = SECTORS.find((item) => item.id === seed.sector);
    const approaches = ["evidence", "infrastructure", "partnership"];
    const risks = [
      "표본이나 행정자료의 한계가 남고, 조사 기간에는 현장 문제가 계속될 수 있습니다.",
      "운영비·환경 부담 또는 지역 간 격차가 커져 시설이 기대만큼 쓰이지 않을 수 있습니다.",
      "참여 대표성과 실제 예산 약속이 부족하면 합의가 지속적인 운영으로 이어지지 않을 수 있습니다."
    ];
    const benefits = [
      "불확실한 원인과 지원 우선순위를 확인합니다.",
      "짧은 기간에 서비스 기반을 눈에 띄게 늘립니다.",
      "현지 조직의 참여와 장기 운영 기반을 키웁니다."
    ];
    const opportunities = seed.tradeoffs;
    const choices = seed.choices.map((title, choiceIndex) => ({
      id: `${seed.year}-${seed.sector}-${index}-${choiceIndex}`,
      title: choiceIndex === 0 ? `기존 자료 활용 · ${title}` : title,
      approach: approaches[choiceIndex],
      cost: seed.costs[choiceIndex],
      effort: [1, 3, 3][choiceIndex],
      power: seed.power[choiceIndex],
      profile: [...(seed.profiles?.[choiceIndex] || getChoiceProfile(seed, choiceIndex))],
      benefit: benefits[choiceIndex],
      opportunity: opportunities[choiceIndex],
      risk: risks[choiceIndex]
    }));
    return {
      id: `${seed.year}-${seed.sector}`,
      year: seed.year,
      sector: seed.sector,
      title: seed.title,
      region: seed.region,
      stage: STAGES[seed.year - 1],
      story: seed.story,
      residentQuote: seed.quote,
      choices
    };
  }

  const EVENTS = EVENT_SEEDS.map(makeEvent);

  const YEAR_SUMMARIES = [
    "기초 정보를 모으고 이후 사업의 출발점을 세웠습니다.",
    "서비스와 기반을 확충했지만 운영과 접근 격차가 함께 과제가 됐습니다.",
    "경제·기후 충격에 대응하며 단기 필요와 회복력 사이에서 선택했습니다.",
    "평균 성과 뒤의 불평등과 제도 문제를 다뤘습니다.",
    "성과와 운영 책임을 현지 파트너에게 넘기며 5년 사업을 마무리했습니다."
  ];

  const stateRef = { current: null };
  let app = null;
  let activeSectorId = "water";
  let notice = "";
  let showCollection = false;
  let collection = { version: 1, completedRuns: 0, achievements: [], endings: [], strategyTypes: [] };
  let collectionError = "";
  let lastRunUnlocks = [];
  let analyticsConsentPanel;
  let analyticsSettingsButton;
  let analyticsConsentStatus;
  let analyticsEnabled = false;
  let analyticsConfigured = false;
  let analyticsScript = null;
  let completionTracked = false;
  let gameStarted = false;
  let themeMode = "dark";

  function clamp(value, min = 0, max = 100) {
    return Math.max(min, Math.min(max, value));
  }

  function applyTheme() {
    document.documentElement.dataset.theme = themeMode;
  }

  function loadTheme() {
    try {
      const savedTheme = globalThis.localStorage?.getItem("project-earth-theme-v1");
      if (savedTheme === "light" || savedTheme === "dark") themeMode = savedTheme;
    } catch (error) {
      console.warn("PROJECT EARTH 테마 설정을 읽지 못했습니다.", error);
    }
    applyTheme();
  }

  function saveTheme() {
    themeMode = themeMode === "dark" ? "light" : "dark";
    applyTheme();
    try {
      globalThis.localStorage?.setItem("project-earth-theme-v1", themeMode);
    } catch (error) {
      console.warn("PROJECT EARTH 테마 설정을 저장하지 못했습니다.", error);
    }
  }

  function isProductionAnalyticsOrigin() {
    return globalThis.location?.protocol === "https:" &&
      globalThis.location.hostname === ANALYTICS_PRODUCTION_HOST &&
      globalThis.navigator?.webdriver !== true;
  }

  function setAnalyticsConsentStatus(message) {
    if (analyticsConsentStatus) analyticsConsentStatus.textContent = message;
  }

  function persistAnalyticsConsent(value) {
    try {
      globalThis.localStorage?.setItem(ANALYTICS_CONSENT_KEY, value);
    } catch (error) {
      setAnalyticsConsentStatus("이 브라우저에 동의 설정을 저장하지 못했습니다. 현재 탭에서만 적용됩니다.");
      console.warn("PROJECT EARTH 분석 동의 설정을 저장하지 못했습니다.", error);
    }
  }

  function configureAnalyticsConsent() {
    if (!isProductionAnalyticsOrigin()) return;
    analyticsConsentPanel = document.getElementById("analytics-consent");
    analyticsSettingsButton = document.getElementById("analytics-settings");
    analyticsConsentStatus = document.getElementById("analytics-consent-status");
    if (!analyticsConsentPanel || !analyticsSettingsButton) return;

    analyticsSettingsButton.hidden = false;
    let consent = null;
    try {
      consent = globalThis.localStorage?.getItem(ANALYTICS_CONSENT_KEY);
    } catch (error) {
      setAnalyticsConsentStatus("이 브라우저의 저장소를 읽지 못했습니다. 선택은 현재 탭에서만 적용됩니다.");
      console.warn("PROJECT EARTH 분석 동의 설정을 읽지 못했습니다.", error);
    }
    if (consent === "granted") {
      analyticsConsentPanel.hidden = true;
      analyticsSettingsButton.setAttribute("aria-expanded", "false");
      enableAnalytics();
    } else {
      analyticsConsentPanel.hidden = consent === "denied";
      analyticsSettingsButton.setAttribute("aria-expanded", consent === "denied" ? "false" : "true");
    }

    analyticsSettingsButton.addEventListener("click", () => {
      analyticsConsentPanel.hidden = !analyticsConsentPanel.hidden;
      analyticsSettingsButton.setAttribute("aria-expanded", String(!analyticsConsentPanel.hidden));
    });
    analyticsConsentPanel.addEventListener("click", (event) => {
      const button = event.target.closest("[data-analytics-consent]");
      if (!button) return;
      const consentChoice = button.dataset.analyticsConsent;
      persistAnalyticsConsent(consentChoice === "accept" ? "granted" : "denied");
      analyticsConsentPanel.hidden = true;
      analyticsSettingsButton.setAttribute("aria-expanded", "false");
      if (consentChoice === "accept") {
        enableAnalytics();
      } else {
        disableAnalytics();
      }
    });
  }

  function enableAnalytics() {
    if (!isProductionAnalyticsOrigin() || analyticsEnabled) return;
    analyticsEnabled = true;
    const dataLayer = globalThis.dataLayer = globalThis.dataLayer || [];
    globalThis.gtag = globalThis.gtag || function () {
      dataLayer.push(arguments);
    };
    if (analyticsConfigured) {
      globalThis.gtag("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
    } else {
      globalThis.gtag("js", new Date());
      globalThis.gtag("config", ANALYTICS_MEASUREMENT_ID, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: `https://${ANALYTICS_PRODUCTION_HOST}/`,
        page_title: "PROJECT EARTH"
      });
      trackAnalyticsEvent("page_view", {
        page_location: `https://${ANALYTICS_PRODUCTION_HOST}/`,
        page_title: "PROJECT EARTH"
      });
      analyticsConfigured = true;
    }
    if (analyticsScript) return;
    analyticsScript = document.createElement("script");
    analyticsScript.async = true;
    analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_MEASUREMENT_ID}`;
    analyticsScript.onerror = () => {
      analyticsEnabled = false;
      analyticsScript = null;
      setAnalyticsConsentStatus("분석 서비스를 불러오지 못했습니다. 게임은 계속 이용할 수 있습니다.");
      console.warn("PROJECT EARTH Google Analytics 스크립트를 불러오지 못했습니다.");
    };
    document.head.append(analyticsScript);
  }

  function disableAnalytics() {
    analyticsEnabled = false;
    if (typeof globalThis.gtag === "function") {
      globalThis.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
    }
    Array.from(document.cookie.split(";")).forEach((cookie) => {
      const name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure`;
      }
    });
  }

  function trackAnalyticsEvent(name, parameters = {}) {
    if (!analyticsEnabled || typeof globalThis.gtag !== "function") return;
    globalThis.gtag("event", name, parameters);
  }

  function trackGameCompletion(gameState) {
    if (completionTracked || gameState?.phase !== "report") return;
    completionTracked = true;
    const ending = getCountryEnding(gameState);
    const strategyType = getStrategyType(gameState);
    trackAnalyticsEvent("game_complete", { year: gameState.year });
    trackAnalyticsEvent("ending_unlock", { ending_id: ending.id });
    trackAnalyticsEvent("strategy_type", { strategy_code: strategyType.code });
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatMoney(value) {
    return `${value}억 원`;
  }

  function getPolicyNews(gameState, outcome) {
    const sector = SECTORS.find((item) => item.id === outcome.sector);
    const sectorChange = gameState.metrics[outcome.sector] - outcome.beforeSector;
    const headline = outcome.status === "failed"
      ? `${sector.name} 사업 차질, 현지 운영과 후속 조정이 과제로`
      : sectorChange > 0
        ? `${sector.name} 지수 ${sectorChange} 상승…주민 반응은 엇갈려`
        : sectorChange < 0
          ? `${sector.name} 지수 ${Math.abs(sectorChange)} 하락, 다른 필요와의 균형 논의`
          : `${sector.name} 조사·협력 진행…서비스 지표 변화는 아직 제한적`;
    const voices = RESIDENTS
      .filter((resident) => resident.sectors.includes(outcome.sector))
      .map((resident) => {
        const change = outcome.stakeholderChanges[resident.stakeholder] || 0;
        const text = outcome.status === "failed"
          ? resident.setback
          : change > 0
            ? resident.growth
            : change < 0
              ? resident.setback
              : resident.mixed;
        return { resident, change, text };
      });
    const selectedVoices = [];
    const representedGroups = new Set();
    voices.forEach((voice) => {
      if (selectedVoices.length < 2 && !representedGroups.has(voice.resident.stakeholder)) {
        selectedVoices.push(voice);
        representedGroups.add(voice.resident.stakeholder);
      }
    });
    const comments = selectedVoices.map(({ resident, change, text }) => ({
      residentId: resident.id,
      author: resident.name,
      text: `“${text}”`,
      sentiment: change > 0 && outcome.status !== "failed" ? "positive" : change < 0 || outcome.status === "failed" ? "concern" : "mixed"
    }));
    return {
      id: `policy-${outcome.year}-${outcome.sector}`,
      year: outcome.year,
      kind: "policy",
      sector: outcome.sector,
      headline,
      body: `개발 지수 ${outcome.beforeSector} → ${gameState.metrics[outcome.sector]}. ${outcome.status === "failed" ? "집행 비용은 환급되지 않았고, 원인 점검과 재설계가 필요합니다." : outcome.status === "partial" ? "일부 성과가 나타났지만 약속한 서비스가 모두 도달하지 않았습니다." : "사업 결과는 지표 변화만으로 확정할 수 없으며 운영과 접근성을 계속 확인해야 합니다."}`,
      comments
    };
  }

  function updateResidentStories(gameState) {
    const year = gameState.year;
    const stories = { ...gameState.residentStories };
    RESIDENTS.forEach((resident) => {
      const currentAverage = resident.sectors.reduce((sum, id) => sum + gameState.metrics[id], 0) / resident.sectors.length;
      const initialAverage = resident.sectors.reduce((sum, id) => sum + gameState.initialMetrics[id], 0) / resident.sectors.length;
      const groupScore = gameState.stakeholders[resident.stakeholder];
      const decisions = gameState.history.filter((item) => item.year === year && resident.sectors.includes(item.sector));
      const failed = decisions.some((item) => item.status === "failed");
      const delta = currentAverage - initialAverage;
      const arc = failed || (delta <= -3 && groupScore < 40)
        ? "strained"
        : delta >= 5 && groupScore >= 40 && gameState.supportMetrics.localCapacity >= 36
          ? "growing"
          : "mixed";
      const decision = decisions.at(-1);
      const milestone = arc === "growing"
        ? resident.growth
        : arc === "strained"
          ? resident.setback
          : resident.mixed;
      const history = stories[resident.id] || [];
      const previousArc = history.at(-1)?.arc;
      const transition = previousArc && previousArc !== arc
        ? arc === "growing" ? "앞선 어려움 이후 작은 개선이 이어지기 시작했습니다." : "이전의 개선만으로는 새로 드러난 공백을 해결하지 못했습니다."
        : "";
      const storyFocus = resident.storyFocus[year - 1];
      stories[resident.id] = [
        ...history,
        {
          year,
          arc,
          metricDelta: Math.round(delta),
          stakeholderScore: groupScore,
          decision: decision?.choiceTitle || "관련 사업의 영향을 지켜봄",
          summary: `${storyFocus} ${milestone}${transition ? ` ${transition}` : ""}`
        }
      ];
    });
    return stories;
  }

  function getEventComments(beforeState, afterState) {
    const candidates = RESIDENTS.map((resident) => {
      const impact = resident.sectors.reduce(
        (sum, id) => sum + afterState.metrics[id] - beforeState.metrics[id],
        0
      );
      return {
        resident,
        impact,
        text: impact > 0 ? resident.growth : impact < 0 ? resident.setback : resident.mixed
      };
    }).sort((a, b) => b.impact - a.impact);
    const selected = [];
    const groups = new Set();
    candidates.forEach((candidate) => {
      if (selected.length < 2 && !groups.has(candidate.resident.stakeholder) &&
        (selected.length === 0 || Math.sign(candidate.impact) !== Math.sign(selected[0].impact))) {
        selected.push(candidate);
        groups.add(candidate.resident.stakeholder);
      }
    });
    if (selected.length < 2) {
      candidates.forEach((candidate) => {
        if (selected.length < 2 && !groups.has(candidate.resident.stakeholder)) {
          selected.push(candidate);
          groups.add(candidate.resident.stakeholder);
        }
      });
    }
    return selected.map(({ resident, impact, text }) => ({
      residentId: resident.id,
      author: resident.name,
      text: `“${text}”`,
      sentiment: impact > 0 ? "positive" : impact < 0 ? "concern" : "mixed"
    }));
  }

  function getEligibleRareEvent(gameState) {
    const eligible = RARE_EVENTS.filter((event) => event.condition(gameState));
    if (!eligible.length) return { state: gameState, event: null };
    const eventSeed = (gameState.randomSeed ^ Math.imul(gameState.year, 0x45d9f3b)) >>> 0;
    const random = nextRandom(eventSeed);
    if (random.value >= 0.18) return { state: gameState, event: null };
    const selected = eligible[Math.floor(random.value / 0.18 * eligible.length)];
    const effects = typeof selected.effects === "function" ? selected.effects(gameState) : selected.effects;
    const state = applyEffectMap(gameState, effects);
    const event = {
      id: selected.id,
      name: selected.name,
      year: gameState.year,
      kind: "rare",
      headline: selected.headline,
      body: selected.body,
      effects,
      comments: getEventComments(gameState, state)
    };
    return {
      state: {
        ...state,
        annualEvents: [...state.annualEvents, event],
        newsFeed: [...state.newsFeed, event]
      },
      event
    };
  }

  function getGovernmentNegotiation(gameState) {
    if (gameState.currentNegotiation) return gameState.currentNegotiation;
    if (gameState.phase === "game" && (
      Object.keys(gameState.completed).length < 3 ||
      gameState.currentOutcome ||
      gameState.pendingYearEvents?.length ||
      gameState.currentNegotiationResult
    )) return null;
    if ((gameState.governmentNegotiations || []).some((item) => item.year === gameState.year)) return null;
    return GOVERNMENT_NEGOTIATIONS.find((negotiation) =>
      negotiation.year.includes(gameState.year) &&
      negotiation.condition(gameState)
    ) || null;
  }

  function applyGovernmentNegotiation(gameState, negotiationId, choiceId) {
    if (!gameState || !["game", "year-summary"].includes(gameState.phase)) {
      return { ok: false, error: "현재 진행 단계에서는 협상할 수 없습니다." };
    }
    if (gameState.phase === "game" && (
      Object.keys(gameState.completed).length < 3 ||
      gameState.currentOutcome ||
      gameState.pendingYearEvents?.length
    )) return { ok: false, error: "세 분야 대응과 현재 결과 확인을 마친 뒤 협상할 수 있습니다." };
    if (gameState.currentNegotiationResult) return { ok: false, error: "협상 결과를 확인한 뒤 계속해 주세요." };
    if ((gameState.governmentNegotiations || []).some((item) => item.year === gameState.year)) {
      return { ok: false, error: "올해 협상은 이미 완료했습니다." };
    }
    const availableNegotiation = getGovernmentNegotiation(gameState);
    if (!availableNegotiation || availableNegotiation.id !== negotiationId) {
      return { ok: false, error: "현재 조건에서 가능한 협상이 없습니다." };
    }
    const negotiation = availableNegotiation;
    const choice = negotiation?.choices.find((item) => item.id === choiceId);
    if (!negotiation || !choice) return { ok: false, error: "유효한 협상 선택이 없습니다." };
    if (choice.cost > gameState.yearRemaining || choice.cost > gameState.totalRemaining) {
      return { ok: false, error: "협상에 필요한 예산이 부족합니다." };
    }
    const requiredEffort = choice.effort + (
      gameState.phase === "game" ? getReservedAdminCapacity(gameState) : 0
    );
    if (requiredEffort > gameState.administrativeRemaining) {
      return { ok: false, error: "협상에 필요한 행정 여력이 부족합니다." };
    }

    let nextState = applyEffectMap(gameState, Object.fromEntries(
      Object.entries(choice.effects).map(([key, value]) => [key, value])
    ));
    nextState = applyStakeholderDeltas(nextState, choice.stakeholder);
    const metricChanges = getMetricDeltas(gameState, nextState);
    const stakeholderChanges = Object.fromEntries(Object.entries(choice.stakeholder).map(([id]) => [
      id,
      nextState.stakeholders[id] - gameState.stakeholders[id]
    ]).filter(([, delta]) => delta !== 0));
    const record = {
      year: gameState.year,
      negotiationId,
      title: negotiation.title,
      choiceId,
      choiceTitle: choice.title,
      cost: choice.cost,
      effort: choice.effort
    };
    return {
      ok: true,
      state: {
        ...nextState,
        totalRemaining: nextState.totalRemaining - choice.cost,
        yearRemaining: nextState.yearRemaining - choice.cost,
        administrativeRemaining: nextState.administrativeRemaining - choice.effort,
        governmentNegotiations: [...(nextState.governmentNegotiations || []), record],
        currentNegotiation: null,
        currentNegotiationResult: {
          ...record,
          metricChanges,
          stakeholderChanges,
          effects: choice.effects
        }
      },
      choice,
      negotiation
    };
  }

  function getCountryEnding(gameState) {
    const values = SECTORS.map((sector) => gameState.metrics[sector.id]);
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    const sectorChanges = SECTORS.map((sector) => ({
      ...sector,
      delta: gameState.metrics[sector.id] - gameState.initialMetrics[sector.id]
    }));
    const strongest = [...sectorChanges].sort((a, b) => b.delta - a.delta)[0];
    const weakest = [...sectorChanges].sort((a, b) => a.delta - b.delta)[0];
    const spread = Math.max(...values) - Math.min(...values);
    const stakeholderValues = Object.values(gameState.stakeholders);
    const lowestStakeholder = Math.min(...stakeholderValues);
    const stakeholderSpread = Math.max(...stakeholderValues) - lowestStakeholder;
    const hadCrisis = gameState.annualEvents.some((event) => event.kind === "shock" || event.id === "flood-warning");
    const allFieldsStable = values.every((value) => value >= 42);
    let id;

    if (average >= 48 && allFieldsStable && gameState.supportMetrics.publicTrust >= 52 &&
      gameState.supportMetrics.localCapacity >= 55 && gameState.projectFailures.length <= 1) {
      id = "lumeria-miracle";
    } else if (gameState.metrics.economy >= 54 && gameState.metrics.climate < 45) {
      id = "growth-shadows";
    } else if (gameState.metrics.climate >= 48 && gameState.supportMetrics.localCapacity >= 50 &&
      gameState.supportMetrics.externalDependence <= 48) {
      id = "green-future";
    } else if (gameState.supportMetrics.internationalCooperation >= 53 &&
      gameState.stakeholders.localGovernment >= 45) {
      id = "new-partner";
    } else if (gameState.supportMetrics.localCapacity >= 65 &&
      gameState.supportMetrics.externalDependence <= 32 && getFutureMaintenance(gameState) <= 2) {
      id = "beautiful-farewell";
    } else if (gameState.supportMetrics.externalDependence >= 62 ||
      (gameState.supportMetrics.localCapacity < 30 && average >= 42)) {
      id = "endless-aid";
    } else if (gameState.supportMetrics.inclusion < 28 || lowestStakeholder < 28) {
      id = "forgotten-voices";
    } else if (hadCrisis && gameState.supportMetrics.localCapacity >= 40 &&
      average >= 42 && gameState.projectFailures.length <= 4) {
      id = "hope-in-crisis";
    } else if (average < 40 || gameState.projectFailures.length >= 5) {
      id = "stalled-development";
    } else if (spread >= 36 || (stakeholderSpread >= 52 && lowestStakeholder < 42)) {
      id = "two-lumerias";
    } else if (gameState.supportMetrics.localCapacity >= 48 && spread <= 28) {
      id = "renewed-hope";
    } else if (gameState.supportMetrics.publicTrust < 38 || gameState.supportMetrics.localCapacity < 38 ||
      gameState.projectFailures.length >= 3 || getFutureMaintenance(gameState) >= 12) {
      id = "unfinished-promise";
    } else {
      id = "unfinished-promise";
    }

    return {
      ...COUNTRY_ENDINGS.find((ending) => ending.id === id),
      story: `${COUNTRY_ENDINGS.find((ending) => ending.id === id).story} ${strongest.delta > 0
        ? `${strongest.name}은 초기보다 ${strongest.delta} 개선됐습니다.`
        : "초기보다 개선된 분야가 아직 없습니다."} ${weakest.delta < 0
          ? `${weakest.name}은 ${Math.abs(weakest.delta)} 하락해 후속 과제로 남았습니다.`
          : "초기보다 하락한 분야는 없지만 서비스의 지속 가능성을 더 확인해야 합니다."}`,
      average: Math.round(average),
      spread,
      evidence: [
        `6개 분야 평균 ${Math.round(average)}`,
        `현지 운영 역량 ${gameState.supportMetrics.localCapacity}`,
        `공공 신뢰 ${gameState.supportMetrics.publicTrust}`,
        `국제협력 기반 ${gameState.supportMetrics.internationalCooperation}`
      ]
    };
  }

  function getRunAchievements(gameState) {
    const narrative = getProjectNarrative(gameState);
    return ACHIEVEMENTS.filter((achievement) => achievement.test(gameState, narrative));
  }

  function getEmptyCollection() {
    return { version: 1, completedRuns: 0, achievements: [], endings: [], strategyTypes: [] };
  }

  function loadCollection() {
    try {
      if (!globalThis.localStorage) {
        collectionError = "이 브라우저에서는 도감 저장소를 사용할 수 없습니다. 현재 탭에서만 기록됩니다.";
        return getEmptyCollection();
      }
      const saved = globalThis.localStorage.getItem(COLLECTION_STORAGE_KEY);
      if (!saved) return getEmptyCollection();
      const parsed = JSON.parse(saved);
      const valid = parsed?.version === 1 && Number.isInteger(parsed.completedRuns) &&
        Array.isArray(parsed.achievements) && Array.isArray(parsed.endings) && Array.isArray(parsed.strategyTypes);
      if (!valid) throw new Error("도감 데이터 형식이 올바르지 않습니다.");
      return {
        version: 1,
        completedRuns: Math.max(0, parsed.completedRuns),
        achievements: parsed.achievements.filter((id) => ACHIEVEMENTS.some((item) => item.id === id)),
        endings: parsed.endings.filter((id) => COUNTRY_ENDINGS.some((item) => item.id === id)),
        strategyTypes: parsed.strategyTypes.filter((id) => Object.hasOwn(TYPE_PROFILES, id))
      };
    } catch (error) {
      collectionError = `도감을 불러오지 못했습니다: ${error.message}`;
      return getEmptyCollection();
    }
  }

  function saveCollection(nextCollection) {
    try {
      if (!globalThis.localStorage) throw new Error("이 브라우저에서는 localStorage를 사용할 수 없습니다.");
      globalThis.localStorage.setItem(COLLECTION_STORAGE_KEY, JSON.stringify(nextCollection));
      collectionError = "";
      collection = nextCollection;
      return { ok: true };
    } catch (error) {
      collectionError = `도감 기록을 저장하지 못했습니다: ${error.message}`;
      return { ok: false, error: collectionError };
    }
  }

  function recordCompletedRun(gameState) {
    const earned = getRunAchievements(gameState);
    const ending = getCountryEnding(gameState);
    const strategyType = getStrategyType(gameState);
    lastRunUnlocks = earned.filter((achievement) => !collection.achievements.includes(achievement.id));
    const nextCollection = {
      version: 1,
      completedRuns: collection.completedRuns + 1,
      achievements: [...new Set([...collection.achievements, ...earned.map((item) => item.id)])],
      endings: [...new Set([...collection.endings, ending.id])],
      strategyTypes: [...new Set([...collection.strategyTypes, strategyType.code])]
    };
    const result = saveCollection(nextCollection);
    return { ...result, earned, ending, strategyType };
  }

  function createInitialState(seed = Date.now() >>> 0) {
    return {
      phase: "game",
      year: 1,
      totalBudget: TOTAL_BUDGET,
      totalRemaining: TOTAL_BUDGET,
      yearAllocation: Math.min(ANNUAL_BUDGET, TOTAL_BUDGET),
      yearRemaining: Math.min(ANNUAL_BUDGET, TOTAL_BUDGET),
      metrics: Object.fromEntries(SECTORS.map((sector) => [sector.id, sector.initial])),
      initialMetrics: Object.fromEntries(SECTORS.map((sector) => [sector.id, sector.initial])),
      supportMetrics: { ...SUPPORT_METRICS },
      initialSupportMetrics: { ...SUPPORT_METRICS },
      stakeholders: Object.fromEntries(STAKEHOLDERS.map((group) => [group.id, group.initial])),
      initialStakeholders: Object.fromEntries(STAKEHOLDERS.map((group) => [group.id, group.initial])),
      administrativeCapacity: ADMIN_CAPACITY,
      administrativeRemaining: ADMIN_CAPACITY,
      pricePressure: 0,
      randomSeed: seed >>> 0,
      yearConditions: { shock: null, shockLabel: "", administrativePenalty: 0 },
      yearForces: [],
      pendingYearEvents: [],
      annualEvents: [],
      newsFeed: [],
      residentStories: Object.fromEntries(RESIDENTS.map((resident) => [resident.id, []])),
      annualMaintenanceDue: 0,
      maintenancePaid: 0,
      maintenanceFailures: [],
      operationCommitments: [],
      projectFailures: [],
      completed: {},
      history: [],
      pendingEffects: [],
      yearStartMetrics: Object.fromEntries(SECTORS.map((sector) => [sector.id, sector.initial])),
      yearStartBudget: Math.min(ANNUAL_BUDGET, TOTAL_BUDGET),
      currentOutcome: null,
      pendingYearEvents: [],
      currentNegotiationResult: null,
      yearOutcomes: [],
      lastCarryover: [],
      governmentNegotiations: [],
      currentNegotiation: null
    };
  }

  function getYearEvents(year) {
    return EVENTS.filter((event) => event.year === year);
  }

  function getEvent(year, sectorId) {
    return EVENTS.find((event) => event.year === year && event.sector === sectorId);
  }

  function getSelectedChoice(gameState, event) {
    const record = gameState.completed[event.sector];
    return record ? event.choices.find((choice) => choice.id === record.choiceId) : null;
  }

  function getChoiceCost(gameState, choice) {
    return choice.cost === 0 ? 0 : Math.ceil(choice.cost * (1 + gameState.pricePressure));
  }

  function getReservedAdminCapacity(gameState) {
    return Math.max(0, SECTORS.length - Object.keys(gameState.completed).length - 1);
  }

  function getStakeholderDeltas(gameState, event, choice) {
    const deltas = Object.fromEntries(STAKEHOLDERS.map((group) => [group.id, 0]));
    const targets = TARGET_GROUPS[event.sector];
    if (choice.approach === "evidence") {
      deltas[targets[0]] -= 1;
      deltas.localGovernment += 2;
      deltas.vulnerable += 1;
    } else if (choice.approach === "infrastructure") {
      targets.forEach((group) => { deltas[group] += 1; });
      deltas.localGovernment += 1;
      deltas.localBusinesses += 1;
      deltas.vulnerable -= 1;
    } else {
      targets.forEach((group) => { deltas[group] += 2; });
      deltas.vulnerable += 1;
      deltas.environmentCivilSociety += 1;
      deltas.localGovernment += 1;
    }

    if (choice.approach === "infrastructure" && event.sector === "economy") {
      deltas.ruralFarmers -= 2;
      deltas.environmentCivilSociety -= 3;
      deltas.vulnerable -= 1;
    }
    if (choice.approach === "infrastructure" && event.sector === "agriculture") {
      deltas.environmentCivilSociety -= 2;
      if (gameState.yearConditions.shock === "drought") deltas.ruralFarmers -= 2;
    }
    if (choice.approach === "infrastructure" && event.sector === "water" && /중심/.test(event.region)) {
      deltas.ruralFarmers -= 2;
      deltas.vulnerable -= 1;
    }
    if (choice.approach === "infrastructure" && event.sector === "climate") {
      deltas.ruralFarmers -= 1;
    }
    if (choice.approach === "partnership" && gameState.supportMetrics.inclusion < 30) {
      deltas.vulnerable -= 1;
    }
    return deltas;
  }

  function getRiskAssessment(gameState, event, choice) {
    let chance = choice.approach === "evidence" ? 0.08 : choice.approach === "infrastructure" ? 0.21 : 0.14;
    const factors = [];
    const targetSupport = TARGET_GROUPS[event.sector].reduce(
      (total, id) => total + gameState.stakeholders[id], 0
    ) / TARGET_GROUPS[event.sector].length;
    const localGovernment = gameState.stakeholders.localGovernment;
    const previousEvidence = gameState.history.some(
      (item) => item.sector === event.sector && item.approach === "evidence"
    );

    if (gameState.supportMetrics.localCapacity < 35) {
      chance += 0.05;
      factors.push("현지 운영 역량이 낮음");
    } else if (gameState.supportMetrics.localCapacity >= 60) {
      chance -= 0.04;
    }
    if (targetSupport < 35) {
      chance += 0.06;
      factors.push("대상 집단의 지지가 낮음");
    } else if (targetSupport >= 60) {
      chance -= 0.04;
    }
    if (localGovernment < 35) {
      chance += 0.05;
      factors.push("현지 정부 협력이 불안정함");
    } else if (localGovernment >= 60) {
      chance -= 0.03;
    }
    if (previousEvidence) {
      chance -= 0.04;
      factors.push("이전 조사로 불확실성을 일부 줄임");
    } else if (choice.approach === "infrastructure") {
      chance += 0.04;
      factors.push("수요·운영 확인 없이 시설을 확대함");
    }
    if (gameState.yearConditions.shock === "drought" && ["water", "agriculture", "climate"].includes(event.sector)) {
      chance += 0.08;
      factors.push("가뭄 충격이 진행 중임");
    }
    if (gameState.pricePressure >= 0.16 && choice.cost > 0) {
      chance += 0.04;
      factors.push("누적 물가 상승으로 비용 압박이 큼");
    }
    if (choice.approach === "infrastructure" && gameState.maintenanceFailures.length) {
      chance += 0.03;
      factors.push("기존 시설 유지관리 공백이 남아 있음");
    }
    chance = Math.max(0.03, Math.min(0.38, chance));
    return {
      chance,
      percent: Math.round(chance * 100),
      level: chance < 0.12 ? "낮음" : chance < 0.23 ? "보통" : "높음",
      factors
    };
  }

  function getProjectedEffects(gameState, event, choice) {
    let repeatCount = 0;
    for (let year = gameState.year - 1; year > 0; year -= 1) {
      if (!gameState.history.some((item) => item.year === year && item.sector === event.sector)) break;
      repeatCount += 1;
    }
    const diminishingFactor = Math.max(0.6, 1 - repeatCount * 0.1);
    const effects = {};
    const addEffect = (key, delta) => {
      effects[key] = (effects[key] || 0) + delta;
    };
    const effectivePower = Math.max(0, Math.round(choice.power * diminishingFactor));
    addEffect(event.sector, effectivePower);
    const crossFactor = choice.approach === "infrastructure" ? 1 : choice.approach === "partnership" ? 0.8 : 0.5;
    Object.entries(SECTOR_LINKS[event.sector]).forEach(([target, weight]) => {
      const amount = Math.round(effectivePower * weight * crossFactor);
      if (amount) addEffect(target, amount);
    });

    if (choice.approach === "evidence") {
      addEffect("localCapacity", repeatCount < 2 ? 1 : 0);
    } else if (choice.approach === "infrastructure") {
      addEffect("localCapacity", -2);
      addEffect("inclusion", -2);
      addEffect("externalDependence", 3);
      if (event.sector === "water" && gameState.metrics.climate < 55) addEffect("climate", -1);
      if (event.sector === "agriculture" && (gameState.metrics.water < 55 || gameState.metrics.climate < 45)) {
        addEffect("water", -2);
        addEffect("climate", -1);
      }
      if (event.sector === "economy" && gameState.stakeholders.environmentCivilSociety < 55) {
        addEffect("climate", -2);
        addEffect("inclusion", -1);
      }
      if (event.sector === "climate" && gameState.supportMetrics.inclusion < 45) {
        addEffect("agriculture", -1);
      }
    } else {
      addEffect("localCapacity", Math.max(1, Math.round(3 * diminishingFactor)));
      addEffect("inclusion", Math.max(1, Math.round(2 * diminishingFactor)));
      addEffect("externalDependence", Math.min(-1, Math.round(-2 * diminishingFactor)));
      addEffect("internationalCooperation", 1);
    }

    const previousYearDecision = [...gameState.history].reverse().find(
      (item) => item.year === gameState.year - 1 && item.sector === event.sector
    );
    const synergy = Boolean(previousYearDecision && previousYearDecision.approach !== choice.approach);
    if (synergy) addEffect(event.sector, 1);
    return { effects, synergy, repeatCount, diminishingFactor };
  }

  function applyEffectMap(gameState, effects) {
    const metrics = { ...gameState.metrics };
    const supportMetrics = { ...gameState.supportMetrics };
    Object.entries(effects).forEach(([key, delta]) => {
      if (Object.hasOwn(metrics, key)) metrics[key] = clamp(metrics[key] + delta);
      else if (Object.hasOwn(supportMetrics, key)) supportMetrics[key] = clamp(supportMetrics[key] + delta);
    });
    return { ...gameState, metrics, supportMetrics };
  }

  function applyStakeholderDeltas(gameState, deltas) {
    const stakeholders = { ...gameState.stakeholders };
    Object.entries(deltas).forEach(([id, delta]) => {
      stakeholders[id] = clamp(stakeholders[id] + delta);
    });
    const weightedTotal = STAKEHOLDERS.reduce(
      (total, group) => total + stakeholders[group.id] * group.weight, 0
    );
    const totalWeight = STAKEHOLDERS.reduce((total, group) => total + group.weight, 0);
    return {
      ...gameState,
      stakeholders,
      supportMetrics: {
        ...gameState.supportMetrics,
        publicTrust: clamp(Math.round(weightedTotal / totalWeight))
      }
    };
  }

  function getMetricDeltas(beforeState, afterState) {
    const deltas = {};
    for (const [key, value] of Object.entries(afterState.metrics)) {
      const delta = value - beforeState.metrics[key];
      if (delta) deltas[key] = delta;
    }
    for (const [key, value] of Object.entries(afterState.supportMetrics)) {
      const delta = value - beforeState.supportMetrics[key];
      if (delta) deltas[key] = delta;
    }
    return deltas;
  }

  function getStakeholderReasons(approach, sectorId, deltas) {
    const targets = TARGET_GROUPS[sectorId];
    return Object.fromEntries(Object.entries(deltas).filter(([, delta]) => delta !== 0).map(([id, delta]) => {
      let reason;
      if (approach === "evidence") {
        reason = targets.includes(id) && delta < 0
          ? "조사와 확인에 시간이 들어 즉시 서비스가 늘지 않았습니다."
          : "현황 자료를 확인해 행정 계획과 지원 우선순위를 조정했습니다.";
      } else if (approach === "infrastructure") {
        reason = delta < 0
          ? "시설 확충에 따른 접근 격차·환경·운영 부담이 반영됐습니다."
          : "시설과 서비스 접근 확대에 대한 반응이 반영됐습니다.";
      } else {
        reason = delta < 0
          ? "협의 과정에서 참여 범위와 우선순위에 대한 우려가 남았습니다."
          : "공동 계획과 운영 참여에 대한 반응이 반영됐습니다.";
      }
      return [id, reason];
    }));
  }

  function nextRandom(seed) {
    const nextSeed = (Math.imul(seed >>> 0, 1664525) + 1013904223) >>> 0;
    return { seed: nextSeed, value: nextSeed / 0x100000000 };
  }

  function applyChoice(gameState, sectorId, choiceId) {
    if (!gameState || gameState.phase !== "game") return { ok: false, error: "진행 중인 연도가 없습니다." };
    if (gameState.currentOutcome) return { ok: false, error: "먼저 현재 결정의 결과를 확인해 주세요." };
    if (gameState.pendingYearEvents?.length) return { ok: false, error: "올해의 주요 사건을 확인한 뒤 정책을 선택해 주세요." };
    if (gameState.completed[sectorId]) return { ok: false, error: "이 분야는 이미 올해 대응했습니다." };

    const event = getEvent(gameState.year, sectorId);
    const choice = event?.choices.find((item) => item.id === choiceId);
    if (!event || !choice) return { ok: false, error: "현재 선택할 수 없는 사건입니다." };
    const cost = getChoiceCost(gameState, choice);
    if (cost > gameState.yearRemaining) return { ok: false, error: "올해 남은 가용 예산보다 선택 비용이 큽니다." };
    if (cost > gameState.totalRemaining) return { ok: false, error: "전체 잔여 예산이 부족합니다." };
    if (choice.effort + getReservedAdminCapacity(gameState) > gameState.administrativeRemaining) {
      return { ok: false, error: "모든 분야의 최소 대응 여력을 남겨야 합니다. 다른 분야의 선택을 먼저 조정해 주세요." };
    }

    const projected = getProjectedEffects(gameState, event, choice);
    const riskAssessment = getRiskAssessment(gameState, event, choice);
    const random = nextRandom(gameState.randomSeed);
    const outcomeStatus = random.value < riskAssessment.chance * 0.22
      ? "failed"
      : random.value < riskAssessment.chance
        ? "partial"
        : "success";
    const effectScale = outcomeStatus === "success" ? 1 : outcomeStatus === "partial" ? 0.55 : 0.15;
    const actualEffects = Object.fromEntries(Object.entries(projected.effects).map(([key, delta]) => [
      key,
      delta > 0 ? Math.round(delta * effectScale) : delta
    ]));
    if (outcomeStatus === "failed") {
      actualEffects[sectorId] = (actualEffects[sectorId] || 0) - 2;
      actualEffects.localCapacity = (actualEffects.localCapacity || 0) - 1;
    }

    const delayedEffects = {};
    const baseDelayed = choice.approach === "infrastructure" ? 1 : choice.approach === "partnership" ? 2 : 0;
    if (outcomeStatus === "failed") delayedEffects[sectorId] = -1;
    else if (baseDelayed) delayedEffects[sectorId] = Math.round(baseDelayed * projected.diminishingFactor * effectScale);
    Object.entries(SECTOR_LINKS[sectorId]).forEach(([target, weight]) => {
      const delta = Math.round(choice.power * projected.diminishingFactor * weight * 0.35 * effectScale);
      if (delta) delayedEffects[target] = (delayedEffects[target] || 0) + delta;
    });
    if (choice.approach === "infrastructure" && sectorId === "economy" && actualEffects.climate < 0) {
      delayedEffects.climate = (delayedEffects.climate || 0) - 1;
    }
    if (choice.approach === "infrastructure" && sectorId === "agriculture" && actualEffects.water < 0) {
      delayedEffects.water = (delayedEffects.water || 0) - 1;
    }

    const stakeholdersDeltas = getStakeholderDeltas(gameState, event, choice);
    const actualStakeholderDeltas = Object.fromEntries(Object.entries(stakeholdersDeltas).map(([id, delta]) => [
      id,
      delta > 0 ? Math.round(delta * effectScale * projected.diminishingFactor) : delta
    ]));
    if (outcomeStatus === "failed") {
      const target = TARGET_GROUPS[sectorId][0];
      actualStakeholderDeltas[target] -= 2;
      actualStakeholderDeltas.localGovernment -= 1;
    } else if (outcomeStatus === "partial") {
      actualStakeholderDeltas[TARGET_GROUPS[sectorId][0]] -= 1;
    }

    const effectState = applyEffectMap(gameState, actualEffects);
    let nextState = applyStakeholderDeltas(effectState, actualStakeholderDeltas);
    const metricChanges = getMetricDeltas(gameState, nextState);
    const realizedStakeholderChanges = Object.fromEntries(STAKEHOLDERS.map((group) => [
      group.id,
      nextState.stakeholders[group.id] - gameState.stakeholders[group.id]
    ]).filter(([, delta]) => delta !== 0));
    const stakeholderReasons = getStakeholderReasons(choice.approach, sectorId, realizedStakeholderChanges);
    const maintenanceAnnualCost = choice.approach === "infrastructure" && cost > 0 && outcomeStatus !== "failed"
      ? Math.max(1, Math.ceil(cost * 0.1 * (outcomeStatus === "partial" ? 0.5 : 1)))
      : 0;
    const newCommitment = maintenanceAnnualCost ? {
      sector: sectorId,
      label: event.title,
      annualCost: maintenanceAnnualCost,
      startYear: gameState.year + 1,
      endYear: gameState.year + 2
    } : null;
    const failureCause = riskAssessment.factors[0] || (
      choice.approach === "infrastructure" ? "운영·유지관리 부담" : "현장 실행 여건의 불확실성"
    );
    const outcome = {
      sector: sectorId,
      eventId: event.id,
      year: gameState.year,
      beforeSector: gameState.metrics[sectorId],
      eventTitle: event.title,
      choiceId: choice.id,
      choiceTitle: choice.title,
      cost,
      effort: choice.effort,
      approach: choice.approach,
      profile: choice.profile,
      benefit: choice.benefit,
      opportunity: choice.opportunity,
      risk: choice.risk,
      effects: actualEffects,
      realizedImpact: Object.values(metricChanges).reduce((sum, delta) => sum + Math.abs(delta), 0),
      metricChanges,
      delayedEffects,
      synergy: projected.synergy,
      status: outcomeStatus,
      riskPercent: riskAssessment.percent,
      riskLevel: riskAssessment.level,
      riskFactors: riskAssessment.factors,
      failureCause: outcomeStatus === "success" ? "" : failureCause,
      stakeholderChanges: realizedStakeholderChanges,
      stakeholderReasons,
      maintenanceAnnualCost,
      residentReaction: outcomeStatus === "failed"
        ? `${STAKEHOLDERS.find((group) => group.id === TARGET_GROUPS[sectorId][0]).name}의 기대에 미치지 못해 신뢰가 떨어졌습니다.`
        : outcomeStatus === "partial"
          ? `${STAKEHOLDERS.find((group) => group.id === TARGET_GROUPS[sectorId][0]).name} 일부는 변화를 느끼지만, 약속한 서비스가 충분히 도달하지 않았습니다.`
          : choice.approach === "partnership"
            ? "참여 집단은 협의가 반영된 점을 환영하지만, 다른 집단은 자신들의 목소리도 반영되길 요구합니다."
            : choice.approach === "infrastructure"
              ? "시설 이용자는 개선을 반기지만, 비용·접근 격차를 우려하는 집단도 있습니다."
              : "자료 확인은 신뢰를 높였지만, 대상 주민은 실제 대응이 늦어지는 점을 걱정합니다."
    };

    nextState = {
      ...nextState,
      yearRemaining: gameState.yearRemaining - cost,
      totalRemaining: gameState.totalRemaining - cost,
      administrativeRemaining: gameState.administrativeRemaining - choice.effort,
      randomSeed: random.seed,
      operationCommitments: newCommitment
        ? [...gameState.operationCommitments, newCommitment]
        : gameState.operationCommitments,
      projectFailures: outcomeStatus === "failed"
        ? [...gameState.projectFailures, { year: gameState.year, sector: sectorId, eventTitle: event.title, cause: failureCause }]
        : gameState.projectFailures,
      completed: {
        ...gameState.completed,
        [sectorId]: { choiceId: choice.id, choiceTitle: choice.title, cost, status: outcomeStatus }
      },
      pendingEffects: [
        ...gameState.pendingEffects,
        ...Object.entries(delayedEffects).map(([target, delta]) => ({
          dueYear: gameState.year + 1,
          target,
          delta,
          source: event.title
        }))
      ],
      history: [
        ...gameState.history,
        {
          year: gameState.year,
          sector: sectorId,
          sectorName: SECTORS.find((item) => item.id === sectorId).name,
          eventTitle: event.title,
          choiceId: choice.id,
          choiceTitle: choice.title,
          cost,
          effort: choice.effort,
          approach: choice.approach,
          profile: choice.profile,
          benefit: choice.benefit,
          opportunity: choice.opportunity,
          risk: choice.risk,
          effects: actualEffects,
          realizedImpact: outcome.realizedImpact,
          metricChanges,
          delayedEffects,
          synergy: projected.synergy,
          status: outcomeStatus,
          riskPercent: riskAssessment.percent,
          failureCause: outcome.failureCause,
          stakeholderChanges: realizedStakeholderChanges,
          stakeholderReasons,
          maintenanceAnnualCost
        }
      ],
      currentOutcome: outcome
    };
    const news = getPolicyNews(nextState, outcome);
    outcome.news = news;
    nextState.newsFeed = [...nextState.newsFeed, news];
    return { ok: true, state: nextState };
  }

  function finishOutcome(gameState) {
    if (!gameState.currentOutcome) return { ok: false, error: "확인할 결정 결과가 없습니다." };
    const nextSector = getYearEvents(gameState.year).find(
      (event) => !gameState.completed[event.sector]
    );
    return {
      ok: true,
      state: {
        ...gameState,
        currentOutcome: null,
        selectedSector: nextSector?.sector || gameState.selectedSector
      }
    };
  }

  function getNaturalChanges(gameState) {
    const localCapacity = gameState.supportMetrics.localCapacity;
    const localGovernment = gameState.stakeholders.localGovernment;
    const climate = gameState.metrics.climate;
    const environmentSupport = gameState.stakeholders.environmentCivilSociety;
    return {
      water: climate < 30 ? -2 : localCapacity >= 55 && climate >= 50 ? 0 : -1,
      education: localCapacity >= 50 ? 1 : localCapacity < 25 ? -1 : 0,
      health: localCapacity >= 60 ? 0 : -1,
      agriculture: climate < 30 ? -2 : climate < 50 ? -1 : 0,
      economy: localGovernment >= 55 ? 1 : localGovernment < 30 ? -1 : 0,
      climate: environmentSupport >= 60 && localGovernment >= 45 ? 0 : -1,
      localCapacity: localGovernment >= 65 ? 1 : localGovernment < 30 ? -1 : 0
    };
  }

  function applyAnnualShock(gameState) {
    const random = nextRandom(gameState.randomSeed);
    let nextState = { ...gameState, randomSeed: random.seed };
    let shock = null;
    let shockLabel = "";
    let administrativePenalty = 0;
    const effects = {};
    const stakeholderChanges = Object.fromEntries(STAKEHOLDERS.map((group) => [group.id, 0]));

    if (random.value < 0.12) {
      shock = "drought";
      shockLabel = "가뭄 충격";
      const climateBuffer = gameState.metrics.climate >= 55 ? 2 : gameState.metrics.climate >= 45 ? 1 : 0;
      effects.climate = -Math.max(1, 3 - climateBuffer);
      effects.agriculture = -Math.max(1, 2 - Math.floor(climateBuffer / 2));
      effects.water = gameState.metrics.climate >= 55 ? 0 : -1;
      stakeholderChanges.ruralFarmers = -2;
      stakeholderChanges.vulnerable = -1;
    } else if (random.value < 0.22) {
      shock = "inflation";
      shockLabel = "물가 상승";
      effects.economy = -1;
      stakeholderChanges.vulnerable = -2;
      stakeholderChanges.localBusinesses = -2;
      nextState.pricePressure = Math.min(0.35, gameState.pricePressure + 0.08);
    } else if (random.value < 0.29) {
      shock = "administrativeDelay";
      shockLabel = "행정 지연";
      administrativePenalty = 2;
      stakeholderChanges.localGovernment = -2;
      effects.health = -1;
    } else if (random.value < 0.35) {
      shock = "goodHarvest";
      shockLabel = "풍작과 지역 회복";
      effects.agriculture = 2;
      effects.economy = 1;
      stakeholderChanges.ruralFarmers = 1;
      stakeholderChanges.vulnerable = 1;
    }

    nextState = applyEffectMap(nextState, effects);
    nextState = applyStakeholderDeltas(nextState, stakeholderChanges);
    return {
      state: {
        ...nextState,
        yearConditions: { shock, shockLabel, administrativePenalty }
      },
      shock,
      shockLabel,
      administrativePenalty,
      effects,
      stakeholderChanges
    };
  }

  function settleOperations(gameState, nextYear) {
    const due = gameState.operationCommitments.filter(
      (item) => item.startYear <= nextYear && item.endYear >= nextYear
    );
    const annualMaintenanceDue = due.reduce(
      (total, item) => total + Math.ceil(item.annualCost * (1 + gameState.pricePressure)), 0
    );
    const annualLimit = Math.min(ANNUAL_BUDGET, gameState.totalRemaining);
    const maintenancePaid = Math.min(annualMaintenanceDue, annualLimit, gameState.totalRemaining);
    let unpaidBudget = maintenancePaid;
    const unpaidBySector = {};
    due.forEach((item) => {
      const invoice = Math.ceil(item.annualCost * (1 + gameState.pricePressure));
      const paid = Math.min(invoice, unpaidBudget);
      unpaidBudget -= paid;
      if (paid < invoice) unpaidBySector[item.sector] = (unpaidBySector[item.sector] || 0) + invoice - paid;
    });

    const failures = Object.entries(unpaidBySector).map(([sector, shortfall]) => ({
      sector,
      shortfall,
      label: SECTORS.find((item) => item.id === sector).name
    }));
    let nextState = {
      ...gameState,
      totalRemaining: gameState.totalRemaining - maintenancePaid,
      annualMaintenanceDue,
      maintenancePaid,
      maintenanceFailures: failures
    };
    if (failures.length) {
      const effects = { localCapacity: -1 * failures.length };
      const stakeholderDeltas = Object.fromEntries(STAKEHOLDERS.map((group) => [group.id, 0]));
      stakeholderDeltas.localGovernment = -1 * failures.length;
      failures.forEach(({ sector, shortfall }) => {
        effects[sector] = (effects[sector] || 0) - Math.min(5, 2 + shortfall);
        stakeholderDeltas[TARGET_GROUPS[sector][0]] -= 1;
      });
      nextState = applyEffectMap(nextState, effects);
      nextState = applyStakeholderDeltas(nextState, stakeholderDeltas);
    }
    return {
      state: {
        ...nextState,
        yearAllocation: Math.max(0, annualLimit - maintenancePaid),
        yearRemaining: Math.max(0, annualLimit - maintenancePaid),
        yearStartBudget: Math.max(0, annualLimit - maintenancePaid),
        administrativeCapacity: Math.max(6, ADMIN_CAPACITY - gameState.yearConditions.administrativePenalty),
        administrativeRemaining: Math.max(6, ADMIN_CAPACITY - gameState.yearConditions.administrativePenalty)
      },
      due,
      failures,
      annualMaintenanceDue,
      maintenancePaid
    };
  }

  function getFutureMaintenance(gameState) {
    return gameState.operationCommitments.reduce((total, item) => {
      const remainingYears = Math.max(0, item.endYear - Math.max(item.startYear, 6) + 1);
      return total + item.annualCost * remainingYears;
    }, 0);
  }

  function getChanges(before, after) {
    return Object.entries(after).map(([key, value]) => ({
      key,
      before: before[key],
      after: value,
      delta: value - before[key]
    })).filter((item) => item.delta !== 0);
  }

  function getYearSummary(gameState) {
    const yearHistory = gameState.history.filter((item) => item.year === gameState.year);
    const changes = getChanges(gameState.yearStartMetrics, gameState.metrics);
    const best = changes.filter((item) => item.delta > 0).sort((a, b) => b.delta - a.delta)[0];
    const concern = changes.filter((item) => item.delta < 0).sort((a, b) => a.delta - b.delta)[0];
    return {
      year: gameState.year,
      stage: STAGES[gameState.year - 1],
      description: YEAR_SUMMARIES[gameState.year - 1],
      spent: gameState.yearStartBudget - gameState.yearRemaining + gameState.maintenancePaid,
      maintenancePaid: gameState.maintenancePaid,
      maintenanceFailures: gameState.maintenanceFailures,
      annualMaintenanceDue: gameState.annualMaintenanceDue,
      expiredAllocation: gameState.yearRemaining,
      changes,
      best: best ? `${SECTORS.find((item) => item.id === best.key)?.name || "현지 기반"} ${best.delta > 0 ? "+" : ""}${best.delta}` : "큰 지표 변화 없음",
      concern: concern ? `${SECTORS.find((item) => item.id === concern.key)?.name || "현지 기반"} ${concern.delta}` : "주요 지표 하락 없음",
      decisions: yearHistory.map((item) => ({ sector: item.sectorName, title: item.choiceTitle, cost: item.cost })),
      annualEvents: gameState.annualEvents.filter((item) => item.year === gameState.year)
    };
  }

  function advanceYear(gameState) {
    if (!gameState || gameState.phase !== "game") return { ok: false, error: "진행 중인 연도가 없습니다." };
    if (gameState.currentOutcome) return { ok: false, error: "현재 결정의 결과를 먼저 확인해 주세요." };
    if (Object.keys(gameState.completed).length !== SECTORS.length) {
      return { ok: false, error: "여섯 분야의 대응을 모두 마쳐야 다음 단계로 이동할 수 있습니다." };
    }
    const summary = getYearSummary(gameState);
    const yearlyState = {
      ...gameState,
      phase: "year-summary",
      yearOutcomes: [...gameState.yearOutcomes, summary],
      residentStories: updateResidentStories(gameState)
    };
    return { ok: true, state: yearlyState };
  }

  function continueAfterSummary(gameState) {
    if (gameState.phase !== "year-summary") return { ok: false, error: "연간 요약 화면이 아닙니다." };
    if (gameState.currentNegotiationResult) return { ok: false, error: "협상 결과를 확인한 뒤 다음 연도로 이동해 주세요." };
    if (gameState.year >= 5) return { ok: true, state: { ...gameState, phase: "report" } };
    const nextYear = gameState.year + 1;
    const due = gameState.pendingEffects.filter((item) => item.dueYear <= nextYear);
    const pending = gameState.pendingEffects.filter((item) => item.dueYear > nextYear);
    const effects = {};
    due.forEach((item) => { effects[item.target] = (effects[item.target] || 0) + item.delta; });
    let nextState = applyEffectMap(gameState, effects);
    const naturalChanges = getNaturalChanges(nextState);
    nextState = applyEffectMap(nextState, naturalChanges);
    const preShockState = nextState;
    const shockResult = applyAnnualShock(nextState);
    nextState = shockResult.state;
    nextState = { ...nextState, year: nextYear };
    let specialEvent = null;
    const annualEvents = [...nextState.annualEvents];
    const yearEvents = [];
    if (shockResult.shock) {
      const event = {
        id: `shock-${nextYear}-${shockResult.shock}`,
        name: shockResult.shockLabel,
        year: nextYear,
        kind: "shock",
        headline: `${shockResult.shockLabel}: 서비스와 생계에 파급`,
        body: "외부 여건 변화가 지표와 이해관계자 평가에 반영됐습니다. 피해 규모는 현재의 국가 여건과 선택 기록에 따라 달라집니다.",
        effects: shockResult.effects,
        stakeholderChanges: shockResult.stakeholderChanges,
        comments: getEventComments(preShockState, shockResult.state)
      };
      annualEvents.push(event);
      yearEvents.push(event);
      nextState = { ...nextState, annualEvents, newsFeed: [...nextState.newsFeed, event] };
    }
    const rareResult = getEligibleRareEvent(nextState);
    nextState = rareResult.state;
    if (rareResult.event) {
      specialEvent = rareResult.event;
      annualEvents.push(specialEvent);
      yearEvents.push(specialEvent);
      nextState = { ...nextState, annualEvents, newsFeed: [...nextState.newsFeed, specialEvent] };
    }
    const operations = settleOperations(nextState, nextYear);
    nextState = operations.state;
    const combinedForces = { ...naturalChanges };
    Object.entries(shockResult.effects).forEach(([target, delta]) => {
      combinedForces[target] = (combinedForces[target] || 0) + delta;
    });
    if (specialEvent) {
      Object.entries(specialEvent.effects).forEach(([target, delta]) => {
        combinedForces[target] = (combinedForces[target] || 0) + delta;
      });
    }
    const yearForces = Object.entries(combinedForces)
      .filter(([, delta]) => delta !== 0)
      .map(([target, delta]) => ({ target, delta }));
    STAKEHOLDERS.forEach((group) => {
      const delta = shockResult.stakeholderChanges[group.id];
      if (delta) yearForces.push({ target: group.name, delta, cause: "외부 여건" });
    });
    if (operations.failures.length) {
      operations.failures.forEach((failure) => {
        yearForces.push({ target: failure.label, delta: -failure.shortfall, cause: "유지관리 미납" });
      });
    }
    return {
      ok: true,
      state: {
        ...nextState,
        phase: "game",
        year: nextYear,
        yearStartMetrics: { ...nextState.metrics },
        completed: {},
        pendingEffects: pending,
        currentOutcome: null,
        pendingYearEvents: yearEvents,
        lastCarryover: due,
        yearForces,
        yearConditions: {
          ...nextState.yearConditions,
          administrativePenalty: shockResult.administrativePenalty,
          specialEvent
        }
      }
    };
  }

  function getAxisCounts(gameState) {
    return PROFILE_AXES.map((axis) => {
      let first = 0;
      let second = 0;
      gameState.history.forEach((item) => {
        const letter = item.profile[PROFILE_AXES.indexOf(axis)];
        if (letter === axis.first) first += 1;
        if (letter === axis.second) second += 1;
      });
      const total = first + second;
      return {
        ...axis,
        firstCount: first,
        secondCount: second,
        total,
        firstPercent: total ? Math.round((first / total) * 100) : 50,
        secondPercent: total ? Math.round((second / total) * 100) : 50,
        tied: first === second
      };
    });
  }

  function getStrategyType(gameState) {
    const axes = getAxisCounts(gameState);
    const code = axes.map((axis) => axis.firstCount >= axis.secondCount ? axis.first : axis.second).join("");
    const profile = TYPE_PROFILES[code] || TYPE_PROFILES.HELC;
    const ties = axes.filter((axis) => axis.tied).map((axis) => axis.id);
    const balances = axes.filter((axis) => Math.abs(axis.firstPercent - axis.secondPercent) <= 10);
    return {
      code,
      ...profile,
      axes,
      tiedAxes: ties,
      balancedAxes: balances.map((axis) => axis.id)
    };
  }

  function getDevelopmentPath(gameState) {
    const values = SECTORS.map((sector) => gameState.metrics[sector.id]);
    const average = values.reduce((total, value) => total + value, 0) / values.length;
    const spread = Math.max(...values) - Math.min(...values);
    const socialAverage = ["water", "education", "health"].reduce(
      (total, id) => total + gameState.metrics[id], 0
    ) / 3;
    const lowestGroup = Math.min(...Object.values(gameState.stakeholders));
    const highestGroup = Math.max(...Object.values(gameState.stakeholders));
    const groupSpread = highestGroup - lowestGroup;
    const evidence = [];
    let path;

    if (gameState.metrics.economy >= 54 && gameState.metrics.climate < 48) {
      path = "industry";
      evidence.push("경제 지수는 높지만 환경 지수가 뒤처짐");
    } else if (
      gameState.metrics.climate >= 50 &&
      gameState.supportMetrics.localCapacity >= 48 &&
      gameState.supportMetrics.externalDependence <= 45
    ) {
      path = "green";
      evidence.push("환경 지수와 현지 운영 기반이 함께 유지됨");
    } else if (socialAverage >= 54 && gameState.supportMetrics.inclusion >= 45) {
      path = "social";
      evidence.push("식수·교육·보건 서비스와 포용성이 상대적으로 높음");
    } else if (gameState.supportMetrics.externalDependence >= 48 || (
      gameState.supportMetrics.localCapacity < 30 && average >= 45
    )) {
      path = "aidDependent";
      evidence.push("외부 지원 의존도가 높거나 현지 운영 기반이 취약함");
    } else if (
      gameState.metrics.climate >= 45 &&
      gameState.metrics.agriculture >= 45 &&
      gameState.supportMetrics.localCapacity >= 40
    ) {
      path = "resilient";
      evidence.push("환경·식량 기반과 현지 대응 역량이 함께 버팀");
    } else if (spread <= 23 && average >= 40 && gameState.supportMetrics.localCapacity >= 35) {
      path = "balanced";
      evidence.push("분야 간 격차를 억제하고 기본 운영 역량을 유지함");
    } else if (spread >= 24 || (groupSpread >= 44 && lowestGroup < 38)) {
      path = "uneven";
      evidence.push(spread >= 24 ? `분야 간 지수 격차 ${spread}` : `이해관계자 평가 격차 ${groupSpread}`);
    } else if (average < 40 && gameState.projectFailures.length >= 3) {
      path = "fragile";
      evidence.push("분야 평균 지수가 낮고 실패 사업이 누적됨");
    } else {
      path = "fragile";
      evidence.push("분야별 성과가 엇갈리고 자립 기반이 충분히 형성되지 않음");
    }

    return {
      id: path,
      ...DEVELOPMENT_PATHS[path],
      evidence,
      average: Math.round(average),
      sectorSpread: spread,
      stakeholderSpread: groupSpread
    };
  }

  function getProjectNarrative(gameState) {
    const changes = SECTORS.map((sector) => ({
      ...sector,
      start: gameState.initialMetrics[sector.id],
      end: gameState.metrics[sector.id],
      delta: gameState.metrics[sector.id] - gameState.initialMetrics[sector.id]
    }));
    const strongest = [...changes].sort((a, b) => b.delta - a.delta)[0];
    const weakest = [...changes].sort((a, b) => a.delta - b.delta)[0];
    const wins = changes.filter((item) => item.delta >= 4).sort((a, b) => b.delta - a.delta);
    const gaps = changes.filter((item) => item.end < 45 || item.delta < 0).sort((a, b) => a.end - b.end);
    const totalSpent = TOTAL_BUDGET - gameState.totalRemaining;
    const futureCount = gameState.pendingEffects.length;
    const stakeholderResults = STAKEHOLDERS.map((group) => ({
      ...group,
      start: gameState.initialStakeholders[group.id],
      end: gameState.stakeholders[group.id],
      delta: gameState.stakeholders[group.id] - gameState.initialStakeholders[group.id]
    })).sort((a, b) => a.end - b.end);
    const developmentPath = getDevelopmentPath(gameState);
    const ending = getCountryEnding(gameState);
    const partialProjects = gameState.history.filter((item) => item.status === "partial").length;
    const rankedDecisions = gameState.history.map((item) => ({
      ...item,
      impact: item.realizedImpact ?? Object.values(item.effects).reduce((sum, delta) => sum + Math.abs(delta), 0)
    })).sort((a, b) => b.impact - a.impact);
    const characterOutcomes = RESIDENTS.map((resident) => ({
      ...resident,
      history: gameState.residentStories[resident.id] || [],
      latest: (gameState.residentStories[resident.id] || []).at(-1) || null
    }));
    return {
      changes,
      strongest,
      weakest,
      wins,
      gaps,
      totalSpent,
      developmentPath,
      ending,
      characterOutcomes,
      mostInfluentialDecision: rankedDecisions[0] || null,
      largestOpportunityCostDecision: [...gameState.history].sort(
        (a, b) => (b.cost + b.effort * 2) - (a.cost + a.effort * 2)
      )[0] || null,
      stakeholderResults,
      weakestStakeholders: stakeholderResults.slice(0, 3),
      strongestStakeholders: [...stakeholderResults].reverse().slice(0, 2),
      failedProjects: gameState.projectFailures,
      partialProjects,
      futureMaintenance: getFutureMaintenance(gameState),
      outlook: gameState.supportMetrics.localCapacity >= 55
        ? `현지 운영 역량은 ${gameState.supportMetrics.localCapacity}점입니다. ${developmentPath.name} 경로로 전환했지만, 사업 종료 후 연간 운영비 ${formatMoney(gameState.operationCommitments.filter((item) => item.startYear <= 6 && item.endYear >= 6).reduce((sum, item) => sum + item.annualCost, 0))}를 마련하지 못하면 시설 서비스가 약해질 수 있습니다.`
        : `현지 운영 역량은 ${gameState.supportMetrics.localCapacity}점으로 취약합니다. ${developmentPath.name} 경로이며, ${weakest.name} 분야와 현지 운영 재원을 우선 보완하지 않으면 현재 성과가 이어지기 어렵습니다.`,
      futureNote: futureCount
        ? `마지막 연도 지연 효과 ${futureCount}건과 향후 유지관리 약정 ${formatMoney(getFutureMaintenance(gameState))}이 남아 있습니다. 전망은 가상 규칙에 따른 추정입니다.`
        : `미래 유지관리 약정 ${formatMoney(getFutureMaintenance(gameState))}이 남아 있습니다. 사업 효과와 종료 후 지속 여부는 확정되지 않습니다.`
    };
  }

  function getShareText(gameState) {
    const type = getStrategyType(gameState);
    const narrative = getProjectNarrative(gameState);
    const deltas = narrative.changes.map((item) => `${item.name} ${item.delta >= 0 ? "+" : ""}${item.delta}`).join(" · ");
    return `PROJECT EARTH — ${narrative.ending.name}\n${type.code} ${type.name}: ${type.motto}\n5년 사업 지수 변화: ${deltas}\n가상의 국제개발협력 전략 시뮬레이션 결과입니다.`;
  }

  function renderHeader() {
    return `
      <header class="topbar">
        <div class="brand-lockup">
          <div class="brand-mark" aria-hidden="true">◎</div>
          <div><p class="brand-name">PROJECT EARTH</p><p class="brand-subtitle">국제개발협력 전략 시뮬레이션</p></div>
        </div>
        <div class="topbar-meta"><span class="fiction-chip">가상 시나리오</span><span class="version-chip">v${VERSION}</span><button class="theme-toggle" type="button" data-action="toggle-theme" aria-label="${themeMode === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"}">${themeMode === "dark" ? "밝은 화면" : "어두운 화면"}</button></div>
      </header>
    `;
  }

  function renderFooter() {
    return `<footer class="footer-note">루메리아의 국가, 사람, 사건, 수치와 사업 결과는 가상의 교육용 설정입니다. 실제 ODA 효과를 예측하지 않습니다.</footer>`;
  }

  function renderLanding() {
    app.innerHTML = `
      <section class="screen landing-screen">
        ${renderHeader()}
        <div class="hero">
          <div class="hero-copy">
            <p class="eyebrow">국제개발협력 전략 시뮬레이션</p>
            <h1 class="hero-title">PROJECT<br>EARTH<span>모든 선택에는 대가가 따른다.</span></h1>
            <p class="hero-lede">한 나라의 발전은 한 가지 사업만으로 이루어지지 않습니다.<br><strong>여섯 분야, 서른 번의 결정.</strong><br>당신은 무엇을 연결하고 무엇을 감수할까요?</p>
            <p class="hero-promise">당신의 선택이 누군가의 미래를 바꾼다.</p>
            <div class="hero-actions"><button class="primary-button" data-action="start-game">개발 프로젝트 시작 <span aria-hidden="true">→</span></button><button class="secondary-button" data-action="view-collection">엔딩·업적 도감</button><span class="hero-note">약 15–25분 · 5년 · 30개 핵심 사건</span></div>
          </div>
          <div class="landing-brief">
            <div class="brief-signal"><span></span> 루메리아 국가 현황 보고</div>
            <h2>루메리아<br><em>생존과 발전 사이</em></h2>
            <p>제한된 예산으로 여섯 분야를 함께 지원하고, 선택의 파급효과를 마주하세요.</p>
            <div class="brief-stats"><span><small>5년 총예산</small><strong>500억 원</strong></span><span><small>연간 집행 한도</small><strong>100억 원</strong></span></div>
            <div class="brief-watermark">LUMERIA / 교육용 시뮬레이션</div>
          </div>
        </div>
        <section class="sector-section">
          <div class="sector-heading"><div><p class="eyebrow">DEVELOPMENT PORTFOLIO</p><h2>여섯 분야를 함께 지원하세요</h2></div><span>각 분야를 매년 한 번씩 대응</span></div>
          <div class="sector-grid">
            ${SECTORS.map((sector) => `<div class="sector-card sector-active" style="--sector-color:${sector.color}"><span class="sector-icon">${sector.icon}</span><span class="sector-name">${sector.name}</span><span class="sector-status">5년 연계 시나리오</span></div>`).join("")}
          </div>
        </section>
            <section class="oda-intro" aria-labelledby="oda-intro-title">
              <div>
                <p class="eyebrow">ODA &amp; GAME RULES</p>
                <h2 id="oda-intro-title">ODA를 아는 만큼 전략이 보입니다</h2>
              </div>
              <p>공적개발원조는 개발도상국의 지속가능한 발전을 지원하는 공공의 협력입니다. PROJECT EARTH는 5년간 여섯 분야를 함께 지원하고, 매년 세 정책 중 하나를 선택하는 전략 시뮬레이션입니다.</p>
              <dl class="oda-rule-grid">
                <div><dt>총예산</dt><dd>500억 원</dd></div>
                <div><dt>연간 집행 한도</dt><dd>최대 100억 원</dd></div>
                <div><dt>핵심 결정</dt><dd>30개의 정책 상황</dd></div>
                <div><dt>기회비용</dt><dd>예산·행정력·다른 분야의 실행 가능성</dd></div>
              </dl>
              <p class="fiction-disclaimer"><strong>가상 시나리오 안내</strong> PROJECT EARTH는 국제개발협력을 주제로 한 교육용 전략 시뮬레이션입니다. 등장하는 국가, 사람, 사건, 수치와 사업 결과는 가상의 설정이며 실제 국가의 ODA 효과를 예측하지 않습니다.</p>
              <details class="oda-help"><summary>전문 개념과 공식 자료 보기</summary>
                <p>현지 주인의식, 주민 참여, 지속가능성, 효과성, 형평성, 성과관리, 기후 회복력은 정책의 대가와 장기 지속성을 판단하는 핵심 개념입니다.</p>
                <ul>
                  <li><a href="https://www.oecd.org/dac/" target="_blank" rel="noopener">OECD DAC: 개발협력의 원칙과 평가 기준</a></li>
                  <li><a href="https://www.koica.go.kr/" target="_blank" rel="noopener">KOICA: 대한민국 국제개발협력 정책과 사업</a></li>
                  <li><a href="https://www.odakorea.go.kr/" target="_blank" rel="noopener">대한민국 ODA 통합정보포털</a></li>
                  <li><a href="https://sdgs.un.org/goals" target="_blank" rel="noopener">UN 지속가능발전목표(SDGs)</a></li>
                  <li><a href="https://www.worldbank.org/" target="_blank" rel="noopener">세계은행: 개발 현황과 지속가능한 성장 자료</a></li>
                  <li><a href="https://www.undp.org/" target="_blank" rel="noopener">UNDP: 지속가능한 발전과 제도 역량</a></li>
                  <li><a href="https://www.who.int/" target="_blank" rel="noopener">WHO: 보건과 취약 집단 보호</a></li>
                  <li><a href="https://www.unicef.org/" target="_blank" rel="noopener">UNICEF: 아동과 교육·보건 권리</a></li>
                  <li><a href="https://www.fao.org/" target="_blank" rel="noopener">FAO: 농업·식량안보·기후 회복력</a></li>
                </ul>
                <p>위 자료는 실제 ODA 개념을 이해하기 위한 참고 링크입니다. 게임의 지수 변화, 위험 확률과 예산은 실제 사업 효과를 예측하는 값이 아니라 가상 규칙입니다.</p>
              </details>
            </section>
        ${renderFooter()}
      </section>
    `;
  }

  function renderCollectionScreen() {
    const earnedAchievements = new Set(collection.achievements);
    const discoveredEndings = new Set(collection.endings);
    const discoveredTypes = new Set(collection.strategyTypes);
    app.innerHTML = `<section class="screen collection-screen">
      ${renderHeader()}
      <header class="collection-heading"><p class="eyebrow">루메리아 기록</p><h1>엔딩·업적 도감</h1><p>도감 기록은 이 브라우저에만 저장됩니다. 분석 데이터는 별도 동의를 한 경우에만 전송됩니다.</p></header>
      ${collectionError ? `<p class="storage-notice" role="status">${escapeHtml(collectionError)}</p>` : ""}
      <section class="collection-stats"><span>완료한 여정 <b>${collection.completedRuns}</b></span><span>업적 <b>${earnedAchievements.size} / ${ACHIEVEMENTS.length}</b></span><span>국가 엔딩 <b>${discoveredEndings.size} / ${COUNTRY_ENDINGS.length}</b></span><span>전략 유형 <b>${discoveredTypes.size} / ${Object.keys(TYPE_PROFILES).length}</b></span></section>
      <section class="collection-section"><h2>업적</h2><div class="collection-grid">${ACHIEVEMENTS.map((item) => {
        const earned = earnedAchievements.has(item.id);
        const hidden = item.hidden && !earned;
        return `<article class="collection-card ${earned ? "is-earned" : "is-locked"}"><span class="collection-icon">${earned ? item.icon || "✧" : hidden ? "?" : "◇"}</span><div><h3>${earned ? item.name : hidden ? "숨겨진 업적" : item.name}</h3><p>${earned || !hidden ? item.description : "특정한 선택과 현지 상황이 만나면 발견됩니다."}</p></div><b>${earned ? "획득" : "미발견"}</b></article>`;
      }).join("")}</div></section>
      <section class="collection-section"><h2>국가 엔딩 <small>${discoveredEndings.size}개 발견</small></h2><div class="ending-collection-grid">${COUNTRY_ENDINGS.map((ending) => {
        const found = discoveredEndings.has(ending.id);
        return `<article class="ending-collection-card ${found ? "" : "is-locked"}"><span>${found ? ending.icon : "?"}</span><strong>${found ? ending.name : "미발견 엔딩"}</strong><small>${found ? ending.story : "다른 국가 조건과 정책 조합을 경험해 보세요."}</small></article>`;
      }).join("")}</div></section>
      <section class="collection-section"><h2>개발 전략 유형</h2><div class="type-collection-grid">${Object.entries(TYPE_PROFILES).map(([code, type]) => {
        const found = discoveredTypes.has(code);
        return `<article class="${found ? "is-found" : "is-locked"}"><span>${found ? type.icon : "?"}</span><strong>${found ? `${code} · ${type.name}` : "미발견 유형"}</strong></article>`;
      }).join("")}</div></section>
      <div class="collection-actions"><button class="primary-button" data-action="back-home">메인 화면으로</button><button class="quiet-button" data-action="clear-collection">도감 기록 전체 초기화</button></div>
      ${renderFooter()}
    </section>`;
  }

  function getSectorStatus(gameState, sector) {
    const value = gameState.metrics[sector.id];
    if (gameState.completed[sector.id]) return "완료";
    if (value < 35) return "긴급";
    if (value < 50) return "지원 필요";
    return "진행 대기";
  }

  function formatDelta(delta) {
    return `${delta > 0 ? "+" : ""}${delta}`;
  }

  function getMetricLabel(id) {
    return SECTORS.find((sector) => sector.id === id)?.name || SUPPORT_METRIC_LABELS[id] || id;
  }

  function getLatestMetricDelta(gameState, metricId) {
    return [...gameState.history].reverse().find((item) => item.metricChanges?.[metricId])?.metricChanges[metricId] || 0;
  }

  function getLatestStakeholderDecision(gameState, stakeholderId) {
    return [...gameState.history].reverse().find((item) => item.stakeholderChanges?.[stakeholderId]);
  }

  function renderTopStatus(gameState) {
    const completed = Object.keys(gameState.completed).length;
    return `
      <section class="command-bar" aria-label="현재 사용 가능한 자원">
        <div class="command-cell resource-year"><span>올해 사용 가능한 예산</span><strong>${formatMoney(gameState.yearRemaining)} <small>/ ${formatMoney(gameState.yearAllocation)}</small></strong><div class="progress-track"><i style="width:${gameState.yearAllocation ? ((gameState.yearAllocation - gameState.yearRemaining) / gameState.yearAllocation) * 100 : 100}%"></i></div></div>
        <div class="command-cell resource-admin"><span>올해 행정력</span><strong>${gameState.administrativeRemaining} <small>/ ${gameState.administrativeCapacity}</small></strong><div class="progress-track"><i style="width:${gameState.administrativeCapacity ? (gameState.administrativeRemaining / gameState.administrativeCapacity) * 100 : 0}%"></i></div></div>
        <div class="command-cell resource-progress"><span>올해 정책 진행</span><strong>${completed} / 6 분야</strong><div class="progress-track"><i style="width:${completed / 6 * 100}%"></i></div></div>
        <div class="command-cell resource-total"><span>5년 누적 집행</span><strong>${formatMoney(gameState.totalBudget - gameState.totalRemaining)} <small>남은 전체 예산 ${formatMoney(gameState.totalRemaining)}</small></strong></div>
      </section>
    `;
  }

  function renderMetricStrip(gameState) {
    return `<section class="support-strip" aria-label="국가 운영과 협력 지표">
      <h2>국가 운영 기반</h2>
      <p class="dashboard-hint">각 수치는 서로 다른 역할을 나타냅니다.</p>
      <ul>${Object.entries(SUPPORT_METRIC_LABELS).map(([id, label]) => {
        const delta = getLatestMetricDelta(gameState, id);
        const inverse = id === "externalDependence";
        const positive = delta === 0 ? "" : (delta > 0) !== inverse ? "is-positive" : "is-negative";
        return `<li title="${METRIC_DESCRIPTIONS[id]}"><span><strong>${label}</strong><small>${METRIC_DESCRIPTIONS[id]}</small></span><b>${gameState.supportMetrics[id]}<small>/100</small></b><em class="${positive}">${delta ? formatDelta(delta) : "—"}</em></li>`;
      }).join("")}</ul>
    </section>`;
  }

  function renderChoiceCard(gameState, event, choice) {
    const selected = gameState.completed[event.sector]?.choiceId === choice.id;
    const locked = Boolean(gameState.completed[event.sector]) ||
      Boolean(gameState.currentOutcome) ||
      Boolean(gameState.currentNegotiationResult);
    const cost = getChoiceCost(gameState, choice);
    const cashShort = cost > gameState.yearRemaining || cost > gameState.totalRemaining;
    const capacityShort = choice.effort + getReservedAdminCapacity(gameState) > gameState.administrativeRemaining;
    const unavailable = cashShort || capacityShort;
    const preview = getProjectedEffects(gameState, event, choice);
    const riskAssessment = getRiskAssessment(gameState, event, choice);
    const maintenance = choice.approach === "infrastructure" && cost > 0
      ? Math.max(1, Math.ceil(cost * 0.1))
      : 0;
    const links = Object.entries(preview.effects).filter(([, delta]) => delta !== 0);
    const afterBudget = gameState.yearRemaining - cost;
    const afterAdmin = gameState.administrativeRemaining - choice.effort;
    const riskFactors = riskAssessment.factors.length
      ? riskAssessment.factors
      : ["선택지의 운영·참여 방식에 따른 불확실성"];
    return `<article class="strategy-card ${selected ? "strategy-selected" : ""} ${unavailable && !locked ? "strategy-unaffordable" : ""}">
      <div class="strategy-heading"><h3>${escapeHtml(choice.title)}</h3>${selected ? '<span class="selected-tag">선택됨</span>' : ""}</div>
      <p class="strategy-benefit">${escapeHtml(choice.benefit)}</p>
      <section class="choice-analysis">
        <div><h4>예상되는 즉시 효과 <small>계획대로 진행될 때</small></h4><div class="effect-preview">${links.map(([id, delta]) => `<span class="${delta >= 0 ? "effect-up" : "effect-down"}">${getMetricLabel(id)} ${formatDelta(delta)}</span>`).join("") || "<span>지표 변화 없음</span>"}</div></div>
        <p class="strategy-costline"><strong>부작용·기회비용</strong>${escapeHtml(choice.opportunity)}</p>
        <div class="risk-summary"><h4>위험요인 <b>${riskAssessment.level} · ${riskAssessment.percent}%</b></h4><p>${escapeHtml(choice.risk)}</p><ul>${riskFactors.map((factor) => `<li>${escapeHtml(factor)}</li>`).join("")}</ul></div>
        <div><h4>예상되는 장기 효과</h4><div class="effect-preview">${Object.entries({
          ...(choice.approach === "infrastructure" ? { [event.sector]: 1 } : choice.approach === "partnership" ? { [event.sector]: 2 } : {}),
          ...Object.fromEntries(Object.entries(SECTOR_LINKS[event.sector]).map(([id, weight]) => [id, Math.round(choice.power * preview.diminishingFactor * weight * 0.35)]))
        }).filter(([, delta]) => delta !== 0).map(([id, delta]) => `<span class="delayed-impact">${getMetricLabel(id)} ${formatDelta(delta)}</span>`).join("") || "<span>장기 효과 없음</span>"}</div></div>
        <p class="diminishing-note">같은 분야에 ${preview.repeatCount ? `${preview.repeatCount}년 연속 투자 중이며` : "이전 연도 연속 투자가 없어"} 이번 추가 효과의 ${Math.round(preview.diminishingFactor * 100)}%를 반영합니다.</p>
        ${maintenance ? `<p class="maintenance-note">시설 유지관리: 다음 두 해 동안 연 ${formatMoney(maintenance)} 추가</p>` : ""}
      </section>
      ${cashShort ? `<p class="unaffordable-note">예산 부족: 올해 ${formatMoney(cost)} 필요, 현재 ${formatMoney(gameState.yearRemaining)} 보유</p>` : ""}
      ${capacityShort ? `<p class="unaffordable-note">행정력 부족: 최소 ${choice.effort + getReservedAdminCapacity(gameState)} 필요, 현재 ${gameState.administrativeRemaining} 보유</p>` : ""}
      <div class="decision-resource-preview"><span>정책 실행 자원 <b>${formatMoney(cost)} · 행정력 ${choice.effort}</b></span><span>실행 후 <b>${formatMoney(afterBudget)} · 행정력 ${afterAdmin}</b></span></div>
      <button class="strategy-button" type="button" data-action="choose" data-choice="${choice.id}" data-sector="${event.sector}" ${locked || unavailable || gameState.pendingYearEvents?.length ? "disabled" : ""}>
        ${selected ? "대응 완료" : cashShort ? "예산 부족" : capacityShort ? "행정력 부족" : "이 정책 실행하기"}
      </button>
    </article>`;
  }

  function renderNewsItem(news) {
    return `<article class="live-item">
      <div class="live-meta"><span>${news.kind === "policy" ? "정책 현장" : news.kind === "shock" ? "국가 뉴스" : "특별 보도"} · ${news.year}년 차</span><span class="live-label">LUMERIA LIVE</span></div>
      <h3>${escapeHtml(news.headline)}</h3><p>${escapeHtml(news.body)}</p>
      ${news.comments?.length ? `<div class="live-comments">${news.comments.map((comment) => `<blockquote class="live-comment ${comment.sentiment}"><strong>${escapeHtml(comment.author)}</strong><span>${escapeHtml(comment.text)}</span></blockquote>`).join("")}</div>` : ""}
    </article>`;
  }

  function renderResidentAvatar(resident) {
    const isWoman = ["amira", "mira", "sara", "nadia"].includes(resident.id);
    const isYouth = resident.age < 18;
    const isOlder = resident.age >= 50;
    const hair = isOlder ? "older" : isYouth ? "youth" : "adult";
    const profileType = isWoman ? "woman" : "man";
    return `<span class="resident-avatar resident-avatar-${profileType} resident-avatar-${hair}" aria-label="${escapeHtml(resident.name)} ${escapeHtml(resident.job)} 인물 실루엣" role="img">
      <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="9"/><path d="M9 43c1-10 7-15 15-15s14 5 15 15z"/><path class="avatar-hair" d="M15 17c0-7 4-11 9-11 7 0 10 5 10 12-3-4-7-6-19-1z"/></svg>
    </span>`;
  }

  function renderResidentVoices(gameState, sectorId) {
    const relevant = RESIDENTS.filter((resident) => resident.sectors.includes(sectorId)).slice(0, 2);
    return `<section class="resident-voices">
      <div class="story-section-heading"><span>루메리아의 사람들</span><small>각자의 능력과 목표를 가진 주민</small></div>
      <div class="resident-voice-grid">${relevant.map((resident) => {
        const history = gameState.residentStories[resident.id] || [];
        const latest = history.at(-1);
        return `<article class="resident-voice-card">
          ${renderResidentAvatar(resident)}<div class="resident-voice-copy">
            <strong>${resident.name} <small>${resident.age} · ${resident.job}</small></strong>
            <p>${escapeHtml(latest?.summary || resident.strength)}</p>
            <span>${escapeHtml(resident.region)} · 중요하게 여기는 것: ${escapeHtml(resident.values)}</span>
          </div>
        </article>`;
      }).join("")}</div>
    </section>`;
  }

  function renderPendingYearEvents(gameState) {
    if (!gameState.pendingYearEvents?.length) return "";
    return `<section class="year-event-notice" aria-live="assertive">
      <h2>새해에 발생한 변화</h2>
      <p>아래 변화는 이미 국가 지표와 집단 평가에 반영됐습니다. 내용을 확인하면 올해 정책을 선택할 수 있습니다.</p>
      ${gameState.pendingYearEvents.map((item) => {
        const effects = Object.entries(item.effects || {}).filter(([, delta]) => delta !== 0);
        const groupChanges = Object.entries(item.stakeholderChanges || {}).filter(([, delta]) => delta !== 0);
        return `<article class="year-event-item">
          <h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.body)}</p>
          <div class="outcome-effects">${effects.map(([id, delta]) => `<span class="${delta > 0 ? "effect-up" : "effect-down"}">${getMetricLabel(id)} ${formatDelta(delta)}</span>`).join("") || "<span>지표 변화 없음</span>"}${groupChanges.map(([id, delta]) => `<span class="${delta > 0 ? "effect-up" : "effect-down"}">${STAKEHOLDERS.find((group) => group.id === id)?.name || id} ${formatDelta(delta)}</span>`).join("")}</div>
          ${item.comments?.length ? `<div class="event-comments">${item.comments.slice(0, 3).map((comment) => `<blockquote><strong>${escapeHtml(comment.author)}</strong><span>${escapeHtml(comment.text)}</span></blockquote>`).join("")}</div>` : ""}
        </article>`;
      }).join("")}
      <button class="primary-button" type="button" data-action="acknowledge-events">내용을 확인하고 올해 정책 선택하기</button>
    </section>`;
  }

  function renderDevelopmentMap(gameState) {
    return `<section class="development-status-board" aria-label="루메리아 분야별 현황판">
      <div class="story-section-heading"><span>분야별 현황</span><small>선택하면 해당 정책으로 이동</small></div>
      <div class="status-sector-list">
        ${SECTORS.map((sector) => {
          const value = gameState.metrics[sector.id];
          const delta = getLatestMetricDelta(gameState, sector.id);
          const complete = Boolean(gameState.completed[sector.id]);
          const selected = activeSectorId === sector.id;
          const event = getEvent(gameState.year, sector.id);
          const choices = event.choices;
          const mostLikelyRisk = Math.max(...choices.map((choice) => getRiskAssessment(gameState, event, choice).percent));
          const riskLabel = value < 35 ? "수준 낮음" : `${mostLikelyRisk}%까지 실행 차질 위험`;
          const changeClass = delta > 0 ? "is-positive" : delta < 0 ? "is-negative" : "";
          return `<button class="status-sector ${selected ? "is-selected" : ""} ${complete ? "is-complete" : ""}" type="button" data-action="select-sector" data-sector="${sector.id}" style="--sector-color:${sector.color}" aria-pressed="${selected}" ${gameState.currentOutcome || gameState.currentNegotiationResult || gameState.pendingYearEvents?.length ? "disabled" : ""}>
            <span class="status-sector-icon" aria-hidden="true">${sector.icon}</span>
            <span class="status-sector-copy"><strong>${sector.name}</strong><small>${escapeHtml(event.region)}</small></span>
            <span class="status-sector-value"><b>${value}<small>/100</small></b><em class="${changeClass}">${delta ? formatDelta(delta) : "—"}</em></span>
            <span class="status-track" aria-hidden="true"><i style="width:${value}%"></i></span>
            <span class="status-sector-footer"><span>${complete ? "✓ 올해 대응 완료" : getSectorStatus(gameState, sector)}</span><small>위험 ${riskLabel}</small></span>
          </button>`;
        }).join("")}
      </div>
    </section>`;
  }

  function getStakeholderRelation(value) {
    return STAKEHOLDER_RELATIONS.find((relation) => value >= relation.min).label;
  }

  function renderStakeholderBoard(gameState) {
    return `<section class="stakeholder-board" aria-label="이해관계자 평가">
      <h2>이해관계자 반응</h2>
      <p class="dashboard-hint">최근 정책 이후 평가 변화 · 최대 100점</p>
      <ul>${STAKEHOLDERS.map((group) => {
        const value = gameState.stakeholders[group.id];
        const decision = getLatestStakeholderDecision(gameState, group.id);
        const delta = decision?.stakeholderChanges?.[group.id] || 0;
        const reason = decision?.stakeholderReasons?.[group.id] || "아직 이 집단의 평가를 바꾼 정책이 없습니다.";
        return `<li><div class="stakeholder-line"><strong>${group.name}</strong><b>${value}<small>/100</small></b><em class="${delta > 0 ? "is-positive" : delta < 0 ? "is-negative" : ""}">${delta ? formatDelta(delta) : "—"}</em></div><div class="stakeholder-track"><i style="width:${value}%"></i></div><small>${getStakeholderRelation(value)} · ${escapeHtml(reason)}</small></li>`;
      }).join("")}</ul>
    </section>`;
  }

  function renderOutcome(gameState, event) {
    const outcome = gameState.currentOutcome;
    if (!outcome) return "";
    const changes = Object.entries(outcome.metricChanges || {}).filter(([, delta]) => delta !== 0);
    const groupChanges = Object.entries(outcome.stakeholderChanges)
      .filter(([, delta]) => delta !== 0)
      .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    const statusLabel = outcome.status === "failed" ? "사업 실패" : outcome.status === "partial" ? "부분 성과" : "계획대로 진행";
    return `<section class="outcome-panel" aria-live="polite">
      <div class="outcome-title"><span class="outcome-status outcome-${outcome.status}">${statusLabel} · 차질 위험 ${outcome.riskPercent}%</span><strong>${escapeHtml(outcome.choiceTitle)}</strong></div>
      <div class="outcome-quick-grid">
        <div><span>집행 예산</span><strong>${formatMoney(outcome.cost)}</strong><small>올해 ${formatMoney(gameState.yearRemaining)} 남음</small></div>
        <div><span>사용 행정력</span><strong>${outcome.effort}</strong><small>현재 ${gameState.administrativeRemaining} 남음</small></div>
        <div><span>현장 반응</span><strong>${escapeHtml(outcome.residentReaction)}</strong></div>
      </div>
      ${outcome.failureCause ? `<p class="failure-cause">차질 원인: ${escapeHtml(outcome.failureCause)}${outcome.status === "failed" ? " · 집행 비용은 되돌아오지 않습니다." : ""}</p>` : ""}
      <div class="outcome-section">
        <h3>실제로 반영된 지표 변화</h3>
        <div class="outcome-effects">${changes.map(([key, delta]) => `<span class="${delta > 0 ? "effect-up" : "effect-down"}">${getMetricLabel(key)} ${formatDelta(delta)}</span>`).join("") || "<span>지표 변화 없음</span>"}</div>
      </div>
      <div class="outcome-section">
        <h3>이해관계자 평가 변화</h3>
        <div class="outcome-stakeholders">${groupChanges.map(([id, delta]) => {
          const group = STAKEHOLDERS.find((item) => item.id === id);
          return `<article><strong>${group.name}</strong><b>${gameState.stakeholders[id]}/100 <em class="${delta > 0 ? "is-positive" : "is-negative"}">${formatDelta(delta)}</em></b><small>${escapeHtml(outcome.stakeholderReasons?.[id] || "정책 방식에 따른 반응")}</small></article>`;
        }).join("") || "<p>평가 변화가 없습니다.</p>"}</div>
      </div>
      <div class="outcome-section">
        <h3>다음 연도에 반영될 변화</h3>
        <div class="outcome-effects">${Object.entries(outcome.delayedEffects).filter(([, delta]) => delta !== 0).map(([key, delta]) => `<span class="delayed-impact">${getMetricLabel(key)} ${formatDelta(delta)}</span>`).join("") || "<span>예정된 지연 효과 없음</span>"}</div>
        ${outcome.maintenanceAnnualCost ? `<p class="maintenance-note">시설 유지관리: 다음 두 해 동안 연 ${formatMoney(outcome.maintenanceAnnualCost)}</p>` : ""}
        ${outcome.synergy ? `<p class="synergy-note">이전 연도 다른 대응 방식과 연결된 추가 효과가 반영됐습니다.</p>` : ""}
      </div>
      <div class="outcome-action-dock"><span>${Object.keys(gameState.completed).length} / 6 분야 대응</span><button class="primary-button outcome-continue" data-action="finish-outcome">${Object.keys(gameState.completed).length === 6 ? "올해의 변화 확인" : "다음 분야로"} <span aria-hidden="true">→</span></button></div>
    </section>`;
  }

  function renderCurrentIncident(gameState) {
    const event = getEvent(gameState.year, activeSectorId);
    const sector = SECTORS.find((item) => item.id === activeSectorId);
    const choice = getSelectedChoice(gameState, event);
    return `<section class="incident-panel" style="--sector-color:${sector.color}">
      <div class="incident-meta"><span>${gameState.year}년 차 · ${escapeHtml(event.stage)}</span><span class="incident-label">주요 사건</span></div>
      <div class="incident-title-row"><span class="incident-icon">${sector.icon}</span><div><p>${sector.name} · ${escapeHtml(event.region)}</p><h1>${escapeHtml(event.title)}</h1></div></div>
      <p class="incident-story">${escapeHtml(event.story)}</p>
      <blockquote class="resident-quote"><span>현지 주민의 목소리</span><p>${escapeHtml(event.residentQuote)}</p></blockquote>
      ${renderResidentVoices(gameState, activeSectorId)}
      ${choice ? `<div class="already-chosen"><span>올해 이 분야의 대응을 완료했습니다</span><strong>${escapeHtml(choice.title)}</strong><small>다른 분야를 선택하거나 연간 요약으로 이동하세요.</small></div>` : ""}
      ${renderOutcome(gameState, event)}
      ${gameState.pendingYearEvents?.length ? `<p class="policy-blocked-note">새해 주요 변화 내용을 먼저 확인해 주세요.</p>` : ""}
      ${gameState.currentNegotiationResult ? `<p class="policy-blocked-note">현지 정부 협상 결과를 확인한 뒤 정책을 선택할 수 있습니다.</p>` : ""}
      ${!gameState.completed[activeSectorId] && !gameState.currentOutcome && !gameState.currentNegotiationResult ? `<div class="strategy-heading-row"><h2>대응 전략</h2><span>비용·파급효과·위험을 비교하고 선택하세요.</span></div><div class="strategy-grid">${event.choices.map((item) => renderChoiceCard(gameState, event, item)).join("")}</div>` : ""}
    </section>`;
  }

  function renderYearForces(gameState) {
    if (!gameState.yearForces.length && !gameState.annualMaintenanceDue) {
      return "";
    }
    return `<section class="year-forces">
      <h2>올해 외부 변화</h2>
      ${gameState.yearConditions.shockLabel ? `<strong>${escapeHtml(gameState.yearConditions.shockLabel)}</strong>` : ""}
      <ul>${gameState.yearForces.map(({ target, delta, cause }) => `<li>${getMetricLabel(target)} <b class="${delta > 0 ? "is-positive" : "is-negative"}">${formatDelta(delta)}</b>${cause ? ` <small>${escapeHtml(cause)}</small>` : ""}</li>`).join("")}</ul>
      ${gameState.maintenanceFailures.length ? `<p class="failure-cause">유지관리 미납 ${gameState.maintenanceFailures.length}건으로 관련 지표가 낮아졌습니다.</p>` : ""}
      ${gameState.annualMaintenanceDue ? `<p>유지관리 ${formatMoney(gameState.maintenancePaid)} 납부 / ${formatMoney(gameState.annualMaintenanceDue)} 청구</p>` : ""}
    </section>`;
  }

  function getAnnualHeadline(gameState, summary) {
    if (gameState.projectFailures.length) return "예상치 못한 차질 속에서 다음 책임을 다시 묻다";
    if (gameState.supportMetrics.localCapacity >= 52) return "루메리아의 주민이 운영을 이어가는 해";
    if (summary.concern && summary.concern.includes("-")) return `${summary.concern}과 연동된 올해의 변화`;
    if (gameState.supportMetrics.publicTrust >= 55) return "정부와 주민 사이에 새로운 합의가 시작됐다";
    return "균형 잡힌 변화가 필요한 다음 단계";
  }

  function renderAnnualInterviews(gameState, year) {
    const updates = RESIDENTS.map((resident) => ({
      resident,
      update: (gameState.residentStories[resident.id] || []).find((item) => item.year === year)
    })).filter((item) => item.update).slice(0, 4);
    return `<section class="annual-interviews"><div class="story-section-heading"><span>LUMERIA LIVE · 주민 인터뷰</span><small>의견 차이를 함께 확인</small></div>
      <div class="interview-grid">${updates.map(({ resident, update }) => `<article class="interview-card">
        ${renderResidentAvatar(resident)}
        <div><strong>${resident.name} · ${resident.job}</strong><blockquote>“${escapeHtml(update.summary)}”</blockquote><small>${resident.region} · ${escapeHtml(resident.values)}</small></div>
      </article>`).join("")}</div>
    </section>`;
  }

  function renderResidentYearUpdates(gameState, year) {
    const updates = RESIDENTS.map((resident) => ({
      resident,
      update: (gameState.residentStories[resident.id] || []).find((item) => item.year === year)
    })).filter((item) => item.update);
    const featured = updates.slice(0, 3);
    return `<section class="resident-year-section">
      <div class="story-section-heading"><span>올해 달라진 삶</span><small>선택·지표·집단별 평가를 반영한 주민 서사</small></div>
      <div class="resident-year-grid">${featured.map(({ resident, update }) => `<article class="resident-year-card arc-${update.arc}">
        <div><strong>${resident.name}</strong><span>${resident.job}</span><b>${year}년 차 · ${update.arc === "growing" ? "성장" : update.arc === "strained" ? "어려움" : "혼합된 변화"}</b></div>
        <p>${escapeHtml(update.summary)}</p><small>관련 정책: ${escapeHtml(update.decision)}</small>
      </article>`).join("")}</div>
      <details class="resident-all-updates"><summary>8명의 주민 모두 보기</summary><div>${updates.map(({ resident, update }) => `<p><b>${resident.name} · ${escapeHtml(resident.region)}</b> — ${escapeHtml(update.summary)}</p>`).join("")}</div></details>
    </section>`;
  }

  function renderGovernmentNegotiation(gameState) {
    const result = gameState.currentNegotiationResult;
    const inGame = gameState.phase === "game";
    if (result) {
      return `<section class="government-negotiation negotiation-result" aria-live="polite">
        <h2>협상 결과</h2><h3>${escapeHtml(result.choiceTitle)}</h3>
        <p>집행 ${formatMoney(result.cost)} · 행정력 ${result.effort}</p>
        <h4>실제로 반영된 변화</h4>
        <div class="outcome-effects">${Object.entries(result.metricChanges).map(([id, delta]) => `<span class="${delta > 0 ? "effect-up" : "effect-down"}">${getMetricLabel(id)} ${formatDelta(delta)}</span>`).join("") || "<span>지표 변화 없음</span>"}</div>
        <h4>이해관계자 반응</h4>
        <div class="outcome-effects">${Object.entries(result.stakeholderChanges).map(([id, delta]) => `<span class="${delta > 0 ? "effect-up" : "effect-down"}">${STAKEHOLDERS.find((group) => group.id === id)?.name || id} ${formatDelta(delta)}</span>`).join("") || "<span>평가 변화 없음</span>"}</div>
        ${inGame ? '<button class="primary-button" type="button" data-action="acknowledge-negotiation">협상 결과 확인</button>' : ""}
      </section>`;
    }
    const negotiation = getGovernmentNegotiation(gameState);
    if (!negotiation) return "";
    return `<section class="government-negotiation">
      <div class="story-section-heading"><span>현지 정부와의 협상</span><small>${inGame ? "선택 사항 · 세 분야 대응 후 · 올해 최대 한 번" : "선택 가능한 협상 · 올해 최대 한 번"}</small></div>
      <h2>${escapeHtml(negotiation.title)}</h2>
      <div class="negotiation-grid">${negotiation.choices.map((choice) => {
        const requiredEffort = choice.effort + (inGame ? getReservedAdminCapacity(gameState) : 0);
        const cashShort = choice.cost > gameState.yearRemaining || choice.cost > gameState.totalRemaining;
        const capacityShort = requiredEffort > gameState.administrativeRemaining;
        const unavailable = cashShort || capacityShort;
        return `<article class="${unavailable ? "is-unavailable" : ""}">
          <h3>${escapeHtml(choice.title)}</h3>
          <p>${escapeHtml(choice.note)}</p>
          <div class="negotiation-resources"><span>필요 예산 <b>${formatMoney(choice.cost)}</b> · 보유 ${formatMoney(gameState.yearRemaining)}</span><span>협상 소모 <b>${choice.effort}</b> · 정책 여력 포함 필요 ${requiredEffort} · 현재 ${gameState.administrativeRemaining}</span></div>
          ${cashShort ? `<p class="unaffordable-note">예산이 부족합니다. 연간 잔액 ${formatMoney(gameState.yearRemaining)}, 전체 잔액 ${formatMoney(gameState.totalRemaining)}</p>` : ""}
          ${capacityShort ? `<p class="unaffordable-note">행정력이 부족합니다. 예약 여력을 포함해 ${requiredEffort} 필요, 현재 ${gameState.administrativeRemaining}</p>` : ""}
          <button class="secondary-button" data-action="government-choice" data-negotiation="${negotiation.id}" data-choice="${choice.id}" ${unavailable ? "disabled" : ""}>이 방향으로 협의하기</button>
        </article>`;
      }).join("")}</div>
    </section>`;
  }

  function renderAnnualSummary(gameState) {
    const summary = gameState.yearOutcomes.at(-1);
    app.innerHTML = `<section class="year-summary screen">
      ${renderHeader()}
      <div class="summary-kicker">연도 ${summary.year} / 5 · 연말 점검</div>
      <h1><span>루메리아 현장 소식</span>${escapeHtml(getAnnualHeadline(gameState, summary))}</h1>
      <p class="summary-lede">${escapeHtml(summary.description)}</p>
      <div class="summary-stats">
        <div><span>올해 집행</span><strong>${formatMoney(summary.spent)}</strong></div>
        <div><span>올해 유지관리</span><strong>${formatMoney(summary.maintenancePaid)}</strong><small>${summary.maintenanceFailures.length ? `미납 ${summary.maintenanceFailures.length}건 · 관련 지표 하락` : `청구 ${formatMoney(summary.annualMaintenanceDue)}`}</small></div>
        <div><span>올해 남은 예산</span><strong>${formatMoney(gameState.yearRemaining)}</strong><small>5년 전체 잔액 ${formatMoney(gameState.totalRemaining)}</small></div>
      </div>
      <div class="summary-impact-grid">
        <article><span>가장 개선된 지표</span><strong>${escapeHtml(summary.best)}</strong></article>
        <article><span>다음에 살필 과제</span><strong>${escapeHtml(summary.concern)}</strong></article>
      </div>
      ${summary.annualEvents.length ? `<section class="annual-event-feed"><h2>올해의 주요 변화</h2>${summary.annualEvents.map(renderNewsItem).join("")}</section>` : ""}
      ${renderAnnualInterviews(gameState, summary.year)}
      ${renderGovernmentNegotiation(gameState)}
      ${renderResidentYearUpdates(gameState, summary.year)}
      <section class="summary-decisions"><h2>여섯 분야 대응 기록</h2><div>${summary.decisions.map((item) => `<span><b>${escapeHtml(item.sector)}</b>${escapeHtml(item.title)}<small>${formatMoney(item.cost)}</small></span>`).join("")}</div></section>
      <p class="summary-note">미사용 연간 예산 ${formatMoney(summary.expiredAllocation)}는 다음 해로 이월되지 않습니다. 다음 해에도 최대 100억 원이 새로 배정되며, 실제 지출만 5년 전체 예산에서 차감됩니다.</p>
      <p class="summary-note">외부 충격·시설 노후화·유지관리 비용은 선택과 관계없이 일부 지표를 바꿀 수 있습니다.</p>
      <p class="summary-note">지표와 정책 간 효과는 가상의 교육용 규칙이며 실제 개발사업의 효과를 예측하지 않습니다.</p>
      <div class="summary-action-dock"><span>연도 ${summary.year} / 5 완료</span><button class="primary-button summary-next" data-action="continue-year">${gameState.currentNegotiationResult ? "협상 결과 확인 후 계속" : gameState.year === 5 ? "5년 사업 결과 확인" : `${gameState.year + 1}년 차로 이동`} <span aria-hidden="true">→</span></button></div>
      ${renderFooter()}
    </section>`;
  }

  function renderGame() {
    const gameState = stateRef.current;
    if (!gameState.completed[activeSectorId] && Object.keys(gameState.completed).length === SECTORS.length) activeSectorId = SECTORS[0].id;
    app.innerHTML = `<section class="screen game-screen">
      ${renderHeader()}
      <header class="game-heading">
        <div class="game-year-heading"><p class="eyebrow">루메리아 개발협력 상황실 · 현재 연도</p><h1>연도 ${gameState.year}<span> / 5</span></h1><h2>${STAGES[gameState.year - 1]}</h2></div>
        <div class="year-progress" aria-label="5년 중 ${gameState.year}년 차">
          ${STAGES.map((stage, index) => `<span class="${index + 1 <= gameState.year ? "is-current" : ""}" title="${escapeHtml(stage)}"></span>`).join("")}
          <small>${gameState.year}년 차 · 5년 계획</small>
        </div>
        <span class="role-badge">대한민국 개발협력 사업팀 책임자</span>
      </header>
      ${renderTopStatus(gameState)}
      <div class="game-stage-layout">
        <aside class="stage-sidebar">
          ${renderDevelopmentMap(gameState)}
          ${renderMetricStrip(gameState)}
          ${renderStakeholderBoard(gameState)}
          ${renderYearForces(gameState)}
          ${gameState.annualMaintenanceDue ? `<p class="maintenance-note">필수 유지관리 ${formatMoney(gameState.maintenancePaid)} 납부 / ${formatMoney(gameState.annualMaintenanceDue)} 청구</p>` : ""}
          ${gameState.lastCarryover.length ? `<p class="carryover-inline">이전 결정의 지연 효과 ${gameState.lastCarryover.length}건이 반영됐습니다.</p>` : ""}
          ${notice ? `<p class="ui-notice" role="status">${escapeHtml(notice)}</p>` : ""}
        </aside>
        <main class="incident-main">
          ${renderPendingYearEvents(gameState)}
          ${renderGovernmentNegotiation(gameState)}
          ${renderCurrentIncident(gameState)}
        </main>
      </div>
      ${renderFooter()}
    </section>`;
  }

  function formatAxisDescription(axis) {
    return `${axis.firstLabel} ${axis.firstPercent}% · ${axis.secondLabel} ${axis.secondPercent}%`;
  }

  function renderAxisCard(axis) {
    const firstWins = axis.firstCount >= axis.secondCount;
    const majority = firstWins ? axis.firstPercent : axis.secondPercent;
    return `<div class="axis-card">
      <div class="axis-heading"><span>${axis.first} <i>↔</i> ${axis.second}</span><strong>${majority}%</strong></div>
      <div class="axis-track"><i style="width:${axis.firstPercent}%"></i></div>
      <div class="axis-labels"><span>${axis.firstLabel}</span><span>${axis.secondLabel}</span></div>
      <small>${axis.tied ? "선택 수 동률 · 표기상 첫 성향으로 분류" : formatAxisDescription(axis)}</small>
    </div>`;
  }

  function renderResultNarrative(gameState, narrative) {
    const type = getStrategyType(gameState);
    const ties = type.axes.filter((axis) => Math.abs(axis.firstPercent - axis.secondPercent) <= 10).map((axis) => axis.firstLabel);
    return `<div class="result-narrative">
      <span class="result-narrative-icon">${type.icon}</span>
      <div><span class="result-eyebrow">나의 개발 전략</span><div class="type-code">${type.code}</div><h1>${type.name}</h1><p class="type-motto">${type.motto}</p>
        <p class="type-caveat">선택 기록에서 나타난 전략 경향입니다. 실제 MBTI나 심리검사가 아니며 성격을 진단하지 않습니다.${ties.length ? ` ${ties.join("·")} 축은 선택 근거가 비슷해 균형 성향에 가깝습니다.` : ""}</p>
      </div>
    </div>`;
  }

  function renderSectorResults(narrative) {
    return `<div class="result-sector-grid">${narrative.changes.map((sector) => {
      const direction = sector.delta > 0 ? "up" : sector.delta < 0 ? "down" : "flat";
      return `<article class="result-sector ${direction}">
        <div><span class="sector-icon" style="--sector-color:${sector.color}">${sector.icon}</span><strong>${sector.name}</strong></div>
        <span class="result-change">${sector.start} <i>→</i> ${sector.end}</span>
        <div class="result-track"><i style="width:${sector.start}%"></i><b style="width:${sector.end}%"></b></div>
        <small>${sector.delta > 0 ? `+${sector.delta} 지수` : `${sector.delta} 지수`} · 개발 지수</small>
      </article>`;
    }).join("")}</div>`;
  }

  function renderStakeholderResults(narrative, gameState) {
    return `<section class="stakeholder-result-panel">
      <div><span class="result-eyebrow">이해관계자 신뢰 · 집단별 평가</span><strong>전체 신뢰 ${gameState.supportMetrics.publicTrust}/100</strong></div>
      <p>가장 지지가 높은 집단: ${narrative.strongestStakeholders.map((item) => `${item.name} ${item.end}`).join(" · ")}</p>
      <p class="stakeholder-low">가장 소외된 집단: ${narrative.weakestStakeholders.map((item) => `${item.name} ${item.end}`).join(" · ")}</p>
    </section>`;
  }

  function renderResidentFinalStories(narrative) {
    return `<section class="resident-final-section">
      <div class="result-section-title"><span>04</span><h2>루메리아 주민들의 5년</h2><p>각자의 목표와 자율성을 가진 8명의 주민 · 지표와 선택 기록에 연동</p></div>
      <div class="resident-final-grid">${narrative.characterOutcomes.map((resident) => {
        const latest = resident.latest;
        const arcName = latest?.arc === "growing" ? "성장 경로" : latest?.arc === "strained" ? "어려움이 남은 경로" : "혼합된 경로";
        return `<details class="resident-final-card"><summary>${renderResidentAvatar(resident)}<span><b>${resident.name} · ${resident.job}</b><small>${resident.region} · ${arcName}</small></span></summary>
          <div class="resident-profile"><p><b>개인 목표</b> · ${escapeHtml(resident.goal)}</p><p><b>현재 남은 어려움</b> · ${escapeHtml(getResidentCurrentChallenge(resident, narrative.changes))}</p><p><b>중요한 가치</b> · ${escapeHtml(resident.values)}</p><p><b>자신의 강점</b> · ${escapeHtml(resident.strength)}</p>
            <ol>${resident.history.map((item) => `<li class="arc-${item.arc}"><b>${item.year}년 차 · ${item.arc === "growing" ? "성장" : item.arc === "strained" ? "어려움" : "혼합된 변화"}</b><span>${escapeHtml(item.summary)}</span><small>${escapeHtml(item.decision)}</small></li>`).join("")}</ol>
          </div>
        </details>`;
      }).join("")}</div>
    </section>`;
  }

  function getResidentCurrentChallenge(resident, changes) {
    const related = changes.filter((item) => resident.sectors.includes(item.id));
    const weakest = [...related].sort((a, b) => a.end - b.end)[0];
    const averageDelta = related.reduce((sum, item) => sum + item.delta, 0) / related.length;
    if (averageDelta >= 8) {
      return `일부 접근은 나아졌지만 ${weakest.name} 지수 ${weakest.end}/100의 공백과 ${resident.challenge}가 모두 해결된 것은 아닙니다.`;
    }
    if (averageDelta < 0) {
      return `${weakest.name} 지수 ${weakest.end}/100이 초기보다 낮아졌으며, ${resident.challenge}가 계속 부담으로 남습니다.`;
    }
    return `${resident.challenge}가 남아 있고, 관련 분야의 변화만으로는 생활 여건이 충분히 달라졌다고 보기 어렵습니다.`;
  }

  function renderUnlockedAchievements() {
    return `<section class="earned-achievements"><div class="result-section-title"><span>06</span><h2>이번 여정에서 얻은 업적</h2></div>
      ${lastRunUnlocks.length ? `<div class="earned-achievement-list">${lastRunUnlocks.map((item) => `<article><span>${item.icon || "✧"}</span><div><b>${item.name}</b><small>${item.description}</small></div></article>`).join("")}</div>` : `<p class="empty-achievements">이번 여정에서 새로 발견한 업적은 없습니다. 도감에서 이전 기록을 확인할 수 있습니다.</p>`}
      <button class="secondary-button" data-action="view-collection">엔딩·업적 도감 열기</button>
    </section>`;
  }

  function renderResultScreen() {
    const gameState = stateRef.current;
    const type = getStrategyType(gameState);
    const narrative = getProjectNarrative(gameState);
    const wins = narrative.wins;
    const gaps = narrative.gaps;
    app.innerHTML = `<section class="screen result-screen">
      ${renderHeader()}
      <div class="result-topline"><span>당신이 만든 5년의 변화</span><span>${formatMoney(narrative.totalSpent)} 집행 · 잔여 ${formatMoney(gameState.totalRemaining)}</span></div>
      <section class="country-ending ending-${narrative.ending.id}">
        <span class="country-ending-icon">${narrative.ending.icon}</span>
        <div><span class="result-eyebrow">루메리아 · 국가 엔딩</span><h1>${narrative.ending.name}</h1><p>${escapeHtml(narrative.ending.story)}</p>
          <small>${narrative.ending.evidence.map(escapeHtml).join(" · ")} · 국가 엔딩은 개인의 전략 유형과 별도로 판정</small>
        </div>
      </section>
      ${renderResultNarrative(gameState, narrative)}
      <section class="development-ending">
        <span class="ending-icon">${narrative.developmentPath.icon}</span>
        <div><span class="result-eyebrow">국가 발전 경로 · 전략 유형과 별도 판정</span><h2>${narrative.developmentPath.name}</h2><p>${narrative.developmentPath.evidence.join(" · ")}. 이 경로는 최종 지표와 집단별 평가를 기준으로 분류했습니다.</p></div>
      </section>
      <section class="axis-section"><div class="result-section-title"><span>01</span><h2>나의 전략 성향</h2><p>30개의 선택 기록을 네 가지 축으로 정리했습니다.</p></div><div class="axis-grid">${type.axes.map(renderAxisCard).join("")}</div></section>
      <section class="result-section"><div class="result-section-title"><span>02</span><h2>여섯 분야의 변화</h2><p>초기 지수와 5년 후 게임 지수 비교 · 실제 통계 아님</p></div>${renderSectorResults(narrative)}</section>
      ${renderStakeholderResults(narrative, gameState)}
      <section class="result-section life-section"><div class="result-section-title"><span>03</span><h2>주민들의 삶에 나타난 변화</h2></div>
        <div class="life-cards"><article><span class="life-icon">↑</span><p><strong>${narrative.strongest.name}</strong> 분야는 ${narrative.strongest.delta > 0 ? `초기보다 ${narrative.strongest.delta} 개선` : narrative.strongest.delta < 0 ? `초기보다 ${Math.abs(narrative.strongest.delta)} 하락` : "초기 수준을 유지"}했습니다.</p></article><article><span class="life-icon">⌂</span><p>현지 운영 역량은 <strong>${gameState.supportMetrics.localCapacity}/100</strong>, 외부 의존도는 <strong>${gameState.supportMetrics.externalDependence}/100</strong>입니다.</p></article><article><span class="life-icon">↗</span><p>사업 차질 <strong>${narrative.failedProjects.length}건</strong>, 부분 성과 <strong>${narrative.partialProjects}건</strong>, 향후 유지관리 부담은 <strong>${formatMoney(narrative.futureMaintenance)}</strong>입니다.</p></article></div>
      </section>
      ${renderResidentFinalStories(narrative)}
      <section class="result-strengths">
        <article><span class="result-eyebrow">긍정적 변화</span><h2>잘한 점</h2><ul>${wins.slice(0, 3).map((item) => `<li>${item.name} 지수가 ${item.delta} 개선됐습니다.</li>`).join("") || "<li>초기보다 4점 이상 개선된 분야가 없습니다. 피해를 막은 선택이 있어도 지표 회복으로 이어지지 않았습니다.</li>"}<li>${type.strength}</li></ul></article>
        <article><span class="result-eyebrow">다시 살펴볼 과제</span><h2>악화·미해결 과제</h2><ul>${gaps.slice(0, 3).map((item) => `<li>${item.name} ${item.end}/100, 초기 대비 ${item.delta > 0 ? "+" : ""}${item.delta} ${item.delta < 0 ? "하락" : "· 낮은 수준"}</li>`).join("") || "<li>뚜렷한 지수 하락은 없지만, 개선 폭이 제한적일 수 있습니다.</li>"}${narrative.weakestStakeholders[0].end < 40 ? `<li>${narrative.weakestStakeholders[0].name} 평가가 ${narrative.weakestStakeholders[0].end}/100으로 낮습니다.</li>` : ""}${narrative.failedProjects.length ? `<li>실패 사업 ${narrative.failedProjects.length}건: ${narrative.failedProjects.map((item) => item.eventTitle).slice(0, 2).join(" · ")}</li>` : ""}${narrative.futureMaintenance ? `<li>종료 뒤 유지관리 약정 ${formatMoney(narrative.futureMaintenance)}을 마련해야 합니다.</li>` : ""}<li>${type.weakness}</li></ul></article>
      </section>
      <section class="decision-reflection"><h2>가장 큰 파급과 기회비용</h2>
        <article><b>가장 영향력이 컸던 선택</b><span>${narrative.mostInfluentialDecision ? `${narrative.mostInfluentialDecision.year}년 차 · ${escapeHtml(narrative.mostInfluentialDecision.choiceTitle)} · 실제 반영된 지표·기반 변화량 ${narrative.mostInfluentialDecision.impact}` : "선택 기록이 없습니다."}</span></article>
        <article><b>가장 큰 자원 부담을 남긴 선택</b><span>${narrative.largestOpportunityCostDecision ? `${narrative.largestOpportunityCostDecision.year}년 차 · ${escapeHtml(narrative.largestOpportunityCostDecision.choiceTitle)} · ${formatMoney(narrative.largestOpportunityCostDecision.cost)} + 행정력 ${narrative.largestOpportunityCostDecision.effort} · ${escapeHtml(narrative.largestOpportunityCostDecision.opportunity)}` : "선택 기록이 없습니다."}</span></article>
      </section>
      <section class="outlook-panel"><span class="result-eyebrow">사업 종료 후 전망</span><h2>사업 종료 후 발전 전망</h2><p>${escapeHtml(narrative.outlook)}</p><small>${escapeHtml(narrative.futureNote)}</small></section>
      ${renderUnlockedAchievements()}
      <div class="result-actions"><button class="primary-button" data-action="back-home">메인 화면으로 돌아가기 <span>⌂</span></button><button class="secondary-button" data-action="view-collection">엔딩·업적 도감 보기</button><button class="secondary-button" data-action="copy-result">결과 텍스트 복사</button><button class="quiet-button" data-action="share-result">결과 공유</button><span class="copy-status" role="status">${escapeHtml(notice)}</span></div>
      <details class="full-report"><summary>상세 사업 결과 보고서 펼치기</summary>
        <div class="full-report-content">
          <section class="report-card"><h2>예산·운영비 사용</h2><p>총 예산 ${formatMoney(TOTAL_BUDGET)} · 집행 ${formatMoney(narrative.totalSpent)} · 잔여 ${formatMoney(gameState.totalRemaining)}</p><p>사업 기간 중 유지관리 ${formatMoney(gameState.yearOutcomes.reduce((sum, item) => sum + item.maintenancePaid, 0))} · 미납 연도 ${gameState.yearOutcomes.reduce((sum, item) => sum + item.maintenanceFailures.length, 0)}건 · 사업 종료 후 약정 ${formatMoney(narrative.futureMaintenance)}</p></section>
          <section class="report-card"><h2>국가 발전 경로 근거</h2><p>${narrative.developmentPath.name}: ${narrative.developmentPath.evidence.join(" · ")}</p><p>최종 분야 평균 ${narrative.developmentPath.average}/100 · 분야 격차 ${narrative.developmentPath.sectorSpread} · 집단 평가 격차 ${narrative.developmentPath.stakeholderSpread}</p></section>
          <section class="report-card"><h2>초기 대비 최종 지표와 집단별 평가</h2>${renderSectorResults(narrative)}<p>공통 기반: 현지 운영 역량 ${gameState.initialSupportMetrics.localCapacity} → ${gameState.supportMetrics.localCapacity}, 포용성 ${gameState.initialSupportMetrics.inclusion} → ${gameState.supportMetrics.inclusion}, 공공 신뢰 ${gameState.initialSupportMetrics.publicTrust} → ${gameState.supportMetrics.publicTrust}, 외부 의존 ${gameState.initialSupportMetrics.externalDependence} → ${gameState.supportMetrics.externalDependence}</p>${narrative.stakeholderResults.map((item) => `<p>${item.name}: ${item.start} → ${item.end} (${item.delta > 0 ? "+" : ""}${item.delta})</p>`).join("")}</section>
          <section class="report-card"><h2>연도별 선택과 기회비용</h2>${gameState.history.map((item) => `<div class="report-decision"><span>${item.year}년 차 · ${item.sectorName}</span><div><strong>${escapeHtml(item.choiceTitle)} · ${formatMoney(item.cost)} · 행정력 ${item.effort}</strong><p>결과: ${item.status === "failed" ? "실패" : item.status === "partial" ? "부분 성과" : "진행"} · 위험 ${item.riskPercent}%${item.failureCause ? ` · 원인 ${escapeHtml(item.failureCause)}` : ""}<br>기회비용: ${escapeHtml(item.opportunity)}<br>잠재 위험: ${escapeHtml(item.risk)}</p></div></div>`).join("")}</section>
          <section class="report-card"><h2>실패·유지관리 기록</h2><p>${narrative.failedProjects.length ? narrative.failedProjects.map((item) => `${item.year}년 차 ${item.eventTitle}: ${item.cause}`).join(" · ") : "실패로 판정된 사업은 없습니다."}</p><p>${gameState.yearOutcomes.flatMap((item) => item.maintenanceFailures.map((failure) => `${item.year}년 차 ${failure.label} 유지관리 미납`)).join(" · ") || "사업 기간 중 유지관리 미납은 없었습니다."}</p></section>
          <section class="report-card"><h2>미해결 과제</h2><ul>${narrative.gaps.map((item) => `<li>${item.name}: ${item.end}/100, 초기 대비 ${item.delta > 0 ? "+" : ""}${item.delta}</li>`).join("")}<li>${escapeHtml(narrative.futureNote)}</li></ul></section>
          <section class="report-card"><h2>LUMERIA LIVE 뉴스 아카이브</h2>${gameState.newsFeed.slice(-8).reverse().map(renderNewsItem).join("") || "<p>표시할 뉴스가 없습니다.</p>"}</section>
          <section class="report-card"><h2>연간 돌발 사건과 국제협력</h2>${gameState.annualEvents.map((item) => `<p>${item.year}년 차 · ${escapeHtml(item.name)} — ${escapeHtml(item.body)}</p>`).join("") || "<p>특별한 돌발 사건은 기록되지 않았습니다.</p>"}<p>국제협력 기반 ${gameState.initialSupportMetrics.internationalCooperation} → ${gameState.supportMetrics.internationalCooperation}. 협력 제안은 확정 재원이나 자동적인 경제적 이익을 뜻하지 않습니다.</p></section>
          <section class="report-card"><h2>전략 유형 산정 근거</h2><p>선택 기록 ${gameState.history.length}건에서 각 선택지에 지정된 성향 문자를 축별로 집계했습니다. 우세한 문자를 사용해 유형을 결정합니다. 동률이면 무작위 추첨 없이 해당 축의 첫 번째 문자를 표기상 선택하며, 50:50 비율과 균형 성향 안내를 함께 표시합니다.</p><p>유형은 이번 플레이의 선택 경향이며 사업의 성공·실패나 플레이어의 성격을 뜻하지 않습니다.</p></section>
        </div>
      </details>
      ${renderFooter()}
    </section>`;
  }

  function render() {
    if (!app) return;
    if (showCollection) return renderCollectionScreen();
    const gameState = stateRef.current;
    if (!gameState) return renderLanding();
    if (gameState.phase === "year-summary") return renderAnnualSummary(gameState);
    if (gameState.phase === "report") return renderResultScreen();
    return renderGame();
  }

  async function copyResult(trackShare = false) {
    const text = getShareText(stateRef.current);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = text;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.append(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand("copy");
        temporaryInput.remove();
        if (!copied) throw new Error("브라우저가 클립보드 복사를 허용하지 않았습니다.");
      }
      notice = "결과를 클립보드에 복사했습니다.";
      if (trackShare) trackAnalyticsEvent("result_share");
    } catch (error) {
      notice = "클립보드 복사가 차단됐습니다. 상세 결과에서 내용을 확인해 주세요.";
    }
    render();
  }

  async function shareResult() {
    const text = getShareText(stateRef.current);
    if (navigator.share) {
      try {
        await navigator.share({ title: "PROJECT EARTH 결과", text });
        notice = "결과 공유를 완료했습니다.";
        trackAnalyticsEvent("result_share");
      } catch (error) {
        if (error.name !== "AbortError") notice = "공유를 완료하지 못했습니다. 결과 텍스트 복사를 사용해 주세요.";
      }
      render();
      return;
    }
    await copyResult(true);
  }

  function handleClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button || button.disabled) return;
    const action = button.dataset.action;
    const gameState = stateRef.current;
    notice = "";

    if (action === "toggle-theme") {
      saveTheme();
    } else if (action === "acknowledge-events") {
      if (gameState?.pendingYearEvents?.length) {
        stateRef.current = { ...gameState, pendingYearEvents: [] };
      }
    } else if (action === "acknowledge-negotiation") {
      if (gameState?.phase === "game" && gameState.currentNegotiationResult) {
        stateRef.current = { ...gameState, currentNegotiationResult: null };
      }
    } else if (action === "view-collection") {
      showCollection = true;
    } else if (action === "back-home") {
      showCollection = false;
      if (gameState?.phase === "report") stateRef.current = null;
    } else if (action === "clear-collection") {
      const confirmed = globalThis.confirm?.("이 브라우저에 저장된 업적·엔딩·유형 도감을 모두 삭제할까요?");
      if (confirmed) {
        const result = saveCollection(getEmptyCollection());
        lastRunUnlocks = [];
        if (!result.ok) notice = result.error;
      }
    } else if (action === "start-game" || action === "replay") {
      showCollection = false;
      lastRunUnlocks = [];
      stateRef.current = createInitialState();
      activeSectorId = "water";
      completionTracked = false;
      if (gameStarted || action === "replay") trackAnalyticsEvent("game_restart");
      gameStarted = true;
      trackAnalyticsEvent("game_start");
    } else if (action === "select-sector") {
      activeSectorId = button.dataset.sector;
    } else if (action === "choose") {
      const result = applyChoice(gameState, button.dataset.sector, button.dataset.choice);
      if (!result.ok) notice = result.error;
      else {
        stateRef.current = result.state;
        trackAnalyticsEvent("policy_select", {
          year: gameState.year,
          policy_category: button.dataset.sector,
          policy_id: button.dataset.choice
        });
      }
    } else if (action === "government-choice") {
      const result = applyGovernmentNegotiation(gameState, button.dataset.negotiation, button.dataset.choice);
      if (!result.ok) notice = result.error;
      else {
        stateRef.current = result.state;
        notice = `${result.choice.title}을 선택했습니다.`;
      }
    } else if (action === "finish-outcome") {
      const result = finishOutcome(gameState);
      if (!result.ok) notice = result.error;
      else {
        stateRef.current = result.state;
        const next = SECTORS.find((sector) => !result.state.completed[sector.id]);
        if (next) activeSectorId = next.id;
      }
    } else if (action === "continue-year") {
      const stateAfterAcknowledgement = gameState.currentNegotiationResult
        ? { ...gameState, currentNegotiationResult: null }
        : gameState;
      const result = continueAfterSummary(stateAfterAcknowledgement);
      if (!result.ok) notice = result.error;
      else {
        stateRef.current = result.state;
        activeSectorId = SECTORS.find((sector) => !result.state.completed[sector.id])?.id || "water";
        if (result.state.phase === "report") {
          const recorded = recordCompletedRun(result.state);
          if (!recorded.ok) notice = recorded.error;
          trackGameCompletion(result.state);
        }
      }
    } else if (action === "copy-result") {
      void copyResult();
      return;
    } else if (action === "share-result") {
      void shareResult();
      return;
    }
    render();
    if (action === "start-game" || action === "replay" || action === "continue-year") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (action === "choose") {
      document.querySelector?.(".outcome-panel")?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    }
    if (action === "finish-outcome") {
      document.querySelector?.(".incident-panel")?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    }
  }

  function handleClickWithProgress(event) {
    handleClick(event);
    if (stateRef.current?.phase !== "game" || stateRef.current.currentOutcome) return;
    if (SECTORS.every((sector) => stateRef.current.completed[sector.id])) {
      const result = advanceYear(stateRef.current);
      if (result.ok) {
        stateRef.current = result.state;
        trackAnalyticsEvent("year_complete", { year: result.state.year });
        render();
      }
    }
  }

  function init() {
    app = document.getElementById("app");
    if (!app) throw new Error("게임 화면을 표시할 #app 요소를 찾을 수 없습니다.");
    loadTheme();
    configureAnalyticsConsent();
    collection = loadCollection();
    app.addEventListener("click", handleClickWithProgress);
    render();
  }

  globalThis.ProjectEarth = Object.freeze({
    VERSION,
    TOTAL_BUDGET,
    ANNUAL_BUDGET,
    ADMIN_CAPACITY,
    SECTORS,
    STAKEHOLDERS,
    RESIDENTS,
    RARE_EVENTS,
    COUNTRY_ENDINGS,
    ACHIEVEMENTS,
    EVENTS,
    PROFILE_AXES,
    TYPE_PROFILES,
    createInitialState,
    applyChoice,
    finishOutcome,
    advanceYear,
    continueAfterSummary,
    getStrategyType,
    getAxisCounts,
    getProjectNarrative,
    getCountryEnding,
    getRunAchievements,
    getDevelopmentPath,
    getProjectedEffects,
    getChoiceCost,
    getRiskAssessment,
    applyGovernmentNegotiation,
    getGovernmentNegotiation,
    getNaturalChanges,
    getFutureMaintenance,
    getYearEvents,
    clamp
  });

  if (typeof document !== "undefined") init();
})();
