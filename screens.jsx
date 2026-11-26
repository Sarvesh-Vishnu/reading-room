// screens.jsx — Home, Library, Results (with analytics), Progress, Ambedkar Spotlight.
const { useState: useS2, useEffect: useE2, useRef: useR2, useMemo: useM2 } = React;

const MODES = [
  { id: "practice",  name: "Practice",    tag: "no pressure",    desc: "Type at your own pace. No clock, no score — just you and the words.", icon: "feather" },
  { id: "test",      name: "Timed Test",  tag: "beat the clock", desc: "A fixed window. Your speed and accuracy revealed only at the end.", icon: "clock" },
  { id: "fun",       name: "Fun Mode",    tag: "streaks & combos", desc: "Build combos, chase clean streaks, feel every correct key land.", icon: "spark" },
  { id: "race",      name: "Multiplayer", tag: "race the room",  desc: "Line up against three readers and race to the final full stop.", icon: "flag" },
];

// ── Icons ──────────────────────────────────────────────────────────────────
function Icon({ name, size = 20 }) {
  const s = { width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "feather": return <svg viewBox="0 0 24 24" {...s}><path d="M20.2 4a5.4 5.4 0 0 0-7.6 0L5 11.5V19h7.5l7.6-7.6a5.4 5.4 0 0 0 0-7.4Z"/><path d="M16 8 8.5 15.5M5 19l4-4"/></svg>;
    case "clock":   return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>;
    case "spark":   return <svg viewBox="0 0 24 24" {...s}><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6Z"/></svg>;
    case "flag":    return <svg viewBox="0 0 24 24" {...s}><path d="M5 21V4m0 1h11l-2 4 2 4H5"/></svg>;
    case "arrow":   return <svg viewBox="0 0 24 24" {...s}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "book":    return <svg viewBox="0 0 24 24" {...s}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM20 18v3H6.5A2.5 2.5 0 0 1 4 18.5"/></svg>;
    case "shuffle": return <svg viewBox="0 0 24 24" {...s}><path d="M16 4h4v4M20 4l-6 6M16 20h4v-4M20 20l-5-5M4 4l5 5M4 20l16-16"/></svg>;
    case "chart":   return <svg viewBox="0 0 24 24" {...s}><path d="M3 17l4-8 4 4 4-6 4 6"/><path d="M3 20h18"/></svg>;
    default: return null;
  }
}

// ── Hero Demo ──────────────────────────────────────────────────────────────
function HeroDemo() {
  const LINES = [
    { t: "Political democracy cannot last unless there lies at the base of it social democracy…", src: "B.R. Ambedkar · Constituent Assembly, 1949" },
    { t: "We, the people of India, having solemnly resolved…", src: "The Preamble · Constitution of India, 1950" },
    { t: "My final words of advice to you is educate, agitate and organize…", src: "B.R. Ambedkar · Nagpur, 1942" },
    { t: "Where the mind is without fear and the head is held high…", src: "Tagore · Gitanjali" },
    { t: "I measure the progress of a community by the degree of progress which women have achieved…", src: "B.R. Ambedkar · Nagpur, 1942" },
    { t: "Long years ago we made a tryst with destiny…", src: "Nehru · 14 August 1947" },
  ];
  const [li, setLi] = useS2(0);
  const [n, setN] = useS2(0);
  const [phase, setPhase] = useS2("type");
  useE2(() => {
    const line = LINES[li].t;
    let to;
    if (phase === "type") {
      if (n < line.length) to = setTimeout(() => setN(n + 1), 36 + Math.random() * 52);
      else to = setTimeout(() => setPhase("hold"), 1800);
    } else if (phase === "hold") {
      to = setTimeout(() => setPhase("erase"), 900);
    } else {
      if (n > 0) to = setTimeout(() => setN(Math.max(0, n - 3)), 13);
      else { setPhase("type"); setLi((li + 1) % LINES.length); }
    }
    return () => clearTimeout(to);
  }, [n, phase, li]);
  const line = LINES[li].t;
  const wpm = 44 + ((li * 9) % 28);
  const isAmbedkar = LINES[li].src.startsWith("B.R. Ambedkar");
  return (
    <div className="hero-demo" aria-hidden="true">
      <div className="hd-card">
        <div className="hd-head">
          <span className="hd-dot"></span>
          <span className="hd-label">live</span>
          <span className="hd-stat">{wpm}<i> wpm</i></span>
        </div>
        <div className="hd-text">
          <span className="hd-typed">{line.slice(0, n)}</span>
          <span className="hd-caret"></span>
          <span className="hd-rest">{line.slice(n)}</span>
        </div>
        <div className="hd-src" style={isAmbedkar ? { color: "var(--civic)" } : {}}>{LINES[li].src}</div>
      </div>
    </div>
  );
}

