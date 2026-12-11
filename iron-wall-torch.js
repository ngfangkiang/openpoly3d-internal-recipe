// Asset: iron_wall_torch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted forged iron dungeon sconce with sculpted backplate, S-scroll bracket, leather-wrapped oak shaft, and modular brazier cage.

export const meta = {
  id: 'iron_wall_torch',
  name: 'Iron Wall Torch',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'toggleable_flame', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'wall', 'sconce', 'iron', 'lamp', 'medieval', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Center of brazier cup for dynamic fire particles, smoke plumes, or arcane flame VFX',
    wall_mount: 'Rear iron backplate mounting anchor flush against dungeon stone or timber walls',
    bottom_chain: 'Lower forged hanging ring beneath the escutcheon for chains or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_dungeon',
      options: ['forged_dungeon', 'royal_brass', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torchHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'crowned_brazier',
      options: ['crowned_brazier', 'open_cup', 'spired_cage']
    },
    isLit: {
      type: 'boolean',
      group: 'state',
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
      label: 'Dungeon Crowned Sconce',
      values: { colorway: 'forged_dungeon', accentColor: '', torchHeight: 0.78, cageStyle: 'crowned_brazier', isLit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Unlit Crypt Torch',
      values: { colorway: 'forged_dungeon', accentColor: '', torchHeight: 0.58, cageStyle: 'open_cup', isLit: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Spired Sconce',
      values: { colorway: 'royal_brass', accentColor: '', torchHeight: 1.05, cageStyle: 'spired_cage', isLit: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Night Brazier',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', torchHeight: 0.85, cageStyle: 'crowned_brazier', isLit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crimson Keep Lantern Torch',
      values: { colorway: 'royal_brass', accentColor: '#FF3B6B', torchHeight: 0.72, cageStyle: 'spired_cage', isLit: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'standing_iron_brazier',
    'hanging_dungeon_lantern',
    'stone_wall_banner',
    'forged_iron_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_dungeon', 'royal_brass', 'arcane_obsidian'], 'forged_dungeon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchHeight = clamp(options.torchHeight, 0.58, 1.05, 0.78);
  const cageStyle = pick(options.cageStyle, ['crowned_brazier', 'open_cup', 'spired_cage'], 'crowned_brazier');
  const isLit = options.isLit !== undefined ? Boolean(options.isLit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torchHeight, cageStyle, isLit, nightMode, scale: scaleVal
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
    forged_dungeon: {
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#8C5B32',
      leather: '#5A3A22',
      coal: '#262A30',
      flameCore: '#FFF0A8',
      flameOuter: '#FF8C1A',
      ember: '#FF551A'
    },
    royal_brass: {
      iron: '#484D56',
      brass: '#E2B452',
      wood: '#7A4926',
      leather: '#6B2F2B',
      coal: '#2A282B',
      flameCore: '#FFF4B8',
      flameOuter: '#FF9E2C',
      ember: '#FF6224'
    },
    arcane_obsidian: {
      iron: '#2B303B',
      brass: '#95A6BA',
      wood: '#4E3B33',
      leather: '#352C3D',
      coal: '#1F232C',
      flameCore: '#B8F7FF',
      flameOuter: '#00C8FF',
      ember: '#0090E8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_dungeon;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameCoreHex = accentColor ? '#FFF6E5' : pal.flameCore;

  const S = scaleVal;
  const hUnit = torchHeight * S;
  const bpW = 0.22 * S;
  const bpH = 0.44 * S;
  const bpDepth = 0.030 * S;
  const bossDepth = 0.016 * S;
  const bpCenterY = hUnit * 0.44;
  const armY = bpCenterY + 0.065 * S;
  const armZ = bpDepth + 0.145 * S;
  const tiltRad = 0.34;
  const shaftLen = hUnit * 0.60;
  const shaftBotY = -shaftLen * 0.48;
  const shaftTopY = shaftLen * 0.52;
  const rShaftBot = 0.024 * S;
  const rShaftMid = 0.032 * S;
  const rShaftTop = 0.044 * S;
  const cupH = 0.145 * S;
  const rCupBase = 0.046 * S;
  const rCupRim = 0.112 * S;
  const cupTopY = shaftTopY + cupH;
  const rBolt = 0.014 * S;
  const rRing = 0.036 * S;
  const cageH = 0.175 * S;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, hUnit, bpW, bpH, bpDepth, bossDepth, bpCenterY,
    armY, armZ, tiltRad, shaftLen, shaftBotY, shaftTopY,
    rShaftBot, rShaftMid, rShaftTop, cupH, rCupBase, rCupRim,
    cupTopY, rBolt, rRing, cageH, sm
  });

  const weatherMode = roleProfile.weatheringPreset || 'subtle';
  const matIron = makeMat('mat_torch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal', weathering: weatherMode
  });
  const matBrass = makeMat('mat_torch_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', weathering: weatherMode
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microKind: 'wood', weathering: weatherMode
  });
  const matLeather = makeMat('mat_torch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.03,
    microKind: 'leather', weathering: weatherMode
  });
  const matCoal = makeMat('mat_torch_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.90, metalness: 0.02,
    microKind: 'stone'
  });

  const dayCoreInt = isLit ? 0.95 : 0.0;
  const nightCoreInt = isLit ? 1.85 : 0.0;
  const dayOuterInt = isLit ? 0.65 : 0.0;
  const nightOuterInt = isLit ? 1.45 : 0.0;
  const dayEmberInt = isLit ? 0.45 : 0.04;
  const nightEmberInt = isLit ? 1.25 : 0.08;

  const matEmber = makeMat('mat_torch_ember', 'emissive_core', {
    color: isLit ? emberHex : pal.coal,
    roughness: isLit ? 0.22 : 0.86,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? nightEmberInt : dayEmberInt,
    dayEmissive: emberHex,
    dayEmissiveIntensity: dayEmberInt,
    nightEmissive: emberHex,
    nightEmissiveIntensity: nightEmberInt,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_torch_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.14,
    metalness: 0.02,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? nightCoreInt : dayCoreInt,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: dayCoreInt,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: nightCoreInt
  });
  const matFlameOuter = makeMat('mat_torch_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.16,
    metalness: 0.02,
    transparent: true,
    opacity: 0.80,
    depthWrite: false,
    renderOrder: 4,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? nightOuterInt : dayOuterInt,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: dayOuterInt,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: nightOuterInt,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_dungeon;
    const hasAccent = typeof applied.accentColor === 'string' && applied.accentColor.trim().length > 0;
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const fEmber = rHex(applied.accentColor, p.ember);
    const fCore = hasAccent ? '#FFF6E5' : p.flameCore;
    const lit = applied.isLit !== undefined ? Boolean(applied.isLit) : true;

    if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
    if (matByName.mat_torch_brass) matByName.mat_torch_brass.color.set(p.brass);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_coal) matByName.mat_torch_coal.color.set(p.coal);

    if (matByName.mat_torch_ember) {
      matByName.mat_torch_ember.color.set(lit ? fEmber : p.coal);
      setDayEmissive(matByName.mat_torch_ember, fEmber, lit ? 0.45 : 0.04);
      setNightEmissive(matByName.mat_torch_ember, fEmber, lit ? 1.25 : 0.08);
    }
    if (matByName.mat_torch_flame_core) {
      matByName.mat_torch_flame_core.color.set(fCore);
      setDayEmissive(matByName.mat_torch_flame_core, fCore, lit ? 0.95 : 0.0);
      setNightEmissive(matByName.mat_torch_flame_core, fCore, lit ? 1.85 : 0.0);
    }
    if (matByName.mat_torch_flame_outer) {
      matByName.mat_torch_flame_outer.color.set(fOuter);
      setDayEmissive(matByName.mat_torch_flame_outer, fOuter, lit ? 0.65 : 0.0);
      setNightEmissive(matByName.mat_torch_flame_outer, fOuter, lit ? 1.45 : 0.0);
    }
  });

  // 1. Wall Backplate Escutcheon (flush rear face at z = 0)
  const backplateGroup = makeGroup('torch_backplate_group');
  animGroup.add(backplateGroup);

  const halfW = L.bpW * 0.5;
  const halfH = L.bpH * 0.5;
  const shieldPts = [
    [0, halfH],
    [halfW * 0.68, halfH * 0.84],
    [halfW, halfH * 0.45],
    [halfW * 0.84, -halfH * 0.25],
    [halfW * 0.46, -halfH * 0.74],
    [0, -halfH],
    [-halfW * 0.46, -halfH * 0.74],
    [-halfW * 0.84, -halfH * 0.25],
    [-halfW, halfH * 0.45],
    [-halfW * 0.68, halfH * 0.84]
  ];
  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.bpDepth, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('torch_backplate', backplateGeo, matIron));
  backplateMesh.position.set(0, L.bpCenterY, L.bpDepth * 0.5);
  backplateGroup.add(backplateMesh);
  backplateGeo.dispose();

  const bossPts = shieldPts.map(([x, y]) => [x * 0.72, y * 0.72]);
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, L.bossDepth, 0.005 * S, {
    axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2
  }));
  const bossMesh = markNamedPart(makeMesh('torch_backplate_boss', bossGeo, matBrass));
  bossMesh.position.set(0, L.bpCenterY, L.bpDepth + L.bossDepth * 0.5 - 0.003 * S);
  backplateGroup.add(bossMesh);
  bossGeo.dispose();

  // Rear forged mounting strap & recessed slot detail for back_34 inspection
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bpW * 0.54, L.bpH * 0.68, 0.010 * S, 0.004 * S, 1, L.sm));
  const rearStrap = makeMesh('torch_backplate_rear_strap', rearStrapGeo, matIron);
  rearStrap.position.set(0, L.bpCenterY, 0.005 * S);
  backplateGroup.add(rearStrap);
  rearStrapGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBolt, 0)));
  const boltCoords = [
    [-halfW * 0.64, halfH * 0.52],
    [halfW * 0.64, halfH * 0.52],
    [-halfW * 0.48, -halfH * 0.48],
    [halfW * 0.48, -halfH * 0.48]
  ];
  for (let i = 0; i < boltCoords.length; i++) {
    const [bx, by] = boltCoords[i];
    const bolt = makeMesh(`torch_wall_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.bpCenterY + by, L.bpDepth + 0.005 * S);
    bolt.scale.set(1.0, 1.0, 0.65);
    backplateGroup.add(bolt);
  }
  boltGeo.dispose();

  // Crest Medallion Decal on front boss
  const matCrestDecal = makeCanvasDecal('mat_torch_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2A2F38',
      primaryColor: pal.brass,
      accentColor: flameOuterHex
    });
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('torch_backplate_crest', bossMesh, matCrestDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: backplateGroup
  });

  // Bottom Forged Ring Lug + Hanging Ring
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.038 * S, 0.008 * S, 1, L.sm));
  const bottomLug = makeMesh('torch_bottom_ring_lug', lugGeo, matIron);
  bottomLug.position.set(0, L.bpCenterY - halfH + 0.012 * S, L.bpDepth + 0.010 * S);
  backplateGroup.add(bottomLug);
  lugGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, lodSeg(8, 6), lodSeg(16, 10));
  const bottomRing = markNamedPart(makeMesh('torch_bottom_ring', ringGeo, matBrass));
  bottomRing.position.set(0, L.bpCenterY - halfH - L.rRing * 0.72, L.bpDepth + 0.018 * S);
  bottomRing.rotation.x = 0.14;
  backplateGroup.add(bottomRing);
  ringGeo.dispose();

  // 2. Forged Wall Bracket Arm, Collar & S-Scroll Support
  const upperMountZ = L.bpDepth - 0.010 * S;
  const armStrut = markNamedPart(makeStrutBetween(
    'torch_arm_upper',
    [0, L.armY, upperMountZ],
    [0, L.armY, L.armZ],
    [0.020 * S, 0.018 * S],
    matIron,
    { embed: 0.010 * S, radialSeg: lodSeg(10, 6), parent: animGroup }
  ));

  const collarFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, L.sm));
  const upperFlange = makeMesh('torch_arm_flange', collarFlangeGeo, matBrass);
  upperFlange.position.set(0, L.armY, L.bpDepth + 0.008 * S);
  animGroup.add(upperFlange);
  collarFlangeGeo.dispose();

  const scrollPts = [
    [0, L.bpCenterY - halfH * 0.42, upperMountZ],
    [0, L.bpCenterY - halfH * 0.36, L.bpDepth + 0.075 * S],
    [0, L.bpCenterY - halfH * 0.10, L.bpDepth + 0.055 * S],
    [0, L.armY - 0.048 * S, L.armZ - 0.025 * S],
    [0, L.armY - 0.015 * S, L.armZ]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    scrollPts,
    [0.013 * S, 0.012 * S, 0.011 * S, 0.012 * S, 0.014 * S],
    lodSeg(18, 10),
    lodSeg(8, 6),
    { profile: 'strap', aspect: 1.45, normalHint: [1, 0, 0] }
  ));
  const scrollMesh = markNamedPart(makeMesh('torch_arm_scroll', scrollGeo, matIron));
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  // Lower Stabilizer Brace connecting backplate to lower shaft collar
  const lowerShaftWorldY = L.armY - 0.155 * S * Math.cos(L.tiltRad);
  const lowerShaftWorldZ = L.armZ - 0.155 * S * Math.sin(L.tiltRad);
  makeStrutBetween(
    'torch_arm_lower_brace',
    [0, lowerShaftWorldY, upperMountZ],
    [0, lowerShaftWorldY, lowerShaftWorldZ],
    [0.013 * S, 0.013 * S],
    matIron,
    { embed: 0.010 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
  );

  // 3. Tilted Torch Shaft, Leather Grip, Brazier Bowl & Modular Cage
  const torchPivot = makeGroup('torch_assembly_root');
  torchPivot.position.set(0, L.armY, L.armZ);
  animGroup.add(torchPivot);
  const torchBody = makeOffsetGroup(torchPivot, 'torch_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Retaining Iron Ring Collars around Shaft
  const collarRingGeo = new THREE.TorusGeometry(L.rShaftMid + 0.012 * S, 0.013 * S, lodSeg(8, 6), lodSeg(16, 10));
  const upperCollar = markNamedPart(makeMesh('torch_collar_upper', collarRingGeo, matIron));
  upperCollar.rotation.x = Math.PI * 0.5;
  upperCollar.position.set(0, 0, 0);
  torchBody.add(upperCollar);

  const lowerCollar = makeMesh('torch_collar_lower', collarRingGeo, matIron);
  lowerCollar.rotation.x = Math.PI * 0.5;
  lowerCollar.position.set(0, -0.155 * S, 0);
  lowerCollar.scale.set(0.86, 0.86, 0.86);
  torchBody.add(lowerCollar);
  collarRingGeo.dispose();

  // Collar side rivets
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rev = makeMesh(`torch_collar_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rev.position.set(sx * (L.rShaftMid + 0.022 * S), 0, 0);
    torchBody.add(rev);
  }
  rivetGeo.dispose();

  // Tapered Wooden Shaft (Watertight Lathe)
  const shaftProfile = [
    [0, L.shaftBotY],
    [L.rShaftBot * 0.88, L.shaftBotY],
    [L.rShaftBot, L.shaftBotY + 0.04 * S],
    [L.rShaftMid, 0],
    [L.rShaftTop * 0.92, L.shaftTopY - 0.04 * S],
    [L.rShaftTop, L.shaftTopY + 0.015 * S],
    [0, L.shaftTopY + 0.015 * S]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, lodSeg(16, 10));
  const shaftMesh = markNamedPart(makeMesh('torch_wood_shaft', shaftGeo, matWood));
  torchBody.add(shaftMesh);
  shaftGeo.dispose();

  // Spiral Leather Grip Wrap on lower shaft
  const wrapY0 = L.shaftBotY + 0.045 * S;
  const wrapY1 = -0.025 * S;
  const wrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.shaftBotY) / (L.shaftTopY - L.shaftBotY);
      return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * Math.max(0, Math.min(1, t));
    },
    wrapY0,
    wrapY1,
    { turns: 4.5, samples: 40, thickness: 0.006 * S, width: 0.016 * S, embed: 0.0015 * S, profile: 'strap' }
  );
  const wrapMesh = markNamedPart(makeMesh('torch_leather_wrap', wrapGeo, matLeather));
  torchBody.add(wrapMesh);
  wrapGeo.dispose();

  // Forged Iron Pommel Cap at Shaft Base
  const pommelBot = L.shaftBotY - 0.062 * S;
  const pommelProfile = [
    [0, pommelBot],
    [0.012 * S, pommelBot + 0.016 * S],
    [0.028 * S, pommelBot + 0.036 * S],
    [L.rShaftBot * 1.15, L.shaftBotY + 0.018 * S],
    [L.rShaftBot * 1.04, L.shaftBotY + 0.032 * S],
    [0, L.shaftBotY + 0.032 * S]
  ];
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile(pommelProfile, lodSeg(14, 8)));
  const pommelMesh = markNamedPart(makeMesh('torch_pommel', pommelGeo, matIron));
  torchBody.add(pommelMesh);
  pommelGeo.dispose();

  // Flared Iron Brazier Cup (Hollow Top Bowl Cavity)
  const cupBaseY = L.shaftTopY - 0.015 * S;
  const cupProfile = [
    [0, cupBaseY],
    [L.rCupBase * 1.05, cupBaseY],
    [L.rCupBase * 1.24, cupBaseY + L.cupH * 0.22],
    [L.rCupRim * 0.84, cupBaseY + L.cupH * 0.58],
    [L.rCupRim * 1.04, cupBaseY + L.cupH * 0.86],
    [L.rCupRim, L.cupTopY],
    [L.rCupRim * 0.84, L.cupTopY],
    [L.rCupRim * 0.70, cupBaseY + L.cupH * 0.42],
    [0, cupBaseY + L.cupH * 0.36]
  ];
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, lodSeg(18, 12)));
  const cupMesh = markNamedPart(makeMesh('torch_brazier_cup', cupGeo, matIron));
  torchBody.add(cupMesh);
  cupGeo.dispose();

  // Burnished Brass Accent Rim Band & Waist Studs
  const brassRimGeo = new THREE.TorusGeometry(L.rCupRim * 0.96, 0.012 * S, lodSeg(8, 6), lodSeg(20, 12));
  const brassRim = markNamedPart(makeMesh('torch_brazier_rim', brassRimGeo, matBrass));
  brassRim.rotation.x = Math.PI * 0.5;
  brassRim.position.set(0, L.cupTopY - 0.014 * S, 0);
  torchBody.add(brassRim);
  brassRimGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const stud = makeMesh(`torch_brazier_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * L.rCupRim * 0.85, cupBaseY + L.cupH * 0.56, Math.sin(ang) * L.rCupRim * 0.85);
    torchBody.add(stud);
  }
  studGeo.dispose();

  // 4. Modular Structural Variants (cageStyle)
  if (cageStyle === 'crowned_brazier') {
    const prongCount = 4;
    for (let i = 0; i < prongCount; i++) {
      const ang = (i * Math.PI * 2) / prongCount + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const prongPts = [
        [ca * L.rCupRim * 0.88, L.cupTopY - 0.025 * S, sa * L.rCupRim * 0.88],
        [ca * L.rCupRim * 1.06, L.cupTopY + L.cageH * 0.36, sa * L.rCupRim * 1.06],
        [ca * L.rCupRim * 1.18, L.cupTopY + L.cageH * 0.72, sa * L.rCupRim * 1.18]
      ];
      const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        prongPts,
        [0.012 * S, 0.010 * S, 0.005 * S],
        lodSeg(10, 6),
        lodSeg(6, 5),
        { profile: 'strap', aspect: 1.35 }
      ));
      const prong = makeMesh(`torch_crown_prong_${i + 1}`, prongGeo, matIron);
      torchBody.add(prong);
      prongGeo.dispose();
    }
    const crownHoopGeo = new THREE.TorusGeometry(L.rCupRim * 1.04, 0.009 * S, lodSeg(8, 6), lodSeg(20, 12));
    const crownHoop = markNamedPart(makeMesh('torch_crown_hoop', crownHoopGeo, matBrass));
    crownHoop.rotation.x = Math.PI * 0.5;
    crownHoop.position.set(0, L.cupTopY + L.cageH * 0.38, 0);
    torchBody.add(crownHoop);
    crownHoopGeo.dispose();
  } else if (cageStyle === 'spired_cage') {
    const ribCount = 4;
    const topRingY = L.cupTopY + L.cageH * 0.92;
    const rTopRing = L.rCupRim * 0.52;
    for (let i = 0; i < ribCount; i++) {
      const ang = (i * Math.PI * 2) / ribCount + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rCupRim * 0.90, L.cupTopY - 0.020 * S, sa * L.rCupRim * 0.90],
        [ca * L.rCupRim * 1.12, L.cupTopY + L.cageH * 0.42, sa * L.rCupRim * 1.12],
        [ca * rTopRing * 1.04, topRingY, sa * rTopRing * 1.04]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        ribPts,
        [0.011 * S, 0.009 * S, 0.009 * S],
        lodSeg(12, 8),
        lodSeg(6, 5),
        { profile: 'strap', aspect: 1.3 }
      ));
      const rib = makeMesh(`torch_cage_rib_${i + 1}`, ribGeo, matIron);
      torchBody.add(rib);
      ribGeo.dispose();
    }
    const midHoopGeo = new THREE.TorusGeometry(L.rCupRim * 1.09, 0.008 * S, lodSeg(8, 6), lodSeg(20, 12));
    const midHoop = makeMesh('torch_cage_mid_hoop', midHoopGeo, matBrass);
    midHoop.rotation.x = Math.PI * 0.5;
    midHoop.position.set(0, L.cupTopY + L.cageH * 0.42, 0);
    torchBody.add(midHoop);
    midHoopGeo.dispose();

    const capProfile = [
      [0, topRingY - 0.006 * S],
      [rTopRing * 1.18, topRingY - 0.006 * S],
      [rTopRing * 1.12, topRingY + 0.014 * S],
      [rTopRing * 0.45, topRingY + 0.045 * S],
      [0.014 * S, topRingY + 0.078 * S],
      [0, topRingY + 0.098 * S]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, lodSeg(14, 8)));
    const capMesh = markNamedPart(makeMesh('torch_cage_spire_cap', capGeo, matIron));
    torchBody.add(capMesh);
    capGeo.dispose();
  } else {
    // open_cup: chunky riveted lip bosses for clean compact silhouette
    const bossGeo2 = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, L.sm));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const b = makeMesh(`torch_cup_boss_${i + 1}`, bossGeo2, matIron);
      b.position.set(Math.cos(ang) * L.rCupRim * 0.94, L.cupTopY - 0.010 * S, Math.sin(ang) * L.rCupRim * 0.94);
      b.rotation.y = -ang;
      torchBody.add(b);
    }
    bossGeo2.dispose();
  }

  // 5. Charred Coal Mound, Glowing Embers & Stylized Flame
  const coalGeo = makeSmoothBlob(L.rCupRim * 0.68, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 11
  });
  const coalMesh = markNamedPart(makeMesh('torch_ember_bed', coalGeo, matCoal));
  coalMesh.position.set(0, L.cupTopY - 0.020 * S, 0);
  torchBody.add(coalMesh);
  coalGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const emberCoords = [
    [-0.034, 0.008, 0.024],
    [0.036, 0.010, -0.018],
    [0.008, 0.015, 0.032],
    [-0.020, 0.012, -0.030]
  ];
  for (let i = 0; i < emberCoords.length; i++) {
    const [ex, ey, ez] = emberCoords[i];
    const em = makeMesh(`torch_ember_${i + 1}`, emberChunkGeo, matEmber, false);
    em.position.set(ex * S, L.cupTopY - 0.004 * S + ey * S, ez * S);
    em.rotation.set(0.4 * i, 0.8 * i, 0.3 * i);
    torchBody.add(em);
  }
  emberChunkGeo.dispose();

  if (isLit) {
    const flameBaseY = L.cupTopY - 0.006 * S;
    const flameH = cageStyle === 'spired_cage' ? L.cageH * 0.74 : 0.165 * S;

    const coreProfile = [
      [0, flameBaseY],
      [0.032 * S, flameBaseY + flameH * 0.14],
      [0.038 * S, flameBaseY + flameH * 0.32],
      [0.024 * S, flameBaseY + flameH * 0.62],
      [0.008 * S, flameBaseY + flameH * 0.86],
      [0, flameBaseY + flameH * 0.96]
    ];
    const coreGeo = makeLatheProfile(coreProfile, lodSeg(12, 8));
    const flameCore = markNamedPart(makeMesh('torch_flame_core', coreGeo, matFlameCore, false));
    torchBody.add(flameCore);
    coreGeo.dispose();

    const outerPts = [
      [0, flameBaseY - 0.004 * S, 0],
      [0.006 * S, flameBaseY + flameH * 0.32, 0.004 * S],
      [-0.008 * S, flameBaseY + flameH * 0.68, -0.004 * S],
      [0.004 * S, flameBaseY + flameH * 1.12, 0.002 * S]
    ];
    const outerGeo = makeTaperedTube(
      outerPts,
      [0.048 * S, 0.056 * S, 0.032 * S, 0.004 * S],
      lodSeg(12, 8),
      lodSeg(10, 6),
      { profile: 'round' }
    );
    const flameOuter = markNamedPart(makeMesh('torch_flame_outer', outerGeo, matFlameOuter, false));
    torchBody.add(flameOuter);
    outerGeo.dispose();

    const lickOffsets = [
      { ang: 0.4, r: 0.032 * S, h: flameH * 0.72, lean: 0.018 * S },
      { ang: 2.5, r: 0.030 * S, h: flameH * 0.64, lean: 0.016 * S },
      { ang: 4.6, r: 0.028 * S, h: flameH * 0.58, lean: 0.014 * S }
    ];
    for (let i = 0; i < lickOffsets.length; i++) {
      const lk = lickOffsets[i];
      const ca = Math.cos(lk.ang);
      const sa = Math.sin(lk.ang);
      const lickPts = [
        [ca * lk.r, flameBaseY + 0.006 * S, sa * lk.r],
        [ca * (lk.r + lk.lean), flameBaseY + lk.h * 0.52, sa * (lk.r + lk.lean)],
        [ca * (lk.r * 0.4), flameBaseY + lk.h, sa * (lk.r * 0.4)]
      ];
      const lickGeo = makeTaperedTube(
        lickPts,
        [0.018 * S, 0.014 * S, 0.003 * S],
        lodSeg(8, 5),
        lodSeg(7, 5),
        { profile: 'round' }
      );
      const lickMesh = makeMesh(`torch_flame_lick_${i + 1}`, lickGeo, matFlameOuter, false);
      torchBody.add(lickMesh);
      lickGeo.dispose();
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('flame_fx', torchBody, [0, L.cupTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('wall_mount', backplateGroup, [0, L.bpCenterY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('bottom_chain', backplateGroup, [0, L.bpCenterY - halfH - L.rRing * 1.4, L.bpDepth + 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(backplateGroup, {
    name: 'col_torch_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([armStrut, torchPivot], {
    name: 'col_torch_sconce',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}