document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("brightness");
  if (slider) {
    slider.addEventListener("input", () => {
      document.body.style.filter = `brightness(${slider.value}%)`;
    });
  }

  document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", e => {
      gsap.fromTo(btn, { scale: 1 }, { scale: 1.2, duration: 0.2, yoyo: true, repeat: 1 });
    });
  });
});
