const defaultContents = [
  {
    id: crypto.randomUUID(),
    type: "Aula",
    title: "Como estruturar sua primeira oferta",
    description: "Aula pratica para transformar conhecimento em uma assinatura simples."
  },
  {
    id: crypto.randomUUID(),
    type: "Post",
    title: "Checklist de lancamento",
    description: "Passo a passo privado para organizar conteudo, preco e promessa."
  },
  {
    id: crypto.randomUUID(),
    type: "Live",
    title: "Encontro da comunidade",
    description: "Sessao ao vivo semanal para tirar duvidas dos membros."
  },
  {
    id: crypto.randomUUID(),
    type: "Material",
    title: "Modelo de calendario de aulas",
    description: "Arquivo de apoio para planejar as proximas quatro semanas."
  }
];

const state = loadState();

const elements = {
  views: document.querySelectorAll(".view"),
  navButtons: document.querySelectorAll(".nav-button"),
  loginModal: document.querySelector("#loginModal"),
  loginForm: document.querySelector("#loginForm"),
  memberState: document.querySelector("#memberState"),
  contentGrid: document.querySelector("#contentGrid"),
  contentForm: document.querySelector("#contentForm"),
  contentTitle: document.querySelector("#contentTitle"),
  contentType: document.querySelector("#contentType"),
  contentDescription: document.querySelector("#contentDescription"),
  revenueMetric: document.querySelector("#revenueMetric"),
  memberMetric: document.querySelector("#memberMetric"),
  contentMetric: document.querySelector("#contentMetric")
};

document.querySelectorAll("[data-open-login]").forEach((button) => {
  button.addEventListener("click", () => elements.loginModal.showModal());
});

document.querySelector("[data-close-login]").addEventListener("click", () => {
  elements.loginModal.close();
});

document.querySelectorAll("[data-switch]").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.switch));
});

elements.navButtons.forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

elements.loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.member = {
    name: document.querySelector("#loginName").value.trim(),
    email: document.querySelector("#loginEmail").value.trim(),
    plan: "Premium"
  };
  saveState();
  elements.loginModal.close();
  switchView("members");
  render();
});

elements.contentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.contents.unshift({
    id: crypto.randomUUID(),
    type: elements.contentType.value,
    title: elements.contentTitle.value.trim(),
    description: elements.contentDescription.value.trim()
  });
  elements.contentForm.reset();
  saveState();
  render();
});

document.querySelector("#copyContentPlan").addEventListener("click", () => {
  const text = state.contents.map((item) => `${item.type}: ${item.title} - ${item.description}`).join("\n");
  navigator.clipboard.writeText(text).then(() => alert("Grade copiada."));
});

render();

function loadState() {
  const saved = localStorage.getItem("membropro-state");
  if (!saved) {
    return {
      member: null,
      contents: defaultContents
    };
  }
  try {
    return JSON.parse(saved);
  } catch {
    return {
      member: null,
      contents: defaultContents
    };
  }
}

function saveState() {
  localStorage.setItem("membropro-state", JSON.stringify(state));
}

function switchView(id) {
  elements.views.forEach((view) => view.classList.toggle("active", view.id === id));
  elements.navButtons.forEach((button) => button.classList.toggle("active", button.dataset.view === id));
}

function render() {
  renderMember();
  renderContents();
  renderMetrics();
}

function renderMember() {
  if (!state.member) {
    elements.memberState.innerHTML = `
      <span class="member-badge">Acesso bloqueado</span>
      <h3>Nenhum membro logado</h3>
      <p>Este MVP simula o login. Em producao, isso seria conectado ao Supabase, Firebase ou outro sistema de autenticacao.</p>
      <button class="primary-action" data-open-login-inline type="button">Entrar agora</button>
    `;
    document.querySelector("[data-open-login-inline]").addEventListener("click", () => elements.loginModal.showModal());
    return;
  }

  elements.memberState.innerHTML = `
    <span class="member-badge">Assinatura ativa</span>
    <h3>Bem-vindo, ${escapeHtml(state.member.name)}</h3>
    <p>${escapeHtml(state.member.email)} esta no plano ${escapeHtml(state.member.plan)} e pode acessar aulas, posts privados e materiais.</p>
    <button class="text-button" data-logout type="button">Sair</button>
  `;
  document.querySelector("[data-logout]").addEventListener("click", () => {
    state.member = null;
    saveState();
    render();
  });
}

function renderContents() {
  elements.contentGrid.innerHTML = state.contents.map((item) => `
    <article class="content-card">
      <span class="content-type">${escapeHtml(item.type)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <strong class="lock">${state.member ? "Liberado" : "Privado"}</strong>
    </article>
  `).join("");
}

function renderMetrics() {
  const members = 84;
  const averageTicket = 35;
  elements.memberMetric.textContent = members;
  elements.revenueMetric.textContent = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  }).format(members * averageTicket);
  elements.contentMetric.textContent = state.contents.length;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
