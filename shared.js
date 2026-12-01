<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
<meta name="theme-color" content="#7FC8E8" />
<meta name="description" content="Pompitas Admin · Panel de administración" />
<meta name="robots" content="noindex, nofollow" />
<title>Pompitas Admin</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet">

<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>

<style>
/* ============================================================
   POMPITAS ADMIN · DESIGN SYSTEM (compartido con tienda)
   ============================================================ */
:root {
  --c-celeste: #7FC8E8;
  --c-celeste-soft: #B8DDF0;
  --c-celeste-deep: #4FA8CF;
  --c-dorado: #B5895A;
  --c-dorado-soft: #D4B896;
  --c-dorado-deep: #8E6638;
  --c-lila: #C8B6E8;
  --c-lila-soft: #E5DDF2;
  --c-success: #4CAF50;
  --c-warn: #F59E0B;
  --c-error: #E74C3C;

  --bg-page: #FBF7F1;
  --bg-card: #FFFFFF;
  --bg-elevated: #FFFFFF;
  --bg-subtle: #F5EFE5;
  --bg-input: #FFFFFF;

  --text-strong: #2A2520;
  --text-base: #4A413A;
  --text-soft: #8A7F75;
  --text-mute: #B5ABA0;
  --text-on-celeste: #1A2C36;

  --border-soft: #EDE4D5;
  --border-base: #E0D4C0;
  --border-strong: #C9B89E;

  --shadow-sm: 0 1px 2px rgba(110,80,40,0.06), 0 1px 3px rgba(110,80,40,0.04);
  --shadow-md: 0 4px 12px rgba(110,80,40,0.08), 0 2px 4px rgba(110,80,40,0.04);
  --shadow-lg: 0 12px 32px rgba(110,80,40,0.12), 0 4px 12px rgba(110,80,40,0.06);

  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-pill: 999px;

  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Nunito', system-ui, -apple-system, sans-serif;

  --ease-soft: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-pop: cubic-bezier(0.34, 1.56, 0.64, 1);
}

[data-theme="dark"] {
  --bg-page: #1A1814;
  --bg-card: #25221C;
  --bg-elevated: #2D2922;
  --bg-subtle: #1F1C17;
  --bg-input: #2D2922;
  --text-strong: #F5EFE5;
  --text-base: #D9CFC1;
  --text-soft: #968B7E;
  --text-mute: #6E665B;
  --border-soft: #3A352C;
  --border-base: #4A4338;
  --border-strong: #5C5346;
  --c-celeste: #5FB0D6;
  --c-dorado: #C99D6E;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }

body {
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.5;
  background: var(--bg-page);
  color: var(--text-base);
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
}

/* ============================================================
   HEADER
   ============================================================ */
.app-header {
  position: sticky; top: 0; z-index: 50;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-soft);
  box-shadow: var(--shadow-sm);
}
.header-inner {
  max-width: 1200px; margin: 0 auto;
  padding: 12px 20px;
  display: flex; align-items: center; gap: 16px;
}
.brand {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; color: var(--text-strong);
}
.brand-logo {
  width: 36px; height: 36px;
  background: linear-gradient(135deg, var(--c-celeste-soft), var(--c-celeste));
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  box-shadow: var(--shadow-sm);
}
.brand-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  color: var(--c-dorado-deep);
  letter-spacing: -0.01em;
}
.brand-sub {
  font-size: 11px;
  color: var(--text-soft);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-top: -2px;
}
.header-actions { margin-left: auto; display: flex; gap: 8px; align-items: center; }
.icon-btn {
  width: 40px; height: 40px;
  border: 1px solid var(--border-soft);
  background: var(--bg-card);
  border-radius: var(--radius-pill);
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 18px;
  color: var(--text-base);
  transition: all 0.2s var(--ease-soft);
}
.icon-btn:hover { background: var(--bg-subtle); transform: translateY(-1px); }

/* ============================================================
   LAYOUT
   ============================================================ */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 20px 80px;
}
.section { margin-bottom: 32px; }
.section-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 24px;
  color: var(--text-strong);
  margin-bottom: 4px;
}
.section-sub {
  font-size: 14px;
  color: var(--text-soft);
  margin-bottom: 20px;
}

/* Tabs */
.tabs {
  display: flex; gap: 4px;
  background: var(--bg-subtle);
  padding: 4px;
  border-radius: var(--radius-pill);
  margin-bottom: 24px;
  overflow-x: auto;
  scrollbar-width: none;
}
.tabs::-webkit-scrollbar { display: none; }
.tab {
  padding: 10px 18px;
  border-radius: var(--radius-pill);
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 14px;
  color: var(--text-soft);
  white-space: nowrap;
  transition: all 0.2s var(--ease-soft);
}
.tab.active {
  background: var(--bg-card);
  color: var(--text-strong);
  box-shadow: var(--shadow-sm);
}
.tab-panel { display: none; }
.tab-panel.active { display: block; animation: fadeIn 0.3s var(--ease-soft); }
@keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }

/* Cards */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-lg);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}
.card + .card { margin-top: 16px; }
.card-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 18px;
  color: var(--text-strong);
  margin-bottom: 4px;
}
.card-sub {
  font-size: 13px;
  color: var(--text-soft);
  margin-bottom: 16px;
}
.row { display: flex; gap: 12px; flex-wrap: wrap; }
.row > * { flex: 1; min-width: 200px; }

/* Form */
label.field { display: block; margin-bottom: 14px; }
label.field > span {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-base);
  margin-bottom: 6px;
}
input[type=text], input[type=password], input[type=number], input[type=url], select, textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border-base);
  border-radius: var(--radius-md);
  background: var(--bg-input);
  color: var(--text-base);
  font-family: var(--font-body);
  font-size: 14px;
  transition: border-color 0.15s, box-shadow 0.15s;
}
input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: var(--c-celeste);
  box-shadow: 0 0 0 3px rgba(127,200,232,0.18);
}
textarea { min-height: 80px; resize: vertical; }

/* Botones */
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 18px;
  border-radius: var(--radius-pill);
  border: 1px solid transparent;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s var(--ease-soft);
  background: var(--bg-card);
  color: var(--text-base);
  border-color: var(--border-base);
}
.btn:hover { transform: translateY(-1px); box-shadow: var(--shadow-md); }
.btn:active { transform: none; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none !important; }
.btn-primary {
  background: var(--c-celeste);
  color: var(--text-on-celeste);
  border-color: transparent;
}
.btn-success { background: var(--c-success); color: white; border-color: transparent; }
.btn-warn   { background: var(--c-warn); color: white; border-color: transparent; }
.btn-danger { background: var(--c-error); color: white; border-color: transparent; }
.btn-dorado { background: var(--c-dorado); color: white; border-color: transparent; }
.btn-sm { padding: 6px 12px; font-size: 13px; }
.btn-block { width: 100%; justify-content: center; }

/* ============================================================
   DROP ZONE PDF
   ============================================================ */
.drop-zone {
  border: 2px dashed var(--border-strong);
  border-radius: var(--radius-lg);
  padding: 36px 20px;
  text-align: center;
  background: var(--bg-subtle);
  transition: all 0.25s var(--ease-soft);
  cursor: pointer;
}
.drop-zone:hover, .drop-zone.dragover {
  border-color: var(--c-celeste);
  background: rgba(127,200,232,0.08);
}
.drop-zone .icon { font-size: 42px; margin-bottom: 8px; }
.drop-zone .label {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 18px;
  color: var(--text-strong);
}
.drop-zone .hint {
  font-size: 13px; color: var(--text-soft); margin-top: 4px;
}
.progress {
  height: 4px;
  background: var(--bg-subtle);
  border-radius: 2px;
  overflow: hidden;
  margin-top: 12px;
  display: none;
}
.progress.active { display: block; }
.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--c-celeste), var(--c-celeste-deep));
  transition: width 0.3s;
}

/* ============================================================
   DASHBOARD STATS
   ============================================================ */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}
.stat {
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-md);
  padding: 14px 16px;
}
.stat-label {
  font-size: 12px; color: var(--text-soft);
  font-weight: 600; text-transform: uppercase;
  letter-spacing: 0.06em;
}
.stat-value {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 28px;
  color: var(--text-strong);
  margin-top: 4px;
  line-height: 1;
}
.stat-extra { font-size: 12px; color: var(--text-soft); margin-top: 2px; }

/* ============================================================
   TABLA DE PRODUCTOS / DIFF
   ============================================================ */
