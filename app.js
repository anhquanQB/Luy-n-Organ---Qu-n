const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const NOTE_VI = {
  C: "Đô", "C#": "Đô#", D: "Rê", "D#": "Rê#", E: "Mi", F: "Fa",
  "F#": "Fa#", G: "Sol", "G#": "Sol#", A: "La", "A#": "La#", B: "Si"
};

const PRESETS = {
  scale_c: [
    { type: "note", midis: [60], sustain: false, tip: "C4 (Đô 4) • Ngón 1 • Dòng phụ dưới khóa Sol" },
    { type: "note", midis: [62], sustain: false, tip: "D4 (Rê 4) • Ngón 2 • Ngay dưới dòng 1" },
    { type: "note", midis: [64], sustain: false, tip: "E4 (Mi 4) • Ngón 3 • Dòng kẻ 1" },
    { type: "note", midis: [65], sustain: false, tip: "F4 (Fa 4) • Ngón 1 (luồn) • Khe 1" },
    { type: "note", midis: [67], sustain: false, tip: "G4 (Sol 4) • Ngón 2 • Khe 2" },
    { type: "note", midis: [69], sustain: false, tip: "A4 (La 4) • Ngón 3 • Khe 2" },
    { type: "note", midis: [71], sustain: false, tip: "B4 (Si 4) • Ngón 4 • Dòng kẻ 3" },
    { type: "note", midis: [72], sustain: true, tip: "C5 (Đô 5) • Ngón 5 • NGÂN rồi nhả" }
  ],
  twinkle: [
    { type: "note", midis: [60], sustain: false, tip: "C4 (Đô 4) • Ngón 1" },
    { type: "note", midis: [60], sustain: false, tip: "C4 (Đô 4) • Ngón 1" },
    { type: "note", midis: [67], sustain: false, tip: "G4 (Sol 4) • Ngón 5" },
    { type: "note", midis: [67], sustain: false, tip: "G4 (Sol 4) • Ngón 5" },
    { type: "note", midis: [69], sustain: false, tip: "A4 (La 4) • Ngón 5" },
    { type: "note", midis: [69], sustain: false, tip: "A4 (La 4) • Ngón 5" },
    { type: "note", midis: [67], sustain: true, tip: "G4 (Sol 4) • NGÂN" },
    { type: "rest", midis: [], sustain: false, tip: "NGẮT QUÃNG • Giữ im lặng" },
    { type: "note", midis: [65], sustain: false, tip: "F4 (Fa 4) • Ngón 4" },
    { type: "note", midis: [65], sustain: false, tip: "F4 (Fa 4) • Ngón 4" },
    { type: "note", midis: [64], sustain: false, tip: "E4 (Mi 4) • Ngón 3" },
    { type: "note", midis: [64], sustain: false, tip: "E4 (Mi 4) • Ngón 3" },
    { type: "note", midis: [62], sustain: false, tip: "D4 (Rê 4) • Ngón 2" },
    { type: "note", midis: [62], sustain: false, tip: "D4 (Rê 4) • Ngón 2" },
    { type: "note", midis: [60], sustain: true, tip: "C4 (Đô 4) • NGÂN kết" }
  ],
  ode: [
    { type: "note", midis: [64], sustain: false, tip: "E4 • Ngón 3" },
    { type: "note", midis: [64], sustain: false, tip: "E4 • Ngón 3" },
    { type: "note", midis: [65], sustain: false, tip: "F4 • Ngón 4" },
    { type: "note", midis: [67], sustain: false, tip: "G4 • Ngón 5" },
    { type: "note", midis: [67], sustain: false, tip: "G4 • Ngón 5" },
    { type: "note", midis: [65], sustain: false, tip: "F4 • Ngón 4" },
    { type: "note", midis: [64], sustain: false, tip: "E4 • Ngón 3" },
    { type: "note", midis: [62], sustain: false, tip: "D4 • Ngón 2" },
    { type: "note", midis: [60], sustain: false, tip: "C4 • Ngón 1" },
    { type: "note", midis: [60], sustain: false, tip: "C4 • Ngón 1" },
    { type: "note", midis: [62], sustain: false, tip: "D4 • Ngón 2" },
    { type: "note", midis: [64], sustain: false, tip: "E4 • Ngón 3" },
    { type: "note", midis: [64], sustain: true, tip: "E4 • NGÂN" },
    { type: "note", midis: [62], sustain: false, tip: "D4 • Ngón 2" },
    { type: "note", midis: [62], sustain: true, tip: "D4 • NGÂN kết" }
  ],
  chords: [
    { type: "chord", midis: [60, 64, 67], sustain: true, tip: "Hợp âm C Major (C4+E4+G4) • NGÂN" },
    { type: "rest", midis: [], sustain: false, tip: "NGẮT QUÃNG • Nhả phím" },
    { type: "chord", midis: [65, 69, 72], sustain: true, tip: "Hợp âm F Major (F4+A4+C5) • NGÂN" },
    { type: "rest", midis: [], sustain: false, tip: "NGẮT QUÃNG • Nhả phím" },
    { type: "chord", midis: [67, 71, 74], sustain: true, tip: "Hợp âm G Major (G4+B4+D5) • NGÂN" }
  ]
};