// ── Ambedkar Spotlight ─────────────────────────────────────────────────────
function AmbedkarSpotlight({ onType }) {
  return (
    <section className="amb-spotlight rise" aria-label="Featured Voice: Dr. B.R. Ambedkar" style={{ animationDelay: "80ms" }}>
      <div className="amb-flag">
        <span className="amb-flag-line"></span>
        <span className="amb-flag-text">Featured Voice</span>
        <span className="amb-flag-line"></span>
      </div>
      <div className="amb-body">
        <div className="amb-left">
          <div className="amb-monogram" aria-hidden="true">BR</div>
          <div className="amb-name">Dr. B.R. Ambedkar</div>
          <div className="amb-years">1891 – 1956</div>
          <div className="amb-roles">Jurist · Economist<br/>Architect of the Constitution</div>
          <div className="amb-three">
            <div className="amb-cmd"><span className="amb-cmd-n">01</span><span className="amb-cmd-w">Educate</span></div>
            <div className="amb-cmd"><span className="amb-cmd-n">02</span><span className="amb-cmd-w">Agitate</span></div>
            <div className="amb-cmd"><span className="amb-cmd-n">03</span><span className="amb-cmd-w">Organize</span></div>
          </div>
          <button className="btn btn-civic" onClick={onType}>Type his words <Icon name="arrow" size={13}/></button>
        </div>
        <div className="amb-right">
          <div className="amb-qmark" aria-hidden="true">"</div>
          <blockquote className="amb-quote">
            <p>Political democracy cannot last unless there lies at the base of it social democracy. What does social democracy mean? It means a way of life which recognises liberty, equality and fraternity as the principles of life.</p>
            <cite>— Constituent Assembly, 25 November 1949</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

// ── Home ───────────────────────────────────────────────────────────────────
function Home({ onMode, onLibrary, onAmbedkar, featured, onFeatured, stats }) {
  return (
    <div className="home">
      <header className="hero rise">
        <div className="hero-main">
          <div className="eyebrow">A typing playground for readers</div>
          <h1 className="display">Type the words<br/>worth <em className="flourish">knowing.</em></h1>
          <p className="lede">
            Sharpen your speed on the finest public-domain writing — the Constitution of India,
            the voices of Dr. Ambedkar, great speeches, classic novels, and a vocabulary you'll keep.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => onMode("test")}>
              Take the test <Icon name="arrow" size={15}/>
            </button>
            <button className="btn" onClick={onLibrary}>Browse the library</button>
          </div>
          {stats && stats.tests > 0 && (
            <div className="hero-stats">
              <span><b>{stats.bestWpm}</b> best wpm</span>
              <span><b>{stats.avgAcc}%</b> avg accuracy</span>
              <span><b>{stats.tests}</b> sessions</span>
            </div>
          )}
        </div>
        <HeroDemo />
      </header>

      <AmbedkarSpotlight onType={onAmbedkar} />

      <section className="mode-grid">
        {MODES.map((m, i) => (
          <button key={m.id} className="mode-card rise" style={{ animationDelay: (i * 70 + 160) + "ms" }} onClick={() => onMode(m.id)}>
            <div className="mode-ic"><Icon name={m.icon} size={22}/></div>
            <div className="mode-tag">{m.tag}</div>
            <div className="mode-name">{m.name}</div>
            <div className="mode-desc">{m.desc}</div>
            <div className="mode-go"><Icon name="arrow" size={16}/></div>
          </button>
        ))}
      </section>

      <section className="featured rise" style={{ animationDelay: "480ms" }}>
        <div className="featured-side">
          <div className="eyebrow">Today's passage</div>
          <div className="featured-title">{featured.title}</div>
          <div className="featured-src">{featured.collection} · {featured.source}</div>
          <p className="featured-note">{featured.note}</p>
          <div className="featured-cta">
            <button className="btn btn-primary" onClick={() => onMode("practice")}>Practice this</button>
            <button className="btn btn-ghost" onClick={onFeatured}><Icon name="shuffle" size={14}/> Surprise me</button>
          </div>
        </div>
        <div className="featured-quote">
          <span className="fq-mark">"</span>
          <p>{featured.text.length > 220 ? featured.text.slice(0, 218).trim() + "…" : featured.text}</p>
        </div>
      </section>
    </div>
  );
}

// ── Library ────────────────────────────────────────────────────────────────
function Library({ onPick, defaultOpen }) {
  const [open, setOpen] = useS2(defaultOpen || LIBRARY[0].id);
  return (
    <div className="library rise">
      <div className="lib-head">
        <div className="eyebrow">The Library</div>
        <h2 className="display" style={{ fontSize: "clamp(34px,5vw,52px)" }}>Choose your <em>text.</em></h2>
        <p className="lede">Every passage is public domain — yours to read, type, and learn by heart.</p>
      </div>
      <div className="collections">
        {LIBRARY.map((c) => (
          <div key={c.id} className={"collection" + (open === c.id ? " is-open" : "") + (c.id === "ambedkar" ? " is-ambedkar" : "")}>
            <button className="col-head" onClick={() => setOpen(open === c.id ? null : c.id)}>
              <div>
                <div className={"col-name " + (c.accent === "civic" ? "is-civic" : "")}>{c.collection}</div>
                <div className="col-blurb">{c.blurb}</div>
              </div>
              <div className="col-meta">
                <span>{c.passages.length} {c.isVocab ? "sets" : "passages"}</span>
                <span className="col-chev"><Icon name="arrow" size={15}/></span>
              </div>
            </button>
            <div className="col-body">
              <div className="col-body-inner">
                {c.passages.map((p) => {
                  const full = ALL_PASSAGES.find((x) => x.id === p.id);
                  const len = full.text.length;
                  return (
                    <button key={p.id} className="passage-row" onClick={() => onPick(full)}>
                      <div className="pr-main">
                        <div className="pr-title">{p.title}</div>
                        <div className="pr-src">{p.source}</div>
                        {c.isVocab && <div className="pr-words">{p.words.map(w => w.word).join(" · ")}</div>}
                        {p.note && !c.isVocab && <div className="pr-words">{p.note}</div>}
                      </div>
                      <div className="pr-len">{c.isVocab ? p.words.length + " words" : len + " chars"}</div>
                      <div className="pr-go"><Icon name="arrow" size={15}/></div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Analytics: WPM Chart ───────────────────────────────────────────────────
function WpmChart({ samples, avgWpm }) {
  if (!samples || samples.length < 2) {
    return <div className="chart-empty">Type more to generate your speed curve.</div>;
  }

  const VW = 500, VH = 130;
  const pad = { t: 14, r: 38, b: 30, l: 44 };
  const iW = VW - pad.l - pad.r;
  const iH = VH - pad.t - pad.b;

  const maxMs = samples[samples.length - 1].ms;
  const allWpms = samples.map(s => s.wpm);
  const rawMax = Math.max(...allWpms, avgWpm + 5);
  const rawMin = Math.max(0, Math.min(...allWpms, avgWpm - 5));
  const topWpm = Math.ceil(rawMax * 1.08 / 10) * 10;
  const botWpm = Math.max(0, Math.floor(rawMin * 0.92 / 10) * 10);
  const range = Math.max(topWpm - botWpm, 10);

  const px = ms => pad.l + (ms / maxMs) * iW;
  const py = wpm => pad.t + iH - ((wpm - botWpm) / range) * iH;

  const pts = samples.map(s => [px(s.ms), py(s.wpm)]);

  // Smooth cubic bezier path
  let linePath = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const cx = (pts[i - 1][0] + pts[i][0]) / 2;
    linePath += ` C ${cx},${pts[i - 1][1]} ${cx},${pts[i][1]} ${pts[i][0]},${pts[i][1]}`;
  }
  const areaPath = linePath + ` L ${pts[pts.length - 1][0]},${pad.t + iH} L ${pts[0][0]},${pad.t + iH} Z`;

  const avgY = py(avgWpm);
  const gridVals = [botWpm, Math.round((botWpm + topWpm) / 2), topWpm];

  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} className="wpm-svg">
      {/* Grid lines */}
      {gridVals.map(v => (
        <g key={v}>
          <line x1={pad.l} y1={py(v)} x2={VW - pad.r} y2={py(v)}
                stroke="var(--line)" strokeWidth="0.7" />
          <text x={pad.l - 6} y={py(v) + 3.5} textAnchor="end" fontSize="8.5"
                fill="var(--ink-faint)" fontFamily="'JetBrains Mono', monospace">{v}</text>
        </g>
      ))}
      {/* Avg dashed line */}
      <line x1={pad.l} y1={avgY} x2={VW - pad.r} y2={avgY}
            stroke="var(--accent)" strokeWidth="0.9" strokeDasharray="4 3" strokeOpacity="0.4" />
      <text x={VW - pad.r + 5} y={avgY + 3.5} fontSize="7.5" fill="var(--accent)" fillOpacity="0.55"
            fontFamily="'JetBrains Mono', monospace">avg</text>
      {/* Area fill */}
      <path d={areaPath} fill="var(--accent)" fillOpacity="0.07" />
      {/* Main line */}
      <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round" />
      {/* Sample dots */}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.8" fill="var(--accent)" />
      ))}
      {/* X axis */}
      <line x1={pad.l} y1={pad.t + iH} x2={VW - pad.r} y2={pad.t + iH}
            stroke="var(--line)" strokeWidth="0.7" />
      <text x={pad.l} y={VH - 4} textAnchor="middle" fontSize="8" fill="var(--ink-faint)"
            fontFamily="'JetBrains Mono', monospace">0s</text>
      <text x={VW - pad.r} y={VH - 4} textAnchor="end" fontSize="8" fill="var(--ink-faint)"
            fontFamily="'JetBrains Mono', monospace">{(maxMs / 1000).toFixed(0)}s</text>
    </svg>
  );
}

// ── Analytics: Error Map ───────────────────────────────────────────────────
function ErrorMap({ errorMap, totalErrors }) {
  const entries = Object.entries(errorMap || {})
    .filter(([ch]) => ch.trim().length > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  if (!totalErrors || totalErrors === 0 || entries.length === 0) {
    return (
      <div className="error-clean">
        <span className="ec-check">✓</span>
        <span className="ec-text">No errors — clean run!</span>
      </div>
    );
  }

  const max = entries[0][1];
  return (
    <div className="error-map">
      {entries.map(([ch, count]) => (
        <div key={ch} className="em-item">
          <span className="em-char">{ch}</span>
          <div className="em-track">
            <div className="em-fill" style={{ width: (count / max * 100) + "%" }}></div>
          </div>
          <span className="em-count">×{count}</span>
        </div>
      ))}
    </div>
  );
}

// ── Results ────────────────────────────────────────────────────────────────
function Results({ stats, passage, mode, raceResult, onAgain, onLibrary, onShare, shared, personalBest }) {
  const grade = stats.wpm >= 70 ? "Masterful" : stats.wpm >= 50 ? "Fluent" : stats.wpm >= 35 ? "Steady" : "Finding your rhythm";
  const secs = (stats.timeMs / 1000).toFixed(1);

  const peakWpm = stats.wpmSamples && stats.wpmSamples.length > 0
    ? Math.max(...stats.wpmSamples.map(s => s.wpm))
    : stats.wpm;

  const consistency = (() => {
    const s = stats.wpmSamples || [];
    if (s.length < 3) return null;
    const mean = s.reduce((a, x) => a + x.wpm, 0) / s.length;
    const stdDev = Math.sqrt(s.reduce((a, x) => a + (x.wpm - mean) ** 2, 0) / s.length);
    if (stdDev < 8)  return { label: "Consistent",  color: "var(--accent)" };
    if (stdDev < 18) return { label: "Steady",       color: "var(--gold)" };
    return              { label: "Variable pace", color: "var(--ink-faint)" };
  })();

  return (
    <div className="results rise">
      <div className="eyebrow">{mode === "race" ? "Race complete" : "Session complete"}</div>
      <div className="res-grade display" style={{ fontSize: "clamp(32px,5vw,52px)" }}>{grade}<em>.</em></div>

      {mode === "race" && raceResult && (
        <div className="res-place">
          You finished <b>{["1st","2nd","3rd"][raceResult.place - 1] || raceResult.place + "th"}</b> of {raceResult.total}
        </div>
      )}

      <div className="res-grid">
        <div className="res-stat res-stat-hero">
          <div className="rs-num">{stats.wpm}</div>
          <div className="rs-lbl">words / min</div>
        </div>
        <div className="res-stat">
          <div className="rs-num">{stats.accuracy}<i>%</i></div>
          <div className="rs-lbl">accuracy</div>
        </div>
        <div className="res-stat">
          <div className="rs-num">{stats.errors}</div>
          <div className="rs-lbl">errors</div>
        </div>
        <div className="res-stat">
          <div className="rs-num">{secs}<i>s</i></div>
          <div className="rs-lbl">time</div>
        </div>
      </div>

      {personalBest != null && (
        <div className="res-pb">
          {personalBest === 0
            ? "First session — your baseline is set."
            : `New personal best — ${personalBest} wpm faster than before.`}
        </div>
      )}

      {/* Analytics */}
      <div className="res-analysis">
        <div className="ra-panel">
          <div className="ra-label">Speed over time</div>
          <WpmChart samples={stats.wpmSamples} avgWpm={stats.wpm} />
          <div className="ra-badges">
            {consistency && (
              <span className="ra-badge" style={{ color: consistency.color, borderColor: "currentColor" }}>
                {consistency.label}
              </span>
            )}
            {peakWpm > stats.wpm + 3 && (
              <span className="ra-badge">Peak {peakWpm} wpm</span>
            )}
            <span className="ra-badge">{stats.chars} chars</span>
          </div>
        </div>
        <div className="ra-panel ra-errors">
          <div className="ra-label">Trouble characters</div>
          <ErrorMap errorMap={stats.errorMap} totalErrors={stats.errors} />
        </div>
      </div>

      <div className="res-passage">
        <span className="rp-label">You typed</span>
        <div className="rp-title">{passage.title} <em>— {passage.source}</em></div>
      </div>

      <div className="res-cta">
        <button className="btn btn-primary" onClick={onAgain}>Type again</button>
        <button className="btn" onClick={onShare}>{shared ? "Link copied ✓" : "Share as challenge"}</button>
        <button className="btn btn-ghost" onClick={onLibrary}>Pick another text</button>
      </div>
    </div>
  );
}

// ── Progress: session trend chart ──────────────────────────────────────────
function TrendChart({ sessions }) {
  if (!sessions || sessions.length < 2) return null;

  const VW = 500, VH = 100;
  const pad = { t: 12, r: 14, b: 28, l: 44 };
  const iW = VW - pad.l - pad.r;
  const iH = VH - pad.t - pad.b;

  const wpms = sessions.map(s => s.wpm);
  const topWpm = Math.ceil(Math.max(...wpms) * 1.1 / 10) * 10;
  const botWpm = Math.max(0, Math.floor(Math.min(...wpms) * 0.9 / 10) * 10);
  const range = Math.max(topWpm - botWpm, 10);
  const n = sessions.length;

  const px = i => pad.l + (n > 1 ? (i / (n - 1)) * iW : iW / 2);
  const py = w => pad.t + iH - ((w - botWpm) / range) * iH;

  const pts = sessions.map((s, i) => [px(i), py(s.wpm)]);

  let path = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const cx = (pts[i - 1][0] + pts[i][0]) / 2;
    path += ` C ${cx},${pts[i - 1][1]} ${cx},${pts[i][1]} ${pts[i][0]},${pts[i][1]}`;
  }
  const area = path + ` L ${pts[pts.length - 1][0]},${pad.t + iH} L ${pts[0][0]},${pad.t + iH} Z`;

  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} className="trend-svg">
      {[botWpm, topWpm].map(v => (
        <g key={v}>
          <line x1={pad.l} y1={py(v)} x2={VW - pad.r} y2={py(v)} stroke="var(--line)" strokeWidth="0.6" />
          <text x={pad.l - 5} y={py(v) + 3} textAnchor="end" fontSize="8"
                fill="var(--ink-faint)" fontFamily="'JetBrains Mono', monospace">{v}</text>
        </g>
      ))}
      <path d={area} fill="var(--accent)" fillOpacity="0.07" />
      <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="var(--accent)" />
      ))}
      <line x1={pad.l} y1={pad.t + iH} x2={VW - pad.r} y2={pad.t + iH} stroke="var(--line)" strokeWidth="0.6" />
      <text x={pad.l} y={VH - 4} textAnchor="middle" fontSize="7.5" fill="var(--ink-faint)"
            fontFamily="'JetBrains Mono', monospace">1st</text>
      <text x={VW - pad.r} y={VH - 4} textAnchor="end" fontSize="7.5" fill="var(--ink-faint)"
            fontFamily="'JetBrains Mono', monospace">{n}th</text>
    </svg>
  );
}

