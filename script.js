const revealNodes = document.querySelectorAll(".reveal");
const progressBar = document.getElementById("scroll-progress-bar");
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -48px 0px",
  }
);

revealNodes.forEach((node) => revealObserver.observe(node));

const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = `${ratio}%`;
};

const updateActiveNav = () => {
  const offset = window.scrollY + window.innerHeight * 0.28;
  let activeId = sections[0]?.id;

  sections.forEach((section) => {
    if (offset >= section.offsetTop) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("active", isActive);
  });
};

window.addEventListener("scroll", () => {
  updateScrollProgress();
  updateActiveNav();
});

window.addEventListener("resize", updateActiveNav);

updateScrollProgress();
updateActiveNav();
