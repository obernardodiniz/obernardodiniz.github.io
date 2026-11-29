"use strict";
// Temporada: o imóvel do Airbnb que a família administra. Quem administra lança reservas e custos (com a
// foto da nota); o proprietário só vê. Cada pessoa entra pelo próprio link. Dinheiro sempre em centavos.

const NUVEM_URL = "https://rexifhjmtphbpyirajgq.supabase.co", NUVEM_CHAVE = "sb_publishable_VHk3k9180XGEVrmWKWC3OA_f0BxEzJQ";
const GUARDADO = "temporada-link";
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const MESES_C = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];
// Tipos de custo, cada um com um ícone de traço simples. Nomes antigos continuam valendo (ANTIGAS).
const CATEGORIAS = [
  ["Manutenção", '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.4 2.4-2.6-.6-.6-2.6z"/>'],
  ["Limpeza", '<path d="M11 3l1.6 3.9L16.5 8.5l-3.9 1.6L11 14l-1.6-3.9L5.5 8.5l3.9-1.6zM17.5 14l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>'],
  ["Compras", '<path d="M5.5 8h13l-1.2 12H6.7zM9 8V6.5a3 3 0 0 1 6 0V8"/>'],
  ["Enxoval", '<path d="M3.5 11h17v7h-17zM3.5 15h17M6.5 11V7.5h11V11M3.5 18v2M20.5 18v2"/>'],
  ["Contas", '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>'],
  ["Condomínio/IPTU", '<path d="M4 21h16M6 21V4h8v17M14 9h4v12M9 8h2M9 12h2M9 16h2"/>'],
  ["Caixa", '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5V7.2M18.5 9v6"/>'],
  ["Outros", '<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>'],
];
const ANTIGAS = { "Material de limpeza": "Limpeza", "Enxoval e utensílios": "Enxoval", "Contas (luz, água, internet)": "Contas", "Condomínio e IPTU": "Condomínio/IPTU", "Itens para hóspedes": "Compras" };
const catNome = (c) => ANTIGAS[c] || c;
const catDesenho = (c) => (CATEGORIAS.find((x) => x[0] === catNome(c)) || CATEGORIAS[CATEGORIAS.length - 1])[1];
const DESENHO_ADM = '<path d="M18 6 6 18"/><circle cx="7.5" cy="7.5" r="2.3"/><circle cx="16.5" cy="16.5" r="2.3"/>';
const DESENHO_TAXA_LIMPEZA = '<path d="M14 4 9 13M6 14h7l2 7H4z"/>';
const tile = (desenho, cls = "") => `<span class="tile ${cls}">${ic(desenho)}</span>`;
const ABAS = [
  ["inicio", "Início", '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],
  ["calendario", "Agenda", '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'],
  ["reservas", "Reservas", '<path d="M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M3 19v2M21 19v2M6 10V7.5A1.5 1.5 0 0 1 7.5 6h3A1.5 1.5 0 0 1 12 7.5V10"/>'],
  ["custos", "Custos", '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3"/>'],
  ["ajustes", "Ajustes", '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>'],
];
const ic = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  esq: ic('<path d="m15 18-6-6 6-6"/>'), dir: ic('<path d="m9 18 6-6-6-6"/>'), mais: ic('<path d="M12 5v14M5 12h14"/>'),
  camera: ic('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>'),
  arquivo: ic('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
  x: ic('<path d="M18 6 6 18M6 6l12 12"/>'), ok: ic('<path d="m5 12 5 5 9-10"/>'), copiar: ic('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  enviar: ic('<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M7 8l5-5 5 5"/>'), cama: ic(ABAS[2][2]), nota: ic(ABAS[3][2]), cal: ic(ABAS[1][2]),
  vassoura: ic('<path d="M14 4 9 13M6 14h7l2 7H4z"/>'),
};

// Logo da Terê House's: um desenho só (img/logo.svg, letras em traço, sem fonte), o mesmo que gera os ícones.
const LOGO = `<img src="img/logo.svg" alt="Terê House's">`;

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const dinheiro = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const brl = (c) => dinheiro.format((c || 0) / 100);
const pct = (bp) => (bp / 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + "%";
const p2 = (n) => String(n).padStart(2, "0");
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; };
const dia = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
const deDia = (n) => new Date(n * 864e5).toISOString().slice(0, 10);
const noites = (r) => dia(r.saida) - dia(r.entrada);
const dataCurta = (s) => `${+s.slice(8, 10)} ${MESES_C[+s.slice(5, 7) - 1]}`;
const nomeMes = (m) => `${MESES[+m.slice(5, 7) - 1]} ${m.slice(0, 4)}`;
const somarMes = (m, n) => { const t = +m.slice(0, 4) * 12 + (+m.slice(5, 7) - 1) + n; return `${Math.floor(t / 12)}-${p2((t % 12) + 1)}`; };
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
function lerGuardado() { try { return localStorage.getItem(GUARDADO); } catch { return null; } }
function guardar(v) { try { v ? localStorage.setItem(GUARDADO, v) : localStorage.removeItem(GUARDADO); } catch { /* aparelho sem espaço: segue só nesta aba */ } }

// "150", "150,5", "1.234,56", "1234.56" → centavos; vazio → null; inválido → NaN
function lerReais(txt) {
  let t = String(txt ?? "").replace(/[R$\s]/g, "");
  if (!t) return null;
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : NaN;
}
const mostrarReais = (c) => (c == null ? "" : (c / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

// ---------- nuvem ----------
async function rpc(nome, corpo) {
  const r = await fetch(`${NUVEM_URL}/rest/v1/rpc/${nome}`, { method: "POST", headers: { apikey: NUVEM_CHAVE, "Content-Type": "application/json" }, body: JSON.stringify(corpo || {}) });
  const txt = await r.text();
  if (!r.ok) {
    let msg = ""; try { msg = JSON.parse(txt).message || ""; } catch { /* resposta sem JSON */ }
    const e = new Error(msg || `Erro ${r.status}`); e.linkRuim = /link invalido/.test(msg); throw e;
  }
  return txt ? JSON.parse(txt) : null;
}

let token = lerGuardado(), D = null, abaAtual = null, mesSel = hoje().slice(0, 7), diaSel = null;
const ehAdm = () => D?.eu.papel === "admin";

// Os últimos dados ficam no aparelho: o app abre na hora com eles e atualiza em seguida.
const GUARDADO_DADOS = "temporada-dados";
function dadosGuardados() { try { const x = JSON.parse(localStorage.getItem(GUARDADO_DADOS)); return x && x.token === token ? x.dados : null; } catch { return null; } }
function guardarDados() { try { D ? localStorage.setItem(GUARDADO_DADOS, JSON.stringify({ token, dados: D })) : localStorage.removeItem(GUARDADO_DADOS); } catch { /* sem espaço: abre pela internet */ } }

// Quem começou o app ("mestre") pode ver como qualquer uma das 3 pessoas. Neste aparelho ficam guardadas
// a chave dele e as chaves que ele abriu para os outros; os outros não têm esse poder.
const GUARDADO_MESTRE = "temporada-mestre", GUARDADO_CONTAS = "temporada-contas";
const lerLocal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const gravarLocal = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* sem espaço */ } };
let mestre = lerLocal(GUARDADO_MESTRE);
const contasGuardadas = () => { try { return JSON.parse(lerLocal(GUARDADO_CONTAS)) || {}; } catch { return {}; } };

async function carregar() {
  try {
    D = await rpc("ab_dados", { p_token: token }); guardarDados();
    if (D.eu.mestre && mestre !== token) { mestre = token; gravarLocal(GUARDADO_MESTRE, token); }
  } catch (e) {
    if (!e.linkRuim) throw e;
    if (mestre && token !== mestre) {
      // a chave de "ver como" caiu (pessoa tirada, por exemplo): volta para a conta do mestre
      const c = contasGuardadas(); Object.keys(c).forEach((k) => { if (c[k] === token) delete c[k]; }); gravarLocal(GUARDADO_CONTAS, JSON.stringify(c));
      token = mestre; guardar(token); D = null; return carregar();
    }
    token = null; guardar(null); D = null; guardarDados();
    if (mestre) { mestre = null; gravarLocal(GUARDADO_MESTRE, null); gravarLocal(GUARDADO_CONTAS, null); }
    throw e;
  }
}

// ---------- moldura e navegação ----------
const app = $("#app");
let nav = null;
function montarAbas() {
  if (nav) return;
  nav = document.createElement("nav");
  nav.className = "abas"; nav.style.setProperty("--n", ABAS.length);
  nav.innerHTML = `<div class="pilula"></div>` + ABAS.map(([id, nome, p]) => `<button data-aba="${id}" aria-label="${nome}">${ic(p)}<span>${nome}</span></button>`).join("");
  nav.addEventListener("click", (e) => { const b = e.target.closest("[data-aba]"); if (b) ir(b.dataset.aba); });
  document.body.append(nav);
}
function marcarAba() {
  const i = ABAS.findIndex((a) => a[0] === abaAtual);
  nav.style.setProperty("--i", i);
  nav.querySelectorAll("button").forEach((b, j) => b.classList.toggle("ativa", j === i));
}
function ir(aba) { if (location.hash !== `#/${aba}`) location.hash = `#/${aba}`; else window.scrollTo({ top: 0, behavior: "smooth" }); }

// Convite = link de uso único. Ao ser aberto, vira a chave deste aparelho e deixa de valer.
let convite = null;
const noIphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const instalado = () => navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
let pedidoInstalar = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); pedidoInstalar = e; if (D && abaAtual === "inicio" && !document.querySelector(".folha")) desenhar(); });

// iPhone: o app da tela de início não enxerga o que foi aberto no Safari, mas abre no endereço em que foi
// adicionado. Por isso, no Safari, o convite fica no endereço (e sem manifesto, para o iPhone usar esse endereço):
// ao tocar no ícone, o app já entra sozinho, uma vez só. Nas outras aberturas o convite já usado é ignorado.
const iphoneNoSafari = () => noIphone && !instalado();
const conviteNoEndereco = /^#\/?entrar\//.test(location.hash);
if (!(iphoneNoSafari() && conviteNoEndereco)) {
  const m = document.createElement("link"); m.rel = "manifest"; m.href = "manifest.webmanifest"; document.head.append(m);
}
const GUARDADO_USADOS = "temporada-convites-usados";
const usados = () => { try { return JSON.parse(lerLocal(GUARDADO_USADOS)) || []; } catch { return []; } };

