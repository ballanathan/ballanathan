document.getElementById("year").textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(".project, .about-copy");
revealTargets.forEach((target) => {
  target.style.opacity = "0";
  target.style.transform = "translateY(20px)";
  target.style.transition = "opacity .7s ease, transform .7s ease";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((target) => observer.observe(target));
