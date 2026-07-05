const books = [
  {
    id: "raven",
    title: "O Corvo",
    year: "1845",
    quote: "\"Profundamente naquela escuridão contemplei...\"",
    summary: "Um narrador em luto recebe a visita de um corvo misterioso cuja resposta repetida, \"Nevermore\", transforma a memória em tormento e o luto em obsessão.",
    curiosity: "O poema tornou Poe famoso quase imediatamente, embora tenha trazido pouco conforto financeiro.",
    themes: "Luto, memória, loucura, dúvida sobrenatural.",
    time: "Tempo médio de leitura: 12 minutos",
    cover: "url('../assets/img/livro o corvo.jpg')",
    accent: "#C89B3C"
  },
  {
    id: "tell-tale-heart",
    title: "O Coração Delator",
    year: "1843",
    quote: "\"Eu ouvia todas as coisas no céu e na terra.\"",
    summary: "Um narrador sem nome insiste em sua sanidade enquanto descreve um assassinato motivado pela obsessão pelo olho de um velho, até que a culpa se torna um som insuportável.",
    curiosity: "É um dos estudos mais claros de Poe sobre narração não confiável e terror psicológico.",
    themes: "Culpa, paranoia, confissão, percepção instável.",
    time: "Tempo médio de leitura: 15 minutos",
    cover: "url('../assets/img/livro o coração de delator.jpg')",
    accent: "#7A1F28"
  },
  {
    id: "black-cat",
    title: "O Gato Preto",
    year: "1843",
    quote: "\"Ainda assim, louco eu não sou...\"",
    summary: "A violência e o vício de um homem se transformam em horror quando um gato preto se torna o sinal da culpa da qual ele não consegue escapar.",
    curiosity: "O conto mistura realismo doméstico com punição gótica e colapso moral.",
    themes: "Violência, culpa, superstição, autodestruição.",
    time: "Tempo médio de leitura: 18 minutos",
    cover: "url('../assets/img/livro gato preto.jpg')",
    accent: "#C89B3C"
  },
  {
    id: "usher",
    title: "A Queda da Casa de Usher",
    year: "1839",
    quote: "\"Contemplei a cena diante de mim...\"",
    summary: "Um visitante entra na mansão decadente de Roderick Usher e encontra uma família, uma casa e uma mente desmoronando juntas.",
    curiosity: "A própria casa funciona como um símbolo vivo de decadência herdada.",
    themes: "Decadência, medo, família, arquitetura, sepultamento prematuro.",
    time: "Tempo médio de leitura: 35 minutos",
    cover: "url('../assets/img/livro aqueda da casa de Usher.jpg')",
    accent: "#C89B3C"
  },
  {
    id: "amontillado",
    title: "O Barril de Amontillado",
    year: "1846",
    quote: "\"Pelo amor de Deus, Montresor!\"",
    summary: "Durante o carnaval, Montresor atrai Fortunato para galerias subterrâneas e transforma a vingança em um ritual arrepiante.",
    curiosity: "O horror do conto nasce do controle: o narrador nunca parece duvidar do que está fazendo.",
    themes: "Vingança, orgulho, engano, sepultamento, crueldade.",
    time: "Tempo médio de leitura: 16 minutos",
    cover: "url('../assets/img/livro o barril de amontillado.jpg')",
    accent: "#7A1F28"
  },
  {
    id: "rue-morgue",
    title: "Os Assassinatos da Rua Morgue",
    year: "1841",
    quote: "\"As faculdades mentais chamadas analíticas...\"",
    summary: "C. Auguste Dupin investiga um brutal duplo assassinato em Paris, criando um dos primeiros modelos da ficção policial.",
    curiosity: "Muitos leitores consideram este o primeiro conto policial moderno.",
    themes: "Análise, mistério, razão, medo urbano.",
    time: "Tempo médio de leitura: 45 minutos",
    cover: "url('../assets/img/livro os assassinatos da rua morgue.jpg')",
    accent: "#C89B3C"
  },
  {
    id: "annabel-lee",
    title: "Annabel Lee",
    year: "1849",
    quote: "\"Em um reino junto ao mar...\"",
    summary: "Um eu lírico relembra um amor tão poderoso que nem a morte consegue separá-lo de Annabel Lee.",
    curiosity: "Foi o último poema completo de Poe e apareceu pouco depois de sua morte.",
    themes: "Amor, memória, morte, idealização.",
    time: "Tempo médio de leitura: 5 minutos",
    cover: "url('../assets/img/livro annabel lee.jpg')",
    accent: "#C89B3C"
  },
  {
    id: "pit-pendulum",
    title: "O Poço e o Pêndulo",
    year: "1842",
    quote: "\"Eu estava doente, doente até a morte...\"",
    summary: "Um prisioneiro condenado desperta na escuridão e enfrenta uma sequência de torturas físicas e psicológicas.",
    curiosity: "O conto se concentra de forma incomum no suspense corporal, mais do que na incerteza sobrenatural.",
    themes: "Confinamento, tortura, sobrevivência, terror.",
    time: "Tempo médio de leitura: 28 minutos",
    cover: "url('../assets/img/livro o poco e o pendulo.jpg')",
    accent: "#7A1F28"
  }
];

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navLinks = document.querySelectorAll("a[href]");

