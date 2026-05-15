const KEYS = {
  invites: "leadership-compass-invites-v2",
  results: "leadership-compass-results-v2"
};

const ADMIN_ACCOUNT = {
  id: "admin",
  code: "Org.BP"
};

const SCORE_THRESHOLD = 62;
const PAGE_SIZE = 10;

const SCALE = [
  { value: 1, label: "전혀 아니다" },
  { value: 2, label: "아닌 편" },
  { value: 3, label: "보통" },
  { value: 4, label: "그런 편" },
  { value: 5, label: "매우 그렇다" }
];

const STYLES = {
  D: {
    name: "추진형",
    line: "결정과 실행 속도를 만드는 힘이 강합니다.",
    watch: "성과 압박이 커질수록 설명과 참여 절차가 생략되지 않게 조절해야 합니다."
  },
  I: {
    name: "동원형",
    line: "사람을 설득하고 협업 에너지를 만드는 힘이 강합니다.",
    watch: "분위기와 관계를 살리면서도 성과 기준을 흐리지 않는 균형이 필요합니다."
  },
  S: {
    name: "지원형",
    line: "팀의 안정감과 지속성을 만들어내는 힘이 강합니다.",
    watch: "보호가 지나치면 어려운 피드백과 우선순위 절단이 늦어질 수 있습니다."
  },
  C: {
    name: "정교형",
    line: "근거, 품질, 리스크 관리에 강합니다.",
    watch: "확실성을 기다리느라 실행 타이밍과 위임 기회가 줄어들지 않게 해야 합니다."
  }
};

const DERAILERS = {
  pressure: {
    name: "압박 과속",
    line: "성과 압박이 커질수록 설명, 합의, 피드백 절차를 건너뛰는 패턴입니다.",
    action: "긴급한 지시에도 이유, 기대 결과, 영향받는 사람을 짧게 공유하는 루틴을 두세요."
  },
  upward: {
    name: "상향 편향",
    line: "상위 리더의 기대를 맞추는 데 집중하면서 현장 맥락 번역과 나쁜 뉴스 공유가 늦어지는 패턴입니다.",
    action: "상사의 요청을 팀 언어로 다시 쓰고, 리스크는 방어 논리보다 사실과 선택지로 먼저 공유하세요."
  },
  appease: {
    name: "관계 회피",
    line: "팀 분위기와 관계를 지키려다 기준 미달, 갈등, 우선순위 포기를 늦게 다루는 패턴입니다.",
    action: "친절한 표현과 명확한 기준을 분리하지 말고 기대 행동, 마감, 판정 기준을 한 문장으로 말하세요."
  },
  perfection: {
    name: "완벽 통제",
    line: "품질과 기준을 지키려는 의도가 결정 지연, 재작업, 위임 축소로 이어지는 패턴입니다.",
    action: "80% 결정 기준, 위임 전 수용 기준, 검토 횟수 제한을 정해 팀의 자율성과 속도를 회복하세요."
  }
};

const QUADRANTS = {
  trustedExecutor: {
    name: "신뢰받는 실행 리더",
    badge: "우수 균형형",
    tone: "good",
    summary: "상위 방향을 현장 언어로 번역하고, 팀의 신뢰를 유지하면서 실행을 밀어붙이는 상태입니다.",
    managerLens: "더 큰 범위의 의사결정, 후임 리더 육성, 복잡한 이해관계 조율 과제를 맡기기 좋습니다.",
    actions: [
      "반복 가능한 리더십 루틴을 문서화해 다른 현장 리더에게 전파합니다.",
      "내가 직접 해결하던 문제 하나를 팀원이 주도하도록 넘깁니다.",
      "상위 리더와 다음 분기 기준을 미리 합의해 과부하를 줄입니다."
    ]
  },
  teamAlly: {
    name: "현장 친화 리더",
    badge: "신뢰 높음, 얼라인 낮음",
    tone: "warn",
    summary: "팀원과 동료에게는 믿을 만한 리더로 보이지만, 상위 우선순위와 성과 기준으로 연결하는 힘이 약해질 수 있습니다.",
    managerLens: "상사가 기대하는 결과물의 판정 기준, 중단할 일, 리스크 보고 방식을 구체적으로 맞춰야 합니다.",
    actions: [
      "상위 목표를 이번 주 팀 행동 3개로 번역해 공유합니다.",
      "관계를 해치지 않는 단호한 피드백 문장을 미리 준비합니다.",
      "새 요청을 받을 때 기존 업무 중 무엇을 멈출지 함께 확인합니다."
    ]
  },
  performanceDriver: {
    name: "성과 압박 리더",
    badge: "얼라인 높음, 신뢰 낮음",
    tone: "bad",
    summary: "상위 리더에게 성과와 실행력은 인정받지만, 팀원과 동료가 심리적 안전감이나 존중을 낮게 느낄 수 있습니다.",
    managerLens: "성과 목표는 유지하되 의사결정 맥락 공유, 참여 설계, 회고 루틴을 성과 관리의 일부로 넣어야 합니다.",
    actions: [
      "중요 결정마다 이유, 대안, 영향받는 사람을 짧게 공개합니다.",
      "팀원에게 반대 의견을 먼저 요청하고 회의 말미에 반영 여부를 답합니다.",
      "성과 리뷰에 결과 지표와 함께 신뢰 행동 지표를 추가합니다."
    ]
  },
  resetNeeded: {
    name: "재정렬 필요 리더",
    badge: "신뢰와 얼라인 모두 낮음",
    tone: "bad",
    summary: "상위 기대와 현장 신뢰가 동시에 약해져 리더십 영향력이 분산된 상태입니다.",
    managerLens: "큰 처방보다 역할 기대, 우선순위, 피드백 루프를 작게 재설계하는 30일 개입이 필요합니다.",
    actions: [
      "상사와 이번 달 반드시 지켜야 할 결과 기준 2개를 다시 합의합니다.",
      "팀에는 현재 혼선, 멈출 일, 다시 지킬 약속을 짧게 공유합니다.",
      "매주 20분씩 상위 얼라인과 현장 신뢰를 따로 점검합니다."
    ]
  }
};

