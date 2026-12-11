// Asset: broadcast_vision_mixer | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Slanted ergonomic broadcast production switcher with illuminated PGM/PVW buses, articulated T-bar fader, DVE joystick, rear 12G-SDI I/O bay, and optional flip-up multiviewer bridge.

export const meta = {
  id: 'broadcast_vision_mixer',
  name: 'Broadcast Vision Mixer',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_console', 'articulated_fader', 'live_broadcast_switcher', 'customizable_colorway'],
  sceneTags: ['vision_mixer', 'video_switcher', 'broadcast', 'creator_studio', 'production', 'console', 'pro_av'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    monitor_slot: 'Upper-rear deck mount for external multiviewer monitor or tally beacon',
    top_stack: 'Right-hand utility pad for script notes, tally controller, or small studio prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_obsidian',
      options: ['broadcast_obsidian', 'studio_silver', 'ob_van_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.05
    },
    hasMonitorBridge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tbarPosition: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Broadcast Obsidian 1-M/E',
      values: { colorway: 'broadcast_obsidian', accentColor: '', consoleWidth: 0.76, hasMonitorBridge: true, tbarPosition: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Portable Switcher',
      values: { colorway: 'studio_silver', accentColor: '', consoleWidth: 0.58, hasMonitorBridge: false, tbarPosition: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 2-M/E Studio Desk',
      values: { colorway: 'broadcast_obsidian', accentColor: '', consoleWidth: 0.98, hasMonitorBridge: true, tbarPosition: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'On-Air Control Room',
      values: { colorway: 'ob_van_tactical', accentColor: '#FF3B6B', consoleWidth: 0.82, hasMonitorBridge: true, tbarPosition: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Silver Low-Profile',
      values: { colorway: 'studio_silver', accentColor: '#00E5FF', consoleWidth: 0.88, hasMonitorBridge: false, tbarPosition: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_broadcast_camera',
    'dual_rack_multiview_monitor',
    'studio_audio_mixing_console',
    'broadcast_intercom_headset'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_obsidian', 'studio_silver', 'ob_van_tactical'], 'broadcast_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.58, 0.98, 0.76);
  const hasMonitorBridge = options.hasMonitorBridge !== undefined ? Boolean(options.hasMonitorBridge) : true;
  const tbarPosition = clamp(options.tbarPosition, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasMonitorBridge, tbarPosition, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    broadcast_obsidian: { body: '#2B303A', cheek: '#464E5D', deck: '#1E222A', metal: '#B8C4D0', rubber: '#23262D', keyIdle: '#D8DFE8', pgm: '#FF3B4E', pvw: '#2ECC71', aux: '#FF9E2C', ui: '#00E5FF' },
    studio_silver:      { body: '#BAC4D0', cheek: '#525A68', deck: '#2A303B', metal: '#DCE4EC', rubber: '#333842', keyIdle: '#EEF3F8', pgm: '#E63946', pvw: '#32C864', aux: '#FFA62B', ui: '#00C8FF' },
    ob_van_tactical:    { body: '#373E47', cheek: '#252A32', deck: '#1B1F26', metal: '#98A4B3', rubber: '#1F2227', keyIdle: '#C9D2DC', pgm: '#FF3B6B', pvw: '#38D979', aux: '#FFB020', ui: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_obsidian;
  const pgmHex = resolveHex(accentColor, pal.pgm);

  const w = consoleWidth * S;
  const d = 0.44 * S;
  const halfW = w * 0.5;
  const halfD = d * 0.5;
  const footH = 0.018 * S;
  const frontH = 0.052 * S;
  const rearH = 0.132 * S;
  const cheekW = 0.028 * S;
  const bodyW = w - cheekW * 2;
  const zFrontDeck = halfD - 0.042 * S;
  const zRearDeck = -halfD + 0.095 * S;
  const yFrontDeck = footH + frontH;
  const yRearDeck = footH + rearH;
  const deckLenZ = Math.hypot(zFrontDeck - zRearDeck, yRearDeck - yFrontDeck);
  const deckTiltRad = Math.atan2(yRearDeck - yFrontDeck, zFrontDeck - zRearDeck);
  const deckCenterY = (yFrontDeck + yRearDeck) * 0.5;
  const deckCenterZ = (zFrontDeck + zRearDeck) * 0.5;
  const monW = Math.min(bodyW * 0.72, 0.56 * S);
  const monH = 0.21 * S;
  const monD = 0.032 * S;
  const monHingeY = footH + rearH + 0.014 * S;
  const monHingeZ = -halfD + 0.048 * S;

  const L = strictLayout({
    S, w, d, halfW, halfD, footH, frontH, rearH, cheekW, bodyW,
    zFrontDeck, zRearDeck, yFrontDeck, yRearDeck, deckLenZ, deckTiltRad, deckCenterY, deckCenterZ,
    monW, monH, monD, monHingeY, monHingeZ, hasMonitorBridge, tbarPosition
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_mixer_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines'
  });
  const matCheek = makeMat('mat_mixer_cheek', 'secondary_trim', {
    color: pal.cheek, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.62
  });
  const matDeck = makeMat('mat_mixer_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.52, metalness: 0.12, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_mixer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_mixer_gold', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWrist = makeMat('mat_mixer_wrist', 'cloth_accent', {
    color: pal.rubber, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matKeyIdle = makeMat('mat_key_idle', 'primary_surface', {
    color: pal.keyIdle, roughness: 0.34, metalness: 0.04,
    emissive: '#B8D4F0', emissiveIntensity: nightMode ? 0.22 : 0.02,
    dayEmissive: '#B8D4F0', dayEmissiveIntensity: 0.02,
    nightEmissive: '#B8D4F0', nightEmissiveIntensity: 0.22
  });
  const matPgmLed = makeMat('mat_led_pgm', 'emissive_core', {
    color: pgmHex, roughness: 0.16, metalness: 0.06,
    emissive: pgmHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: pgmHex, dayEmissiveIntensity: 0.45,
    nightEmissive: pgmHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPvwLed = makeMat('mat_led_pvw', 'emissive_core', {
    color: pal.pvw, roughness: 0.16, metalness: 0.06,
    emissive: pal.pvw, emissiveIntensity: nightMode ? 1.45 : 0.40,
    dayEmissive: pal.pvw, dayEmissiveIntensity: 0.40,
    nightEmissive: pal.pvw, nightEmissiveIntensity: 1.45
  });
  const matAuxLed = makeMat('mat_led_aux', 'emissive_core', {
    color: pal.aux, roughness: 0.18, metalness: 0.06,
    emissive: pal.aux, emissiveIntensity: nightMode ? 1.30 : 0.32,
    dayEmissive: pal.aux, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.aux, nightEmissiveIntensity: 1.30
  });
  const matGlass = makeMat('mat_mixer_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_obsidian;
    const activePgm = rHex(applied.accentColor, p.pgm);
    if (matByName.mat_mixer_body) matByName.mat_mixer_body.color.set(p.body);
    if (matByName.mat_mixer_cheek) matByName.mat_mixer_cheek.color.set(p.cheek);
    if (matByName.mat_mixer_deck) matByName.mat_mixer_deck.color.set(p.deck);
    if (matByName.mat_mixer_metal) matByName.mat_mixer_metal.color.set(p.metal);
    if (matByName.mat_mixer_rubber) matByName.mat_mixer_rubber.color.set(p.rubber);
    if (matByName.mat_mixer_wrist) matByName.mat_mixer_wrist.color.set(p.rubber);
    if (matByName.mat_key_idle) {
      matByName.mat_key_idle.color.set(p.keyIdle);
      setDayEmissive(matByName.mat_key_idle, '#B8D4F0', 0.02);
      setNightEmissive(matByName.mat_key_idle, '#B8D4F0', 0.22);
    }
    if (matByName.mat_led_pgm) {
      matByName.mat_led_pgm.color.set(activePgm);
      setDayEmissive(matByName.mat_led_pgm, activePgm, 0.45);
      setNightEmissive(matByName.mat_led_pgm, activePgm, 1.55);
    }
    if (matByName.mat_led_pvw) {
      matByName.mat_led_pvw.color.set(p.pvw);
      setDayEmissive(matByName.mat_led_pvw, p.pvw, 0.40);
      setNightEmissive(matByName.mat_led_pvw, p.pvw, 1.45);
    }
    if (matByName.mat_led_aux) {
      matByName.mat_led_aux.color.set(p.aux);
      setDayEmissive(matByName.mat_led_aux, p.aux, 0.32);
      setNightEmissive(matByName.mat_led_aux, p.aux, 1.30);
    }
  });

  // --- 1. Primary Chassis (Ergonomic Wedged Console) ---
  const chassisPts = [
    [-L.halfD, L.footH],
    [L.halfD, L.footH],
    [L.halfD, L.yFrontDeck],
    [L.zFrontDeck, L.yFrontDeck],
    [L.zRearDeck, L.yRearDeck],
    [-L.halfD, L.yRearDeck]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.bodyW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('mixer_chassis', chassisGeo, matBody));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekPts = [
    [-L.halfD - 0.006 * S, L.footH - 0.002 * S],
    [L.halfD + 0.006 * S, L.footH - 0.002 * S],
    [L.halfD + 0.006 * S, L.yFrontDeck + 0.008 * S],
    [L.zRearDeck, L.yRearDeck + 0.008 * S],
    [-L.halfD - 0.006 * S, L.yRearDeck + 0.008 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const boltGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.005 * S], [0, 0.005 * S]], 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`mixer_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(sgn * (L.bodyW * 0.5 + L.cheekW * 0.5 - 0.004 * S), 0, 0);
    animGroup.add(cheek);

    for (const [bIdx, bz, by] of [[1, L.halfD * 0.55, L.footH + 0.032 * S], [2, -L.halfD * 0.55, L.footH + 0.072 * S]]) {
      const bolt = makeMesh(`cheek_bolt_${tag}_${bIdx}`, boltGeo, matMetal);
      bolt.rotation.z = -sgn * Math.PI * 0.5;
      bolt.position.set(sgn * (L.halfW + 0.001 * S), by, bz);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  boltGeo.dispose();

  // Padded front wrist rest
  const wristGeo = makeRoundedBox(L.bodyW - 0.012 * S, 0.024 * S, 0.044 * S, 0.010 * S, 2, 2.2);
  const wristMesh = markNamedPart(makeMesh('mixer_wrist_rest', wristGeo, matWrist));
  wristMesh.position.set(0, L.yFrontDeck + 0.004 * S, L.halfD - 0.018 * S);
  animGroup.add(wristMesh);
  wristGeo.dispose();

  // 4 Rubber isolation feet
  const rFoot = 0.028 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.06, L.footH * 0.65], [rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`mixer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.halfD - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- 2. Slanted Control Surface Deck ---
  const deckGroup = makeGroup('control_deck_group');
  deckGroup.position.set(0, L.deckCenterY, L.deckCenterZ);
  deckGroup.rotation.x = L.deckTiltRad;
  animGroup.add(deckGroup);

  const deckPlateH = 0.014 * S;
  const deckPlateGeo = makeRoundedBox(L.bodyW - 0.024 * S, deckPlateH, L.deckLenZ - 0.016 * S, 0.006 * S, 2, smoothVal);
  const deckPlate = markNamedPart(makeMesh('mixer_deck_plate', deckPlateGeo, matDeck));
  deckPlate.position.set(0, 0, 0);
  deckGroup.add(deckPlate);
  deckPlateGeo.dispose();

  // Left/Center M/E Crosspoint Bus Bay (Recessed Panel + 3x8 Illuminated Buttons + OLED Scribble Strip)
  const busBayW = L.bodyW * 0.56;
  const busBayD = L.deckLenZ * 0.72;
  const busBayX = -L.bodyW * 0.19;
  const busBayZ = 0.025 * S;
  const busBayGeo = makeRecessedPanel(busBayW, 0.016 * S, busBayD, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const busBayMesh = markNamedPart(makeMesh('mixer_crosspoint_bay', busBayGeo, matBody));
  busBayMesh.position.set(busBayX, deckPlateH * 0.5, busBayZ);
  deckGroup.add(busBayMesh);
  busBayGeo.dispose();

  const colCount = consoleWidth >= 0.85 ? 8 : 6;
  const innerBusW = busBayW - 0.040 * S;
  const btnStepX = innerBusW / colCount;
  const btnW = Math.min(btnStepX * 0.76, 0.028 * S);
  const btnD = 0.024 * S;
  const btnH = 0.015 * S;
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, btnH, btnD, 0.004 * S, 1, 2.5));

  const rowDefs = [
    { name: 'key', zOff: -busBayD * 0.20, activeIdx: 1, activeMat: matAuxLed },
    { name: 'pvw', zOff: busBayD * 0.04,  activeIdx: 2, activeMat: matPvwLed },
    { name: 'pgm', zOff: busBayD * 0.28,  activeIdx: 0, activeMat: matPgmLed }
  ];
  for (const row of rowDefs) {
    for (let ci = 0; ci < colCount; ci++) {
      const bx = busBayX - innerBusW * 0.5 + btnStepX * (ci + 0.5);
      const isLit = ci === row.activeIdx || (row.name === 'key' && ci === colCount - 1);
      const bMat = isLit ? row.activeMat : matKeyIdle;
      const btn = makeMesh(`btn_${row.name}_${ci + 1}`, btnGeo, bMat, false);
      btn.position.set(bx, deckPlateH * 0.5 + 0.007 * S, busBayZ + row.zOff);
      deckGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // OLED Source Scribble Strip above Crosspoint Bus
  const matScribble = makeCanvasDecal('mat_scribble_strip', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#0A1018';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#1E3A54';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(3, 3, cw - 6, ch - 6);
    const labels = ['CAM 1', 'CAM 2', 'CAM 3', 'CAM 4', 'GFX 1', 'DDR 1', 'PC IN', 'BARS'];
    const segW = (cw - 16) / colCount;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < colCount; i++) {
      const sx = 8 + i * segW;
      ctx2d.fillStyle = i === 0 ? '#5C121B' : (i === 2 ? '#0E4429' : '#132030');
      ctx2d.fillRect(sx + 3, 8, segW - 6, ch - 16);
      ctx2d.fillStyle = i === 0 ? '#FF6B7B' : (i === 2 ? '#56F09A' : '#8AD8FF');
      ctx2d.fillText(labels[i % labels.length], sx + segW * 0.5, ch * 0.52, segW - 10);
    }
  }, {
    width: 512, height: 64, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#44A8E0', emissiveIntensity: nightMode ? 0.85 : 0.25,
    dayEmissive: '#44A8E0', dayEmissiveIntensity: 0.25,
    nightEmissive: '#44A8E0', nightEmissiveIntensity: 0.85
  });
  const scribbleFrame = markNamedPart(makeMesh('mixer_scribble_strip', makeRoundedBox(busBayW - 0.012 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.8), matBody));
  scribbleFrame.position.set(busBayX, deckPlateH * 0.5 + 0.005 * S, busBayZ - busBayD * 0.5 - 0.022 * S);
  deckGroup.add(scribbleFrame);
  mountSurfaceDecal('mixer_scribble_decal', scribbleFrame, matScribble, [busBayW - 0.024 * S, 0.024 * S], {
    face: '+y', surfaceOffset: 0.0025 * S, parent: deckGroup
  });

  // --- 3. Right Section: Articulated T-Bar Fader (lever_pivot), CUT/AUTO, Joystick, Encoders & OLED ---
  const tbarLocalX = busBayX + busBayW * 0.5 + 0.058 * S;
  const tbarLocalZ = 0.042 * S;
  const tbarSlotGeo = makeRecessedPanel(0.048 * S, 0.018 * S, 0.135 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const tbarSlot = markNamedPart(makeMesh('mixer_tbar_slot', tbarSlotGeo, matMetal));
  tbarSlot.position.set(tbarLocalX, deckPlateH * 0.5, tbarLocalZ);
  deckGroup.add(tbarSlot);
  tbarSlotGeo.dispose();

  // Compute exact world position of T-Bar pivot on animGroup so lever_pivot stays strictly zeroed
  const cosT = Math.cos(L.deckTiltRad);
  const sinT = Math.sin(L.deckTiltRad);
  const tbarLocalY = deckPlateH * 0.5 + 0.002 * S;
  const tbarWorldY = L.deckCenterY + tbarLocalY * cosT - tbarLocalZ * sinT;
  const tbarWorldZ = L.deckCenterZ + tbarLocalY * sinT + tbarLocalZ * cosT;

  const tbarSweepRad = (tbarPosition - 0.5) * 1.18;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [tbarLocalX, tbarWorldY, tbarWorldZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: tbarPosition
  }));
  const tbarOffset = makeOffsetGroup(leverPivot, 'tbar_fader_offset', { rot: [L.deckTiltRad + tbarSweepRad, 0, 0] });

  const stemH = 0.072 * S;
  makeStrutBetween('tbar_stem', [0, -0.008 * S, 0], [0, stemH, 0], [0.0065 * S, 0.0055 * S], matMetal, { parent: tbarOffset, embed: 0.006 * S });
  const rHandle = 0.013 * S;
  const handleLen = 0.088 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleLen * 0.5], [rHandle * 0.85, -handleLen * 0.5], [rHandle, -handleLen * 0.42],
    [rHandle * 0.82, -handleLen * 0.14], [rHandle * 0.92, 0],
    [rHandle * 0.82, handleLen * 0.14], [rHandle, handleLen * 0.42],
    [rHandle * 0.85, handleLen * 0.5], [0, handleLen * 0.5]
  ], 12);
  const handleMesh = markNamedPart(makeMesh('tbar_handle_grip', handleGeo, matMetal));
  handleMesh.rotation.z = Math.PI * 0.5;
  handleMesh.position.set(0, stemH + rHandle * 0.45, 0);
  tbarOffset.add(handleMesh);
  handleGeo.dispose();

  const gripBandGeo = makeRoundedBox(handleLen * 0.62, rHandle * 1.65, rHandle * 1.65, 0.006 * S, 1, 2.4);
  const gripBand = makeMesh('tbar_grip_sleeve', gripBandGeo, matRubber);
  gripBand.position.set(0, stemH + rHandle * 0.45, 0);
  tbarOffset.add(gripBand);
  gripBandGeo.dispose();

  // CUT & AUTO oversized transition keys below T-Bar
  const cutAutoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  const btnCut = makeMesh('btn_transition_cut', cutAutoGeo, matAuxLed, false);
  btnCut.position.set(tbarLocalX - 0.020 * S, deckPlateH * 0.5 + 0.008 * S, tbarLocalZ + 0.092 * S);
  const btnAuto = makeMesh('btn_transition_auto', cutAutoGeo, matPgmLed, false);
  btnAuto.position.set(tbarLocalX + 0.020 * S, deckPlateH * 0.5 + 0.008 * S, tbarLocalZ + 0.092 * S);
  deckGroup.add(btnCut, btnAuto);
  cutAutoGeo.dispose();

  // DVE 3-Axis PTZ Joystick (Far Right)
  const rightColX = L.bodyW * 0.5 - 0.072 * S;
  const joyZ = 0.068 * S;
  const rJoyBase = 0.032 * S;
  const joyWellGeo = makeLatheProfile([
    [0, 0], [rJoyBase, 0], [rJoyBase * 0.94, 0.012 * S], [rJoyBase * 0.55, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const joyWell = markNamedPart(makeMesh('mixer_joystick_base', joyWellGeo, matMetal));
  joyWell.position.set(rightColX, deckPlateH * 0.5, joyZ);
  const joyBootGeo = makeLatheProfile([
    [0, 0], [rJoyBase * 0.58, 0], [rJoyBase * 0.42, 0.012 * S], [rJoyBase * 0.48, 0.020 * S],
    [rJoyBase * 0.28, 0.030 * S], [0, 0.030 * S]
  ], 10);
  const joyBoot = makeMesh('mixer_joystick_boot', joyBootGeo, matRubber);
  joyBoot.position.set(rightColX, deckPlateH * 0.5 + 0.010 * S, joyZ);
  const joyCapGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.008 * S, 0.022 * S], [0.016 * S, 0.034 * S],
    [0.015 * S, 0.052 * S], [0.010 * S, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const joyCap = markNamedPart(makeMesh('mixer_joystick_stick', joyCapGeo, matCheek));
  joyCap.position.set(rightColX, deckPlateH * 0.5 + 0.026 * S, joyZ);
  deckGroup.add(joyWell, joyBoot, joyCap);
  joyWellGeo.dispose(); joyBootGeo.dispose(); joyCapGeo.dispose();

  // 4 Knurled Rotary Parameter Encoders + Status OLED Screen (Upper Right)
  const rKnob = 0.012 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.15, 0], [rKnob * 1.15, 0.005 * S], [rKnob, 0.006 * S],
    [rKnob * 0.96, 0.022 * S], [rKnob * 0.80, 0.025 * S], [0, 0.025 * S]
  ], 12);
  const knobStartX = tbarLocalX - 0.010 * S;
  const knobStepX = Math.max(0.034 * S, (rightColX - knobStartX) / 3);
  for (let ki = 0; ki < 4; ki++) {
    const knob = makeMesh(`mixer_encoder_${ki + 1}`, knobGeo, matMetal);
    knob.position.set(knobStartX + ki * knobStepX, deckPlateH * 0.5, -0.052 * S);
    deckGroup.add(knob);
  }
  knobGeo.dispose();

  // Built-in Menu OLED Display on Upper Right Deck
  const oledW = Math.min(0.135 * S, Math.max(0.095 * S, (rightColX - tbarLocalX) + 0.048 * S));
  const oledD = 0.056 * S;
  const oledX = (tbarLocalX + rightColX) * 0.5;
  const oledZ = -0.106 * S;
  const oledBezelGeo = makeRecessedPanel(oledW, 0.014 * S, oledD, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' });
  const oledBezel = markNamedPart(makeMesh('mixer_oled_bezel', oledBezelGeo, matBody));
  oledBezel.position.set(oledX, deckPlateH * 0.5 + 0.002 * S, oledZ);
  deckGroup.add(oledBezel);
  oledBezelGeo.dispose();

  const matOledMenu = makeCanvasDecal('mat_oled_menu', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#08121C';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.fillStyle = '#143048';
    ctx2d.fillRect(6, 6, cw - 12, 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MIX/EFF 1080p60', 14, 30, cw - 28);
    ctx2d.fillStyle = '#FF5C6C';
    ctx2d.fillText('PGM: CAM 1', 14, 68, cw * 0.48);
    ctx2d.fillStyle = '#4CE88A';
    ctx2d.fillText('PVW: CAM 3', cw * 0.52, 68, cw * 0.44);
    ctx2d.fillStyle = '#FFB84D';
    ctx2d.fillText('TRANS: MIX  15F', 14, 104, cw - 28);
  }, {
    width: 256, height: 128, roughness: 0.14, metalness: 0.05, transparent: false,
    emissive: '#38B6FF', emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#38B6FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('mixer_oled_screen', oledBezel, matOledMenu, [oledW - 0.018 * S, oledD - 0.018 * S], {
    face: '+y', insideRecess: true, recessDepth: 0.004 * S, surfaceOffset: 0.002 * S, parent: deckGroup
  });

  // --- 4. Optional Flip-Up Multiviewer Monitor Bridge (Structure Knob + lid_pivot) ---
  if (hasMonitorBridge) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.monHingeY, L.monHingeZ], {
      role: 'monitor_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 12] },
      defaultOpenRatio: 0.0
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'monitor_tilt_offset', { rot: [-0.14, 0, 0] });

    // Twin machined hinge knuckles bridging rear deck to monitor housing
    for (const sgn of [-1, 1]) {
      const hx = sgn * (L.monW * 0.32);
      const stand = makeMesh(`monitor_hinge_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.032 * S, 0.006 * S, 1, 2.8), matMetal);
      stand.position.set(hx, L.footH + L.rearH + 0.006 * S, L.monHingeZ);
      animGroup.add(stand);

      const knuckle = makeMesh(`monitor_knuckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.034 * S, 0.026 * S, 0.005 * S, 1, 2.8), matCheek);
      knuckle.position.set(hx, 0.012 * S, 0);
      lidOffset.add(knuckle);
    }

    const monGeo = makeRecessedPanel(L.monW, L.monH, L.monD, 0.016 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
    const monHousing = markNamedPart(makeMesh('mixer_multiview_housing', monGeo, matBody));
    monHousing.position.set(0, L.monH * 0.5 + 0.016 * S, 0);
    lidOffset.add(monHousing);
    monGeo.dispose();

    // Sun-visor top hood lip & glowing ON-AIR tally bar
    const hoodLip = makeMesh('mixer_multiview_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.monW + 0.008 * S, 0.012 * S, L.monD + 0.026 * S, 0.004 * S, 1, 2.6)), matCheek);
    hoodLip.position.set(0, L.monH + 0.018 * S, 0.010 * S);
    const tallyBar = markNamedPart(makeMesh('mixer_tally_bar', makeRoundedBox(L.monW * 0.24, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6), matPgmLed, false));
    tallyBar.position.set(0, L.monH + 0.026 * S, 0.012 * S);
    lidOffset.add(hoodLip, tallyBar);

    // 512x256 6-Way Broadcast Multiviewer Screen
    const matMultiview = makeCanvasDecal('mat_multiview_screen', (ctx2d, cw, ch) => {
      ctx2d.fillStyle = '#070B12';
      ctx2d.fillRect(0, 0, cw, ch);
      const pad = 8;
      const topH = ch * 0.52;
      const halfCW = (cw - pad * 3) * 0.5;
      // PVW (left top, green border) & PGM (right top, red border)
      ctx2d.fillStyle = '#132638';
      ctx2d.fillRect(pad, pad, halfCW, topH - pad);
      ctx2d.strokeStyle = '#2ECC71';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(pad + 2, pad + 2, halfCW - 4, topH - pad - 4);
      ctx2d.fillStyle = '#1E1A2E';
      ctx2d.fillRect(pad * 2 + halfCW, pad, halfCW, topH - pad);
      ctx2d.strokeStyle = '#FF3B4E';
      ctx2d.strokeRect(pad * 2 + halfCW + 2, pad + 2, halfCW - 4, topH - pad - 4);

      // Stylized studio silhouettes inside PVW & PGM
      ctx2d.fillStyle = '#2D587A';
      ctx2d.fillRect(pad + 20, pad + 28, halfCW - 40, topH - 54);
      ctx2d.fillStyle = '#4B3258';
      ctx2d.fillRect(pad * 2 + halfCW + 20, pad + 28, halfCW - 40, topH - 54);

      ctx2d.font = 'bold 18px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillStyle = '#56F09A';
      ctx2d.fillText('PVW  CAM 3', pad + 14, pad + 24, halfCW - 28);
      ctx2d.fillStyle = '#FF6B7B';
      ctx2d.fillText('PGM  CAM 1 [LIVE]', pad * 2 + halfCW + 14, pad + 24, halfCW - 28);

      // Bottom 4-up camera tiles
      const botY = topH + pad;
      const botH = ch - botY - pad;
      const tileW = (cw - pad * 5) / 4;
      const cams = ['CAM 1', 'CAM 2', 'CAM 3', 'GFX 1'];
      for (let i = 0; i < 4; i++) {
        const tx = pad + i * (tileW + pad);
        ctx2d.fillStyle = '#121B28';
        ctx2d.fillRect(tx, botY, tileW, botH);
        ctx2d.strokeStyle = i === 0 ? '#FF3B4E' : (i === 2 ? '#2ECC71' : '#324256');
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(tx + 1, botY + 1, tileW - 2, botH - 2);
        ctx2d.fillStyle = '#C8D8E8';
        ctx2d.font = 'bold 14px monospace';
        ctx2d.fillText(cams[i], tx + 8, botY + botH - 10, tileW - 16);
      }
    }, {
      width: 512, height: 256, roughness: 0.14, metalness: 0.04, transparent: false,
      emissive: '#3C70A8', emissiveIntensity: nightMode ? 1.15 : 0.35,
      dayEmissive: '#3C70A8', dayEmissiveIntensity: 0.35,
      nightEmissive: '#3C70A8', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('mixer_multiview_decal', monHousing, matMultiview, [L.monW - 0.036 * S, L.monH - 0.036 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.007 * S, surfaceOffset: 0.002 * S, parent: lidOffset
    });

    const monGlass = makeMesh('mixer_multiview_glass', makeRoundedBox(L.monW - 0.032 * S, L.monH - 0.032 * S, 0.003 * S, 0.001 * S, 1, 2.8), matGlass, false);
    monGlass.position.set(0, L.monH * 0.5 + 0.016 * S, L.monD * 0.5 - 0.001 * S);
    lidOffset.add(monGlass);

    // Rear VESA plate & braided interconnect cable (Back 3/4 polish)
    const vesaPlate = makeMesh('monitor_rear_vesa', makeRoundedBox(L.monW * 0.38, L.monH * 0.42, 0.012 * S, 0.004 * S, 1, 2.6), matCheek);
    vesaPlate.position.set(0, L.monH * 0.5 + 0.016 * S, -L.monD * 0.5 - 0.004 * S);
    lidOffset.add(vesaPlate);

    const cableGeo = makeTaperedTube([
      [L.monW * 0.14, L.monH * 0.32, -L.monD * 0.5],
      [L.monW * 0.16, L.monH * 0.12, -L.monD * 0.5 - 0.022 * S],
      [L.monW * 0.12, -0.016 * S, -0.010 * S]
    ], 0.0055 * S, 10, 6);
    const monCable = makeMesh('monitor_rear_cable', cableGeo, matRubber);
    lidOffset.add(monCable);
    cableGeo.dispose();

    addAutoCollider(lidOffset, {
      name: 'col_mixer_monitor',
      type: 'box',
      parentNode: lidPivot,
      layer: 'prop'
    });
  }

  // --- 5. Back-3/4 Polish: Rear 12G-SDI / XLR / Power I/O Bay (-Z) ---
  const ioW = L.bodyW - 0.056 * S;
  const ioH = L.rearH - 0.034 * S;
  const ioY = L.footH + L.rearH * 0.5;
  const ioBayGeo = makeRecessedPanel(ioW, ioH, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('mixer_rear_io_bay', ioBayGeo, matDeck));
  ioBay.position.set(0, ioY, -L.halfD + 0.002 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  // 8 BNC 12G-SDI Coaxial Ports
  const rBnc = 0.0075 * S;
  const bncGeo = makeLatheProfile([
    [0, 0], [rBnc * 1.25, 0], [rBnc * 1.25, 0.006 * S], [rBnc, 0.007 * S],
    [rBnc, 0.020 * S], [rBnc * 0.55, 0.020 * S], [rBnc * 0.55, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const bncCount = 8;
  const bncSpanW = ioW * 0.52;
  for (let bi = 0; bi < bncCount; bi++) {
    const bx = -ioW * 0.42 + (bi / (bncCount - 1)) * bncSpanW;
    const bnc = makeMesh(`rear_sdi_bnc_${bi + 1}`, bncGeo, bi >= 6 ? matGold : matMetal);
    bnc.rotation.x = -Math.PI * 0.5;
    bnc.position.set(bx, ioY + 0.014 * S, -L.halfD - 0.001 * S);
    animGroup.add(bnc);
  }
  bncGeo.dispose();

  // Dual XLR Audio Ports & IEC Power Rocker Switch
  const rXlr = 0.014 * S;
  const xlrGeo = makeLatheProfile([[0, 0], [rXlr, 0], [rXlr, 0.012 * S], [0, 0.012 * S]], 10);
  for (const [xi, xOff] of [[1, ioW * 0.22], [2, ioW * 0.30]]) {
    const xlr = makeMesh(`rear_xlr_port_${xi}`, xlrGeo, matMetal);
    xlr.rotation.x = -Math.PI * 0.5;
    xlr.position.set(xOff, ioY + 0.010 * S, -L.halfD - 0.001 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const pwrSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.024 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.6), matPgmLed, false);
  pwrSwitch.position.set(ioW * 0.41, ioY + 0.010 * S, -L.halfD - 0.004 * S);
  animGroup.add(pwrSwitch);

  // Rear I/O silkscreen legend decal
  const matRearLegend = makeCanvasDecal('mat_rear_io_legend', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.fillStyle = '#CBD6E2';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('12G-SDI IN 1-6   |   PGM/AUX OUT   |   XLR   |   AC POWER', cw * 0.5, ch * 0.62, cw - 20);
  }, { width: 512, height: 48, roughness: 0.45, metalness: 0.1, transparent: false });
  mountSurfaceDecal('mixer_rear_io_legend', ioBay, matRearLegend, [ioW - 0.030 * S, 0.022 * S], {
    face: '-z', offsetUV: [0, -ioH * 0.28], surfaceOffset: 0.003 * S, parent: animGroup
  });

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('monitor_slot', animGroup, [0, L.footH + L.rearH, L.monHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.bodyW * 0.34, L.footH + L.rearH, -L.halfD + 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_mixer_chassis',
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