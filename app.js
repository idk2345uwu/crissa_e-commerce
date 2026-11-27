// ============================================================
// CCRISA E-COMMERCE B2B — PROTOTIPO INTERACTIVO (V1–V7)
// Control de acceso estricto por sesión y RUT (RF-01 / RNF-01)
// ============================================================

const SERVICES = [
  {
    id: "SRV-01",
    name: "Inspección Termográfica y con Dron MT/AT",
    category: "Inspección y Mantención",
    voltage: "MT",
    mode: "RESERVA",
    price: 380000,
    unit: "Tarifa base reserva / jornada",
    img: "assets/termografia.png",
    sec: "Norma SEC / Auditoría Seguridad",
    availability: "Cupo cuadrilla disponible en 48 h",
    desc: "Detección de puntos calientes en subestaciones, líneas de distribución y transmisión mediante termografía certificada y dron.",
    recs: ["SRV-02", "SRV-06"]
  },
  {
    id: "SRV-02",
    name: "Medición de Sistemas de Puesta a Tierra",
    category: "Ensayos y Pruebas",
    voltage: "BT",
    mode: "RESERVA",
    price: 220000,
    unit: "Tarifa base reserva",
    img: "assets/ensayos-sec.png",
    sec: "Pliego Técnico RIC N°06 SEC",
    availability: "Cupo cuadrilla disponible mañana",
    desc: "Medición certificada de resistencia de malla a tierra con protocolo oficial para auditorías industriales y puesta en marcha.",
    recs: ["SRV-03", "SRV-01"]
  },
  {
    id: "SRV-03",
    name: "Prueba con Analizador de Red Eléctrica",
    category: "Ensayos y Pruebas",
    voltage: "BT",
    mode: "RESERVA",
    price: 290000,
    unit: "Tarifa base reserva",
    img: "assets/ensayos-sec.png",
    sec: "Calidad de Suministro SEC",
    availability: "Cupo disponible esta semana",
    desc: "Diagnóstico de armónicos, factor de potencia, caídas de tensión y balance de cargas en instalaciones existentes.",
    recs: ["SRV-02", "SRV-08"]
  },
  {
    id: "SRV-04",
    name: "Construcción de Líneas Eléctricas MT/AT",
    category: "Proyectos Eléctricos",
    voltage: "MT",
    mode: "COTIZACION",
    price: 0,
    unit: "Proyecto a medida (Cotización Formal)",
    img: "assets/lineas-mt.png",
    sec: "Ingeniería y Construcción SEC",
    availability: "Evaluación técnica en < 24 h hábiles",
    desc: "Tendido de líneas aéreas y subterráneas, postación, confección de mufas y puesta en marcha para minería e industria.",
    recs: ["SRV-06", "SRV-02"]
  },
  {
    id: "SRV-05",
    name: "Montaje y Mantención de Transformadores",
    category: "Proyectos Eléctricos",
    voltage: "AT",
    mode: "COTIZACION",
    price: 0,
    unit: "Proyecto a medida (Cotización Formal)",
    img: "assets/lineas-mt.png",
    sec: "Estándar MT/AT Certificado",
    availability: "Evaluación técnica prioritaria",
    desc: "Instalación, conexión, ajuste de protecciones y mantención preventiva/correctiva de transformadores de poder y distribución.",
    recs: ["SRV-01", "SRV-06"]
  },
  {
    id: "SRV-06",
    name: "Pruebas Hi-Pot y Aislación en Media Tensión",
    category: "Ensayos y Pruebas",
    voltage: "MT",
    mode: "RESERVA",
    price: 450000,
    unit: "Tarifa base reserva / ensayo",
    img: "assets/ensayos-sec.png",
    sec: "Protocolo Pre-Energización SEC",
    availability: "Cupo disponible en 72 h",
    desc: "Ensayos de rigidez dieléctrica Hi-Pot a cables y líneas MT antes de energización, con entrega de informe técnico firmado.",
    recs: ["SRV-02", "SRV-01"]
  },
  {
    id: "SRV-07",
    name: "Diseño de Tableros y Estudios de Protecciones",
    category: "Ingeniería Eléctrica",
    voltage: "MT",
    mode: "COTIZACION",
    price: 0,
    unit: "Proyecto a medida (Cotización Formal)",
    img: "assets/termografia.png",
    sec: "Documentación Normativa SEC",
    availability: "Evaluación ingeniería en 24 h",
    desc: "Cálculo y coordinación de protecciones eléctricas, estudios de iluminación y diseño de tableros de fuerza y control.",
    recs: ["SRV-03", "SRV-02"]
  },
  {
    id: "SRV-08",
    name: "Calibración de Instrumentación y Conexión PLC",
    category: "Instrumentación",
    voltage: "BT",
    mode: "RESERVA",
    price: 310000,
    unit: "Tarifa base lote instrumentos",
    img: "assets/ensayos-sec.png",
    sec: "Instrumentación Industrial",
    availability: "Cupo disponible esta semana",
    desc: "Calibración trazable de presión, temperatura y nivel, lazos de control PLC, sistemas neumáticos y apoyo a hidrociclones.",
    recs: ["SRV-03", "SRV-07"]
  }
];