function rota() {
  const h = location.hash.replace(/^#\/?/, "");
  if (h.startsWith("entrar/")) {
    convite = decodeURIComponent(h.slice(7)).trim() || null;
    if (!iphoneNoSafari()) history.replaceState(null, "", location.pathname + "#/inicio");
    return "inicio";
  }
  const a = h.split("/")[0];
  return ABAS.some((x) => x[0] === a) ? a : "inicio";
}

async function resgatar(c, usarAqui = false) {
  convite = null;
  if (iphoneNoSafari() && !usarAqui) return telaInstalarPrimeiro(c);
  app.innerHTML = `<div class="boas-vindas"><div class="logo">${LOGO}</div><div class="girar" style="margin:0 auto"></div></div>`;
  try {
    const novo = await rpc("ab_resgatar", { p_convite: c });
    gravarLocal(GUARDADO_USADOS, JSON.stringify([...usados(), c].slice(-10)));
    // convite de outra pessoa aberto no aparelho do mestre: vira mais uma conta dele, sem perder a dele
    token = novo; guardar(token); D = null; abaAtual = null;
    history.replaceState(null, "", location.pathname + "#/inicio"); return mostrar();
  } catch (e) {
    if (token) { history.replaceState(null, "", location.pathname + "#/inicio"); return mostrar(); }
    return telaEntrada(/usado ou vencido/.test(e.message) ? "Este convite já foi usado ou venceu. Peça um novo a quem administra." : traduzir(e));
  }
}

async function mostrar() {
  const aba = rota();
  if (convite && token && usados().includes(convite)) convite = null;
  if (convite) return resgatar(convite);
  if (!token) return telaEntrada();
  if (!D && (D = dadosGuardados())) setTimeout(recarregar, 0);
  if (!D) {
    app.innerHTML = `<div style="height:60px"></div><div class="esqueleto" style="height:150px"></div><div class="esqueleto" style="height:220px"></div><div class="esqueleto" style="height:120px"></div>`;
    try { await carregar(); } catch (e) { return token ? telaErro(e) : telaEntrada(); }
  }
  const antes = ABAS.findIndex((a) => a[0] === abaAtual), depois = ABAS.findIndex((a) => a[0] === aba);
  const mudou = aba !== abaAtual;
  abaAtual = aba;
  desenhar(mudou ? (antes > depois ? "tela voltar" : "tela") : "");
  if (mudou) window.scrollTo(0, 0);
}

function desenhar(anim = "") {
  montarAbas(); nav.style.display = ""; marcarAba();
  const corpo = { inicio: telaInicio, calendario: telaCalendario, reservas: telaReservas, custos: telaCustos, ajustes: telaAjustes }[abaAtual]();
  const fab = ehAdm() && (abaAtual === "reservas" || abaAtual === "custos")
    ? `<button class="mais" data-acao="${abaAtual === "reservas" ? "nova-reserva" : "novo-custo"}" aria-label="Adicionar">${I.mais}</button>` : "";
  app.innerHTML = `<main class="${anim}">${corpo}</main>${fab}`;
  carregarMiniaturas(app);
}

async function recarregar() {
  try { await carregar(); if (!document.querySelector(".folha")) desenhar(); }
  catch (e) { if (!token) mostrar(); else avisar("Sem conexão agora. Tentamos de novo em seguida."); }
}

function avisar(texto) {
  const a = document.createElement("div");
  a.className = "aviso-voo"; a.textContent = texto; document.body.append(a);
  requestAnimationFrame(() => requestAnimationFrame(() => a.classList.add("ver")));
  setTimeout(() => { a.classList.remove("ver"); setTimeout(() => a.remove(), 400); }, 2600);
}

// ---------- contas ----------
function contas(r) {
  // A limpeza sai primeiro; a comissão da administração é calculada sobre o que sobra.
  const valor = r.valor ?? 0, limpeza = r.limpeza ?? 0, adm = Math.round((Math.max(0, valor - limpeza) * r.pct_admin_bp) / 10000);
  return { valor, adm, limpeza, liquido: valor - adm - limpeza };
}
// Caixa do imóvel: parte do dinheiro de uma hospedagem guardada para compras futuras.
// Guardar (categoria "Caixa") sai do líquido do proprietário naquele mês. A compra paga com esse dinheiro
// (categoria "Caixa: <tipo>") sai só do saldo do Caixa, para não ser descontada duas vezes.
const CAIXA = "Caixa", DO_CAIXA = "Caixa: ";
const guardadoNoCaixa = (c) => c.categoria === CAIXA;
const pagoComCaixa = (c) => c.categoria.startsWith(DO_CAIXA);
const tipoDe = (c) => catNome(pagoComCaixa(c) ? c.categoria.slice(DO_CAIXA.length) : c.categoria);
const saldoCaixa = () => D.custos.reduce((s, c) => s + (guardadoNoCaixa(c) ? c.valor : pagoComCaixa(c) ? -c.valor : 0), 0);
const custosDa = (r) => D.custos.filter((c) => c.reserva_id === r.id);
const liquidoDa = (r) => contas(r).liquido - custosDa(r).filter((c) => !pagoComCaixa(c)).reduce((s, c) => s + c.valor, 0);
// Cancelada só entra na conta se tiver valor (o que o Airbnb pagou mesmo assim).
const valeNaConta = (r) => r.tipo === "reserva" && (r.situacao !== "cancelada" || r.valor != null);
const reservas = () => D.reservas.filter((r) => r.tipo === "reserva");

function resumoMes(mes) {
  const rs = D.reservas.filter((r) => valeNaConta(r) && r.entrada.slice(0, 7) === mes);
  const cs = D.custos.filter((c) => c.data.slice(0, 7) === mes);
  let recebido = 0, adm = 0, limpeza = 0;
  rs.forEach((r) => { const k = contas(r); recebido += k.valor; adm += k.adm; limpeza += k.limpeza; });
  const custos = cs.filter((c) => !pagoComCaixa(c)).reduce((s, c) => s + c.valor, 0);
  const ini = dia(`${mes}-01`), fim = dia(`${somarMes(mes, 1)}-01`);
  const ocupadas = reservas().filter((r) => r.situacao !== "cancelada")
    .reduce((s, r) => s + Math.max(0, Math.min(fim, dia(r.saida)) - Math.max(ini, dia(r.entrada))), 0);
  const pcts = [...new Set(rs.filter((r) => r.valor != null).map((r) => r.pct_admin_bp))];
  const noitesComValor = rs.filter((x) => x.valor != null).reduce((s, x) => s + noites(x), 0);
  return { rs, cs, recebido, adm, limpeza, custos, liquido: recebido - adm - limpeza - custos, semValor: rs.filter((r) => r.valor == null && r.situacao !== "cancelada"),
    diaria: noitesComValor ? Math.round(recebido / noitesComValor) : 0,
    noites: rs.reduce((s, r) => s + noites(r), 0), ocupadas, diasMes: fim - ini, pctUnico: pcts.length === 1 ? pcts[0] : null };
}

// ---------- telas ----------
function cabecalho(titulo, sub, marca = false) {
  const trocar = mestre && D ? `<button class="trocar-conta${token !== mestre ? " outra" : ""}" data-acao="trocar-conta" aria-label="Trocar de conta">
    <span class="avatar">${esc(D.eu.nome.trim()[0] || "?").toUpperCase()}</span>${ic('<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>')}</button>` : "";
  return `<header class="topo">${marca ? `<div class="marca-topo">${LOGO}</div>` : ""}<div class="meio"><h1>${esc(titulo)}</h1>${sub ? `<div class="sub">${sub}</div>` : ""}</div>${trocar}</header>`;
}

async function folhaTrocarConta() {
  const { f, fechar } = abrirFolha(`<h3>Ver como</h3><div id="contas"><div class="esqueleto" style="height:150px"></div></div>`);
  try {
    const ps = await rpc("ab_pessoas_listar", { p_token: mestre });
    $("#contas", f).innerHTML = ps.map((p) => `<button class="pessoa${p.id === D.eu.id ? " atual" : ""}" data-id="${p.id}">
      <span class="avatar">${esc(p.nome.trim()[0] || "?").toUpperCase()}</span>
      <span class="meio"><b>${esc(p.nome)}</b><span class="pequeno">${p.papel === "admin" ? "Administra" : "Proprietário · só vê"}</span></span>
      ${p.id === D.eu.id ? `<span class="marcado">${I.ok}</span>` : ""}</button>`).join("");
    $("#contas", f).addEventListener("click", async (e) => {
      const b = e.target.closest("[data-id]"); if (!b || b.dataset.id === D.eu.id) return;
      const p = ps.find((x) => x.id === b.dataset.id);
      try {
        const c = contasGuardadas();
        let t = p.mestre ? mestre : c[p.id];
        if (!t) { t = await rpc("ab_entrar_como", { p_token: mestre, p_pessoa: p.id }); c[p.id] = t; gravarLocal(GUARDADO_CONTAS, JSON.stringify(c)); }
        token = t; guardar(t); D = null; abaAtual = null; fechar();
        if (location.hash !== "#/inicio") history.replaceState(null, "", location.pathname + "#/inicio");
        await mostrar(); avisar(p.mestre ? "De volta à sua conta" : `Vendo como ${p.nome.split(/\s+/)[0]}`);
      } catch (err) { avisar(traduzir(err)); }
    });
  } catch (e) { $("#contas", f).innerHTML = `<p class="pequeno">${esc(traduzir(e))}</p>`; }
}
const barraMes = () => `<div class="mesbar"><button class="redondo" data-acao="mes" data-passo="-1" aria-label="Mês anterior">${I.esq}</button>
  <div class="mes">${nomeMes(mesSel)}</div><button class="redondo" data-acao="mes" data-passo="1" aria-label="Próximo mês">${I.dir}</button></div>`;

function telaInicio() {
  const r = resumoMes(mesSel), adm = ehAdm();
  const primeiro = esc(D.eu.nome.split(/\s+/)[0]);
  const avisos = [];
  if (adm) {
    const sumiram = reservas().filter((x) => x.situacao === "sumiu");
    if (sumiram.length) avisos.push(`<div class="cartao so-adm"><h2>Confira no Airbnb</h2>${sumiram.map((x) => linhaReserva(x)).join("")}
      <div class="pequeno">Saíram do Airbnb. Se cancelaram, marque “cancelada”.</div></div>`);
  }
  const ano = mesSel.slice(0, 4);
  const meses = Array.from({ length: 12 }, (_, i) => `${ano}-${p2(i + 1)}`);
  const liq = meses.map((m) => resumoMes(m).liquido);
  const maior = Math.max(1, ...liq.map(Math.abs));
  const totalAno = liq.reduce((a, b) => a + b, 0);
  const proximas = reservas().filter((x) => x.situacao !== "cancelada" && x.saida > hoje()).slice(0, 3);
  const ocup = r.diasMes ? Math.round((r.ocupadas / r.diasMes) * 100) : 0;
  // Comparação com o mês anterior e os números que todo extrato de temporada mostra: ocupação e diária média.
  const ant = resumoMes(somarMes(mesSel, -1));
  const ocupAnt = ant.diasMes ? Math.round((ant.ocupadas / ant.diasMes) * 100) : 0;
  const variacao = (agora, antes, fmt) => {
    if (!antes || agora === antes) return "";
    const sobe = agora > antes;
    return `<span class="variacao ${sobe ? "sobe" : "desce"}">${sobe ? "▲" : "▼"} ${fmt(Math.abs(agora - antes))}</span>`;
  };
  // Linha dos últimos 6 meses no destaque (uma série só: sem legenda; o ponto marca o mês escolhido).
  const ultimos = Array.from({ length: 6 }, (_, i) => somarMes(mesSel, i - 5));
  const tendencia = (() => {
    const v = ultimos.map((m) => resumoMes(m).liquido), W = 300, H = 46, folga = 6;
    const min = Math.min(...v), max = Math.max(...v), amp = max - min || 1;
    const pts = v.map((x, i) => [(i / (v.length - 1)) * W, folga + (1 - (x - min) / amp) * (H - 2 * folga)]);
    const linha = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    const [ux, uy] = pts[pts.length - 1];
    return `<div class="tendencia" role="img" aria-label="Líquido dos últimos 6 meses: ${ultimos.map((m, i) => `${MESES_C[+m.slice(5) - 1]} ${brl(v[i])}`).join(", ")}">
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="area" d="${linha} L${W} ${H} L0 ${H}Z"/><path class="linha" d="${linha}"/></svg>
      <i class="ponto" style="left:${(ux / W) * 100}%;top:${(uy / H) * 100}%"></i>
      <div class="tendencia-meses"><span>${MESES_C[+ultimos[0].slice(5) - 1]}</span><span>${MESES_C[+mesSel.slice(5) - 1]}</span></div></div>`;
  })();
  // Anel de ocupação (um valor só, sobre um trilho do mesmo verde mais claro).
  const anel = (() => {
    const raio = 22, volta = 2 * Math.PI * raio;
    return `<svg class="anel" viewBox="0 0 56 56" aria-hidden="true"><circle class="trilho" cx="28" cy="28" r="${raio}"/>
      <circle class="cheio" cx="28" cy="28" r="${raio}" stroke-dasharray="${((Math.min(ocup, 100) / 100) * volta).toFixed(1)} ${volta.toFixed(1)}"/></svg>`;
  })();
  // Para onde foi: uma barra dividida (limpeza, administração, gastos, líquido) com o nome e o valor de cada parte ao lado.
  const partes = [["Taxa de limpeza", r.limpeza, "p1"], ["Taxa de administração", r.adm, "p2"], ["Gastos com o imóvel", r.custos, "p3"], ["Líquido do proprietário", Math.max(0, r.liquido), "p4"]];
  const totalPartes = partes.reduce((s, p) => s + p[1], 0) || 1;
  const fatia = (v) => `${Math.round((v / totalPartes) * 100)}%`;
  const prox = proximas[0];
  const diasAte = prox ? dia(prox.entrada) - dia(hoje()) : 0;
  const hospedadoAgora = prox && diasAte <= 0;
  const diasParaSair = prox ? dia(prox.saida) - dia(hoje()) : 0;
  const quandoProx = !prox ? "" : hospedadoAgora ? (diasParaSair === 1 ? "Sai amanhã" : `Sai em ${diasParaSair} dias`) : diasAte === 1 ? "Chega amanhã" : `Chega em ${diasAte} dias`;
  // Para onde foi o dinheiro: taxas e cada tipo de custo, do maior para o menor.
  const porTipo = {};
  r.cs.filter((c) => !pagoComCaixa(c)).forEach((c) => { porTipo[tipoDe(c)] = (porTipo[tipoDe(c)] || 0) + c.valor; });
  const temCaixa = D.custos.some((c) => guardadoNoCaixa(c) || pagoComCaixa(c));
  const saidas = [["Taxa de limpeza", DESENHO_TAXA_LIMPEZA, r.limpeza], ["Taxa de administração", DESENHO_ADM, r.adm],
    ...Object.entries(porTipo).sort((a, b) => b[1] - a[1]).map(([nome, v]) => [nome, catDesenho(nome), v])].filter((x) => x[2] > 0);
  // Reserva que acabou de chegar do Airbnb: aparece em cima, com os atalhos de custo, até alguém tocar em "Pronto".
  let vistas = []; try { vistas = JSON.parse(localStorage.getItem("temporada-vistas")) || []; } catch { /* sem acesso */ }
  const novas = adm ? reservas().filter((x) => x.situacao === "confirmada" && x.saida > hoje() && !vistas.includes(x.id)
    && x.criado_em && Date.now() - new Date(x.criado_em) < 5 * 864e5).map((x) => `<section class="cartao nova">
      <div class="nova-topo"><span class="selo airbnb">Nova reserva</span><button class="pronto" data-acao="nova-vista" data-id="${x.id}">Pronto ${I.ok}</button></div>
      ${linhaReserva(x, true)}
      <div class="atalhos">${atalhosCusto(x)}</div></section>`) : [];

  let semInstalar = false; try { semInstalar = !!localStorage.getItem("temporada-sem-instalar"); } catch { /* sem acesso */ }
  const instalar = !instalado() && !semInstalar && (pedidoInstalar || matchMedia("(pointer: coarse)").matches)
    ? `<section class="cartao instalar"><div class="meio"><b>Instale no celular</b><span class="pequeno">Abre como app, direto da tela de início.</span></div>
      <button class="botao" data-acao="instalar">Instalar</button><button class="redondo pequeno-x" data-acao="esconder-instalar" aria-label="Agora não">${I.x}</button></section>` : "";
  return `${cabecalho(D.config.nome, `Olá, ${primeiro}`, true)}
  ${instalar}
  ${barraMes()}
  <section class="destaque">
    <div class="destaque-topo"><div class="rotulo">Líquido de ${MESES[+mesSel.slice(5) - 1]}</div>
      <button class="extrato-botao" data-acao="extrato">${ic('<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>')} Extrato</button></div>
    <div class="valor">${brl(r.liquido)}</div>
    <div class="nota">${variacao(r.liquido, ant.liquido, brl).replace("variacao", "variacao clara")}${ant.liquido && r.liquido !== ant.liquido ? ` vs ${MESES_C[+somarMes(mesSel, -1).slice(5) - 1]} · ` : ""}${r.semValor.length ? plural(r.semValor.length, "valor a lançar", "valores a lançar") : plural(r.rs.length, "hospedagem", "hospedagens")}</div>
    ${tendencia}
  </section>
  <section class="cartao desempenho">
    <div class="d-col"><div class="anel-caixa">${anel}<b>${ocup}%</b></div><span class="d-rotulo">Ocupação</span>${variacao(ocup, ocupAnt, (v) => `${v} p.p.`)}</div>
    <div class="d-col"><b class="d-valor">${r.diaria ? brl(r.diaria).replace(/,\d\d$/, "") : "—"}</b><span class="d-rotulo">Diária média</span>${variacao(r.diaria, ant.diaria, (v) => brl(v).replace(/,\d\d$/, ""))}</div>
    <div class="d-col"><b class="d-valor">${r.ocupadas}</b><span class="d-rotulo">${r.ocupadas === 1 ? "Noite" : "Noites"}</span><span class="d-extra">${plural(r.rs.length, "hospedagem", "hospedagens")}</span></div>
  </section>
  ${avisos.join("")}
  ${novas.join("")}
  ${prox && !novas.length ? `<section class="cartao proxima" role="button" tabindex="0" data-acao="abrir-reserva" data-id="${prox.id}">
    <div class="data-bloco"><b>${+prox.entrada.slice(8, 10)}</b><span>${MESES_C[+prox.entrada.slice(5, 7) - 1]}</span></div>
    <div class="meio"><span class="pequeno">${hospedadoAgora ? "Hospedado agora" : "Próxima hospedagem"}</span><b>${quandoProx}</b><span class="pequeno">${periodo(prox)} · ${plural(noites(prox), "noite", "noites")}</span></div>
    <span class="seta">${I.dir}</span></section>` : ""}
  <section class="cartao para-onde"><h2>Para onde foi</h2>
    <div class="recebido"><span>Recebido</span><b class="num">${brl(r.recebido)}</b></div>
    ${r.recebido || r.custos ? `<div class="dividida" role="img" aria-label="${partes.filter((p) => p[1] > 0).map((p) => `${p[0]}: ${brl(p[1])} (${fatia(p[1])})`).join("; ")}">
      ${partes.filter((p) => p[1] > 0).map((p) => `<i class="${p[2]}" style="flex-grow:${p[1]}" title="${p[0]}: ${brl(p[1])} · ${fatia(p[1])}"></i>`).join("")}</div>` : ""}
    <div class="partes">
      ${partes.slice(0, 3).filter((p) => p[1] > 0).map((p) => `<div class="parte"><i class="ponto-cor ${p[2]}"></i><span class="meio">${p[0]} <em>${fatia(p[1])}</em></span><span class="num">− ${brl(p[1])}</span></div>
        ${p[2] === "p3" ? saidas.filter((s) => s[0] !== "Taxa de limpeza" && s[0] !== "Taxa de administração").map((s) => `<div class="parte sub"><span class="meio">${esc(s[0])}</span><span class="num">${brl(s[2])}</span></div>`).join("") : ""}`).join("")}
      <div class="parte total"><i class="ponto-cor p4"></i><span class="meio">Líquido do proprietário</span><b class="num">${brl(r.liquido)}</b></div>
    </div>
  </section>
  ${temCaixa ? cartaoCaixa() : ""}
  ${adm ? `<section class="cartao so-adm"><h2>Administração</h2><div class="linhas">
    <div class="linha"><span>Taxa de administração</span><span class="num">${brl(r.adm)}</span></div>
    <div class="linha"><span>Taxa de limpeza</span><span class="num">${brl(r.limpeza)}</span></div>
    <div class="linha total"><span>Total</span><span class="num">${brl(r.adm + r.limpeza)}</span></div>
  </div></section>` : ""}
  <section class="cartao"><h2>Líquido em ${ano} · <span class="num">${brl(totalAno)}</span></h2>
    <div class="barras">${meses.map((m, i) => `<button class="barra${m === mesSel ? " atual" : ""}${liq[i] < 0 ? " negativo" : ""}" data-acao="ir-mes" data-mes="${m}" aria-label="${nomeMes(m)}: ${brl(liq[i])}" title="${nomeMes(m)}: ${brl(liq[i])}">
      ${m === mesSel && liq[i] ? `<em style="--k:${(Math.abs(liq[i]) / maior).toFixed(3)}">${brl(liq[i]).replace(/,\d\d$/, "")}</em>` : ""}${liq[i] ? `<div style="height:${Math.max(3, Math.round((Math.abs(liq[i]) / maior) * 100))}%;animation-delay:${i * 0.03}s"></div>` : ""}<span>${MESES_C[i][0]}</span></button>`).join("")}</div>
  </section>
  ${(() => { const resto = proximas.slice(prox && !novas.length ? 1 : 0); return resto.length ? titulo("Depois") + grupo(resto.map((x) => linhaReserva(x)).join("")) : ""; })()}`;
}

// Extrato do mês: uma página limpa, com a logo, para salvar em PDF (imprimir › salvar como PDF) ou mandar ao proprietário.
function abrirExtrato() {
  const r = resumoMes(mesSel), mesNome = nomeMes(mesSel);
  const tabelaRes = r.rs.map((x) => { const k = contas(x); return `<tr><td>${dataCurta(x.entrada)} → ${dataCurta(x.saida)}<small>${plural(noites(x), "noite", "noites")}${x.obs ? ` · ${esc(x.obs)}` : ""}</small></td>
    <td class="num">${x.valor != null ? brl(k.valor) : "a lançar"}</td><td class="num">− ${brl(k.limpeza)}</td><td class="num">− ${brl(k.adm)}</td></tr>`; }).join("");
  const tabelaGastos = r.cs.map((c) => `<tr><td>${dataCurta(c.data)}</td><td>${esc(c.descricao)}<small>${esc(pagoComCaixa(c) ? `${tipoDe(c)} · pago com o Caixa` : guardadoNoCaixa(c) ? "Guardado no Caixa do imóvel" : tipoDe(c))}</small></td>
    <td class="num">${pagoComCaixa(c) ? `${brl(c.valor)}<small>do Caixa</small>` : `− ${brl(c.valor)}`}</td></tr>`).join("");
  const temCaixa = D.custos.some((c) => guardadoNoCaixa(c) || pagoComCaixa(c));
  const v = document.createElement("div");
  v.className = "extrato";
  v.innerHTML = `<div class="extrato-acoes"><button class="redondo" data-e="fechar" aria-label="Fechar">${I.x}</button>
      <button class="botao" data-e="pdf">${I.arquivo} Salvar PDF</button>${navigator.share ? `<button class="botao claro" data-e="enviar">${I.enviar} Enviar resumo</button>` : ""}</div>
    <article class="folha-extrato">
      <header><img src="img/logo.svg" alt=""><div><span>Extrato do proprietário</span><h1>${esc(D.config.nome)}</h1><b>${mesNome}</b></div></header>
      <section class="ex-resumo">
        <div><span>Recebido</span><b class="num">${brl(r.recebido)}</b></div>
        <div><span>Taxa de limpeza</span><b class="num">− ${brl(r.limpeza)}</b></div>
        <div><span>Taxa de administração</span><b class="num">− ${brl(r.adm)}</b></div>
        <div><span>Gastos</span><b class="num">− ${brl(r.custos)}</b></div>
        <div class="ex-liquido"><span>Líquido do proprietário</span><b class="num">${brl(r.liquido)}</b></div>
      </section>
      <h2>Hospedagens</h2>
      ${tabelaRes ? `<table><thead><tr><th>Período</th><th>Recebido</th><th>Limpeza</th><th>Administração</th></tr></thead><tbody>${tabelaRes}</tbody></table>` : `<p class="ex-vazio">Nenhuma hospedagem neste mês.</p>`}
      <h2>Gastos com o imóvel</h2>
      ${tabelaGastos ? `<table><thead><tr><th>Data</th><th>O que foi</th><th>Valor</th></tr></thead><tbody>${tabelaGastos}</tbody></table>` : `<p class="ex-vazio">Nenhum gasto neste mês.</p>`}
      <footer>Ocupação ${r.diasMes ? Math.round((r.ocupadas / r.diasMes) * 100) : 0}% · ${plural(r.ocupadas, "noite", "noites")}${temCaixa ? ` · Saldo do Caixa do imóvel: ${brl(saldoCaixa())}` : ""} · Gerado em ${new Date().toLocaleDateString("pt-BR")} · Terê House's</footer>
    </article>`;
  document.body.append(v);
  document.body.classList.add("com-extrato");
  travarFundo();
  requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add("aberto")));
  const fechar = () => { v.classList.remove("aberto"); document.body.classList.remove("com-extrato"); setTimeout(() => { v.remove(); soltarFundo(); }, 300); };
  v.addEventListener("click", (e) => {
    const b = e.target.closest("[data-e]"); if (!b) return;
    if (b.dataset.e === "fechar") fechar();
    else if (b.dataset.e === "pdf") window.print();
    else navigator.share({ title: `Extrato ${mesNome}`, text: `${D.config.nome} · ${mesNome}\nRecebido: ${brl(r.recebido)}\nTaxa de administração: −${brl(r.adm)}\nTaxa de limpeza: −${brl(r.limpeza)}\nGastos: −${brl(r.custos)}\nLíquido do proprietário: ${brl(r.liquido)}` }).catch(() => {});
  });
}