const QUESTIONS = [
  { id: 1, text: "팀원이 내 의견과 다른 관점을 말할 때, 나는 먼저 근거를 묻고 끝까지 듣는다.", domain: "현장 신뢰", axis: { x: 1, y: 0.2 }, style: "S", intent: "반대 의견을 다루는 방식으로 심리적 안전감과 신뢰를 본다." },
  { id: 2, text: "빠른 결정을 내려야 할 때도 영향받는 사람에게 이유와 기대 결과를 공유한다.", domain: "현장 신뢰", axis: { x: 1, y: 0.4 }, style: "S", intent: "속도 상황에서도 맥락을 공유하는지 확인한다." },
  { id: 3, text: "업무를 맡기기 전에 담당자의 현재 업무량과 성공 조건을 함께 확인한다.", domain: "현장 신뢰", axis: { x: 0.9, y: 0.4 }, style: "S", intent: "위임이 단순 배정이 아니라 실행 가능성 점검을 포함하는지 본다." },
  { id: 4, text: "동료 부서와 충돌이 생기면 책임 소재보다 공통 목표를 먼저 확인한다.", domain: "협업 영향력", axis: { x: 0.9, y: 0.3 }, style: "I", intent: "동료 신뢰와 수평 조율 역량을 본다." },
  { id: 5, text: "팀원의 실수가 생기면 책임 추궁 전에 재발 방지와 학습 포인트를 정리한다.", domain: "현장 신뢰", axis: { x: 1, y: 0.2 }, style: "S", intent: "실수 상황에서 배움과 책임의 균형을 보는 문항이다." },
  { id: 6, text: "성과가 났을 때 공을 팀원과 협업자에게 구체적으로 돌린다.", domain: "협업 영향력", axis: { x: 0.8, y: 0.2 }, style: "I", intent: "인정 배분 방식으로 신뢰와 영향력을 확인한다." },
  { id: 7, text: "좋지 않은 소식도 늦추지 않고 관련자에게 조기에 알린다.", domain: "신뢰와 투명성", axis: { x: 0.7, y: 0.7 }, style: "C", intent: "불편한 정보를 다루는 투명성을 본다." },
  { id: 8, text: "정기적으로 팀원에게 업무뿐 아니라 어려움과 우려를 묻는다.", domain: "현장 신뢰", axis: { x: 1, y: 0.1 }, style: "S", intent: "관계적 접근과 조기 위험 감지를 확인한다." },
  { id: 9, text: "팀원이 스스로 판단할 수 있도록 목표, 제약, 권한 범위를 명확히 준다.", domain: "위임", axis: { x: 0.8, y: 0.6 }, style: "S", intent: "자율성과 책임을 함께 설계하는지 본다." },
  { id: 10, text: "동료에게 약속한 일은 작은 일이라도 일정과 품질을 지켜 마무리한다.", domain: "협업 신뢰", axis: { x: 0.8, y: 0.5 }, style: "C", intent: "수평 협업에서의 신뢰 잔고를 확인한다." },
  { id: 11, text: "상위 리더가 중요하게 보는 기준을 팀의 언어와 행동으로 번역해 설명한다.", domain: "상위 얼라인", axis: { x: 0.5, y: 1 }, style: "C", intent: "상위 방향을 현장 실행으로 번역하는 능력을 본다." },
  { id: 12, text: "이번 주 가장 중요한 성과 기준을 숫자나 완료 조건으로 명확히 한다.", domain: "성과 실행", axis: { x: 0.3, y: 1 }, style: "D", intent: "성과 기준을 모호하게 두지 않는지 확인한다." },
  { id: 13, text: "상사에게 문제를 말할 때 원인, 선택지, 내가 추천하는 안을 함께 제시한다.", domain: "상위 얼라인", axis: { x: 0.1, y: 1 }, style: "I", intent: "상위 커뮤니케이션의 문제 해결성을 본다." },
  { id: 14, text: "내 결정이 회사나 조직의 더 큰 목표와 어떻게 연결되는지 설명할 수 있다.", domain: "전략 연결", axis: { x: 0.4, y: 1 }, style: "I", intent: "현장 판단과 전략의 연결성을 확인한다." },
  { id: 15, text: "품질, 속도, 비용 중 무엇을 우선할지 애매할 때 상위 기준을 확인한다.", domain: "상위 얼라인", axis: { x: 0.2, y: 0.9 }, style: "C", intent: "트레이드오프 상황에서 기준을 맞추는지 본다." },
  { id: 16, text: "일정이나 자원이 부족하면 가능한 범위와 포기할 범위를 빠르게 조율한다.", domain: "성과 실행", axis: { x: 0.5, y: 0.9 }, style: "C", intent: "현실 제약을 숨기지 않고 조율하는 역량을 본다." },
  { id: 17, text: "상위 보고에는 감각적 표현보다 데이터, 사례, 리스크를 중심으로 정리한다.", domain: "상위 얼라인", axis: { x: 0.1, y: 0.9 }, style: "C", intent: "보고 품질과 의사결정 지원성을 확인한다." },
  { id: 18, text: "우선순위가 바뀌면 기존 업무를 그대로 두지 않고 자원과 일정을 다시 배치한다.", domain: "성과 실행", axis: { x: 0.4, y: 1 }, style: "D", intent: "우선순위 변화에 맞춘 실행 조정력을 본다." },
  { id: 19, text: "성과 기준에 미달하는 행동은 미루지 않고 구체적으로 피드백한다.", domain: "책임 관리", axis: { x: 0.4, y: 0.9 }, style: "D", intent: "성과와 책임을 대화로 다루는지 확인한다." },
  { id: 20, text: "중요한 과제는 담당자, 마감, 중간 점검일을 정해 실행 리듬을 만든다.", domain: "성과 실행", axis: { x: 0.4, y: 1 }, style: "D", intent: "성과 실행의 운영 체계를 갖추는지 본다." },
  { id: 21, text: "성과가 급할 때는 설명이나 합의보다 지시를 먼저 하는 편이다.", domain: "Derailer", axis: { x: -1, y: 0.2 }, risk: "pressure", intent: "성과 압박이 신뢰 절차를 생략하는지 확인한다." },
  { id: 22, text: "상사가 요구한 자료를 완성하는 데 집중하다 보면 팀원에게 맥락 설명은 늦어지는 편이다.", domain: "Derailer", axis: { x: -0.9, y: 0.2 }, risk: "upward", intent: "상향 대응이 현장 번역보다 앞서는지 본다." },
  { id: 23, text: "팀 분위기가 나빠질까 봐 기준 미달을 바로 말하지 않는 편이다.", domain: "Derailer", axis: { x: 0.2, y: -0.9 }, risk: "appease", intent: "관계 유지가 책임 대화를 지연시키는지 확인한다." },
  { id: 24, text: "상위 방향을 더 확인하기 전까지 중요한 결정을 미루는 편이다.", domain: "Derailer", axis: { x: -0.4, y: -0.8 }, risk: "upward", intent: "상위 확인 의존이 실행 속도를 낮추는지 본다." },
  { id: 25, text: "팀원의 방식이 느리거나 불안하면 내가 다시 가져와 처리하는 편이다.", domain: "Derailer", axis: { x: -1, y: 0.1 }, risk: "perfection", intent: "품질 의도가 위임 축소와 통제로 흐르는지 확인한다." },
  { id: 26, text: "상위 보고에서는 문제보다 잘된 점을 먼저 강조하는 편이다.", domain: "Derailer", axis: { x: -0.2, y: -0.7 }, risk: "upward", intent: "나쁜 뉴스의 지연 또는 방어적 보고 가능성을 본다." },
  { id: 27, text: "사람마다 필요한 설명 방식이 달라도 나는 보통 같은 방식으로 전달한다.", domain: "Derailer", axis: { x: -0.7, y: -0.3 }, risk: "pressure", intent: "상대 맞춤 커뮤니케이션이 부족한지 확인한다." },
  { id: 28, text: "의견이 갈리면 충분히 듣기보다 가장 빠르게 밀고 갈 사람을 중심으로 정리한다.", domain: "Derailer", axis: { x: -1, y: 0.2 }, risk: "pressure", intent: "속도 중심 결정이 참여와 신뢰를 낮추는지 본다." },
  { id: 29, text: "관계를 지키려고 요청을 받아들인 뒤 팀이 감당하게 되는 경우가 있다.", domain: "Derailer", axis: { x: 0.1, y: -1 }, risk: "appease", intent: "좋은 관계를 위해 우선순위와 자원을 과도하게 열어두는지 본다." },
  { id: 30, text: "완성도가 충분히 확신되기 전에는 결정 시점을 늦추는 편이다.", domain: "Derailer", axis: { x: -0.3, y: -0.8 }, risk: "perfection", intent: "정교함이 실행 타이밍을 지연시키는지 확인한다." },
  { id: 31, text: "리스크가 보이면 팀과 해결하기보다 상사에게 설명할 방어 논리를 먼저 준비한다.", domain: "Derailer", axis: { x: -0.7, y: -0.8 }, risk: "upward", intent: "방어적 상향 관리가 문제 해결보다 앞서는지 본다." },
  { id: 32, text: "기준에 못 미치는 결과물을 보면 담당자에게 맡기기보다 내가 직접 손보는 편이다.", domain: "Derailer", axis: { x: -0.9, y: 0.1 }, risk: "perfection", intent: "재작업 통제가 팀 자율성을 줄이는지 확인한다." },
  { id: 33, text: "절대 지켜야 할 기준과 팀이 자율적으로 정할 수 있는 범위를 구분해 준다.", domain: "균형 행동", axis: { x: 0.8, y: 0.8 }, style: "D", intent: "책임과 자율의 경계를 설계하는지 본다." },
  { id: 34, text: "새로운 요청이 들어오면 팀과 함께 멈출 일, 줄일 일, 유지할 일을 정한다.", domain: "균형 행동", axis: { x: 0.8, y: 0.9 }, style: "S", intent: "우선순위가 팀의 과부하 관리로 연결되는지 확인한다." },
  { id: 35, text: "팀의 일이 고객, 동료 부서, 사업 성과에 어떤 영향을 주는지 자주 연결해 말한다.", domain: "균형 행동", axis: { x: 0.7, y: 0.9 }, style: "I", intent: "일의 의미와 성과 맥락을 연결하는지 본다." },
  { id: 36, text: "동료 부서와 반복되는 갈등은 개인 문제가 아니라 역할과 기준의 문제로 재정의한다.", domain: "균형 행동", axis: { x: 0.8, y: 0.6 }, style: "I", intent: "협업 갈등을 시스템 관점으로 다루는지 확인한다." },
  { id: 37, text: "부정적 피드백을 할 때 성격 평가보다 관찰 행동과 기대 행동을 구분해 말한다.", domain: "균형 행동", axis: { x: 0.8, y: 0.7 }, style: "D", intent: "피드백의 공정성과 실행 가능성을 본다." },
  { id: 38, text: "내 판단이 틀렸을 때 팀 앞에서 빠르게 인정하고 수정 방향을 말한다.", domain: "균형 행동", axis: { x: 0.9, y: 0.5 }, style: "S", intent: "취약성, 책임, 학습 문화를 확인한다." },
  { id: 39, text: "상사의 피드백을 그대로 전달하기보다 팀이 실행할 2~3개 행동으로 정리한다.", domain: "균형 행동", axis: { x: 0.7, y: 0.9 }, style: "C", intent: "상위 메시지를 실행 단위로 번역하는지 본다." },
  { id: 40, text: "압박이 커질수록 내 말투, 결정 방식, 위임 방식이 어떻게 변하는지 의식적으로 점검한다.", domain: "균형 행동", axis: { x: 0.9, y: 0.6 }, style: "C", intent: "스트레스 상황에서 자기 조절과 derailer 감지를 확인한다." }
];