class MusicMath {
  static midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  static freqToMidiFloat(freq) {
    return 69 + 12 * Math.log2(freq / 440);
  }
  static midiToName(midi) {
    const r = Math.round(midi);
    return `${NOTE_NAMES[((r % 12) + 12) % 12]}${Math.floor(r / 12) - 1}`;
  }
  static midiToVi(midi) {
    const r = Math.round(midi);
    const n = NOTE_NAMES[((r % 12) + 12) % 12];
    return `${NOTE_VI[n]} ${Math.floor(r / 12) - 1}`;
  }
}

class DrillGenerator {
  static build(type, rootMidi, quality) {
    const steps = quality === "minor" ? [0, 2, 3, 5, 7, 8, 10, 12] : [0, 2, 4, 5, 7, 9, 11, 12];
    const scale = steps.map((s) => rootMidi + s);
    const qName = quality === "minor" ? "Thứ" : "Trưởng";
    const rootName = MusicMath.midiToName(rootMidi);

    if (type === "scale_up") {
      return scale.map((m, i) => ({
        type: "note",
        midis: [m],
        sustain: i === scale.length - 1,
        tip: `Gam ${rootName} ${qName} lên • ${MusicMath.midiToName(m)} (${MusicMath.midiToVi(m)})`
      }));
    }
    if (type === "scale_up_down") {
      const seq = [...scale, ...[...scale].reverse().slice(1)];
      return seq.map((m, i) => ({
        type: "note",
        midis: [m],
        sustain: i === seq.length - 1,
        tip: `Gam ${rootName} ${qName} lên-xuống • ${MusicMath.midiToName(m)} (${MusicMath.midiToVi(m)})`
      }));
    }
    if (type === "intervals") {
      const defs = [
        [0, 1, "Quãng 2"],
        [0, 2, "Quãng 3"],
        [0, 3, "Quãng 4"],
        [0, 4, "Quãng 5"],
        [0, 7, "Quãng 8"]
      ];
      const out = [];
      for (const [a, b, label] of defs) {
        out.push({ type: "note", midis: [scale[a]], sustain: false, tip: `${label} gốc • ${MusicMath.midiToName(scale[a])}` });
        out.push({ type: "note", midis: [scale[b]], sustain: true, tip: `${label} đích • ${MusicMath.midiToName(scale[b])} (NGÂN)` });
      }
      return out;
    }
    return [0, 2, 4, 7, 4, 2].map((idx, i) => ({
      type: "note",
      midis: [scale[idx]],
      sustain: i === 5,
      tip: `Rải ${rootName} ${qName} • ${MusicMath.midiToName(scale[idx])}`
    }));
  }
}

