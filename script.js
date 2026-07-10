const projects = [
  {
    title: "Chattr Live",
    type: "Live product",
    category: "product",
    year: "2025",
    image: "./assets/chattr-live/project-preview.png",
    url: "https://live.chattr.io/",
    summary: "A live classroom feedback tool for collecting questions, sharing sessions by link or QR code, and reviewing participation across desktop and mobile views.",
    role: "Product design, web design",
    focus: "Live site, responsive UI, feedback flow",
    processNote: "These screens show the quick sketch thinking behind the experience: host views, participant views, QR/link sharing, reports, settings, and mobile adaptations. The mix helps reviewers see how the idea moved across states and screen sizes.",
    processImages: [
      { src: "./assets/chattr-live/desktop/1.png", caption: "Participation date and reporting flow" },
      { src: "./assets/chattr-live/desktop/5.png", caption: "Host feedback page list exploration" },
      { src: "./assets/chattr-live/desktop/6.png", caption: "Feedback page table structure" },
      { src: "./assets/chattr-live/desktop/8.png", caption: "Live question view with login, QR code, and chart" },
      { src: "./assets/chattr-live/desktop/9.png", caption: "Expanded response list and visual feedback view" },
      { src: "./assets/chattr-live/desktop/10.png", caption: "Account settings and management state" },
      { src: "./assets/chattr-live/mobile/1.png", caption: "Mobile host page list" },
      { src: "./assets/chattr-live/mobile/3.png", caption: "Mobile participant question view" },
      { src: "./assets/chattr-live/mobile/4.png", caption: "Mobile answer list and QR flow" },
      { src: "./assets/chattr-live/mobile/6.png", caption: "Mobile participation reporting" }
    ]
  },
  {
    title: "Vanilla Pages",
    type: "Figma concept",
    category: "product",
    year: "2024",
    image: "./assets/vanilla-pages/project-preview.png",
    url: "https://www.figma.com/proto/J2MeUx2CI8BLkCFxBIBBlU/Vanilla-Pages?node-id=0-1&t=u5JmWla9160yko5o-1",
    linkLabel: "View Figma prototype",
    embedSrc: "https://embed.figma.com/proto/J2MeUx2CI8BLkCFxBIBBlU/Vanilla-Pages?node-id=16-57&starting-point-node-id=16%3A57&embed-host=share",
    summary: "A Figma-based product concept for making reading clean and removing profanities that you do not want included.",
    role: "Product design, UI design",
    focus: "Figma prototype",
    processNote: "These screens show the prototype direction for Vanilla Pages: a soft mobile reading experience, clear entry point, book selection, and a feedback form for alternate reading requests.",
    processImages: [
      { src: "./assets/vanilla-pages/home.png", caption: "Mobile landing screen and start flow" },
      { src: "./assets/vanilla-pages/choose-book.png", caption: "Book selection and feedback form screen" }
    ]
  },
  {
    title: "Bali and Beyond",
    type: "Website redesign",
    category: "web",
    year: "2025",
    image: "./assets/bali-beyond/project-preview.png",
    url: "https://balibeyondconsultants.com/",
    linkLabel: "View live website",
    summary: "A website flow and continuity project for Bali and Beyond Consultants, focused on improving image choices, page rhythm, and responsive layout quality across mobile and desktop.",
    role: "UX design, web design",
    focus: "Responsive flow, image quality, desktop and mobile layout",
    processNote: "These screenshots show the page structure and editing environment used to check that images, sections, and content flow worked well across desktop and mobile formats.",
    processImages: [
      { src: "./assets/bali-beyond/responsive-page-flow.png", caption: "Desktop page layout with image placement, event information, and sidebar modules" },
      { src: "./assets/bali-beyond/elementor-template-editing.png", caption: "Template editing view used to refine content continuity and responsive page flow" }
    ]
  },
  {
    title: "Club Brand System",
    type: "Brand and flyers",
    category: "brand",
    year: "2024",
    image: "./assets/club-branding/project-preview.png",
    summary: "A club branding system for AIS and WAIS with weekly flyers, improving continuity across materials and making information easy to find and read.",
    role: "Brand design, flyer design",
    focus: "Weekly campaigns, branding board, event promotion",
    processNote: "This set shows the range of the club system: recruitment, event promotion, informational posters, and the AIS/WAIS branding board used to keep visuals consistent.",
    processImages: [
      { src: "./assets/club-branding/ais-wais-branding-board.png", caption: "AIS and WAIS branding board" },
      { src: "./assets/club-branding/join-ais.png", caption: "Join AIS recruitment flyer" },
      { src: "./assets/club-branding/sponsor-night-presentation.png", caption: "Sponsor Night presentation graphic" },
      { src: "./assets/club-branding/sponsor-night.png", caption: "Sponsor Night flyer" },
      { src: "./assets/club-branding/wais-is-poster.png", caption: "WAIS information systems poster" }
    ]
  }
];