const SEED_INVITES = [
  { leaderId: "leader01", code: "LDR-2401", name: "김민준", team: "B2B 운영", role: "파트 리더", active: true, createdAt: "2026-05-15T07:00:00.000Z" },
  { leaderId: "leader02", code: "LDR-2402", name: "이지은", team: "고객 경험", role: "현장 리더", active: true, createdAt: "2026-05-15T07:05:00.000Z" },
  { leaderId: "leader03", code: "LDR-2403", name: "박서준", team: "플랫폼 개발", role: "스쿼드 리더", active: true, createdAt: "2026-05-15T07:10:00.000Z" }
];

const SEED_RESULTS = [
  makeSeedResult("leader01", { x: 82, y: 78, styles: { D: 74, I: 64, S: 77, C: 69 }, risks: { pressure: 32, upward: 38, appease: 29, perfection: 41 } }, "2026-05-15T08:00:00.000Z"),
  makeSeedResult("leader02", { x: 76, y: 49, styles: { D: 44, I: 70, S: 81, C: 52 }, risks: { pressure: 22, upward: 41, appease: 78, perfection: 36 } }, "2026-05-15T08:05:00.000Z"),
  makeSeedResult("leader03", { x: 44, y: 83, styles: { D: 86, I: 49, S: 38, C: 71 }, risks: { pressure: 82, upward: 58, appease: 21, perfection: 63 } }, "2026-05-15T08:10:00.000Z")
];

