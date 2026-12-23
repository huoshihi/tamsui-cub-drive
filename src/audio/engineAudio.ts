/**
 * Procedural Web Audio synthesizer:
 * - Authentic thumpy 125cc single-cylinder Cub exhaust note (warm putt-putt-putt!)
 * - Inline-4 sporty car engine purr
 * - Speed-proportional wind rush
 * - Distinct Taiwanese motorcycle "beep-beep!" horn vs dual-tone car horn!
 */
export class EngineAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscPrimary: OscillatorNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private hornOsc1: OscillatorNode | null = null;
  private hornOsc2: OscillatorNode | null = null;
  private hornGain: GainNode | null = null;

  private engineType: 'cub-single' | 'inline-4' | 'suv-v4' = 'cub-single';
  public muted = false;
  private initialized = false;

  public init(): void {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : 0.24;
    master.connect(ctx.destination);
    this.masterGain = master;

    // Engine oscillator chain (sawtooth + triangle sub through warm lowpass exhaust filter)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 3.2;

    const engGain = ctx.createGain();
    engGain.gain.value = 0.22;

    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 24;

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 48;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(engGain);
    engGain.connect(master);

    osc1.start();
    osc2.start();

    this.oscPrimary = osc1;
    this.oscSub = osc2;
    this.engineFilter = filter;
    this.engineGain = engGain;

    // Wind rush noise buffer
    const bufSize = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 0.8;

    const wGain = ctx.createGain();
    wGain.gain.value = 0;

    noiseSrc.connect(windFilter);
    windFilter.connect(wGain);
    wGain.connect(master);
    noiseSrc.start();
    this.windGain = wGain;

    // Horn dual oscillators
    const hGain = ctx.createGain();
    hGain.gain.value = 0;
    const h1 = ctx.createOscillator();
    const h2 = ctx.createOscillator();
    h1.type = 'sawtooth';
    h2.type = 'triangle';
    const hFilter = ctx.createBiquadFilter();
    hFilter.type = 'bandpass';
    hFilter.frequency.value = 950;
    h1.connect(hFilter);
    h2.connect(hFilter);
    hFilter.connect(hGain);
    hGain.connect(master);
    h1.start();
    h2.start();
    this.hornOsc1 = h1;
    this.hornOsc2 = h2;
    this.hornGain = hGain;

    this.initialized = true;
  }

  public setEngineType(type: 'cub-single' | 'inline-4' | 'suv-v4'): void {
    this.engineType = type;
  }

  public setMuted(m: boolean): void {
    this.muted = m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(m ? 0 : 0.24, this.ctx.currentTime, 0.04);
    }
  }

  public update(rpm: number, throttle: number, speedMs: number, hornOn: boolean, active: boolean): void {
    if (!this.initialized || !this.ctx || !this.oscPrimary || !this.oscSub || !this.engineFilter || !this.engineGain || !this.windGain) {
      return;
    }
    const now = this.ctx.currentTime;

    if (!active) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.1);
      this.windGain.gain.setTargetAtTime(0, now, 0.1);
      if (this.hornGain) this.hornGain.gain.setTargetAtTime(0, now, 0.03);
      return;
    }

    // Single-cylinder 4-stroke fires once every 2 revolutions -> warm low thumping fundamental!
    const isCub = this.engineType === 'cub-single';
    const baseHz = isCub
      ? Math.max(18, (rpm / 60) * 0.52)
      : this.engineType === 'inline-4'
      ? Math.max(38, (rpm / 60) * 1.65)
      : Math.max(32, (rpm / 60) * 1.25);

    this.oscPrimary.frequency.setTargetAtTime(baseHz, now, 0.04);
    this.oscSub.frequency.setTargetAtTime(baseHz * (isCub ? 2.0 : 1.5), now, 0.04);

    const filterCut = isCub
      ? 180 + (rpm / 8000) * 620 + throttle * 260
      : 260 + (rpm / 7500) * 1100 + throttle * 400;
    this.engineFilter.frequency.setTargetAtTime(filterCut, now, 0.05);

    const vol = (isCub ? 0.24 : 0.20) + throttle * 0.14;
    this.engineGain.gain.setTargetAtTime(vol, now, 0.05);

    // Coastal wind rush
    const windAmt = Math.min(0.18, Math.pow(Math.abs(speedMs) / 38, 1.6) * 0.18);
    this.windGain.gain.setTargetAtTime(windAmt, now, 0.08);

    // Motorcycle high-pitched beep vs car dual-tone horn
    if (this.hornGain && this.hornOsc1 && this.hornOsc2) {
      if (hornOn) {
        this.hornOsc1.frequency.setTargetAtTime(isCub ? 560 : 410, now, 0.01);
        this.hornOsc2.frequency.setTargetAtTime(isCub ? 1120 : 515, now, 0.01);
        this.hornGain.gain.setTargetAtTime(0.32, now, 0.015);
      } else {
        this.hornGain.gain.setTargetAtTime(0, now, 0.025);
      }
    }
  }
}
