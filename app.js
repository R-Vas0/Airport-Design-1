const translations = {
  en: {
    title: "Airport Design",
    subtitle: "An interactive study companion",
    cta: "Get Started",
    menuTitle: "Chapters",
    ch1Title: "SL Runway Systems",
    ch1Desc: "Runway design, layout, and airport infrastructure",
    ch2Title: "Fundamentals of Modelling",
    ch2Desc: "System dynamics, process diagrams, and modelling basics",
  },
  de: {
    title: "Airport Design",
    subtitle: "Ein interaktiver Lernbegleiter",
    cta: "Loslegen",
    menuTitle: "Kapitel",
    ch1Title: "SL-Bahnsysteme",
    ch1Desc: "Entwurf, Layout und Flughafeninfrastruktur",
    ch2Title: "Grundlagen der Modellierung",
    ch2Desc: "Systemdynamik, Prozessdiagramme und Modellierungsgrundlagen",
  }
};

let currentLang = "en";

function toggleLang() {
  currentLang = currentLang === "en" ? "de" : "en";
  applyLang();
}

function applyLang() {
  const t = translations[currentLang];
  const toggle = document.getElementById("lang-toggle");

  if (toggle) toggle.textContent = currentLang === "en" ? "DE" : "EN";

  // index.html elements
  if (document.getElementById("title")) document.getElementById("title").textContent = t.title;
  if (document.getElementById("subtitle")) document.getElementById("subtitle").textContent = t.subtitle;
  if (document.getElementById("cta")) document.getElementById("cta").textContent = t.cta;

  // menu.html elements
  if (document.getElementById("menu-title")) document.getElementById("menu-title").textContent = t.menuTitle;
  if (document.getElementById("ch1-title")) document.getElementById("ch1-title").textContent = t.ch1Title;
  if (document.getElementById("ch1-desc")) document.getElementById("ch1-desc").textContent = t.ch1Desc;
  if (document.getElementById("ch2-title")) document.getElementById("ch2-title").textContent = t.ch2Title;
  if (document.getElementById("ch2-desc")) document.getElementById("ch2-desc").textContent = t.ch2Desc;
}