.product-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.product-table th, .product-table td {
  padding: 8px 10px;
  text-align: left;
  border-bottom: 1px solid var(--border-soft);
  vertical-align: middle;
}
.product-table th {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-soft);
  background: var(--bg-subtle);
  font-weight: 700;
}
.product-table tr:hover td { background: var(--bg-subtle); }
.product-table .num { text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; }
.product-table .pct { font-weight: 700; }
.product-table .pct.up { color: var(--c-error); }
.product-table .pct.down { color: var(--c-success); }
.product-table .pct.zero { color: var(--text-soft); }

/* Wrapping */
.table-wrap { overflow-x: auto; max-height: 480px; overflow-y: auto; border-radius: var(--radius-md); border: 1px solid var(--border-soft); }

/* Tag */
.tag {
  display: inline-block;
  padding: 2px 10px;
  border-radius: var(--radius-pill);
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.tag-panales { background: var(--c-celeste-soft); color: var(--text-on-celeste); }
.tag-higiene { background: var(--c-lila-soft); color: #4A2C6E; }
.tag-success { background: rgba(76,175,80,0.16); color: #2E7D32; }
.tag-warn    { background: rgba(245,158,11,0.16); color: #B45309; }
.tag-error   { background: rgba(231,76,60,0.16); color: #B83227; }
.tag-mute    { background: var(--bg-subtle); color: var(--text-soft); }

/* Connection status */
.conn-status {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: var(--bg-subtle);
}
.conn-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--text-mute); }
.conn-dot.ok { background: var(--c-success); box-shadow: 0 0 0 3px rgba(76,175,80,0.18); }
.conn-dot.error { background: var(--c-error); }

/* Modal */
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(20,15,10,0.6);
  display: none;
  align-items: center; justify-content: center;
  z-index: 100;
  animation: fadeIn 0.2s;
  padding: 20px;
}
.modal-overlay.active { display: flex; }
.modal {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  max-width: 720px; width: 100%;
  max-height: 90vh; overflow-y: auto;
  box-shadow: var(--shadow-lg);
  animation: modalIn 0.3s var(--ease-pop);
}
@keyframes modalIn { from { transform: scale(0.92); opacity: 0; } to { transform: none; opacity: 1; } }
.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-soft);
  display: flex; align-items: center;
}
.modal-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 20px;
  color: var(--text-strong);
  flex: 1;
}
.modal-body { padding: 20px 24px; }
.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border-soft);
  display: flex; justify-content: flex-end; gap: 10px;
  background: var(--bg-subtle);
  border-bottom-left-radius: var(--radius-xl);
  border-bottom-right-radius: var(--radius-xl);
}

/* Diff sections */
.diff-section { margin-top: 14px; }
.diff-section-title {
  font-weight: 700;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-soft);
  margin-bottom: 8px;
  display: flex; align-items: center; gap: 6px;
}
.diff-bullet {
  font-size: 13px;
  padding: 6px 10px;
  background: var(--bg-subtle);
  border-radius: var(--radius-sm);
  margin-bottom: 4px;
  display: flex; gap: 12px; justify-content: space-between;
}

/* Progress bar genérica */
.markup-row { display: flex; gap: 12px; align-items: end; }

/* Helpers */
.muted { color: var(--text-soft); }
.small { font-size: 12px; }
.flex { display: flex; }
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.mt-2 { margin-top: 8px; }
.mt-3 { margin-top: 12px; }
.mt-4 { margin-top: 16px; }
.mb-2 { margin-bottom: 8px; }
.text-right { text-align: right; }
.text-center { text-align: center; }

/* Imagen preview en lista de productos */
.thumb {
  width: 36px; height: 36px;
  border-radius: var(--radius-sm);
  background: var(--bg-subtle);
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  border: 1px solid var(--border-soft);
}
.thumb img { width: 100%; height: 100%; object-fit: cover; }
.thumb.empty::after { content: '📦'; font-size: 16px; opacity: 0.5; }

/* Search */
.search-wrap { position: relative; }
.search-wrap input { padding-left: 40px; }
.search-wrap::before {
  content: '🔍';
  position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
  font-size: 14px; opacity: 0.5;
}

/* Días checkbox */
.dow-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}
.dow-chip {
  padding: 8px 4px;
  text-align: center;
  border: 1px solid var(--border-base);
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  background: var(--bg-card);
  color: var(--text-base);
  user-select: none;
}
.dow-chip.active {
  background: var(--c-celeste);
  color: var(--text-on-celeste);
  border-color: var(--c-celeste);
}

/* Image preview pequeño */
.banner-preview {
  margin-top: 12px;
  padding: 12px;
  border: 1px dashed var(--border-base);
  border-radius: var(--radius-md);
  background: var(--bg-subtle);
}
.banner-preview img {
  max-width: 100%; max-height: 140px;
  border-radius: var(--radius-sm);
  display: block; margin: 0 auto;
}
</style>
</head>
<body data-theme="light">

<header class="app-header">
  <div class="header-inner">
    <a class="brand" href="#">
      <span class="brand-logo" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
          <path d="M16 4 C 9 4 5 9 5 16 C 5 23 9 28 16 28 C 23 28 27 23 27 16 C 27 9 23 4 16 4 Z"
            fill="#FBF7F1" stroke="#4FA8CF" stroke-width="2"/>
          <circle cx="16" cy="14" r="3" fill="#C8B6E8"/>
          <path d="M11 19 Q16 22 21 19" stroke="#B5895A" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        </svg>
      </span>
      <span>
        <div class="brand-name">Pompitas</div>
        <div class="brand-sub">Admin · v2</div>
      </span>
    </a>
    <div class="header-actions">
      <span id="connStatus" class="conn-status" title="Estado de conexión con Sheets">
        <span class="conn-dot"></span>
        <span class="conn-label">Sin conexión</span>
      </span>
      <button class="icon-btn" id="themeToggle" title="Cambiar tema" aria-label="Cambiar tema">🌗</button>
    </div>
  </div>
</header>

