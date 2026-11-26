// session.jsx — wraps TypingSurface with mode-specific chrome.
const { useState: useS3, useEffect: useE3, useRef: useR3, useCallback: useC3 } = React;

function Session({ passage, mode, settings, onComplete, onExit, onPickNew, personalBestWpm = 0 }) {
  const [resetKey, setResetKey] = useS3(0);
  const [progress, setProgress] = useS3(0);
  const [started, setStarted] = useS3(false);

  const [combo, setCombo] = useS3(0);
  const [maxCombo, setMaxCombo] = useS3(0);
  const [pop, setPop] = useS3(null);
  const lastLenRef = useR3(0);

  const text = passage.text;
  const timeLimit = mode === "test" ? settings.testLength : 0;

  const restart = () => { setResetKey((k) => k + 1); setProgress(0); setStarted(false); setCombo(0); setMaxCombo(0); lastLenRef.current = 0; };
  useE3(() => { restart(); }, [passage.id, mode]);

  const handleProgress = useC3((p) => {
    setProgress(p.progress);
    if (mode === "fun") {
      const len = p.typed.length;
      if (len > lastLenRef.current) {
        const idx = len - 1;
        const correct = charsMatch(text[idx], p.typed[idx]);
        if (correct) {
          setCombo((c) => { const n = c + 1; setMaxCombo((m) => Math.max(m, n)); if (n > 0 && n % 10 === 0) firePop(n); return n; });
        } else { setCombo(0); }
      }
      lastLenRef.current = len;
    }
  }, [mode, text]);

  function firePop(n) {
    setPop(n); setTimeout(() => setPop(null), 900);
  }

  const handleComplete = (stats) => {
    onComplete({ ...stats, maxCombo }, mode);
  };

  const modeName = ({ practice: "Practice", test: "Timed Test", fun: "Fun Mode", race: "Multiplayer" })[mode];

  if (mode === "race") {
    return <RaceSession passage={passage} settings={settings} resetKey={resetKey}
      onProgress={handleProgress} onComplete={handleComplete}
      onRestart={restart} onExit={onExit} onPickNew={onPickNew} progress={progress} />;
  }

  return (
    <div className="session rise">
      <div className="sess-bar">
        <div className="sess-meta">
          <span className="sess-mode">{modeName}</span>
          <span className="sess-dot">·</span>
          <span className="sess-pasg">{passage.title}</span>
          <span className="sess-src">{passage.source}</span>
        </div>
        <div className="sess-actions">
          <button className="btn btn-ghost sm" onClick={restart} title="Restart (Tab)">↻ Restart</button>
          <button className="btn btn-ghost sm" onClick={onPickNew}>Change text</button>
          <button className="btn btn-ghost sm" onClick={onExit}>Exit</button>
        </div>
      </div>

      {passage.isVocab && <VocabRail passage={passage} progress={progress} />}

      {mode === "fun" && (
        <div className="fun-hud">
          <div className={"combo" + (combo > 0 ? " on" : "")}>
            <span className="combo-x">×</span><span className="combo-n">{combo}</span>
            <span className="combo-lbl">streak</span>
          </div>
          {pop && <div className="combo-pop" key={pop}>{pop} clean! 🔥</div>}
          <div className="fun-flames">{"🔥".repeat(Math.min(5, Math.floor(combo / 10)))}</div>
        </div>
      )}

      <div className={"sess-stage card" + (mode === "fun" && combo >= 20 ? " is-hot" : "")}>
        <TypingSurface
          text={text}
          timeLimit={timeLimit}
          sound={settings.sound}
          showLiveWpm={mode === "practice" ? settings.showLiveWpm : true}
          resetKey={resetKey}
          personalBestWpm={mode === "race" ? 0 : personalBestWpm}
          onStart={() => setStarted(true)}
          onProgress={handleProgress}
          onComplete={handleComplete}
          onRestart={restart}
        />
      </div>

      <div className="sess-foot">
        <span className="kbd-hint"><kbd>Tab</kbd> restart · <kbd>Esc</kbd> exit</span>
        {mode === "practice" && <span className="kbd-hint">Practice mode — take your time.</span>}
      </div>
    </div>
  );
}

