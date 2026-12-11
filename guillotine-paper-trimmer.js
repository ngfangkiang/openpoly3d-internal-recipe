// Asset: guillotine_paper_trimmer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'guillotine_paper_trimmer',
  name: 'Guillotine Paper Trimmer',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'hinge_mechanism', 'cutting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'paper', 'trimmer', 'guillotine', 'stationery', 'studio', 'office', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Main cutting deck surface for placing paper sheets, cardstock, or small studio props',
    slot_1: 'Left rear deck corner for holding stationery, clips, or trimmed cardstock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_oak',
      options: ['classic_oak', 'studio_slate', 'industrial_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasSafetyGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Classic Oak Studio Trimmer',
      values: { colorway: 'classic_oak', accentColor: '', deckWidth: 0.48, hasSafetyGuard: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Locked Slate Cutter',
      values: { colorway: 'studio_slate', accentColor: '', deckWidth: 0.36, hasSafetyGuard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Print-Shop Guillotine',
      values: { colorway: 'industrial_sage', accentColor: '', deckWidth: 0.62, hasSafetyGuard: true, openAmount: 0.60, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Laser-Guided Night Trimmer',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', deckWidth: 0.50, hasSafetyGuard: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Vintage Oak Cutter',
      values: { colorway: 'classic_oak', accentColor: '#FF9E2C', deckWidth: 0.56, hasSafetyGuard: false, openAmount: 0.80, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'self_healing_cutting_mat',
    'heavy_duty_hole_punch',
    'wooden_paper_tray',
    'brass_craft_scissors'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_oak', 'studio_slate', 'industrial_sage'], 'classic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.36, 0.62, 0.48);
  const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasSafetyGuard, openAmount, nightMode, scale: scaleVal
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
    classic_oak: {
      deck: '#B88450', deckRough: 0.74, gridBg: '#C69560', gridInk: '#3A2818',
      iron: '#3A414A', steel: '#C2CDD8', brass: '#D4A24C',
      handle: '#C93B4B', rubber: '#2C3138', paper: '#F7F2E7', led: '#FF9E2C'
    },
    studio_slate: {
      deck: '#434B56', deckRough: 0.56, gridBg: '#4A5360', gridInk: '#DCE6F0',
      iron: '#282E36', steel: '#CCD6E0', brass: '#9AA8B8',
      handle: '#2F6FD6', rubber: '#1F2329', paper: '#F4F7FA', led: '#00E5FF'
    },
    industrial_sage: {
      deck: '#5F7D6E', deckRough: 0.60, gridBg: '#698A79', gridInk: '#F0F5EE',
      iron: '#343A40', steel: '#BFC9D2', brass: '#D9A74A',
      handle: '#E06D2B', rubber: '#262A2E', paper: '#F6F1E3', led: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_oak;
  const ledHex = resolveHex(accentColor, pal.led);
  const handleHex = resolveHex(accentColor, pal.handle);

  const S = scaleVal;
  const deckW = deckWidth * S;
  const deckD = 0.54 * S;
  const deckH = 0.036 * S;
  const footH = 0.018 * S;
  const deckTopY = footH + deckH;
  const railW = 0.018 * S;
  const railH = 0.012 * S;
  const bladeX = deckW * 0.5 + 0.012 * S;
  const hingeZ = -deckD * 0.5 + 0.036 * S;
  const hingeY = deckTopY + 0.028 * S;
  const bladeLen = deckD - 0.014 * S;
  const rulerH = 0.022 * S;
  const rulerD = 0.034 * S;
  const rulerZ = -deckD * 0.5 + rulerD * 0.5 + 0.008 * S;
  const guardX = deckW * 0.5 - 0.028 * S;
  const guideX = -deckW * 0.14;
  const rFoot = 0.024 * S;
  const rPivot = 0.014 * S;
  const rSpring = 0.018 * S;
  const rRivet = 0.0065 * S;
  const rKnob = 0.016 * S;
  const rHandle = 0.022 * S;
  const L = strictLayout({
    S, deckW, deckD, deckH, footH, deckTopY, railW, railH,
    bladeX, hingeZ, hingeY, bladeLen, rulerH, rulerD, rulerZ,
    guardX, guideX, rFoot, rPivot, rSpring, rRivet, rKnob, rHandle
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matDeck = makeMat('mat_trimmer_deck', colorway === 'classic_oak' ? 'wood_natural' : 'primary_surface', {
    color: pal.deck, roughness: pal.deckRough, metalness: colorway === 'classic_oak' ? 0.02 : 0.12
  });
  const matIron = makeMat('mat_trimmer_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_trimmer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trimmer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHandle = makeMat('mat_trimmer_handle', 'cloth_accent', {
    color: handleHex, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_trimmer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_trimmer_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGuard = makeMat('mat_trimmer_guard', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_trimmer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
    const lHex = rHex(applied.accentColor, p.led);
    const hHex = rHex(applied.accentColor, p.handle);
    if (matByName.mat_trimmer_deck) {
      matByName.mat_trimmer_deck.color.set(p.deck);
      matByName.mat_trimmer_deck.roughness = p.deckRough;
    }
    if (matByName.mat_trimmer_iron) matByName.mat_trimmer_iron.color.set(p.iron);
    if (matByName.mat_trimmer_steel) matByName.mat_trimmer_steel.color.set(p.steel);
    if (matByName.mat_trimmer_brass) matByName.mat_trimmer_brass.color.set(p.brass);
    if (matByName.mat_trimmer_handle) matByName.mat_trimmer_handle.color.set(hHex);
    if (matByName.mat_trimmer_rubber) matByName.mat_trimmer_rubber.color.set(p.rubber);
    if (matByName.mat_trimmer_paper) matByName.mat_trimmer_paper.color.set(p.paper);
    if (matByName.mat_trimmer_led) {
      matByName.mat_trimmer_led.color.set(lHex);
      setDayEmissive(matByName.mat_trimmer_led, lHex, 0.18);
      setNightEmissive(matByName.mat_trimmer_led, lHex, 1.45);
    }
  });

  // --- Primary Baseboard Deck & Feet ---
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.009 * S, 2, smoothVal));
  const deckMesh = markNamedPart(makeMesh('trimmer_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.84, L.footH], [0, L.footH]
  ], 14);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.94, 0.005 * S], [0, 0.005 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.deckW * 0.5 - 0.044 * S);
      const fz = sz * (L.deckD * 0.5 - 0.044 * S);
      const foot = makeMesh(`trimmer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const collar = makeMesh(`trimmer_foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCollarGeo, matBrass);
      collar.position.set(fx, L.footH - 0.002 * S, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // --- Cutting Bed Steel Rail & Optical Cut-Line LED Strip ---
  const bedRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.deckD - 0.012 * S, 0.003 * S, 1, 3.0));
  const bedRail = markNamedPart(makeMesh('trimmer_bed_rail', bedRailGeo, matSteel));
  bedRail.position.set(L.deckW * 0.5 - L.railW * 0.5 + 0.005 * S, L.deckTopY - L.railH * 0.35, 0);
  animGroup.add(bedRail);
  bedRailGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.004 * S, 0.003 * S, L.deckD - 0.095 * S, 0.001 * S, 1, 2.8);
  const ledStrip = markNamedPart(makeMesh('trimmer_cutline_led', ledStripGeo, matLed, false));
  ledStrip.position.set(L.deckW * 0.5 - L.railW - 0.002 * S, L.deckTopY + 0.0015 * S, 0.014 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // --- Top Alignment Ruler Fence (-Z Rear Edge) ---
  const rulerW = L.deckW - 0.056 * S;
  const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(rulerW, L.rulerH, L.rulerD, 0.004 * S, 2, 2.6));
  const rulerMesh = markNamedPart(makeMesh('trimmer_ruler_fence', rulerGeo, matSteel));
  rulerMesh.position.set(-0.020 * S, L.deckTopY + L.rulerH * 0.5 - 0.003 * S, L.rulerZ);
  animGroup.add(rulerMesh);
  rulerGeo.dispose();

  const rulerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.rulerH + 0.004 * S, L.rulerD + 0.004 * S, 0.003 * S, 1, 2.8));
  for (const [ci, cx] of [[-1, -0.020 * S - rulerW * 0.5], [1, -0.020 * S + rulerW * 0.5]]) {
    const cap = makeMesh(`trimmer_ruler_cap_${ci < 0 ? 'r' : 'l'}`, rulerCapGeo, matIron);
    cap.position.set(cx, L.deckTopY + L.rulerH * 0.5 - 0.003 * S, L.rulerZ);
    animGroup.add(cap);
  }
  rulerCapGeo.dispose();

  // --- Measurement Grid, Ruler Scale & Rear Serial Plaque Decals ---
  const matGridDecal = makeCanvasDecal('mat_trimmer_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.gridBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.gridInk;
    ctx2d.globalAlpha = 0.28;
    ctx2d.lineWidth = 2;
    const step = 32;
    for (let x = step; x < w; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 16); ctx2d.lineTo(x, h - 16); ctx2d.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx2d.beginPath(); ctx2d.moveTo(16, y); ctx2d.lineTo(w - 16, y); ctx2d.stroke();
    }
    ctx2d.globalAlpha = 0.78;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeRect(128, 16, w - 144, h - 144);
    ctx2d.strokeRect(224, 16, w - 240, h - 224);
    ctx2d.fillStyle = pal.gridInk;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('A4 210x297', 140, h - 154, 150);
    ctx2d.fillText('A5', 236, h - 234, 60);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('STUDIO PRECISION GRID', 28, h - 32, 260);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w - 26, 20, 8, h - 40);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CUT', w - 72, 48, 42);
  }, { width: 512, height: 512, roughness: pal.deckRough - 0.04, metalness: 0.02 });
  mountSurfaceDecal('trimmer_grid_decal', deckMesh, matGridDecal, [L.deckW - 0.056 * S, L.deckD - 0.072 * S], {
    face: '+y',
    offsetUV: [-0.014 * S, -0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRulerDecal = makeCanvasDecal('mat_trimmer_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#242A32';
    ctx2d.strokeStyle = '#242A32';
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= 30; i++) {
      const x = 18 + (i / 30) * (w - 36);
      const tickH = i % 5 === 0 ? h * 0.48 : h * 0.26;
      ctx2d.beginPath(); ctx2d.moveTo(x, h); ctx2d.lineTo(x, h - tickH); ctx2d.stroke();
      if (i % 5 === 0) {
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText(String(30 - i), x - 10, 24, 28);
      }
    }
  }, { width: 512, height: 64, roughness: 0.28, metalness: 0.25 });
  mountSurfaceDecal('trimmer_ruler_decal', rulerMesh, matRulerDecal, [rulerW - 0.024 * S, L.rulerD - 0.008 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlaque = makeCanvasDecal('mat_trimmer_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('OP3D PRO-CUT 12', 16, 30, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('HARDENED STEEL · 15 SHEETS', 16, 50, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('trimmer_rear_plaque', deckMesh, matRearPlaque, [0.14 * S, 0.024 * S], {
    face: '-z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Rear Cast-Iron Hinge Yoke, Tension Spring & Laser Emitter ---
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.068 * S, 0.006 * S, 2, 2.5));
  const yokeBase = markNamedPart(makeMesh('trimmer_hinge_yoke', yokeBaseGeo, matIron));
  yokeBase.position.set(L.deckW * 0.5 - 0.012 * S, L.deckTopY + 0.014 * S, L.hingeZ);
  animGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, -0.018 * S], [0.028 * S, -0.018 * S],
    [0.020 * S, 0.024 * S], [-0.018 * S, 0.024 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const [sideTag, dx] of [['in', -0.010 * S], ['out', 0.014 * S]]) {
    const cheek = makeMesh(`trimmer_hinge_cheek_${sideTag}`, cheekGeo, matIron);
    cheek.position.set(L.bladeX + dx, L.hingeY, L.hingeZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rPivot * 0.85, -0.022 * S], [L.rPivot * 0.85, 0.016 * S],
    [L.rPivot, 0.016 * S], [L.rPivot, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const pivotBolt = markNamedPart(makeMesh('trimmer_pivot_bolt', boltGeo, matBrass));
  pivotBolt.rotation.z = -Math.PI * 0.5;
  pivotBolt.position.set(L.bladeX, L.hingeY, L.hingeZ);
  animGroup.add(pivotBolt);
  boltGeo.dispose();

  const springGeo = makeLatheProfile([
    [0, 0], [L.rSpring, 0], [L.rSpring, 0.032 * S], [L.rSpring * 0.82, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const springDrum = makeMesh('trimmer_tension_spring', springGeo, matSteel);
  springDrum.rotation.x = Math.PI * 0.5;
  springDrum.position.set(L.deckW * 0.5 - 0.014 * S, L.deckTopY + 0.022 * S, L.hingeZ - 0.044 * S);
  animGroup.add(springDrum);
  springGeo.dispose();

  const calKnobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.012 * S], [L.rKnob * 0.72, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const calKnob = makeMesh('trimmer_tension_knob', calKnobGeo, matBrass);
  calKnob.rotation.x = -Math.PI * 0.5;
  calKnob.position.set(L.deckW * 0.5 - 0.014 * S, L.deckTopY + 0.022 * S, L.hingeZ - 0.042 * S);
  animGroup.add(calKnob);
  calKnobGeo.dispose();

  const laserPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.032 * S, 0.004 * S, 1, 2.8));
  const laserPod = markNamedPart(makeMesh('trimmer_laser_pod', laserPodGeo, matIron));
  laserPod.position.set(L.deckW * 0.5 - 0.032 * S, L.deckTopY + 0.030 * S, L.hingeZ + 0.008 * S);
  animGroup.add(laserPod);
  laserPodGeo.dispose();

  const laserLens = makeMesh('trimmer_laser_lens', new THREE.SphereGeometry(0.006 * S, 10, 8), matLed, false);
  laserLens.position.set(L.deckW * 0.5 - 0.032 * S, L.deckTopY + 0.030 * S, L.hingeZ + 0.024 * S);
  animGroup.add(laserLens);

  // --- Front Safety Lock Latch (+X, +Z Corner) ---
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, 0.026 * S, 0.004 * S, 1, 2.8));
  const latchBase = markNamedPart(makeMesh('trimmer_latch_base', latchBaseGeo, matIron));
  latchBase.position.set(L.deckW * 0.5 + 0.004 * S, L.deckTopY - 0.010 * S, L.deckD * 0.5 - 0.030 * S);
  animGroup.add(latchBase);
  latchBaseGeo.dispose();

  const latchHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.034 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const latchHook = makeMesh('trimmer_latch_hook', latchHookGeo, matBrass);
  latchHook.position.set(L.deckW * 0.5 + 0.014 * S, L.deckTopY + 0.002 * S, L.deckD * 0.5 - 0.030 * S);
  latchHook.rotation.z = openAmount > 0.05 ? -0.35 : 0.05;
  animGroup.add(latchHook);
  latchHookGeo.dispose();

  // --- Sliding Magnetic Paper Guide Fence (Prismatic Slide) ---
  const guideTrackGeo = makeRoundedBox(rulerW - 0.04 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.8);
  const guideTrack = makeMesh('trimmer_guide_track', guideTrackGeo, matIron);
  guideTrack.position.set(-0.020 * S, L.deckTopY + 0.002 * S, L.rulerZ + L.rulerD * 0.5 + 0.006 * S);
  animGroup.add(guideTrack);
  guideTrackGeo.dispose();

  const guidePivot = markNamedPart(mountPivotAtLocal('guide_pivot', animGroup, [L.guideX, L.deckTopY, 0.020 * S], {
    role: 'paper_guide_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.deckW * 0.30, L.deckW * 0.24] },
    defaultOpenRatio: 0.0
  }));
  const guideOffset = makeOffsetGroup(guidePivot, 'guide_slide_offset', { pos: [0, 0, 0] });

  const guideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, L.deckD - 0.11 * S, 0.003 * S, 1, 2.8));
  const guideBar = makeMesh('trimmer_guide_bar', guideBarGeo, matIron);
  guideBar.position.set(0, 0.008 * S, 0.010 * S);
  guideOffset.add(guideBar);
  guideBarGeo.dispose();

  const guideClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.042 * S, 0.005 * S, 1, 2.6));
  const guideClamp = makeMesh('trimmer_guide_clamp', guideClampGeo, matIron);
  guideClamp.position.set(0, 0.014 * S, -L.deckD * 0.5 + 0.048 * S);
  guideOffset.add(guideClamp);
  guideClampGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, 0.014 * S],
    [L.rKnob * 0.85, 0.015 * S], [L.rKnob * 0.85, 0.025 * S], [0, 0.026 * S]
  ], 12);
  const guideKnob = makeMesh('trimmer_guide_thumbscrew', thumbGeo, matBrass);
  guideKnob.position.set(0, 0.024 * S, -L.deckD * 0.5 + 0.048 * S);
  guideOffset.add(guideKnob);
  thumbGeo.dispose();

  // --- Aligned Paper Stack & Trimmed Offcut ---
  const paperW = Math.min(L.deckW * 0.44, (L.guardX - L.guideX) - 0.022 * S);
  const paperD = L.deckD * 0.62;
  const paperCenterX = (L.guideX + 0.012 * S) + paperW * 0.5;
  const paperStackGeo = makeRoundedBox(paperW, 0.008 * S, paperD, 0.002 * S, 1, 3.0);
  const paperStack = markNamedPart(makeMesh('trimmer_paper_stack', paperStackGeo, matPaper));
  paperStack.position.set(paperCenterX, L.deckTopY + 0.004 * S, 0.016 * S);
  animGroup.add(paperStack);
  paperStackGeo.dispose();

  const topSheetGeo = makeRoundedBox(paperW * 0.98, 0.0025 * S, paperD * 0.98, 0.001 * S, 1, 3.0);
  const topSheet = makeMesh('trimmer_paper_top_sheet', topSheetGeo, matPaper);
  topSheet.position.set(paperCenterX + 0.004 * S, L.deckTopY + 0.0095 * S, 0.020 * S);
  topSheet.rotation.y = 0.028;
  animGroup.add(topSheet);
  topSheetGeo.dispose();

  // --- Optional Clear Acrylic Safety Finger Guard ---
  if (hasSafetyGuard) {
    const guardLen = L.deckD - 0.12 * S;
    const guardGeo = makeRoundedBox(0.010 * S, 0.044 * S, guardLen, 0.003 * S, 1, 2.8);
    const guardMesh = markNamedPart(makeMesh('trimmer_safety_guard', guardGeo, matGuard, false));
    guardMesh.position.set(L.guardX, L.deckTopY + 0.028 * S, 0.018 * S);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.8));
    const screwGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [si, sz] of [['rear', -guardLen * 0.5 + 0.024 * S], ['front', guardLen * 0.5 + 0.012 * S]]) {
      const st = makeMesh(`trimmer_guard_stanchion_${si}`, stanchionGeo, matIron);
      st.position.set(L.guardX - 0.004 * S, L.deckTopY + 0.016 * S, sz);
      animGroup.add(st);
      const sc = makeMesh(`trimmer_guard_screw_${si}`, screwGeo, matBrass);
      sc.position.set(L.guardX + 0.005 * S, L.deckTopY + 0.024 * S, sz);
      animGroup.add(sc);
    }
    stanchionGeo.dispose();
    screwGeo.dispose();
  }

  // --- Articulated Guillotine Blade Arm (Zeroed Rest Pose + Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bladeX, L.hingeY, L.hingeZ], {
    role: 'blade_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, -0.014 * S],
    [0.018 * S, -0.026 * S],
    [L.bladeLen * 0.52, -0.030 * S],
    [L.bladeLen * 0.94, -0.022 * S],
    [L.bladeLen + 0.024 * S, -0.004 * S],
    [L.bladeLen + 0.024 * S, 0.014 * S],
    [L.bladeLen * 0.55, 0.020 * S],
    [0.018 * S, 0.022 * S],
    [-0.022 * S, 0.014 * S]
  ], 0.008 * S, 0.0022 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const bladeMesh = markNamedPart(makeMesh('trimmer_blade', bladeGeo, matSteel));
  bladeMesh.position.set(0, 0, 0);
  lidOffset.add(bladeMesh);
  bladeGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.bladeLen + 0.020 * S, 0.003 * S, 1, 2.8));
  const spineMesh = markNamedPart(makeMesh('trimmer_blade_spine', spineGeo, matIron));
  spineMesh.position.set(0.002 * S, 0.022 * S, L.bladeLen * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 4; i++) {
    const rz = (0.14 + i * 0.24) * L.bladeLen;
    const rv = makeMesh(`trimmer_blade_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(0.008 * S, 0.012 * S, rz);
    lidOffset.add(rv);
  }
  rivetGeo.dispose();

  // --- Contoured Ergonomic Handle ---
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.020 * S, 0.006 * S, 2, 2.4));
  const bolster = makeMesh('trimmer_handle_bolster', bolsterGeo, matRubber);
  bolster.position.set(0.002 * S, 0.008 * S, L.bladeLen + 0.028 * S);
  lidOffset.add(bolster);
  bolsterGeo.dispose();

  const handleLen = 0.125 * S;
  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.68, 0],
    [L.rHandle * 0.86, handleLen * 0.18],
    [L.rHandle * 1.06, handleLen * 0.48],
    [L.rHandle * 0.96, handleLen * 0.78],
    [L.rHandle * 0.74, handleLen * 0.94],
    [0, handleLen]
  ], 16);
  const handleMesh = markNamedPart(makeMesh('trimmer_handle', handleGeo, matHandle));
  handleMesh.rotation.x = Math.PI * 0.5;
  handleMesh.position.set(0.002 * S, 0.008 * S, L.bladeLen + 0.036 * S);
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [L.rHandle * 0.76, 0], [L.rHandle * 0.62, 0.010 * S], [0, 0.012 * S]
  ], 14);
  const endCap = makeMesh('trimmer_handle_cap', endCapGeo, matBrass);
  endCap.rotation.x = Math.PI * 0.5;
  endCap.position.set(0.002 * S, 0.008 * S, L.bladeLen + 0.034 * S + handleLen);
  lidOffset.add(endCap);
  endCapGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [-0.04 * S, L.deckTopY + 0.010 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.deckW * 0.34, L.deckTopY, -L.deckD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(deckMesh, {
    name: 'col_trimmer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bladeMesh, handleMesh], {
    name: 'col_trimmer_blade',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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