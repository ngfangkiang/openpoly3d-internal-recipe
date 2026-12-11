// Asset: rusted_sluice_gate | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2m rusted industrial sluice gate with vertical prismatic slide gate, rotary lifting handwheel, and catwalk lantern.

export const meta = {
  id: 'rusted_sluice_gate',
  name: 'Rusted Sluice Gate',
  pack: 'water_river',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'water_control', 'customizable_colorway'],
  sceneTags: ['water', 'river', 'canal', 'sluice', 'gate', 'rusted', 'industrial', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular snap seam at X = -1.0m',
    snap_right: 'Right 2m modular snap seam at X = +1.0m',
    top_stack: 'Upper gantry deck mounting point for lanterns, toolboxes, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxidized_iron',
      options: ['oxidized_iron', 'mossy_canal', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    gateRibCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCatwalkLantern: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Oxidized Canal Sluice',
      values: { colorway: 'oxidized_iron', accentColor: '', wallHeight: 3.0, gateRibCount: 3, hasCatwalkLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Floodgate',
      values: { colorway: 'oxidized_iron', accentColor: '', wallHeight: 2.6, gateRibCount: 2, hasCatwalkLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Hazard Sluice',
      values: { colorway: 'industrial_hazard', accentColor: '', wallHeight: 3.4, gateRibCount: 4, hasCatwalkLantern: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Canal Gate',
      values: { colorway: 'mossy_canal', accentColor: '#FF9E2C', wallHeight: 3.0, gateRibCount: 4, hasCatwalkLantern: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mossy Open Spillway',
      values: { colorway: 'mossy_canal', accentColor: '#00E5FF', wallHeight: 3.2, gateRibCount: 2, hasCatwalkLantern: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'canal_stone_embankment',
    'mossy_drainage_culvert',
    'wooden_canal_footbridge',
    'iron_river_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeVfxAlphaGradient, registerMaterialEffect,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxidized_iron', 'mossy_canal', 'industrial_hazard'], 'oxidized_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const gateRibCount = clampInt(options.gateRibCount, 2, 4, 3);
  const hasCatwalkLantern = options.hasCatwalkLantern !== undefined ? Boolean(options.hasCatwalkLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, gateRibCount, hasCatwalkLantern, openAmount, nightMode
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
    oxidized_iron: {
      concrete: '#777E85',
      trimStone: '#545B63',
      rust: '#7A432D',
      darkIron: '#363C44',
      brass: '#B88944',
      water: '#3E7A8C',
      lamp: '#FF9E2C',
      signBg: '#3A281E',
      signStripe: '#D48A3B'
    },
    mossy_canal: {
      concrete: '#647267',
      trimStone: '#455248',
      rust: '#6E4432',
      darkIron: '#2F363B',
      brass: '#9F864E',
      water: '#36756E',
      lamp: '#00E5FF',
      signBg: '#27362E',
      signStripe: '#84B87A'
    },
    industrial_hazard: {
      concrete: '#82878C',
      trimStone: '#52575E',
      rust: '#8C4A2B',
      darkIron: '#2D323A',
      brass: '#D4A24C',
      water: '#3B6F85',
      lamp: '#FF9E2C',
      signBg: '#2D3138',
      signStripe: '#E5A92A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oxidized_iron;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const wallW = 2.0;
  const wallD = 0.44;
  const pierW = 0.42;
  const channelW = wallW - pierW * 2;
  const sillH = 0.16;
  const headerH = 0.34;
  const gantryBotY = wallHeight - headerH;
  const gateH = Math.min(1.42, (gantryBotY - sillH) * 0.62);
  const gateW = channelW - 0.04;
  const gateD = 0.072;
  const maxLift = Math.max(0.45, gantryBotY - sillH - gateH - 0.08);
  const rWheel = 0.21;
  const rScrew = 0.026;
  const rRivet = 0.013;
  const rLantern = 0.068;

  const L = strictLayout({
    wallW,
    wallH: wallHeight,
    wallD,
    pierW,
    channelW,
    sillH,
    headerH,
    gantryBotY,
    gateH,
    gateW,
    gateD,
    maxLift,
    rWheel,
    rScrew,
    rRivet,
    rLantern,
    gateRibCount,
    hasCatwalkLantern
  });

  const matConcrete = makeMat('mat_sluice_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.89,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matTrimStone = makeMat('mat_sluice_trim_stone', 'stone_mineral', {
    color: pal.trimStone,
    roughness: 0.85,
    metalness: 0.03,
    microKind: 'stone',
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matRustSteel = makeMat('mat_sluice_rust_steel', 'primary_surface', {
    color: pal.rust,
    roughness: 0.56,
    metalness: 0.42,
    hdrMetalness: 0.78,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_sluice_dark_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.34,
    metalness: 0.55,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrassSteel = makeMat('mat_sluice_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matLanternGlass = makeMat('mat_sluice_lantern_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matLanternCore = makeMat('mat_sluice_lantern_core', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const waterTex = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', seed: 19 });
  const matWater = makeMat('mat_sluice_water', 'glass_clear', {
    color: pal.water,
    map: waterTex,
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.64,
    depthWrite: false
  });
  registerMaterialEffect(matWater, { scrollUV: [0, 0.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxidized_iron;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_sluice_concrete) matByName.mat_sluice_concrete.color.set(p.concrete);
    if (matByName.mat_sluice_trim_stone) matByName.mat_sluice_trim_stone.color.set(p.trimStone);
    if (matByName.mat_sluice_rust_steel) matByName.mat_sluice_rust_steel.color.set(p.rust);
    if (matByName.mat_sluice_dark_iron) matByName.mat_sluice_dark_iron.color.set(p.darkIron);
    if (matByName.mat_sluice_brass) matByName.mat_sluice_brass.color.set(p.brass);
    if (matByName.mat_sluice_water) matByName.mat_sluice_water.color.set(p.water);
    if (matByName.mat_sluice_lantern_core) {
      matByName.mat_sluice_lantern_core.color.set(lHex);
      setDayEmissive(matByName.mat_sluice_lantern_core, lHex, 0.24);
      setNightEmissive(matByName.mat_sluice_lantern_core, lHex, 1.55);
    }
  });

  // --- Primary Masonry Piers (flat x = ±1.000m modular seams) ---
  const pierH = L.gantryBotY;
  const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, {
    segments: 1, smoothness: 2.55, flatAxes: ['x']
  });
  const plinthGeo = makeRoundedBox(L.pierW - 0.014, 0.34, L.wallD + 0.048, 0.014, 1, 2.5);
  const capGeo = makeRoundedBox(L.pierW - 0.016, 0.12, L.wallD + 0.036, 0.012, 1, 2.5);
  const trackBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, pierH - L.sillH + 0.02, 0.145, 0.008, 1, 2.8));
  const trackFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, pierH - L.sillH + 0.02, 0.026, 0.006, 1, 2.8));
  const moorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.022, 0.008, 1, 2.8));
  const moorRingGeo = new THREE.TorusGeometry(0.048, 0.011, 8, 14);

  const pierMeshes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

    const pier = markNamedPart(makeMesh(`sluice_pier_${tag}`, pierGeo, matConcrete));
    pier.position.set(px, pierH * 0.5, 0);
    animGroup.add(pier);
    pierMeshes.push(pier);

    const plinth = makeMesh(`sluice_plinth_${tag}`, plinthGeo, matTrimStone);
    plinth.position.set(px, 0.17, 0);
    animGroup.add(plinth);

    const cap = makeMesh(`sluice_pier_cap_${tag}`, capGeo, matTrimStone);
    cap.position.set(px, pierH - 0.06, 0);
    animGroup.add(cap);

    // Inner steel U-channel guide rails
    const trackX = sgn * (L.channelW * 0.5 - 0.016);
    const trackY = L.sillH + (pierH - L.sillH) * 0.5;
    const trackBack = markNamedPart(makeMesh(`guide_track_back_${tag}`, trackBackGeo, matDarkIron));
    trackBack.position.set(trackX, trackY, 0);
    animGroup.add(trackBack);

    for (const sz of [-1, 1]) {
      const flange = makeMesh(`guide_flange_${tag}_${sz > 0 ? 'f' : 'b'}`, trackFlangeGeo, matRustSteel);
      flange.position.set(sgn * (L.channelW * 0.5 - 0.032), trackY, sz * 0.058);
      animGroup.add(flange);
    }

    // Mooring rings on both front (+Z) and back (-Z) pier faces for 4-view polish
    for (const sz of [-1, 1]) {
      const mPlate = makeMesh(`mooring_plate_${tag}_${sz > 0 ? 'f' : 'b'}`, moorPlateGeo, matDarkIron);
      mPlate.position.set(px, 0.78, sz * (L.wallD * 0.5 + 0.008));
      animGroup.add(mPlate);

      const mRing = makeMesh(`mooring_ring_${tag}_${sz > 0 ? 'f' : 'b'}`, moorRingGeo, matRustSteel);
      mRing.position.set(px, 0.74, sz * (L.wallD * 0.5 + 0.026));
      mRing.rotation.x = sz * 0.22;
      animGroup.add(mRing);
    }
  }
  pierGeo.dispose();
  plinthGeo.dispose();
  capGeo.dispose();
  trackBackGeo.dispose();
  trackFlangeGeo.dispose();
  moorPlateGeo.dispose();
  moorRingGeo.dispose();

  // Weathered protruding ashlar blocks (strictly inboard of |x| <= 0.88)
  const ashlarGeo = makeRoundedBox(0.20, 0.13, 0.022, 0.007, 1, 2.5);
  const ashlarSpecs = [
    [-0.79, 1.32, L.wallD * 0.5 + 0.008],
    [0.78, 1.72, L.wallD * 0.5 + 0.008],
    [-0.76, 1.98, -L.wallD * 0.5 - 0.008],
    [0.79, 1.24, -L.wallD * 0.5 - 0.008]
  ];
  for (let i = 0; i < ashlarSpecs.length; i++) {
    const ash = makeMesh(`pier_ashlar_${i + 1}`, ashlarGeo, matTrimStone);
    ash.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
    animGroup.add(ash);
  }
  ashlarGeo.dispose();

  // --- Channel Sill & Flowing Water Film ---
  const sillGeo = makeRoundedBox(L.channelW - 0.012, L.sillH, L.wallD - 0.018, 0.012, 1, 2.5);
  const sillMesh = markNamedPart(makeMesh('channel_sill', sillGeo, matTrimStone));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const waterGeo = makeRoundedBox(L.channelW - 0.04, 0.022, L.wallD + 0.14, 0.006, 1, 2.2);
  const waterMesh = markNamedPart(makeMesh('channel_water_flow', waterGeo, matWater, false));
  waterMesh.position.set(0, L.sillH + 0.016, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // --- Overhead Gantry Beam (flat x = ±1.000m) ---
  const gantryGeo = makeRoundedBox(L.wallW, L.headerH, L.wallD + 0.064, 0.016, {
    segments: 1, smoothness: 2.55, flatAxes: ['x']
  });
  const gantryMesh = markNamedPart(makeMesh('gantry_beam', gantryGeo, matConcrete));
  gantryMesh.position.set(0, L.gantryBotY + L.headerH * 0.5, 0);
  animGroup.add(gantryMesh);
  gantryGeo.dispose();

  // Steel I-beam fascia bands across front & back of gantry (inset |x| <= 0.992)
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.058, 0.026, 0.006, 1, 2.8));
  for (const sz of [-1, 1]) {
    const fascia = makeMesh(`gantry_steel_fascia_${sz > 0 ? 'f' : 'b'}`, fasciaGeo, matDarkIron);
    fascia.position.set(0, L.gantryBotY + 0.055, sz * (L.wallD * 0.5 + 0.040));
    animGroup.add(fascia);
  }
  fasciaGeo.dispose();

  // --- Decals: Front Hazard Stencil & Water Depth Staff ---
  const matSignDecal = makeCanvasDecal('mat_sluice_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.signStripe;
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 16, 0);
      ctx2d.lineTo(sx - 6, 20);
      ctx2d.lineTo(sx - 22, 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.signStripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EDE2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SLUICE 04', w * 0.5, h * 0.52, w - 36);
    ctx2d.fillStyle = pal.signStripe;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FLOOD GATE · KEEP CLEAR', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 112, roughness: 0.52, metalness: 0.14 });

  mountSurfaceDecal('gantry_hazard_sign', gantryMesh, matSignDecal, [0.56, 0.22], {
    face: '+z',
    offsetUV: [0, 0.03],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const matDepthDecal = makeCanvasDecal('mat_sluice_depth_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E3D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
    ctx2d.fillStyle = '#2B3038';
    for (let i = 0; i < 10; i++) {
      const yPos = 18 + i * 22;
      const tickW = i % 2 === 0 ? w * 0.48 : w * 0.28;
      ctx2d.fillRect(6, yPos, tickW, 6);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#B83828';
    ctx2d.fillText('2M', w - 8, 52, w * 0.45);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillText('1M', w - 8, 148, w * 0.45);
    ctx2d.fillText('0M', w - 8, 232, w * 0.45);
  }, { width: 96, height: 256, roughness: 0.62, metalness: 0.06 });

  mountSurfaceDecal('pier_depth_gauge', pierMeshes[0], matDepthDecal, [0.15, 0.86], {
    face: '+z',
    offsetUV: [0.06, -0.04],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // --- Articulated Prismatic Sluice Gate Leaf (Zeroed Rest Pose) ---
  const gatePivot = markNamedPart(mountPivotAtLocal('sluice_gate_pivot', animGroup, [0, L.sillH, 0], {
    role: 'gate_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxLift] },
    defaultOpenRatio: openAmount
  }));
  const gateOffset = makeOffsetGroup(gatePivot, 'sluice_gate_offset', [0, 0, 0], [0, openAmount * L.maxLift, 0]);

  const leafGeo = makeRoundedBox(L.gateW, L.gateH, L.gateD, 0.010, 2, 2.55);
  const gateLeaf = markNamedPart(makeMesh('sluice_gate_leaf', leafGeo, matRustSteel));
  gateLeaf.position.set(0, L.gateH * 0.5, 0);
  gateOffset.add(gateLeaf);
  leafGeo.dispose();

  // Horizontal heavy steel stiffener ribs + rivets on BOTH front & back faces
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW - 0.06, 0.068, L.gateD + 0.044, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < L.gateRibCount; i++) {
    const frac = (i + 0.5) / L.gateRibCount;
    const ry = 0.14 + frac * (L.gateH - 0.28);
    const rib = makeMesh(`gate_stiffener_rib_${i + 1}`, ribGeo, matDarkIron);
    rib.position.set(0, ry, 0);
    gateOffset.add(rib);

    for (const sx of [-0.42, -0.18, 0.18, 0.42]) {
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`gate_rivet_${i + 1}_${sx > 0 ? 'p' : 'n'}_${Math.round(Math.abs(sx) * 10)}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrassSteel);
        riv.position.set(sx, ry, sz * (L.gateD * 0.5 + 0.023));
        gateOffset.add(riv);
      }
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // Vertical center reinforcing spine + bottom rubber/iron seal bar
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.gateH - 0.06, L.gateD + 0.032, 0.008, 1, 2.8));
  const spineMesh = makeMesh('gate_center_spine', spineGeo, matDarkIron);
  spineMesh.position.set(0, L.gateH * 0.5, 0);
  gateOffset.add(spineMesh);
  spineGeo.dispose();

  const sealGeo = makeRoundedBox(L.gateW - 0.02, 0.044, L.gateD + 0.024, 0.006, 1, 2.6);
  const sealBar = makeMesh('gate_bottom_seal', sealGeo, matDarkIron);
  sealBar.position.set(0, 0.022, 0);
  gateOffset.add(sealBar);
  sealGeo.dispose();

  // Top lifting clevis bracket + rising threaded lead screw
  const clevisPts = [[-0.085, 0], [0.085, 0], [0.056, 0.14], [-0.056, 0.14]];
  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPts, 0.095, 0.008, { axis: 'z', cornerRadius: 0.010 }));
  const clevisMesh = markNamedPart(makeMesh('gate_lift_clevis', clevisGeo, matDarkIron));
  clevisMesh.position.set(0, L.gateH - 0.01, 0);
  gateOffset.add(clevisMesh);
  clevisGeo.dispose();

  const screwLen = (L.wallH + 0.44) - (L.sillH + L.gateH) + 0.08;
  const screwPairs = [[0, 0], [L.rScrew * 1.15, 0], [L.rScrew * 1.15, 0.05]];
  const threadRings = 14;
  for (let t = 0; t < threadRings; t++) {
    const ty0 = 0.06 + (t / threadRings) * (screwLen - 0.10);
    const tyMid = ty0 + (screwLen - 0.10) / (threadRings * 2.2);
    screwPairs.push([L.rScrew * 0.86, ty0], [L.rScrew * 1.08, tyMid]);
  }
  screwPairs.push([L.rScrew * 1.15, screwLen - 0.02], [0, screwLen]);
  const screwGeo = makeLatheProfile(screwPairs, 12);
  const leadScrew = markNamedPart(makeMesh('gate_lead_screw', screwGeo, matBrassSteel));
  leadScrew.position.set(0, L.gateH + 0.08, 0);
  gateOffset.add(leadScrew);
  screwGeo.dispose();

  // --- Overhead Worm-Gear Hoist Housing & Articulated Handwheel ---
  const hoistBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.06, 0.34, 0.010, 1, 2.8));
  const hoistBase = markNamedPart(makeMesh('hoist_mount_plate', hoistBaseGeo, matDarkIron));
  hoistBase.position.set(0, L.wallH + 0.03, 0);
  animGroup.add(hoistBase);
  hoistBaseGeo.dispose();

  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.28, 0.24, 0.022, 2, 2.5));
  const gearBox = markNamedPart(makeMesh('hoist_gearbox', gearBoxGeo, matRustSteel));
  gearBox.position.set(0, L.wallH + 0.19, 0);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.068, 0.04], [0.052, 0.09], [0.046, 0.12], [0, 0.12]
  ], 14);
  const topCollar = makeMesh('hoist_screw_collar', collarGeo, matBrassSteel);
  topCollar.position.set(0, L.wallH + 0.32, 0);
  animGroup.add(topCollar);
  collarGeo.dispose();

  // Circular pressure/tension dial gauge on gearbox right side (+X)
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.056, 0.024], [0.046, 0.028], [0, 0.028]
  ], 14);
  const gaugeBezel = makeMesh('hoist_dial_bezel', gaugeBezelGeo, matBrassSteel);
  gaugeBezel.rotation.z = -Math.PI * 0.5;
  gaugeBezel.position.set(0.125, L.wallH + 0.20, 0);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_hoist_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE9DA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.28);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.08 });

  mountSurfaceDecal('hoist_dial_face', gaugeBezel, matDialDecal, [0.082, 0.082], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Handwheel shaft + articulated rotary wheel_pivot (Zeroed Rest Pose)
  const wheelShaft = makeStrutBetween('hoist_wheel_shaft', [0, L.wallH + 0.20, 0.08], [0, L.wallH + 0.20, 0.21], 0.024, matDarkIron, { embed: 0.02, parent: animGroup });
  wheelShaft.name = 'hoist_wheel_shaft';

  const wheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [0, L.wallH + 0.20, 0.21], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-720, 720] },
    defaultOpenRatio: openAmount
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'handwheel_turn_offset', { rot: [0, 0, -openAmount * Math.PI * 3.0] });

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.022, 10, 22);
  const wheelRim = markNamedPart(makeMesh('handwheel_rim', rimGeo, matDarkIron));
  wheelOffset.add(wheelRim);
  rimGeo.dispose();

  const hubGeo = makeLatheProfile([[0, -0.025], [0.044, -0.025], [0.044, 0.028], [0.026, 0.038], [0, 0.038]], 12);
  const wheelHub = makeMesh('handwheel_hub', hubGeo, matBrassSteel);
  wheelHub.rotation.x = Math.PI * 0.5;
  wheelOffset.add(wheelHub);
  hubGeo.dispose();

  for (let s = 0; s < 4; s++) {
    const ang = (s * Math.PI) * 0.5 + Math.PI * 0.25;
    makeStrutBetween(`handwheel_spoke_${s + 1}`, [0, 0, 0], [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0], [0.015, 0.012], matRustSteel, { embed: 0.014, parent: wheelOffset });
  }
  makeStrutBetween('handwheel_crank_handle', [L.rWheel * 0.707, L.rWheel * 0.707, 0.01], [L.rWheel * 0.707, L.rWheel * 0.707, 0.11], [0.016, 0.014], matBrassSteel, { embed: 0.012, parent: wheelOffset });

  // --- Optional Service Catwalk, Safety Handrail & Cage Lantern ---
  if (L.hasCatwalkLantern) {
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.08, 0.042, 0.56, 0.008, 1, 2.8));
    const deckMesh = markNamedPart(makeMesh('catwalk_grate_deck', deckGeo, matDarkIron));
    deckMesh.position.set(0, L.wallH + 0.021, -0.04);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    // Rear safety handrail (-Z edge) for strong back_34 & top_down silhouette
    const railZ = -0.28;
    const postXs = [-0.88, 0, 0.88];
    for (let p = 0; p < postXs.length; p++) {
      makeStrutBetween(`catwalk_post_${p + 1}`, [postXs[p], L.wallH + 0.03, railZ], [postXs[p], L.wallH + 0.62, railZ], 0.018, matDarkIron, { embed: 0.015, parent: animGroup });
    }
    makeStrutBetween('catwalk_top_rail', [-0.89, L.wallH + 0.61, railZ], [0.89, L.wallH + 0.61, railZ], 0.016, matRustSteel, { embed: 0.01, parent: animGroup });
    makeStrutBetween('catwalk_mid_rail', [-0.89, L.wallH + 0.34, railZ], [0.89, L.wallH + 0.34, railZ], 0.013, matDarkIron, { embed: 0.01, parent: animGroup });

    // Asymmetric industrial cage lantern on left pier top (-X, +Z)
    const lx = -0.74;
    const lz = L.wallD * 0.5 + 0.14;
    const ly = L.wallH + 0.36;
    makeStrutBetween('lantern_post_vert', [lx, L.wallH + 0.02, 0.12], [lx, ly + 0.14, 0.12], 0.018, matDarkIron, { embed: 0.02, parent: animGroup });
    makeStrutBetween('lantern_arm_horiz', [lx, ly + 0.13, 0.11], [lx, ly + 0.13, lz], 0.016, matDarkIron, { embed: 0.016, parent: animGroup });
    makeStrutBetween('lantern_arm_brace', [lx, L.wallH + 0.24, 0.12], [lx, ly + 0.12, lz - 0.04], 0.012, matRustSteel, { embed: 0.014, parent: animGroup });

    const hoodGeo = makeLatheProfile([[0, 0], [0.092, 0], [0.068, 0.048], [0.026, 0.072], [0, 0.072]], 12);
    const lanternHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matDarkIron));
    lanternHood.position.set(lx, ly + 0.06, lz);
    animGroup.add(lanternHood);
    hoodGeo.dispose();

    const globeGeo = new THREE.SphereGeometry(L.rLantern, 12, 10);
    const lanternGlobe = makeMesh('lantern_glass_globe', globeGeo, matLanternGlass, false);
    lanternGlobe.position.set(lx, ly - 0.01, lz);
    lanternGlobe.scale.set(0.88, 1.15, 0.88);
    animGroup.add(lanternGlobe);
    globeGeo.dispose();

    const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    const lanternBulb = markNamedPart(makeMesh('lantern_core_bulb', bulbGeo, matLanternCore, false));
    lanternBulb.position.set(lx, ly - 0.005, lz);
    animGroup.add(lanternBulb);
    bulbGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rLantern * 0.94, 0.008, 6, 14);
    const cageRing = makeMesh('lantern_cage_ring', cageRingGeo, matBrassSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(lx, ly - 0.03, lz);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // --- Modular Snap Sockets & Analytical Colliders ---
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0.58, L.wallH + (L.hasCatwalkLantern ? 0.042 : 0.0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(pierMeshes[0], { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierMeshes[1], { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(gantryMesh, { name: 'col_gantry_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(gateLeaf, { name: 'col_sluice_gate', type: 'box', parentNode: gateOffset, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}