// ── Progress Dashboard ─────────────────────────────────────────────────────
function Progress({ sessions, onHome }) {
  if (!sessions || sessions.length === 0) {
    return (
      <div className="progress rise" style={{ paddingTop: 48, textAlign: "center" }}>
        <div className="eyebrow" style={{ justifyContent: "center" }}>Your Progress</div>
        <h2 className="display" style={{ fontSize: "clamp(32px,5vw,48px)" }}>Nothing yet.</h2>
        <p className="lede" style={{ margin: "18px auto 0", textAlign: "center" }}>
          Complete a typing session to start tracking your progress.
        </p>
        <button className="btn btn-primary" onClick={onHome} style={{ marginTop: 32 }}>
          Start typing <Icon name="arrow" size={14}/>
        </button>
      </div>
    );
  }

  const bestWpm  = Math.max(...sessions.map(s => s.wpm));
  const avgWpm   = Math.round(sessions.reduce((a, s) => a + s.wpm, 0) / sessions.length);
  const avgAcc   = Math.round(sessions.reduce((a, s) => a + s.accuracy, 0) / sessions.length);
  const recent   = [...sessions].reverse().slice(0, 15);

  // Aggregate error map across all sessions
  const aggErrors = {};
  sessions.forEach(s => {
    Object.entries(s.errorMap || {}).forEach(([ch, n]) => {
      aggErrors[ch] = (aggErrors[ch] || 0) + n;
    });
  });
  const totalAggErrors = Object.values(aggErrors).reduce((a, n) => a + n, 0);

  const modeLabel = { practice: "Practice", test: "Timed", fun: "Fun", race: "Race" };

  return (
    <div className="progress rise">
      <div className="eyebrow">Your Progress</div>
      <h2 className="display" style={{ fontSize: "clamp(32px,5vw,48px)" }}>Keep <em>typing.</em></h2>

      {/* Summary tiles */}
      <div className="prog-tiles">
        <div className="prog-tile prog-tile-hero">
          <div className="pt-num">{bestWpm}</div>
          <div className="pt-lbl">best wpm</div>
        </div>
        <div className="prog-tile">
          <div className="pt-num">{avgWpm}</div>
          <div className="pt-lbl">avg wpm</div>
        </div>
        <div className="prog-tile">
          <div className="pt-num">{avgAcc}<i>%</i></div>
          <div className="pt-lbl">avg accuracy</div>
        </div>
        <div className="prog-tile">
          <div className="pt-num">{sessions.length}</div>
          <div className="pt-lbl">sessions</div>
        </div>
      </div>

      {/* WPM trend */}
      {sessions.length >= 3 && (
        <div className="prog-trend card">
          <div className="prog-chart-hd">WPM across sessions</div>
          <TrendChart sessions={sessions.slice(-30)} />
        </div>
      )}

      {/* Two-col: recent sessions + cumulative errors */}
      <div className="prog-lower">
        <div className="prog-history">
          <div className="prog-section-hd">Recent sessions</div>
          {recent.map((s, i) => (
            <div key={i} className="prog-row">
              <div className="pr-info">
                <div className="pr-ptitle">{s.passageTitle}</div>
                <div className="pr-pmeta">
                  <span className="pr-mode">{modeLabel[s.mode] || s.mode}</span>
                  <span className="pr-sep">·</span>
                  <span className="pr-date">
                    {new Date(s.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </span>
                </div>
              </div>
              <div className="pr-scores">
                <span className="pr-wpm">{s.wpm}<i> wpm</i></span>
                <span className="pr-acc">{s.accuracy}%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="prog-weak">
          <div className="prog-section-hd">Weakest characters</div>
          <ErrorMap errorMap={aggErrors} totalErrors={totalAggErrors} />
          {totalAggErrors === 0 && (
            <p style={{ fontFamily: "var(--font-read)", fontSize: 15, color: "var(--ink-soft)", marginTop: 12 }}>
              No errors across all sessions.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Home, Library, Results, Progress, Icon, MODES, AmbedkarSpotlight, WpmChart, ErrorMap, TrendChart });
