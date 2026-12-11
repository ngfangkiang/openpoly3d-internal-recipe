// Asset: drum_machine_pads | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted desktop beatmaker drum machine with backlit silicone pads, hinged OLED screen, and sliding crossfader.

export const meta = {
  id: 'drum_machine_pads',
  name: 'Drum Machine Pads',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'openable_display', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'music', 'drum_machine', 'sampler', 'pads', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed upper sequencer deck bay revealed beneath the hinged display lid',
    top_stack: 'Outer top surface of the hinged display lid for stacking small studio accessories',
    slot_1: 'Rear MIDI and audio I/O port bay for connecting studio cables or modular gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cream',
      options: ['classic_cream', 'stealth_studio', 'synth_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.66,
      step: 0.02
    },
    padGrid: {
      type: 'select',
      group: 'structure',
      default: '4x4_16pad',
      options: ['4x4_16pad', '4x2_8pad']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 16-Pad Sampler',
      values: { colorway: 'classic_cream', accentColor: '', chassisWidth: 0.56, padGrid: '4x4_16pad', openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed 8-Pad Travel Unit',
      values: { colorway: 'stealth_studio', accentColor: '', chassisWidth: 0.46, padGrid: '4x2_8pad', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Studio Beatstation',
      values: { colorway: 'synth_amber', accentColor: '', chassisWidth: 0.66, padGrid: '4x4_16pad', openAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Beat Session',
      values: { colorway: 'stealth_studio', accentColor: '#00E5FF', chassisWidth: 0.58, padGrid: '4x4_16pad', openAmount: 0.90, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro 8-Pad Synth Deck',
      values: { colorway: 'synth_amber', accentColor: '#FF3B6B', chassisWidth: 0.52, padGrid: '4x2_8pad', openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_cassette_deck',
    'studio_monitor_speaker',
    'analog_synth_keyboard',
    'dj_turntable_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cream', 'stealth_studio', 'synth_amber'], 'classic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.46, 0.66, 0.56);
  const padGrid = pick(options.padGrid, ['4x4_16pad', '4x2_8pad'], '4x4_16pad');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, padGrid, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_cream:  { chassis: '#D9D2C5', deck: '#3E444E', cheek: '#8B5A32', pad: '#5A616C', metal: '#B8C4D0', glowA: '#FF9E2C', glowB: '#00E5FF', play: '#3FB950', rec: '#FF3B6B' },
    stealth_studio: { chassis: '#2D323B', deck: '#1E2229', cheek: '#463124', pad: '#3C424D', metal: '#9AA6B4', glowA: '#00E5FF', glowB: '#FF3B6B', play: '#3FB950', rec: '#FF3B6B' },
    synth_amber:    { chassis: '#404650', deck: '#272C34', cheek: '#9C6B3F', pad: '#4E5561', metal: '#D4A24C', glowA: '#FF7B29', glowB: '#FFD166', play: '#3FB950', rec: '#E63946' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cream;
  const glowAHex = resolveHex(accentColor, pal.glowA);
  const glowBHex = pal.glowB;

  const S = scaleVal;
  const is16Pad = padGrid === '4x4_16pad';
  const bodyW = chassisWidth * S;
  const bodyD = 0.42 * S;
  const footH = 0.018 * S;
  const bodyH = 0.072 * S;
  const topY = footH + bodyH;
  const cheekW = 0.026 * S;
  const screenW = bodyW * 0.56;
  const screenD = 0.135 * S;
  const screenH = 0.018 * S;
  const lidHingeY = topY + 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.024 * S;
  const padWellW = bodyW * 0.58;
  const padWellD = is16Pad ? 0.245 * S : 0.165 * S;
  const padWellX = -bodyW * 0.17;
  const padWellZ = is16Pad ? 0.068 * S : 0.088 * S;
  const ctrlX = bodyW * 0.30;
  const faderStroke = 0.076 * S;
  const faderZ = 0.092 * S;

  const L = strictLayout({
    S, is16Pad, bodyW, bodyD, footH, bodyH, topY, cheekW,
    screenW, screenD, screenH, lidHingeY, lidHingeZ,
    padWellW, padWellD, padWellX, padWellZ, ctrlX, faderStroke, faderZ,
    rFoot: 0.022 * S,
    rBolt: 0.008 * S,
    rKnob: 0.016 * S,
    rJog: 0.036 * S,
    rJack: 0.009 * S,
    rMidi: 0.013 * S,
    rHinge: 0.009 * S
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_drum_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.46, microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_drum_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.62, metalness: 0.08, microKind: 'rubber'
  });
  const matCheek = makeMat('mat_drum_cheek', 'wood_natural', {
    color: pal.cheek, roughness: 0.74, metalness: 0.02
  });
  const matRubber = makeMat('mat_drum_pad_rubber', 'secondary_trim', {
    color: pal.pad, roughness: 0.86, metalness: 0.01, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_drum_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matDarkMetal = makeMat('mat_drum_dark_metal', 'metal_hardware', {
    color: '#2B3038', roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlowA = makeMat('mat_drum_glow_a', 'emissive_core', {
    color: glowAHex, roughness: 0.16, metalness: 0.06,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlowB = makeMat('mat_drum_glow_b', 'emissive_core', {
    color: glowBHex, roughness: 0.16, metalness: 0.06,
    emissive: glowBHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: glowBHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowBHex, nightEmissiveIntensity: 1.25
  });
  const matLedPlay = makeMat('mat_drum_led_play', 'emissive_core', {
    color: pal.play, roughness: 0.14, metalness: 0.05,
    emissive: pal.play, emissiveIntensity: nightMode ? 1.40 : 0.26,
    dayEmissive: pal.play, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.play, nightEmissiveIntensity: 1.40
  });
  const matLedRec = makeMat('mat_drum_led_rec', 'emissive_core', {
    color: pal.rec, roughness: 0.14, metalness: 0.05,
    emissive: pal.rec, emissiveIntensity: nightMode ? 1.40 : 0.26,
    dayEmissive: pal.rec, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.rec, nightEmissiveIntensity: 1.40
  });

  const matScreenDecal = makeCanvasDecal('mat_drum_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2F44';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#142030';
    ctx2d.fillRect(16, 16, w - 32, 42);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('BPM 124.0', 28, 44, 150);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('KIT 01: ANALOG', 200, 44, 195);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('PLAY', 420, 44, 70);

    const bars = [0.35, 0.72, 0.55, 0.92, 0.42, 0.85, 0.64, 0.48, 0.95, 0.52, 0.78, 0.38, 0.88, 0.62, 0.45, 0.70];
    for (let i = 0; i < 16; i++) {
      const bx = 22 + i * 29;
      const bh = Math.round(bars[i] * 78);
      ctx2d.fillStyle = i % 4 === 0 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, 156 - bh, 20, bh);
      ctx2d.fillStyle = (i === 0 || i === 4 || i === 8 || i === 12 || i === 14) ? '#FF3B6B' : '#1E2A3A';
      ctx2d.fillRect(bx, 174, 20, 26);
    }

    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SEQ 16-STEP  |  SWING 54%  |  BANK A', 28, 228, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matRearDecal = makeCanvasDecal('mat_drum_rear_labels', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(4, 16, w - 8, h - 32);
    ctx2d.strokeStyle = '#6C7A8C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 16, w - 8, h - 32);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MIDI IN / OUT', 24, 72, 140);
    ctx2d.fillText('MAIN L / R', 184, 72, 120);
    ctx2d.fillText('USB-C', 324, 72, 74);
    ctx2d.fillText('12V DC', 416, 72, 76);
  }, { width: 512, height: 128, roughness: 0.45, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cream;
    const gA = rHex(applied.accentColor, p.glowA);
    if (matByName.mat_drum_chassis) matByName.mat_drum_chassis.color.set(p.chassis);
    if (matByName.mat_drum_deck) matByName.mat_drum_deck.color.set(p.deck);
    if (matByName.mat_drum_cheek) matByName.mat_drum_cheek.color.set(p.cheek);
    if (matByName.mat_drum_pad_rubber) matByName.mat_drum_pad_rubber.color.set(p.pad);
    if (matByName.mat_drum_metal) matByName.mat_drum_metal.color.set(p.metal);
    if (matByName.mat_drum_glow_a) {
      matByName.mat_drum_glow_a.color.set(gA);
      setDayEmissive(matByName.mat_drum_glow_a, gA, 0.28);
      setNightEmissive(matByName.mat_drum_glow_a, gA, 1.45);
    }
    if (matByName.mat_drum_glow_b) {
      matByName.mat_drum_glow_b.color.set(p.glowB);
      setDayEmissive(matByName.mat_drum_glow_b, p.glowB, 0.22);
      setNightEmissive(matByName.mat_drum_glow_b, p.glowB, 1.25);
    }
    if (matByName.mat_drum_led_play) {
      matByName.mat_drum_led_play.color.set(p.play);
      setDayEmissive(matByName.mat_drum_led_play, p.play, 0.26);
      setNightEmissive(matByName.mat_drum_led_play, p.play, 1.40);
    }
    if (matByName.mat_drum_led_rec) {
      matByName.mat_drum_led_rec.color.set(p.rec);
      setDayEmissive(matByName.mat_drum_led_rec, p.rec, 0.26);
      setNightEmissive(matByName.mat_drum_led_rec, p.rec, 1.40);
    }
    if (matByName.mat_drum_screen_ui) {
      setDayEmissive(matByName.mat_drum_screen_ui, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_drum_screen_ui, '#FFFFFF', 0.95);
    }
  });

  // 1. Rubber isolation feet with brushed metal collars
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.55], [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.55], [L.rFoot * 1.04, L.footH * 0.55], [L.rFoot * 1.04, L.footH * 0.85], [0, L.footH * 0.85]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.055 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.055 * S);
      const foot = makeMesh(`drum_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const ring = makeMesh(`drum_foot_ring_${tag}`, footRingGeo, matMetal);
      ring.position.set(fx, 0, fz);
      animGroup.add(foot, ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Main sculpted console chassis & front wrist rest
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.015 * S, 2, smoothVal));
  const chassisMesh = markNamedPart(makeMesh('drum_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.bodyH * 0.42, 0.028 * S, 0.008 * S, 1, 2.6));
  const frontLip = makeMesh('drum_front_lip', frontLipGeo, matDeck);
  frontLip.position.set(0, L.footH + L.bodyH * 0.28, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const phonesJackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.15, 0], [L.rJack * 1.15, 0.012 * S], [L.rJack * 0.65, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const phonesJack = makeMesh('drum_front_phones_jack', phonesJackGeo, matMetal);
  phonesJack.rotation.x = Math.PI * 0.5;
  phonesJack.position.set(-L.bodyW * 0.32, L.footH + L.bodyH * 0.28, L.bodyD * 0.5 + 0.014 * S);
  const phonesKnob = makeMesh('drum_front_phones_vol', phonesJackGeo, matDarkMetal);
  phonesKnob.rotation.x = Math.PI * 0.5;
  phonesKnob.position.set(-L.bodyW * 0.24, L.footH + L.bodyH * 0.28, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(phonesJack, phonesKnob);
  phonesJackGeo.dispose();

  // 3. Sculpted wood side cheeks & chunky corner bolts
  const cheekPts = [
    [-L.bodyD * 0.5 - 0.006 * S, -L.bodyH * 0.48],
    [L.bodyD * 0.5 + 0.010 * S, -L.bodyH * 0.48],
    [L.bodyD * 0.5 + 0.010 * S, L.bodyH * 0.36],
    [L.bodyD * 0.16, L.bodyH * 0.56],
    [-L.bodyD * 0.5 - 0.006 * S, L.bodyH * 0.62]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.005 * S], [L.rBolt * 0.55, 0.008 * S], [0, 0.008 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.bodyW * 0.5 + L.cheekW * 0.5 - 0.008 * S);
    const cheek = markNamedPart(makeMesh(`drum_wood_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(cx, L.footH + L.bodyH * 0.52, 0);
    animGroup.add(cheek);

    for (const [bi, bz] of [[1, -L.bodyD * 0.34], [2, L.bodyD * 0.34]]) {
      const bolt = makeMesh(`drum_cheek_bolt_${tag}_${bi}`, boltGeo, matMetal);
      bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bolt.position.set(cx + sx * (L.cheekW * 0.5 - 0.002 * S), L.footH + L.bodyH * 0.50, bz);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  boltGeo.dispose();

  // 4. Recessed drum pad matrix well + 16 (4x4) or 8 (4x2) backlit silicone pads
  const padWellGeo = makeRecessedPanel(L.padWellW, 0.018 * S, L.padWellD, 0.014 * S, 0.011 * S, 0.005 * S, { upAxis: '+y' });
  const padWell = markNamedPart(makeMesh('drum_pad_well', padWellGeo, matDeck));
  padWell.position.set(L.padWellX, L.topY - 0.001 * S, L.padWellZ);
  animGroup.add(padWell);
  padWellGeo.dispose();

  const cols = 4;
  const rows = L.is16Pad ? 4 : 2;
  const innerW = L.padWellW - 0.036 * S;
  const innerD = L.padWellD - 0.036 * S;
  const padGap = 0.010 * S;
  const padW = (innerW - padGap * (cols - 1)) / cols;
  const padD = (innerD - padGap * (rows - 1)) / rows;
  const padH = 0.013 * S;

  const padCollarGeo = makeRoundedBox(padW + 0.004 * S, 0.006 * S, padD + 0.004 * S, 0.003 * S, 1, 2.6);
  const padCapGeo = makeRoundedBox(padW, padH, padD, 0.005 * S, 1, 2.4, 0.94);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c + 1;
      const px = L.padWellX - innerW * 0.5 + padW * 0.5 + c * (padW + padGap);
      const pz = L.padWellZ - innerD * 0.5 + padD * 0.5 + r * (padD + padGap);
      const glowMat = (r < Math.ceil(rows / 2)) ? matGlowA : matGlowB;
      const collar = makeMesh(`drum_pad_led_${idx}`, padCollarGeo, glowMat, false);
      collar.position.set(px, L.topY + 0.003 * S, pz);
      const cap = makeMesh(`drum_pad_${idx}`, padCapGeo, matRubber);
      cap.position.set(px, L.topY + 0.010 * S, pz);
      animGroup.add(collar, cap);
    }
  }
  padCollarGeo.dispose();
  padCapGeo.dispose();

  // 5. Recessed upper sequencer bay (revealed beneath hinged display lid)
  const seqBayW = L.screenW + 0.012 * S;
  const seqBayD = L.screenD + 0.006 * S;
  const seqBayZ = L.lidHingeZ + seqBayD * 0.5 + 0.004 * S;
  const seqBayGeo = makeRecessedPanel(seqBayW, 0.016 * S, seqBayD, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const seqBay = markNamedPart(makeMesh('drum_sequencer_bay', seqBayGeo, matDeck));
  seqBay.position.set(L.padWellX, L.topY - 0.002 * S, seqBayZ);
  animGroup.add(seqBay);
  seqBayGeo.dispose();

  const stepLedGeo = makeRoundedBox(0.018 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 8; i++) {
    const sx = L.padWellX - (seqBayW * 0.38) + i * ((seqBayW * 0.76) / 7);
    const ledMat = i % 2 === 0 ? matGlowA : matGlowB;
    const stepLed = makeMesh(`drum_seq_step_${i + 1}`, stepLedGeo, ledMat, false);
    stepLed.position.set(sx, L.topY + 0.002 * S, seqBayZ + 0.022 * S);
    animGroup.add(stepLed);
  }
  stepLedGeo.dispose();

  // 6. Right-side control deck: Rotary Q-Link encoders, Jog Wheel, Transport strip & Sliding Crossfader
  const ctrlPlateW = L.bodyW * 0.30;
  const ctrlPlateGeo = makeRoundedBox(ctrlPlateW, 0.008 * S, L.bodyD - 0.064 * S, 0.006 * S, 1, 2.6);
  const ctrlPlate = markNamedPart(makeMesh('drum_control_plate', ctrlPlateGeo, matDeck));
  ctrlPlate.position.set(L.ctrlX, L.topY + 0.002 * S, 0.005 * S);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const knobSkirtGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.15, 0], [L.rKnob * 1.05, 0.007 * S], [0, 0.007 * S]
  ], 12);
  const knobCapGeo = makeLatheProfile([
    [0, 0.005 * S], [L.rKnob * 0.92, 0.005 * S], [L.rKnob * 0.84, 0.024 * S], [L.rKnob * 0.72, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const knobTickGeo = makeRoundedBox(0.003 * S, 0.004 * S, L.rKnob * 0.65, 0.001 * S, 1, 2.5);

  const encoderPositions = L.is16Pad
    ? [
        [L.ctrlX - ctrlPlateW * 0.24, -0.125 * S],
        [L.ctrlX + ctrlPlateW * 0.24, -0.125 * S],
        [L.ctrlX - ctrlPlateW * 0.24, -0.068 * S],
        [L.ctrlX + ctrlPlateW * 0.24, -0.068 * S]
      ]
    : [
        [L.ctrlX - ctrlPlateW * 0.24, -0.105 * S],
        [L.ctrlX + ctrlPlateW * 0.24, -0.105 * S]
      ];
  for (let i = 0; i < encoderPositions.length; i++) {
    const [kx, kz] = encoderPositions[i];
    const skirt = makeMesh(`drum_knob_skirt_${i + 1}`, knobSkirtGeo, matDarkMetal);
    skirt.position.set(kx, L.topY + 0.005 * S, kz);
    const cap = markNamedPart(makeMesh(`drum_encoder_${i + 1}`, knobCapGeo, matMetal));
    cap.position.set(kx, L.topY + 0.005 * S, kz);
    const tick = makeMesh(`drum_knob_tick_${i + 1}`, knobTickGeo, matGlowA, false);
    tick.position.set(kx, L.topY + 0.032 * S, kz - L.rKnob * 0.22);
    animGroup.add(skirt, cap, tick);
  }
  knobSkirtGeo.dispose();
  knobCapGeo.dispose();
  knobTickGeo.dispose();

  // Chunky Data Jog Wheel
  const jogGeo = makeLatheProfile([
    [0, 0], [L.rJog, 0], [L.rJog, 0.015 * S], [L.rJog * 0.90, 0.019 * S], [L.rJog * 0.45, 0.016 * S], [0, 0.018 * S]
  ], 18);
  const jogWheel = markNamedPart(makeMesh('drum_jog_wheel', jogGeo, matMetal));
  jogWheel.position.set(L.ctrlX - ctrlPlateW * 0.14, L.topY + 0.005 * S, 0.012 * S);
  const jogDimple = makeMesh('drum_jog_dimple', new THREE.SphereGeometry(0.007 * S, 8, 6), matDarkMetal);
  jogDimple.position.set(L.ctrlX - ctrlPlateW * 0.14 + L.rJog * 0.56, L.topY + 0.022 * S, 0.012 * S);
  animGroup.add(jogWheel, jogDimple);
  jogGeo.dispose();

  // Transport buttons (Stop, Play, Rec, Overdub)
  const btnGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const btnLedGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.005 * S, 0.001 * S, 1, 2.5);
  const transportBtns = [
    ['stop', L.ctrlX - ctrlPlateW * 0.30, 0.155 * S, matDarkMetal],
    ['play', L.ctrlX - ctrlPlateW * 0.04, 0.155 * S, matLedPlay],
    ['rec',  L.ctrlX + ctrlPlateW * 0.22, 0.155 * S, matLedRec]
  ];
  for (const [bName, bx, bz, ledMat] of transportBtns) {
    const btn = makeMesh(`drum_btn_${bName}`, btnGeo, matRubber);
    btn.position.set(bx, L.topY + 0.009 * S, bz);
    const led = makeMesh(`drum_btn_led_${bName}`, btnLedGeo, ledMat, false);
    led.position.set(bx, L.topY + 0.015 * S, bz - 0.003 * S);
    animGroup.add(btn, led);
  }
  btnGeo.dispose();
  btnLedGeo.dispose();

  // Articulated Sliding Master Fader (prismatic_slide)
  const faderX = L.ctrlX + ctrlPlateW * 0.28;
  const faderTrackGeo = makeRecessedPanel(0.022 * S, 0.012 * S, L.faderStroke + 0.028 * S, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' });
  const faderTrack = makeMesh('drum_fader_track', faderTrackGeo, matDarkMetal);
  faderTrack.position.set(faderX, L.topY + 0.004 * S, L.faderZ - 0.018 * S);
  animGroup.add(faderTrack);
  faderTrackGeo.dispose();

  const faderPivot = markNamedPart(mountPivotAtLocal('fader_pivot', animGroup, [faderX, L.topY + 0.012 * S, L.faderZ - 0.018 * S], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.faderStroke * 0.5, L.faderStroke * 0.5] },
    defaultOpenRatio: openAmount
  }));
  const faderOffset = makeOffsetGroup(faderPivot, 'fader_slide_offset', {
    pos: [0, 0, (openAmount - 0.5) * L.faderStroke]
  });
  const faderCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.013 * S, 0], [0.013 * S, 0], [0.011 * S, 0.018 * S], [0.005 * S, 0.015 * S],
    [-0.005 * S, 0.015 * S], [-0.011 * S, 0.018 * S]
  ], 0.024 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const faderCap = markNamedPart(makeMesh('drum_fader_cap', faderCapGeo, matMetal));
  faderCap.position.set(0, 0, 0);
  const faderLine = makeMesh('drum_fader_line', makeRoundedBox(0.022 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.5), matGlowA, false);
  faderLine.position.set(0, 0.016 * S, 0);
  faderOffset.add(faderCap, faderLine);
  faderCapGeo.dispose();

  // 7. Hinged Clamshell OLED Display Screen (lid_pivot at upper-rear rim, opens around -X)
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rHinge, -0.016 * S], [L.rHinge, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const [hi, hx] of [[1, L.padWellX - L.screenW * 0.34], [2, L.padWellX + L.screenW * 0.34]]) {
    const knuckle = makeMesh(`drum_screen_hinge_${hi}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.padWellX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.66, 0, 0]
  });

  const screenHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenH, L.screenD, 0.006 * S, 2, 2.5));
  const screenHousing = markNamedPart(makeMesh('drum_screen_housing', screenHousingGeo, matChassis));
  screenHousing.position.set(0, 0, L.screenD * 0.5);
  lidOffset.add(screenHousing);
  screenHousingGeo.dispose();

  // Back-of-lid machined badge & cooling ribs (visible in BACK 3/4 and closed state)
  const lidBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.42, 0.005 * S, L.screenD * 0.24, 0.002 * S, 1, 2.6));
  const lidBadge = makeMesh('drum_lid_outer_badge', lidBadgeGeo, matMetal);
  lidBadge.position.set(0, L.screenH * 0.5 + 0.002 * S, L.screenD * 0.5);
  lidOffset.add(lidBadge);
  lidBadgeGeo.dispose();

  const ribGeo = makeRoundedBox(L.screenW * 0.20, 0.004 * S, 0.006 * S, 0.001 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let ri = 0; ri < 3; ri++) {
      const rib = makeMesh(`drum_lid_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matDeck);
      rib.position.set(sx * L.screenW * 0.34, L.screenH * 0.5 + 0.0015 * S, L.screenD * (0.32 + ri * 0.18));
      lidOffset.add(rib);
    }
  }
  ribGeo.dispose();

  // Inner OLED display decal + protective front glass on -Y face (faces +Z when opened)
  mountSurfaceDecal('drum_oled_display', screenHousing, matScreenDecal, [L.screenW * 0.88, L.screenD * 0.80], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });
  const screenGlassGeo = makeRoundedBox(L.screenW * 0.90, 0.003 * S, L.screenD * 0.82, 0.001 * S, 1, 2.6);
  const screenGlass = makeMesh('drum_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, -L.screenH * 0.5 - 0.007 * S, L.screenD * 0.5);
  lidOffset.add(screenGlass);
  screenGlassGeo.dispose();

  // 8. Rear I/O Panel (-Z face): MIDI DIN, 1/4" TRS Jacks, USB-C, Power Switch & Label Decal
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.82, L.bodyH * 0.54, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('drum_rear_io_bay', rearBayGeo, matDeck));
  rearBay.position.set(0, L.footH + L.bodyH * 0.42, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const midiGeo = makeLatheProfile([
    [0, 0], [L.rMidi, 0], [L.rMidi, 0.010 * S], [L.rMidi * 0.72, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const trsGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.15, 0], [L.rJack * 1.15, 0.012 * S], [L.rJack * 0.65, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const portY = L.footH + L.bodyH * 0.42;
  const portZ = -L.bodyD * 0.5 - 0.003 * S;

  for (const [mi, mx] of [[1, L.bodyW * 0.30], [2, L.bodyW * 0.22]]) {
    const midi = makeMesh(`drum_rear_midi_${mi}`, midiGeo, matMetal);
    midi.rotation.x = -Math.PI * 0.5;
    midi.position.set(mx, portY, portZ);
    animGroup.add(midi);
  }
  for (const [ti, tx] of [[1, L.bodyW * 0.09], [2, L.bodyW * 0.03], [3, -L.bodyW * 0.03], [4, -L.bodyW * 0.09]]) {
    const trs = makeMesh(`drum_rear_trs_${ti}`, trsGeo, matMetal);
    trs.rotation.x = -Math.PI * 0.5;
    trs.position.set(tx, portY, portZ);
    animGroup.add(trs);
  }
  midiGeo.dispose();
  trsGeo.dispose();

  const usbBezel = makeMesh('drum_rear_usbc', makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMetal);
  usbBezel.position.set(-L.bodyW * 0.20, portY, portZ);
  const pwrSwitch = makeMesh('drum_rear_power_switch', makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.5), matLedRec, false);
  pwrSwitch.position.set(-L.bodyW * 0.31, portY, portZ - 0.002 * S);
  animGroup.add(usbBezel, pwrSwitch);

  mountSurfaceDecal('drum_rear_io_label', chassisMesh, matRearDecal, [L.bodyW * 0.74, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.padWellX, L.topY + 0.006 * S, seqBayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.screenH * 0.5 + 0.004 * S, L.screenD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, portY, -L.bodyD * 0.5 - 0.008 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_drum_machine_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(lidOffset, { name: 'col_drum_machine_screen', type: 'box', parentNode: lidOffset, layer: 'prop' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}