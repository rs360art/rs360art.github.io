const mainView = document.getElementById("mainView");
const detailView = document.getElementById("detailView");
const contactView = document.getElementById("contactView");

const cardTrack = document.getElementById("cardTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const logoBtn = document.getElementById("logoBtn");
const navProjectBtn = document.getElementById("navProjectBtn");
const navContactBtn = document.getElementById("navContactBtn");

const currentIndexEl = document.getElementById("currentIndex");
const totalCountEl = document.getElementById("totalCount");

const detailTitle = document.getElementById("detailTitle");
const detailMeta = document.getElementById("detailMeta");
const detailGallery = document.getElementById("detailGallery");
const detailText = document.getElementById("detailText");

const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightboxContent");
const closeLightbox = document.getElementById("closeLightbox");

let activeIndex = 0;

// 상단 카테고리 탭 활성화 상태 변경
function setActiveNav(tab) {
  navProjectBtn.classList.toggle("is-active", tab === "project");
  navContactBtn.classList.toggle("is-active", tab === "contact");
}

// Project 카테고리(메인 화면)로 이동
function showProjectMain() {
  detailView.classList.add("hidden");
  contactView.classList.add("hidden");
  backBtn.classList.add("hidden");
  mainView.classList.remove("hidden");
  setActiveNav("project");
}

// Contact 카테고리 화면으로 이동
function showContact() {
  mainView.classList.add("hidden");
  detailView.classList.add("hidden");
  backBtn.classList.add("hidden");
  contactView.classList.remove("hidden");
  setActiveNav("contact");
}

navProjectBtn.addEventListener("click", showProjectMain);
navContactBtn.addEventListener("click", showContact);
logoBtn.addEventListener("click", (e) => {
  e.preventDefault();
  showProjectMain();
});

// 1. 메인 화면 카드 초기화
function initCarousel() {
  totalCountEl.textContent = String(PROJECTS.length).padStart(2, "0");

  PROJECTS.forEach((project, idx) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.dataset.index = idx;

    card.innerHTML = `
      <div class="card-title-badge">${project.title}</div>
      <div class="card-image-wrap">
        <img src="${project.cover}" alt="${project.title}" loading="lazy" />
      </div>
    `;

    card.addEventListener("click", () => {
      if (idx === activeIndex) {
        openProjectDetail(idx);
      } else {
        activeIndex = idx;
        updateCarousel();
      }
    });

    cardTrack.appendChild(card);
  });

  updateCarousel();
}

// 2. 중앙/좌우 흐릿한 카드 위치 계산
function updateCarousel() {
  const cards = document.querySelectorAll(".project-card");
  const total = PROJECTS.length;

  cards.forEach((card, idx) => {
    card.className = "project-card";

    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    if (diff === 0) {
      card.classList.add("is-center");
    } else if (diff === -1) {
      card.classList.add("is-prev-1");
    } else if (diff === 1) {
      card.classList.add("is-next-1");
    } else if (diff === -2) {
      card.classList.add("is-prev-2");
    } else if (diff === 2) {
      card.classList.add("is-next-2");
    } else {
      card.classList.add("is-hidden");
    }
  });

  currentIndexEl.textContent = String(activeIndex + 1).padStart(2, "0");
}

function moveSlide(step) {
  const total = PROJECTS.length;
  activeIndex = (activeIndex + step + total) % total;
  updateCarousel();
}

prevBtn.addEventListener("click", () => moveSlide(-1));
nextBtn.addEventListener("click", () => moveSlide(1));

// 키보드 좌우 방향키 및 ESC 지원
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("hidden")) {
    if (e.key === "Escape") closeModal();
    return;
  }
  if (!mainView.classList.contains("hidden")) {
    if (e.key === "ArrowLeft") moveSlide(-1);
    if (e.key === "ArrowRight") moveSlide(1);
    if (e.key === "Enter") openProjectDetail(activeIndex);
  } else if (!detailView.classList.contains("hidden")) {
    if (e.key === "Escape") showProjectMain();
  }
});

// 3. 상세 화면 열기
function openProjectDetail(idx) {
  const project = PROJECTS[idx];
  detailTitle.textContent = project.title;
  detailMeta.textContent = project.meta || "";
  detailText.textContent = project.description || "";
  detailGallery.innerHTML = "";

  project.media.forEach((item) => {
    const mediaBox = document.createElement("div");
    mediaBox.className = "gallery-item";

    if (item.type === "youtube") {
      mediaBox.innerHTML = `
        <img src="${item.thumbnail}" alt="${project.title} 영상" loading="lazy" />
        <div class="video-badge"><div class="play-circle">&#9654;</div></div>
      `;
      mediaBox.addEventListener("click", () => openLightboxYoutube(item.youtubeId));
    } else {
      mediaBox.innerHTML = `<img src="${item.src}" alt="${project.title}" loading="lazy" />`;
      mediaBox.addEventListener("click", () => openLightboxImage(item.src));
    }

    detailGallery.appendChild(mediaBox);
  });

  mainView.classList.add("hidden");
  contactView.classList.add("hidden");
  detailView.classList.remove("hidden");
  backBtn.classList.remove("hidden");
  setActiveNav("project");
  window.scrollTo({ top: 0, behavior: "instant" });
  detailGallery.scrollLeft = 0;
}

backBtn.addEventListener("click", showProjectMain);

// 상세 갤러리에서 마우스 휠로 가로 스크롤 가능하게 처리
detailGallery.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    const maxScrollLeft = detailGallery.scrollWidth - detailGallery.clientWidth;
    const atLeftEnd = detailGallery.scrollLeft <= 0 && e.deltaY < 0;
    const atRightEnd = detailGallery.scrollLeft >= maxScrollLeft - 1 && e.deltaY > 0;

    if (!atLeftEnd && !atRightEnd) {
      e.preventDefault();
      detailGallery.scrollLeft += e.deltaY;
    }
  }
}, { passive: false });

// 4. 라이트박스 (클릭 시 사진/유튜브 크게 보기)
function openLightboxImage(src) {
  lightboxContent.innerHTML = `<img src="${src}" alt="확대 이미지" />`;
  lightbox.classList.remove("hidden");
}

function openLightboxYoutube(youtubeId) {
  lightboxContent.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0"
      allow="autoplay; encrypted-media; fullscreen"
      allowfullscreen>
    </iframe>`;
  lightbox.classList.remove("hidden");
}

function closeModal() {
  lightbox.classList.add("hidden");
  lightboxContent.innerHTML = "";
}

closeLightbox.addEventListener("click", closeModal);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeModal();
});

initCarousel();