<main class="container">

  <div class="tabs" role="tablist">
    <button class="tab active" data-tab="dashboard">📊 Dashboard</button>
    <button class="tab" data-tab="importar">📥 Importar PDF</button>
    <button class="tab" data-tab="productos">📦 Productos</button>
    <button class="tab" data-tab="banner">📣 Banner DNI</button>
    <button class="tab" data-tab="comercial">🏪 Datos comerciales</button>
    <button class="tab" data-tab="config">⚙️ Configuración</button>
  </div>

  <!-- ============================================================ -->
  <!-- TAB: DASHBOARD                                                -->
  <!-- ============================================================ -->
  <section class="tab-panel active" id="panel-dashboard">
    <h2 class="section-title">Dashboard</h2>
    <p class="section-sub">Resumen del catálogo publicado en este momento</p>

    <div class="stats-grid mb-2">
      <div class="stat"><div class="stat-label">Publicados</div><div class="stat-value" id="kpi-published">—</div><div class="stat-extra">con precio asignado</div></div>
      <div class="stat"><div class="stat-label">Sin precio</div><div class="stat-value" id="kpi-noprice">—</div><div class="stat-extra">no se muestran a clientes</div></div>
      <div class="stat"><div class="stat-label">Sin imagen</div><div class="stat-value" id="kpi-noimage">—</div><div class="stat-extra">muestran placeholder</div></div>
      <div class="stat"><div class="stat-label">Marcas</div><div class="stat-value" id="kpi-brands">—</div><div class="stat-extra">en catálogo</div></div>
    </div>

    <div class="card">
      <div class="card-title">Margen ponderado por categoría</div>
      <div class="card-sub">Margen promedio real basado en costos y precios actuales del Sheet</div>
      <div id="marginsDisplay">
        <p class="muted">Cargando…</p>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Última actualización</div>
      <div id="lastUpdateInfo" class="muted">—</div>
    </div>

    <div class="card">
      <div class="card-title">Atajos</div>
      <div class="row">
        <button class="btn btn-primary" data-go-tab="importar">📥 Importar PDF nuevo</button>
        <button class="btn" data-go-tab="productos">📦 Ver/editar productos</button>
        <button class="btn" data-go-tab="banner">📣 Editar banner DNI</button>
        <button class="btn" id="btnRefresh">🔄 Refrescar datos</button>
      </div>
    </div>

    <div class="card" style="border-left: 4px solid #00A859;">
      <div class="card-title">🔄 Forzar actualización en la tienda</div>
      <div class="card-sub">
        Si editaste algo directamente en el Google Sheet (precios, banner, etc.) y querés que los
        clientes vean los cambios <strong>inmediatamente</strong> sin esperar, tocá este botón.
        <br>
        <span class="muted">Los cambios hechos desde este admin se aplican solos, no necesitás tocarlo.</span>
      </div>
      <div class="row mt-2">
        <button class="btn btn-success" id="btnBumpVersion" style="font-size: 15px; padding: 12px 20px;">
          🔄 Forzar actualización ahora
        </button>
        <div id="bumpVersionStatus" class="muted" style="align-self: center;"></div>
      </div>
    </div>

    <div class="card" style="border-left: 4px solid #E8A33D;">
      <div class="card-title">🏷️ Promo de diciembre</div>
      <div class="card-sub">
        Baja el precio de los <strong>pañales</strong> según la ganancia de cada producto y muestra el precio anterior tachado.
        Los precios del Sheet <strong>no se tocan</strong>: al apagarla vuelven los normales al instante.
        <br>
        <span class="muted">Bebé: ganancia $3.000–5.999 baja $1.000 · $6.000–8.999 baja $2.000 · $9.000–11.999 baja $3.000 · $12.000–14.999 baja $3.500 · $15.000 o más baja $4.000. Adultos: solo si la ganancia supera $8.000 (misma tabla).</span>
      </div>
      <div class="row mt-2">
        <button class="btn btn-success" id="btnPromo" style="font-size: 15px; padding: 12px 20px;">🏷️ Promo</button>
        <div id="promoStatus" class="muted" style="align-self: center;"></div>
      </div>
    </div>
  </section>

  <!-- ============================================================ -->
  <!-- TAB: IMPORTAR PDF                                             -->
  <!-- ============================================================ -->
  <section class="tab-panel" id="panel-importar">
    <h2 class="section-title">Importar lista del proveedor</h2>
    <p class="section-sub">Arrastrá el PDF mensual del proveedor para extraer y publicar los precios</p>

    <div class="card">
      <div class="drop-zone" id="dropZone">
        <input type="file" id="fileInput" accept=".pdf" hidden>
        <div class="icon">📄</div>
        <div class="label">Arrastrá tu PDF aquí o tocá para elegir</div>
        <div class="hint">Soporta listas mayoristas con formato AR ($) y US</div>
        <div class="progress" id="progress"><div class="progress-bar" id="progressBar" style="width:0"></div></div>
      </div>

      <div class="row mt-3">
        <label class="field">
          <span>Markup pañales (%)</span>
          <input type="number" id="markupPanales" min="0" max="200" step="1" value="25">
        </label>
        <label class="field">
          <span>Markup higiene (%)</span>
          <input type="number" id="markupHigiene" min="0" max="200" step="1" value="45">
        </label>
      </div>

      <div id="importResult" style="display:none; margin-top:16px"></div>
    </div>

    <!-- Card de simulador (post-parseo) -->
    <div class="card" id="simulatorCard" style="display:none">
      <div class="card-title">📈 Simulador de impacto</div>
      <div class="card-sub">Antes de publicar, revisá cómo cambian tus precios vs el catálogo actual</div>
      <div id="simulatorContent"></div>
    </div>

    <!-- Preview productos -->
    <div class="card" id="previewCard" style="display:none">
      <div class="card-title">🔎 Vista previa de productos detectados</div>
      <div class="card-sub">Productos extraídos del PDF con desglose de talles aplicado</div>

      <div class="search-wrap mb-2">
        <input type="text" id="previewSearch" placeholder="Buscar producto…">
      </div>

      <div class="table-wrap">
        <table class="product-table">
          <thead>
            <tr>
              <th>Producto</th><th>Marca</th><th>Talle</th><th>Cat.</th>
              <th class="num">Costo</th><th class="num">Precio</th>
            </tr>
          </thead>
          <tbody id="previewTbody"></tbody>
        </table>
      </div>

      <div class="row mt-3">
        <button class="btn btn-success" id="btnPublish" disabled>✅ Publicar al Sheet</button>
        <button class="btn" id="btnCancelPreview">Cancelar</button>
      </div>
    </div>
  </section>

  <!-- ============================================================ -->
  <!-- TAB: PRODUCTOS (gestión)                                       -->
  <!-- ============================================================ -->
  <section class="tab-panel" id="panel-productos">
    <h2 class="section-title">Productos</h2>
    <p class="section-sub">Editá imágenes, ajustá precios manuales y revisá el catálogo publicado</p>

    <div class="card">
      <div class="row mb-2">
        <div class="search-wrap" style="flex:2; min-width:240px">
          <input type="text" id="productSearch" placeholder="Buscar por nombre, marca, talle…">
        </div>
        <select id="filterBrand"><option value="">Todas las marcas</option></select>
        <select id="filterCategory">
          <option value="">Todas las categorías</option>
          <option value="PAÑALES">Pañales</option>
          <option value="HIGIENE">Higiene</option>
        </select>
        <select id="filterImage">
          <option value="">Imagen: todos</option>
          <option value="with">Con imagen</option>
          <option value="without">Sin imagen</option>
        </select>
      </div>

      <div class="muted small mb-2" id="productCount">—</div>

      <div class="table-wrap" style="max-height:600px">
        <table class="product-table">
          <thead>
            <tr>
              <th></th>
              <th>Producto</th>
              <th>Marca</th>
              <th>Talle</th>
              <th>Cat.</th>
              <th class="num">Costo</th>
              <th class="num">Precio</th>
              <th></th>
            </tr>
          </thead>
          <tbody id="productsTbody"></tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- ============================================================ -->
  <!-- TAB: BANNER DNI                                               -->
  <!-- ============================================================ -->
  <section class="tab-panel" id="panel-banner">
    <h2 class="section-title">Banner Cuenta DNI</h2>
    <p class="section-sub">Configurá la promoción que aparece en el encabezado de la tienda</p>

    <div class="card">
      <label class="field">
        <span>¿Está activa la promoción?</span>
        <select id="bannerActivo">
          <option value="FALSE">No (oculto)</option>
          <option value="TRUE">Sí (visible)</option>
        </select>
      </label>

      <label class="field">
        <span>Título principal</span>
        <input type="text" id="bannerTitulo" placeholder="Ej: Promo Cuenta DNI">
      </label>

      <label class="field">
        <span>Subtítulo / texto secundario</span>
        <input type="text" id="bannerSubtitulo" placeholder="Ej: Reintegro del 35% pagando con Cuenta DNI">
      </label>

      <label class="field">
        <span>URL de la imagen del banner</span>
        <input type="url" id="bannerImagenUrl" placeholder="https://i.imgur.com/...">
        <div class="banner-preview" id="bannerPreview" style="display:none">
          <img id="bannerPreviewImg" src="" alt="Vista previa">
        </div>
        <small class="muted">Recomendado: subila a Imgur (gratis) y pegá la URL directa que termina en .jpg/.png</small>
      </label>

      <div class="field">
        <span>Días en que aplica la promoción</span>
        <div class="dow-grid" id="dowGrid">
          <div class="dow-chip" data-dow="lun">Lun</div>
          <div class="dow-chip" data-dow="mar">Mar</div>
          <div class="dow-chip" data-dow="mie">Mié</div>
          <div class="dow-chip" data-dow="jue">Jue</div>
          <div class="dow-chip" data-dow="vie">Vie</div>
          <div class="dow-chip" data-dow="sab">Sáb</div>
          <div class="dow-chip" data-dow="dom">Dom</div>
        </div>
      </div>

      <label class="field">
        <span>Link al tocar el banner (opcional)</span>
        <input type="url" id="bannerUrlDestino" placeholder="https://...">
      </label>

      <button class="btn btn-primary btn-block" id="saveBannerBtn">💾 Guardar configuración del banner</button>
    </div>
  </section>

  <!-- ============================================================ -->
  <!-- TAB: COMERCIAL                                                -->
  <!-- ============================================================ -->
  <section class="tab-panel" id="panel-comercial">
    <h2 class="section-title">Datos comerciales</h2>
    <p class="section-sub">Información que se muestra en la tienda (footer y página de pedido)</p>

    <div class="card">
      <label class="field">
        <span>Número de WhatsApp (formato internacional sin +)</span>
        <input type="text" id="cfgWhatsappNumero" placeholder="5491167874414">
        <small class="muted">Ejemplo: 5491167874414 (54 = AR, 9 = celular, 11 = código de área, 67874414 = número)</small>
      </label>

      <label class="field">
        <span>Mensaje pre-cargado del botón "Pedir directo por WhatsApp"</span>
        <input type="text" id="cfgWhatsappMensaje" placeholder="Hola Pompitas, quería hacer un pedido.">
      </label>

      <label class="field">
        <span>Zona principal de envío</span>
        <input type="text" id="cfgZonaPrincipal" placeholder="Haedo y alrededores">
      </label>

      <label class="field">
        <span>Texto sobre zonas extendidas</span>
        <input type="text" id="cfgZonasExtendidas" placeholder="Consultar por WhatsApp">
      </label>

      <label class="field">
        <span>Costo de envío</span>
        <input type="text" id="cfgEnvioDescripcion" placeholder="Coordinamos costo por WhatsApp">
      </label>

      <label class="field">
        <span>Formas de pago aceptadas</span>
        <input type="text" id="cfgFormasPago" placeholder="Efectivo, Transferencia, Mercado Pago, Cuenta DNI">
      </label>

      <label class="field">
        <span>Horario de atención</span>
        <input type="text" id="cfgHorarioAtencion" placeholder="Lunes a sábado de 9 a 20 hs">
      </label>

      <button class="btn btn-primary btn-block" id="saveComercialBtn">💾 Guardar datos comerciales</button>
    </div>
  </section>

  <!-- ============================================================ -->
  <!-- TAB: CONFIGURACIÓN TÉCNICA                                    -->
  <!-- ============================================================ -->
  <section class="tab-panel" id="panel-config">
    <h2 class="section-title">Configuración técnica</h2>
    <p class="section-sub">Conexión con Google Sheets vía Apps Script</p>

    <div class="card">
      <label class="field">
        <span>URL del Apps Script (termina en /exec)</span>
        <input type="url" id="sheetsUrl" placeholder="https://script.google.com/macros/s/.../exec">
      </label>
      <label class="field">
        <span>Token secreto</span>
        <input type="password" id="sheetsToken" placeholder="(el token que pusiste en el Apps Script)">
      </label>

      <div class="row">
        <button class="btn btn-primary" id="testConnBtn">🧪 Probar conexión</button>
        <button class="btn btn-success" id="saveConnBtn">💾 Guardar y sincronizar</button>
      </div>

      <div id="connResult" class="mt-3"></div>
    </div>

    <div class="card">
      <div class="card-title">Importar / exportar</div>
      <div class="row">
        <button class="btn" id="exportJsonBtn">⬇️ Exportar JSON</button>
        <button class="btn" id="exportCsvBtn">⬇️ Exportar CSV</button>
        <button class="btn btn-danger" id="resetLocalBtn">🗑️ Borrar caché local</button>
      </div>
      <small class="muted mt-2 d-block">El caché local guarda los productos y configuración en este navegador. Borrarlo no afecta al Sheet.</small>
    </div>
  </section>