const REC_CONTEXTS = {
  LINEA_MT: [
    { id: "SRV-06", reason: "Regla Normativa SEC: Ensayo Hi-Pot obligatorio previo a energizar líneas de Media Tensión." },
    { id: "SRV-02", reason: "Regla Normativa SEC: Verificación de malla a tierra exigida en recepción de obra eléctrica." },
    { id: "SRV-01", reason: "Similitud Contenido (MT): Termografía inicial recomendada para línea base de confiabilidad." }
  ],
  TRANSFORMADOR: [
    { id: "SRV-01", reason: "Similitud Contenido (MT/AT): Termografía post-montaje detecta falsos contactos en bornes." },
    { id: "SRV-06", reason: "Regla Normativa SEC: Validación dieléctrica de alimentadores asociados al transformador." },
    { id: "SRV-07", reason: "Complemento Ingeniería: Ajuste y coordinación de protecciones acorde a nueva potencia." }
  ],
  PLANTA_BT: [
    { id: "SRV-02", reason: "Mantenimiento Periódico: Medición semestral de puesta a tierra para auditoría SEC." },
    { id: "SRV-03", reason: "Similitud Contenido (BT): Analizador de red para prevenir multas por bajo factor de potencia." },
    { id: "SRV-08", reason: "Complemento Planta: Calibración de instrumentación y lazos PLC en la misma visita." }
  ]
};

// Base de datos simulada (NUNCA se expone globalmente; solo se filtra por RUT autenticado)
const ORDERS_DB = [
  {
    folio: "CCR-2026-041",
    company: "Minera Atacama SpA",
    rut: "76.482.190-K",
    date: "22/11/2026",
    commune: "Tierra Amarilla",
    type: "Cotización Formal + Reserva",
    items: ["Construcción de Líneas Eléctricas MT/AT", "Pruebas Hi-Pot y Aislación en Media Tensión"],
    total: 485000,
    stage: 3,
    slaBadge: "Atención Prioritaria (SLA ≤ 8 h)",
    slaClass: "badge-amber",
    statusNote: "Asignado a Ingeniería MT/AT • Documentación PDF verificada en S3"
  },
  {
    folio: "CCR-2026-036",
    company: "Minera Atacama SpA",
    rut: "76.482.190-K",
    date: "10/11/2026",
    commune: "Copiapó",
    type: "Reserva Directa (Webpay Plus)",
    items: ["Inspección Termográfica y con Dron MT/AT"],
    total: 380000,
    stage: 4,
    slaBadge: "Servicio Finalizado • Informe SEC",
    slaClass: "badge-green",
    statusNote: "Informe técnico certificado disponible para descarga"
  }
];

