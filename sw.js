const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const NOTE_VI = {
  C: "Đô", "C#": "Đô#", D: "Rê", "D#": "Rê#", E: "Mi", F: "Fa",
  "F#": "Fa#", G: "Sol", "G#": "Sol#", A: "La", "A#": "La#", B: "Si"
};

const PRESET_SONGS = {
  scale_c: {
    title: "Gam Đô Trưởng (C4 → C5)",
    events: [
      { type: "note", midis: [60], sustain: false, finger: "Ngón 1 (Cái - Tay phải)", tip: "Nốt Đô 4 nằm dưới dòng kẻ phụ thứ nhất của khóa Sol." },
      { type: "note", midis: [62], sustain: false, finger: "Ngón 2 (Trỏ)", tip: "Nốt Rê 4 nằm ngay sát dưới dòng kẻ thứ nhất." },
      { type: "note", midis: [64], sustain: false, finger: "Ngón 3 (Giữa)", tip: "Nốt Mi 4 nằm trên dòng kẻ thứ nhất." },
      { type: "note", midis: [65], sustain: false, finger: "Ngón 1 (Luồn cái)", tip: "Nốt Fa 4 ở khe thứ nhất — luồn ngón cái qua dưới ngón giữa." },
      { type: "note", midis: [67], sustain: false, finger: "Ngón 2 (Trỏ)", tip: "Nốt Sol 4 ở khe thứ hai." },
      { type: "note", midis: [69], sustain: false, finger: "Ngón 3 (Giữa)", tip: "Nốt La 4 ở khe thứ hai." },
      { type: "note", midis: [71], sustain: false, finger: "Ngón 4 (Áp út)", tip: "Nốt Si 4 ở dòng kẻ thứ ba." },
      { type: "note", midis: [72], sustain: true, finger: "Ngón 5 (Út) — Ngân", tip: "Nốt Đô 5 ở khe thứ ba — giữ ngân trọn vẹn rồi mới nhả." }
    ]
  },
  twinkle: {
    title: "Twinkle / Chúc Bé Ngủ",
    events: [
      { type: "note", midis: [60], sustain: false, finger: "Ngón 1", tip: "Bắt đầu với C4 (Đô 4) rõ ràng." },
      { type: "note", midis: [60], sustain: false, finger: "Ngón 1", tip: "Lặp lại C4 — nhả gọn rồi bấm lại." },
      { type: "note", midis: [67], sustain: false, finger: "Ngón 5", tip: "Nhảy lên G4 (Sol 4) — cao hơn hẳn, chú ý khoảng cách quãng 5." },
      { type: "note", midis: [67], sustain: false, finger: "Ngón 5", tip: "Lặp lại G4." },
      { type: "note", midis: [69], sustain: false, finger: "Ngón 5", tip: "Cao hơn nữa lên A4 (La 4)." },
      { type: "note", midis: [69], sustain: false, finger: "Ngón 5", tip: "Lặp lại A4." },
      { type: "note", midis: [67], sustain: true, finger: "Ngón 5 — Ngân", tip: "Về G4 và ngân dài hơn các nốt trước." },
      { type: "rest", midis: [], sustain: false, finger: "Ngắt quãng", tip: "Ngắt quãng / nghỉ nhịp: giữ im lặng (không phát tiếng) rồi chuyển câu." },
      { type: "note", midis: [65], sustain: false, finger: "Ngón 4", tip: "Hạ xuống F4 (Fa 4)." },
      { type: "note", midis: [65], sustain: false, finger: "Ngón 4", tip: "Lặp lại F4." },
      { type: "note", midis: [64], sustain: false, finger: "Ngón 3", tip: "Hạ xuống E4 (Mi 4)." },
      { type: "note", midis: [64], sustain: false, finger: "Ngón 3", tip: "Lặp lại E4." },
      { type: "note", midis: [62], sustain: false, finger: "Ngón 2", tip: "Hạ xuống D4 (Rê 4)." },
      { type: "note", midis: [62], sustain: false, finger: "Ngón 2", tip: "Lặp lại D4." },
      { type: "note", midis: [60], sustain: true, finger: "Ngón 1 — Ngân kết", tip: "Kết thúc ở C4 (Đô 4) và ngân." }
    ]
  },
  ode: {
    title: "Ode to Joy",
    events: [
      { type: "note", midis: [64], sustain: false, finger: "Ngón 3", tip: "E4 (Mi 4) — dòng kẻ thứ nhất." },
      { type: "note", midis: [64], sustain: false, finger: "Ngón 3", tip: "E4 (Mi 4) lần 2." },
      { type: "note", midis: [65], sustain: false, finger: "Ngón 4", tip: "F4 (Fa 4) — nhích lên khe thứ nhất." },
      { type: "note", midis: [67], sustain: false, finger: "Ngón 5", tip: "G4 (Sol 4) — khe thứ hai." },
      { type: "note", midis: [67], sustain: false, finger: "Ngón 5", tip: "G4 (Sol 4) lần 2." },
      { type: "note", midis: [65], sustain: false, finger: "Ngón 4", tip: "Đi xuống F4 (Fa 4)." },
      { type: "note", midis: [64], sustain: false, finger: "Ngón 3", tip: "Đi xuống E4 (Mi 4)." },
      { type: "note", midis: [62], sustain: false, finger: "Ngón 2", tip: "Đi xuống D4 (Rê 4)." },
      { type: "note", midis: [60], sustain: false, finger: "Ngón 1", tip: "Đi xuống C4 (Đô 4)." },
      { type: "note", midis: [60], sustain: false, finger: "Ngón 1", tip: "C4 (Đô 4) lần 2." },
      { type: "note", midis: [62], sustain: false, finger: "Ngón 2", tip: "Lên D4 (Rê 4)." },
      { type: "note", midis: [64], sustain: false, finger: "Ngón 3", tip: "Lên E4 (Mi 4)." },
      { type: "note", midis: [64], sustain: true, finger: "Ngón 3 — Ngân", tip: "Giữ ngân E4." },
      { type: "note", midis: [62], sustain: false, finger: "Ngón 2", tip: "Rơi xuống D4." },
      { type: "note", midis: [62], sustain: true, finger: "Ngón 2 — Ngân kết câu", tip: "Ngân D4 trước khi sang câu mới." }
    ]
  },
  chords: {
    title: "Hợp Âm & Ngắt Quãng Mẫu",
    events: [
      { type: "chord", midis: [60, 64, 67], sustain: true, finger: "1 - 3 - 5 (C Major)", tip: "Hợp âm Đô trưởng (C4 + E4 + G4): bấm đồng thời các nốt." },
      { type: "rest", midis: [], sustain: false, finger: "Ngắt quãng", tip: "Nhả hết tay và ngắt quãng gọn gàng." },
      { type: "chord", midis: [65, 69, 72], sustain: true, finger: "1 - 3 - 5 (F Major)", tip: "Hợp âm Fa trưởng (F4 + A4 + C5)." },
      { type: "rest", midis: [], sustain: false, finger: "Ngắt quãng", tip: "Ngắt quãng trước khi về hợp âm Sol trưởng." },
      { type: "chord", midis: [67, 71, 74], sustain: true, finger: "1 - 3 - 5 (G Major)", tip: "Hợp âm Sol trưởng (G4 + B4 + D5)." }
    ]
  }
};

