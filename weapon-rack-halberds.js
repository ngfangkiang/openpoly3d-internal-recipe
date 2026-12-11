// Asset: weapon_rack_halberds | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'weapon_rack_halberds',
  name: 'Halberd Weapon Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_storage', 'hinged_lock_bar', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'weapon_rack', 'halberd', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary halberd cradle slot on the rack for melee polearms or tools',
    slot_2: 'Secondary halberd cradle slot on the rack for melee polearms or tools',
    slot_3: 'Tertiary halberd cradle slot on the rack for melee polearms or tools',
    top_stack: 'Top center of the upper rack beam for small props or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_armory',
      options: ['royal_armory', 'iron_garrison', 'gilded_citadel']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.52,
      step: 0.04
    },
    halberdCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCrestAndLantern: {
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
      step: 0.1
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Armory Halberd Rack',
      values: { colorway: 'royal_armory', rackWidth: 1.24, halberdCount: 4, hasCrestAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Garrison Rack',
      values: { colorway: 'iron_garrison', rackWidth: 0.96, halberdCount: 3, hasCrestAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Citadel Armory Rack',
      values: { colorway: 'gilded_citadel', rackWidth: 1.52, halberdCount: 5, hasCrestAndLantern: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Watch Guard Rack',
      values: { colorway: 'iron_garrison', rackWidth: 1.32, halberdCount: 4, hasCrestAndLantern: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Five-Halberd Stand',
      values: { colorway: 'gilded_citadel', rackWidth: 1.38, halberdCount: 5, hasCrestAndLantern: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_shield_rack',
    'armory_anvil_station',
    'wall_mounted_torch',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_armory', 'iron_garrison', 'gilded_citadel'], 'royal_armory');
  const rackWidth = clamp(options.rackWidth, 0.96, 1.52, 1.24);
  const halberdCount = clampInt(options.halberdCount, 3, 5, 4);
  const hasCrestAndLantern = options.hasCrestAndLantern !== undefined ? Boolean(options.hasCrestAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, rackWidth, halberdCount, hasCrestAndLantern, openAmount, nightMode, scale: scaleVal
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
    royal_armory: {
      wood: '#7D4E2B',
      shaftWood: '#A87948',
      leather: '#52321D',
      cloth: '#C93B4B',
      iron: '#3A414C',
      steel: '#BCC8D4',
      brass: '#D4A24C',
      gem: '#FF9E2C',
      crestBg: '#2C3D63'
    },
    iron_garrison: {
      wood: '#5A4333',
      shaftWood: '#876546',
      leather: '#3E2B20',
      cloth: '#2F6FD6',
      iron: '#303742',
      steel: '#A9B6C4',
      brass: '#9AA6B4',
      gem: '#00E5FF',
      crestBg: '#27313E'
    },
    gilded_citadel: {
      wood: '#6B3E22',
      shaftWood: '#B58952',
      leather: '#4E2E1A',
      cloth: '#3B8C5A',
      iron: '#3D3732',
      steel: '#C8D3DE',
      brass: '#E5B94C',
      gem: '#FF3B6B',
      crestBg: '#4A242B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_armory;

  const S = scaleVal;
  const smoothVal = roleProfile.smoothness || 2.45;
  const rackW = rackWidth * S;
  const rackH = 1.46 * S;
  const postW = 0.088 * S;
  const postD = 0.092 * S;
  const postX = rackW * 0.5 - postW * 0.5;
  const sledH = 0.085 * S;
  const sledD = 0.56 * S;
  const troughW = rackW - postW * 1.65;
  const troughH = 0.082 * S;
  const troughD = 0.22 * S;
  const troughY = sledH * 0.42 + troughH * 0.5;
  const troughFloorY = troughY + troughH * 0.5 - troughH * 0.58;
  const beamZ = -0.058 * S;
  const midBeamY = 0.72 * S;
  const topBeamY = 1.32 * S;
  const shaftZ = 0.022 * S;
  const frontBarZ = shaftZ + 0.056 * S;
  const halberdLen = 1.88 * S;
  const rShaft = 0.0175 * S;
  const innerSpan = rackW - postW * 2.55;

  const L = strictLayout({
    S, smoothVal, rackW, rackH, postW, postD, postX,
    sledH, sledD, troughW, troughH, troughD, troughY, troughFloorY,
    beamZ, midBeamY, topBeamY, shaftZ, frontBarZ, halberdLen, rShaft, innerSpan,
    halberdCount, hasCrestAndLantern
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matShaftWood = makeMat('mat_halberd_shaft', 'wood_natural', {
    color: pal.shaftWood, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_rack_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_halberd_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_halberd_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_rack_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.15,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.45
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: '#FFE6A8', roughness: 0.14, metalness: 0.05,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_armory;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_halberd_shaft) matByName.mat_halberd_shaft.color.set(p.shaftWood);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_halberd_cloth) matByName.mat_halberd_cloth.color.set(p.cloth);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_halberd_steel) matByName.mat_halberd_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_gem) {
      matByName.mat_rack_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_rack_gem, p.gem, 0.22);
      setNightEmissive(matByName.mat_rack_gem, p.gem, 1.45);
    }
    if (matByName.mat_lantern_core) {
      setDayEmissive(matByName.mat_lantern_core, p.gem, 0.28);
      setNightEmissive(matByName.mat_lantern_core, p.gem, 1.85);
    }
  });

  const frameGroup = markNamedPart(makeGroup('rack_frame_group'));
  animGroup.add(frameGroup);

  const sledProfile = [
    [-L.sledD * 0.5, 0],
    [L.sledD * 0.5, 0],
    [L.sledD * 0.46, L.sledH * 0.55],
    [L.sledD * 0.26, L.sledH],
    [-L.sledD * 0.26, L.sledH],
    [-L.sledD * 0.46, L.sledH * 0.55]
  ];
  const sledGeo = makeBeveledExtrude(sledProfile, L.postW * 1.24, 0.010 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.32, L.sledH * 0.52, 0.075 * S, 0.008 * S, 2, 2.8));
  const postGeo = makeRoundedBox(L.postW, L.rackH - L.sledH * 0.5, L.postD, 0.012 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.92
  });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.044 * S, L.postD + 0.018 * S, 0.008 * S, 2, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.048 * S, 0.018 * S],
    [0.032 * S, 0.034 * S],
    [0.040 * S, 0.058 * S],
    [0.022 * S, 0.088 * S],
    [0.008 * S, 0.118 * S],
    [0, 0.128 * S]
  ], 12));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matWood));
    sled.position.set(px, 0, 0);
    frameGroup.add(sled);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`rack_foot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(px, L.sledH * 0.28, sz * (L.sledD * 0.44));
      frameGroup.add(cap);
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.sledH * 0.5 + (L.rackH - L.sledH * 0.5) * 0.5, L.beamZ * 0.35);
    frameGroup.add(post);

    const postZ = L.beamZ * 0.35;
    makeStrutBetween(
      `rack_brace_f_${tag}`,
      [px, L.sledH * 0.72, L.sledD * 0.34],
      [px, 0.44 * S, postZ + L.postD * 0.32],
      [0.024 * S, 0.020 * S],
      matWood,
      { embed: 0.022 * S, radialSeg: 8, parent: frameGroup }
    );
    makeStrutBetween(
      `rack_brace_b_${tag}`,
      [px, L.sledH * 0.72, -L.sledD * 0.34],
      [px, 0.46 * S, postZ - L.postD * 0.32],
      [0.024 * S, 0.020 * S],
      matWood,
      { embed: 0.022 * S, radialSeg: 8, parent: frameGroup }
    );

    for (const [cIdx, cy] of [L.sledH + 0.06 * S, L.midBeamY, L.topBeamY].entries()) {
      const collar = makeMesh(`rack_post_collar_${tag}_${cIdx + 1}`, collarGeo, matIron);
      collar.position.set(px, cy, postZ);
      frameGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`rack_post_rivet_${tag}_${cIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px, cy, postZ + sz * (L.postD * 0.5 + 0.011 * S));
        frameGroup.add(riv);
      }
    }

    const finial = makeMesh(`rack_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.rackH - 0.008 * S, postZ);
    frameGroup.add(finial);
  }
  sledGeo.dispose(); footCapGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); finialGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.028 * S, L.troughH * 0.58, 0.009 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_base_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.troughY, L.shaftZ);
  frameGroup.add(troughMesh);
  troughGeo.dispose();

  const troughTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.012 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const trim = makeMesh(`rack_trough_band_${sz > 0 ? 'f' : 'b'}`, troughTrimGeo, matIron);
    trim.position.set(0, L.troughY - 0.006 * S, L.shaftZ + sz * (L.troughD * 0.5 + 0.004 * S));
    frameGroup.add(trim);
  }
  troughTrimGeo.dispose();

  const midBeamGeo = makeRoundedBox(L.rackW - L.postW * 1.1, 0.088 * S, 0.056 * S, 0.010 * S, 2, L.smoothVal);
  const midBeam = markNamedPart(makeMesh('rack_mid_beam', midBeamGeo, matWood));
  midBeam.position.set(0, L.midBeamY, L.beamZ);
  frameGroup.add(midBeam);
  midBeamGeo.dispose();

  const topBeamGeo = makeRoundedBox(L.rackW - L.postW * 1.1, 0.105 * S, 0.062 * S, 0.011 * S, 2, L.smoothVal);
  const topBeam = markNamedPart(makeMesh('rack_top_beam', topBeamGeo, matWood));
  topBeam.position.set(0, L.topBeamY, L.beamZ);
  frameGroup.add(topBeam);
  topBeamGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - L.postW * 1.6, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const [bIdx, by] of [L.midBeamY, L.topBeamY].entries()) {
    const strap = makeMesh(`rack_back_strap_${bIdx + 1}`, backStrapGeo, matIron);
    strap.position.set(0, by, L.beamZ - 0.034 * S);
    frameGroup.add(strap);
  }
  backStrapGeo.dispose();

  makeStrutBetween(
    'rack_back_xbrace_1',
    [-L.postX + 0.02 * S, L.troughY + 0.04 * S, L.beamZ - 0.022 * S],
    [L.postX - 0.02 * S, L.topBeamY - 0.04 * S, L.beamZ - 0.022 * S],
    [0.013 * S, 0.013 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: frameGroup }
  );
  makeStrutBetween(
    'rack_back_xbrace_2',
    [L.postX - 0.02 * S, L.troughY + 0.04 * S, L.beamZ - 0.038 * S],
    [-L.postX + 0.02 * S, L.topBeamY - 0.04 * S, L.beamZ - 0.038 * S],
    [0.013 * S, 0.013 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: frameGroup }
  );

  const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.036 * S, 0.026 * S], [0, 0.030 * S]
  ], 12));
  const backBoss = makeMesh('rack_back_xbrace_boss', backBossGeo, matBrass);
  backBoss.rotation.x = -Math.PI * 0.5;
  backBoss.position.set(0, (L.troughY + L.topBeamY) * 0.5, L.beamZ - 0.036 * S);
  frameGroup.add(backBoss);
  backBossGeo.dispose();

  const leverOriginX = -L.postX + L.postW * 0.14;
  const leverOriginY = L.midBeamY + 0.012 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverOriginX, leverOriginY, L.frontBarZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 1.36] });

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const hingeBracketL = makeMesh('lock_hinge_bracket_l', hingeBracketGeo, matIron);
  hingeBracketL.position.set(-L.postX, leverOriginY, L.frontBarZ - 0.042 * S);
  frameGroup.add(hingeBracketL);

  const catchBracketR = makeMesh('lock_catch_bracket_r', hingeBracketGeo, matIron);
  catchBracketR.position.set(L.postX, leverOriginY, L.frontBarZ - 0.042 * S);
  frameGroup.add(catchBracketR);
  hingeBracketGeo.dispose();

  const barSpan = L.postX * 2 - L.postW * 0.18;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.030 * S, 0.022 * S, 0.006 * S, 2, 2.8));
  const lockBar = markNamedPart(makeMesh('lock_bar_beam', barGeo, matIron));
  lockBar.position.set(barSpan * 0.5, 0, 0);
  leverOffset.add(lockBar);
  barGeo.dispose();

  const pivotHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S], [0.026 * S, -0.020 * S], [0.026 * S, 0.020 * S], [0, 0.020 * S]
  ], 12));
  const pivotHub = makeMesh('lock_bar_pivot_hub', pivotHubGeo, matBrass);
  pivotHub.rotation.x = Math.PI * 0.5;
  leverOffset.add(pivotHub);
  pivotHubGeo.dispose();

  const gripGeo = makeRoundedBox(0.14 * S, 0.038 * S, 0.034 * S, 0.010 * S, 2, 2.4);
  const barGrip = makeMesh('lock_bar_handle_grip', gripGeo, matLeather);
  barGrip.position.set(barSpan * 0.78, 0, 0.004 * S);
  leverOffset.add(barGrip);
  gripGeo.dispose();

  const lockHaspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.045 * S, 0.042 * S], [0.045 * S, 0.042 * S],
    [0.038 * S, -0.048 * S], [0, -0.070 * S], [-0.038 * S, -0.048 * S]
  ], 0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const lockHasp = markNamedPart(makeMesh('lock_catch_plate', lockHaspGeo, matBrass));
  lockHasp.position.set(L.postX, leverOriginY - 0.008 * S, L.frontBarZ + 0.016 * S);
  frameGroup.add(lockHasp);
  lockHaspGeo.dispose();

  const lockGem = markNamedPart(makeMesh(
    'lock_catch_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))),
    matGem,
    false
  ));
  lockGem.position.set(L.postX, leverOriginY - 0.006 * S, L.frontBarZ + 0.036 * S);
  frameGroup.add(lockGem);

  const weaponsGroup = markNamedPart(makeGroup('halberds_group'));
  animGroup.add(weaponsGroup);

  const yokePts = [
    [-0.028 * S, 0, L.beamZ + 0.015 * S],
    [-0.028 * S, 0, L.shaftZ + 0.024 * S],
    [0, 0, L.shaftZ + 0.034 * S],
    [0.028 * S, 0, L.shaftZ + 0.024 * S],
    [0.028 * S, 0, L.beamZ + 0.015 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(yokePts, 0.009 * S, 16, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] }));

  const shaftGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.010 * S],
    [L.rShaft * 0.92, 0.06 * S],
    [L.rShaft, 0.45 * S],
    [L.rShaft * 1.08, 0.85 * S],
    [L.rShaft * 0.98, 1.35 * S],
    [L.rShaft * 0.92, L.halberdLen - 0.06 * S],
    [L.rShaft * 0.78, L.halberdLen],
    [0, L.halberdLen]
  ], 10);

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.012 * S],
    [L.rShaft * 1.18, 0.032 * S],
    [L.rShaft * 1.15, 0.095 * S],
    [0, 0.098 * S]
  ], 10));

  const gripWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.06, 0.56 * S, 0.96 * S, {
    turns: 6, samples: 44, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
  });

  const headCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.36, 0.008 * S],
    [L.rShaft * 1.24, 0.055 * S],
    [L.rShaft * 1.38, 0.145 * S],
    [L.rShaft * 1.18, 0.190 * S],
    [0, 0.195 * S]
  ], 10));

  const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.36 * S, 0.036 * S, 0.044 * S, 0.018 * S, 0.24));

  const axeBladePts = [
    [0.010 * S, -0.085 * S],
    [0.105 * S, -0.142 * S],
    [0.165 * S, -0.075 * S],
    [0.178 * S, 0.015 * S],
    [0.152 * S, 0.105 * S],
    [0.090 * S, 0.152 * S],
    [0.010 * S, 0.095 * S]
  ];
  const axeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axeBladePts, 0.016 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));

  const flukePts = [
    [-0.010 * S, 0.055 * S],
    [-0.082 * S, 0.068 * S],
    [-0.148 * S, 0.005 * S],
    [-0.112 * S, -0.012 * S],
    [-0.062 * S, 0.012 * S],
    [-0.010 * S, -0.022 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.015 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));

  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.012 * S],
    [0.026 * S, 0.055 * S],
    [0.014 * S, 0.108 * S],
    [0.016 * S, 0.125 * S],
    [0, 0.130 * S]
  ], 10);

  const tasselRingGeo = new THREE.TorusGeometry(L.rShaft * 1.28, 0.006 * S, 6, 12);

  for (let i = 0; i < L.halberdCount; i++) {
    const frac = L.halberdCount > 1 ? i / (L.halberdCount - 1) - 0.5 : 0;
    const hx = frac * L.innerSpan;
    const idx = i + 1;

    const yoke = makeMesh(`rack_yoke_${idx}`, yokeGeo, matIron);
    yoke.position.set(hx, L.topBeamY, 0);
    frameGroup.add(yoke);

    const hGroup = markNamedPart(makeGroup(`halberd_${idx}`));
    const jitterYaw = (rand() - 0.5) * 0.16 + (i % 2 === 0 ? 0.12 : -0.12);
    hGroup.position.set(hx, L.troughFloorY - 0.006 * S, L.shaftZ);
    hGroup.rotation.set(0, jitterYaw, 0);
    weaponsGroup.add(hGroup);

    const shaft = makeMesh(`halberd_${idx}_shaft`, shaftGeo, matShaftWood);
    hGroup.add(shaft);

    const ferrule = makeMesh(`halberd_${idx}_ferrule`, ferruleGeo, matIron);
    hGroup.add(ferrule);

    const wrap = makeMesh(`halberd_${idx}_grip`, gripWrapGeo, matLeather);
    hGroup.add(wrap);

    const headY = L.halberdLen - 0.24 * S;
    const collar = makeMesh(`halberd_${idx}_collar`, headCollarGeo, matBrass);
    collar.position.set(0, headY, 0);
    hGroup.add(collar);

    const spike = makeMesh(`halberd_${idx}_spike`, spikeGeo, matSteel);
    spike.position.set(0, headY + 0.185 * S, 0);
    hGroup.add(spike);

    const axeBlade = makeMesh(`halberd_${idx}_axe_blade`, axeBladeGeo, matSteel);
    axeBlade.position.set(0, headY + 0.095 * S, 0);
    hGroup.add(axeBlade);

    const fluke = makeMesh(`halberd_${idx}_fluke`, flukeGeo, matSteel);
    fluke.position.set(0, headY + 0.095 * S, 0);
    hGroup.add(fluke);

    const tRing = makeMesh(`halberd_${idx}_tassel_ring`, tasselRingGeo, matBrass);
    tRing.rotation.x = Math.PI * 0.5;
    tRing.position.set(0, headY - 0.004 * S, 0);
    hGroup.add(tRing);

    const tassel = makeMesh(`halberd_${idx}_tassel`, tasselGeo, matCloth);
    tassel.position.set(0, headY - 0.132 * S, L.rShaft * 1.32);
    tassel.rotation.x = 0.12;
    hGroup.add(tassel);

    if (idx <= 3) {
      addSocket(`slot_${idx}`, animGroup, [hx, L.midBeamY + 0.12 * S, L.shaftZ], [0, 0, 0], {
        accepts: ['weapon_melee', 'tool']
      });
    }
  }

  yokeGeo.dispose(); shaftGeo.dispose(); ferruleGeo.dispose(); gripWrapGeo.dispose();
  headCollarGeo.dispose(); spikeGeo.dispose(); axeBladeGeo.dispose(); flukeGeo.dispose();
  tasselGeo.dispose(); tasselRingGeo.dispose(); rivetGeo.dispose();

  if (L.hasCrestAndLantern) {
    const crestPts = [
      [-0.125 * S, 0.11 * S],
      [0.125 * S, 0.11 * S],
      [0.115 * S, -0.02 * S],
      [0, -0.145 * S],
      [-0.115 * S, -0.02 * S]
    ];
    const crestFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.028 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const crestShield = markNamedPart(makeMesh('rack_heraldic_crest', crestFrameGeo, matBrass));
    crestShield.position.set(0, L.topBeamY + 0.025 * S, L.beamZ - 0.044 * S);
    frameGroup.add(crestShield);
    crestFrameGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_armory_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.crestBg,
        primaryColor: pal.brass,
        accentColor: pal.cloth,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });

    mountSurfaceDecal('rack_crest_decal_back', crestShield, matCrestDecal, [0.18 * S, 0.19 * S], {
      face: '-z',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.0045 * S,
      parent: frameGroup
    });

    const lanternGroup = markNamedPart(makeGroup('armory_lantern_group'));
    frameGroup.add(lanternGroup);

    const armStartX = L.postX + L.postW * 0.35;
    const armTipX = L.postX + 0.24 * S;
    const armY = L.rackH - 0.09 * S;
    const armZ = L.beamZ * 0.35;

    const hookPts = [
      [armStartX, armY - 0.12 * S, armZ],
      [armStartX + 0.06 * S, armY - 0.02 * S, armZ],
      [armTipX - 0.04 * S, armY + 0.04 * S, armZ],
      [armTipX, armY + 0.01 * S, armZ]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 16, 8));
    const hookMesh = makeMesh('lantern_scroll_arm', hookGeo, matIron);
    lanternGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternTopY = armY - 0.065 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [armTipX, armY + 0.012 * S, armZ],
      [armTipX, lanternTopY - 0.01 * S, armZ],
      [0.007 * S, 0.007 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: lanternGroup }
    );

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.064 * S, 0.048 * S],
      [0.024 * S, 0.072 * S],
      [0, 0.080 * S]
    ], 6));
    const lCap = makeMesh('lantern_roof', capGeo, matIron);
    lCap.position.set(armTipX, lanternTopY - 0.072 * S, armZ);
    lanternGroup.add(lCap);
    capGeo.dispose();

    const bodyH = 0.135 * S;
    const bodyCenterY = lanternTopY - 0.072 * S - bodyH * 0.5;
    const lGlassGeo = new THREE.CylinderGeometry(0.056 * S, 0.048 * S, bodyH, 6);
    const lGlass = makeMesh('lantern_glass_body', lGlassGeo, matGlass, false);
    lGlass.position.set(armTipX, bodyCenterY, armZ);
    lanternGroup.add(lGlass);
    lGlassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const lCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    lCore.position.set(armTipX, bodyCenterY, armZ);
    lanternGroup.add(lCore);
    coreGeo.dispose();

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.018 * S],
      [0.064 * S, 0.036 * S],
      [0.068 * S, 0.054 * S],
      [0, 0.054 * S]
    ], 6));
    const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
    lBase.position.set(armTipX, bodyCenterY - bodyH * 0.5 - 0.048 * S, armZ);
    lanternGroup.add(lBase);
    lBaseGeo.dispose();

    const mullionGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, bodyH + 0.016 * S, 6);
    for (let m = 0; m < 4; m++) {
      const ang = (m * Math.PI) * 0.5 + Math.PI * 0.25;
      const mullion = makeMesh(`lantern_mullion_${m + 1}`, mullionGeo, matIron);
      mullion.position.set(
        armTipX + Math.cos(ang) * 0.056 * S,
        bodyCenterY,
        armZ + Math.sin(ang) * 0.056 * S
      );
      lanternGroup.add(mullion);
    }
    mullionGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topBeamY + 0.056 * S, L.beamZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(frameGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(weaponsGroup, {
    name: 'col_rack_halberds',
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