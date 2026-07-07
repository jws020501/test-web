/* 공통 스크립트: 헤더/푸터/광고 슬롯/관련 콘텐츠 자동 삽입 + 퀴즈 엔진 */

const PAGES = [
  { file: "salary.html", emoji: "💰", title: "연봉 실수령액 계산기", desc: "세후 월급이 얼마인지 바로 확인", cat: "계산기" },
  { file: "bmi.html", emoji: "⚖️", title: "BMI 계산기", desc: "키·몸무게로 비만도 측정", cat: "계산기" },
  { file: "age.html", emoji: "🎂", title: "만 나이 계산기", desc: "생일 기준 만 나이 계산", cat: "계산기" },
  { file: "dday.html", emoji: "📅", title: "디데이 계산기", desc: "시험·기념일까지 남은 날짜", cat: "계산기" },
  { file: "loan.html", emoji: "🏦", title: "대출 이자 계산기", desc: "원리금균등 월 상환액 계산", cat: "계산기" },
  { file: "severance.html", emoji: "💼", title: "퇴직금 계산기", desc: "예상 퇴직금 미리 확인", cat: "계산기" },
  { file: "military.html", emoji: "🎖️", title: "전역일 계산기", desc: "입대일로 전역일과 남은 복무일 계산", cat: "계산기" },
  { file: "lotto.html", emoji: "🍀", title: "로또 번호 생성기", desc: "행운의 번호 5게임 자동 생성", cat: "운세·행운" },
  { file: "fortune.html", emoji: "🔮", title: "오늘의 운세", desc: "생년월일로 보는 오늘의 총운", cat: "운세·행운" },
  { file: "tarot.html", emoji: "🃏", title: "타로 카드 뽑기", desc: "카드 한 장으로 보는 오늘의 메시지", cat: "운세·행운" },
  { file: "mbti.html", emoji: "🧠", title: "초간단 MBTI 테스트", desc: "12문항으로 알아보는 성격 유형", cat: "심리·능력 테스트" },
  { file: "love.html", emoji: "💘", title: "연애 스타일 테스트", desc: "나의 연애 유형은?", cat: "심리·능력 테스트" },
  { file: "color-test.html", emoji: "🎨", title: "색상 구별 능력 테스트", desc: "다른 색 하나를 찾아라!", cat: "심리·능력 테스트" },
  { file: "reaction.html", emoji: "⚡", title: "반응속도 테스트", desc: "초록불이 켜지면 클릭!", cat: "심리·능력 테스트" },
  { file: "memory.html", emoji: "🧩", title: "기억력 카드 게임", desc: "같은 그림 짝 맞추기", cat: "심리·능력 테스트" },
  { file: "typing.html", emoji: "⌨️", title: "타자 속도 테스트", desc: "1분 타자 속도 측정", cat: "심리·능력 테스트" },
  { file: "quiz-common.html", emoji: "📚", title: "상식 퀴즈", desc: "국민 상식 10문제 도전", cat: "퀴즈" },
  { file: "quiz-nonsense.html", emoji: "😜", title: "넌센스 퀴즈", desc: "뇌를 말랑하게, 넌센스 10문제", cat: "퀴즈" },
  { file: "quiz-idiom.html", emoji: "📜", title: "사자성어 퀴즈", desc: "뜻을 보고 사자성어 맞히기", cat: "퀴즈" },
  { file: "quiz-spelling.html", emoji: "✏️", title: "맞춤법 퀴즈", desc: "헷갈리는 맞춤법 10문제", cat: "퀴즈" },
  { file: "quiz-capital.html", emoji: "🌍", title: "세계 수도 퀴즈", desc: "나라 이름 보고 수도 맞히기", cat: "퀴즈" },
  { file: "ladder.html", emoji: "🪜", title: "사다리타기", desc: "여럿이서 내기 정하기 (멀티유저)", cat: "게임·도구" },
  { file: "roulette.html", emoji: "🎡", title: "돌림판 룰렛", desc: "점심 메뉴·벌칙 정하기 (멀티유저)", cat: "게임·도구" },
  { file: "quotes.html", emoji: "💬", title: "랜덤 명언 뽑기", desc: "오늘의 명언 한 스푼", cat: "게임·도구" },
  { file: "char-count.html", emoji: "🔤", title: "글자수 세기", desc: "자소서 글자수·공백 체크", cat: "게임·도구" },
  { file: "unit.html", emoji: "📏", title: "단위 변환기", desc: "길이·무게·온도·평수 변환", cat: "게임·도구" },
  { file: "password.html", emoji: "🔐", title: "비밀번호 생성기", desc: "안전한 랜덤 비밀번호 만들기", cat: "게임·도구" },
  { file: "rps.html", emoji: "✊", title: "가위바위보 대전", desc: "컴퓨터와 연승 대결", cat: "게임·도구" },
  { file: "baseball.html", emoji: "⚾", title: "숫자야구 게임", desc: "3자리 숫자를 추리하라", cat: "게임·도구" },
  { file: "food.html", emoji: "🍽️", title: "오늘 뭐 먹지?", desc: "메뉴 고민 끝, 랜덤 추천", cat: "게임·도구" },
];

const IN_PAGES_DIR = location.pathname.indexOf("/pages/") !== -1;
const PREFIX = IN_PAGES_DIR ? "../" : "";
const PAGE_PREFIX = IN_PAGES_DIR ? "" : "pages/";