// DOM elements
const fileInput = document.getElementById("fileInput");
const songSelect = document.getElementById("songSelect");
const modeSelect = document.getElementById("modeSelect");
const drillTypeSelect = document.getElementById("drillTypeSelect");
const drillRootSelect = document.getElementById("drillRootSelect");
const drillQualitySelect = document.getElementById("drillQualitySelect");
const generateDrillBtn = document.getElementById("generateDrillBtn");

const feedbackBanner = document.getElementById("feedbackBanner");
const statusBadge = document.getElementById("statusBadge");
const statusTitle = document.getElementById("statusTitle");
const metricsText = document.getElementById("metricsText");
const progressPill = document.getElementById("progressPill");
const staffCanvas = document.getElementById("staffCanvas");
const staffCtx = staffCanvas.getContext("2d");
const coachStrip = document.getElementById("coachStrip");
const keyboardContainer = document.getElementById("keyboardContainer");
const eventQueueEl = document.getElementById("eventQueue");
const resetSongBtn = document.getElementById("resetSongBtn");
const prevNoteBtn = document.getElementById("prevNoteBtn");
const nextNoteBtn = document.getElementById("nextNoteBtn");

// State
let events = [...PRESET_SONGS.scale_c.events];
let currentIdx = 0;
let completedIndices = new Set();
let hasHitCurrent = false;
let hitFrames = 0;
let silentFramesAfterHit = 0;
let lastFeedbackState = "neutral";
let simulatedMidis = new Set();