class ScoreImporter {
  static parseMusicXml(xmlText) {
    const doc = new DOMParser().parseFromString(xmlText, "text/xml");
    const out = [];
    for (const n of doc.querySelectorAll("note")) {
      if (n.querySelector("rest")) {
        out.push({ type: "rest", midis: [], sustain: false, tip: "NGẮT QUÃNG" });
        continue;
      }
      const step = n.querySelector("pitch > step")?.textContent;
      const alter = Number(n.querySelector("pitch > alter")?.textContent || 0);
      const oct = Number(n.querySelector("pitch > octave")?.textContent || 4);
      const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[step];
      if (base === undefined) continue;
      const midi = (oct + 1) * 12 + base + alter;
      const isChord = Boolean(n.querySelector("chord"));
      const sustain = Boolean(n.querySelector("tie[type='start'], tied[type='start']"));
      if (isChord && out.length && out[out.length - 1].type !== "rest") {
        const prev = out[out.length - 1];
        prev.type = "chord";
        if (!prev.midis.includes(midi)) prev.midis.push(midi);
      } else {
        out.push({ type: "note", midis: [midi], sustain, tip: `${MusicMath.midiToName(midi)}${sustain ? " • NGÂN" : ""}` });
      }
    }
    return out;
  }

  static parseMidi(buf) {
    const b = new Uint8Array(buf);
    if (String.fromCharCode(b[0], b[1], b[2], b[3]) !== "MThd") return [];
    let p = 8;
    const u16 = () => { const v = (b[p] << 8) | b[p + 1]; p += 2; return v; };
    const u32 = () => { const v = (b[p] * 16777216) + (b[p + 1] << 16) + (b[p + 2] << 8) + b[p + 3]; p += 4; return v; };
    const vlq = () => { let v = 0, x = 0; do { x = b[p++]; v = (v << 7) | (x & 127); } while (x & 128); return v; };
    u16();
    const tracks = u16();
    u16();
    const notes = [];
    for (let t = 0; t < tracks && p < b.length; t++) {
      const id = String.fromCharCode(b[p], b[p + 1], b[p + 2], b[p + 3]);
      p += 4;
      const len = u32();
      const end = p + len;
      if (id !== "MTrk") { p = end; continue; }
      let run = 0;
      while (p < end) {
        vlq();
        let st = b[p];
        if (st < 128) st = run; else { p++; if (st < 240) run = st; }
        const kind = st & 240;
        if (kind === 144) {
          const m = b[p++], vel = b[p++];
          if (vel > 0) notes.push({ type: "note", midis: [m], sustain: false, tip: MusicMath.midiToName(m) });
        } else if (kind === 128 || kind === 160 || kind === 176 || kind === 224) p += 2;
        else if (kind === 192 || kind === 208) p += 1;
        else if (st === 255) { p++; const l = vlq(); p += l; }
        else if (st === 240 || st === 247) { const l = vlq(); p += l; }
        else break;
      }
      p = end;
    }
    return notes;
  }
}

class AudioPitchEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.timeBuf = null;
    this.freqBuf = null;
    this.ready = false;
    this.errorMsg = "";
  }

  async autoStart() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.errorMsg = "Trình duyệt không hỗ trợ micro";
        return false;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      });
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new Ctx();
      const src = this.ctx.createMediaStreamSource(stream);
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 4096;
      src.connect(this.analyser);
      this.timeBuf = new Float32Array(this.analyser.fftSize);
      this.freqBuf = new Float32Array(this.analyser.frequencyBinCount);
      this.ready = true;

      const resumeOnce = async () => {
        if (this.ctx && this.ctx.state === "suspended") await this.ctx.resume();
      };
      window.addEventListener("pointerdown", resumeOnce, { once: true });
      window.addEventListener("keydown", resumeOnce, { once: true });
      return true;
    } catch (e) {
      this.errorMsg = e && e.message ? e.message : "Chưa cấp quyền micro";
      return false;
    }
  }

  sample() {
    if (!this.ready || !this.analyser) return { freq: null, polyMidis: [] };
    this.analyser.getFloatTimeDomainData(this.timeBuf);
    this.analyser.getFloatFrequencyData(this.freqBuf);

    let rms = 0;
    for (let i = 0; i < this.timeBuf.length; i++) rms += this.timeBuf[i] * this.timeBuf[i];
    rms = Math.sqrt(rms / this.timeBuf.length);
    if (rms < 0.014) return { freq: null, polyMidis: [] };

    const sr = this.ctx.sampleRate;
    const minLag = Math.floor(sr / 1600);
    const maxLag = Math.floor(sr / 65);
    let bestLag = -1, bestCorr = -1;
    for (let lag = minLag; lag <= maxLag && lag < this.timeBuf.length / 2; lag++) {
      let corr = 0, nA = 0, nB = 0;
      for (let i = 0; i < this.timeBuf.length - lag; i++) {
        const a = this.timeBuf[i], b = this.timeBuf[i + lag];
        corr += a * b; nA += a * a; nB += b * b;
      }
      const d = Math.sqrt(nA * nB);
      const c = d > 0 ? corr / d : 0;
      if (c > bestCorr) { bestCorr = c; bestLag = lag; }
    }

    const freq = (bestLag !== -1 && bestCorr >= 0.8) ? sr / bestLag : null;
    const binHz = sr / this.analyser.fftSize;
    const peaks = [];
    for (let i = 2; i < this.freqBuf.length - 2; i++) {
      const db = this.freqBuf[i];
      if (db > -52 && db >= this.freqBuf[i - 1] && db >= this.freqBuf[i + 1]) {
        const hz = i * binHz;
        if (hz >= 80 && hz <= 1500) peaks.push({ midi: Math.round(MusicMath.freqToMidiFloat(hz)), db });
      }
    }
    peaks.sort((a, b) => b.db - a.db);
    const polyMidis = [];
    for (const p of peaks) {
      if (!polyMidis.includes(p.midi)) polyMidis.push(p.midi);
      if (polyMidis.length >= 4) break;
    }
    return { freq, polyMidis };
  }
}

class PreviewSynth {
  constructor(audioEngine) {
    this.audio = audioEngine;
    this.playing = false;
    this.stopFlag = false;
  }

  stop() {
    this.stopFlag = true;
    this.playing = false;
  }

  sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async playEvents(events, onStep, onDone) {
    if (this.playing) {
      this.stop();
      if (onDone) onDone();
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = this.audio.ctx || new Ctx();
    if (ctx.state === "suspended") await ctx.resume();

    this.playing = true;
    this.stopFlag = false;

    for (let i = 0; i < events.length; i++) {
      if (this.stopFlag) break;
      const ev = events[i];
      if (onStep) onStep(i);

      if (ev.type === "rest" || !ev.midis || !ev.midis.length) {
        await this.sleep(320);
        continue;
      }

      const dur = ev.sustain ? 0.6 : 0.34;
      const now = ctx.currentTime;
      for (const m of ev.midis) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = MusicMath.midiToFreq(m);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      }
      await this.sleep(dur * 1000 + 70);
    }

    this.playing = false;
    this.stopFlag = false;
    if (onDone) onDone();
  }
}

class SheetRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
  }

  midiToY(midi) {
    const map = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
    const oct = Math.floor(midi / 12) - 4;
    const pc = ((midi % 12) + 12) % 12;
    const base = pc === 1 ? 0 : pc === 3 ? 2 : pc === 6 ? 5 : pc === 8 ? 7 : pc === 10 ? 9 : pc;
    return 142 - (oct * 7 + (map[base] - 2)) * 7;
  }

  render(events, idx, state) {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.canvas.width, h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < 5; i++) {
      const y = 86 + i * 14;
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(w - 20, y); ctx.stroke();
    }
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 24px system-ui";
    ctx.fillText("𝄞", 32, 130);

    const safeIdx = Math.min(idx, Math.max(events.length - 1, 0));
    const count = Math.min(events.length - safeIdx, 11);
    for (let i = 0; i < count; i++) {
      const ev = events[safeIdx + i];
      const x = 115 + i * 70;
      const cur = i === 0 && idx < events.length;
      if (cur) {
        ctx.fillStyle = state === "green" ? "rgba(34,197,94,.2)" : state === "red" ? "rgba(239,68,68,.2)" : "rgba(245,158,11,.2)";
        ctx.fillRect(x - 24, 18, 48, h - 36);
      }
      if (ev.type === "rest") {
        ctx.fillStyle = "#64748b";
        ctx.font = "bold 12px system-ui";
        ctx.fillText("NGẮT", x - 16, 120);
        continue;
      }
      for (const m of ev.midis) {
        const y = this.midiToY(m);
        if (m <= 60) {
          ctx.strokeStyle = "#475569";
          ctx.beginPath(); ctx.moveTo(x - 15, y); ctx.lineTo(x + 15, y); ctx.stroke();
        }
        let col = cur ? "#d97706" : "#1e293b";
        if (cur && state === "green") col = "#16a34a";
        if (cur && state === "red") col = "#dc2626";
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.ellipse(x, y, 9.5, 7, -0.25, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x + 8.5, y); ctx.lineTo(x + 8.5, y - 32); ctx.stroke();
        ctx.fillStyle = "#0f172a";
        ctx.font = cur ? "bold 12px system-ui" : "11px system-ui";
        ctx.fillText(MusicMath.midiToName(m), x - 12, h - 14);
      }
      if (ev.sustain) {
        ctx.fillStyle = "#0369a1";
        ctx.font = "bold 11px system-ui";
        ctx.fillText("NGÂN", x - 14, 38);
      }
    }
  }
}

class KeyboardView {
  constructor(el, simSet) {
    this.el = el;
    this.simSet = simSet;
    this._lastCenterKey = "";
    this.build();
  }

  build() {
    if (!this.el) return;
    this.el.innerHTML = "";
    const whites = [];
    for (let m = 48; m <= 84; m++) if (!NOTE_NAMES[m % 12].includes("#")) whites.push(m);
    whites.forEach((m, i) => {
      const k = document.createElement("div");
      k.className = "w-key";
      k.dataset.midi = String(m);
      k.textContent = MusicMath.midiToName(m);
      k.addEventListener("pointerdown", () => this.simSet.add(m));
      k.addEventListener("pointerup", () => this.simSet.delete(m));
      k.addEventListener("pointerleave", () => this.simSet.delete(m));
      this.el.appendChild(k);

      const nx = m + 1;
      if (nx <= 84 && NOTE_NAMES[nx % 12].includes("#")) {
        const b = document.createElement("div");
        b.className = "b-key";
        b.dataset.midi = String(nx);
        b.textContent = NOTE_NAMES[nx % 12];
        b.style.left = `calc(${(i + 0.72) * (100 / whites.length)}%)`;
        b.addEventListener("pointerdown", (e) => { e.stopPropagation(); this.simSet.add(nx); });
        b.addEventListener("pointerup", (e) => { e.stopPropagation(); this.simSet.delete(nx); });
        b.addEventListener("pointerleave", () => this.simSet.delete(nx));
        this.el.appendChild(b);
      }
    });
  }

  centerOnMidi(midi) {
    if (!this.el || !midi) return;
    const targetEl = this.el.querySelector(`[data-midi="${midi}"]`);
    if (!targetEl) return;
    const desiredScroll = Math.max(0, (targetEl.offsetLeft + targetEl.clientWidth / 2) - (this.el.clientWidth / 2));
    this.el.scrollTo({ left: desiredScroll, behavior: "smooth" });
  }

