/* ======================================================================
   ANIMAÇÕES E INTERAÇÕES DO PORTFÓLIO
   Você não precisa mexer aqui para adicionar projetos: use o projetos.js.
   Este arquivo cria os cartões, os filtros, a janela de detalhes
   e todas as animações do site.
   ====================================================================== */

(() => {
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s) => document.querySelector(s);

  /* ---------- Capa do projeto: imagem, se houver; senão uma capa gerada com a cor do projeto */
  const capa = (p, i) => {
    if (p.imagem)
      return `<div class="capa"><img src="${esc(p.imagem)}" alt="" loading="lazy"></div>`;
    const ini = esc(
      p.titulo
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2),
    );
    const c = esc(p.cor || "#2b3ae8"),
      r = (i * 37) % 90;
    return `<div class="capa" style="background:${c}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="${300 - r}" cy="${60 + r}" r="140" fill="#fff" opacity=".12"/>
    <circle cx="${60 + r}" cy="260" r="110" fill="#000" opacity=".12"/>
    <rect x="${120 + r / 2}" y="40" width="160" height="160" rx="30" fill="#fff" opacity=".08" transform="rotate(${15 + r} 200 120)"/></svg><b>${ini}</b></div>`;
  };

  /* ---------- Idioma e tema: preferências salvas no navegador de quem visita */
  const salvo = (chave) => {
    try {
      return localStorage.getItem(chave);
    } catch (e) {
      return null;
    }
  };
  const salva = (chave, valor) => {
    try {
      localStorage.setItem(chave, valor);
    } catch (e) {}
  };
  // Idioma inicial: o que a pessoa escolheu antes; senão, o idioma do navegador
  let idioma = salvo("idioma") || (navigator.language.startsWith("pt") ? "pt" : "en");
  if (!TEXTOS[idioma]) idioma = "pt";
  const T = (chave) => TEXTOS[idioma][chave] ?? TEXTOS.pt[chave] ?? "";
  // Texto de um projeto no idioma atual; se faltar em inglês, usa o português
  const txt = (p, campo) => (p[idioma] && p[idioma][campo]) || (p.pt && p.pt[campo]) || "";

  /* ---------- Filtros (por tecnologia) ---------- */
  const TODOS = "*";
  const tags = [TODOS, ...new Set(PROJETOS.flatMap((p) => p.tags))];
  let ativo = TODOS;
  const filtros = $("#filtros");
  const desenhaFiltros = () => {
    filtros.setAttribute("aria-label", T("filtroRotulo"));
    filtros.innerHTML = tags
      .map(
        (t) =>
          `<button type="button" data-tag="${esc(t)}" aria-pressed="${t === ativo}">${esc(t === TODOS ? T("filtroTodos") : t)}</button>`,
      )
      .join("");
    filtros.querySelectorAll("button").forEach(hoverCursor);
  };

  const grade = $("#grade");
  const desenha = () => {
    const lista = PROJETOS.map((p, i) => [p, i]).filter(
      ([p]) => ativo === TODOS || p.tags.includes(ativo),
    );
    grade.innerHTML = lista.length
      ? lista
          .map(
            ([p, i], k) => `
    <button class="card entrando" type="button" data-i="${i}" style="animation-delay:${k * 70}ms">
      ${capa(p, i)}
      <div class="info"><h3>${esc(p.titulo)}</h3><p class="meta">${esc(txt(p, "cliente"))}, ${esc(p.ano)}</p>
      <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div></div>
    </button>`,
          )
          .join("")
      : `<p class="vazio">${esc(T("semProjetos"))}</p>`;
    liga();
  };

  filtros.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.tag === ativo) return;
    ativo = b.dataset.tag;
    filtros.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const cards = grade.querySelectorAll(".card");
    if (reduz || !cards.length) return desenha();
    cards.forEach((c) => c.classList.add("saindo"));
    setTimeout(desenha, 280);
  });

  /* ---------- Inclinação 3D + brilho que segue o mouse */
  function liga() {
    grade.querySelectorAll(".card").forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        if (reduz || e.pointerType !== "mouse") return;
        const r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", x * 100 + "%");
        c.style.setProperty("--my", y * 100 + "%");
        c.style.transform = `rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg) translateZ(0)`;
      });
      c.addEventListener("pointerleave", () => {
        c.style.transform = "";
      });
      c.addEventListener("animationend", () => c.classList.remove("entrando"), { once: true });
      c.addEventListener("click", () => abre(+c.dataset.i));
      hoverCursor(c);
    });
  }

  /* ---------- Janela de detalhes ---------- */
  const modal = $("#modal");

  /* ---------- NOVO (projeto Gio): mídias da janela de detalhes ----------
     Estas funções só aparecem se o projeto tiver os campos extras
     (video, galeria, destaques, codigo) descritos no projetos.js.
     Projeto sem esses campos continua mostrando só a capa e o texto. */

  // Topo da janela: o vídeo, se houver; senão a capa de sempre.
  // "muted" + "playsinline" são obrigatórios para o vídeo tocar sozinho
  // no celular (iPhone e Android bloqueiam autoplay com som).
  const topoModal = (p, i) =>
    p.video
      ? `<div class="m-video${p.formato === "celular" ? " celular" : ""}">
          <video src="${esc(p.video)}" ${p.poster ? `poster="${esc(p.poster)}"` : ""}
            autoplay muted loop playsinline controls preload="metadata"
            aria-label="${esc(T("videoRotulo"))} ${esc(p.titulo)}"></video></div>`
      : capa(p, i);

  // Lista de tópicos ("destaques"), no idioma atual
  const listaDestaques = (p) => {
    const d = (p[idioma] && p[idioma].destaques) || (p.pt && p.pt.destaques) || [];
    return d.length
      ? `<h4>${esc(T("destaquesTitulo"))}</h4><ul class="m-destaques">${d.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
      : "";
  };

  // Galeria de prints. Cada print é um botão que abre a imagem grande.
  // loading="lazy" faz as imagens só baixarem quando aparecem na tela.
  const listaGaleria = (p) =>
    p.galeria && p.galeria.length
      ? `<h4>${esc(T("galeriaTitulo"))}</h4>
        <div class="m-galeria${p.formato === "celular" ? " celular" : ""}">${p.galeria
          .map(
            (src, k) =>
              `<button type="button" data-zoom="${esc(src)}" aria-label="${esc(T("ampliarImagem"))} ${k + 1}"><img src="${esc(src)}" alt="" loading="lazy"></button>`,
          )
          .join("")}</div>`
      : "";

  function abre(i) {
    const p = PROJETOS[i];
    modal.innerHTML = `<button class="fechar" type="button" aria-label="${esc(T("fechar"))}">×</button>${topoModal(p, i)}
    <div class="m-in"><p class="meta">${esc(txt(p, "cliente"))}, ${esc(p.ano)}</p><h3 id="m-titulo">${esc(p.titulo)}</h3>
    <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    <p><strong>${esc(txt(p, "resumo"))}</strong></p><p>${esc(txt(p, "descricao"))}</p>
    ${listaDestaques(p)}${listaGaleria(p)}
    <div class="m-acoes">${p.link ? `<a class="btn solid" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(T("abrirProjeto"))}</a>` : ""}
    ${p.codigo ? `<a class="btn ghost" href="${esc(p.codigo)}" target="_blank" rel="noopener">${esc(T("verCodigo"))}</a>` : ""}
    <button class="btn ghost" type="button" data-fecha>${esc(T("voltarProjetos"))}</button></div></div>`;
    modal.showModal();
    cursorPorCima();
    modal
      .querySelectorAll(".fechar,[data-fecha]")
      .forEach((b) => b.addEventListener("click", () => modal.close()));
    // NOVO (projeto Gio): clicar num print abre ele grande; clicar de novo fecha
    modal.querySelectorAll("[data-zoom]").forEach((b) => {
      hoverCursor(b);
      b.addEventListener("click", () => zoom(b.dataset.zoom));
    });
  }
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  // NOVO (projeto Gio): para o vídeo ao fechar a janela, para não ficar
  // tocando escondido e gastando bateria/dados de quem visita.
  modal.addEventListener("close", () => {
    const v = modal.querySelector("video");
    if (v) v.pause();
  });

  /* ---------- NOVO (projeto Gio): print ampliado ----------
     Uma camada por cima da janela de detalhes. Fecha com clique ou Esc. */
  function zoom(src) {
    const z = document.createElement("div");
    z.className = "zoom";
    z.setAttribute("popover", "manual"); // fica acima da janela, como o cursor
    z.innerHTML = `<button class="fechar" type="button" aria-label="${esc(T("fechar"))}">×</button><img src="${esc(src)}" alt="">`;
    modal.appendChild(z);
    const btnX = z.querySelector(".fechar");
    hoverCursor(btnX);
    const fecha = () => {
      z.remove();
      cur.classList.remove("big");
      removeEventListener("keydown", tecla, true);
    };
    const tecla = (e) => {
      if (e.key === "Escape") {
        e.preventDefault(); // não deixa o Esc fechar a janela de detalhes junto
        fecha();
      }
    };
    z.addEventListener("click", fecha);
    modal.addEventListener("close", fecha, { once: true });
    addEventListener("keydown", tecla, true);
    if (z.showPopover) z.showPopover();
    btnX.focus({ preventScroll: true });
    cursorPorCima();
  }

  /* ---------- Troca de idioma ---------- */
  const btnIdioma = $("#btnIdioma");
  const aplicaIdioma = () => {
    document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
    document.title = T("tituloPagina");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = T(el.dataset.i18n);
    });
    $("#foto").alt = T("fotoAlt");
    btnIdioma.textContent = idioma === "pt" ? "EN" : "PT";
    btnIdioma.setAttribute("aria-label", T("botaoIdioma"));
    desenhaFiltros();
    desenha();
    atualizaBotaoTema();
  };
  btnIdioma.addEventListener("click", () => {
    idioma = idioma === "pt" ? "en" : "pt";
    salva("idioma", idioma);
    aplicaIdioma();
  });

  /* ---------- Tema claro e escuro ---------- */
  const raiz = document.documentElement,
    btnTema = $("#btnTema");
  // Se a pessoa nunca escolheu, segue o tema do computador dela
  if (!raiz.dataset.theme)
    raiz.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  function atualizaBotaoTema() {
    btnTema.setAttribute(
      "aria-label",
      raiz.dataset.theme === "dark" ? T("botaoTemaClaro") : T("botaoTemaEscuro"),
    );
  }
  btnTema.addEventListener("click", () => {
    raiz.dataset.theme = raiz.dataset.theme === "dark" ? "light" : "dark";
    salva("tema", raiz.dataset.theme);
    atualizaBotaoTema();
  });

  /* ---------- Skills e faixa rolante ---------- */
  $("#skills").innerHTML = SKILLS.map((s) => `<span>${esc(s)}</span>`).join("");
  const mq = SKILLS.map((s) => `<span>${esc(s)}</span><span aria-hidden="true">✦</span>`).join("");
  $("#mq").innerHTML = mq;
  $("#mq2").innerHTML = mq;

  /* ---------- Nome entrando letra por letra */
  const h1 = $("#nome"),
    nomeTxt = h1.textContent;
  h1.setAttribute("aria-label", nomeTxt);
  h1.innerHTML = [...nomeTxt]
    .map((c, k) =>
      c === " "
        ? " "
        : `<span class="ch" aria-hidden="true" style="animation-delay:${200 + k * 45}ms">${esc(c)}</span>`,
    )
    .join("");

  /* ---------- Campo de pontos no hero que foge do cursor */
  const cv = $("#dots"),
    ctx = cv.getContext("2d"),
    hero = $("#hero");
  let W = 0,
    H = 0,
    pts = [],
    mx = -999,
    my = -999,
    t = 0;
  const monta = () => {
    const d = devicePixelRatio || 1;
    W = hero.clientWidth;
    H = hero.clientHeight;
    cv.width = W * d;
    cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    const g = W < 600 ? 26 : 34;
    pts = [];
    for (let y = g / 2; y < H; y += g)
      for (let x = g / 2; x < W; x += g) pts.push({ x, y, ox: x, oy: y });
  };
  const ro = new ResizeObserver(monta);
  ro.observe(hero);
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => {
    mx = my = -999;
  });
  const quadro = () => {
    t += 0.015;
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      const dx = p.ox - mx,
        dy = p.oy - my,
        dist = Math.hypot(dx, dy),
        raio = 160;
      let tx = p.ox,
        ty = p.oy + (reduz ? 0 : Math.sin(t + p.ox * 0.012) * 4),
        s = 1.6;
      if (dist < raio) {
        const f = 1 - dist / raio;
        tx += (dx / (dist || 1)) * f * 46;
        ty += (dy / (dist || 1)) * f * 46;
        s = 1.6 + f * 3.5;
      }
      p.x += (tx - p.x) * 0.12;
      p.y += (ty - p.y) * 0.12;
      ctx.fillStyle = dist < raio ? "rgba(57,255,127,.95)" : "rgba(255,255,255,.28)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, s, 0, 6.283);
      ctx.fill();
    }
    if (!reduz) requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);

  /* ---------- Cursor personalizado ---------- */
  const cur = $("#cur");
  const ponto = document.createElement("div");
  ponto.id = "ponto";
  ponto.setAttribute("aria-hidden", "true");
  document.body.appendChild(ponto);
  // A janela de detalhes (<dialog>) abre na "camada do topo" do navegador, que fica
  // acima de qualquer z-index. Para o cursor não sumir atrás dela, ele também vira
  // um popover e é reaberto depois da janela, ficando sempre por cima.
  [cur, ponto].forEach((el) => el.setAttribute("popover", "manual"));
  function cursorPorCima() {
    [cur, ponto].forEach((el) => {
      if (!el.showPopover) return;
      if (el.matches(":popover-open")) el.hidePopover();
      el.showPopover();
    });
  }
  cursorPorCima();
  let cx = -100,
    cy = -100,
    ax = -100,
    ay = -100;
  addEventListener("pointermove", (e) => {
    cx = e.clientX;
    cy = e.clientY;
    ponto.style.transform = `translate(${cx}px,${cy}px)`;
    cur.classList.remove("fora");
    ponto.classList.remove("fora");
  });
  document.documentElement.addEventListener("mouseleave", () => {
    cur.classList.add("fora");
    ponto.classList.add("fora");
  });
  const segue = () => {
    ax += (cx - ax) * 0.2;
    ay += (cy - ay) * 0.2;
    cur.style.transform = `translate(${ax}px,${ay}px)`;
    requestAnimationFrame(segue);
  };
  if (!reduz) segue();
  function hoverCursor(el) {
    el.addEventListener("pointerenter", () => cur.classList.add("big"));
    el.addEventListener("pointerleave", () => cur.classList.remove("big"));
  }
  document.querySelectorAll("a,.btn,#filtros button,.skills span").forEach(hoverCursor);

  /* ---------- Botões magnéticos ---------- */
  document.querySelectorAll(".mag").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      if (reduz || e.pointerType !== "mouse") return;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
    });
    b.addEventListener("pointerleave", () => {
      b.style.transform = "";
    });
    b.style.transition = "transform .3s cubic-bezier(.2,.8,.2,1),background .25s,color .25s";
  });

  /* ---------- Barra de progresso + menu sólido ao rolar */
  const nav = $("#nav"),
    prog = $("#prog");
  const rolou = () => {
    const m = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`;
    nav.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
  };
  addEventListener("scroll", rolou, { passive: true });
  rolou();

  /* ---------- Revelar seções ao rolar ---------- */
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.15 },
  );
  document.querySelectorAll(".rv").forEach((el, k) => {
    el.style.transitionDelay = (k % 3) * 90 + "ms";
    io.observe(el);
  });

  /* ---------- Copiar e-mail ---------- */
  const toast = $("#toast");
  $("#copiar").addEventListener("click", async () => {
    const mail = $("#email").textContent;
    try {
      await navigator.clipboard.writeText(mail);
      toast.textContent = T("emailCopiado");
    } catch {
      toast.textContent = T("erroCopiar") + mail;
    }
    toast.classList.add("on");
    setTimeout(() => toast.classList.remove("on"), 2400);
  });

  $("#ano").textContent = new Date().getFullYear();
  aplicaIdioma();
})();