// Audio state
let audioContext = null;
let analyser = null;
let timeBuffer = null;
let freqBuffer = null;

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function freqToMidiFloat(freq) {
  return 69 + 12 * Math.log2(freq / 440);
}

function midiToNoteName(midi) {
  const rounded = Math.round(midi);
  const name = NOTE_NAMES[((rounded % 12) + 12) % 12];
  const octave = Math.floor(rounded / 12) - 1;
  return `${name}${octave}`;
}

function midiToViName(midi) {
  const rounded = Math.round(midi);
  const name = NOTE_NAMES[((rounded % 12) + 12) % 12];
  const octave = Math.floor(rounded / 12) - 1;
  return `${NOTE_VI[name]} ${octave}`;
}

// Bộ sinh bài luyện ngón tự động: chạy gam, quãng, hợp âm rải
function generateFingerDrill(type, rootMidi, quality) {
  const steps = quality === "minor" ? [0, 2, 3, 5, 7, 8, 10, 12] : [0, 2, 4, 5, 7, 9, 11, 12];
  const scaleMidis = steps.map((s) => rootMidi + s);
  const qLabel = quality === "minor" ? "Thứ" : "Trưởng";
  const rootLabel = midiToNoteName(rootMidi);

  if (type === "scale_up") {
    return scaleMidis.map((m, i) => ({
      type: "note",
      midis: [m],
      sustain: i === scaleMidis.length - 1,
      finger: `Luyện gam ${rootLabel} ${qLabel} (bậc ${i + 1})`,
      tip: `Chạy gam đi lên — nốt ${midiToNoteName(m)} (${midiToViName(m)}).`
    }));
  }

  if (type === "scale_up_down") {
    const downMidis = [...scaleMidis].reverse().slice(1);
    const full = [...scaleMidis, ...downMidis];
    return full.map((m, i) => ({
      type: "note",
      midis: [m],
      sustain: i === full.length - 1,
      finger: `Gam ${rootLabel} ${qLabel} lên-xuống (${i + 1}/${full.length})`,
      tip: `Bấm ${midiToNoteName(m)} (${midiToViName(m)}) đều ngón, giữ phím ổn định rồi nhả.`
    }));
  }

  if (type === "intervals") {
    const pairs = [
      [scaleMidis[0], scaleMidis[1], "Quãng 2"],
      [scaleMidis[0], scaleMidis[2], "Quãng 3"],
      [scaleMidis[0], scaleMidis[3], "Quãng 4"],
      [scaleMidis[0], scaleMidis[4], "Quãng 5"],
      [scaleMidis[0], scaleMidis[7], "Quãng 8 (1 quãng tám)"]
    ];
    const list = [];
    pairs.forEach(([a, b, qName]) => {
      list.push({
        type: "note",
        midis: [a],
        sustain: false,
        finger: `${qName} — nốt gốc`,
        tip: `Bấm nốt gốc ${midiToNoteName(a)} của ${qName}.`
      });
      list.push({
        type: "note",
        midis: [b],
        sustain: true,
        finger: `${qName} — nốt đích`,
        tip: `Nhảy sang ${midiToNoteName(b)} (${midiToViName(b)}) để luyện ${qName}.`
      });
    });
    return list;
  }

  // Hợp âm rải (arpeggio)
  const arpIndices = [0, 2, 4, 7, 4, 2];
  return arpIndices.map((idx, i) => {
    const m = scaleMidis[idx];
    return {
      type: "note",
      midis: [m],
      sustain: i === arpIndices.length - 1,
      finger: `Hợp âm rải ${rootLabel} ${qLabel} (${i + 1}/${arpIndices.length})`,
      tip: `Rải nốt ${midiToNoteName(m)} (${midiToViName(m)}) nối tiếp mượt mà.`
    };
  });
}

// Tự tương quan nhận diện cao độ đơn âm
function detectPitchAutocorrelation(buf, sampleRate) {
  let rms = 0;
  for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / buf.length);
  if (rms < 0.014) return null;

  const minFreq = 65;
  const maxFreq = 1600;
  const minLag = Math.floor(sampleRate / maxFreq);
  const maxLag = Math.floor(sampleRate / minFreq);

  let bestLag = -1;
  let bestCorr = -1;

  for (let lag = minLag; lag <= maxLag && lag < buf.length / 2; lag++) {
    let corr = 0, normA = 0, normB = 0;
    for (let i = 0; i < buf.length - lag; i++) {
      const a = buf[i];
      const b = buf[i + lag];
      corr += a * b;
      normA += a * a;
      normB += b * b;
    }
    const denom = Math.sqrt(normA * normB);
    const val = denom > 0 ? corr / denom : 0;
    if (val > bestCorr) {
      bestCorr = val;
      bestLag = lag;
    }
  }

  if (bestLag === -1 || bestCorr < 0.8) return null;
  return sampleRate / bestLag;
}

