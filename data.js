const PROJECTS = [
  {
    id: "project-1",
    title: "2026 단원미술제 선정작가전",
    meta: "2026 · Commercial Photography",
    // 메인 화면 중앙에 뜰 대표사진 (틀 없이 출력)
    cover: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1400&q=85",
    // 상세 페이지 좌우 갤러리에 나열될 세부 사진 및 유튜브 영상 목록
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=1600&q=85" },
      // 유튜브 영상을 넣고 싶을 때는 아래와 같이 type: "youtube"와 youtubeId만 적으면 됩니다.
      {
        type: "youtube",
        thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80",
        youtubeId: "dQw4w9WgXcQ"
      }
    ],
    // 상세 페이지 하단 스크롤 영역에 들어갈 작업 설명
    description: `이곳에 프로젝트 1에 대한 상세한 작업 설명을 작성합니다.
줄바꿈을 하면 화면에도 그대로 줄바꿈이 반영됩니다.

• 클라이언트: OO문화재단 / 전시 아카이빙
• 촬영 포맷: Full-frame Still & 4K Cinema
• 작업 노트: 공간의 자연광과 건축물의 선을 살려 현장감을 기록했습니다.`
  },
  {
    id: "project-2",
    title: "2026 여르미오 페스타",
    meta: "2026 · Stage & Festival Film",
    cover: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1400&q=85",
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1600&q=85" }
    ],
    description: `공연 및 페스티벌 현장 스케치 작업물입니다.
무대 조명의 대비와 관객의 호흡을 중심으로 구성했습니다.`
  },
  {
    id: "project-3",
    title: "2026 오픈 더 보노마루",
    meta: "2026 · Aerial & Documentary",
    cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1400&q=85",
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1600&q=85" }
    ],
    description: `항공 촬영 및 로컬 다큐멘터리 아카이브 프로젝트입니다.`
  },
  {
    id: "project-4",
    title: "2026 김홍도축제",
    meta: "2026 · Artwork Catalog",
    cover: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1400&q=85",
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&q=85" },
      { type: "image", src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1600&q=85" }
    ],
    description: `미술관 소장품 도록 촬영 프로젝트입니다.
작품 본연의 색재현과 질감 표현에 집중했습니다.`
  }
];