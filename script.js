/* Tilt */
const tiltArea = document.getElementById("tiltArea");
const bottle = document.getElementById("bottle");

tiltArea.addEventListener("mousemove", (e) => {
    const rect = tiltArea.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -18;
    const rotateY = ((x / rect.width) - 0.5) * 18;

    bottle.style.transform = `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
    `;
});

tiltArea.addEventListener("mouseleave", () => {
    bottle.style.transform = "rotateX(0deg) rotateY(0deg)";
});

/* Hamburger */
document.getElementById("hamburger").onclick = () => {
    document.getElementById("menu").classList.toggle("show");
};

// smooth scroll to designs

function scrollToDesigns() {
  document.getElementById("designs").scrollIntoView({
    behavior: "smooth"
  });
}