function VocabRail({ passage, progress }) {
  const words = passage.words;
  const typedCount = Math.floor(progress * passage.text.length);
  let acc = 0, current = 0;
  for (let i = 0; i < words.length; i++) {
    acc += words[i].word.length + 1;
    if (typedCount < acc) { current = i; break; }
    current = i;
  }
  return (
    <div className="vocab-rail card">
      <div className="vr-now">
        <span className="vr-word">{words[current].word}</span>
        <span className="vr-mean">{words[current].meaning}</span>
      </div>
      <div className="vr-dots">
        {words.map((w, i) => <span key={i} className={"vr-dot" + (i < current ? " done" : i === current ? " here" : "")}></span>)}
      </div>
    </div>
  );
}

function RaceSession({ passage, settings, resetKey, onProgress, onComplete, onRestart, onExit, onPickNew, progress }) {
  const [racers, setRacers] = useS3([]);
  const [racing, setRacing] = useS3(false);
  const [countdown, setCountdown] = useS3(0);
  const startRef = useR3(null);

  useE3(() => {
    setRacers(BOTS.map((b) => ({ ...b, progress: 0, finished: false, finishMs: 0 })));
    setRacing(false); setCountdown(3); startRef.current = null;
  }, [passage.id, resetKey]);

  useE3(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => {
      if (countdown === 1) { setCountdown(0); setRacing(true); startRef.current = performance.now(); }
      else setCountdown((c) => c - 1);
    }, 800);
    return () => clearTimeout(t);
  }, [countdown]);

  useE3(() => {
    if (!racing) return;
    let raf;
    const total = passage.text.length;
    const step = () => {
      const elapsed = (performance.now() - startRef.current) / 60000;
      setRacers((prev) => prev.map((r) => {
        if (r.finished) return r;
        const wobble = 0.92 + 0.16 * Math.sin(elapsed * 60 * (1 + r.wpm / 120) + r.wpm);
        const chars = r.wpm * 5 * elapsed * wobble;
        const prog = Math.min(1, chars / total);
        if (prog >= 1) return { ...r, progress: 1, finished: true, finishMs: performance.now() - startRef.current };
        return { ...r, progress: prog };
      }));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [racing, passage.text.length]);

  const handleComplete = (stats) => {
    const myMs = stats.timeMs;
    const ahead = racers.filter((r) => r.finished && r.finishMs < myMs).length;
    const place = ahead + 1;
    onComplete({ ...stats, raceResult: { place, total: racers.length + 1 } }, "race");
  };

  return (
    <div className="session race rise">
      <div className="sess-bar">
        <div className="sess-meta">
          <span className="sess-mode">Multiplayer</span>
          <span className="sess-dot">·</span>
          <span className="sess-pasg">{passage.title}</span>
        </div>
        <div className="sess-actions">
          <button className="btn btn-ghost sm" onClick={onRestart}>↻ Rematch</button>
          <button className="btn btn-ghost sm" onClick={onPickNew}>Change text</button>
          <button className="btn btn-ghost sm" onClick={onExit}>Exit</button>
        </div>
      </div>

      <div className="track card">
        <div className="lane lane-me">
          <div className="lane-head"><span className="lane-name">You</span><span className="lane-pct">{Math.round(progress * 100)}%</span></div>
          <div className="lane-rail"><div className="lane-fill me" style={{ width: (progress * 100) + "%" }}><span className="lane-token">✦</span></div></div>
        </div>
        {racers.map((r) => (
          <div className="lane" key={r.id}>
            <div className="lane-head"><span className="lane-name" style={{ color: r.color }}>{r.name}</span><span className="lane-pct">{r.finished ? "done" : Math.round(r.progress * 100) + "%"}</span></div>
            <div className="lane-rail"><div className="lane-fill" style={{ width: (r.progress * 100) + "%", background: r.color }}><span className="lane-token">●</span></div></div>
          </div>
        ))}
      </div>

      <div className={"sess-stage card" + (countdown > 0 ? " is-locked" : "")}>
        {countdown > 0 && <div className="race-count"><span key={countdown}>{countdown}</span></div>}
        <TypingSurface
          text={passage.text}
          sound={settings.sound}
          showLiveWpm={true}
          paused={countdown > 0}
          resetKey={resetKey}
          onProgress={onProgress}
          onComplete={handleComplete}
          onRestart={onRestart}
        />
      </div>
    </div>
  );
}

Object.assign(window, { Session });
