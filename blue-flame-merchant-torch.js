// Asset: blue_flame_merchant_torch | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Standing wrought-iron gothic merchant torch with stepped stone plinth, hanging trade crest & layered blue flame.
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'blue_flame_merchant_torch',
  name: 'Blue Flame Merchant Torch',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'shop_signifier', 'customizable_colorway'],
  sceneTags: ['torch', 'merchant', 'blue_flame', 'brazier', 'lamp', 'gothic', 'dungeon', 'shop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the brazier flame crown for looping fire particles or ember trails',
    front_entry: 'Ground-level front anchor in front of the stone plinth for merchant wares',
    top_stack: 'Apex above the wrought-iron cage crown for floating status icons or quest markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gothic_iron',
      options: ['gothic_iron', 'gilded_bazaar', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torchHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.70,
      max: 3.10,
      step: 0.05
    },
    cageProngCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 4,
      max: 6,
      step: 2
    },
    hasMerchantSign: {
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
      label: 'Merchant Blue Torch',
      values: { colorway: 'gothic_iron', accentColor: '', torchHeight: 2.35, cageProngCount: 4, hasMerchantSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Brazier',
      values: { colorway: 'gothic_iron', accentColor: '', torchHeight: 1.75, cageProngCount: 4, hasMerchantSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bazaar Beacon',
      values: { colorway: 'gilded_bazaar', accentColor: '', torchHeight: 3.00, cageProngCount: 6, hasMerchantSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Merchant Flame',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', torchHeight: 2.45, cageProngCount: 6, hasMerchantSign: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Sentry Torch',
      values: { colorway: 'gilded_bazaar', accentColor: '#38B6FF', torchHeight: 2.80, cageProngCount: 6, hasMerchantSign: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'merchant_supply_crate',
    'wrought_iron_wall_sconce',
    'blue_flame_hanging_lantern',
    'traveling_merchant_stall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gothic_iron', 'gilded_bazaar', 'arcane_obsidian'], 'gothic_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchHeight = clamp(options.torchHeight, 1.70, 3.10, 2.35);
  const rawProngs = clampInt(options.cageProngCount, 4, 6, 4);
  const cageProngCount = rawProngs >= 5 ? 6 : 4;
  const hasMerchantSign = options.hasMerchantSign !== undefined ? Boolean(options.hasMerchantSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torchHeight, cageProngCount, hasMerchantSign, nightMode, scale: scaleVal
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
    gothic_iron: {
      iron: '#363D47',
      brass: '#C99B49',
      stone: '#6B737E',
      wood: '#7E5230',
      leather: '#543520',
      coal: '#232A34',
      flameCore: '#E0FCFF',
      flameMid: '#00AEFF',
      flameGlow: '#00D4FF',
      signBg: '#3B281B'
    },
    gilded_bazaar: {
      iron: '#423832',
      brass: '#E2B34C',
      stone: '#8D8070',
      wood: '#945F34',
      leather: '#6A3E24',
      coal: '#2A2524',
      flameCore: '#E6FDFF',
      flameMid: '#1C9BFF',
      flameGlow: '#38C6FF',
      signBg: '#4A2E1C'
    },
    arcane_obsidian: {
      iron: '#282E3A',
      brass: '#8DA4BD',
      stone: '#48505E',
      wood: '#523C34',
      leather: '#3B2C28',
      coal: '#1A2230',
      flameCore: '#D6FFFF',
      flameMid: '#00C4FF',
      flameGlow: '#00F0FF',
      signBg: '#232B3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gothic_iron;
  const flameHex = resolveHex(accentColor, pal.flameMid);
  const glowHex = resolveHex(accentColor, pal.flameGlow);

  const S = scaleVal;
  const totalH = torchHeight * S;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.10 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinth1 = 0.34 * S;
  const rPlinth2 = 0.25 * S;
  const rShaft = 0.052 * S;
  const rGrip = 0.068 * S;
  const brazierBaseY = totalH - 0.62 * S;
  const brazierH = 0.24 * S;
  const brazierRimY = brazierBaseY + brazierH;
  const rBowlBot = 0.095 * S;
  const rBowlRim = 0.245 * S;
  const cageH = 0.34 * S;
  const rCageMid = 0.275 * S;
  const rCageTop = 0.205 * S;
  const flameBaseY = brazierRimY - 0.025 * S;
  const flameH = 0.42 * S;
  const rFlame = 0.125 * S;
  const signMountY = plinthTopY + (brazierBaseY - plinthTopY) * 0.66;
  const signArmSpan = 0.44 * S;
  const signW = 0.30 * S;
  const signH = 0.26 * S;
  const signThick = 0.030 * S;
  const flaskY = plinthTopY + (brazierBaseY - plinthTopY) * 0.36;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, rPlinth1, rPlinth2,
    rShaft, rGrip, brazierBaseY, brazierH, brazierRimY,
    rBowlBot, rBowlRim, cageH, rCageMid, rCageTop,
    flameBaseY, flameH, rFlame, signMountY, signArmSpan,
    signW, signH, signThick, flaskY
  });

  const roughMetal = clamp(roleProfile?.roughnessLadder?.metal, 0.24, 0.36, 0.32);
  const matIron = makeMat('mat_torch_iron', 'metal_hardware', {
    color: pal.iron, roughness: roughMetal, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_torch_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matStone = makeMat('mat_torch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_torch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCoal = makeMat('mat_torch_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.95,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.04,
    transparent: true, opacity: 0.56, depthWrite: false, transparentLayer: 'outer',
    emissive: flameHex, emissiveIntensity: nightMode ? 1.70 : 0.80,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.80,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.70,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_flame_ember', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 2.2, pulseAmpRange: [0.88, 1.15] });
  registerMaterialEffect(matFlameHalo, { pulseHz: 2.6, pulseAmpRange: [0.78, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gothic_iron;
    const fHex = rHex(applied.accentColor, p.flameMid);
    const gHex = rHex(applied.accentColor, p.flameGlow);
    if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
    if (matByName.mat_torch_brass) matByName.mat_torch_brass.color.set(p.brass);
    if (matByName.mat_torch_stone) matByName.mat_torch_stone.color.set(p.stone);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_coal) matByName.mat_torch_coal.color.set(p.coal);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.95);
      setNightEmissive(matByName.mat_flame_core, gHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.80);
      setNightEmissive(matByName.mat_flame_halo, gHex, 1.70);
    }
    if (matByName.mat_flame_ember) {
      matByName.mat_flame_ember.color.set(gHex);
      setDayEmissive(matByName.mat_flame_ember, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_ember, gHex, 1.55);
    }
  });

  // 1. Stepped Octagonal Stone Plinth + Wrought-Iron Claw Buttresses
  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth1), L.plinthH1, 0.014 * S,
    { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinth1 = markNamedPart(makeMesh('torch_plinth_base', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth2), L.plinthH2, 0.012 * S,
    { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const plinth2 = markNamedPart(makeMesh('torch_plinth_tier', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const collarBaseGeo = makeLatheProfile([
    [0, 0],
    [0.135 * S, 0],
    [0.140 * S, 0.025 * S],
    [0.105 * S, 0.055 * S],
    [0.082 * S, 0.090 * S],
    [0, 0.090 * S]
  ], lodSeg(16, 10));
  const collarBase = makeMesh('torch_iron_collar_base', collarBaseGeo, matIron);
  collarBase.position.set(0, L.plinthTopY - 0.016 * S, 0);
  animGroup.add(collarBase);
  collarBaseGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const footAnchorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.024 * S], [0.032 * S, -0.024 * S], [0.024 * S, 0.026 * S], [-0.024 * S, 0.026 * S]],
    0.026 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const clawPts = [
      [cx * (L.rShaft * 0.85), L.plinthTopY + 0.24 * S, cz * (L.rShaft * 0.85)],
      [cx * 0.145 * S, L.plinthTopY + 0.14 * S, cz * 0.145 * S],
      [cx * 0.215 * S, L.plinthTopY + 0.02 * S, cz * 0.215 * S],
      [cx * 0.265 * S, L.plinthH1 - 0.012 * S, cz * 0.265 * S]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.018 * S, 0.022 * S, 0.020 * S, 0.024 * S], lodSeg(12, 8), 6, {
      profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
    });
    const clawMesh = makeMesh(`torch_buttress_claw_${i + 1}`, clawGeo, matIron);
    animGroup.add(clawMesh);
    clawGeo.dispose();

    const anchor = makeMesh(`torch_claw_pad_${i + 1}`, footAnchorGeo, matBrass);
    anchor.position.set(cx * 0.265 * S, L.plinthH1 + 0.006 * S, cz * 0.265 * S);
    anchor.rotation.y = -ang;
    animGroup.add(anchor);

    const rv = makeMesh(`torch_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(cx * 0.138 * S, L.plinthTopY + 0.018 * S, cz * 0.138 * S);
    animGroup.add(rv);
  }
  footAnchorGeo.dispose();

  // 2. Central Wrought-Iron Shaft, Turned Wooden Grip & Decorative Collars
  const shaftBotY = L.plinthTopY + 0.04 * S;
  const shaftTopY = L.brazierBaseY + 0.03 * S;
  const shaftSpan = shaftTopY - shaftBotY;
  const shaftGeo = makeLatheProfile([
    [0, shaftBotY],
    [L.rShaft * 1.18, shaftBotY],
    [L.rShaft * 1.05, shaftBotY + shaftSpan * 0.18],
    [L.rShaft * 0.96, shaftBotY + shaftSpan * 0.42],
    [L.rShaft * 0.92, shaftBotY + shaftSpan * 0.72],
    [L.rShaft * 1.12, shaftBotY + shaftSpan * 0.88],
    [L.rShaft * 1.45, shaftTopY],
    [0, shaftTopY]
  ], lodSeg(16, 10));
  const shaftMesh = markNamedPart(makeMesh('torch_main_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const gripBotY = shaftBotY + shaftSpan * 0.26;
  const gripTopY = shaftBotY + shaftSpan * 0.56;
  const gripGeo = makeLatheProfile([
    [0, gripBotY],
    [L.rGrip * 0.92, gripBotY],
    [L.rGrip, gripBotY + (gripTopY - gripBotY) * 0.22],
    [L.rGrip * 1.04, gripBotY + (gripTopY - gripBotY) * 0.50],
    [L.rGrip, gripBotY + (gripTopY - gripBotY) * 0.78],
    [L.rGrip * 0.92, gripTopY],
    [0, gripTopY]
  ], lodSeg(16, 10));
  const gripMesh = markNamedPart(makeMesh('torch_wood_grip', gripGeo, matWood));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rGrip * 1.04, 0.015 * S, 8, lodSeg(18, 12));
  const ringYs = [gripBotY + 0.012 * S, gripTopY - 0.012 * S, shaftBotY + shaftSpan * 0.82];
  for (let i = 0; i < ringYs.length; i++) {
    const rMesh = makeMesh(`torch_shaft_collar_${i + 1}`, ringGeo, matBrass);
    rMesh.rotation.x = Math.PI * 0.5;
    rMesh.position.set(0, ringYs[i], 0);
    if (i === 2) rMesh.scale.set(0.92, 0.92, 1.0);
    animGroup.add(rMesh);
  }
  ringGeo.dispose();

  // Back-3/4 Polish: Rear Oil Flask & Leather Holster Strap on -Z Side
  const strapGeo = new THREE.TorusGeometry(L.rGrip * 1.06, 0.012 * S, 6, lodSeg(16, 10));
  const flaskStrap = makeMesh('torch_rear_flask_strap', strapGeo, matLeather);
  flaskStrap.rotation.x = Math.PI * 0.5;
  flaskStrap.position.set(0, L.flaskY, 0);
  animGroup.add(flaskStrap);
  strapGeo.dispose();

  const flaskGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.048 * S, 0.032 * S],
    [0.046 * S, 0.088 * S],
    [0.022 * S, 0.118 * S],
    [0.026 * S, 0.142 * S],
    [0.018 * S, 0.148 * S],
    [0, 0.148 * S]
  ], lodSeg(12, 8));
  const oilFlask = markNamedPart(makeMesh('torch_oil_flask', flaskGeo, matBrass));
  oilFlask.position.set(0, L.flaskY - 0.068 * S, -(L.rGrip + 0.034 * S));
  oilFlask.rotation.x = 0.09;
  animGroup.add(oilFlask);
  flaskGeo.dispose();

  const corkGeo = new THREE.CylinderGeometry(0.015 * S, 0.013 * S, 0.026 * S, 8);
  const flaskCork = makeMesh('torch_flask_cork', corkGeo, matWood);
  flaskCork.position.set(0, L.flaskY + 0.088 * S, -(L.rGrip + 0.022 * S));
  flaskCork.rotation.x = 0.09;
  animGroup.add(flaskCork);
  corkGeo.dispose();

  // 3. Flared Cast-Iron Brazier Bowl, Supporting Ribs & Coal Bed
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlBot, 0],
    [L.rBowlBot * 1.32, L.brazierH * 0.28],
    [L.rBowlRim * 0.88, L.brazierH * 0.68],
    [L.rBowlRim * 1.06, L.brazierH * 0.90],
    [L.rBowlRim * 1.08, L.brazierH],
    [L.rBowlRim * 0.86, L.brazierH],
    [L.rBowlRim * 0.72, L.brazierH * 0.56],
    [0, L.brazierH * 0.52]
  ], lodSeg(20, 12));
  const bowlMesh = markNamedPart(makeMesh('torch_brazier_bowl', bowlGeo, matIron));
  bowlMesh.position.set(0, L.brazierBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bowlRimRingGeo = new THREE.TorusGeometry(L.rBowlRim * 1.04, 0.016 * S, 8, lodSeg(20, 12));
  const bowlRimRing = makeMesh('torch_brazier_rim_band', bowlRimRingGeo, matBrass);
  bowlRimRing.rotation.x = Math.PI * 0.5;
  bowlRimRing.position.set(0, L.brazierRimY - 0.014 * S, 0);
  animGroup.add(bowlRimRing);
  bowlRimRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    const ribPts = [
      [cx * L.rShaft * 0.95, L.brazierBaseY - 0.14 * S, cz * L.rShaft * 0.95],
      [cx * L.rBowlRim * 0.68, L.brazierBaseY + L.brazierH * 0.25, cz * L.rBowlRim * 0.68],
      [cx * L.rBowlRim * 1.02, L.brazierRimY - 0.02 * S, cz * L.rBowlRim * 1.02]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.017 * S, 0.014 * S], lodSeg(10, 6), 6, {
      profile: 'rect', aspect: 1.2, normalHint: [0, 1, 0], capEnds: true
    });
    const ribMesh = makeMesh(`torch_bowl_bracket_${i + 1}`, ribGeo, matBrass);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const coalMoundGeo = makeFaceted(makeSmoothBlob(L.rBowlRim * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11
  }));
  const coalMound = markNamedPart(makeMesh('torch_coal_bed', coalMoundGeo, matCoal));
  coalMound.position.set(0, L.brazierRimY - 0.045 * S, 0);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const dist = (0.065 + (i % 2) * 0.048) * S;
    const chunk = makeMesh(`torch_glowing_ember_${i + 1}`, emberChunkGeo, matEmber, false);
    chunk.position.set(Math.cos(a) * dist, L.brazierRimY - 0.012 * S, Math.sin(a) * dist);
    chunk.rotation.set(rand() * 1.2, a, rand() * 1.2);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  // 4. Ornate Gothic Brazier Cage Prongs & Crown Ring (cageProngCount: 4 or 6)
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0.016 * S],
    [0.024 * S, 0.036 * S],
    [0.010 * S, 0.072 * S],
    [0, 0.092 * S]
  ], 6)));

  for (let i = 0; i < cageProngCount; i++) {
    const a = (i / cageProngCount) * Math.PI * 2;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    const prongPts = [
      [cx * L.rBowlRim * 0.96, L.brazierRimY - 0.020 * S, cz * L.rBowlRim * 0.96],
      [cx * L.rCageMid, L.brazierRimY + L.cageH * 0.42, cz * L.rCageMid],
      [cx * L.rCageTop, L.brazierRimY + L.cageH * 0.92, cz * L.rCageTop],
      [cx * (L.rCageTop + 0.022 * S), L.brazierRimY + L.cageH + 0.012 * S, cz * (L.rCageTop + 0.022 * S)]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], lodSeg(12, 8), 6, {
      profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
    });
    const prongMesh = markNamedPart(makeMesh(`torch_cage_prong_${i + 1}`, prongGeo, matIron));
    animGroup.add(prongMesh);
    prongGeo.dispose();

    const finial = makeMesh(`torch_cage_finial_${i + 1}`, finialGeo, matBrass);
    finial.position.set(cx * (L.rCageTop + 0.020 * S), L.brazierRimY + L.cageH + 0.002 * S, cz * (L.rCageTop + 0.020 * S));
    animGroup.add(finial);

    const rv = makeMesh(`torch_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(cx * (L.rBowlRim * 1.07), L.brazierRimY - 0.014 * S, cz * (L.rBowlRim * 1.07));
    animGroup.add(rv);
  }
  finialGeo.dispose();
  rivetGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rCageTop, 0.013 * S, 8, lodSeg(20, 12));
  const crownRing = markNamedPart(makeMesh('torch_cage_crown_ring', crownRingGeo, matIron));
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.brazierRimY + L.cageH * 0.90, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  // 5. Layered Blue Merchant Flame under `core_pivot`
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014, bobHz: 1.5 }
  }));

  const flameMainGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.85, L.flameH * 0.08],
    [L.rFlame, L.flameH * 0.26],
    [L.rFlame * 0.84, L.flameH * 0.52],
    [L.rFlame * 0.48, L.flameH * 0.78],
    [L.rFlame * 0.16, L.flameH * 0.94],
    [0, L.flameH]
  ], lodSeg(16, 10));
  const flamePair = makeVolumetricShellPair('torch_blue_flame', flameMainGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.68,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(flamePair.group);
  flameMainGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const hScale = 0.72 + i * 0.12;
    const swirl = 0.55;
    const wispPts = [
      [Math.cos(a) * L.rFlame * 0.52, L.flameH * 0.08, Math.sin(a) * L.rFlame * 0.52],
      [Math.cos(a + swirl * 0.5) * L.rFlame * 0.78, L.flameH * 0.36 * hScale, Math.sin(a + swirl * 0.5) * L.rFlame * 0.78],
      [Math.cos(a + swirl) * L.rFlame * 0.38, L.flameH * 0.76 * hScale, Math.sin(a + swirl) * L.rFlame * 0.38],
      [Math.cos(a + swirl * 1.4) * L.rFlame * 0.08, L.flameH * 1.06 * hScale, Math.sin(a + swirl * 1.4) * L.rFlame * 0.08]
    ];
    const wispGeo = makeTaperedTube(wispPts, [0.028 * S, 0.032 * S, 0.018 * S, 0.004 * S], lodSeg(10, 6), 6, {
      profile: 'round', capEnds: true
    });
    const wispMesh = makeMesh(`torch_flame_wisp_${i + 1}`, wispGeo, matFlameCore, false);
    corePivot.add(wispMesh);
    wispGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
  const sparkCoords = [
    [0.095 * S, L.flameH * 1.06, 0.045 * S],
    [-0.082 * S, L.flameH * 1.18, -0.055 * S],
    [0.025 * S, L.flameH * 1.28, -0.068 * S]
  ];
  for (let i = 0; i < sparkCoords.length; i++) {
    const sp = makeMesh(`torch_flame_spark_${i + 1}`, sparkGeo, matEmber, false);
    sp.position.set(sparkCoords[i][0], sparkCoords[i][1], sparkCoords[i][2]);
    sp.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    sp.userData.allowFloat = true;
    corePivot.add(sp);
  }
  sparkGeo.dispose();

  // 6. Optional Hanging Merchant Trade Sign (hasMerchantSign structure knob)
  let signBoardMesh = null;
  if (hasMerchantSign) {
    const signBracketCollarGeo = new THREE.TorusGeometry(L.rShaft * 1.12, 0.016 * S, 8, lodSeg(16, 10));
    const signCollar = makeMesh('merchant_sign_collar', signBracketCollarGeo, matIron);
    signCollar.rotation.x = Math.PI * 0.5;
    signCollar.position.set(0, L.signMountY, 0);
    animGroup.add(signCollar);
    signBracketCollarGeo.dispose();

    const armPts = [
      [L.rShaft * 0.7, L.signMountY, 0],
      [L.signArmSpan * 0.45, L.signMountY + 0.02 * S, 0],
      [L.signArmSpan * 0.95, L.signMountY + 0.01 * S, 0],
      [L.signArmSpan + 0.04 * S, L.signMountY + 0.048 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.008 * S], lodSeg(12, 8), 6, {
      profile: 'rect', aspect: 1.2, normalHint: [0, 1, 0], capEnds: true
    });
    const armMesh = markNamedPart(makeMesh('merchant_sign_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const bracePts = [
      [L.rShaft * 0.75, L.signMountY - 0.16 * S, 0],
      [L.signArmSpan * 0.24, L.signMountY - 0.06 * S, 0],
      [L.signArmSpan * 0.52, L.signMountY + 0.012 * S, 0]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.012 * S, 0.011 * S, 0.011 * S], lodSeg(10, 6), 6, {
      profile: 'round', capEnds: true
    });
    const braceMesh = makeMesh('merchant_sign_brace', braceGeo, matBrass);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const signCenterX = L.signArmSpan * 0.64;
    const chainTopY = L.signMountY + 0.012 * S;
    const signTopY = L.signMountY - 0.095 * S;
    const chainXs = [signCenterX - L.signW * 0.30, signCenterX + L.signW * 0.30];
    for (let i = 0; i < chainXs.length; i++) {
      makeStrutBetween(
        `merchant_sign_chain_${i + 1}`,
        [chainXs[i], chainTopY, 0],
        [chainXs[i], signTopY, 0],
        0.008 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const hw = L.signW * 0.5;
    const hh = L.signH * 0.5;
    const shieldPts = [
      [-hw, hh],
      [hw, hh],
      [hw, -hh * 0.45],
      [0, -hh],
      [-hw, -hh * 0.45]
    ];
    const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      shieldPts, L.signThick, 0.007 * S,
      { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ));
    signBoardMesh = markNamedPart(makeMesh('merchant_sign_board', signGeo, matWood));
    signBoardMesh.position.set(signCenterX, signTopY - hh + 0.008 * S, 0);
    animGroup.add(signBoardMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_merchant_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      // Stylized balance scale & blue flame crest
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.24);
      ctx2d.lineTo(w * 0.5, h * 0.62);
      ctx2d.moveTo(w * 0.26, h * 0.34);
      ctx2d.lineTo(w * 0.74, h * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#00C8FF';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.24, 16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.26, h * 0.50, 18, 0, Math.PI);
      ctx2d.arc(w * 0.74, h * 0.50, 18, 0, Math.PI);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF3D1';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MERCHANT', w * 0.5, h * 0.80, w - 48);
    }, {
      width: 256,
      height: 256,
      roughness: 0.38,
      metalness: 0.18,
      dayEmissive: flameHex,
      dayEmissiveIntensity: 0.08,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 0.32
    });

    mountSurfaceDecal('merchant_sign_front_decal', signBoardMesh, matSignDecal, [L.signW * 0.76, L.signH * 0.68], {
      face: '+z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('merchant_sign_back_decal', signBoardMesh, matSignDecal, [L.signW * 0.76, L.signH * 0.68], {
      face: '-z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', corePivot, [0, L.flameH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth1 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.brazierRimY + L.cageH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinth1, plinth2], {
    name: 'col_torch_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, bowlMesh, crownRing], {
    name: 'col_torch_shaft',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (signBoardMesh) {
    addAutoCollider(signBoardMesh, {
      name: 'col_merchant_sign',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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