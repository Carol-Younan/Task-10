// ^ Write your JavaScript code here

//dark mode
var htmlTag = document.querySelector("html");
var themeButton = document.querySelector("#theme-toggle-button");
themeButton.addEventListener("click", function () {
  if (htmlTag.classList.contains("dark")) {
    htmlTag.classList.remove("dark");
  } else {
    htmlTag.classList.add("dark");
  }
});

//scrollspy
var sections = document.querySelectorAll("section");
var links = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", function (e) {
  var scrollY = window.scrollY;
  var currentId = sections[0].id;

  for (var i = 0; i < sections.length; i++) {
    if (scrollY >= sections[i].offsetTop) {
      currentId = sections[i].id;
    }
  }
  for (var j = 0; j < links.length; j++) {
    links[j].classList.remove("active");

    if (links[j].getAttribute("href") === "#" + currentId) {
      links[j].classList.add("active");
    }
  }
});

//navs and tabs
var buttons = document.querySelectorAll("button[data-filter]");
var navAndTab = document.querySelectorAll("div[data-category]");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (e) {
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].classList.remove(
        "bg-gradient-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "active"
      );
      buttons[k].classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
      );
      buttons[k].setAttribute("aria-pressed", "false");
    }
    e.currentTarget.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300"
    );
    e.currentTarget.classList.add(
      "bg-gradient-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "active"
    );
    e.currentTarget.setAttribute("aria-pressed", "true");
    value = e.target.attributes[1].nodeValue;
    console.log("value: " + value);

    for (var j = 0; j < navAndTab.length; j++) {
      if (value === "all" || navAndTab[j].attributes[1].nodeValue === value) {
        navAndTab[j].style.display = "block";
      } else {
        navAndTab[j].style.display = "none";
      }
    }
  });
}

//testmonials
var carousel = document.getElementById("testimonials-carousel");
var testimonials = document.querySelectorAll(".testimonial-card");
var indicators = document.querySelectorAll(".carousel-indicator");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var currentIndex = 0;
var totalSlides = 4;

indicators[0].classList.add("bg-accent");
indicators[0].classList.remove("bg-slate-400", "dark:bg-slate-600");
indicators[0].setAttribute("aria-selected", "true");

function updateCarousel() {
  var cardWidth = document.querySelector(".testimonial-card").offsetWidth;
  carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;
  for (var i = 0; i < indicators.length; i++) {
    if (i === currentIndex) {
      indicators[i].classList.add("bg-accent");
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "true");
    } else {
      indicators[i].classList.remove("bg-accent");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "false");
    }
  }
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateCarousel();
});

indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    currentIndex = index;
    updateCarousel();
  });
});

//sideBar
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");

settingsToggle.addEventListener("click", () => {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggle.setAttribute("aria-expanded", "true");
});

closeSettings.addEventListener("click", () => {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggle.setAttribute("aria-expanded", "false");
});

document.addEventListener("click", (e) => {
  if (
    !settingsSidebar.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
    settingsToggle.setAttribute("aria-expanded", "false");
  }
});

var fontOptions = document.querySelectorAll(".font-option");

for (var i = 0; i < fontOptions.length; i++) {
  if (fontOptions[i].getAttribute("data-font") === "tajawal") {
    fontOptions[i].classList.add("active");
    fontOptions[i].setAttribute("aria-checked", "true");
    fontOptions[i].style.border = "2px solid var(--color-primary)";
  }
  fontOptions[i].addEventListener("click", function (e) {
    for (var j = 0; j < fontOptions.length; j++) {
      fontOptions[j].classList.remove("active");
      fontOptions[j].style.border = "0";
      fontOptions[j].setAttribute("aria-checked", "false");
    }

    e.currentTarget.classList.add("active");
    e.currentTarget.setAttribute("aria-checked", "true");
    e.currentTarget.style.border = "2px solid var(--color-primary)";

    var selectedFont = e.currentTarget.getAttribute("data-font");
    document.body.style.fontFamily = selectedFont + ", sans-serif";
  });
}