// Listas: linhas agrupadas num cartão só (data | título e detalhe | valor e situação), sem etiquetas soltas.
const grupo = (linhas) => (linhas ? `<div class="grupo">${linhas}</div>` : "");
const titulo = (texto, valor = "") => `<div class="secao"><span>${texto}</span>${valor ? `<span class="num">${valor}</span>` : ""}</div>`;

// A situação de uma reserva numa palavra só.
function estadoReserva(r) {
  if (r.situacao === "cancelada") return ["Cancelada", "ruim"];
  if (r.situacao === "sumiu") return ["Saiu do Airbnb", "aviso"];
  if (r.valor == null) return ["Valor a lançar", "aviso"];
  if (r.entrada <= hoje() && r.saida > hoje()) return ["Hospedado agora", "ok"];
  return ["Líquido", ""];
}

// Atalhos de custo de uma hospedagem: um toque abre o custo já com o tipo e a reserva escolhidos.
function atalhosCusto(r, comLimpeza = true) {
  const limpeza = comLimpeza && r.limpeza == null
    ? `<button class="atalho" data-acao="limpeza-rapida" data-id="${r.id}">${tile(DESENHO_TAXA_LIMPEZA, "verde")}<span>Taxa limpeza</span></button>` : "";
  return limpeza + CATEGORIAS.filter(([nome]) => ["Manutenção", "Compras", CAIXA].includes(nome)).map(([nome, desenho]) =>
    `<button class="atalho" data-acao="custo-da-reserva" data-id="${r.id}" data-cat="${esc(nome)}">${tile(desenho)}<span>${esc(nome)}</span></button>`).join("")
    + `<button class="atalho" data-acao="custo-da-reserva" data-id="${r.id}">${tile('<path d="M12 5v14M5 12h14"/>')}<span>Outro</span></button>`;
}

