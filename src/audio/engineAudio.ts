/**
 * Procedural Web Audio synthesizer:
 * - Authentic 125cc Cub thump, high-revving 14k RPM Superbike I4, Inline-4 GT, SUV, and Exotic V10!
 * - Speed-proportional coastal wind rush
 * - Distinct motorcycle vs car horn
 * - Synthesized crash boom + metallic crunch + airborne whoosh on player-to-player ramming!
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
  private noiseBuf: AudioBuffer | null = null;

  private engineType: 'cub-single' | 'superbike-i4' | 'inline-4' | 'suv-v4' | 'v10-exotic' = 'cub-single';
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

    // Shared noise buffer for wind + crash crunch
    const bufSize = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuf = noiseBuf;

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

  public setEngineType(type: 'cub-single' | 'superbike-i4' | 'inline-4' | 'suv-v4' | 'v10-exotic'): void {
    this.engineType = type;
  }

  public setMuted(m: boolean): void {
    this.muted = m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(m ? 0 : 0.24, this.ctx.currentTime, 0.04);
    }
  }

  /**
   * Plays a punchy impact boom + metallic crunch + optional flying launch whoosh!
   */
  public playCrashImpact(power = 1.0, launched = false): void {
    if (!this.initialized || !this.ctx || !this.masterGain || !this.noiseBuf || this.muted) return;
    const now = this.ctx.currentTime;

    // 1. Sub-bass impact punch
    const boom = this.ctx.createOscillator();
    const boomGain = this.ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(135 + power * 45, now);
    boom.frequency.exponentialRampToValueAtTime(28, now + 0.34);
    boomGain.gain.setValueAtTime(Math.min(1.4, 0.75 * power), now);
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    boom.connect(boomGain);
    boomGain.connect(this.masterGain);
    boom.start(now);
    boom.stop(now + 0.4);

    // 2. Metallic crunch noise burst
    const crunch = this.ctx.createBufferSource();
    crunch.buffer = this.noiseBuf;
    const cFilter = this.ctx.createBiquadFilter();
    cFilter.type = 'bandpass';
    cFilter.frequency.setValueAtTime(1400, now);
    cFilter.frequency.exponentialRampToValueAtTime(320, now + 0.32);
    cFilter.Q.value = 1.2;
    const cGain = this.ctx.createGain();
    cGain.gain.setValueAtTime(Math.min(1.2, 0.65 * power), now);
    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    crunch.connect(cFilter);
    cFilter.connect(cGain);
    cGain.connect(this.masterGain);
    crunch.start(now);
    crunch.stop(now + 0.38);

    // 3. Dramatic launch whistle/whoosh when sent flying!
    if (launched) {
      const whoosh = this.ctx.createOscillator();
      const wGain = this.ctx.createGain();
      whoosh.type = 'triangle';
      whoosh.frequency.setValueAtTime(260, now + 0.04);
      whoosh.frequency.exponentialRampToValueAtTime(860, now + 0.28);
      whoosh.frequency.exponentialRampToValueAtTime(210, now + 0.75);
      wGain.gain.setValueAtTime(0.28, now + 0.04);
      wGain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
      whoosh.connect(wGain);
      wGain.connect(this.masterGain);
      whoosh.start(now + 0.04);
      whoosh.stop(now + 0.8);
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

    const isCub = this.engineType === 'cub-single';
    const isSuper = this.engineType === 'superbike-i4';
    const isV10 = this.engineType === 'v10-exotic';

    const baseHz = isCub
      ? Math.max(18, (rpm / 60) * 0.52)
      : isSuper
      ? Math.max(55, (rpm / 60) * 1.95)
      : isV10
      ? Math.max(52, (rpm / 60) * 2.5)
      : this.engineType === 'inline-4'
      ? Math.max(38, (rpm / 60) * 1.65)
      : Math.max(32, (rpm / 60) * 1.25);

    this.oscPrimary.frequency.setTargetAtTime(baseHz, now, 0.04);
    this.oscSub.frequency.setTargetAtTime(baseHz * (isCub ? 2.0 : isV10 ? 1.25 : 1.5), now, 0.04);

    const filterCut = isCub
      ? 190 + (rpm / 8500) * 650 + throttle * 280
      : isSuper || isV10
      ? 380 + (rpm / 14000) * 1850 + throttle * 600
      : 280 + (rpm / 7800) * 1150 + throttle * 420;
    this.engineFilter.frequency.setTargetAtTime(filterCut, now, 0.05);

    const vol = (isCub ? 0.24 : 0.21) + throttle * 0.14;
    this.engineGain.gain.setTargetAtTime(vol, now, 0.05);

    const windAmt = Math.min(0.22, Math.pow(Math.abs(speedMs) / 55, 1.5) * 0.22);
    this.windGain.gain.setTargetAtTime(windAmt, now, 0.08);

    if (this.hornGain && this.hornOsc1 && this.hornOsc2) {
      if (hornOn) {
        const motoHorn = isCub || isSuper;
        this.hornOsc1.frequency.setTargetAtTime(motoHorn ? 560 : 410, now, 0.01);
        this.hornOsc2.frequency.setTargetAtTime(motoHorn ? 1120 : 515, now, 0.01);
        this.hornGain.gain.setTargetAtTime(0.32, now, 0.015);
      } else {
        this.hornGain.gain.setTargetAtTime(0, now, 0.025);
      }
    }
  }
}
