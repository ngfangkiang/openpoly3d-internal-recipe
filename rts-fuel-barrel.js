// Asset: rts_fuel_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'rts_fuel_barrel',
  name: 'RTS Explosive Fuel Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_explosive', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['rts', 'fuel', 'barrel', 'explosive', 'hazard', 'industrial', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top drum head for stacking crates, ammo boxes, or secondary barrels',
    pipe_port: 'Top threaded fuel intake port for hoses, siphons, or refinery conduits',
    vfx_status: 'Center-top hazard beacon mount for volatile warning, fire, or explosion VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'tactical_olive', 'toxic_yellow', 'cryo_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.74,
      max: 1.14,
      step: 0.04
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideGaugePack: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Hazard Red Fuel Drum',
      values: { colorway: 'hazard_red', accentColor: '', barrelHeight: 0.92, hasProtectiveCage: true, hasSideGaugePack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Drum',
      values: { colorway: 'tactical_olive', accentColor: '', barrelHeight: 0.74, hasProtectiveCage: false, hasSideGaugePack: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Chemical Vat',
      values: { colorway: 'toxic_yellow', accentColor: '', barrelHeight: 1.14, hasProtectiveCage: true, hasSideGaugePack: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Volatile Cryo Core Drum',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', barrelHeight: 0.96, hasProtectiveCage: true, hasSideGaugePack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncaged Gauge Barrel',
      values: { colorway: 'hazard_red', accentColor: '#FF9E2C', barrelHeight: 0.88, hasProtectiveCage: false, hasSideGaugePack: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rts_ammo_crate',
    'rts_fuel_pallet_rack',
    'rts_sandbag_barricade',
    'rts_hazard_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'tactical_olive', 'toxic_yellow', 'cryo_cobalt'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.74, 1.14, 0.92);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasSideGaugePack = options.hasSideGaugePack !== undefined ? Boolean(options.hasSideGaugePack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasProtectiveCage, hasSideGaugePack, nightMode, scale: scaleVal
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
    hazard_red:     { body: '#C6382E', band: '#F2B830', iron: '#383F49', brass: '#D4A24C', rubber: '#282D34', glow: '#FF7A1A', stencilBg: '#1D2127', stencilFg: '#F5C438' },
    tactical_olive: { body: '#4D6143', band: '#D9A74A', iron: '#333A42', brass: '#C79A4B', rubber: '#262B30', glow: '#FFB02E', stencilBg: '#232822', stencilFg: '#E6C260' },
    toxic_yellow:   { body: '#D9A426', band: '#2B3038', iron: '#3A414C', brass: '#B8C4D0', rubber: '#22262C', glow: '#5CE63B', stencilBg: '#20242A', stencilFg: '#F5D038' },
    cryo_cobalt:    { body: '#2D60A6', band: '#D6E4F0', iron: '#353E4B', brass: '#B8C4D0', rubber: '#252B34', glow: '#00E5FF', stencilBg: '#1B283A', stencilFg: '#64E6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = barrelHeight * S;
  const baseH = 0.038 * S;
  const rBody = 0.285 * S;
  const rBelly = 0.296 * S;
  const rHoop = 0.314 * S;
  const rBand = 0.302 * S;
  const rCage = 0.352 * S;
  const topRimY = totalH;
  const topDeckY = totalH - 0.028 * S;
  const hoopLowY = baseH + (totalH - baseH) * 0.32;
  const hoopHighY = baseH + (totalH - baseH) * 0.68;
  const bandBotY = hoopLowY + 0.044 * S;
  const bandTopY = hoopHighY - 0.044 * S;
  const bandMidY = (bandBotY + bandTopY) * 0.5;
  const bungX = 0.115 * S;
  const bungZ = 0.095 * S;
  const ventX = -0.115 * S;
  const ventZ = -0.095 * S;
  const valveY = hoopHighY + (topDeckY - hoopHighY) * 0.45;
  const gaugeY = hoopHighY + (topDeckY - hoopHighY) * 0.46;
  const rGauge = 0.056 * S;
  const gaugeD = 0.036 * S;
  const rValveWheel = 0.072 * S;
  const beaconZ = -rBody * 0.62;
  const L = strictLayout({
    S, totalH, baseH, rBody, rBelly, rHoop, rBand, rCage,
    topRimY, topDeckY, hoopLowY, hoopHighY, bandBotY, bandTopY, bandMidY,
    bungX, bungZ, ventX, ventZ, valveY, gaugeY, rGauge, gaugeD, rValveWheel, beaconZ
  });

  const matBody = makeMat('mat_barrel_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.26,
    hdrMetalness: 0.46,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBand = makeMat('mat_barrel_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.50,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_barrel_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_barrel_glass', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matFuelGlow = makeMat('mat_barrel_fuel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_body) matByName.mat_barrel_body.color.set(p.body);
    if (matByName.mat_barrel_band) matByName.mat_barrel_band.color.set(p.band);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rubber) matByName.mat_barrel_rubber.color.set(p.rubber);
    if (matByName.mat_barrel_fuel_glow) {
      matByName.mat_barrel_fuel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_fuel_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrel_fuel_glow, gHex, 1.45);
    }
  });

  // 1. Primary Massing: Watertight Sculpted Industrial Fuel Drum
  const bodyProfile = [
    [0, L.baseH],
    [L.rBody * 0.94, L.baseH],
    [L.rBody + 0.012 * S, L.baseH + 0.014 * S],
    [L.rBody + 0.014 * S, L.baseH + 0.036 * S],
    [L.rBody, L.baseH + 0.052 * S],
    [L.rBelly * 0.99, L.hoopLowY - 0.038 * S],
    [L.rHoop, L.hoopLowY - 0.014 * S],
    [L.rHoop, L.hoopLowY + 0.014 * S],
    [L.rBelly, L.hoopLowY + 0.038 * S],
    [L.rBelly, L.hoopHighY - 0.038 * S],
    [L.rHoop, L.hoopHighY - 0.014 * S],
    [L.rHoop, L.hoopHighY + 0.014 * S],
    [L.rBelly * 0.99, L.hoopHighY + 0.038 * S],
    [L.rBody, L.topRimY - 0.048 * S],
    [L.rBody + 0.014 * S, L.topRimY - 0.024 * S],
    [L.rBody + 0.014 * S, L.topRimY - 0.004 * S],
    [L.rBody - 0.008 * S, L.topRimY],
    [L.rBody - 0.024 * S, L.topRimY - 0.004 * S],
    [L.rBody - 0.028 * S, L.topDeckY],
    [0, L.topDeckY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 28, null, 42);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Mid-Belly Painted Hazard Band (stepped 6mm proud of belly for zero Z-fighting)
  const bandProfile = [
    [0, L.bandBotY],
    [L.rBand - 0.004 * S, L.bandBotY],
    [L.rBand, L.bandBotY + 0.008 * S],
    [L.rBand, L.bandTopY - 0.008 * S],
    [L.rBand - 0.004 * S, L.bandTopY],
    [0, L.bandTopY]
  ];
  const bandGeo = makeLatheProfile(bandProfile, 28, null, 40);
  const bandMesh = markNamedPart(makeMesh('barrel_belly_band', bandGeo, matBand));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // 2. Grounded Base Plinth Ring & 4 Heavy Corner Bumper Feet
  const baseRingProfile = [
    [0, 0],
    [L.rBody + 0.018 * S, 0],
    [L.rBody + 0.024 * S, L.baseH * 0.35],
    [L.rBody + 0.020 * S, L.baseH + 0.010 * S],
    [L.rBody - 0.018 * S, L.baseH + 0.010 * S],
    [0, L.baseH * 0.72]
  ];
  const baseRingGeo = makeLatheProfile(baseRingProfile, 24, null, 38);
  const baseRingMesh = markNamedPart(makeMesh('barrel_base_ring', baseRingGeo, matIron));
  animGroup.add(baseRingMesh);
  baseRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH + 0.014 * S, 0.068 * S, 0.012 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`barrel_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * (L.rBody + 0.008 * S), (L.baseH + 0.014 * S) * 0.5, Math.sin(ang) * (L.rBody + 0.008 * S));
    foot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Rolling Hoop Clamping Lug Blocks (Back & Front/Side Detail)
  const clampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [hIdx, hy] of [[1, L.hoopLowY], [2, L.hoopHighY]]) {
    for (const [sIdx, ang] of [[1, Math.PI * 0.25], [2, Math.PI * 0.75], [3, -Math.PI * 0.75], [4, -Math.PI * 0.25]]) {
      const lx = Math.cos(ang) * (L.rHoop + 0.002 * S);
      const lz = Math.sin(ang) * (L.rHoop + 0.002 * S);
      const lug = makeMesh(`barrel_hoop_lug_${hIdx}_${sIdx}`, clampLugGeo, matIron);
      lug.position.set(lx, hy, lz);
      lug.rotation.y = -ang + Math.PI / 2;
      animGroup.add(lug);

      const rv = makeMesh(`barrel_hoop_rivet_${hIdx}_${sIdx}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * (L.rHoop + 0.015 * S), hy, Math.sin(ang) * (L.rHoop + 0.015 * S));
      animGroup.add(rv);
    }
  }
  clampLugGeo.dispose();

  // 3. Top Drum Head Industrial Hardware (Top-Down View Polish)
  const bungCollarGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.056 * S, 0.016 * S],
    [0.048 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 16, null, 35);
  const bungCollar = markNamedPart(makeMesh('barrel_bung_collar', bungCollarGeo, matIron));
  bungCollar.position.set(L.bungX, L.topDeckY - 0.004 * S, L.bungZ);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungCapGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.042 * S, 0.022 * S],
    [0.036 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 6, null, 35);
  const bungCap = markNamedPart(makeMesh('barrel_bung_large', bungCapGeo, matBrass));
  bungCap.position.set(L.bungX, L.topDeckY + 0.016 * S, L.bungZ);
  animGroup.add(bungCap);
  bungCapGeo.dispose();

  const bungBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const bungBar = makeMesh('barrel_bung_wrench_bar', bungBarGeo, matIron);
  bungBar.position.set(L.bungX, L.topDeckY + 0.044 * S, L.bungZ);
  bungBar.rotation.y = 0.45;
  animGroup.add(bungBar);
  bungBarGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.024 * S],
    [0.022 * S, 0.030 * S],
    [0, 0.030 * S]
  ], 8, null, 35);
  const ventPlug = markNamedPart(makeMesh('barrel_bung_vent', ventGeo, matBrass));
  ventPlug.position.set(L.ventX, L.topDeckY - 0.004 * S, L.ventZ);
  animGroup.add(ventPlug);
  ventGeo.dispose();

  // Center Top Pressure Relief Boss
  const bossGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.064 * S, 0.016 * S],
    [0.044 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 18, null, 38);
  const topBoss = markNamedPart(makeMesh('barrel_top_boss', bossGeo, matIron));
  topBoss.position.set(0, L.topDeckY - 0.004 * S, 0);
  animGroup.add(topBoss);
  bossGeo.dispose();

  const reliefCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.020 * S, 0.046 * S, 0.008 * S, 1, 2.6));
  const reliefCap = makeMesh('barrel_relief_cap', reliefCapGeo, matBrass);
  reliefCap.position.set(0, L.topDeckY + 0.022 * S, 0);
  reliefCap.rotation.y = Math.PI / 4;
  animGroup.add(reliefCap);
  reliefCapGeo.dispose();

  // Twin Top Rim Lifting Lugs
  const lugRingGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const liftLug = makeMesh(`barrel_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugRingGeo, matIron);
    liftLug.position.set(sx * (L.rBody - 0.012 * S), L.topRimY + 0.008 * S, 0);
    liftLug.rotation.y = Math.PI / 2;
    animGroup.add(liftLug);
  }
  lugRingGeo.dispose();

  // 4. Front & Rear High-Contrast Industrial Stencil Decals
  const matFrontStencil = makeCanvasDecal('mat_barrel_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stencilFg;
    const stripeW = 22;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 18, 22);
      ctx2d.lineTo(x - 18, 22);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + stripeW, h - 22);
      ctx2d.lineTo(x + stripeW - 18, h);
      ctx2d.lineTo(x - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E8453C';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 36);
    ctx2d.lineTo(66, 78);
    ctx2d.lineTo(26, 78);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', 46, 65, 24);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FLAMMABLE', 78, 54, w - 92);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CLASS 3  JP-8 FUEL', 78, 82, w - 92);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('barrel_front_stencil', bandMesh, matFrontStencil, [0.30 * S, 0.145 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_barrel_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UN 1203 · VOLATILE', w * 0.5, 44, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('BATCH RTS-04  208L', w * 0.5, 78, w - 32);
    for (let i = 0; i < 18; i++) {
      ctx2d.fillStyle = i % 3 === 0 ? pal.stencilFg : '#DCE4EC';
      ctx2d.fillRect(28 + i * 11, 98, i % 2 === 0 ? 5 : 3, 14);
    }
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.10 });

  mountSurfaceDecal('barrel_rear_stencil', bandMesh, matRearStencil, [0.28 * S, 0.135 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Protective Industrial Roll-Cage Structure
  if (hasProtectiveCage) {
    const postH = L.totalH - L.baseH * 0.5 + 0.012 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, postH, 0.036 * S, 0.008 * S, 1, 2.5));
    const bumperPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.11 * S, 0.046 * S, 0.010 * S, 2, 2.4));

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const px = Math.cos(ang) * L.rCage;
      const pz = Math.sin(ang) * L.rCage;

      const post = makeMesh(`cage_post_${i + 1}`, postGeo, matIron);
      post.position.set(px, L.baseH * 0.5 + postH * 0.5, pz);
      post.rotation.y = -ang;
      animGroup.add(post);

      const pad = makeMesh(`cage_bumper_pad_${i + 1}`, bumperPadGeo, matRubber);
      pad.position.set(Math.cos(ang) * (L.rCage + 0.008 * S), L.bandMidY, Math.sin(ang) * (L.rCage + 0.008 * S));
      pad.rotation.y = -ang;
      animGroup.add(pad);

      // Solid radial struts anchoring every cage post into the drum hoops
      for (const [sIdx, sy] of [[1, L.hoopLowY], [2, L.hoopHighY]]) {
        makeStrutBetween(
          `cage_gusset_${i + 1}_${sIdx}`,
          [Math.cos(ang) * (L.rBody - 0.010 * S), sy, Math.sin(ang) * (L.rBody - 0.010 * S)],
          [px, sy, pz],
          0.015 * S,
          matIron,
          { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    postGeo.dispose();
    bumperPadGeo.dispose();

    // Upper & Lower Perimeter Bumper Rings
    const ringGeo = new THREE.TorusGeometry(L.rCage, 0.016 * S, 8, 28);
    for (const [rIdx, ry] of [[1, L.baseH + 0.032 * S], [2, L.topRimY - 0.022 * S]]) {
      const ring = markNamedPart(makeMesh(`cage_ring_${rIdx}`, ringGeo, matIron));
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, ry, 0);
      animGroup.add(ring);
    }
    ringGeo.dispose();

    // Twin Top Protective Grab Handles (Left & Right)
    for (const sx of [-1, 1]) {
      const handlePts = [
        [sx * (L.rCage * 0.72), L.topRimY - 0.024 * S, -0.14 * S],
        [sx * (L.rCage * 0.72), L.topRimY + 0.042 * S, -0.11 * S],
        [sx * (L.rCage * 0.72), L.topRimY + 0.048 * S, 0.11 * S],
        [sx * (L.rCage * 0.72), L.topRimY - 0.024 * S, 0.14 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 14, 8, { capEnds: true });
      const handleMesh = makeMesh(`cage_top_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron);
      animGroup.add(handleMesh);
      handleGeo.dispose();
    }
  }

  // 6. Optional Asymmetric Side Gauge, Sight-Glass, Shutoff Valve & Volatile Beacon
  if (hasSideGaugePack) {
    // A. Right-Flank (+X) Armored Sight-Glass Fuel Level Tube
    const sightX = L.rBody + 0.042 * S;
    const sightBotY = L.hoopLowY + 0.045 * S;
    const sightTopY = L.hoopHighY - 0.045 * S;
    const sightH = sightTopY - sightBotY;
    const sightMidY = (sightBotY + sightTopY) * 0.5;

    for (const [eIdx, ey] of [[1, sightBotY], [2, sightTopY]]) {
      makeStrutBetween(
        `sight_elbow_${eIdx}`,
        [L.rBody - 0.018 * S, ey, 0],
        [sightX + 0.008 * S, ey, 0],
        0.016 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const fuelCoreGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, sightH * 0.88, 12);
    const fuelCore = markNamedPart(makeMesh('sight_fuel_column', fuelCoreGeo, matFuelGlow, false));
    fuelCore.position.set(sightX, sightMidY - sightH * 0.04, 0);
    animGroup.add(fuelCore);
    fuelCoreGeo.dispose();

    const glassTubeGeo = new THREE.CylinderGeometry(0.021 * S, 0.021 * S, sightH, 14);
    const glassTube = makeMesh('sight_glass_tube', glassTubeGeo, matGlass, false);
    glassTube.position.set(sightX, sightMidY, 0);
    animGroup.add(glassTube);
    glassTubeGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `sight_guard_bar_${sz > 0 ? 'f' : 'b'}`,
        [sightX + 0.016 * S, sightBotY - 0.006 * S, sz * 0.022 * S],
        [sightX + 0.016 * S, sightTopY + 0.006 * S, sz * 0.022 * S],
        0.0055 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // B. Upper Front-Right (+X, +Z) Circular Pressure Dial Gauge
    const gPosX = L.rBody * 0.74;
    const gPosZ = L.rBody * 0.74;
    makeStrutBetween(
      'gauge_stem_pipe',
      [L.rBody * 0.58, L.gaugeY - 0.022 * S, L.rBody * 0.58],
      [gPosX, L.gaugeY, gPosZ],
      0.014 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugeBezelGeo = makeLatheProfile([
      [0, -L.gaugeD * 0.5],
      [L.rGauge * 0.92, -L.gaugeD * 0.5],
      [L.rGauge, -L.gaugeD * 0.25],
      [L.rGauge, L.gaugeD * 0.35],
      [L.rGauge * 0.88, L.gaugeD * 0.5],
      [0, L.gaugeD * 0.5]
    ], 18, null, 35);
    const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.rotation.x = Math.PI / 2;
    gaugeBezel.position.set(gPosX, L.gaugeY, gPosZ + 0.016 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_barrel_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.45;
      ctx2d.fillStyle = '#F7F3E6';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D93829';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#22272E';
      ctx2d.lineWidth = 5;
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.65, cy + Math.sin(a) * rad * 0.65);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#22272E';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + rad * 0.42, rad * 0.9);
      ctx2d.strokeStyle = '#C9302C';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.28);
      ctx2d.stroke();
      ctx2d.fillStyle = '#22272E';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    mountSurfaceDecal('gauge_dial_decal', gaugeBezel, matDialDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // C. Left-Flank (-X) Shutoff Valve Manifold & Rotary Handwheel
    const valveX = -(L.rBody + 0.052 * S);
    makeStrutBetween(
      'valve_manifold_pipe',
      [-(L.rBody - 0.018 * S), L.valveY, 0],
      [valveX, L.valveY, 0],
      0.018 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [valveX - 0.012 * S, L.valveY, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const wheelRimGeo = new THREE.TorusGeometry(L.rValveWheel, 0.011 * S, 8, 18);
    const wheelRim = makeMesh('valve_wheel_rim', wheelRimGeo, matBody);
    wheelRim.rotation.y = Math.PI / 2;
    valvePivot.add(wheelRim);
    wheelRimGeo.dispose();

    const wheelHubGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.024 * S, 8);
    const wheelHub = makeMesh('valve_wheel_hub', wheelHubGeo, matBrass);
    wheelHub.rotation.z = Math.PI / 2;
    valvePivot.add(wheelHub);
    wheelHubGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      makeStrutBetween(
        `valve_spoke_${i + 1}`,
        [0, 0, 0],
        [0, Math.cos(a) * L.rValveWheel, Math.sin(a) * L.rValveWheel],
        0.0065 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: valvePivot }
      );
    }

    // D. Top-Rear Volatile Armed Beacon LED (Localized Night Glow Affordance)
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.034 * S, 0.018 * S],
      [0.026 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 12, null, 35);
    const beaconBase = markNamedPart(makeMesh('beacon_socket_base', beaconBaseGeo, matIron));
    beaconBase.position.set(0, L.topDeckY - 0.004 * S, L.beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topDeckY + 0.036 * S, L.beaconZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));
    const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1)));
    const beaconLens = makeMesh('beacon_volatile_lens', beaconLensGeo, matFuelGlow, false);
    corePivot.add(beaconLens);
    beaconLensGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.topRimY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port', animGroup, [L.bungX, L.topDeckY + 0.048 * S, L.bungZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('vfx_status', animGroup, [0, L.topRimY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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