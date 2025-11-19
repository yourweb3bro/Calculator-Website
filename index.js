document.addEventListener("mousemove", (e) => {
  const eyes = document.querySelectorAll(".eye");

  eyes.forEach(eye => {
    const rect = eye.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const angle = Math.atan2(dy, dx);

    // Maximum distance a 6px pupil can move inside a 20px eye
    const maxMove = 4; // adjust if needed

    const pupilX = Math.cos(angle) * maxMove;
    const pupilY = Math.sin(angle) * maxMove;

    eye.style.setProperty("--pupil-x", pupilX + "px");
    eye.style.setProperty("--pupil-y", pupilY + "px");
  });
});