// "6–9 nov" quando é no mesmo mês; "28 nov – 1 dez" quando vira o mês.
const periodo = (r) => r.entrada.slice(0, 7) === r.saida.slice(0, 7)
  ? `${+r.entrada.slice(8, 10)}–${dataCurta(r.saida)}` : `${dataCurta(r.entrada)} – ${dataCurta(r.saida)}`;

function linhaReserva(r) {
  const [estado, cls] = estadoReserva(r);
  return `<div class="fila" role="button" tabindex="0" data-acao="abrir-reserva" data-id="${r.id}">
    <div class="data-bloco${cls === "ok" ? " agora" : ""}"><b>${+r.entrada.slice(8, 10)}</b><span>${MESES_C[+r.entrada.slice(5, 7) - 1]}</span></div>
    <div class="meio"><div class="titulo">${esc(r.hospede || (r.codigo ? "Hóspede do Airbnb" : "Hospedagem"))}</div>
      <div class="sub">${periodo(r)} · ${plural(noites(r), "noite", "noites")}</div></div>
    <div class="fim"><b class="num">${r.valor != null && r.situacao !== "cancelada" ? brl(liquidoDa(r)) : "—"}</b><span class="estado ${cls}">${estado}</span></div></div>`;
}

// Agenda: cada hospedagem é uma faixa contínua da chegada à saída, como nos calendários de reserva.
// Círculo cheio = chegada; círculo vazado = saída; faixa listrada = data bloqueada no Airbnb.
function telaCalendario() {
  const ini = dia(`${mesSel}-01`), fim = dia(`${somarMes(mesSel, 1)}-01`);
  const semanaIni = new Date(ini * 864e5).getUTCDay();
  const ativas = D.reservas.filter((r) => r.situacao !== "cancelada");
  const noite = (d) => ativas.find((x) => dia(x.entrada) <= d && d < dia(x.saida));
  const hojeN = dia(hoje()), r = resumoMes(mesSel);
  let celulas = SEMANA.map((s) => `<div class="sem">${s}</div>`).join("") + `<div class="dia fora"></div>`.repeat(semanaIni);
  for (let d = ini; d < fim; d++) {
    const antes = noite(d - 1), agora = noite(d);
    const chega = agora && agora.tipo === "reserva" && dia(agora.entrada) === d;
    const sai = antes && antes.tipo === "reserva" && dia(antes.saida) === d;
    const cls = ["dia", d === hojeN && "hoje", diaSel === d && "escolhido", chega && "chega", sai && !chega && "sai"].filter(Boolean).join(" ");
    celulas += `<button class="${cls}" data-acao="dia" data-dia="${d}" aria-label="${dataCurta(deDia(d))}${chega ? ", chegada" : sai ? ", saída" : agora ? ", ocupado" : ""}">
      ${antes ? `<i class="banda esq ${antes.tipo}"></i>` : ""}${agora ? `<i class="banda dir ${agora.tipo}"></i>` : ""}
      <span class="n">${new Date(d * 864e5).getUTCDate()}</span></button>`;
  }
  const doMes = reservas().filter((x) => dia(x.entrada) < fim && dia(x.saida) > ini);
  let detalhe = "";
  if (diaSel != null && diaSel >= ini && diaSel < fim) {
    const x = noite(diaSel) || ativas.find((y) => y.tipo === "reserva" && dia(y.saida) === diaSel);
    detalhe = titulo(dataCurta(deDia(diaSel))) + (x ? (x.tipo === "bloqueio"
      ? `<div class="cartao pequeno">Data bloqueada no Airbnb (sem hóspede).</div>` : grupo(linhaReserva(x))) : `<div class="cartao pequeno">Noite livre.</div>`);
  }
  const ocup = r.diasMes ? Math.round((r.ocupadas / r.diasMes) * 100) : 0;
  const lido = D.config.calendario_lido_em || D.config.robo_visto_em;
  return `${cabecalho("Agenda", "")}
  ${barraMes()}
  <section class="cartao agenda">
    <div class="agenda-resumo"><div><b class="num">${ocup}%</b><span>ocupado</span></div><div><b class="num">${r.ocupadas}</b><span>${r.ocupadas === 1 ? "noite" : "noites"}</span></div><div><b class="num">${doMes.length}</b><span>${doMes.length === 1 ? "hospedagem" : "hospedagens"}</span></div></div>
    <div class="cal">${celulas}</div>
    <div class="legenda"><span><i class="l-chega"></i>Chegada</span><span><i class="l-sai"></i>Saída</span><span><i class="l-bloq"></i>Bloqueado</span></div>
  </section>
  ${detalhe}
  ${titulo("Reservas do mês")}
  ${doMes.length ? grupo(doMes.map(linhaReserva).join("")) : `<div class="cartao vazio">${I.cal}Nenhuma reserva neste mês.</div>`}
  ${ehAdm() && lido ? `<div class="pequeno" style="text-align:center;margin-top:10px">Airbnb conferido ${quando(lido)}.</div>` : ""}`;
}

function telaReservas() {
  const h = hoje();
  const todas = reservas();
  const futuras = todas.filter((r) => r.saida > h), passadas = todas.filter((r) => r.saida <= h).reverse();
  const semValor = todas.filter((r) => r.valor == null && r.situacao !== "cancelada" && r.entrada <= h).length;
  // Anteriores agrupadas por mês da chegada, com o líquido do mês no título.
  const porMes = [];
  passadas.forEach((r) => { const m = r.entrada.slice(0, 7); const g = porMes.find((x) => x.m === m) || (porMes.push({ m, rs: [] }), porMes[porMes.length - 1]); g.rs.push(r); });
  return `${cabecalho("Reservas", semValor && ehAdm() ? `<span class="selo aviso">${plural(semValor, "reserva sem valor", "reservas sem valor")}</span>` : `${plural(todas.length, "reserva", "reservas")} no total`)}
  ${titulo("Agora e próximas")}
  ${futuras.length ? grupo(futuras.map(linhaReserva).join("")) : `<div class="cartao vazio">${I.cama}Nenhuma reserva pela frente.</div>`}
  ${porMes.map(({ m, rs }) => titulo(nomeMes(m), brl(resumoMes(m).liquido)) + grupo(rs.map(linhaReserva).join(""))).join("")}`;
}

function linhaCusto(c) {
  const img = c.arquivo_id && /^image\//.test(c.arquivo_tipo || "");
  const mini = c.arquivo_id
    ? (img ? `<img class="miniatura" alt="Nota" data-arquivo="${c.arquivo_id}">` : `<div class="miniatura">${I.arquivo}</div>`)
    : `<div class="miniatura cat${guardadoNoCaixa(c) ? " caixa" : ""}">${ic(catDesenho(tipoDe(c)))}</div>`;
  const [estado, cls] = guardadoNoCaixa(c) ? ["Guardado", "ok"] : pagoComCaixa(c) ? ["Do Caixa", "ok"] : [c.arquivo_id ? "Com nota" : "Sem nota", ""];
  return `<div class="fila" role="button" tabindex="0" data-acao="abrir-custo" data-id="${c.id}">${mini}
    <div class="meio"><div class="titulo">${esc(c.descricao)}</div><div class="sub">${dataCurta(c.data)} · ${esc(tipoDe(c))}</div></div>
    <div class="fim"><b class="num">${brl(c.valor)}</b><span class="estado ${cls}">${estado}</span></div></div>`;
}

// Cartão do Caixa do imóvel: saldo guardado e as últimas entradas e saídas.
function cartaoCaixa() {
  const movs = D.custos.filter((c) => guardadoNoCaixa(c) || pagoComCaixa(c)).slice().reverse();
  if (!movs.length && !ehAdm()) return "";
  return `<section class="cartao caixa-cartao">
    <div class="caixa-topo">${tile(catDesenho(CAIXA), "verde")}<span class="meio"><span class="pequeno">Caixa do imóvel</span><b class="num">${brl(saldoCaixa())}</b></span>
      ${ehAdm() ? `<button class="chip" data-acao="guardar-caixa">${I.mais.replace("<svg", '<svg style="width:15px;height:15px;vertical-align:-3px"')} Guardar</button>` : ""}</div>
    ${movs.length ? `<div class="caixa-movs">${movs.slice(0, 4).map((c) => `<div class="linha"><span>${dataCurta(c.data)} · ${esc(c.descricao)}</span>
      <span class="num ${guardadoNoCaixa(c) ? "entra" : "menos"}">${guardadoNoCaixa(c) ? "+" : "−"} ${brl(c.valor)}</span></div>`).join("")}</div>`
      : `<p class="pequeno" style="margin:10px 0 0">Guarde parte de uma hospedagem para compras futuras do imóvel.</p>`}
  </section>`;
}

function telaCustos() {
  const r = resumoMes(mesSel);
  const porCat = {};
  r.cs.filter((c) => !pagoComCaixa(c)).forEach((c) => { porCat[tipoDe(c)] = (porCat[tipoDe(c)] || 0) + c.valor; });
  const cats = Object.entries(porCat).sort((a, b) => b[1] - a[1]);
  return `${cabecalho("Custos", "")}
  ${barraMes()}
  <section class="cartao total-custos"><div class="recebido"><span>Gastos do mês</span><b>${brl(r.custos)}</b></div>
    ${cats.length ? cats.map(([k, v]) => `<div class="fluxo">${tile(catDesenho(k), k === CAIXA ? "verde" : "")}<span class="meio">${esc(k)}
      <span class="trilho verde"><i style="width:${Math.max(2, Math.round((v / (cats[0][1] || 1)) * 100))}%"></i></span></span><span class="num">${brl(v)}</span></div>`).join("")
      : `<p class="pequeno" style="margin:6px 0 0">Nenhum gasto lançado neste mês.</p>`}</section>
  ${cartaoCaixa()}
  ${r.cs.length ? titulo("Lançamentos do mês") + grupo(r.cs.slice().reverse().map(linhaCusto).join("")) : `<div class="cartao vazio">${I.nota}Nenhum custo em ${MESES[+mesSel.slice(5) - 1]}.</div>`}`;
}

function quando(iso) {
  if (!iso) return "nunca";
  const min = Math.round((Date.now() - new Date(iso)) / 6e4);
  if (min < 2) return "agora há pouco";
  if (min < 60) return `há ${min} minutos`;
  const h = Math.round(min / 60);
  if (h < 24) return `há ${plural(h, "hora", "horas")}`;
  return `em ${new Date(iso).toLocaleDateString("pt-BR")}`;
}

// Versão do app (trocar a cada publicação): aparece no pé de Ajustes, para conferir se o celular já atualizou.
const VERSAO = "29/11/2026 · ajustes e custos novos";
const rodapeVersao = `<p class="versao">Versão ${VERSAO}</p>`;

// Ajustes como lista de configurações agrupada (ícone | nome e situação | seta), no mesmo padrão das outras listas.
const seta = `<span class="seta">${I.dir}</span>`;
const linhaAjuste = (acao, desenho, nome, sub, { verde = false, perigo = false, fim = seta } = {}) =>
  `<div class="fila ajuste${perigo ? " perigo" : ""}" role="button" tabindex="0" data-acao="${acao}">${tile(desenho, verde ? "verde" : perigo ? "vermelho" : "")}
    <div class="meio"><div class="titulo">${nome}</div>${sub ? `<div class="sub">${sub}</div>` : ""}</div><div class="fim">${fim}</div></div>`;

