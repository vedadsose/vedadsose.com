const art = document.querySelector(".art");
const glasses = document.querySelector("#glasses");
const reflection = document.querySelector("#reflection");
const arms = document.querySelector("#arms");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

let start, travel, lastPosition, frame;

function draw() {
  frame = 0;
  const progress = reduceMotion.matches ? 0 : Math.min(1, Math.max(0, (scrollY - start) / travel));
  if (progress === lastPosition) return;
  lastPosition = progress;

  // Pivot around the hinges. The lenses face the sky at the top and the camera at eye level.
  const drop = progress * progress * (3 - 2 * progress);
  const angle = (1 - drop) * .85;
  const x = 586 + 6 * drop;
  const y = 412 - 250 * (1 - drop);
  const roll = -2 * (1 - drop);
  const offset = 155 * Math.sin(roll * Math.PI / 180);

  glasses.setAttribute("transform",
    `translate(${x} ${y}) rotate(${roll}) scale(1 ${Math.cos(angle)}) translate(-592 -412)`);
  reflection.setAttribute("opacity", 1 - drop);
  arms.setAttribute("d",
    `M409 418L${x - 155} ${y - offset}M776 419L${x + 155} ${y + offset}`);
}

function measure() {
  // On short screens, wait until the eyes are visible before starting the drop.
  const eyes = art.offsetTop + art.clientHeight * .35;
  start = Math.max(0, eyes - innerHeight * .75);
  travel = Math.min(240, (eyes - start) * .54);
  draw();
}

window.addEventListener("scroll", () => {
  if (!frame) frame = requestAnimationFrame(draw);
}, { passive: true });
window.addEventListener("resize", measure);
window.addEventListener("pageshow", measure);
reduceMotion.addEventListener("change", draw);
document.fonts.ready.then(measure);
measure();
