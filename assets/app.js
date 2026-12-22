(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const ayahAudio = $("ayahAudio");
  let level = 1, qIndex = 0, score = 0, muted = false, answered = false;
  let audioContext = null, speechToken = 0, current = null;

  // ---------- penyimpanan bintang terbaik (opsional) ----------
  const store = {
    get(l) { try { return Number(localStorage.getItem("sambungayat.stars." + l)) || 0; } catch (_) { return 0; } },
    set(l, n) { try { localStorage.setItem("sambungayat.stars." + l, String(n)); } catch (_) {} }
  };

  const shuffle = items => {
    const r = [...items];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };

  // ---------- audio ----------
  function stopSpeech() {
    speechToken++;
    stopVoice();
    ayahAudio.pause();
    ayahAudio.removeAttribute("src");
    ayahAudio.load();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    $("audioStatus").textContent = "";
  }
  function speakFallback(text) {
    if (!("speechSynthesis" in window)) { $("audioStatus").textContent = "Audio ayat tidak tersedia (cek koneksi internet)."; return; }
    const voice = window.speechSynthesis.getVoices().find(v => /^ar(?:-|$)/i.test(v.lang));
    if (!voice) { $("audioStatus").textContent = "Audio ayat tidak tersedia (cek koneksi internet)."; return; }
    const token = speechToken;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice.lang; u.voice = voice; u.rate = .8;
    u.onstart = () => { if (token === speechToken) $("audioStatus").textContent = "Membacakan ayat…"; };
    u.onend = () => { if (token === speechToken) $("audioStatus").textContent = ""; };
    u.onerror = () => { if (token === speechToken) $("audioStatus").textContent = "Audio ayat gagal diputar."; };
    window.speechSynthesis.speak(u);
  }
  function playVerse(key, idx) {
    if (muted) { $("audioStatus").textContent = "Suara sedang dibisukan."; return; }
    stopSpeech();
    const s = SURAHS[key];
    const url = `https://everyayah.com/data/Minshawy_Murattal_128kbps/${String(s.number).padStart(3, "0")}${String(idx + 1).padStart(3, "0")}.mp3`;
    ayahAudio.src = url;
    ayahAudio.onerror = () => speakFallback(s.verses[idx][0]);
    ayahAudio.onended = () => { $("audioStatus").textContent = ""; };
    $("audioStatus").textContent = "Menyiapkan audio ayat…";
    const p = ayahAudio.play();
    if (p && p.then) p.then(() => { $("audioStatus").textContent = "Memutar audio ayat…"; })
                      .catch(() => speakFallback(s.verses[idx][0]));
  }
  // ---------- suara otomatis ----------
  const player = new Audio();
  let run = 0;
  function stopVoice() { run++; player.pause(); if ("speechSynthesis" in window) speechSynthesis.cancel(); document.querySelectorAll(".speaking").forEach(e => e.classList.remove("speaking")); }
  function tts(text, lang) {
    return new Promise(done => {
      const v = "speechSynthesis" in window && speechSynthesis.getVoices().find(x => x.lang.toLowerCase().startsWith(lang));
      if (!v || !text) return done();
      const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .8; u.onend = u.onerror = done; speechSynthesis.speak(u);
    });
  }
  // c = {src, text, lang, el}. Jika berkas belum ada, dipakai suara bawaan perangkat (bila tersedia).
  async function playQueue(clips) {
    stopVoice(); const me = run;
    for (const c of clips) {
      if (me !== run) return;
      c.el?.classList.add("speaking");
      const ok = await new Promise(done => { player.onended = () => done(true); player.onerror = () => done(false); player.src = c.src; player.play().catch(() => done(false)); });
      if (me !== run) return;
      if (!ok) await tts(c.text, c.lang);
      c.el?.classList.remove("speaking");
    }
  }
  const say = (name, text) => ({ src: `assets/audio/${name}.mp3`, text, lang: "id" });
  const ayah = (v, el) => {
    for (const s of Object.values(SURAHS)) { const i = s.verses.indexOf(v); if (i >= 0) return { src: `https://everyayah.com/data/Minshawy_Murattal_128kbps/${String(s.number).padStart(3, "0")}${String(i + 1).padStart(3, "0")}.mp3`, el }; }
  };
  let readClips = [];
  function readQuestion() { if (!muted) { stopSpeech(); playQueue(readClips); } }
  function beep(ok) {
    if (muted) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      const t = audioContext.currentTime, o = audioContext.createOscillator(), g = audioContext.createGain();
      o.type = ok ? "sine" : "triangle";
      o.frequency.setValueAtTime(ok ? 523 : 220, t);
      o.frequency.setValueAtTime(ok ? 784 : 175, t + .15);
      g.gain.setValueAtTime(.12, t);
      g.gain.exponentialRampToValueAtTime(.001, t + .35);
      o.connect(g).connect(audioContext.destination);
      o.start(t); o.stop(t + .35);
    } catch (_) { /* tanpa audio, kuis tetap jalan */ }
  }

  // ---------- layar ----------
  function show(id) {
    stopSpeech();
    document.body.dataset.screen = id;
    for (const n of ["startScreen", "levelScreen", "gameScreen", "resultScreen"]) $(n).hidden = n !== id;
    $("homeBtn").hidden = !(id === "gameScreen" || id === "resultScreen");
    window.scrollTo(0, 0);
  }
  function renderLevels() {
    const grid = $("levelGrid");
    grid.replaceChildren();
    for (const [n, L] of Object.entries(LEVELS)) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `level-btn ${L.tone}`;
      const stars = store.get(n);
      b.innerHTML = `<img class="lv-ic" src="assets/img/level${n}.webp" alt="">LEVEL ${n} · ${L.title}<small>${L.info}</small>` +
        (stars ? `<span class="lv-stars" aria-label="${stars} dari 3 bintang">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</span>` : "");
      b.addEventListener("click", () => startLevel(Number(n)));
      grid.append(b);
    }
  }
  function startLevel(n) {
    level = n; qIndex = 0; score = 0;
    $("scoreDisplay").textContent = "0";
    show("gameScreen");
    showQuestion();
  }

  // ---------- soal ----------
  function pickDistractors(key, idx) {
    const surah = SURAHS[key];
    const correct = surah.verses[idx + 1][0];
    const asked = surah.verses[idx][0];
    const used = new Set([correct, asked]);
    const take = list => {
      for (const v of shuffle(list)) if (!used.has(v[0])) { used.add(v[0]); return v; }
      return null;
    };
    const picks = [];
    // Level 3-4: satu pengecoh dari surah yang sama agar lebih menantang.
    if (level >= 3) { const v = take(surah.verses); if (v) picks.push(v); }
    const others = Object.entries(SURAHS).filter(([k]) => k !== key).flatMap(([, s]) => s.verses);
    while (picks.length < 2) { const v = take(others); if (!v) break; picks.push(v); }
    return picks;
  }
  function showQuestion() {
    stopSpeech();
    answered = false;
    $("feedbackBox").hidden = true;
    const [key, idx] = LEVELS[level].q[qIndex];
    const surah = SURAHS[key];
    current = { key, idx };
    $("levelBadge").textContent = `Level ${level}`;
    $("questionNumber").textContent = String(qIndex + 1);
    $("surahBadge").textContent = `Surah ${surah.name} · Ayat ${idx + 1}`;
    $("questionAyah").textContent = surah.verses[idx][0];
    $("questionLatin").textContent = surah.verses[idx][1];
    $("progressFill").style.width = `${(qIndex + 1) * 10}%`;
    $("progressTrack").setAttribute("aria-valuenow", String(qIndex + 1));
    const options = shuffle([{ v: surah.verses[idx + 1], ok: true }, ...pickDistractors(key, idx).map(v => ({ v, ok: false }))]);
    const list = $("optionsContainer");
    list.replaceChildren();
    for (const o of options) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.dataset.ok = o.ok ? "1" : "0";
      const ar = document.createElement("span");
      ar.className = "arabic o-ar"; ar.lang = "ar"; ar.dir = "rtl"; ar.textContent = o.v[0];
      const lat = document.createElement("span");
      lat.className = "o-lat"; lat.textContent = o.v[1];
      b.append(ar, lat);
      b.addEventListener("click", () => answer(b));
      list.append(b);
    }
    const s = SURAHS[key];
    readClips = [say("instruksi", "Dengarkan ayat ini, lalu pilih sambungannya."), ayah(s.verses[idx]),
      ...[...list.children].flatMap((b, n) => [say("pilihan" + (n + 1), "Pilihan " + (n + 1)), ayah(options[n].v, b)])];
    readQuestion();
  }
  function answer(button) {
    if (answered) return;
    answered = true;
    stopSpeech();
    const ok = button.dataset.ok === "1";
    beep(ok);
    if (ok) { score += 10; $("scoreDisplay").textContent = String(score); }
    document.querySelectorAll(".option").forEach(b => {
      b.disabled = true;
      if (b.dataset.ok === "1") { b.classList.add("correct"); if (!ok) b.classList.add("reveal"); }
    });
    if (!ok) button.classList.add("wrong");
    const box = $("feedbackBox");
    box.className = `feedback ${ok ? "ok" : "no"}`;
    $("feedbackText").textContent = ok ? "Hebat! Jawaban benar! 🎉" : "Belum tepat. Ini jawaban yang benar, yuk dengarkan! 😊";
    $("nextBtn").textContent = qIndex === 9 ? "Lihat Hasil ▶" : "Lanjut ▶";
    box.hidden = false;
    if (!muted) playQueue(ok ? [say("benar", "Hebat! Jawabanmu benar.")] : [say("salah", "Belum tepat. Yuk, dengarkan jawaban yang benar."), ayah(SURAHS[current.key].verses[current.idx + 1])]);
    $("nextBtn").focus({ preventScroll: false });
  }
  function next() {
    if (!answered) return;
    qIndex++;
    if (qIndex < 10) showQuestion(); else finish();
  }
  function finish() {
    show("resultScreen");
    const correct = score / 10;
    const stars = score >= 80 ? 3 : score >= 50 ? 2 : 1;
    if (stars > store.get(level)) store.set(level, stars);
    $("finalScore").textContent = String(score);
    $("accuracyText").textContent = `Jawaban benar: ${correct} dari 10 soal`;
    $("starsResult").textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
    $("starsResult").setAttribute("aria-label", `${stars} dari 3 bintang`);
    $("nextLevelBtn").hidden = !LEVELS[level + 1];
    renderLevels();
  }

  // ---------- event ----------
  $("startBtn").addEventListener("click", () => { renderLevels(); show("levelScreen"); });
  $("backBtn").addEventListener("click", () => show("startScreen"));
  $("homeBtn").addEventListener("click", () => { renderLevels(); show("levelScreen"); });
  $("replayBtn").addEventListener("click", () => startLevel(level));
  $("nextLevelBtn").addEventListener("click", () => startLevel(level + 1));
  $("otherLevelBtn").addEventListener("click", () => { renderLevels(); show("levelScreen"); });
  $("playBtn").addEventListener("click", readQuestion);
  $("listenAnswerBtn").addEventListener("click", () => current && playVerse(current.key, current.idx + 1));
  $("nextBtn").addEventListener("click", next);
  $("soundToggle").addEventListener("click", () => {
    muted = !muted;
    if (muted) stopSpeech();
    $("soundOn").hidden = muted;
    $("soundOff").hidden = !muted;
    $("soundToggle").setAttribute("aria-pressed", String(muted));
    $("soundToggle").setAttribute("aria-label", muted ? "Aktifkan suara" : "Bisukan suara");
  });
  if ("speechSynthesis" in window) window.speechSynthesis.getVoices();

  // ---------- offline ----------
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