function detectPolyMidis(freqBuf, sampleRate, fftSize) {
  if (!freqBuf) return [];
  const binHz = sampleRate / fftSize;
  const peaks = [];
  for (let i = 2; i < freqBuf.length - 2; i++) {
    const db = freqBuf[i];
    if (db > -52 && db >= freqBuf[i - 1] && db >= freqBuf[i + 1]) {
      const hz = i * binHz;
      if (hz >= 80 && hz <= 1500) {
        const midi = Math.round(freqToMidiFloat(hz));
        peaks.push({ midi, db });
      }
    }
  }
  peaks.sort((a, b) => b.db - a.db);
  const uniqueMidis = [];
  for (const p of peaks) {
    if (!uniqueMidis.includes(p.midi)) uniqueMidis.push(p.midi);
    if (uniqueMidis.length >= 4) break;
  }
  return uniqueMidis;
}

// Tự động bật micro ngay khi mở app và tắt lọc thoại
async function autoStartMic() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
      }
    });

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioCtx();
    const source = audioContext.createMediaStreamSource(stream);
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 4096;
    source.connect(analyser);

    timeBuffer = new Float32Array(analyser.fftSize);
    freqBuffer = new Float32Array(analyser.frequencyBinCount);

    statusBadge.textContent = "MICRO ĐÃ BẬT";
    statusTitle.textContent = "Sẵn sàng nghe đàn organ — hãy bấm nốt mục tiêu";
  } catch (err) {
    statusBadge.textContent = "CHỜ QUYỀN MICRO";
    statusTitle.textContent = "Hãy cấp quyền micro cho trình duyệt (hoặc bấm phím ảo bên dưới để test)";
    metricsText.textContent = err && err.message ? err.message : "Đang chờ quyền microphone";
  }

  const unlock = async () => {
    if (audioContext && audioContext.state === "suspended") {
      await audioContext.resume();
    }
  };
  window.addEventListener("pointerdown", unlock, { once: true });
  window.addEventListener("keydown", unlock, { once: true });
}

function buildKeyboard() {
  keyboardContainer.innerHTML = "";
  const startMidi = 48;
  const endMidi = 84;
  const whiteMidis = [];

  for (let m = startMidi; m <= endMidi; m++) {
    if (!NOTE_NAMES[m % 12].includes("#")) whiteMidis.push(m);
  }

  whiteMidis.forEach((m, idx) => {
    const keyEl = document.createElement("div");
    keyEl.className = "white-key";
    keyEl.dataset.midi = String(m);
    keyEl.textContent = midiToNoteName(m);

    keyEl.addEventListener("pointerdown", () => simulatedMidis.add(m));
    keyEl.addEventListener("pointerup", () => simulatedMidis.delete(m));
    keyEl.addEventListener("pointerleave", () => simulatedMidis.delete(m));

    keyboardContainer.appendChild(keyEl);

    const nextMidi = m + 1;
    if (nextMidi <= endMidi && NOTE_NAMES[nextMidi % 12].includes("#")) {
      const blackEl = document.createElement("div");
      blackEl.className = "black-key";
      blackEl.dataset.midi = String(nextMidi);
      blackEl.textContent = NOTE_NAMES[nextMidi % 12];
      const whiteWidthPct = 100 / whiteMidis.length;
      blackEl.style.left = `calc(${(idx + 0.72) * whiteWidthPct}%)`;

      blackEl.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        simulatedMidis.add(nextMidi);
      });
      blackEl.addEventListener("pointerup", (e) => {
        e.stopPropagation();
        simulatedMidis.delete(nextMidi);
      });
      blackEl.addEventListener("pointerleave", () => simulatedMidis.delete(nextMidi));

      keyboardContainer.appendChild(blackEl);
    }
  });
}

