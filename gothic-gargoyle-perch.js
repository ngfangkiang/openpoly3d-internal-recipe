// Asset: gothic_gargoyle_perch | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted gothic stone gargoyle perched atop a buttressed cathedral pier with optional wrought-iron lantern and climbing ivy.
export const meta = {
  id: 'gothic_gargoyle_perch',
  name: 'Gothic Gargoyle Perch',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['architectural_landmark', 'night_lantern_glow', 'customizable_colorway'],
  sceneTags: ['gothic', 'victorian_gothic', 'gargoyle', 'perch', 'statue', 'cathedral', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    front_entry: 'Front plinth base approach point for candles, offerings, or ground FX',
    roof_mount: 'Top center of the crenellated stone perch slab beneath the gargoyle',
    familiar_perch: 'Crown crest point atop the gargoyle head for status runes or raven familiars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_basalt',
      options: ['weathered_basalt', 'moonlit_limestone', 'mossy_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.25,
      max: 2.65,
      step: 0.2
    },
    wingSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasLanternAndIvy: {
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
      label: 'Weathered Basalt Perch',
      values: { colorway: 'weathered_basalt', accentColor: '', pedestalHeight: 1.85, wingSpread: 1.0, hasLanternAndIvy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Parapet Gargoyle',
      values: { colorway: 'moonlit_limestone', accentColor: '', pedestalHeight: 1.25, wingSpread: 0.75, hasLanternAndIvy: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Cathedral Spire Sentinel',
      values: { colorway: 'mossy_cathedral', accentColor: '', pedestalHeight: 2.65, wingSpread: 1.30, hasLanternAndIvy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Arcane Sentinel',
      values: { colorway: 'weathered_basalt', accentColor: '#00E5FF', pedestalHeight: 2.05, wingSpread: 1.10, hasLanternAndIvy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Belltower Perch',
      values: { colorway: 'moonlit_limestone', accentColor: '#FF3B6B', pedestalHeight: 2.25, wingSpread: 1.20, hasLanternAndIvy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_streetlamp',
    'victorian_cathedral_arch',
    'gothic_cemetery_gate',
    'stone_courtyard_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCreatureHeadLoft,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_basalt', 'moonlit_limestone', 'mossy_cathedral'], 'weathered_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 1.25, 2.65, 1.85);
  const wingSpread = clamp(options.wingSpread, 0.75, 1.30, 1.0);
  const hasLanternAndIvy = options.hasLanternAndIvy !== undefined ? Boolean(options.hasLanternAndIvy) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, wingSpread, hasLanternAndIvy, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_basalt:  { stone: '#5F6672', dark: '#414752', trim: '#78818F', iron: '#2F343D', brass: '#C99A49', moss: '#3B6E47', glow: '#FF9E2C' },
    moonlit_limestone: { stone: '#8E949E', dark: '#636A75', trim: '#AEB4BE', iron: '#353B45', brass: '#D4A855', moss: '#477854', glow: '#00E5FF' },
    mossy_cathedral:   { stone: '#6C736E', dark: '#4A524C', trim: '#879189', iron: '#2E3436', brass: '#BF8F42', moss: '#447F44', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_basalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.24 * S;
  const plinthTierH = 0.16 * S;
  const plinthW = 1.68 * S;
  const plinthD = 1.68 * S;
  const shaftBotY = plinthH + plinthTierH - 0.02 * S;
  const shaftH = pedestalHeight * S;
  const shaftW = 0.86 * S;
  const shaftD = 0.86 * S;
  const shaftTaper = 0.90;
  const capitalBotY = shaftBotY + shaftH - 0.03 * S;
  const capitalH = 0.22 * S;
  const slabBotY = capitalBotY + capitalH - 0.02 * S;
  const slabH = 0.14 * S;
  const slabW = 1.16 * S;
  const slabD = 1.16 * S;
  const perchTopY = slabBotY + slabH;
  const gargoyleHeadY = perchTopY + 0.72 * S;
  const gargoyleHeadZ = 0.26 * S;

  const L = strictLayout({
    S,
    plinthW, plinthH, plinthD, plinthTierH,
    shaftBotY, shaftH, shaftW, shaftD, shaftTaper,
    capitalBotY, capitalH,
    slabBotY, slabH, slabW, slabD, perchTopY,
    wingSpan: 0.78 * wingSpread * S,
    gargoyleHeadY,
    gargoyleHeadZ,
    gargoyleHeadTopY: gargoyleHeadY + 0.24 * S,
    hasLanternAndIvy
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matStone = makeMat('mat_gargoyle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_gargoyle_stone_dark', 'stone_mineral', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gargoyle_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.05
  });
  const matIron = makeMat('mat_gargoyle_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gargoyle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_gargoyle_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_gargoyle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_basalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
    if (matByName.mat_gargoyle_stone_dark) matByName.mat_gargoyle_stone_dark.color.set(p.dark);
    if (matByName.mat_gargoyle_trim) matByName.mat_gargoyle_trim.color.set(p.trim);
    if (matByName.mat_gargoyle_iron) matByName.mat_gargoyle_iron.color.set(p.iron);
    if (matByName.mat_gargoyle_brass) matByName.mat_gargoyle_brass.color.set(p.brass);
    if (matByName.mat_gargoyle_moss) matByName.mat_gargoyle_moss.color.set(p.moss);
    if (matByName.mat_gargoyle_glow) {
      matByName.mat_gargoyle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gargoyle_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gargoyle_glow, gHex, 1.55);
    }
  });

  const pedGroup = new THREE.Group();
  pedGroup.name = 'pedestal_assembly';
  animGroup.add(pedGroup);

  const plinthBase = markNamedPart(makeMesh(
    'perch_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, smoothVal, 0.96)),
    matStoneDark
  ));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  pedGroup.add(plinthBase);

  const plinthTier = markNamedPart(makeMesh(
    'perch_plinth_tier',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.80, L.plinthTierH, L.plinthD * 0.80, 0.042 * S, 2, smoothVal, 0.94)),
    matStone
  ));
  plinthTier.position.set(0, L.plinthH + L.plinthTierH * 0.5 - 0.01 * S, 0);
  pedGroup.add(plinthTier);

  const shaftMesh = markNamedPart(makeMesh(
    'perch_column_shaft',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.048 * S, 2, smoothVal, L.shaftTaper)),
    matStone
  ));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  pedGroup.add(shaftMesh);

  const buttressPts = [
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.12 * S, L.shaftH * 0.36],
    [0.06 * S, L.shaftH * 0.44],
    [0.05 * S, L.shaftH * 0.86],
    [-0.08 * S, L.shaftH * 0.96],
    [-0.14 * S, L.shaftH * 0.96]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.16 * S, 0.016 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const buttressOffset = L.shaftW * 0.45;
  for (const [bIdx, sx, sz, ry] of [
    [1, 1, 1, Math.PI * 0.25],
    [2, -1, 1, -Math.PI * 0.25],
    [3, 1, -1, Math.PI * 0.75],
    [4, -1, -1, -Math.PI * 0.75]
  ]) {
    const bMesh = makeMesh(`perch_buttress_${bIdx}`, buttressGeo, matStoneDark);
    bMesh.position.set(sx * buttressOffset, L.shaftBotY, sz * buttressOffset);
    bMesh.rotation.y = ry;
    pedGroup.add(bMesh);
  }
  buttressGeo.dispose();

  const panelH = Math.min(L.shaftH * 0.64, 1.32 * S);
  const panelW = L.shaftW * 0.54;
  const panelD = 0.095 * S;
  const panelY = L.shaftBotY + L.shaftH * 0.50;
  const panelBotFrac = Math.max(0, (panelY - panelH * 0.5 - L.shaftBotY) / L.shaftH);
  const shaftHalfAtPanel = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * panelBotFrac);
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.065 * S, 0.048 * S, 0.014 * S);
  let frontPanelMesh = null;
  for (const [pIdx, px, pz, ry] of [
    [1, 0, shaftHalfAtPanel + 0.018 * S, 0],
    [2, 0, -(shaftHalfAtPanel + 0.018 * S), Math.PI],
    [3, shaftHalfAtPanel + 0.018 * S, 0, Math.PI * 0.5],
    [4, -(shaftHalfAtPanel + 0.018 * S), 0, -Math.PI * 0.5]
  ]) {
    const pm = makeMesh(`perch_tracery_panel_${pIdx}`, panelGeo, matTrim);
    pm.position.set(px, panelY, pz);
    pm.rotation.y = ry;
    pedGroup.add(pm);
    if (pIdx === 1) frontPanelMesh = pm;
  }
  panelGeo.dispose();

  const heraldryMat = makeCanvasDecal('mat_gothic_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.dark, primaryColor: pal.brass, accentColor: pal.trim
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
  if (frontPanelMesh) {
    mountSurfaceDecal('perch_front_crest', frontPanelMesh, heraldryMat, [panelW * 0.66, panelW * 0.66], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.048 * S,
      surfaceOffset: 0.005 * S,
      parent: pedGroup
    });
  }

  const capitalMesh = markNamedPart(makeMesh(
    'perch_corbel_capital',
    bakeConvexEdgeHighlight(makeRoundedBox(L.slabW * 0.88, L.capitalH, L.slabD * 0.88, 0.036 * S, 2, smoothVal, 1.18)),
    matTrim
  ));
  capitalMesh.position.set(0, L.capitalBotY + L.capitalH * 0.5, 0);
  pedGroup.add(capitalMesh);

  const slabMesh = markNamedPart(makeMesh(
    'perch_capstone_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.032 * S, 2, smoothVal, 1.04)),
    matStoneDark
  ));
  slabMesh.position.set(0, L.slabBotY + L.slabH * 0.5, 0);
  pedGroup.add(slabMesh);

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.046 * S, 0.04 * S],
    [0.028 * S, 0.08 * S],
    [0.042 * S, 0.14 * S],
    [0.016 * S, 0.22 * S],
    [0, 0.27 * S]
  ], 10);
  const finCorner = L.slabW * 0.43;
  for (const [fIdx, fx, fz] of [
    [1, finCorner, -finCorner],
    [2, -finCorner, -finCorner],
    [3, finCorner, finCorner],
    [4, -finCorner, finCorner]
  ]) {
    const fin = makeMesh(`perch_finial_${fIdx}`, finialGeo, matIron);
    fin.position.set(fx, L.perchTopY - 0.015 * S, fz);
    pedGroup.add(fin);
  }
  finialGeo.dispose();

  const spoutGeo = makeTaperedTube(
    [[0, L.slabBotY + 0.03 * S, L.slabD * 0.34], [0, L.slabBotY + 0.01 * S, L.slabD * 0.62], [0, L.slabBotY - 0.05 * S, L.slabD * 0.78]],
    [0.068 * S, 0.054 * S, 0.042 * S],
    10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  const spoutMesh = markNamedPart(makeMesh('perch_rain_spout', spoutGeo, matTrim));
  pedGroup.add(spoutMesh);
  spoutGeo.dispose();

  const gargoyleGroup = new THREE.Group();
  gargoyleGroup.name = 'gargoyle_statue_group';
  animGroup.add(gargoyleGroup);

  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.50 * S, 0.38 * S, 0.11 * S, 2, 2.35, 1.24));
  const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, L.perchTopY + 0.36 * S, 0.02 * S);
  torsoMesh.rotation.x = 0.26;
  gargoyleGroup.add(torsoMesh);
  torsoGeo.dispose();

  const chestRidgeGeo = makeSmoothBlob(0.18 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.85, seed: 11
  });
  const chestRidge = makeMesh('gargoyle_chest_plate', chestRidgeGeo, matTrim);
  chestRidge.position.set(0, L.perchTopY + 0.44 * S, 0.16 * S);
  gargoyleGroup.add(chestRidge);
  chestRidgeGeo.dispose();

  const haunchGeo = makeSmoothBlob(0.18 * S, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 0.78, scaleY: 1.12, scaleZ: 1.05, seed: 19
  });
  const clawGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.045 * S],
    [0.010 * S, 0.095 * S],
    [0, 0.115 * S]
  ], 6)));

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const haunch = makeMesh(`gargoyle_haunch_${sideTag}`, haunchGeo, matStoneDark);
    haunch.position.set(sgn * 0.22 * S, L.perchTopY + 0.20 * S, -0.06 * S);
    haunch.rotation.set(0.18, sgn * 0.14, -sgn * 0.12);
    gargoyleGroup.add(haunch);

    const hindFoot = makeMesh(
      `gargoyle_hind_foot_${sideTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.08 * S, 0.22 * S, 0.028 * S, 2, 2.4)),
      matStoneDark
    );
    hindFoot.position.set(sgn * 0.24 * S, L.perchTopY + 0.03 * S, 0.04 * S);
    gargoyleGroup.add(hindFoot);

    const armGeo = makeTaperedTube([
      [sgn * 0.23 * S, L.perchTopY + 0.56 * S, 0.06 * S],
      [sgn * 0.34 * S, L.perchTopY + 0.34 * S, 0.18 * S],
      [sgn * 0.28 * S, L.perchTopY + 0.06 * S, 0.30 * S]
    ], [0.095 * S, 0.082 * S, 0.070 * S], 10, 8);
    const armMesh = makeMesh(`gargoyle_arm_${sideTag}`, armGeo, matStone);
    gargoyleGroup.add(armMesh);
    armGeo.dispose();

    const handMesh = makeMesh(
      `gargoyle_hand_${sideTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.17 * S, 0.025 * S, 2, 2.4)),
      matStoneDark
    );
    handMesh.position.set(sgn * 0.28 * S, L.perchTopY + 0.03 * S, 0.34 * S);
    gargoyleGroup.add(handMesh);

    for (const [cIdx, cxOff] of [[1, -0.038 * S], [2, 0], [3, 0.038 * S]]) {
      const claw = makeMesh(`gargoyle_claw_${sideTag}_${cIdx}`, clawGeo, matStoneDark);
      claw.position.set(sgn * 0.28 * S + cxOff, L.perchTopY + 0.025 * S, 0.41 * S);
      claw.rotation.x = Math.PI * 0.60;
      gargoyleGroup.add(claw);
    }
  }
  haunchGeo.dispose();
  clawGeo.dispose();

  const neckGeo = makeTaperedTube([
    [0, L.perchTopY + 0.54 * S, 0.08 * S],
    [0, L.perchTopY + 0.66 * S, 0.18 * S],
    [0, L.gargoyleHeadY, L.gargoyleHeadZ - 0.04 * S]
  ], [0.125 * S, 0.105 * S, 0.095 * S], 8, 8);
  const neckMesh = makeMesh('gargoyle_neck', neckGeo, matStone);
  gargoyleGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = makeCreatureHeadLoft({
    headProfile: 'draconic',
    headLen: 0.38 * S,
    craniumW: 0.26 * S,
    craniumH: 0.24 * S,
    snoutW: 0.16 * S,
    snoutH: 0.14 * S,
    snoutDrop: 0.04 * S,
    browRidge: 0.042 * S,
    cheekboneFlare: 0.032 * S
  });
  const headMesh = markNamedPart(makeMesh('gargoyle_head', headGeo, matStone));
  headMesh.position.set(0, L.gargoyleHeadY, L.gargoyleHeadZ);
  headMesh.rotation.x = 0.18;
  gargoyleGroup.add(headMesh);
  headGeo.dispose();

  const eyeRimGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 6, 12);
  const eyeCoreGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const earPts = [[0, 0], [0.065 * S, 0.02 * S], [0.14 * S, 0.16 * S], [0.03 * S, 0.12 * S], [-0.02 * S, 0.03 * S]];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.028 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const eyeRim = makeMesh(`gargoyle_eye_rim_${sideTag}`, eyeRimGeo, matBrass);
    eyeRim.position.set(sgn * 0.072 * S, L.gargoyleHeadY + 0.022 * S, L.gargoyleHeadZ + 0.148 * S);
    eyeRim.rotation.y = sgn * 0.32;
    gargoyleGroup.add(eyeRim);

    const eyeCore = makeMesh(`gargoyle_eye_glow_${sideTag}`, eyeCoreGeo, matGlow, false);
    eyeCore.position.set(sgn * 0.072 * S, L.gargoyleHeadY + 0.022 * S, L.gargoyleHeadZ + 0.150 * S);
    gargoyleGroup.add(eyeCore);

    const hornGeo = makeTaperedTube([
      [sgn * 0.08 * S, L.gargoyleHeadY + 0.09 * S, L.gargoyleHeadZ - 0.02 * S],
      [sgn * 0.19 * S, L.gargoyleHeadY + 0.24 * S, L.gargoyleHeadZ - 0.14 * S],
      [sgn * 0.24 * S, L.gargoyleHeadY + 0.36 * S, L.gargoyleHeadZ - 0.26 * S]
    ], [0.048 * S, 0.032 * S, 0.010 * S], 10, 8);
    const hornMesh = makeMesh(`gargoyle_horn_${sideTag}`, hornGeo, matStoneDark);
    gargoyleGroup.add(hornMesh);
    hornGeo.dispose();

    const earMesh = makeMesh(`gargoyle_ear_${sideTag}`, earGeo, matStoneDark);
    earMesh.position.set(sgn * 0.11 * S, L.gargoyleHeadY + 0.03 * S, L.gargoyleHeadZ - 0.03 * S);
    earMesh.rotation.set(0.12, sgn * -0.45, -sgn * 0.22);
    if (sgn < 0) earMesh.rotation.y = Math.PI + 0.45;
    gargoyleGroup.add(earMesh);
  }
  eyeRimGeo.dispose();
  eyeCoreGeo.dispose();
  earGeo.dispose();

  const wSpan = L.wingSpan;
  const wingMembranePts = [
    [0, 0],
    [wSpan * 0.44, 0.44 * S],
    [wSpan * 0.96, 0.68 * S],
    [wSpan * 0.84, 0.24 * S],
    [wSpan * 0.62, 0.10 * S],
    [wSpan * 0.42, -0.02 * S],
    [wSpan * 0.18, -0.08 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingMembranePts, 0.052 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
  }));

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const wingPivotY = L.perchTopY + 0.48 * S;
    const wingPivotZ = -0.10 * S;
    const wingMesh = markNamedPart(makeMesh(`gargoyle_wing_${sideTag}`, wingGeo, matStoneDark));
    wingMesh.position.set(sgn * 0.10 * S, wingPivotY, wingPivotZ);
    wingMesh.rotation.set(-0.18, sgn > 0 ? -0.46 : Math.PI + 0.46, 0);
    gargoyleGroup.add(wingMesh);

    const sparGeo = makeTaperedTube([
      [sgn * 0.11 * S, wingPivotY + 0.02 * S, wingPivotZ + 0.01 * S],
      [sgn * (0.12 * S + wSpan * 0.39), wingPivotY + 0.42 * S, wingPivotZ - wSpan * 0.19],
      [sgn * (0.12 * S + wSpan * 0.84), wingPivotY + 0.64 * S, wingPivotZ - wSpan * 0.42]
    ], [0.052 * S, 0.042 * S, 0.022 * S], 10, 8);
    const sparMesh = makeMesh(`gargoyle_wing_spar_${sideTag}`, sparGeo, matTrim);
    gargoyleGroup.add(sparMesh);
    sparGeo.dispose();
  }
  wingGeo.dispose();

  const tailGeo = makeTaperedTube([
    [0, L.perchTopY + 0.14 * S, -0.16 * S],
    [-0.14 * S, L.perchTopY + 0.08 * S, -0.34 * S],
    [-0.32 * S, L.perchTopY + 0.05 * S, -0.26 * S],
    [-0.38 * S, L.perchTopY + 0.11 * S, -0.06 * S]
  ], [0.062 * S, 0.048 * S, 0.036 * S, 0.018 * S], 14, 8);
  const tailMesh = markNamedPart(makeMesh('gargoyle_tail', tailGeo, matStone));
  gargoyleGroup.add(tailMesh);
  tailGeo.dispose();

  const tailSpade = makeMesh(
    'gargoyle_tail_spade',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))),
    matStoneDark
  );
  tailSpade.position.set(-0.38 * S, L.perchTopY + 0.12 * S, -0.04 * S);
  tailSpade.scale.set(0.85, 0.55, 1.35);
  gargoyleGroup.add(tailSpade);

  if (L.hasLanternAndIvy) {
    const bracketY = L.shaftBotY + L.shaftH * 0.78;
    const armStartX = L.shaftW * 0.44;
    const armEndX = Math.min(L.plinthW * 0.5 - 0.18 * S, L.shaftW * 0.5 + 0.30 * S);
    const armGeo = makeTaperedTube([
      [armStartX, bracketY, 0.06 * S],
      [armEndX - 0.06 * S, bracketY + 0.04 * S, 0.06 * S],
      [armEndX, bracketY - 0.02 * S, 0.06 * S]
    ], [0.028 * S, 0.024 * S, 0.020 * S], 10, 8);
    const bracketArm = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    pedGroup.add(bracketArm);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [armStartX, bracketY - 0.24 * S, 0.06 * S],
      [armEndX - 0.08 * S, bracketY + 0.02 * S, 0.06 * S],
      0.018 * S, matIron, { parent: pedGroup, embed: 0.025 * S }
    );

    const lanCenterY = bracketY - 0.32 * S;
    makeStrutBetween(
      'lantern_chain_link',
      [armEndX, bracketY - 0.02 * S, 0.06 * S],
      [armEndX, lanCenterY + 0.16 * S, 0.06 * S],
      0.012 * S, matIron, { parent: pedGroup, embed: 0.016 * S }
    );

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.145 * S, 0],
      [0.125 * S, 0.04 * S],
      [0.052 * S, 0.11 * S],
      [0.024 * S, 0.15 * S],
      [0, 0.17 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('lantern_roof_cap', lanCapGeo, matIron));
    lanCap.position.set(armEndX, lanCenterY + 0.06 * S, 0.06 * S);
    pedGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBase = makeMesh(
      'lantern_base_cup',
      bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.05 * S, 0.22 * S, 0.014 * S, 1, 2.6)),
      matBrass
    );
    lanBase.position.set(armEndX, lanCenterY - 0.12 * S, 0.06 * S);
    pedGroup.add(lanBase);

    const lanGlass = makeMesh(
      'lantern_glass_housing',
      makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.018 * S, 1, 2.5),
      matGlass, false
    );
    lanGlass.position.set(armEndX, lanCenterY - 0.02 * S, 0.06 * S);
    pedGroup.add(lanGlass);

    const lanCore = makeMesh(
      'lantern_flame_core',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))),
      matGlow, false
    );
    lanCore.position.set(armEndX, lanCenterY - 0.02 * S, 0.06 * S);
    lanCore.scale.set(0.85, 1.35, 0.85);
    pedGroup.add(lanCore);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `lantern_cage_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [armEndX + sx * 0.095 * S, lanCenterY - 0.11 * S, 0.06 * S + sz * 0.095 * S],
          [armEndX + sx * 0.105 * S, lanCenterY + 0.07 * S, 0.06 * S + sz * 0.105 * S],
          0.009 * S, matIron, { parent: pedGroup, embed: 0.012 * S }
        );
      }
    }

    const shackleRing = makeMesh('perch_side_shackle', new THREE.TorusGeometry(0.065 * S, 0.015 * S, 8, 14), matIron);
    shackleRing.rotation.y = Math.PI * 0.5;
    shackleRing.position.set(-(L.shaftW * 0.5 + 0.02 * S), L.shaftBotY + L.shaftH * 0.44, 0.14 * S);
    pedGroup.add(shackleRing);

    const ivySpecs = [
      [1, -0.48 * S, L.plinthH + 0.14 * S, 0.46 * S, 0.18 * S],
      [2, -0.42 * S, L.plinthH + 0.34 * S, 0.36 * S, 0.15 * S],
      [3, -0.34 * S, L.plinthH + 0.54 * S, 0.28 * S, 0.13 * S],
      [4, -0.54 * S, L.plinthH + 0.09 * S, 0.28 * S, 0.14 * S]
    ];
    for (const [iIdx, ix, iy, iz, rIvy] of ivySpecs) {
      const ivyGeo = makeSmoothBlob(rIvy, {
        wSeg: 10, hSeg: 8, amp: 0.13, freq: 3.1, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 30 + iIdx
      });
      const ivy = makeMesh(`perch_ivy_clump_${iIdx}`, ivyGeo, matMoss);
      ivy.position.set(ix, iy, iz);
      ivy.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      pedGroup.add(ivy);
      ivyGeo.dispose();
    }
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.perchTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('familiar_perch', animGroup, [0, L.gargoyleHeadTopY, L.gargoyleHeadZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pedGroup, {
    name: 'col_perch_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(gargoyleGroup, {
    name: 'col_gargoyle_statue',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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