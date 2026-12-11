// Asset: carved_dwarf_figure | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted tabletop dwarf warrior figurine on a stepped rune plinth with braided beard, horned helm, and optional warhammer & buckler.

export const meta = {
  id: 'carved_dwarf_figure',
  name: 'Carved Dwarf Figure',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_figurine', 'customizable_colorway'],
  sceneTags: ['dwarf', 'figurine', 'carved', 'boardgame', 'miniature', 'fantasy', 'wood', 'statue', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for tabletop pickup, placement, or showcase display'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'runestone_slate', 'gilded_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasWarhammerAndShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHornedHelm: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Oak Dwarf',
      values: { colorway: 'aged_oak', accentColor: '', bodyHeight: 0.42, hasWarhammerAndShield: true, hasHornedHelm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Pawn',
      values: { colorway: 'runestone_slate', accentColor: '', bodyHeight: 0.32, hasWarhammerAndShield: false, hasHornedHelm: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ebony Thane',
      values: { colorway: 'gilded_ebony', accentColor: '', bodyHeight: 0.54, hasWarhammerAndShield: true, hasHornedHelm: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Runelit Slate Guardian',
      values: { colorway: 'runestone_slate', accentColor: '#00E5FF', bodyHeight: 0.44, hasWarhammerAndShield: true, hasHornedHelm: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Horned Oak Elder',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', bodyHeight: 0.40, hasWarhammerAndShield: false, hasHornedHelm: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_elven_archer_figure',
    'wooden_tavern_dice_set',
    'hex_battle_board_tray',
    'brass_turn_counter_token'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeVinylHead, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'runestone_slate', 'gilded_ebony'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.32, 0.54, 0.42);
  const hasWarhammerAndShield = options.hasWarhammerAndShield !== undefined ? Boolean(options.hasWarhammerAndShield) : true;
  const hasHornedHelm = options.hasHornedHelm !== undefined ? Boolean(options.hasHornedHelm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasWarhammerAndShield, hasHornedHelm, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    hostRoleTrack: 'dwarf_veteran'
  });

  const PALETTES = {
    aged_oak: {
      primary: '#9C6B3F',
      accentWood: '#6E4726',
      skinWood: '#C99768',
      beard: '#B68555',
      helm: '#5A626E',
      trim: '#D4A24C',
      horn: '#E5D7BC',
      felt: '#2D3A34',
      rune: '#FF9E2C',
      microPrimary: 'wood'
    },
    runestone_slate: {
      primary: '#737C88',
      accentWood: '#4E5661',
      skinWood: '#9BA3AE',
      beard: '#868F9B',
      helm: '#434A54',
      trim: '#C9A45C',
      horn: '#D4CFC2',
      felt: '#262C36',
      rune: '#00E5FF',
      microPrimary: 'stone'
    },
    gilded_ebony: {
      primary: '#4A382D',
      accentWood: '#33251E',
      skinWood: '#7A5B47',
      beard: '#694E3D',
      helm: '#363C45',
      trim: '#E6B84C',
      horn: '#EFE2C6',
      felt: '#5A1F28',
      rune: '#FF3B6B',
      microPrimary: 'wood'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const runeHex = resolveHex(accentColor, pal.rune);
  const isStone = colorway === 'runestone_slate';

  const S = scaleVal;
  const H = bodyHeight * S;
  const plinthH = H * 0.145;
  const rPlinth = H * 0.285;
  const bootH = H * 0.135;
  const tunicBotY = plinthH + bootH * 0.72;
  const tunicH = H * 0.22;
  const torsoY = tunicBotY + tunicH * 0.84;
  const torsoH = H * 0.24;
  const torsoW = H * 0.34;
  const torsoD = H * 0.245;
  const beltY = tunicBotY + tunicH * 0.78;
  const shoulderY = torsoY + torsoH * 0.42;
  const headH = H * 0.295;
  const headBaseY = shoulderY + H * 0.032;
  const headCenterY = headBaseY + headH * 0.46;
  const rHead = headH * 0.46;
  const rEye = headH * 0.068;
  const rShield = H * 0.185;

  const L = strictLayout({
    S, H, plinthH, rPlinth, bootH, tunicBotY, tunicH,
    torsoY, torsoH, torsoW, torsoD, beltY, shoulderY,
    headH, headBaseY, headCenterY, rHead, rEye, rShield
  });

  const matPrimary = makeMat('mat_dwarf_primary', isStone ? 'stone_mineral' : 'wood_natural', {
    color: pal.primary,
    roughness: isStone ? 0.84 : 0.74,
    metalness: 0.02,
    microKind: pal.microPrimary,
    weathering: roleProfile.weatheringPreset
  });
  const matAccentWood = makeMat('mat_dwarf_accent', isStone ? 'stone_mineral' : 'wood_natural', {
    color: pal.accentWood,
    roughness: isStone ? 0.88 : 0.78,
    metalness: 0.02,
    microKind: isStone ? 'stone' : 'bark'
  });
  const matSkinWood = makeMat('mat_dwarf_skin_carved', 'organic_skin', {
    color: pal.skinWood,
    roughness: 0.64,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matBeard = makeMat('mat_dwarf_beard', isStone ? 'stone_mineral' : 'wood_natural', {
    color: pal.beard,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matHelm = makeMat('mat_dwarf_helm', 'metal_hardware', {
    color: pal.helm,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_dwarf_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matHorn = makeMat('mat_dwarf_horn', 'secondary_trim', {
    color: pal.horn,
    roughness: 0.54,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matFelt = makeMat('mat_dwarf_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matEye = makeMat('mat_dwarf_eye', 'glass_clear', {
    color: '#1E1A18',
    roughness: 0.10,
    metalness: 0.18
  });
  const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_dwarf_primary) matByName.mat_dwarf_primary.color.set(p.primary);
    if (matByName.mat_dwarf_accent) matByName.mat_dwarf_accent.color.set(p.accentWood);
    if (matByName.mat_dwarf_skin_carved) matByName.mat_dwarf_skin_carved.color.set(p.skinWood);
    if (matByName.mat_dwarf_beard) matByName.mat_dwarf_beard.color.set(p.beard);
    if (matByName.mat_dwarf_helm) matByName.mat_dwarf_helm.color.set(p.helm);
    if (matByName.mat_dwarf_trim) matByName.mat_dwarf_trim.color.set(p.trim);
    if (matByName.mat_dwarf_horn) matByName.mat_dwarf_horn.color.set(p.horn);
    if (matByName.mat_dwarf_felt) matByName.mat_dwarf_felt.color.set(p.felt);
    if (matByName.mat_dwarf_rune) {
      matByName.mat_dwarf_rune.color.set(gHex);
      setDayEmissive(matByName.mat_dwarf_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_dwarf_rune, gHex, 1.40);
    }
  });

  // 1. Stepped Carved Plinth Base & Rune Plaque
  const feltGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.94, 0], [L.rPlinth * 0.96, 0.008 * S], [0, 0.008 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('plinth_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.006 * S],
    [L.rPlinth, 0.006 * S],
    [L.rPlinth * 1.02, L.plinthH * 0.28],
    [L.rPlinth * 0.92, L.plinthH * 0.42],
    [L.rPlinth * 0.87, L.plinthH * 0.72],
    [L.rPlinth * 0.93, L.plinthH * 0.88],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 16));
  const plinthMesh = markNamedPart(makeMesh('dwarf_carved_plinth', plinthGeo, matAccentWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlinth * 0.88, L.plinthH * 0.48],
    [L.rPlinth * 0.935, L.plinthH * 0.52],
    [L.rPlinth * 0.935, L.plinthH * 0.68],
    [L.rPlinth * 0.88, L.plinthH * 0.72]
  ], 16));
  animGroup.add(makeMesh('plinth_brass_ring', plinthBandGeo, matTrim));
  plinthBandGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinth * 0.76, L.plinthH * 0.56, 0.018 * S, 0.004 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.plinthH * 0.54, L.rPlinth * 0.89);
  plaqueMesh.rotation.x = -0.10;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_dwarf_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F7D98C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 16);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.5);
    ctx2d.lineTo(w * 0.34, h * 0.5);
    ctx2d.moveTo(w * 0.66, h * 0.5);
    ctx2d.lineTo(w * 0.78, h * 0.5);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('plinth_rune_decal', plaqueMesh, matPlaqueDecal, [L.rPlinth * 0.62, L.plinthH * 0.42], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const st = makeMesh(`plinth_stud_${i + 1}`, studGeo, matTrim);
    st.position.set(Math.sin(a) * L.rPlinth * 0.93, L.plinthH * 0.60, Math.cos(a) * L.rPlinth * 0.93);
    animGroup.add(st);
  }
  studGeo.dispose();

  const plinthGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const plinthGem = makeMesh('plinth_rune_gem', plinthGemGeo, matRune, false);
  plinthGem.position.set(0, L.plinthH * 0.54, L.rPlinth * 0.955);
  animGroup.add(plinthGem);
  plinthGemGeo.dispose();

  // 2. Stout Carved Boots & Ankle Cuffs
  const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.H * 0.135, L.bootH, L.H * 0.195, 0.016 * S, 2, 2.35, 0.88));
  const cuffGeo = makeLatheProfile([
    [0, 0], [L.H * 0.072, 0], [L.H * 0.080, L.bootH * 0.36], [0, L.bootH * 0.36]
  ], 12);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const boot = markNamedPart(makeMesh(`dwarf_boot_${side}`, bootGeo, matAccentWood));
    boot.position.set(sx * L.H * 0.095, L.plinthH + L.bootH * 0.44, L.H * 0.025);
    boot.rotation.y = sx * 0.16;
    animGroup.add(boot);

    const cuff = makeMesh(`dwarf_boot_cuff_${side}`, cuffGeo, matPrimary);
    cuff.position.set(sx * L.H * 0.092, L.plinthH + L.bootH * 0.72, L.H * 0.005);
    animGroup.add(cuff);
  }
  bootGeo.dispose();
  cuffGeo.dispose();

  // 3. Carved Tunic, Barrel Torso, Belt, Pouch & Back Cloak
  const tunicGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tunicBotY],
    [L.torsoW * 0.56, L.tunicBotY],
    [L.torsoW * 0.59, L.tunicBotY + L.tunicH * 0.18],
    [L.torsoW * 0.52, L.tunicBotY + L.tunicH * 0.78],
    [L.torsoW * 0.49, L.tunicBotY + L.tunicH],
    [0, L.tunicBotY + L.tunicH]
  ], 16, [1.0, 1.0, 0.78]));
  animGroup.add(markNamedPart(makeMesh('dwarf_tunic_skirt', tunicGeo, matPrimary)));
  tunicGeo.dispose();

  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.028 * S, 2, 2.25, 1.10));
  const torsoMesh = markNamedPart(makeMesh('dwarf_torso_core', torsoGeo, matPrimary));
  torsoMesh.position.set(0, L.torsoY + L.torsoH * 0.18, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.torsoW * 0.49, L.beltY - L.H * 0.036],
    [L.torsoW * 0.565, L.beltY - L.H * 0.032],
    [L.torsoW * 0.565, L.beltY + L.H * 0.032],
    [L.torsoW * 0.49, L.beltY + L.H * 0.036]
  ], 16, [1.0, 1.0, 0.80]));
  animGroup.add(markNamedPart(makeMesh('dwarf_waist_belt', beltGeo, matAccentWood)));
  beltGeo.dispose();

  const bucklePts = [
    [-0.028 * S, 0.022 * S], [0.028 * S, 0.022 * S],
    [0.036 * S, 0], [0.028 * S, -0.022 * S],
    [-0.028 * S, -0.022 * S], [-0.036 * S, 0]
  ];
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bucklePts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const buckleMesh = markNamedPart(makeMesh('dwarf_belt_buckle', buckleGeo, matTrim));
  buckleMesh.position.set(0, L.beltY, L.torsoD * 0.5 + 0.016 * S);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  const beltGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const beltGem = makeMesh('dwarf_belt_rune_stud', beltGemGeo, matRune, false);
  beltGem.position.set(0, L.beltY, L.torsoD * 0.5 + 0.026 * S);
  animGroup.add(beltGem);
  beltGemGeo.dispose();

  const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.034 * S, 0.010 * S, 1, 2.4));
  const pouchMesh = makeMesh('dwarf_hip_pouch_l', pouchGeo, matAccentWood);
  pouchMesh.position.set(L.torsoW * 0.52, L.beltY - 0.012 * S, L.torsoD * 0.14);
  pouchMesh.rotation.set(0.05, 0.28, -0.12 + (rand() - 0.5) * 0.04);
  animGroup.add(pouchMesh);
  pouchGeo.dispose();

  const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const pouchClasp = makeMesh('dwarf_pouch_clasp', pouchClaspGeo, matTrim);
  pouchClasp.position.set(L.torsoW * 0.545, L.beltY - 0.006 * S, L.torsoD * 0.17);
  pouchClasp.rotation.y = 0.28;
  animGroup.add(pouchClasp);
  pouchClaspGeo.dispose();

  const mantleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shoulderY - L.H * 0.045],
    [L.torsoW * 0.62, L.shoulderY - L.H * 0.042],
    [L.torsoW * 0.64, L.shoulderY + L.H * 0.010],
    [L.torsoW * 0.44, L.shoulderY + L.H * 0.048],
    [0, L.shoulderY + L.H * 0.048]
  ], 16, [1.0, 1.0, 0.80]));
  animGroup.add(markNamedPart(makeMesh('dwarf_shoulder_mantle', mantleGeo, matAccentWood)));
  mantleGeo.dispose();

  const cloakH = (L.shoulderY - L.plinthH) * 0.86;
  const cloakGeo = makeSubdividedSheet(L.torsoW * 0.96, cloakH, 0.016 * S, {
    segX: 10,
    segY: 8,
    topWidthRatio: 0.74,
    bottomWidthRatio: 1.18,
    curveZ: -0.028 * S,
    slopeZ: -0.018 * S,
    wrapCurvX: 1.5,
    pleatAmp: 0.007 * S,
    pleatCount: 4,
    centered: false
  });
  const cloakMesh = markNamedPart(makeMesh('dwarf_carved_cloak', cloakGeo, matAccentWood));
  cloakMesh.position.set(0, L.shoulderY + L.H * 0.012, -L.torsoD * 0.48);
  animGroup.add(cloakMesh);
  cloakGeo.dispose();

  const cloakClaspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.008 * S], [0.011 * S, 0.013 * S], [0, 0.013 * S]
  ], 10));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const clasp = makeMesh(`dwarf_cloak_clasp_${side}`, cloakClaspGeo, matTrim);
    clasp.rotation.x = Math.PI * 0.5;
    clasp.position.set(sx * L.torsoW * 0.30, L.shoulderY + L.H * 0.012, L.torsoD * 0.40);
    animGroup.add(clasp);
  }
  cloakClaspGeo.dispose();

  // 4. Carved Pauldrons, Stout Arms, Bracers & Mitten Hands
  const pauldronGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.H * 0.088, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.0, seed: 11
  }));
  const bracerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S], [0.030 * S, -0.018 * S], [0.034 * S, 0.018 * S], [0, 0.018 * S]
  ], 12));
  const handGeo = makeSmoothBlob(0.030 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.08, seed: 23
  });

  const rHandPos = [-L.torsoW * 0.62, L.beltY + L.H * 0.04, L.torsoD * 0.46];
  const lHandPos = [L.torsoW * 0.62, L.beltY + L.H * 0.03, L.torsoD * 0.34];

  for (const [side, sx, handPos] of [['l', 1, lHandPos], ['r', -1, rHandPos]]) {
    const shX = sx * L.torsoW * 0.54;
    const shY = L.shoulderY - L.H * 0.010;
    const shZ = 0;

    const pauldron = markNamedPart(makeMesh(`dwarf_pauldron_${side}`, pauldronGeo, matHelm));
    pauldron.position.set(shX + sx * 0.008 * S, shY + 0.008 * S, shZ);
    animGroup.add(pauldron);

    const elbowPos = [sx * L.torsoW * 0.68, L.torsoY + L.H * 0.02, -0.010 * S];
    const armGeo = makeTaperedTube(
      [[shX - sx * 0.012 * S, shY, shZ], elbowPos, handPos],
      [0.034 * S, 0.030 * S, 0.026 * S],
      12, 8, { capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh(`dwarf_arm_${side}`, armGeo, matPrimary)));
    armGeo.dispose();

    const bracer = makeMesh(`dwarf_bracer_${side}`, bracerGeo, matTrim);
    bracer.position.set(
      elbowPos[0] * 0.35 + handPos[0] * 0.65,
      elbowPos[1] * 0.35 + handPos[1] * 0.65,
      elbowPos[2] * 0.35 + handPos[2] * 0.65
    );
    bracer.rotation.set(Math.PI * 0.36, 0, sx * 0.16);
    animGroup.add(bracer);

    const hand = markNamedPart(makeMesh(`dwarf_hand_${side}`, handGeo, matSkinWood));
    hand.position.set(handPos[0], handPos[1], handPos[2]);
    animGroup.add(hand);
  }
  pauldronGeo.dispose();
  bracerGeo.dispose();
  handGeo.dispose();

  // 5. Head, Veteran Nose, Eyes, Sweeping Mustache & 3-Lock Braided Beard
  const neckGeo = makeLatheProfile([
    [0, L.shoulderY], [L.rHead * 0.56, L.shoulderY], [L.rHead * 0.50, L.headBaseY + 0.02 * S], [0, L.headBaseY + 0.02 * S]
  ], 12);
  animGroup.add(makeMesh('dwarf_neck_plug', neckGeo, matSkinWood));
  neckGeo.dispose();

  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('dwarf_carved_head', headGeo, matSkinWood));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const noseGeo = makeSmoothBlob(L.headH * 0.155, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.18, scaleY: 0.86, scaleZ: 1.05, seed: 31
  });
  const noseMesh = markNamedPart(makeMesh('dwarf_carved_nose', noseGeo, matSkinWood));
  noseMesh.position.set(0, L.headCenterY - L.headH * 0.06, L.rHead * 0.98);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eye = makeMesh(`dwarf_eye_${side}`, eyeGeo, matEye, false);
    eye.position.set(sx * L.rHead * 0.38, L.headCenterY + L.headH * 0.045, L.rHead * 0.87);
    animGroup.add(eye);

    const browGeo = makeTaperedTube([
      [sx * L.rHead * 0.14, L.headCenterY + L.headH * 0.135, L.rHead * 0.90],
      [sx * L.rHead * 0.40, L.headCenterY + L.headH * 0.170, L.rHead * 0.88],
      [sx * L.rHead * 0.66, L.headCenterY + L.headH * 0.120, L.rHead * 0.72]
    ], [0.011 * S, 0.014 * S, 0.008 * S], 8, 6, { capEnds: true });
    animGroup.add(makeMesh(`dwarf_brow_${side}`, browGeo, matBeard));
    browGeo.dispose();

    const stacheGeo = makeTaperedTube([
      [sx * 0.006 * S, L.headCenterY - L.headH * 0.145, L.rHead * 0.95],
      [sx * L.rHead * 0.42, L.headCenterY - L.headH * 0.155, L.rHead * 0.96],
      [sx * L.rHead * 0.78, L.headCenterY - L.headH * 0.235, L.rHead * 0.78],
      [sx * L.rHead * 0.94, L.headCenterY - L.headH * 0.180, L.rHead * 0.64]
    ], [0.015 * S, 0.022 * S, 0.016 * S, 0.007 * S], 10, 7, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`dwarf_mustache_${side}`, stacheGeo, matBeard)));
    stacheGeo.dispose();
  }
  eyeGeo.dispose();

  const beardCenterGeo = makeTaperedTube([
    [0, L.headCenterY - L.headH * 0.18, L.rHead * 0.78],
    [0, L.shoulderY - L.H * 0.02, L.torsoD * 0.58],
    [0, L.beltY + L.H * 0.02, L.torsoD * 0.62],
    [0, L.beltY - L.H * 0.06, L.torsoD * 0.56]
  ], [L.rHead * 0.52, L.rHead * 0.48, L.rHead * 0.34, L.rHead * 0.14], 12, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('dwarf_beard_center', beardCenterGeo, matBeard)));
  beardCenterGeo.dispose();

  const beardRingGeo = new THREE.TorusGeometry(L.rHead * 0.26, 0.008 * S, 8, 12);
  const centerBeardRing = makeMesh('dwarf_beard_clasp_center', beardRingGeo, matTrim);
  centerBeardRing.rotation.x = Math.PI * 0.5;
  centerBeardRing.position.set(0, L.beltY - L.H * 0.015, L.torsoD * 0.60);
  animGroup.add(centerBeardRing);
  beardRingGeo.dispose();

  const sideRingGeo = new THREE.TorusGeometry(L.rHead * 0.18, 0.0065 * S, 8, 12);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const sideLockGeo = makeTaperedTube([
      [sx * L.rHead * 0.48, L.headCenterY - L.headH * 0.12, L.rHead * 0.56],
      [sx * L.rHead * 0.62, L.shoulderY - L.H * 0.01, L.torsoD * 0.50],
      [sx * L.rHead * 0.46, L.beltY + L.H * 0.04, L.torsoD * 0.54],
      [sx * L.rHead * 0.34, L.beltY - L.H * 0.02, L.torsoD * 0.50]
    ], [L.rHead * 0.28, L.rHead * 0.25, L.rHead * 0.18, L.rHead * 0.08], 10, 7, { capEnds: true });
    animGroup.add(makeMesh(`dwarf_beard_braid_${side}`, sideLockGeo, matBeard));
    sideLockGeo.dispose();

    const sRing = makeMesh(`dwarf_beard_clasp_${side}`, sideRingGeo, matTrim);
    sRing.rotation.x = Math.PI * 0.5;
    sRing.position.set(sx * L.rHead * 0.43, L.beltY + L.H * 0.02, L.torsoD * 0.53);
    animGroup.add(sRing);
  }
  sideRingGeo.dispose();

  // 6. Carved Dwarf Helmet (+ Optional Horned Crest)
  const helmY0 = L.headCenterY + L.headH * 0.14;
  const helmH = L.headH * 0.44;
  const helmDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, helmY0],
    [L.rHead * 1.10, helmY0],
    [L.rHead * 1.12, helmY0 + helmH * 0.22],
    [L.rHead * 1.00, helmY0 + helmH * 0.62],
    [L.rHead * 0.62, helmY0 + helmH * 0.92],
    [0, helmY0 + helmH]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('dwarf_helmet_dome', helmDomeGeo, matHelm)));
  helmDomeGeo.dispose();

  const helmBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHead * 1.06, helmY0 - 0.006 * S],
    [L.rHead * 1.16, helmY0],
    [L.rHead * 1.16, helmY0 + 0.022 * S],
    [L.rHead * 1.06, helmY0 + 0.026 * S]
  ], 18));
  animGroup.add(makeMesh('dwarf_helmet_brow_band', helmBandGeo, matTrim));
  helmBandGeo.dispose();

  const nasalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.headH * 0.24, 0.016 * S, 0.004 * S, 1, 2.8));
  const nasal = makeMesh('dwarf_helmet_nasal', nasalGeo, matTrim);
  nasal.position.set(0, L.headCenterY + L.headH * 0.09, L.rHead * 1.07);
  animGroup.add(nasal);
  nasalGeo.dispose();

  const crestPts = [
    [-L.rHead * 0.92, 0], [-L.rHead * 0.68, 0.022 * S], [0, 0.032 * S],
    [L.rHead * 0.68, 0.022 * S], [L.rHead * 0.92, 0], [0, -0.012 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const crestMesh = makeMesh('dwarf_helmet_crest', crestGeo, matTrim);
  crestMesh.position.set(0, helmY0 + helmH * 0.78, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  if (hasHornedHelm) {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, helmY0 + helmH - 0.008 * S],
      [0.018 * S, helmY0 + helmH - 0.004 * S],
      [0.012 * S, helmY0 + helmH + 0.022 * S],
      [0, helmY0 + helmH + 0.044 * S]
    ], 10));
    animGroup.add(makeMesh('dwarf_helmet_finial', finialGeo, matTrim));
    finialGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.014 * S], [0, 0.014 * S]
    ], 10));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const hornY = helmY0 + helmH * 0.36;
      const hornGeo = makeTaperedTube([
        [sx * L.rHead * 0.96, hornY, 0.004 * S],
        [sx * L.rHead * 1.48, hornY + L.headH * 0.14, 0.022 * S],
        [sx * L.rHead * 1.66, hornY + L.headH * 0.42, 0.048 * S],
        [sx * L.rHead * 1.42, hornY + L.headH * 0.64, 0.068 * S]
      ], [0.019 * S, 0.015 * S, 0.010 * S, 0.003 * S], 12, 8, { capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`dwarf_helm_horn_${side}`, hornGeo, matHorn)));
      hornGeo.dispose();

      const ferrule = makeMesh(`dwarf_horn_ferrule_${side}`, ferruleGeo, matTrim);
      ferrule.position.set(sx * L.rHead * 1.04, hornY + 0.004 * S, 0.006 * S);
      ferrule.rotation.z = -sx * Math.PI * 0.42;
      animGroup.add(ferrule);
    }
    ferruleGeo.dispose();
  }

  // 7. Optional Carved Warhammer (Right Hand) & Round Dwarven Buckler (Left Side)
  if (hasWarhammerAndShield) {
    const haftX = rHandPos[0] - 0.012 * S;
    const haftZ = rHandPos[2] + 0.014 * S;
    const haftTopY = L.headCenterY + L.headH * 0.16;
    const haftBotY = L.plinthH - 0.006 * S;

    const haftGeo = makeTaperedTube([
      [haftX + 0.014 * S, haftBotY, haftZ - 0.018 * S],
      [haftX, rHandPos[1], haftZ],
      [haftX - 0.012 * S, haftTopY, haftZ + 0.016 * S]
    ], [0.012 * S, 0.013 * S, 0.014 * S], 10, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('dwarf_hammer_haft', haftGeo, matAccentWood)));
    haftGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, haftBotY], [0.019 * S, haftBotY + 0.004 * S], [0.016 * S, haftBotY + 0.022 * S], [0, haftBotY + 0.024 * S]
    ], 10));
    const pommel = makeMesh('dwarf_hammer_pommel', pommelGeo, matTrim);
    pommel.position.set(haftX + 0.014 * S, 0, haftZ - 0.018 * S);
    animGroup.add(pommel);
    pommelGeo.dispose();

    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.066 * S, 0.118 * S, 0.010 * S, 1, 2.9));
    const hammerHead = markNamedPart(makeMesh('dwarf_warhammer_head', hammerHeadGeo, matHelm));
    hammerHead.position.set(haftX - 0.012 * S, haftTopY, haftZ + 0.016 * S);
    hammerHead.rotation.y = 0.22;
    animGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    const hammerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.016 * S, 0.005 * S, 1, 3.0));
    for (const [fName, fz] of [['front', 0.056 * S], ['back', -0.056 * S]]) {
      const cap = makeMesh(`dwarf_hammer_face_${fName}`, hammerCapGeo, matTrim);
      cap.position.set(
        haftX - 0.012 * S + Math.sin(0.22) * fz,
        haftTopY,
        haftZ + 0.016 * S + Math.cos(0.22) * fz
      );
      cap.rotation.y = 0.22;
      animGroup.add(cap);
    }
    hammerCapGeo.dispose();

    const hammerRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const hammerRune = makeMesh('dwarf_hammer_rune_core', hammerRuneGeo, matRune, false);
    hammerRune.position.set(haftX - 0.042 * S, haftTopY, haftZ + 0.018 * S);
    animGroup.add(hammerRune);
    hammerRuneGeo.dispose();

    // Carved Round Buckler held on left side
    const shieldX = lHandPos[0] + 0.028 * S;
    const shieldY = lHandPos[1] + 0.008 * S;
    const shieldZ = lHandPos[2] + 0.014 * S;

    const shieldDiskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S],
      [L.rShield * 0.96, -0.010 * S],
      [L.rShield, 0],
      [L.rShield * 0.94, 0.012 * S],
      [0, 0.014 * S]
    ], 18));
    const shieldDisk = markNamedPart(makeMesh('dwarf_carved_shield', shieldDiskGeo, matAccentWood));
    shieldDisk.position.set(shieldX, shieldY, shieldZ);
    shieldDisk.rotation.set(0.10, 0.42, -Math.PI * 0.5);
    animGroup.add(shieldDisk);
    shieldDiskGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.97, 0.0095 * S, 8, 20);
    const shieldRim = makeMesh('dwarf_shield_rim', shieldRimGeo, matTrim);
    shieldRim.position.set(shieldX, shieldY, shieldZ);
    shieldRim.rotation.set(0.10, Math.PI * 0.5 + 0.42, 0);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const shieldBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rShield * 0.30, 0], [L.rShield * 0.24, 0.020 * S], [0, 0.028 * S]
    ], 14));
    const shieldBoss = makeMesh('dwarf_shield_boss', shieldBossGeo, matTrim);
    shieldBoss.position.set(shieldX + 0.010 * S, shieldY, shieldZ + 0.004 * S);
    shieldBoss.rotation.set(0.10, 0.42, -Math.PI * 0.5);
    animGroup.add(shieldBoss);
    shieldBossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_dwarf_shield_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 6;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
        ctx2d.stroke();
      }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.24 });

    mountSurfaceDecal('dwarf_shield_crest_decal', shieldDisk, matShieldDecal, [L.rShield * 1.62, L.rShield * 1.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.torsoY, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, {
    name: 'col_dwarf_figure',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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