function updateKeyboardHighlights(targetMidis, activeDetectedMidis, state) {
  const allKeys = keyboardContainer.querySelectorAll("[data-midi]");
  allKeys.forEach((el) => {
    el.classList.remove("key-target", "key-green", "key-red");
    const m = Number(el.dataset.midi);
    if (targetMidis.includes(m)) el.classList.add("key-target");
    if (activeDetectedMidis.includes(m)) {
      if (state === "green") el.classList.add("key-green");
      else if (state === "red") el.classList.add("key-red");
    }
  });
}

function midiToStaffY(midi, centerY = 125) {
  const diatonicMap = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
  const oct = Math.floor(midi / 12) - 4;
  const pc = ((midi % 12) + 12) % 12;
  const basePc = pc === 1 ? 0 : pc === 3 ? 2 : pc === 6 ? 5 : pc === 8 ? 7 : pc === 10 ? 9 : pc;
  const diatonicStepsFromE4 = oct * 7 + (diatonicMap[basePc] - 2);
  return centerY + 28 - diatonicStepsFromE4 * 7;
}

function drawStaff() {
  const ctx = staffCtx;
  const w = staffCanvas.width;
  const h = staffCanvas.height;
  ctx.clearRect(0, 0, w, h);

  const staffTop = 97;
  const lineGap = 14;

  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    const y = staffTop + i * lineGap;
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(w - 24, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 24px system-ui";
  ctx.fillText("𝄞", 36, staffTop + 44);

  const startX = 120;
  const stepX = 68;
  const maxVisible = Math.min(events.length - currentIdx, 11);

  for (let i = 0; i < maxVisible; i++) {
    const idx = currentIdx + i;
    const ev = events[idx];
    const x = startX + i * stepX;
    const isCurrent = i === 0;

    if (isCurrent) {
      ctx.fillStyle = lastFeedbackState === "green"
        ? "rgba(34, 197, 94, 0.18)"
        : lastFeedbackState === "red"
        ? "rgba(239, 68, 68, 0.18)"
        : "rgba(245, 158, 11, 0.18)";
      ctx.fillRect(x - 24, 24, 48, h - 48);
    }

    if (ev.type === "rest") {
      ctx.fillStyle = "#64748b";
      ctx.font = "bold 13px system-ui";
      ctx.fillText("NGẮT", x - 18, staffTop + 34);
      continue;
    }

    ev.midis.forEach((m) => {
      const y = midiToStaffY(m, 125);

      if (m <= 60) {
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x - 16, y);
        ctx.lineTo(x + 16, y);
        ctx.stroke();
      }

      let fill = isCurrent ? "#d97706" : "#1e293b";
      if (isCurrent && lastFeedbackState === "green") fill = "#16a34a";
      if (isCurrent && lastFeedbackState === "red") fill = "#dc2626";

      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.ellipse(x, y, 10, 7.5, -0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = fill;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 9, y);
      ctx.lineTo(x + 9, y - 34);
      ctx.stroke();

      const noteName = NOTE_NAMES[((m % 12) + 12) % 12];
      if (noteName.includes("#")) {
        ctx.fillStyle = fill;
        ctx.font = "bold 14px system-ui";
        ctx.fillText("#", x - 22, y + 5);
      }

      ctx.fillStyle = "#0f172a";
      ctx.font = isCurrent ? "bold 13px system-ui" : "12px system-ui";
      ctx.fillText(midiToNoteName(m), x - 12, h - 18);
    });

    if (ev.sustain) {
      ctx.fillStyle = "#0369a1";
      ctx.font = "bold 11px system-ui";
      ctx.fillText("NGÂN", x - 14, 46);
    }
  }
}