  highlight(targets, heard, state) {
    if (!this.el) return;
    for (const el of this.el.querySelectorAll("[data-midi]")) {
      el.classList.remove("k-target", "k-green", "k-red");
      const m = Number(el.dataset.midi);
      if (targets.includes(m)) el.classList.add("k-target");
      if (heard.includes(m)) {
        if (state === "green") el.classList.add("k-green");
        else if (state === "red") el.classList.add("k-red");
      }
    }
    if (targets && targets.length) {
      const key = `${targets.join(",")}|${state}`;
      if (this._lastCenterKey !== key) {
        this._lastCenterKey = key;
        this.centerOnMidi(targets[0]);
      }
    }
  }
}

class TutorController {
  constructor() {
    this.audio = new AudioPitchEngine();
    this.synth = new PreviewSynth(this.audio);
    this.sheet = new SheetRenderer(document.getElementById("staffCanvas"));
    this.simSet = new Set();
    this.keyboard = new KeyboardView(document.getElementById("keyboard"), this.simSet);

    this.events = [...PRESETS.scale_c];
    this.idx = 0;
    this.done = new Set();
    this.hit = false;
    this.hitFrames = 0;
    this.relFrames = 0;
    this.state = "neutral";

    this.bindUI();
    this.refreshMeta();
    this.setBanner("neutral", "MIC", "Đang khởi tạo micro...", "--");
    this.keyboard.highlight(this.events[0]?.midis || [], [], "neutral");
    this.sheet.render(this.events, 0, "neutral");

    this.audio.autoStart().then((ok) => {
      if (ok) {
        this.setBanner("neutral", "MIC", "Sẵn sàng nghe đàn organ", "--");
      } else {
        this.setBanner("neutral", "MIC", `Chưa bật micro (${this.audio.errorMsg}) — bấm phím ảo để test`, "--");
      }
    });

    this.tick();
  }

  bindUI() {
    const songSel = document.getElementById("songSelect");
    if (songSel) {
      songSel.addEventListener("change", () => {
        this.synth.stop();
        this.load(PRESETS[songSel.value] || PRESETS.scale_c);
      });
    }

    const fileInput = document.getElementById("fileInput");
    if (fileInput) {
      fileInput.addEventListener("change", async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        this.synth.stop();
        const n = f.name.toLowerCase();
        let list = [];
        try {
          if (n.endsWith(".json")) {
            const d = JSON.parse(await f.text());
            list = Array.isArray(d) ? d : (d.events || []);
          } else if (n.endsWith(".xml") || n.endsWith(".musicxml")) {
            list = ScoreImporter.parseMusicXml(await f.text());
          } else if (n.endsWith(".mid") || n.endsWith(".midi")) {
            list = ScoreImporter.parseMidi(await f.arrayBuffer());
          }
        } catch (err) {
          this.setBanner("red", "FILE", `Lỗi đọc file: ${err?.message || "không hợp lệ"}`, f.name);
          e.target.value = "";
          return;
        }
        if (list.length) {
          this.load(list);
          this.setBanner("green", "NẠP OK", `Đã nạp ${list.length} bước từ ${f.name} — bấm ▶ nghe thử hoặc đánh`, f.name);
        } else {
          this.setBanner("red", "FILE", `Không đọc được nốt từ ${f.name}`, "Thử file .mid / .xml / .json");
        }
        e.target.value = "";
      });
    }