function telaAjustes() {
  const c = D.config, rel = c.robo_relato || {};
  const meuAcesso = titulo("Meu acesso") + grupo(
    linhaAjuste("codigo", '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', "Código de acesso",
      D.eu.tem_codigo ? "Ativo · entra em qualquer navegador" : "Para entrar em outro navegador", { verde: D.eu.tem_codigo })
    + linhaAjuste("conectar-aparelho", '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', "Outro aparelho", "Convite de uso único para você")
    + linhaAjuste("sair", '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>', "Sair deste aparelho", "", { perigo: true, fim: "" }));
  if (!ehAdm()) return `${cabecalho("Ajustes", `${esc(D.eu.nome)} · proprietário`)}${meuAcesso}${rodapeVersao}`;
  const calSub = !c.calendario_ligado ? "Desligado" : c.calendario_erro ? `Erro: ${esc(c.calendario_erro)}`
    : c.calendario_lido_em ? `Automático · lido ${quando(c.calendario_lido_em)}` : "Conectado · primeira leitura em instantes";
  const roboSub = !c.robo_ligado ? "Desligado" : c.robo_visto_em ? `Automático · lido ${quando(c.robo_visto_em)}` : "Esperando o robô rodar no Google";
  return `${cabecalho("Ajustes", `${esc(D.eu.nome)} · administra`)}
  ${titulo("Imóvel")}
  <div class="grupo">
    <label class="fila campo-linha"><span class="meio"><span class="titulo">Nome</span></span><input id="cfg-nome" value="${esc(c.nome)}" maxlength="60"></label>
    <label class="fila campo-linha"><span class="meio"><span class="titulo">Administração (%)</span></span><input id="cfg-pct" inputmode="decimal" value="${(c.pct_admin_bp / 100).toLocaleString("pt-BR")}"></label>
    <label class="fila campo-linha"><span class="meio"><span class="titulo">Limpeza padrão (R$)</span></span><input id="cfg-limpeza" inputmode="decimal" value="${mostrarReais(c.limpeza_padrao)}"></label>
  </div>
  <button class="botao cheio" data-acao="salvar-config">Salvar</button>
  ${titulo("Quem tem acesso")}
  <div class="grupo" id="pessoas"><div class="esqueleto" style="height:140px;margin:0;border-radius:0"></div></div>
  ${titulo("Airbnb")}
  ${grupo(linhaAjuste("calendario", ABAS[1][2], "Reservas e datas", calSub, { verde: c.calendario_ligado && !c.calendario_erro })
    + linhaAjuste("robo-instalar", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', "Valores (e-mail)", roboSub, { verde: c.robo_ligado && !!c.robo_visto_em }))}
  ${(rel.avisos || []).slice(0, 3).map((a) => `<p class="aviso-linha">${esc(a)}</p>`).join("")}
  ${meuAcesso}${rodapeVersao}`;
}

const MAX_PESSOAS = 3;
let pessoas = [];
async function listarPessoas() {
  const caixa = $("#pessoas"); if (!caixa) return;
  try {
    pessoas = await rpc("ab_pessoas_listar", { p_token: token });
    const situacao = (p) => p.aparelhos ? plural(p.aparelhos, "aparelho", "aparelhos") : p.convite_aberto ? "convite enviado" : "sem aparelho";
    caixa.innerHTML = pessoas.map((p) => `<div class="fila ajuste" role="button" tabindex="0" data-acao="abrir-pessoa" data-id="${p.id}">
      <span class="avatar">${esc(p.nome.trim()[0] || "?").toUpperCase()}</span>
      <div class="meio"><div class="titulo">${esc(p.nome)}</div><div class="sub">${p.papel === "admin" ? "Administra" : "Proprietário"} · ${situacao(p)}</div></div>
      <div class="fim">${p.id === D.eu.id ? `<span class="estado">Você</span>` : seta}</div></div>`).join("")
      + (pessoas.length < MAX_PESSOAS
        ? linhaAjuste("nova-pessoa", '<path d="M12 5v14M5 12h14"/>', "Convidar pessoa", `${pessoas.length} de ${MAX_PESSOAS} acessos em uso`, { verde: true })
        : `<p class="aviso-linha" style="margin:0;padding:10px 14px">${MAX_PESSOAS} de ${MAX_PESSOAS} acessos em uso. Ninguém mais entra.</p>`);
  } catch (e) { caixa.innerHTML = `<p class="pequeno">${esc(traduzir(e))}</p>`; }
}

function folhaPessoa(p) {
  const { f, fechar } = abrirFolha(`<h3>${esc(p.nome)}</h3>
    <p class="pequeno" style="font-size:15px;margin-top:-8px">${p.papel === "admin" ? "Administra: lança e edita" : "Proprietário: só vê"} · ${plural(p.aparelhos, "aparelho conectado", "aparelhos conectados")}</p>
    <div class="lista-acoes">
      <button class="botao claro cheio" data-p="convite">${I.enviar} Novo convite (celular novo)</button>
      ${p.aparelhos ? `<button class="botao claro cheio" data-p="desconectar">Desconectar os aparelhos</button>` : ""}
      <button class="botao perigo cheio" data-p="tirar">Tirar o acesso</button></div>`);
  f.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-p]"); if (!b) return;
    if (b.dataset.p === "convite") {
      await ocupado(b, async () => { const t = await rpc("ab_pessoa_novo_link", { p_token: token, p_id: p.id }); fechar(); listarPessoas(); mostrarLink(`Convite de ${p.nome}`, p.nome, t); }).catch(() => {});
    } else if (b.dataset.p === "desconectar") {
      if (!(await perguntar(`Desconectar ${p.nome}?`, "Todos os aparelhos dela saem na hora. Para voltar, só com convite novo.", "Desconectar"))) return;
      await ocupado(b, async () => { await rpc("ab_pessoa_desconectar", { p_token: token, p_id: p.id }); fechar(); avisar("Aparelhos desconectados"); listarPessoas(); }).catch(() => {});
    } else {
      if (!(await perguntar(`Tirar o acesso de ${p.nome}?`, "A pessoa sai de todos os aparelhos na hora e some da lista.", "Tirar acesso"))) return;
      await ocupado(b, async () => { await rpc("ab_pessoa_remover", { p_token: token, p_id: p.id }); fechar(); avisar("Acesso retirado"); listarPessoas(); }).catch(() => {});
    }
  });
}

// ---------- entrada ----------
function telaInstalarPrimeiro(c) {
  if (nav) nav.style.display = "none";
  const link = linkDe(c);
  app.innerHTML = `<main class="tela"><div class="boas-vindas"><div class="logo">${LOGO}</div>
    <h1>Instale o app</h1>
    <ol class="passos"><li>Toque em <b>Compartilhar</b> ${ic('<path d="M12 3v12M7 8l5-5 5 5M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>').replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px"')} no Safari.</li>
      <li>Toque em <b>Adicionar à Tela de Início</b>.</li>
      <li>Abra pelo ícone. Você já entra — uma vez só, para sempre.</li></ol>
    <button class="botao claro cheio" id="usar-aqui">Prefiro usar aqui no Safari</button>
    <button class="botao claro cheio" id="copiar-convite" style="margin-top:10px;box-shadow:none;background:none">${I.copiar} Copiar convite</button>
  </div></main>`;
  $("#copiar-convite").addEventListener("click", () => copiar(link, "Convite copiado"));
  $("#usar-aqui").addEventListener("click", () => resgatar(c, true));
}

async function telaEntrada(erro) {
  if (nav) nav.style.display = "none";
  app.innerHTML = `<div class="boas-vindas"><div class="logo">${LOGO}</div><div class="girar" style="margin:0 auto"></div></div>`;
  let iniciado = true;
  try { iniciado = await rpc("ab_ja_iniciado"); } catch { /* sem internet: mostra a entrada por convite */ }
  app.innerHTML = `<main class="tela"><div class="boas-vindas"><div class="logo">${LOGO}</div>
    ${iniciado ? `<h1>Terê House's</h1>
      ${erro ? `<p class="selo aviso" style="display:block;white-space:normal;border-radius:12px;padding:10px 12px;margin:0 0 14px">${esc(erro)}</p>` : ""}
      <div id="com-codigo">
        <label class="campo"><input id="login-nome" placeholder="Seu nome" autocomplete="username" autocapitalize="words"></label>
        <label class="campo"><input id="login-codigo" type="password" inputmode="numeric" pattern="[0-9]*" placeholder="Código" autocomplete="current-password" maxlength="12"></label>
        <button class="botao cheio" data-acao="entrar-codigo">Entrar</button>
        <button class="botao claro cheio" style="margin-top:10px;background:none;box-shadow:none" data-acao="mostrar-convite">Tenho um convite</button>
      </div>
      <div id="com-convite" hidden>
        <label class="campo"><input id="colar" placeholder="Cole o convite aqui" autocomplete="off"></label>
        <button class="botao cheio" data-acao="entrar-colado">Entrar</button>
      </div>`
    : `<h1>Vamos começar</h1><p>Você é a primeira pessoa. Depois você convida as outras duas.</p>
      <label class="campo"><input id="meu-nome" placeholder="Seu nome" maxlength="60" autocomplete="name"></label>
      <button class="botao cheio" data-acao="iniciar">Começar</button>`}
  </div></main>`;
}

function telaErro(e) {
  app.innerHTML = `<main class="tela"><div class="boas-vindas"><div class="logo">${LOGO}</div>
    <h1>Sem conexão</h1><p>${esc(e.message === "Failed to fetch" ? "Não deu para falar com o servidor. Confira a internet." : e.message)}</p>
    <button class="botao cheio" data-acao="tentar">Tentar de novo</button></div></main>`;
}

// ---------- folhas (janelas que sobem) ----------
// Com uma janela aberta, só ela rola: a página de trás fica parada no lugar. No iPhone "overflow: hidden"
// sozinho não segura o fundo, por isso o corpo da página é fixado e volta para a mesma altura ao fechar.
let travas = 0, rolagemGuardada = 0;
function travarFundo() {
  if (travas++ > 0) return;
  rolagemGuardada = window.scrollY;
  Object.assign(document.body.style, { position: "fixed", top: `-${rolagemGuardada}px`, left: "0", right: "0", overflow: "hidden" });
}
function soltarFundo() {
  if (travas === 0 || --travas > 0) return;
  Object.assign(document.body.style, { position: "", top: "", left: "", right: "", overflow: "" });
  window.scrollTo(0, rolagemGuardada);
}

function abrirFolha(html) {
  const n = document.querySelectorAll(".folha").length;
  const veu = document.createElement("div"), f = document.createElement("div");
  veu.className = "veu"; f.className = "folha"; veu.style.zIndex = 40 + n * 2; f.style.zIndex = 41 + n * 2;
  f.innerHTML = `<div class="alca"></div>${html}`;
  document.body.append(veu, f);
  travarFundo();
  requestAnimationFrame(() => requestAnimationFrame(() => { veu.classList.add("aberto"); f.classList.add("aberta"); }));
  let fechada = false;
  const fechar = () => {
    if (fechada) return; fechada = true;
    veu.classList.remove("aberto"); f.style.transform = ""; f.classList.remove("aberta");
    setTimeout(() => { veu.remove(); f.remove(); soltarFundo(); }, 450);
  };
  veu.addEventListener("click", fechar);
  // arrastar a alça para baixo fecha
  let y0 = null, dy = 0;
  f.addEventListener("touchstart", (e) => { if (f.scrollTop <= 0 && e.touches[0].clientY - f.getBoundingClientRect().top < 56) { y0 = e.touches[0].clientY; dy = 0; f.style.transition = "none"; } }, { passive: true });
  f.addEventListener("touchmove", (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); f.style.transform = `translate(-50%, ${dy}px)`; }, { passive: true });
  f.addEventListener("touchend", () => { if (y0 == null) return; f.style.transition = ""; y0 = null; if (dy > 110) fechar(); else f.style.transform = ""; });
  return { f, fechar };
}

function perguntar(titulo, texto, sim, perigo = true) {
  return new Promise((ok) => {
    const { f, fechar } = abrirFolha(`<h3>${esc(titulo)}</h3><p class="pequeno" style="font-size:15px;margin-top:-6px">${texto}</p>
      <div class="botoes-fim"><button class="botao claro" data-r="0">Voltar</button><button class="botao ${perigo ? "perigo" : ""}" data-r="1">${esc(sim)}</button></div>`);
    let dado = false;
    f.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (!b) return; dado = true; fechar(); ok(b.dataset.r === "1"); });
    f.previousSibling.addEventListener("click", () => { if (!dado) ok(false); });
  });
}

