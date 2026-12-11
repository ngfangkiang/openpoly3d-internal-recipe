// Asset: hydraulic_grand_concert_synthesizer_rig | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Hydraulic grand concert synthesizer rig with telescoping tilt actuators, modular rack, stage monitors & sliding patch drawer.

export const meta = {
  id: 'hydraulic_grand_concert_synthesizer_rig',
  name: 'Hydraulic Grand Concert Synthesizer Rig',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['synthesizer', 'concert', 'hydraulic', 'music_stage', 'workstation', 'keyboard', 'audio', 'rig'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the lower 88-key synthesizer deck for sheet music, tablet, or drum machine',
    interior_socket: 'Inside the sliding front patch-cable drawer for cables, pedals, or small pickups',
    top_stack: 'Top center of the articulated modular rack (or main console) for a compact sequencer or light',
    monitor_slot: 'Upper stage monitor wing anchor for auxiliary concert lighting or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'synthwave_cobalt', 'studio_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.28,
      max: 1.88,
      step: 0.10
    },
    hasModularRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Concert Grand',
      values: { colorway: 'obsidian_gold', accentColor: '', widthSpan: 1.56, hasModularRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stage Deck',
      values: { colorway: 'studio_ivory', accentColor: '', widthSpan: 1.28, hasModularRack: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Arena Hydraulic Max',
      values: { colorway: 'synthwave_cobalt', accentColor: '', widthSpan: 1.88, hasModularRack: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Midnight Encore Rig',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', widthSpan: 1.66, hasModularRack: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ivory Minimalist Keys',
      values: { colorway: 'studio_ivory', accentColor: '#FF9E2C', widthSpan: 1.46, hasModularRack: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concert_stage_monitor',
    'articulated_synth_bench',
    'modular_eurorack_case',
    'stage_truss_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'synthwave_cobalt', 'studio_ivory'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.28, 1.88, 1.56);
  const hasModularRack = options.hasModularRack !== undefined ? Boolean(options.hasModularRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasModularRack, openAmount, nightMode, scale: S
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
    obsidian_gold:    { body: '#272C36', frame: '#383F4C', wood: '#7D4E2B', hardware: '#D4A24C', chrome: '#C8D4E0', glow: '#FF9E2C', cableA: '#C93B4B', cableB: '#00E5FF' },
    synthwave_cobalt: { body: '#24304A', frame: '#2E3548', wood: '#5A3A2E', hardware: '#B8C4D0', chrome: '#D6E2EE', glow: '#FF3B6B', cableA: '#00E5FF', cableB: '#FF9E2C' },
    studio_ivory:     { body: '#E8E3D8', frame: '#444B56', wood: '#B8895A', hardware: '#D4A24C', chrome: '#C4D0DC', glow: '#00E5FF', cableA: '#2F6FD6', cableB: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deskW = widthSpan * S;
  const deskD = 0.78 * S;
  const deckY = 0.78 * S;
  const consoleH = 0.17 * S;
  const consoleBotY = deckY - consoleH;
  const skidH = 0.068 * S;
  const skidW = 0.14 * S;
  const skidD = 0.80 * S;
  const legX = deskW * 0.42;
  const cheekThick = 0.052 * S;
  const drawerW = Math.min(0.56 * S, deskW * 0.42);
  const drawerH = 0.088 * S;
  const drawerD = 0.44 * S;
  const drawerStroke = 0.28 * S;
  const rackW = deskW * 0.74;
  const rackH = 0.44 * S;
  const rackD = 0.18 * S;
  const hingeY = deckY + 0.045 * S;
  const hingeZ = -deskD * 0.34;
  const monW = 0.22 * S;
  const monH = 0.30 * S;
  const monD = 0.20 * S;

  const L = strictLayout({
    S, deskW, deskD, deckY, consoleH, consoleBotY,
    skidH, skidW, skidD, legX, cheekThick,
    drawerW, drawerH, drawerD, drawerStroke,
    rackW, rackH, rackD, hingeY, hingeZ,
    monW, monH, monD, hasModularRack
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_synth_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.56, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_synth_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.64, microKind: 'metal'
  });
  const matWood = makeMat('mat_synth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_synth_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_synth_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_synth_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKeyWhite = makeMat('mat_synth_key_white', 'primary_surface', {
    color: '#F6F2E9', roughness: 0.22, metalness: 0.04
  });
  const matKeyBlack = makeMat('mat_synth_key_black', 'secondary_trim', {
    color: '#1E2229', roughness: 0.38, metalness: 0.06
  });
  const matCableA = makeMat('mat_synth_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
  });
  const matCableB = makeMat('mat_synth_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_synth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOledScreen = makeCanvasDecal('mat_synth_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 3;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 44); ctx2d.lineTo(gx, h - 38); ctx2d.stroke();
    }
    for (let gy = 64; gy < h - 36; gy += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('HYDRAULIC GRAND // 128 BPM', 20, 32, w - 40);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i <= 80; i++) {
      const px = 20 + (i / 80) * (w - 40);
      const py = h * 0.52 + Math.sin(i * 0.38) * 44 * Math.cos(i * 0.09);
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    const vuBars = 14;
    for (let b = 0; b < vuBars; b++) {
      ctx2d.fillStyle = b > 10 ? '#FF3B6B' : (b > 7 ? '#FF9E2C' : '#3FB950');
      ctx2d.fillRect(20 + b * 34, h - 28, 24, 16);
    }
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.08, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matGaugeDecal = makeCanvasDecal('mat_synth_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2E343E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 24, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.55, cy - r * 0.42); ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#2E343E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.10, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_synth_body) matByName.mat_synth_body.color.set(p.body);
    if (matByName.mat_synth_frame) matByName.mat_synth_frame.color.set(p.frame);
    if (matByName.mat_synth_wood) matByName.mat_synth_wood.color.set(p.wood);
    if (matByName.mat_synth_hardware) matByName.mat_synth_hardware.color.set(p.hardware);
    if (matByName.mat_synth_chrome) matByName.mat_synth_chrome.color.set(p.chrome);
    if (matByName.mat_synth_cable_a) matByName.mat_synth_cable_a.color.set(p.cableA);
    if (matByName.mat_synth_cable_b) matByName.mat_synth_cable_b.color.set(p.cableB);
    if (matByName.mat_synth_glow) {
      matByName.mat_synth_glow.color.set(g);
      setDayEmissive(matByName.mat_synth_glow, g, 0.22);
      setNightEmissive(matByName.mat_synth_glow, g, 1.45);
    }
    if (matByName.mat_synth_oled_decal) {
      setDayEmissive(matByName.mat_synth_oled_decal, '#00E5FF', 0.28);
      setNightEmissive(matByName.mat_synth_oled_decal, '#00E5FF', 0.95);
    }
  });

  // ---- 1. Hydraulic Heavy-Duty Concert Stand & Expression Pedal Bridge ----
  const skidProfile = [
    [-L.skidD * 0.5, 0], [L.skidD * 0.5, 0],
    [L.skidD * 0.45, L.skidH * 0.72], [L.skidD * 0.18, L.skidH],
    [-L.skidD * 0.26, L.skidH], [-L.skidD * 0.48, L.skidH * 0.62]
  ];
  const skidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skidProfile, L.skidW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const padFootGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.014 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.022 * S], [0.064 * S, 0.046 * S], [0, 0.046 * S]
  ], 12);
  const ramGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.038 * S, 0.28 * S], [0, 0.28 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.legX;

    const skid = markNamedPart(makeMesh(`synth_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sx, 0.014 * S, 0);
    animGroup.add(skid);

    for (const [fTag, fz] of [['f', L.skidD * 0.36], ['b', -L.skidD * 0.36]]) {
      const foot = makeMesh(`synth_foot_${tag}_${fTag}`, padFootGeo, matRubber);
      foot.position.set(sx, 0, fz);
      animGroup.add(foot);
    }

    const colHousingH = (L.consoleBotY - L.skidH) * 0.64;
    const colHousing = markNamedPart(makeMesh(
      `synth_hyd_column_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, colHousingH, 0.135 * S, 0.020 * S, 2, smoothVal)),
      matFrame
    ));
    colHousing.position.set(sx, L.skidH + colHousingH * 0.5 - 0.012 * S, -0.04 * S);
    animGroup.add(colHousing);

    const collar = makeMesh(`synth_hyd_collar_${tag}`, collarGeo, matHardware);
    collar.position.set(sx, L.skidH + colHousingH - 0.014 * S, -0.04 * S);
    animGroup.add(collar);

    const ram = makeMesh(`synth_hyd_ram_${tag}`, ramGeo, matChrome);
    ram.position.set(sx, L.skidH + colHousingH + 0.010 * S, -0.04 * S);
    animGroup.add(ram);

    const topCradle = makeMesh(
      `synth_leg_cradle_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.048 * S, L.deskD * 0.72, 0.012 * S, 2, smoothVal)),
      matFrame
    );
    topCradle.position.set(sx, L.consoleBotY - 0.016 * S, 0);
    animGroup.add(topCradle);

    makeStrutBetween(
      `synth_brace_${tag}`,
      [sx, L.skidH + 0.015 * S, -L.skidD * 0.34],
      [sx, L.consoleBotY - 0.02 * S, -L.deskD * 0.28],
      0.022 * S, matHardware, { parent: animGroup, embed: 0.022 * S }
    );
  }
  skidGeo.dispose(); padFootGeo.dispose(); collarGeo.dispose(); ramGeo.dispose();

  const lowerBeam = markNamedPart(makeMesh(
    'synth_lower_stretcher',
    bakeConvexEdgeHighlight(makeRoundedBox(L.legX * 2.0 + 0.04 * S, 0.056 * S, 0.11 * S, 0.014 * S, 2, smoothVal)),
    matFrame
  ));
  lowerBeam.position.set(0, L.skidH * 0.66, -0.10 * S);
  animGroup.add(lowerBeam);

  const upperBeam = makeMesh(
    'synth_upper_stretcher',
    makeRoundedBox(L.legX * 2.0, 0.048 * S, 0.068 * S, 0.012 * S, 1, smoothVal),
    matFrame
  );
  upperBeam.position.set(0, L.consoleBotY - 0.055 * S, -0.18 * S);
  animGroup.add(upperBeam);

  // 3-Pedal Concert Expression Unit anchored to lower stretcher
  const pedalBox = markNamedPart(makeMesh(
    'synth_pedal_board',
    bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.048 * S, 0.22 * S, 0.012 * S, 2, smoothVal)),
    matRubber
  ));
  pedalBox.position.set(0, 0.024 * S, 0.04 * S);
  animGroup.add(pedalBox);

  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.5));
  for (const [pi, px] of [[-1, -0.12 * S], [0, 0], [1, 0.12 * S]]) {
    const pedal = makeMesh(`synth_pedal_${pi + 2}`, pedalGeo, pi === 0 ? matHardware : matChrome);
    pedal.position.set(px, 0.056 * S, 0.08 * S);
    pedal.rotation.x = 0.24;
    animGroup.add(pedal);
  }
  pedalGeo.dispose();

  // Asymmetric Hero Focal Accent: Right-Side Hydraulic Pressure Accumulator + Gauge + Braided Hose
  const rTank = 0.064 * S;
  const tankGeo = makeLatheProfile([
    [0, 0], [rTank * 0.72, 0.008 * S], [rTank, 0.036 * S],
    [rTank, 0.25 * S], [rTank * 0.72, 0.28 * S], [0, 0.288 * S]
  ], 14);
  const tankX = -L.legX - 0.105 * S;
  const tankY = L.skidH + 0.08 * S;
  const tankMesh = markNamedPart(makeMesh('synth_hyd_accumulator', tankGeo, matBody));
  tankMesh.position.set(tankX, tankY, -0.02 * S);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const tankCapGeo = makeLatheProfile([[0, 0], [rTank * 1.06, 0], [rTank * 1.06, 0.024 * S], [0, 0.024 * S]], 14);
  const tankCapBot = makeMesh('synth_tank_cap_bot', tankCapGeo, matHardware);
  tankCapBot.position.set(tankX, tankY + 0.032 * S, -0.02 * S);
  const tankCapTop = makeMesh('synth_tank_cap_top', tankCapGeo, matHardware);
  tankCapTop.position.set(tankX, tankY + 0.22 * S, -0.02 * S);
  animGroup.add(tankCapBot, tankCapTop);
  tankCapGeo.dispose();

  makeStrutBetween('synth_tank_mount_low', [tankX + rTank * 0.6, tankY + 0.06 * S, -0.02 * S], [-L.legX, tankY + 0.06 * S, -0.04 * S], 0.016 * S, matHardware, { parent: animGroup });
  makeStrutBetween('synth_tank_mount_high', [tankX + rTank * 0.6, tankY + 0.21 * S, -0.02 * S], [-L.legX, tankY + 0.21 * S, -0.04 * S], 0.016 * S, matHardware, { parent: animGroup });

  const rGauge = 0.042 * S;
  const gaugeBezelGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.026 * S], [0, 0.026 * S]], 14);
  const gaugeBezel = makeMesh('synth_pressure_gauge', gaugeBezelGeo, matHardware);
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(tankX, tankY + 0.145 * S, 0.048 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('synth_pressure_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const hoseGeo = makeTaperedTube([
    [tankX, tankY + 0.275 * S, -0.02 * S],
    [tankX - 0.03 * S, tankY + 0.36 * S, -0.08 * S],
    [-L.legX + 0.01 * S, tankY + 0.39 * S, -0.10 * S],
    [-L.legX + 0.02 * S, L.consoleBotY + 0.02 * S, -0.08 * S]
  ], 0.013 * S, 16, 8);
  const hoseMesh = makeMesh('synth_hyd_hose', hoseGeo, matRubber);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // ---- 2. Main Lower 88-Key Concert Synthesizer Console ----
  const consoleBase = markNamedPart(makeMesh(
    'synth_console_chassis',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.consoleH, L.deskD, 0.022 * S, 2, smoothVal, 1.02)),
    matBody
  ));
  consoleBase.position.set(0, L.consoleBotY + L.consoleH * 0.5, 0);
  animGroup.add(consoleBase);

  const upperDeckD = L.deskD * 0.44;
  const upperDeckH = 0.056 * S;
  const upperDeck = markNamedPart(makeMesh(
    'synth_control_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.03 * S, upperDeckH, upperDeckD, 0.014 * S, 2, smoothVal)),
    matFrame
  ));
  upperDeck.position.set(0, L.deckY + upperDeckH * 0.5 - 0.008 * S, -L.deskD * 0.5 + upperDeckD * 0.5 + 0.016 * S);
  animGroup.add(upperDeck);

  // Sculpted Acoustic Wood End-Cheeks
  const cheekPts = [
    [-L.deskD * 0.52, -L.consoleH * 0.52],
    [L.deskD * 0.52, -L.consoleH * 0.52],
    [L.deskD * 0.52, L.consoleH * 0.52],
    [L.deskD * 0.08, L.consoleH * 0.56],
    [-L.deskD * 0.06, L.consoleH * 0.56 + upperDeckH],
    [-L.deskD * 0.52, L.consoleH * 0.56 + upperDeckH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.009 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`synth_wood_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sgn * (L.deskW * 0.5 + L.cheekThick * 0.5 - 0.010 * S), L.consoleBotY + L.consoleH * 0.5, 0);
    animGroup.add(cheek);

    for (const [rIdx, rz] of [[1, -L.deskD * 0.34], [2, L.deskD * 0.34]]) {
      const rv = makeMesh(`synth_cheek_rivet_${tag}_${rIdx}`, rivetGeo, matHardware);
      rv.position.set(sgn * (L.deskW * 0.5 + L.cheekThick - 0.006 * S), L.consoleBotY + L.consoleH * 0.52, rz);
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose(); rivetGeo.dispose();

  // Keybed Well + Stylized 88-Key Concert Keyboard
  const keyBedW = L.deskW - 0.24 * S;
  const keyBedX = -0.06 * S;
  const keyBedZ = L.deskD * 0.20;
  const keyBedBase = makeMesh(
    'synth_keybed_frame',
    makeRoundedBox(keyBedW + 0.03 * S, 0.022 * S, 0.30 * S, 0.006 * S, 1, 2.5),
    matKeyBlack
  );
  keyBedBase.position.set(keyBedX, L.deckY + 0.006 * S, keyBedZ);
  animGroup.add(keyBedBase);

  const whiteKeyCount = 16;
  const keyPitch = keyBedW / whiteKeyCount;
  const whiteKeyGeo = makeRoundedBox(keyPitch * 0.88, 0.024 * S, 0.26 * S, 0.004 * S, 1, 2.6);
  const blackKeyGeo = makeRoundedBox(keyPitch * 0.58, 0.022 * S, 0.165 * S, 0.004 * S, 1, 2.6);
  const blackSkip = new Set([2, 6, 9, 13, 15]);
  for (let k = 0; k < whiteKeyCount; k++) {
    const kx = keyBedX - keyBedW * 0.5 + (k + 0.5) * keyPitch;
    const wk = makeMesh(`synth_key_w_${k + 1}`, whiteKeyGeo, matKeyWhite);
    wk.position.set(kx, L.deckY + 0.022 * S, keyBedZ + 0.012 * S);
    animGroup.add(wk);

    if (k < whiteKeyCount - 1 && !blackSkip.has(k)) {
      const bk = makeMesh(`synth_key_b_${k + 1}`, blackKeyGeo, matKeyBlack);
      bk.position.set(kx + keyPitch * 0.5, L.deckY + 0.036 * S, keyBedZ - 0.034 * S);
      animGroup.add(bk);
    }
  }
  whiteKeyGeo.dispose(); blackKeyGeo.dispose();

  // Left-Hand Pitch Bend & Modulation Wheel Bay (+X player left)
  const wheelBayX = L.deskW * 0.5 - 0.105 * S;
  const wheelBay = markNamedPart(makeMesh(
    'synth_pitch_mod_bay',
    makeRecessedPanel(0.14 * S, 0.034 * S, 0.24 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
    matFrame
  ));
  wheelBay.position.set(wheelBayX, L.deckY + 0.012 * S, keyBedZ);
  animGroup.add(wheelBay);

  const wheelGeo = makeLatheProfile([[0, -0.012 * S], [0.036 * S, -0.012 * S], [0.038 * S, 0], [0.036 * S, 0.012 * S], [0, 0.012 * S]], 12);
  const wheelGlowGeo = new THREE.TorusGeometry(0.037 * S, 0.0045 * S, 6, 14);
  for (const [wTag, wx] of [['pitch', wheelBayX + 0.028 * S], ['mod', wheelBayX - 0.028 * S]]) {
    const wh = makeMesh(`synth_wheel_${wTag}`, wheelGeo, matRubber);
    wh.rotation.z = Math.PI * 0.5;
    wh.position.set(wx, L.deckY + 0.024 * S, keyBedZ + 0.02 * S);
    const wg = makeMesh(`synth_wheel_glow_${wTag}`, wheelGlowGeo, matGlow, false);
    wg.rotation.y = Math.PI * 0.5;
    wg.position.set(wx, L.deckY + 0.024 * S, keyBedZ + 0.02 * S);
    animGroup.add(wh, wg);
  }
  wheelGeo.dispose(); wheelGlowGeo.dispose();

  // Center Angled OLED Telemetry Bezel + Glass + Knobs & Performance Pads
  const oledW = 0.34 * S, oledH = 0.16 * S;
  const oledHost = markNamedPart(makeMesh(
    'synth_oled_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(oledW + 0.036 * S, 0.038 * S, oledH + 0.032 * S, 0.009 * S, 2, smoothVal)),
    matBody
  ));
  oledHost.position.set(0, L.deckY + upperDeckH + 0.004 * S, -L.deskD * 0.25);
  oledHost.rotation.x = 0.22;
  animGroup.add(oledHost);

  mountSurfaceDecal('synth_oled_screen', oledHost, matOledScreen, [oledW, oledH], {
    face: '+y', surfaceOffset: 0.004 * S, parent: oledHost
  });
  const oledGlass = makeMesh('synth_oled_glass', makeRoundedBox(oledW + 0.004 * S, 0.006 * S, oledH + 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
  oledGlass.position.set(0, 0.026 * S, 0);
  oledHost.add(oledGlass);

  const knobGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.019 * S, 0.024 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
  const padGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.052 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const kx = 0.28 * S + i * 0.088 * S;
    if (kx < L.deskW * 0.46) {
      const kn = makeMesh(`synth_deck_knob_l_${i + 1}`, knobGeo, matHardware);
      kn.position.set(kx, L.deckY + upperDeckH - 0.008 * S, -L.deskD * 0.28);
      animGroup.add(kn);
      const pd = makeMesh(`synth_perf_pad_${i + 1}`, padGeo, matGlow, false);
      pd.position.set(kx, L.deckY + upperDeckH - 0.002 * S, -L.deskD * 0.16);
      animGroup.add(pd);
    }
    const rx = -0.28 * S - i * 0.088 * S;
    if (Math.abs(rx) < L.deskW * 0.46) {
      const knR = makeMesh(`synth_deck_knob_r_${i + 1}`, knobGeo, matHardware);
      knR.position.set(rx, L.deckY + upperDeckH - 0.008 * S, -L.deskD * 0.28);
      animGroup.add(knR);
    }
  }
  padGeo.dispose();

  // Rear -Z Console Polish: Recessed XLR/MIDI I/O Bay, Heatsink Fins, Audience Glow Bar & Cable Tray
  const rearIO = markNamedPart(makeMesh(
    'synth_rear_io_panel',
    makeRecessedPanel(L.deskW * 0.48, L.consoleH * 0.62, 0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearIO.position.set(0, L.consoleBotY + L.consoleH * 0.52, -L.deskD * 0.5 - 0.006 * S);
  animGroup.add(rearIO);

  const xlrGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 8);
  for (let p = 0; p < 5; p++) {
    const xlr = makeMesh(`synth_rear_xlr_${p + 1}`, xlrGeo, matHardware);
    xlr.rotation.x = -Math.PI * 0.5;
    xlr.position.set((p - 2) * 0.085 * S, L.consoleBotY + L.consoleH * 0.52, -L.deskD * 0.5 - 0.012 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const rearGlowBar = makeMesh(
    'synth_rear_stage_strip',
    makeRoundedBox(L.deskW * 0.78, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5),
    matGlow, false
  );
  rearGlowBar.position.set(0, L.deckY + 0.024 * S, -L.deskD * 0.5 - 0.006 * S);
  animGroup.add(rearGlowBar);

  const cableTray = markNamedPart(makeMesh(
    'synth_rear_cable_tray',
    makeRecessedPanel(L.deskW * 0.54, 0.072 * S, 0.11 * S, 0.014 * S, 0.056 * S, 0.006 * S, { upAxis: '+y' }),
    matFrame
  ));
  cableTray.position.set(0, L.consoleBotY - 0.052 * S, -L.deskD * 0.34);
  animGroup.add(cableTray);

  // ---- 3. Sliding Front Patch-Cable Drawer (prismatic_slide) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_patch_pivot', animGroup, [0, L.consoleBotY - L.drawerH * 0.5 - 0.006 * S, L.deskD * 0.5 - 0.05 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'synth_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
    matFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'synth_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, smoothVal)),
    matBody
  );
  drawerFace.position.set(0, 0, 0.010 * S);
  const drawerPull = makeMesh(
    'synth_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
    matHardware
  );
  drawerPull.position.set(0, 0, 0.028 * S);

  const coiledCableGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 16);
  const coiledCable = makeMesh('synth_drawer_cable_coil', coiledCableGeo, matCableA);
  coiledCable.rotation.x = Math.PI * 0.5;
  coiledCable.position.set(-0.09 * S, -0.014 * S, -L.drawerD * 0.44);
  drawerOff.add(drawerBox, drawerFace, drawerPull, coiledCable);
  coiledCableGeo.dispose();

  // ---- 4. Articulated Upper Hydraulic Modular Synth Rack & Stage Monitors ----
  let lidOffset = null;
  if (hasModularRack) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 0] },
      defaultOpenRatio: openAmount
    }));
    lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.68, 0, 0] });

    const rackChassis = markNamedPart(makeMesh(
      'synth_modular_rack',
      makeRecessedPanel(L.rackW, L.rackH, L.rackD, 0.034 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' }),
      matBody
    ));
    rackChassis.position.set(0, L.rackH * 0.5 + 0.03 * S, 0.02 * S);
    lidOffset.add(rackChassis);

    const matPatchDecal = makeCanvasDecal('mat_synth_patchbay_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('VCO-1     VCO-2     FILTER     LFO     PATCH', 26, 38, w - 52);
      for (let col = 0; col < 5; col++) {
        const cx = 62 + col * 96;
        ctx2d.strokeStyle = '#384456';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath(); ctx2d.moveTo(cx + 48, 48); ctx2d.lineTo(cx + 48, h - 22); ctx2d.stroke();
        for (let row = 0; row < 3; row++) {
          const cy = 84 + row * 56;
          ctx2d.strokeStyle = col === 4 ? '#00E5FF' : '#C8D4E0';
          ctx2d.lineWidth = 4;
          ctx2d.beginPath(); ctx2d.arc(cx, cy, 16, 0, Math.PI * 2); ctx2d.stroke();
          ctx2d.fillStyle = row === 2 ? '#FF9E2C' : '#263040';
          ctx2d.beginPath(); ctx2d.arc(cx, cy, 7, 0, Math.PI * 2); ctx2d.fill();
        }
      }
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12, transparent: false });

    mountSurfaceDecal('synth_patchbay_face', rackChassis, matPatchDecal, [L.rackW - 0.08 * S, L.rackH - 0.08 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: lidOffset
    });

    // 3D Modular Knobs, Linear Faders & Sweeping Patch Cables
    for (let r = 0; r < 6; r++) {
      const rx = -L.rackW * 0.36 + (r / 5) * L.rackW * 0.72;
      const rk = makeMesh(`synth_rack_knob_${r + 1}`, knobGeo, r % 2 === 0 ? matHardware : matChrome);
      rk.rotation.x = Math.PI * 0.5;
      rk.position.set(rx, L.rackH * 0.74 + 0.03 * S, 0.02 * S + L.rackD * 0.5 - 0.026 * S);
      lidOffset.add(rk);
    }

    const faderTrackGeo = makeRoundedBox(0.014 * S, 0.11 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const faderCapGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
      const fx = -L.rackW * 0.28 + f * 0.09 * S;
      const tr = makeMesh(`synth_fader_track_${f + 1}`, faderTrackGeo, matKeyBlack);
      tr.position.set(fx, L.rackH * 0.34 + 0.03 * S, 0.02 * S + L.rackD * 0.5 - 0.024 * S);
      const cap = makeMesh(`synth_fader_cap_${f + 1}`, faderCapGeo, matHardware);
      cap.position.set(fx, L.rackH * (0.28 + (f % 3) * 0.06) + 0.03 * S, 0.02 * S + L.rackD * 0.5 - 0.010 * S);
      lidOffset.add(tr, cap);
    }
    faderTrackGeo.dispose(); faderCapGeo.dispose();

    const patchZ = 0.02 * S + L.rackD * 0.5 - 0.016 * S;
    const cordAGeo = makeTaperedTube([
      [L.rackW * 0.14, L.rackH * 0.44 + 0.03 * S, patchZ],
      [L.rackW * 0.22, L.rackH * 0.26 + 0.03 * S, patchZ + 0.075 * S],
      [L.rackW * 0.34, L.rackH * 0.38 + 0.03 * S, patchZ]
    ], 0.008 * S, 12, 6);
    const cordBGeo = makeTaperedTube([
      [L.rackW * 0.20, L.rackH * 0.56 + 0.03 * S, patchZ],
      [L.rackW * 0.28, L.rackH * 0.34 + 0.03 * S, patchZ + 0.095 * S],
      [L.rackW * 0.36, L.rackH * 0.24 + 0.03 * S, patchZ]
    ], 0.008 * S, 12, 6);
    lidOffset.add(makeMesh('synth_patch_cord_a', cordAGeo, matCableA));
    lidOffset.add(makeMesh('synth_patch_cord_b', cordBGeo, matCableB));
    cordAGeo.dispose(); cordBGeo.dispose();

    // Rear -Z Audience Nameplate Plaque on Upper Rack
    const plaqueFrame = markNamedPart(makeMesh(
      'synth_rear_nameplate',
      bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.54, 0.12 * S, 0.020 * S, 0.006 * S, 2, smoothVal)),
      matHardware
    ));
    mountOnBounds(plaqueFrame, rackChassis, '-z', 0.004 * S, [0, 0.02 * S, 0], lidOffset);

    const matBrandDecal = makeCanvasDecal('mat_synth_brand_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C212A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OPENPOLY GRAND // MK-IV', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.25, transparent: false });
    mountSurfaceDecal('synth_rear_nameplate_text', plaqueFrame, matBrandDecal, [L.rackW * 0.50, 0.096 * S], {
      face: '-z', surfaceOffset: 0.004 * S, parent: lidOffset
    });

    // Twin Coupled Hydraulic Tilt Actuators (buildTelescopingPiston -> look_at_pair)
    const rackCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rackH + 0.02 * S, L.rackD + 0.02 * S, 0.010 * S, 2, smoothVal));
    const wooferGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.058 * S, 0.018 * S], [0.024 * S, 0.006 * S], [0, 0.012 * S]], 12);
    const tweeterGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rCheek = makeMesh(`synth_rack_cheek_${tag}`, rackCheekGeo, matWood);
      rCheek.position.set(sgn * (L.rackW * 0.5 + 0.012 * S), L.rackH * 0.5 + 0.03 * S, 0.02 * S);
      lidOffset.add(rCheek);

      const px = sgn * (L.rackW * 0.44);
      buildTelescopingPiston(
        `rack_hyd_piston_${tag}`,
        animGroup, [px, L.deckY + 0.02 * S, -L.deskD * 0.46],
        lidOffset, [px, L.rackH * 0.72 + 0.03 * S, -L.rackD * 0.46],
        [0.024 * S, 0.014 * S],
        { cylinder: matHardware, rod: matChrome },
        { embed: 0.016 * S, maxStrokeRatio: 1.85 }
      );

      // Articulated Stage Monitor Wings flanking Upper Rack
      const mx = sgn * (L.rackW * 0.5 + L.monW * 0.5 + 0.048 * S);
      const my = L.rackH * 0.54 + 0.03 * S;
      makeStrutBetween(
        `synth_monitor_yoke_${tag}`,
        [sgn * (L.rackW * 0.5 + 0.01 * S), my, 0.02 * S],
        [mx - sgn * L.monW * 0.35, my, 0.03 * S],
        0.020 * S, matHardware, { parent: lidOffset, embed: 0.020 * S }
      );

      const monBox = markNamedPart(makeMesh(
        `synth_stage_monitor_${tag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, L.monD, 0.018 * S, 2, smoothVal, 0.92)),
        matFrame
      ));
      monBox.position.set(mx, my, 0.04 * S);
      monBox.rotation.y = -sgn * 0.18;
      lidOffset.add(monBox);

      const woofer = makeMesh(`synth_woofer_${tag}`, wooferGeo, matRubber);
      woofer.rotation.x = Math.PI * 0.5;
      woofer.position.set(0, -0.042 * S, L.monD * 0.5 - 0.004 * S);
      const tweeter = makeMesh(`synth_tweeter_${tag}`, tweeterGeo, matHardware);
      tweeter.position.set(0, 0.072 * S, L.monD * 0.5 + 0.002 * S);
      const led = makeMesh(`synth_monitor_led_${tag}`, new THREE.SphereGeometry(0.009 * S, 6, 6), matGlow, false);
      led.position.set(sgn * 0.055 * S, 0.105 * S, L.monD * 0.5 + 0.002 * S);
      monBox.add(woofer, tweeter, led);
    }
    rackCheekGeo.dispose(); wooferGeo.dispose(); tweeterGeo.dispose();
  }
  knobGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.deckY + 0.02 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.014 * S, -L.drawerD * 0.44], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket(
    'top_stack',
    hasModularRack && lidOffset ? lidOffset : animGroup,
    hasModularRack ? [0, L.rackH + 0.03 * S, 0.02 * S] : [0, L.deckY + upperDeckH, -L.deskD * 0.25],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'monitor_slot',
    hasModularRack && lidOffset ? lidOffset : animGroup,
    hasModularRack ? [L.rackW * 0.5 + L.monW * 0.5 + 0.048 * S, L.rackH * 0.54 + L.monH * 0.5 + 0.03 * S, 0.04 * S] : [L.deskW * 0.42, L.deckY + upperDeckH, -L.deskD * 0.25],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_synth_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasModularRack && lidOffset) {
    addAutoCollider(lidOffset, {
      name: 'col_synth_modular_rack',
      type: 'box',
      parentNode: lidOffset,
      layer: 'mechanism'
    });
  }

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