(() => {
  "use strict";

  const I18N = {
    en: {
      eyebrow: "LLM evaluation lab",
      heroTitleA: "Forge prompts.",
      heroTitleB: "Catch regressions.",
      heroSubtitle:
        "Compare prompts and models on shared datasets. Score quality, latency and cost. Detect regressions before they ship to production.",
      viewLeaderboard: "View leaderboard",
      liveEval: "Run live eval",
      champion: "Current champion",
      championHint:
        "Best composite score across prompts and models, weighted on factual accuracy.",
      evalLab: "Eval lab",
      leaderboardTitle: "Prompt × model leaderboard",
      leaderboardHint:
        "Each row is a unique prompt/model pairing scored on the selected dataset. Pareto-optimal rows are starred.",
      thRank: "#",
      thPrompt: "Prompt",
      thModel: "Model",
      thScore: "Composite",
      thPass: "Pass rate",
      thExact: "Exact match",
      thJudge: "Judge",
      thP50: "p50 latency",
      thCost: "Cost",
      runDetail: "Run detail",
      regression: "Regression analysis",
      regressionTitle: "A/B compare runs",
      regressionHint:
        "Pick a baseline and a candidate run on the same dataset. Promote with confidence.",
      baseline: "Baseline",
      candidate: "Candidate",
      compare: "Compare",
      liveLab: "Live lab",
      liveTitle: "Stream a fresh evaluation",
      liveHint:
        "Server-Sent Events stream each case as the model produces it. Watch quality, latency and cost build in real time.",
      prompt: "Prompt",
      model: "Model",
      dataset: "Dataset",
      runEval: "Run eval",
      registry: "Registry",
      promptRegistry: "Prompt registry",
      promptRegistryHint:
        "Versioned prompt templates with domain bias and overhead.",
      fleet: "Fleet",
      modelFleet: "Model fleet",
      modelFleetHint:
        "Research-backed model registry: status, release date, context window, pricing basis and source links.",
      datasetsTotal: "Datasets",
      promptsTotal: "Prompts",
      modelsTotal: "Models",
      casesTotal: "Test cases",
      runsTotal: "Total runs",
      championLabel: "{prompt} on {model}",
      compositeScore: "Composite score",
      exactRate: "Exact match",
      passRate: "Pass rate",
      avgJudge: "Avg judge",
      p50: "p50 latency",
      p95: "p95 latency",
      totalCost: "Total cost",
      tokensIn: "Tokens in",
      tokensOut: "Tokens out",
      input: "Input",
      expected: "Expected",
      output: "Output",
      difficulty: "Difficulty",
      easy: "easy",
      medium: "medium",
      hard: "hard",
      pickRow: "Click a row to inspect a run.",
      pareto: "Pareto",
      regCount: "Regressions",
      impCount: "Improvements",
      scoreDelta: "Score delta",
      costDelta: "Cost delta",
      latencyDelta: "Latency delta",
      noDiff: "Pick a baseline and a candidate, then press Compare.",
      sameDatasetHint: "Select two runs on the same dataset.",
      streaming: "Streaming…",
      runCompleted: "Run completed",
      runIdle: "Pick prompt, model and dataset, then press Run eval.",
      tokensOverhead: "Tokens overhead",
      latencyOverhead: "Latency overhead",
      provider: "Provider",
      latencyBand: "Latency band",
      perKIn: "$/1k in",
      perKOut: "$/1k out",
      verdictRegression: "regression",
      verdictImprovement: "improvement",
      verdictUnchanged: "unchanged",
      pass: "pass",
      fail: "fail",
      domain: "Domain",
      casesProgress: "{done} of {total}",
      template: "Filled prompt",
      runsCount: "{count} runs",
      composite: "composite",
      latency: "latency",
      cost: "cost",
      judge: "judge",
      tokens: "tokens",
      domainBias: "Domain bias",
      status: "Status",
      released: "Released",
      context: "Context",
      maxOutput: "Max output",
      pricingBasis: "Pricing basis",
      source: "Source",
    },
    ru: {
      eyebrow: "Лаборатория оценки LLM",
      heroTitleA: "Прокачивай промпты.",
      heroTitleB: "Лови регрессии.",
      heroSubtitle:
        "Сравнивай промпты и модели на общих датасетах. Считай качество, задержку и стоимость. Замечай регрессии до прода.",
      viewLeaderboard: "К таблице лидеров",
      liveEval: "Запустить live-оценку",
      champion: "Текущий лидер",
      championHint:
        "Лучший композитный балл среди пар промпт × модель с учётом фактической точности.",
      evalLab: "Лаборатория оценок",
      leaderboardTitle: "Таблица лидеров: промпт × модель",
      leaderboardHint:
        "Каждая строка — уникальная пара промпт/модель на выбранном датасете. Парето-оптимальные строки помечены.",
      thRank: "#",
      thPrompt: "Промпт",
      thModel: "Модель",
      thScore: "Композит",
      thPass: "Доля успехов",
      thExact: "Точное совпадение",
      thJudge: "Судья",
      thP50: "p50 задержка",
      thCost: "Стоимость",
      runDetail: "Детали запуска",
      regression: "Анализ регрессий",
      regressionTitle: "A/B сравнение запусков",
      regressionHint:
        "Выберите базовый и кандидатский запуск на одном датасете. Промоутьте с уверенностью.",
      baseline: "База",
      candidate: "Кандидат",
      compare: "Сравнить",
      liveLab: "Live-лаборатория",
      liveTitle: "Стриминг свежей оценки",
      liveHint:
        "Server-Sent Events отдают каждый кейс по мере выдачи модели. Качество, задержка и стоимость накапливаются в реальном времени.",
      prompt: "Промпт",
      model: "Модель",
      dataset: "Датасет",
      runEval: "Запустить",
      registry: "Реестр",
      promptRegistry: "Реестр промптов",
      promptRegistryHint:
        "Версионируемые шаблоны промптов с доменными смещениями и overhead-ом.",
      fleet: "Парк",
      modelFleet: "Парк моделей",
      modelFleetHint:
        "Research-backed реестр моделей: статус, релиз, контекст, основа pricing и ссылки на источники.",
      datasetsTotal: "Датасеты",
      promptsTotal: "Промпты",
      modelsTotal: "Модели",
      casesTotal: "Кейсы",
      runsTotal: "Всего запусков",
      championLabel: "{prompt} · {model}",
      compositeScore: "Композитный балл",
      exactRate: "Точное совпадение",
      passRate: "Доля успехов",
      avgJudge: "Средний балл судьи",
      p50: "p50 задержка",
      p95: "p95 задержка",
      totalCost: "Суммарная стоимость",
      tokensIn: "Токенов на вход",
      tokensOut: "Токенов на выход",
      input: "Запрос",
      expected: "Ожидаемо",
      output: "Ответ",
      difficulty: "Сложность",
      easy: "лёгкая",
      medium: "средняя",
      hard: "сложная",
      pickRow: "Нажмите строку, чтобы открыть детали запуска.",
      pareto: "Парето",
      regCount: "Регрессии",
      impCount: "Улучшения",
      scoreDelta: "Изменение балла",
      costDelta: "Изменение стоимости",
      latencyDelta: "Изменение задержки",
      noDiff: "Выберите базу и кандидата, затем нажмите Сравнить.",
      sameDatasetHint: "Запуски должны быть на одном датасете.",
      streaming: "Стрим…",
      runCompleted: "Запуск завершён",
      runIdle: "Выберите промпт, модель и датасет, затем нажмите Запустить.",
      tokensOverhead: "Overhead токенов",
      latencyOverhead: "Overhead задержки",
      provider: "Провайдер",
      latencyBand: "Диапазон задержки",
      perKIn: "$/1k вход",
      perKOut: "$/1k выход",
      verdictRegression: "регрессия",
      verdictImprovement: "улучшение",
      verdictUnchanged: "без изменений",
      pass: "успех",
      fail: "провал",
      domain: "Домен",
      casesProgress: "{done} из {total}",
      template: "Готовый промпт",
      runsCount: "{count} запусков",
      composite: "композит",
      latency: "задержка",
      cost: "стоимость",
      judge: "судья",
      tokens: "токены",
      domainBias: "Доменное смещение",
      status: "Статус",
      released: "Релиз",
      context: "Контекст",
      maxOutput: "Макс. вывод",
      pricingBasis: "Основа pricing",
      source: "Источник",
    },
  };

  const DOMAIN_LABEL = {
    en: { factual: "factual", summarization: "summarization", classification: "classification", reasoning: "reasoning" },
    ru: { factual: "факты", summarization: "суммаризация", classification: "классификация", reasoning: "рассуждение" },
  };

  const initialNode = document.getElementById("initial-data");
  const INITIAL = JSON.parse(initialNode ? initialNode.textContent || "{}" : "{}");

  const state = {
    lang: localStorage.getItem("pf:lang") === "ru" ? "ru" : "en",
    theme: localStorage.getItem("pf:theme") === "dark" ? "dark" : "light",
    activeDatasetId: INITIAL.datasets && INITIAL.datasets[0] ? INITIAL.datasets[0].id : null,
    activeRunId: null,
    leaderboardCache: { ...INITIAL.leaderboards },
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const t = (key, vars) => {
    const dict = I18N[state.lang] || I18N.en;
    let value = dict[key] || I18N.en[key] || key;
    if (vars) {
      for (const [name, replacement] of Object.entries(vars)) {
        value = value.replaceAll(`{${name}}`, replacement);
      }
    }
    return value;
  };

  const fmt = {
    pct(value) {
      return `${(value * 100).toFixed(1)}%`;
    },
    score(value) {
      return value.toFixed(3);
    },
    money(value) {
      if (value < 0.01) return `$${value.toFixed(5)}`;
      if (value < 1) return `$${value.toFixed(4)}`;
      return `$${value.toFixed(2)}`;
    },
    tokens(value) {
      if (!value) return "—";
      if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
      if (value >= 1_000) return `${Math.round(value / 1_000)}K`;
      return String(value);
    },
    ms(value) {
      return `${Math.round(value)} ms`;
    },
    delta(value, suffix = "") {
      const sign = value > 0 ? "+" : value < 0 ? "" : "±";
      return `${sign}${value.toFixed(3)}${suffix}`;
    },
    deltaMs(value) {
      const sign = value > 0 ? "+" : value < 0 ? "" : "±";
      return `${sign}${Math.round(value)} ms`;
    },
    deltaMoney(value) {
      const sign = value > 0 ? "+" : value < 0 ? "" : "±";
      return `${sign}${fmt.money(Math.abs(value))}`;
    },
  };

  // ---------------------------------------------------------------------------
  // Theme + lang
  // ---------------------------------------------------------------------------

  function applyTheme() {
    const root = document.documentElement;
    if (state.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    const button = $("#themeToggle");
    if (button) button.textContent = state.theme === "dark" ? "☾" : "☀";
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    const button = $("#langToggle");
    if (button) button.textContent = state.lang === "ru" ? "EN" : "RU";
    $$("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = t(key);
    });
    renderAll();
  }

  // ---------------------------------------------------------------------------
  // Renderers
  // ---------------------------------------------------------------------------

  function renderStats() {
    const node = $("#stats");
    if (!node || !INITIAL.summary) return;
    const summary = INITIAL.summary;
    const items = [
      { label: t("datasetsTotal"), value: summary.datasets_total },
      { label: t("promptsTotal"), value: summary.prompts_total },
      { label: t("modelsTotal"), value: summary.models_total },
      { label: t("casesTotal"), value: summary.cases_total },
      { label: t("runsTotal"), value: summary.runs_total },
    ];
    node.innerHTML = items
      .map(
        (item) => `
        <div class="stat">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </div>
      `,
      )
      .join("");
  }

  function renderHeroChampion() {
    const board = state.leaderboardCache[state.activeDatasetId];
    if (!board || !board.champion) return;
    const champion = board.champion;
    const scoreNode = $("#championScore");
    const labelNode = $("#championLabel");
    const fillNode = $("#championFill");
    if (scoreNode) scoreNode.textContent = fmt.score(champion.composite_score);
    if (labelNode) {
      labelNode.textContent = t("championLabel", {
        prompt: champion.prompt_name,
        model: champion.model_name,
      });
    }
    if (fillNode) fillNode.style.width = `${(champion.composite_score * 100).toFixed(1)}%`;
  }

  function renderDatasetTabs() {
    const node = $("#datasetTabs");
    if (!node || !INITIAL.datasets) return;
    node.innerHTML = INITIAL.datasets
      .map(
        (dataset) => `
          <button class="dataset-tab ${dataset.id === state.activeDatasetId ? "active" : ""}"
                  data-id="${dataset.id}" type="button" role="tab">
            ${state.lang === "ru" ? dataset.name_ru : dataset.name}
          </button>
        `,
      )
      .join("");
    $$(".dataset-tab", node).forEach((button) => {
      button.addEventListener("click", () => {
        state.activeDatasetId = button.getAttribute("data-id");
        state.activeRunId = null;
        renderDatasetTabs();
        renderLeaderboard();
        renderHeroChampion();
        renderRegressionSelects();
        renderRunDetail(null);
      });
    });
  }

  function renderLeaderboard() {
    const tbody = $("#leaderboardBody");
    if (!tbody) return;
    const board = state.leaderboardCache[state.activeDatasetId];
    if (!board) {
      tbody.innerHTML = "";
      return;
    }
    const paretoSet = new Set(board.pareto_front_ids);
    const championId = board.champion ? board.champion.run_id : null;
    tbody.innerHTML = board.rows
      .map((row, index) => {
        const isChampion = row.run_id === championId;
        const isPareto = paretoSet.has(row.run_id);
        const isActive = state.activeRunId === row.run_id;
        return `
          <tr data-id="${row.run_id}"
              class="${isChampion ? "champion " : ""}${isPareto ? "pareto " : ""}${isActive ? "active" : ""}">
            <td class="rank">${index + 1}</td>
            <td>${row.prompt_name}</td>
            <td>${row.model_name}</td>
            <td class="score"><strong>${fmt.score(row.composite_score)}</strong></td>
            <td class="pass">${fmt.pct(row.pass_rate)}</td>
            <td class="exact">${fmt.pct(row.exact_match_rate)}</td>
            <td class="judge">${row.avg_judge_score.toFixed(2)}</td>
            <td class="lat">${fmt.ms(row.p50_latency_ms)}</td>
            <td class="cost">${fmt.money(row.cost_usd)}</td>
            <td></td>
          </tr>
        `;
      })
      .join("");
    $$("tbody tr", tbody.parentElement).forEach((row) => {
      row.addEventListener("click", async () => {
        const runId = row.getAttribute("data-id");
        if (!runId) return;
        await selectRun(runId);
      });
    });
    if (!state.activeRunId && board.rows.length > 0) {
      selectRun(board.rows[0].run_id);
    } else if (state.activeRunId) {
      renderRunDetail(state._lastRun);
    }
  }

  async function selectRun(runId) {
    state.activeRunId = runId;
    renderLeaderboardActiveRow();
    const parts = runId.split("::");
    if (parts.length !== 4) return;
    const [, promptId, modelId, datasetId] = parts;
    const response = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt_id: promptId, model_id: modelId, dataset_id: datasetId }),
    });
    if (!response.ok) return;
    const run = await response.json();
    state._lastRun = run;
    renderRunDetail(run);
  }

  function renderLeaderboardActiveRow() {
    $$("#leaderboardBody tr").forEach((row) => {
      if (row.getAttribute("data-id") === state.activeRunId) {
        row.classList.add("active");
      } else {
        row.classList.remove("active");
      }
    });
  }

  function renderRunDetail(run) {
    const titleNode = $("#runTitle");
    const metaNode = $("#runMeta");
    const badgeNode = $("#runBadge");
    const metricsNode = $("#runMetrics");
    const casesNode = $("#runCases");
    if (!titleNode || !metaNode || !badgeNode || !metricsNode || !casesNode) return;

    if (!run) {
      titleNode.textContent = "—";
      metaNode.textContent = t("pickRow");
      badgeNode.textContent = "—";
      badgeNode.className = "badge";
      metricsNode.innerHTML = "";
      casesNode.innerHTML = "";
      return;
    }

    titleNode.textContent = `${run.prompt_name} · ${run.model_name}`;
    const domainLabel = DOMAIN_LABEL[state.lang][run.domain] || run.domain;
    metaNode.textContent = `${run.dataset_name} · ${domainLabel}`;
    const passRate = run.aggregate.pass_rate;
    badgeNode.textContent = fmt.pct(passRate);
    badgeNode.className = `badge ${passRate >= 0.7 ? "pass" : passRate >= 0.5 ? "warn" : "fail"}`;

    const metrics = [
      { label: t("compositeScore"), value: fmt.score(run.aggregate.composite_score) },
      { label: t("passRate"), value: fmt.pct(run.aggregate.pass_rate) },
      { label: t("exactRate"), value: fmt.pct(run.aggregate.exact_match_rate) },
      { label: t("avgJudge"), value: run.aggregate.avg_judge_score.toFixed(2) },
      { label: t("p50"), value: fmt.ms(run.totals.p50_latency_ms) },
      { label: t("p95"), value: fmt.ms(run.totals.p95_latency_ms) },
      { label: t("totalCost"), value: fmt.money(run.totals.cost_usd) },
      { label: t("tokensIn"), value: run.totals.tokens_in },
      { label: t("tokensOut"), value: run.totals.tokens_out },
    ];
    metricsNode.innerHTML = metrics
      .map(
        (metric) => `
          <div class="run-metric">
            <span>${metric.label}</span>
            <strong>${metric.value}</strong>
          </div>
        `,
      )
      .join("");

    casesNode.innerHTML = run.cases.map(renderCaseRow).join("");
  }

  function renderCaseRow(caseItem) {
    const passed = caseItem.metrics.passed >= 1.0;
    const difficulty = t(caseItem.difficulty);
    return `
      <div class="case-row">
        <div class="case-head">
          <h4>${escapeHtml(caseItem.case_id)} · ${difficulty}</h4>
          <span class="badge ${passed ? "pass" : "fail"}">${passed ? t("pass") : t("fail")} · ${fmt.score(caseItem.metrics.composite_score)}</span>
        </div>
        <div class="case-body">
          <p><span>${t("input")}</span>${escapeHtml(caseItem.input)}</p>
          <p><span>${t("expected")}</span>${escapeHtml(caseItem.expected)}</p>
          <p><span>${t("output")}</span>${escapeHtml(caseItem.output)}</p>
        </div>
        <div class="case-chips">
          <span class="chip"><strong>F1</strong>${caseItem.metrics.token_f1.toFixed(3)}</span>
          <span class="chip"><strong>SIM</strong>${caseItem.metrics.semantic_similarity.toFixed(3)}</span>
          <span class="chip"><strong>KW</strong>${(caseItem.metrics.keyword_coverage * 100).toFixed(0)}%</span>
          <span class="chip"><strong>EM</strong>${caseItem.metrics.exact_match.toFixed(0)}</span>
          <span class="chip latency"><strong>${fmt.ms(caseItem.latency_ms)}</strong></span>
          <span class="chip cost"><strong>${fmt.money(caseItem.cost_usd)}</strong></span>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Regression diff
  // ---------------------------------------------------------------------------

  function renderRegressionSelects() {
    const board = state.leaderboardCache[state.activeDatasetId];
    const baseline = $("#baselineSelect");
    const candidate = $("#candidateSelect");
    if (!board || !baseline || !candidate) return;
    const options = board.rows
      .map(
        (row) =>
          `<option value="${row.run_id}">${row.prompt_name} · ${row.model_name} · ${fmt.score(row.composite_score)}</option>`,
      )
      .join("");
    baseline.innerHTML = options;
    candidate.innerHTML = options;
    if (board.rows.length >= 2) {
      baseline.value = board.rows[board.rows.length - 1].run_id;
      candidate.value = board.rows[0].run_id;
    }
    $("#diffSummary").innerHTML = `<p class="muted">${t("noDiff")}</p>`;
    $("#diffCases").innerHTML = "";
  }

  async function runDiff() {
    const baseline = $("#baselineSelect").value;
    const candidateValue = $("#candidateSelect").value;
    if (!baseline || !candidateValue) return;
    const response = await fetch("/api/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseline_id: baseline, candidate_id: candidateValue }),
    });
    if (!response.ok) {
      $("#diffSummary").innerHTML = `<p class="muted">${t("sameDatasetHint")}</p>`;
      $("#diffCases").innerHTML = "";
      return;
    }
    const diff = await response.json();
    renderDiff(diff);
  }

  function renderDiff(diff) {
    const summary = diff.summary;
    const stats = [
      { label: t("regCount"), value: summary.regressions, tone: "fail" },
      { label: t("impCount"), value: summary.improvements, tone: "pass" },
      { label: t("scoreDelta"), value: fmt.delta(summary.score_delta), tone: summary.score_delta >= 0 ? "pass" : "fail" },
      { label: t("costDelta"), value: fmt.deltaMoney(summary.cost_delta_usd), tone: summary.cost_delta_usd <= 0 ? "pass" : "warn" },
    ];
    $("#diffSummary").innerHTML = stats
      .map(
        (item) => `
          <div class="stat">
            <span>${item.label}</span>
            <strong>${item.value}</strong>
          </div>
        `,
      )
      .join("");
    $("#diffCases").innerHTML = diff.cases
      .map((diffCase) => {
        const verdictClass = diffCase.verdict;
        const verdictLabel = t(`verdict${verdictClass.charAt(0).toUpperCase()}${verdictClass.slice(1)}`);
        return `
          <div class="diff-case ${verdictClass}">
            <div class="case-head">
              <h4>${escapeHtml(diffCase.case_id)}</h4>
              <span class="badge ${verdictClass === "regression" ? "fail" : verdictClass === "improvement" ? "pass" : ""}">${verdictLabel} · ${fmt.delta(diffCase.delta)}</span>
            </div>
            <div class="case-body">
              <p><span>${t("input")}</span>${escapeHtml(diffCase.input)}</p>
              <p><span>${t("baseline")}</span>${escapeHtml(diffCase.baseline_output)} · ${fmt.score(diffCase.baseline_score)}</p>
              <p><span>${t("candidate")}</span>${escapeHtml(diffCase.candidate_output)} · ${fmt.score(diffCase.candidate_score)}</p>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ---------------------------------------------------------------------------
  // Live runner via SSE
  // ---------------------------------------------------------------------------

  function fillLiveSelects() {
    const promptSel = $("#livePrompt");
    const modelSel = $("#liveModel");
    const datasetSel = $("#liveDataset");
    if (!promptSel || !modelSel || !datasetSel) return;
    promptSel.innerHTML = INITIAL.prompts
      .map((prompt) => `<option value="${prompt.id}">${prompt.name} · v${prompt.version}</option>`)
      .join("");
    modelSel.innerHTML = INITIAL.models
      .map((model) => `<option value="${model.id}">${model.name}</option>`)
      .join("");
    datasetSel.innerHTML = INITIAL.datasets
      .map(
        (dataset) =>
          `<option value="${dataset.id}">${state.lang === "ru" ? dataset.name_ru : dataset.name}</option>`,
      )
      .join("");
    promptSel.value = "chain_of_thought";
    modelSel.value = "claude-opus-4.7";
    datasetSel.value = state.activeDatasetId;
    $("#liveProgressLabel").textContent = t("runIdle");
  }

  let activeStream = null;
  function startLiveRun() {
    if (activeStream) {
      activeStream.close();
      activeStream = null;
    }
    const promptId = $("#livePrompt").value;
    const modelId = $("#liveModel").value;
    const datasetId = $("#liveDataset").value;
    const casesNode = $("#liveCases");
    const summaryNode = $("#liveSummary");
    const templateNode = $("#liveTemplate");
    const progressFill = $("#liveProgressFill");
    const progressLabel = $("#liveProgressLabel");
    casesNode.innerHTML = "";
    summaryNode.innerHTML = "";
    summaryNode.classList.remove("visible");
    progressFill.style.width = "0%";
    progressLabel.textContent = t("streaming");
    templateNode.classList.remove("visible");

    const url = `/api/run/stream?prompt_id=${encodeURIComponent(promptId)}&model_id=${encodeURIComponent(modelId)}&dataset_id=${encodeURIComponent(datasetId)}`;
    const stream = new EventSource(url);
    activeStream = stream;
    let casesTotal = 0;
    let casesDone = 0;
    let totalCost = 0;
    let totalLatency = 0;
    let runningTokens = 0;

    stream.addEventListener("start", (event) => {
      const data = JSON.parse(event.data);
      casesTotal = data.cases_total;
      templateNode.classList.add("visible");
      templateNode.textContent = `${t("template")}\n\n${data.filled_template_preview}`;
      progressLabel.textContent = `${t("streaming")} · ${t("casesProgress", { done: 0, total: casesTotal })}`;
    });

    stream.addEventListener("case", (event) => {
      const data = JSON.parse(event.data);
      casesDone += 1;
      totalCost += data.cost_usd;
      totalLatency += data.latency_ms;
      runningTokens += data.tokens_in + data.tokens_out;
      progressFill.style.width = `${(casesDone / casesTotal) * 100}%`;
      progressLabel.textContent = `${t("streaming")} · ${t("casesProgress", { done: casesDone, total: casesTotal })}`;
      const passed = data.metrics.passed >= 1.0;
      const node = document.createElement("div");
      node.className = "live-case";
      node.innerHTML = `
        <div class="case-head">
          <h4>${escapeHtml(data.case_id)} · ${t(data.difficulty)}</h4>
          <span class="badge ${passed ? "pass" : "fail"}">${passed ? t("pass") : t("fail")} · ${fmt.score(data.metrics.composite_score)}</span>
        </div>
        <div class="case-body">
          <p><span>${t("input")}</span>${escapeHtml(data.input)}</p>
          <p><span>${t("output")}</span>${escapeHtml(data.output)}</p>
        </div>
        <div class="case-chips">
          <span class="chip"><strong>F1</strong>${data.metrics.token_f1.toFixed(3)}</span>
          <span class="chip"><strong>SIM</strong>${data.metrics.semantic_similarity.toFixed(3)}</span>
          <span class="chip latency"><strong>${fmt.ms(data.latency_ms)}</strong></span>
          <span class="chip cost"><strong>${fmt.money(data.cost_usd)}</strong></span>
        </div>
      `;
      casesNode.appendChild(node);
    });

    stream.addEventListener("done", (event) => {
      const data = JSON.parse(event.data);
      progressLabel.textContent = `${t("runCompleted")} · ${fmt.score(data.aggregate.composite_score)}`;
      progressFill.style.width = "100%";
      summaryNode.classList.add("visible");
      const stats = [
        { label: t("compositeScore"), value: fmt.score(data.aggregate.composite_score) },
        { label: t("passRate"), value: fmt.pct(data.aggregate.pass_rate) },
        { label: t("totalCost"), value: fmt.money(data.totals.cost_usd) },
        { label: t("p50"), value: fmt.ms(data.totals.p50_latency_ms) },
      ];
      summaryNode.innerHTML = stats
        .map(
          (item) => `
            <div class="stat">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </div>
          `,
        )
        .join("");
      stream.close();
      activeStream = null;
    });

    stream.onerror = () => {
      progressLabel.textContent = "—";
      stream.close();
      activeStream = null;
    };
  }

  // ---------------------------------------------------------------------------
  // Prompt registry + Model fleet
  // ---------------------------------------------------------------------------

  function renderPrompts() {
    const node = $("#promptList");
    if (!node) return;
    const prompts = INITIAL.prompts || [];
    node.innerHTML = prompts.map(renderPromptItem).join("");
  }

  function renderPromptItem(prompt) {
    const biases = prompt.domain_bias || {};
    const biasHtml = Object.entries(biases)
      .map(([domain, value]) => {
        const tone = value > 0.02 ? "up" : value < -0.02 ? "down" : "flat";
        const display = `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
        return `
          <div class="bias ${tone}">
            <span>${DOMAIN_LABEL[state.lang][domain] || domain}</span>
            <strong>${display}</strong>
          </div>
        `;
      })
      .join("");
    return `
      <div class="prompt-item">
        <div class="case-head">
          <h4>${prompt.name} · v${prompt.version}</h4>
          <span class="badge">${prompt.tokens_overhead} ${t("tokens")}</span>
        </div>
        <p class="muted" style="margin-top:8px;">${prompt.description}</p>
        <div class="template">${escapeHtml(prompt.template)}</div>
        <p class="muted" style="margin-top:14px;">${t("domainBias")}</p>
        <div class="prompt-bias">${biasHtml}</div>
      </div>
    `;
  }

  function renderModels() {
    const node = $("#modelList");
    if (!node) return;
    const models = INITIAL.models || [];
    node.innerHTML = models
      .map(function renderModelItem(model) {
        const status = model.status || "current";
        const source = model.source_url
          ? `<a class="source-link" href="${escapeHtml(model.source_url)}" target="_blank" rel="noreferrer">${t("source")}</a>`
          : "";
        return `
          <div class="model-item">
            <div class="case-head">
              <h4>${model.name}</h4>
              <div class="case-actions">
                <span class="badge">${model.provider}</span>
                <span class="badge status-${escapeHtml(status)}">${escapeHtml(status)}</span>
              </div>
            </div>
            <div class="model-meta">
              <span>${t("released")}: ${escapeHtml(model.released || "—")}</span>
              <span>${t("context")}: ${fmt.tokens(model.context_window)}</span>
              <span>${t("maxOutput")}: ${fmt.tokens(model.max_output_tokens)}</span>
              <span>${t("latencyBand")}: ${model.latency_ms[0]}–${model.latency_ms[1]} ms</span>
              <span>${t("perKIn")}: ${fmt.money(model.cost_in_per_1k)}</span>
              <span>${t("perKOut")}: ${fmt.money(model.cost_out_per_1k)}</span>
            </div>
            <p class="pricing-basis">${t("pricingBasis")}: ${escapeHtml(model.pricing_basis || "—")} ${source}</p>
            <p class="notes">${model.notes}</p>
          </div>
        `;
      })
      .join("");
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function renderAll() {
    renderStats();
    renderHeroChampion();
    renderDatasetTabs();
    renderLeaderboard();
    renderRegressionSelects();
    renderPrompts();
    renderModels();
    fillLiveSelects();
  }

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------

  function bindNav() {
    const themeButton = $("#themeToggle");
    const langButton = $("#langToggle");
    if (themeButton) {
      themeButton.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        localStorage.setItem("pf:theme", state.theme);
        applyTheme();
      });
    }
    if (langButton) {
      langButton.addEventListener("click", () => {
        state.lang = state.lang === "ru" ? "en" : "ru";
        localStorage.setItem("pf:lang", state.lang);
        applyLang();
      });
    }
    const diffButton = $("#diffRun");
    if (diffButton) diffButton.addEventListener("click", runDiff);
    const liveButton = $("#liveRun");
    if (liveButton) liveButton.addEventListener("click", startLiveRun);
    const yearNode = $("#year");
    if (yearNode) yearNode.textContent = String(new Date().getFullYear());
  }

  applyTheme();
  applyLang();
  bindNav();
})();