var themeColorsGrid = document.getElementById("theme-colors-grid");
var colors = [
  {
    name: "Purple",
    primary: "#a78bfa",
    secondary: "#8b5cf6",
    accent: "#7c3aed",
  },
  {
    name: "Green",
    primary: "#10b981",
    secondary: "#14b8a6",
    accent: "#059669",
  },
  {
    name: "Coral",
    primary: "#f87171",
    secondary: "#fb923c",
    accent: "#f97316",
  },
  { name: "Blue", primary: "#06b6d4", secondary: "#3b82f6", accent: "#0891b2" },
  {
    name: "Orange",
    primary: "#fb923c",
    secondary: "#f97316",
    accent: "#ea580c",
  },
  { name: "Red", primary: "#f87171", secondary: "#ef4444", accent: "#dc2626" },
];

const defaultColors = {
  primary: "#a78bfa",
  secondary: "#8b5cf6",
  accent: "#7c3aed",
};

for (var i = 0; i < colors.length; i++) {
  var color = colors[i];
  var colorBtn = document.createElement("button");
  colorBtn.className =
    "color-option w-12 h-12 rounded-full transition-all relative hover:scale-110";
  colorBtn.style.background =
    "linear-gradient(135deg, " +
    color.primary +
    " 0%, " +
    color.secondary +
    " 100%)";
  colorBtn.setAttribute("aria-label", "لون " + color.name);
  colorBtn.setAttribute("type", "button");
  colorBtn.setAttribute("data-primary", color.primary);
  colorBtn.setAttribute("data-secondary", color.secondary);
  colorBtn.setAttribute("data-accent", color.accent);

  if (i === 0) {
    colorBtn.classList.add("active");
    colorBtn.style.border = "3px solid " + color.accent;
  }

  colorBtn.addEventListener("click", function (e) {
    var allColorBtns = document.querySelectorAll(".color-option");
    for (var k = 0; k < allColorBtns.length; k++) {
      allColorBtns[k].classList.remove("active");
      allColorBtns[k].style.border = "none";
    }

    e.currentTarget.classList.add("active");
    e.currentTarget.style.border =
      "3px solid " + this.getAttribute("data-primary");

    document.documentElement.style.setProperty(
      "--color-primary",
      e.currentTarget.getAttribute("data-primary")
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      e.currentTarget.getAttribute("data-secondary")
    );
    document.documentElement.style.setProperty(
      "--color-accent",
      e.currentTarget.getAttribute("data-accent")
    );
  });

  themeColorsGrid.appendChild(colorBtn);
}

var resetBtn = document.getElementById("reset-settings");
resetBtn.addEventListener("click", function () {
  for (var i = 0; i < fontOptions.length; i++) {
    fontOptions[i].classList.remove("active");
    fontOptions[i].setAttribute("aria-checked", "false");
    if (fontOptions[i].getAttribute("data-font") === "tajawal") {
      fontOptions[i].classList.add("active");
      fontOptions[i].setAttribute("aria-checked", "true");
    }
  }
  document.body.style.fontFamily = "tajawal, sans-serif";

  var allColorBtns = document.querySelectorAll(".color-option");
  for (var i = 0; i < allColorBtns.length; i++) {
    allColorBtns[i].classList.remove("active");
    allColorBtns[i].style.border = "none";
  }
  allColorBtns[0].classList.add("active");
  allColorBtns[0].style.border = "3px solid " + defaultColors.primary;

  document.documentElement.style.setProperty(
    "--color-primary",
    defaultColors.primary
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    defaultColors.secondary
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    defaultColors.accent
  );
});

//scrollToTop
var scrollToTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollToTopBtn.classList.remove("opacity-100", "visible");
    scrollToTopBtn.classList.add("opacity-0", "invisible");
  }
});

scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