const state = {
  screen: "login",
  loginRole: "leader",
  loginError: "",
  session: null,
  view: "survey",
  surveyPage: 0,
  answers: {},
  missingQuestionIds: [],
  selectedLeaderId: "leader01",
  selectedResultId: null,
  inviteForm: { leaderId: "", code: "", name: "", team: "", role: "" }
};

const root = document.querySelector("#root");

function makeSeedResult(leaderId, scores, createdAt) {
  return {
    id: `seed-${leaderId}`,
    leaderId,
    attempt: 1,
    createdAt,
    scores,
    answers: null,
    seed: true
  };
}

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureSeedData() {
  if (!localStorage.getItem(KEYS.invites)) writeStore(KEYS.invites, SEED_INVITES);
  if (!localStorage.getItem(KEYS.results)) writeStore(KEYS.results, SEED_RESULTS);
}

function getInvites() {
  return readStore(KEYS.invites, []);
}

function saveInvites(invites) {
  writeStore(KEYS.invites, invites);
}

function getResults() {
  return readStore(KEYS.results, []);
}

function saveResults(results) {
  writeStore(KEYS.results, results);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function uid() {
  return `result-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function getInvite(leaderId) {
  return getInvites().find((invite) => invite.leaderId === leaderId);
}

function getLeaderResults(leaderId) {
  return getResults()
    .filter((result) => result.leaderId === leaderId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getLatestResults() {
  return getInvites()
    .map((invite) => getLeaderResults(invite.leaderId)[0])
    .filter(Boolean);
}

function getResultById(resultId) {
  return getResults().find((result) => result.id === resultId);
}

function bucket() {
  return { sum: 0, weight: 0 };
}

function addAxis(target, normalized, weight) {
  if (!weight) return;
  target.sum += normalized * weight;
  target.weight += Math.abs(weight);
}

function axisScore(target) {
  if (!target.weight) return 50;
  return clamp(Math.round(50 + 50 * (target.sum / target.weight)), 0, 100);
}

function scaleScore(target) {
  if (!target.weight) return 50;
  return clamp(Math.round(target.sum / target.weight), 0, 100);
}

function calculateScores(answers) {
  const axes = { x: bucket(), y: bucket() };
  const styles = { D: bucket(), I: bucket(), S: bucket(), C: bucket() };
  const risks = { pressure: bucket(), upward: bucket(), appease: bucket(), perfection: bucket() };

  QUESTIONS.forEach((question) => {
    const raw = Number(answers[question.id] ?? 3);
    const normalized = (raw - 3) / 2;
    const scaled = ((raw - 1) / 4) * 100;
    addAxis(axes.x, normalized, question.axis.x);
    addAxis(axes.y, normalized, question.axis.y);
    if (question.style) {
      styles[question.style].sum += scaled;
      styles[question.style].weight += 1;
    }
    if (question.risk) {
      risks[question.risk].sum += scaled;
      risks[question.risk].weight += 1;
    }
  });

  return {
    x: axisScore(axes.x),
    y: axisScore(axes.y),
    styles: Object.fromEntries(Object.entries(styles).map(([key, value]) => [key, scaleScore(value)])),
    risks: Object.fromEntries(Object.entries(risks).map(([key, value]) => [key, scaleScore(value)]))
  };
}

function topEntry(values) {
  return Object.entries(values).sort((a, b) => b[1] - a[1])[0];
}

function getQuadrant(scores) {
  const highX = scores.x >= SCORE_THRESHOLD;
  const highY = scores.y >= SCORE_THRESHOLD;
  if (highX && highY) return QUADRANTS.trustedExecutor;
  if (highX && !highY) return QUADRANTS.teamAlly;
  if (!highX && highY) return QUADRANTS.performanceDriver;
  return QUADRANTS.resetNeeded;
}

function render() {
  root.innerHTML = state.screen === "login" ? renderLogin() : renderAuthenticatedShell();
}

function renderLogin() {
  return `
    <main class="login-page">
      <div class="login-frame">
        <header class="login-brand">
          <span>kakao</span>
          <button class="link-button" type="button" data-action="fill-admin">관리자 데모</button>
        </header>
        <section class="login-card" aria-labelledby="loginTitle">
          <p class="eyebrow">Frontline Leadership Compass</p>
          <h1 id="loginTitle">리더십 자가 진단 프로그램</h1>
          <div class="segmented" role="tablist" aria-label="접속 유형">
            <button class="${state.loginRole === "leader" ? "is-active" : ""}" type="button" data-action="set-login-role" data-role="leader">응시자</button>
            <button class="${state.loginRole === "admin" ? "is-active" : ""}" type="button" data-action="set-login-role" data-role="admin">관리자</button>
          </div>
          <div class="login-form">
            <label>
              <span>ID</span>
              <input id="loginId" autocomplete="username" placeholder="${state.loginRole === "leader" ? "예: leader01" : "예: admin"}" />
            </label>
            <label>
              <span>${state.loginRole === "leader" ? "초대코드" : "관리자 코드"}</span>
              <input id="loginCode" autocomplete="one-time-code" placeholder="${state.loginRole === "leader" ? "예: LDR-2401" : "예: Org.BP"}" />
            </label>
            <button class="primary-button wide" type="button" data-action="login">로그인</button>
          </div>
          ${state.loginError ? `<div class="login-error"><strong>허용되지 않은 접근입니다.</strong><span>관리자에게 문의바랍니다.</span></div>` : ""}
        </section>
        <footer class="login-footer">
          <span>문의 : Org.BP</span>
          <span>프로토타입 접속 정보: 응시자 leader01 / LDR-2401, 관리자 admin / Org.BP</span>
        </footer>
      </div>
    </main>
  `;
}

function renderAuthenticatedShell() {
  const isAdmin = state.session.role === "admin";
  const title = isAdmin ? "관리자 콘솔" : "리더십 자가 진단";
  return `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <span class="brand-mark">LC</span>
          <div>
            <strong>${title}</strong>
            <small>${isAdmin ? "Invitation & report management" : "Authorized assessment"}</small>
          </div>
        </div>
        <nav class="nav">
          ${isAdmin ? renderAdminNav() : renderLeaderNav()}
        </nav>
        <div class="sidebar-note">
          <strong>${isAdmin ? "관리자 권한" : "접속 인증 완료"}</strong>
          <p>${isAdmin ? "리더별 ID와 초대코드를 등록하고, 응시 이력과 리포트를 관리합니다." : "관리자가 발급한 ID와 초대코드가 확인된 사람만 응시할 수 있습니다."}</p>
        </div>
        <button class="ghost-button inverse" type="button" data-action="logout">로그아웃</button>
      </aside>
      <main class="main">
        ${isAdmin ? renderAdminMain() : renderLeaderMain()}
      </main>
    </div>
  `;
}

function renderAdminNav() {
  return [
    ["dashboard", "대시보드"],
    ["invites", "초대 관리"],
    ["reports", "리포트 조회"],
    ["design", "문항 설계"]
  ].map(([view, label]) => `<button class="nav-button ${state.view === view ? "is-active" : ""}" type="button" data-action="set-view" data-view="${view}">${label}</button>`).join("");
}

function renderLeaderNav() {
  return [
    ["survey", "설문 응시"],
    ["myReports", "내 리포트"]
  ].map(([view, label]) => `<button class="nav-button ${state.view === view ? "is-active" : ""}" type="button" data-action="set-view" data-view="${view}">${label}</button>`).join("");
}

function renderLeaderMain() {
  const invite = getInvite(state.session.leaderId);
  if (!invite) return `<section class="empty">초대 정보가 없습니다. 관리자에게 문의하세요.</section>`;
  if (state.view === "myReports") return renderMyReports(invite);
  if (state.view === "leaderReport") return renderReportView(getResultById(state.selectedResultId), false);
  return renderSurvey(invite);
}

function renderAdminMain() {
  if (state.view === "invites") return renderInviteManagement();
  if (state.view === "reports") return renderAdminReports();
  if (state.view === "design") return renderDesign();
  return renderDashboard();
}

function renderPageHeader(title, subtitle, actions = "") {
  return `
    <header class="topbar">
      <div>
        <p class="eyebrow">${escapeHtml(subtitle)}</p>
        <h2>${escapeHtml(title)}</h2>
      </div>
      <div class="topbar-actions">${actions}</div>
    </header>
  `;
}

function renderSurvey(invite) {
  const start = state.surveyPage * PAGE_SIZE;
  const pageQuestions = QUESTIONS.slice(start, start + PAGE_SIZE);
  const answered = Object.keys(state.answers).length;
  const progress = Math.round((answered / QUESTIONS.length) * 100);
  const attempts = getLeaderResults(invite.leaderId).length;
  const isLastPage = start + PAGE_SIZE >= QUESTIONS.length;
  const pageMissingCount = pageQuestions.filter((question) => state.missingQuestionIds.includes(question.id)).length;

  return `
    ${renderPageHeader("설문 응시", `${invite.name} · ${invite.team} · ${attempts + 1}회차 응시`, `<button class="ghost-button" type="button" data-action="sample-fill">샘플 응답</button>`)}
    <section class="panel pad">
      <div class="progress-meta">
        <span>${answered}/${QUESTIONS.length}개 응답</span>
        <span>${progress}%</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width: ${progress}%"></div></div>
    </section>
    <section class="panel pad">
      <h3>${start + 1}-${Math.min(start + PAGE_SIZE, QUESTIONS.length)}번 문항</h3>
      ${pageMissingCount ? `<div class="validation-note">응답하지 않은 문항이 있습니다. 붉게 표시된 문항을 먼저 선택해 주세요.</div>` : ""}
      <div class="question-list">
        ${pageQuestions.map(renderQuestion).join("")}
      </div>
      <div class="button-row">
        <button class="secondary-button" type="button" data-action="prev-page" ${state.surveyPage === 0 ? "disabled" : ""}>이전</button>
        ${isLastPage
          ? `<button class="primary-button" type="button" data-action="submit-survey">제출하고 리포트 보기</button>`
          : `<button class="secondary-button" type="button" data-action="next-page">다음</button>`}
      </div>
    </section>
  `;
}

function renderQuestion(question) {
  const isMissing = state.missingQuestionIds.includes(question.id);
  return `
    <article class="question-card ${isMissing ? "is-missing" : ""}">
      <div class="question-number">${question.id}</div>
      <div>
        <p>${escapeHtml(question.text)}</p>
        <div class="likert">
          ${SCALE.map((scale) => `
            <label class="${Number(state.answers[question.id]) === scale.value ? "is-selected" : ""}">
              <input type="radio" name="q-${question.id}" value="${scale.value}" ${Number(state.answers[question.id]) === scale.value ? "checked" : ""} />
              <span>${scale.label}</span>
            </label>
          `).join("")}
        </div>
        ${isMissing ? `<span class="question-alert">응답을 선택해 주세요.</span>` : ""}
      </div>
    </article>
  `;
}

function renderMyReports(invite) {
  const results = getLeaderResults(invite.leaderId);
  return `
    ${renderPageHeader("내 리포트", `${invite.name}님의 응시 이력`, `<button class="primary-button" type="button" data-action="new-attempt">다시 응시하기</button>`)}
    ${results.length ? `<section class="grid-2">${results.map((result) => renderResultCard(result, false)).join("")}</section>` : `<section class="empty">아직 완료된 리포트가 없습니다.</section>`}
  `;
}

function renderDashboard() {
  const invites = getInvites();
  const latest = getLatestResults();
  const selectedLeader = getInvite(state.selectedLeaderId) || invites[0];
  const selectedResult = selectedLeader ? getLeaderResults(selectedLeader.leaderId)[0] : null;
  const averages = averageScores(latest);
  const completed = new Set(getResults().map((result) => result.leaderId)).size;

  return `
    ${renderPageHeader("관리자 대시보드", "초대 대상과 최신 리더십 결과를 한눈에 봅니다", `<button class="primary-button" type="button" data-action="set-view" data-view="invites">초대 대상 등록</button>`)}
    <section class="grid-4">
      <div class="stat"><strong>${invites.length}</strong><span>등록 리더</span></div>
      <div class="stat"><strong>${completed}</strong><span>응시 완료 리더</span></div>
      <div class="stat"><strong>${averages.x}</strong><span>평균 현장 신뢰</span></div>
      <div class="stat"><strong>${averages.y}</strong><span>평균 상위 얼라인</span></div>
    </section>
    <section class="split">
      <div class="panel pad">
        <h3>리더십 2x2 맵</h3>
        ${renderMatrix(latest, selectedResult?.id)}
      </div>
      <div class="panel pad">
        <h3>리더 목록</h3>
        <div class="result-list">
          ${invites.map((invite) => renderLeaderButton(invite, invite.leaderId === selectedLeader?.leaderId)).join("")}
        </div>
      </div>
    </section>
    ${selectedResult ? renderReportView(selectedResult, true, "요약 리포트") : `<section class="empty">선택한 리더의 응시 결과가 아직 없습니다.</section>`}
  `;
}

function renderLeaderButton(invite, selected) {
  const results = getLeaderResults(invite.leaderId);
  const latest = results[0];
  const typeName = latest ? getQuadrant(latest.scores).name : "미응시";
  return `
    <button class="result-button ${selected ? "is-selected" : ""}" type="button" data-action="select-leader" data-leader-id="${invite.leaderId}">
      <strong>${escapeHtml(invite.name)} <span class="mini">${results.length}회</span></strong>
      <small>${escapeHtml(invite.leaderId)} · ${escapeHtml(invite.team)} · ${typeName}</small>
    </button>
  `;
}

function renderInviteManagement() {
  const invites = getInvites();
  return `
    ${renderPageHeader("초대 관리", "응시 가능한 리더 ID와 초대코드를 등록합니다", `<button class="secondary-button" type="button" data-action="reset-demo">데모 초기화</button>`)}
    <section class="panel pad">
      <h3>새 리더 등록</h3>
      <div class="grid-5 invite-form">
        ${renderInput("leaderId", "ID", "예: leader04")}
        ${renderInput("code", "초대코드", "예: LDR-2404")}
        ${renderInput("name", "이름", "예: 홍길동")}
        ${renderInput("team", "조직/팀", "예: CX 운영")}
        ${renderInput("role", "역할", "예: 파트 리더")}
      </div>
      <div class="button-row">
        <button class="primary-button" type="button" data-action="save-invite">등록</button>
      </div>
    </section>
    <section class="panel pad">
      <h3>등록된 리더</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>초대코드</th>
              <th>이름/조직</th>
              <th>응시</th>
              <th>상태</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            ${invites.map((invite) => {
              const resultCount = getLeaderResults(invite.leaderId).length;
              return `
                <tr>
                  <td>${escapeHtml(invite.leaderId)}</td>
                  <td><code>${escapeHtml(invite.code)}</code></td>
                  <td><strong>${escapeHtml(invite.name)}</strong><br><span class="muted">${escapeHtml(invite.team)} · ${escapeHtml(invite.role)}</span></td>
                  <td>${resultCount}회</td>
                  <td><span class="badge ${invite.active ? "good" : "bad"}">${invite.active ? "활성" : "중지"}</span></td>
                  <td>
                    <button class="table-button" type="button" data-action="toggle-invite" data-leader-id="${invite.leaderId}">${invite.active ? "중지" : "활성"}</button>
                    <button class="table-button" type="button" data-action="copy-invite" data-leader-id="${invite.leaderId}">안내 보기</button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderInput(name, label, placeholder) {
  return `
    <label class="field">
      <span>${label}</span>
      <input data-form="${name}" value="${escapeHtml(state.inviteForm[name])}" placeholder="${placeholder}" />
    </label>
  `;
}

function renderAdminReports() {
  const invites = getInvites();
  const selectedLeader = getInvite(state.selectedLeaderId) || invites[0];
  const results = selectedLeader ? getLeaderResults(selectedLeader.leaderId) : [];
  const selectedResult = getResultById(state.selectedResultId) || results[0];
  return `
    ${renderPageHeader("리포트 조회", "리더별 여러 회차 리포트와 derailer를 확인합니다", selectedResult ? `<button class="primary-button" type="button" data-action="print-report">리포트 인쇄</button>` : "")}
    <section class="split">
      <div class="panel pad">
        <h3>리더 선택</h3>
        <div class="result-list">${invites.map((invite) => renderLeaderButton(invite, invite.leaderId === selectedLeader?.leaderId)).join("")}</div>
      </div>
      <div class="panel pad">
        <h3>${selectedLeader ? escapeHtml(selectedLeader.name) : "리더"} 응시 이력</h3>
        <div class="result-list">
          ${results.length ? results.map((result) => renderResultHistoryButton(result, selectedResult?.id === result.id)).join("") : `<div class="empty small">응시 결과가 없습니다.</div>`}
        </div>
      </div>
    </section>
    ${selectedResult ? renderReportView(selectedResult, true) : ""}
  `;
}

function renderResultHistoryButton(result, selected) {
  const quadrant = getQuadrant(result.scores);
  return `
    <button class="result-button ${selected ? "is-selected" : ""}" type="button" data-action="select-result" data-result-id="${result.id}">
      <strong>${result.attempt}회차 · ${quadrant.name}</strong>
      <small>${formatDate(result.createdAt)} · X ${result.scores.x} / Y ${result.scores.y}</small>
    </button>
  `;
}

function renderResultCard(result, adminMode) {
  const quadrant = getQuadrant(result.scores);
  const [riskKey, riskScore] = topEntry(result.scores.risks);
  return `
    <article class="panel pad">
      <span class="badge ${quadrant.tone}">${quadrant.badge}</span>
      <h3>${result.attempt}회차 · ${quadrant.name}</h3>
      <p class="muted">${formatDate(result.createdAt)}</p>
      <p>${quadrant.summary}</p>
      <p><strong>주요 derailer:</strong> ${DERAILERS[riskKey].name} ${riskScore}점</p>
      <button class="secondary-button" type="button" data-action="${adminMode ? "select-result" : "open-my-report"}" data-result-id="${result.id}">리포트 보기</button>
    </article>
  `;
}

function renderReportView(result, adminMode, heading = "개인 리포트") {
  if (!result) return `<section class="empty">리포트가 없습니다.</section>`;
  const invite = getInvite(result.leaderId);
  const quadrant = getQuadrant(result.scores);
  const [styleKey, styleScore] = topEntry(result.scores.styles);
  const [riskKey, riskScore] = topEntry(result.scores.risks);
  const style = STYLES[styleKey];
  const derailer = DERAILERS[riskKey];

  return `
    <section class="report-block">
      <div class="report-title">
        <div>
          <p class="eyebrow">${adminMode ? "관리자 조회" : "응시자 리포트"} · ${formatDate(result.createdAt)}</p>
          <h2>${heading}: ${escapeHtml(invite?.name || result.leaderId)}</h2>
        </div>
        <span class="badge ${quadrant.tone}">${quadrant.badge}</span>
      </div>
      <section class="split">
        <div class="panel pad">
          <h3>${quadrant.name}</h3>
          <p>${quadrant.summary}</p>
          <div class="grid-2">
            <div class="stat"><strong>${result.scores.x}</strong><span>현장 신뢰 X축</span></div>
            <div class="stat"><strong>${result.scores.y}</strong><span>상위 얼라인 Y축</span></div>
          </div>
        </div>
        <div class="panel pad">${renderMatrix([result], result.id, true)}</div>
      </section>
      <section class="grid-3">
        <article class="panel pad">
          <h3>주요 기질: ${style.name}</h3>
          <p>${style.line}</p>
          <p class="muted">점수 ${styleScore}점. ${style.watch}</p>
        </article>
        <article class="panel pad">
          <h3>취약 derailer: ${derailer.name}</h3>
          <p>${derailer.line}</p>
          <p class="muted">위험도 ${riskScore}점. 높을수록 압박 상황에서 반복될 가능성이 큽니다.</p>
        </article>
        <article class="panel pad">
          <h3>관리자 관점</h3>
          <p>${quadrant.managerLens}</p>
        </article>
      </section>
      <section class="split">
        <div class="panel pad">
          <h3>점수 상세</h3>
          <div class="meter-list">
            ${renderMeter("현장 신뢰", result.scores.x)}
            ${renderMeter("상위 얼라인", result.scores.y)}
            ${Object.entries(result.scores.styles).map(([key, value]) => renderMeter(`${STYLES[key].name} 기질`, value)).join("")}
          </div>
        </div>
        <div class="panel pad">
          <h3>Derailer 위험도</h3>
          <div class="meter-list">
            ${Object.entries(result.scores.risks).map(([key, value]) => renderMeter(DERAILERS[key].name, value, value >= 70 ? "bad" : value >= 55 ? "warn" : "good")).join("")}
          </div>
        </div>
      </section>
      <section class="panel pad">
        <h3>30일 행동 실험</h3>
        <ul class="action-list">
          ${quadrant.actions.map((action) => `<li>${action}</li>`).join("")}
          <li>${derailer.action}</li>
        </ul>
      </section>
    </section>
  `;
}

function renderMeter(label, value, tone = "good") {
  return `
    <div class="meter">
      <div class="meter-label"><span>${escapeHtml(label)}</span><strong>${value}</strong></div>
      <div class="meter-track"><div class="meter-fill ${tone}" style="width: ${value}%"></div></div>
    </div>
  `;
}

function renderMatrix(results, selectedId, small = false) {
  const dots = results.map((result) => {
    const invite = getInvite(result.leaderId);
    return `
      <span
        class="dot ${result.id === selectedId ? "selected" : ""}"
        style="left: ${clamp(result.scores.x, 4, 96)}%; bottom: ${clamp(result.scores.y, 4, 96)}%;"
        title="${escapeHtml(invite?.name || result.leaderId)}"
      ></span>
    `;
  }).join("");
  return `
    <div class="matrix ${small ? "small" : ""}">
      <div class="quadrant q-top-left">성과 압박 리더</div>
      <div class="quadrant q-top-right">신뢰받는 실행 리더</div>
      <div class="quadrant q-bottom-left">재정렬 필요 리더</div>
      <div class="quadrant q-bottom-right">현장 친화 리더</div>
      <span class="axis-label axis-x">현장 신뢰 높음</span>
      <span class="axis-label axis-y">상위 얼라인 높음</span>
      ${dots}
    </div>
  `;
}

function renderDesign() {
  return `
    ${renderPageHeader("문항 설계", "상용 문항을 복제하지 않은 오리지널 리더십 진단 구조", "")}
    <section class="grid-4">
      <div class="stat"><strong>X</strong><span>동료·팀원 관점의 현장 신뢰</span></div>
      <div class="stat"><strong>Y</strong><span>상위 리더 관점의 성과 얼라인</span></div>
      <div class="stat"><strong>4</strong><span>결과 유형</span></div>
      <div class="stat"><strong>40</strong><span>설문 문항</span></div>
    </section>
    <section class="panel pad">
      <h3>문항과 관리자 해석</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>번호</th><th>문항</th><th>영역</th><th>점수 기여</th><th>관리자 해석</th></tr>
          </thead>
          <tbody>
            ${QUESTIONS.map((question) => `
              <tr>
                <td>${question.id}</td>
                <td>${escapeHtml(question.text)}</td>
                <td>${escapeHtml(question.domain)}</td>
                <td>${axisLabel(question)}</td>
                <td>${escapeHtml(question.intent)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function axisLabel(question) {
  const labels = [];
  if (question.axis.x) labels.push(`X ${question.axis.x > 0 ? "+" : ""}${question.axis.x}`);
  if (question.axis.y) labels.push(`Y ${question.axis.y > 0 ? "+" : ""}${question.axis.y}`);
  if (question.style) labels.push(STYLES[question.style].name);
  if (question.risk) labels.push(DERAILERS[question.risk].name);
  return labels.map((label) => `<span class="badge">${label}</span>`).join(" ");
}

function averageScores(results) {
  if (!results.length) return { x: 0, y: 0 };
  const sum = results.reduce((acc, result) => {
    acc.x += result.scores.x;
    acc.y += result.scores.y;
    return acc;
  }, { x: 0, y: 0 });
  return { x: Math.round(sum.x / results.length), y: Math.round(sum.y / results.length) };
}

function handleLogin() {
  const loginId = root.querySelector("#loginId")?.value.trim();
  const loginCode = root.querySelector("#loginCode")?.value.trim();
  state.loginError = "";

  if (state.loginRole === "admin") {
    if (loginId === ADMIN_ACCOUNT.id && loginCode === ADMIN_ACCOUNT.code) {
      state.session = { role: "admin" };
      state.screen = "app";
      state.view = "dashboard";
      state.selectedLeaderId = getInvites()[0]?.leaderId || "";
    } else {
      state.loginError = "denied";
    }
    render();
    return;
  }

  const invite = getInvites().find((item) => item.leaderId === loginId && item.code === loginCode && item.active);
  if (invite) {
    state.session = { role: "leader", leaderId: invite.leaderId };
    state.screen = "app";
    state.view = "survey";
    state.surveyPage = 0;
    state.answers = {};
    state.missingQuestionIds = [];
  } else {
    state.loginError = "denied";
  }
  render();
}

function getCurrentPageMissingIds() {
  const start = state.surveyPage * PAGE_SIZE;
  return QUESTIONS.slice(start, start + PAGE_SIZE)
    .filter((question) => !state.answers[question.id])
    .map((question) => question.id);
}

function validateCurrentSurveyPage() {
  const missingIds = getCurrentPageMissingIds();
  state.missingQuestionIds = missingIds;
  return missingIds.length === 0;
}

function submitSurvey() {
  const missing = QUESTIONS.filter((question) => !state.answers[question.id]);
  if (missing.length) {
    state.surveyPage = Math.floor((missing[0].id - 1) / PAGE_SIZE);
    state.missingQuestionIds = QUESTIONS.slice(state.surveyPage * PAGE_SIZE, state.surveyPage * PAGE_SIZE + PAGE_SIZE)
      .filter((question) => !state.answers[question.id])
      .map((question) => question.id);
    render();
    return;
  }

  const leaderId = state.session.leaderId;
  const attempt = getLeaderResults(leaderId).length + 1;
  const result = {
    id: uid(),
    leaderId,
    attempt,
    createdAt: new Date().toISOString(),
    answers: { ...state.answers },
    scores: calculateScores(state.answers)
  };
  saveResults([result, ...getResults()]);
  state.selectedResultId = result.id;
  state.answers = {};
  state.missingQuestionIds = [];
  state.surveyPage = 0;
  state.view = "leaderReport";
  render();
}

function saveInvite() {
  const form = { ...state.inviteForm };
  if (!form.leaderId || !form.code || !form.name) return;
  const invites = getInvites();
  const exists = invites.some((invite) => invite.leaderId === form.leaderId);
  const next = exists
    ? invites.map((invite) => invite.leaderId === form.leaderId ? { ...invite, ...form, active: true } : invite)
    : [{ ...form, active: true, createdAt: new Date().toISOString() }, ...invites];
  saveInvites(next);
  state.inviteForm = { leaderId: "", code: "", name: "", team: "", role: "" };
  state.selectedLeaderId = form.leaderId;
  render();
}

function sampleFill() {
  const pattern = [4, 5, 4, 3, 5, 4, 4, 5, 4, 4, 4, 4, 3, 4, 4, 3, 4, 4, 4, 5, 2, 2, 2, 2, 2, 2, 3, 2, 2, 3, 2, 2, 4, 4, 4, 4, 4, 5, 4, 4];
  QUESTIONS.forEach((question, index) => {
    state.answers[question.id] = pattern[index];
  });
  state.missingQuestionIds = [];
  render();
}

root.addEventListener("input", (event) => {
  if (event.target.dataset.form) {
    state.inviteForm[event.target.dataset.form] = event.target.value;
  }
});

root.addEventListener("change", (event) => {
  if (event.target.name?.startsWith("q-")) {
    const questionId = Number(event.target.name.replace("q-", ""));
    state.answers[questionId] = Number(event.target.value);
    state.missingQuestionIds = state.missingQuestionIds.filter((id) => id !== questionId);
    render();
  }
});

root.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "set-login-role") {
    state.loginRole = target.dataset.role;
    state.loginError = "";
    render();
  }

  if (action === "fill-admin") {
    state.loginRole = "admin";
    state.loginError = "";
    render();
    root.querySelector("#loginId").value = ADMIN_ACCOUNT.id;
    root.querySelector("#loginCode").value = ADMIN_ACCOUNT.code;
  }

  if (action === "login") handleLogin();
  if (action === "logout") {
    state.screen = "login";
    state.session = null;
    state.loginRole = "leader";
    state.loginError = "";
    render();
  }
  if (action === "set-view") {
    state.view = target.dataset.view;
    render();
  }
  if (action === "prev-page") {
    state.surveyPage = clamp(state.surveyPage - 1, 0, 3);
    state.missingQuestionIds = [];
    render();
  }
  if (action === "next-page") {
    if (validateCurrentSurveyPage()) {
      state.surveyPage = clamp(state.surveyPage + 1, 0, 3);
      state.missingQuestionIds = [];
    }
    render();
  }
  if (action === "sample-fill") sampleFill();
  if (action === "submit-survey") submitSurvey();
  if (action === "new-attempt") {
    state.view = "survey";
    state.answers = {};
    state.missingQuestionIds = [];
    state.surveyPage = 0;
    render();
  }
  if (action === "open-my-report") {
    state.selectedResultId = target.dataset.resultId;
    state.view = "leaderReport";
    render();
  }
  if (action === "select-leader") {
    state.selectedLeaderId = target.dataset.leaderId;
    const latest = getLeaderResults(state.selectedLeaderId)[0];
    state.selectedResultId = latest?.id || null;
    render();
  }
  if (action === "select-result") {
    state.selectedResultId = target.dataset.resultId;
    render();
  }
  if (action === "save-invite") saveInvite();
  if (action === "toggle-invite") {
    saveInvites(getInvites().map((invite) => invite.leaderId === target.dataset.leaderId ? { ...invite, active: !invite.active } : invite));
    render();
  }
  if (action === "copy-invite") {
    const invite = getInvite(target.dataset.leaderId);
    if (invite) alert(`${invite.name}님 안내 정보\nID: ${invite.leaderId}\n초대코드: ${invite.code}`);
  }
  if (action === "reset-demo") {
    writeStore(KEYS.invites, SEED_INVITES);
    writeStore(KEYS.results, SEED_RESULTS);
    state.selectedLeaderId = "leader01";
    render();
  }
  if (action === "print-report") window.print();
});

ensureSeedData();
render();
