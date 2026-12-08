const select = (selector) => document.querySelector(selector);
const username = "whlee5125740-afk";
const state = {
  dark: matchMedia("(prefers-color-scheme: dark)").matches,
  phase: "loading",
  repos: [],
  language: "전체",
  errors: {},
};
try {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) state.dark = savedTheme === "dark";
} catch {
  /* Storage can be unavailable in private browsing. */
}

function renderTheme() {
  document.documentElement.dataset.theme = state.dark ? "dark" : "light";
  select("#theme").setAttribute("aria-pressed", String(state.dark));
}
renderTheme();
select("#theme").addEventListener("click", () => {
  state.dark = !state.dark;
  renderTheme();
  try {
    localStorage.setItem(
      "portfolio-theme",
      document.documentElement.dataset.theme,
    );
  } catch {}
});

const links = select("#links");
select("#menu").addEventListener("click", () => {
  const open = links.classList.toggle("active");
  select("#menu").setAttribute("aria-expanded", String(open));
});
function closeMenu() {
  links.classList.remove("active");
  select("#menu").setAttribute("aria-expanded", "false");
}
document
  .querySelectorAll("nav a")
  .forEach((link) => link.addEventListener("click", closeMenu));
matchMedia("(min-width:768px)").addEventListener("change", closeMenu);
function updateScroll() {
  select("header").classList.toggle("scrolled", scrollY >= 60);
  select("#top").hidden = scrollY < 300;
}
window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();
select("#top").addEventListener("click", () => window.scrollTo({ top: 0 }));
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("seen");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);
document
  .querySelectorAll("main section > h2, .bio, .tags")
  .forEach((item) => observer.observe(item));

function escapeText(value) {
  const span = document.createElement("span");
  span.textContent = String(value);
  return span.innerHTML;
}
function projectCard({ name, description, language, stargazers_count }) {
  const url = "https://github.com/" + username + "/" + encodeURIComponent(name);
  return `<article class="panel"><p class="eyebrow">${escapeText(language || "언어 미지정")}</p>
    <h3><a href="${url}">${escapeText(name)} ↗</a></h3>
    <p>${escapeText(description || "저장소에서 코드와 실습 기록을 확인하세요.")}</p>
    <span>☆ ${Number(stargazers_count)}</span></article>`;
}
function renderProjects() {
  const visible = state.repos.filter(
    (repo) =>
      state.language === "전체" ||
      (repo.language || "언어 미지정") === state.language,
  );
  const messages = {
    loading: "프로젝트 로딩 중…",
    error: "프로젝트를 불러올 수 없습니다.",
    success: visible.length
      ? "저장소 " + visible.length + "개"
      : "표시할 프로젝트가 없습니다.",
  };
  select("#status").textContent = messages[state.phase];
  select("#retry").hidden = state.phase !== "error";
  select("#language").disabled =
    state.phase !== "success" || !state.repos.length;
  select("#cards").innerHTML =
    state.phase === "success" ? visible.map(projectCard).join("") : "";
}
async function loadProjects() {
  state.phase = "loading";
  renderProjects();
  try {
    const repos = [];
    let page = 1;
    let batch;
    do {
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated&page=${page}`,
      );
      if (!response.ok) throw new Error(String(response.status));
      batch = await response.json();
      repos.push(...batch);
      page += 1;
    } while (batch.length === 100);
    state.repos = repos;
    state.language = "전체";
    const languages = new Set(
      repos.map((repo) => repo.language || "언어 미지정"),
    );
    select("#language").replaceChildren(
      ...["전체", ...languages].map((value) => new Option(value, value)),
    );
    state.phase = "success";
  } catch {
    state.phase = "error";
  }
  renderProjects();
}
select("#language").addEventListener("change", (event) => {
  state.language = event.target.value;
  renderProjects();
});
select("#retry").addEventListener("click", loadProjects);
loadProjects();

const form = select("form");
const fields = form.querySelectorAll("input, textarea");
function validate(field) {
  let message = "";
  if (!field.value.trim()) message = "필수 입력 항목입니다.";
  else if (field.validity.typeMismatch)
    message = "이메일 형식을 확인해 주세요.";
  state.errors[field.id] = message;
  select("#" + field.id + "-error").textContent = state.errors[field.id];
  field.setAttribute("aria-invalid", String(Boolean(message)));
}
fields.forEach((field) =>
  field.addEventListener("input", () => {
    select("#receipt").textContent = "";
    validate(field);
  }),
);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  fields.forEach(validate);
  const firstError = form.querySelector('[aria-invalid="true"]');
  if (firstError) firstError.focus();
  select("#receipt").textContent = firstError
    ? ""
    : "입력 확인이 완료되었습니다.";
});