async function ocupado(botao, fn) {
  const antes = botao.innerHTML; botao.disabled = true; botao.innerHTML = `<div class="girar"></div>`;
  try { return await fn(); }
  catch (e) { avisar(traduzir(e)); throw e; }
  finally { botao.disabled = false; botao.innerHTML = antes; }
}
function traduzir(e) {
  const m = e.message || "";
  if (m === "Failed to fetch") return "Sem internet agora.";
  if (/check constraint|saida/.test(m)) return "Confira as datas e os valores.";
  if (/so quem administra/.test(m)) return "Só quem administra pode mexer.";
  if (/ja tem 3 pessoas/.test(m)) return "Já são 3 pessoas com acesso.";
  if (/link do calendario invalido/.test(m)) return "Cole o link do Airbnb que termina em .ics";
  if (/codigo invalido/.test(m)) return "Use de 6 a 12 números.";
  return m;
}

// ---------- reserva ----------
function folhaReserva(r) {
  if (!ehAdm()) return verReserva(r);
  const novo = !r;
  r = r || { entrada: hoje(), saida: deDia(dia(hoje()) + 2), pct_admin_bp: D.config.pct_admin_bp, limpeza: null, situacao: "confirmada", origem: "manual" };
  const padrao = D.config.limpeza_padrao;
  let modoLimpeza = r.limpeza == null ? "nao" : r.limpeza === padrao ? "padrao" : "outro";
  const doCalendario = r.origem !== "manual";
  const ligados = novo ? [] : custosDa(r), totalLigados = ligados.reduce((s, c) => s + c.valor, 0);
  const { f, fechar } = abrirFolha(`<h3>${novo ? "Nova reserva" : "Reserva"}</h3>
    ${doCalendario ? `<p class="pequeno" style="margin-top:-8px">Veio do Airbnb${r.codigo ? ` · código ${esc(r.codigo)}` : ""}. As datas se atualizam sozinhas.</p>` : ""}
    <div class="dupla"><label class="campo"><span>Chegada</span><input type="date" id="r-entrada" value="${r.entrada}"></label>
    <label class="campo"><span>Saída</span><input type="date" id="r-saida" value="${r.saida}"></label></div>
    <label class="campo"><span>Hóspede</span><input id="r-hospede" value="${esc(r.hospede)}" maxlength="80" placeholder="Nome (opcional)"></label>
    <label class="campo"><span>Quanto entrou no total, com a limpeza (R$)</span><input id="r-valor" inputmode="decimal" value="${mostrarReais(r.valor)}" placeholder="0,00"></label>
    ${r.valor_origem === "email" ? `<p class="pequeno" style="margin-top:-8px">Este valor foi lido do e-mail do Airbnb. Confira.</p>` : ""}
    <div class="campo"><span>Taxa de limpeza</span><div class="chips" id="r-limpeza">
      <button class="chip" data-l="nao">Sem limpeza</button><button class="chip" data-l="padrao">${brl(padrao)}</button><button class="chip" data-l="outro">Outro valor</button></div>
      <input id="r-limpeza-valor" inputmode="decimal" placeholder="Valor da limpeza" value="${modoLimpeza === "outro" ? mostrarReais(r.limpeza) : ""}" style="margin-top:10px;${modoLimpeza === "outro" ? "" : "display:none"}"></div>
    <div class="previa" id="r-previa"></div>
    <details style="margin-bottom:14px"><summary class="pequeno" style="cursor:pointer;padding:4px 2px">Mais opções</summary><div style="margin-top:12px">
      <div class="dupla"><label class="campo"><span>Código do Airbnb</span><input id="r-codigo" value="${esc(r.codigo)}" placeholder="HM..." autocapitalize="characters"></label>
      <label class="campo"><span>Taxa de adm. (%)</span><input id="r-pct" inputmode="decimal" value="${(r.pct_admin_bp / 100).toLocaleString("pt-BR")}"></label></div>
      <label class="campo"><span>Situação</span><select id="r-situacao">
        <option value="confirmada"${r.situacao === "confirmada" ? " selected" : ""}>Confirmada</option>
        <option value="cancelada"${r.situacao === "cancelada" ? " selected" : ""}>Cancelada</option>
        ${r.situacao === "sumiu" ? `<option value="sumiu" selected>Saiu do calendário do Airbnb</option>` : ""}</select></label>
      <label class="campo"><span>Observação</span><textarea id="r-obs" maxlength="500">${esc(r.obs)}</textarea></label></div></details>
    ${novo ? "" : `<div class="campo"><span>Custos desta hospedagem</span>${grupo(ligados.map(linhaCusto).join(""))}
      <div class="atalhos">${atalhosCusto(r, false)}</div></div>`}
    <div class="botoes-fim">${novo ? "" : `<button class="botao perigo" id="r-apagar">Apagar</button>`}<button class="botao" id="r-salvar">Salvar</button></div>`);
  carregarMiniaturas(f);

  const ler = () => {
    const pctTxt = $("#r-pct", f).value.replace(",", ".");
    const limpeza = modoLimpeza === "nao" ? null : modoLimpeza === "padrao" ? padrao : lerReais($("#r-limpeza-valor", f).value);
    return { id: r.id, entrada: $("#r-entrada", f).value, saida: $("#r-saida", f).value, hospede: $("#r-hospede", f).value,
      valor: lerReais($("#r-valor", f).value), limpeza, codigo: $("#r-codigo", f).value, pct_admin_bp: Math.round(Number(pctTxt) * 100),
      situacao: $("#r-situacao", f).value, obs: $("#r-obs", f).value };
  };
  const previa = () => {
    $("#r-limpeza", f).querySelectorAll(".chip").forEach((c) => c.classList.toggle("ligado", c.dataset.l === modoLimpeza));
    const x = ler();
    if (x.valor == null || Number.isNaN(x.valor) || Number.isNaN(x.limpeza) || !Number.isFinite(x.pct_admin_bp)) { $("#r-previa", f).innerHTML = `<span class="pequeno">Digite o valor para ver o líquido.</span>`; return; }
    const k = contas({ ...x });
    const n = x.saida > x.entrada ? noites(x) : 0;
    $("#r-previa", f).innerHTML = `<div class="linha"><span>Taxa de limpeza</span><span class="num menos">− ${brl(k.limpeza)}</span></div>
      <div class="linha"><span>Taxa de administração (${pct(x.pct_admin_bp)} do que sobra)</span><span class="num menos">− ${brl(k.adm)}</span></div>
      ${totalLigados ? `<div class="linha"><span>Custos desta hospedagem</span><span class="num menos">− ${brl(totalLigados)}</span></div>` : ""}
      <div class="linha"><b>Líquido desta reserva${n ? ` · ${plural(n, "noite", "noites")}` : ""}</b><b class="num">${brl(k.liquido - totalLigados)}</b></div>`;
  };
  $("#r-limpeza", f).addEventListener("click", (e) => {
    const b = e.target.closest("[data-l]"); if (!b) return;
    modoLimpeza = b.dataset.l;
    const campo = $("#r-limpeza-valor", f); campo.style.display = modoLimpeza === "outro" ? "" : "none";
    if (modoLimpeza === "outro") campo.focus();
    previa();
  });
  f.addEventListener("input", previa);
  $("#r-valor", f).addEventListener("blur", (e) => { const v = lerReais(e.target.value); if (v != null && !Number.isNaN(v)) e.target.value = mostrarReais(v); });
  previa();
  $("#r-salvar", f).addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    const x = ler();
    if (!x.entrada || !x.saida || x.saida <= x.entrada) throw new Error("A saída tem que ser depois da chegada.");
    if (Number.isNaN(x.valor) || Number.isNaN(x.limpeza)) throw new Error("Valor em reais inválido.");
    if (!Number.isFinite(x.pct_admin_bp) || x.pct_admin_bp < 0 || x.pct_admin_bp > 10000) throw new Error("Taxa de administração inválida.");
    await rpc("ab_reserva_salvar", { p_token: token, p_r: x });
    fechar(); avisar(novo ? "Reserva lançada" : "Reserva salva"); await recarregar();
  }).catch(() => {}));
  $("#r-apagar", f)?.addEventListener("click", async (e) => {
    const aviso = doCalendario && r.situacao !== "cancelada" ? " Ela veio do Airbnb: se ainda estiver lá, o robô traz de volta. Para cancelada, use “Mais opções”." : "";
    if (!(await perguntar("Apagar reserva?", `Isto não tem volta.${aviso}`, "Apagar"))) return;
    await ocupado(e.target, async () => { await rpc("ab_reserva_apagar", { p_token: token, p_id: r.id }); fechar(); avisar("Reserva apagada"); await recarregar(); }).catch(() => {});
  });
}

// Hospedagem vista pelo proprietário: o líquido em destaque e, embaixo, a mesma barra dividida do Início.
function verReserva(r) {
  const k = contas(r), ligados = custosDa(r), gastos = ligados.filter((c) => !pagoComCaixa(c));
  const totalGastos = gastos.reduce((s, c) => s + c.valor, 0), temValor = r.valor != null && r.situacao !== "cancelada";
  const liquido = temValor ? liquidoDa(r) : null;
  const partes = [["Taxa de limpeza", k.limpeza, "p1"], ["Taxa de administração", k.adm, "p2"], ["Gastos com o imóvel", totalGastos, "p3"], ["Líquido", Math.max(0, liquido || 0), "p4"]];
  const total = partes.reduce((s, p) => s + p[1], 0) || 1, fatia = (v) => `${Math.round((v / total) * 100)}%`;
  const [estado, cls] = estadoReserva(r);
  const { f } = abrirFolha(`<h3>${esc(r.hospede || (r.codigo ? "Hóspede do Airbnb" : "Hospedagem"))}</h3>
    <p class="pequeno" style="margin-top:-8px">${periodo(r)} · ${plural(noites(r), "noite", "noites")}${cls ? ` · <span class="estado ${cls}">${estado}</span>` : ""}</p>
    <div class="folha-liquido"><span>Líquido desta hospedagem</span><b>${temValor ? brl(liquido) : "Valor a lançar"}</b></div>
    ${temValor ? `<div class="para-onde">
      <div class="recebido"><span>Recebido</span><b class="num">${brl(k.valor)}</b></div>
      <div class="dividida" role="img" aria-label="${partes.filter((p) => p[1] > 0).map((p) => `${p[0]}: ${brl(p[1])}`).join("; ")}">
        ${partes.filter((p) => p[1] > 0).map((p) => `<i class="${p[2]}" style="flex-grow:${p[1]}"></i>`).join("")}</div>
      <div class="partes">
        ${partes.slice(0, 3).filter((p) => p[1] > 0).map((p) => `<div class="parte"><i class="ponto-cor ${p[2]}"></i><span class="meio">${p[0]} <em>${fatia(p[1])}</em></span><span class="num">− ${brl(p[1])}</span></div>
          ${p[2] === "p3" ? gastos.map((c) => `<div class="parte sub"><span class="meio">${esc(c.descricao)}</span><span class="num">${brl(c.valor)}</span></div>`).join("") : ""}`).join("")}
        <div class="parte total"><i class="ponto-cor p4"></i><span class="meio">Líquido</span><b class="num">${brl(liquido)}</b></div>
      </div></div>` : ""}
    ${ligados.some((c) => c.arquivo_id) ? titulo("Notas") + grupo(ligados.filter((c) => c.arquivo_id).map(linhaCusto).join("")) : ""}
    ${r.obs ? `<p class="pequeno" style="margin-top:12px">${esc(r.obs)}</p>` : ""}`);
  carregarMiniaturas(f);
}

