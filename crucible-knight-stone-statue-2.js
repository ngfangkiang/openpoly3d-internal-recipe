// Asset: crucible_knight_stone_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Monumental stylized Crucible Knight stone statue on a stepped runic plinth with planted greatsword, flank greatshield, stone mantle, and swappable greathelm crest.
// Rig: static_diorama + core_pivot (energy_core) | Material slots: stone_mineral, metal_hardware, emissive_core, decal_ui.

export const meta = {
  id: 'crucible_knight_stone_statue',
  name: 'Crucible Knight Stone Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'landmark_shrine', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'statue', 'knight', 'stone', 'shrine', 'monument', 'fantasy', 'crucible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front sanctuary offering threshold facing +Z',
    slot_1: 'Front plinth offering ledge for candles, relics, or small pickups',
    top_stack: 'Crown apex above the knight greathelm for status or aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'red_crucible_sandstone', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.48,
      max: 1.05,
      step: 0.06
    },
    helmCrestStyle: {
      type: 'select',
      group: 'structure',
      default: 'axe_crest',
      options: ['axe_crest', 'horned_crown', 'winged_plume']
    },
    hasFlankingBraziers: {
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
      label: 'Granite Axe-Crest Vigil',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        plinthHeight: 0.72,
        helmCrestStyle: 'axe_crest',
        hasFlankingBraziers: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Crypt Effigy',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        plinthHeight: 0.48,
        helmCrestStyle: 'axe_crest',
        hasFlankingBraziers: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Crucible Monument',
      values: {
        colorway: 'red_crucible_sandstone',
        accentColor: '',
        plinthHeight: 1.02,
        helmCrestStyle: 'winged_plume',
        hasFlankingBraziers: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Obsidian Awakened Shrine',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        plinthHeight: 0.78,
        helmCrestStyle: 'horned_crown',
        hasFlankingBraziers: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Horned Sandstone Sentinel',
      values: {
        colorway: 'red_crucible_sandstone',
        accentColor: '#FF9E2C',
        plinthHeight: 0.66,
        helmCrestStyle: 'horned_crown',
        hasFlankingBraziers: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'crucible_altar_brazier',
    'dungeon_rune_pillar',
    'stone_gargoyle_perch',
    'iron_sanctuary_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeDiamondBlade, makeSubdividedSheet, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, placeOnPlinth,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'red_crucible_sandstone', 'obsidian_crypt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.48, 1.05, 0.72);
  const helmCrestStyle = pick(options.helmCrestStyle, ['axe_crest', 'horned_crown', 'winged_plume'], 'axe_crest');
  const hasFlankingBraziers = options.hasFlankingBraziers !== undefined ? Boolean(options.hasFlankingBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, helmCrestStyle, hasFlankingBraziers, nightMode, scale: S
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
      stone: '#7E8691',
      darkStone: '#4B525D',
      trim: '#C48E48',
      moss: '#4F6B4A',
      glow: '#FF9E2C'
    },
    red_crucible_sandstone: {
      stone: '#9C6B54',
      darkStone: '#583A2E',
      trim: '#D4A24C',
      moss: '#4C5A46',
      glow: '#FFB830'
    },
    obsidian_crypt: {
      stone: '#3D434F',
      darkStone: '#232730',
      trim: '#A6B2C0',
      moss: '#36564E',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const step1H = 0.16 * S;
  const corniceH = 0.11 * S;
  const plinthTotalH = plinthHeight * S;
  const midTierH = Math.max(0.24 * S, plinthTotalH - step1H - corniceH + 0.02 * S);
  const plinthTopY = step1H + midTierH + corniceH - 0.02 * S;
  const waistY = plinthTopY + 0.92 * S;
  const chestY = plinthTopY + 1.34 * S;
  const shoulderY = plinthTopY + 1.56 * S;
  const headY = plinthTopY + 1.84 * S;

  const L = strictLayout({
    S,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.6, 2.45),
    step1W: 1.58 * S,
    step1D: 1.48 * S,
    step1H,
    midW: 1.24 * S,
    midD: 1.16 * S,
    midTierH,
    corniceW: 1.34 * S,
    corniceD: 1.26 * S,
    corniceH,
    plinthTopY,
    stanceX: 0.21 * S,
    waistY,
    chestY,
    shoulderY,
    headY,
    swordZ: 0.34 * S,
    shieldX: 0.50 * S,
    shieldZ: 0.06 * S,
    rHelm: 0.185 * S,
    rBrazier: 0.145 * S
  });

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matDarkStone = makeMat('mat_statue_dark_stone', 'stone_mineral', {
    color: pal.darkStone,
    roughness: 0.91,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'cool'
  });
  const matTrim = makeMat('mat_statue_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matMoss = makeMat('mat_statue_moss', 'stone_mineral', {
    color: pal.moss,
    roughness: 0.85,
    metalness: 0.01,
    microTexture: true,
    microKind: 'stone'
  });
  const matRune = makeMat('mat_statue_rune', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_dark_stone) matByName.mat_statue_dark_stone.color.set(p.darkStone);
    if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
    if (matByName.mat_statue_moss) matByName.mat_statue_moss.color.set(p.moss);
    if (matByName.mat_statue_rune) {
      matByName.mat_statue_rune.color.set(g);
      setDayEmissive(matByName.mat_statue_rune, g, 0.25);
      setNightEmissive(matByName.mat_statue_rune, g, 1.65);
    }
  });

  // ---- 1. Stepped Sanctuary Plinth ----
  const plinthGroup = makeGroup('plinth_group');
  animGroup.add(plinthGroup);

  const step1Mesh = markNamedPart(makeMesh(
    'plinth_base_step',
    bakeConvexEdgeHighlight(makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.032 * S, 2, L.smoothness)),
    matDarkStone
  ));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  plinthGroup.add(step1Mesh);

  const midCenterY = L.step1H + L.midTierH * 0.5 - 0.012 * S;
  const midTierMesh = markNamedPart(makeMesh(
    'plinth_mid_tier',
    bakeConvexEdgeHighlight(makeRoundedBox(L.midW, L.midTierH, L.midD, 0.028 * S, 2, L.smoothness, 0.94)),
    matStone
  ));
  midTierMesh.position.set(0, midCenterY, 0);
  plinthGroup.add(midTierMesh);

  const corniceMesh = markNamedPart(makeMesh(
    'plinth_top_cornice',
    bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.026 * S, 2, L.smoothness, 1.03)),
    matDarkStone
  ));
  corniceMesh.position.set(0, L.plinthTopY - L.corniceH * 0.5, 0);
  plinthGroup.add(corniceMesh);

  const trimBand = makeMesh(
    'plinth_bronze_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW + 0.024 * S, 0.032 * S, L.corniceD + 0.024 * S, 0.008 * S, 1, 2.5)),
    matTrim
  );
  trimBand.position.set(0, L.plinthTopY - L.corniceH + 0.012 * S, 0);
  plinthGroup.add(trimBand);

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.midTierH + 0.014 * S, 0.15 * S, 0.02 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matDarkStone);
      pil.position.set(sx * (L.midW * 0.46), midCenterY, sz * (L.midD * 0.46));
      plinthGroup.add(pil);
    }
  }
  pilasterGeo.dispose();

  const tabletMesh = markNamedPart(makeMesh(
    'plinth_front_tablet',
    bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, Math.min(0.32 * S, L.midTierH * 0.72), 0.065 * S, 0.014 * S, 1, 2.5)),
    matDarkStone
  ));
  tabletMesh.position.set(0, midCenterY, L.midD * 0.5 + 0.022 * S);
  plinthGroup.add(tabletMesh);

  const matPlaque = makeCanvasDecal('mat_statue_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.5, h - 78);
    ctx2d.moveTo(w * 0.5, 86);
    ctx2d.lineTo(w * 0.36, 54);
    ctx2d.moveTo(w * 0.5, 86);
    ctx2d.lineTo(w * 0.64, 54);
    ctx2d.moveTo(w * 0.5, 118);
    ctx2d.lineTo(w * 0.32, 92);
    ctx2d.moveTo(w * 0.5, 118);
    ctx2d.lineTo(w * 0.68, 92);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRUCIBLE ORDER', w * 0.5, h - 44, w - 64);
  }, {
    width: 512,
    height: 256,
    roughness: 0.42,
    metalness: 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.2,
    nightUseAccent: true
  });
  mountSurfaceDecal('statue_plinth_plaque', tabletMesh, matPlaque, [0.58 * S, Math.min(0.25 * S, L.midTierH * 0.56)], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: plinthGroup
  });

  const rearButtress = makeMesh(
    'plinth_rear_buttress',
    bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.midTierH * 0.86, 0.12 * S, 0.02 * S, 1, 2.5, 0.86)),
    matDarkStone
  );
  rearButtress.position.set(0, midCenterY - 0.01 * S, -L.midD * 0.5 - 0.03 * S);
  plinthGroup.add(rearButtress);

  const rearRing = makeMesh('plinth_rear_emblem', new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 18), matTrim);
  rearRing.position.set(0, midCenterY, -L.midD * 0.5 - 0.095 * S);
  plinthGroup.add(rearRing);

  const mossPatchGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 * S, 0)));
  for (const [mi, mx, my, mz, sx, sy, sz] of [
    [1, -0.54, L.step1H + 0.01, 0.44, 1.4, 0.45, 1.1],
    [2, 0.52, L.step1H + 0.01, -0.46, 1.3, 0.42, 1.2],
    [3, -0.44, L.plinthTopY - 0.01, -0.42, 1.1, 0.35, 1.0]
  ]) {
    const moss = makeMesh(`plinth_moss_patch_${mi}`, mossPatchGeo, matMoss);
    moss.position.set(mx * S, my, mz * S);
    moss.scale.set(sx, sy, sz);
    plinthGroup.add(moss);
  }
  mossPatchGeo.dispose();

  if (hasFlankingBraziers) {
    const brazierColGeo = makeLatheProfile([
      [0, 0], [0.13 * S, 0], [0.14 * S, 0.05 * S], [0.095 * S, 0.09 * S],
      [0.085 * S, 0.24 * S], [0.135 * S, 0.30 * S], [L.rBrazier, 0.36 * S],
      [0.115 * S, 0.39 * S], [0, 0.34 * S]
    ], 12);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 1)));
    const rimGeo = new THREE.TorusGeometry(L.rBrazier * 0.96, 0.016 * S, 8, 16);

    for (const [bIdx, bxRatio] of [[1, -0.82], [2, 0.82]]) {
      const bGrp = makeGroup(`plinth_brazier_${bIdx}`);
      const col = makeMesh(`brazier_bowl_${bIdx}`, brazierColGeo, matDarkStone);
      bGrp.add(col);
      const rim = makeMesh(`brazier_rim_${bIdx}`, rimGeo, matTrim);
      rim.rotation.x = Math.PI * 0.5;
      rim.position.set(0, 0.36 * S, 0);
      bGrp.add(rim);
      const ember = makeMesh(`brazier_ember_${bIdx}`, emberGeo, matRune, false);
      ember.scale.set(1.0, 0.65, 1.0);
      ember.position.set(0, 0.38 * S, 0);
      bGrp.add(ember);

      placeOnPlinth(bGrp, step1Mesh, { xRatio: bxRatio, zRatio: 0.78, margin: 0.04 * S, embed: 0.018 * S });
      plinthGroup.add(bGrp);
    }
    brazierColGeo.dispose();
    emberGeo.dispose();
    rimGeo.dispose();
  }

  // ---- 2. Crucible Knight Armored Figure ----
  const knightGroup = makeGroup('knight_figure_group');
  animGroup.add(knightGroup);

  // Sabatons, greaves, knee poleyns, thighs
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.31 * S, 0.028 * S, 2, 2.4, 0.84));
  const greaveGeo = makeLatheProfile([
    [0, 0], [0.085 * S, 0], [0.098 * S, 0.16 * S], [0.112 * S, 0.36 * S], [0.098 * S, 0.44 * S], [0, 0.44 * S]
  ], 12);
  const thighGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.125 * S, 0.22 * S], [0.132 * S, 0.38 * S], [0, 0.38 * S]
  ], 12);
  const poleynGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 1)));

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const legX = sgn * L.stanceX;
    const foot = makeMesh(`knight_sabaton_${side}`, sabatonGeo, matDarkStone);
    foot.position.set(legX, L.plinthTopY + 0.038 * S, 0.05 * S);
    foot.rotation.y = sgn * 0.14;
    knightGroup.add(foot);

    const greave = makeMesh(`knight_greave_${side}`, greaveGeo, matStone);
    greave.position.set(legX, L.plinthTopY + 0.075 * S, 0.0);
    knightGroup.add(greave);

    const poleyn = makeMesh(`knight_poleyn_${side}`, poleynGeo, matTrim);
    poleyn.scale.set(0.95, 1.15, 0.72);
    poleyn.position.set(legX, L.plinthTopY + 0.51 * S, 0.095 * S);
    knightGroup.add(poleyn);

    const thigh = makeMesh(`knight_cuisse_${side}`, thighGeo, matStone);
    thigh.position.set(legX * 0.92, L.plinthTopY + 0.49 * S, -0.01 * S);
    knightGroup.add(thigh);
  }
  sabatonGeo.dispose(); greaveGeo.dispose(); thighGeo.dispose(); poleynGeo.dispose();

  // Pelvis, tasset plates, bronze crucible belt
  const pelvis = markNamedPart(makeMesh(
    'knight_pelvis_skirt',
    bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.26 * S, 0.36 * S, 0.045 * S, 2, 2.35, 0.88)),
    matDarkStone
  ));
  pelvis.position.set(0, L.waistY - 0.02 * S, 0);
  knightGroup.add(pelvis);

  const tassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.32 * S, 0.055 * S, 0.016 * S, 1, 2.4, 0.86));
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const frontTasset = makeMesh(`knight_tasset_front_${side}`, tassetGeo, matStone);
    frontTasset.position.set(sgn * 0.155 * S, L.waistY - 0.16 * S, 0.175 * S);
    frontTasset.rotation.set(-0.14, sgn * 0.18, sgn * 0.06);
    knightGroup.add(frontTasset);

    const sideTasset = makeMesh(`knight_tasset_side_${side}`, tassetGeo, matStone);
    sideTasset.position.set(sgn * 0.285 * S, L.waistY - 0.15 * S, 0.0);
    sideTasset.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.16);
    knightGroup.add(sideTasset);
  }
  tassetGeo.dispose();

  const beltMesh = makeMesh(
    'knight_crucible_belt',
    bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.095 * S, 0.40 * S, 0.022 * S, 2, 2.4)),
    matTrim
  );
  beltMesh.position.set(0, L.waistY + 0.09 * S, 0);
  knightGroup.add(beltMesh);

  const buckleMesh = makeMesh(
    'knight_belt_buckle',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
    matTrim
  );
  buckleMesh.scale.set(1.0, 1.25, 0.45);
  buckleMesh.position.set(0, L.waistY + 0.09 * S, 0.215 * S);
  knightGroup.add(buckleMesh);

  // Fluted Cuirass & Chest Crucible Core
  const torsoMesh = markNamedPart(makeMesh(
    'knight_cuirass_torso',
    bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.54 * S, 0.38 * S, 0.065 * S, 2, 2.35, 1.18)),
    matStone
  ));
  torsoMesh.position.set(0, L.chestY, 0);
  knightGroup.add(torsoMesh);

  const chestRidgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.22 * S], [0.22 * S, 0.14 * S], [0.16 * S, -0.18 * S], [0, -0.24 * S], [-0.16 * S, -0.18 * S], [-0.22 * S, 0.14 * S]],
    0.075 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }
  ));
  const chestPlate = makeMesh('knight_pectoral_plate', chestRidgeGeo, matDarkStone);
  chestPlate.position.set(0, L.chestY + 0.03 * S, 0.175 * S);
  knightGroup.add(chestPlate);
  chestRidgeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', knightGroup, [0, L.chestY + 0.05 * S, 0.245 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreFrame = makeMesh('crucible_chest_frame', new THREE.TorusGeometry(0.078 * S, 0.016 * S, 8, 16), matTrim);
  corePivot.add(coreFrame);
  const coreGem = makeMesh('crucible_chest_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))), matRune, false);
  coreGem.scale.set(0.85, 1.25, 0.55);
  corePivot.add(coreGem);

  // Gorget collar
  const gorgetGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.24 * S, 0.05 * S], [0.19 * S, 0.12 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
  ], 14);
  const gorget = markNamedPart(makeMesh('knight_gorget_collar', gorgetGeo, matTrim));
  gorget.position.set(0, L.shoulderY + 0.02 * S, 0);
  knightGroup.add(gorget);
  gorgetGeo.dispose();

  // Asymmetric Hero Pauldrons (Left shoulder larger with Crucible shield-guard fin)
  const pauldronGeoL = bakeConvexEdgeHighlight(makeCurvedPatch(0.38 * S, 0.32 * S, 0.058 * S, 2.2, 1.8, { oval: 0.55 }));
  const pauldronL = markNamedPart(makeMesh('knight_pauldron_l', pauldronGeoL, matStone));
  pauldronL.position.set(0.39 * S, L.shoulderY + 0.01 * S, 0.0);
  pauldronL.rotation.set(0, Math.PI * 0.5, -0.32);
  knightGroup.add(pauldronL);
  pauldronGeoL.dispose();

  const pauldronFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.10 * S, 0], [0.13 * S, 0.14 * S], [0.02 * S, 0.18 * S], [-0.07 * S, 0.10 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
  ));
  const pauldronFinL = makeMesh('knight_pauldron_fin_l', pauldronFinGeo, matTrim);
  pauldronFinL.position.set(0.31 * S, L.shoulderY + 0.12 * S, 0.02 * S);
  pauldronFinL.rotation.set(0, Math.PI * 0.5, -0.22);
  knightGroup.add(pauldronFinL);
  pauldronFinGeo.dispose();

  const pauldronGeoR = bakeConvexEdgeHighlight(makeCurvedPatch(0.33 * S, 0.28 * S, 0.052 * S, 2.2, 1.8, { oval: 0.55 }));
  const pauldronR = markNamedPart(makeMesh('knight_pauldron_r', pauldronGeoR, matStone));
  pauldronR.position.set(-0.37 * S, L.shoulderY + 0.0 * S, 0.0);
  pauldronR.rotation.set(0, -Math.PI * 0.5, 0.34);
  knightGroup.add(pauldronR);
  pauldronGeoR.dispose();

  // Arms & Gauntlets clasping the planted greatsword pommel
  const pommelY = L.plinthTopY + 1.24 * S;
  const couterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.078 * S, 1)));
  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.125 * S, 0.125 * S, 0.026 * S, 2, 2.4));

  for (const [side, sgn, handYOff] of [['l', 1, 0.04 * S], ['r', -1, -0.04 * S]]) {
    const shPt = [sgn * 0.35 * S, L.shoulderY - 0.05 * S, 0.02 * S];
    const elPt = [sgn * 0.38 * S, L.chestY - 0.10 * S, 0.16 * S];
    const wrPt = [sgn * 0.075 * S, pommelY + handYOff, L.swordZ];

    knightGroup.add(makeStrutBetween(`knight_upper_arm_${side}`, shPt, elPt, [0.095 * S, 0.082 * S], matDarkStone, { embed: 0.03 * S, radialSeg: 10 }));
    knightGroup.add(makeStrutBetween(`knight_forearm_${side}`, elPt, wrPt, [0.082 * S, 0.070 * S], matStone, { embed: 0.03 * S, radialSeg: 10 }));

    const couter = makeMesh(`knight_couter_${side}`, couterGeo, matTrim);
    couter.position.set(elPt[0], elPt[1], elPt[2]);
    knightGroup.add(couter);

    const gauntlet = makeMesh(`knight_gauntlet_${side}`, gauntletGeo, matDarkStone);
    gauntlet.position.set(wrPt[0], wrPt[1], wrPt[2]);
    knightGroup.add(gauntlet);
  }
  couterGeo.dispose();
  gauntletGeo.dispose();

  // ---- 3. Planted Crucible Greatsword ----
  const swordGroup = makeGroup('crucible_greatsword_group');
  swordGroup.position.set(0, L.plinthTopY - 0.03 * S, L.swordZ);
  animGroup.add(swordGroup);

  const bladeLen = 1.02 * S;
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.055 * S, 0.135 * S, 0.042 * S, 0.16));
  const bladeMesh = markNamedPart(makeMesh('crucible_sword_blade', bladeGeo, matStone));
  bladeMesh.rotation.z = Math.PI;
  bladeMesh.position.set(0, bladeLen, 0);
  swordGroup.add(bladeMesh);
  bladeGeo.dispose();

  const fullerMesh = makeMesh('crucible_sword_fuller', makeRoundedBox(0.028 * S, 0.68 * S, 0.048 * S, 0.006 * S, 1, 2.5), matRune, false);
  fullerMesh.position.set(0, 0.58 * S, 0);
  swordGroup.add(fullerMesh);

  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.25 * S, 0.05 * S], [-0.12 * S, 0.025 * S], [0, 0.065 * S], [0.12 * S, 0.025 * S], [0.25 * S, 0.05 * S],
      [0.21 * S, -0.04 * S], [0, -0.055 * S], [-0.21 * S, -0.04 * S]],
    0.068 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const crossguard = markNamedPart(makeMesh('crucible_sword_crossguard', guardGeo, matTrim));
  crossguard.position.set(0, bladeLen + 0.02 * S, 0);
  swordGroup.add(crossguard);
  guardGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.030 * S, 0.12 * S], [0.034 * S, 0.26 * S],
    [0.062 * S, 0.30 * S], [0.052 * S, 0.37 * S], [0, 0.40 * S]
  ], 10);
  const swordGrip = makeMesh('crucible_sword_hilt', gripGeo, matTrim);
  swordGrip.position.set(0, bladeLen + 0.05 * S, 0);
  swordGroup.add(swordGrip);
  gripGeo.dispose();

  // ---- 4. Crucible Greatshield (Asymmetric Left Flank Anchor) ----
  const shieldGroup = makeGroup('crucible_greatshield_group');
  shieldGroup.position.set(L.shieldX, L.plinthTopY - 0.02 * S, L.shieldZ);
  shieldGroup.rotation.set(-0.08, 0.32, 0.08);
  animGroup.add(shieldGroup);

  const shieldBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.24 * S, 0.16 * S], [0.28 * S, 0.78 * S], [0.18 * S, 1.04 * S], [0, 1.12 * S],
      [-0.18 * S, 1.04 * S], [-0.28 * S, 0.78 * S], [-0.24 * S, 0.16 * S]],
    0.072 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const shieldBody = markNamedPart(makeMesh('crucible_greatshield_body', shieldBodyGeo, matStone));
  shieldGroup.add(shieldBody);
  shieldBodyGeo.dispose();

  const shieldBoss = makeMesh('crucible_shield_boss', bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.11 * S, 0.085 * S, 6))), matTrim);
  shieldBoss.rotation.x = Math.PI * 0.5;
  shieldBoss.position.set(0, 0.62 * S, 0.068 * S);
  shieldGroup.add(shieldBoss);

  const shieldTrimTop = makeMesh('crucible_shield_trim_top', makeRoundedBox(0.36 * S, 0.045 * S, 0.088 * S, 0.01 * S, 1, 2.5), matTrim);
  shieldTrimTop.position.set(0, 0.96 * S, 0);
  shieldGroup.add(shieldTrimTop);

  const matShieldCrest = makeCanvasDecal('mat_shield_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * 32, h * 0.5 + Math.sin(a) * 32);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * 96, h * 0.5 + Math.sin(a) * 96);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('crucible_shield_heraldry', shieldBody, matShieldCrest, [0.34 * S, 0.34 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.006 * S,
    parent: shieldGroup
  });

  // Structural brace tying shield cleanly to left hip/thigh
  knightGroup.add(makeStrutBetween(
    'crucible_shield_brace',
    [0.24 * S, L.waistY - 0.14 * S, 0.04 * S],
    [L.shieldX - 0.02 * S, L.plinthTopY + 0.62 * S, L.shieldZ],
    [0.055 * S, 0.055 * S],
    matDarkStone,
    { embed: 0.03 * S, radialSeg: 8 }
  ));

  // ---- 5. Carved Stone Mantle / Cloak (Back-3/4 Focal Detail) ----
  const cloakH = L.shoulderY - L.plinthTopY + 0.04 * S;
  const cloakGeo = makeSubdividedSheet(0.68 * S, cloakH, 0.052 * S, {
    segX: 10,
    segY: 12,
    topWidthRatio: 0.78,
    bottomWidthRatio: 1.24,
    curveZ: -0.14 * S,
    slopeZ: -0.16 * S,
    wrapCurvX: 0.85,
    pleatAmp: 0.024 * S,
    pleatCount: 5,
    centered: false
  });
  const cloakMesh = markNamedPart(makeMesh('knight_stone_cloak', cloakGeo, matDarkStone));
  cloakMesh.position.set(0, L.shoulderY + 0.02 * S, -0.20 * S);
  knightGroup.add(cloakMesh);
  cloakGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const clasp = makeMesh(`knight_cloak_clasp_${side}`, claspGeo, matTrim);
    clasp.position.set(sgn * 0.24 * S, L.shoulderY + 0.03 * S, -0.15 * S);
    knightGroup.add(clasp);
  }
  claspGeo.dispose();

  // ---- 6. Crucible Greathelm & Swappable Crest Structure ----
  const helmGroup = makeGroup('knight_greathelm_group');
  helmGroup.position.set(0, L.headY, 0.01 * S);
  knightGroup.add(helmGroup);

  const helmDomeGeo = makeLatheProfile([
    [0, -0.16 * S], [0.145 * S, -0.16 * S], [L.rHelm, -0.06 * S],
    [L.rHelm * 1.02, 0.08 * S], [0.155 * S, 0.20 * S], [0.095 * S, 0.27 * S], [0, 0.29 * S]
  ], 14);
  const helmDome = markNamedPart(makeMesh('knight_greathelm_dome', helmDomeGeo, matStone));
  helmGroup.add(helmDome);
  helmDomeGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.14 * S], [0.14 * S, 0.08 * S], [0.12 * S, -0.13 * S], [0, -0.17 * S], [-0.12 * S, -0.13 * S], [-0.14 * S, 0.08 * S]],
    0.075 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 }
  ));
  const helmVisor = makeMesh('knight_helm_faceplate', visorGeo, matDarkStone);
  helmVisor.position.set(0, 0.0, L.rHelm * 0.78);
  helmGroup.add(helmVisor);
  visorGeo.dispose();

  const visorSlitH = makeMesh('knight_visor_slit_h', makeRoundedBox(0.18 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5), matRune, false);
  visorSlitH.position.set(0, 0.035 * S, L.rHelm * 0.78 + 0.042 * S);
  const visorSlitV = makeMesh('knight_visor_slit_v', makeRoundedBox(0.024 * S, 0.14 * S, 0.028 * S, 0.005 * S, 1, 2.5), matRune, false);
  visorSlitV.position.set(0, -0.025 * S, L.rHelm * 0.78 + 0.042 * S);
  helmGroup.add(visorSlitH, visorSlitV);

  const browBand = makeMesh('knight_helm_brow_band', new THREE.TorusGeometry(L.rHelm * 0.99, 0.018 * S, 8, 18), matTrim);
  browBand.rotation.x = Math.PI * 0.5;
  browBand.position.set(0, 0.10 * S, 0);
  helmGroup.add(browBand);

  let crestTopY = L.headY + 0.34 * S;

  if (helmCrestStyle === 'axe_crest') {
    const axeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.22 * S, 0.04 * S], [-0.08 * S, 0.24 * S], [0.10 * S, 0.32 * S], [0.24 * S, 0.26 * S],
        [0.16 * S, 0.12 * S], [0.06 * S, 0.0], [-0.14 * S, -0.02 * S]],
      0.042 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const axeCrest = markNamedPart(makeMesh('knight_helm_axe_crest', axeBladeGeo, matTrim));
    axeCrest.position.set(0, 0.16 * S, 0.0);
    helmGroup.add(axeCrest);
    axeBladeGeo.dispose();

    const axeSpine = makeMesh('knight_helm_axe_spine', makeRoundedBox(0.062 * S, 0.095 * S, 0.32 * S, 0.014 * S, 1, 2.5), matDarkStone);
    axeSpine.position.set(0, 0.22 * S, -0.02 * S);
    helmGroup.add(axeSpine);
    crestTopY = L.headY + 0.50 * S;
  } else if (helmCrestStyle === 'horned_crown') {
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const hornGeo = makeTaperedTube(
        [
          [sgn * 0.10 * S, 0.14 * S, 0.0],
          [sgn * 0.24 * S, 0.24 * S, 0.04 * S],
          [sgn * 0.30 * S, 0.42 * S, 0.09 * S],
          [sgn * 0.22 * S, 0.56 * S, 0.12 * S]
        ],
        [0.048 * S, 0.038 * S, 0.026 * S, 0.008 * S],
        14,
        8
      );
      helmGroup.add(markNamedPart(makeMesh(`knight_helm_horn_${side}`, hornGeo, matTrim)));
      hornGeo.dispose();
    }
    const crownSpike = makeMesh('knight_helm_crown_spike', bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.055 * S, 0.24 * S, 6))), matTrim);
    crownSpike.position.set(0, 0.36 * S, 0);
    helmGroup.add(crownSpike);
    crestTopY = L.headY + 0.56 * S;
  } else {
    const wingFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.16 * S, 0.08 * S], [0.28 * S, 0.28 * S], [0.18 * S, 0.38 * S], [0.06 * S, 0.22 * S], [0, 0.08 * S]],
      0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
    ));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const wFin = markNamedPart(makeMesh(`knight_helm_wing_${side}`, wingFinGeo, matTrim));
      wFin.position.set(sgn * 0.11 * S, 0.12 * S, -0.02 * S);
      wFin.rotation.set(-0.18, sgn * -0.45, 0);
      if (sgn < 0) wFin.rotation.y = Math.PI + 0.45;
      helmGroup.add(wFin);
    }
    wingFinGeo.dispose();

    const plumeGeo = makeTaperedTube(
      [[0, 0.24 * S, 0.02 * S], [0, 0.42 * S, -0.08 * S], [0, 0.34 * S, -0.26 * S], [0, 0.12 * S, -0.34 * S]],
      [0.044 * S, 0.052 * S, 0.036 * S, 0.014 * S],
      14,
      8
    );
    helmGroup.add(markNamedPart(makeMesh('knight_helm_plume', plumeGeo, matDarkStone)));
    plumeGeo.dispose();
    crestTopY = L.headY + 0.52 * S;
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, L.step1H, L.step1D * 0.5 + 0.28 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.step1H, L.midD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, crestTopY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthGroup, { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([knightGroup, swordGroup], { name: 'col_statue_knight', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(shieldGroup, { name: 'col_statue_shield', type: 'box', parentNode: animGroup, layer: 'prop' });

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