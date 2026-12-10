(() => {
  const STORAGE_KEY = "utcc_mkt_calc_exam_v1";
  const THAI_LETTERS = ["ก", "ข", "ค", "ง", "จ"];

  const EXAM_SETS = {
    set1: {
      id: "set1",
      shortTitle: "ชุดที่ 1",
      title: "ชุดที่ 1 : ระดับพื้นฐาน (ง่าย)",
      subtitle: "ชุดที่ 1 : พื้นฐานการเลือกสูตรและคำนวณ (30 ข้อ · 5 ตัวเลือก)",
      desc: "แทนสูตรตรงไปตรงมา",
      questions: window.QUESTIONS_SET1 || []
    },
    set2: {
      id: "set2",
      shortTitle: "ชุดที่ 2",
      title: "ชุดที่ 2 : ระดับกลาง (ประยุกต์)",
      subtitle: "ชุดที่ 2 : ประยุกต์คำนวณ 2–3 ขั้นตอน (30 ข้อ · 5 ตัวเลือก)",
      desc: "คำนวณ 2–3 ขั้นตอน",
      questions: window.QUESTIONS_SET2 || []
    },
    set3: {
      id: "set3",
      shortTitle: "ชุดที่ 3",
      title: "ชุดที่ 3 : ระดับยาก (กรณีศึกษา)",
      subtitle: "ชุดที่ 3 : กรณีศึกษา ย้อนหาตัวแปร และวิเคราะห์เชิงลึก (30 ข้อ · 5 ตัวเลือก)",
      desc: "ย้อนหาตัวแปรเชิงลึก",
      questions: window.QUESTIONS_SET3 || []
    },
    set4: {
      id: "set4",
      shortTitle: "ชุดที่ 4",
      title: "ชุดที่ 4 : วัดระดับก่อนเข้าห้องสอบ (90 ข้อ)",
      subtitle: "ชุดที่ 4 : วัดความเข้าใจก่อนเข้าห้องสอบ บทที่ 7–12 · สัดส่วน 45% ควิซกระชับ · 40% ปลายภาค ป.ตรี · 15% กรณีศึกษา (90 ข้อ · 5 ตัวเลือก)",
      desc: "บท 7–12 ผสม 45/40/15",
      questions: window.QUESTIONS_SET4 || []
    },
    set5: {
      id: "set5",
      shortTitle: "ชุดที่ 5",
      title: "ชุดที่ 5 : ระดับยากและตัวลวงเชิงลึก (90 ข้อ)",
      subtitle: "ชุดที่ 5 : ระดับยากซับซ้อนและตัวลวงใกล้เคียง บทที่ 7–12 · สัดส่วน 30% ประยุกต์เข้มข้น · 37% ปลายภาคเชิงลึก · 33% กรณีศึกษา (90 ข้อ · 5 ตัวเลือก)",
      desc: "บท 7–12 ผสม 30/37/33",
      questions: window.QUESTIONS_SET5 || []
    }
  };

  // Formula Bank displayed above the question card
  const FORMULAS = [
    {
      cat: "ch9_demand",
      tag: "บทที่ 9",
      name: "การประมาณการอุปสงค์ (Demand Estimation)",
      expr: "อุปสงค์องค์กร = (จำนวนลูกค้า × ซื้อเฉลี่ย/คน/ปี) × ส่วนแบ่งตลาด (%)",
      note: "คำนวณอุปสงค์ตลาดรวมก่อน แล้วคูณด้วย % ส่วนแบ่งการตลาดที่คาดการณ์"
    },
    {
      cat: "ch9_demand",
      tag: "บทที่ 9",
      name: "ความยืดหยุ่นของอุปสงค์ต่อราคา (Ed)",
      expr: "Ed = %ΔQ ÷ %ΔP = [(Q₂−Q₁)÷Q₁×100] ÷ [(P₂−P₁)÷P₁×100]",
      note: "|Ed| > 1 ยืดหยุ่น (ลดราคา→รายรับเพิ่ม) · |Ed| < 1 ไม่ยืดหยุ่น (ขึ้นราคา→รายรับเพิ่ม) · TR = P × Q"
    },
    {
      cat: "ch9_demand",
      tag: "บทที่ 9",
      name: "ความยืดหยุ่นของอุปสงค์ไขว้ (Exy)",
      expr: "Exy = %ΔQx ÷ %ΔPy",
      note: "Exy > 0 (+) สินค้าทดแทนกัน (Substitutes) · Exy < 0 (−) สินค้าใช้ร่วมกัน (Complements)"
    },
    {
      cat: "ch9_cost_bep",
      tag: "บทที่ 9",
      name: "ต้นทุนรวมและต้นทุนเฉลี่ยต่อหน่วย (TC, ATC)",
      expr: "TC = FC + (AVC × Q)   |   ATC = (FC ÷ Q) + AVC",
      note: "FC = ต้นทุนคงที่รวม · AVC = ต้นทุนผันแปรต่อหน่วย · AFC = FC ÷ Q"
    },
    {
      cat: "ch9_cost_bep",
      tag: "บทที่ 9",
      name: "จุดคุ้มทุน (Break-Even Point: BEP)",
      expr: "Q(BEP) = FC ÷ (P − AVC)   |   ยอดขายคุ้มทุน (บาท) = Q(BEP) × P",
      note: "กำไรส่วนเกินต่อหน่วย (CM) = P − AVC · กำไรสุทธิ = (P − AVC) × Q − FC"
    },
    {
      cat: "ch9_cost_bep",
      tag: "บทที่ 9",
      name: "ยอดขายเพื่อให้ได้กำไรตามเป้าหมาย (Target Profit)",
      expr: "Q(Target) = (FC + กำไรเป้าหมาย) ÷ (P − AVC)",
      note: "ประยุกต์ย้อนหา P, FC หรือ Q ที่ทำให้กำไรเท่าเดิมได้จากสมการเดียวกัน"
    },
    {
      cat: "ch9_pricing",
      tag: "บทที่ 9",
      name: "การตั้งราคาส่วนบวกเพิ่ม (Markup Pricing)",
      expr: "จากต้นทุน: P = ATC × (1 + %Markup)  |  จากราคาขาย: P = ATC ÷ (1 − %Markup)",
      note: "ระวังความต่างระหว่าง Markup on Cost กับ Markup on Price (ฐานหารต่างกัน)"
    },
    {
      cat: "ch9_pricing",
      tag: "บทที่ 9",
      name: "การกำหนดต้นทุนเป้าหมาย (Target Costing)",
      expr: "ราคาถอยหลังแต่ละขั้น = ราคาขั้นถัดไป × (1 − %Margin คนกลาง)",
      note: "คิดย้อนกลับจากราคาขายปลีก → หัก Margin ผู้ค้าปลีก → หัก Margin ผู้ค้าส่ง → หักกำไรผู้ผลิต"
    },
    {
      cat: "ch12_variance",
      tag: "บทที่ 12",
      name: "ความแปรปรวนของยอดขาย (Sales Variance)",
      expr: "ผลจากราคา = (Pแผน − Pจริง) × Qจริง  |  ผลจากปริมาณ = (Qแผน − Qจริง) × Pแผน",
      note: "ยอดขายต่ำกว่าแผนรวม = ผลจากราคา + ผลจากปริมาณ (ค่าติดลบหมายถึงยอดขายสูงกว่าแผน)"
    },
    {
      cat: "ch12_variance",
      tag: "บทที่ 12",
      name: "กำไรส่วนเกินตามช่องทาง & ต้นทุนประสิทธิภาพ",
      expr: "CM/หน่วย = ราคา − วัตถุดิบ − (%GP × ราคา)  |  ต้นทุนสื่อ/หน่วย = งบสื่อ ÷ Qช่องทาง",
      note: "ใช้ควบคุมความสามารถในการทำกำไร (Profitability) และประสิทธิภาพ (Efficiency)"
    },
    {
      cat: "ch12_roi_clv",
      tag: "บทที่ 12",
      name: "NMC, Marketing ROS และ Marketing ROI",
      expr: "NMC = ยอดขาย − ต้นทุนขาย − งบการตลาด  |  ROS = NMC÷ยอดขาย  |  ROI = NMC÷งบตลาด",
      note: "ต้นทุนขายรวมทั้งวัตถุดิบและค่าธรรมเนียมแพลตฟอร์ม (GP) · แปลงเป็น % โดยคูณ 100"
    },
    {
      cat: "ch12_roi_clv",
      tag: "บทที่ 12",
      name: "มูลค่าตลอดชีพของลูกค้า (CLV แบบง่าย)",
      expr: "CLV = (จำนวนซื้อ/ปี × กำไรส่วนเกิน/หน่วย) × จำนวนปีที่เป็นลูกค้า",
      note: "งบประมาณในการหาลูกค้าใหม่ 1 ราย (CAC) ไม่ควรเกินมูลค่า CLV"
    }
  ];

  // App State
  function createDefaultSetState(setId) {
    const qs = EXAM_SETS[setId].questions;
    return {
      chapterFilter: "all",
      flagOnly: false,
      wrongOnly: false,
      shuffleOrder: null,
      currentQId: qs.length ? qs[0].id : 1,
      answers: {},
      flagged: [],
      submitted: false,
      elapsedSeconds: 0
    };
  }

  let state = {
    activeSetId: "set1",
    theme: "dark",
    formulaCollapsed: false,
    formulaCat: "all",
    sets: {
      set1: createDefaultSetState("set1"),
      set2: createDefaultSetState("set2"),
      set3: createDefaultSetState("set3"),
      set4: createDefaultSetState("set4"),
      set5: createDefaultSetState("set5")
    }
  };

  let tempRevealId = null;
  let timerInterval = null;
  let timerRunning = false;

  // DOM References
  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.theme === "light" || saved.theme === "dark") state.theme = saved.theme;
      if (saved.activeSetId && EXAM_SETS[saved.activeSetId]) state.activeSetId = saved.activeSetId;
      if (typeof saved.formulaCollapsed === "boolean") state.formulaCollapsed = saved.formulaCollapsed;
      if (saved.formulaCat) state.formulaCat = saved.formulaCat;
      if (saved.sets) {
        Object.keys(EXAM_SETS).forEach((sid) => {
          const s = saved.sets[sid];
          if (s) {
            state.sets[sid] = {
              ...createDefaultSetState(sid),
              chapterFilter: s.chapterFilter || "all",
              currentQId: s.currentQId || 1,
              answers: s.answers || {},
              flagged: Array.isArray(s.flagged) ? s.flagged : [],
              submitted: Boolean(s.submitted),
              elapsedSeconds: Number(s.elapsedSeconds) || 0
            };
          }
        });
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      const payload = {
        activeSetId: state.activeSetId,
        theme: state.theme,
        formulaCollapsed: state.formulaCollapsed,
        formulaCat: state.formulaCat,
        sets: {}
      };
      Object.keys(EXAM_SETS).forEach((sid) => {
        const s = state.sets[sid];
        payload.sets[sid] = {
          chapterFilter: s.chapterFilter,
          currentQId: s.currentQId,
          answers: s.answers,
          flagged: s.flagged,
          submitted: s.submitted,
          elapsedSeconds: s.elapsedSeconds
        };
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function getActiveSet() {
    return EXAM_SETS[state.activeSetId];
  }

  function getSetState(setId = state.activeSetId) {
    return state.sets[setId];
  }

  function formatTime(totalSec) {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeToggleBtn").textContent = state.theme === "dark" ? "☀️ สว่าง" : "🌙 มืด";
  }

  // Formula Sheet Rendering
  function renderFormulaSheet() {
    const body = $("formulaBody");
    const btn = $("toggleFormulaBtn");
    if (state.formulaCollapsed) {
      body.classList.add("hidden");
      btn.textContent = "▼ แสดงสูตร";
      btn.setAttribute("aria-expanded", "false");
    } else {
      body.classList.remove("hidden");
      btn.textContent = "▲ ซ่อนสูตร";
      btn.setAttribute("aria-expanded", "true");
    }

    document.querySelectorAll(".formula-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.cat === state.formulaCat);
    });

    const filtered = state.formulaCat === "all"
      ? FORMULAS
      : FORMULAS.filter((f) => f.cat === state.formulaCat);

    $("formulaGrid").innerHTML = filtered.map((f) => `
      <div class="formula-item">
        <div class="formula-item-head">
          <span class="formula-name">${f.name}</span>
          <span class="formula-ch-tag">${f.tag}</span>
        </div>
        <div class="formula-expr">${f.expr}</div>
        <div class="formula-note">${f.note}</div>
      </div>
    `).join("");
  }

  // Ordered & Filtered Question List
  function getOrderedQuestions(setId = state.activeSetId) {
    const qs = EXAM_SETS[setId].questions;
    const sState = state.sets[setId];
    if (!sState.shuffleOrder) return qs;
    const map = new Map(qs.map((q) => [q.id, q]));
    return sState.shuffleOrder.map((id) => map.get(id)).filter(Boolean);
  }

  function getFilteredQuestions() {
    const sState = getSetState();
    let list = getOrderedQuestions();
    if (sState.chapterFilter !== "all") {
      list = list.filter((q) => q.chapter === sState.chapterFilter);
    }
    if (sState.flagOnly) {
      list = list.filter((q) => sState.flagged.includes(q.id));
    } else if (sState.wrongOnly && sState.submitted) {
      list = list.filter((q) => sState.answers[q.id] !== q.answer);
    }
    return list;
  }

  // Timer Logic
  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
    renderTimer();
  }

  function startTimer() {
    const sState = getSetState();
    if (sState.submitted || timerRunning) return;
    timerRunning = true;
    timerInterval = setInterval(() => {
      const cur = getSetState();
      if (cur.submitted) {
        stopTimer();
        return;
      }
      cur.elapsedSeconds += 1;
      renderTimer();
      if (cur.elapsedSeconds % 10 === 0) saveState();
    }, 1000);
    renderTimer();
  }

  function renderTimer() {
    const sState = getSetState();
    $("timerDisplay").textContent = formatTime(sState.elapsedSeconds);
    const dot = $("timerDot");
    const toggleBtn = $("timerToggleBtn");
    const resetBtn = $("timerResetBtn");
    dot.classList.remove("running", "done");

    if (sState.submitted) {
      dot.classList.add("done");
      toggleBtn.textContent = "จบสอบ";
      toggleBtn.disabled = true;
      resetBtn.disabled = true;
    } else if (timerRunning) {
      dot.classList.add("running");
      toggleBtn.textContent = "⏸ หยุด";
      toggleBtn.disabled = false;
      resetBtn.disabled = false;
    } else {
      toggleBtn.textContent = "▶ เริ่ม";
      toggleBtn.disabled = false;
      resetBtn.disabled = false;
    }
  }

  // Topbar Set Tabs
  function renderSetTabs() {
    const activeSet = getActiveSet();
    $("activeSetSubtitle").textContent = activeSet.subtitle;

    Object.keys(EXAM_SETS).forEach((sid) => {
      const setObj = EXAM_SETS[sid];
      const sState = state.sets[sid];
      const total = setObj.questions.length;
      const answered = Object.keys(sState.answers).length;
      const tab = document.querySelector(`.set-tab[data-set="${sid}"]`);
      if (tab) tab.classList.toggle("active", sid === state.activeSetId);

      const metaEl = $(`setMeta_${sid}`);
      if (metaEl) {
        if (sState.submitted) {
          const correct = setObj.questions.filter((q) => sState.answers[q.id] === q.answer).length;
          metaEl.textContent = `ส่งแล้ว ${correct}/${total} คะแนน · ${setObj.desc}`;
        } else {
          metaEl.textContent = `${answered}/${total} ข้อ · ${setObj.desc}`;
        }
      }
    });
  }

  // Chapter Filter Options
  function renderChapterOptions() {
    const qs = getActiveSet().questions;
    const sState = getSetState();
    const counts = new Map();
    qs.forEach((q) => {
      if (!counts.has(q.chapter)) {
        counts.set(q.chapter, { label: q.chapterLabel, count: 0 });
      }
      counts.get(q.chapter).count += 1;
    });

    const select = $("chapterFilter");
    select.innerHTML = `<option value="all">ทุกหัวข้อ (${qs.length} ข้อ)</option>`;
    counts.forEach((info, key) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${info.label} (${info.count} ข้อ)`;
      select.appendChild(opt);
    });
    select.value = sState.chapterFilter;
  }

  // Sidebar & Palette
  function renderSidebar() {
    const setObj = getActiveSet();
    const sState = getSetState();
    const total = setObj.questions.length;
    const answered = Object.keys(sState.answers).length;
    const pct = total ? (answered / total) * 100 : 0;

    $("progressText").textContent = `ตอบแล้ว ${answered} / ${total} ข้อ`;
    $("progressFill").style.width = `${pct}%`;
    $("mobileAnsweredCount").textContent = `${answered}/${total}`;
    $("inlineAnsweredCount").textContent = `${answered}/${total}`;
    $("flagCount").textContent = String(sState.flagged.length);
    $("flagFilterBtn").classList.toggle("active", sState.flagOnly);
    $("shuffleBtn").classList.toggle("active", Boolean(sState.shuffleOrder));

    const wrongBtn = $("wrongFilterBtn");
    if (sState.submitted) {
      const wrongCount = setObj.questions.filter((q) => sState.answers[q.id] !== q.answer).length;
      $("wrongCount").textContent = String(wrongCount);
      wrongBtn.classList.remove("hidden");
      wrongBtn.classList.toggle("active", sState.wrongOnly);
      $("submitExamBtn").disabled = true;
      $("submitExamBtn").textContent = "ส่งข้อสอบชุดนี้แล้ว";
    } else {
      wrongBtn.classList.add("hidden");
      $("submitExamBtn").disabled = false;
      $("submitExamBtn").textContent = "ส่งข้อสอบและสรุปผลคะแนน";
    }

    const filtered = getFilteredQuestions();
    const grid = $("questionGrid");
    grid.innerHTML = "";

    if (!filtered.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;font-size:0.82rem;color:var(--text-muted);text-align:center;padding:12px 0;">ไม่มีข้อสอบที่ตรงเงื่อนไข</div>`;
      return;
    }

    filtered.forEach((q) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-dot";
      btn.textContent = String(q.id);
      btn.title = `ข้อที่ ${q.id}: ${q.topic}`;

      const hasAns = sState.answers[q.id] !== undefined;
      if (sState.submitted) {
        if (sState.answers[q.id] === q.answer) btn.classList.add("correct");
        else btn.classList.add("wrong");
      } else if (hasAns) {
        btn.classList.add("answered");
      }

      if (sState.flagged.includes(q.id)) btn.classList.add("flagged");
      if (q.id === sState.currentQId) btn.classList.add("current");

      btn.addEventListener("click", () => {
        sState.currentQId = q.id;
        tempRevealId = null;
        saveState();
        closeDrawer();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      grid.appendChild(btn);
    });
  }

  // Results Summary Panel
  function renderResults() {
    const panel = $("resultsPanel");
    const setObj = getActiveSet();
    const sState = getSetState();

    if (!sState.submitted) {
      panel.classList.add("hidden");
      return;
    }

    panel.classList.remove("hidden");
    const qs = setObj.questions;
    const total = qs.length;
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    const chapterMap = new Map();
    qs.forEach((q) => {
      if (!chapterMap.has(q.chapter)) {
        chapterMap.set(q.chapter, { label: q.chapterLabel, total: 0, correct: 0 });
      }
      const ch = chapterMap.get(q.chapter);
      ch.total += 1;

      const userAns = sState.answers[q.id];
      if (userAns === undefined) {
        blank += 1;
        wrong += 1;
      } else if (userAns === q.answer) {
        correct += 1;
        ch.correct += 1;
      } else {
        wrong += 1;
      }
    });

    const pct = total ? (correct / total) * 100 : 0;
    let tier = "ต้องทบทวนสูตรและการแทนค่า";
    if (pct >= 85) tier = "ระดับเชี่ยวชาญ (Mastery)";
    else if (pct >= 75) tier = "ระดับดีมาก (Distinction)";
    else if (pct >= 65) tier = "ผ่านเกณฑ์มาตรฐาน (Pass)";
    else if (pct >= 50) tier = "ระดับพอใช้ (Fair)";

    $("resultsSetBadge").textContent = `สรุปผลคะแนน · ${setObj.title}`;
    $("scoreHero").textContent = `${correct} / ${total}`;
    $("scorePct").textContent = `${pct.toFixed(1)}%`;
    $("scoreTier").textContent = tier;
    $("statCorrect").textContent = `${correct} ข้อ`;
    $("statWrong").textContent = `${wrong - blank} ข้อ`;
    $("statBlank").textContent = `${blank} ข้อ`;
    $("statTime").textContent = formatTime(sState.elapsedSeconds);

    const bList = $("breakdownList");
    bList.innerHTML = "";
    chapterMap.forEach((info) => {
      const chPct = info.total ? (info.correct / info.total) * 100 : 0;
      const item = document.createElement("div");
      item.className = "breakdown-item";
      item.innerHTML = `
        <div class="breakdown-row">
          <span>${info.label}</span>
          <strong>${info.correct} / ${info.total} (${chPct.toFixed(0)}%)</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${chPct}%"></div></div>
      `;
      bList.appendChild(item);
    });

    $("reviewWrongBtn").classList.toggle("hidden", wrong === 0);
  }

  // Question Card
  function renderQuestion() {
    const setObj = getActiveSet();
    const sState = getSetState();
    const filtered = getFilteredQuestions();

    if (!filtered.length) {
      $("qNumber").textContent = `${setObj.shortTitle} · ไม่พบข้อสอบ`;
      $("qChapterBadge").textContent = "-";
      $("qDiffBadge").textContent = "-";
      $("qTopic").textContent = "ไม่มีข้อสอบในตัวกรองที่เลือก กรุณาล้างตัวกรองเพื่อดูข้อสอบทั้งหมด";
      $("scenarioBox").classList.add("hidden");
      $("qPrompt").textContent = "ไม่พบข้อสอบที่ตรงกับเงื่อนไข";
      $("choicesList").innerHTML = "";
      $("explanationBox").classList.add("hidden");
      $("checkSingleBtn").classList.add("hidden");
      $("prevBtn").disabled = true;
      $("nextBtn").disabled = true;
      $("navPosition").textContent = "0 / 0";
      return;
    }

    let currentIdx = filtered.findIndex((q) => q.id === sState.currentQId);
    if (currentIdx === -1) {
      currentIdx = 0;
      sState.currentQId = filtered[0].id;
    }

    const q = filtered[currentIdx];
    const totalInSet = setObj.questions.length;
    const userAns = sState.answers[q.id];
    const isRevealed = sState.submitted || tempRevealId === q.id;
    const isFlagged = sState.flagged.includes(q.id);

    $("qNumber").textContent = `${setObj.shortTitle} · ข้อที่ ${q.id} / ${totalInSet}`;
    $("qChapterBadge").textContent = q.chapterLabel;

    const diffBadge = $("qDiffBadge");
    diffBadge.textContent = `ระดับ: ${q.difficulty}`;
    diffBadge.className = "pill-badge diff";
    if (state.activeSetId === "set1") diffBadge.classList.add("easy");
    else if (state.activeSetId === "set2") diffBadge.classList.add("mid");

    const flagBtn = $("flagBtn");
    flagBtn.textContent = isFlagged ? "🚩 ปักธงแล้ว" : "🚩 ปักธงทบทวน";
    flagBtn.classList.toggle("active", isFlagged);

    $("qTopic").textContent = `ประเด็นทดสอบ: ${q.topic}`;

    if (q.scenario) {
      $("scenarioBox").classList.remove("hidden");
      $("scenarioText").textContent = q.scenario;
    } else {
      $("scenarioBox").classList.add("hidden");
    }

    $("qPrompt").textContent = q.question;

    // Render 5 choices
    const choicesEl = $("choicesList");
    choicesEl.innerHTML = "";
    q.choices.forEach((choiceText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.disabled = sState.submitted;

      if (isRevealed) {
        if (idx === q.answer) btn.classList.add("correct");
        else if (idx === userAns && userAns !== q.answer) btn.classList.add("wrong");
      } else if (idx === userAns) {
        btn.classList.add("selected");
      }

      btn.innerHTML = `
        <span class="choice-letter">${THAI_LETTERS[idx]}</span>
        <span class="choice-text">${choiceText}</span>
      `;

      btn.addEventListener("click", () => selectChoice(q.id, idx));
      choicesEl.appendChild(btn);
    });

    // Check single button
    const checkBtn = $("checkSingleBtn");
    if (sState.submitted) {
      checkBtn.classList.add("hidden");
    } else {
      checkBtn.classList.remove("hidden");
      checkBtn.textContent = tempRevealId === q.id ? "🙈 ซ่อนเฉลยข้อนี้" : "💡 ตรวจคำตอบข้อนี้";
    }

    // Explanation box
    const expBox = $("explanationBox");
    if (isRevealed) {
      expBox.classList.remove("hidden", "correct", "wrong");
      const isCorrect = userAns === q.answer;
      expBox.classList.add(isCorrect ? "correct" : "wrong");
      const correctLetter = THAI_LETTERS[q.answer];
      if (userAns === undefined) {
        $("explanationHeader").textContent = `ยังไม่ได้เลือกคำตอบ · เฉลยที่ถูกต้องคือ ข้อ ${correctLetter}`;
      } else if (isCorrect) {
        $("explanationHeader").textContent = `✅ ถูกต้อง! คำตอบคือ ข้อ ${correctLetter}`;
      } else {
        $("explanationHeader").textContent = `❌ ยังไม่ถูกต้อง (คุณเลือก ข้อ ${THAI_LETTERS[userAns]} · เฉลยคือ ข้อ ${correctLetter})`;
      }
      $("explanationBody").textContent = q.explanation;
    } else {
      expBox.classList.add("hidden");
    }

    // Nav Footer
    $("prevBtn").disabled = currentIdx === 0;
    $("nextBtn").disabled = currentIdx === filtered.length - 1;
    $("navPosition").textContent = `ลำดับที่ ${currentIdx + 1} จาก ${filtered.length} ข้อที่แสดง`;
  }

  function selectChoice(qId, choiceIdx) {
    const sState = getSetState();
    if (sState.submitted) return;
    sState.answers[qId] = choiceIdx;
    saveState();
    renderSetTabs();
    renderSidebar();
    renderQuestion();
  }

  function toggleFlag() {
    const sState = getSetState();
    const id = sState.currentQId;
    const idx = sState.flagged.indexOf(id);
    if (idx === -1) sState.flagged.push(id);
    else sState.flagged.splice(idx, 1);
    saveState();
    renderSidebar();
    renderQuestion();
  }

  function navigateDelta(delta) {
    const filtered = getFilteredQuestions();
    if (!filtered.length) return;
    const sState = getSetState();
    const curIdx = filtered.findIndex((q) => q.id === sState.currentQId);
    const nextIdx = curIdx + delta;
    if (nextIdx >= 0 && nextIdx < filtered.length) {
      sState.currentQId = filtered[nextIdx].id;
      tempRevealId = null;
      saveState();
      renderSidebar();
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function openDrawer() {
    $("sidebarPanel").classList.add("open");
    $("drawerBackdrop").classList.add("open");
  }

  function closeDrawer() {
    $("sidebarPanel").classList.remove("open");
    $("drawerBackdrop").classList.remove("open");
  }

  function openSubmitModal() {
    const setObj = getActiveSet();
    const sState = getSetState();
    if (sState.submitted) return;
    const total = setObj.questions.length;
    const answered = Object.keys(sState.answers).length;
    $("modalAnswered").textContent = `${answered} ข้อ`;
    $("modalRemaining").textContent = `${total - answered} ข้อ`;
    $("modalFlagged").textContent = `${sState.flagged.length} ข้อ`;
    $("submitModal").classList.remove("hidden");
  }

  function closeSubmitModal() {
    $("submitModal").classList.add("hidden");
  }

  function confirmSubmit() {
    const sState = getSetState();
    sState.submitted = true;
    tempRevealId = null;
    stopTimer();
    closeSubmitModal();
    closeDrawer();
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAll() {
    applyTheme();
    renderTimer();
    renderSetTabs();
    renderFormulaSheet();
    renderChapterOptions();
    renderSidebar();
    renderResults();
    renderQuestion();
  }

  // Event Bindings
  function bindEvents() {
    // Set tabs
    document.querySelectorAll(".set-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const nextSet = tab.dataset.set;
        if (!EXAM_SETS[nextSet] || nextSet === state.activeSetId) return;
        stopTimer();
        state.activeSetId = nextSet;
        tempRevealId = null;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Theme toggle
    $("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Timer controls
    $("timerToggleBtn").addEventListener("click", () => {
      if (timerRunning) stopTimer();
      else startTimer();
    });

    $("timerResetBtn").addEventListener("click", () => {
      const sState = getSetState();
      if (sState.submitted) return;
      if (window.confirm("ต้องการรีเซ็ตเวลาจับเวลาของชุดข้อสอบนี้เป็น 00:00:00 หรือไม่?")) {
        stopTimer();
        sState.elapsedSeconds = 0;
        saveState();
        renderTimer();
      }
    });

    // Formula sheet controls
    $("toggleFormulaBtn").addEventListener("click", () => {
      state.formulaCollapsed = !state.formulaCollapsed;
      saveState();
      renderFormulaSheet();
    });

    document.querySelectorAll(".formula-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.formulaCat = tab.dataset.cat;
        saveState();
        renderFormulaSheet();
      });
    });

    // Filters
    $("chapterFilter").addEventListener("change", (e) => {
      const sState = getSetState();
      sState.chapterFilter = e.target.value;
      tempRevealId = null;
      saveState();
      renderSidebar();
      renderQuestion();
    });

    $("flagFilterBtn").addEventListener("click", () => {
      const sState = getSetState();
      sState.flagOnly = !sState.flagOnly;
      if (sState.flagOnly) sState.wrongOnly = false;
      tempRevealId = null;
      renderSidebar();
      renderQuestion();
    });

    $("wrongFilterBtn").addEventListener("click", () => {
      const sState = getSetState();
      if (!sState.submitted) return;
      sState.wrongOnly = !sState.wrongOnly;
      if (sState.wrongOnly) sState.flagOnly = false;
      tempRevealId = null;
      renderSidebar();
      renderQuestion();
    });

    $("shuffleBtn").addEventListener("click", () => {
      const sState = getSetState();
      if (sState.shuffleOrder) {
        sState.shuffleOrder = null;
      } else {
        const ids = getActiveSet().questions.map((q) => q.id);
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        sState.shuffleOrder = ids;
        sState.currentQId = ids[0];
      }
      tempRevealId = null;
      renderSidebar();
      renderQuestion();
    });

    // Question actions
    $("flagBtn").addEventListener("click", toggleFlag);

    $("checkSingleBtn").addEventListener("click", () => {
      const sState = getSetState();
      if (sState.submitted) return;
      tempRevealId = tempRevealId === sState.currentQId ? null : sState.currentQId;
      renderQuestion();
    });

    $("prevBtn").addEventListener("click", () => navigateDelta(-1));
    $("nextBtn").addEventListener("click", () => navigateDelta(1));

    // Submit & Reset
    $("submitExamBtn").addEventListener("click", openSubmitModal);
    $("cancelSubmitBtn").addEventListener("click", closeSubmitModal);
    $("confirmSubmitBtn").addEventListener("click", confirmSubmit);
    $("submitModal").addEventListener("click", (e) => {
      if (e.target === $("submitModal")) closeSubmitModal();
    });

    $("resetSetBtn").addEventListener("click", () => {
      const setObj = getActiveSet();
      if (window.confirm(`ต้องการล้างคำตอบทั้งหมดของ "${setObj.title}" เพื่อเริ่มทำใหม่หรือไม่?`)) {
        stopTimer();
        state.sets[state.activeSetId] = createDefaultSetState(state.activeSetId);
        tempRevealId = null;
        saveState();
        renderAll();
      }
    });

    // Results actions
    $("reviewAllBtn").addEventListener("click", () => {
      const sState = getSetState();
      sState.chapterFilter = "all";
      sState.flagOnly = false;
      sState.wrongOnly = false;
      sState.currentQId = getActiveSet().questions[0].id;
      renderAll();
      $("questionCard").scrollIntoView({ behavior: "smooth" });
    });

    $("reviewWrongBtn").addEventListener("click", () => {
      const sState = getSetState();
      sState.chapterFilter = "all";
      sState.flagOnly = false;
      sState.wrongOnly = true;
      renderAll();
      $("questionCard").scrollIntoView({ behavior: "smooth" });
    });

    $("printReportBtn").addEventListener("click", () => window.print());

    // Mobile drawer
    $("mobilePaletteBtn").addEventListener("click", openDrawer);
    $("inlinePaletteBtn").addEventListener("click", openDrawer);
    $("drawerCloseBtn").addEventListener("click", closeDrawer);
    $("drawerBackdrop").addEventListener("click", closeDrawer);

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSubmitModal();
        closeDrawer();
        return;
      }
      const tag = (e.target && e.target.tagName) || "";
      if (["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;
      if (!$("submitModal").classList.contains("hidden")) return;

      if (e.key >= "1" && e.key <= "5") {
        const sState = getSetState();
        if (!sState.submitted) {
          selectChoice(sState.currentQId, Number(e.key) - 1);
        }
      } else if (e.key === "ArrowLeft") {
        navigateDelta(-1);
      } else if (e.key === "ArrowRight") {
        navigateDelta(1);
      } else if (e.key === "f" || e.key === "F") {
        toggleFlag();
      }
    });
  }

  // Init
  loadState();
  bindEvents();
  renderAll();
})();
