// Asset: dungeon_torch_sconce | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted medieval dungeon torch sconce with forged iron shield backplate,
// scrolled cantilever bracket, leather-wrapped oak torch, optional iron flame cage & chain, and volumetric flame.

export const meta = {
  id: 'dungeon_torch_sconce',
  name: 'Dungeon Torch Sconce',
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
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'sconce', 'lamp', 'wall', 'medieval', 'fantasy', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Back face anchor flush against masonry wall (-Z outward into wall)',
    slot_1: 'Brazier ember center for attaching dynamic fire, smoke, or arcane flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_keep', 'crypt_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sconceHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.04
    },
    hasFlameCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWallChain: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Dungeon Sconce',
      values: { colorway: 'forged_iron', accentColor: '', sconceHeight: 0.78, hasFlameCage: true, hasWallChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Torch',
      values: { colorway: 'crypt_bronze', accentColor: '', sconceHeight: 0.58, hasFlameCage: false, hasWallChain: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Keep Brazier Sconce',
      values: { colorway: 'gilded_keep', accentColor: '', sconceHeight: 1.05, hasFlameCage: true, hasWallChain: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Night Sconce',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', sconceHeight: 0.82, hasFlameCage: true, hasWallChain: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Open Torch',
      values: { colorway: 'gilded_keep', accentColor: '#FF3B6B', sconceHeight: 0.90, hasFlameCage: false, hasWallChain: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_iron_brazier',
    'dungeon_wall_banner',
    'dungeon_iron_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_keep', 'crypt_bronze'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sconceHeight = clamp(options.sconceHeight, 0.58, 1.05, 0.78);
  const hasFlameCage = options.hasFlameCage !== undefined ? Boolean(options.hasFlameCage) : true;
  const hasWallChain = options.hasWallChain !== undefined ? Boolean(options.hasWallChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sconceHeight, hasFlameCage, hasWallChain, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    forged_iron:  { stone: '#6D7480', iron: '#3A414A', brass: '#D4A24C', wood: '#7A4F2C', leather: '#4F321E', ember: '#D9481A', flame: '#FF9E2C', flameOuter: '#FF5A1F' },
    gilded_keep:  { stone: '#868078', iron: '#4B4845', brass: '#E8BC52', wood: '#8B5A32', leather: '#633822', ember: '#E6531C', flame: '#FFB338', flameOuter: '#FF6B24' },
    crypt_bronze: { stone: '#5B626A', iron: '#46524B', brass: '#B68B4E', wood: '#5A3E2B', leather: '#3F2C1E', ember: '#C74018', flame: '#FF8C24', flameOuter: '#E84A1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.flameOuter);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = sconceHeight * S;
  const plateW = 0.22 * S;
  const plateH = totalH * 0.56;
  const stoneD = 0.028 * S;
  const ironD = 0.022 * S;
  const wallFrontZ = stoneD + ironD;
  const armReach = 0.23 * S;
  const tiltRad = 0.29;
  const ringLowerY = -plateH * 0.16;
  const ringSpan = totalH * 0.21;
  const ringUpperY = ringLowerY + ringSpan * Math.cos(tiltRad);
  const ringUpperZ = armReach + ringSpan * Math.sin(tiltRad);
  const shaftBotY = -totalH * 0.22;
  const shaftTopY = totalH * 0.42;
  const rShaftBot = 0.021 * S;
  const rShaftTop = 0.036 * S;
  const rBrazier = 0.092 * S;
  const brazierBaseY = shaftTopY - 0.03 * S;
  const brazierRimY = shaftTopY + 0.095 * S;
  const emberLocalY = brazierRimY - 0.012 * S;
  const flameY = ringLowerY + emberLocalY * Math.cos(tiltRad);
  const flameZ = armReach + emberLocalY * Math.sin(tiltRad);
  const rCrest = 0.052 * S;
  const rFlame = 0.048 * S;
  const flameH = 0.175 * S;

  const L = strictLayout({
    S, totalH, plateW, plateH, stoneD, ironD, wallFrontZ, armReach, tiltRad,
    ringLowerY, ringSpan, ringUpperY, ringUpperZ,
    shaftBotY, shaftTopY, rShaftBot, rShaftTop, rBrazier,
    brazierBaseY, brazierRimY, emberLocalY, flameY, flameZ,
    rCrest, rFlame, flameH, hasFlameCage, hasWallChain
  });

  const matStone = makeMat('mat_sconce_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_sconce_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sconce_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matLeather = makeMat('mat_torch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matEmber = makeMat('mat_torch_ember', 'emissive_core', {
    color: emberHex, roughness: 0.44, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_torch_flame_core', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.95,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_torch_flame_halo', 'emissive_core', {
    color: haloHex, roughness: 0.18, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.62 : 0.48, depthWrite: false, side: THREE.FrontSide,
    emissive: haloHex, emissiveIntensity: nightMode ? 1.45 : 0.75,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.75,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.flameOuter);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_sconce_stone) matByName.mat_sconce_stone.color.set(p.stone);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_brass) matByName.mat_sconce_brass.color.set(p.brass);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_ember) {
      matByName.mat_torch_ember.color.set(eHex);
      setDayEmissive(matByName.mat_torch_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_torch_ember, eHex, 1.25);
    }
    if (matByName.mat_torch_flame_core) {
      setDayEmissive(matByName.mat_torch_flame_core, fHex, 0.95);
      setNightEmissive(matByName.mat_torch_flame_core, fHex, 1.85);
    }
    if (matByName.mat_torch_flame_halo) {
      matByName.mat_torch_flame_halo.color.set(hHex);
      matByName.mat_torch_flame_halo.opacity = applied.nightMode ? 0.62 : 0.48;
      setDayEmissive(matByName.mat_torch_flame_halo, hHex, 0.75);
      setNightEmissive(matByName.mat_torch_flame_halo, hHex, 1.45);
    }
  });

  const plateGroup = markNamedPart(new THREE.Group());
  plateGroup.name = 'sconce_wall_plate_group';
  animGroup.add(plateGroup);

  const hwS = L.plateW * 0.56;
  const hhS = L.plateH * 0.54;
  const stonePts = [
    [0, hhS],
    [hwS * 0.85, hhS * 0.72],
    [hwS, hhS * 0.25],
    [hwS * 0.90, -hhS * 0.45],
    [hwS * 0.52, -hhS * 0.82],
    [0, -hhS],
    [-hwS * 0.52, -hhS * 0.82],
    [-hwS * 0.90, -hhS * 0.45],
    [-hwS, hhS * 0.25],
    [-hwS * 0.85, hhS * 0.72]
  ];
  const stoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stonePts, L.stoneD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const stonePlinth = markNamedPart(makeMesh('sconce_stone_plinth', stoneGeo, matStone));
  stonePlinth.position.set(0, 0, L.stoneD * 0.5);
  plateGroup.add(stonePlinth);
  stoneGeo.dispose();

  const hwI = L.plateW * 0.46;
  const hhI = L.plateH * 0.46;
  const ironPts = [
    [0, hhI],
    [hwI * 0.82, hhI * 0.74],
    [hwI, hhI * 0.24],
    [hwI * 0.86, -hhI * 0.44],
    [hwI * 0.48, -hhI * 0.80],
    [0, -hhI],
    [-hwI * 0.48, -hhI * 0.80],
    [-hwI * 0.86, -hhI * 0.44],
    [-hwI, hhI * 0.24],
    [-hwI * 0.82, hhI * 0.74]
  ];
  const ironPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ironPts, L.ironD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const ironPlate = markNamedPart(makeMesh('sconce_iron_plate', ironPlateGeo, matIron));
  ironPlate.position.set(0, 0, L.stoneD + L.ironD * 0.5);
  plateGroup.add(ironPlate);
  ironPlateGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.012 * S, 0.036 * S],
    [0.020 * S, 0.054 * S],
    [0.009 * S, 0.082 * S],
    [0, 0.102 * S]
  ], 10));
  const finialTop = markNamedPart(makeMesh('sconce_finial_top', finialGeo, matIron));
  finialTop.position.set(0, hhI - 0.014 * S, L.stoneD + L.ironD * 0.5);
  plateGroup.add(finialTop);

  const finialBot = markNamedPart(makeMesh('sconce_finial_bot', finialGeo, matIron));
  finialBot.rotation.z = Math.PI;
  finialBot.position.set(0, -hhI + 0.014 * S, L.stoneD + L.ironD * 0.5);
  plateGroup.add(finialBot);
  finialGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const rivetCoords = [
    [-hwI * 0.68, hhI * 0.54],
    [hwI * 0.68, hhI * 0.54],
    [-hwI * 0.62, -hhI * 0.42],
    [hwI * 0.62, -hhI * 0.42]
  ];
  for (const [idx, [rx, ry]] of rivetCoords.entries()) {
    const rivet = makeMesh(`sconce_plate_rivet_${idx + 1}`, rivetGeo, matBrass);
    rivet.scale.set(1, 1, 0.65);
    rivet.position.set(rx, ry, L.wallFrontZ + 0.004 * S);
    plateGroup.add(rivet);
  }
  rivetGeo.dispose();

  const crestBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrest, 0],
    [L.rCrest * 0.96, 0.012 * S],
    [L.rCrest * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], 16));
  const crestBoss = markNamedPart(makeMesh('sconce_crest_boss', crestBossGeo, matBrass));
  crestBoss.rotation.x = Math.PI * 0.5;
  crestBoss.position.set(0, hhI * 0.42, L.wallFrontZ - 0.004 * S);
  plateGroup.add(crestBoss);
  crestBossGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_sconce_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2D323A',
      primaryColor: '#D4A24C',
      accentColor: '#FF9E2C'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('sconce_crest_decal', crestBoss, matCrestDecal, [L.rCrest * 1.56, L.rCrest * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateGroup
  });

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.032 * S, 0.008 * S, 2, 2.4));
  const wallCollarUpper = markNamedPart(makeMesh('sconce_arm_collar_upper', collarGeo, matIron));
  wallCollarUpper.position.set(0, L.ringUpperY, L.wallFrontZ + 0.008 * S);
  plateGroup.add(wallCollarUpper);

  const wallCollarLower = makeMesh('sconce_arm_collar_lower', collarGeo, matIron);
  wallCollarLower.scale.set(0.86, 0.86, 0.90);
  wallCollarLower.position.set(0, L.ringLowerY - 0.055 * S, L.wallFrontZ + 0.006 * S);
  plateGroup.add(wallCollarLower);
  collarGeo.dispose();

  const upperArmPts = [
    [0, L.ringUpperY, L.wallFrontZ - 0.012 * S],
    [0, L.ringUpperY - 0.008 * S, L.wallFrontZ + (L.ringUpperZ - L.wallFrontZ) * 0.45],
    [0, L.ringUpperY, L.ringUpperZ - 0.038 * S]
  ];
  const upperArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperArmPts, [0.018 * S, 0.014 * S, 0.015 * S], 12, 8, {
    profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0]
  }));
  const upperArm = markNamedPart(makeMesh('sconce_bracket_upper', upperArmGeo, matIron));
  animGroup.add(upperArm);
  upperArmGeo.dispose();

  const lowerArmPts = [
    [0, L.ringLowerY - 0.055 * S, L.wallFrontZ - 0.012 * S],
    [0, L.ringLowerY - 0.048 * S, L.wallFrontZ + (L.armReach - L.wallFrontZ) * 0.42],
    [0, L.ringLowerY - 0.012 * S, L.armReach - 0.042 * S],
    [0, L.ringLowerY, L.armReach - 0.022 * S]
  ];
  const lowerArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerArmPts, [0.016 * S, 0.013 * S, 0.012 * S, 0.013 * S], 14, 8, {
    profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
  }));
  const lowerArm = markNamedPart(makeMesh('sconce_bracket_lower', lowerArmGeo, matIron));
  animGroup.add(lowerArm);
  lowerArmGeo.dispose();

  const scrollPts = [
    [0, L.ringLowerY - 0.042 * S, L.wallFrontZ + 0.052 * S],
    [0, (L.ringLowerY + L.ringUpperY) * 0.48, L.wallFrontZ + 0.115 * S],
    [0, L.ringUpperY - 0.014 * S, L.ringUpperZ - 0.088 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.010 * S, 0.009 * S, 0.010 * S], 12, 8, {
    profile: 'round', normalHint: [0, 1, 0]
  }));
  const scrollBrace = markNamedPart(makeMesh('sconce_scroll_brace', scrollGeo, matBrass));
  animGroup.add(scrollBrace);
  scrollGeo.dispose();

  if (L.hasWallChain) {
    const chainTopY = L.ringLowerY - 0.045 * S;
    const chainZ = L.wallFrontZ + 0.072 * S;
    const linkGeo = new THREE.TorusGeometry(0.017 * S, 0.0052 * S, 7, 12);
    for (let i = 0; i < 3; i++) {
      const link = makeMesh(`sconce_chain_link_${i + 1}`, linkGeo, matIron);
      link.scale.set(0.76, 1.24, 1.0);
      link.rotation.y = i % 2 === 0 ? 0 : Math.PI * 0.5;
      link.position.set(0, chainTopY - (0.018 + i * 0.030) * S, chainZ);
      animGroup.add(link);
    }
    linkGeo.dispose();

    const dropGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.008 * S, 0.018 * S],
      [0.022 * S, 0.036 * S],
      [0.016 * S, 0.058 * S],
      [0.010 * S, 0.074 * S],
      [0, 0.078 * S]
    ], 10));
    const chainWeight = markNamedPart(makeMesh('sconce_chain_weight', dropGeo, matBrass));
    chainWeight.position.set(0, chainTopY - 0.172 * S, chainZ);
    animGroup.add(chainWeight);
    dropGeo.dispose();
  }

  const torchOffset = makeOffsetGroup(animGroup, 'torch_tilt_offset', {
    rot: [L.tiltRad, 0, 0],
    pos: [0, L.ringLowerY, L.armReach]
  });

  const ringLowerGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShaftBot + 0.015 * S, 0.0095 * S, 8, 16));
  const ringLower = markNamedPart(makeMesh('sconce_holder_ring_lower', ringLowerGeo, matIron));
  ringLower.rotation.x = Math.PI * 0.5;
  ringLower.position.set(0, 0, 0);
  torchOffset.add(ringLower);
  ringLowerGeo.dispose();

  const ringUpperGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShaftTop + 0.009 * S, 0.011 * S, 8, 16));
  const ringUpper = markNamedPart(makeMesh('sconce_holder_ring_upper', ringUpperGeo, matIron));
  ringUpper.rotation.x = Math.PI * 0.5;
  ringUpper.position.set(0, L.ringSpan, 0);
  torchOffset.add(ringUpper);
  ringUpperGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBot * 0.72, L.shaftBotY],
    [L.rShaftBot * 0.94, L.shaftBotY + 0.05 * S],
    [L.rShaftBot * 1.05, 0],
    [L.rShaftTop * 0.88, L.ringSpan],
    [L.rShaftTop * 1.06, L.shaftTopY - 0.06 * S],
    [L.rShaftTop * 1.24, L.shaftTopY],
    [0, L.shaftTopY]
  ], 14);
  const torchShaft = markNamedPart(makeMesh('torch_oak_shaft', shaftGeo, matWood));
  torchOffset.add(torchShaft);
  shaftGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftBotY - 0.044 * S],
    [0.012 * S, L.shaftBotY - 0.032 * S],
    [L.rShaftBot * 1.18, L.shaftBotY - 0.010 * S],
    [L.rShaftBot * 1.04, L.shaftBotY + 0.022 * S],
    [0, L.shaftBotY + 0.022 * S]
  ], 12));
  const torchPommel = markNamedPart(makeMesh('torch_iron_pommel', pommelGeo, matBrass));
  torchOffset.add(torchPommel);
  pommelGeo.dispose();

  const wrapY0 = L.shaftBotY + 0.045 * S;
  const wrapY1 = -0.022 * S;
  const gripWrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.shaftBotY) / Math.max(0.01, L.shaftTopY - L.shaftBotY);
      return L.rShaftBot * (0.94 + t * 0.30);
    },
    wrapY0,
    wrapY1,
    { turns: 3.5, samples: 40, thickness: 0.0055 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap' }
  );
  const gripWrap = markNamedPart(makeMesh('torch_leather_grip', gripWrapGeo, matLeather));
  torchOffset.add(gripWrap);
  gripWrapGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShaftTop * 1.08, 0.0075 * S, 8, 16));
  const ferruleTop = makeMesh('torch_ferrule_top', ferruleGeo, matBrass);
  ferruleTop.rotation.x = Math.PI * 0.5;
  ferruleTop.position.set(0, L.brazierBaseY - 0.012 * S, 0);
  torchOffset.add(ferruleTop);

  const ferruleMid = makeMesh('torch_ferrule_mid', ferruleGeo, matBrass);
  ferruleMid.rotation.x = Math.PI * 0.5;
  ferruleMid.scale.set(0.76, 0.76, 0.85);
  ferruleMid.position.set(0, wrapY1 + 0.008 * S, 0);
  torchOffset.add(ferruleMid);
  ferruleGeo.dispose();

  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.brazierBaseY],
    [L.rShaftTop * 1.18, L.brazierBaseY],
    [L.rBrazier * 0.64, L.brazierBaseY + 0.032 * S],
    [L.rBrazier * 0.96, L.brazierRimY - 0.018 * S],
    [L.rBrazier, L.brazierRimY],
    [L.rBrazier * 0.88, L.brazierRimY + 0.006 * S],
    [L.rBrazier * 0.80, L.brazierRimY - 0.018 * S],
    [0, L.brazierRimY - 0.024 * S]
  ], 16));
  const brazierCup = markNamedPart(makeMesh('torch_brazier_cup', cupGeo, matIron));
  torchOffset.add(brazierCup);
  cupGeo.dispose();

  const emberGeo = makeSmoothBlob(L.rBrazier * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('torch_ember_bed', emberGeo, matEmber, false));
  emberBed.position.set(0, L.emberLocalY, 0);
  torchOffset.add(emberBed);
  emberGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
  const coalOffsets = [
    [-0.032 * S, 0.012 * S, 0.020 * S],
    [0.034 * S, 0.010 * S, -0.016 * S],
    [0.004 * S, 0.018 * S, -0.032 * S]
  ];
  for (const [ci, [cx, cy, cz]] of coalOffsets.entries()) {
    const coal = makeMesh(`torch_ember_coal_${ci + 1}`, coalGeo, matEmber, false);
    coal.position.set(cx, L.emberLocalY + cy, cz);
    coal.rotation.set(0.4 * ci, 0.8 * ci, 0.3 * ci);
    torchOffset.add(coal);
  }
  coalGeo.dispose();

  if (L.hasFlameCage) {
    const crownY = L.brazierRimY + 0.148 * S;
    const rCrown = L.rBrazier * 0.96;
    const crownGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rCrown, 0.0075 * S, 8, 18));
    const cageCrown = markNamedPart(makeMesh('torch_cage_crown', crownGeo, matIron));
    cageCrown.rotation.x = Math.PI * 0.5;
    cageCrown.position.set(0, crownY, 0);
    torchOffset.add(cageCrown);
    crownGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.009 * S, 0],
      [0.005 * S, 0.018 * S],
      [0, 0.036 * S]
    ], 8));

    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rBrazier * 0.88, L.brazierRimY - 0.012 * S, sa * L.rBrazier * 0.88],
        [ca * L.rBrazier * 1.24, L.brazierRimY + 0.056 * S, sa * L.rBrazier * 1.24],
        [ca * rCrown, crownY + 0.006 * S, sa * rCrown]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.0085 * S, 0.0072 * S, 0.0075 * S], 10, 7, {
        profile: 'round'
      }));
      const rib = makeMesh(`torch_cage_rib_${i + 1}`, ribGeo, matIron);
      torchOffset.add(rib);
      ribGeo.dispose();

      const spike = makeMesh(`torch_cage_spike_${i + 1}`, spikeGeo, matBrass);
      spike.position.set(ca * rCrown, crownY + 0.004 * S, sa * rCrown);
      torchOffset.add(spike);
    }
    spikeGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameY, L.flameZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.010, bobHz: 2.2 }
  }));

  const flameGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rFlame * 0.66, 0],
    [L.rFlame, L.flameH * 0.24],
    [L.rFlame * 0.84, L.flameH * 0.50],
    [L.rFlame * 0.44, L.flameH * 0.78],
    [L.rFlame * 0.12, L.flameH * 0.94],
    [0, L.flameH]
  ], 14);
  const flamePair = makeVolumetricShellPair('torch_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.66,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(flamePair.group);
  flameGeo.dispose();

  const lickGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.38, L.flameH * 0.14],
    [L.rFlame * 0.28, L.flameH * 0.36],
    [0, L.flameH * 0.58]
  ], 10);
  const lickL = makeMesh('torch_flame_lick_l', lickGeo, matFlameCore, false);
  lickL.position.set(0.022 * S, 0.024 * S, 0.010 * S);
  lickL.rotation.set(0.14, 0.3, -0.24);
  corePivot.add(lickL);

  const lickR = makeMesh('torch_flame_lick_r', lickGeo, matFlameCore, false);
  lickR.position.set(-0.020 * S, 0.032 * S, -0.012 * S);
  lickR.rotation.set(-0.12, -0.4, 0.26);
  lickR.scale.set(0.84, 0.90, 0.84);
  corePivot.add(lickR);
  lickGeo.dispose();

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('slot_1', corePivot, [0, 0.03 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(plateGroup, {
    name: 'col_sconce_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torchOffset, {
    name: 'col_sconce_torch',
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