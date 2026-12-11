// Asset: nordic_totem | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Sculpted Nordic rune totem pillar with stacked mythic carvings, stone plinth, optional wings/horns & altar stones.
export const meta = {
  id: 'nordic_totem',
  name: 'Nordic Rune Totem',
  pack: 'viking_nordic',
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
  affordances: ['placeable_floor', 'landmark_shrine', 'night_glow', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'totem', 'rune', 'shrine', 'monument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front carved altar step facing +Z for offerings or ritual candles',
    roof_mount: 'Crown apex of the Nordic totem for status VFX or perched raven'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_pine',
      options: ['weathered_pine', 'frost_birch', 'charred_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasWingsAndHorns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAltarStones: {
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
      label: 'Weathered Pine Shrine',
      values: { colorway: 'weathered_pine', accentColor: '', totemHeight: 3.2, hasWingsAndHorns: true, hasAltarStones: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Frost Waymarker',
      values: { colorway: 'frost_birch', accentColor: '', totemHeight: 2.4, hasWingsAndHorns: false, hasAltarStones: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ash High-Totem',
      values: { colorway: 'charred_ash', accentColor: '', totemHeight: 4.2, hasWingsAndHorns: true, hasAltarStones: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Winter Vigil',
      values: { colorway: 'frost_birch', accentColor: '#00E5FF', totemHeight: 3.4, hasWingsAndHorns: true, hasAltarStones: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wingless Altar Pillar',
      values: { colorway: 'charred_ash', accentColor: '#FF9E2C', totemHeight: 3.6, hasWingsAndHorns: false, hasAltarStones: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'viking_longhouse',
    'nordic_runestone_circle',
    'viking_fire_brazier',
    'nordic_mead_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_pine', 'frost_birch', 'charred_ash'], 'weathered_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 2.4, 4.2, 3.2);
  const hasWingsAndHorns = options.hasWingsAndHorns !== undefined ? Boolean(options.hasWingsAndHorns) : true;
  const hasAltarStones = options.hasAltarStones !== undefined ? Boolean(options.hasAltarStones) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasWingsAndHorns, hasAltarStones, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_pine: { wood: '#8B5E38', woodDark: '#5C3B20', stone: '#737B86', bronze: '#C99642', iron: '#383F48', horn: '#E4D7BE', moss: '#4C7A42', rune: '#00E5FF', flame: '#FF9E2C' },
    frost_birch:    { wood: '#B8A68E', woodDark: '#7A6A58', stone: '#8C97A4', bronze: '#B8A26A', iron: '#414B57', horn: '#EFEAE0', moss: '#5E8C78', rune: '#38D9FF', flame: '#FFAE42' },
    charred_ash:    { wood: '#4E433B', woodDark: '#2E2621', stone: '#59606A', bronze: '#D49A3A', iron: '#2A2F36', horn: '#D9C8AA', moss: '#4B633A', rune: '#FF6B2C', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_pine;
  const runeHex = resolveHex(accentColor, pal.rune);

  const plinthH = 0.24 * S;
  const collarH = 0.14 * S;
  const pillarBaseY = plinthH + collarH - 0.03 * S;
  const pillarH = (totemHeight - 0.56) * S;
  const rBase = 0.34 * S;
  const rMid = 0.30 * S;
  const rTop = 0.26 * S;
  const coreY = pillarBaseY + pillarH + 0.19 * S;
  const crownTopY = pillarBaseY + pillarH + 0.42 * S;

  const L = strictLayout({
    S,
    plinthW: 1.92 * S,
    plinthD: 1.76 * S,
    plinthH,
    collarW: 1.24 * S,
    collarD: 1.14 * S,
    collarH,
    stepW: 0.78 * S,
    stepH: 0.15 * S,
    stepD: 0.38 * S,
    stepTopY: 0.15 * S,
    pillarBaseY,
    pillarH,
    rBase,
    rMid,
    rTop,
    coreY,
    crownTopY,
    hasWingsAndHorns,
    hasAltarStones
  });

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBronze = makeMat('mat_totem_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHorn = makeMat('mat_totem_horn', 'organic_skin', {
    color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
  });
  const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matRuneGlow = makeMat('mat_totem_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameGlow = makeMat('mat_totem_flame_glow', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.06,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.50
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
    const rGlow = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_bronze) matByName.mat_totem_bronze.color.set(p.bronze);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_horn) matByName.mat_totem_horn.color.set(p.horn);
    if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
    if (matByName.mat_totem_rune_glow) {
      matByName.mat_totem_rune_glow.color.set(rGlow);
      setDayEmissive(matByName.mat_totem_rune_glow, rGlow, 0.28);
      setNightEmissive(matByName.mat_totem_rune_glow, rGlow, 1.55);
    }
    if (matByName.mat_totem_flame_glow) {
      matByName.mat_totem_flame_glow.color.set(p.flame);
      setDayEmissive(matByName.mat_totem_flame_glow, p.flame, 0.25);
      setNightEmissive(matByName.mat_totem_flame_glow, p.flame, 1.50);
    }
  });

  // 1. Stepped Stone Plinth & Corner Boulders
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4, 0.93));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.04 * S, 2, 2.45, 0.90));
  const collarMesh = markNamedPart(makeMesh('totem_stone_collar', collarGeo, matStone));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.025 * S, 2, 2.5, 0.94));
  const stepMesh = markNamedPart(makeMesh('totem_altar_step', stepGeo, matStone));
  stepMesh.position.set(0, L.stepH * 0.5, L.plinthD * 0.5 - 0.04 * S);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 11
  })));
  for (const [bi, bx, bz, rotY] of [
    [1,  L.plinthW * 0.36,  L.plinthD * 0.34, 0.4],
    [2, -L.plinthW * 0.38,  L.plinthD * 0.32, 1.7],
    [3,  L.plinthW * 0.35, -L.plinthD * 0.36, 2.8],
    [4, -L.plinthW * 0.36, -L.plinthD * 0.35, 4.1]
  ]) {
    const bMesh = makeMesh(`totem_plinth_rock_${bi}`, boulderGeo, matStone);
    bMesh.position.set(bx, L.plinthH + 0.04 * S, bz);
    bMesh.rotation.set((rand() - 0.5) * 0.08, rotY, (rand() - 0.5) * 0.08);
    animGroup.add(bMesh);
  }
  boulderGeo.dispose();

  const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 19 });
  for (const [mi, mx, mz] of [[1, 0.52 * S, 0.56 * S], [2, -0.48 * S, -0.52 * S]]) {
    const mMesh = makeMesh(`totem_moss_tuft_${mi}`, mossGeo, matMoss);
    mMesh.position.set(mx, L.plinthH + 0.03 * S, mz);
    animGroup.add(mMesh);
  }
  mossGeo.dispose();

  // 2. Sculpted Multi-Tier Totem Timber Pillar
  const pillarPts = [
    [0, 0],
    [L.rBase * 1.08, 0],
    [L.rBase * 1.04, L.pillarH * 0.06],
    [L.rBase * 0.96, L.pillarH * 0.14],
    [L.rMid * 1.05, L.pillarH * 0.30],
    [L.rMid * 0.90, L.pillarH * 0.36],
    [L.rMid * 1.04, L.pillarH * 0.44],
    [L.rMid * 0.96, L.pillarH * 0.64],
    [L.rTop * 0.88, L.pillarH * 0.70],
    [L.rTop * 1.05, L.pillarH * 0.79],
    [L.rTop * 0.94, L.pillarH * 0.95],
    [L.rTop * 0.74, L.pillarH],
    [0, L.pillarH]
  ];
  const pillarGeo = makeLatheProfile(pillarPts, 16);
  const pillarMesh = markNamedPart(makeMesh('totem_main_pillar', pillarGeo, matWood));
  pillarMesh.position.set(0, L.pillarBaseY, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // Iron binding bands + domed rivets (front, sides & back)
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const bandSpecs = [
    { id: 'base', frac: 0.07, rad: L.rBase * 1.07, h: 0.075 * S },
    { id: 'mid',  frac: 0.36, rad: L.rMid * 0.98,  h: 0.070 * S },
    { id: 'top',  frac: 0.70, rad: L.rTop * 0.97,  h: 0.068 * S }
  ];
  for (const band of bandSpecs) {
    const by = L.pillarBaseY + L.pillarH * band.frac;
    const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -band.h * 0.5],
      [band.rad, -band.h * 0.5],
      [band.rad + 0.012 * S, -band.h * 0.25],
      [band.rad + 0.012 * S, band.h * 0.25],
      [band.rad, band.h * 0.5],
      [0, band.h * 0.5]
    ], 16));
    const bMesh = makeMesh(`totem_iron_band_${band.id}`, bGeo, matIron);
    bMesh.position.set(0, by, 0);
    animGroup.add(bMesh);
    bGeo.dispose();

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2 + Math.PI / 6;
      const rMesh = makeMesh(`totem_band_rivet_${band.id}_${rIdx + 1}`, rivetGeo, matBronze);
      rMesh.position.set(Math.sin(ang) * (band.rad + 0.014 * S), by, Math.cos(ang) * (band.rad + 0.014 * S));
      animGroup.add(rMesh);
    }
  }
  rivetGeo.dispose();

  // 3. Lower Tier: Recessed Front Rune Tablet + Rear Knotwork Clasp
  const lowerY = L.pillarBaseY + L.pillarH * 0.22;
  const tabletMesh = markNamedPart(makeMesh(
    'totem_rune_tablet',
    makeRecessedPanel(0.34 * S, 0.46 * S, 0.10 * S, 0.042 * S, 0.045 * S, 0.012 * S),
    matWoodDark
  ));
  tabletMesh.position.set(0, lowerY, L.rBase * 0.90);
  animGroup.add(tabletMesh);

  const matRuneDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    // Elder Futhark Othala + Ansuz geometric bindrune
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.5, h * 0.86);
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.74, h * 0.36);
    ctx2d.lineTo(w * 0.5, h * 0.54);
    ctx2d.lineTo(w * 0.26, h * 0.36);
    ctx2d.closePath();
    ctx2d.moveTo(w * 0.5, h * 0.54);
    ctx2d.lineTo(w * 0.72, h * 0.76);
    ctx2d.moveTo(w * 0.5, h * 0.54);
    ctx2d.lineTo(w * 0.28, h * 0.76);
    ctx2d.stroke();
  }, {
    width: 256, height: 384, roughness: 0.32, metalness: 0.15,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('totem_rune_plaque_face', tabletMesh, matRuneDecal, [0.24 * S, 0.36 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Back-3/4 sculpted timber spine plates & bronze shield boss
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.10 * S, 0.02 * S, 2, 2.5, 0.90));
  for (const [si, sy, sr] of [[1, lowerY, L.rBase], [2, L.pillarBaseY + L.pillarH * 0.54, L.rMid]]) {
    const sp = makeMesh(`totem_rear_spine_${si}`, spineGeo, matWoodDark);
    sp.position.set(0, sy, -(sr * 0.92));
    animGroup.add(sp);
  }
  spineGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.095 * S, 0.035 * S], [0.045 * S, 0.065 * S], [0, 0.075 * S]
  ], 12));
  const rearBoss = makeMesh('totem_rear_shield_boss', bossGeo, matBronze);
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, L.pillarBaseY + L.pillarH * 0.54, -(L.rMid * 0.98));
  animGroup.add(rearBoss);
  bossGeo.dispose();

  // 4. Mid Tier: Carved Wolf / Spirit Guardian Visage (+Z)
  const midY = L.pillarBaseY + L.pillarH * 0.54;
  const browPts = [
    [-0.28 * S, 0.02 * S], [-0.14 * S, 0.11 * S], [0, 0.05 * S],
    [0.14 * S, 0.11 * S], [0.28 * S, 0.02 * S], [0.22 * S, -0.05 * S],
    [0, -0.02 * S], [-0.22 * S, -0.05 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.13 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.014 * S }));
  const browMesh = markNamedPart(makeMesh('totem_wolf_brow', browGeo, matWoodDark));
  browMesh.position.set(0, midY + 0.13 * S, L.rMid * 0.88);
  animGroup.add(browMesh);
  browGeo.dispose();

  const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.19 * S, 0.20 * S, 0.032 * S, 2, 2.4, 0.82));
  const snoutMesh = markNamedPart(makeMesh('totem_wolf_snout', snoutGeo, matWood));
  snoutMesh.position.set(0, midY - 0.04 * S, L.rMid * 0.98);
  animGroup.add(snoutMesh);
  snoutGeo.dispose();

  const beardPts = [
    [-0.18 * S, 0.04 * S], [0.18 * S, 0.04 * S], [0.14 * S, -0.14 * S],
    [0, -0.24 * S], [-0.14 * S, -0.14 * S]
  ];
  const beardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beardPts, 0.10 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S }));
  const beardMesh = makeMesh('totem_wolf_beard', beardGeo, matWoodDark);
  beardMesh.position.set(0, midY - 0.16 * S, L.rMid * 0.90);
  animGroup.add(beardMesh);
  beardGeo.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const sgn of [-1, 1]) {
    const eye = makeMesh(`totem_wolf_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matRuneGlow, false);
    eye.scale.set(1.15, 0.72, 0.75);
    eye.position.set(sgn * 0.115 * S, midY + 0.055 * S, L.rMid * 0.98);
    animGroup.add(eye);

    const cheek = makeMesh(`totem_wolf_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.16 * S, 0.12 * S, 0.02 * S, 1, 2.5), matWoodDark);
    cheek.position.set(sgn * 0.21 * S, midY - 0.04 * S, L.rMid * 0.72);
    cheek.rotation.y = sgn * 0.42;
    animGroup.add(cheek);
  }
  eyeGeo.dispose();

  // 5. Upper Tier: Raven Mask, Crown Finial & Energy Rune Core
  const upperY = L.pillarBaseY + L.pillarH * 0.84;
  const beakPts = [
    [-0.10 * S, 0.08 * S], [0.10 * S, 0.08 * S], [0.06 * S, -0.08 * S],
    [0, -0.18 * S], [-0.06 * S, -0.08 * S]
  ];
  const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakPts, 0.18 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.01 * S }));
  const beakMesh = markNamedPart(makeMesh('totem_raven_beak', beakGeo, matBronze));
  beakMesh.position.set(0, upperY - 0.02 * S, L.rTop * 0.96);
  beakMesh.rotation.x = 0.22;
  animGroup.add(beakMesh);
  beakGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rTop * 1.16, 0], [L.rTop * 1.24, 0.055 * S], [L.rTop * 0.96, 0.11 * S], [0, 0.11 * S]
  ], 16));
  const crownCap = markNamedPart(makeMesh('totem_crown_cap', crownCapGeo, matWoodDark));
  crownCap.position.set(0, L.pillarBaseY + L.pillarH - 0.02 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  // Open timber-and-bronze rune cradle at apex + spinning core_pivot
  for (const sgn of [-1, 1]) {
    const cradleArm = makeMesh(`totem_cradle_arm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.34 * S, 0.085 * S, 0.014 * S, 1, 2.5), matBronze);
    cradleArm.position.set(sgn * 0.16 * S, L.coreY, 0);
    cradleArm.rotation.z = sgn * 0.16;
    animGroup.add(cradleArm);
  }
  const apexRing = makeMesh('totem_crown_ring', new THREE.TorusGeometry(0.18 * S, 0.026 * S, 8, 18), matBronze);
  apexRing.position.set(0, L.coreY, 0);
  animGroup.add(apexRing);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.7 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * S, 0)));
  const crystalMesh = makeMesh('totem_rune_crystal', crystalGeo, matRuneGlow, false);
  crystalMesh.scale.set(0.85, 1.38, 0.85);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // Structural pins anchoring cradle ring to crown top & base
  makeStrutBetween('totem_core_pin_bot', [0, L.pillarBaseY + L.pillarH + 0.04 * S, 0], [0, L.coreY - 0.12 * S, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('totem_core_pin_top', [0, L.coreY + 0.12 * S, 0], [0, L.crownTopY - 0.04 * S, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

  // 6. Structure Knob 1: Carved Raven Wings, Viking Horns & Hanging Talismans
  let wingGroupForCol = null;
  if (hasWingsAndHorns) {
    wingGroupForCol = [];
    const wingY = L.pillarBaseY + L.pillarH * 0.75;
    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const wPts = [
        [0, -0.14 * S],
        [sgn * 0.24 * S, -0.18 * S],
        [sgn * 0.62 * S, -0.06 * S],
        [sgn * 0.88 * S, 0.20 * S],
        [sgn * 0.72 * S, 0.30 * S],
        [sgn * 0.34 * S, 0.22 * S],
        [0, 0.14 * S]
      ];
      if (sgn < 0) wPts.reverse();
      const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wPts, 0.085 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.016 * S }));
      const wingMesh = markNamedPart(makeMesh(`totem_wing_${side}`, wingGeo, matWood));
      wingMesh.position.set(sgn * (L.rTop * 0.76), wingY, -0.02 * S);
      wingMesh.rotation.y = -sgn * 0.16;
      animGroup.add(wingMesh);
      wingGroupForCol.push(wingMesh);
      wingGeo.dispose();

      // Secondary stepped wing feather trim
      const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.09 * S, 0.115 * S, 0.018 * S, 1, 2.5));
      const trimMesh = makeMesh(`totem_wing_brace_${side}`, trimGeo, matBronze);
      trimMesh.position.set(sgn * (L.rTop + 0.22 * S), wingY + 0.12 * S, -0.02 * S);
      trimMesh.rotation.set(0, -sgn * 0.16, sgn * 0.24);
      animGroup.add(trimMesh);
      trimGeo.dispose();

      // Hanging carved rune talisman bridged by solid iron chain
      const talX = sgn * (L.rTop + 0.56 * S);
      const talTopY = wingY - 0.06 * S;
      const talY = wingY - 0.34 * S;
      makeStrutBetween(`totem_talisman_chain_${side}`, [talX, talTopY, -0.06 * S], [talX, talY + 0.08 * S, -0.06 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
      const talGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.20 * S, 0.045 * S, 0.012 * S, 1, 2.5, 0.85));
      const talMesh = makeMesh(`totem_talisman_${side}`, talGeo, matHorn);
      talMesh.position.set(talX, talY, -0.06 * S);
      talMesh.rotation.z = sgn * 0.08;
      animGroup.add(talMesh);
      talGeo.dispose();

      // Curved Viking Horns sweeping out of the crown cap
      const hornPts = [
        [sgn * (L.rTop * 0.65), L.pillarBaseY + L.pillarH + 0.02 * S, 0],
        [sgn * (L.rTop + 0.20 * S), L.pillarBaseY + L.pillarH + 0.06 * S, 0.04 * S],
        [sgn * (L.rTop + 0.34 * S), L.pillarBaseY + L.pillarH + 0.24 * S, 0.08 * S],
        [sgn * (L.rTop + 0.24 * S), L.pillarBaseY + L.pillarH + 0.44 * S, 0.05 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.065 * S, 0.054 * S, 0.036 * S, 0.012 * S], 12, 10);
      const hornMesh = markNamedPart(makeMesh(`totem_horn_${side}`, hornGeo, matHorn));
      animGroup.add(hornMesh);
      hornGeo.dispose();

      const hornCollar = makeMesh(`totem_horn_band_${side}`, new THREE.TorusGeometry(0.064 * S, 0.016 * S, 8, 12), matBronze);
      hornCollar.position.set(sgn * (L.rTop * 0.95), L.pillarBaseY + L.pillarH + 0.035 * S, 0.015 * S);
      hornCollar.rotation.y = Math.PI * 0.5;
      animGroup.add(hornCollar);
    }
  }

  // 7. Structure Knob 2: Asymmetric Flanking Runestone, Offering Bowl & Iron Lantern Post
  if (hasAltarStones) {
    // Left-rear carved runestone (clamped strictly inside plinth)
    const rsX = L.plinthW * 0.31;
    const rsZ = -L.plinthD * 0.16;
    const rsH = 0.88 * S;
    const rsGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, rsH, 0.20 * S, 0.038 * S, 2, 2.45, 0.78));
    const rsMesh = markNamedPart(makeMesh('totem_side_runestone', rsGeo, matStone));
    rsMesh.position.set(rsX, L.plinthH + rsH * 0.5 - 0.03 * S, rsZ);
    rsMesh.rotation.set(0.03, -0.34, -0.04);
    animGroup.add(rsMesh);
    rsGeo.dispose();

    const sideRuneDecal = makeCanvasDecal('mat_side_runestone_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = runeHex;
      ctx2d.lineWidth = 14;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.16);
      ctx2d.lineTo(w * 0.5, h * 0.84);
      ctx2d.moveTo(w * 0.28, h * 0.34);
      ctx2d.lineTo(w * 0.5, h * 0.18);
      ctx2d.lineTo(w * 0.72, h * 0.34);
      ctx2d.moveTo(w * 0.30, h * 0.56);
      ctx2d.lineTo(w * 0.70, h * 0.44);
      ctx2d.stroke();
    }, {
      width: 192, height: 320, roughness: 0.35, metalness: 0.10,
      dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
      nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('totem_side_runestone_glyph', rsMesh, sideRuneDecal, [0.22 * S, 0.48 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Right-front carved stone offering bowl with glowing embers (clamped inside plinth)
    const bowlX = -L.plinthW * 0.30;
    const bowlZ = L.plinthD * 0.24;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.13 * S, 0], [0.17 * S, 0.08 * S], [0.21 * S, 0.20 * S],
      [0.16 * S, 0.22 * S], [0.13 * S, 0.13 * S], [0, 0.12 * S]
    ], 14));
    const bowlMesh = markNamedPart(makeMesh('totem_offering_bowl', bowlGeo, matStone));
    bowlMesh.position.set(bowlX, L.plinthH - 0.02 * S, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 23 });
    const emberMesh = makeMesh('totem_offering_embers', emberGeo, matFlameGlow, false);
    emberMesh.position.set(bowlX, L.plinthH + 0.13 * S, bowlZ);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    // Right-rear asymmetric iron lantern post with hanging Nordic lantern
    const postX = -L.plinthW * 0.32;
    const postZ = -L.plinthD * 0.12;
    const postPts = [
      [postX, L.plinthH - 0.03 * S, postZ],
      [postX, L.plinthH + 0.92 * S, postZ],
      [postX - 0.02 * S, L.plinthH + 1.32 * S, postZ + 0.08 * S],
      [postX - 0.04 * S, L.plinthH + 1.40 * S, postZ + 0.34 * S]
    ];
    const postMesh = markNamedPart(makeMesh('totem_lantern_post', makeTaperedTube(postPts, [0.038 * S, 0.032 * S, 0.026 * S, 0.020 * S], 12, 8), matIron));
    animGroup.add(postMesh);

    const lanX = postX - 0.04 * S;
    const lanZ = postZ + 0.34 * S;
    const lanTopY = L.plinthH + 1.40 * S;
    const lanY = L.plinthH + 1.12 * S;
    makeStrutBetween('totem_lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanY + 0.12 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.08 * S, 0.06 * S], [0, 0.09 * S]
    ], 6));
    const lanCap = makeMesh('totem_lantern_cap', lanCapGeo, matIron);
    lanCap.position.set(lanX, lanY + 0.07 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCore = makeMesh('totem_lantern_core', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.016 * S, 1, 2.5), matFlameGlow, false);
    lanCore.position.set(lanX, lanY, lanZ);
    animGroup.add(lanCore);

    const lanBase = makeMesh('totem_lantern_base', makeRoundedBox(0.14 * S, 0.035 * S, 0.14 * S, 0.008 * S, 1, 2.5), matIron);
    lanBase.position.set(lanX, lanY - 0.08 * S, lanZ);
    animGroup.add(lanBase);
  }

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.stepTopY, L.plinthD * 0.5 + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(pillarMesh, {
    name: 'col_totem_pillar',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (wingGroupForCol && wingGroupForCol.length > 0) {
    addAutoCollider(wingGroupForCol, {
      name: 'col_totem_wings',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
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