function renderQueueAndCoach() {
  const total = events.length;
  const safeIdx = Math.min(currentIdx, Math.max(total - 1, 0));
  progressPill.textContent = `Bước ${Math.min(currentIdx + 1, total)} / ${total}`;

  eventQueueEl.innerHTML = "";
  events.forEach((ev, i) => {
    const chip = document.createElement("span");
    chip.className = "ev-chip";
    if (completedIndices.has(i)) chip.classList.add("done");
    if (i === currentIdx) chip.classList.add("current");

    const label = ev.type === "rest"
      ? "[Ngắt]"
      : `${ev.midis.map(midiToNoteName).join("+")}${ev.sustain ? " (Ngân)" : ""}`;
    chip.textContent = `${i + 1}. ${label}`;
    eventQueueEl.appendChild(chip);
  });

  if (currentIdx >= total) {
    coachStrip.innerHTML = `<strong>Hoàn thành bài tập!</strong> Bạn có thể chọn bài khác, sinh bài luyện ngón mới hoặc nạp file nhạc.`;
    return;
  }

  const cur = events[safeIdx];
  if (cur.type === "rest") {
    coachStrip.innerHTML = `<strong>Bước ${safeIdx + 1}: NGẮT QUÃNG / NGHỈ</strong> — ${cur.tip} (${cur.finger})`;
  } else {
    const names = cur.midis.map((m) => `${midiToNoteName(m)} (${midiToViName(m)})`).join(" + ");
    const tag = cur.sustain ? " • <strong>Nốt NGÂN (giữ âm ổn định)</strong>" : " • Nốt thường";
    coachStrip.innerHTML = `<strong>Mục tiêu: ${names}</strong>${tag} • <em>${cur.finger}</em> — ${cur.tip}`;
  }
}

function applyBanner(state, title, metrics) {
  lastFeedbackState = state;
  feedbackBanner.classList.remove("neutral", "green", "red");
  feedbackBanner.classList.add(state);

  if (state === "green") statusBadge.textContent = "ĐÚNG (XANH)";
  else if (state === "red") statusBadge.textContent = "SAI / LỆCH (ĐỎ)";
  else statusBadge.textContent = "ĐANG NGHE";

  statusTitle.textContent = title;
  metricsText.textContent = metrics;
}

function advanceNote() {
  completedIndices.add(currentIdx);
  currentIdx += 1;
  hasHitCurrent = false;
  hitFrames = 0;
  silentFramesAfterHit = 0;
  lastFeedbackState = "neutral";
  renderQueueAndCoach();
}

function processTick() {
  if (currentIdx >= events.length) {
    updateKeyboardHighlights([], [], "neutral");
    drawStaff();
    requestAnimationFrame(processTick);
    return;
  }

  const cur = events[currentIdx];
  const mode = modeSelect.value;

  let detectedFreq = null;
  let polyMidis = [...simulatedMidis];

  if (analyser && timeBuffer && freqBuffer) {
    analyser.getFloatTimeDomainData(timeBuffer);
    analyser.getFloatFrequencyData(freqBuffer);
    detectedFreq = detectPitchAutocorrelation(timeBuffer, audioContext.sampleRate);
    if (!polyMidis.length) {
      polyMidis = detectPolyMidis(freqBuffer, audioContext.sampleRate, analyser.fftSize);
    }
  }

  let detectedMidiFloat = null;
  let detectedMidis = [...simulatedMidis];

  if (detectedFreq) {
    detectedMidiFloat = freqToMidiFloat(detectedFreq);
    const rounded = Math.round(detectedMidiFloat);
    if (!detectedMidis.includes(rounded)) detectedMidis.push(rounded);
  } else if (simulatedMidis.size > 0) {
    const firstSim = [...simulatedMidis][0];
    detectedFreq = midiToFreq(firstSim);
    detectedMidiFloat = firstSim;
  }

  const hasSound = detectedFreq !== null || detectedMidis.length > 0;
  const targetMidis = cur.midis || [];

  if (cur.type === "rest") {
    if (!hasSound) {
      applyBanner(
        "green",
        "Ngắt quãng đúng (đang giữ khoảng lặng)",
        `Trạng thái: Im lặng chuẩn | Bước ${currentIdx + 1}/${events.length}`
      );
      if (mode === "wait_hit" || mode === "wait_release") {
        hitFrames += 1;
        if (hitFrames >= 25) advanceNote();
      }
    } else {
      applyBanner(
        "red",
        "Đang có âm thanh trong lúc NGẮT QUÃNG — hãy nhả phím/im lặng",
        `Nghe thấy: ${detectedMidis.map(midiToNoteName).join(", ")} (${detectedFreq ? detectedFreq.toFixed(1) : "--"} Hz)`
      );
      hitFrames = 0;
    }
    updateKeyboardHighlights([], detectedMidis, hasSound ? "red" : "green");
    drawStaff();
    requestAnimationFrame(processTick);
    return;
  }

  const primaryTarget = targetMidis[0];
  const targetNames = targetMidis.map(midiToNoteName).join(" + ");

  if (!hasSound) {
    if (hasHitCurrent && mode === "wait_release") {
      silentFramesAfterHit += 1;
      if (silentFramesAfterHit >= 8) {
        advanceNote();
        updateKeyboardHighlights(targetMidis, [], "neutral");
        drawStaff();
        requestAnimationFrame(processTick);
        return;
      }
    }

    if (!hasHitCurrent) {
      applyBanner(
        "neutral",
        `Hãy bấm: ${targetNames}`,
        `Cao độ nghe được: -- | Mục tiêu: ${targetNames} (${midiToFreq(primaryTarget).toFixed(1)} Hz) | Độ lệch: -- cent`
      );
    }
    updateKeyboardHighlights(targetMidis, [], lastFeedbackState);
    drawStaff();
    requestAnimationFrame(processTick);
    return;
  }

  let isMatch = false;
  let centsDiff = 0;

  if (cur.type === "chord") {
    isMatch = targetMidis.every((tm) => detectedMidis.some((dm) => dm === tm));
  } else if (detectedMidiFloat !== null) {
    centsDiff = Math.round((detectedMidiFloat - primaryTarget) * 100);
    isMatch = Math.abs(centsDiff) <= 35;
  }

  const heardNames = detectedMidis.map(midiToNoteName).join(", ") || "--";
  const freqStr = detectedFreq ? `${detectedFreq.toFixed(1)} Hz` : "-- Hz";

  if (isMatch) {
    hasHitCurrent = true;
    silentFramesAfterHit = 0;
    hitFrames += 1;

    const nextHint = mode === "wait_release" ? " — Nhả phím để sang nốt tiếp" : "";
    applyBanner(
      "green",
      `ĐÚNG (${targetNames})${nextHint}`,
      `Nghe thấy: ${heardNames} (${freqStr}) | Mục tiêu: ${targetNames} | Độ lệch: ${centsDiff >= 0 ? "+" : ""}${centsDiff} cent`
    );

    if (mode === "wait_hit" && hitFrames >= 4) {
      advanceNote();
    }
  } else {
    hitFrames = 0;
    let directionText = "Sai nốt";
    if (cur.type !== "chord" && detectedMidiFloat !== null) {
      directionText = centsDiff > 0 ? `Đang CAO HƠN ${targetNames}` : `Đang THẤP HƠN ${targetNames}`;
    }
    applyBanner(
      "red",
      `${directionText} (nghe thấy ${heardNames})`,
      `Nghe thấy: ${heardNames} (${freqStr}) | Mục tiêu: ${targetNames} | Độ lệch: ${centsDiff >= 0 ? "+" : ""}${centsDiff} cent`
    );
  }

  updateKeyboardHighlights(targetMidis, detectedMidis, isMatch ? "green" : "red");
  drawStaff();
  requestAnimationFrame(processTick);
}

