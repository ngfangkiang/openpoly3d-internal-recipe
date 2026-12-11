// Asset: crows_nest_basket | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Pirate ship masthead lookout basket with flared oak staves, iron hoops, ladder, brass spyglass, rope coil, pennant flag, and hanging harbor lantern.
export const meta = {
  id: 'crows_nest_basket',
  name: 'Crows Nest Basket',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lookout_platform', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['pirate', 'nautical', 'crows_nest', 'lookout', 'mast', 'basket', 'maritime', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Base ladder approach at the front-bottom of the mast column',
    roof_mount: 'Top cap of the masthead spar for weathervanes, lanterns, or bird perches',
    interior_socket: 'Center of the planked lookout deck inside the basket for a lookout prop or loot',
    slot_1: 'Front rim mount point for nautical instruments or signal beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'crimson_corsair', 'abyssal_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.52,
      max: 0.82,
      step: 0.05
    },
    hasFlagAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLookoutGear: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Oak Lookout',
      values: { colorway: 'weathered_oak', accentColor: '', basketRadius: 0.66, hasFlagAndLantern: true, hasLookoutGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Driftwood Tub',
      values: { colorway: 'abyssal_driftwood', accentColor: '', basketRadius: 0.52, hasFlagAndLantern: false, hasLookoutGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Corsair Masthead',
      values: { colorway: 'crimson_corsair', accentColor: '', basketRadius: 0.82, hasFlagAndLantern: true, hasLookoutGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ghost Ship Watch',
      values: { colorway: 'abyssal_driftwood', accentColor: '#00E5FF', basketRadius: 0.68, hasFlagAndLantern: true, hasLookoutGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Signal Perch',
      values: { colorway: 'crimson_corsair', accentColor: '#FF9E2C', basketRadius: 0.74, hasFlagAndLantern: true, hasLookoutGear: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_wooden_mast',
    'ships_brass_wheel',
    'wooden_pirate_barrel',
    'harbor_rope_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeBonePivot, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferWorldTerrainRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'crimson_corsair', 'abyssal_driftwood'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketRadius = clamp(options.basketRadius, 0.52, 0.82, 0.66);
  const hasFlagAndLantern = options.hasFlagAndLantern !== undefined ? Boolean(options.hasFlagAndLantern) : true;
  const hasLookoutGear = options.hasLookoutGear !== undefined ? Boolean(options.hasLookoutGear) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketRadius, hasFlagAndLantern, hasLookoutGear, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_oak:     { wood: '#9C6B3F', darkWood: '#6A4426', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', rope: '#C8A878', glow: '#FF9E2C' },
    crimson_corsair:   { wood: '#7D482A', darkWood: '#4E2C1B', iron: '#2F343D', brass: '#E6B84C', cloth: '#B8293A', rope: '#D1B382', glow: '#FFAE38' },
    abyssal_driftwood: { wood: '#6F7378', darkWood: '#4A4F56', iron: '#323A44', brass: '#B59B62', cloth: '#2D6A73', rope: '#A69D88', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBasketBot = basketRadius * S;
  const rBasketTop = (basketRadius + 0.11) * S;
  const basketH = 0.92 * S;
  const mastLowerH = 1.05 * S;
  const deckThick = 0.11 * S;
  const deckY = mastLowerH;
  const rimY = deckY + deckThick + basketH;
  const mastZ = -rBasketBot * 0.24;
  const rMastBot = 0.21 * S;
  const rMastTop = 0.145 * S;
  const topMastH = hasFlagAndLantern ? 1.15 * S : 0.42 * S;
  const mastTopY = rimY + topMastH;
  const staveCount = 14;
  const staveThick = 0.052 * S;

  const L = strictLayout({
    S, rBasketBot, rBasketTop, basketH, mastLowerH, deckThick, deckY, rimY,
    mastZ, rMastBot, rMastTop, topMastH, mastTopY, staveCount, staveThick,
    hasFlagAndLantern, hasLookoutGear
  });

  const matWood = makeMat('mat_nest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_nest_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_nest_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_nest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_nest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_nest_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_nest_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_nest_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nest_wood) matByName.mat_nest_wood.color.set(p.wood);
    if (matByName.mat_nest_dark_wood) matByName.mat_nest_dark_wood.color.set(p.darkWood);
    if (matByName.mat_nest_rope) matByName.mat_nest_rope.color.set(p.rope);
    if (matByName.mat_nest_iron) matByName.mat_nest_iron.color.set(p.iron);
    if (matByName.mat_nest_brass) matByName.mat_nest_brass.color.set(p.brass);
    if (matByName.mat_nest_cloth) matByName.mat_nest_cloth.color.set(p.cloth);
    if (matByName.mat_nest_lantern_glow) {
      matByName.mat_nest_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_nest_lantern_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_nest_lantern_glow, gHex, 1.55);
    }
  });

  const mastPlinthGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot * 1.95, 0],
    [L.rMastBot * 1.95, 0.07 * S],
    [L.rMastBot * 1.68, 0.15 * S],
    [L.rMastBot * 1.18, 0.22 * S],
    [0, 0.22 * S]
  ], 12);
  const mastPlinth = markNamedPart(makeMesh('mast_base_collar', mastPlinthGeo, matDarkWood));
  mastPlinth.position.set(0, 0, L.mastZ);
  animGroup.add(mastPlinth);
  mastPlinthGeo.dispose();

  const mastColGeo = makeLatheProfile([
    [0, 0.16 * S],
    [L.rMastBot, 0.16 * S],
    [L.rMastBot * 0.90, L.deckY],
    [L.rMastTop * 1.06, L.rimY],
    [L.rMastTop, L.mastTopY - 0.05 * S],
    [L.rMastTop * 1.38, L.mastTopY - 0.04 * S],
    [L.rMastTop * 1.38, L.mastTopY + 0.04 * S],
    [L.rMastTop * 0.72, L.mastTopY + 0.09 * S],
    [0, L.mastTopY + 0.11 * S]
  ], 12);
  const mastCol = markNamedPart(makeMesh('mast_column', mastColGeo, matDarkWood));
  mastCol.position.set(0, 0, L.mastZ);
  animGroup.add(mastCol);
  mastColGeo.dispose();

  const mastBandGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot * 1.05, 0],
    [L.rMastBot * 1.05, 0.09 * S],
    [0, 0.09 * S]
  ], 12);
  const mastBand = makeMesh('mast_iron_band', mastBandGeo, matIron);
  mastBand.position.set(0, 0.42 * S, L.mastZ);
  animGroup.add(mastBand);
  mastBandGeo.dispose();

  const crossBeamX = makeMesh(
    'crosstree_beam_x',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rBasketBot * 1.88, 0.10 * S, 0.12 * S, 0.02 * S, 2, 2.5)),
    matDarkWood
  );
  crossBeamX.position.set(0, L.deckY - 0.055 * S, L.mastZ * 0.4);
  animGroup.add(crossBeamX);

  const crossBeamZ = makeMesh(
    'crosstree_beam_z',
    bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.092 * S, L.rBasketBot * 1.88, 0.02 * S, 2, 2.5)),
    matDarkWood
  );
  crossBeamZ.position.set(0, L.deckY - 0.062 * S, 0);
  animGroup.add(crossBeamZ);

  const strutTargets = [
    ['fl', L.rBasketBot * 0.68, L.rBasketBot * 0.52],
    ['fr', -L.rBasketBot * 0.68, L.rBasketBot * 0.52],
    ['bl', L.rBasketBot * 0.62, -L.rBasketBot * 0.58],
    ['br', -L.rBasketBot * 0.62, -L.rBasketBot * 0.58]
  ];
  for (const [tag, tx, tz] of strutTargets) {
    makeStrutBetween(
      `crosstree_strut_${tag}`,
      [0, L.deckY - 0.56 * S, L.mastZ],
      [tx, L.deckY + 0.02 * S, tz],
      [0.048 * S, 0.042 * S],
      matDarkWood,
      { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
    );
  }

  const deckGeo = makeLatheProfile([
    [0, 0],
    [L.rBasketBot + 0.03 * S, 0],
    [L.rBasketBot + 0.045 * S, L.deckThick * 0.45],
    [L.rBasketBot + 0.035 * S, L.deckThick],
    [0, L.deckThick]
  ], 16);
  const deckMesh = markNamedPart(makeMesh('platform_deck', deckGeo, matDarkWood));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const floorPlankCount = 5;
  for (let pi = 0; pi < floorPlankCount; pi++) {
    const px = ((pi - (floorPlankCount - 1) * 0.5) / floorPlankCount) * (L.rBasketBot * 1.56);
    const chord = Math.sqrt(Math.max(0.08 * S, L.rBasketBot * L.rBasketBot - px * px)) * 1.84;
    const pGeo = makeRoundedBox(L.rBasketBot * 0.27, 0.024 * S, chord, 0.008 * S, 1, 2.5);
    const plank = makeMesh(`deck_plank_${pi + 1}`, pGeo, matWood);
    plank.position.set(px, L.deckY + L.deckThick + 0.008 * S, 0);
    plank.rotation.z = (rand() - 0.5) * 0.025;
    animGroup.add(plank);
    pGeo.dispose();
  }

  const flareAng = Math.atan2(L.rBasketTop - L.rBasketBot, L.basketH);
  const staveLen = Math.hypot(L.rBasketTop - L.rBasketBot, L.basketH) + 0.04 * S;
  const staveW = (2 * Math.PI * L.rBasketBot / L.staveCount) * 0.96;
  const staveGeo = makeRoundedBox(staveW, staveLen, L.staveThick, 0.014 * S, 2, 2.45, L.rBasketTop / L.rBasketBot);
  const rBasketMid = (L.rBasketBot + L.rBasketTop) * 0.5;
  const staveCenterY = L.deckY + L.deckThick + L.basketH * 0.5 - 0.01 * S;

  for (let si = 0; si < L.staveCount; si++) {
    const ang = (si / L.staveCount) * Math.PI * 2;
    const sx = Math.sin(ang) * rBasketMid;
    const sz = Math.cos(ang) * rBasketMid;
    const stave = makeMesh(`basket_stave_${si + 1}`, staveGeo, si % 3 === 0 ? matDarkWood : matWood);
    stave.position.set(sx, staveCenterY, sz);
    stave.rotation.y = ang;
    stave.rotateX(flareAng + (rand() - 0.5) * 0.03);
    animGroup.add(stave);
  }
  staveGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rBasketTop + 0.004 * S, 0.052 * S, 10, 24);
  rimGeo.rotateX(Math.PI * 0.5);
  const rimMesh = markNamedPart(makeMesh('basket_top_rim', rimGeo, matDarkWood));
  rimMesh.position.set(0, L.rimY, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const hoopHeights = [
    { name: 'basket_hoop_low', t: 0.24 },
    { name: 'basket_hoop_high', t: 0.74 }
  ];
  const rivetGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (const hSpec of hoopHeights) {
    const hy = L.deckY + L.deckThick + L.basketH * hSpec.t;
    const rHoop = L.rBasketBot + (L.rBasketTop - L.rBasketBot) * hSpec.t + L.staveThick * 0.55;
    const hoopGeo = new THREE.TorusGeometry(rHoop, 0.024 * S, 8, 24);
    hoopGeo.rotateX(Math.PI * 0.5);
    const hoopMesh = markNamedPart(makeMesh(hSpec.name, hoopGeo, matIron));
    hoopMesh.position.set(0, hy, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < 6; ri++) {
      const rAng = (ri / 6) * Math.PI * 2 + 0.26;
      const rivet = makeMesh(`${hSpec.name}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * (rHoop + 0.018 * S), hy, Math.cos(rAng) * (rHoop + 0.018 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const plaqueY = L.deckY + L.deckThick + L.basketH * 0.50;
  const rPlaqueZ = rBasketMid + L.staveThick * 0.5 + 0.022 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.19 * S, -0.022 * S],
    [0.21 * S, 0],
    [0.18 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 16));
  plaqueGeo.rotateX(Math.PI * 0.5);
  const plaqueMesh = markNamedPart(makeMesh('nest_front_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, plaqueY, rPlaqueZ);
  plaqueMesh.rotation.x = -flareAng;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const compassMat = makeCanvasDecal('mat_nest_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.darkWood,
      primaryColor: pal.brass,
      accentColor: pal.cloth
    });
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('nest_front_compass', plaqueMesh, compassMat, [0.31 * S, 0.31 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ladderZ = L.mastZ - L.rMastBot - 0.06 * S;
  const ladderHalfW = 0.14 * S;
  const ladderTopY = L.deckY + 0.04 * S;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * ladderHalfW, 0.02 * S, ladderZ - 0.08 * S],
      [sgn * ladderHalfW, ladderTopY, ladderZ + 0.02 * S],
      0.022 * S,
      matDarkWood,
      { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
    );
  }
  for (let rungIdx = 0; rungIdx < 4; rungIdx++) {
    const tR = (rungIdx + 0.65) / 4.2;
    const ry = 0.02 * S + (ladderTopY - 0.02 * S) * tR;
    const rz = (ladderZ - 0.08 * S) + 0.10 * S * tR;
    makeStrutBetween(
      `ladder_rung_${rungIdx + 1}`,
      [-ladderHalfW, ry, rz],
      [ladderHalfW, ry, rz],
      0.018 * S,
      matRope,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );
  }

  if (L.hasFlagAndLantern) {
    const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.mastTopY - 0.24 * S, L.mastZ], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-28, 28], z: [-12, 12] }
    }));
    const flagW = 0.88 * S;
    const flagH = 0.34 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.016 * S, {
      segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2
    });
    flagGeo.translate(flagW * 0.5 + L.rMastTop * 0.75, 0, 0);
    bindAutoSkinByAxis('pirate_pennant_flag', flagGeo, matCloth, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
    });
    flagGeo.dispose();

    const davitAng = 0.68;
    const dBaseX = Math.sin(davitAng) * L.rBasketTop;
    const dBaseZ = Math.cos(davitAng) * L.rBasketTop;
    const dMidX = Math.sin(davitAng) * (L.rBasketTop + 0.06 * S);
    const dMidZ = Math.cos(davitAng) * (L.rBasketTop + 0.06 * S);
    const dTipX = Math.sin(davitAng) * (L.rBasketTop + 0.34 * S);
    const dTipZ = Math.cos(davitAng) * (L.rBasketTop + 0.34 * S);
    const dPeakY = L.rimY + 0.44 * S;

    makeStrutBetween('lantern_davit_post', [dBaseX, L.rimY - 0.14 * S, dBaseZ], [dMidX, dPeakY, dMidZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    makeStrutBetween('lantern_davit_arm', [dMidX, dPeakY, dMidZ], [dTipX, dPeakY - 0.03 * S, dTipZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    makeStrutBetween('lantern_davit_brace', [dBaseX, L.rimY + 0.06 * S, dBaseZ], [(dMidX + dTipX) * 0.5, dPeakY - 0.02 * S, (dMidZ + dTipZ) * 0.5], 0.015 * S, matIron, { parent: animGroup, embed: 0.018 * S, radialSeg: 6 });

    const lanTopY = dPeakY - 0.18 * S;
    makeStrutBetween('lantern_chain', [dTipX, dPeakY - 0.03 * S, dTipZ], [dTipX, lanTopY, dTipZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.105 * S, 0.025 * S],
      [0.060 * S, 0.085 * S],
      [0.024 * S, 0.115 * S],
      [0, 0.12 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(dTipX, lanTopY - 0.10 * S, dTipZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.065 * S, 0.01 * S],
      [0.095 * S, 0.055 * S],
      [0, 0.055 * S]
    ], 8);
    const lanBase = makeMesh('harbor_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(dTipX, lanTopY - 0.34 * S, dTipZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0.025 * S],
      [0.048 * S, 0.085 * S],
      [0.022 * S, 0.145 * S],
      [0, 0.165 * S]
    ], 10);
    const lanCore = markNamedPart(makeMesh('harbor_lantern_flame', lanCoreGeo, matGlow, false));
    lanCore.position.set(dTipX, lanTopY - 0.285 * S, dTipZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [0.078 * S, 0],
      [0.084 * S, 0.185 * S],
      [0, 0.185 * S]
    ], 8);
    const lanGlass = makeMesh('harbor_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(dTipX, lanTopY - 0.285 * S, dTipZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const cAng = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = dTipX + Math.cos(cAng) * 0.086 * S;
      const cz = dTipZ + Math.sin(cAng) * 0.086 * S;
      makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [cx, lanTopY - 0.29 * S, cz], [cx, lanTopY - 0.09 * S, cz], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
    }
  }

  if (L.hasLookoutGear) {
    const spyAng = -0.52;
    const spyX = Math.sin(spyAng) * L.rBasketTop;
    const spyZ = Math.cos(spyAng) * L.rBasketTop;
    const cradle = makeMesh('spyglass_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, 0.08 * S, 0.014 * S, 1, 2.5)), matIron);
    cradle.position.set(spyX, L.rimY + 0.055 * S, spyZ);
    cradle.rotation.y = spyAng;
    animGroup.add(cradle);

    const spyGeo = makeLatheProfile([
      [0, -0.24 * S],
      [0.032 * S, -0.24 * S],
      [0.036 * S, -0.06 * S],
      [0.046 * S, -0.05 * S],
      [0.050 * S, 0.10 * S],
      [0.062 * S, 0.11 * S],
      [0.066 * S, 0.28 * S],
      [0, 0.28 * S]
    ], 12);
    spyGeo.rotateX(Math.PI * 0.5);
    const spyglass = markNamedPart(makeMesh('brass_spyglass', spyGeo, matBrass));
    spyglass.position.set(spyX, L.rimY + 0.115 * S, spyZ);
    spyglass.rotation.set(-0.22, spyAng, 0);
    animGroup.add(spyglass);
    spyGeo.dispose();

    const coilPts = [];
    const rCoilBase = 0.16 * S;
    const coilCenterX = -L.rBasketBot * 0.34;
    const coilCenterZ = L.rBasketBot * 0.22;
    const coilBaseY = L.deckY + L.deckThick + 0.042 * S;
    for (let k = 0; k <= 36; k++) {
      const t = k / 36;
      const theta = t * Math.PI * 6;
      const rLoop = rCoilBase * (1.0 - 0.38 * t);
      coilPts.push([
        coilCenterX + Math.cos(theta) * rLoop,
        coilBaseY + t * 0.095 * S,
        coilCenterZ + Math.sin(theta) * rLoop
      ]);
    }
    const ropeGeo = makeTaperedTube(coilPts, 0.032 * S, 36, 8);
    const ropeMesh = markNamedPart(makeMesh('coiled_hemp_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const bellY = L.rimY + 0.12 * S;
    const bellZ = L.mastZ + L.rMastTop + 0.11 * S;
    makeStrutBetween('bell_bracket', [0, bellY + 0.10 * S, L.mastZ], [0, bellY + 0.10 * S, bellZ + 0.02 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.072 * S, 0.035 * S],
      [0.056 * S, 0.105 * S],
      [0.040 * S, 0.145 * S],
      [0, 0.155 * S]
    ], 12);
    const bellMesh = markNamedPart(makeMesh('lookout_brass_bell', bellGeo, matBrass));
    bellMesh.position.set(0, bellY - 0.055 * S, bellZ);
    animGroup.add(bellMesh);
    bellGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.rBasketBot * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.mastTopY + 0.11 * S, L.mastZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY + L.deckThick + 0.02 * S, L.rBasketBot * 0.14], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.rimY + 0.05 * S, L.rBasketTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_mast_trunk',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckY * 0.5, L.mastZ],
    halfExtents: [L.rMastBot * 1.4, L.deckY * 0.5, L.rMastBot * 1.4],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_nest_basket',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckY + (L.deckThick + L.basketH) * 0.5, 0],
    halfExtents: [L.rBasketTop + 0.04 * S, (L.deckThick + L.basketH) * 0.5, L.rBasketTop + 0.04 * S],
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