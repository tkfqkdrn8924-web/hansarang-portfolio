/* =========================================================
   한사랑 포트폴리오 — 인터랙션
   ---------------------------------------------------------
   [설정] 연락처를 넣으면 마지막 섹션에 메일 버튼이 나타납니다.
   ========================================================= */
const CONFIG = {
  email: "",            // 예: "name@example.com"
};

/* ---------- GNB ---------- */
const gnb = document.getElementById("gnb");
const nav = document.getElementById("gnbNav");
const burger = document.getElementById("burger");
const onScroll = () => gnb.classList.toggle("is-solid", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
burger.addEventListener("click", () => nav.classList.toggle("is-open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("is-open")));

const navLinks = [...nav.querySelectorAll("a")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("is-on", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["about", "performance", "projects", "fit", "contact"].forEach(id => {
  const el = document.getElementById(id); if (el) spy.observe(el);
});

/* ---------- 물결 라인 (히어로·마무리 장식) ---------- */
function drawWaves(svg, n = 38) {
  if (!svg) return;
  let d = "";
  for (let i = 0; i < n; i++) {
    const o = i * 7;
    d += `<path d="M${520 - o * .4} 0 C ${120 + o} 220, ${560 - o * .6} 420, ${260 + o * .5} 620 S ${80 + o} 820, ${380 + o * .3} 900"/>`;
  }
  svg.innerHTML = d;
}
drawWaves(document.getElementById("waves"));
drawWaves(document.getElementById("waves2"), 26);

/* ---------- '온·오프라인', '홍보·모집' 같은 붙은 가운뎃점 단어가 줄 끝에서 끊기지 않도록 ---------- */
(function joinMiddleDots() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    if (/\S·\S/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/(\S)·(?=\S)/g, "$1⁠·⁠");
  }
})();

/* ---------- 스크롤 등장 ---------- */
const revealTargets = document.querySelectorAll(
  ".sec-head, .scope, .card, .area, .panel, .groups, .flow li, .result, .comp__item, .philo, .strength, .fit__row, .closing__in"
);
revealTargets.forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    io.unobserve(e.target);
  });
}, { threshold: .15 });
revealTargets.forEach(el => io.observe(el));

/* ---------- 운영 프로세스 탭 ---------- */
document.querySelectorAll(".step").forEach(btn => btn.addEventListener("click", () => {
  const i = btn.dataset.step;
  document.querySelectorAll(".step").forEach(b => b.classList.toggle("is-on", b === btn));
  document.querySelectorAll(".panel").forEach(p => p.classList.toggle("is-on", p.dataset.panel === i));
}));

/* ---------- 연락처 ---------- */
if (CONFIG.email) {
  const m = document.getElementById("mailBtn");
  m.href = "mailto:" + CONFIG.email;
  m.querySelector("span").textContent = CONFIG.email;
  m.hidden = false;
}

/* ---------- PROJECTS 탭 (탭마다 섹션 배경색 변경) ---------- */
(function projectTabs() {
  const sec = document.getElementById("projects"); if (!sec || !sec.classList.contains("ptabs")) return;
  const bar = document.getElementById("ptabBar");
  const tabs = [...sec.querySelectorAll(".ptab")];
  const panels = [...sec.querySelectorAll(".ppanel")];
  const count = sec.querySelector(".ptab-count b");
  const total = panels.length;
  let cur = 1;
  function go(n, target) {
    cur = ((n - 1 + total) % total) + 1;
    sec.dataset.tab = cur;
    tabs.forEach(t => { const on = +t.dataset.tab === cur; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", on); });
    panels.forEach(p => p.classList.toggle("is-on", +p.dataset.p === cur));
    count.textContent = String(cur).padStart(2, "0");
    const list = tabs[cur - 1].parentElement;
    list.scrollTo({ left: tabs[cur - 1].offsetLeft - 16, behavior: "smooth" });
    if (target) setTimeout(() => scrollToEl(target), 30);
  }
  // 탭 전환으로 페이지 높이가 바뀐 뒤 위치를 계산하고, 부드러운 스크롤이 중간에 멈추면 정확한 위치로 보정
  function scrollToEl(el) {
    const top = () => el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: top(), behavior: "smooth" });
    setTimeout(() => { if (Math.abs(el.getBoundingClientRect().top - 90) > 40) window.scrollTo({ top: top() }); }, 900);
  }
  tabs.forEach(t => t.addEventListener("click", () => go(+t.dataset.tab)));
  sec.querySelectorAll(".ptab-arrow").forEach(b => b.addEventListener("click", () => go(cur + +b.dataset.dir)));
  sec.querySelectorAll(".pnext").forEach(b => b.addEventListener("click", () => go(+b.dataset.go, bar)));
  // 다른 섹션의 바로가기(#proj-03, #achievement 등) → 해당 탭을 열고 그 위치로 이동
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    const id = a.getAttribute("href").slice(1); if (!id) return;
    const el = document.getElementById(id); if (!el) return;
    const panel = el.closest(".ppanel"); if (!panel) return;
    a.addEventListener("click", e => {
      e.preventDefault();
      go(+panel.dataset.p, el.classList.contains("ppanel") ? bar : el);
    });
  });
})();