</main>

<!-- ============================================================ -->
<!-- MODAL: editar producto (imagen)                                -->
<!-- ============================================================ -->
<div class="modal-overlay" id="editProductModal">
  <div class="modal">
    <div class="modal-header"><div class="modal-title">Editar producto</div></div>
    <div class="modal-body">
      <div class="muted small mb-2" id="editProductMeta"></div>

      <label class="field">
        <span>URL de la imagen</span>
        <input type="url" id="editImageUrl" placeholder="https://i.imgur.com/...">
        <small class="muted">Pegá la URL directa de la imagen (Imgur recomendado)</small>
      </label>

      <div class="banner-preview" id="editImagePreview" style="display:none">
        <img id="editImagePreviewImg" alt="Preview">
      </div>

      <label class="field">
        <span>Precio consumidor (manual override)</span>
        <input type="number" id="editPrice" min="0" step="10" placeholder="0">
        <small class="muted">Si lo dejás vacío y este producto vino del PDF, se recalcula con el markup. Si está vacío y no tiene costo (sin stock), no se publica.</small>
      </label>
    </div>
    <div class="modal-footer">
      <button class="btn" id="cancelEditBtn">Cancelar</button>
      <button class="btn btn-primary" id="saveEditBtn">💾 Guardar</button>
    </div>
  </div>
</div>

<!-- ============================================================ -->
<!-- MODAL: confirmar publicación                                   -->
<!-- ============================================================ -->
<div class="modal-overlay" id="publishModal">
  <div class="modal">
    <div class="modal-header"><div class="modal-title">Confirmar publicación</div></div>
    <div class="modal-body" id="publishModalBody"></div>
    <div class="modal-footer">
      <button class="btn" id="cancelPublishBtn">Cancelar</button>
      <button class="btn btn-success" id="confirmPublishBtn">✅ Confirmar y publicar</button>
    </div>
  </div>
</div>

<!-- shared.js -->
<script src="shared.js"></script>

<script>
/* ============================================================
   POMPITAS ADMIN · APP
   ============================================================ */
