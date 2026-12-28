(function () {
  const D = window.OPIC_DATA;
  const B = window.OPIC_BANK;
  const QMAP = new Map();
  B.questions.forEach((q) => QMAP.set(q.id, q));
  const TMAP = {};
  D.types.forEach((t) => { TMAP[t.id] = t; });
  const TOPICMAP = {};
  D.topics.forEach((t) => { TOPICMAP[t.id] = t; });
  const MOCKMAP = {};
  B.mockSets.forEach((m) => { MOCKMAP[m.id] = m; });

  const K = {
    taskDone: (id) => `opic_v5_task_done_${id}`,
    taskMin: (id) => `opic_v5_task_min_${id}`,
    taskMemo: (id) => `opic_v5_task_memo_${id}`,
    opt1225: "opic_v5_opt_1225_min",
    surveyDone: (id) => `opic_v5_survey_done_${id}`,
    surveyMemo: (id) => `opic_v5_survey_memo_${id}`,
    qDone: (id) => `opic_v5_q_done_${id}`,
    qMemo: (id) => `opic_v5_q_memo_${id}`,
    evalScore: (id) => `opic_v5_eval_${id}`,
    mockLog: (id) => `opic_v5_mock_log_${id}`,
    exam: (id) => `opic_v5_exam_${id}`,
    startCheck: (id) => `opic_v5_start_${id}`,
    examPrep: (id) => `opic_v5_examprep_${id}`,
    preCheck: (i) => `opic_v5_examprep_pre_${i}`,
    vDone: (id) => `opic_v5_v_done_${id}`,
    qStatus: (id) => `opic_v5_q_status_${id}`,
    qErr: (id) => `opic_v5_q_err_${id}`,
    qAttempt: (id) => `opic_v5_q_attempt_${id}`,
    qSec: (id) => `opic_v5_q_sec_${id}`,
    mockAn: (mid, qid) => `opic_v5_mock_an_${mid}_${qid}`,
    mockRun: (mid) => `opic_v5_mock_run_${mid}`,
    mockReal: (mid) => `opic_v5_mock_real_${mid}`,
    note: (id) => `opic_v5_note_${id}`,
    qAn: (id) => `opic_v5_q_an_${id}`,
    freeMemo: "opic_v5_free_memo",
    memoCard: (id) => `opic_v5_mc_${id}`,
    memoMigrated: "opic_v5_memo_migrated",
    qWeak: (id) => `opic_v5_q_weak_${id}`,
    qPool: "opic_v5_ui_pool",
    alCheck: (id) => `opic_v5_al_check_${id}`,
    alOverall: "opic_v5_al_overall",
    archivedV4: "opic_v5_archived_v4",
    priorDone: (id) => `opic_v5_task_prior_${id}`,
    priorQ: (id) => `opic_v5_q_prior_${id}`,
    customQ: (id) => `opic_v5_cq_${id}`,
    qOv: (id) => `opic_v5_q_ov_${id}`,
    qDel: (id) => `opic_v5_q_del_${id}`,
    customTopic: (id) => `opic_v5_ct_${id}`,
    migrationInfo: "opic_v5_migration_info",
    schema: "opic_v5_schema",
    gistToken: "opic_v5_gist_token",
    gistId: "opic_v5_gist_id",
    lastLocal: "opic_v5_gist_updated_at",
    gistLastSync: "opic_v5_gist_last_sync"
  };

  const PREFIX = "opic_v5_";
  const CQ_PREFIX = "opic_v5_cq_";
  const MEMO_CARD_PREFIX = "opic_v5_mc_";
  const CT_PREFIX = "opic_v5_ct_";
  const MEMO_TAGS = ["표현", "문법", "스크립트", "오픽 팁", "기타"];
  const MEMO_LEGACY_TAG = "기존 메모";
  // 웹 v5는 v4의 opic_free_memo 를 읽지 않는다. v5의 이전 자유 메모 키만 카드로 옮긴다.
  const MEMO_LEGACY_KEYS = [K.freeMemo];
  const MEMO_UI_VIEW_KEY = "opic_v5_ui_memo_view";
  const MEMO_UI_FILTER_KEY = "opic_v5_ui_memo_filter";
  const MEMO_UI_DRAFT_KEY = "opic_v5_ui_memo_draft";
  function isTrackedKey(k) {
    return typeof k === "string" && k.indexOf(PREFIX) === 0;
  }
  function isSyncMetaKey(k) {
    return k === K.gistToken || k === K.gistId || k === K.lastLocal || k === K.gistLastSync;
  }
  // 동기화 대상은 opic_v5_ 접두사 뿐이다. v4 키(opic_...)는 절대 포함하지 않는다.
  function isSyncableKey(k) {
    return typeof k === "string" && k.indexOf(PREFIX) === 0 && !isSyncMetaKey(k);
  }

  function esc(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayKST() {
    try {
      const raw = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
      }).format(new Date());
      const m = String(raw).match(/(\d{4})-(\d{2})-(\d{2})/);
      return m ? m[0] : raw;
    } catch (_) {
      return "2026-12-05";
    }
  }

  function lsGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? (fallback === undefined ? "" : fallback) : v;
    } catch (_) {
      return fallback === undefined ? "" : fallback;
    }
  }

  function lsSet(key, val) {
    try {
      if (val === "" || val === null || val === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, String(val));
    } catch (_) { return; }
    markLocalUpdate(key);
  }

  function lsJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      if (!v) return fallback === undefined ? {} : fallback;
      const parsed = JSON.parse(v);
      return parsed === null || typeof parsed !== "object" ? (fallback === undefined ? {} : fallback) : parsed;
    } catch (_) {
      return fallback === undefined ? {} : fallback;
    }
  }

  function lsSetJSON(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (_) { return; }
    markLocalUpdate(key);
  }

  // 기록이 바뀌면 Gist 자동 저장을 예약한다(연결된 경우에만 실제로 전송).
  var suppressLocalTouch = 0;
  function markLocalUpdate(key) {
    if (suppressLocalTouch > 0) return;
    if (!isSyncableKey(key)) return;
    try { localStorage.setItem(K.lastLocal, new Date().toISOString()); } catch (_) {}
    scheduleGistPush();
  }

  function allTrackedKeys() {
    const keys = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (isTrackedKey(k)) keys.push(k);
      }
    } catch (_) {}
    return keys;
  }

  function trackedDataKeys() {
    const keys = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (isSyncableKey(k)) keys.push(k);
      }
    } catch (_) {}
    return keys;
  }

  function pct(n, d) {
    if (!d) return 0;
    return Math.round((n / d) * 1000) / 10;
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  }

  const today = todayKST();
  const dates = D.days.map((d) => d.date);
  let activeTab = sessionStorage.getItem("opic_v5_ui_tab") || "start";
  if (!document.getElementById(`panel_${activeTab}`)) activeTab = "start";
  let selectedDate = sessionStorage.getItem("opic_v5_ui_date") || (dates.includes(today) ? today : D.days[0].date);
  if (!dates.includes(selectedDate)) selectedDate = D.days[0].date;

  let qShown = 24;
  let quickMode = "";
  let qPool = lsGet(K.qPool, "all");
  if (["base", "all", "al", "custom"].indexOf(qPool) === -1) qPool = "all";
  let editingCustomQId = null;
  let editingCustomTopicId = null;
  let ctDeleteConfirmId = null;
  let ctDeleteBlockedId = null;
  let seq = null;
  let mock = null;
  let mockTicker = null;
  let lastMock = null;
  let timerSec = 40 * 60;
  let timerRunning = false;
  let timerHandle = null;
  let randomQId = null;
  let showDeletedQ = false;
  let openBuiltInEditId = null;
  let deleteConfirmBuiltInId = null;
  let memoView = sessionStorage.getItem(MEMO_UI_VIEW_KEY) === "single" ? "single" : "grid";
  let memoFilter = sessionStorage.getItem(MEMO_UI_FILTER_KEY) || "전체";
  let memoSingleIndex = 0;
  let editingMemoId = null;
  let memoDeleteConfirmId = null;
  let memoNewTag = MEMO_TAGS[0];
  // 메모 카드(그리드) 접기/펼치기 상태 — 저장하지 않고 메모리에서만 유지한다.
  let expandedMemoIds = new Set();
  let memoOverflowIds = new Set();
  // 답변 메모 접기/펼치기 상태 (기기·세션 기록 없이 메모리에서만 유지)
  const collapsedMemos = new Set();

  function getStatus(qid) {
    const raw = parseInt(lsGet(K.qStatus(qid), "0"), 10);
    if (!isNaN(raw) && raw >= 0 && raw <= 3) {
      if (raw === 0 && lsGet(K.qDone(qid)) === "1") return 1;
      return raw;
    }
    return lsGet(K.qDone(qid)) === "1" ? 1 : 0;
  }

  function getAttempts(qid) {
    const a = lsJSON(K.qAttempt(qid), {});
    return typeof a.n === "number" ? a.n : 0;
  }

  function getErrors(qid) {
    const e = lsJSON(K.qErr(qid), []);
    return Array.isArray(e) ? e : [];
  }

  function topicName(id) {
    const t = getTopicById(id);
    return t ? t.name : id;
  }

  function typeName(id) {
    return TMAP[id] ? `${id} ${TMAP[id].ko}` : id;
  }

  function typeBadges(q) {
    let out = `<span class="pill accent">${esc(typeName(q.typeId))}</span>`;
    (q.sec || []).forEach((s) => { out += `<span class="pill">+ ${esc(s)}</span>`; });
    if (q.pool === "al_extension") out += `<span class="pill amber">AL 심화</span>`;
    return out;
  }

  function loadCustomQuestions() {
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (typeof k !== "string" || k.indexOf(CQ_PREFIX) !== 0) continue;
        const obj = lsJSON(k, null);
        if (!obj || typeof obj !== "object" || !obj.id || !obj.q) continue;
        out.push({
          id: String(obj.id),
          src: "MY",
          group: "MY",
          groupName: "내 질문",
          topicId: obj.topicId || "BG00",
          typeId: obj.typeId || "T01",
          sec: [],
          q: String(obj.q),
          ko: obj.ko ? String(obj.ko) : "",
          createdAt: obj.createdAt || ""
        });
      }
    } catch (_) {}
    out.sort((a, b) => {
      const t = String(b.createdAt).localeCompare(String(a.createdAt));
      return t !== 0 ? t : String(b.id).localeCompare(String(a.id));
    });
    return out;
  }

  function nextCustomQId() {
    let max = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (typeof k !== "string" || k.indexOf(CQ_PREFIX) !== 0) continue;
        const m = k.slice(CQ_PREFIX.length).match(/^MY(\d+)$/);
        if (m) max = Math.max(max, parseInt(m[1], 10));
      }
    } catch (_) {}
    return `MY${String(max + 1).padStart(3, "0")}`;
  }

  /* ───── 내 주제 (custom topics) ───── */
  const TOPIC_KIND_META = {
    topic: { label: "일반", group: "내 주제", category: "내 주제" },
    surprise: { label: "돌발", group: "돌발", category: "돌발" },
    role: { label: "롤플레이", group: "역할", category: "롤플레이" }
  };

  function topicKindMeta(kind) {
    return TOPIC_KIND_META[kind] || TOPIC_KIND_META.topic;
  }

  function loadCustomTopics() {
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (typeof k !== "string" || k.indexOf(CT_PREFIX) !== 0) continue;
        const obj = lsJSON(k, null);
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) continue;
        const id = String(obj.id || k.slice(CT_PREFIX.length));
        if (!/^CT\d+$/.test(id)) continue;
        if (typeof obj.name !== "string" || !obj.name.trim()) continue;
        const kind = TOPIC_KIND_META[obj.kind] ? obj.kind : "topic";
        const meta = topicKindMeta(kind);
        out.push({
          id,
          name: obj.name.trim(),
          kind,
          group: meta.group,
          category: meta.category,
          custom: true,
          createdAt: obj.createdAt || "",
          updatedAt: obj.updatedAt || ""
        });
      }
    } catch (_) {}
    out.sort((a, b) => String(a.id).localeCompare(String(b.id)));
    return out;
  }

  function getAllTopics() {
    return D.topics.concat(loadCustomTopics());
  }

  function getTopicById(id) {
    if (TOPICMAP[id]) return TOPICMAP[id];
    return loadCustomTopics().find((t) => t.id === id) || null;
  }

  function nextCustomTopicId() {
    let max = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (typeof k !== "string" || k.indexOf(CT_PREFIX) !== 0) continue;
        const m = k.slice(CT_PREFIX.length).match(/^CT(\d+)$/);
        if (m) max = Math.max(max, parseInt(m[1], 10));
      }
    } catch (_) {}
    return `CT${String(max + 1).padStart(3, "0")}`;
  }

  function applyTopicSuffix(name, kind) {
    const trimmed = String(name === null || name === undefined ? "" : name).trim();
    if (!trimmed) return "";
    if (kind === "surprise") return /\(\s*돌발\s*\)$/.test(trimmed) ? trimmed : `${trimmed}(돌발)`;
    if (kind === "role") return /\(\s*롤플레이\s*\)$/.test(trimmed) ? trimmed : `${trimmed}(롤플레이)`;
    return trimmed;
  }

  function stripTopicSuffix(name, kind) {
    let n = String(name === null || name === undefined ? "" : name).trim();
    if (kind === "surprise") n = n.replace(/\s*\(\s*돌발\s*\)$/, "").trim();
    else if (kind === "role") n = n.replace(/\s*\(\s*롤플레이\s*\)$/, "").trim();
    return n;
  }

  function findDuplicateTopic(finalName, excludeId) {
    const key = String(finalName === null || finalName === undefined ? "" : finalName).trim().toLowerCase();
    if (!key) return null;
    return getAllTopics().find((t) => t.id !== excludeId && String(t.name || "").trim().toLowerCase() === key) || null;
  }

  function countQuestionsForTopic(topicId) {
    if (!topicId) return 0;
    let n = 0;
    B.questions.forEach((q) => { if (q.topicId === topicId) n += 1; });
    loadCustomQuestions().forEach((q) => { if (q.topicId === topicId) n += 1; });
    return n;
  }

  /* ───── 기존 질문 수정·숨김(소프트 삭제)·복구 ───── */
  function getQuestionOverride(qid) {
    if (!QMAP.has(qid)) return null;
    const ov = lsJSON(K.qOv(qid), null);
    if (!ov || typeof ov !== "object" || Array.isArray(ov)) return null;
    if (typeof ov.q !== "string" && typeof ov.ko !== "string") return null;
    return ov;
  }

  function hasOverride(qid) {
    return !!getQuestionOverride(qid);
  }

  function isBuiltInDeleted(qid) {
    return QMAP.has(qid) && lsGet(K.qDel(qid)) === "1";
  }

  function getEffectiveQuestion(q) {
    if (!q || typeof q !== "object") return q;
    if (q.src === "MY" || !QMAP.has(q.id)) return q;
    const ov = getQuestionOverride(q.id);
    if (!ov) return q;
    const merged = Object.assign({}, q);
    if (typeof ov.q === "string") merged.q = ov.q;
    if (typeof ov.ko === "string") merged.ko = ov.ko;
    merged.edited = true;
    return merged;
  }

  function effectiveBankQuestions(includeDeleted) {
    return B.questions
      .filter((q) => includeDeleted || !isBuiltInDeleted(q.id))
      .map(getEffectiveQuestion);
  }

  function deletedBuiltInQuestions() {
    return effectiveBankQuestions(true).filter((q) => isBuiltInDeleted(q.id));
  }

  function builtInHiddenCount() {
    return B.questions.filter((q) => lsGet(K.qDel(q.id)) === "1").length;
  }

  function getQuestionById(qid) {
    if (QMAP.has(qid)) return getEffectiveQuestion(QMAP.get(qid));
    return loadCustomQuestions().find((x) => x.id === qid) || null;
  }

  function refreshQuestionViews() {
    renderQuestions();
    renderCombo();
    renderSurprise();
    if (seq) renderSequence();
    renderHeader();
    renderWeakness();
  }

  function saveBuiltInEdit(qid) {
    const base = QMAP.get(qid);
    if (!base) return;
    const ta = document.getElementById(`q_edit_text_${qid}`);
    const koEl = document.getElementById(`q_edit_ko_${qid}`);
    const msg = document.getElementById(`q_edit_msg_${qid}`);
    const qText = ta ? String(ta.value).trim() : "";
    const koText = koEl ? String(koEl.value).trim() : "";
    if (!qText) {
      if (msg) msg.textContent = "질문 문장을 입력해 주세요.";
      return;
    }
    const baseQ = String(base.q === null || base.q === undefined ? "" : base.q).trim();
    const baseKo = String(base.ko === null || base.ko === undefined ? "" : base.ko).trim();
    if (qText === baseQ && koText === baseKo) {
      lsSet(K.qOv(qid), "");
    } else {
      lsSetJSON(K.qOv(qid), { q: qText, ko: koText, updatedAt: new Date().toISOString() });
    }
    markLocalUpdate(K.qOv(qid));
    openBuiltInEditId = null;
    const box = document.getElementById(`q_edit_${qid}`);
    if (box) box.hidden = true;
    refreshQuestionViews();
  }

  function hideBuiltInQuestion(qid) {
    if (!QMAP.has(qid)) return;
    lsSet(K.qDel(qid), "1");
    markLocalUpdate(K.qDel(qid));
    openBuiltInEditId = null;
    deleteConfirmBuiltInId = null;
    if (randomQId === qid) randomQId = null;
    if (seq && seq.ids.indexOf(qid) !== -1) {
      seq.ids = seq.ids.filter((x) => x !== qid);
      if (!seq.ids.length) {
        seq = null;
        const c = document.getElementById("seqCard");
        if (c) c.style.display = "none";
      } else if (seq.idx >= seq.ids.length) {
        seq.idx = seq.ids.length - 1;
      }
    }
    refreshQuestionViews();
  }

  function restoreBuiltInQuestion(qid) {
    if (!QMAP.has(qid)) return;
    lsSet(K.qDel(qid), "");
    markLocalUpdate(K.qDel(qid));
    if (builtInHiddenCount() === 0) showDeletedQ = false;
    refreshQuestionViews();
  }

  function deleteCustomQuestion(qid) {
    const keys = [
      K.customQ(qid), K.qDone(qid), K.qMemo(qid), K.qStatus(qid),
      K.qErr(qid), K.qAttempt(qid), K.qSec(qid), K.qWeak(qid), K.qAn(qid)
    ];
    keys.forEach((k) => { try { localStorage.removeItem(k); } catch (_) {} });
    markLocalUpdate(K.customQ(qid));
    if (randomQId === qid) randomQId = null;
    if (editingCustomQId === qid) closeCustomQForm();
  }

  function openCustomQForm(existing) {
    const box = document.getElementById("customQFormBox");
    if (!box) return;
    editingCustomQId = existing ? existing.id : null;
    document.getElementById("cqFormTitle").textContent = existing ? `✏️ 내 질문 수정 (${existing.id})` : "➕ 새 질문 추가";
    document.getElementById("cqText").value = existing ? existing.q : "";
    document.getElementById("cqTopic").value = existing && existing.topicId ? existing.topicId : "BG00";
    document.getElementById("cqType").value = existing && existing.typeId ? existing.typeId : "T01";
    document.getElementById("cqKo").value = existing ? (existing.ko || "") : "";
    document.getElementById("cqMemo").value = existing ? lsGet(K.qMemo(existing.id), "") : "";
    document.getElementById("cqMsg").textContent = "";
    box.style.display = "block";
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setTimeout(() => { try { document.getElementById("cqText").focus(); } catch (_) {} }, 50);
  }

  function closeCustomQForm() {
    editingCustomQId = null;
    const box = document.getElementById("customQFormBox");
    if (box) box.style.display = "none";
    const msg = document.getElementById("cqMsg");
    if (msg) msg.textContent = "";
  }

  function saveCustomQForm() {
    const qText = document.getElementById("cqText").value.trim();
    const msg = document.getElementById("cqMsg");
    if (!qText) {
      msg.textContent = "질문 문장을 입력해 주세요.";
      return;
    }
    const topicId = document.getElementById("cqTopic").value || "BG00";
    const typeId = document.getElementById("cqType").value || "T01";
    const ko = document.getElementById("cqKo").value.trim();
    const memo = document.getElementById("cqMemo").value;
    const isEdit = !!editingCustomQId;
    const id = isEdit ? editingCustomQId : nextCustomQId();
    const prev = isEdit ? lsJSON(K.customQ(id), {}) : {};
    lsSetJSON(K.customQ(id), {
      id,
      q: qText,
      ko,
      topicId,
      typeId,
      createdAt: prev && prev.createdAt ? prev.createdAt : new Date().toISOString()
    });
    lsSet(K.qMemo(id), memo);
    closeCustomQForm();
    if (!isEdit && (qPool === "al" || qPool === "base")) {
      qPool = "all";
      lsSet(K.qPool, qPool);
    }
    renderQuestions();
  }

  /* ───── 내 주제 UI (추가·수정·삭제) ───── */
  function renderCustomTopicPreview() {
    const nameEl = document.getElementById("ctName");
    const kindEl = document.getElementById("ctKind");
    const prev = document.getElementById("ctPreview");
    if (!nameEl || !kindEl || !prev) return;
    const raw = String(nameEl.value || "").trim();
    const kind = TOPIC_KIND_META[kindEl.value] ? kindEl.value : "topic";
    prev.textContent = raw ? `저장될 이름: ${applyTopicSuffix(raw, kind)}` : "저장될 이름: (이름을 입력하세요)";
  }

  function resetCustomTopicForm() {
    editingCustomTopicId = null;
    const nameEl = document.getElementById("ctName");
    if (nameEl) nameEl.value = "";
    const kindEl = document.getElementById("ctKind");
    if (kindEl) kindEl.value = "topic";
    const title = document.getElementById("ctFormTitle");
    if (title) title.textContent = "➕ 새 주제 추가";
    const save = document.getElementById("btnSaveCustomTopic");
    if (save) save.textContent = "추가";
    const cancel = document.getElementById("btnCancelCustomTopic");
    if (cancel) cancel.hidden = true;
    const msg = document.getElementById("ctMsg");
    if (msg) msg.textContent = "";
    renderCustomTopicPreview();
  }

  function renderCustomTopicList() {
    const box = document.getElementById("ctList");
    if (!box) return;
    const topics = loadCustomTopics();
    if (!topics.length) {
      box.innerHTML = `<p class="ct-empty muted">아직 추가한 주제가 없습니다. 위에서 첫 주제를 추가해 보세요.</p>`;
      return;
    }
    box.innerHTML = topics.map((t) => {
      const meta = topicKindMeta(t.kind);
      const linked = countQuestionsForTopic(t.id);
      const delOpen = ctDeleteConfirmId === t.id;
      const blocked = ctDeleteBlockedId === t.id;
      const pillCls = t.kind === "surprise" ? "pill amber" : t.kind === "role" ? "pill accent" : "pill";
      const idAttr = esc(t.id);
      return `<div class="ct-item" data-ct-item="${idAttr}">
        <div class="ct-item-row">
          <span class="${pillCls}">${esc(meta.label)}</span>
          <span class="ct-item-name">${esc(t.name)}</span>
          <span class="pill">질문 ${linked}개</span>
          <span class="ct-item-actions">
            <button type="button" class="btn sm" data-ct-edit="${idAttr}">수정</button>
            <button type="button" class="btn sm danger" data-ct-del="${idAttr}">삭제</button>
          </span>
        </div>
        <div class="cq-del-confirm" id="ct_confirm_${idAttr}"${delOpen ? "" : " hidden"}>
          <span>이 주제를 삭제할까요?</span>
          <button type="button" class="btn sm danger-btn" data-ct-del-yes="${idAttr}">삭제</button>
          <button type="button" class="btn sm" data-ct-del-no="${idAttr}">취소</button>
        </div>
        <div class="cq-del-confirm ct-blocked" id="ct_block_${idAttr}"${blocked ? "" : " hidden"}>연결된 질문이 ${linked}개 있어 삭제할 수 없어요. 먼저 질문을 다른 주제로 옮기거나 삭제해 주세요.</div>
      </div>`;
    }).join("");
  }

  function openCustomTopicBox() {
    const box = document.getElementById("customTopicBox");
    if (!box) return;
    box.hidden = false;
    renderCustomTopicList();
    setTimeout(() => { try { const n = document.getElementById("ctName"); if (n) n.focus(); } catch (_) {} }, 50);
  }

  function closeCustomTopicBox() {
    const box = document.getElementById("customTopicBox");
    if (box) box.hidden = true;
    ctDeleteConfirmId = null;
    ctDeleteBlockedId = null;
    resetCustomTopicForm();
  }

  function startCustomTopicEdit(id) {
    const t = getTopicById(id);
    if (!t || !t.custom) return;
    editingCustomTopicId = id;
    ctDeleteConfirmId = null;
    ctDeleteBlockedId = null;
    const nameEl = document.getElementById("ctName");
    const kindEl = document.getElementById("ctKind");
    if (nameEl) nameEl.value = stripTopicSuffix(t.name, t.kind);
    if (kindEl) kindEl.value = TOPIC_KIND_META[t.kind] ? t.kind : "topic";
    const title = document.getElementById("ctFormTitle");
    if (title) title.textContent = `✏️ 주제 수정 (${id})`;
    const save = document.getElementById("btnSaveCustomTopic");
    if (save) save.textContent = "저장";
    const cancel = document.getElementById("btnCancelCustomTopic");
    if (cancel) cancel.hidden = false;
    const msg = document.getElementById("ctMsg");
    if (msg) msg.textContent = "";
    renderCustomTopicPreview();
    renderCustomTopicList();
    try { if (nameEl) nameEl.focus(); } catch (_) {}
  }

  function saveCustomTopicForm() {
    const nameEl = document.getElementById("ctName");
    const kindEl = document.getElementById("ctKind");
    const msg = document.getElementById("ctMsg");
    const raw = nameEl ? String(nameEl.value || "").trim() : "";
    if (!raw) {
      if (msg) msg.textContent = "주제 이름을 입력해 주세요.";
      return;
    }
    const kind = kindEl && TOPIC_KIND_META[kindEl.value] ? kindEl.value : "topic";
    const meta = topicKindMeta(kind);
    const finalName = applyTopicSuffix(raw, kind);
    const isEdit = !!editingCustomTopicId;
    const id = isEdit ? editingCustomTopicId : nextCustomTopicId();
    const dup = findDuplicateTopic(finalName, isEdit ? id : null);
    if (dup) {
      if (msg) msg.textContent = `같은 이름의 주제가 이미 있습니다: ${dup.name}`;
      return;
    }
    const now = new Date().toISOString();
    const prev = isEdit ? lsJSON(K.customTopic(id), {}) : {};
    lsSetJSON(K.customTopic(id), {
      id,
      name: finalName,
      kind,
      group: meta.group,
      category: meta.category,
      createdAt: prev && prev.createdAt ? prev.createdAt : now,
      updatedAt: now
    });
    markLocalUpdate(K.customTopic(id));
    resetCustomTopicForm();
    ctDeleteConfirmId = null;
    ctDeleteBlockedId = null;
    populateTopicSelect();
    renderCustomTopicList();
    refreshTopicViews();
  }

  function requestCustomTopicDelete(id) {
    const t = getTopicById(id);
    if (!t || !t.custom) return;
    const linked = countQuestionsForTopic(id);
    ctDeleteBlockedId = linked > 0 ? id : null;
    ctDeleteConfirmId = linked > 0 ? null : id;
    renderCustomTopicList();
  }

  function cancelCustomTopicDelete(id) {
    if (ctDeleteConfirmId === id) ctDeleteConfirmId = null;
    if (ctDeleteBlockedId === id) ctDeleteBlockedId = null;
    renderCustomTopicList();
  }

  function confirmCustomTopicDelete(id) {
    const t = getTopicById(id);
    if (!t || !t.custom) return;
    const linked = countQuestionsForTopic(id);
    if (linked > 0) {
      ctDeleteBlockedId = id;
      ctDeleteConfirmId = null;
      renderCustomTopicList();
      return;
    }
    try { localStorage.removeItem(K.customTopic(id)); } catch (_) {}
    markLocalUpdate(K.customTopic(id));
    ctDeleteConfirmId = null;
    ctDeleteBlockedId = null;
    if (editingCustomTopicId === id) resetCustomTopicForm();
    const sel = document.getElementById("qTopicFilter");
    if (sel && sel.value === id) sel.value = "ALL";
    const cq = document.getElementById("cqTopic");
    if (cq && cq.value === id) cq.value = "BG00";
    populateTopicSelect();
    renderCustomTopicList();
    refreshTopicViews();
  }

  function refreshTopicViews() {
    renderQuestions();
    renderSurprise();
    renderWeakness();
    if (seq) renderSequence();
  }

  function baseQuestions() { return effectiveBankQuestions(false).filter((q) => q.src !== "AL"); }
  function alQuestions() { return effectiveBankQuestions(false).filter((q) => q.src === "AL"); }
  function poolQuestions() {
    const custom = loadCustomQuestions();
    if (qPool === "custom") return custom;
    if (qPool === "al") return alQuestions();
    if (qPool === "base") return baseQuestions();
    return custom.concat(effectiveBankQuestions(false));
  }

  function setPool(v) {
    qPool = ["base", "all", "al", "custom"].indexOf(v) === -1 ? "all" : v;
    showDeletedQ = false;
    lsSet(K.qPool, qPool);
    const a = document.getElementById("qPoolFilter");
    if (a) a.value = qPool;
    const b = document.getElementById("comboPoolSelect");
    if (b) b.value = qPool;
    qShown = 24;
    quickMode = "";
    renderQuestions();
  }

  function metrics() {
    let planDoneMin = 0;
    let actualMin = 0;
    let optionalMin = 0;
    let requiredTotal = 0;
    D.days.forEach((day) => {
      day.tasks.forEach((t) => {
        if (!t.optional) requiredTotal += 1;
        if (t.optional) return;
        if (lsGet(K.taskDone(t.id)) === "1") planDoneMin += t.min;
        const m = parseInt(lsGet(K.taskMin(t.id), "0"), 10);
        if (!isNaN(m) && m > 0) actualMin += m;
      });
    });
    optionalMin = Math.min(180, Math.max(0, parseInt(lsGet(K.opt1225, "0"), 10) || 0));
    actualMin += optionalMin;

    const surveyDone = D.survey.filter((s) => lsGet(K.surveyDone(s.id)) === "1").length;
    const typeSet = new Set();
    const visibleBank = effectiveBankQuestions(false);
    visibleBank.forEach((q) => { if (getStatus(q.id) > 0) typeSet.add(q.typeId); });
    const comboTransfer = visibleBank.filter((q) => q.src === "C" && getStatus(q.id) === 3).length;
    const qDone = baseQuestions().filter((q) => lsGet(K.qDone(q.id)) === "1").length;
    const alDone = alQuestions().filter((q) => lsGet(K.qDone(q.id)) === "1").length;

    return {
      planDoneMin, actualMin, optionalMin, surveyDone,
      typeAttempted: typeSet.size,
      comboTransfer,
      qDone,
      alDone,
      requiredTotal
    };
  }

  function renderHeader() {
    const m = metrics();
    const el = (id) => document.getElementById(id);

    const planPct = pct(m.planDoneMin, D.meta.baseTotalMin);
    el("statPlan").textContent = `${planPct}%`;
    el("statPlanSub").textContent = `${m.planDoneMin} / ${D.meta.baseTotalMin}분 (기본 35h)`;
    el("planBar").style.width = `${Math.min(100, planPct)}%`;

    el("statActual").textContent = `${m.actualMin}분`;
    el("statActualSub").textContent = `약 ${(m.actualMin / 60).toFixed(1)}시간 (선택 +${m.optionalMin}분)`;

    const svPct = pct(m.surveyDone, D.survey.length);
    el("statSurvey").textContent = `${m.surveyDone} / ${D.survey.length}`;
    el("statSurveySub").textContent = `주제 완료율 ${svPct}%`;
    el("surveyBar").style.width = `${Math.min(100, svPct)}%`;

    const typePct = pct(m.typeAttempted, D.meta.types);
    el("statType").textContent = `${m.typeAttempted} / ${D.meta.types}`;
    el("typeBar").style.width = `${Math.min(100, typePct)}%`;

    const comboPct = pct(m.comboTransfer, D.meta.matrixCells);
    el("statCombo").textContent = `${m.comboTransfer} / ${D.meta.matrixCells}`;
    el("comboBar").style.width = `${Math.min(100, comboPct)}%`;

    el("statQ").textContent = `${m.qDone} / ${baseQuestions().length}`;
    const qSub = document.getElementById("statQSub");
    if (qSub) qSub.textContent = `기본 ${baseQuestions().length} + AL 심화 ${m.alDone} / ${alQuestions().length}`;
  }

  /* ───── Tabs ───── */
  function goTab(tab) {
    activeTab = tab;
    sessionStorage.setItem("opic_v5_ui_tab", tab);
    applyTab();
    const p = document.getElementById(`panel_${tab}`);
    if (p) p.scrollIntoView({ behavior: "auto", block: "start" });
  }

  function applyTab() {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === activeTab);
    });
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel_${activeTab}`);
    });
    const active = document.querySelector(".tab-btn.active");
    if (active) active.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    const panel = document.getElementById(`panel_${activeTab}`);
    if (panel) autoResizeAllMemos(panel);
    // 메모 탭이 보이기 시작하면 그리드 카드의 실제 줄 수를 다시 재어 ‘더 보기’ 안내를 맞춘다.
    if (activeTab === "memo") renderMemoBoard();
  }

  /* ───── 시작 ───── */
  function renderStart() {
    const guide = document.getElementById("startGuideList");
    guide.innerHTML = D.startGuide.map((g) => `
      <div class="guide-item">
        <div class="guide-num">${g.n}</div>
        <div>
          <p class="guide-text">${esc(g.text)}</p>
          ${g.refs && g.refs.length ? `<div class="ref-list">${g.refs.map((r) => `<span class="pill mono">근거 ${esc(r)}</span>`).join("")}</div>` : ""}
        </div>
      </div>
    `).join("");

    const st = document.getElementById("structure15");
    st.innerHTML = `<thead><tr><th>위치</th><th>영역</th><th>대표 질문 기능</th><th>실전 연습</th></tr></thead><tbody>` +
      D.structure15.map((r) => `<tr><td class="mono">${esc(r.pos)}</td><td>${esc(r.area)}</td><td>${esc(r.fn)}</td><td>${esc(r.how)}</td></tr>`).join("") +
      `</tbody>`;

    const cl = document.getElementById("startCheckList");
    cl.innerHTML = D.startChecks.map((c) => `
      <label class="checkline big"><input type="checkbox" data-startcheck="${c.id}" ${lsGet(K.startCheck(c.id)) === "1" ? "checked" : ""}> ${esc(c.label)}</label>
    `).join("");
    updateStartCount();

    document.getElementById("dailySteps").innerHTML = D.dailySteps.map((s) => `<li>${esc(s)}</li>`).join("");
  }

  function updateStartCount() {
    const n = D.startChecks.filter((c) => lsGet(K.startCheck(c.id)) === "1").length;
    const el = document.getElementById("startCheckCount");
    if (el) el.textContent = `${n} / ${D.startChecks.length}`;
  }

  const VIDEO_GROUPS = [
    { id: "strategy", title: "🎯 전략·기본 틀", desc: "시험 전략, 만능 문장 구조, 시제·비교 교정", ids: ["V01", "V02", "V13"] },
    { id: "daily", title: "🏠 직장·집·취미", desc: "회사·협업, 집·휴가·영화/TV·음악·재활용, 주말 휴식", ids: ["V03", "V04", "V06"] },
    { id: "active", title: "🏃 운동·여행·해변", desc: "조깅·운동, 여행 경험, 국내 여행·루틴·문제 해결, 해변 듣기", ids: ["V08", "V09", "V10", "V11"] },
    { id: "practice", title: "🌀 경험·돌발·롤플레이·마무리", desc: "과거 경험·비교 코칭, 롤플레이 패턴, 날씨 콤보, 실전 시뮬레이션", ids: ["V05", "V07", "V12", "V14"] }
  ];

  function dayNumLabel(day) {
    const idx = D.days.findIndex((d) => d.date === day.date);
    return idx >= 0 ? `Day ${idx + 1}` : day.label;
  }

  function courseVideoRanges(vid) {
    const list = [];
    D.days.forEach((day, idx) => {
      const ranges = [];
      (day.tasks || []).forEach((t) => {
        (t.videos || []).forEach((v) => {
          if (v.id === vid && v.range) ranges.push(v.range);
        });
      });
      if (ranges.length) list.push(`Day ${idx + 1}: ${Array.from(new Set(ranges)).join(" · ")}`);
    });
    return list;
  }

  /* ───── 학습 코스 (Day 1~22) ───── */
  function renderTodayCard() {
    const box = document.getElementById("todayCard");
    const doneDays = D.days.filter((d) => {
      const req = d.tasks.filter((t) => !t.optional);
      return req.length > 0 && req.every((t) => lsGet(K.taskDone(t.id)) === "1");
    }).length;
    const totalReq = D.days.reduce((s, d) => s + d.tasks.filter((t) => !t.optional).length, 0);
    const doneReq = D.days.reduce((s, d) => s + d.tasks.filter((t) => !t.optional && lsGet(K.taskDone(t.id)) === "1").length, 0);
    const nextDay = D.days.find((d) => {
      const req = d.tasks.filter((t) => !t.optional);
      return req.length > 0 && req.some((t) => lsGet(K.taskDone(t.id)) !== "1");
    }) || D.days[0];
    const watchedCnt = D.videos.filter((v) => lsGet(K.vDone(v.id)) === "1").length;
    box.innerHTML = `
      <div class="card-title">
        <span>학습 코스 진행 · 다음: ${esc(dayNumLabel(nextDay))}</span>
        <span class="pill accent">${esc(nextDay.phase)} · 권장 ${nextDay.baseMin}분</span>
      </div>
      <h3 class="today-topic">${esc(nextDay.topic)}</h3>
      <p class="muted">${esc(nextDay.focus || "날짜 제약 없이 Day 1~22 순서나 필요한 주제대로 골라 학습하세요.")}</p>
      <div class="today-stats">
        <div><span class="k">완료 과제</span><span class="v">${doneReq} / ${totalReq}</span></div>
        <div><span class="k">완료 Day</span><span class="v">${doneDays} / ${D.days.length}</span></div>
        <div><span class="k">시청한 영상</span><span class="v">${watchedCnt} / ${D.videos.length}</span></div>
      </div>
      <div class="ref-list">
        <button type="button" class="btn primary" data-go-date="${esc(nextDay.date)}">${esc(dayNumLabel(nextDay))} 과제 펼치기</button>
        <button type="button" class="btn" data-jump-tab="videos">🎬 교육 영상 모음</button>
        <button type="button" class="btn" data-jump-tab="weakness">🩺 취약점 기록</button>
      </div>`;
  }

  function renderCalendar() {
    const cal = document.getElementById("calGrid");
    cal.innerHTML = D.days.map((day, idx) => {
      const req = day.tasks.filter((t) => !t.optional);
      const done = req.length > 0 && req.every((t) => lsGet(K.taskDone(t.id)) === "1");
      const cls = ["day-chip",
        day.date === selectedDate ? "selected" : "",
        done ? "done" : "",
        day.isExam ? "exam" : ""].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" data-go-date="${day.date}">
        <div class="d-date"><span>Day ${idx + 1}</span><span>${day.isExam ? "🎯" : done ? "✅" : ""}</span></div>
        <div class="d-min">${day.isExam ? esc(day.phase) : `${day.baseMin}분`}</div>
      </button>`;
    }).join("");
  }

  function practiceButtons(list) {
    if (!list || !list.length) return "";
    const combos = new Set();
    const singles = [];
    list.forEach((id) => {
      if (/^N0\d$/.test(id)) { singles.push({ id, kind: "note" }); return; }
      if (/^C\d\d-0\d$/.test(id)) { combos.add(id.slice(0, 3)); return; }
      if (/^U\d\d-0\d$/.test(id)) { combos.add(id.slice(0, 3)); return; }
      if (/^RP\d\d-\d\d$/.test(id)) { combos.add(id.slice(0, 4)); return; }
      singles.push({ id, kind: "q" });
    });
    let out = "";
    combos.forEach((c) => {
      out += `<button type="button" class="btn sm accent-btn" data-combo="${c}">▶ ${c} 연속</button>`;
    });
    singles.slice(0, 14).forEach((s) => {
      if (s.kind === "note") out += `<button type="button" class="btn sm" data-note="${s.id}">📝 ${s.id}</button>`;
      else {
        const isMock = /^[EM]\d\d/.test(s.id);
        if (isMock) out += `<button type="button" class="btn sm" data-mock-open="${s.id}">⏱ ${s.id}</button>`;
        else out += `<button type="button" class="btn sm" data-practice="${s.id}">▶ ${s.id}</button>`;
      }
    });
    if (singles.length > 14) out += `<span class="muted">외 ${singles.length - 14}개</span>`;
    return out;
  }

  function renderDay() {
    const day = D.days.find((d) => d.date === selectedDate) || D.days[0];
    const phase = D.phases.find((p) => p.id === day.phase);
    const box = document.getElementById("dayDetail");

    let tasks = "";
    if (!day.tasks.length) {
      tasks = `<div class="warn-box">${esc(day.note || "시험일에는 기본 학습시간을 배정하지 않습니다.")}</div>`;
    } else {
      tasks = day.tasks.map((t) => {
        const checked = lsGet(K.taskDone(t.id)) === "1";
        const actual = t.optional ? lsGet(K.opt1225, "") : lsGet(K.taskMin(t.id), "");
        const memo = lsGet(K.taskMemo(t.id), "");
        const videos = (t.videos || []).map((v) => {
          const meta = D.videos.find((x) => x.id === v.id);
          return `<button type="button" class="video-chip" data-video-id="${v.id}">🎬 ${v.id} · ${esc(v.range)}${meta ? ` · ${esc(meta.channel)}` : ""}</button>`;
        }).join("");
        const modeLabel = t.mode === "mock" ? "40분 모의고사" : t.mode === "diag" ? "무준비 진단" : t.mode === "analysis" ? "분석·교정" : t.mode === "mix" ? "무작위 MIX" : "학습";
        return `<div class="task-item ${checked ? "checked" : ""}">
          <div class="task-head">
            <input type="checkbox" id="chk_${t.id}" data-task="${t.id}" ${checked ? "checked" : ""}>
            <div class="task-main">
              <div class="task-meta">
                <span class="pill mono">${esc(t.id)}</span>
                <span class="pill ${t.optional ? "amber" : "accent"}">${t.optional ? "선택 0~180분" : `계획 ${t.min}분`}</span>
                <span class="pill">${esc(modeLabel)}</span>
                ${(t.videos || []).length ? `<span class="pill">영상 ${(t.videos || []).reduce((s, v) => s + v.cap, 0)}분</span>` : ""}
              </div>
              <label class="task-title" for="chk_${t.id}">${esc(t.title)}</label>
              <div class="task-scope">범위: ${esc(t.scope)}</div>
              ${t.steps ? `<div class="task-steps"><strong>실행 순서</strong> ${esc(t.steps)}</div>` : ""}
              ${t.output ? `<div class="task-output"><strong>최소 산출물</strong> ${esc(t.output)}</div>` : ""}
              ${videos ? `<div class="ref-list">${videos}</div>` : ""}
              ${(t.typeFocus || []).length ? `<div class="ref-list">${(t.typeFocus || []).map((tid) => `<button type="button" class="btn sm" data-type-jump="${tid}">🧩 ${tid} 유형</button>`).join("")}</div>` : ""}
              <div class="ref-list">
                ${/17\.[12]|Waiver/.test((t.scope || "") + (t.steps || "")) ? `<button type="button" class="btn sm" data-jump-tab="start">🚀 17.1~2 시험 안내</button>` : ""}
                ${/10절/.test((t.scope || "") + (t.steps || "")) ? `<button type="button" class="btn sm" data-jump-tab="expressions">📖 10절 답변 구조·표현</button>` : ""}
                ${/18\.4/.test((t.scope || "") + (t.steps || "")) ? `<button type="button" class="btn sm" data-jump-tab="types">🧩 18.4 문법·교정</button>` : ""}
                ${/19\.6/.test((t.scope || "") + (t.steps || "")) ? `<button type="button" class="btn sm" data-jump-tab="combo">📒 19.6 경험 소재</button>` : ""}
                ${practiceButtons(t.practice)}
                ${(t.mockAlt || []).map((mid) => /^E/.test(mid)
                  ? `<button type="button" class="btn sm amber-btn" data-mock-open="${mid}">⏱ ${mid} (외부)</button>`
                  : `<button type="button" class="btn sm amber-btn" data-mock-start="${mid}">⏱ ${mid} (자체)</button>`).join("")}
                ${t.weakness ? `<button type="button" class="btn sm" data-jump-tab="weakness">🩺 취약 유형 선택</button>` : ""}
                ${t.mode === "analysis" ? `<button type="button" class="btn sm" data-jump-tab="weakness">📋 문항별 분석</button>` : ""}
              </div>
              <div class="task-inputs">
                <input type="number" min="0" max="${t.optional ? 180 : 360}" class="input input-min" placeholder="실제(분)" data-min-task="${t.id}" data-opt="${t.optional ? "1" : "0"}" value="${esc(actual)}">
                <input type="text" class="input input-memo" placeholder="학습 메모 / 교정 표현" data-memo-task="${t.id}" value="${esc(memo)}">
              </div>
            </div>
          </div>
        </div>`;
      }).join("");
    }

    const refs = (day.refs || []).map((rid) => {
      if (D.resources.find((r) => r.id === rid)) {
        return `<button type="button" class="ref-link" data-ref="${rid}">↗ ${rid}</button>`;
      }
      if (D.evidence.find((r) => r.id === rid)) {
        return `<span class="pill mono">근거 ${rid}</span>`;
      }
      return `<span class="pill">${esc(rid)}</span>`;
    }).join("");

    box.innerHTML = `
      <div class="card-title">
        <span>${esc(dayNumLabel(day))} · ${esc(day.topic)}</span>
        <span class="pill accent">${esc(day.phase)}</span>
      </div>
      <div class="day-badges">
        <span class="pill">계획 ${day.baseMin}분</span>
        <span class="pill">영상 상한 ${day.videoCap || 0}분</span>
        ${day.split ? `<span class="pill">복습/학습/발화/교정 ${esc(day.split)}</span>` : ""}
        ${day.focus ? `<span class="pill amber">${esc(day.focus)}</span>` : ""}
      </div>
      ${day.note ? `<div class="warn-box">${esc(day.note)}</div>` : ""}
      ${tasks}
      ${refs ? `<div class="ref-list">${refs}</div>` : ""}
    `;
    renderDayVideos(day);
  }

  function renderDayVideos(day) {
    const ids = day.videos || [];
    const capEl = document.getElementById("dayVideoCap");
    if (capEl) capEl.textContent = `${day.videoCap || 0}분`;
    const wp = document.getElementById("dayWatchPractice");
    if (wp) {
      const text = (D.videoPractice || {})[day.date];
      wp.innerHTML = text ? `<strong>시청 후 실습</strong> ${esc(text)}` : "";
      wp.style.display = text ? "block" : "none";
    }
    document.querySelectorAll("#dayVideos .video-item").forEach((el) => {
      const id = el.dataset.vid;
      el.hidden = !ids.includes(id);
      if (ids.includes(id)) {
        const ranges = [];
        day.tasks.forEach((t) => (t.videos || []).forEach((v) => { if (v.id === id) ranges.push(v.range); }));
        const span = el.querySelector(`[data-vrange="${id}"]`);
        if (span) span.textContent = ranges.length ? `이 날짜: ${ranges.join(" / ")}` : "";
      }
    });
    if (!ids.length) {
      const box = document.getElementById("dayVideos");
      if (box && !box.querySelector(".no-video")) {
        const p = document.createElement("p");
        p.className = "muted no-video";
        p.textContent = "이 날짜에는 영상 배정이 없습니다. 자체 교재와 질문 연습으로 진행하세요.";
        box.appendChild(p);
      }
    } else {
      const nv = document.querySelector("#dayVideos .no-video");
      if (nv) nv.remove();
    }
  }

  function highlightVideo(id) {
    const el = document.querySelector(`#dayVideos .video-item[data-vid="${id}"]`);
    if (el) {
      el.hidden = false;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 1400);
    }
  }

  /* ───── 유형 ───── */
  function renderTypes() {
    const box = document.getElementById("typeCards");
    box.innerHTML = D.types.map((t) => `
      <div class="type-card">
        <div class="type-head">
          <span class="type-id mono">${t.id}</span>
          <strong>${esc(t.ko)}</strong>
          <span class="pill">${esc(t.where)}</span>
        </div>
        <div class="type-signals mono">${esc(t.signals)}</div>
        <div class="type-row"><span class="k">시간대</span><span>${esc(t.time)}</span></div>
        <div class="type-row"><span class="k">구조</span><span>${esc(t.structure)}</span></div>
        <details class="type-example">
          <summary>예문 · 체크 기준 펼치기</summary>
          <p class="example-en">${esc(t.example)}</p>
          <p class="muted">${esc(t.check)}</p>
        </details>
        <div class="ref-list"><button type="button" class="btn sm" data-type-jump="${t.id}">${t.id === "T00" ? "▶ 모의고사 Q1에서 연습" : "▶ 이 유형 질문 연습"}</button></div>
      </div>
    `).join("");

    const five = document.getElementById("fiveSecTable");
    five.innerHTML = `<thead><tr><th>들린 말</th><th>생각할 것</th><th>바로 시작할 말</th></tr></thead><tbody>` +
      D.fiveSec.map((r) => `<tr><td class="mono">${esc(r.heard)}</td><td>${esc(r.think)}</td><td>${esc(r.start)}</td></tr>`).join("") + `</tbody>`;

    const gr = document.getElementById("grammarTable");
    gr.innerHTML = `<thead><tr><th>기능</th><th>틀린 예</th><th>교정 예</th><th>핵심</th></tr></thead><tbody>` +
      D.grammar.map((g) => `<tr><td>${esc(g.fn)}</td><td class="bad-en">${esc(g.bad)}</td><td class="good-en">${esc(g.good)}</td><td>${esc(g.why)}</td></tr>`).join("") + `</tbody>`;

    document.getElementById("irregularBox").textContent = `불규칙 동사: ${D.irregularVerbs}`;
    document.getElementById("frameBox").textContent = `의문문 틀: ${D.questionFrames}`;
    document.getElementById("recoveryList").innerHTML = D.recovery.map((r) => `<span class="recovery-chip mono">${esc(r)}</span>`).join("");

    const lt = document.getElementById("lengthTable");
    lt.innerHTML = `<thead><tr><th>구분</th><th>최초 연습 목표</th><th>이후 목표</th></tr></thead><tbody>` +
      D.answerLength.map((r) => `<tr><td>${esc(r.kind)}</td><td>${esc(r.first)}</td><td>${esc(r.later)}</td></tr>`).join("") + `</tbody>`;

    const tt = document.getElementById("timeTable");
    tt.innerHTML = `<thead><tr><th>구간</th><th>권장 시간</th><th>내용</th></tr></thead><tbody>` +
      D.timePlan.map((r) => `<tr><td>${esc(r.part)}</td><td>${esc(r.time)}</td><td>${esc(r.desc)}</td></tr>`).join("") + `</tbody>`;
  }

  /* ───── 콤보 ───── */
  function renderCombo() {
    const topics = getAllTopics().filter((t) => t.kind === "topic" && t.id !== "BG00" && t.combo);
    const head = `<thead><tr><th>주제</th><th>T01 묘사</th><th>T02 습관</th><th>T03 경험</th><th>T04 비교</th><th>3연속</th></tr></thead>`;
    const rows = topics.map((t, idx) => {
      const combo = `C${pad(idx + 1)}`;
      const cells = [1, 2, 3, 4].map((n) => {
        const qid = `${combo}-0${n}`;
        const hiddenQ = isBuiltInDeleted(qid);
        const st = getStatus(qid);
        return `<td><button type="button" class="matrix-cell ${hiddenQ ? "hidden-q " : ""}s${hiddenQ ? 0 : st}" data-practice="${qid}" title="${qid}${hiddenQ ? " · 삭제됨" : " · " + D.typeStatus[st]}"><span>${hiddenQ ? "–" : st === 3 ? "★" : st === 2 ? "✓" : st === 1 ? "·" : ""}</span></button></td>`;
      }).join("");
      return `<tr><th class="topic-th">${esc(t.name)}<span class="muted">${esc(combo)}</span></th>${cells}<td><button type="button" class="btn sm" data-combo="${combo}">▶</button></td></tr>`;
    }).join("");
    document.getElementById("comboMatrix").innerHTML = head + `<tbody>${rows}</tbody>`;

    document.getElementById("comboTopicButtons").innerHTML = topics.map((t, idx) => {
      const combo = `C${pad(idx + 1)}`;
      return `<button type="button" class="btn sm" data-combo="${combo}">${esc(t.name)}</button>`;
    }).join("");

    document.getElementById("noteList").innerHTML = D.notes.map((n) => `
      <div class="note-item">
        <div class="note-head"><span class="pill mono">${n.id}</span><strong>${esc(n.topic)}</strong><span class="pill">${esc(n.related)}</span></div>
        <div class="muted">${esc(n.write)}</div>
        <textarea class="input full" placeholder="영어 키워드 3~5개" data-note-memo="${n.id}">${esc(lsGet(K.note(n.id), ""))}</textarea>
      </div>
    `).join("");

    const alBox = document.getElementById("alList");
    if (alBox) {
      const topics = getAllTopics().filter((t) => t.combo);
      alBox.innerHTML = topics.map((t) => {
        const aqs = alQuestions().filter((q) => q.comboId === t.combo.replace("C", "AL"));
        const done = aqs.filter((q) => getStatus(q.id) === 3).length;
        return `<div class="al-row">
          <div class="al-head"><strong>${esc(t.name)}</strong><span class="muted">${esc(t.combo)} → ${esc(t.combo.replace("C", "AL"))}</span><span class="pill">${done}/${aqs.length} 변형 확인</span></div>
          ${aqs.map((q) => `<div class="al-q">
            <span class="pill mono">${esc(q.id)}</span>
            <span class="pill accent">${esc(q.typeId)}</span>
            ${lsGet(K.qWeak(q.id)) === "1" ? `<span class="pill amber">미숙</span>` : ""}
            <span class="q-en small">${esc(q.q)}</span>
            <span class="pill st${getStatus(q.id)}">${esc(D.typeStatus[getStatus(q.id)])}</span>
            <button type="button" class="btn sm" data-practice="${q.id}">▶</button>
          </div>`).join("")}
          <div class="ref-list"><button type="button" class="btn sm accent-btn" data-combo="${t.combo.replace("C", "AL")}">▶ ${esc(t.combo.replace("C", "AL"))} 심화 2문항</button></div>
        </div>`;
      }).join("");
      const alDone = alQuestions().filter((q) => getStatus(q.id) >= 1).length;
      const alSum = document.getElementById("alSummary");
      if (alSum) alSum.textContent = `AL 심화 28문항 중 ${alDone}문항 시도`;
    }
  }

  /* ───── 연속 연습 ───── */
  function startSequence(ids, title) {
    const valid = ids.filter((id) => !!getQuestionById(id));
    if (!valid.length) return;
    seq = { ids: valid, idx: 0, title };
    document.getElementById("seqCard").style.display = "block";
    document.getElementById("seqTitle").textContent = title;
    renderSequence();
    goTab("questions");
    document.getElementById("seqCard").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ───── 답변 메모 자동 높이 · 답변만 접기/펼치기 ───── */
  const QMEMO_MIN_H = 50;
  function memoCountLabel(v) {
    const s = String(v === null || v === undefined ? "" : v);
    return s ? ` · ${memoCharLen(s)}자` : "";
  }
  function autoResizeMemo(el) {
    if (!el || el.hidden) return;
    if (!el.style) return;
    el.style.height = "auto";
    const h = Math.max(QMEMO_MIN_H, el.scrollHeight || 0);
    el.style.height = h + "px";
  }
  function autoResizeAllMemos(root) {
    const scope = root || document;
    if (!scope || typeof scope.querySelectorAll !== "function") return;
    const list = scope.querySelectorAll("textarea[data-qmemo]");
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      const ta = list[i];
      if (ta && !ta.hidden) autoResizeMemo(ta);
    }
  }
  /* ───── 메모 카드 수정창: 내용 전체가 보이도록 높이 자동 확장(최소 96px) ───── */
  const MEMO_EDIT_MIN_H = 96;
  function autoResizeMemoEdit(ta) {
    if (!ta || !ta.style) return;
    ta.style.height = "auto";
    const h = Math.max(MEMO_EDIT_MIN_H, ta.scrollHeight || 0);
    ta.style.height = h + "px";
  }
  function autoResizeMemoEditInputs(root) {
    const scope = root || document;
    if (!scope || typeof scope.querySelectorAll !== "function") return;
    const list = scope.querySelectorAll("textarea[data-mc-edit-text]");
    if (!list) return;
    for (let i = 0; i < list.length; i++) autoResizeMemoEdit(list[i]);
  }
  function updateQmemoCounts(qid, val) {
    const label = memoCountLabel(val);
    ["q", "seq"].forEach((scope) => {
      const c = document.getElementById(`qmemo_count_${scope}_${qid}`);
      if (c) c.textContent = label;
    });
  }
  function applyMemoFoldDom(qid) {
    const folded = collapsedMemos.has(qid);
    if (typeof document.querySelectorAll !== "function") return;
    const sel = (typeof CSS !== "undefined" && CSS && typeof CSS.escape === "function") ? CSS.escape(qid) : qid;
    const tas = document.querySelectorAll(`textarea[data-qmemo="${sel}"]`);
    if (tas) {
      for (let i = 0; i < tas.length; i++) {
        const ta = tas[i];
        if (!ta) continue;
        ta.hidden = folded;
        if (!folded) autoResizeMemo(ta);
      }
    }
    const btns = document.querySelectorAll(`[data-qmemo-toggle="${sel}"]`);
    if (btns) {
      for (let i = 0; i < btns.length; i++) {
        const b = btns[i];
        if (!b) continue;
        b.textContent = folded ? "펼치기" : "접기";
        if (typeof b.setAttribute === "function") b.setAttribute("aria-expanded", folded ? "false" : "true");
      }
    }
  }
  /* 질문 연습(#qList)의 답변 전체 접기/펼치기 (상태는 collapsedMemos 메모리 전용) */
  function visibleQMemoIds() {
    const ids = [];
    const list = document.getElementById("qList");
    if (!list || typeof list.querySelectorAll !== "function") return ids;
    const tas = list.querySelectorAll("textarea[data-qmemo]");
    if (!tas) return ids;
    for (let i = 0; i < tas.length; i++) {
      const ta = tas[i];
      const id = ta && ta.dataset ? ta.dataset.qmemo : "";
      if (id && ids.indexOf(id) === -1) ids.push(id);
    }
    return ids;
  }
  function updateToggleAllQMemosBtn() {
    const btn = document.getElementById("btnToggleAllQMemos");
    if (!btn) return;
    const ids = visibleQMemoIds();
    if (!ids.length) {
      btn.textContent = "전체 답변 접기";
      btn.disabled = true;
      return;
    }
    btn.disabled = false;
    btn.textContent = ids.every((id) => collapsedMemos.has(id)) ? "전체 답변 펼치기" : "전체 답변 접기";
  }
  function toggleAllQMemos() {
    const ids = visibleQMemoIds();
    if (!ids.length) { updateToggleAllQMemosBtn(); return; }
    const allCollapsed = ids.every((id) => collapsedMemos.has(id));
    if (allCollapsed) ids.forEach((id) => collapsedMemos.delete(id));
    else ids.forEach((id) => collapsedMemos.add(id));
    ids.forEach((id) => applyMemoFoldDom(id));
    updateToggleAllQMemosBtn();
  }
  function qmemoBlockHtml(q, opts) {
    const o = opts || {};
    const scope = o.scope || "q";
    const label = o.label || "내 답변";
    const placeholder = o.placeholder || "";
    const cls = o.cls ? ` ${o.cls}` : "";
    const folded = collapsedMemos.has(q.id);
    const val = lsGet(K.qMemo(q.id), "");
    return `<div class="qmemo-wrap${cls}" data-qmemo-wrap="${esc(q.id)}">
        <div class="qmemo-head">
          <span class="qmemo-label">${esc(label)}<span class="qmemo-count" id="qmemo_count_${scope}_${esc(q.id)}">${esc(memoCountLabel(val))}</span></span>
          <button type="button" class="btn sm qmemo-toggle" data-qmemo-toggle="${esc(q.id)}" aria-expanded="${folded ? "false" : "true"}">${folded ? "펼치기" : "접기"}</button>
        </div>
        <textarea class="input full" placeholder="${esc(placeholder)}" data-qmemo="${esc(q.id)}" data-qmemo-scope="${scope}"${folded ? " hidden" : ""}>${esc(val)}</textarea>
      </div>`;
  }

  function renderSequence() {
    const box = document.getElementById("seqBox");
    if (!seq) { box.innerHTML = ""; return; }
    const q = getQuestionById(seq.ids[seq.idx]);
    if (!q) { box.innerHTML = `<p class="muted">질문을 찾을 수 없습니다.</p>`; return; }
    const st = getStatus(q.id);
    const t = TMAP[q.typeId];
    box.innerHTML = `
      <div class="seq-progress">${seq.ids.map((id, i) => `<span class="seq-dot ${i < seq.idx ? "done" : i === seq.idx ? "now" : ""}">${i + 1}</span>`).join("")}</div>
      <div class="task-meta">
        <span class="pill mono">${esc(q.id)}</span>
        ${q.edited ? `<span class="pill edited">수정됨</span>` : ""}
        <span class="pill accent">${esc(topicName(q.topicId))}</span>
        <span class="pill">${esc(D.typeStatus[st])}</span>
      </div>
      <div class="q-en big">${esc(q.q)}</div>
      <div class="ref-list">
        <button type="button" class="btn sm" data-speak="${esc(q.q)}">🔊 듣기</button>
        <button type="button" class="btn sm" data-hint="${q.id}">번역·힌트 보기</button>
      </div>
      <div class="hint-box" id="seqHint" hidden>
        ${q.ko ? `<p><strong>의도·키워드</strong> ${esc(q.ko)}</p>` : ""}
        ${t ? `<p><strong>${t.id} 구조</strong> ${esc(t.structure)}</p><p class="muted">${esc(t.example)}</p>` : ""}
      </div>
      <div class="task-inputs">
        <button type="button" class="btn ${st >= 1 ? "primary" : ""} sm" data-seqstatus="1" data-q="${q.id}">시도함</button>
        <button type="button" class="btn ${st >= 2 ? "primary" : ""} sm" data-seqstatus="2" data-q="${q.id}">교정함</button>
        <button type="button" class="btn ${st >= 3 ? "primary" : ""} sm" data-seqstatus="3" data-q="${q.id}">변형 확인</button>
        <button type="button" class="btn sm" data-seqnext="1">${seq.idx === seq.ids.length - 1 ? "완료" : "다음 질문 →"}</button>
      </div>
      ${qmemoBlockHtml(q, { scope: "seq", label: "교정 메모", placeholder: "교정 메모 (원래 표현 → 교정 표현)", cls: "seq-qmemo-wrap" })}
      ${analysisBox(q.id)}
    `;
    const hb = document.getElementById("seqHint");
    if (hb) hb.hidden = true;
    autoResizeAllMemos(box);
  }

  /* ───── 질문 은행 ───── */
  function buildQuestionFilters() {
    populateTopicSelect({ qTopicFilterValue: "ALL", cqTopicValue: "BG00" });

    const typeSel = document.getElementById("qTypeFilter");
    typeSel.innerHTML = `<option value="ALL">전체 유형 (T00~T10)</option>` +
      D.types.map((t) => `<option value="${t.id}">${t.id} ${esc(t.ko)}</option>`).join("");
    typeSel.value = "ALL";

    const cqType = document.getElementById("cqType");
    if (cqType) {
      cqType.innerHTML = D.types.map((t) => `<option value="${t.id}">${t.id} ${esc(t.ko)}</option>`).join("");
      cqType.value = "T01";
    }
  }

  function topicOptionsHtml(selectedId) {
    const groups = [
      { label: "15개 학습 주제", kind: "topic" },
      { label: "돌발", kind: "surprise" },
      { label: "롤플레이", kind: "role" }
    ];
    const topics = getAllTopics();
    let html = "";
    groups.forEach((g) => {
      html += `<optgroup label="${g.label}">`;
      topics.filter((t) => t.kind === g.kind).forEach((t) => {
        html += `<option value="${esc(t.id)}"${t.id === selectedId ? " selected" : ""}>${esc(t.name)}</option>`;
      });
      html += `</optgroup>`;
    });
    return html;
  }

  function populateTopicSelect(opts) {
    const options = opts || {};
    const all = getAllTopics();
    const topicSel = document.getElementById("qTopicFilter");
    if (topicSel) {
      const prev = options.qTopicFilterValue !== undefined ? options.qTopicFilterValue : topicSel.value;
      const valid = prev === "ALL" || all.some((t) => t.id === prev);
      const next = valid ? prev : "ALL";
      topicSel.innerHTML = `<option value="ALL">전체 주제</option>` + topicOptionsHtml(next);
      topicSel.value = next;
    }
    const cqTopic = document.getElementById("cqTopic");
    if (cqTopic) {
      const prev = options.cqTopicValue !== undefined ? options.cqTopicValue : cqTopic.value;
      const valid = !!prev && all.some((t) => t.id === prev);
      const next = valid ? prev : "BG00";
      cqTopic.innerHTML = topicOptionsHtml(next);
      cqTopic.value = next;
    }
  }

  function filteredQuestions() {
    const topic = document.getElementById("qTopicFilter").value;
    const type = document.getElementById("qTypeFilter").value;
    const src = document.getElementById("qSrcFilter").value;
    const status = document.getElementById("qStatusFilter").value;
    const kw = document.getElementById("qSearch").value.trim().toLowerCase();
    const deletedView = showDeletedQ;
    const source = deletedView ? deletedBuiltInQuestions() : poolQuestions();
    return source.filter((q) => {
      if (topic !== "ALL" && q.topicId !== topic) return false;
      if (type !== "ALL" && q.typeId !== type && !(q.sec || []).includes(type)) return false;
      if (src !== "ALL" && q.src !== src) return false;
      if (!deletedView) {
        if (status === "미숙") {
          if (lsGet(K.qWeak(q.id)) !== "1") return false;
        } else if (status !== "ALL" && String(getStatus(q.id)) !== status) return false;
        if (quickMode === "today") {
          const day = D.days.find((x) => x.date === today);
          const allowed = new Set();
          if (day) day.tasks.forEach((t) => (t.practice || []).forEach((id) => allowed.add(id)));
          if (!allowed.has(q.id)) return false;
        }
      }
      if (kw) {
        const hay = `${q.id} ${q.q} ${q.ko} ${topicName(q.topicId)} ${q.typeId}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function questionCard(q) {
    const st = getStatus(q.id);
    const t = TMAP[q.typeId];
    const done = lsGet(K.qDone(q.id)) === "1";
    const errs = getErrors(q.id);
    const attempts = getAttempts(q.id);
    const builtIn = QMAP.has(q.id) && q.src !== "MY";
    const hiddenQ = builtIn && isBuiltInDeleted(q.id);
    const edited = builtIn && hasOverride(q.id);
    const ov = edited ? getQuestionOverride(q.id) : null;
    const editOpen = openBuiltInEditId === q.id;
    const delOpen = deleteConfirmBuiltInId === q.id;
    return `<div class="q-item ${done ? "checked" : ""}${hiddenQ ? " is-deleted-q" : ""}" data-qcard="${q.id}">
      <div class="q-head">
        <input type="checkbox" data-qdone="${q.id}" ${done ? "checked" : ""} aria-label="완료">
        <div class="q-main">
          <div class="task-meta">
            <span class="pill mono">${esc(q.id)}</span>
            ${q.src === "MY" ? `<span class="pill amber">내 질문</span>` : ""}
            ${edited ? `<span class="pill edited">수정됨</span>` : ""}
            ${hiddenQ ? `<span class="pill deleted">삭제됨</span>` : ""}
            <span class="pill accent">${esc(topicName(q.topicId))}</span>
            ${typeBadges(q)}
            <span class="pill st${st}">${esc(D.typeStatus[st])}</span>
            ${lsGet(K.qWeak(q.id)) === "1" ? `<span class="pill amber">미숙 표시</span>` : ""}
            ${lsGet(K.priorQ(q.id)) === "1" ? `<span class="pill">v4 기록 보존</span>` : ""}
          </div>
          <div class="q-en">${esc(q.q)}</div>
          <div class="ref-list">
            <button type="button" class="btn sm" data-speak="${esc(q.q)}">🔊 듣기</button>
            <button type="button" class="btn sm" data-hint="${q.id}">번역·힌트</button>
            <button type="button" class="btn sm ${lsGet(K.qWeak(q.id)) === "1" ? "amber-btn" : ""}" data-qweak="${q.id}">${lsGet(K.qWeak(q.id)) === "1" ? "★ 미숙 해제" : "☆ 미숙 표시"}</button>
            ${q.combo ? `<button type="button" class="btn sm" data-combo="${q.combo}">▶ ${q.combo} 연속</button>` : ""}
            ${q.src === "MY" ? `<button type="button" class="btn sm" data-cq-edit="${q.id}">수정</button><button type="button" class="btn sm" data-cq-del="${q.id}">삭제</button>` : ""}
            ${builtIn && !hiddenQ ? `<button type="button" class="btn sm" data-q-edit="${q.id}">수정</button><button type="button" class="btn sm" data-q-del="${q.id}">삭제</button>` : ""}
            ${builtIn && hiddenQ ? `<button type="button" class="btn sm accent-btn" data-q-restore="${q.id}">복구</button>` : ""}
          </div>
          ${builtIn && !hiddenQ ? `<div class="q-edit-box" id="q_edit_${q.id}"${editOpen ? "" : " hidden"}>
            <div class="card-title"><span>✏️ 질문 수정 (${esc(q.id)})</span></div>
            <label class="cq-field">
              <span>질문 <em class="cq-req">*</em></span>
              <textarea id="q_edit_text_${q.id}" class="input full" rows="2">${esc(q.q)}</textarea>
            </label>
            <label class="cq-field">
              <span>번역 · 의도 · 키워드 (선택)</span>
              <input type="text" id="q_edit_ko_${q.id}" class="input full" value="${esc(q.ko || "")}">
            </label>
            <div class="cq-form-actions">
              <span class="muted" id="q_edit_msg_${q.id}"></span>
              <div>
                ${ov ? `<button type="button" class="btn sm" data-q-ov-reset="${q.id}">원본으로 되돌리기</button>` : ""}
                <button type="button" class="btn sm" data-q-edit-cancel="${q.id}">취소</button>
                <button type="button" class="btn primary sm" data-q-edit-save="${q.id}">저장</button>
              </div>
            </div>
          </div>` : ""}
          ${builtIn && !hiddenQ ? `<div class="cq-del-confirm" id="q_del_${q.id}"${delOpen ? "" : " hidden"}><span>이 질문을 숨길까요? (작성한 답변은 유지됩니다)</span> <button type="button" class="btn sm danger-btn" data-q-del-yes="${q.id}">숨기기</button> <button type="button" class="btn sm" data-q-del-no="${q.id}">취소</button></div>` : ""}
          ${q.src === "MY" ? `<div class="cq-del-confirm" id="cq_del_${q.id}" hidden><span>이 질문과 메모·기록을 삭제할까요?</span> <button type="button" class="btn sm danger-btn" data-cq-del-yes="${q.id}">정말 삭제</button> <button type="button" class="btn sm" data-cq-del-no="${q.id}">취소</button></div>` : ""}
          <div class="hint-box" id="hint_${q.id}" hidden>
            ${q.ko ? `<p><strong>의도·키워드</strong> ${esc(q.ko)}</p>` : ""}
            ${t ? `<p><strong>${t.id} ${esc(t.ko)} · ${esc(t.structure)}</strong></p><p class="muted">${esc(t.example)}</p><p class="muted">체크: ${esc(t.check)}</p>` : ""}
          </div>
          <div class="q-controls">
            <select class="input" data-qstatus="${q.id}">
              ${D.typeStatus.map((s, i) => `<option value="${i}" ${st === i ? "selected" : ""}>${i} · ${esc(s)}</option>`).join("")}
            </select>
            ${qmemoBlockHtml(q, { scope: "q", label: "내 답변", placeholder: "내 경험 키워드 · 교정 문장 메모" })}
            <details class="err-box">
              <summary>오류 태그 ${errs.length ? `(${errs.length})` : ""}</summary>
              <div class="err-chips">
                ${D.errorTags.map((e) => `<button type="button" class="err-chip ${errs.includes(e.id) ? "active" : ""}" data-err="${e.id}" data-q="${q.id}">${e.id} ${esc(e.name)}</button>`).join("")}
              </div>
            </details>
            ${analysisBox(q.id)}
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderQuestions() {
    const items = filteredQuestions();
    const list = document.getElementById("qList");
    const ps = document.getElementById("qPoolFilter");
    if (ps) ps.value = qPool;
    const ps2 = document.getElementById("comboPoolSelect");
    if (ps2) ps2.value = qPool;
    const shown = items.slice(0, qShown);
    const customLen = loadCustomQuestions().length;
    const visibleBank = effectiveBankQuestions(false);
    const delCount = builtInHiddenCount();
    if (!delCount && showDeletedQ) showDeletedQ = false;
    const delBtn = document.getElementById("btnShowDeletedQ");
    if (delBtn) {
      delBtn.style.display = delCount > 0 || showDeletedQ ? "inline-flex" : "none";
      delBtn.textContent = `🗑️ 삭제한 질문 (${delCount})`;
      delBtn.classList.toggle("amber-btn", showDeletedQ);
    }
    const poolLabel = showDeletedQ
      ? `삭제한 질문 ${delCount}`
      : qPool === "custom"
        ? `내 질문 ${customLen}`
        : qPool === "al"
          ? `AL 심화 ${alQuestions().length}`
          : qPool === "base"
            ? `기본 ${baseQuestions().length}`
            : `전체 ${customLen + visibleBank.length}`;
    const cnt = document.getElementById("qCountPill");
    if (cnt) cnt.textContent = `${poolLabel} · 현재 ${items.length}문항`;
    list.innerHTML = shown.map(questionCard).join("") || `<p class="muted">${showDeletedQ ? "삭제한 질문이 없습니다." : qPool === "custom" && !customLen ? "아직 추가한 질문이 없습니다. 위 '➕ 질문 추가' 버튼으로 첫 질문을 등록해 보세요." : quickMode === "today" ? "오늘 날짜에 배정된 연습 질문이 없습니다. 일정에서 오늘 과제를 확인하세요." : (document.getElementById("qStatusFilter").value === "미숙" ? "미숙으로 표시한 문항이 없습니다. 질문 카드의 '☆ 미숙 표시'를 눌러 모오세요." : "조건에 맞는 질문이 없습니다.")}</p>`;
    autoResizeAllMemos(list);
    const more = document.getElementById("btnMoreQ");
    more.style.display = items.length > qShown ? "inline-flex" : "none";
    more.textContent = `더 보기 (${qShown} / ${items.length})`;

    const rbox = document.getElementById("randomQBox");
    const rq = randomQId ? getQuestionById(randomQId) : null;
    if (rq) {
      const q = rq;
      rbox.style.display = "block";
      rbox.innerHTML = `<div class="task-meta"><span class="pill amber">🎲 무작위 출제</span><span class="pill mono">${esc(q.id)}</span>${q.edited ? `<span class="pill edited">수정됨</span>` : ""}<span class="pill accent">${esc(topicName(q.topicId))}</span>${typeBadges(q)}</div>
        <div class="q-en">${esc(q.q)}</div>
        <div class="ref-list"><button type="button" class="btn sm" data-speak="${esc(q.q)}">🔊 듣기</button><button type="button" class="btn sm" data-hint="random">번역·힌트</button></div>
        <div class="hint-box" id="hint_random" hidden>
          ${q.ko ? `<p><strong>의도·키워드</strong> ${esc(q.ko)}</p>` : ""}
          ${TMAP[q.typeId] ? `<p><strong>${q.typeId} ${esc(TMAP[q.typeId].ko)} · ${esc(TMAP[q.typeId].structure)}</strong></p><p class="muted">${esc(TMAP[q.typeId].example)}</p>` : ""}
        </div>`;
    } else {
      rbox.style.display = "none";
      rbox.innerHTML = "";
    }

    const sEl = document.getElementById("structList");
    if (sEl && D.answerStructures) {
      sEl.innerHTML = D.answerStructures.map((s, i) => `
        <div class="type-card struct-card">
          <div class="type-head">
            <span class="pill accent">구조 ${i + 1}</span>
            <strong>${esc(s.type)}</strong>
          </div>
          <div class="struct-flow">${esc(s.flow)}</div>
        </div>
      `).join("");
    }
    const eEl = document.getElementById("exprList");
    if (eEl && D.expressions) {
      const groups = [
        { title: "일상 · 묘사 · 이유", fns: ["일상 습관", "묘사", "선호", "이유"] },
        { title: "과거 · 사건 · 문제 해결", fns: ["과거 습관", "과거 경험", "사건 순서", "돌발 상황", "문제", "해결", "결과"] },
        { title: "비교 · 미래 · 롤플레이", fns: ["비교", "미래", "문의", "대안"] }
      ];
      eEl.innerHTML = groups.map((g) => {
        const rows = D.expressions.filter((ex) => g.fns.includes(ex.fn));
        return `<div class="expr-group">
          <div class="expr-group-title">${esc(g.title)}</div>
          <div class="expr-cards">
            ${rows.map((ex) => `
              <div class="rule-item expr-card">
                <div class="expr-card-main">
                  <span class="pill">${esc(ex.fn)}</span>
                  <div class="expr-en">${esc(ex.en)}</div>
                </div>
                <button type="button" class="btn sm" data-speak="${esc(ex.en)}">🔊 듣기</button>
              </div>
            `).join("")}
          </div>
        </div>`;
      }).join("");
    }
    renderCustomTopicList();
    updateToggleAllQMemosBtn();
  }

  /* ───── 돌발·롤플레이 ───── */
  function setBlock(set, title, cls) {
    const qs = set.qs.map((id) => getQuestionById(id)).filter(Boolean);
    const statuses = qs.map((q) => getStatus(q.id));
    const cleared = statuses.filter((s) => s === 3).length;
    return `<div class="set-card ${cls}">
      <div class="set-head"><strong>${esc(title)}</strong><span class="pill">${cleared} / ${qs.length} 변형 확인</span></div>
      ${qs.map((q) => `<div class="set-q"><span class="pill mono">${esc(q.id)}</span><span class="pill accent">${esc(q.typeId)}</span><span class="q-en small">${esc(q.q)}</span><span class="pill st${getStatus(q.id)}">${esc(D.typeStatus[getStatus(q.id)])}</span></div>`).join("")}
      <div class="ref-list"><button type="button" class="btn sm accent-btn" data-combo="${set.id}">▶ ${set.id} 3연속 시작</button></div>
    </div>`;
  }

  function renderSurprise() {
    const uSets = ["U01", "U02", "U03", "U04", "U05"].map((id, i) => {
      const qs = effectiveBankQuestions(false).filter((q) => q.src === "U" && q.combo === id);
      return setBlock({ id, qs: qs.map((q) => q.id) }, `${id} · ${topicName(id)}`, "surprise");
    }).join("");
    document.getElementById("surpriseSets").innerHTML = uSets;

    const rpSets = ["RP01", "RP02", "RP03", "RP04"].map((id) => {
      const qs = effectiveBankQuestions(false).filter((q) => q.src === "RP" && q.combo === id);
      return setBlock({ id, qs: qs.map((q) => q.id) }, `${id} · ${topicName(id)}`, "role");
    }).join("");
    document.getElementById("roleSets").innerHTML = rpSets;

    const xs = effectiveBankQuestions(false).filter((q) => q.src === "X");
    document.getElementById("extraList").innerHTML = xs.map((q) => `
      <div class="set-q clickable" data-practice="${q.id}">
        <span class="pill mono">${esc(q.id)}</span><span class="pill accent">${esc(q.typeId)}</span>
        <span class="q-en small">${esc(q.q)}</span>
        <span class="pill st${getStatus(q.id)}">${esc(D.typeStatus[getStatus(q.id)])}</span>
      </div>`).join("");
  }

  /* ───── 모의고사 ───── */
  function renderExternalMockLogs() {
    const box = document.getElementById("externalMockLogs");
    box.innerHTML = D.externalMocks.map((mk) => {
      const log = lsJSON(K.mockLog(mk.id), {});
      return `<div class="task-item">
        <div class="task-meta"><span class="pill mono">${esc(mk.id)}</span><span class="pill amber">${esc(mk.date)}</span><span class="pill">${esc(mk.level)}</span><span class="pill accent">대체 ${esc(mk.alt)}</span></div>
        <div class="task-title">${esc(mk.title)}</div>
        <div class="task-inputs">
          <input type="text" class="input input-min" placeholder="답변 문항 수" data-exfield="answered" data-ex="${mk.id}" value="${esc(log.answered || "")}">
          <input type="text" class="input input-min" placeholder="소요(분)" data-exfield="duration" data-ex="${mk.id}" value="${esc(log.duration || "")}">
          <input type="text" class="input input-memo" placeholder="실제 출제 유형 (예: T01,T03,T05)" data-exfield="types" data-ex="${mk.id}" value="${esc(log.types || "")}">
          <input type="text" class="input input-memo" placeholder="부족 유형 2~3개 및 교정 표현" data-exfield="weak" data-ex="${mk.id}" value="${esc(log.weak || "")}">
        </div>
      </div>`;
    }).join("");
  }

  function renderMockSets() {
    const box = document.getElementById("mockSetCards");
    box.innerHTML = B.mockSets.map((m) => {
      const run = lsJSON(K.mockReal(m.id), {});
      return `<div class="mock-set-card">
        <div class="card-title"><span>${esc(m.title)}</span><span class="pill amber">${esc(m.date)}</span></div>
        <p class="muted">${esc(m.note)}</p>
        <div class="ref-list">
          ${m.groups.map((g) => `<span class="pill">${esc(g.range)} ${esc(g.label)}</span>`).join("")}
        </div>
        ${run.date ? `<p class="muted">최근 기록: ${esc(run.date)} · ${run.durationSec ? Math.round(run.durationSec / 60) + "분" : "-"} · ${run.answered || 0}/15 응답 · 중간 선택 ${esc(run.difficulty || "미선택")}</p>` : `<p class="muted">아직 실전 기록이 없습니다.</p>`}
        <div class="ref-list">
          <button type="button" class="btn primary sm" data-mock-start="${m.id}">⏱ 40분 실전 모드 시작</button>
          <button type="button" class="btn sm" data-mock-review="${m.id}">재연습(유형 보기)</button>
        </div>
      </div>`;
    }).join("");
  }

  function speakEnglish(text, btn) {
    if (!("speechSynthesis" in window)) {
      if (btn) btn.textContent = "음성 미지원";
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
      return true;
    } catch (_) {
      if (btn) btn.textContent = "음성 제한";
      return false;
    }
  }

  function startMock(mid) {
    const set = MOCKMAP[mid];
    if (!set) return;
    mock = {
      mid, idx: 0, start: Date.now(), qStart: Date.now(),
      listens: 0, answers: {}, diff: "", diffDone: false
    };
    lastMock = null;
    document.getElementById("mockRunnerCard").style.display = "block";
    document.getElementById("mockResultCard").style.display = "none";
    document.getElementById("mockRunTitle").textContent = `${mid} · 40분 실전 모드`;
    renderMockQuestion();
    if (mockTicker) clearInterval(mockTicker);
    mockTicker = setInterval(mockTick, 1000);
    goTab("mock");
    document.getElementById("mockRunnerCard").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function mockElapsed() {
    return mock ? Math.floor((Date.now() - mock.start) / 1000) : 0;
  }

  function mockTick() {
    if (!mock) return;
    const left = 40 * 60 - mockElapsed();
    const el = document.getElementById("mockRunTimer");
    if (el) el.textContent = fmtClock(left);
    if (left <= 0) finishMock(true);
  }

  function renderMockQuestion() {
    if (!mock) return;
    const set = MOCKMAP[mock.mid];
    const q = set.questions[mock.idx];
    if (!q) { finishMock(false); return; }
    mock.listens = 0;
    mock.qStart = Date.now();
    document.getElementById("mockRunProgress").textContent = `Q${q.n} / ${set.questions.length}`;
    document.getElementById("mockRunBox").innerHTML = `
      <div class="mock-q">
        <div class="mock-q-num mono">Q${q.n}</div>
        <div class="q-en big">${esc(q.q)}</div>
        <p class="muted">질문은 최대 2회 청취합니다. 유형·번역·힌트는 종료 후 공개됩니다.</p>
      </div>`;
    const listen = document.getElementById("mockListen");
    listen.textContent = "🔊 듣기 (0/2)";
    listen.disabled = false;
    document.getElementById("mockNext").textContent = mock.idx === set.questions.length - 1 ? "마지막 질문 · 결과 보기" : "다음 질문 →";
    document.getElementById("mockNext").disabled = false;
    document.getElementById("mockListen").disabled = false;
    document.getElementById("mockFinish").style.display = "inline-flex";
    const diffBox = document.getElementById("mockRunDiff");
    diffBox.innerHTML = "";
    document.getElementById("mockRunBox").style.display = "block";
  }

  function showDiffChoice() {
    document.getElementById("mockRunBox").style.display = "none";
    document.getElementById("mockNext").disabled = true;
    document.getElementById("mockListen").disabled = true;
    document.getElementById("mockRunDiff").innerHTML = `
      <div class="diff-box">
        <strong>Q7 이후 · 중간 난이도 재선택</strong>
        <p class="muted">실제 문제 난이도를 동적으로 바꾸는 공식 알고리즘이 아닙니다. 선택은 연습 기록으로만 남습니다.</p>
        <div class="ref-list">
          <button type="button" class="btn sm" data-mock-diff="쉬운">쉬운 질문</button>
          <button type="button" class="btn sm primary" data-mock-diff="비슷한">비슷한 질문</button>
          <button type="button" class="btn sm" data-mock-diff="어려운">어려운 질문</button>
        </div>
      </div>`;
  }

  function saveMockAnswer() {
    if (!mock) return;
    const set = MOCKMAP[mock.mid];
    const q = set.questions[mock.idx];
    if (!q) return;
    mock.answers[q.id] = { sec: Math.max(0, Math.round((Date.now() - mock.qStart) / 1000)), listened: mock.listens };
    lsSet(K.qSec(q.id), String(mock.answers[q.id].sec));
  }

  function nextMock() {
    if (!mock) return;
    const set = MOCKMAP[mock.mid];
    saveMockAnswer();
    if (mock.idx === set.questions.length - 1) { finishMock(false); return; }
    mock.idx += 1;
    if (mock.idx === 7 && !mock.diffDone) { showDiffChoice(); return; }
    renderMockQuestion();
  }

  function finishMock(auto) {
    if (!mock) return;
    saveMockAnswer();
    const set = MOCKMAP[mock.mid];
    const dur = Math.min(40 * 60, mockElapsed());
    const answered = Object.keys(mock.answers).length;
    const run = {
      date: today, durationSec: dur, answered, total: set.questions.length,
      difficulty: mock.diff || "미선택", autoEnded: !!auto, finishedAt: new Date().toISOString()
    };
    lsSetJSON(K.mockReal(set.id), run);
    if (mockTicker) { clearInterval(mockTicker); mockTicker = null; }
    lastMock = { set, run, answers: mock.answers };
    mock = null;
    document.getElementById("mockRunnerCard").style.display = "none";
    renderMockResult(lastMock);
    renderMockSets();
    renderHeader();
  }

  function renderMockResult(data) {
    const { set, run, answers } = data;
    const card = document.getElementById("mockResultCard");
    card.style.display = "block";
    document.getElementById("mockResultTitle").textContent = `${set.id} 결과 · 학습 모드`;
    document.getElementById("mockResultMeta").textContent = `${run.date} · ${Math.round(run.durationSec / 60)}분 · ${run.answered}/15 · 중간 ${run.difficulty}`;
    document.getElementById("mockResultBox").innerHTML = `
      <div class="warn-box">${run.autoEnded ? "40분이 종료되어 자동 확정되었습니다. " : ""}질문 유형이 공개되었습니다. 문항별로 22절 기준을 기록하세요. 녹음·실제 수행 확인 없이 점수를 자동 부여하지 않습니다.</div>
      ${set.questions.map((q) => {
        const an = lsJSON(K.mockAn(set.id, q.id), {});
        const a = answers[q.id] || {};
        const t = TMAP[q.typeId];
        return `<div class="mock-an-item">
          <div class="task-meta"><span class="pill mono">Q${q.n}</span><span class="pill accent">${esc(q.typeId)} ${t ? esc(t.ko) : ""}</span><span class="pill">${a.sec ? a.sec + "초" : "기록 없음"}</span></div>
          <div class="q-en small">${esc(q.q)}</div>
          ${t ? `<div class="muted">${esc(t.id)} 구조: ${esc(t.structure)}</div>` : ""}
          <details class="mock-an-details">
            <summary>문항별 분석 기록</summary>
            <div class="an-grid">
              <label>이해 <select class="input" data-mkfield="understood" data-mid="${set.id}" data-mq="${q.id}">${opt(["예", "부분", "아니오", "미평가"], an.understood)}</select></label>
              <label>응답 <select class="input" data-mkfield="answered" data-mid="${set.id}" data-mq="${q.id}">${opt(["완료", "부분", "미응답"], an.answered)}</select></label>
              <label>시간대 <select class="input" data-mkfield="timeFrame" data-mid="${set.id}" data-mq="${q.id}">${opt(["적절", "혼재", "부적절", "해당없음", "미평가"], an.timeFrame)}</select></label>
              <label>연결 <select class="input" data-mkfield="coherence" data-mid="${set.id}" data-mq="${q.id}">${opt(["연결", "나열", "끊김", "미평가"], an.coherence)}</select></label>
              <label>전달 <select class="input" data-mkfield="comprehensibility" data-mid="${set.id}" data-mq="${q.id}">${opt(["대체로 이해", "부분 이해", "곤란", "미평가"], an.comprehensibility)}</select></label>
              <label>재답변 <select class="input" data-mkfield="retry" data-mid="${set.id}" data-mq="${q.id}">${opt(["완료", "미완료", "미평가"], an.retry)}</select></label>
              <label>전이 <select class="input" data-mkfield="transfer" data-mid="${set.id}" data-mq="${q.id}">${opt(["완료", "미완료", "미평가"], an.transfer)}</select></label>
              <label class="an-correction">교정 <input type="text" class="input" placeholder="원래 표현 → 교정 표현" data-mkfield="correction" data-mid="${set.id}" data-mq="${q.id}" value="${esc(an.correction || "")}"></label>
            </div>
            <div class="err-chips">
              ${D.errorTags.map((e) => `<button type="button" class="err-chip ${(an.err || []).includes(e.id) ? "active" : ""}" data-mkerr="${e.id}" data-mid="${set.id}" data-mq="${q.id}">${e.id}</button>`).join("")}
            </div>
          </details>
        </div>`;
      }).join("")}`;
    card.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function opt(list, current) {
    const cur = current === undefined || current === null ? "" : current;
    return `<option value="">선택</option>` + list.map((v) => `<option value="${esc(v)}" ${cur === v ? "selected" : ""}>${esc(v)}</option>`).join("");
  }

  function analysisBox(qid) {
    const an = lsJSON(K.qAn(qid), {});
    return `<details class="an-box">
      <summary>22절 분석 기록 (선택)</summary>
      <div class="an-grid">
        <label>이해 <select class="input" data-qafield="understood" data-qid="${qid}">${opt(["예", "부분", "아니오", "미평가"], an.understood)}</select></label>
        <label>응답 <select class="input" data-qafield="answered" data-qid="${qid}">${opt(["완료", "부분", "미응답"], an.answered)}</select></label>
        <label>시간대 <select class="input" data-qafield="timeFrame" data-qid="${qid}">${opt(["적절", "혼재", "부적절", "해당없음", "미평가"], an.timeFrame)}</select></label>
        <label>연결 <select class="input" data-qafield="coherence" data-qid="${qid}">${opt(["연결", "나열", "끊김", "미평가"], an.coherence)}</select></label>
        <label>전달 <select class="input" data-qafield="comprehensibility" data-qid="${qid}">${opt(["대체로 이해", "부분 이해", "곤란", "미평가"], an.comprehensibility)}</select></label>
        <label>재답변 <select class="input" data-qafield="retry" data-qid="${qid}">${opt(["완료", "미완료", "미평가"], an.retry)}</select></label>
        <label>전이 <select class="input" data-qafield="transfer" data-qid="${qid}">${opt(["완료", "미완료", "미평가"], an.transfer)}</select></label>
        <label>발화(초) <input type="number" min="0" class="input" data-qafield="actualSeconds" data-qid="${qid}" value="${esc(an.actualSeconds || "")}"></label>
        <label class="an-correction">요구 사항 <input type="text" class="input" placeholder="예: 장소, 이유, 질문 3개" data-qafield="requirements" data-qid="${qid}" value="${esc(an.requirements || "")}"></label>
        <label class="an-correction">교정 <input type="text" class="input" placeholder="원래 표현 → 교정 표현" data-qafield="correction" data-qid="${qid}" value="${esc(an.correction || "")}"></label>
      </div>
    </details>`;
  }

  function reviewMock(mid) {
    const set = MOCKMAP[mid];
    if (!set) return;
    const run = lsJSON(K.mockReal(mid), {});
    lastMock = { set, run: { date: "재연습", durationSec: 0, answered: 0, difficulty: "미선택" }, answers: {} };
    renderMockResult(lastMock);
    goTab("mock");
  }

  /* ───── 평가 QL ───── */
  function renderEval() {
    const wrap = document.getElementById("evalList");
    let total = 0;
    let all = true;
    wrap.innerHTML = D.evalItems.map((item) => {
      const val = parseInt(lsGet(K.evalScore(item.id), "0"), 10);
      if (val >= 1 && val <= 5) total += val;
      else all = false;
      return `<div class="score-row">
        <div class="score-info">
          <strong>${esc(item.id)} ${esc(item.name)}</strong>
          <div class="muted">${esc(item.desc)}</div>
          <div class="anchor-line"><span>1점 ${esc(item.a1)}</span><span>3점 ${esc(item.a3)}</span><span>5점 ${esc(item.a5)}</span></div>
        </div>
        <div class="score-btns">
          ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="score-btn ${val === n ? "active" : ""}" data-ql="${item.id}" data-score="${n}">${n}</button>`).join("")}
          <button type="button" class="btn sm" data-ql="${item.id}" data-score="0">해제</button>
        </div>
      </div>`;
    }).join("");
    document.getElementById("evalTotal").textContent = all
      ? `총점 ${total} / 30점 (자체 학습 지표, 공식 등급 환산 아님)`
      : "미평가 항목이 있어 총점을 계산하지 않습니다 (6개 항목 모두 입력 시 표시)";
  }

  /* ───── 취약점 ───── */
  function renderWeakness() {
    const counts = {};
    D.errorTags.forEach((e) => { counts[e.id] = 0; });
    let evaluated = 0;
    baseQuestions().forEach((q) => {
      const errs = getErrors(q.id);
      if (errs.length) evaluated += 1;
      errs.forEach((e) => { if (counts[e] !== undefined) counts[e] += 1; });
    });
    document.getElementById("errorStats").innerHTML = `
      <div class="mini-stat"><span>오류 태그가 기록된 질문</span><strong>${evaluated} / ${baseQuestions().length}</strong></div>
      <div class="mini-stat"><span>가장 많은 오류</span><strong>${topError(counts)}</strong></div>`;

    document.getElementById("errorTable").innerHTML = `<thead><tr><th>코드</th><th>오류</th><th>기록</th><th>교정 방향</th></tr></thead><tbody>` +
      D.errorTags.map((e) => `<tr><td class="mono">${e.id}</td><td>${esc(e.name)}</td><td class="mono">${counts[e.id]}</td><td>${esc(e.fix)}</td></tr>`).join("") + `</tbody>`;

    const rows = D.types.map((t) => {
      const qs = effectiveBankQuestions(false).filter((q) => q.typeId === t.id);
      const first = qs.filter((q) => getStatus(q.id) >= 1).length;
      let retry = 0;
      let transfer = 0;
      let last = "";
      const errCount = {};
      qs.forEach((q) => {
        retry += Math.max(0, getAttempts(q.id) - 1);
        if (getStatus(q.id) === 3) transfer += 1;
        const a = lsJSON(K.qAttempt(q.id), {});
        if (a.last && a.last > last) last = a.last;
        getErrors(q.id).forEach((e) => { errCount[e] = (errCount[e] || 0) + 1; });
      });
      const top = Object.keys(errCount).sort((a, b) => errCount[b] - errCount[a])[0] || "-";
      return `<tr>
        <td class="mono">${t.id}</td><td>${esc(t.ko)}</td><td class="mono">${first}</td><td class="mono">${transfer}</td>
        <td>${esc(last || "-")}</td><td class="mono">${esc(top)}</td>
        <td><button type="button" class="btn sm" data-type-jump="${t.id}">추천 질문</button></td>
      </tr>`;
    }).join("");
    document.getElementById("typeStatusTable").innerHTML = `<thead><tr><th>유형</th><th>이름</th><th>첫 시도</th><th>변형 확인</th><th>마지막</th><th>주 오류</th><th>질문</th></tr></thead><tbody>${rows}</tbody>`;

    document.getElementById("weaknessList").innerHTML = `
      <div class="ref-list" style="margin-bottom:8px;"><span class="muted">날짜 이동:</span><button type="button" class="btn sm" data-go-date="2026-12-22">12/22 취약 1</button><button type="button" class="btn sm" data-go-date="2026-12-23">12/23 취약 2</button></div>` +
      D.weaknessMap.map((w) => `
      <div class="weak-row">
        <div class="weak-name">${esc(w.w)}</div>
        <div class="weak-see muted">${esc(w.see)}</div>
        <div class="weak-train">${esc(w.train)}</div>
        <div class="weak-recheck muted">재확인: ${esc(w.recheck)}</div>
        <div class="ref-list">${(w.qs || []).slice(0, 4).map((id) => `<button type="button" class="btn sm" data-practice="${id}">▶ ${id}</button>`).join("")}</div>
      </div>`).join("");

    document.getElementById("weakVideoTable").innerHTML = `<thead><tr><th>취약점</th><th>영상 및 범위</th><th>재답변 자료</th></tr></thead><tbody>` +
      D.weakVideoMap.map((w) => {
        const linked = esc(w.video).replace(/\b(V(?:0[1-9]|1[0-4]))\b/g, `<button type="button" class="video-chip inline-vid" data-jump-video="$1">🎬 $1</button>`);
        return `<tr><td>${esc(w.w)}</td><td>${linked}</td><td>${esc(w.re)}</td></tr>`;
      }).join("") + `</tbody>`;

    const topics = getAllTopics().filter((t) => t.kind === "topic" && t.id !== "BG00" && t.combo);
    document.getElementById("topicStatusSummary").innerHTML = topics.map((t, i) => {
      const combo = `C${pad(i + 1)}`;
      const cells = [1, 2, 3, 4].map((n) => {
        const qid = `${combo}-0${n}`;
        const hiddenQ = isBuiltInDeleted(qid);
        const st = getStatus(qid);
        return `<span class="mini-cell ${hiddenQ ? "hidden-q " : ""}s${hiddenQ ? 0 : st}" title="${qid}${hiddenQ ? " · 삭제됨" : ""}">${hiddenQ ? "–" : st === 3 ? "★" : st === 2 ? "✓" : st === 1 ? "·" : ""}</span>`;
      }).join("");
      const cleared = [1, 2, 3, 4].filter((n) => !isBuiltInDeleted(`${combo}-0${n}`) && getStatus(`${combo}-0${n}`) === 3).length;
      return `<div class="topic-status-row"><span class="topic-name">${esc(t.name)}</span>${cells}<span class="muted">${cleared}/4 변형 확인</span></div>`;
    }).join("");
  }

  function topError(counts) {
    let best = "-";
    let n = 0;
    Object.keys(counts).forEach((k) => { if (counts[k] > n) { n = counts[k]; best = k; } });
    return n ? `${best} (${n})` : "-";
  }

  /* ───── AL 준비도(22.3) ───── */
  function alReadiness() {
    const states = D.alChecks.map((c) => lsGet(K.alCheck(c.id), "미평가"));
    const anyUn = states.indexOf("미평가") !== -1;
    const miss = states.filter((s) => s === "미충족").length;
    let verdict = "미확인";
    let cls = "state-unknown";
    if (!anyUn) {
      if (miss === 0) { verdict = "AL 준비도 확인 (자체 진단)"; cls = "state-ok"; }
      else { verdict = `일부 미충족 ${miss}개`; cls = "state-miss"; }
    }
    return { states, verdict, cls, anyUn, miss };
  }

  function renderAlReadiness() {
    const box = document.getElementById("alReadyList");
    if (!box) return;
    const r = alReadiness();
    box.innerHTML = D.alChecks.map((c, i) => `
      <div class="al-ready-row">
        <span class="al-ready-q">${String.fromCharCode(97 + i)}) ${esc(c.label)}</span>
        <select class="input" data-alcheck="${c.id}">
          ${D.alCheckStates.map((s) => `<option value="${s}" ${(r.states[i] || "미평가") === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
        </select>
      </div>`).join("");
    const v = document.getElementById("alReadyVerdict");
    if (v) {
      v.className = `al-verdict ${r.cls}`;
      v.innerHTML = `<strong>${esc(r.verdict)}</strong><span class="muted">${r.anyUn ? "미평가 항목이 있어 AL 준비도는 '미확인'입니다." : ""} 모든 항목을 충족해도 공식 AL 보장이 아닙니다. 공식 등급 예측이 아닙니다.</span>`;
    }
  }

  /* ───── 백업·이전 기록 ───── */
  function renderBackupInfo() {
    const arcBox = document.getElementById("archiveBox");
    if (!arcBox) return;
    const arc = lsJSON(K.archivedV4, {});
    const info = lsJSON(K.migrationInfo, {});
    const n = Object.keys(arc).length;
    if (!n) {
      arcBox.innerHTML = `<p class="muted">가져온 v4 백업 기록이 없습니다. v4 백업 JSON을 가져오면 기존 기록은 <code>archivedV4</code>에 보존되고, 의미가 바뀐 항목은 새 기록으로 승계하지 않습니다.</p>`;
      return;
    }
    arcBox.innerHTML = `
      <div class="mini-stat"><span>archivedV4에 보존된 항목</span><strong>${n}개 키</strong></div>
      <div class="mini-stat"><span>가져온 시각</span><strong>${esc(info.at || "-")}</strong></div>
      <div class="mini-stat"><span>승계한 항목</span><strong>${esc(String(info.applied || 0))}개 키</strong></div>
      <div class="mini-stat"><span>보류(변경 콘텐츠)</span><strong>${esc(String(info.held || 0))}개 키</strong></div>
      <div class="ref-list"><button type="button" class="btn sm" data-archive-download="1">archivedV4 JSON 내려받기</button></div>
      <p class="muted">변경된 주제(S03·S04·S05·S09·S12)의 완료·숙달·메모와 변경 문항(C05·C06·C07·C11·C14, C02-02, DOM03, RP03·RP04, X05, M01~M04, R03, V11) 및 내용이 바뀐 과제의 완료 상태는 새 항목에 덮어쓰지 않았습니다. 실제 학습시간은 지우지 않고 이어받았습니다.</p>`;
  }

  /* ───── 시험 준비 ───── */
  function renderExamPrep() {
    document.getElementById("difficultyList").innerHTML = D.difficultyGuide.map((d) => `<div class="rule-item">${esc(d)}</div>`).join("");
    document.getElementById("preExamChecks").innerHTML = D.preExamChecklist.map((c, i) => `
      <label class="checkline"><input type="checkbox" data-precheck="${i}" ${lsGet(K.preCheck(i)) === "1" ? "checked" : ""}> ${esc(c)}</label>`).join("");
    document.getElementById("examChecks").innerHTML = D.examChecks.map((c) => `
      <label class="checkline"><input type="checkbox" data-examprep="${c.id}" ${lsGet(K.examPrep(c.id)) === "1" ? "checked" : ""}> ${esc(c.label)}</label>`).join("");
    document.getElementById("examRules").innerHTML = `
      <div class="rule-item">시험 시작 10분 전까지 입실하도록 공지되어 있으므로 이동 여유를 더 둡니다. 지각이나 규정 신분증 미지참은 응시 불가 사유이며 개인 예약 안내가 우선입니다.</div>
      <div class="rule-item">음성 장비나 화면 문제가 생기면 임의 조작하지 않고 즉시 감독관에게 알립니다.</div>
      <div class="rule-item">모바일 신분증은 공식 허용 범위와 정상 작동 조건을 확인해야 하며 캡처본은 대체하지 않습니다.</div>`;
    document.getElementById("examDayList").innerHTML = D.examDayRules.map((r) => `<div class="rule-item">${esc(r)}</div>`).join("");

    ["EX01", "EX02"].forEach((exId) => {
      const data = lsJSON(K.exam(exId), {});
      const diff = document.getElementById(`diff_${exId}`);
      const res = document.getElementById(`res_${exId}`);
      const memo = document.getElementById(`memo_${exId}`);
      diff.value = data.difficulty || (exId === "EX01" ? "4-4" : "5-5");
      res.value = data.result || "";
      memo.value = data.memo || "";
    });
  }

  /* ───── 서베이 ───── */
  function renderSurvey() {
    const group = document.getElementById("surveyGroupFilter").value;
    const list = document.getElementById("surveyList");
    const filtered = D.survey.filter((s) => group === "ALL" || s.group.startsWith(group));
    list.innerHTML = filtered.map((s) => {
      const done = lsGet(K.surveyDone(s.id)) === "1";
      const memo = lsGet(K.surveyMemo(s.id), "");
      return `<div class="task-item ${done ? "checked" : ""}">
        <div class="task-head">
          <input type="checkbox" id="sv_${s.id}" data-sv="${s.id}" ${done ? "checked" : ""}>
          <div class="task-main">
            <div class="task-meta">
              <span class="pill mono">${esc(s.id)}</span><span class="pill accent">${esc(s.group)}</span><span class="pill">${esc(s.category)}</span>${s.v5New ? `<span class="pill amber">v5 신규</span>` : ""}<span class="pill">학습일: ${esc(s.dates.join(", "))}</span>
            </div>
            <label class="task-title" for="sv_${s.id}">${esc(s.name)}</label>
            <div class="task-scope">체크 포인트: ${esc(s.check)}</div>
            <div class="task-inputs">
              <input type="text" class="input input-memo" placeholder="내 경험 소재 메모 (예: 실제 장소/사건)" data-sv-memo="${s.id}" value="${esc(memo)}">
              <button type="button" class="btn sm" data-topic-jump="${s.id}">▶ 이 주제 질문</button>
            </div>
          </div>
        </div>
      </div>`;
    }).join("");
  }

  /* ───── 교육 영상 라이브러리 ───── */
  function renderVideoLibrary() {
    const box = document.getElementById("videoLibrary");
    const pill = document.getElementById("vidWatchedPill");
    const watchedTotal = D.videos.filter((v) => lsGet(K.vDone(v.id)) === "1").length;
    if (pill) pill.textContent = `시청 ${watchedTotal} / ${D.videos.length}`;
    if (!box) return;

    const catSel = document.getElementById("vidCatFilter");
    const cat = catSel ? catSel.value : "ALL";
    const unwatchedOnly = !!(document.getElementById("vidUnwatchedOnly") && document.getElementById("vidUnwatchedOnly").checked);

    const html = VIDEO_GROUPS.filter((g) => cat === "ALL" || g.id === cat).map((g) => {
      const cards = g.ids.map((id) => D.videos.find((x) => x.id === id)).filter((v) => {
        if (!v) return false;
        if (unwatchedOnly && lsGet(K.vDone(v.id)) === "1") return false;
        return true;
      }).map((v) => {
        const watched = lsGet(K.vDone(v.id)) === "1";
        const ranges = courseVideoRanges(v.id);
        return `<div class="video-item vid-lib-card ${watched ? "watched" : ""}" data-lib-vid="${v.id}">
          <div class="video-head">
            <span class="pill mono">${esc(v.id)}</span>
            <strong>${esc(v.title)}</strong>
            <span class="pill accent">${esc(v.channel)}</span>
            <span class="pill">${esc(v.kind)}</span>
            <span class="pill">상한 ${v.cap || 0}분</span>
            <span class="pill">검증 ${esc(v.verify || "A")}</span>
          </div>
          <div class="video-note">${esc(v.note || "")}</div>
          ${ranges.length ? `<div class="vid-ranges">${ranges.map((r) => `<span class="vid-range-chip">${esc(r)}</span>`).join("")}</div>` : ""}
          <div class="ref-list">
            <a class="ref-link" href="${esc(v.url)}">▶ 유튜브에서 보기</a>
            <label class="checkline"><input type="checkbox" data-vdone="${esc(v.id)}" ${watched ? "checked" : ""}> 시청함</label>
          </div>
        </div>`;
      }).join("");
      if (!cards) return "";
      return `<div class="vid-group">
        <div class="vid-group-head"><h3>${esc(g.title)}</h3><span class="muted">${esc(g.desc)}</span></div>
        <div class="vid-grid">${cards}</div>
      </div>`;
    }).filter(Boolean).join("");

    box.innerHTML = html || `<p class="muted" style="margin-top:12px;">조건에 맞는 영상이 없습니다.</p>`;
  }

  function jumpToVideo(vid) {
    const catSel = document.getElementById("vidCatFilter");
    const uw = document.getElementById("vidUnwatchedOnly");
    if (catSel) catSel.value = "ALL";
    if (uw) uw.checked = false;
    goTab("videos");
    renderVideoLibrary();
    const target = document.querySelector(`[data-lib-vid="${vid}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.remove("flash");
      void target.offsetWidth;
      target.classList.add("flash");
    }
  }

  /* ───── 자료실 ───── */
  function renderCheckpoints() {
    const box = document.getElementById("checkpointList");
    if (!box) return;
    box.innerHTML = D.checkpoints.map((c) => `<div class="checkpoint-row"><span class="cp-by">${esc(c.by)}</span><span>${esc(c.text)}</span></div>`).join("");
  }

  function renderResources() {
    document.getElementById("validationTable").innerHTML = `<thead><tr><th>항목</th><th>기준 값</th></tr></thead><tbody>` +
      D.validation.map((v) => `<tr><td>${esc(v.k)}</td><td class="mono">${esc(v.v)}</td></tr>`).join("") + `</tbody>`;
    document.getElementById("validationChecks").innerHTML = D.implChecks.map((c) => `
      <div class="impl-row"><span class="impl-status">${esc(c.status)}</span><span>${c.n}. ${esc(c.text)}</span></div>`).join("");
  }

  function syncVideoChecks() {
    document.querySelectorAll("[data-vdone]").forEach((cb) => {
      cb.checked = lsGet(K.vDone(cb.dataset.vdone)) === "1";
    });
  }

  /* ───── 타이머 ───── */
  function renderTimer() {
    document.getElementById("timerDigits").textContent = fmtClock(timerSec);
    document.getElementById("timerToggle").textContent = timerRunning ? "일시정지" : "시작";
  }

  /* ───── init & events ───── */
  /* ───── 메모 카드 보드 ───── */
  function memoCharLen(s) {
    return Array.from(String(s === null || s === undefined ? "" : s)).length;
  }

  function loadMemoCards() {
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (typeof k !== "string" || k.indexOf(MEMO_CARD_PREFIX) !== 0) continue;
        let obj = null;
        try { obj = JSON.parse(localStorage.getItem(k) || "null"); } catch (_) { obj = null; }
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) continue;
        const id = k.slice(MEMO_CARD_PREFIX.length);
        const text = typeof obj.text === "string" ? obj.text : "";
        if (!text.trim()) continue;
        out.push({
          id,
          text,
          tag: typeof obj.tag === "string" ? obj.tag : "",
          createdAt: typeof obj.createdAt === "string" ? obj.createdAt : "",
          updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : "",
          _seq: out.length
        });
      }
    } catch (_) {}
    out.sort((a, b) => {
      const ta = Date.parse(a.createdAt || a.updatedAt) || 0;
      const tb = Date.parse(b.createdAt || b.updatedAt) || 0;
      if (tb !== ta) return tb - ta;
      if (b._seq !== a._seq) return b._seq - a._seq; // 같은 밀리초에 추가돼도 나중 카드가 앞에
      return b.id.localeCompare(a.id);
    });
    return out;
  }

  function nextMemoCardId() {
    let id = "";
    for (let tries = 0; tries < 20; tries++) {
      id = "MC" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      try { if (localStorage.getItem(K.memoCard(id)) === null) break; } catch (_) { break; }
    }
    return id;
  }

  // 예전 단일 textarea 자유 메모(opic_v5_free_memo)는 지우지 않고 카드 한 장으로 옮긴다.
  function migrateLegacyFreeMemo() {
    if (lsGet(K.memoMigrated, "") === "1") return 0;
    const sources = [];
    MEMO_LEGACY_KEYS.forEach((k) => {
      const v = lsGet(k, "");
      if (v && v.trim() && sources.indexOf(v) === -1) sources.push(v);
    });
    if (!sources.length) return 0;
    const existing = loadMemoCards();
    let n = 0;
    sources.forEach((text) => {
      if (existing.some((c) => c.tag === MEMO_LEGACY_TAG && c.text === text)) return;
      const id = nextMemoCardId();
      const now = new Date().toISOString();
      const card = { id, text, tag: MEMO_LEGACY_TAG, createdAt: now, updatedAt: now };
      lsSetJSON(K.memoCard(id), card);
      existing.push(card);
      n += 1;
    });
    lsSet(K.memoMigrated, "1");
    return n;
  }

  function memoTagLabel(tag) {
    return tag ? tag : "태그 없음";
  }

  function memoTagClass(tag) {
    const idx = MEMO_TAGS.indexOf(tag);
    if (idx >= 0) return "memo-tag memo-tag-" + idx;
    if (tag === MEMO_LEGACY_TAG) return "memo-tag memo-tag-legacy";
    return "memo-tag memo-tag-none";
  }

  function memoTagOptionsHtml(current) {
    const items = MEMO_TAGS.slice();
    if (current === MEMO_LEGACY_TAG) items.push(MEMO_LEGACY_TAG);
    if (current && items.indexOf(current) === -1) items.push(current);
    let html = items.map((t) => `<option value="${esc(t)}"${t === current ? " selected" : ""}>${esc(t)}</option>`).join("");
    html += `<option value=""${current === "" ? " selected" : ""}>태그 없음</option>`;
    return html;
  }

  function fmtMemoTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    try {
      const parts = {};
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(d).forEach((p) => { parts[p.type] = p.value; });
      if (!parts.month || !parts.day || !parts.hour || !parts.minute) return "";
      return `${parts.month}/${parts.day} ${parts.hour}:${parts.minute}`;
    } catch (_) {
      return "";
    }
  }

  function memoFilterList(cards) {
    const list = ["전체"].concat(MEMO_TAGS);
    const extra = [];
    cards.forEach((c) => {
      if (c.tag && list.indexOf(c.tag) === -1 && extra.indexOf(c.tag) === -1) extra.push(c.tag);
    });
    extra.sort((a, b) => (a === MEMO_LEGACY_TAG ? -1 : b === MEMO_LEGACY_TAG ? 1 : 0));
    return list.concat(extra);
  }

  function memoCardHtml(c, foldable) {
    const idAttr = esc(c.id);
    if (editingMemoId === c.id) {
      return `<article class="memo-card memo-card-editing" data-mc-card="${idAttr}">
        <div class="memo-card-head">
          <span class="${memoTagClass(c.tag)}">${esc(memoTagLabel(c.tag))}</span>
          <span class="memo-card-date">${esc(fmtMemoTime(c.updatedAt || c.createdAt))}</span>
        </div>
        <textarea id="mc_edit_text_${idAttr}" class="input full memo-edit-input" data-mc-edit-text="${idAttr}" rows="4">${esc(c.text)}</textarea>
        <div class="memo-edit-row">
          <select id="mc_edit_tag_${idAttr}" class="input memo-edit-tag" data-mc-edit-tag="${idAttr}" aria-label="태그">${memoTagOptionsHtml(c.tag)}</select>
          <span class="muted memo-char-count" id="mc_edit_count_${idAttr}">${memoCharLen(c.text)}자</span>
          <button type="button" class="btn primary sm" data-mc-save="${idAttr}">저장</button>
          <button type="button" class="btn sm" data-mc-cancel="${idAttr}">취소</button>
        </div>
        <p class="memo-edit-msg" id="mc_edit_msg_${idAttr}"></p>
      </article>`;
    }
    const delOpen = memoDeleteConfirmId === c.id;
    // 그리드 보기에서만 3줄 접기 가능(한 장씩 보기는 항상 전체 표시).
    const canFold = foldable === true && memoView === "grid";
    const expanded = canFold && expandedMemoIds.has(c.id);
    const overflowing = canFold && memoOverflowIds.has(c.id);
    const showCue = canFold && (expanded || overflowing);
    const textCls = "memo-card-text" + (canFold ? (expanded ? " memo-card-text-open" : " memo-card-text-clamp") : "");
    const textAttrs = canFold
      ? ` data-mc-text="${idAttr}"${showCue ? ` role="button" tabindex="0" aria-expanded="${expanded ? "true" : "false"}"` : ""}${expanded ? "" : " data-mc-fold=\"1\""}`
      : "";
    const cue = showCue
      ? `\n      <button type="button" class="memo-card-toggle" data-mc-toggle="${idAttr}" aria-expanded="${expanded ? "true" : "false"}">${expanded ? "접기" : "더 보기"}</button>`
      : "";
    return `<article class="memo-card${canFold ? " memo-card-foldable" : ""}" data-mc-card="${idAttr}">
      <div class="memo-card-head">
        <span class="${memoTagClass(c.tag)}">${esc(memoTagLabel(c.tag))}</span>
        <span class="memo-card-date">${esc(fmtMemoTime(c.updatedAt || c.createdAt))}</span>
      </div>
      <p class="${textCls}"${textAttrs}>${esc(c.text)}</p>${cue}
      <div class="memo-card-foot">
        <span class="muted memo-card-count">${memoCharLen(c.text)}자</span>
        <span class="memo-card-actions">
          <button type="button" class="btn sm" data-mc-edit="${idAttr}">수정</button>
          <button type="button" class="btn sm danger" data-mc-del="${idAttr}">삭제</button>
        </span>
      </div>
      <div class="memo-del-confirm"${delOpen ? "" : " hidden"}>
        <span>정말 삭제?</span>
        <button type="button" class="btn sm danger-btn" data-mc-del-yes="${idAttr}">삭제</button>
        <button type="button" class="btn sm" data-mc-del-no="${idAttr}">취소</button>
      </div>
    </article>`;
  }

  function renderMemoComposerChips() {
    const box = document.getElementById("memoNewTags");
    if (!box) return;
    const opts = MEMO_TAGS.map((t) => ({ value: t, label: t }));
    opts.push({ value: "", label: "태그 없음" });
    box.innerHTML = opts.map((o) => {
      const on = memoNewTag === o.value;
      return `<button type="button" class="memo-tag-chip${on ? " active" : ""}" data-memo-newtag="${esc(o.value)}" aria-pressed="${on ? "true" : "false"}">${esc(o.label)}</button>`;
    }).join("");
  }

  function renderMemoBoard() {
    migrateLegacyFreeMemo();
    const cards = loadMemoCards();
    const filters = memoFilterList(cards);
    if (filters.indexOf(memoFilter) === -1) {
      memoFilter = "전체";
      try { sessionStorage.setItem(MEMO_UI_FILTER_KEY, memoFilter); } catch (_) {}
    }
    const filtered = memoFilter === "전체" ? cards : cards.filter((c) => c.tag === memoFilter);
    if (!filtered.length) memoSingleIndex = 0;
    else {
      if (memoSingleIndex >= filtered.length) memoSingleIndex = filtered.length - 1;
      if (memoSingleIndex < 0) memoSingleIndex = 0;
    }
    if (editingMemoId && !cards.some((c) => c.id === editingMemoId)) editingMemoId = null;
    if (memoDeleteConfirmId && !cards.some((c) => c.id === memoDeleteConfirmId)) memoDeleteConfirmId = null;
    const cardIdSet = new Set(cards.map((c) => c.id));
    expandedMemoIds.forEach((id) => { if (!cardIdSet.has(id)) expandedMemoIds.delete(id); });

    const countPill = document.getElementById("memoCountPill");
    if (countPill) countPill.textContent = memoFilter === "전체" ? `${cards.length}장` : `${filtered.length} / ${cards.length}장`;

    renderMemoComposerChips();

    const fbox = document.getElementById("memoTagFilters");
    if (fbox) {
      fbox.innerHTML = filters.map((t) => `<button type="button" class="memo-filter-pill${t === memoFilter ? " active" : ""}" data-memo-filter="${esc(t)}" aria-pressed="${t === memoFilter ? "true" : "false"}">${esc(t)}</button>`).join("");
    }

    document.querySelectorAll("[data-memo-view]").forEach((b) => {
      const on = b.dataset.memoView === memoView;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    const board = document.getElementById("memoBoard");
    if (!board) return;
    if (!filtered.length) {
      memoOverflowIds = new Set();
      board.innerHTML = `<div class="memo-empty">${cards.length ? `‘${esc(memoFilter)}’ 태그 메모가 아직 없습니다.` : "아직 메모 카드가 없습니다. 위에서 첫 메모를 적어 카드로 추가해 보세요."}</div>`;
      return;
    }
    if (memoView === "single") {
      const c = filtered[memoSingleIndex];
      const single = filtered.length < 2;
      board.innerHTML = `<div class="memo-single">
        <div class="memo-single-nav">
          <button type="button" class="btn sm memo-nav-btn" data-mc-dir="prev"${single ? " disabled" : ""}>◀ 이전</button>
          <span class="memo-single-counter">${memoSingleIndex + 1} / ${filtered.length}</span>
          <button type="button" class="btn sm memo-nav-btn" data-mc-dir="next"${single ? " disabled" : ""}>다음 ▶</button>
        </div>
        <div class="memo-single-card">${memoCardHtml(c)}</div>
        <p class="muted memo-single-hint">← → 키로도 넘길 수 있습니다.</p>
      </div>`;
    } else {
      const gridHtml = () => `<div class="memo-grid">${filtered.map((c) => memoCardHtml(c, true)).join("")}</div>`;
      board.innerHTML = gridHtml();
      // 실제로 3줄을 넘는 카드만 ‘더 보기’ 안내를 보여 준다(측정 결과가 바뀌면 한 번 다시 그린다).
      if (measureMemoOverflow()) board.innerHTML = gridHtml();
    }
    // 편집 중인 카드의 수정창은 내용 전체가 보이도록 높이를 맞춘다(최소 96px).
    if (editingMemoId) {
      const editTa = document.getElementById("mc_edit_text_" + editingMemoId);
      if (editTa) autoResizeMemoEdit(editTa);
    }
  }

  // 그리드의 접힌 카드(.memo-card-text-clamp)가 실제로 3줄을 넘는지 렌더 후 측정한다.
  function measureMemoOverflow() {
    const board = document.getElementById("memoBoard");
    if (!board || memoView !== "grid") return false;
    let nodes = [];
    try { nodes = board.querySelectorAll(".memo-card-text-clamp"); } catch (_) { nodes = []; }
    const next = new Set();
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      let id = "";
      try { id = el.getAttribute("data-mc-text") || (el.dataset && el.dataset.mcText) || ""; } catch (_) { id = ""; }
      if (!id) continue;
      const clampH = Number(el.clientHeight) || 0;
      if (clampH <= 0) continue; // 메모 탭이 숨겨져 레이아웃 전이면 측정하지 않는다.
      let fullH = Number(el.scrollHeight) || 0;
      // -webkit-line-clamp 상태에서 scrollHeight가 전체 높이를 보고하지 않는 WebView를 위해
      // 클램프를 잠시 풀어 실제 높이를 재고 되돌린다(동기 처리라 화면에는 그리지 않는다).
      try {
        if (el.classList && typeof el.classList.remove === "function" && typeof el.classList.add === "function") {
          const wasClamped = typeof el.classList.contains === "function" ? el.classList.contains("memo-card-text-clamp") : true;
          if (wasClamped) {
            el.classList.remove("memo-card-text-clamp");
            const naturalH = Number(el.scrollHeight) || 0;
            if (naturalH > fullH) fullH = naturalH;
            el.classList.add("memo-card-text-clamp");
          }
        }
      } catch (_) {}
      if (fullH > clampH + 1) next.add(id);
    }
    let changed = next.size !== memoOverflowIds.size;
    if (!changed) next.forEach((id) => { if (!memoOverflowIds.has(id)) changed = true; });
    memoOverflowIds = next;
    return changed;
  }

  function toggleMemoFold(id) {
    if (!id || memoView !== "grid") return;
    if (editingMemoId === id) return;
    if (expandedMemoIds.has(id)) {
      expandedMemoIds.delete(id);
      renderMemoBoard();
      return;
    }
    if (!memoOverflowIds.has(id)) return; // 3줄 안에 다 들어가는 짧은 메모는 토글 없음
    expandedMemoIds.add(id);
    renderMemoBoard();
  }

  function setMemoView(view) {
    memoView = view === "single" ? "single" : "grid";
    try { sessionStorage.setItem(MEMO_UI_VIEW_KEY, memoView); } catch (_) {}
    renderMemoBoard();
  }

  function setMemoFilter(tag) {
    memoFilter = tag || "전체";
    memoSingleIndex = 0;
    editingMemoId = null;
    memoDeleteConfirmId = null;
    try { sessionStorage.setItem(MEMO_UI_FILTER_KEY, memoFilter); } catch (_) {}
    renderMemoBoard();
  }

  function moveMemoSingle(delta) {
    if (editingMemoId) return;
    const cards = loadMemoCards();
    const filtered = memoFilter === "전체" ? cards : cards.filter((c) => c.tag === memoFilter);
    if (!filtered.length) return;
    memoSingleIndex = (memoSingleIndex + delta + filtered.length) % filtered.length;
    memoDeleteConfirmId = null;
    renderMemoBoard();
  }

  function addMemoCard() {
    const ta = document.getElementById("memoNewInput");
    const msg = document.getElementById("memoNewMsg");
    if (!ta) return;
    const text = ta.value.trim();
    if (!text) {
      if (msg) msg.textContent = "메모 내용을 입력해 주세요.";
      try { ta.focus(); } catch (_) {}
      return;
    }
    const id = nextMemoCardId();
    const now = new Date().toISOString();
    const tag = memoNewTag || "";
    lsSetJSON(K.memoCard(id), { id, text, tag, createdAt: now, updatedAt: now });
    ta.value = "";
    try { sessionStorage.removeItem(MEMO_UI_DRAFT_KEY); } catch (_) {}
    const cnt = document.getElementById("memoNewCount");
    if (cnt) cnt.textContent = "0자";
    if (msg) msg.textContent = "카드를 추가했습니다.";
    if (memoFilter !== "전체" && memoFilter !== tag) {
      memoFilter = "전체";
      try { sessionStorage.setItem(MEMO_UI_FILTER_KEY, memoFilter); } catch (_) {}
    }
    memoSingleIndex = 0;
    editingMemoId = null;
    memoDeleteConfirmId = null;
    renderMemoBoard();
  }

  function startMemoEdit(id) {
    editingMemoId = id;
    memoDeleteConfirmId = null;
    renderMemoBoard();
    setTimeout(() => {
      const ta = document.getElementById("mc_edit_text_" + id);
      if (ta) { try { ta.focus(); } catch (_) {} }
    }, 30);
  }

  function saveMemoEdit(id) {
    const ta = document.getElementById("mc_edit_text_" + id);
    const sel = document.getElementById("mc_edit_tag_" + id);
    const msg = document.getElementById("mc_edit_msg_" + id);
    if (!ta) return;
    const text = ta.value.trim();
    if (!text) {
      if (msg) msg.textContent = "메모 내용을 입력해 주세요.";
      return;
    }
    const prev = loadMemoCards().find((c) => c.id === id);
    if (!prev) { editingMemoId = null; renderMemoBoard(); return; }
    const prevTime = Date.parse(prev.updatedAt || prev.createdAt || "") || 0;
    const now = new Date(Math.max(Date.now(), prevTime + 1)).toISOString();
    lsSetJSON(K.memoCard(id), {
      id,
      text,
      tag: sel ? sel.value : prev.tag,
      createdAt: prev.createdAt || now,
      updatedAt: now
    });
    editingMemoId = null;
    renderMemoBoard();
  }

  function deleteMemoCard(id) {
    try { localStorage.removeItem(K.memoCard(id)); } catch (_) {}
    markLocalUpdate(K.memoCard(id));
    if (editingMemoId === id) editingMemoId = null;
    if (memoDeleteConfirmId === id) memoDeleteConfirmId = null;
    expandedMemoIds.delete(id);
    memoOverflowIds.delete(id);
    renderMemoBoard();
  }

  function handleMemoClick(el) {
    const d = el.dataset;
    if (d.mcToggle) { toggleMemoFold(d.mcToggle); return; }
    if (d.mcText) { toggleMemoFold(d.mcText); return; }
    if (typeof d.memoView === "string") { setMemoView(d.memoView); return; }
    if (typeof d.memoFilter === "string") { setMemoFilter(d.memoFilter); return; }
    if (d.memoNewtag !== undefined) { memoNewTag = d.memoNewtag; renderMemoComposerChips(); return; }
    if (d.mcDir === "prev") { moveMemoSingle(-1); return; }
    if (d.mcDir === "next") { moveMemoSingle(1); return; }
    if (d.mcEdit) { startMemoEdit(d.mcEdit); return; }
    if (d.mcCancel) { editingMemoId = null; renderMemoBoard(); return; }
    if (d.mcSave) { saveMemoEdit(d.mcSave); return; }
    if (d.mcDel) { memoDeleteConfirmId = d.mcDel; editingMemoId = null; renderMemoBoard(); return; }
    if (d.mcDelNo) { memoDeleteConfirmId = null; renderMemoBoard(); return; }
    if (d.mcDelYes) { deleteMemoCard(d.mcDelYes); return; }
  }

  function memoKeyHandler(e) {
    const t = e.target;
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && t) {
      if (t.id === "memoNewInput") { e.preventDefault(); addMemoCard(); return; }
      if (t.dataset && t.dataset.mcEditText) { e.preventDefault(); saveMemoEdit(t.dataset.mcEditText); return; }
    }
    // 그리드 메모 본문(role=button)에 포커스가 있을 때 Enter/Space로 접기/펼치기
    if ((e.key === "Enter" || e.key === " " || e.key === "Spacebar") && t && t.dataset && t.dataset.mcText) {
      if (activeTab !== "memo" || memoView !== "grid") return;
      if (editingMemoId) return;
      e.preventDefault();
      toggleMemoFold(t.dataset.mcText);
      return;
    }
    if (activeTab !== "memo" || memoView !== "single") return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = t && t.tagName ? String(t.tagName).toUpperCase() : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
    if (editingMemoId) return;
    e.preventDefault();
    moveMemoSingle(e.key === "ArrowLeft" ? -1 : 1);
  }

  function initMemoBoard() {
    const addBtn = document.getElementById("btnMemoAdd");
    if (addBtn) addBtn.addEventListener("click", addMemoCard);
    const ta = document.getElementById("memoNewInput");
    if (ta) {
      try {
        const draft = sessionStorage.getItem(MEMO_UI_DRAFT_KEY);
        if (draft && !ta.value) ta.value = draft;
      } catch (_) {}
      const cnt = document.getElementById("memoNewCount");
      if (cnt) cnt.textContent = memoCharLen(ta.value) + "자";
    }
    document.addEventListener("keydown", memoKeyHandler);
  }

  function renderAll() {
    renderHeader();
    renderMemoBoard();
    populateTopicSelect();
    renderStart();
    renderTodayCard();
    renderCalendar();
    renderDay();
    renderTypes();
    renderCombo();
    renderSurprise();
    renderQuestions();
    renderExternalMockLogs();
    renderMockSets();
    renderEval();
    renderWeakness();
    renderAlReadiness();
    renderExamPrep();
    renderSurvey();
    renderCheckpoints();
    renderVideoLibrary();
    renderResources();
    renderBackupInfo();
    renderTimer();
    syncVideoChecks();
    renderCustomTopicList();
    renderCustomTopicPreview();
  }

  function clickHandler(e) {
    const tabBtn = e.target.closest(".tab-btn");
    if (tabBtn) { goTab(tabBtn.dataset.tab); return; }
    const memoEl = e.target.closest("[data-memo-view],[data-memo-filter],[data-memo-newtag],[data-mc-dir],[data-mc-edit],[data-mc-save],[data-mc-cancel],[data-mc-del],[data-mc-del-yes],[data-mc-del-no],[data-mc-text],[data-mc-toggle]");
    if (memoEl) { handleMemoClick(memoEl); return; }
    const el = e.target.closest("[data-go-date],[data-jump-tab],[data-video-id],[data-jump-video],[data-practice],[data-combo],[data-note],[data-mock-start],[data-mock-open],[data-mock-review],[data-ref],[data-type-jump],[data-topic-jump],[data-act],[data-hint],[data-speak],[data-seqstatus],[data-seqnext],[data-err],[data-mkerr],[data-mock-diff],[data-ql],[data-qweak],[data-archive-download],[data-cq-edit],[data-cq-del],[data-cq-del-yes],[data-cq-del-no],[data-ct-edit],[data-ct-del],[data-ct-del-yes],[data-ct-del-no],[data-q-edit],[data-q-edit-cancel],[data-q-edit-save],[data-q-ov-reset],[data-q-del],[data-q-del-yes],[data-q-del-no],[data-q-restore],[data-qmemo-toggle]");
    if (!el) return;
    const d = el.dataset;

    if (d.qmemoToggle) {
      const qid = d.qmemoToggle;
      if (collapsedMemos.has(qid)) collapsedMemos.delete(qid);
      else collapsedMemos.add(qid);
      applyMemoFoldDom(qid);
      updateToggleAllQMemosBtn();
      return;
    }

    if (d.goDate) {
      selectedDate = d.goDate;
      sessionStorage.setItem("opic_v5_ui_date", selectedDate);
      goTab("schedule");
      renderCalendar();
      renderDay();
      document.getElementById("dayDetail").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (d.jumpTab) {
      goTab(d.jumpTab);
      if (d.jumpScroll) {
        setTimeout(() => {
          const t = document.getElementById(d.jumpScroll);
          if (t) { const card = t.closest(".card"); if (card) card.scrollIntoView({ behavior: "smooth", block: "start" }); }
        }, 50);
      }
      return;
    }
    if (d.videoId) { highlightVideo(d.videoId); return; }
    if (d.jumpVideo) { jumpToVideo(d.jumpVideo); return; }
    if (d.practice) { openQuestion(d.practice); return; }
    if (d.combo) {
      const set = effectiveBankQuestions(false).filter((q) => q.combo === d.combo).sort((a, b) => a.id.localeCompare(b.id));
      if (set.length) startSequence(set.map((q) => q.id), `${d.combo} 연속 연습`);
      return;
    }
    if (d.note) {
      goTab("combo");
      const ta = document.querySelector(`[data-note-memo="${d.note}"]`);
      if (ta) { ta.scrollIntoView({ behavior: "smooth", block: "center" }); ta.focus(); }
      return;
    }
    if (d.mockStart) { startMock(d.mockStart); return; }
    if (d.mockReview) { reviewMock(d.mockReview); return; }
    if (d.mockOpen) { openExternalMock(d.mockOpen); return; }
    if (d.ref) {
      goTab("resources");
      document.getElementById("resList").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (d.typeJump) {
      if (d.typeJump === "T00") {
        goTab("mock");
        document.getElementById("mockSetCards").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      quickMode = "";
      showDeletedQ = false;
      document.getElementById("qTypeFilter").value = d.typeJump;
      document.getElementById("qTopicFilter").value = "ALL";
      document.getElementById("qSrcFilter").value = "ALL";
      document.getElementById("qStatusFilter").value = "ALL";
      qShown = 24;
      renderQuestions();
      goTab("questions");
      document.getElementById("qList").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (d.topicJump) {
      quickMode = "";
      showDeletedQ = false;
      document.getElementById("qTopicFilter").value = d.topicJump;
      document.getElementById("qTypeFilter").value = "ALL";
      document.getElementById("qSrcFilter").value = "ALL";
      document.getElementById("qStatusFilter").value = "ALL";
      qShown = 24;
      renderQuestions();
      goTab("questions");
      document.getElementById("qList").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (d.hint) {
      const h = document.getElementById(`hint_${d.hint}`) || document.getElementById("seqHint");
      if (h) h.hidden = !h.hidden;
      return;
    }
    if (d.speak) { speakEnglish(d.speak, el); return; }
    if (d.seqstatus) {
      setStatus(d.q, parseInt(d.seqstatus, 10));
      renderSequence();
      renderHeader();
      renderWeakness();
      return;
    }
    if (d.seqnext) {
      if (!seq) return;
      if (seq.idx === seq.ids.length - 1) {
        document.getElementById("seqBox").innerHTML = `<div class="warn-box">연속 연습을 마쳤습니다. 마지막 질문을 다른 조건으로 한 번 더 말해 보세요. 완료 여부와 숙달 여부는 따로 기록합니다.</div>`;
        seq = null;
        return;
      }
      seq.idx += 1;
      renderSequence();
      return;
    }
    if (d.err) {
      const qid = d.q;
      const cur = getErrors(qid);
      const next = cur.includes(d.err) ? cur.filter((x) => x !== d.err) : cur.concat(d.err);
      lsSetJSON(K.qErr(qid), next);
      const card = document.querySelector(`[data-qcard="${qid}"]`);
      if (card) {
        const fresh = document.createElement("div");
        const freshQ = getQuestionById(qid);
        if (freshQ) {
          fresh.innerHTML = questionCard(freshQ);
          card.replaceWith(fresh.firstElementChild);
          autoResizeAllMemos(fresh.firstElementChild);
        }
      }
      renderWeakness();
      return;
    }
    if (d.mkerr) {
      const key = K.mockAn(d.mid, d.mq);
      const an = lsJSON(key, {});
      const arr = Array.isArray(an.err) ? an.err : [];
      an.err = arr.includes(d.mkerr) ? arr.filter((x) => x !== d.mkerr) : arr.concat(d.mkerr);
      lsSetJSON(key, an);
      el.classList.toggle("active");
      return;
    }
    if (d.mockDiff) {
      if (!mock) return;
      mock.diff = d.mockDiff;
      mock.diffDone = true;
      document.getElementById("mockRunDiff").innerHTML = "";
      renderMockQuestion();
      return;
    }
    if (d.ql) {
      lsSet(K.evalScore(d.ql), d.score === "0" ? "" : d.score);
      renderEval();
      return;
    }
    if (d.qweak) {
      const on = lsGet(K.qWeak(d.qweak)) === "1";
      lsSet(K.qWeak(d.qweak), on ? "" : "1");
      renderQuestions();
      return;
    }
    if (d.cqEdit) {
      const existing = getQuestionById(d.cqEdit);
      if (existing && existing.src === "MY") openCustomQForm(existing);
      return;
    }
    if (d.cqDel) {
      const box = document.getElementById(`cq_del_${d.cqDel}`);
      if (box) box.hidden = !box.hidden;
      return;
    }
    if (d.cqDelNo) {
      const box = document.getElementById(`cq_del_${d.cqDelNo}`);
      if (box) box.hidden = true;
      return;
    }
    if (d.cqDelYes) {
      deleteCustomQuestion(d.cqDelYes);
      renderQuestions();
      return;
    }
    if (d.ctEdit) { startCustomTopicEdit(d.ctEdit); return; }
    if (d.ctDel) { requestCustomTopicDelete(d.ctDel); return; }
    if (d.ctDelYes) { confirmCustomTopicDelete(d.ctDelYes); return; }
    if (d.ctDelNo) { cancelCustomTopicDelete(d.ctDelNo); return; }
    if (d.qEdit) {
      const id = d.qEdit;
      deleteConfirmBuiltInId = null;
      if (openBuiltInEditId === id) {
        openBuiltInEditId = null;
        const box = document.getElementById(`q_edit_${id}`);
        if (box) box.hidden = true;
        return;
      }
      if (openBuiltInEditId) {
        const prev = document.getElementById(`q_edit_${openBuiltInEditId}`);
        if (prev) prev.hidden = true;
      }
      openBuiltInEditId = id;
      const box = document.getElementById(`q_edit_${id}`);
      if (box) box.hidden = false;
      const q = getQuestionById(id);
      if (q) {
        const ta = document.getElementById(`q_edit_text_${id}`);
        const koEl = document.getElementById(`q_edit_ko_${id}`);
        if (ta) ta.value = q.q;
        if (koEl) koEl.value = q.ko || "";
      }
      const msg = document.getElementById(`q_edit_msg_${id}`);
      if (msg) msg.textContent = "";
      return;
    }
    if (d.qEditCancel) {
      const id = d.qEditCancel;
      if (openBuiltInEditId === id) openBuiltInEditId = null;
      const box = document.getElementById(`q_edit_${id}`);
      if (box) box.hidden = true;
      const msg = document.getElementById(`q_edit_msg_${id}`);
      if (msg) msg.textContent = "";
      return;
    }
    if (d.qEditSave) { saveBuiltInEdit(d.qEditSave); return; }
    if (d.qOvReset) {
      openBuiltInEditId = null;
      lsSet(K.qOv(d.qOvReset), "");
      markLocalUpdate(K.qOv(d.qOvReset));
      refreshQuestionViews();
      return;
    }
    if (d.qDel) {
      const id = d.qDel;
      openBuiltInEditId = null;
      deleteConfirmBuiltInId = deleteConfirmBuiltInId === id ? null : id;
      renderQuestions();
      return;
    }
    if (d.qDelNo) {
      if (deleteConfirmBuiltInId === d.qDelNo) deleteConfirmBuiltInId = null;
      renderQuestions();
      return;
    }
    if (d.qDelYes) { hideBuiltInQuestion(d.qDelYes); return; }
    if (d.qRestore) { restoreBuiltInQuestion(d.qRestore); return; }
    if (d.archiveDownload) {
      const arc = lsJSON(K.archivedV4, {});
      const blob = new Blob([JSON.stringify({ archivedV4: arc, note: "v4 백업에서 보존한 기록" }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `opic-v5-archivedV4-${today}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
  }

  function openQuestion(qid) {
    const q = getQuestionById(qid);
    if (!q) return;
    quickMode = "";
    if (q.combo) { startSequence([qid], `${qid} 단일 연습`); return; }
    showDeletedQ = isBuiltInDeleted(qid);
    deleteConfirmBuiltInId = null;
    document.getElementById("qSearch").value = qid;
    document.getElementById("qTopicFilter").value = "ALL";
    document.getElementById("qTypeFilter").value = "ALL";
    document.getElementById("qSrcFilter").value = "ALL";
    document.getElementById("qStatusFilter").value = "ALL";
    qShown = 24;
    renderQuestions();
    goTab("questions");
    const card = document.querySelector(`[data-qcard="${qid}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("flash");
      setTimeout(() => card.classList.remove("flash"), 1400);
    }
  }

  function openExternalMock(mid) {
    goTab("mock");
    const idx = D.externalMocks.findIndex((m) => m.id === mid);
    const details = document.querySelectorAll("#externalMockCards details");
    if (details[idx]) {
      details[idx].open = true;
        details[idx].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function bumpAttempt(qid) {
    const a = lsJSON(K.qAttempt(qid), {});
    const n = (typeof a.n === "number" ? a.n : 0) + 1;
    lsSetJSON(K.qAttempt(qid), { n, last: today });
    if (getStatus(qid) < 1) setStatus(qid, 1);
    renderHeader();
    const card = document.querySelector(`[data-qcard="${qid}"]`);
    if (card) {
      const fresh = document.createElement("div");
      const freshQ = getQuestionById(qid);
      if (freshQ) {
        fresh.innerHTML = questionCard(freshQ);
        card.replaceWith(fresh.firstElementChild);
        autoResizeAllMemos(fresh.firstElementChild);
      }
    }
    renderWeakness();
  }

  function setStatus(qid, st) {
    lsSet(K.qStatus(qid), String(st));
    if (st >= 1 && lsGet(K.qDone(qid)) !== "1") lsSet(K.qDone(qid), "1");
    renderHeader();
  }

  function changeHandler(e) {
    const el = e.target;
    const d = el.dataset;
    if (el.id === "ctKind") { renderCustomTopicPreview(); return; }
    if (d.task) {
      lsSet(K.taskDone(d.task), el.checked ? "1" : "");
      renderHeader(); renderCalendar(); renderTodayCard();
      const item = el.closest(".task-item");
      if (item) item.classList.toggle("checked", el.checked);
      return;
    }
    if (d.sv) {
      lsSet(K.surveyDone(d.sv), el.checked ? "1" : "");
      renderHeader();
      const item = el.closest(".task-item");
      if (item) item.classList.toggle("checked", el.checked);
      return;
    }
    if (d.vdone) {
      lsSet(K.vDone(d.vdone), el.checked ? "1" : "");
      document.querySelectorAll(`[data-vdone="${d.vdone}"]`).forEach((cb) => { cb.checked = el.checked; });
      renderVideoLibrary();
      renderTodayCard();
      return;
    }
    if (d.qdone) {
      lsSet(K.qDone(d.qdone), el.checked ? "1" : "");
      if (!el.checked && getStatus(d.qdone) === 1 && !getAttempts(d.qdone)) lsSet(K.qStatus(d.qdone), "0");
      renderHeader(); renderWeakness();
      return;
    }
    if (d.qstatus) {
      setStatus(d.qstatus, parseInt(el.value, 10));
      renderWeakness();
      return;
    }
    if (d.alcheck) {
      lsSet(K.alCheck(d.alcheck), el.value === "미평가" ? "" : el.value);
      renderAlReadiness();
      return;
    }
    if (d.pool) {
      setPool(el.value);
      return;
    }
    if (d.startcheck) { lsSet(K.startCheck(d.startcheck), el.checked ? "1" : ""); updateStartCount(); return; }
    if (d.examprep) { lsSet(K.examPrep(d.examprep), el.checked ? "1" : ""); return; }
    if (d.precheck) { lsSet(K.preCheck(d.precheck), el.checked ? "1" : ""); return; }
    if (d.qafield) {
      const key = K.qAn(d.qid);
      const an = lsJSON(key, {});
      an[d.qafield] = el.value;
      lsSetJSON(key, an);
      return;
    }
    if (d.mkfield) {
      const key = K.mockAn(d.mid, d.mq);
      const an = lsJSON(key, {});
      an[d.mkfield] = el.value;
      lsSetJSON(key, an);
      return;
    }
    if (d.exfield) {
      const key = K.mockLog(d.ex);
      const cur = lsJSON(key, {});
      cur[d.exfield] = el.value;
      lsSetJSON(key, cur);
      return;
    }
    const exMatch = el.id && el.id.match(/^(diff|res)_(EX0[12])$/);
    if (exMatch) {
      const id = exMatch[2];
      const cur = lsJSON(K.exam(id), {});
      cur.difficulty = document.getElementById(`diff_${id}`).value;
      cur.result = document.getElementById(`res_${id}`).value;
      cur.memo = document.getElementById(`memo_${id}`).value;
      lsSetJSON(K.exam(id), cur);
    }
  }

  function inputHandler(e) {
    const el = e.target;
    const d = el.dataset;
    if (el.id === "ctName") { renderCustomTopicPreview(); return; }
    if (el.id === "memoNewInput") {
      const cnt = document.getElementById("memoNewCount");
      if (cnt) cnt.textContent = memoCharLen(el.value) + "자";
      const msg = document.getElementById("memoNewMsg");
      if (msg) msg.textContent = "";
      try { sessionStorage.setItem(MEMO_UI_DRAFT_KEY, el.value); } catch (_) {}
      return;
    }
    if (d.mcEditText) {
      autoResizeMemoEdit(el);
      const cnt = document.getElementById("mc_edit_count_" + d.mcEditText);
      if (cnt) cnt.textContent = memoCharLen(el.value) + "자";
      return;
    }
    if (d.minTask) {
      let v = parseInt(el.value, 10);
      if (isNaN(v) || v < 0) v = "";
      if (d.opt === "1") { if (v !== "" && v > 180) { v = 180; el.value = "180"; } lsSet(K.opt1225, v); }
      else lsSet(K.taskMin(d.minTask), v);
      renderHeader(); renderTodayCard();
      return;
    }
    if (d.memoTask) { lsSet(K.taskMemo(d.memoTask), el.value); return; }
    if (d.svMemo) { lsSet(K.surveyMemo(d.svMemo), el.value); return; }
    if (d.qmemo) {
      lsSet(K.qMemo(d.qmemo), el.value);
      autoResizeMemo(el);
      updateQmemoCounts(d.qmemo, el.value);
      return;
    }
    if (d.noteMemo) { lsSet(K.note(d.noteMemo), el.value); return; }
    if (d.exfield) {
      const key = K.mockLog(d.ex);
      const cur = lsJSON(key, {});
      cur[d.exfield] = el.value;
      lsSetJSON(key, cur);
      return;
    }
    const exMatch = el.id && el.id.match(/^(res|memo)_(EX0[12])$/);
    if (exMatch) {
      const id = exMatch[2];
      const cur = lsJSON(K.exam(id), {});
      cur.difficulty = document.getElementById(`diff_${id}`).value;
      cur.result = document.getElementById(`res_${id}`).value;
      cur.memo = document.getElementById(`memo_${id}`).value;
      lsSetJSON(K.exam(id), cur);
    }
  }

  /* =========================================================
     GitHub 비밀(Secret) Gist 자동 동기화 · v5 전용
     - v4 와 완전히 분리: 파일명 opic-al-v5-sync.json, 대상 키 opic_v5_ 접두사만
     - opic_v5_gist_token 은 이 브라우저(localStorage)에만 저장하며
       JSON 내보내기와 Gist 업로드 내용에는 절대 포함하지 않는다.
     ========================================================= */
  const GIST_FILE = "opic-al-v5-sync.json";
  const GIST_DESCRIPTION = "OPicle v5 (OPIc IL->AL) 자동 동기화 데이터";
  const GIST_API = "https://api.github.com";
  var gistPushTimer = null;
  var gistBusy = false;
  var gistPushQueued = false;

  function timeVal(iso) {
    if (!iso) return 0;
    const t = Date.parse(iso);
    return isNaN(t) ? 0 : t;
  }

  function fmtWhen(iso) {
    if (!iso) return "-";
    const t = Date.parse(iso);
    if (isNaN(t)) return "-";
    try {
      return new Intl.DateTimeFormat("ko-KR", {
        timeZone: "Asia/Seoul", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hour12: false
      }).format(new Date(t));
    } catch (_) {
      return iso;
    }
  }

  function collectSyncData() {
    const out = {};
    trackedDataKeys().forEach((k) => {
      try { out[k] = localStorage.getItem(k); } catch (_) {}
    });
    return out;
  }

  function buildPayload() {
    const data = collectSyncData();
    return {
      app: "opic-al-v5",
      file: GIST_FILE,
      syncedAt: new Date().toISOString(),
      lastLocalUpdate: lsGet(K.lastLocal, "") || new Date().toISOString(),
      keyCount: Object.keys(data).length,
      data: data
    };
  }

  async function ghApi(path, opts) {
    const o = opts || {};
    const token = o.token || lsGet(K.gistToken, "");
    if (!token) { const e = new Error("NO_TOKEN"); throw e; }
    const headers = {
      "Accept": "application/vnd.github+json",
      "Authorization": "Bearer " + token,
      "X-GitHub-Api-Version": "2022-11-28"
    };
    const init = { method: o.method || "GET", headers: headers, cache: "no-store" };
    if (o.body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(o.body);
    }
    let res;
    try {
      res = await fetch(GIST_API + path, init);
    } catch (_) {
      const e = new Error("NETWORK");
      throw e;
    }
    let body = null;
    try { body = await res.json(); } catch (_) {}
    if (!res.ok) {
      const e = new Error("HTTP " + res.status);
      e.status = res.status;
      e.body = body;
      throw e;
    }
    return body;
  }

  function describeGistError(err) {
    if (!err) return "알 수 없는 오류가 발생했습니다.";
    if (err.message === "NO_TOKEN") return "토큰이 없습니다. PAT를 입력하고 '연결 및 동기화'를 누르세요.";
    if (err.message === "NETWORK") return "네트워크에 연결할 수 없습니다. 연결 상태를 확인하세요.";
    if (err.message === "NO_GIST_ID") return "Gist ID를 확인할 수 없습니다.";
    if (err.message === "GIST_READ_FAILED") return "Gist 동기화 파일의 내용을 받아오지 못했습니다. 기존 기록을 보호하기 위해 덮어쓰지 않았습니다. 잠시 후 다시 시도하세요.";
    if (err.message === "GIST_PARSE_FAILED") return "Gist 동기화 파일을 해석하지 못했습니다(JSON 형식 오류). 기존 기록을 보호하기 위해 덮어쓰지 않았습니다.";
    if (err.message === "GIST_EMPTY_BLOCKED") return "이 기기 기록이 0개라 Gist를 덮어쓰지 않았습니다.";
    if (err.status === 401) return "토큰이 유효하지 않습니다(401). 토큰을 다시 발급해 입력하세요.";
    if (err.status === 403) return "권한 또는 호출 한도 문제입니다(403). 토큰에 gist 권한이 있는지 확인하세요.";
    if (err.status === 404) return "Gist를 찾을 수 없습니다(404). Gist ID와 gist 권한을 확인하세요.";
    if (err.status === 422) return "요청 형식 오류입니다(422). Gist ID를 확인하세요.";
    return "동기화 실패: " + err.message + (err.status ? " (HTTP " + err.status + ")" : "");
  }

  async function findGistWithSyncFile(token) {
    for (let page = 1; page <= 4; page++) {
      const list = await ghApi("/gists?per_page=100&page=" + page, { token: token });
      if (!Array.isArray(list) || list.length === 0) return null;
      for (let i = 0; i < list.length; i++) {
        const g = list[i];
        if (g && g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILE)) return g;
      }
      if (list.length < 100) return null;
    }
    return null;
  }

  async function getGist(id, token) {
    return ghApi("/gists/" + encodeURIComponent(id), { token: token });
  }

  // 반환값: { status: "ok", payload } 또는 { status: "missing", payload: null }
  // - GIST_FILE 이 gist.files 에 정말 없을 때만 "missing" 을 돌려준다.
  // - 파일은 있는데 내용을 못 받았거나 JSON 해석에 실패하면 null 로 삼키지 않고 throw 한다.
  //   (호출부가 이를 "파일 없음"으로 오해해 빈 데이터로 덮어쓰는 사고를 막는다.)
  async function readGistPayload(gist, token) {
    if (!gist || typeof gist !== "object" || !gist.files || typeof gist.files !== "object") {
      throw new Error("GIST_READ_FAILED");
    }
    if (!Object.prototype.hasOwnProperty.call(gist.files, GIST_FILE) || !gist.files[GIST_FILE]) {
      return { status: "missing", payload: null };
    }
    const f = gist.files[GIST_FILE];
    const auth = token || lsGet(K.gistToken, "");
    let content = f.content;
    if ((content === null || content === undefined || content === "" || f.truncated) && f.raw_url) {
      let res = null;
      try {
        res = await fetch(f.raw_url, {
          headers: auth ? { "Authorization": "Bearer " + auth } : {},
          cache: "no-store"
        });
      } catch (_) { res = null; }
      if ((!res || !res.ok) && auth) {
        // 일부 환경에서는 raw URL 에 Authorization 헤더가 거부될 수 있어 헤더 없이 한 번 더 시도한다.
        try {
          res = await fetch(f.raw_url, { cache: "no-store" });
        } catch (_) { res = null; }
      }
      if (!res || !res.ok) {
        const e = new Error("GIST_READ_FAILED");
        if (res && res.status) e.status = res.status;
        throw e;
      }
      try { content = await res.text(); } catch (_) { throw new Error("GIST_READ_FAILED"); }
    } else if (f.truncated) {
      throw new Error("GIST_READ_FAILED");
    }
    if (content === null || content === undefined) {
      throw new Error("GIST_READ_FAILED");
    }
    let p;
    try {
      p = JSON.parse(content);
    } catch (_) {
      throw new Error("GIST_PARSE_FAILED");
    }
    if (!p || typeof p !== "object" || Array.isArray(p) || !p.data || typeof p.data !== "object" || Array.isArray(p.data)) {
      throw new Error("GIST_PARSE_FAILED");
    }
    return { status: "ok", payload: p };
  }

  async function createSyncGist(token) {
    const files = {};
    files[GIST_FILE] = { content: JSON.stringify(buildPayload(), null, 2) };
    return ghApi("/gists", {
      token: token,
      method: "POST",
      body: {
        description: GIST_DESCRIPTION,
        "public": false,
        files: files
      }
    });
  }

  async function persistGistPayload(token, id, payload) {
    const files = {};
    files[GIST_FILE] = { content: JSON.stringify(payload, null, 2) };
    return ghApi("/gists/" + encodeURIComponent(id), {
      token: token,
      method: "PATCH",
      body: { files: files }
    });
  }

  async function patchSyncGist(id, token) {
    return persistGistPayload(token, id, buildPayload());
  }

  function payloadKeyCount(payload) {
    if (!payload || !payload.data || typeof payload.data !== "object") return 0;
    return Object.keys(payload.data).filter((k) => isSyncableKey(k)).length;
  }

  function applyRemotePayload(payload) {
    const data = payload && payload.data && typeof payload.data === "object" ? payload.data : {};
    const keys = Object.keys(data);
    let n = 0;
    suppressLocalTouch += 1;
    try {
      trackedDataKeys().forEach((k) => {
        if (!Object.prototype.hasOwnProperty.call(data, k)) {
          try { localStorage.removeItem(k); } catch (_) {}
          n += 1;
        }
      });
      keys.forEach((k) => {
        if (!isSyncableKey(k)) return;
        lsSet(k, data[k]);
        n += 1;
      });
      if (payload.lastLocalUpdate) lsSet(K.lastLocal, payload.lastLocalUpdate);
    } finally {
      suppressLocalTouch -= 1;
    }
    populateTopicSelect();
    return n;
  }

  async function reconcileWithGist(read, id, token) {
    const status = read && read.status;
    const payload = read && read.payload;
    const localCount = trackedDataKeys().length;
    if (status !== "ok" || !payload) {
      // Gist에 GIST_FILE 이 정말 없는 경우만 여기 온다. (읽기·파싱 오류는 readGistPayload 가 throw)
      if (localCount === 0) {
        setLastSync(lsGet(K.gistLastSync, ""));
        return "Gist에 v5 동기화 파일이 없고 이 기기에도 기록이 없어 덮어쓰지 않았습니다.";
      }
      await patchSyncGist(id, token);
      setLastSync(new Date().toISOString());
      return "Gist에 동기화 파일을 만들고 이 기기의 " + localCount + "개 기록을 올렸습니다.";
    }
    const remoteCount = payloadKeyCount(payload);
    // 이 기기가 빈 상태(0개)일 때는 Gist를 절대 덮어쓰지 않는다. Gist에 기록이 있으면 그대로 불러온다.
    if (localCount === 0) {
      if (remoteCount === 0) {
        setLastSync(payload.syncedAt || lsGet(K.gistLastSync, ""));
        return "연결됨 · Gist와 이 기기 모두 저장된 기록이 없습니다.";
      }
      const n = applyRemotePayload(payload);
      renderAll();
      setLastSync(payload.syncedAt || new Date().toISOString());
      return "이 기기는 비어 있어 Gist에서 " + n + "개 항목을 불러왔습니다.";
    }
    const rTime = timeVal(payload.lastLocalUpdate || payload.syncedAt);
    const lTime = timeVal(lsGet(K.lastLocal, ""));
    if (rTime > lTime + 1000) {
      const n = applyRemotePayload(payload);
      renderAll();
      setLastSync(payload.syncedAt || new Date().toISOString());
      return "Gist에서 " + n + "개 항목을 불러왔습니다.";
    }
    if (lTime > rTime + 1000) {
      await patchSyncGist(id, token);
      setLastSync(new Date().toISOString());
      return "이 기기 기록이 더 최신이라 Gist에 저장했습니다.";
    }
    setLastSync(payload.syncedAt || lsGet(K.gistLastSync, ""));
    return "연결됨 · 이미 최신 상태입니다.";
  }

  function setLastSync(iso) {
    const safe = iso || new Date().toISOString();
    suppressLocalTouch += 1;
    try { lsSet(K.gistLastSync, safe); } finally { suppressLocalTouch -= 1; }
    const el = document.getElementById("gistLastSync");
    if (el) el.textContent = fmtWhen(safe);
  }

  function setGistStatus(kind, msg) {
    const box = document.getElementById("gistStatus");
    const text = document.getElementById("gistStatusText");
    const statePill = document.getElementById("gistStatePill");
    const pill = document.getElementById("syncPill");
    const pillText = document.getElementById("syncPillText");
    if (text && msg) text.textContent = msg;
    if (box) {
      box.classList.toggle("is-ok", kind === "ok");
      box.classList.toggle("is-err", kind === "err");
    }
    if (statePill) {
      statePill.textContent = kind === "busy" ? "동기화 중" : (kind === "ok" || kind === "warn") ? "연결됨" : kind === "err" ? "오류" : "미연결";
    }
    if (pill) {
      pill.classList.remove("is-ok", "is-busy", "is-err");
      if (kind === "busy") pill.classList.add("is-busy");
      else if (kind === "ok" || kind === "warn") pill.classList.add("is-ok");
      else if (kind === "err") pill.classList.add("is-err");
    }
    if (pillText) {
      if (kind === "busy") pillText.textContent = "☁️ 동기화 중…";
      else if (kind === "ok" || kind === "warn") pillText.textContent = "☁️ Gist 연결됨";
      else if (kind === "err") pillText.textContent = "⚠️ Gist 오류 · 눌러 확인";
      else pillText.textContent = "☁️ Gist 미연결";
    }
  }

  function renderGistUI() {
    const token = lsGet(K.gistToken, "");
    const id = lsGet(K.gistId, "");
    const tokenInput = document.getElementById("gistToken");
    const idInput = document.getElementById("gistIdInput");
    const linkBox = document.getElementById("gistLinkBox");
    const lastEl = document.getElementById("gistLastSync");
    if (tokenInput && !tokenInput.value) {
      tokenInput.placeholder = token ? "토큰 저장됨 · 바꾸려면 새 토큰 입력" : "ghp_... 또는 github_pat_...";
    }
    if (idInput && document.activeElement !== idInput) idInput.value = id || "";
    if (linkBox) {
      if (id) {
        const url = "https://gist.github.com/" + id;
        linkBox.innerHTML = '<a class="ref-link" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(id.slice(0, 8)) + "…</a>";
      } else {
        linkBox.textContent = "-";
      }
    }
    if (lastEl) lastEl.textContent = fmtWhen(lsGet(K.gistLastSync, ""));
    const pill = document.getElementById("syncPill");
    const pillBusy = pill ? pill.classList.contains("is-busy") : false;
    const pillErr = pill ? pill.classList.contains("is-err") : false;
    if (pill && !pillBusy && !pillErr) {
      pill.classList.toggle("is-ok", !!(token && id));
      const t = document.getElementById("syncPillText");
      if (t) t.textContent = (token && id) ? "☁️ Gist 연결됨" : "☁️ Gist 미연결";
    }
    const statePill = document.getElementById("gistStatePill");
    if (statePill && !pillBusy && !pillErr) {
      statePill.textContent = (token && id) ? "연결됨" : "미연결";
    }
  }

  async function gistConnect() {
    const tokenInput = document.getElementById("gistToken");
    const idInput = document.getElementById("gistIdInput");
    const typedToken = tokenInput ? tokenInput.value.trim() : "";
    const typedId = idInput ? idInput.value.trim() : "";
    const token = typedToken || lsGet(K.gistToken, "");
    if (!token) { setGistStatus("err", "PAT 토큰을 입력하세요. (gist 권한만 필요합니다)"); return; }
    if (gistBusy) return;
    gistBusy = true;
    setGistStatus("busy", "연결 확인 중…");
    try {
      let gist = null;
      let created = false;
      if (typedId) {
        gist = await getGist(typedId, token);
      } else {
        const found = await findGistWithSyncFile(token);
        if (!found) {
          gist = await createSyncGist(token);
          created = true;
        } else {
          if (!found.id) throw new Error("NO_GIST_ID");
          // GET /gists 목록 응답은 각 파일의 content 를 빼고 준다.
          // 목록 객체를 그대로 읽으면 내용이 없는 것처럼 보여 빈 데이터로 덮어쓰게 되므로,
          // 반드시 단건 조회(GET /gists/{id})로 실제 파일 내용을 받아온다.
          gist = await getGist(found.id, token);
        }
      }
      const id = (gist && gist.id) ? gist.id : typedId;
      if (!id) throw new Error("NO_GIST_ID");
      suppressLocalTouch += 1;
      try {
        lsSet(K.gistToken, token);
        lsSet(K.gistId, id);
      } finally {
        suppressLocalTouch -= 1;
      }
      if (tokenInput) tokenInput.value = "";
      if (idInput) idInput.value = id;

      if (created) {
        setLastSync(new Date().toISOString());
        setGistStatus("ok", "새 비공개 Gist를 만들고 현재 v5 기록을 올렸습니다.");
      } else {
        const read = await readGistPayload(gist, token);
        const message = await reconcileWithGist(read, id, token);
        setGistStatus("ok", message);
      }
      renderGistUI();
    } catch (err) {
      setGistStatus("err", describeGistError(err));
    } finally {
      gistBusy = false;
    }
  }

  async function gistPull(silent) {
    const token = lsGet(K.gistToken, "");
    const id = lsGet(K.gistId, "");
    if (!token || !id) { if (!silent) setGistStatus("err", "먼저 토큰으로 연결하세요."); return; }
    if (gistBusy) return;
    gistBusy = true;
    if (!silent) setGistStatus("busy", "불러오는 중…");
    try {
      const gist = await getGist(id, token);
      const read = await readGistPayload(gist, token);
      if (read.status !== "ok") {
        setGistStatus("err", "Gist에 동기화 파일이 없습니다. '지금 저장'을 누르면 새로 만듭니다.");
        return;
      }
      const payload = read.payload;
      const localCount = trackedDataKeys().length;
      const remoteCount = payloadKeyCount(payload);
      if (remoteCount === 0 && localCount > 0) {
        if (silent) return;
        const ok = window.confirm(
          "Gist에 저장된 기록이 0개입니다. 지금 불러오면 이 기기의 " + localCount + "개 기록이 모두 지워집니다.\n\n계속 불러올까요?"
        );
        if (!ok) {
          setGistStatus("ok", "불러오기를 취소했습니다. 이 기기 기록 " + localCount + "개는 그대로입니다.");
          return;
        }
      }
      const n = applyRemotePayload(payload);
      renderAll();
      setLastSync(payload.syncedAt || new Date().toISOString());
      setGistStatus("ok", "Gist에서 " + n + "개 항목을 불러왔습니다.");
    } catch (err) {
      setGistStatus("err", describeGistError(err));
    } finally {
      gistBusy = false;
    }
  }

  async function gistPush(background) {
    const token = lsGet(K.gistToken, "");
    const id = lsGet(K.gistId, "");
    if (!token || !id) { if (!background) setGistStatus("err", "먼저 토큰으로 연결하세요."); return; }
    if (gistBusy) { gistPushQueued = true; return; }
    const localCount = trackedDataKeys().length;
    // 자동 저장은 이 기기 기록이 0개일 때 기존 Gist를 절대 덮어쓰지 않는다.
    if (background && localCount === 0) {
      setGistStatus("warn", "이 기기 기록이 0개라 자동 저장을 건너뛰었습니다. (Gist 기록 보호)");
      return;
    }
    gistBusy = true;
    if (!background) setGistStatus("busy", "저장 중…");
    try {
      if (localCount === 0) {
        // 수동 '지금 저장': 원격 상태를 먼저 확인하고, 원격에 기록이 있으면 확인 후에만 0개로 덮어쓴다.
        setGistStatus("busy", "Gist 상태 확인 중…");
        const gist = await getGist(id, token);
        const read = await readGistPayload(gist, token);
        const remoteCount = read.status === "ok" ? payloadKeyCount(read.payload) : 0;
        if (remoteCount > 0) {
          const ok = window.confirm(
            "이 기기 기록이 0개입니다. Gist에 저장된 기존 " + remoteCount + "개 기록도 모두 비울까요?\n\n" +
            "확인을 누르면 Gist 기록이 0개로 비워지고, 취소하면 아무것도 바꾸지 않습니다."
          );
          if (!ok) {
            setGistStatus("ok", "저장을 취소했습니다. Gist에는 기존 " + remoteCount + "개 기록이 그대로 있습니다.");
            return;
          }
        }
        setGistStatus("busy", "저장 중…");
      }
      await patchSyncGist(id, token);
      setLastSync(new Date().toISOString());
      setGistStatus("ok", background ? "자동 저장 완료" : "Gist에 저장했습니다.");
    } catch (err) {
      setGistStatus("err", describeGistError(err));
    } finally {
      gistBusy = false;
      if (gistPushQueued) {
        gistPushQueued = false;
        scheduleGistPush();
      }
    }
  }

  function scheduleGistPush() {
    if (!lsGet(K.gistToken, "") || !lsGet(K.gistId, "")) return;
    if (gistPushTimer) clearTimeout(gistPushTimer);
    gistPushTimer = setTimeout(() => {
      gistPushTimer = null;
      gistPush(true);
    }, 1500);
  }

  function gistDisconnect() {
    if (!lsGet(K.gistToken, "") && !lsGet(K.gistId, "")) {
      setGistStatus("err", "이미 연결되어 있지 않습니다.");
      return;
    }
    const ok = window.confirm("이 브라우저에서만 연결을 해제합니다.\n토큰과 Gist ID를 지우고 자동 동기화를 멈춥니다.\nGist에 저장된 기록은 그대로 남습니다.\n\n계속할까요?");
    if (!ok) return;
    if (gistPushTimer) { clearTimeout(gistPushTimer); gistPushTimer = null; }
    suppressLocalTouch += 1;
    try {
      lsSet(K.gistToken, "");
      lsSet(K.gistId, "");
      lsSet(K.gistLastSync, "");
    } finally {
      suppressLocalTouch -= 1;
    }
    const tokenInput = document.getElementById("gistToken");
    const idInput = document.getElementById("gistIdInput");
    if (tokenInput) tokenInput.value = "";
    if (idInput) idInput.value = "";
    setGistStatus("idle", "연결을 해제했습니다. 학습 기록은 이 기기에 그대로 있습니다.");
    renderGistUI();
  }

  async function gistAutoSync() {
    renderGistUI();
    const token = lsGet(K.gistToken, "");
    if (!token) return;
    let id = lsGet(K.gistId, "");
    if (!id) {
      try {
        const found = await findGistWithSyncFile(token);
        if (found && found.id) {
          suppressLocalTouch += 1;
          try { lsSet(K.gistId, found.id); } finally { suppressLocalTouch -= 1; }
          id = found.id;
        }
      } catch (err) {
        setGistStatus("err", describeGistError(err));
        return;
      }
      if (!id) {
        setGistStatus("idle", "Gist ID가 없습니다. '연결 및 동기화'를 눌러 주세요.");
        return;
      }
    }
    setGistStatus("busy", "Gist 확인 중…");
    try {
      const gist = await getGist(id, token);
      const read = await readGistPayload(gist, token);
      const message = await reconcileWithGist(read, id, token);
      setGistStatus("ok", message);
    } catch (err) {
      setGistStatus("err", describeGistError(err));
    }
    renderGistUI();
  }

  function initGistSync() {
    const connectBtn = document.getElementById("gistConnect");
    if (connectBtn) connectBtn.addEventListener("click", gistConnect);
    const pullBtn = document.getElementById("gistPull");
    if (pullBtn) pullBtn.addEventListener("click", () => gistPull(false));
    const pushBtn = document.getElementById("gistPush");
    if (pushBtn) pushBtn.addEventListener("click", () => gistPush(false));
    const disBtn = document.getElementById("gistDisconnect");
    if (disBtn) disBtn.addEventListener("click", gistDisconnect);

    const pill = document.getElementById("syncPill");
    if (pill) pill.addEventListener("click", () => {
      goTab("sync");
      const card = document.getElementById("gistSyncCard");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    const tokenInput = document.getElementById("gistToken");
    if (tokenInput) tokenInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); gistConnect(); }
    });
    renderGistUI();
    if (lsGet(K.gistToken, "")) gistAutoSync();
    let lastFocusSync = Date.now();
    function maybeSyncOnReturn() {
      if (document.hidden) return;
      if (!lsGet(K.gistToken, "") || gistBusy || gistPushTimer) return;
      const now = Date.now();
      if (now - lastFocusSync < 3000) return;
      lastFocusSync = now;
      gistAutoSync();
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && gistPushTimer) {
        clearTimeout(gistPushTimer);
        gistPushTimer = null;
        gistPush(true);
      } else {
        maybeSyncOnReturn();
      }
    });
    window.addEventListener("focus", maybeSyncOnReturn);
  }

  /* ───── 백업 가져오기 · v4 호환(23.2) ───── */
  function changedQuestionIds() {
    const set = new Set();
    D.migration.changedCombos.forEach((id) => {
      if (/^C\d\d$/.test(id)) ["01", "02", "03", "04"].forEach((n) => set.add(`${id}-${n}`));
      else if (/^RP\d\d$/.test(id)) ["11", "12", "13"].forEach((n) => set.add(`${id}-${n}`));
      else set.add(id);
    });
    return set;
  }

  function v4ToV5Migration(obj) {
    const changedQ = changedQuestionIds();
    const discarded = new Set(D.migration.discardedQuestions);
    const changedTasks = new Set(D.migration.changedTasks);
    const changedTopics = new Set(D.migration.changedTopics);
    const changedNotes = new Set(D.migration.changedNotes);
    const changedVideos = new Set(["V11"]);
    const archived = {};
    let applied = 0;
    let held = 0;
    const put = (k, v) => { lsSet(k, v); applied += 1; };
    const hold = (k, v) => { archived[k] = v; held += 1; };

    Object.keys(obj).forEach((k) => {
      const v = obj[k];
      if (typeof v !== "string") return;
      let m;
      if (k === "opic_free_memo") { put(K.freeMemo, v); return; }
      if ((m = k.match(/^opic_task_done_(.+)$/))) {
        if (changedTasks.has(m[1])) { if (v === "1") lsSet(K.priorDone(m[1]), "1"); hold(k, v); }
        else put(K.taskDone(m[1]), v);
        return;
      }
      if ((m = k.match(/^opic_task_min_(.+)$/))) { put(K.taskMin(m[1]), v); return; }
      if ((m = k.match(/^opic_task_memo_(.+)$/))) {
        if (changedTasks.has(m[1])) hold(k, v); else put(K.taskMemo(m[1]), v);
        return;
      }
      if (k === "opic_opt_1225_min") { put(K.opt1225, v); return; }
      if ((m = k.match(/^opic_survey_done_(.+)$/)) || (m = k.match(/^opic_survey_memo_(.+)$/))) {
        if (changedTopics.has(m[1])) hold(k, v); else put(k.replace(/^opic_/, PREFIX), v);
        return;
      }
      if ((m = k.match(/^opic_(q_done|q_status|q_memo|q_err|q_attempt|q_an|q_sec|q_weak)_(.+)$/))) {
        const qid = m[2];
        if (!QMAP.has(qid) || changedQ.has(qid) || discarded.has(qid)) {
          if (QMAP.has(qid) && v && v !== "0") lsSet(K.priorQ(qid), "1");
          hold(k, v);
        } else {
          put(k.replace(/^opic_/, PREFIX), v);
        }
        return;
      }
      if ((m = k.match(/^opic_v_done_(.+)$/))) {
        if (changedVideos.has(m[1])) hold(k, v); else put(k.replace(/^opic_/, PREFIX), v);
        return;
      }
      if ((m = k.match(/^opic_note_(.+)$/))) {
        if (changedNotes.has(m[1])) hold(k, v); else put(K.note(m[1]), v);
        return;
      }
      if (/^opic_mock_(real|an|run)_/.test(k)) { hold(k, v); return; }
      if (k.indexOf("opic_") === 0) { put(PREFIX + k.slice(5), v); return; }
    });
    return { archived, applied, held };
  }

  function importBackup(obj) {
    if (!obj || typeof obj !== "object") return { ok: false, message: "⚠️ 올바른 JSON 백업 파일이 아닙니다." };
    const keys = Object.keys(obj);
    const v5keys = keys.filter((k) => k.indexOf(PREFIX) === 0);
    if (v5keys.length || (keys.length === 1 && keys[0] === K.freeMemo)) {
      const tracked = keys.filter(isSyncableKey);
      tracked.forEach((k) => { if (typeof obj[k] === "string") lsSet(k, obj[k]); });
      const legacyImported = MEMO_LEGACY_KEYS.some((k) => typeof obj[k] === "string" && obj[k].trim());
      if (legacyImported && obj[K.memoMigrated] !== "1") lsSet(K.memoMigrated, "");
      populateTopicSelect();
      return { ok: true, message: `✅ v5 백업 ${tracked.length}개 항목을 불러왔습니다.` };
    }
    const v4keys = keys.filter((k) => k.indexOf("opic_") === 0);
    if (!v4keys.length) return { ok: false, message: "⚠️ 이 앱의 백업 파일이 아닙니다(opic_ 또는 opic_v5_ 키가 없음)." };
    const res = v4ToV5Migration(obj);
    if (typeof obj.opic_free_memo === "string" && obj.opic_free_memo.trim()) lsSet(K.memoMigrated, "");
    const merged = Object.assign({}, lsJSON(K.archivedV4, {}), res.archived);
    lsSetJSON(K.archivedV4, merged);
    lsSetJSON(K.migrationInfo, { at: new Date().toISOString(), applied: res.applied, held: res.held });
    return { ok: true, message: `✅ v4 백업을 확인했습니다. 같은 내용 ${res.applied}개 항목을 이어받고, 의미가 바뀐 ${res.held}개 항목은 archivedV4에 보존했습니다. 변경된 주제·문항·과제의 완료 상태는 새 기록으로 승계하지 않았습니다.` };
  }

  /* ───── 메모 카드 보드 초기화 · 저장 · 초기화 ───── */
  function setupStaticHandlers() {
    document.getElementById("btnStartGuide").addEventListener("click", () => {
      document.getElementById("guideBox").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("btnStartToday").addEventListener("click", () => {
      if (dates.includes(today)) {
        selectedDate = today;
        sessionStorage.setItem("opic_v5_ui_date", selectedDate);
        renderCalendar();
        renderDay();
      }
      goTab("schedule");
      document.getElementById("dayDetail").scrollIntoView({ behavior: "auto", block: "start" });
    });

    document.getElementById("fabSchedule").addEventListener("click", () => {
      goTab("schedule");
      document.getElementById("todayCard").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.getElementById("surveyGroupFilter").addEventListener("change", renderSurvey);
    const vidCat = document.getElementById("vidCatFilter");
    if (vidCat) vidCat.addEventListener("change", renderVideoLibrary);
    const vidUw = document.getElementById("vidUnwatchedOnly");
    if (vidUw) vidUw.addEventListener("change", renderVideoLibrary);
    document.getElementById("qTopicFilter").addEventListener("change", () => { quickMode = ""; qShown = 24; renderQuestions(); });
    document.getElementById("qTypeFilter").addEventListener("change", () => { quickMode = ""; qShown = 24; renderQuestions(); });
    document.getElementById("qSrcFilter").addEventListener("change", () => { quickMode = ""; qShown = 24; renderQuestions(); });
    document.getElementById("qStatusFilter").addEventListener("change", () => { quickMode = ""; showDeletedQ = false; qShown = 24; renderQuestions(); });
    document.getElementById("qSearch").addEventListener("input", () => { quickMode = ""; qShown = 24; renderQuestions(); });
    document.getElementById("btnMoreQ").addEventListener("click", () => { qShown += 24; renderQuestions(); });
    document.getElementById("btnRandomQ").addEventListener("click", () => {
      const pool = poolQuestions();
      const idx = Math.floor(Math.random() * pool.length);
      randomQId = pool.length ? pool[idx].id : null;
      renderQuestions();
      document.getElementById("randomQBox").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    document.getElementById("btnShowDeletedQ").addEventListener("click", () => {
      showDeletedQ = !showDeletedQ;
      deleteConfirmBuiltInId = null;
      openBuiltInEditId = null;
      qShown = 24;
      renderQuestions();
      document.getElementById("qList").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("btnToggleAddQ").addEventListener("click", () => {
      const box = document.getElementById("customQFormBox");
      if (box && box.style.display === "block" && !editingCustomQId) closeCustomQForm();
      else openCustomQForm(null);
    });
    const toggleAllQMemoBtn = document.getElementById("btnToggleAllQMemos");
    if (toggleAllQMemoBtn) toggleAllQMemoBtn.addEventListener("click", toggleAllQMemos);
    document.getElementById("btnCancelCustomQ").addEventListener("click", closeCustomQForm);
    document.getElementById("btnCancelCustomQTop").addEventListener("click", closeCustomQForm);
    document.getElementById("btnSaveCustomQ").addEventListener("click", saveCustomQForm);
    const ctInitBox = document.getElementById("customTopicBox");
    if (ctInitBox) ctInitBox.hidden = true;
    resetCustomTopicForm();
    const ctToggleBtn = document.getElementById("btnToggleCustomTopics");
    if (ctToggleBtn) ctToggleBtn.addEventListener("click", () => {
      const box = document.getElementById("customTopicBox");
      if (!box) return;
      if (!box.hidden) closeCustomTopicBox();
      else openCustomTopicBox();
    });
    document.getElementById("btnCloseCustomTopics").addEventListener("click", closeCustomTopicBox);
    document.getElementById("btnCancelCustomTopic").addEventListener("click", resetCustomTopicForm);
    document.getElementById("btnSaveCustomTopic").addEventListener("click", saveCustomTopicForm);
    document.querySelectorAll("[data-quick]").forEach((b) => b.addEventListener("click", () => {
      const v = b.dataset.quick;
      quickMode = v === "today" ? "today" : "";
      showDeletedQ = false;
      document.getElementById("qTopicFilter").value = "ALL";
      document.getElementById("qTypeFilter").value = "ALL";
      document.getElementById("qSrcFilter").value = v === "role" ? "RP" : v === "surprise" ? "U" : "ALL";
      document.getElementById("qStatusFilter").value = v === "weak" ? "미숙" : "ALL";
      document.getElementById("qSearch").value = "";
      qShown = 24;
      renderQuestions();
    }));
    document.getElementById("seqClose").addEventListener("click", () => {
      document.getElementById("seqCard").style.display = "none";
      seq = null;
    });

    document.getElementById("mockListen").addEventListener("click", (e) => {
      if (!mock) return;
      const set = MOCKMAP[mock.mid];
      const q = set.questions[mock.idx];
      if (mock.listens >= 2) return;
      const ok = speakEnglish(q.q, null);
      if (!ok) { e.target.textContent = "음성 미지원 · 텍스트로 진행"; e.target.disabled = true; return; }
      mock.listens += 1;
      e.target.textContent = `🔊 듣기 (${mock.listens}/2)`;
      if (mock.listens >= 2) e.target.disabled = true;
    });
    document.getElementById("mockNext").addEventListener("click", nextMock);
    document.getElementById("mockFinish").addEventListener("click", () => finishMock(false));
    document.getElementById("mockRunQuit").addEventListener("click", () => {
      if (mockTicker) { clearInterval(mockTicker); mockTicker = null; }
      mock = null;
      document.getElementById("mockRunnerCard").style.display = "none";
    });

    document.getElementById("timerToggle").addEventListener("click", () => {
      if (timerRunning) {
        clearInterval(timerHandle);
        timerRunning = false;
      } else {
        timerRunning = true;
        timerHandle = setInterval(() => {
          if (timerSec > 0) { timerSec -= 1; renderTimer(); }
          else { clearInterval(timerHandle); timerRunning = false; renderTimer(); }
        }, 1000);
      }
      renderTimer();
    });
    document.getElementById("timerReset40").addEventListener("click", () => {
      clearInterval(timerHandle); timerRunning = false; timerSec = 40 * 60; renderTimer();
    });
    document.getElementById("timerReset25").addEventListener("click", () => {
      clearInterval(timerHandle); timerRunning = false; timerSec = 25 * 60; renderTimer();
    });

    ["EX01", "EX02"].forEach((exId) => {
      document.getElementById(`diff_${exId}`).addEventListener("change", () => {
        const cur = lsJSON(K.exam(exId), {});
        cur.difficulty = document.getElementById(`diff_${exId}`).value;
        cur.result = document.getElementById(`res_${exId}`).value;
        cur.memo = document.getElementById(`memo_${exId}`).value;
        lsSetJSON(K.exam(exId), cur);
      });
    });

    document.getElementById("btnExport").addEventListener("click", () => {
      const dump = { __meta: `opic-al-v5 / curriculum v5 / ${new Date().toISOString()}` };
      trackedDataKeys().forEach((k) => { dump[k] = localStorage.getItem(k); });
      const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `opic-al-v5-backup-${today}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      document.getElementById("backupMsg").textContent = `내려받기 완료 · ${Object.keys(dump).length - 1}개 항목`;
    });

    document.getElementById("fileImport").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        let obj = null;
        try { obj = JSON.parse(reader.result); } catch (_) { obj = null; }
        if (obj && obj.keys && typeof obj.keys === "object") obj = obj.keys;
        const res = importBackup(obj);
        document.getElementById("backupMsg").textContent = res.message;
        e.target.value = "";
        renderAll();
      };
      reader.readAsText(file);
    });

    const resetBox = document.getElementById("resetConfirmBox");
    document.getElementById("btnResetAsk").addEventListener("click", () => { resetBox.style.display = "block"; });
    document.getElementById("btnResetCancel").addEventListener("click", () => { resetBox.style.display = "none"; });
    document.getElementById("btnResetConfirm").addEventListener("click", async () => {
      const token = lsGet(K.gistToken, "");
      const gistId = lsGet(K.gistId, "");
      const connected = !!(token && gistId);
      let clearRemote = false;
      if (connected) {
        clearRemote = window.confirm(
          "이 기기의 기록을 모두 초기화합니다.\n\n" +
          "연결된 Gist에도 저장된 기록이 있습니다.\n" +
          "Gist에 있는 기록도 함께 0개로 비울까요?\n\n" +
          "[확인] 이 기기 + Gist 모두 비움 · [취소] 이 기기만 비우고 Gist 기록은 그대로 둠(연결 해제)"
        );
      }
      if (gistPushTimer) { clearTimeout(gistPushTimer); gistPushTimer = null; }
      gistPushQueued = false;
      let remoteMsg = "";
      if (connected && clearRemote) {
        try {
          const nowIso = new Date().toISOString();
          await persistGistPayload(token, gistId, {
            app: "opic-al-v5",
            file: GIST_FILE,
            syncedAt: nowIso,
            lastLocalUpdate: nowIso,
            keyCount: 0,
            data: {}
          });
          remoteMsg = "Gist 기록도 0개로 비웠습니다.";
        } catch (err) {
          remoteMsg = "Gist 비우기에 실패했습니다: " + describeGistError(err) + " Gist 기록은 그대로 남아 있습니다.";
        }
      } else if (connected) {
        remoteMsg = "Gist 기록은 그대로 남아 있습니다. 다시 불러오려면 토큰으로 연결하세요.";
      }
      const keys = allTrackedKeys();
      keys.forEach((k) => { try { localStorage.removeItem(k); } catch (_) {} });
      resetBox.style.display = "none";
      document.getElementById("backupMsg").textContent = `${keys.length}개 항목을 초기화했습니다. archivedV4를 포함해 되돌릴 수 없습니다.` + (remoteMsg ? " " + remoteMsg : "");
      setGistStatus("idle", remoteMsg || "초기화했습니다.");
      renderGistUI();
      renderAll();
    });
  }

  function setupTabsScroll() {
    const el = document.querySelector(".tabs");
    if (!el) return;
    let down = false, dragged = false, startX = 0, startScroll = 0;
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      down = true; dragged = false; startX = e.clientX; startScroll = el.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) dragged = true;
      if (dragged) el.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", () => { down = false; });
    el.addEventListener("click", (e) => {
      if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
    }, true);
    el.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
  }

  let qmemoResizeTimer = null;
  function handleWindowResize() {
    if (qmemoResizeTimer) clearTimeout(qmemoResizeTimer);
    qmemoResizeTimer = setTimeout(() => {
      qmemoResizeTimer = null;
      const panel = document.getElementById(`panel_${activeTab}`);
      autoResizeAllMemos(panel || document);
      autoResizeMemoEditInputs(panel || document);
      if (activeTab === "memo" && memoView === "grid" && measureMemoOverflow()) renderMemoBoard();
    }, 120);
  }
  if (typeof window !== "undefined" && window && typeof window.addEventListener === "function") {
    window.addEventListener("resize", handleWindowResize);
  }

  document.addEventListener("click", clickHandler);
  document.addEventListener("change", changeHandler);
  document.addEventListener("input", inputHandler);

  setupStaticHandlers();
  setupTabsScroll();
  initMemoBoard();
  initGistSync();
  buildQuestionFilters();
  applyTab();
  renderAll();
})();