function updateHeader() {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 24 || document.body.classList.contains("detail-page"));
}

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });
  reveals.forEach((item) => observer.observe(item));
}

function setupMenu() {
  if (!menuToggle) return;
  menuToggle.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
}

function setupPageTransitions() {
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href === window.location.hash) return;
    link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
    });
  });
}

function navigateWithTransition(href) {
  if (!href || document.body.dataset.autoNavigating === "true") return;
  document.body.dataset.autoNavigating = "true";
  document.body.classList.remove("menu-open");
  window.location.href = href;
}

function setupAutoNextPage() {
  // Exige uma segunda rolagem no topo/fim para evitar troca de página acidental.
  const page = window.location.pathname.split("/").pop() || "index.html";
  const flow = ["index.html", "books.html", "about.html", "contact.html"];
  const pageIndex = flow.indexOf(page);
  if (pageIndex === -1) return;
  const nextPage = flow[pageIndex + 1];
  const previousPage = flow[pageIndex - 1];

  let armed = true;
  let pendingDirection = "";
  let pendingTimer = 0;
  const cue = document.createElement("div");
  cue.className = "page-scroll-cue";
  document.body.appendChild(cue);

  const showCue = (text, direction) => {
    cue.textContent = text;
    cue.classList.add("visible");
    pendingDirection = direction;
    window.clearTimeout(pendingTimer);
    pendingTimer = window.setTimeout(() => {
      cue.classList.remove("visible");
      pendingDirection = "";
    }, 1600);
  };

  const checkEdgeScroll = (event) => {
    if (!armed) return;
    const scrollPosition = window.scrollY + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;
    const atBottom = pageHeight - scrollPosition <= 12;
    const atTop = window.scrollY <= 2;

    if (event.deltaY > 0 && atBottom && nextPage) {
      if (pendingDirection === "next") {
        armed = false;
        navigateWithTransition(nextPage);
        return;
      }
      showCue("Role novamente para avançar", "next");
    }

    if (event.deltaY < 0 && atTop && previousPage) {
      if (pendingDirection === "previous") {
        armed = false;
        navigateWithTransition(previousPage);
        return;
      }
      showCue("Role novamente para voltar", "previous");
    }
  };

  const checkKeyboard = (event) => {
    if (!armed) return;
    const scrollPosition = window.scrollY + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;
    if ((event.key === "ArrowDown" || event.key === "PageDown") && pageHeight - scrollPosition <= 12 && nextPage) {
      armed = false;
      navigateWithTransition(nextPage);
    }
    if ((event.key === "ArrowUp" || event.key === "PageUp") && window.scrollY <= 2 && previousPage) {
      armed = false;
      navigateWithTransition(previousPage);
    }
  };

  window.addEventListener("wheel", checkEdgeScroll, { passive: true });
  window.addEventListener("keydown", checkKeyboard);
}

function setupParallax() {
  const parallaxItems = document.querySelectorAll("[data-parallax]");
  if (!parallaxItems.length) return;
  const move = () => {
    const y = window.scrollY;
    parallaxItems.forEach((item) => {
      const speed = Number(item.dataset.parallax);
      item.style.setProperty("--parallax-y", `${y * speed}px`);
    });
  };
  move();
  window.addEventListener("scroll", move, { passive: true });
}

