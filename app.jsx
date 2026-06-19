// app.jsx — shell, routing, session persistence, tweaks.
const { useState: useA, useEffect: useEA, useCallback: useCA, useLayoutEffect: useLA } = React;

const TWEAK_DEFAULTS = {
  "theme": "paper",
  "accent": "#0c7a52",
  "readFont": "serif",
  "readSize": 30,
  "testLength": 30,
  "sound": true,
};

const LS_KEY      = "reading-room-stats-v1";
const LS_SESSIONS = "reading-room-sessions-v1";

function loadStats() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || { tests: 0, bestWpm: 0, accSum: 0 }; }
  catch (e) { return { tests: 0, bestWpm: 0, accSum: 0 }; }
}
function saveStats(s) { try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) {} }

function loadSessions() {
  try { return JSON.parse(localStorage.getItem(LS_SESSIONS)) || []; }
  catch (e) { return []; }
}
function saveSessions(list) { try { localStorage.setItem(LS_SESSIONS, JSON.stringify(list)); } catch (e) {} }

const FONT_MAP = {
  serif: '"Newsreader", Georgia, serif',
  mono:  '"JetBrains Mono", ui-monospace, monospace',
};

function App() {
  const [t, setTweak]  = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = useA("home");
  const [mode, setMode]   = useA("test");
  const [passage, setPassage] = useA(() => getPassage("ambedkar-democracy"));
  const [featured, setFeatured] = useA(() => randomAmbedkarPassage());
  const [result, setResult]     = useA(null);
  const [statStore, setStatStore] = useA(loadStats);
  const [sessions, setSessions]   = useA(loadSessions);
  const [shared, setShared]       = useA(false);
  const [libraryDefaultOpen, setLibraryDefaultOpen] = useA(null);

  useLA(() => {
    const enable = () => { if (!document.hidden) document.documentElement.classList.add("motion"); };
    enable();
    document.addEventListener("visibilitychange", enable);
    return () => document.removeEventListener("visibilitychange", enable);
  }, []);

  useLA(() => {
    document.documentElement.setAttribute("data-theme", t.theme === "study" ? "dark" : "light");
    document.documentElement.style.setProperty("--read-size", t.readSize + "px");
    document.documentElement.style.setProperty("--font-read", FONT_MAP[t.readFont] || FONT_MAP.serif);
    if (t.accent && t.accent !== "#0c7a52") document.documentElement.style.setProperty("--accent", t.accent);
    else document.documentElement.style.removeProperty("--accent");
  }, [t.theme, t.readSize, t.readFont, t.accent]);

  useEA(() => {
    const m = location.hash.match(/challenge=([\w-]+)/);
    if (m) { const p = getPassage(m[1]); if (p) { setPassage(p); setMode("test"); setRoute("session"); } }
  }, []);

  useEA(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && (route === "session" || route === "results")) setRoute("home");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [route]);

  const startMode   = useCA((m) => { setMode(m); setRoute("session"); }, []);
  const pickPassage = useCA((p) => { setPassage(p); setMode("practice"); setRoute("session"); }, []);

  const startAmbedkar = useCA(() => {
    setPassage(getPassage("ambedkar-democracy"));
    setMode("practice");
    setRoute("session");
  }, []);

  const goToAmbedkarLibrary = useCA(() => {
    setLibraryDefaultOpen("ambedkar");
    setRoute("library");
  }, []);

  const onComplete = useCA((stats, m) => {
    // Determine personal best delta before updating store
    const prevBest = statStore.bestWpm;
    const pbDelta  = prevBest === 0 ? 0 : stats.wpm > prevBest ? stats.wpm - prevBest : null;

    setResult({ stats, mode: m, raceResult: stats.raceResult, passage, pbDelta });

    // Update summary stats
    setStatStore((prev) => {
      const next = {
        tests:  prev.tests + 1,
        bestWpm: Math.max(prev.bestWpm, stats.wpm),
        accSum: prev.accSum + stats.accuracy,
      };
      saveStats(next);
      return next;
    });

    // Persist full session record
    setSessions((prev) => {
      const col = (ALL_PASSAGES.find(p => p.id === passage.id) || {}).collectionId || "";
      const record = {
        date:          new Date().toISOString(),
        passageId:     passage.id,
        passageTitle:  passage.title,
        passageSource: passage.source,
        collectionId:  col,
        mode:          m,
        wpm:           stats.wpm,
        accuracy:      stats.accuracy,
        errors:        stats.errors,
        timeMs:        stats.timeMs,
        errorMap:      stats.errorMap || {},
      };
      const next = [...prev, record];
      saveSessions(next);
      return next;
    });

    setShared(false);
    setRoute("results");
  }, [passage, statStore.bestWpm]);

  const onShare = useCA(() => {
    const url = location.origin + location.pathname + "#challenge=" + passage.id;
    try { navigator.clipboard.writeText(url); } catch (e) {}
    setShared(true);
  }, [passage]);

  const homeStats = {
    tests:   statStore.tests,
    bestWpm: statStore.bestWpm,
    avgAcc:  statStore.tests ? Math.round(statStore.accSum / statStore.tests) : 0,
  };

  return (
    <div className="app">
      <div className="topbar">
        <div className="brand" onClick={() => setRoute("home")}>
          <span className="brand-mark">The Typing <em>Room</em></span>
          <span className="brand-sub">type · read · learn</span>
        </div>
        <nav className="nav">
          <button className={"nav-link" + (route === "home"     ? " active" : "")} onClick={() => setRoute("home")}>Home</button>
          <button className={"nav-link" + (route === "library"  ? " active" : "")} onClick={() => { setLibraryDefaultOpen(null); setRoute("library"); }}>Library</button>
          <button className="nav-link" style={{ color: "var(--civic)" }} onClick={goToAmbedkarLibrary}>Dr. Ambedkar</button>
          <button className={"nav-link" + (route === "progress" ? " active" : "")} onClick={() => setRoute("progress")}>Progress</button>
          <button className="nav-link" onClick={() => startMode("test")}>Take the test</button>
        </nav>
      </div>

      {route === "home" && (
        <Home
          onMode={startMode}
          onLibrary={() => setRoute("library")}
          onAmbedkar={startAmbedkar}
          featured={featured}
          onFeatured={() => setFeatured(randomPassage(featured.id))}
          stats={homeStats}
        />
      )}
      {route === "library" && (
        <Library
          onPick={pickPassage}
          defaultOpen={libraryDefaultOpen}
        />
      )}
      {route === "session" && (
        <Session
          passage={passage}
          mode={mode}
          settings={{ testLength: t.testLength, sound: t.sound }}
          personalBestWpm={statStore.bestWpm}
          onComplete={onComplete}
          onExit={() => setRoute("home")}
          onPickNew={() => setRoute("library")}
        />
      )}
      {route === "results" && result && (
        <Results
          stats={result.stats}
          passage={result.passage}
          mode={result.mode}
          raceResult={result.raceResult}
          shared={shared}
          personalBest={result.pbDelta}
          onAgain={() => setRoute("session")}
          onLibrary={() => setRoute("library")}
          onShare={onShare}
        />
      )}
      {route === "progress" && (
        <Progress
          sessions={sessions}
          onHome={() => setRoute("home")}
        />
      )}

      <TweaksPanel>
        <TweakSection label="Reading" />
        <TweakRadio   label="Theme"    value={t.theme}    options={["paper", "study"]} onChange={(v) => setTweak("theme", v)} />
        <TweakColor   label="Accent"   value={t.accent}   options={["#0c7a52", "#b0573a", "#2f5fb0", "#7a4fa0"]} onChange={(v) => setTweak("accent", v)} />
        <TweakRadio   label="Type"     value={t.readFont} options={["serif", "mono"]} onChange={(v) => setTweak("readFont", v)} />
        <TweakSlider  label="Text size" value={t.readSize} min={22} max={40} step={1} unit="px" onChange={(v) => setTweak("readSize", v)} />
        <TweakSection label="Test" />
        <TweakSelect  label="Timed length" value={String(t.testLength)}
          options={[{ value: "15", label: "15 sec" }, { value: "30", label: "30 sec" }, { value: "60", label: "60 sec" }, { value: "120", label: "2 min" }]}
          onChange={(v) => setTweak("testLength", parseInt(v, 10))} />
        <TweakToggle  label="Key sounds" value={t.sound} onChange={(v) => setTweak("sound", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