// ---------- custo ----------
function folhaCusto(c) {
  if (!ehAdm()) return c.arquivo_id ? verArquivo(c.arquivo_id) : avisar("Este custo não tem nota anexada.");
  const novo = !c?.id;
  c = { data: hoje(), categoria: CATEGORIAS[0][0], ...c }; // atalho da reserva já traz tipo, data e hospedagem
  let arquivo = c.arquivo_id ? { id: c.arquivo_id, tipo: c.arquivo_tipo } : null; // {id} já na nuvem ou {blob, tipo} novo
  let categoria = tipoDe(c), usarCaixa = pagoComCaixa(c);
  const disponivel = saldoCaixa() + (!novo && pagoComCaixa(c) ? c.valor : 0); // ao editar, a própria compra volta ao saldo
  const opcoesReserva = reservas().filter((r) => r.situacao !== "cancelada")
    .sort((a, b) => Math.abs(dia(a.entrada) - dia(c.data)) - Math.abs(dia(b.entrada) - dia(c.data))).slice(0, 15);
  const { f, fechar } = abrirFolha(`<h3>${novo ? "Novo custo" : "Custo"}</h3>
    <div class="foto-nota" id="k-foto"></div>
    <input type="file" id="k-camera" accept="image/*" capture="environment" hidden>
    <input type="file" id="k-arquivo" accept="image/*,application/pdf" hidden>
    <label class="campo"><span>Valor (R$)</span><input id="k-valor" inputmode="decimal" value="${mostrarReais(c.valor)}" placeholder="0,00"></label>
    <label class="campo"><span>O que foi</span><input id="k-desc" value="${esc(c.descricao)}" maxlength="120" placeholder="Ex.: troca do chuveiro"></label>
    <div class="campo"><span>Tipo</span><div class="tiles" id="k-cat">${(CATEGORIAS.some((x) => x[0] === categoria) ? CATEGORIAS : [...CATEGORIAS, [categoria, catDesenho(categoria)]])
      .map(([n, d]) => `<button class="tile-opcao" data-c="${esc(n)}">${tile(d)}<span>${esc(n.split("/")[0])}</span></button>`).join("")}</div></div>
    <button class="caixa-opcao" id="k-caixa" type="button"><span class="interruptor"></span>
      <span class="meio"><b>Pagar com o dinheiro do Caixa</b><span class="pequeno">Saldo: ${brl(disponivel)} · não desconta de novo do proprietário</span></span></button>
    <p class="pequeno" id="k-caixa-explica" hidden style="margin:-4px 2px 14px">Este valor sai do líquido do proprietário neste mês e fica guardado para compras futuras do imóvel.</p>
    <div class="dupla"><label class="campo"><span>Data</span><input type="date" id="k-data" value="${c.data}"></label>
    <label class="campo"><span>Hospedagem (opcional)</span><select id="k-reserva"><option value="">Nenhuma</option>
      ${opcoesReserva.map((r) => `<option value="${r.id}"${r.id === c.reserva_id ? " selected" : ""}>${dataCurta(r.entrada)} · ${esc(r.hospede || r.codigo || "reserva")}</option>`).join("")}</select></label></div>
    <div class="botoes-fim">${novo ? "" : `<button class="botao perigo" id="k-apagar">Apagar</button>`}<button class="botao" id="k-salvar">Salvar</button></div>`);

  const marcarCat = () => {
    $("#k-cat", f).querySelectorAll(".tile-opcao").forEach((b) => b.classList.toggle("ligado", b.dataset.c === categoria));
    const guardar = categoria === CAIXA;
    if (guardar) usarCaixa = false;
    $("#k-caixa", f).hidden = guardar || (disponivel <= 0 && !usarCaixa);
    $("#k-caixa", f).classList.toggle("ligado", usarCaixa);
    $("#k-caixa-explica", f).hidden = !guardar;
    $("#k-foto", f).hidden = guardar; // guardar dinheiro não tem nota
    $("#k-desc", f).placeholder = guardar ? "Ex.: guardar para trocar o sofá" : "Ex.: troca do chuveiro";
  };
  $("#k-cat", f).addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (b) { categoria = b.dataset.c; marcarCat(); } });
  $("#k-caixa", f).addEventListener("click", () => { usarCaixa = !usarCaixa; marcarCat(); });
  marcarCat();

  const desenharFoto = async () => {
    const caixa = $("#k-foto", f);
    if (!arquivo) {
      caixa.innerHTML = `<div class="botoes"><button class="botao" data-f="camera">${I.camera} Tirar foto da nota</button><button class="botao claro" data-f="arquivo">${I.arquivo} Arquivo ou PDF</button></div>`;
      return;
    }
    const tipo = arquivo.tipo || "";
    let url = arquivo.blob ? URL.createObjectURL(arquivo.blob) : null;
    if (!url && /^image\//.test(tipo)) { caixa.innerHTML = `<div class="girar"></div>`; url = (await pegarArquivo(arquivo.id)).url; }
    caixa.innerHTML = (/^image\//.test(tipo) ? `<img src="${url}" alt="Nota">` : `<div class="botoes">${I.arquivo}<b>PDF anexado</b></div>`)
      + `<button class="redondo trocar" data-f="tirar" aria-label="Tirar a nota">${I.x}</button>`;
  };
  $("#k-foto", f).addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    if (b.dataset.f === "camera") $("#k-camera", f).click();
    else if (b.dataset.f === "arquivo") $("#k-arquivo", f).click();
    else { arquivo = null; desenharFoto(); }
  });
  const escolher = async (e) => {
    const file = e.target.files[0]; e.target.value = ""; if (!file) return;
    $("#k-foto", f).innerHTML = `<div class="girar"></div>`;
    try { arquivo = await prepararArquivo(file); } catch (err) { avisar(err.message); arquivo = null; }
    desenharFoto();
  };
  $("#k-camera", f).addEventListener("change", escolher);
  $("#k-arquivo", f).addEventListener("change", escolher);
  $("#k-valor", f).addEventListener("blur", (e) => { const v = lerReais(e.target.value); if (v != null && !Number.isNaN(v)) e.target.value = mostrarReais(v); });
  desenharFoto();

  $("#k-salvar", f).addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    const guardar = categoria === CAIXA;
    const valor = lerReais($("#k-valor", f).value), data = $("#k-data", f).value;
    const descricao = $("#k-desc", f).value.trim() || (guardar ? "Guardado para compras futuras" : "");
    if (!valor || Number.isNaN(valor)) throw new Error(guardar ? "Digite quanto vai guardar." : "Digite o valor do custo.");
    if (!descricao) throw new Error("Diga o que foi o custo.");
    if (!data) throw new Error("Escolha a data.");
    if (usarCaixa && valor > disponivel) throw new Error(`O Caixa tem só ${brl(disponivel)}.`);
    let arquivoId = guardar ? null : arquivo?.id || null;
    if (!guardar && arquivo?.blob) arquivoId = await rpc("ab_arquivo_por", { p_token: token, p_tipo: arquivo.tipo, p_base64: await paraBase64(arquivo.blob) });
    const categoriaFinal = guardar ? CAIXA : usarCaixa ? DO_CAIXA + categoria : categoria;
    await rpc("ab_custo_salvar", { p_token: token, p_c: { id: c.id, data, descricao, categoria: categoriaFinal, valor, reserva_id: $("#k-reserva", f).value, arquivo_id: arquivoId } });
    fechar(); avisar(guardar ? `${brl(valor)} guardados no Caixa` : usarCaixa ? "Pago com o Caixa" : novo ? "Custo lançado" : "Custo salvo"); await recarregar();
  }).catch(() => {}));
  $("#k-apagar", f)?.addEventListener("click", async (e) => {
    if (!(await perguntar("Apagar custo?", "O custo e a foto da nota somem. Isto não tem volta.", "Apagar"))) return;
    await ocupado(e.target, async () => { await rpc("ab_custo_apagar", { p_token: token, p_id: c.id }); fechar(); avisar("Custo apagado"); await recarregar(); }).catch(() => {});
  });
}

// Foto vira JPEG de até 1800 px (nota continua legível e o banco não enche); PDF vai como está.
async function prepararArquivo(file) {
  if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
    if (file.size > 5.5e6) throw new Error("PDF grande demais (máximo 5 MB).");
    return { blob: file, tipo: "application/pdf" };
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => erro(new Error("Não deu para abrir esta imagem.")); i.src = url; });
    const escala = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
    const cv = document.createElement("canvas");
    cv.width = Math.round(img.naturalWidth * escala); cv.height = Math.round(img.naturalHeight * escala);
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    const blob = await new Promise((ok) => cv.toBlob(ok, "image/jpeg", 0.8));
    if (!blob) throw new Error("Não deu para preparar a foto.");
    return { blob, tipo: "image/jpeg" };
  } finally { URL.revokeObjectURL(url); }
}
const paraBase64 = (blob) => new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = () => erro(r.error); r.readAsDataURL(blob); });

const arquivos = new Map();
function pegarArquivo(id) {
  if (!arquivos.has(id)) {
    arquivos.set(id, rpc("ab_arquivo_pegar", { p_token: token, p_id: id }).then(async (r) => {
      if (!r) throw new Error("Nota não encontrada.");
      const bin = atob(r.base64.replace(/\s/g, "")), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: r.tipo });
      return { url: URL.createObjectURL(blob), tipo: r.tipo };
    }).catch((e) => { arquivos.delete(id); throw e; }));
  }
  return arquivos.get(id);
}
function carregarMiniaturas(raiz) {
  raiz.querySelectorAll("img[data-arquivo]").forEach((img) => pegarArquivo(img.dataset.arquivo).then((a) => { img.src = a.url; }).catch(() => {}));
}
async function verArquivo(id) {
  try {
    const a = await pegarArquivo(id);
    if (!/^image\//.test(a.tipo)) { const l = document.createElement("a"); l.href = a.url; l.target = "_blank"; l.rel = "noopener"; l.click(); return; }
    const v = document.createElement("div");
    v.className = "visor"; v.innerHTML = `<img src="${a.url}" alt="Nota fiscal"><button class="redondo fechar" aria-label="Fechar">${I.x}</button>`;
    document.body.append(v);
    requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add("aberto")));
    v.addEventListener("click", () => { v.classList.remove("aberto"); setTimeout(() => v.remove(), 300); });
  } catch (e) { avisar(traduzir(e)); }
}

// ---------- acessos e robô ----------
const linkDe = (t) => `${location.origin}${location.pathname}#/entrar/${encodeURIComponent(t)}`;
async function copiar(texto, ok = "Copiado") {
  try { await navigator.clipboard.writeText(texto); avisar(ok); }
  catch { prompt("Copie:", texto); }
}
function mostrarLink(titulo, nome, t, explica = "") {
  const link = linkDe(t);
  const { f } = abrirFolha(`<h3>${esc(titulo)}</h3>${explica ? `<p class="pequeno" style="font-size:15px;margin-top:-6px">${explica}</p>` : ""}
    <div class="link-caixa">${esc(link)}</div>
    <div class="botoes-fim"><button class="botao claro" data-l="copiar">${I.copiar} Copiar</button>${navigator.share ? `<button class="botao" data-l="enviar">${I.enviar} Enviar</button>` : ""}</div>
    <p class="pequeno">Funciona <b>uma vez só</b>, em um aparelho, e vence em 7 dias. Depois de usado, não serve para mais ninguém — ${esc(nome)} entra sempre como ${esc(nome)}.</p>`);
  f.addEventListener("click", (e) => {
    const b = e.target.closest("[data-l]"); if (!b) return;
    if (b.dataset.l === "copiar") copiar(link, "Link copiado");
    else navigator.share({ title: "Terê House's", text: `Seu convite para o app da Terê House's (${D?.config.nome || "imóvel"}). Abra no seu celular:`, url: link }).catch(() => {});
  });
}

function folhaNovaPessoa() {
  let papel = "dono";
  const { f, fechar } = abrirFolha(`<h3>Convidar pessoa</h3>
    <label class="campo"><span>Nome</span><input id="p-nome" maxlength="60" placeholder="Nome completo"></label>
    <div class="campo"><span>O que a pessoa pode fazer</span><div class="chips" id="p-papel">
      <button class="chip" data-p="dono">Proprietário · só vê</button><button class="chip" data-p="admin">Administra junto · lança e edita</button></div></div>
    <button class="botao cheio" id="p-criar">Criar convite</button>`);
  const marcar = () => $("#p-papel", f).querySelectorAll(".chip").forEach((b) => b.classList.toggle("ligado", b.dataset.p === papel));
  $("#p-papel", f).addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) { papel = b.dataset.p; marcar(); } });
  marcar();
  $("#p-criar", f).addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    const nome = $("#p-nome", f).value.trim();
    if (!nome) throw new Error("Digite o nome.");
    const t = await rpc("ab_pessoa_criar", { p_token: token, p_nome: nome, p_papel: papel });
    fechar(); listarPessoas();
    mostrarLink(`Convite de ${nome}`, nome, t, papel === "dono" ? "O proprietário vê o resumo, a agenda, as reservas e as notas — sem poder mudar nada." : "Esta pessoa pode lançar e editar reservas e custos.");
  }).catch(() => {}));
}