function createParticles() {
  const container = document.querySelector("[data-particles]");
  if (!container) return;
  for (let i = 0; i < 44; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * -20}s`;
    particle.style.setProperty("--speed", `${14 + Math.random() * 22}s`);
    container.appendChild(particle);
  }
}

function setupCarousel() {
  // Monta o carrossel de obras a partir do array books.
  const stage = document.querySelector("[data-book-stage]");
  const carousel = document.querySelector("[data-carousel]");
  const dots = document.querySelector("[data-dots]");
  if (!stage || !carousel || !dots) return;

  let activeIndex = 0;
  let startX = 0;

  books.forEach((book, index) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.style.setProperty("--cover-bg", book.cover);
    card.innerHTML = `
      <h2>${book.title}</h2>
      <p>${book.year}</p>
      <a class="button" href="book.html?id=${book.id}">Ler</a>
    `;
    card.addEventListener("click", () => {
      if (index !== activeIndex) {
        activeIndex = index;
        render();
      }
    });
    stage.appendChild(card);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Mostrar ${book.title}`);
    dot.addEventListener("click", () => {
      activeIndex = index;
      render();
    });
    dots.appendChild(dot);
  });

  const cards = [...stage.querySelectorAll(".book-card")];
  const dotButtons = [...dots.querySelectorAll("button")];

  function render() {
    const cardGap = window.innerWidth <= 560 ? 128 : window.innerWidth <= 860 ? 154 : 210;
    cards.forEach((card, index) => {
      let offset = index - activeIndex;
      if (offset > books.length / 2) offset -= books.length;
      if (offset < -books.length / 2) offset += books.length;
      const hidden = Math.abs(offset) > 2;
      card.classList.toggle("active", offset === 0);
      card.style.setProperty("--x", `${offset * cardGap}px`);
      card.style.setProperty("--scale", offset === 0 ? "1.18" : Math.abs(offset) === 1 ? "0.9" : "0.74");
      card.style.setProperty("--opacity", hidden ? "0" : Math.abs(offset) === 2 ? "0.42" : "1");
      card.style.setProperty("--z", `${10 - Math.abs(offset)}`);
      card.style.setProperty("--bright", offset === 0 ? "1.08" : "0.72");
      card.style.pointerEvents = hidden ? "none" : "auto";
    });
    dotButtons.forEach((dot, index) => dot.classList.toggle("active", index === activeIndex));
  }

  function move(step) {
    activeIndex = (activeIndex + step + books.length) % books.length;
    render();
  }

  document.querySelector("[data-prev]")?.addEventListener("click", () => move(-1));
  document.querySelector("[data-next]")?.addEventListener("click", () => move(1));
  carousel.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
  });
  carousel.addEventListener("pointerup", (event) => {
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 36) move(delta > 0 ? -1 : 1);
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
  window.addEventListener("resize", render);
  render();
}

function setupBookDetail() {
  const detail = document.querySelector("[data-book-detail]");
  if (!detail) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "raven";
  const index = Math.max(0, books.findIndex((book) => book.id === id));
  const book = books[index] || books[0];
  const nextBook = books[(index + 1) % books.length];

  document.title = `${book.title} | Edgar Allan Poe`;
  document.querySelector("[data-detail-title]").textContent = book.title;
  document.querySelector("[data-detail-year]").textContent = book.year;
  document.querySelector("[data-detail-quote]").textContent = book.quote;
  document.querySelector("[data-detail-summary]").textContent = book.summary;
  document.querySelector("[data-detail-curiosity]").textContent = book.curiosity;
  document.querySelector("[data-detail-themes]").textContent = book.themes;
  document.querySelector("[data-detail-time]").textContent = book.time;
  document.querySelector("[data-detail-cover]").style.setProperty("--cover-bg", book.cover);
  document.querySelector("[data-next-book]").href = `book.html?id=${nextBook.id}`;
}

function setupTimeline() {
  const timeline = document.querySelector("[data-timeline]");
  if (!timeline) return;
  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const viewport = window.innerHeight;
    const progress = Math.min(100, Math.max(0, ((viewport * 0.62 - rect.top) / rect.height) * 100));
    timeline.style.setProperty("--timeline-progress", progress.toFixed(2));
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function setupLetterForm() {
  // Validação simples do formulário de contato feita no navegador.
  const form = document.querySelector("[data-letter-form]");
  const message = document.querySelector("[data-form-message]");
  if (!form || !message) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.classList.remove("sent");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const text = String(data.get("message") || "").trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2) {
      message.textContent = "Por favor, escreva seu nome.";
      return;
    }
    if (!validEmail) {
      message.textContent = "Por favor, escreva um email válido.";
      return;
    }
    if (text.length < 10) {
      message.textContent = "A carta precisa ter pelo menos dez caracteres.";
      return;
    }

    message.textContent = "Sua carta desapareceu na névoa.";
    form.classList.add("sent");
    form.reset();
  });
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
setupMenu();
setupPageTransitions();
setupAutoNextPage();
setupParallax();
createParticles();
revealOnScroll();
setupCarousel();
setupBookDetail();
setupTimeline();
setupLetterForm();
