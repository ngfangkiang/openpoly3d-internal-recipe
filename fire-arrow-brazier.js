// Asset: fire_arrow_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'fire_arrow_brazier',
  name: 'Fire Arrow Brazier',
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
  affordances: ['placeable_floor', 'light_source', 'ammo_ignition_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'arrow', 'archery', 'medieval', 'torch', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glowing ember bowl for igniting fire arrows or attaching flame VFX',
    quiver_slot: 'Mounted side quiver rack for arrow bundles or ammo refills',
    top_stack: 'Upper rim center for ritual grates, cauldrons, or small prop attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'royal_bronze', 'obsidian_rune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasArrowQuiver: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlameCrown: {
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
      label: 'Rampart Fire Arrow Brazier',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 1.22, hasArrowQuiver: true, hasFlameCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Smoldering Basin',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 0.95, hasArrowQuiver: false, hasFlameCrown: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Bronze Brazier',
      values: { colorway: 'royal_bronze', accentColor: '', brazierHeight: 1.55, hasArrowQuiver: true, hasFlameCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Arcane Beacon',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', brazierHeight: 1.28, hasArrowQuiver: true, hasFlameCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ceremonial Fire Basin',
      values: { colorway: 'royal_bronze', accentColor: '#FF5E1A', brazierHeight: 1.12, hasArrowQuiver: false, hasFlameCrown: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_arrow_bundle',
    'wall_mounted_iron_torch',
    'medieval_archery_target',
    'stone_battlement_crenel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'royal_bronze', 'obsidian_rune'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.95, 1.55, 1.22);
  const hasArrowQuiver = options.hasArrowQuiver !== undefined ? Boolean(options.hasArrowQuiver) : true;
  const hasFlameCrown = options.hasFlameCrown !== undefined ? Boolean(options.hasFlameCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, hasArrowQuiver, hasFlameCrown, nightMode, scale: scaleVal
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
    forged_iron:   { stone: '#6E7580', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', wood: '#9C6B3F', cloth: '#C93B4B', coal: '#262930', ember: '#FF7A1A', flame: '#FF9E2C' },
    royal_bronze:  { stone: '#8B8378', iron: '#4A3C31', brass: '#E2B450', leather: '#6B3D24', wood: '#8A562E', cloth: '#2F6FD6', coal: '#2A2624', ember: '#FF6A14', flame: '#FFB338' },
    obsidian_rune: { stone: '#454A56', iron: '#2A2F38', brass: '#9CA8B8', leather: '#3B3242', wood: '#6E4F38', cloth: '#5B3B8C', coal: '#1F222A', ember: '#00B8D9', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthBotH = 0.11 * S;
  const plinthTopH = 0.085 * S;
  const plinthY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.38 * S;
  const rPlinthTop = 0.31 * S;
  const bowlH = 0.25 * S;
  const bowlBotY = totalH - bowlH;
  const bowlRimY = totalH;
  const bowlTopY = bowlRimY - 0.055 * S;
  const rBowlOuter = 0.37 * S;
  const rBowlInner = 0.30 * S;
  const rBowlBase = 0.16 * S;
  const midRingY = plinthY + (bowlBotY - plinthY) * 0.44;
  const rMidRing = 0.19 * S;
  const legFootR = 0.255 * S;
  const quiverX = rBowlOuter + 0.085 * S;
  const quiverZ = 0.04 * S;
  const quiverBotY = plinthY + 0.06 * S;
  const quiverH = Math.min(0.56 * S, (bowlRimY - plinthY) * 0.62);
  const quiverTopY = quiverBotY + quiverH;
  const rQuiver = 0.088 * S;

  const L = strictLayout({
    S, totalH, plinthBotH, plinthTopH, plinthY, rPlinthBot, rPlinthTop,
    bowlH, bowlBotY, bowlRimY, bowlTopY, rBowlOuter, rBowlInner, rBowlBase,
    midRingY, rMidRing, legFootR,
    quiverX, quiverZ, quiverBotY, quiverH, quiverTopY, rQuiver
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_brazier_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matCloth = makeMat('mat_brazier_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCoal = makeMat('mat_brazier_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.90, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.24, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.75 : 0.65,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_leather) matByName.mat_brazier_leather.color.set(p.leather);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_cloth) matByName.mat_brazier_cloth.color.set(p.cloth);
    if (matByName.mat_brazier_coal) matByName.mat_brazier_coal.color.set(p.coal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.75);
    }
  });

  const standGroup = makeGroup('brazier_stand_group');
  animGroup.add(standGroup);

  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthBotH * 0.72],
    [L.rPlinthBot * 0.92, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8, null, 28)));
  const plinthBot = markNamedPart(makeMesh('plinth_base', plinthBotGeo, matStone));
  plinthBot.rotation.y = Math.PI / 8;
  standGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthBotH - 0.006 * S],
    [L.rPlinthTop, L.plinthBotH - 0.006 * S],
    [L.rPlinthTop * 0.96, L.plinthY - 0.014 * S],
    [L.rPlinthTop * 0.88, L.plinthY],
    [0, L.plinthY]
  ], 8, null, 28)));
  const plinthTop = markNamedPart(makeMesh('plinth_cap', plinthTopGeo, matStone));
  plinthTop.rotation.y = Math.PI / 8;
  standGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const crestMat = makeCanvasDecal('mat_brazier_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B3038',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B',
      transparentBg: false
    });
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.32, clipCircle: true });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.088 * S, 0.022 * S, 0.010 * S, 2, 2.4));
  for (const [pTag, pZ, pFace] of [['front', L.rPlinthBot * 0.92, '+z'], ['back', -L.rPlinthBot * 0.92, '-z']]) {
    const plaque = makeMesh(`plinth_plaque_${pTag}`, plaqueGeo, matIron);
    plaque.position.set(0, L.plinthBotH * 0.46, pZ);
    standGroup.add(plaque);
    mountSurfaceDecal(`plinth_crest_${pTag}`, plaque, crestMat, [0.068 * S, 0.068 * S], {
      face: pFace,
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: standGroup
    });
  }
  plaqueGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthY - 0.015 * S],
    [0.095 * S, L.plinthY - 0.015 * S],
    [0.072 * S, L.plinthY + 0.045 * S],
    [0.044 * S, L.plinthY + 0.10 * S],
    [0.062 * S, L.midRingY - 0.03 * S],
    [0.068 * S, L.midRingY],
    [0.056 * S, L.midRingY + 0.035 * S],
    [0.042 * S, L.bowlBotY - 0.06 * S],
    [0.088 * S, L.bowlBotY + 0.015 * S],
    [0, L.bowlBotY + 0.015 * S]
  ], 14, null, 35));
  const centerColumn = markNamedPart(makeMesh('stand_center_column', finialGeo, matIron));
  standGroup.add(centerColumn);
  finialGeo.dispose();

  const midRingMesh = markNamedPart(makeMesh(
    'stand_mid_ring',
    new THREE.TorusGeometry(L.rMidRing, 0.022 * S, 10, 24),
    matBrass
  ));
  midRingMesh.rotation.x = Math.PI / 2;
  midRingMesh.position.set(0, L.midRingY, 0);
  standGroup.add(midRingMesh);

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const footPad = makeMesh(`stand_foot_pad_${i + 1}`, footPadGeo, matIron);
    footPad.position.set(ca * L.legFootR, L.plinthY + 0.010 * S, sa * L.legFootR);
    footPad.rotation.y = -ang + Math.PI / 2;
    standGroup.add(footPad);

    const footRivet = makeMesh(`stand_foot_rivet_${i + 1}`, rivetGeo, matBrass);
    footRivet.position.set(ca * (L.legFootR + 0.028 * S), L.plinthY + 0.026 * S, sa * (L.legFootR + 0.028 * S));
    standGroup.add(footRivet);

    const legPts = [
      [ca * L.legFootR, L.plinthY + 0.008 * S, sa * L.legFootR],
      [ca * (L.rMidRing + 0.03 * S), L.plinthY + (L.midRingY - L.plinthY) * 0.55, sa * (L.rMidRing + 0.03 * S)],
      [ca * L.rMidRing, L.midRingY, sa * L.rMidRing],
      [ca * (L.rBowlBase + 0.095 * S), L.midRingY + (L.bowlBotY - L.midRingY) * 0.58, sa * (L.rBowlBase + 0.095 * S)],
      [ca * (L.rBowlOuter * 0.72), L.bowlBotY + 0.08 * S, sa * (L.rBowlOuter * 0.72)]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.028 * S, 0.025 * S, 0.023 * S, 0.025 * S, 0.026 * S],
      14, 8, { profile: 'rect', squareness: 0.72, capEnds: true }
    ));
    const legMesh = makeMesh(`stand_leg_${i + 1}`, legGeo, matIron);
    standGroup.add(legMesh);
    legGeo.dispose();

    makeStrutBetween(
      `stand_brace_${i + 1}`,
      [0, L.midRingY, 0],
      [ca * L.rMidRing, L.midRingY, sa * L.rMidRing],
      0.015 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: standGroup }
    );
  }
  footPadGeo.dispose();

  const bowlGroup = makeGroup('brazier_bowl_group');
  animGroup.add(bowlGroup);

  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY - 0.01 * S],
    [L.rBowlBase, L.bowlBotY],
    [L.rBowlOuter * 0.78, L.bowlBotY + L.bowlH * 0.34],
    [L.rBowlOuter * 0.96, L.bowlBotY + L.bowlH * 0.74],
    [L.rBowlOuter, L.bowlRimY - 0.022 * S],
    [L.rBowlOuter + 0.026 * S, L.bowlRimY - 0.016 * S],
    [L.rBowlOuter + 0.026 * S, L.bowlRimY],
    [L.rBowlInner, L.bowlRimY],
    [L.rBowlInner * 0.96, L.bowlRimY - 0.032 * S],
    [L.rBowlInner * 0.72, L.bowlBotY + 0.072 * S],
    [0, L.bowlBotY + 0.056 * S]
  ], 20, null, 34));
  const bowlMesh = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
  bowlGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandMesh = markNamedPart(makeMesh(
    'bowl_rim_band',
    new THREE.TorusGeometry(L.rBowlOuter + 0.010 * S, 0.018 * S, 10, 28),
    matBrass
  ));
  rimBandMesh.rotation.x = Math.PI / 2;
  rimBandMesh.position.set(0, L.bowlRimY - 0.028 * S, 0);
  bowlGroup.add(rimBandMesh);

  const lowerBandMesh = makeMesh(
    'bowl_lower_band',
    new THREE.TorusGeometry(L.rBowlOuter * 0.80, 0.015 * S, 8, 24),
    matBrass
  );
  lowerBandMesh.rotation.x = Math.PI / 2;
  lowerBandMesh.position.set(0, L.bowlBotY + L.bowlH * 0.36, 0);
  bowlGroup.add(lowerBandMesh);

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.034 * S, 0.010 * S, 2, 2.3));
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const bossR = L.rBowlOuter * 0.92;

    const boss = makeMesh(`bowl_ring_boss_${i + 1}`, bossGeo, matBrass);
    boss.position.set(ca * bossR, L.bowlRimY - 0.075 * S, sa * bossR);
    boss.rotation.y = -ang + Math.PI / 2;
    bowlGroup.add(boss);

    const carryRing = makeMesh(`bowl_carry_ring_${i + 1}`, ringGeo, matIron);
    carryRing.position.set(ca * (bossR + 0.024 * S), L.bowlRimY - 0.112 * S, sa * (bossR + 0.024 * S));
    carryRing.rotation.y = -ang + Math.PI / 2;
    bowlGroup.add(carryRing);

    const rimRivet = makeMesh(`bowl_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rimRivet.position.set(
      Math.cos(ang + Math.PI / 4) * (L.rBowlOuter + 0.018 * S),
      L.bowlRimY - 0.028 * S,
      Math.sin(ang + Math.PI / 4) * (L.rBowlOuter + 0.018 * S)
    );
    bowlGroup.add(rimRivet);
  }
  bossGeo.dispose();
  ringGeo.dispose();

  const forkPts = [
    [-0.036 * S, 0],
    [0.036 * S, 0],
    [0.046 * S, 0.068 * S],
    [0.022 * S, 0.068 * S],
    [0.014 * S, 0.028 * S],
    [-0.014 * S, 0.028 * S],
    [-0.022 * S, 0.068 * S],
    [-0.046 * S, 0.068 * S]
  ];
  const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const [fIdx, fAng] of [[1, Math.PI * 0.22], [2, -Math.PI * 0.78]]) {
    const fork = makeMesh(`arrow_rest_fork_${fIdx}`, forkGeo, matBrass);
    fork.position.set(
      Math.cos(fAng) * (L.rBowlOuter - 0.012 * S),
      L.bowlRimY - 0.008 * S,
      Math.sin(fAng) * (L.rBowlOuter - 0.012 * S)
    );
    fork.rotation.y = -fAng + Math.PI / 2;
    bowlGroup.add(fork);
  }
  forkGeo.dispose();

  const coalMoundGeo = makeSmoothBlob(L.rBowlInner * 0.88, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('brazier_coal_bed', coalMoundGeo, matCoal));
  coalMound.position.set(0, L.bowlTopY - 0.025 * S, 0);
  bowlGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.046 * S, 0)));
  const emberCoords = [
    [0.00, 0.028, 0.00, 1.15],
    [0.10, 0.015, 0.06, 0.92],
    [-0.09, 0.018, 0.08, 0.88],
    [0.07, 0.016, -0.10, 0.95],
    [-0.11, 0.012, -0.07, 0.86],
    [0.14, 0.005, -0.02, 0.78],
    [-0.02, 0.014, 0.14, 0.82]
  ];
  for (let ei = 0; ei < emberCoords.length; ei++) {
    const [ex, ey, ez, esc] = emberCoords[ei];
    const em = makeMesh(`brazier_ember_${ei + 1}`, emberGeo, matEmber, false);
    em.position.set(ex * S, L.bowlTopY + ey * S, ez * S);
    em.scale.set(esc, esc * 0.72, esc * 0.92);
    em.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
    bowlGroup.add(em);
  }
  emberGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlTopY + 0.02 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.014 * S, bobHz: 1.6 }
  }));

  if (hasFlameCrown) {
    const outerFlameGeo = makeLatheProfile([
      [0, 0],
      [0.135 * S, 0.04 * S],
      [0.155 * S, 0.12 * S],
      [0.115 * S, 0.24 * S],
      [0.055 * S, 0.34 * S],
      [0, 0.43 * S]
    ], 12, [1.0, 1.0, 0.92], 32);
    const outerFlame = markNamedPart(makeMesh('flame_crown_main', outerFlameGeo, matFlame, false));
    corePivot.add(outerFlame);
    outerFlameGeo.dispose();

    const innerFlameGeo = makeLatheProfile([
      [0, 0.01 * S],
      [0.088 * S, 0.06 * S],
      [0.075 * S, 0.16 * S],
      [0.032 * S, 0.25 * S],
      [0, 0.31 * S]
    ], 10, null, 32);
    const innerFlame = makeMesh('flame_crown_core', innerFlameGeo, matEmber, false);
    innerFlame.position.set(0, 0.02 * S, 0);
    corePivot.add(innerFlame);
    innerFlameGeo.dispose();

    for (let li = 0; li < 3; li++) {
      const lang = (li * Math.PI * 2) / 3 + 0.35;
      const lickPts = [
        [Math.cos(lang) * 0.095 * S, 0.02 * S, Math.sin(lang) * 0.095 * S],
        [Math.cos(lang) * 0.135 * S, 0.13 * S, Math.sin(lang) * 0.135 * S],
        [Math.cos(lang + 0.22) * 0.095 * S, 0.25 * S, Math.sin(lang + 0.22) * 0.095 * S],
        [Math.cos(lang + 0.35) * 0.048 * S, 0.35 * S, Math.sin(lang + 0.35) * 0.048 * S]
      ];
      const lickGeo = makeTaperedTube(lickPts, [0.048 * S, 0.042 * S, 0.024 * S, 0.005 * S], 10, 8, { capEnds: true });
      const lick = makeMesh(`flame_lick_${li + 1}`, lickGeo, matFlame, false);
      corePivot.add(lick);
      lickGeo.dispose();
    }

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const sparkOffsets = [
      [0.09, 0.44, 0.06],
      [-0.11, 0.38, -0.05],
      [0.03, 0.51, -0.08]
    ];
    for (let si = 0; si < sparkOffsets.length; si++) {
      const [sx, sy, sz] = sparkOffsets[si];
      const sp = makeMesh(`flame_spark_${si + 1}`, sparkGeo, matFlame, false);
      sp.position.set(sx * S, sy * S, sz * S);
      sp.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
      sp.userData.allowFloat = true;
      corePivot.add(sp);
    }
    sparkGeo.dispose();
  }

  let quiverGroup = null;
  if (hasArrowQuiver) {
    quiverGroup = makeGroup('arrow_quiver_group');
    animGroup.add(quiverGroup);

    const quiverBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rQuiver * 0.76, 0],
      [L.rQuiver * 0.86, L.quiverH * 0.28],
      [L.rQuiver, L.quiverH * 0.88],
      [L.rQuiver + 0.010 * S, L.quiverH],
      [L.rQuiver * 0.82, L.quiverH],
      [L.rQuiver * 0.72, L.quiverH * 0.22],
      [0, L.quiverH * 0.14]
    ], 16, null, 32));
    const quiverMesh = markNamedPart(makeMesh('side_arrow_quiver', quiverBodyGeo, matLeather));
    quiverMesh.position.set(L.quiverX, L.quiverBotY, L.quiverZ);
    quiverGroup.add(quiverMesh);
    quiverBodyGeo.dispose();

    for (const [hTag, hY, hRad] of [
      ['bot', L.quiverBotY + 0.055 * S, L.rQuiver * 0.83],
      ['top', L.quiverTopY - 0.045 * S, L.rQuiver + 0.004 * S]
    ]) {
      const qHoop = makeMesh(`quiver_hoop_${hTag}`, new THREE.TorusGeometry(hRad, 0.011 * S, 8, 20), matBrass);
      qHoop.rotation.x = Math.PI / 2;
      qHoop.position.set(L.quiverX, hY, L.quiverZ);
      quiverGroup.add(qHoop);
    }

    makeStrutBetween(
      'quiver_mount_strut_bot',
      [L.rMidRing * 0.72, L.midRingY, L.quiverZ * 0.5],
      [L.quiverX - L.rQuiver * 0.72, L.quiverBotY + 0.08 * S, L.quiverZ],
      0.018 * S,
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: quiverGroup }
    );
    makeStrutBetween(
      'quiver_mount_strut_top',
      [L.rBowlOuter * 0.80, L.bowlBotY + L.bowlH * 0.34, L.quiverZ * 0.5],
      [L.quiverX - L.rQuiver * 0.82, L.quiverTopY - 0.06 * S, L.quiverZ],
      0.018 * S,
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: quiverGroup }
    );

    const fletchPts = [
      [0, 0],
      [0.028 * S, -0.022 * S],
      [0.024 * S, -0.085 * S],
      [0, -0.095 * S]
    ];
    const fletchGeo = makeBeveledExtrude(fletchPts, 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const shaftLen = L.quiverH + 0.24 * S;
    const shaftGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, shaftLen, 7);
    const wrapGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.0, scaleY: 1.45, scaleZ: 1.0, seed: 31 });

    const quiverArrows = [
      [0.000, 0.000, 0.03, -0.02],
      [0.034, 0.022, 0.08, 0.06],
      [-0.032, 0.026, -0.07, 0.05],
      [0.026, -0.030, 0.06, -0.08],
      [-0.028, -0.028, -0.06, -0.07]
    ];
    for (let ai = 0; ai < quiverArrows.length; ai++) {
      const [ax, az, tiltX, tiltZ] = quiverArrows[ai];
      const arrowGrp = makeGroup(`quiver_arrow_${ai + 1}`);
      arrowGrp.position.set(L.quiverX + ax * S, L.quiverBotY + L.quiverH * 0.56, L.quiverZ + az * S);
      arrowGrp.rotation.set(tiltX, ai * 0.9, tiltZ);
      quiverGroup.add(arrowGrp);

      const shaft = makeMesh(`quiver_arrow_shaft_${ai + 1}`, shaftGeo, matWood);
      arrowGrp.add(shaft);

      for (let fi = 0; fi < 3; fi++) {
        const fletch = makeMesh(`quiver_arrow_fletch_${ai + 1}_${fi + 1}`, fletchGeo, matCloth);
        fletch.position.set(0, shaftLen * 0.5 - 0.015 * S, 0);
        fletch.rotation.y = (fi * Math.PI * 2) / 3;
        arrowGrp.add(fletch);
      }
    }

    const ignitingShaftLen = 0.72 * S;
    const ignitingShaftGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, ignitingShaftLen, 8);
    const arrowTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.058 * S, 4)));
    const tipFlameGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0.025 * S],
      [0.022 * S, 0.070 * S],
      [0, 0.115 * S]
    ], 8, null, 30);

    for (const [rIdx, rAng] of [[1, Math.PI * 0.22], [2, -Math.PI * 0.78]]) {
      const restGrp = makeGroup(`igniting_fire_arrow_${rIdx}`);
      restGrp.position.set(
        Math.cos(rAng) * (L.rBowlOuter * 0.86),
        L.bowlRimY + 0.042 * S,
        Math.sin(rAng) * (L.rBowlOuter * 0.86)
      );
      restGrp.rotation.y = -rAng;
      restGrp.rotation.z = 1.28;
      quiverGroup.add(restGrp);

      const rShaft = makeMesh(`igniting_arrow_shaft_${rIdx}`, ignitingShaftGeo, matWood);
      restGrp.add(rShaft);

      const rWrap = makeMesh(`igniting_arrow_wrap_${rIdx}`, wrapGeo, matCloth);
      rWrap.position.set(0, ignitingShaftLen * 0.40, 0);
      restGrp.add(rWrap);

      const rHead = makeMesh(`igniting_arrow_head_${rIdx}`, arrowTipGeo, matIron);
      rHead.position.set(0, ignitingShaftLen * 0.5 + 0.022 * S, 0);
      restGrp.add(rHead);

      if (hasFlameCrown) {
        const rFlame = makeMesh(`igniting_arrow_flame_${rIdx}`, tipFlameGeo, matFlame, false);
        rFlame.position.set(0, ignitingShaftLen * 0.42, 0);
        restGrp.add(rFlame);
      }

      for (let fi = 0; fi < 3; fi++) {
        const rFletch = makeMesh(`igniting_arrow_fletch_${rIdx}_${fi + 1}`, fletchGeo, matCloth);
        rFletch.position.set(0, -ignitingShaftLen * 0.5 + 0.11 * S, 0);
        rFletch.rotation.y = (fi * Math.PI * 2) / 3;
        restGrp.add(rFletch);
      }
    }

    fletchGeo.dispose();
    shaftGeo.dispose();
    wrapGeo.dispose();
    ignitingShaftGeo.dispose();
    arrowTipGeo.dispose();
    tipFlameGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.bowlTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'projectile']
  });
  addSocket('quiver_slot', animGroup, [L.quiverX, L.quiverTopY, L.quiverZ], [0, 0, 0], {
    accepts: ['ammo_quiver', 'projectile', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bowlRimY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standGroup, {
    name: 'col_brazier_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bowlGroup, {
    name: 'col_brazier_bowl',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (quiverGroup) {
    addAutoCollider(quiverGroup, {
      name: 'col_arrow_quiver',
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