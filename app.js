const lessons = [
  {
    week: "1주",
    title: "과정 소개와 AI 실습 환경 세팅",
    summary: "구글 계정 확인, 크롬 세팅",
    detail: "수강 희망 내용을 나누고 구글 계정, 크롬 활용법 등 이후 실습에 필요한 기본 환경을 준비합니다."
  },
  {
    week: "2주",
    title: "인공지능 이론",
    summary: "AI 역사, 시장 동향, ChatGPT 기본",
    detail: "AI의 역사와 시장 동향, 원리와 용어를 살펴보고 ChatGPT 맞춤 설정과 기본 조작법을 익힙니다."
  },
  {
    week: "3주",
    title: "텍스트 생성 1",
    summary: "ChatGPT 사용법, GPTs 활용",
    detail: "ChatGPT 사용법을 익히고 GPTs 소개, GPT 검색과 활용 흐름을 실습합니다."
  },
  {
    week: "4주",
    title: "텍스트 생성 2",
    summary: "프롬프트 엔지니어링",
    detail: "좋은 결과를 얻기 위한 프롬프트 작성법과 주요 기법을 배우고 ChatGPT와 Gemini를 비교합니다."
  },
  {
    week: "5주",
    title: "텍스트 생성 3",
    summary: "Gemini, Gem, AI Studio, NotebookLM",
    detail: "Gemini 사용법과 Gem 만들기, 구글 AI 스튜디오와 노트북LM 활용법을 다룹니다."
  },
  {
    week: "6주",
    title: "이미지 생성 1",
    summary: "이미지 원리와 프롬프트",
    detail: "이미지 생성 원리와 프롬프트 작성 요령을 배우고 나노바나나 실습을 진행합니다."
  },
  {
    week: "7주",
    title: "이미지 생성 2",
    summary: "다양한 이미지 모델 실습",
    detail: "여러 이미지 생성 모델을 소개하고 여행일기 이미지를 직접 만들어봅니다."
  },
  {
    week: "8주",
    title: "동영상 생성 1",
    summary: "이미지를 동영상으로 변환",
    detail: "이미지를 동영상으로 바꾸고 내 사진과 춤추는 영상 합성 등 여행일기 영상 만들기를 실습합니다."
  },
  {
    week: "9주",
    title: "동영상 생성 2",
    summary: "캡컷 편집과 효과",
    detail: "캡컷으로 영상 제작을 이어가며 전환, 텍스트, 애니메이션 효과를 적용합니다. 이어폰을 준비하면 좋습니다."
  },
  {
    week: "10주",
    title: "AI 음악",
    summary: "Suno AI, Tunee",
    detail: "Suno AI의 Simple/Custom 모드와 Tunee 사용법을 비교하며 음악 생성 흐름을 익힙니다. 이어폰을 준비하면 좋습니다."
  },
  {
    week: "11주",
    title: "숏폼 완성",
    summary: "이미지, 영상, 음악 결합",
    detail: "7-10주차에 만든 이미지, 동영상, 음악을 활용해 하나의 숏폼 콘텐츠로 완성합니다."
  },
  {
    week: "12주",
    title: "자동화 1",
    summary: "Gamma AI, PPT 생성, Napkin",
    detail: "Gamma AI로 PPT를 작성하고 PPT 생성 툴과 Napkin 활용법을 살펴봅니다."
  },
  {
    week: "13주",
    title: "자동화 2",
    summary: "뉴스 알림, RSS, 텔레그램, 설문지",
    detail: "관심 뉴스와 구글 알리미 RSS를 만들고 텔레그램 전송 자동화와 설문지 작성을 실습합니다."
  },
  {
    week: "14주",
    title: "스마트폰 AI",
    summary: "모바일 AI 앱 설치와 실습",
    detail: "스마트폰 기반 AI 솔루션 앱을 설치하고 사진, 동영상 편집 앱 위주로 실습합니다."
  },
  {
    week: "15주",
    title: "강의 마감",
    summary: "새로운 솔루션 동향과 AI 윤리",
    detail: "새로운 AI 솔루션 동향과 인공지능 윤리를 다루고 강의 소감을 함께 나눕니다."
  }
];

const list = document.querySelector("#curriculum-list");
const toggleAll = document.querySelector("#toggle-all");

function createLessonCard(lesson, index) {
  const card = document.createElement("article");
  card.className = "week-card";

  const button = document.createElement("button");
  button.className = "week-button";
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", `week-panel-${index}`);

  button.innerHTML = `
    <span class="week-no">${lesson.week}</span>
    <span>
      <span class="week-title">${lesson.title}</span>
      <span class="week-summary">${lesson.summary}</span>
    </span>
    <span class="chevron" aria-hidden="true">⌄</span>
  `;

  const panel = document.createElement("div");
  panel.className = "week-panel";
  panel.id = `week-panel-${index}`;
  panel.textContent = lesson.detail;

  button.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    syncToggleLabel();
  });

  card.append(button, panel);
  return card;
}

function syncToggleLabel() {
  const cards = [...document.querySelectorAll(".week-card")];
  const allOpen = cards.every((card) => card.classList.contains("is-open"));
  toggleAll.textContent = allOpen ? "접기" : "전체 보기";
  toggleAll.setAttribute("aria-expanded", String(allOpen));
}

lessons.forEach((lesson, index) => {
  list.appendChild(createLessonCard(lesson, index));
});

toggleAll.addEventListener("click", () => {
  const cards = [...document.querySelectorAll(".week-card")];
  const shouldOpen = !cards.every((card) => card.classList.contains("is-open"));

  cards.forEach((card) => {
    card.classList.toggle("is-open", shouldOpen);
    card.querySelector(".week-button").setAttribute("aria-expanded", String(shouldOpen));
  });

  syncToggleLabel();
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
