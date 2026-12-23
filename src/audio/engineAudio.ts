/**
 * Procedural Web Audio synthesizer:
 * - Cub single-cyl, 14k Superbike I4, Inline-4, SUV, V10 Exotic, Marine Jetboat & Helicopter Rotor Chop!
 * - Synthesized crash impact AND massive multi-stage Vehicle Explosion Boom!
 */
export type EngineAudioType =
  | 'cub-single'
  | 'superbike-i4'
  | 'inline-4'
  | 'suv-v4'
  | 'v10-exotic'
  | 'boat-jet'
  | 'heli-rotor';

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
  private sirenOsc: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;

  private engineType: EngineAudioType = 'cub-single';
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

    // Taiwanese Police Siren oscillator (silent unless police are chasing!)
    const sGain = ctx.createGain();
    sGain.gain.value = 0;
    const sOsc = ctx.createOscillator();
    sOsc.type = 'triangle';
    sOsc.frequency.value = 660;
    sOsc.connect(sGain);
    sGain.connect(master);
    sOsc.start();
    this.sirenOsc = sOsc;
    this.sirenGain = sGain;

    this.initialized = true;
  }

  public setEngineType(type: EngineAudioType): void {
    this.engineType = type;
  }

  public setMuted(m: boolean): void {
    this.muted = m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(m ? 0 : 0.24, this.ctx.currentTime, 0.04);
    }
  }

  public playCrashImpact(power = 1.0, launched = false): void {
    if (!this.initialized || !this.ctx || !this.masterGain || !this.noiseBuf || this.muted) return;
    const now = this.ctx.currentTime;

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

  /**
   * Massive thunderous detonation boom when a player's durability reaches 0!
   */
  public playExplosion(): void {
    if (!this.initialized || !this.ctx || !this.masterGain || !this.noiseBuf || this.muted) return;
    const now = this.ctx.currentTime;

    // Deep chest-thumping shockwave sub-drop
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(160, now);
    sub.frequency.exponentialRampToValueAtTime(20, now + 1.15);
    subGain.gain.setValueAtTime(1.6, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
    sub.connect(subGain);
    subGain.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 1.3);

    // Roaring fireball lowpass noise roar
    const roar = this.ctx.createBufferSource();
    roar.buffer = this.noiseBuf;
    const rFilter = this.ctx.createBiquadFilter();
    rFilter.type = 'lowpass';
    rFilter.frequency.setValueAtTime(2200, now);
    rFilter.frequency.exponentialRampToValueAtTime(140, now + 1.45);
    const rGain = this.ctx.createGain();
    rGain.gain.setValueAtTime(1.45, now);
    rGain.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
    roar.connect(rFilter);
    rFilter.connect(rGain);
    rGain.connect(this.masterGain);
    roar.start(now);
    roar.stop(now + 1.6);
  }

  // =========================================================================
  // STREET FIGHTER ARCADE COMBAT SFX!
  // =========================================================================
  public playFightWhoosh(pitch = 1.0): void {
    if (!this.initialized || !this.ctx || !this.masterGain || !this.noiseBuf || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(900 * pitch, now);
    flt.frequency.exponentialRampToValueAtTime(280 * pitch, now + 0.14);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.35, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.16);
  }

  public playFightHit(heavy: boolean, superArt = false): void {
    if (!this.initialized || !this.ctx || !this.masterGain || !this.noiseBuf || this.muted) return;
    const now = this.ctx.currentTime;
    const punch = this.ctx.createOscillator();
    const pg = this.ctx.createGain();
    punch.type = 'triangle';
    punch.frequency.setValueAtTime(superArt ? 240 : heavy ? 190 : 260, now);
    punch.frequency.exponentialRampToValueAtTime(42, now + (superArt ? 0.34 : 0.14));
    pg.gain.setValueAtTime(superArt ? 1.4 : heavy ? 0.95 : 0.65, now);
    pg.gain.exponentialRampToValueAtTime(0.001, now + (superArt ? 0.36 : 0.16));
    punch.connect(pg);
    pg.connect(this.masterGain);
    punch.start(now);
    punch.stop(now + 0.38);

    const slap = this.ctx.createBufferSource();
    slap.buffer = this.noiseBuf;
    const sf = this.ctx.createBiquadFilter();
    sf.type = 'highpass';
    sf.frequency.value = 1100;
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(heavy ? 0.85 : 0.5, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    slap.connect(sf);
    sf.connect(sg);
    sg.connect(this.masterGain);
    slap.start(now);
    slap.stop(now + 0.14);
  }

  public playGuardClang(): void {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(1180, now);
    o.frequency.exponentialRampToValueAtTime(520, now + 0.14);
    g.gain.setValueAtTime(0.42, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(now);
    o.stop(now + 0.16);
  }

  public playHadouken(isSuper: boolean): void {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(isSuper ? 180 : 260, now);
    o.frequency.exponentialRampToValueAtTime(isSuper ? 980 : 720, now + 0.22);
    o.frequency.exponentialRampToValueAtTime(180, now + 0.55);
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = isSuper ? 2400 : 1600;
    g.gain.setValueAtTime(isSuper ? 0.95 : 0.55, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    o.connect(flt);
    flt.connect(g);
    g.connect(this.masterGain);
    o.start(now);
    o.stop(now + 0.6);
  }

  public playShoryuken(): void {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(160, now);
    o.frequency.exponentialRampToValueAtTime(840, now + 0.38);
    g.gain.setValueAtTime(0.62, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(now);
    o.stop(now + 0.45);
  }

  public updatePoliceSiren(chasing: boolean, elapsed: number): void {
    if (!this.initialized || !this.ctx || !this.sirenOsc || !this.sirenGain || this.muted) return;
    const now = this.ctx.currentTime;
    if (chasing) {
      // Iconic Taiwanese alternating hi-lo / wailing police siren!
      const freq = 640 + Math.sin(elapsed * 5.2) * 240;
      this.sirenOsc.frequency.setTargetAtTime(freq, now, 0.04);
      this.sirenGain.gain.setTargetAtTime(0.16, now, 0.08);
    } else {
      this.sirenGain.gain.setTargetAtTime(0, now, 0.12);
    }
  }

  public playCashChime(): void {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    for (const [i, f] of [880, 1318.5].entries()) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, now + i * 0.07);
      g.gain.setValueAtTime(0.32, now + i * 0.07);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.25);
      o.connect(g);
      g.connect(this.masterGain);
      o.start(now + i * 0.07);
      o.stop(now + i * 0.07 + 0.26);
    }
  }

  public playKoGong(): void {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    for (const freq of [110, 164.8, 220]) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, now);
      o.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 1.4);
      g.gain.setValueAtTime(0.55, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
      o.connect(g);
      g.connect(this.masterGain);
      o.start(now);
      o.stop(now + 1.55);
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
    const isHeli = this.engineType === 'heli-rotor';
    const isBoat = this.engineType === 'boat-jet';

    const baseHz = isHeli
      ? 11 + (rpm / 5500) * 8 // rhythmic thumping helicopter rotor blade chop!
      : isBoat
      ? Math.max(28, (rpm / 60) * 1.15)
      : isCub
      ? Math.max(18, (rpm / 60) * 0.52)
      : isSuper
      ? Math.max(55, (rpm / 60) * 1.95)
      : isV10
      ? Math.max(52, (rpm / 60) * 2.5)
      : this.engineType === 'inline-4'
      ? Math.max(38, (rpm / 60) * 1.65)
      : Math.max(32, (rpm / 60) * 1.25);

    this.oscPrimary.frequency.setTargetAtTime(baseHz, now, 0.04);
    this.oscSub.frequency.setTargetAtTime(baseHz * (isHeli ? 2.5 : isCub ? 2.0 : isV10 ? 1.25 : 1.5), now, 0.04);

    const filterCut = isHeli
      ? 140 + (rpm / 6000) * 220
      : isCub
      ? 190 + (rpm / 8500) * 650 + throttle * 280
      : isSuper || isV10
      ? 380 + (rpm / 14000) * 1850 + throttle * 600
      : 280 + (rpm / 7800) * 1150 + throttle * 420;
    this.engineFilter.frequency.setTargetAtTime(filterCut, now, 0.05);

    const vol = (isHeli ? 0.30 : isCub ? 0.24 : 0.21) + throttle * 0.14;
    this.engineGain.gain.setTargetAtTime(vol, now, 0.05);

    const windAmt = Math.min(0.24, Math.pow(Math.abs(speedMs) / 55, 1.5) * 0.22 + (isHeli ? 0.09 : 0));
    this.windGain.gain.setTargetAtTime(windAmt, now, 0.08);

    if (this.hornGain && this.hornOsc1 && this.hornOsc2) {
      if (hornOn) {
        if (isBoat) {
          // Deep resonant marine ship foghorn!
          this.hornOsc1.frequency.setTargetAtTime(155, now, 0.01);
          this.hornOsc2.frequency.setTargetAtTime(195, now, 0.01);
        } else if (isCub || isSuper) {
          this.hornOsc1.frequency.setTargetAtTime(560, now, 0.01);
          this.hornOsc2.frequency.setTargetAtTime(1120, now, 0.01);
        } else {
          this.hornOsc1.frequency.setTargetAtTime(410, now, 0.01);
          this.hornOsc2.frequency.setTargetAtTime(515, now, 0.01);
        }
        this.hornGain.gain.setTargetAtTime(0.34, now, 0.015);
      } else {
        this.hornGain.gain.setTargetAtTime(0, now, 0.025);
      }
    }
  }
}