// Valores pelo e-mail: o código do robô já sai daqui com o segredo dentro. É só colar no Google.
function folhaRoboInstalar() {
  const { f } = abrirFolha(`<h3>Valores pelo e-mail</h3>
    <ol class="passos">
      <li>Toque em <b>Copiar robô</b>.</li>
      <li>No computador, entre em <b>script.google.com</b> com a conta que recebe os e-mails do Airbnb › <b>Novo projeto</b> › apague tudo e cole.</li>
      <li>Escolha <b>instalar</b> › <b>Executar</b> › autorize.</li>
    </ol>
    <button class="botao cheio" id="copiar-robo">${I.copiar} Copiar robô</button>
    ${D.config.robo_ligado ? `<p class="pequeno" style="text-align:center;margin-top:12px">Copiar de novo troca o segredo: cole o código novo no lugar do antigo.</p>` : ""}`);
  $("#copiar-robo", f).addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    const r = await fetch("robo.gs.txt", { cache: "no-cache" });
    if (!r.ok) throw new Error("Não deu para pegar o código.");
    const codigo = await r.text();
    const segredo = await rpc("ab_robo_novo_segredo", { p_token: token });
    await copiar(codigo.replace('const SEGREDO = "COLE_AQUI";', `const SEGREDO = "${segredo}";`), "Robô copiado");
    recarregar();
  }).catch(() => {}));
}

// Reservas e datas: o banco lê o calendário do Airbnb sozinho a cada 10 minutos.
function folhaCalendario() {
  const c = D.config;
  const { f, fechar } = abrirFolha(`<h3>Reservas do Airbnb</h3>
    <ol class="passos"><li>No Airbnb: <b>Anúncios › seu imóvel › Disponibilidade › Sincronizar calendários › Exportar calendário</b>.</li>
      <li>Copie o link e cole aqui.</li></ol>
    <label class="campo"><input id="cal-url" placeholder="https://www.airbnb.com.br/calendar/ical/…" autocomplete="off" inputmode="url"></label>
    <button class="botao cheio" id="cal-salvar">${c.calendario_ligado ? "Trocar link" : "Conectar"}</button>
    ${c.calendario_ligado ? `<div class="botoes-fim" style="margin-top:10px"><button class="botao claro" id="cal-agora">Atualizar agora</button><button class="botao perigo" id="cal-tirar">Desligar</button></div>` : ""}`);
  const lerAgora = async () => {
    await new Promise((ok) => setTimeout(ok, 5000)); // o Airbnb responde em poucos segundos
    await rpc("ab_calendario_agora", { p_token: token });
    await recarregar();
  };
  $("#cal-salvar", f).addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    const url = $("#cal-url", f).value.trim();
    if (!/^https:\/\/([a-z0-9-]+\.)*airbnb\.[a-z.]+\/calendar\/ical\//i.test(url)) throw new Error("Cole o link do Airbnb que termina em .ics");
    await rpc("ab_calendario_salvar", { p_token: token, p_url: url });
    await lerAgora(); fechar();
    avisar(D.config.calendario_erro ? "O Airbnb não respondeu. Tento de novo sozinho." : "Conectado! As reservas chegam sozinhas.");
  }).catch(() => {}));
  $("#cal-agora", f)?.addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    await rpc("ab_calendario_agora", { p_token: token }); await lerAgora(); fechar(); avisar("Calendário atualizado");
  }).catch(() => {}));
  $("#cal-tirar", f)?.addEventListener("click", async () => {
    if (!(await perguntar("Desligar o calendário?", "As reservas param de chegar sozinhas. As que já estão aqui ficam.", "Desligar"))) return;
    try { await rpc("ab_calendario_salvar", { p_token: token, p_url: "" }); fechar(); avisar("Calendário desligado"); await recarregar(); } catch (err) { avisar(traduzir(err)); }
  });
}

// Código de acesso: 6 a 12 números, para entrar em qualquer navegador sem convite.
function folhaCodigo() {
  const { f, fechar } = abrirFolha(`<h3>Código de acesso</h3>
    <label class="campo"><span>Novo código (6 a 12 números)</span><input id="cod-1" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="new-password"></label>
    <label class="campo"><span>Repita</span><input id="cod-2" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="new-password"></label>
    <div class="botoes-fim">${D.eu.tem_codigo ? `<button class="botao perigo" id="cod-tirar">Remover</button>` : ""}<button class="botao" id="cod-salvar">Salvar</button></div>
    <p class="pequeno" style="text-align:center">Para entrar: seu primeiro nome + o código. Cinco erros travam por 15 minutos.</p>`);
  $("#cod-salvar", f).addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    const a = $("#cod-1", f).value, b = $("#cod-2", f).value;
    if (!/^[0-9]{6,12}$/.test(a)) throw new Error("Use de 6 a 12 números.");
    if (/^(\d)\1+$/.test(a) || "0123456789012".includes(a) || "9876543210987".includes(a)) throw new Error("Fácil demais. Escolha outro.");
    if (a !== b) throw new Error("Os dois não são iguais.");
    await rpc("ab_codigo_definir", { p_token: token, p_codigo: a });
    fechar(); avisar("Código salvo"); await recarregar();
  }).catch(() => {}));
  $("#cod-tirar", f)?.addEventListener("click", (e) => ocupado(e.currentTarget, async () => {
    await rpc("ab_codigo_definir", { p_token: token, p_codigo: null }); fechar(); avisar("Código removido"); await recarregar();
  }).catch(() => {}));
}

// ---------- ações dos botões ----------
const ACOES = {
  mes: (b) => { mesSel = somarMes(mesSel, +b.dataset.passo); diaSel = null; desenhar(); },
  "ir-mes": (b) => { mesSel = b.dataset.mes; desenhar(); },
  dia: (b) => { const d = +b.dataset.dia; diaSel = diaSel === d ? null : d; desenhar(); },
  "abrir-reserva": (b) => folhaReserva(D.reservas.find((r) => r.id === b.dataset.id)),
  "nova-reserva": () => folhaReserva(null),
  "abrir-custo": (b) => folhaCusto(D.custos.find((c) => c.id === b.dataset.id)),
  "novo-custo": () => folhaCusto(null),
  "limpeza-rapida": (b) => {
    const r = D.reservas.find((x) => x.id === b.dataset.id);
    ocupado(b, async () => { await rpc("ab_reserva_salvar", { p_token: token, p_r: { ...r, limpeza: D.config.limpeza_padrao } }); avisar(`Limpeza de ${brl(D.config.limpeza_padrao)} lançada`); await recarregar(); }).catch(() => {});
  },
  "salvar-config": (b) => ocupado(b, async () => {
    const p = Math.round(Number($("#cfg-pct").value.replace(",", ".")) * 100), l = lerReais($("#cfg-limpeza").value);
    if (!Number.isFinite(p) || p < 0 || p > 10000) throw new Error("Taxa de administração inválida.");
    if (l == null || Number.isNaN(l)) throw new Error("Limpeza padrão inválida.");
    await rpc("ab_config_salvar", { p_token: token, p_c: { nome: $("#cfg-nome").value, pct_admin_bp: p, limpeza_padrao: l } });
    avisar("Ajustes salvos"); await recarregar();
  }).catch(() => {}),
  "nova-pessoa": () => folhaNovaPessoa(),
  "abrir-pessoa": (b) => { const p = pessoas.find((x) => x.id === b.dataset.id); if (p && p.id !== D.eu.id) folhaPessoa(p); },
  "conectar-aparelho": (b) => ocupado(b, async () => {
    const t = await rpc("ab_pessoa_novo_link", { p_token: token, p_id: D.eu.id });
    mostrarLink("Convite para outro aparelho", D.eu.nome, t, "Abra este convite no outro celular ou computador. Este aparelho continua conectado.");
  }).catch(() => {}),
  instalar: async () => {
    if (pedidoInstalar) { pedidoInstalar.prompt(); const r = await pedidoInstalar.userChoice.catch(() => null); pedidoInstalar = null; if (r?.outcome === "accepted") avisar("App instalado"); desenhar(); return; }
    abrirFolha(`<h3>Instalar no celular</h3><ol class="passos">${noIphone
      ? `<li>No Safari, toque em <b>Compartilhar</b> (o quadrado com a seta para cima).</li><li>Toque em <b>Adicionar à Tela de Início</b>.</li><li>Abra o <b>Terê House's</b> pela tela de início e use <b>Ajustes › Outro aparelho</b> para gerar um convite e colar lá.</li>`
      : `<li>No Chrome, toque nos <b>três pontinhos</b> lá em cima.</li><li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li>`}</ol>`);
  },
  "esconder-instalar": () => { try { localStorage.setItem("temporada-sem-instalar", "1"); } catch { /* sem espaço */ } desenhar(); },
  "robo-instalar": () => folhaRoboInstalar(),
  calendario: () => folhaCalendario(),
  extrato: () => abrirExtrato(),
  "guardar-caixa": () => folhaCusto({ categoria: CAIXA }),
  codigo: () => folhaCodigo(),
  "custo-da-reserva": (b) => {
    const r = D.reservas.find((x) => x.id === b.dataset.id);
    document.querySelectorAll(".veu").forEach((v) => v.click()); // fecha a reserva e abre o custo já preenchido
    setTimeout(() => folhaCusto({ reserva_id: r.id, data: r.entrada < hoje() ? hoje() : r.entrada, ...(b.dataset.cat ? { categoria: b.dataset.cat } : {}) }), document.querySelector(".folha") ? 300 : 0);
  },
  "nova-vista": (b) => {
    let v = []; try { v = JSON.parse(localStorage.getItem("temporada-vistas")) || []; } catch { /* sem acesso */ }
    gravarLocal("temporada-vistas", JSON.stringify([...v, b.dataset.id].slice(-50)));
    desenhar();
  },
  "mostrar-convite": () => { $("#com-codigo").hidden = true; $("#com-convite").hidden = false; $("#colar").focus(); },
  "entrar-codigo": (b) => ocupado(b, async () => {
    const nome = $("#login-nome").value.trim(), codigo = $("#login-codigo").value.trim();
    if (!nome || !codigo) throw new Error("Digite seu nome e o código.");
    const r = await rpc("ab_entrar_codigo", { p_nome: nome, p_codigo: codigo });
    if (!r?.token) { $("#login-codigo").value = ""; throw new Error(r?.erro === "travado" ? "Muitas tentativas. Espere 15 minutos." : "Nome ou código errado."); }
    token = r.token; guardar(token); D = null; abaAtual = null; await mostrar();
  }).catch(() => {}),
  sair: async () => {
    if (!(await perguntar("Sair deste aparelho?", "Para entrar de novo, você vai precisar de um convite novo.", "Sair"))) return;
    token = null; D = null; guardar(null); guardarDados(); abaAtual = null;
    mestre = null; gravarLocal(GUARDADO_MESTRE, null); gravarLocal(GUARDADO_CONTAS, null);
    mostrar();
  },
  "trocar-conta": () => folhaTrocarConta(),
  tentar: () => mostrar(),
  iniciar: (b) => ocupado(b, async () => {
    const nome = $("#meu-nome").value.trim();
    if (!nome) throw new Error("Digite seu nome.");
    token = await rpc("ab_iniciar", { p_nome: nome }); guardar(token);
    await mostrar();
    abrirFolha(`<h3>Pronto, ${esc(nome.split(/\s+/)[0])}!</h3><p class="pequeno" style="font-size:15px;margin-top:-6px">Agora vá em <b>Ajustes › Convidar pessoa</b> para mandar o convite de quem administra junto e o do proprietário. Cada convite serve para uma pessoa só.</p>`);
  }).catch(() => {}),
  "entrar-colado": () => {
    const m = /entrar\/([^\s#?&]+)/.exec($("#colar").value);
    if (!m) return avisar("Cole o convite inteiro que você recebeu.");
    resgatar(decodeURIComponent(m[1]), true);
  },
};

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-acao]");
  if (!b || b.closest(".folha") && !/^(abrir-|custo-da-reserva)/.test(b.dataset.acao)) return;
  e.preventDefault();
  ACOES[b.dataset.acao]?.(b, e);
});
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[role=button][data-acao]")) { e.preventDefault(); e.target.click(); }
});
window.addEventListener("hashchange", mostrar);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && D) recarregar(); });
const observarAjustes = new MutationObserver(() => { if ($("#pessoas") && !$("#pessoas").dataset.ok) { $("#pessoas").dataset.ok = "1"; listarPessoas(); } });
observarAjustes.observe(app, { childList: true, subtree: false });

// Atualização sozinha: ao voltar para o app, ele pergunta se há versão nova; se houver, a versão nova assume
// e a página recarrega na hora (menos com uma janela aberta, para não perder o que está sendo digitado).
if ("serviceWorker" in navigator && location.protocol === "https:") {
  const jaTinhaVersao = !!navigator.serviceWorker.controller;
  let recarregar = false;
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;
      if (recarregar && !document.querySelector(".folha, .extrato")) location.reload();
      else reg.update().catch(() => {});
    });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!jaTinhaVersao) return; // primeira instalação: a página já é a mais nova
    if (document.querySelector(".folha, .extrato")) recarregar = true;
    else location.reload();
  });
}
mostrar();
