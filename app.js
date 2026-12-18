class PreviewSynth {
  constructor(audioEngine) {
    this.audio = audioEngine;
    this.playing = false;
    this.stopFlag = false;
  }

  async playEvents(events, onStep) {
    if (this.playing) {
      this.stopFlag = true;
      return;
    }
    const ctx = this.audio.ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") await ctx.resume();

    this.playing = true;
    this.stopFlag = false;

    for (let i = 0; i < events.length; i++) {
      if (this.stopFlag) break;
      const ev = events[i];
      if (onStep) onStep(i);

      if (ev.type === "rest" || !ev.midis?.length) {
        await this.sleep(360);
        continue;
      }

      const dur = ev.sustain ? 0.65 : 0.36;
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
      await this.sleep(dur * 1000 + 80);
    }

    this.playing = false;
    this.stopFlag = false;
  }

  sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }
}

// Mở rộng KeyboardView: luôn căn giữa nốt mục tiêu
KeyboardView.prototype.centerOnMidi = function (midi) {
  if (!midi) return;
  const targetEl = this.el.querySelector(`[data-midi="${midi}"]`);
  if (!targetEl) return;
  const containerWidth = this.el.clientWidth;
  const targetLeft = targetEl.offsetLeft + targetEl.clientWidth / 2;
  const desiredScroll = Math.max(0, targetLeft - containerWidth / 2);
  this.el.scrollTo({ left: desiredScroll, behavior: "smooth" });
};

const _origHighlight = KeyboardView.prototype.highlight;
KeyboardView.prototype.highlight = function (targets, heard, state) {
  _origHighlight.call(this, targets, heard, state);
  if (targets && targets.length) {
    const key = `${targets.join(",")}|${state}`;
    if (this._lastCenterKey !== key) {
      this._lastCenterKey = key;
      this.centerOnMidi(targets[0]);
    }
  }
};