function parseMusicXmlToEvents(xmlText) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, "text/xml");
  const notes = [...doc.querySelectorAll("note")];
  const parsed = [];

  notes.forEach((n) => {
    const isRest = Boolean(n.querySelector("rest"));
    const isChord = Boolean(n.querySelector("chord"));
    const hasTie = Boolean(n.querySelector("tie[type='start']") || n.querySelector("tied[type='start']"));

    if (isRest) {
      parsed.push({
        type: "rest",
        midis: [],
        sustain: false,
        finger: "Ngắt quãng",
        tip: "Dấu lặng trong file MusicXML — nghỉ/ngắt tiếng."
      });
      return;
    }

    const step = n.querySelector("pitch > step")?.textContent;
    const alter = Number(n.querySelector("pitch > alter")?.textContent || 0);
    const octave = Number(n.querySelector("pitch > octave")?.textContent || 4);
    const stepBase = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[step];
    if (stepBase === undefined) return;

    const midi = (octave + 1) * 12 + stepBase + alter;
    if (isChord && parsed.length > 0 && parsed[parsed.length - 1].type !== "rest") {
      const prev = parsed[parsed.length - 1];
      prev.type = "chord";
      if (!prev.midis.includes(midi)) prev.midis.push(midi);
      prev.sustain = prev.sustain || hasTie;
    } else {
      parsed.push({
        type: "note",
        midis: [midi],
        sustain: hasTie,
        finger: "Theo sheet",
        tip: `Nốt ${midiToNoteName(midi)} từ file MusicXML.`
      });
    }
  });

  return parsed;
}