function adBox(id) {
  return (
    '<div class="ad-box" id="' + id + '"><div class="ad-inner">광고 영역 (AD)<br>' +
    "<!-- 이 자리에 애드센스 등 광고 코드를 붙여넣으세요 -->" +
    "여기에 광고 코드를 넣으세요</div></div>"
  );
}

function tileHTML(p) {
  return (
    '<a class="tile" href="' + PAGE_PREFIX + p.file + '">' +
    '<span class="emoji">' + p.emoji + "</span>" +
    '<span class="t-title">' + p.title + "</span>" +
    '<span class="t-desc">' + p.desc + "</span></a>"
  );
}

function injectLayout() {
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="inner">' +
    '<a class="site-logo" href="' + PREFIX + 'index.html">심심풀이<span>랜드</span> 🎈</a>' +
    '<nav class="site-nav">' +
    '<a href="' + PREFIX + 'index.html#계산기">계산기</a>' +
    '<a href="' + PREFIX + 'index.html#운세·행운">운세</a>' +
    '<a href="' + PREFIX + 'index.html#심리·능력 테스트">테스트</a>' +
    '<a href="' + PREFIX + 'index.html#퀴즈">퀴즈</a>' +
    '<a href="' + PREFIX + 'index.html#게임·도구">게임</a>' +
    "</nav></div>";
  document.body.insertBefore(header, document.body.firstChild);

  // 상단 광고
  header.insertAdjacentHTML("afterend", adBox("ad-top"));

  const main = document.querySelector("main");

  // 관련 콘텐츠 (내부 순환으로 체류시간 증대)
  const current = location.pathname.split("/").pop();
  const others = PAGES.filter(function (p) { return p.file !== current; });
  shuffleArr(others);
  if (main && IN_PAGES_DIR) {
    const rel = document.createElement("section");
    rel.className = "related";
    rel.innerHTML =
      "<h2>🔥 이런 것도 해보세요</h2><div class=\"grid\">" +
      others.slice(0, 6).map(tileHTML).join("") +
      "</div>";
    main.insertAdjacentElement("afterend", rel);
    rel.insertAdjacentHTML("beforebegin", adBox("ad-bottom"));
  } else if (main) {
    main.insertAdjacentHTML("afterend", adBox("ad-bottom"));
  }

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    "<p><strong>심심풀이랜드</strong> — 매일 놀러오는 킬링타임 놀이터</p>" +
    "<p>본 사이트의 계산 결과와 테스트는 재미와 참고용이며 법적 효력이 없습니다.</p>";
  document.body.appendChild(footer);
}

/* ---------- 유틸 ---------- */
function $(sel) { return document.querySelector(sel); }
function shuffleArr(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function comma(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

/* ---------- 퀴즈 엔진 ----------
   questions: [{q, choices:[...], answer: index, note?}] */
function initQuiz(el, questions, opts) {
  opts = opts || {};
  const qs = opts.shuffle === false ? questions.slice() : shuffleArr(questions.slice());
  let idx = 0, score = 0;

  function render() {
    if (idx >= qs.length) return renderResult();
    const q = qs[idx];
    el.innerHTML =
      '<div class="quiz-meta"><span>문제 ' + (idx + 1) + " / " + qs.length +
      '</span><span>점수 ' + score + "</span></div>" +
      '<div class="progress"><div style="width:' + (idx / qs.length) * 100 + '%"></div></div>' +
      '<div class="quiz-q">' + q.q + "</div>" +
      '<div class="choices">' +
      q.choices.map(function (c, i) {
        return '<button class="choice" data-i="' + i + '">' + c + "</button>";
      }).join("") +
      "</div><div class=\"muted mt\" id=\"quiz-note\"></div>";
    el.querySelectorAll(".choice").forEach(function (btn) {
      btn.addEventListener("click", function () { answer(parseInt(btn.dataset.i, 10)); });
    });
  }

  function answer(i) {
    const q = qs[idx];
    el.querySelectorAll(".choice").forEach(function (btn, bi) {
      btn.disabled = true;
      if (bi === q.answer) btn.classList.add("correct");
      else if (bi === i) btn.classList.add("wrong");
    });
    if (i === q.answer) score++;
    if (q.note) $("#quiz-note").textContent = "💡 " + q.note;
    const next = document.createElement("button");
    next.className = "btn mt";
    next.textContent = idx === qs.length - 1 ? "결과 보기" : "다음 문제";
    next.addEventListener("click", function () { idx++; render(); });
    el.appendChild(next);
  }

  function renderResult() {
    const rate = score / qs.length;
    let msg;
    if (rate === 1) msg = "🏆 만점! 당신은 이 분야의 지배자!";
    else if (rate >= 0.8) msg = "🎉 훌륭해요! 상위권 실력입니다.";
    else if (rate >= 0.5) msg = "😊 나쁘지 않아요. 한 번 더 도전!";
    else msg = "😅 아쉬워요... 다시 도전해서 만점에 도전해보세요!";
    el.innerHTML =
      '<div class="big-display">' + score + " / " + qs.length + "점</div>" +
      '<p class="center" style="font-size:1.05rem;font-weight:700">' + msg + "</p>" +
      '<div class="center"><button class="btn" id="quiz-retry">🔄 다시 도전하기</button></div>';
    $("#quiz-retry").addEventListener("click", function () {
      idx = 0; score = 0; shuffleArr(qs); render();
    });
  }

  render();
}

document.addEventListener("DOMContentLoaded", injectLayout);
