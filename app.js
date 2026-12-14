(() => {
  "use strict";

  const DB_KEY = "dda_inflation_challenge_db_v1";

  const DEFAULT_DB = {
    language: "en",
    currency: "RM",
    totalYears: 15,
    monthlySalary: 5000,
    salaryGrowthRate: 0,
    inflationRate: 3,
    investmentReturnRate: 4,
    compoundingFrequency: "annual", // "annual" | "monthly"
    animationSpeed: "normal", // "normal" | "fast"
    autoPlayMusic: true,
    investSharePct: 70,
    syncRentWithAccommodation: true,
    expenses: [
      { id: "acc", icon: "🏠", name: "Accommodation", nameZh: "住宿租金", amount: 800 },
      { id: "car", icon: "🚗", name: "Car loan", nameZh: "车贷", amount: 500 },
      { id: "ent", icon: "✨", name: "Entertainment", nameZh: "娱乐", amount: 400 },
      { id: "fam", icon: "💚", name: "Parents & family", nameZh: "父母与家庭", amount: 500 },
      { id: "ins", icon: "🛡️", name: "Insurance", nameZh: "保险", amount: 200 },
      { id: "oth", icon: "🧾", name: "Other fees", nameZh: "其他费用", amount: 300 }
    ],
    everydayItems: [
      { id: "milk", icon: "🥛", name: "MILK", nameZh: "牛奶", price: 6.0, decimals: 2 },
      { id: "kopi", icon: "☕", name: "KOPI", nameZh: "咖啡 Kopi", price: 3.0, decimals: 2 },
      { id: "rent", icon: "🏢", name: "RENT", nameZh: "租金", price: 800, decimals: 0 }
    ],
    smallInvestor: {
      monthly: 150,
      years: 25,
      returnRate: 6
    }
  };

  const I18N = {
    en: {
      appTitle: "Inflation & Wealth Challenge",
      appSubtitle: "See why cash shrinks — and how small, long-term investing compounds",
      settingsBtn: "Settings DB",
      setupTitle: "Start with your salary",
      setupSubtitle: "Enter your monthly income and commitments.",
      horizonLabel: "Horizon:",
      monthlySalary: "Monthly salary",
      monthlyCashLeft: "Monthly cash left after expenses",
      cashLeftNote:
        "For this challenge, the remaining amount is held as cash in Scenario A (0% growth) vs invested with compounding in Scenario B.",
      annualInflation: "Annual inflation assumption",
      illustrativeReturn: "Illustrative investment return",
      challengeYears: "Challenge duration",
      perYearSuffix: "% / year",
      yearsSuffix: "years",
      startChallenge: "Start the challenge",
      learnFirstBtn: "What is inflation & compounding?",
      phaseMorning: "MORNING COMMUTE",
      phaseDay: "DAY SHIFT • MINING",
      phaseEvening: "EVENING HOME",
      everydayPricesRising: "EVERYDAY PRICES RISING",
      homePill: "HOME",
      officePill: "OFFICE",
      goldMiningBadge: "GOLD MINING",
      commuteWorkRepeat: "COMMUTE • WORK • REPEAT",
      stageCaptionStart: "A new day. Your living costs keep rising.",
      stageCaptionMorning: "Commuting from home to the office...",
      stageCaptionDay: "Working & mining gold at the office — earning your surplus!",
      stageCaptionEvening: "Heading home for the night as living costs tick upward.",
      playMusic: "Play background music",
      pauseMusic: "Pause music",
      musicAuto: "Theme Music",
      allocateTitle: "Decide your monthly saving & invest split",
      alloc100: "100% Invest",
      alloc70: "70% Invest / 30% Cash",
      alloc50: "50% / 50%",
      allocSmall: "Start Small (RM 150)",
      monthlySaveLabel: "Save as Cash / month",
      saveCashHint: "0% growth (eroded by inflation)",
      monthlyInvestLabel: "Invest / month",
      planSplitBreakdown: "Cash savings + Invested",
      dbAutoPlayMusicLabel: "Auto-play theme background music",
      salaryPerMonth: "Salary / month",
      staysUnchanged: "Stays unchanged",
      growsWithIncrement: "Growing annually",
      expensesPerMonth: "Expenses / month",
      risingWithPrices: "Rising with prices",
      cashLeftPerMonth: "Cash left / month",
      nominalAmount: "Nominal amount",
      surplusSqueezed: "Expenses exceed salary!",
      accumulatedSoFar: "Cash vs Invested",
      compoundBonusZero: "+RM 0 compound growth",
      tapHintStart: "Your journey starts here. Tap once to work for one year.",
      tapHintContinue: "Keep going! Tap to commute, work, and watch prices & compounding.",
      tapHintDone: "Simulation complete! View your full inflation & compounding report.",
      autoPlay: "Auto-play years",
      stopAutoPlay: "Pause auto-play",
      skipResults: "Jump to final results",
      startOver: "Start over",
      replaySim: "Replay simulation",
      editAssumptions: "Adjust numbers",
      everydayBasketTitle: "Everyday prices: Year 0 vs Final Year",
      holdCashLabel: "HOLD CASH",
      investLabel: "YOUR SAVE & INVEST PLAN",
      buyingPowerToday: "Buying power in today's money",
      purchasingPowerLost: "Purchasing power eroded by inflation",
      compoundInterestEarned: "Compound interest earned",
      realAdvantageVsCash: "Real buying power advantage vs cash",
      compoundingEyebrow: "THE POWER OF COMPOUNDING INTEREST",
      compoundingTitle: "Principal vs Compound Growth Over Time",
      legendInvNominal: "Invested (Nominal)",
      legendInvReal: "Invested (Real Power)",
      legendCashNominal: "Cash (Nominal)",
      legendCashReal: "Cash (Real Power)",
      chartHint: "Hover or tap any year on the chart to inspect cash vs compounding growth.",
      eduInflationPill: "FINANCIAL LITERACY 101",
      whatIsInflationTitle: "What is Inflation? (And why idle cash shrinks)",
      whatIsInflationLead:
        "Inflation means prices rise steadily over time. The note in your wallet keeps the same number printed on it, but each year it buys fewer groceries, fewer cups of Kopi, and less rent.",
      tmPrompt: "Slide through time to watch 100 units lose buying power:",
      tmNominalBill: "Face value in your wallet",
      tmNumberSame: "The number never changes",
      tmRealBill: "Actual buying power left",
      tmKopiLabel: "Cups of Kopi it can buy",
      eduSmallPill: "START WITH LITTLE MONEY • STAY LONG TERM",
      smallInvestorTitle: "You don't need big money to invest — you need time",
      smallInvestorLead:
        "Many people wait until they \"have enough money\" to invest. By waiting, they miss the most powerful ingredient of compounding: time. Even a small monthly amount—like skipping 1 Kopi a day—grows exponentially when invested consistently for the long term.",
      smallMonthlyLabel: "Monthly investment (small amount)",
      smallYearsLabel: "Years stayed invested",
      smallReturnLabel: "Illustrative annual return (compounded monthly)",
      totalOutOfPocket: "Total you put in (Principal)",
      compoundGrowthLabel: "Free compound growth earned",
      finalNestEggLabel: "Final portfolio value",
      costOfWaitingTitle: "Why staying invested early beats waiting for \"more money\"",
      p1Title: "Build a 3–6 month cash buffer",
      p1Desc: "Keep emergency cash liquid so unexpected bills never force you to sell investments early.",
      p2Title: "Invest small, automate monthly",
      p2Desc: "Dollar-cost averaging (DCA) with even small monthly amounts builds discipline and smooths volatility.",
      p3Title: "Let compounding work over decades",
      p3Desc: "In early years growth looks slow; after Year 10–15, your returns start earning returns of their own.",
      takeawayEyebrow: "THE FINANCIAL PLANNING TAKEAWAY",
      takeawayHeading: "Don't let all your future goals rely on cash alone.",
      takeawayBody:
        "Keep an appropriate emergency fund. For longer-term goals, start with whatever small amount you can afford and stay consistently invested in diversified assets such as index funds, unit trusts, or ETFs, matched to your time horizon and risk tolerance.",
      disclaimerCopy:
        "Illustration only. Assumes a constant 4% annual investment return and 3% inflation. Investment returns fluctuate and are not guaranteed. Actual returns are affected by market performance, fees, and charges. This is educational and not financial advice.",
      settingsDbTitle: "Settings Database",
      settingsDbSub:
        "Customize years, everyday item prices, salary, expenses, inflation & investment assumptions. Saved automatically.",
      tabGeneral: "Rates & Years",
      tabPrices: "Milk, Kopi & Rent",
      tabBudget: "Salary & Expenses",
      tabPresets: "Presets & Data",
      dbYearsLabel: "Simulation Years (1–50)",
      dbCurrencyLabel: "Currency Symbol",
      dbInflationLabel: "Annual Inflation Rate (%)",
      dbReturnLabel: "Investment Return Assumption (% / yr)",
      dbSalaryGrowthLabel: "Annual Salary Increment (% / yr)",
      dbSalaryGrowthHint: "Set 0% to see how fixed pay gets squeezed by inflation.",
      dbCompoundingLabel: "Compounding Frequency",
      compAnnual: "Annual (End of year)",
      compMonthly: "Monthly (12× per year)",
      dbSpeedLabel: "Office & Day/Night Animation Speed",
      speedNormal: "Normal (Detailed commute & work)",
      speedFast: "Fast (Snappy cycle)",
      dbPricesDesc: "Edit everyday items shown on the office stage and inflation basket.",
      addItem: "Add item",
      syncRentLabel: "Sync \"Rent\" stage price with Accommodation expense",
      dbSalaryLabel: "Monthly Salary",
      dbExpensesDesc: "Monthly expense categories (grow with inflation each year).",
      addExpense: "Add expense",
      presetsDesc: "Load a quick educational scenario or manage your saved database.",
      exportDb: "Export JSON",
      importDb: "Import JSON",
      resetDb: "Reset all defaults",
      savedLocally: "Saved to local database",
      applyClose: "Save & Apply"
    },
    zh: {
      appTitle: "通胀与复利财富挑战",
      appSubtitle: "看清现金如何贬值 — 以及小额长期投资的复利力量",
      settingsBtn: "设置数据库",
      setupTitle: "从你的月薪开始",
      setupSubtitle: "输入你的每月收入与固定支出。",
      horizonLabel: "模拟年限:",
      monthlySalary: "每月薪资",
      monthlyCashLeft: "扣除支出后每月剩余现金",
      cashLeftNote: "在此挑战中，剩余资金在方案 A 中仅作为现金持有（0% 增长），在方案 B 中进行复利投资。",
      annualInflation: "年均通胀率假设",
      illustrativeReturn: "模拟年均投资回报率",
      challengeYears: "模拟年数",
      perYearSuffix: "% / 年",
      yearsSuffix: "年",
      startChallenge: "开始挑战",
      learnFirstBtn: "先了解什么是通胀与复利？",
      phaseMorning: "早上通勤",
      phaseDay: "白天工作 • 挖金",
      phaseEvening: "傍晚回家",
      everydayPricesRising: "日常物价持续上涨",
      homePill: "家 HOME",
      officePill: "办公室 OFFICE",
      goldMiningBadge: "挖金赚钱",
      commuteWorkRepeat: "通勤 • 工作 • 日复一日",
      stageCaptionStart: "新的一天，你的生活成本正在悄悄上涨。",
      stageCaptionMorning: "员工正从家出发通勤去办公室...",
      stageCaptionDay: "在办公室努力工作挖金赚钱，金币与钞票源源不断！",
      stageCaptionEvening: "夜幕降临，员工下班回家，日常物价又涨了一点。",
      playMusic: "播放背景音乐",
      pauseMusic: "暂停音乐",
      musicAuto: "主题音乐",
      allocateTitle: "决定每月「储蓄现金」与「投资」分配金额",
      alloc100: "100% 全部投资",
      alloc70: "70% 投资 / 30% 现金",
      alloc50: "各占 50%",
      allocSmall: "小钱起步 (RM 150)",
      monthlySaveLabel: "每月保留现金储蓄",
      saveCashHint: "0% 增长（会随通胀贬值）",
      monthlyInvestLabel: "每月投入复利投资",
      planSplitBreakdown: "现金储蓄 + 复利投资",
      dbAutoPlayMusicLabel: "自动播放主题背景音乐",
      salaryPerMonth: "每月薪资",
      staysUnchanged: "保持不变",
      growsWithIncrement: "按年增长",
      expensesPerMonth: "每月支出",
      risingWithPrices: "随物价上涨",
      cashLeftPerMonth: "每月结余",
      nominalAmount: "名义金额",
      surplusSqueezed: "支出已超过薪资！",
      accumulatedSoFar: "现金 vs 投资",
      compoundBonusZero: "+RM 0 复利收益",
      tapHintStart: "旅程从这里开始，点击按钮工作一年。",
      tapHintContinue: "继续前进！点击观看通勤、挖金与物价/复利变化。",
      tapHintDone: "模拟完成！立即查看通胀与复利完整分析。",
      autoPlay: "自动播放年份",
      stopAutoPlay: "暂停自动播放",
      skipResults: "直接查看结果",
      startOver: "重新开始",
      replaySim: "重播动画",
      editAssumptions: "修改参数",
      everydayBasketTitle: "日常物价对比：第 0 年 vs 最终年",
      holdCashLabel: "仅持有现金",
      investLabel: "你的储蓄 + 投资方案",
      buyingPowerToday: "折合今天的实际购买力",
      purchasingPowerLost: "被通胀侵蚀的购买力",
      compoundInterestEarned: "赚取的复利收益",
      realAdvantageVsCash: "相比现金的真实购买力优势",
      compoundingEyebrow: "复利的力量 (COMPOUNDING INTEREST)",
      compoundingTitle: "本金投入 vs 复利滚雪球增长曲线",
      legendInvNominal: "投资名义总值",
      legendInvReal: "投资实际购买力",
      legendCashNominal: "现金名义总额",
      legendCashReal: "现金实际购买力",
      chartHint: "悬停或点击图表上的任意年份，即可查看现金与复利投资明细。",
      eduInflationPill: "理财基础课 101",
      whatIsInflationTitle: "什么是通货膨胀？（为什么闲置现金会缩水）",
      whatIsInflationLead:
        "通货膨胀意味着物价随时间持续上涨。你钱包里钞票上的数字虽然没变，但每年能买到的牛奶、Kopi 和支付的房租都在变少。",
      tmPrompt: "拖动时间滑块，观察 100 元现金购买力的缩水过程：",
      tmNominalBill: "钱包里的钞票面值",
      tmNumberSame: "纸面数字永远不变",
      tmRealBill: "实际剩余购买力",
      tmKopiLabel: "100 元能买到的 Kopi 杯数",
      eduSmallPill: "小钱起步 • 长期坚持投资",
      smallInvestorTitle: "投资不需要很多钱 — 你最需要的是「时间」",
      smallInvestorLead:
        "很多人总想着「等我有大钱再投资」，结果白白错过了复利最核心的燃料：时间。哪怕每月只存下很少的钱（例如每天少喝一杯 Kopi），长期坚持投入，复利也会带来惊人增长。",
      smallMonthlyLabel: "每月小额投资金额",
      smallYearsLabel: "长期坚持年数",
      smallReturnLabel: "模拟年化回报率（按月复利）",
      totalOutOfPocket: "你总共投入的本金",
      compoundGrowthLabel: "时间送给你的复利收益",
      finalNestEggLabel: "最终投资总资产",
      costOfWaitingTitle: "为什么「小钱趁早投」远胜过「等以后再投」",
      p1Title: "先留好 3–6 个月紧急备用金",
      p1Desc: "保留足够的现金应急，避免突发状况迫使你在市场低点卖出投资。",
      p2Title: "小额起步，每月定投 (DCA)",
      p2Desc: "哪怕每月只有 RM 50–RM 150，坚持定期定额投资也能养成习惯并平滑波动。",
      p3Title: "给复利几十年的时间去滚雪球",
      p3Desc: "前几年增长看似缓慢，但第 10–15 年之后，收益本身会产生更强的收益。",
      takeawayEyebrow: "核心理财启示",
      takeawayHeading: "不要把所有未来目标都只寄托在现金上。",
      takeawayBody:
        "保留合理的应急现金；对于长期目标，请从力所能及的小额资金开始，结合自身风险承受能力与投资期限，长期配置多元化资产（如指数基金、信托基金或 ETF）。",
      disclaimerCopy:
        "仅作教学演示。以上假设年均投资回报率为 4%、年均通胀率为 3%。实际市场回报存在波动且不保证收益，亦受费用及市场表现影响，不构成投资建议。",
      settingsDbTitle: "Settings 数据库",
      settingsDbSub: "可自由修改模拟年数、牛奶/Kopi/租金等物价、薪资支出、通胀率与投资回报假设，自动保存。",
      tabGeneral: "利率与年数",
      tabPrices: "牛奶/Kopi/租金",
      tabBudget: "薪资与支出",
      tabPresets: "场景预设与数据",
      dbYearsLabel: "模拟年数 (1–50 年)",
      dbCurrencyLabel: "货币符号",
      dbInflationLabel: "年均通胀率 (%)",
      dbReturnLabel: "投资年回报率假设 (%)",
      dbSalaryGrowthLabel: "年薪资增长率 (%)",
      dbSalaryGrowthHint: "设为 0% 可直观看到固定薪资如何被通胀挤压。",
      dbCompoundingLabel: "复利计算频率",
      compAnnual: "按年复利（每年底投入）",
      compMonthly: "按月复利（每月定投）",
      dbSpeedLabel: "办公室与日夜动画速度",
      speedNormal: "正常（完整通勤与挖金动画）",
      speedFast: "快速（紧凑节奏）",
      dbPricesDesc: "编辑显示在办公室舞台和通胀对比中的日常商品价格。",
      addItem: "添加商品",
      syncRentLabel: "将舞台上的「租金 (RENT)」与住宿支出自动同步",
      dbSalaryLabel: "每月薪资",
      dbExpensesDesc: "每月支出分类（每年会随通胀率上涨）。",
      addExpense: "添加支出项",
      presetsDesc: "一键加载不同教学情景，或导出/导入你的配置数据库。",
      exportDb: "导出 JSON",
      importDb: "导入 JSON",
      resetDb: "恢复默认设置",
      savedLocally: "已自动保存至本地数据库",
      applyClose: "保存并应用"
    }
  };

  /* =========================================================
     STATE & SETTINGS DATABASE
     ========================================================= */
  let db = loadDatabase();
  let currentYear = 0;
  let isAnimating = false;
  let autoPlayActive = false;
  let timelineCache = [];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadDatabase() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) return clone(DEFAULT_DB);
      const parsed = JSON.parse(raw);
      return {
        ...clone(DEFAULT_DB),
        ...parsed,
        expenses: Array.isArray(parsed.expenses) && parsed.expenses.length
          ? parsed.expenses
          : clone(DEFAULT_DB.expenses),
        everydayItems: Array.isArray(parsed.everydayItems) && parsed.everydayItems.length
          ? parsed.everydayItems
          : clone(DEFAULT_DB.everydayItems),
        smallInvestor: {
          ...DEFAULT_DB.smallInvestor,
          ...(parsed.smallInvestor || {})
        }
      };
    } catch {
      return clone(DEFAULT_DB);
    }
  }

  function saveDatabase() {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(db));
      const status = document.getElementById("dbSaveStatus");
      if (status) {
        status.textContent = db.language === "zh" ? "✓ 已保存至本地数据库" : "✓ Saved to local database";
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  /* =========================================================
     FORMATTING & MATH ENGINE
     ========================================================= */
  function fmtMoney(amount, decimals = 0) {
    const num = Number(amount) || 0;
    const abs = Math.abs(num);
    const formatted = abs.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    const sign = num < 0 ? "-" : "";
    return `${sign}${db.currency} ${formatted}`;
  }

  function fmtPct(val, decimals = 1, showPlus = false) {
    const num = Number(val) || 0;
    const prefix = showPlus && num > 0 ? "+" : "";
    return `${prefix}${num.toFixed(decimals)}%`;
  }

  function getBaseMonthlyExpenses() {
    return db.expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }

  function computeSimulationTimeline() {
    const years = Math.max(1, Math.min(50, Math.round(Number(db.totalYears) || 15)));
    const inf = (Number(db.inflationRate) || 0) / 100;
    const ret = (Number(db.investmentReturnRate) || 0) / 100;
    const salGrowth = (Number(db.salaryGrowthRate) || 0) / 100;
    const baseSalary = Number(db.monthlySalary) || 0;
    const baseExpenses = getBaseMonthlyExpenses();
    const monthlyMode = db.compoundingFrequency === "monthly";
    const investRatio = Math.max(0, Math.min(1, (Number(db.investSharePct) ?? 70) / 100));

    const rows = [];
    let cashNominal = 0; // Scenario A: 100% Cash baseline
    let planCashNominal = 0; // Scenario B cash savings portion
    let planInvestedNominal = 0; // Scenario B invested portion
    let principalTotal = 0;

    for (let y = 0; y <= years; y++) {
      const priceMultiplier = Math.pow(1 + inf, y);
      const purchasingPowerFactor = 1 / priceMultiplier;
      const salaryMonthly = baseSalary * Math.pow(1 + salGrowth, y);
      const expensesMonthly = baseExpenses * priceMultiplier;
      const surplusMonthly = Math.max(0, salaryMonthly - expensesMonthly);

      if (y > 0) {
        const annualSurplus = surplusMonthly * 12;
        cashNominal += annualSurplus;
        principalTotal += annualSurplus;

        const monthlyInvest = surplusMonthly * investRatio;
        const annualSaveCash = annualSurplus * (1 - investRatio);
        const annualInvest = annualSurplus * investRatio;

        planCashNominal += annualSaveCash;

        if (monthlyMode) {
          const rMonth = ret / 12;
          for (let m = 0; m < 12; m++) {
            planInvestedNominal = (planInvestedNominal + monthlyInvest) * (1 + rMonth);
          }
        } else {
          planInvestedNominal = planInvestedNominal * (1 + ret) + annualInvest;
        }
      }

      const invNominal = planCashNominal + planInvestedNominal;
      const cashReal = cashNominal * purchasingPowerFactor;
      const invReal = invNominal * purchasingPowerFactor;
      const compoundInterestTotal = Math.max(0, invNominal - principalTotal);

      rows.push({
        year: y,
        salaryMonthly,
        expensesMonthly,
        surplusMonthly,
        cashNominal,
        cashReal,
        planCashNominal,
        planInvestedNominal,
        invNominal,
        invReal,
        principalTotal,
        compoundInterestTotal,
        priceMultiplier,
        priceRisePct: (priceMultiplier - 1) * 100,
        powerDropPct: (1 - purchasingPowerFactor) * 100,
        items: db.everydayItems.map((it) => ({
          ...it,
          currentPrice: (Number(it.price) || 0) * priceMultiplier
        }))
      });
    }

    timelineCache = rows;
    return rows;
  }

  /* =========================================================
     WEB AUDIO API (Auto-Play Theme Music & SFX)
     ========================================================= */
  const AudioEngine = (() => {
    let ctx = null;
    let masterFilter = null;
    let musicTimer = null;
    let isPlaying = false;
    let userPaused = false;
    let step = 0;
    // Warm Cmaj7 -> Am7 -> Fmaj7 -> G6 lo-fi arpeggio motif
    const progression = [
      { bass: 130.81, arp: [261.63, 329.63, 392.0, 493.88] },
      { bass: 110.0, arp: [220.0, 261.63, 329.63, 392.0] },
      { bass: 87.31, arp: [174.61, 220.0, 261.63, 329.63] },
      { bass: 98.0, arp: [196.0, 246.94, 293.66, 329.63] }
    ];

    function ensureCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          ctx = new AudioCtx();
          masterFilter = ctx.createBiquadFilter();
          masterFilter.type = "lowpass";
          masterFilter.frequency.value = 1400;
          masterFilter.connect(ctx.destination);
        }
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration = 0.42, type = "sine", vol = 0.04) {
      const c = ensureCtx();
      if (!c || c.state !== "running") return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(masterFilter || c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    function playCoinSfx() {
      const c = ensureCtx();
      if (!c || c.state !== "running") return;
      playTone(987.77, 0.14, "triangle", 0.035);
      setTimeout(() => playTone(1318.51, 0.24, "triangle", 0.035), 75);
    }

    function startLoop() {
      if (musicTimer) return;
      isPlaying = true;
      musicTimer = setInterval(() => {
        if (!ctx || ctx.state !== "running") return;
        const bar = progression[Math.floor(step / 8) % progression.length];
        const arpNote = bar.arp[step % bar.arp.length];
        playTone(arpNote, 0.62, "sine", 0.03);
        if (step % 4 === 0) {
          playTone(bar.bass, 1.35, "triangle", 0.024);
        }
        if (step % 8 === 2 || step % 8 === 6) {
          playTone(arpNote * 2, 0.36, "sine", 0.012);
        }
        step++;
      }, 390);
    }

    function startMusic(force = false) {
      if (!force && userPaused) return false;
      const c = ensureCtx();
      if (!c) return false;
      userPaused = false;
      if (c.state === "suspended") {
        c.resume().then(() => {
          startLoop();
          syncMusicButtonsUI();
        }).catch(() => {});
      }
      startLoop();
      syncMusicButtonsUI();
      return true;
    }

    function stopMusic(manual = false) {
      if (manual) userPaused = true;
      if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
      }
      isPlaying = false;
      syncMusicButtonsUI();
    }

    function toggleMusic() {
      if (isPlaying) {
        stopMusic(true);
        return false;
      }
      return startMusic(true);
    }

    return {
      startMusic,
      stopMusic,
      toggleMusic,
      playCoinSfx,
      isMusicPlaying: () => isPlaying,
      isUserPaused: () => userPaused
    };
  })();

  function syncMusicButtonsUI() {
    const playing = AudioEngine.isMusicPlaying();
    const stageBtn = document.getElementById("musicToggleBtn");
    if (stageBtn) {
      stageBtn.classList.toggle("playing", playing);
      document.getElementById("musicIcon").textContent = playing ? "🔊" : "🎵";
      document.getElementById("musicLabel").textContent = playing ? t("pauseMusic") : t("playMusic");
    }
    const topBtn = document.getElementById("topbarMusicBtn");
    if (topBtn) {
      topBtn.classList.toggle("playing", playing);
      document.getElementById("topbarMusicIcon").textContent = playing ? "🔊" : "🎵";
      document.getElementById("topbarMusicLabel").textContent = playing ? t("pauseMusic") : t("musicAuto");
    }
  }

  /* =========================================================
     NAVIGATION & I18N
     ========================================================= */
  function t(key) {
    const lang = db.language === "zh" ? "zh" : "en";
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-currency-label]").forEach((el) => {
      el.textContent = db.currency;
    });
    const langLabel = document.getElementById("langLabel");
    if (langLabel) langLabel.textContent = db.language === "zh" ? "EN" : "中文";
  }

  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(screenId);
    if (target) target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* =========================================================
     SCREEN 1: SETUP RENDERING
     ========================================================= */
  function renderSetupScreen() {
    document.getElementById("salaryInput").value = db.monthlySalary;
    document.getElementById("inflationInput").value = db.inflationRate;
    document.getElementById("returnInput").value = db.investmentReturnRate;
    document.getElementById("yearsInput").value = db.totalYears;
    document.getElementById("setupYearsBadge").textContent =
      db.language === "zh" ? `${db.totalYears} 年` : `${db.totalYears} yrs`;

    const grid = document.getElementById("setupExpensesGrid");
    grid.innerHTML = "";
    db.expenses.forEach((exp, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "expense-field";
      const labelText = db.language === "zh" && exp.nameZh ? exp.nameZh : exp.name;
      wrap.innerHTML = `
        <label for="expInput_${idx}">
          <span>${escapeHtml(exp.icon || "💳")}</span>
          <span>${escapeHtml(labelText)}</span>
        </label>
        <div class="expense-input-box">
          <span class="input-prefix">${escapeHtml(db.currency)}</span>
          <input id="expInput_${idx}" type="number" min="0" step="50" value="${Number(exp.amount) || 0}" inputmode="numeric" />
        </div>
      `;
      const input = wrap.querySelector("input");
      input.addEventListener("input", () => {
        db.expenses[idx].amount = Math.max(0, Number(input.value) || 0);
        if (db.syncRentWithAccommodation && exp.id === "acc") {
          const rentItem = db.everydayItems.find((i) => i.id === "rent");
          if (rentItem) rentItem.price = db.expenses[idx].amount;
        }
        updateSetupCashLeft();
        saveDatabase();
      });
      grid.appendChild(wrap);
    });

    updateSetupCashLeft();
  }

  function updateSetupCashLeft() {
    const sal = Number(db.monthlySalary) || 0;
    const exp = getBaseMonthlyExpenses();
    const left = sal - exp;
    const el = document.getElementById("setupCashLeft");
    el.textContent = fmtMoney(left);
    el.classList.toggle("negative", left < 0);
    updateAllocationUI(left);
  }

  function updateAllocationUI(cashLeft = (Number(db.monthlySalary) || 0) - getBaseMonthlyExpenses()) {
    const available = Math.max(0, cashLeft);
    const rawInvestPct = Math.max(0, Math.min(100, Number(db.investSharePct) ?? 70));
    const investPct = Math.round(rawInvestPct);
    const savePct = 100 - investPct;
    const investAmt = Math.round(available * (rawInvestPct / 100));
    const saveAmt = Math.max(0, available - investAmt);

    const sub = document.getElementById("allocateAvailableSub");
    if (sub) {
      sub.textContent =
        db.language === "zh"
          ? `从每月剩余 ${fmtMoney(available)} 中自由分配`
          : `From ${fmtMoney(available)} monthly cash left`;
    }

    const badge = document.getElementById("allocateRatioBadge");
    if (badge) {
      badge.textContent =
        db.language === "zh"
          ? `${investPct}% 投资 / ${savePct}% 现金`
          : `${investPct}% Invest / ${savePct}% Cash`;
    }

    const slider = document.getElementById("investRatioSlider");
    if (slider) slider.value = investPct;

    const saveLabel = document.getElementById("allocSavePctLabel");
    const invLabel = document.getElementById("allocInvestPctLabel");
    if (saveLabel) {
      saveLabel.textContent =
        db.language === "zh" ? `保留现金: ${savePct}%` : `Keep in Cash: ${savePct}%`;
    }
    if (invLabel) {
      invLabel.textContent =
        db.language === "zh" ? `复利投资: ${investPct}%` : `Invest & Compound: ${investPct}%`;
    }

    const saveInput = document.getElementById("setupSaveInput");
    const investInput = document.getElementById("setupInvestInput");
    if (saveInput && document.activeElement !== saveInput) saveInput.value = saveAmt;
    if (investInput && document.activeElement !== investInput) investInput.value = investAmt;

    const retHint = document.getElementById("investReturnHint");
    if (retHint) {
      retHint.textContent =
        db.language === "zh"
          ? `按年回报 ${db.investmentReturnRate}% 复利增长`
          : `Compounds at ${db.investmentReturnRate}% / year`;
    }

    // Highlight matching preset chip
    document.querySelectorAll("#allocationPresets .alloc-chip").forEach((btn) => {
      const mode = btn.getAttribute("data-mode");
      let active = false;
      if (mode === "100") active = investPct === 100;
      else if (mode === "70") active = investPct === 70;
      else if (mode === "50") active = investPct === 50;
      else if (mode === "small150") active = available > 0 && investAmt === Math.min(150, available) && investPct !== 100 && investPct !== 70 && investPct !== 50;
      btn.classList.toggle("active", active);
    });
  }

  /* =========================================================
     SCREEN 2: GAME STAGE & ANIMATION CHOREOGRAPHY
     ========================================================= */
  function startChallenge() {
    autoPlayActive = false;
    isAnimating = false;
    currentYear = 0;
    if (db.autoPlayMusic && !AudioEngine.isUserPaused() && !AudioEngine.isMusicPlaying()) {
      AudioEngine.startMusic();
    }
    computeSimulationTimeline();
    showScreen("gameScreen");
    renderGameYear(0, "morning");
  }

  function renderGameYear(year, phase = "morning") {
    const total = timelineCache.length - 1;
    const row = timelineCache[Math.min(year, total)];
    const stage = document.getElementById("stageContainer");

    stage.setAttribute("data-phase", phase);

    // Header
    document.getElementById("gameYearBig").textContent =
      db.language === "zh" ? `第 ${row.year} 年` : `Year ${row.year}`;
    document.getElementById("gameYearTotal").textContent =
      db.language === "zh" ? `/ 共 ${total} 年` : `of ${total}`;
    document.getElementById("gameInflationPill").textContent =
      db.language === "zh"
        ? `通胀 ${db.inflationRate}% / 年`
        : `Inflation ${db.inflationRate}% / year`;
    document.getElementById("gameReturnPill").textContent =
      db.language === "zh"
        ? `投资回报 ${db.investmentReturnRate}% / 年`
        : `Return ${db.investmentReturnRate}% / year`;

    // Shift badge
    const shiftIcon = document.getElementById("shiftIcon");
    const shiftText = document.getElementById("shiftText");
    if (phase === "morning") {
      shiftIcon.textContent = "🌅";
      shiftText.textContent = t("phaseMorning");
    } else if (phase === "day") {
      shiftIcon.textContent = "☀️";
      shiftText.textContent = t("phaseDay");
    } else {
      shiftIcon.textContent = "🌙";
      shiftText.textContent = t("phaseEvening");
    }

    // Inflation HUD
    document.getElementById("stagePriceRise").textContent = fmtPct(row.priceRisePct, 1, true);
    document.getElementById("stagePowerDrop").textContent =
      db.language === "zh"
        ? `(-${row.powerDropPct.toFixed(1)}% 现金购买力)`
        : `(-${row.powerDropPct.toFixed(1)}% cash power)`;

    // Floating prices
    const stack = document.getElementById("stagePricesStack");
    stack.innerHTML = "";
    row.items.slice(0, 4).forEach((item) => {
      const label = db.language === "zh" && item.nameZh ? item.nameZh : item.name;
      const dec = item.decimals !== undefined ? item.decimals : item.currentPrice < 50 ? 2 : 0;
      const pill = document.createElement("div");
      pill.className = "price-tag-pill";
      pill.innerHTML = `
        <span class="price-tag-name">${escapeHtml(label)}</span>
        <span class="price-tag-val">${escapeHtml(fmtMoney(item.currentPrice, dec))}</span>
      `;
      stack.appendChild(pill);
    });

    // Progress bar
    const pct = Math.round((row.year / total) * 100);
    document.getElementById("progressYearsLabel").textContent =
      db.language === "zh" ? `${total} 年工作旅程` : `${total} years of work`;
    document.getElementById("progressPercentLabel").textContent = `${pct}%`;
    document.getElementById("progressFill").style.width = `${pct}%`;

    // Live stat cards
    document.getElementById("liveSalary").textContent = fmtMoney(row.salaryMonthly);
    document.getElementById("liveSalarySub").textContent =
      db.salaryGrowthRate > 0 ? `${t("growsWithIncrement")} (+${db.salaryGrowthRate}%)` : t("staysUnchanged");
    document.getElementById("liveExpenses").textContent = fmtMoney(row.expensesMonthly);

    const surplusEl = document.getElementById("liveSurplus");
    const surplusSub = document.getElementById("liveSurplusSub");
    surplusEl.textContent = fmtMoney(row.surplusMonthly);
    if (row.salaryMonthly - row.expensesMonthly <= 0) {
      surplusEl.style.color = "var(--red)";
      surplusSub.textContent = t("surplusSqueezed");
      surplusSub.className = "stat-sub warn";
    } else {
      surplusEl.style.color = "var(--ink)";
      surplusSub.textContent = t("nominalAmount");
      surplusSub.className = "stat-sub";
    }

    document.getElementById("liveCashTotal").textContent = fmtMoney(row.cashNominal);
    document.getElementById("liveInvTotal").textContent = fmtMoney(row.invNominal);
    document.getElementById("liveCompoundSub").textContent =
      db.language === "zh"
        ? `+${fmtMoney(row.compoundInterestTotal)} 复利收益`
        : `+${fmtMoney(row.compoundInterestTotal)} compound growth`;

    // CTA button text
    const btnText = document.getElementById("workYearBtnText");
    const hint = document.getElementById("tapHint");
    if (row.year >= total) {
      btnText.textContent =
        db.language === "zh" ? "查看通胀与复利结果 →" : "See Final Results & Education →";
      hint.textContent = t("tapHintDone");
    } else {
      btnText.textContent =
        db.language === "zh"
          ? `点击工作 — 第 ${row.year + 1} 年`
          : `Tap to work — Year ${row.year + 1}`;
      hint.textContent = row.year === 0 ? t("tapHintStart") : t("tapHintContinue");
    }
  }

  function spawnMoneyParticles(annualSurplus) {
    const layer = document.getElementById("moneyBurstLayer");
    if (!layer) return;
    const tokens = [
      { text: "🪙", cls: "" },
      { text: "💵", cls: "" },
      { text: "🪙", cls: "" },
      { text: `+${db.currency}`, cls: "rm-chip" },
      { text: "💰", cls: "" },
      { text: "💵", cls: "" }
    ];

    tokens.forEach((tok, idx) => {
      setTimeout(() => {
        const el = document.createElement("span");
        el.className = `money-particle ${tok.cls}`;
        el.textContent =
          tok.cls === "rm-chip" && annualSurplus > 0
            ? `+${fmtMoney(Math.round(annualSurplus / 12))}`
            : tok.text;
        const dx = (Math.random() * 54 - 27).toFixed(0);
        const dx2 = (Number(dx) + (Math.random() * 24 - 12)).toFixed(0);
        el.style.left = `${20 + Math.random() * 60}%`;
        el.style.setProperty("--dx", `${dx}px`);
        el.style.setProperty("--dx2", `${dx2}px`);
        layer.appendChild(el);
        setTimeout(() => el.remove(), 1150);
      }, idx * 130);
    });
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function playWorkYearSequence() {
    const total = timelineCache.length - 1;
    if (currentYear >= total) {
      autoPlayActive = false;
      updateAutoPlayButton();
      openResultsScreen();
      return;
    }
    if (isAnimating) return;

    isAnimating = true;
    const workBtn = document.getElementById("workYearBtn");
    workBtn.disabled = true;

    const fast = db.animationSpeed === "fast";
    const tCommute = fast ? 580 : 1050;
    const tWork = fast ? 720 : 1250;
    const tReturn = fast ? 580 : 1000;

    const stage = document.getElementById("stageContainer");
    const actor = document.getElementById("workerActor");
    const bubble = document.getElementById("workerBubble");
    const caption = document.getElementById("stageCaption");

    const nextYear = currentYear + 1;
    const nextRow = timelineCache[nextYear];

    // 1. MORNING COMMUTE: Home -> Office
    stage.setAttribute("data-phase", "morning");
    document.getElementById("shiftIcon").textContent = "🌅";
    document.getElementById("shiftText").textContent = t("phaseMorning");
    caption.textContent = t("stageCaptionMorning");
    bubble.textContent = "💼";
    actor.classList.remove("mining", "walking-left");
    actor.classList.add("walking");
    actor.setAttribute("data-state", "commute-to-office");
    await wait(tCommute);

    // 2. DAY SHIFT: Gold Mining & Earning Money (Coins & Notes pop and fade!)
    stage.setAttribute("data-phase", "day");
    stage.classList.add("is-mining");
    document.getElementById("shiftIcon").textContent = "☀️";
    document.getElementById("shiftText").textContent = t("phaseDay");
    caption.textContent = t("stageCaptionDay");
    bubble.textContent = "⛏️💰";
    actor.classList.remove("walking");
    actor.classList.add("mining");
    actor.setAttribute("data-state", "working");

    spawnMoneyParticles(nextRow.surplusMonthly * 12);
    AudioEngine.playCoinSfx();
    await wait(tWork);

    // 3. EVENING HOME: Office -> Home under Moon & Stars
    stage.classList.remove("is-mining");
    stage.setAttribute("data-phase", "evening");
    document.getElementById("shiftIcon").textContent = "🌙";
    document.getElementById("shiftText").textContent = t("phaseEvening");
    caption.textContent = t("stageCaptionEvening");
    bubble.textContent = "🏡";
    actor.classList.remove("mining");
    actor.classList.add("walking-left");
    actor.setAttribute("data-state", "commute-home");

    currentYear = nextYear;
    renderGameYear(currentYear, "evening");
    await wait(tReturn);

    actor.classList.remove("walking-left");
    actor.setAttribute("data-state", "at-home");
    bubble.textContent = "💼";
    isAnimating = false;
    workBtn.disabled = false;

    if (autoPlayActive) {
      if (currentYear < total) {
        setTimeout(() => {
          if (autoPlayActive) playWorkYearSequence();
        }, fast ? 150 : 280);
      } else {
        autoPlayActive = false;
        updateAutoPlayButton();
        setTimeout(openResultsScreen, 450);
      }
    }
  }

  function updateAutoPlayButton() {
    const label = document.getElementById("autoPlayLabel");
    if (label) label.textContent = autoPlayActive ? t("stopAutoPlay") : t("autoPlay");
  }

  /* =========================================================
     SCREEN 3: RESULTS, CHARTS & EDUCATION
     ========================================================= */
  function openResultsScreen() {
    autoPlayActive = false;
    updateAutoPlayButton();
    const timeline = computeSimulationTimeline();
    const start = timeline[0];
    const end = timeline[timeline.length - 1];
    const years = end.year;

    showScreen("resultsScreen");

    // Header
    document.getElementById("resultsEyebrow").textContent =
      db.language === "zh"
        ? `${years} 年模拟已完成`
        : `${years}-YEAR SIMULATION COMPLETE`;
    document.getElementById("resultsHeadline").textContent =
      db.language === "zh" ? "你的钱经历了什么变化？" : "What happened to your money?";

    // 1. Inflation Hero Banner (Price Rise + Purchasing Power Drop %)
    document.getElementById("priceRiseCaption").textContent =
      db.language === "zh" ? `${years} 年间物价累计涨幅` : `Price increase over ${years} years`;
    document.getElementById("resPriceRisePct").textContent = fmtPct(end.priceRisePct, 1, true);
    document.getElementById("resPriceRiseBar").style.width = `${Math.min(100, Math.max(4, end.priceRisePct))}%`;
    document.getElementById("resPriceExplain").textContent =
      db.language === "zh"
        ? `按每年 ${db.inflationRate}% 通胀计算，日常商品价格涨至原来的 ${end.priceMultiplier.toFixed(2)} 倍。`
        : `At ${db.inflationRate}% annual inflation, everyday prices rose ${end.priceMultiplier.toFixed(2)}×.`;

    document.getElementById("powerDropCaption").textContent =
      db.language === "zh" ? `持有现金 ${years} 年后购买力下降` : `Cash purchasing power drop after ${years} yrs`;
    document.getElementById("resPowerDropPct").textContent = `-${end.powerDropPct.toFixed(1)}%`;
    document.getElementById("resPowerDropBar").style.width = `${Math.min(100, Math.max(4, end.powerDropPct))}%`;
    const real100 = 100 / end.priceMultiplier;
    document.getElementById("resPowerExplain").textContent =
      db.language === "zh"
        ? `每 ${db.currency} 100 现金，${years} 年后仅相当于今天的 ${fmtMoney(real100, 2)} 购买力。`
        : `Every ${db.currency} 100 held in cash now buys only ${fmtMoney(real100, 2)} in today's goods.`;

    // Everyday Basket Compare
    const kopiItem = end.items.find((i) => i.id === "kopi") || end.items[0];
    if (kopiItem && kopiItem.price > 0) {
      const kopiNow = Math.floor(100 / kopiItem.price);
      const kopiLater = Math.floor(100 / kopiItem.currentPrice);
      document.getElementById("kopiPowerStat").textContent =
        db.language === "zh"
          ? `${db.currency} 100 今天能买 ${kopiNow} 杯 → ${years} 年后只能买 ${kopiLater} 杯`
          : `${db.currency} 100 buys ${kopiNow} today → ${kopiLater} at Year ${years}`;
    }

    const basketContainer = document.getElementById("basketCompareCards");
    basketContainer.innerHTML = "";
    end.items.forEach((item, idx) => {
      const startPrice = Number(start.items[idx]?.price || item.price);
      const dec = item.decimals !== undefined ? item.decimals : startPrice < 50 ? 2 : 0;
      const label = db.language === "zh" && item.nameZh ? item.nameZh : item.name;
      const card = document.createElement("div");
      card.className = "basket-item-card";
      card.innerHTML = `
        <div class="basket-item-name">${escapeHtml(item.icon || "🛒")} ${escapeHtml(label)}</div>
        <div class="basket-item-prices">
          <span class="old-p">${escapeHtml(fmtMoney(startPrice, dec))}</span>
          <span>→</span>
          <span class="new-p">${escapeHtml(fmtMoney(item.currentPrice, dec))}</span>
        </div>
      `;
      basketContainer.appendChild(card);
    });

    // 2. Cash vs Investment Comparison
    document.getElementById("cashYearsSub").textContent =
      db.language === "zh" ? `第 ${years} 年累计持有的现金` : `Your accumulated cash at Year ${years}`;
    document.getElementById("resCashNominal").textContent = fmtMoney(end.cashNominal);
    document.getElementById("resCashReal").textContent = fmtMoney(end.cashReal);
    const cashLoss = end.cashNominal - end.cashReal;
    document.getElementById("resCashLoss").textContent =
      `-${fmtMoney(cashLoss)} (-${end.powerDropPct.toFixed(1)}%)`;

    const investPct = Math.round(Number(db.investSharePct) ?? 70);
    document.getElementById("investRateSub").textContent =
      db.language === "zh"
        ? `投资 ${investPct}%（年回报 ${db.investmentReturnRate}%）+ 现金 ${100 - investPct}%`
        : `${investPct}% invested at ${db.investmentReturnRate}% p.a. + ${100 - investPct}% cash`;
    document.getElementById("resPlanSplitVal").textContent =
      db.language === "zh"
        ? `现金 ${fmtMoney(end.planCashNominal)} + 投资 ${fmtMoney(end.planInvestedNominal)}`
        : `${fmtMoney(end.planCashNominal)} cash + ${fmtMoney(end.planInvestedNominal)} invested`;
    document.getElementById("resInvNominal").textContent = fmtMoney(end.invNominal);
    document.getElementById("resInvReal").textContent = fmtMoney(end.invReal);
    document.getElementById("resCompoundEarned").textContent = `+${fmtMoney(end.compoundInterestTotal)}`;

    const realDiff = end.invReal - end.cashReal;
    const realDiffPct = end.cashReal > 0 ? (realDiff / end.cashReal) * 100 : 0;
    document.getElementById("resRealAdvantage").textContent =
      `+${fmtMoney(realDiff)} (+${realDiffPct.toFixed(1)}%)`;

    // 3. Snowball Breakdown & Chart
    const totalInv = Math.max(1, end.invNominal);
    const prinPct = (end.principalTotal / totalInv) * 100;
    const intPct = 100 - prinPct;
    document.getElementById("snowballPrincipalLabel").textContent =
      db.language === "zh"
        ? `投入本金: ${fmtMoney(end.principalTotal)} (${prinPct.toFixed(1)}%)`
        : `Your Contributions (Principal): ${fmtMoney(end.principalTotal)} (${prinPct.toFixed(1)}%)`;
    document.getElementById("snowballInterestLabel").textContent =
      db.language === "zh"
        ? `复利收益 (利滚利): ${fmtMoney(end.compoundInterestTotal)} (${intPct.toFixed(1)}%)`
        : `Compound Interest (Growth on Growth): ${fmtMoney(end.compoundInterestTotal)} (${intPct.toFixed(1)}%)`;
    document.getElementById("snowballPrincipalBar").style.width = `${prinPct.toFixed(1)}%`;
    document.getElementById("snowballInterestBar").style.width = `${intPct.toFixed(1)}%`;

    renderWealthChart(timeline);

    // 4. Education: Inflation Time Machine
    const tmSlider = document.getElementById("tmYearSlider");
    tmSlider.value = Math.min(35, years);
    updateInflationTimeMachine();

    // 5. Education: Small Investor Long-Term Simulator
    syncSmallInvestorInputs();
    updateSmallInvestorSim();

    // Disclaimer text
    document.getElementById("disclaimerText").textContent =
      db.language === "zh"
        ? `仅作教学演示。以上假设年均投资回报率为 ${db.investmentReturnRate}%、年均通胀率为 ${db.inflationRate}%。实际市场回报存在波动且不保证收益，亦受费用及市场表现影响，不构成投资建议。`
        : `Illustration only. Assumes a constant ${db.investmentReturnRate}% annual investment return and ${db.inflationRate}% inflation. Investment returns fluctuate and are not guaranteed. Actual returns are affected by market performance, fees, and charges. This is educational and not financial advice.`;
  }

  /* =========================================================
     INTERACTIVE SVG WEALTH & COMPOUNDING CHART
     ========================================================= */
  function renderWealthChart(timeline) {
    const svg = document.getElementById("wealthChart");
    const tooltip = document.getElementById("chartTooltip");
    if (!svg || !timeline.length) return;

    const W = 760;
    const H = 300;
    const pad = { top: 22, right: 24, bottom: 36, left: 72 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const maxVal = Math.max(
      100,
      ...timeline.map((r) => Math.max(r.invNominal, r.cashNominal))
    ) * 1.08;
    const maxYear = Math.max(1, timeline[timeline.length - 1].year);

    const xOf = (y) => pad.left + (y / maxYear) * plotW;
    const yOf = (v) => pad.top + plotH - (v / maxVal) * plotH;

    const makePath = (getter) =>
      timeline
        .map((r, i) => `${i === 0 ? "M" : "L"}${xOf(r.year).toFixed(1)},${yOf(getter(r)).toFixed(1)}`)
        .join(" ");

    const areaPath =
      makePath((r) => r.invNominal) +
      ` L${xOf(maxYear).toFixed(1)},${yOf(0).toFixed(1)} L${xOf(0).toFixed(1)},${yOf(0).toFixed(1)} Z`;

    let gridLines = "";
    for (let i = 0; i <= 4; i++) {
      const val = (maxVal / 4) * i;
      const y = yOf(val);
      gridLines += `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#e2ecea" stroke-width="1" />
        <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="11" font-weight="600">
          ${escapeHtml(compactMoney(val))}
        </text>
      `;
    }

    let xLabels = "";
    const step = maxYear <= 10 ? 1 : maxYear <= 20 ? 3 : 5;
    for (let y = 0; y <= maxYear; y += step) {
      xLabels += `
        <text x="${xOf(y)}" y="${H - 12}" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">
          Y${y}
        </text>
      `;
    }
    if (maxYear % step !== 0) {
      xLabels += `
        <text x="${xOf(maxYear)}" y="${H - 12}" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">
          Y${maxYear}
        </text>
      `;
    }

    const hitColumns = timeline
      .map((r) => {
        const colW = plotW / Math.max(1, timeline.length);
        const cx = xOf(r.year);
        return `<rect class="chart-hit" data-year="${r.year}" x="${(cx - colW / 2).toFixed(1)}" y="${pad.top}" width="${colW.toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:pointer" />`;
      })
      .join("");

    svg.innerHTML = `
      <defs>
        <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0d6860" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#0d6860" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      ${gridLines}
      ${xLabels}
      <path d="${areaPath}" fill="url(#invGrad)" />
      <path d="${makePath((r) => r.cashNominal)}" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5,4" />
      <path d="${makePath((r) => r.cashReal)}" fill="none" stroke="#c4453d" stroke-width="2.5" />
      <path d="${makePath((r) => r.invReal)}" fill="none" stroke="#14b8a6" stroke-width="2.5" stroke-dasharray="4,3" />
      <path d="${makePath((r) => r.invNominal)}" fill="none" stroke="#0d6860" stroke-width="3.2" />
      <line id="chartHoverLine" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="#0f2438" stroke-width="1" stroke-dasharray="3,3" visibility="hidden" />
      ${hitColumns}
    `;

    const hoverLine = svg.querySelector("#chartHoverLine");
    svg.querySelectorAll(".chart-hit").forEach((rect) => {
      const showYear = () => {
        const yIdx = Number(rect.getAttribute("data-year"));
        const row = timeline[yIdx];
        if (!row) return;
        const cx = xOf(row.year);
        hoverLine.setAttribute("x1", cx);
        hoverLine.setAttribute("x2", cx);
        hoverLine.setAttribute("visibility", "visible");

        tooltip.hidden = false;
        tooltip.innerHTML = `
          <div><strong>${db.language === "zh" ? `第 ${row.year} 年` : `Year ${row.year}`}</strong></div>
          <div>📈 ${db.language === "zh" ? "投资总值" : "Invested"}: <strong>${escapeHtml(fmtMoney(row.invNominal))}</strong></div>
          <div>✨ ${db.language === "zh" ? "其中复利" : "Compound"}: <strong>+${escapeHtml(fmtMoney(row.compoundInterestTotal))}</strong></div>
          <div>🛡️ ${db.language === "zh" ? "投资实际购买力" : "Inv. Real Power"}: <strong>${escapeHtml(fmtMoney(row.invReal))}</strong></div>
          <div>👛 ${db.language === "zh" ? "现金名义" : "Cash Nominal"}: ${escapeHtml(fmtMoney(row.cashNominal))}</div>
          <div>📉 ${db.language === "zh" ? "现金购买力" : "Cash Real Power"}: <strong>${escapeHtml(fmtMoney(row.cashReal))}</strong></div>
        `;
        const box = svg.getBoundingClientRect();
        const relX = (cx / W) * box.width;
        const leftPos = relX > box.width * 0.6 ? relX - 185 : relX + 14;
        tooltip.style.left = `${Math.max(8, leftPos)}px`;
        tooltip.style.top = "16px";
      };
      rect.addEventListener("mouseenter", showYear);
      rect.addEventListener("click", showYear);
    });

    svg.addEventListener("mouseleave", () => {
      hoverLine.setAttribute("visibility", "hidden");
      tooltip.hidden = true;
    });
  }

  function compactMoney(val) {
    if (val >= 1000000) return `${db.currency}${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `${db.currency}${Math.round(val / 1000)}k`;
    return `${db.currency}${Math.round(val)}`;
  }

  /* =========================================================
     EDUCATION 1: INFLATION TIME MACHINE
     ========================================================= */
  function updateInflationTimeMachine() {
    const years = Number(document.getElementById("tmYearSlider").value) || 0;
    const inf = (Number(db.inflationRate) || 0) / 100;
    const multiplier = Math.pow(1 + inf, years);
    const realVal = 100 / multiplier;
    const lostPct = (1 - 1 / multiplier) * 100;

    document.getElementById("tmYearValue").textContent =
      db.language === "zh" ? `第 ${years} 年` : `Year ${years}`;
    document.getElementById("tmNominalText").textContent = fmtMoney(100, 2);
    document.getElementById("tmRealText").textContent = fmtMoney(realVal, 2);
    document.getElementById("tmRealBar").style.width = `${realVal.toFixed(1)}%`;
    document.getElementById("tmLostText").textContent =
      db.language === "zh"
        ? `购买力蒸发 ${lostPct.toFixed(1)}%`
        : `${lostPct.toFixed(1)}% buying power erased`;

    const kopiBase = Number((db.everydayItems.find((i) => i.id === "kopi") || { price: 3 }).price) || 3;
    const kopiPriceThen = kopiBase * multiplier;
    const cups = Math.max(0, Math.floor(100 / kopiPriceThen));
    document.getElementById("tmKopiCount").textContent =
      db.language === "zh" ? `${cups} 杯` : `${cups} cups`;
    document.getElementById("tmKopiIcons").textContent = "☕".repeat(Math.min(cups, 40));
  }

  /* =========================================================
     EDUCATION 2: LITTLE MONEY, LONG TERM COMPOUNDING
     ========================================================= */
  function calcMonthlyCompounding(monthlyAmt, years, annualRatePct) {
    const months = Math.round(years * 12);
    const r = (annualRatePct / 100) / 12;
    let total = 0;
    for (let m = 0; m < months; m++) {
      total = (total + monthlyAmt) * (1 + r);
    }
    const principal = monthlyAmt * months;
    return { total, principal, interest: Math.max(0, total - principal) };
  }

  function syncSmallInvestorInputs() {
    document.getElementById("smallMonthlySlider").value = db.smallInvestor.monthly;
    document.getElementById("smallYearsSlider").value = db.smallInvestor.years;
    document.getElementById("smallReturnSlider").value = db.smallInvestor.returnRate;
  }

  function updateSmallInvestorSim() {
    const monthly = Number(document.getElementById("smallMonthlySlider").value) || 150;
    const years = Number(document.getElementById("smallYearsSlider").value) || 25;
    const retRate = Number(document.getElementById("smallReturnSlider").value) || 6;
    const inf = (Number(db.inflationRate) || 0) / 100;

    db.smallInvestor = { monthly, years, returnRate: retRate };
    saveDatabase();

    document.getElementById("smallMonthlyVal").textContent =
      db.language === "zh" ? `${fmtMoney(monthly)} / 月` : `${fmtMoney(monthly)} / mo`;
    document.getElementById("smallYearsVal").textContent =
      db.language === "zh" ? `${years} 年` : `${years} years`;
    document.getElementById("smallReturnVal").textContent =
      db.language === "zh" ? `${retRate.toFixed(1)}% / 年` : `${retRate.toFixed(1)}% / yr`;

    // Highlight active preset chip
    document.querySelectorAll("#smallAmountPresets .preset-chip").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-amt")) === monthly);
    });

    const early = calcMonthlyCompounding(monthly, years, retRate);
    const realValue = early.total / Math.pow(1 + inf, years);

    document.getElementById("smallPrincipalOut").textContent = fmtMoney(early.principal);
    document.getElementById("smallInterestOut").textContent = `+${fmtMoney(early.interest)}`;
    document.getElementById("smallTotalOut").textContent = fmtMoney(early.total);
    document.getElementById("smallRealOut").textContent =
      db.language === "zh"
        ? `扣除 ${db.inflationRate}% 通胀后的实际购买力: ${fmtMoney(realValue)}`
        : `Real buying power: ${fmtMoney(realValue)} (beats ${db.inflationRate}% inflation!)`;

    // Cost of waiting 5 years
    const waitYears = Math.max(1, years - 5);
    const late = calcMonthlyCompounding(monthly, waitYears, retRate);
    const gap = Math.max(0, early.total - late.total);
    const skippedContrib = monthly * 12 * Math.min(5, years - 1);

    document.getElementById("waitEarlyLabel").textContent =
      db.language === "zh"
        ? `今天开始 (每月 ${fmtMoney(monthly)} × ${years} 年)`
        : `Start today (${fmtMoney(monthly)}/mo for ${years} yrs)`;
    document.getElementById("waitEarlyVal").textContent = fmtMoney(early.total);
    document.getElementById("waitEarlyBar").style.width = "100%";

    document.getElementById("waitLateLabel").textContent =
      db.language === "zh"
        ? `晚 5 年开始 (每月 ${fmtMoney(monthly)} × ${waitYears} 年)`
        : `Wait 5 years (${fmtMoney(monthly)}/mo for ${waitYears} yrs)`;
    document.getElementById("waitLateVal").textContent = fmtMoney(late.total);
    document.getElementById("waitLateBar").style.width = `${Math.max(5, (late.total / Math.max(1, early.total)) * 100).toFixed(1)}%`;

    document.getElementById("waitingCostNote").textContent =
      db.language === "zh"
        ? `仅仅晚开始 5 年（少投入 ${fmtMoney(skippedContrib)} 本金），最终复利总资产就少了 ${fmtMoney(gap)}！小钱只要早开始并长期坚持，时间会为你打工。`
        : `Waiting just 5 years shrinks your final compounding result by ${fmtMoney(gap)} — even though you only skipped ${fmtMoney(skippedContrib)} of contributions!`;
  }

  /* =========================================================
     SETTINGS DATABASE MODAL
     ========================================================= */
  function openSettingsModal() {
    populateSettingsModal();
    document.getElementById("settingsModal").hidden = false;
  }

  function closeSettingsModal() {
    document.getElementById("settingsModal").hidden = true;
  }

  function populateSettingsModal() {
    document.getElementById("dbYears").value = db.totalYears;
    document.getElementById("dbCurrency").value = db.currency;
    document.getElementById("dbInflation").value = db.inflationRate;
    document.getElementById("dbReturn").value = db.investmentReturnRate;
    document.getElementById("dbSalaryGrowth").value = db.salaryGrowthRate;
    document.getElementById("dbCompounding").value = db.compoundingFrequency;
    document.getElementById("dbAnimSpeed").value = db.animationSpeed;
    document.getElementById("dbAutoPlayMusic").checked = db.autoPlayMusic !== false;
    document.getElementById("dbSalary").value = db.monthlySalary;
    document.getElementById("dbSyncRent").checked = !!db.syncRentWithAccommodation;

    renderDbPricesList();
    renderDbExpensesList();
  }

  function renderDbPricesList() {
    const list = document.getElementById("dbPricesList");
    list.innerHTML = "";
    db.everydayItems.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "db-list-row";
      row.innerHTML = `
        <input type="text" class="db-icon-input db-row-icon" value="${escapeHtml(item.icon || "🛒")}" maxlength="4" aria-label="Item icon" />
        <input type="text" class="db-row-name" value="${escapeHtml(item.name)}" placeholder="Item name" aria-label="Item name" />
        <input type="number" class="db-row-value" value="${Number(item.price) || 0}" min="0" step="0.5" aria-label="Item price" />
        <button type="button" class="remove-row-btn" title="Delete" aria-label="Delete item">✕</button>
      `;
      const [iconEl, nameEl, valEl, delBtn] = row.children;
      iconEl.addEventListener("input", () => {
        db.everydayItems[idx].icon = iconEl.value || "🛒";
        saveDatabase();
      });
      nameEl.addEventListener("input", () => {
        db.everydayItems[idx].name = nameEl.value || "ITEM";
        db.everydayItems[idx].nameZh = nameEl.value || "商品";
        saveDatabase();
      });
      valEl.addEventListener("input", () => {
        db.everydayItems[idx].price = Math.max(0, Number(valEl.value) || 0);
        saveDatabase();
      });
      delBtn.addEventListener("click", () => {
        if (db.everydayItems.length <= 1) return;
        db.everydayItems.splice(idx, 1);
        saveDatabase();
        renderDbPricesList();
      });
      list.appendChild(row);
    });
  }

  function renderDbExpensesList() {
    const list = document.getElementById("dbExpensesList");
    list.innerHTML = "";
    db.expenses.forEach((exp, idx) => {
      const row = document.createElement("div");
      row.className = "db-list-row";
      row.innerHTML = `
        <input type="text" class="db-icon-input db-row-icon" value="${escapeHtml(exp.icon || "💳")}" maxlength="4" aria-label="Expense icon" />
        <input type="text" class="db-row-name" value="${escapeHtml(exp.name)}" placeholder="Expense name" aria-label="Expense name" />
        <input type="number" class="db-row-value" value="${Number(exp.amount) || 0}" min="0" step="50" aria-label="Expense amount" />
        <button type="button" class="remove-row-btn" title="Delete" aria-label="Delete expense">✕</button>
      `;
      const [iconEl, nameEl, valEl, delBtn] = row.children;
      iconEl.addEventListener("input", () => {
        db.expenses[idx].icon = iconEl.value || "💳";
        saveDatabase();
      });
      nameEl.addEventListener("input", () => {
        db.expenses[idx].name = nameEl.value || "Expense";
        db.expenses[idx].nameZh = nameEl.value || "支出";
        saveDatabase();
      });
      valEl.addEventListener("input", () => {
        db.expenses[idx].amount = Math.max(0, Number(valEl.value) || 0);
        if (db.syncRentWithAccommodation && exp.id === "acc") {
          const rentItem = db.everydayItems.find((i) => i.id === "rent");
          if (rentItem) rentItem.price = db.expenses[idx].amount;
        }
        saveDatabase();
      });
      delBtn.addEventListener("click", () => {
        if (db.expenses.length <= 1) return;
        db.expenses.splice(idx, 1);
        saveDatabase();
        renderDbExpensesList();
      });
      list.appendChild(row);
    });
  }

  function applySettingsFromModal() {
    db.totalYears = Math.max(1, Math.min(50, Math.round(Number(document.getElementById("dbYears").value) || 15)));
    db.currency = (document.getElementById("dbCurrency").value || "RM").trim() || "RM";
    db.inflationRate = Math.max(0, Math.min(30, Number(document.getElementById("dbInflation").value) || 0));
    db.investmentReturnRate = Math.max(0, Math.min(30, Number(document.getElementById("dbReturn").value) || 0));
    db.salaryGrowthRate = Math.max(0, Math.min(20, Number(document.getElementById("dbSalaryGrowth").value) || 0));
    db.compoundingFrequency = document.getElementById("dbCompounding").value === "monthly" ? "monthly" : "annual";
    db.animationSpeed = document.getElementById("dbAnimSpeed").value === "fast" ? "fast" : "normal";
    db.autoPlayMusic = document.getElementById("dbAutoPlayMusic").checked;
    db.monthlySalary = Math.max(0, Number(document.getElementById("dbSalary").value) || 0);
    db.syncRentWithAccommodation = document.getElementById("dbSyncRent").checked;

    if (db.syncRentWithAccommodation) {
      const acc = db.expenses.find((e) => e.id === "acc");
      const rent = db.everydayItems.find((i) => i.id === "rent");
      if (acc && rent) rent.price = Number(acc.amount) || 0;
    }

    saveDatabase();
    refreshAllActiveViews();
    closeSettingsModal();
  }

  function refreshAllActiveViews() {
    applyTranslations();
    renderSetupScreen();
    computeSimulationTimeline();

    if (document.getElementById("gameScreen").classList.contains("active")) {
      currentYear = Math.min(currentYear, timelineCache.length - 1);
      renderGameYear(currentYear, "morning");
    }
    if (document.getElementById("resultsScreen").classList.contains("active")) {
      openResultsScreen();
    }
  }

  function applyPreset(name) {
    const lang = db.language;
    if (name === "default") {
      db = { ...clone(DEFAULT_DB), language: lang };
    } else if (name === "highInflation") {
      db = { ...clone(DEFAULT_DB), language: lang, inflationRate: 5.5, investmentReturnRate: 4, totalYears: 15 };
    } else if (name === "longTerm") {
      db = { ...clone(DEFAULT_DB), language: lang, inflationRate: 3, investmentReturnRate: 7, totalYears: 30 };
    } else if (name === "smallSaver") {
      db = {
        ...clone(DEFAULT_DB),
        language: lang,
        monthlySalary: 3000,
        totalYears: 25,
        inflationRate: 3,
        investmentReturnRate: 6,
        expenses: [
          { id: "acc", icon: "🏠", name: "Accommodation", nameZh: "住宿租金", amount: 750 },
          { id: "car", icon: "🚆", name: "Transport", nameZh: "交通", amount: 300 },
          { id: "ent", icon: "✨", name: "Food & Lifestyle", nameZh: "饮食与生活", amount: 700 },
          { id: "fam", icon: "💚", name: "Parents & family", nameZh: "父母与家庭", amount: 300 },
          { id: "ins", icon: "🛡️", name: "Insurance", nameZh: "保险", amount: 150 },
          { id: "oth", icon: "🧾", name: "Other fees", nameZh: "其他费用", amount: 250 }
        ],
        smallInvestor: { monthly: 150, years: 25, returnRate: 6 }
      };
    }
    saveDatabase();
    populateSettingsModal();
    refreshAllActiveViews();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* =========================================================
     EVENT WIRING
     ========================================================= */
  function bindEvents() {
    // Brand return home
    document.getElementById("brandHome").addEventListener("click", () => {
      autoPlayActive = false;
      updateAutoPlayButton();
      showScreen("setupScreen");
    });

    // Language toggle
    document.getElementById("langToggle").addEventListener("click", () => {
      db.language = db.language === "zh" ? "en" : "zh";
      saveDatabase();
      refreshAllActiveViews();
    });

    // Setup inputs
    document.getElementById("salaryInput").addEventListener("input", (e) => {
      db.monthlySalary = Math.max(0, Number(e.target.value) || 0);
      updateSetupCashLeft();
      saveDatabase();
    });

    document.getElementById("inflationInput").addEventListener("input", (e) => {
      db.inflationRate = Math.max(0, Math.min(30, Number(e.target.value) || 0));
      saveDatabase();
    });

    document.getElementById("returnInput").addEventListener("input", (e) => {
      db.investmentReturnRate = Math.max(0, Math.min(30, Number(e.target.value) || 0));
      updateAllocationUI();
      saveDatabase();
    });

    // Saving vs Investing allocation on Page 1
    document.getElementById("investRatioSlider").addEventListener("input", (e) => {
      db.investSharePct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
      updateAllocationUI();
      saveDatabase();
    });

    document.querySelectorAll("#allocationPresets .alloc-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-mode");
        const available = Math.max(0, (Number(db.monthlySalary) || 0) - getBaseMonthlyExpenses());
        if (mode === "small150") {
          db.investSharePct = available > 0 ? Math.min(100, (Math.min(150, available) / available) * 100) : 0;
        } else {
          db.investSharePct = Number(mode) || 0;
        }
        updateAllocationUI();
        saveDatabase();
      });
    });

    document.getElementById("setupSaveInput").addEventListener("input", (e) => {
      const available = Math.max(0, (Number(db.monthlySalary) || 0) - getBaseMonthlyExpenses());
      const saveVal = Math.max(0, Math.min(available, Number(e.target.value) || 0));
      const investVal = Math.max(0, available - saveVal);
      db.investSharePct = available > 0 ? (investVal / available) * 100 : 0;
      document.getElementById("setupInvestInput").value = Math.round(investVal);
      updateAllocationUI(available);
      saveDatabase();
    });

    document.getElementById("setupInvestInput").addEventListener("input", (e) => {
      const available = Math.max(0, (Number(db.monthlySalary) || 0) - getBaseMonthlyExpenses());
      const investVal = Math.max(0, Math.min(available, Number(e.target.value) || 0));
      const saveVal = Math.max(0, available - investVal);
      db.investSharePct = available > 0 ? (investVal / available) * 100 : 0;
      document.getElementById("setupSaveInput").value = Math.round(saveVal);
      updateAllocationUI(available);
      saveDatabase();
    });

    document.getElementById("yearsInput").addEventListener("input", (e) => {
      db.totalYears = Math.max(1, Math.min(50, Math.round(Number(e.target.value) || 15)));
      document.getElementById("setupYearsBadge").textContent =
        db.language === "zh" ? `${db.totalYears} 年` : `${db.totalYears} yrs`;
      saveDatabase();
    });

    document.getElementById("setupHorizonChip").addEventListener("click", openSettingsModal);
    document.getElementById("startChallengeBtn").addEventListener("click", startChallenge);
    document.getElementById("jumpLearnBtn").addEventListener("click", () => {
      openResultsScreen();
      setTimeout(() => {
        document.querySelector(".inflation-edu")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    });

    // Game controls
    document.getElementById("workYearBtn").addEventListener("click", playWorkYearSequence);
    document.getElementById("autoPlayBtn").addEventListener("click", () => {
      if (currentYear >= timelineCache.length - 1) {
        openResultsScreen();
        return;
      }
      autoPlayActive = !autoPlayActive;
      updateAutoPlayButton();
      if (autoPlayActive && !isAnimating) {
        playWorkYearSequence();
      }
    });

    document.getElementById("skipToResultsBtn").addEventListener("click", openResultsScreen);
    document.getElementById("resetGameBtn").addEventListener("click", () => {
      autoPlayActive = false;
      updateAutoPlayButton();
      showScreen("setupScreen");
    });

    // Music buttons (Topbar + Stage)
    document.getElementById("musicToggleBtn").addEventListener("click", () => {
      AudioEngine.toggleMusic();
    });
    document.getElementById("topbarMusicBtn").addEventListener("click", () => {
      AudioEngine.toggleMusic();
    });

    // Results top buttons
    document.getElementById("replayGameBtn").addEventListener("click", startChallenge);
    document.getElementById("editAssumptionsBtn").addEventListener("click", openSettingsModal);

    // Educational interactive controls
    document.getElementById("tmYearSlider").addEventListener("input", updateInflationTimeMachine);

    document.querySelectorAll("#smallAmountPresets .preset-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const amt = Number(btn.getAttribute("data-amt")) || 150;
        document.getElementById("smallMonthlySlider").value = amt;
        updateSmallInvestorSim();
      });
    });

    ["smallMonthlySlider", "smallYearsSlider", "smallReturnSlider"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateSmallInvestorSim);
    });

    // Settings modal
    document.getElementById("openSettingsBtn").addEventListener("click", openSettingsModal);
    document.getElementById("closeSettingsBtn").addEventListener("click", closeSettingsModal);
    document.getElementById("applySettingsBtn").addEventListener("click", applySettingsFromModal);
    document.getElementById("settingsModal").addEventListener("click", (e) => {
      if (e.target.id === "settingsModal") closeSettingsModal();
    });

    // Settings tabs
    document.querySelectorAll(".settings-tabs .tab-btn").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab");
        document.querySelectorAll(".settings-tabs .tab-btn").forEach((b) => {
          b.classList.toggle("active", b === tab);
          b.setAttribute("aria-selected", b === tab ? "true" : "false");
        });
        document.querySelectorAll(".tab-pane").forEach((pane) => {
          pane.classList.toggle("active", pane.getAttribute("data-pane") === target);
        });
      });
    });

    // Add item / expense in Settings DB
    document.getElementById("addPriceItemBtn").addEventListener("click", () => {
      db.everydayItems.push({
        id: "item_" + Date.now(),
        icon: "🛒",
        name: "GROCERIES",
        nameZh: "日常杂货",
        price: 20,
        decimals: 2
      });
      saveDatabase();
      renderDbPricesList();
    });

    document.getElementById("addExpenseItemBtn").addEventListener("click", () => {
      db.expenses.push({
        id: "exp_" + Date.now(),
        icon: "💳",
        name: "New commitment",
        nameZh: "新增支出",
        amount: 100
      });
      saveDatabase();
      renderDbExpensesList();
    });

    // Presets & DB export/import/reset
    document.querySelectorAll(".preset-box").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.getAttribute("data-preset")));
    });

    document.getElementById("exportDbBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "inflation-challenge-settings.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("importDbBtn").addEventListener("click", () => {
      document.getElementById("importDbFile").click();
    });

    document.getElementById("importDbFile").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          db = { ...clone(DEFAULT_DB), ...imported };
          saveDatabase();
          populateSettingsModal();
          refreshAllActiveViews();
        } catch {
          alert("Invalid JSON settings file.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("resetDbBtn").addEventListener("click", () => {
      db = { ...clone(DEFAULT_DB), language: db.language };
      saveDatabase();
      populateSettingsModal();
      refreshAllActiveViews();
    });
  }

  /* =========================================================
     INIT
     ========================================================= */
  function init() {
    applyTranslations();
    renderSetupScreen();
    computeSimulationTimeline();
    bindEvents();
    syncMusicButtonsUI();

    // Auto-play theme background music on load or immediately on first user interaction
    if (db.autoPlayMusic) {
      AudioEngine.startMusic();
      const unlockAudio = () => {
        if (db.autoPlayMusic && !AudioEngine.isUserPaused()) {
          AudioEngine.startMusic();
        }
      };
      document.addEventListener("pointerdown", unlockAudio, { once: true });
      document.addEventListener("keydown", unlockAudio, { once: true });
    }
  }

  init();
})();