function parseMidiToEvents(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const noteEvents = [];
  let pos = 0;

  function readUint32() {
    const v = (bytes[pos] << 24) | (bytes[pos + 1] << 16) | (bytes[pos + 2] << 8) | bytes[pos + 3];
    pos += 4;
    return v >>> 0;
  }
  function readUint16() {
    const v = (bytes[pos] << 8) | bytes[pos + 1];
    pos += 2;
    return v;
  }
  function readVarLen() {
    let value = 0;
    let b = 0;
    do {
      b = bytes[pos++];
      value = (value << 7) | (b & 0x7f);
    } while (b & 0x80);
    return value;
  }

  if (String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]) !== "MThd") return [];
  pos = 8;
  readUint16();
  const numTracks = readUint16();
  readUint16();

  for (let t = 0; t < numTracks && pos < bytes.length; t++) {
    const chunkId = String.fromCharCode(bytes[pos], bytes[pos + 1], bytes[pos + 2], bytes[pos + 3]);
    pos += 4;
    const chunkLen = readUint32();
    const trackEnd = pos + chunkLen;
    if (chunkId !== "MTrk") {
      pos = trackEnd;
      continue;
    }

    let runningStatus = 0;
    while (pos < trackEnd) {
      readVarLen();
      let status = bytes[pos];
      if (status < 0x80) {
        status = runningStatus;
      } else {
        pos++;
        if (status < 0xf0) runningStatus = status;
      }

      const type = status & 0xf0;
      if (type === 0x90) {
        const note = bytes[pos++];
        const vel = bytes[pos++];
        if (vel > 0) {
          noteEvents.push({
            type: "note",
            midis: [note],
            sustain: false,
            finger: "Từ file MIDI",
            tip: `Nốt ${midiToNoteName(note)} trích xuất từ MIDI.`
          });
        }
      } else if (type === 0x80 || type === 0xa0 || type === 0xb0 || type === 0xe0) {
        pos += 2;
      } else if (type === 0xc0 || type === 0xd0) {
        pos += 1;
      } else if (status === 0xff) {
        pos++;
        const len = readVarLen();
        pos += len;
      } else if (status === 0xf0 || status === 0xf7) {
        const len = readVarLen();
        pos += len;
      } else {
        break;
      }
    }
    pos = trackEnd;
  }

  return noteEvents;
}

function loadEvents(newEvents) {
  if (!newEvents || !newEvents.length) {
    alert("Không đọc được nốt nhạc hợp lệ từ file này.");
    return;
  }
  events = newEvents;
  currentIdx = 0;
  completedIndices = new Set();
  hasHitCurrent = false;
  hitFrames = 0;
  silentFramesAfterHit = 0;
  lastFeedbackState = "neutral";
  renderQueueAndCoach();
}

generateDrillBtn.addEventListener("click", () => {
  const drill = generateFingerDrill(
    drillTypeSelect.value,
    Number(drillRootSelect.value),
    drillQualitySelect.value
  );
  loadEvents(drill);
});

songSelect.addEventListener("change", () => {
  const chosen = PRESET_SONGS[songSelect.value];
  if (chosen) loadEvents(chosen.events);
});

fileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const lower = file.name.toLowerCase();

  if (lower.endsWith(".json")) {
    const text = await file.text();
    const data = JSON.parse(text);
    loadEvents(Array.isArray(data) ? data : data.events);
  } else if (lower.endsWith(".xml") || lower.endsWith(".musicxml")) {
    const text = await file.text();
    loadEvents(parseMusicXmlToEvents(text));
  } else if (lower.endsWith(".mid") || lower.endsWith(".midi")) {
    const buf = await file.arrayBuffer();
    loadEvents(parseMidiToEvents(buf));
  }
  fileInput.value = "";
});

resetSongBtn.addEventListener("click", () => {
  currentIdx = 0;
  completedIndices.clear();
  hasHitCurrent = false;
  hitFrames = 0;
  silentFramesAfterHit = 0;
  lastFeedbackState = "neutral";
  renderQueueAndCoach();
});

prevNoteBtn.addEventListener("click", () => {
  if (currentIdx > 0) {
    currentIdx -= 1;
    hasHitCurrent = false;
    hitFrames = 0;
    silentFramesAfterHit = 0;
    lastFeedbackState = "neutral";
    renderQueueAndCoach();
  }
});

nextNoteBtn.addEventListener("click", () => {
  if (currentIdx < events.length) advanceNote();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Khởi tạo tự động khi mở ứng dụng
buildKeyboard();
renderQueueAndCoach();
autoStartMic();
requestAnimationFrame(processTick);