(function () {
  'use strict';

  const P = window.Pompitas;
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  // ---------- Estado ----------
  const state = {
    products: [],         // catálogo actual (lo que está en Sheet)
    config: {},           // config del CONFIG sheet
    parsed: null,         // resultado del último parseo de PDF (productos + diff)
    editingProduct: null  // producto en modal de edición
  };

  // ---------- Inicialización ----------
  function init() {
    initTheme();
    initTabs();
    bindEvents();
    loadConfig();
    loadFromCacheOrServer();
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  function initTheme() {
    const saved = localStorage.getItem(P.config.STORAGE_KEYS.THEME);
    if (saved) document.body.dataset.theme = saved;
    $('#themeToggle').onclick = () => {
      const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
      document.body.dataset.theme = next;
      localStorage.setItem(P.config.STORAGE_KEYS.THEME, next);
    };
  }

  function initTabs() {
    $$('.tab').forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });
    $$('[data-go-tab]').forEach(b => b.onclick = () => switchTab(b.dataset.goTab));
  }

  function switchTab(name) {
    $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));

    // Lazy-fill al entrar a productos
    if (name === 'productos') renderProductsTable();
  }

  // ============================================================
  // CONFIG / CONEXIÓN
  // ============================================================
  function loadConfig() {
    $('#sheetsUrl').value = localStorage.getItem(P.config.STORAGE_KEYS.SHEETS_URL) || '';
    $('#sheetsToken').value = localStorage.getItem(P.config.STORAGE_KEYS.SHEETS_TOKEN) || '';
    const m = JSON.parse(localStorage.getItem(P.config.STORAGE_KEYS.MARKUPS) || 'null') || P.config.DEFAULT_MARKUPS;
    $('#markupPanales').value = m.markupPanales;
    $('#markupHigiene').value = m.markupHigiene;
  }

  function getCreds() {
    return {
      url: $('#sheetsUrl').value.trim(),
      token: $('#sheetsToken').value.trim()
    };
  }

  function setConnStatus(state, label) {
    const dot = $('#connStatus .conn-dot');
    const lbl = $('#connStatus .conn-label');
    dot.className = 'conn-dot ' + (state || '');
    lbl.textContent = label;
  }

  async function testConnection() {
    const { url, token } = getCreds();
    if (!url || !token) {
      P.utils.toast('Faltan URL o token', 'warn');
      return false;
    }
    try {
      setConnStatus('', 'Probando…');
      const res = await P.api.ping(url, token);
      setConnStatus('ok', 'Conectado · ' + res.count + ' productos');
      $('#connResult').innerHTML = '<div class="tag tag-success">✓ Conexión exitosa · ' + res.count + ' productos · v' + res.version + '</div>';
      P.utils.toast('Conectado correctamente', 'success');
      return true;
    } catch (e) {
      setConnStatus('error', 'Error');
      $('#connResult').innerHTML = '<div class="tag tag-error">✗ ' + e.message + '</div>';
      P.utils.toast('Error: ' + e.message, 'error');
      return false;
    }
  }

  async function saveAndSync() {
    const { url, token } = getCreds();
    if (!url || !token) { P.utils.toast('Faltan URL o token', 'warn'); return; }
    localStorage.setItem(P.config.STORAGE_KEYS.SHEETS_URL, url);
    localStorage.setItem(P.config.STORAGE_KEYS.SHEETS_TOKEN, token);

    const ok = await testConnection();
    if (!ok) return;

    await syncFromServer(true);
    await loadConfigFromServer();
  }

  async function syncFromServer(showToast) {
    const { url, token } = getCreds();
    if (!url || !token) return;
    try {
      const res = await P.api.getProducts(url, token);
      state.products = res.products || [];
      localStorage.setItem(P.config.STORAGE_KEYS.LAST_PRODUCTS, JSON.stringify(state.products));
      localStorage.setItem(P.config.STORAGE_KEYS.LAST_SYNC, Date.now().toString());
      renderDashboard();
      renderProductsTable();
      if (showToast) P.utils.toast('Sincronizado: ' + state.products.length + ' productos', 'success');
    } catch (e) {
      P.utils.toast('Error al sincronizar: ' + e.message, 'error');
    }
  }

  /**
   * Fuerza la actualización del catálogo en la tienda incrementando la versión.
   * Útil cuando se editan datos directamente en el Google Sheet.
   * NOTA: Solo incrementa la versión en el backend. No re-lee config para evitar
   * pisar lo que el usuario tenga abierto en formularios.
   */
  async function forceCatalogRefresh() {
    const { url, token } = getCreds();
    if (!url || !token) {
      P.utils.toast('Primero configurá la conexión', 'error');
      return;
    }
    const btn = $('#btnBumpVersion');
    const status = $('#bumpVersionStatus');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ Actualizando...';
    status.textContent = '';
    try {
      const res = await P.api.bumpVersion(url, token);
      if (res.ok) {
        P.utils.toast('✓ Catálogo refrescado. Los clientes verán los cambios al recargar la tienda.', 'success');
        status.textContent = 'Última actualización forzada: versión ' + res.version + ' · ' + new Date().toLocaleTimeString('es-AR');
      } else {
        P.utils.toast('Error: ' + (res.error || 'desconocido'), 'error');
      }
    } catch (e) {
      P.utils.toast('Error: ' + e.message, 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  function promoIsOn() {
    return String((state.config || {}).promo_activa || '').toUpperCase() === 'TRUE';
  }
  function renderPromoButton() {
    const btn = $('#btnPromo'), st = $('#promoStatus');
    if (!btn) return;
    const on = promoIsOn();
    btn.textContent = on ? '⏸️ Apagar promo (volver a precios normales)' : '🏷️ Activar promo de diciembre';
    btn.className = 'btn ' + (on ? 'btn-danger' : 'btn-success');
    st.textContent = on ? '✅ La promo está ACTIVA en la tienda' : 'La promo está apagada';
  }
  async function togglePromo() {
    const { url, token } = getCreds();
    if (!url || !token) { P.utils.toast('Primero configurá la conexión', 'error'); return; }
    const btn = $('#btnPromo');
    const next = !promoIsOn();
    btn.disabled = true; btn.textContent = '⏳ Aplicando...';
    try {
      const res = await P.api.setConfig(url, token, { promo_activa: next ? 'TRUE' : 'FALSE' });
      if (res.ok) {
        state.config = Object.assign({}, state.config, { promo_activa: next ? 'TRUE' : 'FALSE' });
        P.utils.toast(next ? '✓ Promo activada: los clientes ya ven los precios rebajados' : '✓ Promo apagada: precios normales', 'success');
      } else {
        P.utils.toast('Error: ' + (res.error || 'desconocido'), 'error');
      }
    } catch (e) {
      P.utils.toast('Error: ' + e.message, 'error');
    } finally {
      btn.disabled = false;
      renderPromoButton();
    }
  }

  async function loadConfigFromServer() {
    const { url, token } = getCreds();
    if (!url || !token) return;
    try {
      const res = await P.api.getConfig(url, token);
      state.config = res.config || {};
      localStorage.setItem(P.config.STORAGE_KEYS.LAST_CONFIG, JSON.stringify(state.config));
      renderBannerForm();
      renderComercialForm();
      renderPromoButton();
    } catch (e) {
      console.warn('No se pudo cargar config:', e.message);
    }
  }

  function loadFromCacheOrServer() {
    // Caché local
    try {
      const cached = JSON.parse(localStorage.getItem(P.config.STORAGE_KEYS.LAST_PRODUCTS) || 'null');
      if (cached && Array.isArray(cached)) state.products = cached;
      const cfg = JSON.parse(localStorage.getItem(P.config.STORAGE_KEYS.LAST_CONFIG) || 'null');
      if (cfg) state.config = cfg;
    } catch (e) {}

    renderDashboard();
    renderBannerForm();
    renderComercialForm();

    // Si hay credenciales, sincronizar en background
    const { url, token } = getCreds();
    if (url && token) {
      testConnection().then(ok => {
        if (ok) { syncFromServer(false); loadConfigFromServer(); }
      });
    }
  }

  // ============================================================
  // DASHBOARD
  // ============================================================
  function renderDashboard() {
    const ps = state.products;
    const published = ps.filter(p => p.priceConsumer && p.priceConsumer > 0);
    const noPrice = ps.filter(p => !p.priceConsumer);
    const noImage = ps.filter(p => p.priceConsumer && !p.imageUrl);
    const brands = new Set(ps.map(p => p.brand).filter(Boolean));

    $('#kpi-published').textContent = published.length;
    $('#kpi-noprice').textContent = noPrice.length;
    $('#kpi-noimage').textContent = noImage.length;
    $('#kpi-brands').textContent = brands.size;

    // Margen ponderado por categoría
    const byCat = {};
    for (const p of published) {
      if (!p.cost || !p.priceConsumer) continue;
      const c = p.category || 'PAÑALES';
      if (!byCat[c]) byCat[c] = { totalCost: 0, totalPrice: 0, count: 0 };
      byCat[c].totalCost += p.cost;
      byCat[c].totalPrice += p.priceConsumer;
      byCat[c].count++;
    }
    let html = '';
    Object.keys(byCat).forEach(c => {
      const d = byCat[c];
      const margin = ((d.totalPrice - d.totalCost) / d.totalCost) * 100;
      const tagClass = c === 'HIGIENE' ? 'tag-higiene' : 'tag-panales';
      html += `
        <div class="diff-bullet">
          <span><span class="tag ${tagClass}">${c}</span> · ${d.count} productos</span>
          <span><strong>${P.format.pct(margin)}</strong> · costo total ${P.format.money(d.totalCost)} → precio total ${P.format.money(d.totalPrice)}</span>
        </div>`;
    });
    if (!html) html = '<p class="muted">Sin productos publicados.</p>';
    $('#marginsDisplay').innerHTML = html;

    const lastSync = localStorage.getItem(P.config.STORAGE_KEYS.LAST_SYNC);
    $('#lastUpdateInfo').textContent = lastSync
      ? 'Última sincronización: ' + P.format.dateTime(Number(lastSync))
      : 'Sin sincronizar todavía';
  }

  // ============================================================
  // IMPORTAR PDF
  // ============================================================
  function bindDropZone() {
    const dz = $('#dropZone');
    const fi = $('#fileInput');
    dz.onclick = () => fi.click();
    fi.onchange = e => { if (e.target.files[0]) handlePdfFile(e.target.files[0]); };
    dz.ondragover = e => { e.preventDefault(); dz.classList.add('dragover'); };
    dz.ondragleave = () => dz.classList.remove('dragover');
    dz.ondrop = e => {
      e.preventDefault(); dz.classList.remove('dragover');
      if (e.dataTransfer.files[0]) handlePdfFile(e.dataTransfer.files[0]);
    };
  }

  async function handlePdfFile(file) {
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      P.utils.toast('El archivo debe ser PDF', 'error'); return;
    }
    const markups = {
      markupPanales: parseFloat($('#markupPanales').value) || 25,
      markupHigiene: parseFloat($('#markupHigiene').value) || 45
    };
    localStorage.setItem(P.config.STORAGE_KEYS.MARKUPS, JSON.stringify(markups));

    $('#progress').classList.add('active');
    $('#progressBar').style.width = '0%';
    $('#importResult').style.display = 'none';
    $('#previewCard').style.display = 'none';
    $('#simulatorCard').style.display = 'none';

    try {
      const lines = await P.parser.extractPdfLines(file, pct => {
        $('#progressBar').style.width = (pct * 100) + '%';
      });
      $('#progressBar').style.width = '70%';
      const products = P.parser.parseProductsFromLines(lines, markups);
      $('#progressBar').style.width = '100%';

      state.parsed = { products, markups };

      // Diff vs catálogo actual
      const diff = P.parser.diffProducts(state.products, products);
      state.parsed.diff = diff;

      $('#importResult').style.display = 'block';
      $('#importResult').innerHTML = `
        <div class="tag tag-success">✓ ${products.length} productos detectados (${products.filter(p => p.priceConsumer).length} publicables)</div>
      `;

      renderSimulator(diff, products);
      renderPreview(products);
      $('#btnPublish').disabled = false;

      setTimeout(() => $('#progress').classList.remove('active'), 600);
    } catch (e) {
      $('#progress').classList.remove('active');
      $('#importResult').style.display = 'block';
      $('#importResult').innerHTML = '<div class="tag tag-error">✗ Error: ' + e.message + '</div>';
      P.utils.toast('Error al procesar PDF: ' + e.message, 'error');
    }
  }

  function renderSimulator(diff, products) {
    const card = $('#simulatorCard');
    card.style.display = 'block';

    const s = diff.summary;

    // Aumento promedio ponderado
    let totalUpPct = 0, weightUp = 0;
    diff.priceUp.forEach(r => { totalUpPct += r.pct; weightUp++; });
    const avgUp = weightUp ? (totalUpPct / weightUp) : 0;

    let totalDownPct = 0, weightDown = 0;
    diff.priceDown.forEach(r => { totalDownPct += r.pct; weightDown++; });
    const avgDown = weightDown ? (totalDownPct / weightDown) : 0;

    // Margen estimado nuevo vs actual
    const newPublished = products.filter(p => p.priceConsumer && p.cost);
    let newCostTotal = 0, newPriceTotal = 0;
    newPublished.forEach(p => { newCostTotal += p.cost; newPriceTotal += p.priceConsumer; });
    const newMargin = newCostTotal ? ((newPriceTotal - newCostTotal) / newCostTotal) * 100 : 0;

    const oldPublished = state.products.filter(p => p.priceConsumer && p.cost);
    let oldCostTotal = 0, oldPriceTotal = 0;
    oldPublished.forEach(p => { oldCostTotal += p.cost; oldPriceTotal += p.priceConsumer; });
    const oldMargin = oldCostTotal ? ((oldPriceTotal - oldCostTotal) / oldCostTotal) * 100 : 0;

    let html = `
      <div class="stats-grid mb-2">
        <div class="stat"><div class="stat-label">Total nuevo</div><div class="stat-value">${s.total}</div></div>
        <div class="stat"><div class="stat-label">Nuevos</div><div class="stat-value" style="color:var(--c-success)">${s.added}</div></div>
        <div class="stat"><div class="stat-label">Eliminados</div><div class="stat-value" style="color:var(--c-error)">${s.removed}</div></div>
        <div class="stat"><div class="stat-label">Aumentos</div><div class="stat-value" style="color:var(--c-error)">${s.priceUp}</div><div class="stat-extra">prom. +${P.format.pct(avgUp)}</div></div>
        <div class="stat"><div class="stat-label">Bajas</div><div class="stat-value" style="color:var(--c-success)">${s.priceDown}</div><div class="stat-extra">prom. ${P.format.pct(avgDown)}</div></div>
        <div class="stat"><div class="stat-label">Sin precio</div><div class="stat-value">${s.noStock}</div></div>
      </div>

      <div class="card" style="background:var(--bg-subtle); margin-top:12px">
        <div class="card-title">📊 Margen ponderado proyectado</div>
        <div class="diff-bullet">
          <span>Antes</span><strong>${P.format.pct(oldMargin)}</strong>
        </div>
        <div class="diff-bullet">
          <span>Después</span><strong style="color: ${newMargin >= oldMargin ? 'var(--c-success)' : 'var(--c-error)'}">${P.format.pct(newMargin)} (${(newMargin-oldMargin >= 0 ? '+' : '')}${P.format.pct(newMargin-oldMargin)})</strong>
        </div>
      </div>
    `;

    // Top 10 aumentos
    if (diff.priceUp.length > 0) {
      const top = diff.priceUp.slice().sort((a, b) => b.pct - a.pct).slice(0, 10);
      html += `<div class="diff-section">
        <div class="diff-section-title">📈 Top aumentos</div>`;
      top.forEach(r => {
        html += `<div class="diff-bullet">
          <span>${r.name} ${r.size ? '['+r.size+']' : ''}</span>
          <span><strong class="pct up">+${P.format.pct(r.pct)}</strong> · ${P.format.money(r.oldCost)} → ${P.format.money(r.newCost)}</span>
        </div>`;
      });
      html += `</div>`;
    }

    // Top bajas
    if (diff.priceDown.length > 0) {
      const top = diff.priceDown.slice().sort((a, b) => a.pct - b.pct).slice(0, 5);
      html += `<div class="diff-section">
        <div class="diff-section-title">📉 Bajas</div>`;
      top.forEach(r => {
        html += `<div class="diff-bullet">
          <span>${r.name} ${r.size ? '['+r.size+']' : ''}</span>
          <span><strong class="pct down">${P.format.pct(r.pct)}</strong> · ${P.format.money(r.oldCost)} → ${P.format.money(r.newCost)}</span>
        </div>`;
      });
      html += `</div>`;
    }

    if (diff.added.length > 0) {
      html += `<div class="diff-section"><div class="diff-section-title">✨ Productos nuevos (${diff.added.length})</div>`;
      diff.added.slice(0, 10).forEach(p => {
        html += `<div class="diff-bullet">
          <span>${p.name} ${p.size ? '['+p.size+']' : ''}</span>
          <span>${P.format.money(p.priceConsumer)}</span>
        </div>`;
      });
      if (diff.added.length > 10) html += `<div class="muted small">… y ${diff.added.length - 10} más</div>`;
      html += `</div>`;
    }

    if (diff.removed.length > 0) {
      html += `<div class="diff-section"><div class="diff-section-title">🗑 Eliminados (${diff.removed.length})</div>`;
      diff.removed.slice(0, 10).forEach(p => {
        html += `<div class="diff-bullet">
          <span>${p.name} ${p.size ? '['+p.size+']' : ''}</span>
          <span class="muted">era ${P.format.money(p.priceConsumer)}</span>
        </div>`;
      });
      if (diff.removed.length > 10) html += `<div class="muted small">… y ${diff.removed.length - 10} más</div>`;
      html += `</div>`;
    }

    $('#simulatorContent').innerHTML = html;
  }

  function renderPreview(products) {
    $('#previewCard').style.display = 'block';
    renderPreviewTable(products);
  }

  function renderPreviewTable(products, filter) {
    let list = products;
    if (filter) {
      const f = filter.toLowerCase();
      list = products.filter(p =>
        p.name.toLowerCase().includes(f) ||
        (p.brand || '').toLowerCase().includes(f) ||
        (p.size || '').toLowerCase().includes(f));
    }
    const html = list.slice(0, 200).map(p => `
      <tr>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.brand)}</td>
        <td>${escapeHtml(p.size || '')}</td>
        <td><span class="tag ${p.category === 'HIGIENE' ? 'tag-higiene' : 'tag-panales'}">${p.category}</span></td>
        <td class="num">${p.cost ? P.format.money(p.cost) : '<span class="muted">sin stock</span>'}</td>
        <td class="num">${p.priceConsumer ? P.format.money(p.priceConsumer) : '—'}</td>
      </tr>
    `).join('');
    $('#previewTbody').innerHTML = html;
    if (list.length > 200) {
      $('#previewTbody').innerHTML += `<tr><td colspan="6" class="muted small text-center">… y ${list.length - 200} productos más</td></tr>`;
    }
  }

  // ============================================================
  // PUBLICAR
  // ============================================================
  // ------------------------------------------------------------
  // CONSERVAR IMÁGENES AL REIMPORTAR
  // Copia la imagen de cada producto actual a su equivalente del PDF nuevo,
  // aunque el nombre cambie un poco o el talle antes no estuviera detectado.
  // ------------------------------------------------------------
  function normImgKey(str) {
    return String(str || '').toUpperCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\b(JUNIOR|JR|J)X\d+\b/g, ' ')
      .replace(/\bUNID(ADES)?\b/g, ' ')
      .replace(/[^A-Z0-9]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function familyKey(str) {
    // Primero sacamos los talles combinados con su cantidad (ej: "P-Mx8", "G-XG x16", "S - M x14")
    const pre = String(str || '').toUpperCase()
      .replace(/(^|[\s/])[PSGL]\s*-\s*(?:M|XG|XL)\s*X\d+/g, ' ');
    return normImgKey(pre)
      .replace(/\b(XXXG|XXXL|XXG|XXL|XG|XL|XP|XS|RN|JUNIOR|JR|SG|MG|PP|GG|J|P|M|G|L|S)X\d+\b/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function carryOverImages(newList, oldList) {
    const B = p => String(p.brand || '');
    const exact = {}, norm = {}, normNoSize = {}, family = {}, looseOrphan = {};
    const withImg = oldList.filter(p => p.imageUrl);
    const newNormKeys = new Set(newList.map(n => normImgKey(n.name) + '|' + (n.size || '') + '|' + B(n)));
    for (const o of withImg) {
      exact[o.name + '|' + (o.size || '') + '|' + B(o)] = o.imageUrl;
      norm[normImgKey(o.name) + '|' + (o.size || '') + '|' + B(o)] = o.imageUrl;
      const k = normImgKey(o.name) + '|' + B(o);
      (normNoSize[k] = normNoSize[k] || new Set()).add(o.imageUrl);
      const fk = familyKey(o.name) + '|' + B(o);
      (family[fk] = family[fk] || new Set()).add(o.imageUrl);
      // Foto de un producto cuya marca+nombre+talle ya no existe (ej: cambió de marca)
      if (!newNormKeys.has(normImgKey(o.name) + '|' + (o.size || '') + '|' + B(o))) {
        const lk = normImgKey(o.name) + '|' + (o.size || '');
        (looseOrphan[lk] = looseOrphan[lk] || new Set()).add(o.imageUrl);
      }
    }
    let kept = 0;
    for (const n of newList) {
      if (n.imageUrl) continue;
      const kExact = n.name + '|' + (n.size || '') + '|' + B(n);
      const kNorm = normImgKey(n.name) + '|' + (n.size || '') + '|' + B(n);
      let img = exact[kExact] || norm[kNorm];
      if (!img) {
        // Mismo producto pero el talle cambió (ej: antes vacío, ahora detectado)
        const set = normNoSize[normImgKey(n.name) + '|' + B(n)];
        if (set && set.size === 1) img = Array.from(set)[0];
      }
      if (!img) {
        // Mismo producto en otro talle/presentación: hereda la imagen de la familia (misma marca)
        const fset = family[familyKey(n.name) + '|' + B(n)];
        if (fset && fset.size === 1) img = Array.from(fset)[0];
      }
      if (!img) {
        // Cambio de marca: toma la foto del producto viejo solo si ya no existe y es único
        const oset = looseOrphan[normImgKey(n.name) + '|' + (n.size || '')];
        if (oset && oset.size === 1) img = Array.from(oset)[0];
      }
      if (img) { n.imageUrl = img; kept++; }
    }
    // Fotos cargadas que ya no quedan usadas por ningún producto del catálogo nuevo
    const newUrls = new Set(newList.map(n => n.imageUrl).filter(Boolean));
    const orphans = withImg.filter(o => !newUrls.has(o.imageUrl));
    return { kept, totalWithImage: withImg.length, orphans };
  }

  async function publish() {
    if (!state.parsed) return;
    const { url, token } = getCreds();
    if (!url || !token) { P.utils.toast('Configurá la conexión primero', 'warn'); return; }

    const modal = $('#publishModal');
    const s = state.parsed.diff.summary;
    $('#publishModalBody').innerHTML = `
      <p>Vas a <strong>reemplazar el catálogo actual</strong> en Sheets con la lista del PDF parseado.</p>
      <div class="stats-grid mt-3">
        <div class="stat"><div class="stat-label">Productos</div><div class="stat-value">${s.total}</div></div>
        <div class="stat"><div class="stat-label">Nuevos</div><div class="stat-value">${s.added}</div></div>
        <div class="stat"><div class="stat-label">Eliminados</div><div class="stat-value">${s.removed}</div></div>
        <div class="stat"><div class="stat-label">Aumentos</div><div class="stat-value">${s.priceUp}</div></div>
        <div class="stat"><div class="stat-label">Bajas</div><div class="stat-value">${s.priceDown}</div></div>
        <div class="stat"><div class="stat-label">Sin precio</div><div class="stat-value">${s.noStock}</div></div>
      </div>
      <div class="mt-3 small" id="imgCarryInfo"></div>
    `;
    const carry = carryOverImages(state.parsed.products, state.products || []);
    $('#imgCarryInfo').innerHTML = `
      <p><strong>🖼️ Imágenes:</strong> el catálogo nuevo queda con <strong>${carry.kept}</strong> productos con imagen (hoy tenés ${carry.totalWithImage}).</p>
      ` + (carry.orphans.length
        ? `<p class="muted">⚠️ ${carry.orphans.length} imagen(es) cargada(s) se perderían porque su producto ya no figura en el PDF (ej: ${escapeHtml(carry.orphans.slice(0,3).map(o => o.name).join(' · '))}). Si no es lo que esperabas, cancelá y mandame una captura.</p>`
        : `<p class="muted">✅ No se pierde ninguna imagen cargada.</p>`);
    modal.classList.add('active');
  }

  async function confirmPublish() {
    const { url, token } = getCreds();
    $('#confirmPublishBtn').disabled = true;
    try {
      await P.api.postProducts(url, token, state.parsed.products, state.parsed.diff);
      $('#publishModal').classList.remove('active');
      P.utils.toast('Catálogo publicado al Sheet', 'success');
      $('#previewCard').style.display = 'none';
      $('#simulatorCard').style.display = 'none';
      $('#importResult').style.display = 'none';
      state.parsed = null;
      await syncFromServer(false);
      switchTab('dashboard');
    } catch (e) {
      P.utils.toast('Error al publicar: ' + e.message, 'error');
    } finally {
      $('#confirmPublishBtn').disabled = false;
    }
  }

  // ============================================================
  // GESTIÓN DE PRODUCTOS
  // ============================================================
  function renderProductsTable() {
    const search = $('#productSearch').value.toLowerCase().trim();
    const fb = $('#filterBrand').value;
    const fc = $('#filterCategory').value;
    const fi = $('#filterImage').value;

    // Llenar filtro de marcas si está vacío
    if ($('#filterBrand').options.length <= 1) {
      const brands = Array.from(new Set(state.products.map(p => p.brand).filter(Boolean))).sort();
      brands.forEach(b => {
        const o = document.createElement('option');
        o.value = b; o.textContent = b;
        $('#filterBrand').appendChild(o);
      });
    }

    let list = state.products.slice();
    if (search) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(search) ||
        (p.brand||'').toLowerCase().includes(search) ||
        (p.size||'').toLowerCase().includes(search));
    }
    if (fb) list = list.filter(p => p.brand === fb);
    if (fc) list = list.filter(p => p.category === fc);
    if (fi === 'with') list = list.filter(p => !!p.imageUrl);
    if (fi === 'without') list = list.filter(p => !p.imageUrl);

    $('#productCount').textContent = list.length + ' productos';

    const html = list.slice(0, 300).map((p, idx) => {
      const cat = p.category || '';
      const tagClass = cat === 'HIGIENE' ? 'tag-higiene' : 'tag-panales';
      const noPriceTag = !p.priceConsumer ? '<span class="tag tag-mute">sin stock</span>' : '';
      const thumb = p.imageUrl
        ? `<div class="thumb"><img src="${escapeHtml(p.imageUrl)}" alt="" loading="lazy" onerror="this.parentElement.classList.add('empty');this.remove();"></div>`
        : `<div class="thumb empty"></div>`;
      return `
        <tr data-key="${escapeHtml(p.name + '|' + (p.size||'') + '|' + (p.brand||''))}">
          <td>${thumb}</td>
          <td>${escapeHtml(p.name)} ${noPriceTag}</td>
          <td>${escapeHtml(p.brand || '')}</td>
          <td>${escapeHtml(p.size || '')}</td>
          <td><span class="tag ${tagClass}">${cat}</span></td>
          <td class="num">${p.cost ? P.format.money(p.cost) : '<span class="muted">—</span>'}</td>
          <td class="num">${p.priceConsumer ? P.format.money(p.priceConsumer) : '<span class="muted">—</span>'}</td>
          <td><button class="btn btn-sm" data-edit="${idx}">✏️ Editar</button></td>
        </tr>
      `;
    }).join('');

    $('#productsTbody').innerHTML = html || '<tr><td colspan="8" class="muted text-center">Sin productos</td></tr>';

    // Bind edit buttons - usamos el listado filtrado
    $$('#productsTbody [data-edit]').forEach(btn => {
      btn.onclick = () => openEditModal(list[parseInt(btn.dataset.edit)]);
    });
  }

  function openEditModal(product) {
    state.editingProduct = product;
    $('#editProductMeta').textContent = product.name + (product.size ? ' · talle ' + product.size : '') + ' · ' + product.brand;
    $('#editImageUrl').value = product.imageUrl || '';
    $('#editPrice').value = product.priceConsumer || '';
    updateEditPreview();
    $('#editProductModal').classList.add('active');
  }

  function updateEditPreview() {
    const url = $('#editImageUrl').value.trim();
    if (url) {
      $('#editImagePreview').style.display = 'block';
      $('#editImagePreviewImg').src = url;
    } else {
      $('#editImagePreview').style.display = 'none';
    }
  }

  async function saveEditProduct() {
    if (!state.editingProduct) return;
    const { url, token } = getCreds();
    if (!url || !token) { P.utils.toast('Falta configurar conexión', 'warn'); return; }

    const newImage = $('#editImageUrl').value.trim();
    const newPriceRaw = $('#editPrice').value.trim();
    const newPrice = newPriceRaw === '' ? null : parseFloat(newPriceRaw);

    const update = {
      name: state.editingProduct.name,
      size: state.editingProduct.size || '',
      brand: state.editingProduct.brand,
      imageUrl: newImage,
      priceConsumer: newPrice
    };

    $('#saveEditBtn').disabled = true;
    try {
      await P.api.updateProduct(url, token, update);
      // Actualizar localmente
      const idx = state.products.findIndex(p =>
        p.name === update.name && (p.size || '') === update.size && (p.brand || '') === (update.brand || ''));
      if (idx !== -1) {
        state.products[idx].imageUrl = newImage;
        state.products[idx].priceConsumer = newPrice;
        state.products[idx].updatedAt = Date.now();
      }
      localStorage.setItem(P.config.STORAGE_KEYS.LAST_PRODUCTS, JSON.stringify(state.products));
      $('#editProductModal').classList.remove('active');
      renderProductsTable();
      renderDashboard();
      P.utils.toast('Producto actualizado', 'success');
    } catch (e) {
      P.utils.toast('Error: ' + e.message, 'error');
    } finally {
      $('#saveEditBtn').disabled = false;
    }
  }

  // ============================================================
  // BANNER DNI
  // ============================================================
  function renderBannerForm() {
    const c = state.config;
    // Tolerar TRUE como string ("TRUE") o como booleano (true) que Google Sheets devuelve
    const isActive = c.banner_activo === 'TRUE' || c.banner_activo === true || String(c.banner_activo).toUpperCase() === 'TRUE';
    $('#bannerActivo').value = isActive ? 'TRUE' : 'FALSE';
    $('#bannerTitulo').value = c.banner_titulo || '';
    $('#bannerSubtitulo').value = c.banner_subtitulo || '';
    $('#bannerImagenUrl').value = c.banner_imagen_url || '';
    $('#bannerUrlDestino').value = c.banner_url_destino || '';

    updateBannerImagePreview();

    const days = String(c.banner_dias || '').toLowerCase().split(',').map(s => s.trim());
    $$('.dow-chip').forEach(chip => {
      chip.classList.toggle('active', days.indexOf(chip.dataset.dow) !== -1);
    });
  }

  function updateBannerImagePreview() {
    const url = $('#bannerImagenUrl').value.trim();
    if (url) {
      $('#bannerPreview').style.display = 'block';
      $('#bannerPreviewImg').src = url;
    } else {
      $('#bannerPreview').style.display = 'none';
    }
  }

  async function saveBanner() {
    const { url, token } = getCreds();
    if (!url || !token) { P.utils.toast('Configurá la conexión', 'warn'); return; }

    const days = $$('.dow-chip.active').map(c => c.dataset.dow).join(',');

    const cfg = {
      banner_activo: $('#bannerActivo').value,
      banner_titulo: $('#bannerTitulo').value.trim(),
      banner_subtitulo: $('#bannerSubtitulo').value.trim(),
      banner_imagen_url: $('#bannerImagenUrl').value.trim(),
      banner_dias: days,
      banner_url_destino: $('#bannerUrlDestino').value.trim()
    };

    try {
      await P.api.setConfig(url, token, cfg);
      Object.assign(state.config, cfg);
      localStorage.setItem(P.config.STORAGE_KEYS.LAST_CONFIG, JSON.stringify(state.config));
      P.utils.toast('Banner guardado', 'success');
    } catch (e) {
      P.utils.toast('Error: ' + e.message, 'error');
    }
  }

  // ============================================================
  // DATOS COMERCIALES
  // ============================================================
  function renderComercialForm() {
    const c = state.config;
    $('#cfgWhatsappNumero').value = c.whatsapp_numero || '5491167874414';
    $('#cfgWhatsappMensaje').value = c.whatsapp_mensaje_directo || 'Hola Pompitas, quería hacer un pedido.';
    $('#cfgZonaPrincipal').value = c.zona_principal || '';
    $('#cfgZonasExtendidas').value = c.zonas_extendidas || '';
    $('#cfgEnvioDescripcion').value = c.envio_descripcion || '';
    $('#cfgFormasPago').value = c.formas_pago || '';
    $('#cfgHorarioAtencion').value = c.horario_atencion || '';
  }

  async function saveComercial() {
    const { url, token } = getCreds();
    if (!url || !token) { P.utils.toast('Configurá la conexión', 'warn'); return; }

    const cfg = {
      whatsapp_numero: $('#cfgWhatsappNumero').value.trim(),
      whatsapp_mensaje_directo: $('#cfgWhatsappMensaje').value.trim(),
      zona_principal: $('#cfgZonaPrincipal').value.trim(),
      zonas_extendidas: $('#cfgZonasExtendidas').value.trim(),
      envio_descripcion: $('#cfgEnvioDescripcion').value.trim(),
      formas_pago: $('#cfgFormasPago').value.trim(),
      horario_atencion: $('#cfgHorarioAtencion').value.trim()
    };

    try {
      await P.api.setConfig(url, token, cfg);
      Object.assign(state.config, cfg);
      localStorage.setItem(P.config.STORAGE_KEYS.LAST_CONFIG, JSON.stringify(state.config));
      P.utils.toast('Datos guardados', 'success');
    } catch (e) {
      P.utils.toast('Error: ' + e.message, 'error');
    }
  }

  // ============================================================
  // EXPORT
  // ============================================================
  function exportJson() {
    const data = JSON.stringify(state.products, null, 2);
    download(data, 'pompitas-productos.json', 'application/json');
  }
  function exportCsv() {
    const headers = ['Producto','Marca','Talle','Categoria','Costo','Precio','ImagenURL'];
    const rows = state.products.map(p => [
      p.name, p.brand, p.size, p.category, p.cost || '', p.priceConsumer || '', p.imageUrl || ''
    ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
    download(headers.join(',') + '\n' + rows.join('\n'), 'pompitas-productos.csv', 'text/csv');
  }
  function download(content, filename, type) {
    const blob = new Blob([content], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  // ============================================================
  // EVENTOS
  // ============================================================
  function bindEvents() {
    bindDropZone();

    $('#testConnBtn').onclick = testConnection;
    $('#saveConnBtn').onclick = saveAndSync;
    $('#btnRefresh').onclick = () => syncFromServer(true);
    $('#btnBumpVersion').onclick = forceCatalogRefresh;
    $('#btnPromo').onclick = togglePromo;
    renderPromoButton();

    $('#previewSearch').oninput = P.utils.debounce(() => {
      if (state.parsed) renderPreviewTable(state.parsed.products, $('#previewSearch').value);
    }, 200);

    $('#btnPublish').onclick = publish;
    $('#btnCancelPreview').onclick = () => {
      $('#previewCard').style.display = 'none';
      $('#simulatorCard').style.display = 'none';
      state.parsed = null;
    };

    $('#cancelPublishBtn').onclick = () => $('#publishModal').classList.remove('active');
    $('#confirmPublishBtn').onclick = confirmPublish;

    // Productos: filtros
    ['productSearch','filterBrand','filterCategory','filterImage'].forEach(id =>
      $('#'+id).oninput = renderProductsTable);

    // Modal edit
    $('#editImageUrl').oninput = updateEditPreview;
    $('#cancelEditBtn').onclick = () => $('#editProductModal').classList.remove('active');
    $('#saveEditBtn').onclick = saveEditProduct;

    // Banner
    $('#bannerImagenUrl').oninput = updateBannerImagePreview;
    $$('.dow-chip').forEach(chip => chip.onclick = () => chip.classList.toggle('active'));
    $('#saveBannerBtn').onclick = saveBanner;

    // Comercial
    $('#saveComercialBtn').onclick = saveComercial;

    // Export
    $('#exportJsonBtn').onclick = exportJson;
    $('#exportCsvBtn').onclick = exportCsv;
    $('#resetLocalBtn').onclick = () => {
      if (!confirm('Borrar caché local? Los datos del Sheet no se tocan.')) return;
      Object.values(P.config.STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
      P.utils.toast('Caché borrado, recargando…', 'info');
      setTimeout(() => location.reload(), 800);
    };

    // Cerrar modales con click en overlay
    $$('.modal-overlay').forEach(o => {
      o.onclick = e => { if (e.target === o) o.classList.remove('active'); };
    });
  }

  // ============================================================
  // UTIL
  // ============================================================
  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // ---------- Start ----------
  init();
})();
</script>

</body>
</html>
