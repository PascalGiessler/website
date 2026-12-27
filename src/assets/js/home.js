const $ = (q) => document.querySelector(q);
const keys = document.documentElement.classList;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const menu = $("#menu"),
  nav = $("#nav");
function toggle(open) {
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute(
    "aria-label",
    document.documentElement.lang.startsWith("de")
      ? open
        ? "Menü schließen"
        : "Menü öffnen"
      : open
        ? "Close menu"
        : "Open menu",
  );
  nav.classList.toggle("closing", !open && nav.classList.contains("open"));
  nav.classList.toggle("open", open);
  menu
    .querySelector("path")
    .setAttribute("d", open ? "M4 4L20 20M4 20L20 4" : "M1 8H23M1 16H23");
}
nav.addEventListener("transitionend", () => nav.classList.remove("closing"));
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener(
  "keydown",
  (e) => {
    keys.add("keys");
    if (e.key === "Escape" && nav.classList.contains("open")) {
      toggle(false);
      menu.focus();
    }
  },
  true,
);
document.addEventListener("pointerdown", () => keys.remove("keys"), true);
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && nav.classList.contains("open")) toggle(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header") && nav.classList.contains("open"))
    toggle(false);
});
matchMedia("(max-width:870px)").addEventListener("change", () => toggle(false));
function update() {
  const h = $("input[name=deadline]:checked").value;
  const n = [...document.querySelectorAll("input[name=deadline]")].findIndex(
    (input) => input.checked,
  );
  $(".line").style.transform = "translateX(" + (h - 8) * 12.5 + "%)";
  $(".active-copy").style.clipPath =
    "inset(0 " + ((2 - n) * 100) / 3 + "% 0 " + (n * 100) / 3 + "% round 4px)";
  document
    .querySelectorAll("[data-hour]")
    .forEach((x) => x.setAttribute("aria-hidden", x.dataset.hour !== h));
}
$("#fall fieldset").onchange = update;
update();
document.querySelectorAll(".explore details").forEach((box) => {
  const summary = box.querySelector("summary"),
    more = box.querySelector(".more");
  let active;
  summary.addEventListener("click", (event) => {
    if (!more?.animate || keys.contains("keys") || reduced.matches) {
      if (active) {
        event.preventDefault();
        active.cancel();
        active = null;
        box.open = box.classList.contains("closing");
        box.classList.remove("closing");
      }
      return;
    }
    event.preventDefault();
    const open = !box.open || box.classList.contains("closing");
    const from = box.open ? more.getBoundingClientRect().height : 0;
    const opacity = box.open ? getComputedStyle(more).opacity : 0;
    if (active) active.cancel();
    box.open = true;
    box.classList.toggle("closing", !open);
    const height = more.getBoundingClientRect().height;
    active = more.animate(
      [
        { height: from + "px", opacity },
        { height: (open ? height : 0) + "px", opacity: open ? 1 : 0 },
      ],
      {
        duration: open ? 200 : 150,
        easing: getComputedStyle(box).getPropertyValue("--out").trim(),
      },
    );
    active.onfinish = () => {
      box.open = open;
      box.classList.remove("closing");
      active = null;
    };
  });
});