    const drillModal = document.getElementById("drillModal");
    const infoModal = document.getElementById("infoModal");
    document.getElementById("drillPopupBtn")?.addEventListener("click", () => drillModal?.showModal?.());
    document.getElementById("infoBtn")?.addEventListener("click", () => infoModal?.showModal?.());
    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => document.getElementById(btn.dataset.close)?.close?.());
    });

    document.getElementById("applyDrillBtn")?.addEventListener("click", () => {
      this.synth.stop();
      const list = DrillGenerator.build(
        document.getElementById("drillType").value,
        Number(document.getElementById("drillRoot").value),
        document.getElementById("drillQuality").value
      );
      this.load(list);
      drillModal?.close?.();
    });

    document.getElementById("resetBtn")?.addEventListener("click", () => {
      this.synth.stop();
      this.load(this.events);
    });

    document.getElementById("prevBtn")?.addEventListener("click", () => {
      this.synth.stop();
      if (this.idx > 0) {
        this.idx -= 1;
        this.resetStep();
        this.refreshMeta();
      }
    });

    document.getElementById("skipBtn")?.addEventListener("click", () => {
      this.synth.stop();
      this.advance();
    });

    // Nút ▶ trong thanh tác vụ dùng để phát nghe thử bản nhạc hiện tại
    const playBtn = document.querySelector('.icon-btn[title*="nghe"], .icon-btn[title*="phát"], .actions button:last-child');
    if (playBtn && playBtn.id !== "skipBtn") {
      playBtn.addEventListener("click", () => {
        this.synth.playEvents(
          this.events,
          (stepIdx) => {
            this.idx = stepIdx;
            this.resetStep();
            this.refreshMeta();
          },
          () => this.refreshMeta()
        );
      });
    }
  }

  resetStep() {
    this.hit = false;
    this.hitFrames = 0;
    this.relFrames = 0;
    this.state = "neutral";
    this.keyboard._lastCenterKey = "";
  }

  load(list) {
    this.events = [...list];
    this.idx = 0;
    this.done.clear();
    this.resetStep();
    this.refreshMeta();
  }

  advance() {
    this.done.add(this.idx);
    this.idx += 1;
    this.resetStep();
    this.refreshMeta();
  }

  refreshMeta() {
    const total = this.events.length;
    const badge = document.getElementById("stepBadge");
    if (badge) badge.textContent = `${Math.min(this.idx + 1, total)}/${total}`;

    const hint = document.getElementById("noteHint");
    const q = document.getElementById("queueList");
    if (q) {
      q.innerHTML = "";
      this.events.forEach((ev, i) => {
        const item = document.createElement("span");
        item.className = "q-item";
        if (this.done.has(i)) item.classList.add("done");
        if (i === this.idx) item.classList.add("cur");
        item.textContent = `${i + 1}. ${ev.type === "rest" ? "NGẮT" : ev.midis.map(MusicMath.midiToName).join("+")}`;
        q.appendChild(item);
      });
    }
    if (hint) {
      if (this.idx >= total) {
        hint.textContent = "Xong bài! Bấm ↺ để làm lại từ đầu.";
      } else {
        hint.textContent = this.events[this.idx].tip || this.events[this.idx].midis.map(MusicMath.midiToName).join("+");
      }
    }
  }

  setBanner(state, pill, msg, meta) {
    this.state = state;
    const b = document.getElementById("statusBanner");
    if (b) b.className = `banner ${state}`;
    const dot = document.getElementById("statusDot");
    const mEl = document.getElementById("statusMsg");
    const metaEl = document.getElementById("statusMeta");
    if (dot) dot.textContent = pill;
    if (mEl) mEl.textContent = msg;
    if (metaEl) metaEl.textContent = meta;
  }

  tick() {
    try {
      if (this.idx >= this.events.length) {
        this.keyboard.highlight([], [], "neutral");
        this.sheet.render(this.events, Math.max(this.events.length - 1, 0), "green");
        requestAnimationFrame(() => this.tick());
        return;
      }

      const cur = this.events[this.idx];
      const mode = document.getElementById("modeSelect")?.value || "wait_release";
      const sample = this.audio.sample();

      let freq = sample.freq;
      let heard = [...this.simSet];
      let midiFloat = null;

      if (freq) {
        midiFloat = MusicMath.freqToMidiFloat(freq);
        const r = Math.round(midiFloat);
        if (!heard.includes(r)) heard.push(r);
      } else if (this.simSet.size) {
        const first = [...this.simSet][0];
        freq = MusicMath.midiToFreq(first);
        midiFloat = first;
      } else if (sample.polyMidis.length) {
        heard = sample.polyMidis;
      }

      const hasSound = freq !== null || heard.length > 0;

      if (cur.type === "rest") {
        if (!hasSound) {
          this.setBanner("green", "NGẮT", "Đang giữ khoảng lặng đúng", `Bước ${this.idx + 1}/${this.events.length}`);
          if (mode !== "free_check") {
            this.hitFrames += 1;
            if (this.hitFrames >= 22) this.advance();
          }
        } else {
          this.hitFrames = 0;
          this.setBanner("red", "SAI", "Đang có tiếng lúc NGẮT QUÃNG", heard.map(MusicMath.midiToName).join(", "));
        }
        this.keyboard.highlight([], heard, hasSound ? "red" : "green");
        this.sheet.render(this.events, this.idx, this.state);
        requestAnimationFrame(() => this.tick());
        return;
      }

      const targets = cur.midis;
      const tName = targets.map(MusicMath.midiToName).join("+");

      if (!hasSound) {
        if (this.hit && mode === "wait_release") {
          this.relFrames += 1;
          if (this.relFrames >= 7) {
            this.advance();
            this.keyboard.highlight(this.events[this.idx]?.midis || [], [], "neutral");
            this.sheet.render(this.events, this.idx, "neutral");
            requestAnimationFrame(() => this.tick());
            return;
          }
        } else if (!this.hit) {
          this.setBanner("neutral", "CHỜ", `Bấm ${tName}`, `${MusicMath.midiToFreq(targets[0]).toFixed(1)} Hz`);
        }
        this.keyboard.highlight(targets, [], this.state);
        this.sheet.render(this.events, this.idx, this.state);
        requestAnimationFrame(() => this.tick());
        return;
      }

      let ok = false;
      let cents = 0;
      if (cur.type === "chord") {
        ok = targets.every((tm) => heard.includes(tm));
      } else if (midiFloat !== null) {
        cents = Math.round((midiFloat - targets[0]) * 100);
        ok = Math.abs(cents) <= 35;
      }

      const hName = heard.map(MusicMath.midiToName).join(",") || "--";
      if (ok) {
        this.hit = true;
        this.relFrames = 0;
        this.hitFrames += 1;
        this.setBanner(
          "green",
          "ĐÚNG",
          mode === "wait_release" ? `${tName} — Nhả phím để tiếp` : `${tName} — Đúng`,
          `${hName} | ${freq ? freq.toFixed(1) : "--"} Hz | ${cents >= 0 ? "+" : ""}${cents} cent`
        );
        if (mode === "wait_hit" && this.hitFrames >= 4) this.advance();
      } else {
        this.hitFrames = 0;
        const dir = (cur.type !== "chord" && midiFloat !== null)
          ? (cents > 0 ? `CAO HƠN ${tName}` : `THẤP HƠN ${tName}`)
          : `Sai ${tName}`;
        this.setBanner("red", "SAI", `${dir} (${hName})`, `${freq ? freq.toFixed(1) : "--"} Hz | ${cents >= 0 ? "+" : ""}${cents} cent`);
      }

      this.keyboard.highlight(targets, heard, ok ? "green" : "red");
      this.sheet.render(this.events, this.idx, this.state);
    } catch (err) {
      this.setBanner("red", "LỖI", err && err.message ? err.message : "Lỗi xử lý");
    }
    requestAnimationFrame(() => this.tick());
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

window.addEventListener("DOMContentLoaded", () => new TutorController());