const grid = document.querySelector("#projectGrid");
const dialog = document.querySelector("#projectDialog");
const closeButton = dialog.querySelector(".close-button");
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#siteNav");

function renderProjects() {
  grid.innerHTML = projects
    .map(
      (project, index) => `
        <button class="project-card" type="button" data-index="${projects.indexOf(project)}">
          <img class="project-image" src="${project.image}" alt="${project.title} project preview" />
          <span class="project-meta">
            <span>${project.type}</span>
            <span>${project.year}</span>
          </span>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
        </button>
      `
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProject(Number(card.dataset.index)));
  });
}

function openProject(index) {
  const project = projects[index];
  document.querySelector("#dialogImage").src = project.image;
  document.querySelector("#dialogImage").alt = `${project.title} project preview`;
  document.querySelector("#dialogType").textContent = project.type;
  document.querySelector("#dialogTitle").textContent = project.title;
  document.querySelector("#dialogDescription").textContent = project.summary;
  document.querySelector("#dialogRole").textContent = project.role;
  document.querySelector("#dialogFocus").textContent = project.focus;
  document.querySelector("#dialogYear").textContent = project.year;
  const embed = document.querySelector("#dialogEmbed");
  if (project.embedSrc) {
    embed.innerHTML = `<iframe src="${project.embedSrc}" allowfullscreen title="${project.title} embedded prototype"></iframe>`;
    embed.hidden = false;
  } else {
    embed.innerHTML = "";
    embed.hidden = true;
  }
  const processSection = document.querySelector("#dialogProcessSection");
  const processNote = document.querySelector("#dialogProcessNote");
  const processGrid = document.querySelector("#dialogProcessGrid");
  if (project.processImages?.length) {
    processNote.textContent = project.processNote || "";
    processGrid.innerHTML = project.processImages
      .map(
        (image) => `
          <figure class="process-gallery-item">
            <a href="${image.src}" target="_blank" rel="noreferrer">
              <img src="${image.src}" alt="${image.caption}" loading="lazy" />
            </a>
            <figcaption>${image.caption}</figcaption>
          </figure>
        `
      )
      .join("");
    processSection.hidden = false;
  } else {
    processGrid.innerHTML = "";
    processNote.textContent = "";
    processSection.hidden = true;
  }
  const link = document.querySelector("#dialogLink");
  if (project.url) {
    link.href = project.url;
    link.textContent = project.linkLabel || "View live project";
    link.hidden = false;
  } else {
    link.textContent = "View live project";
    link.hidden = true;
  }
  dialog.showModal();
}

document.querySelector("#dialogImage").addEventListener("click", () => {
  const src = document.querySelector("#dialogImage").src;
  if (src) {
    window.open(src, "_blank", "noreferrer");
  }
});

closeButton.addEventListener("click", () => dialog.close());

menuToggle.addEventListener("click", () => {
  const isOpen = siteHeader.classList.toggle("is-menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteHeader.classList.remove("is-menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

renderProjects();
