// Asset: knight_stone_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Knight Stone Statue on stepped heraldic plinth with grounded greatsword, visored greathelm,
// asymmetric stone mantle/moss, optional heater shield & corner braziers, and localized night-mode rune glow.

export const meta = {
  id: 'knight_stone_statue',
  name: 'Knight Stone Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_marker', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'knight', 'statue', 'stone', 'monument', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    offering_slot: 'Front plinth ledge for placing candles, relics, or quest offerings',
    crown_mount: 'Top of helmet crest for status effects or perched familiars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'mossy_limestone', 'obsidian_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.36,
      max: 0.86,
      step: 0.05
    },
    hasBraziersAndShield: {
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
      label: 'Weathered Granite Guardian',
      values: { colorway: 'weathered_granite', accentColor: '', plinthHeight: 0.56, hasBraziersAndShield: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Limestone Sentinel',
      values: { colorway: 'mossy_limestone', accentColor: '', plinthHeight: 0.36, hasBraziersAndShield: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Citadel Monument',
      values: { colorway: 'weathered_granite', accentColor: '#D4A24C', plinthHeight: 0.86, hasBraziersAndShield: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Obsidian Vigil',
      values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', plinthHeight: 0.62, hasBraziersAndShield: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Mossy Relic Statue',
      values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', plinthHeight: 0.72, hasBraziersAndShield: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_stone_brazier',
    'medieval_banner_stand',
    'mossy_dungeon_pillar',
    'iron_dungeon_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeSubdividedSheet, makeDiamondBlade, makeSmoothBlob,
    makeVinylHead, makeHelmetShell, makeHelmetVisor, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_limestone', 'obsidian_basalt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.36, 0.86, 0.56);
  const hasBraziersAndShield = options.hasBraziersAndShield !== undefined ? Boolean(options.hasBraziersAndShield) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasBraziersAndShield, nightMode, scale: scaleVal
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
    weathered_granite: {
      stone: '#848C96',
      stoneDark: '#5A626D',
      trimMetal: '#C99A49',
      iron: '#3D444E',
      moss: '#4D7D47',
      rune: '#FF9E2C',
      plaqueBg: '#2F3540'
    },
    mossy_limestone: {
      stone: '#A9A493',
      stoneDark: '#757163',
      trimMetal: '#B98C47',
      iron: '#474B4E',
      moss: '#568E45',
      rune: '#4FE0B6',
      plaqueBg: '#3D3B32'
    },
    obsidian_basalt: {
      stone: '#434A56',
      stoneDark: '#2A2F38',
      trimMetal: '#9BA8B8',
      iron: '#242933',
      moss: '#3B6656',
      rune: '#00E5FF',
      plaqueBg: '#1D222B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseSlabH = 0.14 * S;
  const capH = 0.09 * S;
  const plinthH = plinthHeight * S;
  const dieH = Math.max(0.14 * S, plinthH - baseSlabH - capH);
  const daisH = 0.055 * S;
  const daisTopY = plinthH + daisH;

  const baseW = 1.08 * S;
  const baseD = 1.08 * S;
  const dieW = 0.80 * S;
  const dieD = 0.80 * S;
  const capW = 0.94 * S;
  const capD = 0.94 * S;
  const daisW = 0.66 * S;
  const daisD = 0.62 * S;

  const footH = 0.11 * S;
  const legSepX = 0.135 * S;
  const kneeY = daisTopY + 0.37 * S;
  const hipY = daisTopY + 0.62 * S;
  const waistY = daisTopY + 0.78 * S;
  const chestY = daisTopY + 1.02 * S;
  const shoulderY = daisTopY + 1.18 * S;
  const neckY = daisTopY + 1.25 * S;
  const headH = 0.44 * S;
  const headCenterY = neckY + headH * 0.46;
  const headCenterZ = 0.015 * S;

  const swordZ = 0.255 * S;
  const swordCrossY = daisTopY + 0.78 * S;
  const swordGripTopY = swordCrossY + 0.22 * S;

  const L = strictLayout({
    S, baseSlabH, capH, plinthH, dieH, daisH, daisTopY,
    baseW, baseD, dieW, dieD, capW, capD, daisW, daisD,
    footH, legSepX, kneeY, hipY, waistY, chestY, shoulderY, neckY,
    headH, headCenterY, headCenterZ, swordZ, swordCrossY, swordGripTopY,
    hasBraziersAndShield
  });

  const stoneSmooth = Math.max(2.3, roleProfile.smoothness || 2.45);
  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_statue_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.05,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_statue_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.91, metalness: 0.0
  });
  const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
    color: pal.trimMetal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRune = makeMat('mat_statue_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_statue_moss) matByName.mat_statue_moss.color.set(p.moss);
    if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.trimMetal);
    if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
    if (matByName.mat_statue_rune) {
      matByName.mat_statue_rune.color.set(rColor);
      setDayEmissive(matByName.mat_statue_rune, rColor, 0.16);
      setNightEmissive(matByName.mat_statue_rune, rColor, 1.35);
    }
  });

  const plinthParts = [];
  const figureParts = [];

  // ---- 1. Stepped Stone Pedestal Plinth ----
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseSlabH, L.baseD, 0.022 * S, { segments: 2, smoothness: stoneSmooth, taper: 0.96 }));
  const plinthBase = markNamedPart(makeMesh('plinth_base', baseGeo, matStoneDark));
  plinthBase.position.set(0, L.baseSlabH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthParts.push(plinthBase);
  baseGeo.dispose();

  const dieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dieW, L.dieH + 0.016 * S, L.dieD, 0.020 * S, { segments: 2, smoothness: stoneSmooth, taper: 0.95 }));
  const plinthDie = markNamedPart(makeMesh('plinth_die', dieGeo, matStone));
  plinthDie.position.set(0, L.baseSlabH + L.dieH * 0.5, 0);
  animGroup.add(plinthDie);
  plinthParts.push(plinthDie);
  dieGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.dieH + 0.008 * S, 0.11 * S, 0.014 * S, { segments: 2, smoothness: 2.6 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
      pil.position.set(sx * (L.dieW * 0.5 - 0.022 * S), L.baseSlabH + L.dieH * 0.5, sz * (L.dieD * 0.5 - 0.022 * S));
      animGroup.add(pil);
      plinthParts.push(pil);
    }
  }
  pilasterGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.018 * S, { segments: 2, smoothness: stoneSmooth, taper: 1.05 }));
  const plinthCap = markNamedPart(makeMesh('plinth_cap', capGeo, matStoneDark));
  plinthCap.position.set(0, L.baseSlabH + L.dieH + L.capH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthParts.push(plinthCap);
  capGeo.dispose();

  const daisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH + 0.012 * S, L.daisD, 0.015 * S, { segments: 2, smoothness: stoneSmooth, taper: 0.94 }));
  const plinthDais = markNamedPart(makeMesh('plinth_dais', daisGeo, matStone));
  plinthDais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthDais);
  plinthParts.push(plinthDais);
  daisGeo.dispose();

  // Front Heraldic Plaque + 512px Civilization Motif Decal
  const plaqueW = Math.min(0.42 * S, L.dieW * 0.56);
  const plaqueH = Math.min(0.24 * S, L.dieH * 0.68);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.028 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const plaqueFrame = markNamedPart(makeMesh('plinth_plaque_frame', plaqueGeo, matBronze));
  plaqueFrame.position.set(0, L.baseSlabH + L.dieH * 0.5, L.dieD * 0.5 + 0.006 * S);
  animGroup.add(plaqueFrame);
  plaqueGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_knight_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.plaqueBg,
      primaryColor: pal.trimMetal,
      accentColor: runeHex
    });
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.28, transparent: false });
  mountSurfaceDecal('plinth_heraldry_decal', plaqueFrame, matHeraldryDecal, [plaqueW * 0.86, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back Relief Tablet for Back-3/4 Polish
  const backTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.84, plaqueH * 0.78, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const backTablet = makeMesh('plinth_back_tablet', backTabGeo, matStoneDark);
  backTablet.position.set(0, L.baseSlabH + L.dieH * 0.5, -(L.dieD * 0.5 + 0.004 * S));
  animGroup.add(backTablet);
  backTabGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rFront = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBronze);
    rFront.position.set(sx * (plaqueW * 0.42), L.baseSlabH + L.dieH * 0.5, L.dieD * 0.5 + 0.022 * S);
    animGroup.add(rFront);
    const rBack = makeMesh(`back_tablet_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    rBack.position.set(sx * (plaqueW * 0.32), L.baseSlabH + L.dieH * 0.5, -(L.dieD * 0.5 + 0.018 * S));
    animGroup.add(rBack);
  }

  // Asymmetric Moss Clumps on Plinth
  const mossSpecs = [
    { name: 'plinth_moss_fl', pos: [0.34 * S, L.baseSlabH + 0.015 * S, 0.32 * S], r: 0.075 * S, sc: [1.3, 0.55, 1.1] },
    { name: 'plinth_moss_rb', pos: [-0.32 * S, L.plinthH + 0.010 * S, -0.30 * S], r: 0.062 * S, sc: [1.2, 0.50, 1.0] },
    { name: 'plinth_moss_side', pos: [0.42 * S, 0.045 * S, -0.18 * S], r: 0.058 * S, sc: [1.1, 0.65, 1.4] }
  ];
  for (const [mi, ms] of mossSpecs.entries()) {
    const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: ms.sc[0], scaleY: ms.sc[1], scaleZ: ms.sc[2], seed: 11 + mi * 7 });
    const mMesh = makeMesh(ms.name, mGeo, matMoss);
    mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
    mMesh.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // ---- 2. Knight Statue: Sabatons, Greaves, Knees & Thighs ----
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH, 0.26 * S, 0.032 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }));
  const greaveGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.078 * S, 0.08 * S],
    [0.094 * S, 0.22 * S],
    [0.086 * S, 0.30 * S],
    [0, 0.30 * S]
  ], 14, [1.0, 1.0, 1.08]);
  const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.115 * S, 0.032 * S, { segments: 2, smoothness: 2.3 }));
  const thighGeo = makeLatheProfile([
    [0, 0],
    [0.086 * S, 0],
    [0.106 * S, 0.14 * S],
    [0.116 * S, 0.27 * S],
    [0, 0.27 * S]
  ], 14, [1.05, 1.0, 1.02]);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const footX = sx * L.legSepX;

    const foot = makeMesh(`knight_sabaton_${side}`, sabatonGeo, matStoneDark);
    foot.position.set(footX, L.daisTopY + L.footH * 0.5 - 0.015 * S, 0.032 * S);
    foot.rotation.y = sx * 0.14;
    animGroup.add(foot);
    figureParts.push(foot);

    const greave = makeMesh(`knight_greave_${side}`, greaveGeo, matStone);
    greave.position.set(footX, L.daisTopY + L.footH - 0.025 * S, -0.010 * S);
    animGroup.add(greave);
    figureParts.push(greave);

    const knee = makeMesh(`knight_knee_${side}`, kneeGeo, matStoneDark);
    knee.position.set(footX, L.kneeY, 0.028 * S);
    knee.rotation.y = sx * 0.12;
    animGroup.add(knee);

    const thigh = makeMesh(`knight_thigh_${side}`, thighGeo, matStone);
    thigh.position.set(footX, L.kneeY - 0.015 * S, -0.012 * S);
    animGroup.add(thigh);
    figureParts.push(thigh);
  }
  sabatonGeo.dispose(); greaveGeo.dispose(); kneeGeo.dispose(); thighGeo.dispose();

  // ---- 3. Faulds, Tassets, Waist Belt & Cuirass ----
  const fauldsGeo = makeLatheProfile([
    [0, 0],
    [0.245 * S, 0],
    [0.238 * S, 0.06 * S],
    [0.205 * S, 0.16 * S],
    [0.188 * S, 0.22 * S],
    [0, 0.22 * S]
  ], 16, [1.14, 1.0, 0.88]);
  const faulds = markNamedPart(makeMesh('knight_faulds', fauldsGeo, matStoneDark));
  faulds.position.set(0, L.hipY - 0.04 * S, -0.008 * S);
  animGroup.add(faulds);
  figureParts.push(faulds);
  fauldsGeo.dispose();

  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.20 * S, 0.028 * S, 0.16, 0.06, { segX: 8, segY: 6, oval: 0.25 }));
  for (const sx of [-1, 1]) {
    const tasset = makeMesh(`knight_tasset_${sx > 0 ? 'l' : 'r'}`, tassetGeo, matStone);
    tasset.position.set(sx * 0.175 * S, L.hipY + 0.03 * S, 0.135 * S);
    tasset.rotation.set(-0.14, sx * 0.52, -sx * 0.08);
    animGroup.add(tasset);
  }
  tassetGeo.dispose();

  // Waist Belt & Bronze Buckle
  const beltPts = [];
  const beltSegs = 20;
  for (let i = 0; i < beltSegs; i++) {
    const ang = (i / beltSegs) * Math.PI * 2;
    beltPts.push([Math.sin(ang) * 0.235 * S, 0, Math.cos(ang) * 0.185 * S]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.032 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0] });
  const beltMesh = makeMesh('knight_waist_belt', beltGeo, matStoneDark);
  beltMesh.position.set(0, L.waistY, -0.008 * S);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.042 * S, -0.048 * S], [0, -0.066 * S], [-0.042 * S, -0.048 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const beltBuckle = makeMesh('knight_belt_buckle', buckleGeo, matBronze);
  beltBuckle.position.set(0, L.waistY, 0.186 * S);
  animGroup.add(beltBuckle);
  buckleGeo.dispose();

  // V-Tapered Hero Cuirass + Chest Keel + Back Spine + Gorget
  const cuirassGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.34 * S, 0.075 * S, { segments: 3, smoothness: 2.35, taper: 1.15 }));
  const cuirass = markNamedPart(makeMesh('knight_cuirass', cuirassGeo, matStone));
  cuirass.position.set(0, L.chestY, -0.006 * S);
  animGroup.add(cuirass);
  figureParts.push(cuirass);
  cuirassGeo.dispose();

  const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.18 * S], [0.048 * S, 0.08 * S], [0.024 * S, -0.16 * S], [0, -0.19 * S], [-0.024 * S, -0.16 * S], [-0.048 * S, 0.08 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const chestKeel = makeMesh('knight_chest_keel', keelGeo, matStoneDark);
  chestKeel.position.set(0, L.chestY + 0.015 * S, 0.168 * S);
  animGroup.add(chestKeel);
  keelGeo.dispose();

  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.34 * S, 0.045 * S, 0.014 * S, { segments: 2, smoothness: 2.5 }));
  const backSpine = makeMesh('knight_back_spine', backSpineGeo, matStoneDark);
  backSpine.position.set(0, L.chestY + 0.01 * S, -0.175 * S);
  animGroup.add(backSpine);
  backSpineGeo.dispose();

  const gorgetGeo = makeLatheProfile([
    [0, 0],
    [0.185 * S, 0],
    [0.192 * S, 0.035 * S],
    [0.155 * S, 0.095 * S],
    [0.132 * S, 0.125 * S],
    [0, 0.125 * S]
  ], 16, [1.08, 1.0, 0.96]);
  const gorget = markNamedPart(makeMesh('knight_gorget', gorgetGeo, matStoneDark));
  gorget.position.set(0, L.shoulderY - 0.015 * S, 0);
  animGroup.add(gorget);
  gorgetGeo.dispose();

  // ---- 4. Layered Pauldrons, Sculpted Arms & Gauntlets ----
  const pauldronOuterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.22 * S, 0.038 * S, 0.36, 0.28, { segX: 10, segY: 8, oval: 0.35 }));
  const pauldronInnerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.20 * S, 0.16 * S, 0.030 * S, 0.32, 0.22, { segX: 8, segY: 6, oval: 0.30 }));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const pOuter = makeMesh(`knight_pauldron_outer_${side}`, pauldronOuterGeo, matStone);
    pOuter.position.set(sx * 0.285 * S, L.shoulderY - 0.01 * S, 0);
    pOuter.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.42);
    animGroup.add(pOuter);
    figureParts.push(pOuter);

    const pInner = makeMesh(`knight_pauldron_lower_${side}`, pauldronInnerGeo, matStoneDark);
    pInner.position.set(sx * 0.315 * S, L.shoulderY - 0.095 * S, 0);
    pInner.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.26);
    animGroup.add(pInner);

    const pRivet = makeMesh(`knight_pauldron_rivet_${side}`, rivetGeo, matBronze);
    pRivet.position.set(sx * 0.28 * S, L.shoulderY + 0.045 * S, 0.075 * S);
    animGroup.add(pRivet);
  }
  pauldronOuterGeo.dispose(); pauldronInnerGeo.dispose();

  // Right Arm (-X): Gripping the Grounded Greatsword Hilt
  const rShoulderPos = [-0.26 * S, L.shoulderY - 0.04 * S, 0.01 * S];
  const rElbowPos = [-0.30 * S, L.chestY - 0.06 * S, 0.11 * S];
  const rWristPos = [-0.045 * S, L.swordGripTopY - 0.05 * S, L.swordZ - 0.015 * S];
  makeStrutBetween('knight_upper_arm_r', rShoulderPos, rElbowPos, [0.082 * S, 0.074 * S], matStone, { embed: 0.03 * S, radialSeg: 12, parent: animGroup });
  makeStrutBetween('knight_forearm_r', rElbowPos, rWristPos, [0.074 * S, 0.064 * S], matStoneDark, { embed: 0.025 * S, radialSeg: 12, parent: animGroup });

  const couterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, 0.095 * S, 0.028 * S, { segments: 2, smoothness: 2.3 }));
  const rCouter = makeMesh('knight_elbow_r', couterGeo, matStoneDark);
  rCouter.position.set(rElbowPos[0], rElbowPos[1], rElbowPos[2]);
  animGroup.add(rCouter);

  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.125 * S, 0.032 * S, { segments: 2, smoothness: 2.3 }));
  const rGauntlet = markNamedPart(makeMesh('knight_gauntlet_r', gauntletGeo, matStone));
  rGauntlet.position.set(-0.022 * S, L.swordGripTopY - 0.045 * S, L.swordZ);
  animGroup.add(rGauntlet);

  // Left Arm (+X): Holds Heater Shield if active, otherwise rests on Sword Pommel
  const lShoulderPos = [0.26 * S, L.shoulderY - 0.04 * S, 0.01 * S];
  const lElbowPos = hasBraziersAndShield
    ? [0.34 * S, L.chestY - 0.08 * S, 0.06 * S]
    : [0.30 * S, L.chestY - 0.04 * S, 0.11 * S];
  const lWristPos = hasBraziersAndShield
    ? [0.34 * S, L.waistY + 0.04 * S, 0.16 * S]
    : [0.042 * S, L.swordGripTopY + 0.035 * S, L.swordZ - 0.012 * S];

  makeStrutBetween('knight_upper_arm_l', lShoulderPos, lElbowPos, [0.082 * S, 0.074 * S], matStone, { embed: 0.03 * S, radialSeg: 12, parent: animGroup });
  makeStrutBetween('knight_forearm_l', lElbowPos, lWristPos, [0.074 * S, 0.064 * S], matStoneDark, { embed: 0.025 * S, radialSeg: 12, parent: animGroup });

  const lCouter = makeMesh('knight_elbow_l', couterGeo, matStoneDark);
  lCouter.position.set(lElbowPos[0], lElbowPos[1], lElbowPos[2]);
  animGroup.add(lCouter);

  const lGauntlet = markNamedPart(makeMesh('knight_gauntlet_l', gauntletGeo, matStone));
  lGauntlet.position.set(
    hasBraziersAndShield ? lWristPos[0] : 0.018 * S,
    hasBraziersAndShield ? lWristPos[1] : L.swordGripTopY + 0.040 * S,
    hasBraziersAndShield ? lWristPos[2] : L.swordZ
  );
  animGroup.add(lGauntlet);
  couterGeo.dispose(); gauntletGeo.dispose();

  // ---- 5. Grounded Stone-and-Iron Greatsword ----
  const bladeLen = L.swordCrossY - (L.daisTopY - 0.025 * S);
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.115 * S, 0.135 * S, 0.036 * S, 0.22));
  const swordBlade = markNamedPart(makeMesh('knight_sword_blade', bladeGeo, matStoneDark));
  swordBlade.position.set(0, L.swordCrossY, L.swordZ);
  swordBlade.rotation.x = Math.PI;
  animGroup.add(swordBlade);
  figureParts.push(swordBlade);
  bladeGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22 * S, 0.032 * S], [-0.07 * S, 0.052 * S], [0.07 * S, 0.052 * S], [0.22 * S, 0.032 * S], [0.20 * S, -0.028 * S], [0.06 * S, -0.044 * S], [-0.06 * S, -0.044 * S], [-0.20 * S, -0.028 * S]],
    0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const swordGuard = markNamedPart(makeMesh('knight_sword_guard', guardGeo, matBronze));
  swordGuard.position.set(0, L.swordCrossY, L.swordZ);
  animGroup.add(swordGuard);
  guardGeo.dispose();

  const swordRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const swordRune = markNamedPart(makeMesh('knight_sword_rune', swordRuneGeo, matRune, false));
  swordRune.position.set(0, L.swordCrossY + 0.004 * S, L.swordZ + 0.032 * S);
  animGroup.add(swordRune);
  swordRuneGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.026 * S, 0.12 * S],
    [0.030 * S, 0.22 * S],
    [0, 0.22 * S]
  ], 12);
  const swordGrip = makeMesh('knight_sword_grip', gripGeo, matIron);
  swordGrip.position.set(0, L.swordCrossY + 0.028 * S, L.swordZ);
  animGroup.add(swordGrip);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const swordPommel = makeMesh('knight_sword_pommel', pommelGeo, matBronze);
  swordPommel.position.set(0, L.swordGripTopY + 0.055 * S, L.swordZ);
  animGroup.add(swordPommel);
  pommelGeo.dispose();

  // ---- 6. Visored Greathelm + Crest Plume + Localized Visor Glow ----
  const helmCoreGeo = makeVinylHead(L.headH * 0.94, 16);
  const helmCore = makeMesh('knight_helm_core', helmCoreGeo, matStoneDark);
  helmCore.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(helmCore);
  figureParts.push(helmCore);
  helmCoreGeo.dispose();

  const helmCfg = {
    style: 'combat_helm',
    expand: 0.065,
    crownExpand: 0.085,
    sideExpand: 0.065,
    backExpand: 0.075,
    wallThick: 0.028,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 22,
    faceBotElevDeg: -26,
    chinGuard: true,
    browOverhang: 0.022,
    crownRidge: 0.018
  };
  const helmShellGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
  const helmShell = markNamedPart(makeMesh('knight_helm_shell', helmShellGeo, matStone));
  helmShell.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(helmShell);
  figureParts.push(helmShell);
  helmShellGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    domeBulge: 0.018,
    keelRidge: 0.016
  }));
  const helmVisor = markNamedPart(makeMesh('knight_helm_visor', visorGeo, matStoneDark));
  helmVisor.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(helmVisor);
  visorGeo.dispose();

  // Subtle Recessed Visor Eye-Slit Accent (Night-Mode Glow)
  const slitGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.020 * S, 0.006 * S, { segments: 1, smoothness: 2.6 });
  const visorGlow = makeMesh('knight_visor_slit_glow', slitGeo, matRune, false);
  visorGlow.position.set(0, L.headCenterY + 0.028 * S, L.headCenterZ + L.headH * 0.44);
  animGroup.add(visorGlow);
  slitGeo.dispose();

  // Bold Sculpted Helmet Crest (Sagittal Plane, Crown to Nape)
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.06 * S, 0.25 * S],
    [0.00 * S, 0.30 * S],
    [-0.14 * S, 0.28 * S],
    [-0.25 * S, 0.16 * S],
    [-0.24 * S, -0.02 * S],
    [-0.17 * S, 0.02 * S],
    [-0.15 * S, 0.15 * S],
    [-0.04 * S, 0.20 * S]
  ], 0.046 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const helmCrest = markNamedPart(makeMesh('knight_helm_crest', crestGeo, matBronze));
  helmCrest.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(helmCrest);
  figureParts.push(helmCrest);
  crestGeo.dispose();

  // ---- 7. Optional Structure Knob: Heater Shield, Stone Mantle Cape & Corner Braziers ----
  if (L.hasBraziersAndShield) {
    // Flowing Carved Stone Cape (Back-3/4 Hero Silhouette)
    const capeGeo = makeSubdividedSheet(0.50 * S, 0.96 * S, 0.042 * S, {
      segX: 10, segY: 10,
      topWidthRatio: 0.88, bottomWidthRatio: 1.24,
      curveZ: -0.06 * S, slopeZ: -0.15 * S, wrapCurvX: 1.35,
      pleatAmp: 0.022 * S, pleatCount: 4, centered: false
    });
    const stoneCape = markNamedPart(makeMesh('knight_stone_cape', capeGeo, matStoneDark));
    stoneCape.position.set(0, L.shoulderY - 0.02 * S, -0.155 * S);
    animGroup.add(stoneCape);
    figureParts.push(stoneCape);
    capeGeo.dispose();

    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`knight_cape_clasp_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBronze);
      clasp.scale.set(1.6, 1.6, 1.6);
      clasp.position.set(sx * 0.165 * S, L.shoulderY - 0.01 * S, -0.155 * S);
      animGroup.add(clasp);
    }

    // Heraldic Heater Shield Mounted on Left Forearm
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.21 * S, 0.25 * S],
      [0.21 * S, 0.25 * S],
      [0.20 * S, -0.04 * S],
      [0.11 * S, -0.22 * S],
      [0, -0.31 * S],
      [-0.11 * S, -0.22 * S],
      [-0.20 * S, -0.04 * S]
    ], 0.048 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
    const shieldMesh = markNamedPart(makeMesh('knight_heater_shield', shieldGeo, matStone));
    shieldMesh.position.set(0.39 * S, L.waistY + 0.02 * S, 0.18 * S);
    shieldMesh.rotation.set(-0.08, 0.42, -0.08);
    animGroup.add(shieldMesh);
    figureParts.push(shieldMesh);
    shieldGeo.dispose();

    const shieldBossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 1)));
    const shieldBoss = makeMesh('knight_shield_boss', shieldBossGeo, matBronze);
    shieldBoss.position.set(0.415 * S, L.waistY + 0.04 * S, 0.22 * S);
    shieldBoss.rotation.set(-0.08, 0.42, -0.08);
    shieldBoss.scale.set(1.0, 1.0, 0.55);
    animGroup.add(shieldBoss);
    shieldBossGeo.dispose();

    // Twin Front-Corner Iron & Stone Braziers (Clamped Strictly Inside Plinth Base Footprint)
    const brazierGeo = makeLatheProfile([
      [0, 0],
      [0.078 * S, 0],
      [0.062 * S, 0.04 * S],
      [0.048 * S, 0.14 * S],
      [0.105 * S, 0.21 * S],
      [0.112 * S, 0.25 * S],
      [0.086 * S, 0.25 * S],
      [0.072 * S, 0.21 * S],
      [0, 0.21 * S]
    ], 14);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));

    const bx = L.baseW * 0.5 - 0.145 * S;
    const bz = L.baseD * 0.5 - 0.145 * S;
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const brazier = markNamedPart(makeMesh(`plinth_brazier_${side}`, brazierGeo, matIron));
      brazier.position.set(sx * bx, L.baseSlabH - 0.012 * S, bz);
      animGroup.add(brazier);
      plinthParts.push(brazier);

      const ember = makeMesh(`plinth_brazier_ember_${side}`, emberGeo, matRune, false);
      ember.position.set(sx * bx, L.baseSlabH + 0.22 * S, bz);
      ember.scale.set(1.0, 1.25, 1.0);
      ember.rotation.y = sx * 0.4;
      animGroup.add(ember);
    }
    brazierGeo.dispose(); emberGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 8. Sockets & Colliders ----
  addSocket('offering_slot', animGroup, [0, L.baseSlabH, L.dieD * 0.5 + 0.09 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('crown_mount', animGroup, [0, L.headCenterY + 0.30 * S, L.headCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthParts, {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(figureParts, {
    name: 'col_statue_figure',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}