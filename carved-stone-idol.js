// Asset: carved_stone_idol | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized chiseled stone idol on a stepped plinth with relief arms, carved mask, multi-tier crown, and offering basin.
// Rig: static_diorama + core_pivot (forehead rune gem) | Sockets: top_stack, interior_socket, slot_1

export const meta = {
  id: 'carved_stone_idol',
  name: 'Carved Stone Idol',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shrine_altar', 'light_emitter_night', 'customizable_colorway'],
  sceneTags: ['dungeon', 'idol', 'statue', 'stone', 'shrine', 'ruins', 'ancient', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown altar pad at the top of the idol for relic orbs or flames',
    interior_socket: 'Front stone offering basin for placing tribute items or gems',
    slot_1: 'Plinth side ledge for candles, scrolls, or small ritual offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_basalt',
      options: ['mossy_basalt', 'desert_sandstone', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    idolHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.15,
      step: 0.05
    },
    crownTier: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasOfferingBasin: {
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
      label: 'Mossy Basalt Idol',
      values: { colorway: 'mossy_basalt', accentColor: '', idolHeight: 1.65, crownTier: 2, hasOfferingBasin: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Sandstone Totem',
      values: { colorway: 'desert_sandstone', accentColor: '', idolHeight: 1.25, crownTier: 1, hasOfferingBasin: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Sun Idol',
      values: { colorway: 'obsidian_gold', accentColor: '', idolHeight: 2.15, crownTier: 3, hasOfferingBasin: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Shrine Idol',
      values: { colorway: 'mossy_basalt', accentColor: '#00E5FF', idolHeight: 1.75, crownTier: 2, hasOfferingBasin: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crowned Desert Sentinel',
      values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', idolHeight: 1.90, crownTier: 3, hasOfferingBasin: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_offering_brazier',
    'ancient_rune_obelisk',
    'mossy_dungeon_pillar',
    'carved_altar_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_basalt', 'desert_sandstone', 'obsidian_gold'], 'mossy_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const idolHeight = clamp(options.idolHeight, 1.25, 2.15, 1.65);
  const crownTier = clampInt(options.crownTier, 1, 3, 2);
  const hasOfferingBasin = options.hasOfferingBasin !== undefined ? Boolean(options.hasOfferingBasin) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, idolHeight, crownTier, hasOfferingBasin, nightMode, scale: scaleVal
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
    mossy_basalt:     { stone: '#6E7782', stoneDark: '#474F5A', moss: '#4C7C46', metal: '#C99A45', rune: '#00E5FF', decalBg: '#3D444E' },
    desert_sandstone: { stone: '#C4A276', stoneDark: '#8F6E48', moss: '#6B7E45', metal: '#D4A24C', rune: '#FF9E2C', decalBg: '#7A5B39' },
    obsidian_gold:    { stone: '#3B404A', stoneDark: '#262A32', moss: '#3B6E5C', metal: '#E4B44C', rune: '#FF3B6B', decalBg: '#1F232B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = idolHeight * S;
  const plinthH1 = totalH * 0.105;
  const plinthH2 = totalH * 0.085;
  const plinthTopY = plinthH1 + plinthH2;
  const plinthW = 0.96 * S;
  const plinthD = 0.88 * S;
  const stepW = 0.74 * S;
  const stepD = 0.68 * S;

  const bodyH = totalH * 0.34;
  const bodyW = 0.56 * S;
  const bodyD = 0.44 * S;
  const bodyCenterY = plinthTopY + bodyH * 0.5 - 0.014 * S;
  const shoulderY = plinthTopY + bodyH - 0.022 * S;

  const headH = totalH * 0.31;
  const headW = 0.62 * S;
  const headD = 0.48 * S;
  const headCenterY = shoulderY + headH * 0.5 - 0.014 * S;
  const headTopY = shoulderY + headH - 0.020 * S;

  const crownBandH = 0.095 * S;
  const crownTopY = headTopY + crownBandH + (crownTier >= 2 ? 0.085 * S : 0) + (crownTier >= 3 ? 0.14 * S : 0);

  const basinZ = stepD * 0.5 + 0.145 * S;
  const basinRimY = plinthTopY + 0.175 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, plinthW, plinthD, stepW, stepD,
    bodyH, bodyW, bodyD, bodyCenterY, shoulderY,
    headH, headW, headD, headCenterY, headTopY,
    crownBandH, crownTopY, basinZ, basinRimY,
    crownTier, hasOfferingBasin
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matStone = makeMat('mat_idol_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matStoneDark = makeMat('mat_idol_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matMoss = makeMat('mat_idol_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.01,
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_idol_gold', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matRune = makeMat('mat_idol_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_basalt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_idol_stone) matByName.mat_idol_stone.color.set(p.stone);
    if (matByName.mat_idol_stone_dark) matByName.mat_idol_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_idol_moss) matByName.mat_idol_moss.color.set(p.moss);
    if (matByName.mat_idol_gold) matByName.mat_idol_gold.color.set(p.metal);
    if (matByName.mat_idol_rune) {
      matByName.mat_idol_rune.color.set(rColor);
      setDayEmissive(matByName.mat_idol_rune, rColor, 0.24);
      setNightEmissive(matByName.mat_idol_rune, rColor, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Corner Anchor Stones
  const plinthGroup = makeGroup('idol_plinth_group');
  animGroup.add(plinthGroup);

  const tier1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const tier1Mesh = markNamedPart(makeMesh('idol_plinth_base', tier1Geo, matStone));
  tier1Mesh.position.set(0, L.plinthH1 * 0.5, 0);
  plinthGroup.add(tier1Mesh);
  tier1Geo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.plinthH2 + 0.012 * S, L.stepD, 0.020 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.93
  }));
  const tier2Mesh = markNamedPart(makeMesh('idol_plinth_step', tier2Geo, matStoneDark));
  tier2Mesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.006 * S, 0);
  plinthGroup.add(tier2Mesh);
  tier2Geo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.145 * S, L.plinthH1 * 0.88, 0.145 * S, 0.016 * S, {
    segments: 1, smoothness: 2.8, taper: 0.86
  })));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`plinth_corner_${tag}`, cornerGeo, matStoneDark);
      corner.position.set(
        sx * (L.plinthW * 0.44),
        L.plinthH1 * 0.44,
        sz * (L.plinthD * 0.43)
      );
      corner.rotation.y = (rand() - 0.5) * 0.07;
      plinthGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  // 2. Monolith Torso, Relief Chest, Sculpted Folded Arms & Back Spine
  const monolithGroup = makeGroup('idol_monolith_group');
  animGroup.add(monolithGroup);

  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, {
    segments: 2, smoothness: 2.35, taper: 0.90
  }));
  const torsoMesh = markNamedPart(makeMesh('idol_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, L.bodyCenterY, 0);
  monolithGroup.add(torsoMesh);
  torsoGeo.dispose();

  const chestApronPts = [
    [-L.bodyW * 0.34, L.bodyH * 0.36],
    [L.bodyW * 0.34, L.bodyH * 0.36],
    [L.bodyW * 0.28, -L.bodyH * 0.22],
    [0, -L.bodyH * 0.38],
    [-L.bodyW * 0.28, -L.bodyH * 0.22]
  ];
  const chestApronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chestApronPts, 0.044 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const chestApron = markNamedPart(makeMesh('idol_chest_relief', chestApronGeo, matStoneDark));
  chestApron.position.set(0, L.bodyCenterY + 0.012 * S, L.bodyD * 0.46);
  monolithGroup.add(chestApron);
  chestApronGeo.dispose();

  const matChestDecal = makeCanvasDecal('mat_idol_chest_glyph', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.decalBg,
      primaryColor: pal.metal,
      accentColor: runeHex,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('idol_chest_medallion', chestApron, matChestDecal, [L.bodyW * 0.38, L.bodyW * 0.38], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: monolithGroup
  });

  // Sculpted Folded Stone Arms (L/R)
  const upperArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.bodyH * 0.62, 0.165 * S, 0.028 * S, {
    segments: 2, smoothness: 2.3, taper: 0.88
  }));
  const forearmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.225 * S, 0.125 * S, 0.135 * S, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94
  }));
  const bangleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.142 * S, 0.152 * S, 0.008 * S, {
    segments: 1, smoothness: 2.8
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const upperArm = markNamedPart(makeMesh(`idol_arm_upper_${tag}`, upperArmGeo, matStone));
    upperArm.position.set(sx * (L.bodyW * 0.50), L.bodyCenterY + L.bodyH * 0.04, 0.025 * S);
    upperArm.rotation.z = sx * 0.08;
    monolithGroup.add(upperArm);

    const forearm = makeMesh(`idol_arm_fore_${tag}`, forearmGeo, matStone);
    forearm.position.set(sx * (L.bodyW * 0.26), L.bodyCenterY - L.bodyH * 0.21, L.bodyD * 0.44);
    forearm.rotation.y = -sx * 0.22;
    monolithGroup.add(forearm);

    const bangle = makeMesh(`idol_wrist_band_${tag}`, bangleGeo, matMetal);
    bangle.position.set(sx * (L.bodyW * 0.36), L.bodyCenterY - L.bodyH * 0.21, L.bodyD * 0.40);
    bangle.rotation.y = -sx * 0.22;
    monolithGroup.add(bangle);
  }
  upperArmGeo.dispose();
  forearmGeo.dispose();
  bangleGeo.dispose();

  // Gilded Neck Collar Torque
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.068 * S, L.bodyD * 0.96, 0.018 * S, {
    segments: 2, smoothness: 2.5, taper: 1.05
  }));
  const collarMesh = markNamedPart(makeMesh('idol_neck_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.shoulderY, 0);
  monolithGroup.add(collarMesh);
  collarGeo.dispose();

  // Back-3/4 Relief Spine & Carved Rune Seal
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bodyH * 0.82, 0.068 * S, 0.016 * S, {
    segments: 2, smoothness: 2.4, taper: 0.86
  }));
  const spineMesh = markNamedPart(makeMesh('idol_back_spine', spineGeo, matStoneDark));
  spineMesh.position.set(0, L.bodyCenterY, -L.bodyD * 0.48);
  monolithGroup.add(spineMesh);
  spineGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_idol_back_glyph', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.decalBg,
      primaryColor: pal.metal,
      accentColor: runeHex,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.18 });
  mountSurfaceDecal('idol_back_tablet', torsoMesh, matBackDecal, [L.bodyW * 0.42, L.bodyH * 0.44], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: monolithGroup
  });

  // 3. Sculpted Idol Head / Chiseled Mask
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.052 * S, {
    segments: 2, smoothness: 2.25, taper: 0.92
  }));
  const headMesh = markNamedPart(makeMesh('idol_head', headGeo, matStone));
  headMesh.position.set(0, L.headCenterY, 0);
  monolithGroup.add(headMesh);
  headGeo.dispose();

  // Overhanging Sculpted Brow Ridge
  const browPts = [
    [-L.headW * 0.48, 0.052 * S],
    [L.headW * 0.48, 0.052 * S],
    [L.headW * 0.44, -0.022 * S],
    [0, -0.052 * S],
    [-L.headW * 0.44, -0.022 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.095 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const browMesh = markNamedPart(makeMesh('idol_brow_ridge', browGeo, matStoneDark));
  browMesh.position.set(0, L.headCenterY + L.headH * 0.24, L.headD * 0.45);
  monolithGroup.add(browMesh);
  browGeo.dispose();

  // Recessed Eye Sockets & Glowing Rune Eyes (L/R)
  const socketGeo = makeRecessedPanel(0.135 * S, 0.105 * S, 0.048 * S, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const rEye = 0.036 * S;
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEye, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeSock = makeMesh(`idol_eye_socket_${tag}`, socketGeo, matStoneDark);
    eyeSock.position.set(sx * L.headW * 0.22, L.headCenterY + L.headH * 0.08, L.headD * 0.49);
    monolithGroup.add(eyeSock);

    const eyeGem = markNamedPart(makeMesh(`idol_eye_rune_${tag}`, eyeGemGeo, matRune, false));
    eyeGem.position.set(sx * L.headW * 0.22, L.headCenterY + L.headH * 0.08, L.headD * 0.505);
    eyeGem.scale.set(1.15, 0.78, 0.65);
    monolithGroup.add(eyeGem);
  }
  socketGeo.dispose();
  eyeGemGeo.dispose();

  // Chiseled Wedge Nose Bridge
  const nosePts = [
    [-0.042 * S, 0.085 * S],
    [0.042 * S, 0.085 * S],
    [0.072 * S, -0.075 * S],
    [-0.072 * S, -0.075 * S]
  ];
  const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, 0.082 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const noseMesh = markNamedPart(makeMesh('idol_nose', noseGeo, matStone));
  noseMesh.position.set(0, L.headCenterY - L.headH * 0.02, L.headD * 0.48);
  monolithGroup.add(noseMesh);
  noseGeo.dispose();

  // Carved Recessed Mouth & Chunky Stone Fangs
  const mouthGeo = makeRecessedPanel(L.headW * 0.56, L.headH * 0.24, 0.056 * S, 0.026 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
  const mouthMesh = markNamedPart(makeMesh('idol_mouth_cavity', mouthGeo, matStoneDark));
  mouthMesh.position.set(0, L.headCenterY - L.headH * 0.28, L.headD * 0.48);
  monolithGroup.add(mouthMesh);
  mouthGeo.dispose();

  const fangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.032 * S, 0.006 * S, {
    segments: 1, smoothness: 2.8, taper: 0.65
  }));
  for (const [ti, tx] of [-0.11, -0.038, 0.038, 0.11].entries()) {
    const tooth = makeMesh(`idol_tooth_${ti + 1}`, fangGeo, matStone);
    tooth.position.set(tx * S, L.headCenterY - L.headH * 0.22, L.headD * 0.495);
    tooth.rotation.z = Math.PI;
    monolithGroup.add(tooth);
  }
  fangGeo.dispose();

  // Sculpted Ear Spools (Watertight Lathe) + Gilded Rings (L/R)
  const rEar = 0.095 * S;
  const earSpoolGeo = makeLatheProfile([
    [0, -0.045 * S],
    [rEar * 0.85, -0.045 * S],
    [rEar * 0.68, -0.015 * S],
    [rEar * 0.68, 0.015 * S],
    [rEar, 0.042 * S],
    [rEar * 0.72, 0.055 * S],
    [0, 0.055 * S]
  ], 14);
  const earRingGeo = new THREE.TorusGeometry(rEar * 0.82, 0.014 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earSpool = makeMesh(`idol_ear_spool_${tag}`, earSpoolGeo, matStoneDark);
    earSpool.position.set(sx * (L.headW * 0.50), L.headCenterY - 0.02 * S, -0.02 * S);
    earSpool.rotation.z = -sx * Math.PI * 0.5;
    monolithGroup.add(earSpool);

    const earRing = makeMesh(`idol_ear_ring_${tag}`, earRingGeo, matMetal);
    earRing.position.set(sx * (L.headW * 0.545), L.headCenterY - 0.02 * S, -0.02 * S);
    earRing.rotation.y = Math.PI * 0.5;
    monolithGroup.add(earRing);
  }
  earSpoolGeo.dispose();
  earRingGeo.dispose();

  // 4. Multi-Tier Crown / Headdress (crownTier = 1 | 2 | 3) + core_pivot Forehead Gem
  const crownBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.04, L.crownBandH, L.headD * 1.04, 0.022 * S, {
    segments: 2, smoothness: 2.5, taper: 0.96
  }));
  const crownBand = markNamedPart(makeMesh('idol_crown_band', crownBandGeo, matStoneDark));
  crownBand.position.set(0, L.headTopY + L.crownBandH * 0.45, 0);
  monolithGroup.add(crownBand);
  crownBandGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.058 * S], [0.068 * S, 0.058 * S], [0.048 * S, -0.058 * S], [-0.048 * S, -0.058 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const foreheadBezel = makeMesh('idol_forehead_bezel', bezelGeo, matMetal);
  foreheadBezel.position.set(0, L.headTopY + L.crownBandH * 0.48, L.headD * 0.51);
  monolithGroup.add(foreheadBezel);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', monolithGroup, [0, L.headTopY + L.crownBandH * 0.48, L.headD * 0.535], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const rCoreGem = 0.038 * S;
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCoreGem, 0)));
  const coreGem = makeMesh('idol_forehead_gem', coreGemGeo, matRune, false);
  coreGem.scale.set(0.95, 1.25, 0.65);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  let topCapHost = crownBand;
  if (L.crownTier >= 2) {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, 0.088 * S, L.headD * 0.78, 0.018 * S, {
      segments: 2, smoothness: 2.5, taper: 0.88
    }));
    const capMesh = markNamedPart(makeMesh('idol_crown_cap', capGeo, matStone));
    capMesh.position.set(0, L.headTopY + L.crownBandH + 0.036 * S, 0);
    monolithGroup.add(capMesh);
    capGeo.dispose();
    topCapHost = capMesh;

    const wingPts = [
      [0, -0.05 * S],
      [0.24 * S, 0.02 * S],
      [0.28 * S, 0.14 * S],
      [0.14 * S, 0.19 * S],
      [0, 0.09 * S]
    ];
    const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.058 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const wingL = markNamedPart(makeMesh('idol_crown_wing_l', wingGeoL, matMetal));
    wingL.position.set(L.headW * 0.44, L.headTopY + L.crownBandH * 0.55, -0.02 * S);
    monolithGroup.add(wingL);
    wingGeoL.dispose();

    const wingPtsR = wingPts.map(([px, py]) => [-px, py]).reverse();
    const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsR, 0.058 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const wingR = markNamedPart(makeMesh('idol_crown_wing_r', wingGeoR, matMetal));
    wingR.position.set(-L.headW * 0.44, L.headTopY + L.crownBandH * 0.55, -0.02 * S);
    monolithGroup.add(wingR);
    wingGeoR.dispose();
  }

  if (L.crownTier >= 3) {
    const rayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.19 * S, 0.052 * S, 0.012 * S, {
      segments: 1, smoothness: 2.6, taper: 0.58
    }));
    const rayAngles = [-0.62, -0.31, 0, 0.31, 0.62];
    for (const [ri, ang] of rayAngles.entries()) {
      const ray = makeMesh(`idol_crown_ray_${ri + 1}`, rayGeo, ri % 2 === 0 ? matMetal : matStoneDark);
      const rx = Math.sin(ang) * L.headW * 0.38;
      const ry = L.headTopY + L.crownBandH + 0.11 * S + Math.cos(ang) * 0.045 * S;
      ray.position.set(rx, ry, -0.04 * S);
      ray.rotation.z = -ang;
      monolithGroup.add(ray);
    }
    rayGeo.dispose();

    const finialRingGeo = new THREE.TorusGeometry(0.11 * S, 0.016 * S, 8, 18);
    const finialRing = markNamedPart(makeMesh('idol_crown_halo', finialRingGeo, matMetal));
    finialRing.position.set(0, L.headTopY + L.crownBandH + 0.15 * S, -0.05 * S);
    monolithGroup.add(finialRing);
    finialRingGeo.dispose();
  }

  // Top-Down Mandala Decal on Crown Cap
  const matTopDecal = makeCanvasDecal('mat_idol_top_mandala', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.decalBg,
      primaryColor: pal.metal,
      accentColor: runeHex,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.28, clipCircle: true });
  mountSurfaceDecal('idol_crown_top_glyph', topCapHost, matTopDecal, [L.headW * 0.44, L.headW * 0.44], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: monolithGroup
  });

  // 5. Optional Interactive Offering Basin & Glowing Embers (hasOfferingBasin)
  let basinGroup = null;
  if (L.hasOfferingBasin) {
    basinGroup = makeGroup('idol_offering_basin_group');
    animGroup.add(basinGroup);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 0.24 * S, 0.020 * S, {
      segments: 2, smoothness: 2.5, taper: 1.18
    }));
    const corbel = markNamedPart(makeMesh('idol_basin_corbel', corbelGeo, matStoneDark));
    corbel.position.set(0, L.plinthTopY + 0.055 * S, L.stepD * 0.46 + 0.05 * S);
    basinGroup.add(corbel);
    corbelGeo.dispose();

    const rBasin = 0.175 * S;
    const basinGeo = makeLatheProfile([
      [0, 0],
      [rBasin * 0.56, 0],
      [rBasin * 0.88, 0.045 * S],
      [rBasin, 0.095 * S],
      [rBasin * 0.94, 0.112 * S],
      [rBasin * 0.78, 0.112 * S],
      [rBasin * 0.68, 0.042 * S],
      [0, 0.036 * S]
    ], 12);
    const basinMesh = markNamedPart(makeMesh('idol_offering_basin', basinGeo, matStone));
    basinMesh.position.set(0, L.plinthTopY + 0.105 * S, L.basinZ);
    basinGroup.add(basinMesh);
    basinGeo.dispose();

    const basinRimGeo = new THREE.TorusGeometry(rBasin * 0.92, 0.012 * S, 8, 16);
    const basinRim = makeMesh('idol_basin_rim', basinRimGeo, matMetal);
    basinRim.rotation.x = Math.PI * 0.5;
    basinRim.position.set(0, L.plinthTopY + 0.212 * S, L.basinZ);
    basinGroup.add(basinRim);
    basinRimGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [ei, ex, ey, ez, sc] of [
      [1, 0, 0.025, 0, 1.15],
      [2, -0.055, 0.015, 0.028, 0.82],
      [3, 0.052, 0.018, -0.022, 0.88]
    ]) {
      const ember = makeMesh(`idol_basin_ember_${ei}`, emberGeo, matRune, false);
      ember.position.set(ex * S, L.plinthTopY + 0.152 * S + ey * S, L.basinZ + ez * S);
      ember.rotation.set(0.4 * ei, 0.9 * ei, 0.25 * ei);
      ember.scale.setScalar(sc);
      basinGroup.add(ember);
    }
    emberGeo.dispose();

    // Asymmetric side offering pot on +X plinth ledge
    const rPot = 0.068 * S;
    const potGeo = makeLatheProfile([
      [0, 0],
      [rPot * 0.78, 0],
      [rPot, 0.055 * S],
      [rPot * 0.84, 0.115 * S],
      [rPot * 0.96, 0.135 * S],
      [rPot * 0.74, 0.135 * S],
      [rPot * 0.65, 0.095 * S],
      [0, 0.095 * S]
    ], 10);
    const potMesh = makeMesh('idol_tribute_pot', potGeo, matMetal);
    potMesh.position.set(L.plinthW * 0.34, L.plinthH1 - 0.008 * S, L.plinthD * 0.26);
    basinGroup.add(potMesh);
    potGeo.dispose();
  }

  // 6. Asymmetric Carved Moss Pads & Creeping Vine Accent
  const vinePts = [
    [-L.bodyW * 0.44, L.shoulderY - 0.04 * S, L.bodyD * 0.38],
    [-L.bodyW * 0.56, L.bodyCenterY + 0.02 * S, L.bodyD * 0.26],
    [-L.bodyW * 0.52, L.plinthTopY + 0.08 * S, L.bodyD * 0.36],
    [-L.stepW * 0.44, L.plinthTopY - 0.01 * S, L.stepD * 0.42],
    [-L.stepW * 0.48, L.plinthH1 + 0.01 * S, L.stepD * 0.48]
  ];
  const vineGeo = makeTaperedTube(vinePts, [0.022 * S, 0.026 * S, 0.024 * S, 0.020 * S, 0.014 * S], 16, 8);
  const vineMesh = markNamedPart(makeMesh('idol_moss_vine', vineGeo, matMoss));
  monolithGroup.add(vineMesh);
  vineGeo.dispose();

  const mossPadGeo = makeSmoothBlob(0.082 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.15, seed: 19
  });
  for (const [mi, mx, my, mz, msc] of [
    [1, -L.headW * 0.34, L.headTopY + 0.01 * S, -L.headD * 0.16, 1.05],
    [2, L.stepW * 0.36, L.plinthTopY + 0.01 * S, -L.stepD * 0.32, 1.15],
    [3, -L.plinthW * 0.34, L.plinthH1 + 0.01 * S, L.plinthD * 0.30, 0.92]
  ]) {
    const pad = makeMesh(`idol_moss_pad_${mi}`, mossPadGeo, matMoss);
    pad.position.set(mx, my, mz);
    pad.scale.setScalar(msc);
    pad.rotation.y = mi * 1.1;
    animGroup.add(pad);
  }
  mossPadGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.hasOfferingBasin ? L.basinRimY : L.plinthTopY, L.hasOfferingBasin ? L.basinZ : L.stepD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.34, L.plinthH1, L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_idol_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monolithGroup, {
    name: 'col_idol_monolith',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (basinGroup) {
    addAutoCollider(basinGroup, {
      name: 'col_idol_basin',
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