// Asset: vintage_slot_lever | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized vintage Art Deco casino slot lever pedestal with articulated pull arm, tension gauge, coin tray & jackpot lamp.

export const meta = {
  id: 'vintage_slot_lever',
  name: 'Vintage Slot Lever',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['retro', 'vintage', 'slot', 'lever', 'casino', 'arcade', 'trigger', 'prop', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    lever_grip: 'Center of the vintage Bakelite pull ball on the articulated lever arm',
    top_stack: 'Top crown center of the mechanism housing for small props or status VFX',
    slot_1: 'Front coin-return tray pocket for token pickups or small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vegas_crimson',
      options: ['vegas_crimson', 'emerald_saloon', 'brass_steampunk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasJackpotLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoinTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Vegas Crimson Bandit',
      values: { colorway: 'vegas_crimson', accentColor: '', leverHeight: 0.78, hasJackpotLamp: true, hasCoinTray: true, pullAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Table Switch',
      values: { colorway: 'emerald_saloon', accentColor: '', leverHeight: 0.62, hasJackpotLamp: false, hasCoinTray: false, pullAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Steampunk Lever',
      values: { colorway: 'brass_steampunk', accentColor: '', leverHeight: 0.98, hasJackpotLamp: true, hasCoinTray: true, pullAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Jackpot Night Pull',
      values: { colorway: 'vegas_crimson', accentColor: '#FF9E2C', leverHeight: 0.82, hasJackpotLamp: true, hasCoinTray: true, pullAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Emerald Saloon Console',
      values: { colorway: 'emerald_saloon', accentColor: '#00E5FF', leverHeight: 0.74, hasJackpotLamp: false, hasCoinTray: true, pullAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_slot_machine',
    'casino_token_stack',
    'retro_neon_jackpot_sign',
    'brass_coin_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vegas_crimson', 'emerald_saloon', 'brass_steampunk'], 'vegas_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverHeight = clamp(options.leverHeight, 0.62, 0.98, 0.78);
  const hasJackpotLamp = options.hasJackpotLamp !== undefined ? Boolean(options.hasJackpotLamp) : true;
  const hasCoinTray = options.hasCoinTray !== undefined ? Boolean(options.hasCoinTray) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, leverHeight, hasJackpotLamp, hasCoinTray, pullAmount, nightMode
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
    vegas_crimson:   { wood: '#7A4626', iron: '#343B46', brass: '#D4A24C', chrome: '#C6D1DC', knob: '#C93242', rubber: '#262A30', glow: '#FF9E2C', glass: '#AEE3FA' },
    emerald_saloon:  { wood: '#5E3B22', iron: '#263834', brass: '#D8AD54', chrome: '#BDC8D2', knob: '#2F8F5B', rubber: '#222826', glow: '#00E5FF', glass: '#B8F0E8' },
    brass_steampunk: { wood: '#663B1E', iron: '#3B332E', brass: '#C98F3B', chrome: '#B8B0A4', knob: '#B5472A', rubber: '#2B2522', glow: '#FFB833', glass: '#FCE2B2' }
  };
  const pal = PALETTES[colorway] || PALETTES.vegas_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = leverHeight / 0.78;
  const footH = 0.028 * S;
  const plateH = 0.032 * S;
  const pedW = 0.34 * S;
  const pedH = 0.28 * S;
  const pedD = 0.32 * S;
  const pedCenterY = footH + plateH + pedH * 0.5;
  const pedTopY = footH + plateH + pedH;
  const drumW = 0.28 * S;
  const drumH = 0.24 * S;
  const drumD = 0.25 * S;
  const drumCenterY = pedTopY + drumH * 0.5 - 0.012 * S;
  const drumTopY = drumCenterY + drumH * 0.5;
  const hubX = drumW * 0.5 + 0.048 * S;
  const hubY = drumCenterY + 0.01 * S;
  const hubZ = 0.01 * S;
  const rHub = 0.056 * S;
  const armReachX = 0.068 * S;
  const armLenY = 0.36 * S;
  const rArm = 0.016 * S;
  const rKnob = 0.052 * S;
  const rGauge = 0.068 * S;
  const rDome = 0.066 * S;
  const domeBaseY = drumTopY + 0.028 * S;
  const topSocketY = hasJackpotLamp ? (domeBaseY + 0.145 * S) : (drumTopY + 0.024 * S);
  const trayY = footH + plateH + 0.068 * S;
  const trayZ = pedD * 0.5 + 0.042 * S;

  const L = strictLayout({
    S, footH, plateH, pedW, pedH, pedD, pedCenterY, pedTopY,
    drumW, drumH, drumD, drumCenterY, drumTopY,
    hubX, hubY, hubZ, rHub, armReachX, armLenY, rArm, rKnob,
    rGauge, rDome, domeBaseY, topSocketY, trayY, trayZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matWood = makeMat('mat_lever_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_lever_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.74, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lever_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_lever_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKnob = makeMat('mat_lever_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.14, metalness: 0.06, clearcoat: 0.78, clearcoatRoughness: 0.10
  });
  const matRubber = makeMat('mat_lever_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lever_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_lever_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vegas_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lever_wood) matByName.mat_lever_wood.color.set(p.wood);
    if (matByName.mat_lever_iron) matByName.mat_lever_iron.color.set(p.iron);
    if (matByName.mat_lever_brass) matByName.mat_lever_brass.color.set(p.brass);
    if (matByName.mat_lever_chrome) matByName.mat_lever_chrome.color.set(p.chrome);
    if (matByName.mat_lever_knob) matByName.mat_lever_knob.color.set(p.knob);
    if (matByName.mat_lever_rubber) matByName.mat_lever_rubber.color.set(p.rubber);
    if (matByName.mat_lever_glass) matByName.mat_lever_glass.color.set(p.glass);
    if (matByName.mat_lever_emissive) {
      matByName.mat_lever_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_lever_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_lever_emissive, gHex, 1.45);
    }
  });

  const housingColliderNodes = [];

  // 1. Base Feet, Cast-Iron Plinth & Wood Pedestal
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.008 * S], [0.028 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.pedW * 0.5 - 0.036 * S), 0, sz * (L.pedD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.038 * S, L.plateH, L.pedD + 0.038 * S, 0.012 * S, 2, smooth, 0.96));
  const plateMesh = markNamedPart(makeMesh('base_plinth_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.footH + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  housingColliderNodes.push(plateMesh);
  plateGeo.dispose();

  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.018 * S, 2, smooth, 0.93);
  const pedMesh = markNamedPart(makeMesh('pedestal_body', pedGeo, matWood));
  pedMesh.position.set(0, L.pedCenterY, 0);
  animGroup.add(pedMesh);
  housingColliderNodes.push(pedMesh);
  pedGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.pedH + 0.008 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`pedestal_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
      strap.position.set(sx * (L.pedW * 0.5 - 0.012 * S), L.pedCenterY, sz * (L.pedD * 0.5 - 0.012 * S));
      animGroup.add(strap);

      for (const [ri, ry] of [L.pedCenterY - 0.088 * S, L.pedCenterY + 0.088 * S].entries()) {
        const riv = makeMesh(`pedestal_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matChrome);
        riv.position.set(sx * (L.pedW * 0.5 - 0.010 * S), ry, sz * (L.pedD * 0.5 + 0.006 * S));
        animGroup.add(riv);
      }
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Front Recessed Nameplate & Art Deco Decal
  const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.22 * S, 0.095 * S, 0.026 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }));
  const frontBay = markNamedPart(makeMesh('front_nameplate_bay', frontBayGeo, matBrass));
  frontBay.position.set(0, L.pedCenterY + 0.062 * S, L.pedD * 0.5 - 0.002 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_slot_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B252';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C93242';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PULL TO WIN', w * 0.5, h * 0.42, w - 76);
    ctx2d.fillStyle = '#E0B252';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('7 7 7  JACKPOT', w * 0.5, h * 0.72, w - 84);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22, transparent: false });
  mountSurfaceDecal('front_nameplate_decal', frontBay, matPlaqueDecal, [0.184 * S, 0.062 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Back-3/4 Inspection Hatch, Ventilation Louvers & Conduit Gland
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.19 * S, 0.16 * S, 0.022 * S, 0.016 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' }));
  const rearHatch = markNamedPart(makeMesh('rear_inspection_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.pedCenterY, -L.pedD * 0.5 + 0.002 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const [li, ly] of [-0.036 * S, 0, 0.036 * S].entries()) {
    const louver = makeMesh(`rear_louver_${li}`, louverGeo, matBrass);
    louver.position.set(0, L.pedCenterY + ly, -L.pedD * 0.5 - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.012 * S], [0.013 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(10, 8));
  const gland = makeMesh('rear_conduit_gland', glandGeo, matChrome);
  gland.rotation.x = -Math.PI * 0.5;
  gland.position.set(0.065 * S, L.footH + L.plateH + 0.042 * S, -L.pedD * 0.5 + 0.005 * S);
  animGroup.add(gland);
  glandGeo.dispose();

  // 2. Upper Mechanical Drum Housing & Art Deco Flanges
  const drumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drumW, L.drumH, L.drumD, 0.028 * S, 2, smooth, 0.94));
  const drumMesh = markNamedPart(makeMesh('drum_housing', drumGeo, matIron));
  drumMesh.position.set(0, L.drumCenterY, 0);
  animGroup.add(drumMesh);
  housingColliderNodes.push(drumMesh);
  drumGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drumW + 0.034 * S, 0.028 * S, L.drumD + 0.034 * S, 0.009 * S, 2, 2.6));
  const collarMesh = makeMesh('drum_waist_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.pedTopY + 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const flangePts = [
    [-0.088 * S, -0.095 * S], [0.088 * S, -0.095 * S],
    [0.098 * S, 0.02 * S], [0.062 * S, 0.095 * S],
    [-0.062 * S, 0.095 * S], [-0.098 * S, 0.02 * S]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.020 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const flange = makeMesh(`drum_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
    flange.position.set(sx * (L.drumW * 0.5 - 0.004 * S), L.drumCenterY, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // Left-side decorative brass inspection cap (+X opposite the lever)
  const sideCapGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.014 * S], [0.044 * S, 0.026 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(16, 10));
  const sideCap = makeMesh('drum_side_cap_l', sideCapGeo, matBrass);
  sideCap.rotation.z = -Math.PI * 0.5;
  sideCap.position.set(L.drumW * 0.5 - 0.004 * S, L.hubY, L.hubZ);
  animGroup.add(sideCap);
  sideCapGeo.dispose();

  // Front Circular Tension Gauge Bezel, Dial Decal & Glass Lens
  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.020 * S],
    [L.rGauge * 0.94, 0.026 * S], [L.rGauge * 0.90, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(20, 12));
  const gaugeBezel = markNamedPart(makeMesh('tension_gauge_bezel', bezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.drumCenterY + 0.008 * S, L.drumD * 0.5 - 0.004 * S);
  animGroup.add(gaugeBezel);
  bezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_tension_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F6ECD4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2B1E';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#C93242' : '#2E2A26';
      ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B241E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TENSION', cx, cy + r * 0.48, r * 1.2);
    const needleAng = Math.PI * 1.15;
    ctx2d.strokeStyle = '#C93242';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * r * 0.66, cy + Math.sin(needleAng) * r * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.10, clipCircle: true });
  mountSurfaceDecal('tension_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: -0.008 * S,
    strictOffset: true,
    parent: animGroup
  });

  const lensGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 0.92, 0], [L.rGauge * 0.86, 0.008 * S], [L.rGauge * 0.45, 0.015 * S], [0, 0.017 * S]
  ], lodSeg(18, 10));
  const gaugeLens = makeMesh('tension_gauge_lens', lensGeo, matGlass, false);
  gaugeLens.rotation.x = Math.PI * 0.5;
  gaugeLens.position.set(0, L.drumCenterY + 0.008 * S, L.drumD * 0.5 + 0.015 * S);
  animGroup.add(gaugeLens);
  lensGeo.dispose();

  // Flanking Front Pilot Indicator Jewels (Localized Night Emissive Accent)
  const rPilot = 0.016 * S;
  const pilotRingGeo = makeLatheProfile([
    [0, 0], [rPilot * 1.35, 0], [rPilot * 1.35, 0.012 * S], [rPilot, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  const pilotBulbGeo = new THREE.SphereGeometry(rPilot * 0.92, 12, 8);
  for (const sx of [-1, 1]) {
    const px = sx * (L.drumW * 0.35);
    const py = L.drumCenterY + 0.068 * S;
    const pRing = makeMesh(`pilot_bezel_${sx > 0 ? 'l' : 'r'}`, pilotRingGeo, matChrome);
    pRing.rotation.x = Math.PI * 0.5;
    pRing.position.set(px, py, L.drumD * 0.5 - 0.005 * S);
    animGroup.add(pRing);

    const pBulb = makeMesh(`pilot_jewel_${sx > 0 ? 'l' : 'r'}`, pilotBulbGeo, matEmissive, false);
    pBulb.position.set(px, py, L.drumD * 0.5 + 0.011 * S);
    animGroup.add(pBulb);
  }
  pilotRingGeo.dispose();
  pilotBulbGeo.dispose();

  // 3. Optional Structural Knob: Top Jackpot Lamp Crown
  if (hasJackpotLamp) {
    const crownBaseGeo = makeLatheProfile([
      [0, 0], [L.rDome * 1.24, 0], [L.rDome * 1.18, 0.022 * S], [L.rDome * 1.02, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(18, 12));
    const crownBase = markNamedPart(makeMesh('jackpot_lamp_base', crownBaseGeo, matBrass));
    crownBase.position.set(0, L.drumTopY - 0.008 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const finPts = [
      [-0.018 * S, 0], [0.026 * S, 0], [0.018 * S, 0.056 * S], [-0.008 * S, 0.072 * S], [-0.018 * S, 0.048 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`jackpot_crown_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matChrome);
      fin.position.set(sx * (L.rDome * 1.12), L.drumTopY - 0.004 * S, 0);
      if (sx < 0) fin.rotation.y = Math.PI;
      animGroup.add(fin);
    }
    finGeo.dispose();

    const filGeo = makeLatheProfile([
      [0, 0], [L.rDome * 0.44, 0], [L.rDome * 0.48, 0.042 * S], [L.rDome * 0.34, 0.082 * S], [0, 0.094 * S]
    ], lodSeg(14, 10));
    const filament = markNamedPart(makeMesh('jackpot_lamp_core', filGeo, matEmissive, false));
    filament.position.set(0, L.domeBaseY - 0.004 * S, 0);
    animGroup.add(filament);
    filGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rDome, 0], [L.rDome * 1.03, 0.046 * S], [L.rDome * 0.90, 0.096 * S],
      [L.rDome * 0.56, 0.128 * S], [0, 0.138 * S]
    ], lodSeg(20, 12));
    const lampDome = markNamedPart(makeMesh('jackpot_lamp_dome', domeGeo, matGlass, false));
    lampDome.position.set(0, L.domeBaseY - 0.004 * S, 0);
    animGroup.add(lampDome);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rDome * 1.06, 0.0065 * S, 8, lodSeg(18, 12));
    for (const [ci, cy] of [L.domeBaseY + 0.032 * S, L.domeBaseY + 0.082 * S].entries()) {
      const ring = makeMesh(`jackpot_cage_ring_${ci}`, cageRingGeo, matBrass);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(0, cy, 0);
      animGroup.add(ring);
    }
    cageRingGeo.dispose();
  }

  // 4. Optional Structural Knob: Front Coin Return Tray & Brass Tokens
  if (hasCoinTray) {
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.18 * S, 0.052 * S, 0.082 * S, 0.016 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }));
    const trayMesh = markNamedPart(makeMesh('coin_return_tray', trayGeo, matChrome));
    trayMesh.position.set(0, L.trayY, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.8));
    const chuteMesh = makeMesh('coin_return_chute', chuteGeo, matIron);
    chuteMesh.position.set(0, L.trayY + 0.034 * S, L.pedD * 0.5 + 0.004 * S);
    animGroup.add(chuteMesh);
    chuteGeo.dispose();

    const rCoin = 0.022 * S;
    const coinGeo = makeLatheProfile([
      [0, 0], [rCoin, 0], [rCoin, 0.007 * S], [0, 0.007 * S]
    ], lodSeg(14, 10));
    for (const [ti, tx, ty, tz, tilt] of [
      [1, -0.026 * S, L.trayY - 0.008 * S, L.trayZ + 0.004 * S, 0.04],
      [2, 0.024 * S, L.trayY - 0.008 * S, L.trayZ - 0.002 * S, -0.05],
      [3, 0.002 * S, L.trayY - 0.001 * S, L.trayZ + 0.006 * S, 0.09]
    ]) {
      const coin = makeMesh(`coin_token_${ti}`, coinGeo, matBrass);
      coin.position.set(tx, ty, tz);
      coin.rotation.set(tilt, ti * 0.8, tilt * 0.6);
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // 5. Right-Side (-X) Mechanical Hub Boss, Ratchet Gear & Return Spring
  const hubBossGeo = makeLatheProfile([
    [0, 0], [L.rHub * 1.18, 0], [L.rHub * 1.18, 0.018 * S],
    [L.rHub * 0.94, 0.044 * S], [L.rHub * 0.82, 0.068 * S], [0, 0.068 * S]
  ], lodSeg(18, 12));
  const hubBoss = markNamedPart(makeMesh('lever_hub_boss', hubBossGeo, matBrass));
  hubBoss.rotation.z = Math.PI * 0.5;
  hubBoss.position.set(-L.drumW * 0.5 + 0.014 * S, L.hubY, L.hubZ);
  animGroup.add(hubBoss);
  hubBossGeo.dispose();

  const ratchetPts = makeCogPoints(12, L.rHub * 1.12, L.rHub * 0.92, 0.45);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.018 * S, 0.004 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const ratchetMesh = markNamedPart(makeMesh('lever_ratchet_gear', ratchetGeo, matIron));
  ratchetMesh.position.set(-L.drumW * 0.5 - 0.020 * S, L.hubY, L.hubZ);
  animGroup.add(ratchetMesh);
  ratchetGeo.dispose();

  const springPts = [];
  const coilTurns = 4;
  const coilSegs = 28;
  for (let i = 0; i <= coilSegs; i++) {
    const t = i / coilSegs;
    const ang = t * Math.PI * 2 * coilTurns;
    const rCoil = L.rHub * 0.72;
    springPts.push([
      -L.drumW * 0.5 - 0.008 * S - t * 0.036 * S,
      L.hubY + Math.cos(ang) * rCoil,
      L.hubZ + Math.sin(ang) * rCoil
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0065 * S, lodSeg(30, 18), 6, { capEnds: true });
  const springMesh = makeMesh('lever_return_spring', springGeo, matChrome);
  animGroup.add(springMesh);
  springGeo.dispose();

  // 6. Articulated Hero Slot Lever Arm (Zeroed Rest Pose Pivot + Preview Offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.hubX, L.hubY, L.hubZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullAmount * 1.18, 0, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rHub * 0.68, -0.026 * S], [L.rHub * 0.76, -0.012 * S],
    [L.rHub * 0.76, 0.024 * S], [L.rHub * 0.56, 0.038 * S], [0, 0.042 * S]
  ], lodSeg(16, 10));
  const knuckleMesh = markNamedPart(makeMesh('lever_pivot_knuckle', knuckleGeo, matChrome));
  knuckleMesh.rotation.z = Math.PI * 0.5;
  knuckleMesh.position.set(0.004 * S, 0, 0);
  leverOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const armPts = [
    [0.006 * S, 0, 0],
    [-L.armReachX * 0.52, 0.010 * S, -0.006 * S],
    [-L.armReachX, 0.056 * S, -0.018 * S],
    [-L.armReachX * 1.04, L.armLenY * 0.52, -0.026 * S],
    [-L.armReachX * 0.94, L.armLenY * 0.86, -0.012 * S],
    [-L.armReachX * 0.90, L.armLenY, 0]
  ];
  const armRadii = [
    L.rArm * 1.25, L.rArm * 1.12, L.rArm * 1.02, L.rArm * 0.94, L.rArm * 0.90, L.rArm * 0.98
  ];
  const armGeo = makeTaperedTube(armPts, armRadii, lodSeg(24, 14), lodSeg(12, 8), { capEnds: true });
  const armMesh = markNamedPart(makeMesh('lever_chrome_arm', armGeo, matChrome));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const knobPosX = -L.armReachX * 0.90;
  const knobPosY = L.armLenY + L.rKnob * 0.82;
  const knobPosZ = 0;

  const neckCollarGeo = makeLatheProfile([
    [0, 0], [L.rArm * 1.36, 0], [L.rArm * 1.48, 0.014 * S],
    [L.rArm * 1.32, 0.032 * S], [L.rArm * 1.56, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(14, 10));
  const neckCollar = makeMesh('lever_grip_collar', neckCollarGeo, matBrass);
  neckCollar.position.set(knobPosX, L.armLenY - 0.012 * S, knobPosZ);
  leverOffset.add(neckCollar);
  neckCollarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, -L.rKnob * 0.92],
    [L.rKnob * 0.44, -L.rKnob * 0.84],
    [L.rKnob * 0.84, -L.rKnob * 0.50],
    [L.rKnob * 1.02, 0],
    [L.rKnob * 0.92, L.rKnob * 0.52],
    [L.rKnob * 0.54, L.rKnob * 0.86],
    [0, L.rKnob * 0.98]
  ], lodSeg(20, 12));
  const knobMesh = markNamedPart(makeMesh('lever_bakelite_knob', knobGeo, matKnob));
  knobMesh.position.set(knobPosX, knobPosY, knobPosZ);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  const knobBandGeo = new THREE.TorusGeometry(L.rKnob * 1.01, 0.0065 * S, 8, lodSeg(20, 12));
  const knobBand = makeMesh('lever_knob_band', knobBandGeo, matChrome);
  knobBand.rotation.x = Math.PI * 0.5;
  knobBand.position.set(knobPosX, knobPosY, knobPosZ);
  leverOffset.add(knobBand);
  knobBandGeo.dispose();

  const capMedalGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.36, 0], [L.rKnob * 0.34, 0.008 * S], [0, 0.011 * S]
  ], lodSeg(14, 8));
  const capMedal = makeMesh('lever_knob_medallion', capMedalGeo, matBrass);
  capMedal.position.set(knobPosX, knobPosY + L.rKnob * 0.92, knobPosZ);
  leverOffset.add(capMedal);
  capMedalGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('lever_grip', leverOffset, [knobPosX, knobPosY, knobPosZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.trayY + 0.012 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(housingColliderNodes, {
    name: 'col_lever_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_lever_arm',
    type: 'capsule',
    parentNode: leverOffset,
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