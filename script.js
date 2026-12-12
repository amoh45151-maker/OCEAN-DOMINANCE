(() => {
  'use strict';

  if (window.__oceanDominanceLoaded) return;
  window.__oceanDominanceLoaded = true;

  function bootOceanDominance() {
    /* ========================================================================
       1. GAME DATA & CONFIGURATION
       ======================================================================== */
    const WORLD = { width: 4800, height: 3200 };

    const ZONES = [
      { id: 'reef', name: 'Sunlit Coral Reef', x: 0, y: 0, w: 2400, h: 1600, bgTop: '#0b6e8c', bgBot: '#074563' },
      { id: 'kelp', name: 'Kelp Forest & Caves', x: 2400, y: 0, w: 2400, h: 1600, bgTop: '#094f56', bgBot: '#062c36' },
      { id: 'shipwreck', name: 'Sunken Galleon', x: 0, y: 1600, w: 2400, h: 1600, bgTop: '#0c3b57', bgBot: '#061c2e' },
      { id: 'abyss', name: 'Abyssal Trench', x: 2400, y: 1600, w: 2400, h: 1600, bgTop: '#071b30', bgBot: '#020914' }
    ];

    const ABILITIES = {
      speed_boost:    { id: 'speed_boost',    name: 'Speed Boost',    icon: '⚡', cooldown: 8000,  duration: 3800, energy: 25, desc: '+55% swim speed for 3.8s.' },
      power_bite:     { id: 'power_bite',     name: 'Power Bite',     icon: '🦷', cooldown: 7000,  duration: 4000, energy: 30, desc: 'Next bite deals 2.2x damage + heavy knockback.' },
      ocean_dash:     { id: 'ocean_dash',     name: 'Ocean Dash',     icon: '🌊', cooldown: 5500,  duration: 450,  energy: 20, desc: 'High-speed lunge with brief dodge invulnerability.' },
      armor_skin:     { id: 'armor_skin',     name: 'Armor Skin',     icon: '🛡️', cooldown: 11000, duration: 5000, energy: 30, desc: 'Reduces incoming damage by 55% for 5s.' },
      predator_sense: { id: 'predator_sense', name: 'Predator Sense', icon: '👁️', cooldown: 12000, duration: 6000, energy: 25, desc: 'Reveals nearby prey & predators on radar.' },
      rage_mode:      { id: 'rage_mode',      name: 'Rage Mode',      icon: '🔥', cooldown: 15000, duration: 6000, energy: 40, desc: '+60% attack power & +20% speed for 6s.' }
    };

    const STARTER_FISH = [
      { id: 'clownfish', name: 'Clownfish', unlockedByDefault: true, unlockHint: 'Available', speed: 74, health: 75, attack: 60, defense: 65, ability: 'speed_boost', colors: { primary: '#ff6b2b', secondary: '#ffffff', fin: '#1e1b18', belly: '#ffd2b3' }, shape: 'clownfish', desc: 'Balanced speed and resilience. Agile reef survivor ideal for beginners.' },
      { id: 'blue_tang', name: 'Blue Tang', unlockedByDefault: true, unlockHint: 'Available', speed: 86, health: 68, attack: 58, defense: 60, ability: 'ocean_dash', colors: { primary: '#1d6ce0', secondary: '#0b1936', fin: '#ffd60a', belly: '#60a5fa' }, shape: 'tang', desc: 'Fluid, quick-turning swimmer equipped with Ocean Dash to slip past jaws.' },
      { id: 'goldfish', name: 'Goldfish', unlockedByDefault: true, unlockHint: 'Available', speed: 70, health: 85, attack: 55, defense: 72, ability: 'predator_sense', colors: { primary: '#f59e0b', secondary: '#fef08a', fin: '#fb923c', belly: '#fff7ed' }, shape: 'goldfish', desc: 'Resilient golden cruiser with keen Predator Sense to locate food & danger.' },
      { id: 'pufferfish', name: 'Pufferfish', unlockedByDefault: true, unlockHint: 'Available', speed: 55, health: 96, attack: 64, defense: 95, ability: 'armor_skin', colors: { primary: '#d9a441', secondary: '#7c511b', fin: '#fde68a', belly: '#fef9c3' }, shape: 'pufferfish', desc: 'Slower swimmer with spiky Armor Skin that punishes reckless attackers.' },
      { id: 'sardine', name: 'Sardine', unlockedByDefault: true, unlockHint: 'Available', speed: 98, health: 52, attack: 50, defense: 45, ability: 'speed_boost', colors: { primary: '#94a3b8', secondary: '#38bdf8', fin: '#cbd5e1', belly: '#f1f5f9' }, shape: 'sardine', desc: 'Blistering top speed and tight evasion. Hard to catch, fragile in brawls.' },
      { id: 'small_piranha', name: 'Small Piranha', unlockedByDefault: true, unlockHint: 'Available', speed: 76, health: 74, attack: 92, defense: 58, ability: 'power_bite', colors: { primary: '#475569', secondary: '#dc2626', fin: '#991b1b', belly: '#ef4444' }, shape: 'piranha', desc: 'Razor jaws and aggressive instincts. Excels at dueling rivals for early XP.' },
      { id: 'lionfish', name: 'Venom Lionfish', unlockedByDefault: false, unlockStage: 4, unlockHint: 'Reach Barracuda (Stage 4)', speed: 78, health: 84, attack: 88, defense: 78, ability: 'rage_mode', colors: { primary: '#b91c1c', secondary: '#fef3c7', fin: '#f87171', belly: '#fee2e2' }, shape: 'lionfish', desc: 'Unlockable reef terror armed with flared spines and volatile Rage Mode.' },
      { id: 'reef_pup', name: 'Reef Shark Pup', unlockedByDefault: false, unlockStage: 7, unlockHint: 'Reach Great White (Stage 7)', speed: 88, health: 92, attack: 95, defense: 80, ability: 'power_bite', colors: { primary: '#64748b', secondary: '#0f172a', fin: '#334155', belly: '#e2e8f0' }, shape: 'shark', desc: 'Unlockable apex hatchling born with superior hunting power from Stage 1.' }
    ];

    const EVOLUTION_STAGES = [
      { stage: 1, name: 'Tiny Fish',        xpRequired: 0,    size: 20, maxHp: 90,   speed: 255, attack: 16,  defense: 8,  shape: 'starter',    abilities: [],                                            colors: { primary: '#38bdf8', secondary: '#0284c7', fin: '#7dd3fc', belly: '#e0f2fe' } },
      { stage: 2, name: 'Tropical Fish',    xpRequired: 100,  size: 26, maxHp: 135,  speed: 265, attack: 24,  defense: 13, shape: 'tropical',   abilities: ['ocean_dash'],                                colors: { primary: '#06b6d4', secondary: '#facc15', fin: '#f43f5e', belly: '#ecfeff' } },
      { stage: 3, name: 'Piranha',          xpRequired: 280,  size: 32, maxHp: 185,  speed: 275, attack: 38,  defense: 18, shape: 'piranha',    abilities: ['power_bite', 'ocean_dash'],                  colors: { primary: '#334155', secondary: '#dc2626', fin: '#b91c1c', belly: '#f87171' } },
      { stage: 4, name: 'Barracuda',        xpRequired: 560,  size: 39, maxHp: 245,  speed: 310, attack: 48,  defense: 22, shape: 'barracuda',  abilities: ['speed_boost', 'power_bite', 'ocean_dash'],   colors: { primary: '#64748b', secondary: '#1e293b', fin: '#94a3b8', belly: '#f1f5f9' } },
      { stage: 5, name: 'Giant Grouper',    xpRequired: 1000, size: 48, maxHp: 370,  speed: 240, attack: 58,  defense: 40, shape: 'grouper',    abilities: ['armor_skin', 'power_bite', 'predator_sense'],colors: { primary: '#57534e', secondary: '#a16207', fin: '#78716c', belly: '#d6d3d1' } },
      { stage: 6, name: 'Swordfish',        xpRequired: 1600, size: 55, maxHp: 430,  speed: 335, attack: 74,  defense: 32, shape: 'swordfish',  abilities: ['ocean_dash', 'power_bite', 'speed_boost'],   colors: { primary: '#1e3a8a', secondary: '#38bdf8', fin: '#1d4ed8', belly: '#dbeafe' } },
      { stage: 7, name: 'Great White Shark',xpRequired: 2450, size: 68, maxHp: 620,  speed: 295, attack: 96,  defense: 48, shape: 'shark',      abilities: ['power_bite', 'predator_sense', 'rage_mode'], colors: { primary: '#475569', secondary: '#1e293b', fin: '#334155', belly: '#f8fafc' } },
      { stage: 8, name: 'Hammerhead Shark', xpRequired: 3600, size: 78, maxHp: 780,  speed: 310, attack: 116, defense: 56, shape: 'hammerhead', abilities: ['ocean_dash', 'predator_sense', 'rage_mode'], colors: { primary: '#52525b', secondary: '#27272a', fin: '#3f3f46', belly: '#e4e4e7' } },
      { stage: 9, name: 'Megalodon',        xpRequired: 5000, size: 96, maxHp: 1120, speed: 300, attack: 155, defense: 74, shape: 'megalodon',  abilities: ['power_bite', 'armor_skin', 'rage_mode'],     colors: { primary: '#1e293b', secondary: '#991b1b', fin: '#0f172a', belly: '#cbd5e1' } }
    ];

    const RIVAL_NAMES = ['Leviathan', 'TideBreaker', 'CoralFang', 'ShadowFin', 'Poseidon', 'DeepReaper', 'MakoX', 'KrakenBite', 'BlueAbyss', 'ViperEel'];

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const angleDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
    const getStarter = (id) => STARTER_FISH.find(f => f.id === id) || STARTER_FISH[0];
    const getStageData = (n) => EVOLUTION_STAGES[clamp(n - 1, 0, EVOLUTION_STAGES.length - 1)];
    const getStageForXp = (xp) => { for (let i = EVOLUTION_STAGES.length - 1; i >= 0; i--) if (xp >= EVOLUTION_STAGES[i].xpRequired) return EVOLUTION_STAGES[i].stage; return 1; };
    const getZoneAt = (x, y) => ZONES.find(z => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) || ZONES[0];
    const computeAbilities = (starterId, stageNum) => {
      const list = [getStarter(starterId).ability];
      for (const ab of getStageData(stageNum).abilities) if (!list.includes(ab) && list.length < 3) list.push(ab);
      return list;
    };
    const buildStats = (starterId, stageNum) => {
      const s = getStarter(starterId), st = getStageData(stageNum), m = stageNum === 1 ? 1 : 0.35;
      return {
        size: st.size,
        maxHp: Math.round(st.maxHp * (1 + ((s.health - 70) / 220) * m)),
        speed: Math.round(st.speed * (1 + ((s.speed - 75) / 220) * m)),
        attack: Math.round(st.attack * (1 + ((s.attack - 70) / 180) * m)),
        defense: Math.round(st.defense * (1 + ((s.defense - 65) / 180) * m))
      };
    };

    /* ========================================================================
       2. PROCEDURAL WEB AUDIO ENGINE
       ======================================================================== */
    const OceanAudio = (() => {
      let ctx = null, ambientGain = null;
      let settings = { muted: false, sfx: 0.7, music: 0.45 };

      function ensure() {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) ctx = new AC();
        }
        if (ctx && ctx.state === 'suspended') ctx.resume();
        return ctx;
      }

      function startAmbience() {
        const c = ensure();
        if (!c || ambientGain) return;
        const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
        const d = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < d.length; i++) { d[i] = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; last = d[i]; d[i] *= 3.2; }
        const src = c.createBufferSource();
        src.buffer = buf; src.loop = true;
        const filt = c.createBiquadFilter();
        filt.type = 'lowpass'; filt.frequency.value = 260;
        const g = c.createGain();
        g.gain.value = settings.muted ? 0 : settings.music * 0.14;
        src.connect(filt).connect(g).connect(c.destination);
        src.start();
        ambientGain = g;

        const scale = [130.81, 146.83, 164.81, 196.0, 220.0, 261.63];
        setInterval(() => {
          if (settings.muted || !ctx || ctx.state !== 'running') return;
          const osc = ctx.createOscillator(), gn = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(scale[Math.floor(Math.random() * scale.length)], ctx.currentTime);
          gn.gain.setValueAtTime(0.0001, ctx.currentTime);
          gn.gain.exponentialRampToValueAtTime(Math.max(0.001, settings.music * 0.055), ctx.currentTime + 0.9);
          gn.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.4);
          osc.connect(gn).connect(ctx.destination);
          osc.start(); osc.stop(ctx.currentTime + 3.5);
        }, 3200);
      }

      function tone(f1, f2, dur, type = 'sine', vol = 0.2) {
        if (settings.muted) return;
        const c = ensure();
        if (!c) return;
        const now = c.currentTime, osc = c.createOscillator(), g = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f1, now);
        if (f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + dur);
        g.gain.setValueAtTime(Math.max(0.001, vol * settings.sfx), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + dur + 0.02);
      }

      return {
        applySettings: (s) => { settings = { ...settings, ...s }; if (ambientGain) ambientGain.gain.value = settings.muted ? 0 : settings.music * 0.14; },
        unlock: () => { ensure(); startAmbience(); },
        click: () => tone(520, 740, 0.08, 'triangle', 0.14),
        eat: () => { tone(360, 620, 0.09, 'sine', 0.18); setTimeout(() => tone(520, 860, 0.08, 'triangle', 0.14), 50); },
        bite: (shark) => { tone(shark ? 120 : 220, 48, 0.16, 'sawtooth', shark ? 0.32 : 0.2); tone(90, 35, 0.18, 'square', 0.12); },
        hit: () => tone(150, 55, 0.14, 'sawtooth', 0.25),
        dash: () => tone(260, 780, 0.18, 'sine', 0.18),
        ability: () => { tone(330, 660, 0.18, 'triangle', 0.22); setTimeout(() => tone(495, 880, 0.22, 'sine', 0.18), 90); },
        evolve: () => [261.6, 329.6, 392, 523.25, 659.25].forEach((n, i) => setTimeout(() => tone(n, n * 1.02, 0.45, 'triangle', 0.24), i * 95)),
        death: () => tone(240, 52, 0.55, 'sawtooth', 0.28)
      };
    })();

    /* ========================================================================
       3. 2.5D ARTICULATED FISH & UNDERWATER WORLD RENDERER
       ======================================================================== */
    const OceanRenderer = (() => {
      const worldProps = (() => {
        let seed = 4219;
        const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        const corals = [], kelps = [], rocks = [], vents = [];
        for (let i = 0; i < 65; i++) corals.push({ x: 100 + rand() * 2250, y: 120 + rand() * 1450, r: 22 + rand() * 38, color: ['#fb7185', '#f97316', '#facc15', '#c084fc', '#2dd4bf'][Math.floor(rand() * 5)], branches: 4 + Math.floor(rand() * 4) });
        for (let i = 0; i < 75; i++) kelps.push({ x: 2450 + rand() * 2250, y: 120 + rand() * 1480, h: 70 + rand() * 110, phase: rand() * 6.28 });
        for (let i = 0; i < 42; i++) rocks.push({ x: 140 + rand() * 4520, y: 140 + rand() * 2920, rx: 45 + rand() * 85, ry: 30 + rand() * 55, cave: rand() < 0.35 });
        for (let i = 0; i < 18; i++) vents.push({ x: 2550 + rand() * 2100, y: 1750 + rand() * 1300, r: 26 + rand() * 24 });
        return { corals, kelps, rocks, vents, shipwreck: { x: 1120, y: 2380 } };
      })();

      function drawFish(ctx, opts) {
        const { x, y, angle = 0, size = 24, starterId = 'clownfish', stage = 1, time = 0, biting = false, hit = false, buffs = [], speedRatio = 0.8 } = opts;
        const { shape, colors } = stage === 1 ? getStarter(starterId) : getStageData(stage);
        const wag = Math.sin(time * (0.008 + speedRatio * 0.007) + x * 0.02) * 0.28;
        const finFlutter = Math.sin(time * 0.012 + y * 0.02) * 0.25;
        const jawOpen = biting ? 0.42 : 0.05;
        const isArmored = buffs.includes('armor_skin');
        const isRage = buffs.includes('rage_mode');
        const isBoost = buffs.includes('speed_boost') || buffs.includes('ocean_dash');

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        if (Math.cos(angle) < 0) ctx.scale(1, -1);

        if (isRage || isArmored || isBoost) {
          ctx.beginPath();
          ctx.arc(0, 0, size * 1.38, 0, Math.PI * 2);
          ctx.fillStyle = isRage ? 'rgba(239,68,68,0.24)' : isArmored ? 'rgba(250,204,21,0.22)' : 'rgba(56,189,248,0.22)';
          ctx.fill();
        }

        let len = size * 1.35, wid = size * 0.64;
        if (shape === 'barracuda' || shape === 'swordfish') { len = size * 1.85; wid = size * 0.44; }
        else if (shape === 'sardine') { len = size * 1.5; wid = size * 0.42; }
        else if (shape === 'pufferfish') { len = size * 1.05; wid = size * (isArmored ? 1.15 : 0.88); }
        else if (shape === 'grouper') { len = size * 1.35; wid = size * 0.86; }
        else if (shape === 'shark' || shape === 'hammerhead' || shape === 'megalodon') { len = size * 1.65; wid = size * 0.62; }

        // Tail
        ctx.save();
        ctx.translate(-len * 0.78, 0);
        ctx.rotate(wag);
        ctx.beginPath();
        if (shape === 'shark' || shape === 'hammerhead' || shape === 'megalodon') {
          ctx.moveTo(0, 0); ctx.quadraticCurveTo(-size * 0.6, -size * 0.55, -size * 0.95, -size * 0.92);
          ctx.quadraticCurveTo(-size * 0.42, -size * 0.1, -size * 0.35, 0);
          ctx.quadraticCurveTo(-size * 0.48, size * 0.35, -size * 0.65, size * 0.68); ctx.closePath();
        } else if (shape === 'swordfish' || shape === 'barracuda') {
          ctx.moveTo(0, 0); ctx.lineTo(-size * 0.82, -size * 0.72); ctx.lineTo(-size * 0.36, 0); ctx.lineTo(-size * 0.82, size * 0.72); ctx.closePath();
        } else {
          ctx.moveTo(0, 0); ctx.quadraticCurveTo(-size * 0.65, -size * 0.62, -size * 0.75, -size * 0.48);
          ctx.quadraticCurveTo(-size * 0.45, 0, -size * 0.75, size * 0.48); ctx.quadraticCurveTo(-size * 0.65, size * 0.62, 0, 0);
        }
        ctx.fillStyle = colors.fin; ctx.fill();
        ctx.restore();

        // Dorsal Fin
        ctx.fillStyle = colors.fin;
        ctx.beginPath();
        if (shape === 'shark' || shape === 'hammerhead' || shape === 'megalodon') {
          ctx.moveTo(len * 0.1, -wid * 0.78); ctx.quadraticCurveTo(-len * 0.1, -wid * 1.95, -len * 0.34, -wid * 0.72);
        } else if (shape === 'lionfish') {
          for (let i = 0; i < 6; i++) { const px = len * (0.35 - i * 0.17); ctx.moveTo(px, -wid * 0.7); ctx.lineTo(px - size * 0.25, -wid * 1.75); ctx.lineTo(px - size * 0.08, -wid * 0.7); }
        } else if (shape === 'swordfish') {
          ctx.moveTo(len * 0.3, -wid * 0.75); ctx.quadraticCurveTo(0, -wid * 2.2, -len * 0.25, -wid * 0.68);
        } else {
          ctx.moveTo(len * 0.22, -wid * 0.72); ctx.quadraticCurveTo(-len * 0.12, -wid * 1.48, -len * 0.48, -wid * 0.58);
        }
        ctx.fill();

        // Body
        const bodyGrad = ctx.createLinearGradient(0, -wid, 0, wid);
        bodyGrad.addColorStop(0, hit ? '#ffffff' : colors.primary);
        bodyGrad.addColorStop(0.65, hit ? '#fca5a5' : colors.primary);
        bodyGrad.addColorStop(1, colors.belly);
        ctx.beginPath();
        ctx.moveTo(len, 0);
        ctx.bezierCurveTo(len * 0.65, -wid * 1.05, -len * 0.45, -wid * 0.95, -len * 0.88, 0);
        ctx.bezierCurveTo(-len * 0.45, wid * 0.95, len * 0.65, wid * 1.05, len, 0);
        ctx.closePath();
        ctx.fillStyle = bodyGrad; ctx.fill();
        ctx.lineWidth = Math.max(1.2, size * 0.05); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.stroke();

        // Markings
        ctx.save(); ctx.clip();
        if (shape === 'clownfish' || shape === 'tropical') {
          ctx.fillStyle = colors.secondary;
          [-0.38, 0.08, 0.52].forEach(p => ctx.fillRect(len * p - size * 0.14, -wid * 1.2, size * 0.26, wid * 2.4));
        } else if (shape === 'tang') {
          ctx.fillStyle = colors.secondary; ctx.beginPath(); ctx.ellipse(0, -wid * 0.2, len * 0.55, wid * 0.45, 0, 0, Math.PI * 2); ctx.fill();
        } else if (shape === 'barracuda' || shape === 'lionfish') {
          ctx.fillStyle = colors.secondary; for (let i = -4; i <= 4; i++) ctx.fillRect(i * size * 0.28, -wid, size * 0.09, wid * 1.3);
        } else if (shape === 'grouper' || shape === 'pufferfish') {
          ctx.fillStyle = colors.secondary; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-len * 0.4 + i * size * 0.22, ((i % 2) * 2 - 1) * wid * 0.35, size * 0.13, 0, Math.PI * 2); ctx.fill(); }
        } else if (shape === 'shark' || shape === 'hammerhead' || shape === 'megalodon') {
          ctx.strokeStyle = 'rgba(15,23,42,0.75)'; ctx.lineWidth = Math.max(1.5, size * 0.045);
          for (let g = 0; g < 4; g++) { const gx = len * (0.18 - g * 0.09); ctx.beginPath(); ctx.moveTo(gx, -wid * 0.25); ctx.lineTo(gx - size * 0.04, wid * 0.3); ctx.stroke(); }
          if (shape === 'megalodon') { ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(len * 0.05, -wid * 0.45); ctx.lineTo(-len * 0.22, wid * 0.15); ctx.stroke(); }
        }
        ctx.restore();

        if (shape === 'swordfish') {
          ctx.beginPath(); ctx.moveTo(len * 0.9, -size * 0.09); ctx.lineTo(len * 1.78, 0); ctx.lineTo(len * 0.9, size * 0.09); ctx.closePath();
          ctx.fillStyle = '#cbd5e1'; ctx.fill();
        }
        if (shape === 'hammerhead') {
          ctx.fillStyle = colors.primary; ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(len * 0.72, -wid * 1.05, size * 0.38, wid * 2.1, size * 0.15);
          else ctx.rect(len * 0.72, -wid * 1.05, size * 0.38, wid * 2.1);
          ctx.fill();
        }
        if (shape === 'pufferfish' || isArmored) {
          const sp = isArmored ? size * 0.34 : size * 0.16;
          ctx.strokeStyle = isArmored ? '#fde047' : '#fef3c7'; ctx.lineWidth = 2;
          for (let i = 0; i < 12; i++) {
            const a = (Math.PI * 2 * i) / 12;
            ctx.beginPath(); ctx.moveTo(Math.cos(a) * len * 0.78, Math.sin(a) * wid * 0.85); ctx.lineTo(Math.cos(a) * (len * 0.78 + sp), Math.sin(a) * (wid * 0.85 + sp)); ctx.stroke();
          }
        }

        // Jaw & Teeth
        if (biting || stage >= 3 || shape === 'piranha') {
          ctx.save(); ctx.translate(len * 0.52, wid * 0.18); ctx.rotate(jawOpen);
          ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * 0.44, -size * 0.08); ctx.lineTo(len * 0.38, size * (biting ? 0.28 : 0.1)); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fff'; const teeth = stage >= 7 ? 5 : 3;
          for (let t = 0; t < teeth; t++) { const tx = len * (0.1 + t * 0.07); ctx.beginPath(); ctx.moveTo(tx, 0); ctx.lineTo(tx + 3, size * 0.12); ctx.lineTo(tx + 6, 0); ctx.fill(); }
          ctx.restore();
        }

        // Pectoral Fin
        ctx.save(); ctx.translate(len * 0.08, wid * 0.38); ctx.rotate(finFlutter + 0.3);
        ctx.beginPath(); ctx.ellipse(-size * 0.18, size * 0.18, size * 0.42, size * 0.18, -0.5, 0, Math.PI * 2);
        ctx.fillStyle = colors.fin; ctx.globalAlpha = 0.88; ctx.fill(); ctx.restore();

        // Eye
        const eyeX = shape === 'hammerhead' ? len * 0.92 : len * 0.56;
        const eyeY = shape === 'hammerhead' ? -wid * 0.88 : -wid * 0.24;
        ctx.beginPath(); ctx.arc(eyeX, eyeY, Math.max(2.6, size * 0.13), 0, Math.PI * 2); ctx.fillStyle = isRage ? '#ef4444' : '#fff'; ctx.fill();
        ctx.beginPath(); ctx.arc(eyeX + size * 0.04, eyeY, Math.max(1.5, size * 0.07), 0, Math.PI * 2); ctx.fillStyle = '#020617'; ctx.fill();
        ctx.restore();
      }

      function drawWorldBackground(ctx, cam, w, h, time, quality) {
        const zone = getZoneAt(cam.x, cam.y);
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, zone.bgTop); grad.addColorStop(1, zone.bgBot);
        ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);

        if (quality === 'high' && cam.y < 1900) {
          const alpha = Math.max(0.02, 0.12 * (1 - cam.y / 2100));
          for (let i = 0; i < 7; i++) {
            const rx = ((i * 340 - cam.x * 0.25 + Math.sin(time * 0.0005 + i) * 60) % (w + 400)) - 120;
            const g = ctx.createLinearGradient(rx, 0, rx + 90, h * 0.85);
            g.addColorStop(0, `rgba(186,230,253,${alpha})`); g.addColorStop(1, 'rgba(186,230,253,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(rx, 0); ctx.lineTo(rx + 110, 0); ctx.lineTo(rx + 260, h); ctx.lineTo(rx + 90, h); ctx.closePath(); ctx.fill();
          }
        }
      }

      function drawWorldProps(ctx, cam, w, h, time) {
        const left = cam.x - w / (2 * cam.zoom) - 220, right = cam.x + w / (2 * cam.zoom) + 220;
        const top = cam.y - h / (2 * cam.zoom) - 220, bottom = cam.y + h / (2 * cam.zoom) + 220;
        const inView = (x, y) => x >= left && x <= right && y >= top && y <= bottom;

        ctx.save(); ctx.strokeStyle = 'rgba(56,189,248,0.08)'; ctx.lineWidth = 4; ctx.setLineDash([18, 18]);
        ctx.beginPath(); ctx.moveTo(2400, 0); ctx.lineTo(2400, 3200); ctx.moveTo(0, 1600); ctx.lineTo(4800, 1600); ctx.stroke(); ctx.restore();

        for (const r of worldProps.rocks) {
          if (!inView(r.x, r.y)) continue;
          ctx.fillStyle = r.y > 1600 ? '#0f172a' : '#1e293b'; ctx.beginPath(); ctx.ellipse(r.x, r.y, r.rx, r.ry, 0, 0, Math.PI * 2); ctx.fill();
          if (r.cave) { ctx.fillStyle = '#020617'; ctx.beginPath(); ctx.ellipse(r.x, r.y + r.ry * 0.2, r.rx * 0.55, r.ry * 0.48, 0, 0, Math.PI * 2); ctx.fill(); }
        }
        const sw = worldProps.shipwreck;
        if (inView(sw.x, sw.y)) {
          ctx.save(); ctx.translate(sw.x, sw.y); ctx.rotate(-0.14);
          ctx.fillStyle = '#3f2a1d'; ctx.strokeStyle = '#1c120c'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(-210, -40); ctx.lineTo(220, -55); ctx.lineTo(170, 75); ctx.lineTo(-175, 75); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#291a12'; ctx.fillRect(-70, -185, 16, 145); ctx.fillRect(65, -145, 14, 100);
          ctx.fillStyle = 'rgba(250,204,21,0.35)'; ctx.beginPath(); ctx.arc(0, 15, 36, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        for (const c of worldProps.corals) {
          if (!inView(c.x, c.y)) continue;
          ctx.strokeStyle = c.color; ctx.lineCap = 'round'; ctx.lineWidth = 9;
          for (let b = 0; b < c.branches; b++) { const a = -Math.PI + (Math.PI * (b + 0.5)) / c.branches; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + Math.cos(a) * c.r, c.y + Math.sin(a) * c.r); ctx.stroke(); }
        }
        for (const k of worldProps.kelps) {
          if (!inView(k.x, k.y)) continue;
          const sway = Math.sin(time * 0.002 + k.phase) * 22;
          ctx.strokeStyle = 'rgba(16,185,129,0.55)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(k.x, k.y); ctx.quadraticCurveTo(k.x + sway, k.y - k.h * 0.5, k.x + sway * 1.4, k.y - k.h); ctx.stroke();
        }
        for (const v of worldProps.vents) {
          if (!inView(v.x, v.y)) continue;
          const pulse = 0.4 + 0.25 * Math.sin(time * 0.005 + v.x);
          ctx.fillStyle = `rgba(168,85,247,${pulse})`; ctx.beginPath(); ctx.arc(v.x, v.y, v.r * 1.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(v.x, v.y, v.r * 0.7, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = 'rgba(239,68,68,0.55)'; ctx.lineWidth = 10; ctx.strokeRect(0, 0, WORLD.width, WORLD.height);
      }

      return { drawFish, drawWorldBackground, drawWorldProps };
    })();

    /* ========================================================================
       4. PERSISTENT SAVE, MENU & MODALS
       ======================================================================== */
    const SAVE_KEY = 'ocean_dominance_standalone_v1';
    const defaultSave = {
      playerName: 'Hunter' + Math.floor(100 + Math.random() * 899),
      selectedStarter: 'clownfish',
      highScore: 0,
      highestStage: 1,
      hallOfFame: [],
      settings: { muted: false, sfx: 0.7, music: 0.45, controls: 'hybrid', quality: 'high' }
    };
    let save = (() => {
      try {
        const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
        return { ...defaultSave, ...raw, settings: { ...defaultSave.settings, ...(raw.settings || {}) }, hallOfFame: Array.isArray(raw.hallOfFame) ? raw.hallOfFame : [] };
      } catch { return { ...defaultSave }; }
    })();

    let menuActive = true;
    function persist() {
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {}
      document.getElementById('menu-best-badge').textContent = `BEST: ${save.highScore} PTS • HIGHEST: ${getStageData(save.highestStage).name.toUpperCase()}`;
      document.getElementById('btn-quick-mute').textContent = save.settings.muted ? '🔇 Sound OFF' : '🔊 Sound ON';
      OceanAudio.applySettings(save.settings);
    }

    function recordRun(score, highestStage, eaten) {
      save.highScore = Math.max(save.highScore, Math.round(score));
      save.highestStage = Math.max(save.highestStage, highestStage);
      if (score > 0) {
        save.hallOfFame.push({ name: save.playerName, score: Math.round(score), stage: getStageData(highestStage).name, eaten, date: new Date().toLocaleDateString() });
        save.hallOfFame.sort((a, b) => b.score - a.score);
        if (save.hallOfFame.length > 15) save.hallOfFame.length = 15;
      }
      persist();
    }

    function showScreen(id) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(id).classList.add('active');
      menuActive = id !== 'screen-game';
      document.getElementById('menu-bg-canvas').style.display = menuActive ? 'block' : 'none';
    }

    function openModal(id) {
      OceanAudio.click();
      document.getElementById('modal-backdrop').classList.remove('hidden');
      document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
      document.getElementById(id).classList.remove('hidden');
      if (id === 'modal-collection') renderCollection();
      if (id === 'modal-leaderboard') renderHallOfFame();
    }

    function closeModals() {
      document.getElementById('modal-backdrop').classList.add('hidden');
      document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
    }

    function renderCollection() {
      const grid = document.getElementById('collection-grid');
      grid.innerHTML = '';
      EVOLUTION_STAGES.forEach(st => {
        const discovered = save.highestStage >= st.stage;
        const card = document.createElement('div');
        card.className = 'coll-card' + (discovered ? '' : ' undiscovered');
        card.innerHTML = `<canvas width="180" height="80"></canvas><h4>${st.stage}. ${st.name}</h4><p class="muted">${discovered ? `HP ${st.maxHp} • ATK ${st.attack}` : `Requires ${st.xpRequired} XP`}</p>`;
        grid.appendChild(card);
        OceanRenderer.drawFish(card.querySelector('canvas').getContext('2d'), { x: 90, y: 42, size: Math.min(26, 13 + st.stage * 1.4), stage: st.stage, starterId: save.selectedStarter, time: 1200 });
      });
    }

    function renderHallOfFame() {
      const wrap = document.getElementById('leaderboard-table-wrap');
      if (!save.hallOfFame.length) {
        wrap.innerHTML = '<p class="muted">No completed runs recorded yet. Dive in and set a high score!</p>';
        return;
      }
      wrap.innerHTML = `<table class="lb-table"><thead><tr><th>#</th><th>PLAYER</th><th>SPECIES</th><th>EATEN</th><th>SCORE</th></tr></thead><tbody>${save.hallOfFame.map((r, i) => `<tr><td>#${i + 1}</td><td><strong>${r.name}</strong></td><td>${r.stage}</td><td>${r.eaten}</td><td>${r.score}</td></tr>`).join('')}</tbody></table>`;
    }

    // Animated Menu Background (Sharks + Schools + Bubbles)
    (function startMenuBg() {
      const c = document.getElementById('menu-bg-canvas'), cx = c.getContext('2d');
      const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
      window.addEventListener('resize', resize); resize();
      const bgFish = Array.from({ length: 18 }, (_, i) => ({ x: Math.random() * c.width, y: 80 + Math.random() * (c.height - 160), vx: (Math.random() < 0.5 ? 1 : -1) * (0.6 + Math.random() * 1.4), starterId: STARTER_FISH[i % 6].id, stage: Math.random() < 0.7 ? 1 : 2, size: 13 + Math.random() * 12 }));
      const bubbles = Array.from({ length: 48 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: 2 + Math.random() * 5, spd: 0.4 + Math.random() * 1.2 }));
      const shark = { x: -240, y: c.height * 0.28, vx: 1.35 };

      function loop(t) {
        requestAnimationFrame(loop);
        if (!menuActive) return;
        const w = c.width, h = c.height;
        const g = cx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#075478'); g.addColorStop(0.55, '#042a46'); g.addColorStop(1, '#010d1b');
        cx.fillStyle = g; cx.fillRect(0, 0, w, h);

        for (let i = 0; i < 6; i++) {
          const rx = (i * w) / 5 + Math.sin(t * 0.0006 + i) * 40;
          const rg = cx.createLinearGradient(rx, 0, rx + 80, h * 0.8);
          rg.addColorStop(0, 'rgba(125,211,252,0.14)'); rg.addColorStop(1, 'rgba(125,211,252,0)');
          cx.fillStyle = rg; cx.beginPath(); cx.moveTo(rx, 0); cx.lineTo(rx + 95, 0); cx.lineTo(rx + 230, h); cx.lineTo(rx + 70, h); cx.fill();
        }
        shark.x += shark.vx; shark.y = h * 0.26 + Math.sin(t * 0.0012) * 28;
        if (shark.x > w + 320) shark.x = -320;
        cx.save(); cx.globalAlpha = 0.48;
        OceanRenderer.drawFish(cx, { x: shark.x, y: shark.y, angle: Math.cos(t * 0.0012) * 0.08, size: 78, stage: 7, time: t, speedRatio: 0.5 });
        cx.restore();

        for (const f of bgFish) {
          f.x += f.vx; f.y += Math.sin(t * 0.002 + f.x * 0.01) * 0.35;
          if (f.x > w + 60) f.x = -60; if (f.x < -60) f.x = w + 60;
          OceanRenderer.drawFish(cx, { x: f.x, y: f.y, angle: f.vx > 0 ? 0 : Math.PI, size: f.size, starterId: f.starterId, stage: f.stage, time: t });
        }
        for (const b of bubbles) {
          b.y -= b.spd; b.x += Math.sin(t * 0.002 + b.y * 0.03) * 0.35;
          if (b.y < -12) { b.y = h + 12; b.x = Math.random() * w; }
          cx.strokeStyle = 'rgba(186,230,253,0.42)'; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, Math.PI * 2); cx.stroke();
        }
      }
      requestAnimationFrame(loop);
    })();

    /* ========================================================================
       5. FISH SELECTION SCREEN
       ======================================================================== */
    let viewingId = save.selectedStarter, previewBiteUntil = 0, previewBoostUntil = 0;
    const isFishUnlocked = (f) => f.unlockedByDefault || save.highestStage >= (f.unlockStage || 99);

    function renderFishCards() {
      const grid = document.getElementById('fish-card-grid');
      grid.innerHTML = '';
      STARTER_FISH.forEach(fish => {
        const unlocked = isFishUnlocked(fish);
        const ab = ABILITIES[fish.ability];
        const card = document.createElement('div');
        card.className = 'fish-card' + (fish.id === viewingId ? ' viewing' : '') + (fish.id === save.selectedStarter ? ' selected' : '') + (!unlocked ? ' locked' : '');
        card.innerHTML = `<canvas width="180" height="84"></canvas><h4><span>${fish.name}</span><span>${unlocked ? ab.icon : '🔒'}</span></h4><div class="mini-stat-row"><span>SPD ${fish.speed}</span><span>HP ${fish.health}</span><span>ATK ${fish.attack}</span><span>DEF ${fish.defense}</span></div><p class="muted" style="font-size:.74rem">${unlocked ? ab.name : fish.unlockHint}</p>`;
        card.onclick = () => { OceanAudio.click(); viewingId = fish.id; updatePreviewPanel(); renderFishCards(); };
        grid.appendChild(card);
        OceanRenderer.drawFish(card.querySelector('canvas').getContext('2d'), { x: 92, y: 42, size: 22, starterId: fish.id, stage: 1, time: 900 });
      });
    }

    function updatePreviewPanel() {
      const fish = getStarter(viewingId), unlocked = isFishUnlocked(fish), ab = ABILITIES[fish.ability];
      document.getElementById('preview-name').textContent = fish.name;
      document.getElementById('preview-ability-tag').textContent = `${ab.icon} ${ab.name}`;
      document.getElementById('preview-desc').textContent = `${fish.desc} Special: ${ab.desc}`;
      document.getElementById('stat-speed').style.width = `${fish.speed}%`;
      document.getElementById('stat-health').style.width = `${fish.health}%`;
      document.getElementById('stat-attack').style.width = `${fish.attack}%`;
      document.getElementById('stat-defense').style.width = `${fish.defense}%`;
      const note = document.getElementById('preview-unlock-note'), btn = document.getElementById('btn-select-fish');
      if (unlocked) {
        note.classList.add('hidden'); btn.disabled = false;
        btn.textContent = save.selectedStarter === fish.id ? '✓ SELECTED' : 'SELECT FISH';
      } else {
        note.classList.remove('hidden'); note.textContent = `Locked — ${fish.unlockHint} in any match to unlock!`;
        btn.disabled = true; btn.textContent = 'LOCKED';
      }
    }

    (function startPreviewCanvas() {
      const c = document.getElementById('preview-fish-canvas'), cx = c.getContext('2d');
      function draw(t) {
        requestAnimationFrame(draw);
        if (!document.getElementById('screen-select').classList.contains('active')) return;
        cx.clearRect(0, 0, c.width, c.height);
        cx.strokeStyle = 'rgba(186,230,253,0.35)';
        for (let i = 0; i < 12; i++) { cx.beginPath(); cx.arc((i * 37 + t * 0.02) % c.width, c.height - ((t * 0.05 + i * 29) % c.height), 2 + (i % 3), 0, Math.PI * 2); cx.stroke(); }
        const now = performance.now(), fish = getStarter(viewingId), boost = now < previewBoostUntil;
        OceanRenderer.drawFish(cx, {
          x: c.width * 0.5 + Math.sin(t * (boost ? 0.007 : 0.0022)) * (boost ? 45 : 22),
          y: c.height * 0.52 + Math.cos(t * 0.0028) * 14,
          angle: Math.cos(t * 0.0028) * 0.1, size: 46, starterId: fish.id, stage: 1, time: t,
          biting: now < previewBiteUntil, buffs: boost ? [fish.ability] : [], speedRatio: boost ? 1.8 : 0.9
        });
      }
      requestAnimationFrame(draw);
    })();

    /* ========================================================================
       6. STANDALONE 60FPS GAME ENGINE (COMBAT, EVOLUTION, AI & HUD)
       ======================================================================== */
    const canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d');
    const miniCanvas = document.getElementById('minimap-canvas'), miniCtx = miniCanvas.getContext('2d');
    const resizeGame = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resizeGame); resizeGame();

    let running = false, paused = false, nextUid = 1;
    let player = null, ais = [], orbs = [], particles = [], floatTexts = [];
    const cam = { x: 1000, y: 800, zoom: 1 };
    const keys = {}, pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    const joy = { active: false, dx: 0, dy: 0, touchId: null };

    function spawnParticles(x, y, count, color, speed = 120, ring = false) {
      if (ring) { particles.push({ ring: true, x, y, r: 12, maxR: speed, color, life: 0.7, maxLife: 0.7 }); return; }
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, s = 25 + Math.random() * speed;
        particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 2 + Math.random() * 4.5, color, life: 0.45 + Math.random() * 0.45, maxLife: 0.9 });
      }
    }
    function addFloatText(x, y, text, color = '#fde047') { floatTexts.push({ x, y, text, color, life: 1.0 }); }

    function spawnOrb(x, y, xp = 14, meat = false) {
      orbs.push({ id: nextUid++, x: x ?? 120 + Math.random() * (WORLD.width - 240), y: y ?? 120 + Math.random() * (WORLD.height - 240), xp, meat, radius: meat ? 11 : 6, createdAt: Date.now() });
    }

    function spawnAI(forcedRole) {
      const roles = ['flee', 'flee', 'flee', 'forage', 'forage', 'rival', 'aggressive', 'defensive', 'apex'];
      const role = forcedRole || roles[Math.floor(Math.random() * roles.length)];
      let stage = 1, x = 0, y = 0, starterId = 'sardine', name = 'Reef Minnow', isRival = false;

      if (role === 'flee') {
        stage = Math.random() < 0.72 ? 1 : 2;
        starterId = ['sardine', 'clownfish', 'blue_tang', 'goldfish'][Math.floor(Math.random() * 4)];
        x = 180 + Math.random() * 2500; y = 180 + Math.random() * 1700;
        name = stage === 1 ? getStarter(starterId).name : 'Tropical Fish';
      } else if (role === 'forage') {
        stage = Math.random() < 0.55 ? 2 : 3; starterId = 'small_piranha';
        x = 250 + Math.random() * (WORLD.width - 500); y = 250 + Math.random() * (WORLD.height - 500);
        name = getStageData(stage).name;
      } else if (role === 'rival') {
        isRival = true;
        stage = [2, 3, 4, 5, 6][Math.floor(Math.random() * 5)];
        starterId = STARTER_FISH[Math.floor(Math.random() * 6)].id;
        x = 400 + Math.random() * (WORLD.width - 800); y = 400 + Math.random() * (WORLD.height - 800);
        name = RIVAL_NAMES[Math.floor(Math.random() * RIVAL_NAMES.length)];
      } else if (role === 'aggressive') {
        stage = [3, 4, 6][Math.floor(Math.random() * 3)]; starterId = 'small_piranha';
        x = 1700 + Math.random() * 2800; y = 400 + Math.random() * 2400;
        name = 'Wild ' + getStageData(stage).name;
      } else if (role === 'defensive') {
        stage = Math.random() < 0.45 ? 1 : 5; starterId = 'pufferfish';
        x = 200 + Math.random() * 2200; y = 1350 + Math.random() * 1550;
        name = stage === 1 ? 'Spiky Puffer' : 'Reef Grouper';
      } else {
        stage = [7, 7, 8, 9][Math.floor(Math.random() * 4)]; starterId = 'reef_pup';
        x = 1800 + Math.random() * 2700; y = 1750 + Math.random() * 1250;
        name = 'Apex ' + getStageData(stage).name;
      }

      const st = buildStats(starterId, stage);
      ais.push({
        id: 'ai_' + (nextUid++), isAI: !isRival, isRival, role, name, starterId, stage,
        x, y, homeX: x, homeY: y, vx: 0, vy: 0, angle: Math.random() * Math.PI * 2,
        size: st.size, hp: st.maxHp, maxHp: st.maxHp,
        speed: st.speed * (role === 'apex' ? 0.85 : 0.82), attack: st.attack * 0.84, defense: st.defense,
        score: Math.round(70 * Math.pow(1.65, stage - 1)), xpValue: Math.round(30 * Math.pow(1.45, stage - 1)),
        lastBite: 0, biteAnimUntil: 0, hitUntil: 0, combatUntil: 0, buffs: {},
        aiTurnAt: 0, wanderAngle: Math.random() * Math.PI * 2
      });
    }

    function initWorld(playerName, starterId) {
      ais = []; orbs = []; particles = []; floatTexts = [];
      const st = buildStats(starterId, 1);
      player = {
        id: 'player', isPlayer: true, name: playerName, starterId, stage: 1, highestStage: 1,
        x: 700 + Math.random() * 1100, y: 450 + Math.random() * 800, vx: 0, vy: 0, angle: 0,
        size: st.size, hp: st.maxHp, maxHp: st.maxHp, speed: st.speed, attack: st.attack, defense: st.defense,
        energy: 100, maxEnergy: 100, xp: 0, score: 0, eaten: 0,
        biggestDefeatedSize: 0, biggestDefeatedName: '',
        abilities: computeAbilities(starterId, 1), cooldowns: {}, buffs: {},
        lastBite: 0, lastDodge: 0, biteAnimUntil: 0, hitUntil: 0, invulnUntil: Date.now() + 2500, combatUntil: 0,
        alive: true, joinedAt: Date.now()
      };
      cam.x = player.x; cam.y = player.y; cam.zoom = 1.05;

      for (let i = 0; i < 105; i++) spawnOrb();
      for (let i = 0; i < 20; i++) spawnAI('flee');
      for (let i = 0; i < 12; i++) spawnAI('forage');
      for (let i = 0; i < 7; i++) spawnAI('rival');
      for (let i = 0; i < 9; i++) spawnAI('aggressive');
      for (let i = 0; i < 7; i++) spawnAI('defensive');
      for (let i = 0; i < 5; i++) spawnAI('apex');

      document.getElementById('hud-abilities').innerHTML = '';
      renderAbilityBar();
    }

    function activeBuffNames(ent, now) {
      return Object.keys(ent.buffs).filter(k => ent.buffs[k] > now);
    }

    function awardPlayerXp(xpGain, scoreGain, victim) {
      player.xp += xpGain;
      player.score += scoreGain;
      if (victim) {
        player.eaten += 1;
        if (victim.size > player.biggestDefeatedSize) {
          player.biggestDefeatedSize = Math.round(victim.size);
          player.biggestDefeatedName = victim.name;
        }
      }
      const newStage = getStageForXp(player.xp);
      if (newStage > player.stage) {
        player.stage = newStage;
        player.highestStage = Math.max(player.highestStage, newStage);
        const st = buildStats(player.starterId, newStage);
        const ratio = player.hp / player.maxHp;
        player.size = st.size; player.maxHp = st.maxHp;
        player.hp = Math.min(st.maxHp, Math.round(st.maxHp * Math.max(0.78, ratio + 0.35)));
        player.speed = st.speed; player.attack = st.attack; player.defense = st.defense;
        player.abilities = computeAbilities(player.starterId, newStage);
        document.getElementById('hud-abilities').innerHTML = '';
        save.highestStage = Math.max(save.highestStage, newStage); persist();

        OceanAudio.evolve();
        spawnParticles(player.x, player.y, 28, '#fde047', 230);
        spawnParticles(player.x, player.y, 1, '#38bdf8', 180, true);
        const banner = document.getElementById('evo-banner');
        document.getElementById('evo-banner-title').textContent = getStageData(newStage).name.toUpperCase();
        banner.classList.remove('hidden'); banner.style.animation = 'none'; banner.offsetHeight; banner.style.animation = '';
        setTimeout(() => banner.classList.add('hidden'), 3100);
      } else {
        const curReq = getStageData(player.stage).xpRequired;
        const nextSt = getStageData(Math.min(9, player.stage + 1));
        const frac = nextSt.stage > player.stage ? clamp((player.xp - curReq) / Math.max(1, nextSt.xpRequired - curReq), 0, 1) : 0;
        player.size = getStageData(player.stage).size * (1 + frac * 0.14);
      }
    }

    function getLeaderboard() {
      const list = [];
      if (player && player.alive) list.push({ id: player.id, name: player.name, score: Math.round(player.score), stage: player.stage });
      for (const a of ais) if (a.isRival || a.stage >= 5) list.push({ id: a.id, name: a.name, score: Math.round(a.score), stage: a.stage });
      list.sort((a, b) => b.score - a.score);
      return list.slice(0, 8);
    }

    function killEntity(victim, killer) {
      spawnParticles(victim.x, victim.y, 22, '#ef4444', 190);
      const count = clamp(Math.round(victim.size / 16), 2, 6);
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count;
        spawnOrb(clamp(victim.x + Math.cos(a) * 28, 60, WORLD.width - 60), clamp(victim.y + Math.sin(a) * 28, 60, WORLD.height - 60), Math.round((victim.xpValue || 40) * 0.28), true);
      }

      if (killer && killer.isPlayer) {
        const xpGain = victim.xpValue || 50;
        awardPlayerXp(xpGain, xpGain * 2, victim);
        player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.16);
        OceanAudio.eat();
        addFloatText(victim.x, victim.y - 18, `+${xpGain} XP`, '#4ade80');
      } else if (killer) {
        killer.hp = Math.min(killer.maxHp, killer.hp + killer.maxHp * 0.22);
        killer.score += victim.xpValue || 50;
      }

      if (victim.isPlayer) {
        player.alive = false;
        OceanAudio.death();
        const lb = getLeaderboard();
        const rank = lb.findIndex(r => r.score <= player.score) + 1 || lb.length + 1;
        recordRun(player.score, player.highestStage, player.eaten);
        document.getElementById('go-killer').textContent = `Defeated by ${killer ? killer.name : 'The Abyss'}`;
        document.getElementById('go-score').textContent = Math.round(player.score);
        document.getElementById('go-eaten').textContent = player.eaten;
        document.getElementById('go-biggest').textContent = player.biggestDefeatedName || 'None';
        document.getElementById('go-evo').textContent = getStageData(player.highestStage).name;
        document.getElementById('go-time').textContent = `${Math.max(1, Math.round((Date.now() - player.joinedAt) / 1000))}s`;
        document.getElementById('go-rank').textContent = `#${rank}`;
        document.getElementById('gameover-overlay').classList.remove('hidden');
      } else {
        const role = victim.role;
        ais = ais.filter(a => a.id !== victim.id);
        setTimeout(() => { if (running) spawnAI(role); }, 3000);
      }
    }

    function performBite(attacker) {
      const now = Date.now();
      const cd = attacker.isPlayer ? 440 : 950;
      if (now - attacker.lastBite < cd) return;
      if (attacker.isPlayer && attacker.energy < 8) return;

      attacker.lastBite = now;
      attacker.biteAnimUntil = now + 260;
      if (attacker.isPlayer) attacker.energy = Math.max(0, attacker.energy - 8);

      const isPower = attacker.buffs.power_bite > now;
      const isRage = attacker.buffs.rage_mode > now;
      const mx = attacker.x + Math.cos(attacker.angle) * (attacker.size * 0.85);
      const my = attacker.y + Math.sin(attacker.angle) * (attacker.size * 0.85);
      const reach = attacker.size * 1.18;

      spawnParticles(mx, my, isPower ? 14 : 6, isPower ? '#facc15' : '#bae6fd', 130);
      if (attacker.isPlayer) OceanAudio.bite(attacker.size >= 60);

      const targets = attacker.isPlayer ? ais : [player, ...ais];
      for (const target of targets) {
        if (!target || target.id === attacker.id || (target.isPlayer && !target.alive)) continue;
        if (target.invulnUntil > now) continue;
        if (Math.hypot(target.x - mx, target.y - my) > reach + target.size * 0.85) continue;

        const ratio = attacker.size / target.size;
        let dmg;
        if (ratio >= 1.55) dmg = target.hp + 999;
        else {
          const armor = target.buffs.armor_skin > now ? 0.45 : 1;
          const raw = attacker.attack * (isPower ? 2.2 : 1) * (isRage ? 1.6 : 1) * clamp(ratio, 0.72, 1.4);
          dmg = Math.max(8, Math.round((raw - target.defense * 0.35) * armor));
        }

        target.hp -= dmg;
        target.hitUntil = now + 240;
        target.combatUntil = now + 6000;
        attacker.combatUntil = now + 6000;

        const ka = Math.atan2(target.y - attacker.y, target.x - attacker.x);
        const kb = isPower ? 440 : 210;
        target.vx += Math.cos(ka) * kb; target.vy += Math.sin(ka) * kb;

        spawnParticles(target.x, target.y, 12, '#ef4444', 160);
        addFloatText(target.x, target.y - 22, `-${dmg}${isPower || ratio >= 1.55 ? '!' : ''}`, isPower ? '#fde047' : '#f87171');
        if (target.isPlayer) OceanAudio.hit();
        if (!target.isPlayer && target.role === 'defensive' && !(target.buffs.armor_skin > now)) target.buffs.armor_skin = now + 4500;
        if (isPower) delete attacker.buffs.power_bite;
        if (target.hp <= 0) killEntity(target, attacker);
        break;
      }
    }

    function triggerDodge() {
      const now = Date.now();
      if (!player || !player.alive || now - player.lastDodge < 2000 || player.energy < 18) return;
      player.lastDodge = now; player.energy -= 18; player.invulnUntil = now + 460;
      player.vx += Math.cos(player.angle) * 540; player.vy += Math.sin(player.angle) * 540;
      spawnParticles(player.x, player.y, 14, '#7dd3fc', 150);
      spawnParticles(player.x, player.y, 1, '#22d3ee', 90, true);
      OceanAudio.dash();
    }

    function triggerAbility(id) {
      const now = Date.now();
      if (!player || !player.alive || !player.abilities.includes(id)) return;
      const ab = ABILITIES[id];
      if (!ab || (player.cooldowns[id] || 0) > now || player.energy < ab.energy) return;
      player.energy -= ab.energy;
      player.cooldowns[id] = now + ab.cooldown;
      player.buffs[id] = now + ab.duration;
      if (id === 'ocean_dash') {
        player.invulnUntil = now + 500;
        player.vx += Math.cos(player.angle) * 660; player.vy += Math.sin(player.angle) * 660;
      }
      spawnParticles(player.x, player.y, 16, '#7dd3fc', 160);
      spawnParticles(player.x, player.y, 1, '#22d3ee', 100, true);
      OceanAudio.ability();
    }

    function renderAbilityBar() {
      if (!player) return;
      const bar = document.getElementById('hud-abilities'), now = Date.now();
      if (bar.childElementCount !== player.abilities.length) {
        bar.innerHTML = '';
        player.abilities.forEach((id, idx) => {
          const ab = ABILITIES[id], btn = document.createElement('button');
          btn.className = 'ab-slot'; btn.dataset.ab = id; btn.title = `${ab.name}: ${ab.desc}`;
          btn.innerHTML = `<span class="ab-key">${idx + 1}</span><span class="ab-icon">${ab.icon}</span><span class="ab-name">${ab.name}</span><div class="ab-cd hidden"></div>`;
          btn.onclick = () => triggerAbility(id);
          bar.appendChild(btn);
        });
      }
      const buffs = activeBuffNames(player, now);
      [...bar.children].forEach(el => {
        const id = el.dataset.ab, rem = (player.cooldowns[id] || 0) - now, cd = el.querySelector('.ab-cd');
        el.classList.toggle('active-buff', buffs.includes(id));
        if (rem > 0) { cd.classList.remove('hidden'); cd.textContent = (rem / 1000).toFixed(1); }
        else cd.classList.add('hidden');
      });
    }

    function updateSimulation(dt, now) {
      if (!player) return;

      if (player.alive) {
        let dx = 0, dy = 0, throttle = 0;
        if (joy.active) { dx = joy.dx; dy = joy.dy; throttle = Math.min(1, Math.hypot(dx, dy)); }
        else {
          if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
          if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
          if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
          if (keys['KeyD'] || keys['ArrowRight']) dx += 1;
          if (dx !== 0 || dy !== 0) throttle = 1;
          else if (save.settings.controls !== 'keyboard' && pointer.active) {
            const mx = (pointer.x - canvas.width / 2) / cam.zoom + cam.x;
            const my = (pointer.y - canvas.height / 2) / cam.zoom + cam.y;
            dx = mx - player.x; dy = my - player.y;
            const d = Math.hypot(dx, dy);
            throttle = d < 18 ? 0.08 : Math.min(1, d / 140);
          }
        }
        if (throttle > 0.02) player.angle += angleDiff(player.angle, Math.atan2(dy, dx)) * Math.min(1, dt * 10);

        let spdMult = 1;
        if (player.buffs.speed_boost > now) spdMult *= 1.55;
        if (player.buffs.rage_mode > now) spdMult *= 1.2;
        if (player.buffs.ocean_dash > now) { spdMult *= 2.4; throttle = 1; }

        const maxSpd = player.speed * spdMult;
        player.vx += (Math.cos(player.angle) * maxSpd * throttle - player.vx) * Math.min(1, dt * 6.5);
        player.vy += (Math.sin(player.angle) * maxSpd * throttle - player.vy) * Math.min(1, dt * 6.5);
        player.x = clamp(player.x + player.vx * dt, player.size, WORLD.width - player.size);
        player.y = clamp(player.y + player.vy * dt, player.size, WORLD.height - player.size);

        player.energy = Math.min(player.maxEnergy, player.energy + 15 * dt);
        if (now > player.combatUntil && player.hp < player.maxHp) player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.04 * dt);

        for (let i = orbs.length - 1; i >= 0; i--) {
          const o = orbs[i];
          if (Math.hypot(player.x - o.x, player.y - o.y) < player.size + o.radius + 9) {
            orbs.splice(i, 1);
            awardPlayerXp(o.xp, o.xp, null);
            player.hp = Math.min(player.maxHp, player.hp + (o.meat ? 14 : 4));
            OceanAudio.eat();
            spawnParticles(o.x, o.y, 7, '#38bdf8', 90);
            addFloatText(o.x, o.y - 16, `+${o.xp} XP`, '#4ade80');
          }
        }

        for (const ai of [...ais]) {
          if (player.size >= ai.size * 1.6 && Math.hypot(player.x - ai.x, player.y - ai.y) < player.size * 0.85 + ai.size * 0.5) {
            player.biteAnimUntil = now + 220;
            killEntity(ai, player);
          }
        }
      }

      const allFish = player.alive ? [player, ...ais] : ais;
      for (const ai of [...ais]) {
        let targetAngle = ai.wanderAngle, throttle = 0.56;
        let threat = null, tDist = 360, prey = null, pDist = ai.role === 'apex' ? 520 : 380;

        for (const o of allFish) {
          if (o.id === ai.id) continue;
          const d = Math.hypot(ai.x - o.x, ai.y - o.y);
          if (o.size > ai.size * 1.18 && d < tDist) { tDist = d; threat = o; }
          else if (o.size < ai.size * 1.04 && d < pDist) {
            if (ai.role === 'aggressive' || ai.role === 'apex' || ai.role === 'rival' || (ai.role === 'forage' && o.size < ai.size * 0.85)) {
              pDist = d; prey = o;
            }
          }
        }

        if (threat && ai.role !== 'apex') { targetAngle = Math.atan2(ai.y - threat.y, ai.x - threat.x); throttle = 1.0; }
        else if (prey) {
          targetAngle = Math.atan2(prey.y - ai.y, prey.x - ai.x); throttle = 0.92;
          if (pDist < ai.size * 1.4 + prey.size * 0.7) performBite(ai);
        } else {
          if (now > ai.aiTurnAt) {
            ai.aiTurnAt = now + 1500 + Math.random() * 2500;
            const hd = Math.hypot(ai.homeX - ai.x, ai.homeY - ai.y);
            ai.wanderAngle = hd > 750 ? Math.atan2(ai.homeY - ai.y, ai.homeX - ai.x) + (Math.random() - 0.5) * 0.7 : ai.wanderAngle + (Math.random() - 0.5) * 1.6;
          }
          targetAngle = ai.wanderAngle;
        }

        if (ai.x < 160) targetAngle = 0; else if (ai.x > WORLD.width - 160) targetAngle = Math.PI;
        if (ai.y < 160) targetAngle = Math.PI / 2; else if (ai.y > WORLD.height - 160) targetAngle = -Math.PI / 2;

        ai.angle += angleDiff(ai.angle, targetAngle) * Math.min(1, dt * 5);
        ai.vx += (Math.cos(ai.angle) * ai.speed * throttle - ai.vx) * Math.min(1, dt * 4);
        ai.vy += (Math.sin(ai.angle) * ai.speed * throttle - ai.vy) * Math.min(1, dt * 4);
        ai.x = clamp(ai.x + ai.vx * dt, 40, WORLD.width - 40);
        ai.y = clamp(ai.y + ai.vy * dt, 40, WORLD.height - 40);
        if (ai.hp < ai.maxHp && now > ai.combatUntil) ai.hp = Math.min(ai.maxHp, ai.hp + ai.maxHp * 0.04 * dt);
      }

      if (orbs.length < 105 && Math.random() < dt * 4) spawnOrb();
      orbs = orbs.filter(o => !o.meat || now - o.createdAt < 25000);
    }

    function updateHud() {
      if (!player) return;
      const st = getStageData(player.stage), next = getStageData(Math.min(9, player.stage + 1));
      document.getElementById('hud-player-name').textContent = player.name;
      document.getElementById('hud-zone-badge').textContent = getZoneAt(player.x, player.y).name;
      document.getElementById('hud-species').textContent = player.stage === 1 ? getStarter(player.starterId).name : st.name;
      document.getElementById('hud-evo-level').textContent = `Stage ${player.stage}/9`;

      document.getElementById('hud-hp-fill').style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
      document.getElementById('hud-hp-text').textContent = `HP ${Math.round(player.hp)}/${player.maxHp}`;
      document.getElementById('hud-en-fill').style.width = `${Math.max(0, player.energy)}%`;
      document.getElementById('hud-en-text').textContent = `EN ${Math.round(player.energy)}`;

      const xpPct = player.stage === 9 ? 100 : Math.min(100, ((player.xp - st.xpRequired) / Math.max(1, next.xpRequired - st.xpRequired)) * 100);
      document.getElementById('hud-xp-fill').style.width = `${xpPct}%`;
      document.getElementById('hud-xp-text').textContent = player.stage === 9 ? 'APEX MAX' : `XP ${Math.round(player.xp)}/${next.xpRequired}`;

      document.getElementById('hud-size').textContent = Math.round(player.size);
      document.getElementById('hud-eaten').textContent = player.eaten;
      document.getElementById('hud-score').textContent = Math.round(player.score);

      document.getElementById('hud-lb-list').innerHTML = getLeaderboard().slice(0, 7).map((r, i) =>
        `<li class="${r.id === 'player' ? 'me' : ''}"><span>${i + 1}. ${r.name}</span><span>${r.score}</span></li>`
      ).join('');
      renderAbilityBar();
    }

    function drawMinimap(now) {
      const w = miniCanvas.width, h = miniCanvas.height, sx = w / WORLD.width, sy = h / WORLD.height;
      miniCtx.clearRect(0, 0, w, h);
      ZONES.forEach(z => { miniCtx.fillStyle = z.bgBot; miniCtx.fillRect(z.x * sx, z.y * sy, z.w * sx, z.h * sy); });
      const sense = player && player.buffs.predator_sense > now;
      for (const a of ais) {
        if (!sense && !a.isRival && a.stage < 6) continue;
        miniCtx.fillStyle = a.size > (player?.size || 20) * 1.15 ? '#ef4444' : a.isRival ? '#facc15' : '#38bdf8';
        miniCtx.beginPath(); miniCtx.arc(a.x * sx, a.y * sy, a.isRival ? 3 : 2.2, 0, Math.PI * 2); miniCtx.fill();
      }
      if (player && player.alive) {
        miniCtx.fillStyle = '#22c55e'; miniCtx.beginPath(); miniCtx.arc(player.x * sx, player.y * sy, 4, 0, Math.PI * 2); miniCtx.fill();
        miniCtx.strokeStyle = '#fff'; miniCtx.lineWidth = 1.2; miniCtx.stroke();
      }
    }

    function drawEntityLabel(e, now) {
      ctx.save(); ctx.font = '700 13px "Segoe UI", sans-serif'; ctx.textAlign = 'center';
      const ly = e.y - e.size - 14;
      if (e.isPlayer || e.isRival || e.stage >= 5) {
        const tag = `${e.name} [Lv.${e.stage}]`, tw = ctx.measureText(tag).width + 12;
        ctx.fillStyle = 'rgba(2,12,24,0.65)'; ctx.fillRect(e.x - tw / 2, ly - 12, tw, 17);
        ctx.fillStyle = e.isPlayer ? '#fde047' : e.isRival ? '#e0f2fe' : '#fda4af';
        ctx.fillText(tag, e.x, ly + 1);
      }
      if (e.combatUntil > now || e.hp < e.maxHp) {
        const bw = Math.max(44, e.size * 1.45), bx = e.x - bw / 2, by = ly - 22;
        ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(bx, by, bw, 6);
        ctx.fillStyle = e.hp / e.maxHp > 0.4 ? '#22c55e' : '#ef4444';
        ctx.fillRect(bx + 1, by + 1, Math.max(0, (bw - 2) * (e.hp / e.maxHp)), 4);
      }
      ctx.restore();
    }

    let lastFrame = performance.now();
    function gameLoop(t) {
      requestAnimationFrame(gameLoop);
      const dt = Math.min(0.05, (t - lastFrame) / 1000);
      lastFrame = t;
      if (!running) return;
      const now = Date.now();
      if (!paused) updateSimulation(dt, now);

      if (player) {
        cam.x += (player.x - cam.x) * Math.min(1, dt * 7);
        cam.y += (player.y - cam.y) * Math.min(1, dt * 7);
        const dz = clamp(1.15 - (player.size - 20) * 0.0072, 0.56, 1.12);
        cam.zoom += (dz - cam.zoom) * Math.min(1, dt * 3);
        updateHud();
      }

      const w = canvas.width, h = canvas.height;
      OceanRenderer.drawWorldBackground(ctx, cam, w, h, t, save.settings.quality);

      ctx.save();
      ctx.translate(w / 2, h / 2); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x, -cam.y);
      OceanRenderer.drawWorldProps(ctx, cam, w, h, t);

      for (const o of orbs) {
        ctx.beginPath(); ctx.arc(o.x, o.y, o.radius + Math.sin(t * 0.006 + o.x) * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = o.meat ? '#fb7185' : '#38bdf8'; ctx.fill();
        ctx.strokeStyle = o.meat ? '#fecdd3' : '#bae6fd'; ctx.lineWidth = 1.5; ctx.stroke();
      }

      const sorted = [...ais, ...(player && player.alive ? [player] : [])].sort((a, b) => a.size - b.size);
      for (const e of sorted) {
        OceanRenderer.drawFish(ctx, { x: e.x, y: e.y, angle: e.angle, size: e.size, starterId: e.starterId, stage: e.stage, time: t, biting: e.biteAnimUntil > now, hit: e.hitUntil > now, buffs: activeBuffNames(e, now) });
        drawEntityLabel(e, now);
      }

      if (player && player.alive && player.buffs.predator_sense > now) {
        ctx.strokeStyle = 'rgba(250,204,21,0.55)'; ctx.lineWidth = 2;
        for (const a of ais) {
          if (Math.hypot(a.x - player.x, a.y - player.y) > 950) continue;
          ctx.beginPath(); ctx.arc(a.x, a.y, a.size + 14 + Math.sin(t * 0.01) * 4, 0, Math.PI * 2); ctx.stroke();
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.life -= dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        if (p.ring) { p.r += (p.maxR - p.r) * dt * 5; ctx.strokeStyle = p.color; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke(); }
        else { p.x += p.vx * dt; p.y += p.vy * dt; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }

      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i]; ft.life -= dt; ft.y -= 36 * dt;
        if (ft.life <= 0) { floatTexts.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = Math.max(0, ft.life); ctx.font = '900 16px "Segoe UI", sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore();
      }
      ctx.restore();
      drawMinimap(now);
    }

    /* ========================================================================
       7. EVENT BINDINGS & INITIALIZATION
       ======================================================================== */
    function startMatch() {
      paused = false; running = true;
      document.getElementById('pause-overlay').classList.add('hidden');
      document.getElementById('gameover-overlay').classList.add('hidden');
      showScreen('screen-game');
      initWorld(save.playerName, save.selectedStarter);
    }

    function togglePause() {
      paused = !paused;
      document.getElementById('pause-overlay').classList.toggle('hidden', !paused);
    }

    function quitToMenu() {
      running = false; paused = false;
      document.getElementById('pause-overlay').classList.add('hidden');
      document.getElementById('gameover-overlay').classList.add('hidden');
      showScreen('screen-menu');
    }

    window.addEventListener('pointerdown', () => OceanAudio.unlock(), { once: true });
    document.getElementById('input-player-name').value = save.playerName;
    persist();

    // Menu buttons
    document.getElementById('btn-play').onclick = () => { OceanAudio.click(); viewingId = save.selectedStarter; renderFishCards(); updatePreviewPanel(); showScreen('screen-select'); };
    document.getElementById('btn-collection').onclick = () => openModal('modal-collection');
    document.getElementById('btn-leaderboard').onclick = () => openModal('modal-leaderboard');
    document.getElementById('btn-settings').onclick = () => openModal('modal-settings');
    document.getElementById('btn-howto').onclick = () => openModal('modal-howto');
    document.getElementById('btn-quick-mute').onclick = () => { save.settings.muted = !save.settings.muted; document.getElementById('set-muted').checked = save.settings.muted; persist(); };
    document.querySelectorAll('[data-close]').forEach(b => b.onclick = closeModals);
    document.getElementById('modal-backdrop').onclick = (e) => { if (e.target.id === 'modal-backdrop') closeModals(); };

    // Settings inputs
    [['set-muted', 'muted', 'checked', v => v], ['set-sfx', 'sfx', 'value', Number], ['set-music', 'music', 'value', Number], ['set-controls', 'controls', 'value', v => v], ['set-quality', 'quality', 'value', v => v]].forEach(([id, key, prop, parse]) => {
      const el = document.getElementById(id); el[prop] = save.settings[key];
      el.onchange = () => { save.settings[key] = parse(el[prop]); persist(); };
    });

    // Fish selection buttons
    document.getElementById('btn-preview-fish').onclick = () => { OceanAudio.bite(false); previewBiteUntil = performance.now() + 700; previewBoostUntil = performance.now() + 1800; };
    document.getElementById('btn-select-fish').onclick = () => {
      const f = getStarter(viewingId); if (!isFishUnlocked(f)) return;
      OceanAudio.click(); save.selectedStarter = f.id; persist(); updatePreviewPanel(); renderFishCards();
    };
    document.getElementById('btn-back-menu').onclick = () => { OceanAudio.click(); showScreen('screen-menu'); };
    document.getElementById('btn-start-game').onclick = () => {
      const f = getStarter(viewingId); if (isFishUnlocked(f)) save.selectedStarter = f.id;
      save.playerName = document.getElementById('input-player-name').value.trim() || save.playerName;
      persist(); OceanAudio.unlock(); OceanAudio.click(); startMatch();
    };

    // Gameplay Controls
    window.addEventListener('keydown', (e) => {
      keys[e.code] = true;
      if (!running || paused || !player || !player.alive) return;
      if (e.code === 'Space') { e.preventDefault(); performBite(player); }
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') triggerDodge();
      if (e.code === 'Digit1' && player.abilities[0]) triggerAbility(player.abilities[0]);
      if (e.code === 'Digit2' && player.abilities[1]) triggerAbility(player.abilities[1]);
      if (e.code === 'Digit3' && player.abilities[2]) triggerAbility(player.abilities[2]);
      if (e.code === 'Escape') togglePause();
    });
    window.addEventListener('keyup', (e) => { keys[e.code] = false; });
    canvas.addEventListener('mousemove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; });
    canvas.addEventListener('mousedown', (e) => {
      if (!running || paused || !player || !player.alive) return;
      if (e.button === 0) performBite(player);
      if (e.button === 2) triggerDodge();
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Mobile Touch Joystick & Buttons
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) document.getElementById('mobile-controls').classList.remove('hidden');
    const jZone = document.getElementById('joystick-zone'), jKnob = document.getElementById('joystick-knob');
    const updateJoy = (t) => {
      const r = jZone.getBoundingClientRect(), dx = t.clientX - (r.left + r.width / 2), dy = t.clientY - (r.top + r.height / 2);
      const maxR = 42, d = Math.min(maxR, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
      joy.dx = (Math.cos(a) * d) / maxR; joy.dy = (Math.sin(a) * d) / maxR;
      jKnob.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`;
    };
    jZone.addEventListener('touchstart', (e) => { e.preventDefault(); joy.active = true; joy.touchId = e.changedTouches[0].identifier; updateJoy(e.changedTouches[0]); });
    jZone.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === joy.touchId) updateJoy(t); });
    const endJoy = () => { joy.active = false; joy.dx = 0; joy.dy = 0; jKnob.style.transform = 'translate(0,0)'; };
    jZone.addEventListener('touchend', endJoy); jZone.addEventListener('touchcancel', endJoy);
    document.getElementById('touch-bite').addEventListener('touchstart', (e) => { e.preventDefault(); if (player && player.alive) performBite(player); });
    document.getElementById('touch-dodge').addEventListener('touchstart', (e) => { e.preventDefault(); triggerDodge(); });

    // HUD & Overlays
    document.getElementById('btn-hud-pause').onclick = togglePause;
    document.getElementById('btn-hud-settings').onclick = () => openModal('modal-settings');
    document.getElementById('btn-resume').onclick = togglePause;
    document.getElementById('btn-pause-settings').onclick = () => openModal('modal-settings');
    document.getElementById('btn-quit-menu').onclick = quitToMenu;
    document.getElementById('btn-go-menu').onclick = quitToMenu;
    document.getElementById('btn-play-again').onclick = startMatch;

    requestAnimationFrame(gameLoop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootOceanDominance);
  } else {
    bootOceanDominance();
  }
})();