const STAGES = ["1. Recibida", "2. Eval. Técnica", "3. Cotiz. Enviada", "4. Cuadrilla Agendada", "5. Finalizada"];

// Estado de la aplicación (inicia SIN sesión para no exponer ningún dato privado)
let cart = [];
let activeSession = null; // { rut, company }

// Helpers
const clp = (n) => "$" + Number(n).toLocaleString("es-CL") + " CLP";
const byId = (id) => document.getElementById(id);
const normalizeRut = (r) => r.replace(/\./g, "").replace(/-/g, "").trim().toUpperCase();
const formatRutDisplay = (r) => r.trim().toUpperCase();

function validateRut(rut) {
  return /^[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-?[0-9kK]$/.test(rut.trim());
}

function showToast(msg) {
  const t = byId("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add("hidden"), 3400);
}

// ============================================================
// V2: RENDER CATÁLOGO Y FILTROS
// ============================================================
function renderCatalog() {
  const q = byId("search-input").value.trim().toLowerCase();
  const cat = byId("filter-category").value;
  const volt = byId("filter-voltage").value;
  const mode = byId("filter-mode").value;

  const filtered = SERVICES.filter((s) => {
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
    const matchC = cat === "ALL" || s.category === cat;
    const matchV = volt === "ALL" || s.voltage === volt;
    const matchM = mode === "ALL" || s.mode === mode;
    return matchQ && matchC && matchV && matchM;
  });

  const grid = byId("catalog-grid");
  if (!filtered.length) {
    grid.innerHTML = `<p style="color:#475569">No se encontraron servicios con esos filtros. Prueba limpiar la búsqueda.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((s) => `
    <article class="service-card">
      <img src="${s.img}" alt="${s.name}" />
      <div class="card-body">
        <div class="card-tags">
          <span class="badge ${s.mode === "RESERVA" ? "badge-green" : "badge-amber"}">
            ${s.mode === "RESERVA" ? "Reserva Directa" : "Cotización a Medida"}
          </span>
          <span class="badge badge-navy">${s.voltage}</span>
        </div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="price-line">
          ${s.mode === "RESERVA" ? `${clp(s.price)} <small style="font-weight:400;color:#475569">(${s.unit})</small>` : `A cotizar <small style="font-weight:400;color:#475569">• Folio formal</small>`}
        </div>
        <div class="card-actions">
          <button class="btn btn-outline btn-sm" onclick="openServiceModal('${s.id}')">Ver Ficha (V3)</button>
          <button class="btn btn-navy btn-sm" onclick="addToCart('${s.id}')">+ Añadir</button>
        </div>
      </div>
    </article>
  `).join("");
}

// ============================================================
// V3: MODAL FICHA DE SERVICIO
// ============================================================
window.openServiceModal = function (id) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return;

  const recs = s.recs.map((rid) => SERVICES.find((x) => x.id === rid)).filter(Boolean);
  byId("modal-content").innerHTML = `
    <span class="eyebrow">V3 • Ficha Técnica de Servicio (${s.id})</span>
    <h2 id="modal-title" style="color:var(--navy);margin-bottom:8px">${s.name}</h2>
    <div class="card-tags" style="margin-bottom:12px">
      <span class="badge ${s.mode === "RESERVA" ? "badge-green" : "badge-amber"}">${s.mode === "RESERVA" ? "Reserva y Pago Directo" : "Carrito de Cotización Formal"}</span>
      <span class="badge badge-navy">Tensión: ${s.voltage}</span>
      <span class="badge badge-navy">${s.sec}</span>
    </div>
    <img src="${s.img}" alt="${s.name}" style="width:100%;height:185px;object-fit:cover;border-radius:10px;margin-bottom:12px" />
    <p style="margin-bottom:10px;font-size:0.94rem">${s.desc}</p>
    <p style="font-size:0.88rem;color:var(--muted);margin-bottom:14px">
      <strong>Disponibilidad cuadrilla:</strong> ${s.availability} &nbsp;|&nbsp;
      <strong>Valor:</strong> ${s.mode === "RESERVA" ? clp(s.price) + " (Tarifa base)" : "Presupuesto técnico a medida"}
    </p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px">
      <button class="btn btn-amber" onclick="addToCart('${s.id}'); closeModal(); openDrawer();">+ Agregar al Carrito Híbrido</button>
      <button class="btn btn-outline btn-sm" onclick="shareService('LinkedIn','${s.name}')">Compartir LinkedIn (V7)</button>
      <button class="btn btn-outline btn-sm" onclick="shareService('WhatsApp','${s.name}')">Enviar por WhatsApp (V7)</button>
    </div>
    <div style="background:var(--green-bg);border:1px solid #BBF7D0;border-radius:10px;padding:12px">
      <strong style="color:#166534;font-size:0.88rem;display:block;margin-bottom:8px">
        V6 • Servicios complementarios sugeridos por normativa SEC:
      </strong>
      <div style="display:grid;gap:8px">
        ${recs.map((r) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;padding:8px 10px;border-radius:8px">
            <div>
              <strong style="font-size:0.86rem;color:var(--navy)">${r.name}</strong>
              <small style="display:block;color:var(--muted);font-size:0.78rem">Motivo: Complemento técnico sugerido para ${s.voltage} • ${r.mode === "RESERVA" ? clp(r.price) : "A cotizar"}</small>
            </div>
            <button class="btn btn-navy btn-sm" onclick="addToCart('${r.id}')">+ Añadir</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  byId("service-modal").classList.remove("hidden");
};

window.shareService = function (channel, name) {
  showToast(`Enlace de «${name}» listo para compartir por ${channel} (con etiqueta UTM).`);
};

function closeModal() { byId("service-modal").classList.add("hidden"); }

// ============================================================
// V6: RENDER RECOMENDADOR HÍBRIDO
// ============================================================
function renderRecommendations(ctxKey = "LINEA_MT") {
  const list = REC_CONTEXTS[ctxKey] || REC_CONTEXTS.LINEA_MT;
  byId("rec-grid").innerHTML = list.map((item) => {
    const s = SERVICES.find((x) => x.id === item.id);
    return `
      <article class="rec-card">
        <div class="card-tags">
          <span class="badge badge-green">${s.mode === "RESERVA" ? "Reserva Directa" : "Cotización"}</span>
          <span class="badge badge-navy">${s.voltage}</span>
        </div>
        <h3>${s.name}</h3>
        <div class="rec-reason"><strong>Explicabilidad:</strong> ${item.reason}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px">
          <strong style="color:var(--navy);font-size:0.9rem">${s.mode === "RESERVA" ? clp(s.price) : "A cotizar"}</strong>
          <button class="btn btn-navy btn-sm" onclick="addToCart('${s.id}')">+ Añadir a solicitud</button>
        </div>
      </article>
    `;
  }).join("");
}

// ============================================================
// V4: CARRITO HÍBRIDO Y CHECKOUT DUAL
// ============================================================
window.addToCart = function (id) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return;
  if (!cart.some((x) => x.id === id)) {
    cart.push(s);
    updateCartUI();
    showToast(`«${s.name}» añadido al Carrito Híbrido.`);
  } else {
    showToast(`«${s.name}» ya está en tu carrito.`);
  }
};

window.removeFromCart = function (id) {
  cart = cart.filter((x) => x.id !== id);
  updateCartUI();
};

function updateCartUI() {
  byId("cart-count").textContent = cart.length;
  const itemsEl = byId("cart-items");
  const formEl = byId("checkout-form");
  const crossEl = byId("cart-cross-sell");
  byId("checkout-success").classList.add("hidden");

  if (!cart.length) {
    itemsEl.innerHTML = `<p style="color:var(--muted);font-size:0.9rem">Tu carrito está vacío. Agrega servicios de <strong>Reserva Directa</strong> o <strong>Cotización a Medida</strong> desde el catálogo.</p>`;
    formEl.classList.add("hidden");
    crossEl.classList.add("hidden");
    return;
  }

  // Si el cliente ya tiene sesión, prellenar sus propios datos
  if (activeSession) {
    byId("b2b-rut").value = activeSession.rut;
    byId("b2b-company").value = activeSession.company;
  }

  itemsEl.innerHTML = cart.map((s) => `
    <div class="cart-item">
      <div>
        <strong>${s.name}</strong>
        <small>${s.mode === "RESERVA" ? `Reserva Directa • ${clp(s.price)}` : "Cotización Formal a Medida (sin cobro hoy)"} • ${s.voltage}</small>
      </div>
      <button class="link-btn" onclick="removeFromCart('${s.id}')">Quitar</button>
    </div>
  `).join("");

  const suggested = SERVICES.find((s) => s.id === "SRV-02" && !cart.some((c) => c.id === "SRV-02"))
    || SERVICES.find((s) => s.id === "SRV-06" && !cart.some((c) => c.id === "SRV-06"));
  if (suggested) {
    crossEl.classList.remove("hidden");
    crossEl.innerHTML = `
      <strong style="color:#166534;display:block;margin-bottom:4px">V6 • Optimiza el despliegue de cuadrilla:</strong>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span>Añade <strong>${suggested.name}</strong> (${clp(suggested.price)}) en la misma visita a faena.</span>
        <button type="button" class="btn btn-navy btn-sm" onclick="addToCart('${suggested.id}')">+ Sumar</button>
      </div>
    `;
  } else {
    crossEl.classList.add("hidden");
  }

  formEl.classList.remove("hidden");
  updateTotals();
}

function updateTotals() {
  const reservaSum = cart.filter((x) => x.mode === "RESERVA").reduce((a, b) => a + b.price, 0);
  const quoteCount = cart.filter((x) => x.mode === "COTIZACION").length;
  const communeSel = byId("b2b-commune");
  const mobFee = reservaSum > 0 ? Number(communeSel.selectedOptions[0].dataset.fee || 0) : 0;

  byId("payment-section").classList.toggle("hidden", reservaSum === 0);
  byId("checkout-totals").innerHTML = `
    <div style="display:flex;justify-content:space-between"><span>Servicios Reserva Directa:</span><strong>${clp(reservaSum)}</strong></div>
    <div style="display:flex;justify-content:space-between"><span>Despliegue terreno (${communeSel.value}):</span><strong>${clp(mobFee)}</strong></div>
    <div style="display:flex;justify-content:space-between"><span>Ítems en Cotización Formal:</span><strong>${quoteCount} proyecto(s)</strong></div>
    <div style="display:flex;justify-content:space-between;border-top:1px solid #CBD5E1;margin-top:6px;padding-top:6px;color:var(--navy)">
      <strong>Total a pagar hoy (Reserva):</strong><strong>${clp(reservaSum + mobFee)}</strong>
    </div>
  `;
}

// Clasificación ML interna (al cliente se le informa solo su SLA comprometido, nunca scores internos de venta)
function evaluateClientSla({ urgency, sector, hasPdf, hasMTAT }) {
  if (urgency === "Crítica") {
    return {
      slaBadge: "Emergencia Prioritaria (SLA ≤ 2 h)",
      slaClass: "badge-red",
      statusNote: "Derivación inmediata a guardia de Ingeniería Eléctrica (enrutamiento automático ML)."
    };
  }
  if (hasMTAT || (sector === "Minería" && hasPdf)) {
    return {
      slaBadge: "Atención Prioritaria (SLA ≤ 8 h)",
      slaClass: "badge-amber",
      statusNote: "Asignado a evaluación técnica MT/AT con verificación documental segura."
    };
  }
  return {
    slaBadge: "Atención Estándar (SLA ≤ 24 h hábiles)",
    slaClass: "badge-navy",
    statusNote: "Solicitud registrada en cola de evaluación comercial y técnica."
  };
}

// ============================================================
// V5: PORTAL PRIVADO AISLADO ESTRICTAMENTE POR RUT DE SESIÓN
// ============================================================
function renderOrderCard(o) {
  return `
    <article class="order-card">
      <div class="order-head">
        <div>
          <strong style="color:var(--navy);font-size:1rem">Folio #${o.folio}</strong>
          <span class="order-meta"> • ${o.date} • ${o.commune} • ${o.type}</span>
        </div>
        <span class="badge ${o.slaClass}">${o.slaBadge}</span>
      </div>
      <div style="font-size:0.88rem;margin-bottom:6px"><strong>Servicios solicitados:</strong> ${o.items.join(" + ")}</div>
      <div class="stepper">
        ${STAGES.map((st, idx) => `<div class="step ${idx < o.stage ? "done" : idx === o.stage ? "current" : ""}">${st}</div>`).join("")}
      </div>
      <div class="order-foot">
        <span>${o.statusNote} ${o.total > 0 ? `• Total reserva: ${clp(o.total)}` : "• Cotización formal sin cobro previo"}</span>
        <button class="btn btn-outline btn-sm" onclick="showToast('Abriendo soporte privado para tu Folio #${o.folio}')">Soporte Folio (RF-10)</button>
      </div>
    </article>
  `;
}

function renderPortal() {
  const gate = byId("portal-auth-gate");
  const priv = byId("portal-private-view");
  const pill = byId("account-pill");
  const navBtn = byId("btn-open-portal");

  if (!activeSession) {
    gate.classList.remove("hidden");
    priv.classList.add("hidden");
    pill.classList.add("hidden");
    navBtn.textContent = "Iniciar Sesión Empresa";
    return;
  }

  gate.classList.add("hidden");
  priv.classList.remove("hidden");
  pill.classList.remove("hidden");
  byId("acc-company").textContent = activeSession.company;
  byId("acc-rut").textContent = `RUT ${activeSession.rut}`;
  byId("privacy-rut-badge").textContent = `${activeSession.rut} (${activeSession.company})`;
  navBtn.textContent = `Cuenta: ${activeSession.company.slice(0, 16)}`;

  // FILTRO ESTRICTO DE AISLAMIENTO POR RUT: jamás muestra pedidos de otros clientes
  const myRut = normalizeRut(activeSession.rut);
  const q = byId("folio-search").value.trim().toLowerCase();
  const myOrders = ORDERS_DB.filter((o) => normalizeRut(o.rut) === myRut).filter((o) =>
    !q || o.folio.toLowerCase().includes(q) || o.items.join(" ").toLowerCase().includes(q)
  );

  const listEl = byId("orders-list");
  if (!myOrders.length) {
    listEl.innerHTML = `
      <div class="order-card" style="text-align:center;color:var(--muted)">
        No tienes solicitudes registradas aún bajo el RUT <strong>${activeSession.rut}</strong>.
        <div style="margin-top:10px"><a href="#catalogo" class="btn btn-navy btn-sm">Explorar Catálogo y Crear Solicitud</a></div>
      </div>`;
  } else {
    listEl.innerHTML = myOrders.map(renderOrderCard).join("");
  }

  // Recomendación Postventa (V6) adaptada al historial propio del cliente autenticado
  byId("postventa-box").innerHTML = `
    <div>
      <span class="badge badge-green">Recomendación Privada Postventa (V6) • Mantención Preventiva</span>
      <h3>Sugerencia personalizada para ${activeSession.company}</h3>
      <p>Según el perfil técnico de tus solicitudes en Atacama, recomendamos programar periódicamente <strong>Inspección Termográfica MT/AT</strong> y <strong>Medición de Puesta a Tierra</strong> cada 6 a 12 meses para mantener cumplimiento SEC.</p>
    </div>
    <button class="btn btn-navy" onclick="addToCart('SRV-01'); addToCart('SRV-02'); openDrawer();">+ Agendar Pack Preventivo</button>
  `;
}

function setSession(rut, company) {
  activeSession = { rut: formatRutDisplay(rut), company: company.trim() || "Empresa Cliente B2B" };
  byId("lookup-result").classList.add("hidden");
  renderPortal();
}

function openDrawer() { byId("cart-drawer").classList.remove("hidden"); updateCartUI(); }
function closeDrawer() { byId("cart-drawer").classList.add("hidden"); }

// ============================================================
// EVENTOS
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  renderRecommendations("LINEA_MT");
  renderPortal();

  ["search-input", "filter-category", "filter-voltage", "filter-mode"].forEach((id) =>
    byId(id).addEventListener("input", renderCatalog)
  );
  byId("folio-search").addEventListener("input", renderPortal);
  byId("b2b-commune").addEventListener("change", updateTotals);

  // Quick category buttons (V1 -> V2)
  document.querySelectorAll("[data-quick-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      byId("filter-category").value = btn.dataset.quickCat;
      renderCatalog();
      byId("catalogo").scrollIntoView({ behavior: "smooth" });
    });
  });

  // UTM simulation from V7
  document.querySelectorAll("[data-utm-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      byId("filter-category").value = btn.dataset.utmCat;
      const utm = byId("utm-banner");
      utm.textContent = "Contexto UTM activo: " + btn.dataset.utmLabel;
      utm.classList.remove("hidden");
      renderCatalog();
      byId("catalogo").scrollIntoView({ behavior: "smooth" });
      showToast("Catálogo contextualizado según campaña social UTM.");
    });
  });

  // Rec context chips (V6)
  document.querySelectorAll("[data-rec-ctx]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("[data-rec-ctx]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderRecommendations(chip.dataset.recCtx);
    });
  });

  // Lead magnet (V7)
  byId("btn-download-guide").addEventListener("click", () => {
    showToast("Descargando «Guía Checklist Pre-Energización SEC (CCRISA)»...");
  });

  // Portal Login (RF-01)
  byId("btn-fill-demo").addEventListener("click", () => {
    byId("login-rut").value = "76.482.190-K";
    byId("login-company").value = "Minera Atacama SpA";
    byId("login-pass").value = "DemoB2B2026!";
    showToast("Credenciales de prueba cargadas. Haz clic en «Ingresar».");
  });

  byId("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const rut = byId("login-rut").value;
    if (!validateRut(rut)) {
      showToast("Ingresa un RUT chileno válido (ej. 76.482.190-K).");
      return;
    }
    const existing = ORDERS_DB.find((o) => normalizeRut(o.rut) === normalizeRut(rut));
    const company = byId("login-company").value.trim() || (existing ? existing.company : "Empresa Cliente B2B");
    setSession(rut, company);
    showToast(`Sesión privada iniciada para ${company}.`);
  });

  // Logout
  byId("btn-logout").addEventListener("click", () => {
    activeSession = null;
    byId("login-form").reset();
    byId("folio-search").value = "";
    renderPortal();
    showToast("Sesión cerrada. Datos de cuenta ocultos de forma segura.");
  });

  // Consulta puntual verificando Folio + RUT titular (previene IDOR)
  byId("lookup-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const folio = byId("lookup-folio").value.trim().toUpperCase().replace(/^#/, "");
    const rut = byId("lookup-rut").value;
    const resBox = byId("lookup-result");
    if (!validateRut(rut)) {
      showToast("Ingresa un RUT válido para verificar titularidad.");
      return;
    }
    const match = ORDERS_DB.find(
      (o) => o.folio.toUpperCase() === folio && normalizeRut(o.rut) === normalizeRut(rut)
    );
    resBox.classList.remove("hidden");
    if (!match) {
      resBox.innerHTML = `<div class="privacy-notice" style="border-left-color:#DC2626;background:#FEF2F2;color:#991B1B;margin:0">No se encontró un folio que coincida con ese RUT. Verifica ambos datos.</div>`;
    } else {
      resBox.innerHTML = renderOrderCard(match);
    }
  });

  // Modal & Drawer controls
  byId("btn-open-cart").addEventListener("click", openDrawer);
  byId("btn-open-portal").addEventListener("click", () => byId("portal").scrollIntoView({ behavior: "smooth" }));
  document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
  document.querySelectorAll("[data-close-drawer]").forEach((el) => el.addEventListener("click", closeDrawer));

  // Checkout submit (V4 -> crea folio privado e inicia sesión SOLO para ese RUT)
  byId("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const rut = byId("b2b-rut").value;
    if (!validateRut(rut)) {
      showToast("Ingresa un RUT chileno válido (ej. 77.123.456-K).");
      return;
    }

    const company = byId("b2b-company").value.trim();
    const sector = byId("b2b-sector").value;
    const communeSel = byId("b2b-commune");
    const urgency = byId("b2b-urgency").value;
    const hasPdf = byId("b2b-pdf").files.length > 0;
    const hasMTAT = cart.some((x) => x.voltage === "MT" || x.voltage === "AT");
    const reservaSum = cart.filter((x) => x.mode === "RESERVA").reduce((a, b) => a + b.price, 0);
    const mobFee = reservaSum > 0 ? Number(communeSel.selectedOptions[0].dataset.fee || 0) : 0;
    const payMethod = document.querySelector('input[name="paymethod"]:checked')?.value || "Cotización Formal";

    const sla = evaluateClientSla({ urgency, sector, hasPdf, hasMTAT });
    const newFolio = "CCR-2026-0" + (42 + ORDERS_DB.length);

    ORDERS_DB.unshift({
      folio: newFolio,
      company,
      rut: formatRutDisplay(rut),
      date: "26/11/2026",
      commune: communeSel.value,
      type: reservaSum > 0 ? `Híbrido (${payMethod})` : "Cotización Formal B2B",
      items: cart.map((x) => x.name),
      total: reservaSum + mobFee,
      stage: 0,
      slaBadge: sla.slaBadge,
      slaClass: sla.slaClass,
      statusNote: sla.statusNote
    });

    // Inicia sesión automáticamente SOLO para el RUT del comprador actual
    setSession(rut, company);

    byId("checkout-form").classList.add("hidden");
    byId("cart-cross-sell").classList.add("hidden");
    byId("cart-items").innerHTML = "";
    const ok = byId("checkout-success");
    ok.classList.remove("hidden");
    ok.innerHTML = `
      <span class="badge badge-green">Solicitud Confirmada de Forma Privada</span>
      <h3 style="color:var(--navy);margin:6px 0">Folio #${newFolio} generado con éxito</h3>
      <p style="font-size:0.86rem;margin-bottom:8px">
        <strong>Titular:</strong> ${company} (${formatRutDisplay(rut)})<br/>
        <strong>SLA asignado:</strong> ${sla.slaBadge}<br/>
        <strong>Resguardo PDF:</strong> ${hasPdf ? "Plano cifrado en bucket privado Amazon S3 (AES-256)" : "Sin adjunto"}
      </p>
      <button class="btn btn-navy btn-sm" onclick="closeDrawer(); document.getElementById('portal').scrollIntoView({behavior:'smooth'});">
        Ver Mi Folio en Portal Privado (V5) →
      </button>
    `;

    cart = [];
    byId("cart-count").textContent = "0";
    showToast(`Folio privado #${newFolio} creado para ${company}.`);
  });

  // Privacy banner
  byId("cookie-accept").addEventListener("click", () => {
    byId("cookie-banner").classList.add("hidden");
    showToast("Consentimiento opt-in registrado (GA4 y LinkedIn Insight activos).");
  });
  byId("cookie-reject").addEventListener("click", () => {
    byId("cookie-banner").classList.add("hidden");
    showToast("Modo privado activo: solo cookies esenciales (Ley N° 21.719).");
  });
});
