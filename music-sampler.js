// Asset: music_sampler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted desktop beatmaking sampler with 16 velocity pads, tilting clamshell OLED screen,
// rotary Q-Link encoders, jog wheel, linear fader, optional wood cheeks, and rear I/O patchbay.

export const meta = {
  id: 'music_sampler',
  name: 'Retro Beat Music Sampler',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_display', 'tactile_controls', 'customizable_colorway'],
  sceneTags: ['music', 'sampler', 'retro_tech', 'studio', 'beatmaker', 'audio', 'synth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed upper bay beneath the hinged display for cartridges, SD packs, or status FX',
    top_stack: 'Outer top surface of the clamshell display lid for stacking small studio props',
    slot_1: 'Rear right patchbay accessory anchor for cables or audio status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cream',
      options: ['classic_cream', 'midnight_studio', 'amber_synth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.02
    },
    hasWoodCheeks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    screenTilt: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Studio Cream',
      values: { colorway: 'classic_cream', accentColor: '', consoleWidth: 0.68, hasWoodCheeks: true, screenTilt: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Beatbox',
      values: { colorway: 'midnight_studio', accentColor: '', consoleWidth: 0.56, hasWoodCheeks: false, screenTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Master Sampler',
      values: { colorway: 'amber_synth', accentColor: '', consoleWidth: 0.82, hasWoodCheeks: true, screenTilt: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Session',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', consoleWidth: 0.70, hasWoodCheeks: true, screenTilt: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Rackless Cruiser',
      values: { colorway: 'classic_cream', accentColor: '#FF3B6B', consoleWidth: 0.76, hasWoodCheeks: false, screenTilt: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'analog_cassette_deck',
    'studio_monitor_speaker',
    'vintage_drum_machine',
    'dj_turntable_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cream', 'midnight_studio', 'amber_synth'], 'classic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.56, 0.84, 0.68);
  const hasWoodCheeks = options.hasWoodCheeks !== undefined ? Boolean(options.hasWoodCheeks) : true;
  const screenTilt = clamp(options.screenTilt, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasWoodCheeks, screenTilt, nightMode, scale: scaleVal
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
    classic_cream:   { body: '#E5DDD0', trim: '#3B424D', wood: '#8E5A34', pad: '#6E747E', metal: '#C2CCD6', brass: '#D4A24C', accent: '#FF6B35', rec: '#D93848', play: '#3FB950' },
    midnight_studio: { body: '#2E343E', trim: '#1D2129', wood: '#4D382B', pad: '#4B5360', metal: '#9AA6B4', brass: '#8896AA', accent: '#00E5FF', rec: '#FF3B6B', play: '#00E5A0' },
    amber_synth:     { body: '#3E3B36', trim: '#252320', wood: '#9C5E2E', pad: '#5E574E', metal: '#C9A86A', brass: '#E6B84C', accent: '#FF9E2C', rec: '#E0483E', play: '#56C25A' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cream;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = consoleWidth * S;
  const bodyD = 0.50 * S;
  const bodyH = 0.105 * S;
  const footH = 0.024 * S;
  const deckY = footH + bodyH;
  const cheekW = 0.032 * S;
  const cheekH = bodyH + 0.022 * S;
  const cheekD = bodyD + 0.016 * S;

  const lidW = bodyW * 0.54;
  const lidD = 0.165 * S;
  const lidThick = 0.026 * S;
  const lidHingeX = -bodyW * 0.16;
  const lidHingeY = deckY + 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.028 * S;

  const padBayW = bodyW * 0.52;
  const padBayD = 0.255 * S;
  const padBayX = -bodyW * 0.18;
  const padBayZ = 0.088 * S;

  const ctrlX = bodyW * 0.285;
  const rFoot = 0.034 * S;
  const rKnob = 0.022 * S;
  const rJog = 0.058 * S;
  const rJack = 0.012 * S;
  const rBolt = 0.009 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, footH, deckY,
    cheekW, cheekH, cheekD,
    lidW, lidD, lidThick, lidHingeX, lidHingeY, lidHingeZ,
    padBayW, padBayD, padBayX, padBayZ, ctrlX,
    rFoot, rKnob, rJog, rJack, rBolt,
    hasWoodCheeks
  });

  const smoothBody = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matBody = makeMat('mat_sampler_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sampler_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_sampler_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matPad = makeMat('mat_sampler_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_sampler_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_sampler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_sampler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_sampler_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matAccentLed = makeMat('mat_sampler_accent_led', 'emissive_core', {
    color: accentHex, roughness: 0.22, metalness: 0.05,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRecLed = makeMat('mat_sampler_rec_led', 'emissive_core', {
    color: pal.rec, roughness: 0.26, metalness: 0.04,
    emissive: pal.rec, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: pal.rec, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.rec, nightEmissiveIntensity: 1.25
  });
  const matPlayLed = makeMat('mat_sampler_play_led', 'emissive_core', {
    color: pal.play, roughness: 0.26, metalness: 0.04,
    emissive: pal.play, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: pal.play, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.play, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_sampler_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3346';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#142636';
    ctx2d.fillRect(16, 16, w - 32, 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MPC-3D // SEQ 01', 26, 40, 230);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('124.0 BPM  4/4', 300, 40, 190);

    ctx2d.strokeStyle = '#183044';
    ctx2d.lineWidth = 2;
    for (let gy = 74; gy <= 178; gy += 26) {
      ctx2d.beginPath();
      ctx2d.moveTo(20, gy);
      ctx2d.lineTo(w - 20, gy);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = 22 + (i / 48) * (w - 44);
      const env = Math.sin((i / 48) * Math.PI);
      const amp = (Math.sin(i * 0.95) * 0.65 + Math.cos(i * 2.1) * 0.35) * 44 * env;
      const py = 126 + amp;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    const barColors = ['#3FB950', '#3FB950', '#3FB950', '#FF9E2C', '#FF9E2C', '#FF3B6B'];
    for (let b = 0; b < 12; b++) {
      const bh = 14 + ((b * 19 + 11) % 34);
      ctx2d.fillStyle = barColors[Math.min(5, Math.floor(b / 2))];
      ctx2d.fillRect(24 + b * 38, h - 22 - bh, 26, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.06, transparent: false,
    emissive: '#4CE8FF', emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#4CE8FF', nightEmissiveIntensity: 0.95
  });

  const matBadgeDecal = makeCanvasDecal('mat_sampler_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('POLY-SAMPLER 2000', 26, 54, w - 52);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('16-BIT STEREO PRODUCTION CENTER', 26, 88, w - 52);
  }, { width: 512, height: 112, roughness: 0.34, metalness: 0.22, transparent: false });

  const matRearDecal = makeCanvasDecal('mat_sampler_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7886';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5E9F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAIN OUT L/R   REC IN   MIDI I/O   12V DC', 22, 42, w - 44);
  }, { width: 512, height: 64, roughness: 0.42, metalness: 0.14, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cream;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sampler_body) matByName.mat_sampler_body.color.set(p.body);
    if (matByName.mat_sampler_trim) matByName.mat_sampler_trim.color.set(p.trim);
    if (matByName.mat_sampler_wood) matByName.mat_sampler_wood.color.set(p.wood);
    if (matByName.mat_sampler_pad) matByName.mat_sampler_pad.color.set(p.pad);
    if (matByName.mat_sampler_metal) matByName.mat_sampler_metal.color.set(p.metal);
    if (matByName.mat_sampler_brass) matByName.mat_sampler_brass.color.set(p.brass);
    if (matByName.mat_sampler_accent_led) {
      matByName.mat_sampler_accent_led.color.set(aHex);
      setDayEmissive(matByName.mat_sampler_accent_led, aHex, 0.22);
      setNightEmissive(matByName.mat_sampler_accent_led, aHex, 1.45);
    }
    if (matByName.mat_sampler_rec_led) {
      matByName.mat_sampler_rec_led.color.set(p.rec);
      setDayEmissive(matByName.mat_sampler_rec_led, p.rec, 0.16);
      setNightEmissive(matByName.mat_sampler_rec_led, p.rec, 1.25);
    }
    if (matByName.mat_sampler_play_led) {
      matByName.mat_sampler_play_led.color.set(p.play);
      setDayEmissive(matByName.mat_sampler_play_led, p.play, 0.16);
      setNightEmissive(matByName.mat_sampler_play_led, p.play, 1.25);
    }
    if (matByName.mat_sampler_screen_decal) {
      setDayEmissive(matByName.mat_sampler_screen_decal, '#4CE8FF', 0.24);
      setNightEmissive(matByName.mat_sampler_screen_decal, '#4CE8FF', 0.95);
    }
  });

  // 1. Grounded Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.55], [L.rFoot * 0.82, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`sampler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Sculpted Sampler Chassis + Front Ergonomic Wrist Bolster
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, 2, smoothBody));
  const chassisMesh = markNamedPart(makeMesh('sampler_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, 0.036 * S, 0.052 * S, 0.014 * S, 2, 2.3));
  const bolsterMesh = markNamedPart(makeMesh('sampler_wrist_bolster', bolsterGeo, matTrim));
  bolsterMesh.position.set(0, L.footH + 0.032 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  // Front accent trim bar
  const frontBarGeo = makeRoundedBox(L.bodyW * 0.88, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const frontBar = makeMesh('sampler_front_accent_bar', frontBarGeo, matMetal);
  frontBar.position.set(0, L.footH + L.bodyH * 0.72, L.bodyD * 0.5 + 0.003 * S);
  animGroup.add(frontBar);
  frontBarGeo.dispose();

  // 3. Optional Sculpted Walnut/Ebony Wood Side Cheeks + Brass Bolts
  if (L.hasWoodCheeks) {
    const cheekPts = [
      [-L.cheekD * 0.5, 0],
      [L.cheekD * 0.5, 0],
      [L.cheekD * 0.48, L.cheekH * 0.68],
      [-L.cheekD * 0.18, L.cheekH],
      [-L.cheekD * 0.5, L.cheekH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.006 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const boltGeo = makeLatheProfile([
      [0, 0], [L.rBolt, 0], [L.rBolt, 0.006 * S], [L.rBolt * 0.65, 0.010 * S], [0, 0.010 * S]
    ], 8);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`sampler_wood_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.36), L.footH + 0.002 * S, 0);
      animGroup.add(cheek);

      for (const [bIdx, bz, by] of [[1, -L.bodyD * 0.34, L.footH + L.cheekH * 0.68], [2, L.bodyD * 0.32, L.footH + L.cheekH * 0.38]]) {
        const bolt = makeMesh(`sampler_cheek_bolt_${sideTag}_${bIdx}`, boltGeo, matBrass);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bolt.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.84), by, bz);
        animGroup.add(bolt);
      }
    }
    cheekGeo.dispose();
    boltGeo.dispose();
  }

  // 4. Recessed Pad Bay + 16 Velocity-Sensitive Drum Pads (4x4 Grid)
  const padBayGeo = makeRecessedPanel(L.padBayW, 0.022 * S, L.padBayD, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
  const padBayMesh = markNamedPart(makeMesh('sampler_pad_bay', padBayGeo, matTrim));
  padBayMesh.position.set(L.padBayX, L.deckY + 0.004 * S, L.padBayZ);
  animGroup.add(padBayMesh);
  padBayGeo.dispose();

  const padW = (L.padBayW - 0.056 * S) / 4 - 0.010 * S;
  const padD = (L.padBayD - 0.056 * S) / 4 - 0.010 * S;
  const padH = 0.018 * S;
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, padH, padD, 0.005 * S, 2, 2.5));
  const padRimGeo = makeRoundedBox(padW + 0.006 * S, 0.006 * S, padD + 0.006 * S, 0.003 * S, 1, 2.6);

  const stepX = (L.padBayW - 0.048 * S) / 4;
  const stepZ = (L.padBayD - 0.048 * S) / 4;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const idx = row * 4 + col + 1;
      const px = L.padBayX + (col - 1.5) * stepX;
      const pz = L.padBayZ + (row - 1.5) * stepZ;
      const isLit = (row === 3 && col === 0) || (row === 3 && col === 3) || (row === 1 && col === 1) || (row === 0 && col === 2);
      const pad = makeMesh(`sampler_pad_${idx}`, padGeo, matPad);
      pad.position.set(px, L.deckY + 0.012 * S, pz);
      animGroup.add(pad);

      if (isLit) {
        const rim = makeMesh(`sampler_pad_led_${idx}`, padRimGeo, matAccentLed, false);
        rim.position.set(px, L.deckY + 0.005 * S, pz);
        animGroup.add(rim);
      }
    }
  }
  padGeo.dispose();
  padRimGeo.dispose();

  // 5. Recessed Upper Display Bay (Revealed When Clamshell Lid Tilts Up)
  const screenBayGeo = makeRecessedPanel(L.lidW + 0.016 * S, 0.022 * S, L.lidD + 0.012 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const screenBayMesh = markNamedPart(makeMesh('sampler_screen_bay', screenBayGeo, matTrim));
  screenBayMesh.position.set(L.lidHingeX, L.deckY + 0.003 * S, L.lidHingeZ + L.lidD * 0.5);
  animGroup.add(screenBayMesh);
  screenBayGeo.dispose();

  // 8-Step LED Sequencer Bar inside the upper bay
  const stepLedGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let sIdx = 0; sIdx < 8; sIdx++) {
    const sx = L.lidHingeX + (sIdx - 3.5) * (L.lidW * 0.105);
    const ledMat = sIdx === 0 || sIdx === 4 ? matRecLed : (sIdx % 2 === 0 ? matAccentLed : matPlayLed);
    const led = makeMesh(`sampler_step_led_${sIdx + 1}`, stepLedGeo, ledMat, false);
    led.position.set(sx, L.deckY + 0.003 * S, L.lidHingeZ + L.lidD * 0.72);
    animGroup.add(led);
  }
  stepLedGeo.dispose();

  // 6. Hinged Clamshell OLED Display Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lidHingeX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: screenTilt
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-screenTilt * 1.65, 0, 0] });

  // Twin rear metallic hinge knuckles
  const hingeGeo = makeLatheProfile([
    [0, -0.022 * S], [0.013 * S, -0.022 * S], [0.013 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const [hIdx, hx] of [[1, -L.lidW * 0.34], [2, L.lidW * 0.34]]) {
    const knuckle = makeMesh(`sampler_lid_hinge_${hIdx}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(L.lidHingeX + hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // Sculpted clamshell lid housing (outer face +Y, inner OLED display bay -Y)
  const lidHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.016 * S, 0.009 * S, 0.005 * S, { upAxis: '-y' }));
  const lidHousing = markNamedPart(makeMesh('sampler_screen_lid', lidHousingGeo, matTrim));
  lidHousing.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidHousing);
  lidHousingGeo.dispose();

  // Inner OLED Screen Panel + Protective Glass Layer (Faces +Z when tilted open)
  const oledPanelGeo = makeRoundedBox(L.lidW - 0.036 * S, 0.005 * S, L.lidD - 0.036 * S, 0.002 * S, 1, 2.5);
  const oledPanel = markNamedPart(makeMesh('sampler_oled_panel', oledPanelGeo, matRubber));
  oledPanel.position.set(0, 0.008 * S, L.lidD * 0.5);
  lidOffset.add(oledPanel);
  oledPanelGeo.dispose();

  mountSurfaceDecal('sampler_oled_waveform', oledPanel, matScreenDecal, [L.lidW - 0.044 * S, L.lidD - 0.044 * S], {
    face: '-y',
    surfaceOffset: 0.003 * S,
    rollDeg: 180,
    parent: lidOffset
  });

  const screenGlassGeo = makeRoundedBox(L.lidW - 0.038 * S, 0.003 * S, L.lidD - 0.038 * S, 0.002 * S, 1, 2.5);
  const screenGlass = makeMesh('sampler_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, 0.0015 * S, L.lidD * 0.5);
  lidOffset.add(screenGlass);
  screenGlassGeo.dispose();

  // Outer top lid engraved brand badge decal
  mountSurfaceDecal('sampler_lid_badge', lidHousing, matBadgeDecal, [L.lidW * 0.78, L.lidD * 0.36], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Right Control Deck: 4 Knurled Q-Link Rotary Encoders
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.12, 0],
    [L.rKnob * 1.12, 0.007 * S],
    [L.rKnob * 0.96, 0.010 * S],
    [L.rKnob * 0.90, 0.030 * S],
    [L.rKnob * 0.76, 0.034 * S],
    [0, 0.034 * S]
  ], 14);
  const knobTickGeo = makeRoundedBox(0.004 * S, 0.005 * S, L.rKnob * 0.65, 0.001 * S, 1, 2.4);

  for (let kRow = 0; kRow < 2; kRow++) {
    for (let kCol = 0; kCol < 2; kCol++) {
      const kIdx = kRow * 2 + kCol + 1;
      const kx = L.ctrlX + (kCol - 0.5) * 0.095 * S;
      const kz = -0.145 * S + kRow * 0.088 * S;
      const knob = markNamedPart(makeMesh(`sampler_knob_${kIdx}`, knobGeo, matTrim));
      knob.position.set(kx, L.deckY - 0.004 * S, kz);
      animGroup.add(knob);

      const tick = makeMesh(`sampler_knob_tick_${kIdx}`, knobTickGeo, matMetal);
      tick.position.set(kx, L.deckY + 0.031 * S, kz - L.rKnob * 0.18);
      animGroup.add(tick);
    }
  }
  knobGeo.dispose();
  knobTickGeo.dispose();

  // 8. Articulated Rotary Jog Wheel (`jog_wheel_pivot`)
  const jogPivot = markNamedPart(mountPivotAtLocal('jog_wheel_pivot', animGroup, [L.ctrlX + 0.038 * S, L.deckY + 0.008 * S, 0.048 * S], {
    role: 'jog_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const jogGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rJog, -0.008 * S],
    [L.rJog, 0.014 * S],
    [L.rJog * 0.88, 0.020 * S],
    [L.rJog * 0.55, 0.017 * S],
    [0, 0.018 * S]
  ], 20);
  const jogMesh = markNamedPart(makeMesh('sampler_jog_wheel', jogGeo, matMetal));
  jogPivot.add(jogMesh);
  jogGeo.dispose();

  const jogDimpleGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.011 * S, 0.005 * S], [0, 0.005 * S]
  ], 10);
  const jogDimple = makeMesh('sampler_jog_dimple', jogDimpleGeo, matTrim);
  jogDimple.position.set(0, 0.017 * S, L.rJog * 0.54);
  jogPivot.add(jogDimple);
  jogDimpleGeo.dispose();

  // 9. Prismatic Note-Repeat / Pitch Fader (`fader_pivot`)
  const faderX = L.ctrlX - 0.068 * S;
  const faderZ = 0.052 * S;
  const faderSlotGeo = makeRecessedPanel(0.034 * S, 0.014 * S, 0.135 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const faderSlot = markNamedPart(makeMesh('sampler_fader_slot', faderSlotGeo, matTrim));
  faderSlot.position.set(faderX, L.deckY + 0.002 * S, faderZ);
  animGroup.add(faderSlot);
  faderSlotGeo.dispose();

  const faderPivot = markNamedPart(mountPivotAtLocal('fader_pivot', animGroup, [faderX, L.deckY + 0.012 * S, faderZ], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.044 * S, 0.044 * S] },
    defaultOpenRatio: 0.35
  }));
  const faderOffset = makeOffsetGroup(faderPivot, 'fader_pos_offset', { pos: [0, 0, -0.016 * S] });

  const faderStemGeo = makeRoundedBox(0.008 * S, 0.022 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const faderStem = makeMesh('sampler_fader_stem', faderStemGeo, matMetal);
  faderStem.position.set(0, 0.004 * S, 0);
  faderOffset.add(faderStem);
  faderStemGeo.dispose();

  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.5));
  const faderCap = markNamedPart(makeMesh('sampler_fader_cap', faderCapGeo, matBrass));
  faderCap.position.set(0, 0.016 * S, 0);
  faderOffset.add(faderCap);
  faderCapGeo.dispose();

  // 10. Front-Right Transport Buttons (Stop, Play, Overdub, Rec)
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.5));
  const transportDefs = [
    { name: 'sampler_btn_stop', dx: -0.066, mat: matTrim },
    { name: 'sampler_btn_play', dx: -0.022, mat: matPlayLed },
    { name: 'sampler_btn_overdub', dx: 0.022, mat: matAccentLed },
    { name: 'sampler_btn_rec', dx: 0.066, mat: matRecLed }
  ];
  for (const btnDef of transportDefs) {
    const btn = makeMesh(btnDef.name, btnGeo, btnDef.mat);
    btn.position.set(L.ctrlX + btnDef.dx * S, L.deckY + 0.006 * S, 0.176 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 11. Back-3/4 Polish: Rear Recessed I/O Patchbay, TRS Jacks, Cooling Vents & Spec Label
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.56, 0.024 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('sampler_rear_patchbay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + L.bodyH * 0.46, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.012 * S], [L.rJack * 0.62, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (let jIdx = 0; jIdx < 6; jIdx++) {
    const jx = -L.bodyW * 0.28 + jIdx * (L.bodyW * 0.082);
    const jack = makeMesh(`sampler_rear_jack_${jIdx + 1}`, jackGeo, jIdx < 4 ? matBrass : matMetal);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.footH + L.bodyH * 0.46, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // Rear power switch
  const pwrSwitchGeo = makeRoundedBox(0.028 * S, 0.020 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const pwrSwitch = makeMesh('sampler_rear_power_switch', pwrSwitchGeo, matRecLed);
  pwrSwitch.position.set(L.bodyW * 0.28, L.footH + L.bodyH * 0.46, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(pwrSwitch);
  pwrSwitchGeo.dispose();

  mountSurfaceDecal('sampler_rear_io_label', chassisMesh, matRearDecal, [L.bodyW * 0.68, 0.022 * S], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 12. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.lidHingeX, L.deckY + 0.006 * S, L.lidHingeZ + L.lidD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.30, L.deckY + 0.004 * S, -L.bodyD * 0.42], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_sampler_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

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