/*
===============================================================================
WEBAPP — SPI/SPEI RH2
F3_CONTROLS.JS

Autor:
Daniel Rodrigues

Descrição
---------
Controlos da barra lateral: seletor de estação, índice e escala. "Índice"
e "Escala" são partilhados pelo gráfico, pelo mapa e pela faixa temporal
(ver docs/ai-team/n4_PROJECT_REFERENCE.md §17). O slider e os botões da
faixa estão em f8_timeline.js. Só lê/escreve o DOM — não sabe nada sobre a
API nem sobre Leaflet/Chart.js.
===============================================================================
*/

const ControlsModule = (() => {
  const el = {
    station: document.getElementById("ctl-station"),
    stationMeta: document.getElementById("station-meta"),
    chartSource: document.getElementsByName("chart-source"),
    index: document.getElementById("ctl-index"),
    scale: document.getElementById("ctl-scale"),
  };

  function populateStations(stations) {
    const ordenadas = [...stations].sort((a, b) => (a.nome || "").localeCompare(b.nome || ""));
    el.station.innerHTML = ordenadas
      .map((s) => `<option value="${s.station}">${s.nome} (${s.station})</option>`)
      .join("");
  }

  function getSelectedStation() {
    return el.station.value;
  }

  // "station" (omissão) — o gráfico mostra a série da estação
  // selecionada acima, como sempre. "rh2" — mostra a média das 37
  // estações em vez disso (série pré-calculada no pipeline,
  // RH2_MEDIA.json — pedido do dono do projeto, ver
  // n4_PROJECT_REFERENCE.md §23), independente da estação selecionada
  // (que continua a controlar o mapa/marcadores normalmente).
  function getChartSource() {
    for (const radio of el.chartSource) {
      if (radio.checked) return radio.value; // "station" | "rh2"
    }
    return "station";
  }

  function setStationMeta(station) {
    if (!station) {
      el.stationMeta.innerHTML = "";
      return;
    }
    el.stationMeta.innerHTML = `
      <div class="meta-row"><span>Bacia</span><b>${station.bacia || "—"}</b></div>
      <div class="meta-row"><span>Concelho</span><b>${station.concelho || "—"}</b></div>
      <div class="meta-row"><span>Altitude</span><b>${station.altitude ?? "—"} m</b></div>
      <div class="meta-row"><span>Índice de risco (1995–2025)</span><b>${
        station.indice_risco != null ? station.indice_risco.toFixed(2) : "—"
      }</b></div>
    `;
  }

  // Índice de Risco composto por índice/escala (§22). "risco_mensal" é
  // o "Risco composto — SPEI": o valor da opção ficou com o nome antigo
  // para não partir URLs partilhados. Os 3 riscos só têm climatologia —
  // ver hasMonthlyView(). O antigo "Risco do mês" era só (2 − SPEI) / 4,
  // a mesma informação do SPEI noutra escala, e saiu em dezembro de 2026
  // (n4 §28).
  const RISCO_COMPOSTO_INDICES = ["risco_mensal", "risco_spi", "risco_pdsi"];

  function getSelectedIndex() {
    return el.index.value; // "spi" | "spei" | "pdsi" | "risco_mensal" | "risco_spi" | "risco_pdsi"
  }

  // Na climatologia, "risco_mensal" passa a "risco_spei" (a chave de
  // catalog.json → raster_static_index, ver f7_main.js::showClimatology).
  // "risco" é a variável da legenda e do desenho do mapa de risco.
  // "risco_spi"/"risco_pdsi" já são a própria chave.
  function getSelectedVariable() {
    const index = getSelectedIndex();
    return index === "risco_mensal" ? "risco" : index;
  }

  // O gráfico não tem uma série própria para os riscos (são um resumo
  // estático, não uma série mensal) — mostra antes a série do índice que
  // alimenta o composto (SPEI/SPI/scPDSI), que dá contexto útil sobre o
  // que está a gerar aquele risco.
  function getChartIndex() {
    const index = getSelectedIndex();
    return APP.RISK_BASE_INDEX[index] || index;
  }

  // scPDSI não tem escalas (é inerentemente mensal, sem acumulação —
  // ver p1_config.py::PDSI_SCALES e n4_PROJECT_REFERENCE.md §21) — a
  // API só tem a combinação pdsi/1 (e, pela mesma razão, risco_pdsi/1).
  // Ignora o que estiver selecionado no seletor de Escala e força 1, em
  // vez de deixar pedir uma escala que não existe (404).
  // `updateScaleAvailability()` também desativa visualmente o seletor,
  // para não sugerir uma escolha sem efeito.
  function getSelectedScale() {
    if (getSelectedIndex() === "pdsi" || getSelectedIndex() === "risco_pdsi") return 1;
    return parseInt(el.scale.value, 10);
  }

  function updateScaleAvailability() {
    const index = getSelectedIndex();
    el.scale.disabled = index === "pdsi" || index === "risco_pdsi";
  }

  // Os riscos não têm vista mensal: só os índices mostram meses.
  function hasMonthlyView() {
    return !RISCO_COMPOSTO_INDICES.includes(getSelectedIndex());
  }

  function getSelectedIndexLabel() {
    return el.index.options[el.index.selectedIndex].text;
  }

  return {
    el,
    populateStations,
    getSelectedStation,
    setStationMeta,
    getChartSource,
    getSelectedIndex,
    getSelectedIndexLabel,
    hasMonthlyView,
    getSelectedVariable,
    getChartIndex,
    getSelectedScale,
    updateScaleAvailability,
  };
})();
