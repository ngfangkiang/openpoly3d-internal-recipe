// Asset: glass_measuring_jug | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Hero borosilicate glass measuring jug with V-spout, ergonomic strap handle, metric/imperial decals, optional vented lid & smart scale base.

export const meta = {
  id: 'glass_measuring_jug',
  name: 'Glass Measuring Jug',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'measuring_vessel', 'customizable_colorway'],
  sceneTags: ['kitchen', 'glassware', 'measuring_jug', 'pitcher', 'ecommerce', 'product', 'borosilicate'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above vessel crown for floating product callouts, volume tags, or telemetry badges',
    pour_fx: 'Front pouring spout lip for liquid stream or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'borosilicate_classic',
      options: ['borosilicate_classic', 'nordic_bamboo', 'lab_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.12,
      step: 0.04
    },
    hasVentedLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScaleBase: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 1L Borosilicate Jug',
      values: { colorway: 'borosilicate_classic', accentColor: '', jugHeight: 0.94, hasVentedLid: true, hasScaleBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 500ml Open Pitcher',
      values: { colorway: 'nordic_bamboo', accentColor: '', jugHeight: 0.78, hasVentedLid: false, hasScaleBase: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 2L Barista Pitcher',
      values: { colorway: 'nordic_bamboo', accentColor: '', jugHeight: 1.12, hasVentedLid: true, hasScaleBase: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Backlit Smart Lab Jug',
      values: { colorway: 'lab_cobalt', accentColor: '#00E5FF', jugHeight: 0.98, hasVentedLid: true, hasScaleBase: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Countertop Carafe',
      values: { colorway: 'lab_cobalt', accentColor: '#FF9E2C', jugHeight: 1.04, hasVentedLid: false, hasScaleBase: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_pour_over_dripper',
    'digital_espresso_scale',
    'glass_spice_jar_set',
    'stainless_mixing_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['borosilicate_classic', 'nordic_bamboo', 'lab_cobalt'], 'borosilicate_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jugHeight = clamp(options.jugHeight, 0.78, 1.12, 0.94);
  const hasVentedLid = options.hasVentedLid !== undefined ? Boolean(options.hasVentedLid) : true;
  const hasScaleBase = options.hasScaleBase !== undefined ? Boolean(options.hasScaleBase) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, jugHeight, hasVentedLid, hasScaleBase, nightMode, scale: S
  });

  const PALETTES = {
    borosilicate_classic: {
      glass: '#BCE6F8',
      liquid: '#E8A838',
      silicone: '#C93B4B',
      steel: '#C4CFD9',
      lid: '#9C6B3F',
      plinth: '#262C36',
      glow: '#FF9E2C',
      mark: '#C93B4B'
    },
    nordic_bamboo: {
      glass: '#D6EEF2',
      liquid: '#F4E7CE',
      silicone: '#3B4A42',
      steel: '#B8C4D0',
      lid: '#B88954',
      plinth: '#2B3130',
      glow: '#3FB950',
      mark: '#2B3130'
    },
    lab_cobalt: {
      glass: '#A4DCF8',
      liquid: '#2F88E6',
      silicone: '#2B3442',
      steel: '#CBD6E2',
      lid: '#3A4554',
      plinth: '#1D232E',
      glow: '#00E5FF',
      mark: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.borosilicate_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const scaleFootH = hasScaleBase ? 0.022 * S : 0;
  const scaleBodyH = hasScaleBase ? 0.115 * S : 0;
  const scalePlatterH = hasScaleBase ? 0.018 * S : 0;
  const jugBaseY = scaleFootH + scaleBodyH + scalePlatterH;

  const jugH = jugHeight * S;
  const rBot = 0.235 * S;
  const rTop = 0.285 * S;
  const wallT = 0.022 * S;
  const baseGlassT = 0.048 * S;
  const bootH = 0.068 * S;
  const jugTopY = jugBaseY + jugH;
  const liquidFillY = jugBaseY + baseGlassT + (jugH - baseGlassT) * 0.62;
  const rScale = rBot * 1.48;
  const rPlatter = rBot * 1.18;
  const rLid = rTop * 0.99;

  const L = strictLayout({
    S,
    scaleFootH,
    scaleBodyH,
    scalePlatterH,
    jugBaseY,
    jugH,
    rBot,
    rTop,
    wallT,
    baseGlassT,
    bootH,
    jugTopY,
    liquidFillY,
    rScale,
    rPlatter,
    rLid
  });

  const matGlass = makeMat('mat_jug_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide,
    hdrClearcoat: 0.95,
    renderOrder: 6
  });
  const matGlassBase = makeMat('mat_jug_glass_base', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    side: THREE.FrontSide,
    hdrClearcoat: 0.90,
    renderOrder: 5
  });
  const matLiquid = makeMat('mat_jug_liquid', 'primary_surface', {
    color: pal.liquid,
    roughness: 0.12,
    metalness: 0.06,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.08
  });
  const matSilicone = makeMat('mat_jug_silicone', 'secondary_trim', {
    color: pal.silicone,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_jug_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matLid = makeMat('mat_jug_lid', 'wood_natural', {
    color: pal.lid,
    roughness: 0.68,
    metalness: 0.03
  });
  const matPlinth = makeMat('mat_scale_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.80,
    metalness: 0.05,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_scale_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.borosilicate_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jug_glass) matByName.mat_jug_glass.color.set(p.glass);
    if (matByName.mat_jug_glass_base) matByName.mat_jug_glass_base.color.set(p.glass);
    if (matByName.mat_jug_liquid) matByName.mat_jug_liquid.color.set(p.liquid);
    if (matByName.mat_jug_silicone) matByName.mat_jug_silicone.color.set(p.silicone);
    if (matByName.mat_jug_steel) matByName.mat_jug_steel.color.set(p.steel);
    if (matByName.mat_jug_lid) matByName.mat_jug_lid.color.set(p.lid);
    if (matByName.mat_scale_plinth) matByName.mat_scale_plinth.color.set(p.plinth);
    if (matByName.mat_scale_led) {
      matByName.mat_scale_led.color.set(gHex);
      setDayEmissive(matByName.mat_scale_led, gHex, 0.24);
      setNightEmissive(matByName.mat_scale_led, gHex, 1.40);
    }
  });

  const segLathe = lodSeg(30, 18);

  // ---- Optional Smart Digital Kitchen Scale Base ----
  if (hasScaleBase) {
    const plinthPts = [
      [0, 0],
      [L.rScale * 0.94, 0],
      [L.rScale, L.scaleBodyH * 0.22],
      [L.rScale, L.scaleBodyH * 0.82],
      [L.rScale * 0.94, L.scaleBodyH],
      [0, L.scaleBodyH]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, segLathe, null, 28);
    const plinthMesh = markNamedPart(makeMesh('scale_plinth_body', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.scaleFootH, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.048 * S, L.scaleFootH], [0, L.scaleFootH]
    ], lodSeg(12, 8));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const foot = makeMesh(`scale_foot_${i + 1}`, footGeo, matSilicone);
      foot.position.set(Math.cos(ang) * L.rScale * 0.72, 0, Math.sin(ang) * L.rScale * 0.72);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const platterPts = [
      [0, 0],
      [L.rPlatter, 0],
      [L.rPlatter, L.scalePlatterH * 0.78],
      [L.rPlatter * 0.96, L.scalePlatterH],
      [0, L.scalePlatterH]
    ];
    const platterGeo = makeLatheProfile(platterPts, segLathe, null, 24);
    const platterMesh = markNamedPart(makeMesh('scale_weigh_platter', platterGeo, matSteel));
    platterMesh.position.set(0, L.scaleFootH + L.scaleBodyH - 0.003 * S, 0);
    animGroup.add(platterMesh);
    platterGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rPlatter + 0.012 * S, 0.008 * S, 8, segLathe);
    const ledRing = makeMesh('scale_led_ring', ledRingGeo, matLed, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.scaleFootH + L.scaleBodyH + 0.002 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.088 * S, 0.048 * S, 0.012 * S, 2, roleProfile.smoothness));
    const consoleMesh = markNamedPart(makeMesh('scale_console_bezel', consoleGeo, matPlinth));
    mountOnBounds(consoleMesh, plinthMesh, '+z', 0.014 * S, [0, 0, 0], animGroup);
    consoleGeo.dispose();

    const matDisplayDecal = makeCanvasDecal('mat_scale_display_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1219';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 64px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('650 mL', w * 0.5, h * 0.44, w - 56);
      ctx2d.fillStyle = '#9FB3C8';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('TARE  |  g / mL / oz', w * 0.5, h * 0.78, w - 56);
    }, {
      width: 512,
      height: 160,
      transparent: false,
      roughness: 0.16,
      metalness: 0.10,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.32,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.35,
      nightUseAccent: true
    });
    mountSurfaceDecal('scale_display_screen', consoleMesh, matDisplayDecal, [0.23 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    for (const [bName, sx] of [['scale_btn_tare', -1], ['scale_btn_unit', 1]]) {
      const btn = makeMesh(bName, btnGeo, matSteel);
      btn.position.set(sx * 0.175 * S, L.scaleFootH + L.scaleBodyH * 0.52, L.rScale + 0.004 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();
  }

  // ---- Primary Borosilicate Glass Vessel (Watertight Double-Walled Lathe) ----
  const rInnerBot = L.rBot - L.wallT;
  const rInnerTop = L.rTop - L.wallT;
  const jugPts = [
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot, 0.024 * S],
    [L.rBot + (L.rTop - L.rBot) * 0.35, L.jugH * 0.35],
    [L.rBot + (L.rTop - L.rBot) * 0.75, L.jugH * 0.75],
    [L.rTop, L.jugH - 0.034 * S],
    [L.rTop + 0.014 * S, L.jugH - 0.012 * S],
    [L.rTop + 0.006 * S, L.jugH],
    [rInnerTop, L.jugH],
    [rInnerTop - 0.004 * S, L.jugH - 0.026 * S],
    [rInnerBot + (rInnerTop - rInnerBot) * 0.50, L.jugH * 0.50],
    [rInnerBot, L.baseGlassT + 0.018 * S],
    [rInnerBot * 0.92, L.baseGlassT],
    [0, L.baseGlassT]
  ];
  const jugGlassGeo = makeLatheProfile(jugPts, segLathe, null, 34);
  const jugGlassMesh = markNamedPart(makeMesh('jug_glass_outer', jugGlassGeo, matGlass));
  jugGlassMesh.position.set(0, L.jugBaseY, 0);
  animGroup.add(jugGlassMesh);
  jugGlassGeo.dispose();

  const puckPts = [
    [0, 0.004 * S],
    [rInnerBot * 0.95, 0.004 * S],
    [rInnerBot * 0.97, L.baseGlassT * 0.86],
    [0, L.baseGlassT * 0.86]
  ];
  const puckGeo = makeLatheProfile(puckPts, segLathe, null, 24);
  const puckMesh = makeMesh('jug_glass_base_puck', puckGeo, matGlassBase, false);
  puckMesh.position.set(0, L.jugBaseY, 0);
  animGroup.add(puckMesh);
  puckGeo.dispose();

  // ---- Anti-Slip Silicone Protective Boot & Base Bumpers ----
  const bootPts = [
    [0, 0],
    [L.rBot + 0.012 * S, 0],
    [L.rBot + 0.018 * S, L.bootH * 0.35],
    [L.rBot + 0.014 * S, L.bootH],
    [L.rBot - 0.004 * S, L.bootH],
    [L.rBot - 0.004 * S, 0.010 * S],
    [0, 0.010 * S]
  ];
  const bootGeo = makeLatheProfile(bootPts, segLathe, null, 24);
  const bootMesh = markNamedPart(makeMesh('jug_silicone_boot', bootGeo, matSilicone));
  bootMesh.position.set(0, L.jugBaseY - 0.004 * S, 0);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const bumperGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.022 * S, 0.007 * S, 2, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const bumper = makeMesh(`jug_base_bumper_${i + 1}`, bumperGeo, matSilicone);
    bumper.position.set(
      Math.cos(ang) * (L.rBot + 0.012 * S),
      L.jugBaseY + L.bootH * 0.45,
      Math.sin(ang) * (L.rBot + 0.012 * S)
    );
    bumper.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // ---- Brushed Stainless Reinforcement Collar & Rear Capacity Medallion ----
  const collarY = L.jugTopY - 0.078 * S;
  const rAtCollar = L.rBot + (L.rTop - L.rBot) * ((collarY - L.jugBaseY) / L.jugH);
  const collarGeo = makeLatheProfile([
    [rAtCollar - 0.003 * S, 0],
    [rAtCollar + 0.010 * S, 0.005 * S],
    [rAtCollar + 0.012 * S, 0.028 * S],
    [rAtCollar - 0.003 * S, 0.032 * S],
    [rAtCollar - 0.003 * S, 0]
  ], segLathe, null, 22);
  const collarMesh = markNamedPart(makeMesh('jug_rim_collar', collarGeo, matSteel));
  collarMesh.position.set(0, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.6));
  const rearBadge = makeMesh('jug_rear_emboss_badge', rearBadgeGeo, matSteel);
  rearBadge.position.set(0, L.jugBaseY + L.bootH + 0.055 * S, -(L.rBot + 0.008 * S));
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  // ---- Sculpted V-Shaped Pouring Spout (+Z Front) ----
  const spoutProfile = [
    [-0.72, -0.58],
    [0.0, -0.82],
    [0.72, -0.58],
    [0.98, 0.36],
    [0.74, 0.36],
    [0.48, -0.26],
    [0.0, -0.46],
    [-0.48, -0.26],
    [-0.74, 0.36],
    [-0.98, 0.36]
  ];
  const spoutPath = [
    [0, L.jugTopY - 0.072 * S, L.rTop - 0.045 * S],
    [0, L.jugTopY - 0.032 * S, L.rTop + 0.025 * S],
    [0, L.jugTopY + 0.008 * S, L.rTop + 0.088 * S]
  ];
  const spoutStations = [
    { t: 0.0, profile: spoutProfile, scaleX: 0.095 * S, scaleY: 0.082 * S },
    { t: 0.55, profile: spoutProfile, scaleX: 0.074 * S, scaleY: 0.068 * S },
    { t: 1.0, profile: spoutProfile, scaleX: 0.046 * S, scaleY: 0.048 * S }
  ];
  const spoutGeo = makeLoftSurface(spoutPath, spoutStations, {
    tubularSeg: lodSeg(12, 8),
    radialSeg: 10,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0]
  });
  const spoutMesh = markNamedPart(makeMesh('jug_spout_body', spoutGeo, matGlass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutLipPts = [
    [-0.044 * S, L.jugTopY + 0.022 * S, L.rTop + 0.084 * S],
    [-0.026 * S, L.jugTopY - 0.012 * S, L.rTop + 0.096 * S],
    [0, L.jugTopY - 0.026 * S, L.rTop + 0.102 * S],
    [0.026 * S, L.jugTopY - 0.012 * S, L.rTop + 0.096 * S],
    [0.044 * S, L.jugTopY + 0.022 * S, L.rTop + 0.084 * S]
  ];
  const spoutLipGeo = makeTaperedTube(spoutLipPts, [0.008 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.008 * S], lodSeg(12, 8), 8, {
    profile: 'round',
    capEnds: true
  });
  const spoutLip = makeMesh('jug_spout_lip', spoutLipGeo, matSteel);
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  // ---- Ergonomic D-Shaped Handle (-Z Back) with Steel Brackets, Rivets & Tactile Grip ----
  const handleTopY = L.jugTopY - 0.065 * S;
  const handleBotY = L.jugBaseY + L.bootH + 0.115 * S;
  const rAtTopBrk = L.rBot + (L.rTop - L.rBot) * ((handleTopY - L.jugBaseY) / L.jugH);
  const rAtBotBrk = L.rBot + (L.rTop - L.rBot) * ((handleBotY - L.jugBaseY) / L.jugH);

  const handlePts = [
    [0, handleTopY, -(rAtTopBrk - 0.012 * S)],
    [0, handleTopY + 0.016 * S, -(rAtTopBrk + 0.145 * S)],
    [0, (handleTopY + handleBotY) * 0.56, -(rAtTopBrk + 0.195 * S)],
    [0, (handleTopY + handleBotY) * 0.36, -(rAtBotBrk + 0.165 * S)],
    [0, handleBotY - 0.012 * S, -(rAtBotBrk + 0.095 * S)],
    [0, handleBotY, -(rAtBotBrk - 0.012 * S)]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.026 * S, lodSeg(22, 14), 10, {
    profile: 'strap',
    aspect: 0.58,
    widthHint: [1, 0, 0],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('jug_handle_arch', handleGeo, matGlassBase));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPadPts = [
    [0, handleTopY - 0.015 * S, -(rAtTopBrk + 0.172 * S)],
    [0, (handleTopY + handleBotY) * 0.56, -(rAtTopBrk + 0.212 * S)],
    [0, (handleTopY + handleBotY) * 0.34, -(rAtBotBrk + 0.178 * S)]
  ];
  const gripPadGeo = makeTaperedTube(gripPadPts, [0.022 * S, 0.028 * S, 0.022 * S], lodSeg(14, 10), 8, {
    profile: 'strap',
    aspect: 0.45,
    widthHint: [1, 0, 0],
    capEnds: true
  });
  const gripPad = markNamedPart(makeMesh('jug_handle_grip_pad', gripPadGeo, matSilicone));
  animGroup.add(gripPad);
  gripPadGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.088 * S, 0.008 * S, 2, 2.5));
  const thumbRest = makeMesh('jug_handle_thumb_rest', thumbRestGeo, matSilicone);
  thumbRest.position.set(0, handleTopY + 0.028 * S, -(rAtTopBrk + 0.095 * S));
  thumbRest.rotation.x = 0.16;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.054 * S, 0.056 * S, 0.010 * S, 2, 2.6));
  const brkTop = makeMesh('jug_handle_bracket_top', brkGeo, matSteel);
  brkTop.position.set(0, handleTopY, -(rAtTopBrk + 0.012 * S));
  const brkBot = makeMesh('jug_handle_bracket_bot', brkGeo, matSteel);
  brkBot.position.set(0, handleBotY, -(rAtBotBrk + 0.012 * S));
  animGroup.add(brkTop, brkBot);
  brkGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [tag, by, bz] of [['top', handleTopY, -(rAtTopBrk + 0.026 * S)], ['bot', handleBotY, -(rAtBotBrk + 0.026 * S)]]) {
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`jug_handle_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
      riv.position.set(sx * 0.024 * S, by, bz);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // ---- Opaque Glossy Interior Liquid + Meniscus + Surface Bubbles ----
  const liqH = L.liquidFillY - (L.jugBaseY + L.baseGlassT);
  const liqBotR = rInnerBot - 0.012 * S;
  const liqTopR = rInnerBot + (rInnerTop - rInnerBot) * ((L.liquidFillY - L.jugBaseY) / L.jugH) - 0.012 * S;
  const liqPts = [
    [0, 0],
    [liqBotR * 0.94, 0],
    [liqBotR, 0.016 * S],
    [liqTopR, liqH - 0.014 * S],
    [liqTopR * 0.96, liqH],
    [0, liqH]
  ];
  const liqGeo = makeLatheProfile(liqPts, segLathe, null, 28);
  const liqMesh = markNamedPart(makeMesh('jug_liquid_core', liqGeo, matLiquid));
  liqMesh.position.set(0, L.jugBaseY + L.baseGlassT + 0.004 * S, 0);
  animGroup.add(liqMesh);
  liqGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(liqTopR * 0.965, 0.007 * S, 8, segLathe);
  const meniscus = makeMesh('jug_liquid_meniscus', meniscusGeo, matLiquid, false);
  meniscus.rotation.x = Math.PI * 0.5;
  meniscus.position.set(0, L.liquidFillY + 0.002 * S, 0);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [[1, 0.08, 0.06, 1.0], [2, -0.06, 0.09, 0.78], [3, 0.03, -0.07, 0.65]]) {
    const bub = makeMesh(`jug_liquid_bubble_${bi}`, bubbleGeo, matGlassBase, false);
    bub.position.set(bx * S, L.liquidFillY + 0.005 * S, bz * S);
    bub.scale.set(bs, bs * 0.55, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // ---- Precision Metric (mL) & Imperial (CUPS) Graduation Scale Decals ----
  const matMetricDecal = makeCanvasDecal('mat_jug_scale_metric', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.mark;
    ctx2d.fillStyle = pal.mark;
    ctx2d.lineWidth = 7;
    const xLine = w * 0.34;
    ctx2d.beginPath();
    ctx2d.moveTo(xLine, h * 0.10);
    ctx2d.lineTo(xLine, h * 0.90);
    ctx2d.stroke();

    const labels = ['1000 mL', '750', '500', '250'];
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const y = h * (0.14 + (i / 11) * 0.72);
      const isMajor = i % 3 === 0;
      ctx2d.lineWidth = isMajor ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(xLine - (isMajor ? 48 : 26), y);
      ctx2d.lineTo(xLine + (isMajor ? 28 : 14), y);
      ctx2d.stroke();
      if (isMajor) {
        const lbl = labels[Math.floor(i / 3)] || '';
        ctx2d.fillText(lbl, xLine + 38, y, w - xLine - 48);
      }
    }
  }, { width: 256, height: 512, transparent: true, roughness: 0.32, metalness: 0.05 });

  const matImperialDecal = makeCanvasDecal('mat_jug_scale_imperial', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.mark;
    ctx2d.fillStyle = pal.mark;
    ctx2d.lineWidth = 7;
    const xLine = w * 0.66;
    ctx2d.beginPath();
    ctx2d.moveTo(xLine, h * 0.10);
    ctx2d.lineTo(xLine, h * 0.90);
    ctx2d.stroke();

    const labels = ['4 CUPS', '3 CUPS', '2 CUPS', '1 CUP'];
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const y = h * (0.14 + (i / 11) * 0.72);
      const isMajor = i % 3 === 0;
      ctx2d.lineWidth = isMajor ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(xLine - (isMajor ? 28 : 14), y);
      ctx2d.lineTo(xLine + (isMajor ? 48 : 26), y);
      ctx2d.stroke();
      if (isMajor) {
        const lbl = labels[Math.floor(i / 3)] || '';
        ctx2d.fillText(lbl, xLine - 38, y, xLine - 48);
      }
    }
  }, { width: 256, height: 512, transparent: true, roughness: 0.32, metalness: 0.05 });

  mountSurfaceDecal('jug_graduation_metric', jugGlassMesh, matMetricDecal, [0.22 * S, L.jugH * 0.64], {
    face: '+x',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('jug_graduation_imperial', jugGlassMesh, matImperialDecal, [0.22 * S, L.jugH * 0.64], {
    face: '-x',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- Optional Vented Bamboo/Silicone Pouring Lid & Strainer Guard ----
  let topCrownY = L.jugTopY;
  if (hasVentedLid) {
    const gasketGeo = makeLatheProfile([
      [0, -0.022 * S],
      [rInnerTop - 0.004 * S, -0.022 * S],
      [rInnerTop + 0.002 * S, 0],
      [L.rLid + 0.006 * S, 0.012 * S],
      [0, 0.012 * S]
    ], segLathe, null, 24);
    const gasket = makeMesh('lid_rim_gasket', gasketGeo, matSilicone);
    gasket.position.set(0, L.jugTopY - 0.002 * S, 0);
    animGroup.add(gasket);
    gasketGeo.dispose();

    const lidPlateGeo = makeLatheProfile([
      [0, 0],
      [L.rLid, 0],
      [L.rLid, 0.024 * S],
      [L.rLid * 0.94, 0.036 * S],
      [0, 0.042 * S]
    ], segLathe, null, 26);
    const lidPlate = markNamedPart(makeMesh('lid_dome_plate', lidPlateGeo, matLid));
    lidPlate.position.set(0, L.jugTopY + 0.008 * S, 0);
    animGroup.add(lidPlate);
    lidPlateGeo.dispose();

    const strainerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.072 * S, 0.008 * S, 2, 2.5));
    const strainerGuard = makeMesh('lid_strainer_guard', strainerGuardGeo, matSteel);
    strainerGuard.position.set(0, L.jugTopY + 0.022 * S, L.rLid * 0.86);
    animGroup.add(strainerGuard);
    strainerGuardGeo.dispose();

    const finGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.068 * S, 0.003 * S, 1, 2.4);
    for (const [fi, fx] of [[1, -0.030], [2, 0], [3, 0.030]]) {
      const fin = makeMesh(`lid_strainer_fin_${fi}`, finGeo, matSilicone);
      fin.position.set(fx * S, L.jugTopY + 0.036 * S, L.rLid * 0.94);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const knobCollarGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(18, 12));
    const knobCollar = makeMesh('lid_knob_collar', knobCollarGeo, matSteel);
    knobCollar.position.set(0, L.jugTopY + 0.046 * S, 0);
    animGroup.add(knobCollar);
    knobCollarGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.030 * S, 0],
      [0.026 * S, 0.024 * S],
      [0.054 * S, 0.048 * S],
      [0.052 * S, 0.068 * S],
      [0.036 * S, 0.078 * S],
      [0, 0.080 * S]
    ], lodSeg(20, 14), null, 28);
    const knob = markNamedPart(makeMesh('lid_lift_knob', knobGeo, matSilicone));
    knob.position.set(0, L.jugTopY + 0.054 * S, 0);
    animGroup.add(knob);
    knobGeo.dispose();

    const ventPlugGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.018 * S, 0.016 * S], [0, 0.018 * S]
    ], lodSeg(12, 8));
    const ventPlug = makeMesh('lid_vent_plug', ventPlugGeo, matSteel);
    ventPlug.position.set(0, L.jugTopY + 0.044 * S, -L.rLid * 0.56);
    animGroup.add(ventPlug);
    ventPlugGeo.dispose();

    topCrownY = L.jugTopY + 0.136 * S;
  }

  addSocket('label_anchor', animGroup, [0, topCrownY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pour_fx', animGroup, [0, L.jugTopY - 0.008 * S, L.rTop + 0.104 * S], [0, 0, 0], {
    accepts: ['vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_measuring_jug_main',
    type: 'capsule',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}