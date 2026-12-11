// Asset: three_arm_candelabra | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11 luminaire_signage) | Rig: static_diorama
// Sculpted three-arm baroque candelabra with S-scroll arms, wax drips, crystal prisms, and day/night flames.

export const meta = {
  id: 'three_arm_candelabra',
  name: 'Three-Arm Candelabra',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table_or_floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['candelabra', 'candle', 'lamp', 'lighting', 'baroque', 'manor', 'gothic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center candle flame tip anchor for dynamic fire or magic VFX',
    slot_2: 'Left arm candle flame tip anchor for dynamic fire or magic VFX',
    slot_3: 'Right arm candle flame tip anchor for dynamic fire or magic VFX',
    top_stack: 'Upper center clearance anchor above the central flame'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'gothic_iron', 'antique_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasCrystalDrops: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaxDrips: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Candelabra',
      values: { colorway: 'royal_brass', accentColor: '', armSpan: 0.42, hasCrystalDrops: true, hasWaxDrips: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tavern Iron',
      values: { colorway: 'gothic_iron', accentColor: '', armSpan: 0.32, hasCrystalDrops: false, hasWaxDrips: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Banquet Silver',
      values: { colorway: 'antique_silver', accentColor: '', armSpan: 0.54, hasCrystalDrops: true, hasWaxDrips: true, nightMode: false, scale: 1.4 }
    },
    night_or_state: {
      label: 'Arcane Midnight Glow',
      values: { colorway: 'gothic_iron', accentColor: '#00E5FF', armSpan: 0.44, hasCrystalDrops: true, hasWaxDrips: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Manor Brass',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', armSpan: 0.50, hasCrystalDrops: false, hasWaxDrips: true, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'ornate_wall_sconce',
    'brass_candle_snuffer',
    'gothic_hanging_chandelier',
    'wax_sealed_parchment_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'gothic_iron', 'antique_silver'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpan = clamp(options.armSpan, 0.32, 0.56, 0.42);
  const hasCrystalDrops = options.hasCrystalDrops !== undefined ? Boolean(options.hasCrystalDrops) : true;
  const hasWaxDrips = options.hasWaxDrips !== undefined ? Boolean(options.hasWaxDrips) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, armSpan, hasCrystalDrops, hasWaxDrips, nightMode, scale: scaleVal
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
    royal_brass: {
      metal: '#D4A24C',
      trim: '#8C6226',
      velvet: '#6B212E',
      wax: '#FFF4DC',
      crystal: '#D8F1FF',
      flame: '#FF9E2C',
      halo: '#FFD166',
      crestBg: '#4A3114',
      crestInk: '#F6CA64'
    },
    gothic_iron: {
      metal: '#3E4550',
      trim: '#252A32',
      velvet: '#2D1D36',
      wax: '#EDE3CF',
      crystal: '#9EE7FF',
      flame: '#FF8A2B',
      halo: '#FFBC5A',
      crestBg: '#1F242C',
      crestInk: '#9BA8B8'
    },
    antique_silver: {
      metal: '#BFC9D4',
      trim: '#7D8996',
      velvet: '#243A5E',
      wax: '#FFF9EC',
      crystal: '#E6F7FF',
      flame: '#FFAE38',
      halo: '#FFE08A',
      crestBg: '#323C4A',
      crestInk: '#E3ECF5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const rFoot = 0.118 * S;
  const baseH = 0.088 * S;
  const stemBotY = baseH - 0.014 * S;
  const hubY = 0.255 * S;
  const centerCupY = 0.375 * S;
  const sideCupY = 0.332 * S;
  const armHalfSpan = (armSpan * 0.5) * S;
  const rBaluster = 0.044 * S;
  const rHub = 0.036 * S;
  const rBobeche = 0.052 * S;
  const rCup = 0.026 * S;
  const rCandle = 0.020 * S;
  const rMedallion = 0.026 * S;
  const cupH = 0.042 * S;
  const candleCenterH = 0.155 * S;
  const candleLeftH = 0.128 * S;
  const candleRightH = 0.138 * S;
  const flameH = 0.044 * S;
  const centerFlameY = centerCupY + cupH * 0.55 + candleCenterH + flameH * 0.65;
  const leftFlameY = sideCupY + cupH * 0.55 + candleLeftH + flameH * 0.65;
  const rightFlameY = sideCupY + cupH * 0.55 + candleRightH + flameH * 0.65;

  const L = strictLayout({
    S, rFoot, baseH, stemBotY, hubY, centerCupY, sideCupY, armHalfSpan,
    rBaluster, rHub, rBobeche, rCup, rCandle, rMedallion, cupH,
    candleCenterH, candleLeftH, candleRightH, flameH,
    centerFlameY, leftFlameY, rightFlameY
  });

  const matMetal = makeMat('mat_candelabra_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_candelabra_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_candelabra_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_candelabra_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.64,
    metalness: 0.0,
    surfaceFinish: 'satin'
  });
  const matWick = makeMat('mat_candelabra_wick', 'stone_mineral', {
    color: '#231F1E',
    roughness: 0.90,
    metalness: 0.0
  });
  const matCrystal = makeMat('mat_candelabra_crystal', 'glass_clear', {
    color: crystalHex,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFlameCore = makeMat('mat_candelabra_flame_core', 'emissive_core', {
    color: '#FFF6D6',
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_candelabra_flame_halo', 'emissive_core', {
    color: haloHex,
    roughness: 0.16,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.42 : 0.24,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    const cHex = rHex(applied.accentColor, p.crystal);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_candelabra_metal) matByName.mat_candelabra_metal.color.set(p.metal);
    if (matByName.mat_candelabra_trim) matByName.mat_candelabra_trim.color.set(p.trim);
    if (matByName.mat_candelabra_velvet) matByName.mat_candelabra_velvet.color.set(p.velvet);
    if (matByName.mat_candelabra_wax) matByName.mat_candelabra_wax.color.set(p.wax);
    if (matByName.mat_candelabra_crystal) matByName.mat_candelabra_crystal.color.set(cHex);
    if (matByName.mat_candelabra_flame_core) {
      setDayEmissive(matByName.mat_candelabra_flame_core, fHex, 0.55);
      setNightEmissive(matByName.mat_candelabra_flame_core, fHex, 1.85);
    }
    if (matByName.mat_candelabra_flame_halo) {
      matByName.mat_candelabra_flame_halo.color.set(hHex);
      matByName.mat_candelabra_flame_halo.opacity = isNight ? 0.42 : 0.24;
      setDayEmissive(matByName.mat_candelabra_flame_halo, hHex, 0.35);
      setNightEmissive(matByName.mat_candelabra_flame_halo, hHex, 1.45);
    }
  });

  const latheSeg = lodSeg(24, 14);
  const tubeSeg = lodSeg(16, 10);
  const radialSeg = lodSeg(10, 6);

  // 1. Pedestal Base + Velvet Cushion Rim + 3 Radial Scroll Claw Feet
  const velvetPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.90, 0],
    [L.rFoot * 0.92, 0.009 * S],
    [0, 0.009 * S]
  ], latheSeg, null, 35);
  const velvetPad = markNamedPart(makeMesh('candelabra_velvet_pad', velvetPadGeo, matVelvet));
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const baseProfile = [
    [0, 0.006 * S],
    [L.rFoot, 0.006 * S],
    [L.rFoot, 0.019 * S],
    [L.rFoot * 0.91, 0.025 * S],
    [L.rFoot * 0.84, 0.036 * S],
    [L.rFoot * 0.62, 0.048 * S],
    [L.rFoot * 0.56, 0.062 * S],
    [L.rFoot * 0.44, 0.072 * S],
    [L.rFoot * 0.34, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, latheSeg, null, 42));
  const pedestalMesh = markNamedPart(makeMesh('candelabra_pedestal_base', baseGeo, matMetal));
  animGroup.add(pedestalMesh);
  baseGeo.dispose();

  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.72, 0.007 * S, 8, latheSeg);
  const footRing = makeMesh('candelabra_base_bead_ring', footRingGeo, matTrim);
  footRing.rotation.x = Math.PI / 2;
  footRing.position.set(0, 0.042 * S, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const footPts = [
      [ca * (L.rFoot * 0.68), 0.042 * S, sa * (L.rFoot * 0.68)],
      [ca * (L.rFoot * 0.96), 0.034 * S, sa * (L.rFoot * 0.96)],
      [ca * (L.rFoot * 1.07), 0.016 * S, sa * (L.rFoot * 1.07)],
      [ca * (L.rFoot * 1.03), 0.009 * S, sa * (L.rFoot * 1.03)]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(footPts, [0.015 * S, 0.017 * S, 0.014 * S, 0.010 * S], 10, radialSeg));
    const clawMesh = makeMesh(`candelabra_claw_foot_${i + 1}`, clawGeo, matTrim);
    animGroup.add(clawMesh);
    clawGeo.dispose();
  }

  // 2. Central Turned Baluster Stem & Branch Hub
  const stemProfile = [
    [0, L.stemBotY],
    [L.rBaluster * 0.74, L.stemBotY],
    [L.rBaluster * 0.56, L.stemBotY + 0.025 * S],
    [L.rBaluster * 1.02, L.stemBotY + 0.068 * S],
    [L.rBaluster * 0.88, L.stemBotY + 0.105 * S],
    [L.rBaluster * 0.48, L.stemBotY + 0.132 * S],
    [L.rHub * 0.74, L.hubY - 0.030 * S],
    [L.rHub, L.hubY],
    [L.rHub * 0.82, L.hubY + 0.028 * S],
    [L.rBaluster * 0.44, L.hubY + 0.056 * S],
    [L.rBaluster * 0.64, L.centerCupY - 0.030 * S],
    [L.rBaluster * 0.46, L.centerCupY + 0.006 * S],
    [0, L.centerCupY + 0.006 * S]
  ];
  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile(stemProfile, latheSeg, null, 45));
  const stemMesh = markNamedPart(makeMesh('candelabra_baluster_stem', stemGeo, matMetal));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const hubCollarGeo = new THREE.TorusGeometry(L.rHub * 0.92, 0.008 * S, 8, latheSeg);
  for (const [tag, cy] of [['lower', L.hubY - 0.024 * S], ['upper', L.hubY + 0.024 * S]]) {
    const collar = makeMesh(`candelabra_hub_collar_${tag}`, hubCollarGeo, matTrim);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  hubCollarGeo.dispose();

  // Front & Rear Circular Medallion Plaques + Maker's Crest Decals (4-view polish)
  const matCrestDecal = makeCanvasDecal('mat_candelabra_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.crestInk;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.25);
    ctx2d.lineTo(cx + w * 0.14, cy);
    ctx2d.lineTo(cx, cy + w * 0.25);
    ctx2d.lineTo(cx - w * 0.14, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = pal.crestBg;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion, 0.008 * S],
    [L.rMedallion * 0.88, 0.013 * S],
    [0, 0.013 * S]
  ], lodSeg(18, 12), null, 38));
  for (const [mTag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaque = makeMesh(`candelabra_medallion_${mTag}`, medallionGeo, matTrim);
    plaque.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
    plaque.position.set(0, L.hubY, sz * (L.rHub - 0.004 * S));
    animGroup.add(plaque);
    mountSurfaceDecal(`candelabra_crest_${mTag}`, plaque, matCrestDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }
  medallionGeo.dispose();

  // 3. Twin Sweeping S-Scroll Arms & Decorative Lower Volutes
  const armMeshes = [];
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const armPts = [
      [sx * 0.012 * S, L.hubY, 0],
      [sx * (L.armHalfSpan * 0.26), L.hubY - 0.022 * S, 0],
      [sx * (L.armHalfSpan * 0.52), L.hubY - 0.056 * S, 0],
      [sx * (L.armHalfSpan * 0.80), L.hubY - 0.020 * S, 0],
      [sx * (L.armHalfSpan * 0.97), L.sideCupY - 0.036 * S, 0],
      [sx * L.armHalfSpan, L.sideCupY + 0.006 * S, 0]
    ];
    const armRadii = [0.017 * S, 0.015 * S, 0.014 * S, 0.0135 * S, 0.0125 * S, 0.012 * S];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, armRadii, tubeSeg, radialSeg));
    const armMesh = markNamedPart(makeMesh(`candelabra_arm_${sideTag}`, armGeo, matMetal));
    animGroup.add(armMesh);
    armMeshes.push(armMesh);
    armGeo.dispose();

    const scrollPts = [
      [sx * (L.armHalfSpan * 0.14), L.hubY - 0.032 * S, 0],
      [sx * (L.armHalfSpan * 0.36), L.hubY - 0.072 * S, 0],
      [sx * (L.armHalfSpan * 0.56), L.hubY - 0.088 * S, 0],
      [sx * (L.armHalfSpan * 0.64), L.hubY - 0.068 * S, 0],
      [sx * (L.armHalfSpan * 0.54), L.hubY - 0.054 * S, 0]
    ];
    const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.0075 * S, 0.008 * S], 12, radialSeg));
    const scrollMesh = makeMesh(`candelabra_scroll_volute_${sideTag}`, scrollGeo, matTrim);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const cuffGeo = makeLatheProfile([
      [0, 0],
      [0.021 * S, 0],
      [0.019 * S, 0.014 * S],
      [0.014 * S, 0.026 * S],
      [0, 0.026 * S]
    ], lodSeg(14, 10), null, 40);
    const cuffMesh = makeMesh(`candelabra_arm_cuff_${sideTag}`, cuffGeo, matTrim);
    cuffMesh.rotation.z = sx > 0 ? -Math.PI * 0.44 : Math.PI * 0.44;
    cuffMesh.position.set(sx * (L.rHub * 0.85), L.hubY - 0.004 * S, 0);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();
  }

  // 4. Three Sculpted Bobeche Saucers, Candle Cups, Wax Candles, Wicks, Flames, Drips & Crystal Prisms
  const bobecheProfile = [
    [0, -0.012 * S],
    [L.rCup * 0.72, -0.012 * S],
    [L.rBobeche * 0.68, -0.003 * S],
    [L.rBobeche, 0.009 * S],
    [L.rBobeche * 0.96, 0.016 * S],
    [L.rBobeche * 0.78, 0.012 * S],
    [L.rCup * 1.12, 0.006 * S],
    [L.rCup * 1.06, L.cupH * 0.82],
    [L.rCup * 1.18, L.cupH],
    [L.rCup * 0.92, L.cupH],
    [L.rCup * 0.84, 0.014 * S],
    [0, 0.014 * S]
  ];
  const bobecheGeo = bakeConvexEdgeHighlight(makeLatheProfile(bobecheProfile, latheSeg, null, 40));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const wireRingGeo = new THREE.TorusGeometry(0.0065 * S, 0.0018 * S, 6, 10);
  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [0.0055 * S, 0.006 * S],
    [0.0095 * S, 0.016 * S],
    [0.0065 * S, 0.030 * S],
    [0.0022 * S, L.flameH * 0.92],
    [0, L.flameH]
  ], lodSeg(14, 10), null, 60);
  const flameHaloGeo = makeLatheProfile([
    [0, -0.002 * S],
    [0.009 * S, 0.006 * S],
    [0.014 * S, 0.019 * S],
    [0.010 * S, 0.035 * S],
    [0.003 * S, L.flameH * 1.12],
    [0, L.flameH * 1.22]
  ], lodSeg(14, 10), null, 60);

  const cupSpecs = [
    { tag: 'center', x: 0, y: L.centerCupY, h: L.candleCenterH, seed: 11, leanX: 0.0015 },
    { tag: 'left', x: -L.armHalfSpan, y: L.sideCupY, h: L.candleLeftH, seed: 23, leanX: -0.002 },
    { tag: 'right', x: L.armHalfSpan, y: L.sideCupY, h: L.candleRightH, seed: 37, leanX: 0.002 }
  ];

  const candleMeshes = [];

  for (const spec of cupSpecs) {
    const cupMesh = markNamedPart(makeMesh(`candelabra_bobeche_${spec.tag}`, bobecheGeo, matMetal));
    cupMesh.position.set(spec.x, spec.y, 0);
    animGroup.add(cupMesh);

    for (let b = 0; b < 4; b++) {
      const ba = (b * Math.PI) / 2;
      const bead = makeMesh(`candelabra_bead_${spec.tag}_${b + 1}`, rivetGeo, matTrim);
      bead.position.set(spec.x + Math.cos(ba) * (L.rBobeche * 0.92), spec.y + 0.012 * S, Math.sin(ba) * (L.rBobeche * 0.92));
      animGroup.add(bead);
    }

    const candleBaseY = spec.y + L.cupH * 0.55;
    const candleGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 0.98, 0],
      [L.rCandle * 1.02, spec.h * 0.35],
      [L.rCandle * 0.96, spec.h * 0.78],
      [L.rCandle * 1.03, spec.h * 0.96],
      [L.rCandle * 0.88, spec.h],
      [L.rCandle * 0.45, spec.h - 0.008 * S],
      [0, spec.h - 0.010 * S]
    ], lodSeg(18, 12), null, 50);
    const candleMesh = markNamedPart(makeMesh(`candelabra_candle_${spec.tag}`, candleGeo, matWax));
    candleMesh.position.set(spec.x, candleBaseY, 0);
    animGroup.add(candleMesh);
    candleMeshes.push(candleMesh);
    candleGeo.dispose();

    const wickTopY = candleBaseY + spec.h + 0.014 * S;
    const wickPts = [
      [spec.x, candleBaseY + spec.h - 0.012 * S, 0],
      [spec.x + spec.leanX * S, candleBaseY + spec.h + 0.004 * S, 0.001 * S],
      [spec.x + spec.leanX * 1.4 * S, wickTopY, 0.002 * S]
    ];
    const wickGeo = makeTaperedTube(wickPts, [0.0024 * S, 0.0020 * S, 0.0016 * S], 6, 6);
    const wickMesh = makeMesh(`candelabra_wick_${spec.tag}`, wickGeo, matWick);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flameCore = markNamedPart(makeMesh(`candelabra_flame_core_${spec.tag}`, flameCoreGeo, matFlameCore, false));
    flameCore.position.set(spec.x + spec.leanX * 1.2 * S, wickTopY - 0.004 * S, 0.0015 * S);
    animGroup.add(flameCore);

    const flameHalo = makeMesh(`candelabra_flame_halo_${spec.tag}`, flameHaloGeo, matFlameHalo, false);
    flameHalo.position.set(spec.x + spec.leanX * 1.2 * S, wickTopY - 0.005 * S, 0.0015 * S);
    flameHalo.receiveShadow = false;
    animGroup.add(flameHalo);

    if (hasWaxDrips) {
      const poolGeo = makeSmoothBlob(L.rBobeche * 0.56, {
        wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.16, scaleZ: 1.0, seed: spec.seed
      });
      const poolMesh = makeMesh(`candelabra_wax_pool_${spec.tag}`, poolGeo, matWax);
      poolMesh.position.set(spec.x, spec.y + 0.013 * S, 0);
      animGroup.add(poolMesh);
      poolGeo.dispose();

      for (const [dIdx, dAng, dLen] of [[1, 0.45, spec.h * 0.46], [2, 2.55, spec.h * 0.34], [3, -1.35, spec.h * 0.52]]) {
        const dx = Math.cos(dAng);
        const dz = Math.sin(dAng);
        const rDrip = L.rCandle * 0.98;
        const topY = candleBaseY + spec.h - 0.004 * S;
        const dripPts = [
          [spec.x + dx * (rDrip * 0.85), topY, dz * (rDrip * 0.85)],
          [spec.x + dx * (rDrip + 0.003 * S), topY - dLen * 0.25, dz * (rDrip + 0.003 * S)],
          [spec.x + dx * (rDrip + 0.002 * S), topY - dLen * 0.68, dz * (rDrip + 0.002 * S)],
          [spec.x + dx * (rDrip + 0.0035 * S), topY - dLen, dz * (rDrip + 0.0035 * S)]
        ];
        const dripGeo = makeTaperedTube(dripPts, [0.0042 * S, 0.0034 * S, 0.0030 * S, 0.0048 * S], 8, 6);
        const dripMesh = makeMesh(`candelabra_wax_drip_${spec.tag}_${dIdx}`, dripGeo, matWax);
        animGroup.add(dripMesh);
        dripGeo.dispose();
      }
    }

    if (hasCrystalDrops) {
      for (const [cTag, cz] of [['f', 1], ['b', -1]]) {
        const ringY = spec.y - 0.002 * S;
        const ringZ = cz * (L.rBobeche * 0.86);
        const wireLoop = makeMesh(`candelabra_prism_ring_${spec.tag}_${cTag}`, wireRingGeo, matTrim);
        wireLoop.position.set(spec.x, ringY, ringZ);
        animGroup.add(wireLoop);

        const prism = makeMesh(`candelabra_prism_${spec.tag}_${cTag}`, crystalGeo, matCrystal, false);
        prism.scale.set(0.72, 1.55, 0.72);
        prism.position.set(spec.x, ringY - 0.022 * S, ringZ);
        animGroup.add(prism);
      }
    }
  }

  if (hasCrystalDrops) {
    const centerRing = makeMesh('candelabra_finial_ring', wireRingGeo, matTrim);
    centerRing.position.set(0, L.hubY + 0.044 * S, L.rHub * 0.65);
    animGroup.add(centerRing);

    const centerGem = makeMesh('candelabra_finial_crystal', crystalGeo, matCrystal, false);
    centerGem.scale.set(0.88, 1.32, 0.88);
    centerGem.position.set(0, L.hubY - 0.046 * S, 0);
    animGroup.add(centerGem);
  }

  bobecheGeo.dispose();
  rivetGeo.dispose();
  crystalGeo.dispose();
  wireRingGeo.dispose();
  flameCoreGeo.dispose();
  flameHaloGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.centerFlameY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.armHalfSpan, L.leftFlameY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.armHalfSpan, L.rightFlameY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.centerFlameY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([pedestalMesh, stemMesh], {
    name: 'col_candelabra_stem',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([...armMeshes, ...candleMeshes], {
    name: 'col_candelabra_arms',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}