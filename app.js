(function () {
  "use strict";

  var STORAGE_KEY = "study-plan-2027-2028:v1";
  var STATUSES = ["未开始", "准备中", "进行中", "已完成", "暂缓"];
  var ACTIVE_STATUSES = ["未开始", "准备中", "进行中"];
  var CATEGORIES = ["考研", "408", "数学", "英语", "政治", "竞赛", "科研", "GPA", "其他"];
  var PRIORITIES = ["S", "A", "B"];
  var PRIORITY_ORDER = { S: 0, A: 1, B: 2 };
  var PRIORITY_LABEL = { S: "S 级 · 核心主线", A: "A 级 · 重点争取", B: "B 级 · 兼顾目标" };
  var TAB_NAMES = ["focus", "timeline", "tracker", "memos", "time", "checkin"];
  var MEMO_YEARS = [2027, 2028];
  var QUARTERS = [1, 2, 3, 4];
  var QUARTER_MONTHS = { 1: "1—3 月", 2: "4—6 月", 3: "7—9 月", 4: "10—12 月" };
  var MS_DAY = 86400000;
  var OPEN_CARD_LIMIT = 40;
  var CHECKIN_MAX_HOURS = 24;

  var els = {};
  var state = null;
  var editingId = null;
  var lastFocused = null;
  var toastTimer = null;
  var saveTimer = null;
  var budgetSaveTimer = null;
  var checkinFieldsRendered = false;
  var storageError = "";
  var saveFailureShown = false;
  var openCards = new Set();

  var ui = {
    activeTab: "focus",
    focusPriority: "all",
    focusStatus: "all",
    trackerSearch: "",
    trackerCategory: "all",
    trackerStatus: "all",
    trackerPriority: "all",
    trackerSort: "default",
    timelineCategory: "all",
    timelineGroup: "quarter",
    editingMemoId: null
  };

  var dateControls = {};

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    cacheElements();

    if (!window.INITIAL_DATA) {
      showFatal("初始数据未加载。请确认 data.js 与 index.html 在同一目录。");
      return;
    }

    state = loadState();
    bindEvents();
    initCheckin();
    renderAll();
    switchTab(getInitialTab(), true);

    if (storageError) {
      setSaveStatus("error");
      showToast(storageError);
    }
  }

  function cacheElements() {
    els.tabs = Array.prototype.slice.call(document.querySelectorAll(".tab[data-tab]"));
    els.panels = Array.prototype.slice.call(document.querySelectorAll(".panel[data-panel]"));
    els.tabbar = document.querySelector(".tabbar-inner");

    els.goalSummary = document.getElementById("goal-summary");
    els.goalCount = document.getElementById("goal-count");
    els.goalGroups = document.getElementById("goal-groups");
    els.focusDate = document.getElementById("focus-date");
    els.focusPriorityFilter = document.getElementById("focus-priority-filter");
    els.focusStatusFilter = document.getElementById("focus-status-filter");
    els.focusCount = document.getElementById("focus-count");
    els.focusReset = document.getElementById("focus-reset");
    els.focusList = document.getElementById("focus-list");

    els.trackerSearch = document.getElementById("tracker-search");
    els.trackerCategory = document.getElementById("tracker-category");
    els.trackerStatus = document.getElementById("tracker-status");
    els.trackerPriority = document.getElementById("tracker-priority");
    els.trackerSort = document.getElementById("tracker-sort");
    els.trackerCount = document.getElementById("tracker-count");
    els.trackerReset = document.getElementById("tracker-reset");
    els.trackerList = document.getElementById("tracker-list");
    els.addPlan = document.getElementById("add-plan");

    els.timelineGroupMode = document.getElementById("timeline-group-mode");
    els.timelineCategoryFilter = document.getElementById("timeline-category-filter");
    els.timelineCount = document.getElementById("timeline-count");
    els.timelineReset = document.getElementById("timeline-reset");
    els.timelineGroups = document.getElementById("timeline-groups");

    els.memoSummary = document.getElementById("memo-summary");
    els.memoYears = document.getElementById("memo-years");

    els.timeMotto = document.getElementById("time-motto");
    els.budgetGrid = document.getElementById("budget-grid");
    els.scheduleTitle = document.getElementById("schedule-title");
    els.scheduleNote = document.getElementById("schedule-note");
    els.scheduleTable = document.getElementById("schedule-table");
    els.copySchedule = document.getElementById("copy-schedule");

    els.checkinSummary = document.getElementById("checkin-summary");
    els.checkinDate = document.getElementById("checkin-date");
    els.checkinForm = document.getElementById("checkin-form");
    els.checkinTitle = document.getElementById("checkin-title");
    els.checkinNumberFields = document.getElementById("checkin-number-fields");
    els.checkinTextFields = document.getElementById("checkin-text-fields");
    els.checkinError = document.getElementById("checkin-error");
    els.checkinDelete = document.getElementById("checkin-delete");
    els.checkinSaveNote = document.getElementById("checkin-save-note");
    els.checkinSub = document.getElementById("checkin-sub");
    els.checkinHistory = document.getElementById("checkin-history");
    els.checkinStatsDays = document.getElementById("stats-days");
    els.statHours = document.getElementById("stat-hours");
    els.statCompletion = document.getElementById("stat-completion");
    els.statStreak = document.getElementById("stat-streak");
    els.historyCount = document.getElementById("history-count");

    els.openData = document.getElementById("open-data");
    els.dataModal = document.getElementById("data-modal");
    els.dataSummary = document.getElementById("data-summary");
    els.exportData = document.getElementById("export-data");
    els.importData = document.getElementById("import-data");
    els.importFile = document.getElementById("import-file");
    els.resetData = document.getElementById("reset-data");
    els.dataError = document.getElementById("data-error");

    els.planModal = document.getElementById("plan-modal");
    els.planForm = document.getElementById("plan-form");
    els.planId = document.getElementById("plan-id");
    els.planName = document.getElementById("plan-name");
    els.planCategory = document.getElementById("plan-category");
    els.planPriority = document.getElementById("plan-priority");
    els.planStatus = document.getElementById("plan-status");
    els.planTargetField = document.getElementById("plan-target-field");
    els.planTarget = document.getElementById("plan-target");
    els.planNote = document.getElementById("plan-note");
    els.planDelete = document.getElementById("plan-delete");
    els.planFormError = document.getElementById("plan-form-error");
    els.modalTitle = document.getElementById("modal-title");
    els.modalEyebrow = document.getElementById("modal-eyebrow");

    dateControls.start = {
      input: document.getElementById("plan-start"),
      month: document.getElementById("plan-start-month")
    };
    dateControls.end = {
      input: document.getElementById("plan-end"),
      month: document.getElementById("plan-end-month")
    };
    dateControls.due = {
      input: document.getElementById("plan-due"),
      month: document.getElementById("plan-due-month")
    };

    els.saveIndicator = document.getElementById("save-indicator");
    els.saveText = document.getElementById("save-text");
    els.toast = document.getElementById("toast");
  }

  function bindEvents() {
    els.tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        switchTab(tab.dataset.tab);
      });
    });

    els.tabbar.addEventListener("keydown", handleTabKeydown);

    els.focusPriorityFilter.addEventListener("click", function (event) {
      var button = event.target.closest(".chip[data-value]");
      if (!button || !els.focusPriorityFilter.contains(button)) return;
      ui.focusPriority = button.dataset.value;
      syncChips(els.focusPriorityFilter, ui.focusPriority);
      renderFocus();
    });

    els.focusStatusFilter.addEventListener("click", function (event) {
      var button = event.target.closest(".chip[data-value]");
      if (!button || !els.focusStatusFilter.contains(button)) return;
      ui.focusStatus = button.dataset.value;
      syncChips(els.focusStatusFilter, ui.focusStatus);
      renderFocus();
    });

    els.focusReset.addEventListener("click", function () {
      ui.focusPriority = "all";
      ui.focusStatus = "all";
      syncChips(els.focusPriorityFilter, "all");
      syncChips(els.focusStatusFilter, "all");
      renderFocus();
    });

    els.focusList.addEventListener("toggle", function (event) {
      var card = event.target;
      if (!card.classList || !card.classList.contains("focus-card")) return;
      if (card.open) {
        openCards.add(card.dataset.id);
        if (openCards.size > OPEN_CARD_LIMIT) {
          openCards = new Set(Array.from(openCards).slice(-OPEN_CARD_LIMIT));
        }
      } else {
        openCards.delete(card.dataset.id);
      }
    }, true);

    els.focusList.addEventListener("click", function (event) {
      var button = event.target.closest("[data-action='edit']");
      if (!button || !els.focusList.contains(button)) return;
      event.preventDefault();
      openPlanModal(button.dataset.id);
    });

    els.goalGroups.addEventListener("click", function (event) {
      var button = event.target.closest("[data-goal-id]");
      if (!button || !els.goalGroups.contains(button)) return;
      openPlanModal(button.dataset.goalId);
    });

    els.trackerSearch.addEventListener("input", function () {
      ui.trackerSearch = els.trackerSearch.value;
      renderTracker();
    });

    [els.trackerCategory, els.trackerStatus, els.trackerPriority, els.trackerSort].forEach(function (select) {
      select.addEventListener("change", function () {
        ui.trackerCategory = els.trackerCategory.value;
        ui.trackerStatus = els.trackerStatus.value;
        ui.trackerPriority = els.trackerPriority.value;
        ui.trackerSort = els.trackerSort.value;
        renderTracker();
      });
    });

    els.trackerReset.addEventListener("click", function () {
      ui.trackerSearch = "";
      ui.trackerCategory = "all";
      ui.trackerStatus = "all";
      ui.trackerPriority = "all";
      ui.trackerSort = "default";
      els.trackerSearch.value = "";
      els.trackerCategory.value = "all";
      els.trackerStatus.value = "all";
      els.trackerPriority.value = "all";
      els.trackerSort.value = "default";
      renderTracker();
    });

    els.addPlan.addEventListener("click", function () {
      openPlanModal(null);
    });

    els.timelineGroupMode.addEventListener("click", function (event) {
      var button = event.target.closest("[data-group]");
      if (!button || !els.timelineGroupMode.contains(button)) return;
      ui.timelineGroup = button.dataset.group === "month" ? "month" : "quarter";
      syncTimelineGroupButtons();
      renderTimeline();
    });

    els.timelineCategoryFilter.addEventListener("click", function (event) {
      var button = event.target.closest(".chip[data-value]");
      if (!button || !els.timelineCategoryFilter.contains(button)) return;
      ui.timelineCategory = button.dataset.value;
      syncChips(els.timelineCategoryFilter, ui.timelineCategory);
      renderTimeline();
    });

    els.timelineReset.addEventListener("click", function () {
      ui.timelineCategory = "all";
      syncChips(els.timelineCategoryFilter, "all");
      renderTimeline();
    });

    els.timelineGroups.addEventListener("change", function (event) {
      var select = event.target.closest(".timeline-status");
      if (!select || !els.timelineGroups.contains(select)) return;
      quickChangeStatus(select.dataset.id, select.value);
    });

    els.memoYears.addEventListener("change", handleMemoChange);
    els.memoYears.addEventListener("click", handleMemoClick);
    els.memoYears.addEventListener("submit", handleMemoSubmit);
    els.memoYears.addEventListener("keydown", handleMemoKeydown);

    els.budgetGrid.addEventListener("input", handleBudgetInput);
    els.budgetGrid.addEventListener("change", handleBudgetChange);
    els.copySchedule.addEventListener("click", copyTodaySchedule);

    els.checkinDate.addEventListener("change", handleCheckinDateChange);
    els.checkinForm.addEventListener("submit", handleCheckinSubmit);
    els.checkinForm.addEventListener("input", hideCheckinError);
    els.checkinDelete.addEventListener("click", handleCheckinDelete);
    els.checkinHistory.addEventListener("click", handleCheckinHistoryClick);

    els.openData.addEventListener("click", openDataModal);
    els.dataModal.querySelectorAll("[data-close='data']").forEach(function (button) {
      button.addEventListener("click", closeDataModal);
    });
    els.exportData.addEventListener("click", exportData);
    els.importData.addEventListener("click", function () {
      els.importFile.click();
    });
    els.importFile.addEventListener("change", handleImportFile);
    els.resetData.addEventListener("click", handleResetData);

    els.trackerList.addEventListener("click", function (event) {
      var button = event.target.closest("[data-action]");
      if (!button || !els.trackerList.contains(button)) return;
      var id = button.dataset.id;
      if (button.dataset.action === "edit") {
        openPlanModal(id);
      } else if (button.dataset.action === "delete") {
        deletePlan(id);
      }
    });

    els.trackerList.addEventListener("change", function (event) {
      var select = event.target.closest(".status-select");
      if (!select || !els.trackerList.contains(select)) return;
      quickChangeStatus(select.dataset.id, select.value);
    });

    els.planModal.querySelectorAll("[data-close='modal']").forEach(function (button) {
      button.addEventListener("click", closePlanModal);
    });

    els.planForm.addEventListener("submit", handleFormSubmit);
    els.planForm.addEventListener("input", function () {
      hideFormError();
    });

    els.planDelete.addEventListener("click", function () {
      if (editingId) deletePlan(editingId);
    });

    document.addEventListener("keydown", handleDocumentKeydown);

    window.addEventListener("storage", function (event) {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        state = normalizeState(JSON.parse(event.newValue));
        renderAll();
        showToast("已同步其他页面中的修改");
      } catch (error) {
        // Ignore invalid data written by another context.
      }
    });
  }

  function handleTabKeydown(event) {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].indexOf(event.key) === -1) {
      return;
    }

    event.preventDefault();
    var currentIndex = els.tabs.findIndex(function (tab) {
      return tab.dataset.tab === ui.activeTab;
    });
    if (currentIndex < 0) currentIndex = 0;

    var nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % els.tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + els.tabs.length) % els.tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = els.tabs.length - 1;

    switchTab(els.tabs[nextIndex].dataset.tab);
    els.tabs[nextIndex].focus();
  }

  function handleDocumentKeydown(event) {
    var activeModal = null;
    var closeModal = null;

    if (!els.planModal.hidden) {
      activeModal = els.planModal;
      closeModal = closePlanModal;
    } else if (els.dataModal && !els.dataModal.hidden) {
      activeModal = els.dataModal;
      closeModal = closeDataModal;
    }

    if (!activeModal) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    var focusable = Array.prototype.slice.call(
      activeModal.querySelectorAll("button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])")
    ).filter(function (element) {
      return element.offsetParent !== null;
    });

    if (!focusable.length) return;

    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function switchTab(name, skipHistory) {
    if (TAB_NAMES.indexOf(name) === -1) name = "focus";
    ui.activeTab = name;

    els.tabs.forEach(function (tab) {
      var active = tab.dataset.tab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });

    els.panels.forEach(function (panel) {
      var active = panel.dataset.panel === name;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });

    if (!skipHistory) {
      try {
        history.replaceState(null, "", "#" + name);
      } catch (error) {
        // file:// pages may restrict history state in some browsers.
      }
    }
  }

  function getInitialTab() {
    var hash = window.location.hash.replace("#", "");
    return TAB_NAMES.indexOf(hash) !== -1 ? hash : "focus";
  }

  function loadState() {
    var raw = null;

    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      storageError = "浏览器禁止读取本地存储，修改可能无法保留。";
    }

    if (raw) {
      try {
        return normalizeState(JSON.parse(raw));
      } catch (error) {
        storageError = "本地数据无法解析，已载入初始数据；请勿在未备份时继续修改。";
      }
    }

    var seed = cloneInitial();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    } catch (error) {
      storageError = "浏览器禁止写入本地存储，修改可能无法保留。";
    }
    return seed;
  }

  function cloneInitial() {
    return JSON.parse(JSON.stringify(window.INITIAL_DATA));
  }

  function normalizeState(input) {
    var base = cloneInitial();
    if (!input || typeof input !== "object") return base;

    return {
      schemaVersion: input.schemaVersion || base.schemaVersion,
      meta: Object.assign({}, base.meta, input.meta || {}),
      strategyTiers: Array.isArray(input.strategyTiers) ? input.strategyTiers : base.strategyTiers,
      plans: Array.isArray(input.plans) ? input.plans : base.plans,
      memos: Array.isArray(input.memos) ? input.memos : base.memos,
      budgets: Array.isArray(input.budgets) ? input.budgets : base.budgets,
      dayTemplates: Array.isArray(input.dayTemplates) ? input.dayTemplates : base.dayTemplates,
      reviewFields: input.reviewFields && typeof input.reviewFields === "object" ? input.reviewFields : base.reviewFields,
      checkins: Array.isArray(input.checkins) ? input.checkins : [],
      weeklyReviews: Array.isArray(input.weeklyReviews) ? input.weeklyReviews : []
    };
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSaveStatus("saved");
      return true;
    } catch (error) {
      setSaveStatus("error");
      if (!saveFailureShown) {
        saveFailureShown = true;
        showToast("本地保存失败。请检查浏览器是否允许 localStorage。");
      }
      return false;
    }
  }

  function setSaveStatus(mode) {
    window.clearTimeout(saveTimer);
    els.saveIndicator.classList.remove("is-saving", "is-error");

    if (mode === "error") {
      els.saveIndicator.classList.add("is-error");
      els.saveText.textContent = "保存失败";
      return;
    }

    if (mode === "saving") {
      els.saveIndicator.classList.add("is-saving");
      els.saveText.textContent = "保存中";
      return;
    }

    els.saveText.textContent = "已保存";
    saveTimer = window.setTimeout(function () {
      els.saveText.textContent = "本机保存";
    }, 1500);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.hidden = false;
    toastTimer = window.setTimeout(function () {
      els.toast.hidden = true;
    }, 2400);
  }

  function showFatal(message) {
    var main = document.getElementById("main-content");
    if (!main) return;
    main.innerHTML =
      '<div class="empty-state" style="margin-top:40px"><strong>页面无法初始化</strong><p>' +
      escapeHTML(message) +
      "</p></div>";
  }

  function renderAll() {
    renderGoals();
    renderFocus();
    renderTracker();
    renderTimeline();
    renderMemos();
    renderTimePlanning();
    renderCheckin();
    renderFocusDate();
  }

  function renderFocusDate() {
    try {
      var formatter = new Intl.DateTimeFormat("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "short"
      });
      els.focusDate.textContent = "今天 · " + formatter.format(new Date());
    } catch (error) {
      els.focusDate.textContent = "今天";
    }
  }

  function renderGoals() {
    var goals = state.plans.filter(function (plan) {
      return plan.kind === "goal";
    });

    els.goalCount.textContent = String(goals.length);

    if (!goals.length) {
      els.goalGroups.innerHTML = '<div class="empty-state"><strong>暂无年度目标</strong><p>可在计划追踪中新增计划。</p></div>';
      return;
    }

    els.goalGroups.innerHTML = PRIORITIES.map(function (priority) {
      var group = goals.filter(function (goal) {
        return goal.priority === priority;
      });
      if (!group.length) return "";

      return (
        '<section class="goal-group">' +
        '<div class="goal-group-head">' +
        '<span class="priority-badge priority-' + priority + '">' + priority + "</span>" +
        "<h3>" + escapeHTML(PRIORITY_LABEL[priority]) + "</h3>" +
        "</div>" +
        group.map(renderGoalItem).join("") +
        "</section>"
      );
    }).join("");
  }

  function renderGoalItem(goal) {
    var target = goal.target ? '<span class="goal-target">' + escapeHTML(goal.target) + "</span>" : "";
    return (
      '<button class="goal-item" type="button" data-goal-id="' + escapeHTML(goal.id) + '">' +
      '<span class="goal-name">' + escapeHTML(goal.name) + "</span>" +
      target +
      '<span class="goal-item-foot">' +
      statusBadge(goal.status) +
      (goal.originalStatus ? '<span class="goal-target">原状态：' + escapeHTML(goal.originalStatus) + "</span>" : "") +
      "</span>" +
      "</button>"
    );
  }

  function renderFocus() {
    var allActive = state.plans.filter(function (plan) {
      return plan.kind === "stage" && ACTIVE_STATUSES.indexOf(plan.status) !== -1;
    });

    var list = allActive.filter(function (plan) {
      if (ui.focusPriority !== "all" && plan.priority !== ui.focusPriority) return false;
      if (ui.focusStatus !== "all" && plan.status !== ui.focusStatus) return false;
      return true;
    }).sort(compareFocusPlans);

    var overdueCount = list.filter(isOverdue).length;
    var filterText = "";
    if (ui.focusPriority !== "all") filterText += " · 优先级 " + ui.focusPriority;
    if (ui.focusStatus !== "all") filterText += " · " + ui.focusStatus;
    els.focusCount.textContent =
      "显示 " + list.length + " 项 / 共 " + allActive.length + " 项" +
      (overdueCount ? " · 已逾期 " + overdueCount + " 项" : "") + filterText;

    var hasFilter = ui.focusPriority !== "all" || ui.focusStatus !== "all";

    if (!list.length) {
      els.focusList.innerHTML =
        '<div class="empty-state">' +
        "<strong>" + (hasFilter ? "没有符合筛选条件的阶段" : "当前没有需要关注的阶段") + "</strong>" +
        "<p>" + (hasFilter ? "调整优先级或状态筛选后再看。" : "所有阶段都已完成或暂缓，或还没有新增阶段计划。") + "</p>" +
        "</div>";
      return;
    }

    els.focusList.innerHTML = list.map(renderFocusCard).join("");
  }

  function renderFocusCard(plan) {
    var overdue = isOverdue(plan);
    var soon = !overdue && isSoon(plan);
    var flags = [];

    if (overdue) {
      flags.push('<span class="flag flag-overdue">已逾期 ' + overdueDays(plan) + " 天</span>");
    } else if (soon) {
      flags.push('<span class="flag flag-soon">' + escapeHTML(dueLabel(plan)) + "</span>");
    }
    if (plan.important) {
      flags.push('<span class="flag flag-important">重点节点</span>');
    }

    var note = plan.note || plan.acceptance || "";
    var timeNote = plan.timeNote
      ? '<span title="' + escapeHTML(plan.timeNote) + '">' + escapeHTML(plan.timeNote) + "</span>"
      : "";
    var tasks = Array.isArray(plan.tasks) ? plan.tasks.filter(Boolean) : [];
    var tasksHTML = tasks.length
      ? "<ul>" + tasks.map(function (task) { return "<li>" + escapeHTML(task) + "</li>"; }).join("") + "</ul>"
      : "<p>暂无任务记录。</p>";
    var noteHTML = plan.note
      ? '<div class="detail-block detail-note"><h4>备注</h4><p>' + escapeHTML(plan.note) + "</p></div>"
      : "";

    return (
      '<details class="focus-card priority-' + escapeHTML(plan.priority) + (overdue ? " is-overdue" : "") + '"' +
      ' data-id="' + escapeHTML(plan.id) + '"' + (openCards.has(plan.id) ? " open" : "") + ">" +
      '<summary class="focus-summary">' +
      '<span class="focus-top">' +
      '<span class="focus-title-wrap">' +
      '<span class="priority-badge priority-' + escapeHTML(plan.priority) + '">' + escapeHTML(plan.priority) + " 级</span>" +
      '<span class="focus-title">' + escapeHTML(plan.name) + "</span>" +
      "</span>" +
      statusBadge(plan.status) +
      "</span>" +
      '<span class="focus-meta">' +
      "<span>" + escapeHTML(plan.category) + "</span>" +
      (plan.phase ? "<span>" + escapeHTML(plan.phase) + "</span>" : "") +
      "<span>" + escapeHTML(formatFocusPeriod(plan)) + "</span>" +
      timeNote +
      "</span>" +
      (note ? '<span class="focus-note">' + escapeHTML(note) + "</span>" : "") +
      (flags.length ? '<span class="focus-flags">' + flags.join("") + "</span>" : "") +
      "</summary>" +
      '<div class="focus-detail">' +
      '<div class="focus-detail-grid">' +
      '<div class="detail-block"><h4>核心任务</h4>' + tasksHTML + "</div>" +
      '<div class="detail-block"><h4>验收标准</h4><p>' + escapeHTML(plan.acceptance || "未填写验收标准。") + "</p></div>" +
      "</div>" +
      noteHTML +
      '<div class="detail-actions">' +
      '<button class="button ghost" type="button" data-action="edit" data-id="' + escapeHTML(plan.id) + '">编辑计划</button>' +
      "</div>" +
      "</div>" +
      "</details>"
    );
  }

  function compareFocusPlans(a, b) {
    var rankA = focusRank(a);
    var rankB = focusRank(b);
    if (rankA !== rankB) return rankA - rankB;

    var dueA = planDue(a);
    var dueB = planDue(b);
    var dueTimeA = dueA ? dueA.getTime() : Infinity;
    var dueTimeB = dueB ? dueB.getTime() : Infinity;
    if (dueTimeA !== dueTimeB) return dueTimeA - dueTimeB;

    var startA = planStart(a);
    var startB = planStart(b);
    var startTimeA = startA ? startA.getTime() : Infinity;
    var startTimeB = startB ? startB.getTime() : Infinity;
    if (startTimeA !== startTimeB) return startTimeA - startTimeB;

    var priorityDiff = priorityValue(a.priority) - priorityValue(b.priority);
    if (priorityDiff !== 0) return priorityDiff;

    return String(a.name).localeCompare(String(b.name), "zh-CN");
  }

  function focusRank(plan) {
    if (isOverdue(plan)) return 0;
    var due = planDue(plan);
    if (due) {
      var days = daysUntil(due);
      if (days >= 0 && days <= 7) return 1;
    }
    if (plan.status === "进行中") return 2;

    var start = planStart(plan);
    var due = planDue(plan);
    var today = todayStart().getTime();

    if (start && start.getTime() <= today && (!due || startOfDay(due).getTime() >= today)) {
      return 2;
    }

    if (start && start.getTime() > today) return 3;
    return 4;
  }

  function renderTracker() {
    var list = getTrackerPlans();
    var filtered = hasTrackerFilter();
    var overdue = list.filter(isOverdue).length;

    els.trackerCount.textContent =
      "显示 " + list.length + " 项 / 共 " + state.plans.length + " 项" +
      (overdue ? " · 已逾期 " + overdue + " 项" : "");

    if (!list.length) {
      els.trackerList.innerHTML =
        '<div class="tracker-empty">' +
        (filtered ? "没有符合筛选条件的计划。调整筛选或清除条件后再看。" : "还没有计划。点击“新增计划”开始记录。") +
        "</div>";
      return;
    }

    els.trackerList.innerHTML = list.map(renderTrackerRow).join("");
  }

  function renderTrackerRow(plan) {
    var overdue = isOverdue(plan);
    var completed = plan.status === "已完成";
    var sub = plan.note || plan.acceptance || plan.target || (plan.kind === "goal" ? "年度目标" : "阶段计划");
    var statusOptions = STATUSES.map(function (status) {
      return '<option value="' + escapeHTML(status) + '"' +
        (status === plan.status ? " selected" : "") +
        ">" + escapeHTML(status) + "</option>";
    }).join("");

    return (
      '<article class="tracker-row' +
      (overdue ? " is-overdue" : "") +
      (completed ? " is-completed" : "") +
      '" data-id="' + escapeHTML(plan.id) + '">' +
      '<div class="plan-main">' +
      '<div class="plan-title-row">' +
      '<span class="plan-name" title="' + escapeHTML(plan.name) + '">' + escapeHTML(plan.name) + "</span>" +
      '<span class="kind-badge ' + (plan.kind === "goal" ? "kind-goal" : "") + '">' +
      (plan.kind === "goal" ? "年度" : "阶段") +
      "</span>" +
      "</div>" +
      '<p class="plan-sub" title="' + escapeHTML(sub) + '">' + escapeHTML(sub) + "</p>" +
      "</div>" +
      '<div class="cell-category">' + escapeHTML(plan.category) + "</div>" +
      '<div class="cell-priority">' + priorityBadge(plan.priority) + "</div>" +
      '<div class="cell-dates tracker-dates" title="' + escapeHTML(plan.timeNote || plan.note || "") + '">' +
      formatTrackerDates(plan) +
      "</div>" +
      '<div class="cell-status">' +
      '<select class="status-select" data-id="' + escapeHTML(plan.id) + '" data-status="' + escapeHTML(plan.status) + '" aria-label="修改“' + escapeHTML(plan.name) + '”的状态">' +
      statusOptions +
      "</select>" +
      "</div>" +
      '<div class="cell-actions">' +
      '<button class="row-action" type="button" data-action="edit" data-id="' + escapeHTML(plan.id) + '">编辑</button>' +
      '<button class="row-action is-danger" type="button" data-action="delete" data-id="' + escapeHTML(plan.id) + '">删除</button>' +
      "</div>" +
      "</article>"
    );
  }

  function getTrackerPlans() {
    var query = ui.trackerSearch.trim().toLocaleLowerCase("zh-CN");

    return state.plans.filter(function (plan) {
      if (ui.trackerCategory !== "all" && plan.category !== ui.trackerCategory) return false;
      if (ui.trackerStatus !== "all" && plan.status !== ui.trackerStatus) return false;
      if (ui.trackerPriority !== "all" && plan.priority !== ui.trackerPriority) return false;
      if (query && String(plan.name).toLocaleLowerCase("zh-CN").indexOf(query) === -1) return false;
      return true;
    }).sort(getTrackerComparator(ui.trackerSort));
  }

  function getTrackerComparator(sort) {
    if (sort === "start") {
      return function (a, b) {
        return compareNumber(startValue(a), startValue(b)) ||
          compareNumber(priorityValue(a.priority), priorityValue(b.priority)) ||
          compareName(a, b);
      };
    }

    if (sort === "due") {
      return function (a, b) {
        return compareNumber(dueValue(a), dueValue(b)) ||
          compareNumber(startValue(a), startValue(b)) ||
          compareNumber(priorityValue(a.priority), priorityValue(b.priority)) ||
          compareName(a, b);
      };
    }

    if (sort === "priority") {
      return function (a, b) {
        return compareNumber(priorityValue(a.priority), priorityValue(b.priority)) ||
          compareNumber(startValue(a), startValue(b)) ||
          compareNumber(endValue(a), endValue(b)) ||
          compareName(a, b);
      };
    }

    if (sort === "name") {
      return compareName;
    }

    return function (a, b) {
      return compareNumber(startValue(a), startValue(b)) ||
        compareNumber(endValue(a), endValue(b)) ||
        compareNumber(priorityValue(a.priority), priorityValue(b.priority)) ||
        compareName(a, b);
    };
  }

  function startValue(plan) {
    var date = parseDateValue(plan.start, false);
    return date ? date.getTime() : Infinity;
  }

  function endValue(plan) {
    if (plan.end) {
      var end = parseDateValue(plan.end, true);
      return end ? end.getTime() : Infinity;
    }
    if (plan.due) {
      var due = parseDateValue(plan.due, true);
      return due ? due.getTime() : Infinity;
    }
    return Infinity;
  }

  function dueValue(plan) {
    var due = planDue(plan);
    return due ? due.getTime() : Infinity;
  }

  function compareNumber(a, b) {
    if (a === b) return 0;
    return a < b ? -1 : 1;
  }

  function compareName(a, b) {
    return String(a.name).localeCompare(String(b.name), "zh-CN");
  }

  function priorityValue(priority) {
    return Object.prototype.hasOwnProperty.call(PRIORITY_ORDER, priority) ? PRIORITY_ORDER[priority] : 9;
  }

  function hasTrackerFilter() {
    return ui.trackerSearch.trim() !== "" ||
      ui.trackerCategory !== "all" ||
      ui.trackerStatus !== "all" ||
      ui.trackerPriority !== "all";
  }

  function syncTimelineGroupButtons() {
    els.timelineGroupMode.querySelectorAll("[data-group]").forEach(function (button) {
      var active = button.dataset.group === ui.timelineGroup;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderTimeline() {
    syncTimelineGroupButtons();

    var all = state.plans.filter(function (plan) {
      return plan.kind === "stage";
    });

    var filtered = all.filter(function (plan) {
      return ui.timelineCategory === "all" || plan.category === ui.timelineCategory;
    }).sort(compareTimelinePlans);

    var importantCount = filtered.filter(function (plan) {
      return plan.important;
    }).length;

    els.timelineCount.textContent =
      "显示 " + filtered.length + " 项 / 共 " + all.length + " 项" +
      (importantCount ? " · 重点节点 " + importantCount + " 项" : "") +
      (ui.timelineCategory !== "all" ? " · 分类 " + ui.timelineCategory : "");

    if (!filtered.length) {
      els.timelineGroups.innerHTML =
        '<div class="empty-state">' +
        "<strong>没有符合分类的时间节点</strong>" +
        "<p>调整分类筛选后再看。</p>" +
        "</div>";
      return;
    }

    var groups = buildTimelineGroups(filtered);
    els.timelineGroups.innerHTML = groups.map(renderTimelineGroup).join("");
  }

  function buildTimelineGroups(plans) {
    var map = {};

    plans.forEach(function (plan) {
      var date = timelineDate(plan);
      var key = "undated";
      var label = "时间待定";
      var sub = "未设置日期";
      var sortValue = Infinity;

      if (date) {
        var year = date.getFullYear();
        var month = date.getMonth() + 1;

        if (ui.timelineGroup === "month") {
          key = year + "-" + pad2(month);
          label = key;
          sub = month + " 月";
          sortValue = new Date(year, month - 1, 1).getTime();
        } else {
          var quarter = Math.floor((month - 1) / 3) + 1;
          key = year + "-Q" + quarter;
          label = year + " Q" + quarter;
          sub = QUARTER_MONTHS[quarter];
          sortValue = new Date(year, (quarter - 1) * 3, 1).getTime();
        }
      }

      if (!map[key]) {
        map[key] = {
          key: key,
          label: label,
          sub: sub,
          sortValue: sortValue,
          items: []
        };
      }
      map[key].items.push(plan);
    });

    return Object.keys(map).map(function (key) {
      return map[key];
    }).sort(function (a, b) {
      return compareNumber(a.sortValue, b.sortValue);
    });
  }

  function renderTimelineGroup(group) {
    return (
      '<section class="timeline-group" data-group-key="' + escapeHTML(group.key) + '">' +
      '<div class="timeline-group-head">' +
      "<h3>" + escapeHTML(group.label) + "</h3>" +
      '<span class="timeline-group-sub">' + escapeHTML(group.sub) + "</span>" +
      '<span class="timeline-group-count">' + group.items.length + " 项</span>" +
      "</div>" +
      '<div class="timeline-items">' +
      group.items.map(renderTimelineItem).join("") +
      "</div>" +
      "</section>"
    );
  }

  function renderTimelineItem(plan) {
    var tasks = Array.isArray(plan.tasks) ? plan.tasks.filter(Boolean) : [];
    var tasksHTML = tasks.length
      ? "<ul>" + tasks.map(function (task) { return "<li>" + escapeHTML(task) + "</li>"; }).join("") + "</ul>"
      : "<p>暂无任务记录。</p>";

    var classes = "timeline-item priority-" + escapeHTML(plan.priority);
    if (plan.status === "已完成") classes += " is-completed";
    if (plan.important) classes += " is-important";

    return (
      '<article class="' + classes + '" data-id="' + escapeHTML(plan.id) + '">' +
      '<div class="timeline-item-top">' +
      '<div class="timeline-title-wrap">' +
      '<p class="timeline-range">' + escapeHTML(formatTimelineRange(plan)) + "</p>" +
      '<h3 class="timeline-title">' + escapeHTML(plan.name) + "</h3>" +
      "</div>" +
      '<select class="status-select timeline-status" data-id="' + escapeHTML(plan.id) + '" data-status="' + escapeHTML(plan.status) + '" aria-label="修改“' + escapeHTML(plan.name) + '”的状态">' +
      statusOptionsHTML(plan.status) +
      "</select>" +
      "</div>" +
      '<div class="timeline-meta">' +
      "<span>" + escapeHTML(plan.category) + "</span>" +
      (plan.phase ? "<span>阶段 · " + escapeHTML(plan.phase) + "</span>" : "") +
      priorityBadge(plan.priority) +
      (plan.important ? '<span class="flag flag-important">重点节点</span>' : "") +
      (plan.timeNote ? '<span class="timeline-time-note" title="' + escapeHTML(plan.timeNote) + '">' + escapeHTML(plan.timeNote) + "</span>" : "") +
      "</div>" +
      '<div class="timeline-detail-grid">' +
      '<div class="timeline-detail-block"><h4>核心任务</h4>' + tasksHTML + "</div>" +
      '<div class="timeline-detail-block"><h4>验收标准</h4><p>' + escapeHTML(plan.acceptance || "未填写验收标准。") + "</p></div>" +
      "</div>" +
      "</article>"
    );
  }

  function compareTimelinePlans(a, b) {
    return compareNumber(timelineSortValue(a), timelineSortValue(b)) ||
      compareNumber(priorityValue(a.priority), priorityValue(b.priority)) ||
      compareName(a, b);
  }

  function timelineDate(plan) {
    return parseDateValue(plan.start, false) ||
      (plan.due ? parseDateValue(plan.due, true) : null) ||
      parseDateValue(plan.end, true);
  }

  function timelineSortValue(plan) {
    var date = timelineDate(plan);
    return date ? date.getTime() : Infinity;
  }

  function formatTimelineRange(plan) {
    var parts = [];

    if (plan.start && plan.end) {
      parts.push(plan.start === plan.end ? plan.start : plan.start + " → " + plan.end);
    } else if (plan.start) {
      parts.push(plan.start + " 起");
    } else if (plan.end) {
      parts.push("至 " + plan.end);
    }

    if (plan.due) {
      parts.push("截止 " + plan.due);
    }

    return parts.length ? parts.join(" · ") : "时间待定";
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function renderMemos() {
    var total = 0;
    var doneTotal = 0;

    var html = MEMO_YEARS.map(function (year) {
      var yearTotal = 0;
      var yearDone = 0;

      var cards = QUARTERS.map(function (quarter) {
        var group = getMemoGroup(year, quarter);
        var items = group && Array.isArray(group.items) ? group.items : [];
        var done = items.filter(function (item) { return item.done; }).length;
        yearTotal += items.length;
        yearDone += done;
        return renderMemoCard(year, quarter, items, done);
      }).join("");

      total += yearTotal;
      doneTotal += yearDone;

      return (
        '<section class="memo-year" data-year="' + year + '">' +
        '<div class="memo-year-head">' +
        "<h3>" + year + " 年</h3>" +
        '<p class="memo-year-meta">' + yearDone + " / " + yearTotal + " 项已完成</p>" +
        "</div>" +
        '<div class="memo-grid">' + cards + "</div>" +
        "</section>"
      );
    }).join("");

    els.memoYears.innerHTML = html;
    els.memoSummary.textContent =
      "共 " + total + " 项 · 已完成 " + doneTotal + " 项" +
      (total ? " · " + Math.round((doneTotal / total) * 100) + "%" : "");
  }

  function renderMemoCard(year, quarter, items, done) {
    var percent = items.length ? Math.round((done / items.length) * 100) : 0;
    var listHTML = items.length
      ? items.map(renderMemoItem).join("")
      : '<li class="memo-empty">这个季度还没有条目。</li>';

    return (
      '<section class="memo-card" data-year="' + year + '" data-quarter="' + quarter + '">' +
      '<div class="memo-card-head">' +
      '<div class="memo-quarter">' +
      "<h4>Q" + quarter + "</h4>" +
      '<p class="memo-quarter-sub">' + year + " · " + QUARTER_MONTHS[quarter] + "</p>" +
      "</div>" +
      '<div class="memo-progress" title="已完成 ' + done + ' / ' + items.length + ' 项">' +
      '<span class="memo-progress-text">' + done + " / " + items.length + "</span>" +
      '<span class="memo-progress-track"><span class="memo-progress-fill" style="width:' + percent + '%"></span></span>' +
      "</div>" +
      "</div>" +
      '<ul class="memo-list">' + listHTML + "</ul>" +
      '<form class="memo-add-form" data-year="' + year + '" data-quarter="' + quarter + '">' +
      '<input type="text" maxlength="120" autocomplete="off" placeholder="添加一条自定义备忘" aria-label="为 ' + year + " Q" + quarter + ' 添加自定义备忘">' +
      '<button type="submit">添加</button>' +
      "</form>" +
      "</section>"
    );
  }

  function renderMemoItem(item) {
    if (ui.editingMemoId === item.id) {
      return (
        '<li class="memo-item is-editing" data-memo-id="' + escapeHTML(item.id) + '">' +
        '<form class="memo-edit-form" data-memo-id="' + escapeHTML(item.id) + '">' +
        '<input class="memo-edit-input" type="text" maxlength="120" autocomplete="off" value="' + escapeHTML(item.text) + '" aria-label="编辑自定义备忘">' +
        '<button class="memo-save-button" type="submit">保存</button>' +
        '<button type="button" data-memo-action="cancel" data-memo-id="' + escapeHTML(item.id) + '">取消</button>' +
        "</form>" +
        "</li>"
      );
    }

    var custom = item.custom === true;
    var actions = custom
      ? '<div class="memo-actions">' +
        '<button class="memo-action" type="button" data-memo-action="edit" data-memo-id="' + escapeHTML(item.id) + '">编辑</button>' +
        '<button class="memo-action is-danger" type="button" data-memo-action="delete" data-memo-id="' + escapeHTML(item.id) + '">删除</button>' +
        "</div>"
      : "";

    return (
      '<li class="memo-item' + (item.done ? " is-done" : "") + '" data-memo-id="' + escapeHTML(item.id) + '">' +
      '<label class="memo-check">' +
      '<input class="memo-checkbox" type="checkbox" data-memo-id="' + escapeHTML(item.id) + '"' + (item.done ? " checked" : "") + ">" +
      '<span class="memo-text">' + escapeHTML(item.text) + "</span>" +
      "</label>" +
      actions +
      "</li>"
    );
  }

  function getMemoGroup(year, quarter) {
    return state.memos.find(function (group) {
      return Number(group.year) === Number(year) && Number(group.quarter) === Number(quarter);
    }) || null;
  }

  function ensureMemoGroup(year, quarter) {
    var group = getMemoGroup(year, quarter);
    if (!group) {
      group = { year: Number(year), quarter: Number(quarter), items: [] };
      state.memos.push(group);
      state.memos.sort(function (a, b) {
        return (Number(a.year) - Number(b.year)) || (Number(a.quarter) - Number(b.quarter));
      });
    } else if (!Array.isArray(group.items)) {
      group.items = [];
    }
    return group;
  }

  function findMemoItem(id) {
    for (var i = 0; i < state.memos.length; i += 1) {
      var group = state.memos[i];
      var items = Array.isArray(group.items) ? group.items : [];
      for (var j = 0; j < items.length; j += 1) {
        if (items[j].id === id) {
          return { group: group, item: items[j] };
        }
      }
    }
    return null;
  }

  function handleMemoChange(event) {
    var checkbox = event.target.closest(".memo-checkbox");
    if (!checkbox || !els.memoYears.contains(checkbox)) return;

    var found = findMemoItem(checkbox.dataset.memoId);
    if (!found) return;

    found.item.done = checkbox.checked;
    saveState();
    renderMemos();
  }

  function handleMemoClick(event) {
    var button = event.target.closest("[data-memo-action]");
    if (!button || !els.memoYears.contains(button)) return;

    var id = button.dataset.memoId;
    if (button.dataset.memoAction === "edit") {
      startMemoEdit(id);
    } else if (button.dataset.memoAction === "delete") {
      deleteMemo(id);
    } else if (button.dataset.memoAction === "cancel") {
      ui.editingMemoId = null;
      renderMemos();
    }
  }

  function handleMemoSubmit(event) {
    var form = event.target.closest(".memo-add-form, .memo-edit-form");
    if (!form || !els.memoYears.contains(form)) return;
    event.preventDefault();

    if (form.classList.contains("memo-add-form")) {
      var year = Number(form.dataset.year);
      var quarter = Number(form.dataset.quarter);
      var addInput = form.querySelector("input");
      var text = addInput ? addInput.value.trim() : "";

      if (MEMO_YEARS.indexOf(year) === -1 || QUARTERS.indexOf(quarter) === -1) return;
      if (!text) {
        showToast("请先输入备忘内容。");
        if (addInput) addInput.focus();
        return;
      }

      var group = ensureMemoGroup(year, quarter);
      group.items.push({
        id: "mm-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
        text: text,
        done: false,
        custom: true
      });
      saveState();
      renderMemos();
      showToast("自定义备忘已添加");
      focusMemoAdd(year, quarter);
      return;
    }

    var editId = form.dataset.memoId;
    var editInput = form.querySelector("input");
    var newText = editInput ? editInput.value.trim() : "";
    var found = findMemoItem(editId);

    if (!found) {
      ui.editingMemoId = null;
      renderMemos();
      return;
    }

    if (!newText) {
      showToast("备忘内容不能为空。");
      if (editInput) editInput.focus();
      return;
    }

    found.item.text = newText;
    ui.editingMemoId = null;
    saveState();
    renderMemos();
    showToast("自定义备忘已更新");
  }

  function handleMemoKeydown(event) {
    if (event.key !== "Escape") return;
    if (!event.target.classList.contains("memo-edit-input")) return;
    ui.editingMemoId = null;
    renderMemos();
  }

  function startMemoEdit(id) {
    var found = findMemoItem(id);
    if (!found || found.item.custom !== true) return;
    ui.editingMemoId = id;
    renderMemos();
    window.requestAnimationFrame(function () {
      var input = els.memoYears.querySelector(".memo-edit-input");
      if (input) {
        input.focus();
        input.select();
      }
    });
  }

  function deleteMemo(id) {
    var found = findMemoItem(id);
    if (!found || found.item.custom !== true) return;

    var confirmed = window.confirm("确定删除自定义备忘“" + found.item.text + "”吗？");
    if (!confirmed) return;

    found.group.items = (Array.isArray(found.group.items) ? found.group.items : []).filter(function (item) {
      return item.id !== id;
    });
    if (ui.editingMemoId === id) ui.editingMemoId = null;
    saveState();
    renderMemos();
    showToast("自定义备忘已删除");
  }

  function focusMemoAdd(year, quarter) {
    window.requestAnimationFrame(function () {
      var form = els.memoYears.querySelector(
        '.memo-add-form[data-year="' + year + '"][data-quarter="' + quarter + '"]'
      );
      if (form) {
        var input = form.querySelector("input");
        if (input) input.focus();
      }
    });
  }

  function renderTimePlanning() {
    if (!els.budgetGrid) return;

    els.timeMotto.textContent = state.meta && state.meta.motto
      ? state.meta.motto
      : "目标可以定得很高，但每天的任务必须具体、可完成、可检验。";

    var budgets = Array.isArray(state.budgets) ? state.budgets : [];
    els.budgetGrid.innerHTML = budgets.map(renderBudgetCard).join("");
    renderSchedule();
  }

  function renderBudgetCard(budget) {
    var rows = Array.isArray(budget.rows) ? budget.rows : [];
    var isDaily = budget.type === "daily";
    var max = isDaily ? CHECKIN_MAX_HOURS : 168;
    var unit = budget.unit || (isDaily ? "小时/天" : "小时/周");
    var total = budgetTotal(budget);

    return (
      '<section class="budget-card" data-budget-card="' + escapeHTML(budget.id) + '">' +
      '<div class="budget-card-head">' +
      "<div><h3>" + escapeHTML(budget.title) + "</h3></div>" +
      '<span class="budget-type">' + (isDaily ? "每日" : "每周") + "</span>" +
      "</div>" +
      '<div class="budget-rows">' +
      rows.map(function (row) {
        return (
          '<label class="budget-row">' +
          '<span class="budget-row-label">' + escapeHTML(row.name) +
          (row.source ? "<small>" + escapeHTML(row.source) + "</small>" : "") +
          "</span>" +
          '<input class="budget-hours" type="number" min="0" max="' + max + '" step="0.5" inputmode="decimal" ' +
          'value="' + escapeHTML(formatHours(row.hours)) + '" ' +
          'data-budget-id="' + escapeHTML(budget.id) + '" data-row-id="' + escapeHTML(row.id) + '" ' +
          'aria-label="' + escapeHTML(row.name) + " " + escapeHTML(unit) + '">' +
          '<span class="budget-unit">' + escapeHTML(unit) + "</span>" +
          "</label>"
        );
      }).join("") +
      "</div>" +
      '<div class="budget-total">合计 <strong data-budget-total="' + escapeHTML(budget.id) + '">' +
      escapeHTML(formatHours(total)) +
      "</strong><span>" + escapeHTML(unit) + "</span></div>" +
      (budget.note ? '<p class="budget-note">' + escapeHTML(budget.note) + "</p>" : "") +
      "</section>"
    );
  }

  function budgetTotal(budget) {
    var rows = Array.isArray(budget.rows) ? budget.rows : [];
    return rows.reduce(function (sum, row) {
      var value = Number(row.hours);
      return sum + (Number.isFinite(value) ? value : 0);
    }, 0);
  }

  function formatHours(value) {
    var number = Number(value);
    if (!Number.isFinite(number)) return "0";
    return String(Math.round(number * 10) / 10);
  }

  function findBudget(id) {
    return state.budgets.find(function (budget) {
      return budget.id === id;
    }) || null;
  }

  function findBudgetRow(budget, id) {
    if (!budget || !Array.isArray(budget.rows)) return null;
    return budget.rows.find(function (row) {
      return row.id === id;
    }) || null;
  }

  function handleBudgetInput(event) {
    var input = event.target.closest(".budget-hours");
    if (!input || !els.budgetGrid.contains(input)) return;
    updateBudgetFromInput(input, false);
  }

  function handleBudgetChange(event) {
    var input = event.target.closest(".budget-hours");
    if (!input || !els.budgetGrid.contains(input)) return;
    updateBudgetFromInput(input, true);
  }

  function updateBudgetFromInput(input, commit) {
    var budget = findBudget(input.dataset.budgetId);
    var row = findBudgetRow(budget, input.dataset.rowId);
    if (!budget || !row) return;

    var max = budget.type === "daily" ? CHECKIN_MAX_HOURS : 168;
    var raw = input.value.trim();

    if (raw === "") {
      input.classList.add("is-invalid");
      if (commit) {
        input.value = formatHours(row.hours || 0);
        input.classList.remove("is-invalid");
      }
      return;
    }

    var value = Number(raw);
    if (!Number.isFinite(value) || value < 0) {
      input.classList.add("is-invalid");
      if (commit) {
        input.value = formatHours(row.hours || 0);
        input.classList.remove("is-invalid");
      }
      return;
    }

    if (value > max) {
      value = max;
      input.value = String(max);
    }

    input.classList.remove("is-invalid");
    row.hours = Math.round(value * 10) / 10;
    updateBudgetTotal(budget);

    if (commit) {
      input.value = formatHours(row.hours);
      flushBudgetSave();
    } else {
      scheduleBudgetSave();
    }
  }

  function updateBudgetTotal(budget) {
    var totalElement = els.budgetGrid.querySelector('[data-budget-total="' + budget.id + '"]');
    if (totalElement) totalElement.textContent = formatHours(budgetTotal(budget));
  }

  function scheduleBudgetSave() {
    window.clearTimeout(budgetSaveTimer);
    budgetSaveTimer = window.setTimeout(function () {
      budgetSaveTimer = null;
      saveState();
    }, 450);
  }

  function flushBudgetSave() {
    window.clearTimeout(budgetSaveTimer);
    budgetSaveTimer = null;
    saveState();
  }

  function renderSchedule() {
    var template = Array.isArray(state.dayTemplates) ? state.dayTemplates[0] : null;

    if (!template) {
      els.scheduleTitle.textContent = "普通考研学习日";
      els.scheduleNote.textContent = "尚未配置学习日时间表。";
      els.scheduleTable.innerHTML = '<div class="checkin-empty">暂无时间表。</div>';
      els.copySchedule.disabled = true;
      return;
    }

    els.scheduleTitle.textContent = template.title || "普通考研学习日";
    els.scheduleNote.textContent = template.note || "";
    els.copySchedule.disabled = false;

    var rows = Array.isArray(template.rows) ? template.rows : [];
    els.scheduleTable.innerHTML = rows.map(function (row) {
      return (
        '<div class="schedule-row">' +
        '<span class="schedule-time">' + escapeHTML(row.time) + "</span>" +
        '<span class="schedule-task">' + escapeHTML(row.task) + "</span>" +
        "</div>"
      );
    }).join("");
  }

  function buildScheduleText() {
    var template = Array.isArray(state.dayTemplates) ? state.dayTemplates[0] : null;
    if (!template) return "";

    var rows = Array.isArray(template.rows) ? template.rows : [];
    var lines = [template.title + " · " + todayISO(), ""];
    rows.forEach(function (row) {
      lines.push(row.time + "  " + row.task);
    });
    if (template.note) {
      lines.push("", "备注：" + template.note);
    }
    return lines.join("\n");
  }

  function copyTodaySchedule() {
    var text = buildScheduleText();
    if (!text) {
      showToast("没有可复制的时间表。");
      return;
    }

    copyText(text).then(function (ok) {
      showToast(ok ? "今日时间表已复制" : "复制失败，请手动选择时间表。");
    }).catch(function () {
      showToast("复制失败，请手动选择时间表。");
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-1000px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function initCheckin() {
    renderCheckinFields();
    els.checkinDate.max = todayISO();
    setCheckinDate(els.checkinDate.value || todayISO());
  }

  function getCheckinFields() {
    if (!state.reviewFields || !Array.isArray(state.reviewFields.daily)) return [];
    return state.reviewFields.daily;
  }

  function renderCheckinFields() {
    var fields = getCheckinFields();
    var numberFields = fields.filter(function (field) {
      return field.type === "number";
    });
    var textFields = fields.filter(function (field) {
      return field.type !== "number";
    });

    els.checkinNumberFields.innerHTML = numberFields.map(function (field) {
      var isCompletion = field.key === "completion";
      var max = isCompletion ? 100 : CHECKIN_MAX_HOURS;
      return (
        '<label class="checkin-number-field' +
        (field.key === "totalHours" ? " is-total" : "") +
        (isCompletion ? " is-completion" : "") + '">' +
        "<span>" + escapeHTML(field.label) + "</span>" +
        '<span class="checkin-input-wrap">' +
        '<input id="checkin-' + escapeHTML(field.key) + '" data-checkin-key="' + escapeHTML(field.key) + '" data-checkin-kind="number" ' +
        'type="number" min="0" max="' + max + '" step="' + (isCompletion ? "1" : "0.5") + '" inputmode="decimal">' +
        '<span class="unit">' + escapeHTML(field.unit || "") + "</span>" +
        "</span>" +
        "</label>"
      );
    }).join("");

    els.checkinTextFields.innerHTML = textFields.map(function (field) {
      var wide = field.key === "keyTasks" || field.key === "nextThree" || field.key === "notes";
      return (
        '<label class="checkin-text-field' + (wide ? " is-wide" : "") + '">' +
        "<span>" + escapeHTML(field.label) + "</span>" +
        '<textarea id="checkin-' + escapeHTML(field.key) + '" data-checkin-key="' + escapeHTML(field.key) + '" data-checkin-kind="text" rows="3" maxlength="1000"></textarea>' +
        "</label>"
      );
    }).join("");

    checkinFieldsRendered = true;
  }

  function setCheckinDate(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
      date = todayISO();
    }
    if (date > todayISO()) {
      date = todayISO();
    }

    els.checkinDate.value = date;
    var record = findCheckinByDate(date);
    var fields = getCheckinFields();

    fields.forEach(function (field) {
      var input = document.getElementById("checkin-" + field.key);
      if (!input) return;
      var value = record && record[field.key] !== null && record[field.key] !== undefined
        ? record[field.key]
        : "";
      input.value = value;
    });

    els.checkinDelete.hidden = !record;
    els.checkinSaveNote.textContent = record ? "该日期已有记录，保存将覆盖" : "保存后自动写入本机";
    els.checkinSub.textContent = record
      ? "已加载 " + date + " 的记录；修改后保存会覆盖。"
      : "选择日期后填写；保存即写入本机。";
    els.checkinTitle.textContent = date === todayISO() ? "今日记录" : "历史记录 · 补卡";
    hideCheckinError();
  }

  function findCheckinByDate(date) {
    return state.checkins.find(function (record) {
      return record.date === date;
    }) || null;
  }

  function handleCheckinDateChange() {
    setCheckinDate(els.checkinDate.value || todayISO());
  }

  function handleCheckinSubmit(event) {
    event.preventDefault();
    hideCheckinError();

    var date = els.checkinDate.value;
    if (!date) {
      showCheckinError("请选择打卡日期。", els.checkinDate);
      return;
    }
    if (!parseDateValue(date, false)) {
      showCheckinError("打卡日期格式不正确。", els.checkinDate);
      return;
    }
    if (date > todayISO()) {
      showCheckinError("不能给未来的日期打卡。", els.checkinDate);
      return;
    }

    var fields = getCheckinFields();
    var record = {
      date: date,
      updatedAt: new Date().toISOString()
    };

    for (var i = 0; i < fields.length; i += 1) {
      var field = fields[i];
      var input = document.getElementById("checkin-" + field.key);
      if (!input) continue;

      if (field.type === "number") {
        var raw = input.value.trim();
        var value = raw === "" ? 0 : Number(raw);
        var max = field.key === "completion" ? 100 : CHECKIN_MAX_HOURS;

        if (!Number.isFinite(value) || value < 0 || value > max) {
          showCheckinError(
            (field.key === "completion" ? "完成率需在 0—100 之间。" : "学习时长需在 0—24 小时之间。"),
            input
          );
          return;
        }

        record[field.key] = field.key === "completion"
          ? Math.round(value)
          : Math.round(value * 10) / 10;
      } else {
        record[field.key] = input.value.trim();
      }
    }

    state.checkins = state.checkins.filter(function (item) {
      return item.date !== date;
    });
    state.checkins.push(record);
    state.checkins.sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });

    var saved = saveState();
    setCheckinDate(date);
    renderCheckin();
    showToast(saved ? "打卡已保存" : "打卡已更新，但本地保存失败。");
  }

  function handleCheckinDelete() {
    var date = els.checkinDate.value;
    if (!date) return;
    deleteCheckinByDate(date);
  }

  function handleCheckinHistoryClick(event) {
    var deleteButton = event.target.closest("[data-checkin-delete]");
    if (deleteButton && els.checkinHistory.contains(deleteButton)) {
      deleteCheckinByDate(deleteButton.dataset.checkinDelete);
      return;
    }

    var mainButton = event.target.closest("[data-checkin-date]");
    if (!mainButton || !els.checkinHistory.contains(mainButton)) return;

    setCheckinDate(mainButton.dataset.checkinDate);
    var formCard = document.querySelector(".checkin-form-card");
    if (formCard) {
      formCard.scrollIntoView({ block: "start" });
    }
  }

  function deleteCheckinByDate(date) {
    var record = findCheckinByDate(date);
    if (!record) return;

    var confirmed = window.confirm("确定删除 " + date + " 的打卡记录吗？");
    if (!confirmed) return;

    state.checkins = state.checkins.filter(function (item) {
      return item.date !== date;
    });
    var saved = saveState();
    if (els.checkinDate.value === date) {
      setCheckinDate(date);
    }
    renderCheckin();
    showToast(saved ? "打卡记录已删除" : "记录已删除，但本地保存失败。");
  }

  function renderCheckin() {
    if (!checkinFieldsRendered) renderCheckinFields();
    if (!els.checkinDate.value) setCheckinDate(todayISO());
    renderCheckinStats();
    renderCheckinHistory();
  }

  function renderCheckinStats() {
    var recent = getRecentCheckins(7);
    var count = recent.length;
    var averageHours = 0;
    var averageCompletion = 0;

    if (count) {
      averageHours = recent.reduce(function (sum, record) {
        return sum + (Number(record.totalHours) || 0);
      }, 0) / count;
      averageCompletion = recent.reduce(function (sum, record) {
        return sum + (Number(record.completion) || 0);
      }, 0) / count;
    }

    var streak = currentStreak();
    els.checkinStatsDays.textContent = count ? "基于 " + count + " 天记录" : "暂无记录";
    els.statHours.textContent = count ? averageHours.toFixed(1) : "0";
    els.statCompletion.textContent = (count ? Math.round(averageCompletion) : 0) + "%";
    els.statStreak.textContent = String(streak);
    els.checkinSummary.textContent = "已记录 " + state.checkins.length + " 天 · 连续 " + streak + " 天";
  }

  function getRecentCheckins(days) {
    var end = todayStart();
    var start = new Date(end.getTime());
    start.setDate(start.getDate() - (days - 1));

    return state.checkins.filter(function (record) {
      var date = parseDateValue(record.date, false);
      if (!date) return false;
      var normalized = startOfDay(date);
      return normalized.getTime() >= start.getTime() && normalized.getTime() <= end.getTime();
    });
  }

  function currentStreak() {
    var dates = {};
    state.checkins.forEach(function (record) {
      dates[record.date] = true;
    });

    var cursor = todayStart();
    if (!dates[toISODate(cursor)]) {
      cursor.setDate(cursor.getDate() - 1);
    }

    var count = 0;
    while (dates[toISODate(cursor)]) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  function renderCheckinHistory() {
    var records = state.checkins.slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });

    els.historyCount.textContent = records.length + " 条";

    if (!records.length) {
      els.checkinHistory.innerHTML = '<div class="checkin-empty">还没有打卡记录。选择日期开始记录。</div>';
      return;
    }

    els.checkinHistory.innerHTML = records.map(function (record) {
      var preview = record.keyTasks || record.notes || record.newMistakes || "无备注";
      return (
        '<div class="checkin-history-row">' +
        '<button class="checkin-history-main" type="button" data-checkin-date="' + escapeHTML(record.date) + '" aria-label="查看 ' + escapeHTML(record.date) + ' 的打卡记录">' +
        '<span class="checkin-history-date">' + escapeHTML(formatCheckinDate(record.date)) + "</span>" +
        '<span class="checkin-history-metrics">' + escapeHTML(formatHours(record.totalHours)) + " 小时 · 完成率 " + escapeHTML(record.completion || 0) + "%</span>" +
        '<span class="checkin-history-preview">' + escapeHTML(preview) + "</span>" +
        "</button>" +
        '<div class="checkin-history-actions">' +
        '<button class="checkin-history-edit" type="button" data-checkin-date="' + escapeHTML(record.date) + '" aria-label="编辑 ' + escapeHTML(record.date) + ' 的打卡记录">编辑</button>' +
        '<button class="checkin-history-delete" type="button" data-checkin-delete="' + escapeHTML(record.date) + '" aria-label="删除 ' + escapeHTML(record.date) + ' 的打卡记录">删除</button>' +
        "</div>" +
        "</div>"
      );
    }).join("");
  }

  function formatCheckinDate(date) {
    var parsed = parseDateValue(date, false);
    if (!parsed) return date;
    var weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    return date + " " + weekdays[parsed.getDay()];
  }

  function todayISO() {
    return toISODate(new Date());
  }

  function toISODate(date) {
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
  }

  function showCheckinError(message, focusElement) {
    els.checkinError.textContent = message;
    els.checkinError.hidden = false;
    if (focusElement) focusElement.focus();
  }

  function hideCheckinError() {
    els.checkinError.textContent = "";
    els.checkinError.hidden = true;
  }

  function openDataModal() {
    lastFocused = document.activeElement;
    updateDataSummary();
    hideDataError();
    els.dataModal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(function () {
      els.exportData.focus();
    });
  }

  function closeDataModal() {
    if (els.dataModal.hidden) return;
    els.dataModal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  function updateDataSummary() {
    var goals = state.plans.filter(function (plan) { return plan.kind === "goal"; }).length;
    var stages = state.plans.filter(function (plan) { return plan.kind === "stage"; }).length;
    var memoItems = state.memos.reduce(function (sum, group) {
      return sum + (Array.isArray(group.items) ? group.items.length : 0);
    }, 0);
    var checkins = state.checkins.length;

    els.dataSummary.innerHTML =
      '<div class="data-stat"><strong>' + goals + '</strong><span>年度目标</span></div>' +
      '<div class="data-stat"><strong>' + stages + '</strong><span>阶段节点</span></div>' +
      '<div class="data-stat"><strong>' + memoItems + '</strong><span>备忘录</span></div>' +
      '<div class="data-stat"><strong>' + checkins + '</strong><span>打卡记录</span></div>';
  }

  function exportData() {
    var content = JSON.stringify(state, null, 2) + "\n";
    var blob = new Blob([content], { type: "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");

    link.href = url;
    link.download = "plan-backup-" + todayISO() + ".json";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1200);

    showToast("数据已导出");
  }

  function handleImportFile() {
    var file = els.importFile.files && els.importFile.files[0];
    if (!file) return;
    els.importFile.value = "";
    hideDataError();

    var reader = new FileReader();
    reader.onload = function () {
      var imported;

      try {
        imported = JSON.parse(String(reader.result));
      } catch (error) {
        showDataError("导入失败：文件不是有效的 JSON。");
        return;
      }

      if (!isImportableState(imported)) {
        showDataError("导入失败：文件缺少计划、备忘录、预算或复盘字段。");
        return;
      }

      var confirmed = window.confirm(
        "导入将覆盖当前全部数据（当前 " + state.plans.length + " 条计划、" +
        state.checkins.length + " 条打卡记录）。确定继续吗？"
      );
      if (!confirmed) return;

      state = normalizeState(imported);
      var saved = saveState();
      resetAfterDataChange();
      closeDataModal();
      showToast(saved ? "数据已导入" : "数据已载入，但本地保存失败。");
    };

    reader.onerror = function () {
      showDataError("导入失败：无法读取选择的文件。");
    };

    reader.readAsText(file);
  }

  function isImportableState(data) {
    return !!data &&
      typeof data === "object" &&
      Array.isArray(data.plans) &&
      Array.isArray(data.memos) &&
      Array.isArray(data.budgets) &&
      Array.isArray(data.dayTemplates) &&
      !!data.reviewFields &&
      Array.isArray(data.reviewFields.daily) &&
      Array.isArray(data.checkins);
  }

  function resetAfterDataChange() {
    ui.editingMemoId = null;
    openCards = new Set();
    checkinFieldsRendered = false;
    renderCheckinFields();
    setCheckinDate(todayISO());
    renderAll();
  }

  function handleResetData() {
    var first = window.confirm(
      "恢复初始示例数据会覆盖当前全部计划、备忘录、预算和打卡记录。是否继续？"
    );
    if (!first) return;

    var second = window.confirm(
      "再次确认：此操作不可撤销。确定恢复初始示例数据吗？"
    );
    if (!second) return;

    state = cloneInitial();
    var saved = saveState();
    resetAfterDataChange();
    closeDataModal();
    showToast(saved ? "已恢复初始示例数据" : "已恢复，但本地保存失败。");
  }

  function showDataError(message) {
    els.dataError.textContent = message;
    els.dataError.hidden = false;
  }

  function hideDataError() {
    els.dataError.textContent = "";
    els.dataError.hidden = true;
  }

  function quickChangeStatus(id, status) {
    if (STATUSES.indexOf(status) === -1) return;
    var plan = findPlan(id);
    if (!plan || plan.status === status) return;

    plan.status = status;
    saveState();
    renderAll();
    showToast("“" + plan.name + "”已更新为" + status);
  }

  function openPlanModal(id) {
    var plan = id ? findPlan(id) : null;
    if (id && !plan) {
      showToast("没有找到这条计划。");
      return;
    }

    lastFocused = document.activeElement;
    editingId = plan ? plan.id : null;

    els.planForm.reset();
    hideFormError();
    els.planId.value = plan ? plan.id : "";
    els.planDelete.hidden = !plan;
    els.modalTitle.textContent = plan ? "编辑计划" : "新增计划";
    els.modalEyebrow.textContent = plan ? "EDIT" : "NEW";
    els.planTargetField.hidden = !plan || plan.kind !== "goal";

    if (plan) {
      els.planName.value = plan.name || "";
      els.planCategory.value = CATEGORIES.indexOf(plan.category) !== -1 ? plan.category : "其他";
      els.planPriority.value = PRIORITIES.indexOf(plan.priority) !== -1 ? plan.priority : "B";
      els.planStatus.value = STATUSES.indexOf(plan.status) !== -1 ? plan.status : "未开始";
      els.planTarget.value = plan.target || "";
      els.planNote.value = plan.note || "";
      setDateControl("start", plan.start);
      setDateControl("end", plan.end);
      setDateControl("due", plan.due);
    } else {
      els.planName.value = "";
      els.planCategory.value = "其他";
      els.planPriority.value = "B";
      els.planStatus.value = "未开始";
      els.planTarget.value = "";
      els.planNote.value = "";
      setDateControl("start", "");
      setDateControl("end", "");
      setDateControl("due", "");
    }

    els.planModal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(function () {
      els.planName.focus();
    });
  }

  function closePlanModal() {
    if (els.planModal.hidden) return;
    els.planModal.hidden = true;
    document.body.classList.remove("modal-open");
    editingId = null;

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  function setDateControl(key, value) {
    var control = dateControls[key];
    var onlyMonth = typeof value === "string" && /^\d{4}-\d{2}$/.test(value);
    control.input.value = onlyMonth ? value + "-01" : (value || "");
    control.month.checked = onlyMonth;
  }

  function readDateControl(key) {
    var control = dateControls[key];
    var value = control.input.value;
    if (!value) return "";
    return control.month.checked ? value.slice(0, 7) : value;
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    hideFormError();

    var name = els.planName.value.trim();
    var category = els.planCategory.value;
    var priority = els.planPriority.value;
    var status = els.planStatus.value;
    var start = readDateControl("start");
    var end = readDateControl("end");
    var due = readDateControl("due");
    var note = els.planNote.value.trim();
    var target = els.planTarget.value.trim();
    var existing = editingId ? findPlan(editingId) : null;

    if (!name) {
      showFormError("请填写计划名称。");
      els.planName.focus();
      return;
    }

    if (CATEGORIES.indexOf(category) === -1) {
      showFormError("分类不在允许范围内。");
      return;
    }

    if (PRIORITIES.indexOf(priority) === -1) {
      showFormError("优先级只能是 S、A 或 B。");
      return;
    }

    if (STATUSES.indexOf(status) === -1) {
      showFormError("状态只能从五个指定选项中选择。");
      return;
    }

    var startDate = parseDateValue(start, false);
    var endDate = parseDateValue(end, true);
    if (startDate && endDate && endDate.getTime() < startDate.getTime()) {
      showFormError("结束日期不能早于开始日期。");
      dateControls.end.input.focus();
      return;
    }

    var payload = {
      name: name,
      category: category,
      priority: priority,
      status: status,
      start: start,
      end: end,
      due: due,
      note: note
    };

    if (existing) {
      var updated = Object.assign({}, existing, payload);
      if (existing.kind === "goal") {
        updated.target = target;
      }
      var index = state.plans.findIndex(function (item) { return item.id === existing.id; });
      state.plans[index] = updated;
    } else {
      state.plans.push(Object.assign({
        id: "p-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
        kind: "stage",
        target: "",
        tasks: [],
        acceptance: "",
        important: false
      }, payload));
    }

    var saved = saveState();
    renderAll();
    closePlanModal();

    if (saved) {
      showToast(existing ? "计划已更新" : "计划已新增");
    } else {
      showToast("计划已更新到当前页面，但本地保存失败。");
    }
  }

  function deletePlan(id) {
    var plan = findPlan(id);
    if (!plan) return;

    var confirmed = window.confirm("确定删除“" + plan.name + "”吗？此操作无法撤销。");
    if (!confirmed) return;

    state.plans = state.plans.filter(function (item) {
      return item.id !== id;
    });

    saveState();
    renderAll();
    if (editingId === id) closePlanModal();
    showToast("计划已删除");
  }

  function showFormError(message) {
    els.planFormError.textContent = message;
    els.planFormError.hidden = false;
  }

  function hideFormError() {
    els.planFormError.textContent = "";
    els.planFormError.hidden = true;
  }

  function findPlan(id) {
    return state.plans.find(function (plan) {
      return plan.id === id;
    }) || null;
  }

  function syncChips(container, value) {
    container.querySelectorAll(".chip[data-value]").forEach(function (chip) {
      var active = chip.dataset.value === value;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function statusOptionsHTML(current) {
    return STATUSES.map(function (status) {
      return '<option value="' + escapeHTML(status) + '"' +
        (status === current ? " selected" : "") +
        ">" + escapeHTML(status) + "</option>";
    }).join("");
  }

  function statusBadge(status) {
    return '<span class="status-badge status-' + escapeHTML(status) + '">' + escapeHTML(status) + "</span>";
  }

  function priorityBadge(priority) {
    return '<span class="priority-badge priority-' + escapeHTML(priority) + '">' +
      escapeHTML(priority) + " 级</span>";
  }

  function formatFocusPeriod(plan) {
    if (plan.start && plan.end) return plan.start + " → " + plan.end;
    if (plan.start) return plan.start + " 起";
    if (plan.end) return "至 " + plan.end;
    if (plan.due) return "截止 " + plan.due;
    return "时间待定";
  }

  function formatTrackerDates(plan) {
    var lines = [];

    if (plan.start && plan.end) {
      lines.push(plan.start + " → " + plan.end);
    } else if (plan.start) {
      lines.push(plan.start + " 起");
    } else if (plan.end) {
      lines.push("至 " + plan.end);
    }

    if (plan.due) {
      lines.push("截止 " + plan.due);
    }

    if (!lines.length) {
      lines.push(plan.timeNote || "时间待定");
    }

    var html = lines.map(function (line, index) {
      return '<span class="' + (index === 0 ? "" : "date-muted") + '">' + escapeHTML(line) + "</span>";
    }).join("");

    if (isOverdue(plan)) {
      html += '<span class="overdue-inline">已逾期</span>';
    }

    return html;
  }

  function parseDateValue(value, endOfPeriod) {
    if (!value || typeof value !== "string") return null;
    var parts = value.split("-").map(Number);
    if (!parts[0] || !parts[1]) return null;

    if (parts.length === 2) {
      return endOfPeriod
        ? new Date(parts[0], parts[1], 0)
        : new Date(parts[0], parts[1] - 1, 1);
    }

    if (parts.length === 3) {
      return new Date(parts[0], parts[1] - 1, parts[2]);
    }

    return null;
  }

  function planStart(plan) {
    return parseDateValue(plan.start, false);
  }

  function planDue(plan) {
    if (plan.due) return parseDateValue(plan.due, true);
    if (plan.end) return parseDateValue(plan.end, true);
    return null;
  }

  function todayStart() {
    var date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  }

  function daysUntil(date) {
    return Math.round((startOfDay(date).getTime() - todayStart().getTime()) / MS_DAY);
  }

  function startOfDay(date) {
    var result = new Date(date.getTime());
    result.setHours(0, 0, 0, 0);
    return result;
  }

  function isOverdue(plan) {
    if (!plan || plan.status === "已完成" || plan.status === "暂缓") return false;
    var due = planDue(plan);
    if (!due) return false;
    return startOfDay(due).getTime() < todayStart().getTime();
  }

  function isSoon(plan) {
    if (isOverdue(plan)) return false;
    var due = planDue(plan);
    if (!due) return false;
    var days = daysUntil(due);
    return days >= 0 && days <= 7;
  }

  function overdueDays(plan) {
    var due = planDue(plan);
    if (!due) return 0;
    return Math.max(1, Math.round((todayStart().getTime() - startOfDay(due).getTime()) / MS_DAY));
  }

  function dueLabel(plan) {
    var due = planDue(plan);
    if (!due) return "";
    var days = daysUntil(due);
    if (days === 0) return "今天截止";
    if (days === 1) return "明天截止";
    return days + " 天后截止";
  }

  function escapeHTML(value) {
    return String(value === null || value === undefined ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }
})();
