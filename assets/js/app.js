/* =====================================================================
   EL CHINITO ALAMEDA — Interacciones
   ===================================================================== */
(() => {
  "use strict";

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const WA_BASE = `https://wa.me/${RESTAURANT.phone}`;
  const money = (n) => {
    const num = Number(n);
    return Number.isInteger(num) ? `S/ ${num}` : `S/ ${num.toFixed(2)}`;
  };
  const waLink = (text) => `${WA_BASE}?text=${encodeURIComponent(text)}`;
  const DEFAULT_WA = waLink("Hola El Chinito Alameda, quiero hacer un pedido.");

  /* =====================================================
     Índice de platos
     ===================================================== */
  const INDEX = new Map();

  const register = (item) => {
    if (INDEX.has(item.id)) return;
    INDEX.set(item.id, item);
  };

  MENU.forEach((cat) => cat.groups.forEach((g) => g.items.forEach(register)));
  COMBOS.forEach(register);
  FAVORITES.forEach((f) => {
    if (!INDEX.has(f.id)) register({ id: f.id, name: f.name, desc: f.desc, price: f.price });
  });

  const priceOf = (id, variant) => {
    const item = INDEX.get(id);
    if (!item) return 0;
    if (variant && item.variants) {
      const v = item.variants.find((x) => x.label === variant);
      if (v) return v.price;
    }
    return item.price ?? 0;
  };

  /* =====================================================
     Render: favoritos
     ===================================================== */
  const favGrid = $("#fav-grid");
  if (favGrid) {
    favGrid.innerHTML = FAVORITES.map((f, i) => {
      const item = INDEX.get(f.id);
      const variant = f.variant || (item?.variants ? item.variants[0].label : null);
      return `
        <article class="dish reveal" style="--d:${i * 90}ms">
          <div class="dish__media">
            <img src="${f.img}" alt="${f.name}" loading="lazy" />
            <span class="dish__kicker">${f.kicker}</span>
            <span class="dish__price">
              <small>desde</small> ${money(f.price)}
            </span>
          </div>
          <div class="dish__body">
            <h3>${f.name}</h3>
            <p>${f.desc}</p>
            <button class="dish__add" type="button"
              data-add="${f.id}" ${variant ? `data-variant="${variant}"` : ""}>
              <svg class="ico" aria-hidden="true"><use href="#i-plus"/></svg>
              Agregar${variant ? ` <span>· ${variant}</span>` : ""}
            </button>
          </div>
        </article>`;
    }).join("");
  }

  /* =====================================================
     Render: promociones y carta (pestañas + paneles)
     ===================================================== */
  const boardTabs = $("#board-tabs");
  const boardPanels = $("#board-panels");
  const BOARD = [
    { id: "promos", ...PROMO_PANEL },
    ...MENU.map((cat) => ({
      id: cat.id,
      label: cat.label,
      icon: cat.icon || "i-bowl",
      kicker: cat.kicker || "",
      note: cat.note || ""
    }))
  ];

  const promoPrice = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

  const priceTag = (n) =>
    `<p class="promo__price"><small>S/</small> ${promoPrice(n)}</p>`;

  const promoMarkup = (c, i) => `
    <article class="promo reveal ${c.featured ? "is-featured" : ""}" style="--d:${i * 70}ms">
      <div class="promo__media">
        <img src="${c.img}" alt="${c.imgAlt || c.name}" loading="lazy" width="1000" height="750" />
        ${c.featured ? `<span class="promo__flag">Recomendado</span>` : ""}
      </div>
      <div class="promo__body">
        <span class="promo__tag">${c.tag}</span>
        <h4 class="promo__name">${c.name}</h4>
        <p class="promo__desc">${c.desc || ""}</p>
        <ul class="promo__list">
          ${c.includes.map((x) => `<li>${x}</li>`).join("")}
        </ul>
        <div class="promo__foot">
          ${priceTag(c.price)}
          <button class="btn-add" type="button" data-add="${c.id}" aria-label="Agregar ${c.name} al pedido">
            <svg class="ico" aria-hidden="true"><use href="#i-cart"/></svg>
            Agregar
          </button>
        </div>
      </div>
    </article>`;

  const itemMarkup = (item) => {
    const img = item.img || "assets/img/pollo-brasa.jpg";
    const media =
      `<div class="item__media"><img src="${img}" alt="Foto referencial de ${item.name}" loading="lazy" width="800" height="600" /></div>`;
    if (item.variants) {
      return `
        <article class="item item--variants">
          ${media}
          <div class="item__info">
            <h5>${item.name}</h5>
            <p>${item.desc}</p>
            <div class="item__variants">
              ${item.variants.map((v) => `
                <button class="chip" type="button" data-add="${item.id}" data-variant="${v.label}" aria-label="Agregar ${item.name}, ${v.label}, ${money(v.price)}">
                  ${v.label}<span>${money(v.price)}</span>
                </button>`).join("")}
            </div>
          </div>
        </article>`;
    }
    return `
      <article class="item">
        ${media}
        <div class="item__info">
          <h5>${item.name}</h5>
          <p>${item.desc}</p>
        </div>
        <div class="item__buy">
          <span class="item__price">${money(item.price)}</span>
          <button class="btn-add btn-add--sm" type="button" data-add="${item.id}" aria-label="Agregar ${item.name} al pedido">
            <svg class="ico" aria-hidden="true"><use href="#i-cart"/></svg>
            Agregar
          </button>
        </div>
      </article>`;
  };

  const headMarkup = (b) => `
    <header class="board-head">
      <span class="board-head__ico" aria-hidden="true">
        <svg class="ico"><use href="#${b.icon}"/></svg>
      </span>
      <div class="board-head__text">
        ${b.kicker ? `<p class="board-head__kicker">${b.kicker}</p>` : ""}
        <h3 class="board-head__title">${b.label}</h3>
        ${b.note ? `<p class="board-head__note">${b.note}</p>` : ""}
      </div>
    </header>`;

  const groupMarkup = (g) => `
    <div class="group ${g.promo ? "group--promo" : ""}">
      <h4 class="group__title">
        ${g.promo ? `<span class="group__flag">Oferta</span>` : ""}
        <span>${g.title}</span>
        ${g.promo ? `<svg class="ico" aria-hidden="true"><use href="#i-pizza"/></svg>` : ""}
      </h4>
      <div class="group__items">${g.items.map(itemMarkup).join("")}</div>
    </div>`;

  const panelMarkup = (b, i) => {
    if (b.id === "promos") {
      return `
        <section class="panel panel--promos ${i === 0 ? "is-active" : ""}" id="panel-promos"
          role="tabpanel" aria-labelledby="tab-promos" tabindex="0"${i === 0 ? "" : " hidden"}>
          ${headMarkup(b)}
          <div class="promo-grid">${COMBOS.map(promoMarkup).join("")}</div>
          <p class="board-foot reveal">
            ¿Buscas algo distinto? <button class="board-link" type="button" data-board-tab="brasa">Mira la carta completa</button> o
            <a href="https://wa.me/${RESTAURANT.phone}?text=${encodeURIComponent("Hola El Chinito Alameda, quiero armar un pedido para un grupo.")}" target="_blank" rel="noopener">escríbenos por WhatsApp</a>.
          </p>
        </section>`;
    }
    const cat = MENU.find((c) => c.id === b.id);
    const plain = cat.groups.filter((g) => !g.promo);
    const promos = cat.groups.filter((g) => g.promo);
    return `
      <section class="panel ${i === 0 ? "is-active" : ""}" id="panel-${cat.id}"
        role="tabpanel" aria-labelledby="tab-${cat.id}" tabindex="0"${i === 0 ? "" : " hidden"}>
        ${headMarkup(b)}
        ${promos.map(groupMarkup).join("")}
        ${plain.map(groupMarkup).join("")}
      </section>`;
  };

  const boardActivate = (id, opts = {}) => {
    if (!boardTabs || !BOARD.some((b) => b.id === id)) return;
    $$(".tab", boardTabs).forEach((t) => {
      const on = t.dataset.tab === id;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && opts.focusTab) t.focus();
    });
    $$(".panel", boardPanels).forEach((p) => {
      const on = p.id === `panel-${id}`;
      p.classList.toggle("is-active", on);
      p.hidden = !on;
    });
    boardTabs.dataset.active = id;
  };

  if (boardTabs && boardPanels) {
    boardTabs.innerHTML = BOARD.map((b, i) => `
      <button class="tab ${i === 0 ? "is-active" : ""}" role="tab" type="button"
        id="tab-${b.id}" aria-controls="panel-${b.id}" aria-selected="${i === 0}"
        tabindex="${i === 0 ? 0 : -1}" data-tab="${b.id}">
        <svg class="ico" aria-hidden="true"><use href="#${b.icon}"/></svg><span>${b.label}</span>
      </button>
    `).join("");

    boardPanels.innerHTML = BOARD.map(panelMarkup).join("");

    boardTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (tab) boardActivate(tab.dataset.tab);
    });

    boardTabs.addEventListener("keydown", (e) => {
      const tabs = $$(".tab", boardTabs);
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        boardActivate(next.dataset.tab, { focusTab: true });
        next.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      }
    });

    /* "Ver la carta": lleva directo a las pestañas, justo debajo del menú */
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href="#carta"]:not([data-board-tab])');
      if (!link) return;
      const bar = $(".board__bar");
      if (!bar) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      /* Las pestañas quedan justo debajo del menú fijo, sin que las tape */
      const navH = $("#nav")?.getBoundingClientRect().height || 0;
      const top = bar.getBoundingClientRect().top + window.scrollY - navH - 34;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", "#carta");
    });

    /* Enlaces y botones que abren una pestaña concreta (#carta + data-board-tab) */
    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-board-tab]");
      if (!jump) return;
      const id = jump.dataset.boardTab;
      boardActivate(id);
      if (jump.tagName !== "A") {
        const board = $("#carta");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        board?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        boardTabs.querySelector(`[data-tab="${id}"]`)?.focus({ preventScroll: true });
      }
    });

    /* #promociones abre la pestaña de promociones */
    const openFromHash = () => {
      if (location.hash === "#promociones") boardActivate("promos");
    };
    window.addEventListener("hashchange", openFromHash);
    openFromHash();
  }

  /* =====================================================
     Carrito
     ===================================================== */
  const STORE_KEY = "chinito.pedido.v1";
  /* El pedido solo dura mientras la pestaña esté abierta (sobrevive a recargar, no a cerrar). */
  try { localStorage.removeItem(STORE_KEY); } catch (_) {}
  const cartEl = $("#cart");
  const cartItemsEl = $("#cart-items");
  const cartTotalEl = $("#cart-total");
  const cartWaEl = $("#cart-wa");
  const cartFootEl = $(".cart__foot");
  const cartCountEls = $$("[data-cart-count]");
  let cart = [];

  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]");
    if (Array.isArray(saved)) cart = saved.filter((x) => x && x.id && x.qty > 0);
  } catch (_) { cart = []; }

  const saveCart = () => {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (_) {}
  };

  const cartQty = () => cart.reduce((n, x) => n + x.qty, 0);
  const cartTotal = () => cart.reduce((n, x) => n + x.price * x.qty, 0);

  const toastEl = $("#toast");
  let toastTimer;
  const toast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2200);
  };

  const renderCart = () => {
    const qty = cartQty();

    cartCountEls.forEach((el) => {
      el.textContent = qty;
      el.classList.toggle("is-on", qty > 0);
    });

    const cartBtn = $(".cart-btn");
    if (cartBtn) {
      cartBtn.setAttribute(
        "aria-label",
        qty ? `Ver mi pedido: ${qty} ${qty === 1 ? "plato" : "platos"}` : "Ver mi pedido"
      );
    }

    if (cartItemsEl) {
      if (!cart.length) {
        cartItemsEl.innerHTML = `
          <div class="cart__empty">
            <span>🥢</span>
            <p><strong>Tu pedido está vacío</strong><br />Agrega algo rico de la carta.</p>
            <a class="btn btn--ghost btn--sm" href="#carta" data-board-tab="promos" data-cart-close>Ver las ofertas</a>
          </div>`;
      } else {
        cartItemsEl.innerHTML = cart.map((x, i) => {
          const src = (INDEX.get(x.id) || {}).img || (FAVORITES.find((f) => f.id === x.id) || {}).img;
          const thumb = src
            ? `<img class="cart-row__img" src="${src}" alt="" loading="lazy" decoding="async" />`
            : `<span class="cart-row__img cart-row__img--empty" aria-hidden="true"></span>`;
          return `
          <div class="cart-row">
            ${thumb}
            <div class="cart-row__main">
              <strong>${x.name}${x.variant ? ` <em>(${x.variant})</em>` : ""}</strong>
              <span>${money(x.price)} c/u</span>
            </div>
            <div class="cart-row__side">
              <div class="qty">
                <button type="button" data-qty="-1" data-key="${x.key}" aria-label="Quitar uno">−</button>
                <span>${x.qty}</span>
                <button type="button" data-qty="1" data-key="${x.key}" aria-label="Agregar uno">+</button>
              </div>
              <strong class="cart-row__price">${money(x.price * x.qty)}</strong>
            </div>
          </div>
        `; }).join("");
      }
    }

    if (cartTotalEl) cartTotalEl.textContent = money(cartTotal());

    if (cartWaEl) {
      if (cart.length) {
        if (cartFootEl) cartFootEl.classList.remove("is-empty");
        const lines = cart.map((x) =>
          `• ${x.qty} × ${x.name}${x.variant ? ` (${x.variant})` : ""} — ${money(x.price * x.qty)}`
        );
        const msg = [
          "¡Hola El Chinito Alameda! 👋 Quiero hacer este pedido:",
          "",
          ...lines,
          "",
          `Total: ${money(cartTotal())}`,
          "",
          "Nombre:",
          "Dirección / delivery:"
        ].join("\n");
        cartWaEl.href = waLink(msg);
        cartWaEl.target = "_blank";
        cartWaEl.classList.remove("is-disabled");
        cartWaEl.removeAttribute("aria-disabled");
        cartWaEl.removeAttribute("tabindex");
      } else {
        if (cartFootEl) cartFootEl.classList.add("is-empty");
        /* Sin pedido: el enlace deja de ser enlace (sin href ni nueva pestaña) */
        cartWaEl.removeAttribute("href");
        cartWaEl.removeAttribute("target");
        cartWaEl.classList.add("is-disabled");
        cartWaEl.setAttribute("aria-disabled", "true");
        cartWaEl.setAttribute("tabindex", "-1");
      }
    }

    saveCart();
  };

  /* ---- Animación: la foto del plato vuela hasta el carrito ---- */
  const bump = (el) => {
    if (!el) return;
    el.classList.remove("pop");
    void el.offsetWidth; // reinicia la animación
    el.classList.add("pop");
  };

  /* Icono del carrito del encabezado; si no se ve, el botón de la barra inferior */
  const visibleCart = () =>
    [$(".cart-btn"), $(".mobile-bar [data-cart-open]")].find((el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
    });

  const flyToCart = (source) => {
    const target = visibleCart();
    const img = source?.closest(".item, .promo, .dish")?.querySelector("img");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!target || !img || calm || !img.animate) return bump(target);

    const from = img.getBoundingClientRect();
    const to = (target.querySelector(".ico") || target).getBoundingClientRect();
    const size = Math.min(from.width, from.height, 140);
    const x = from.left + (from.width - size) / 2;
    const y = from.top + (from.height - size) / 2;
    const dx = to.left + to.width / 2 - (x + size / 2);
    const dy = to.top + to.height / 2 - (y + size / 2);

    const fly = document.createElement("div");
    fly.className = "fly";
    fly.setAttribute("aria-hidden", "true");
    fly.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px`;
    const photo = document.createElement("img");
    photo.src = img.currentSrc || img.src;
    photo.alt = "";
    fly.appendChild(photo);
    document.body.appendChild(fly);

    // Línea recta: un solo elemento que se traslada y se encoge hasta el icono del carrito
    const duration = 650;
    const end = `translate(${dx}px, ${dy}px)`;
    fly.animate(
      [
        { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
        { opacity: 1, offset: 0.8 },
        { transform: `${end} scale(0.2)`, opacity: 0.6 }
      ],
      { duration, easing: "cubic-bezier(0.77, 0, 0.175, 1)", fill: "forwards" }
    ).onfinish = () => { fly.remove(); bump(target); };
  };

  const addToCart = (id, variant, source) => {
    const item = INDEX.get(id);
    if (!item) return;

    const price = priceOf(id, variant);
    const key = `${id}::${variant || ""}`;
    const found = cart.find((x) => x.key === key);

    if (found) found.qty += 1;
    else cart.push({ key, id, name: item.name, variant: variant || null, price, qty: 1 });

    renderCart();

    const label = `${item.name}${variant ? ` (${variant})` : ""}`;
    flyToCart(source);
    toast(`Agregado: ${label}`);
  };

  /* Delegación global de clics */
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      addToCart(addBtn.dataset.add, addBtn.dataset.variant, addBtn);
      return;
    }

    const qtyBtn = e.target.closest("[data-qty]");
    if (qtyBtn) {
      const key = qtyBtn.dataset.key;
      const delta = Number(qtyBtn.dataset.qty);
      const row = cart.find((x) => x.key === key);
      if (row) {
        row.qty += delta;
        if (row.qty <= 0) cart = cart.filter((x) => x.key !== key);
        renderCart();
      }
      return;
    }

    if (e.target.closest("[data-cart-open]")) {
      openCart();
      return;
    }

    if (e.target.closest("[data-cart-close]")) {
      closeCart();
      return;
    }
  });

  /* Abrir / cerrar carrito */
  let lastFocus = null;
  /* Mientras el carrito está abierto, el resto de la página queda inerte (sin foco ni lectores de pantalla) */
  const setPageInert = (on) => {
    [...document.body.children].forEach((el) => {
      if (el === cartEl || el.id === "toast" || el.tagName === "SCRIPT" || el.classList.contains("svg-sprite")) return;
      if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert");
    });
  };
  const openCart = () => {
    if (!cartEl) return;
    lastFocus = document.activeElement;
    cartEl.classList.add("is-open");
    cartEl.setAttribute("aria-hidden", "false");
    setPageInert(true);
    document.body.classList.add("no-scroll");
    setTimeout(() => $(".cart__close")?.focus(), 120);
  };
  const closeCart = () => {
    if (!cartEl) return;
    cartEl.classList.remove("is-open");
    cartEl.setAttribute("aria-hidden", "true");
    setPageInert(false);
    document.body.classList.remove("no-scroll");
    if (lastFocus instanceof HTMLElement) lastFocus.focus();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeMenu();
    }
    /* Foco atrapado dentro del carrito */
    if (e.key === "Tab" && cartEl?.classList.contains("is-open")) {
      const focusables = $$("a[href], button:not([disabled])", cartEl)
        .filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });

  renderCart();

  /* =====================================================
     Navegación
     ===================================================== */
  const nav = $("#nav");
  const waFloat = $(".wa-float");
  const heroEl = $(".hero");
  const onScroll = () => {
    nav?.classList.toggle("is-scrolled", window.scrollY > 16);
    /* El botón flotante de WhatsApp no tapa la portada: aparece al bajar */
    if (waFloat && heroEl) {
      waFloat.classList.toggle("is-away", heroEl.getBoundingClientRect().bottom > window.innerHeight * 0.75);
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $(".burger");
  const mobileMenu = $("#mobile-menu");
  const closeMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    burger?.setAttribute("aria-expanded", "false");
    burger?.setAttribute("aria-label", "Abrir menú");
    document.body.classList.remove("no-scroll");
  };
  burger?.addEventListener("click", () => {
    const open = !mobileMenu.classList.contains("is-open");
    mobileMenu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("no-scroll", open);
  });
  if (mobileMenu) $$("a", mobileMenu).forEach((a) => a.addEventListener("click", closeMenu));

  /* Scrollspy */
  const links = $$(".nav__links a");
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  /* =====================================================
     Revelado al hacer scroll
     ===================================================== */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = $$(".reveal");

  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* =====================================================
     Detalles
     ===================================================== */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* Botones de WhatsApp estáticos: texto por defecto */
  $$('a[href*="wa.me"]').forEach((a) => {
    if (!a.getAttribute("href").includes("text=")) a.href = DEFAULT_WA;
  });
})();
