const navLinks = [...document.querySelectorAll(".nav-links a")];
const copyButton = document.querySelector("[data-copy]");
const copyStatus = document.querySelector(".copy-status");
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === activeId);
        });
      });
    },
    {
      rootMargin: "-42% 0px -50% 0px",
      threshold: 0,
    },
  );

  sections.forEach((section) => observer.observe(section));
}

copyButton?.addEventListener("click", async () => {
  const email = copyButton.dataset.copy;
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "邮箱已复制。";
  } catch {
    copyStatus.textContent = email;
  }
});
