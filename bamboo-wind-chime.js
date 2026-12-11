// Asset: bamboo_wind_chime | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Freestanding Zen bamboo wind chime on curved bamboo stand & river-stone plinth
// Rig: static_diorama with nested sway pivots (chime_cluster_pivot -> clapper_pivot -> wind_sail_pivot)

export const meta = {
  id: 'bamboo_wind_chime',
  name: 'Bamboo Wind Chime',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ambient_sound_prop', 'sway_kinetic', 'customizable_colorway'],
  sceneTags: ['bamboo', 'wind_chime', 'zen', 'garden', 'cozy', 'outdoor', 'artisan', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat river-stone plinth deck beside the bamboo post for incense bowls or small garden props',
    slot_1: 'Center of the bamboo chime cluster for wind-breeze or musical note VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_teak', 'jade_grove']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    tubeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasLanternCharm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Bamboo Chime',
      values: { colorway: 'natural_bamboo', accentColor: '', scale: 1.0, tubeCount: 6, hasLanternCharm: true, breezeAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Compact Teak Chime',
      values: { colorway: 'smoked_teak', accentColor: '', scale: 0.75, tubeCount: 4, hasLanternCharm: false, breezeAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Jade Octave Chime',
      values: { colorway: 'jade_grove', accentColor: '', scale: 1.3, tubeCount: 8, hasLanternCharm: true, breezeAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Twilight Firefly Chime',
      values: { colorway: 'smoked_teak', accentColor: '#FF9E2C', scale: 1.05, tubeCount: 6, hasLanternCharm: true, breezeAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Breezy Pentatonic Chime',
      values: { colorway: 'jade_grove', accentColor: '#00E5FF', scale: 1.15, tubeCount: 5, hasLanternCharm: false, breezeAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_garden_lantern',
    'woven_picnic_basket',
    'stone_zen_basin',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_teak', 'jade_grove'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const tubeCount = clampInt(options.tubeCount, 4, 8, 6);
  const hasLanternCharm = options.hasLanternCharm !== undefined ? Boolean(options.hasLanternCharm) : true;
  const breezeAmount = clamp(options.breezeAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, tubeCount, hasLanternCharm, breezeAmount, nightMode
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
    natural_bamboo: {
      bamboo: '#C9A461',
      bambooDark: '#8F6B35',
      sailWood: '#A87842',
      stone: '#7A828E',
      moss: '#4F8F46',
      twine: '#D8C29D',
      brass: '#D4A24C',
      bead: '#3B8C5A',
      glow: '#FF9E2C'
    },
    smoked_teak: {
      bamboo: '#8C5B34',
      bambooDark: '#59371E',
      sailWood: '#734525',
      stone: '#626973',
      moss: '#3E703B',
      twine: '#C2A882',
      brass: '#CFA049',
      bead: '#C93B4B',
      glow: '#FFB347'
    },
    jade_grove: {
      bamboo: '#84A85B',
      bambooDark: '#4D6B36',
      sailWood: '#6E8F49',
      stone: '#737D87',
      moss: '#3D8247',
      twine: '#DFCFAF',
      brass: '#D9AE54',
      bead: '#2F6FD6',
      glow: '#6EE7B7'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseSlabW = 0.50 * S;
  const baseSlabH = 0.068 * S;
  const baseSlabD = 0.46 * S;
  const postX = -0.22 * S;
  const postZ = -0.14 * S;
  const standTopY = 1.54 * S;
  const hookY = 1.46 * S;
  const chimePivotY = 1.41 * S;
  const crownDrop = 0.14 * S;
  const rCrown = 0.118 * S;
  const crownH = 0.072 * S;
  const rRing = 0.086 * S;
  const rTube = 0.0175 * S;
  const rClapper = 0.042 * S;
  const rBead = 0.018 * S;
  const rLantern = 0.046 * S;
  const clapperPivotY = -crownDrop - 0.025 * S;
  const clapperDrop = 0.27 * S;
  const sailPivotY = -clapperDrop - 0.02 * S;
  const sailDrop = 0.21 * S;
  const sailW = 0.115 * S;
  const sailH = 0.21 * S;
  const sailThick = 0.016 * S;
  const charmHookX = postX - 0.14 * S;
  const charmHookY = 1.18 * S;
  const charmHookZ = postZ + 0.05 * S;

  const L = strictLayout({
    S, baseSlabW, baseSlabH, baseSlabD, postX, postZ, standTopY, hookY,
    chimePivotY, crownDrop, rCrown, crownH, rRing, rTube, rClapper, rBead, rLantern,
    clapperPivotY, clapperDrop, sailPivotY, sailDrop, sailW, sailH, sailThick,
    charmHookX, charmHookY, charmHookZ, tubeCount, hasLanternCharm
  });

  const matBamboo = makeMat('mat_bamboo_primary', 'wood_natural', {
    color: pal.bamboo, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBambooDark = makeMat('mat_bamboo_dark', 'secondary_trim', {
    color: pal.bambooDark, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matSailWood = makeMat('mat_sail_wood', 'wood_natural', {
    color: pal.sailWood, roughness: 0.64, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matMoss = makeMat('mat_moss_accent', 'primary_surface', {
    color: pal.moss, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'bark'
  });
  const matTwine = makeMat('mat_twine_cord', 'cloth_accent', {
    color: pal.twine, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBead = makeMat('mat_bead_glaze', 'primary_surface', {
    color: pal.bead, roughness: 0.14, metalness: 0.12
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.34, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSailDecal = makeCanvasDecal('mat_sail_motif_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.30, 0.2, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.44, w * 0.07, h * 0.14, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.58, h * 0.36, w * 0.055, h * 0.11, 0.55, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ZEN', w * 0.5, h * 0.84, w * 0.68);
  }, {
    width: 256, height: 256, roughness: 0.36, metalness: 0.15,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bamboo_primary) matByName.mat_bamboo_primary.color.set(p.bamboo);
    if (matByName.mat_bamboo_dark) matByName.mat_bamboo_dark.color.set(p.bambooDark);
    if (matByName.mat_sail_wood) matByName.mat_sail_wood.color.set(p.sailWood);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_moss_accent) matByName.mat_moss_accent.color.set(p.moss);
    if (matByName.mat_twine_cord) matByName.mat_twine_cord.color.set(p.twine);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_bead_glaze) matByName.mat_bead_glaze.color.set(p.bead);
    if (matByName.mat_lantern_glow) {
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
    if (matByName.mat_sail_motif_decal) {
      setDayEmissive(matByName.mat_sail_motif_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sail_motif_decal, gHex, 0.35);
    }
  });

  // 1. River-Stone Plinth & Organic Garden Accents
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseSlabW, L.baseSlabH, L.baseSlabD, 0.022 * S, 2, roleProfile.smoothness, 0.93));
  const slabMesh = markNamedPart(makeMesh('zen_stone_plinth', slabGeo, matStone));
  slabMesh.position.set(-0.04 * S, L.baseSlabH * 0.5, -0.02 * S);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.092 * S, 0.026 * S], [0.072 * S, 0.048 * S],
    [0.056 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('post_stone_collar', collarGeo, matStone));
  collarMesh.position.set(L.postX, L.baseSlabH - 0.012 * S, L.postZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const pebbleSpecs = [
    [0.09 * S, 0.07 * S, 0.042 * S, 1.25, 0.52, 0.95, 11],
    [0.14 * S, -0.05 * S, 0.032 * S, 1.15, 0.58, 0.88, 23],
    [-0.08 * S, 0.12 * S, 0.036 * S, 1.30, 0.48, 0.92, 37]
  ];
  for (const [idx, [px, pz, pr, sx, sy, sz, pSeed]] of pebbleSpecs.entries()) {
    const pGeo = makeSmoothBlob(pr, { wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed });
    const pebble = makeMesh(`river_pebble_${idx + 1}`, pGeo, matStone);
    pebble.position.set(px, L.baseSlabH + pr * sy * 0.55 - 0.008 * S, pz);
    pebble.rotation.y = (rand() - 0.5) * 1.4;
    animGroup.add(pebble);
    pGeo.dispose();
  }

  const mossGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.05, seed: 51 });
  const mossPatch = makeMesh('plinth_moss_cushion', mossGeo, matMoss);
  mossPatch.position.set(L.postX + 0.085 * S, L.baseSlabH + 0.008 * S, L.postZ + 0.075 * S);
  animGroup.add(mossPatch);
  mossGeo.dispose();

  // 2. Curved Bamboo Stand Pole, Nodes, Brace & Hooks
  const polePts = [
    [L.postX, L.baseSlabH - 0.015 * S, L.postZ],
    [L.postX, 0.52 * S, L.postZ],
    [L.postX + 0.01 * S, 1.04 * S, L.postZ + 0.008 * S],
    [L.postX + 0.05 * S, 1.38 * S, L.postZ + 0.035 * S],
    [L.postX * 0.42, L.standTopY, L.postZ * 0.42],
    [0, L.hookY + 0.016 * S, 0],
    [0.055 * S, L.hookY + 0.038 * S, 0.035 * S]
  ];
  const poleRadii = [0.032 * S, 0.029 * S, 0.027 * S, 0.025 * S, 0.022 * S, 0.018 * S, 0.012 * S];
  const poleGeo = makeTaperedTube(polePts, poleRadii, 28, 12, { capEnds: true });
  const poleMesh = markNamedPart(makeMesh('bamboo_stand_pole', poleGeo, matBamboo));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const brassClampGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.041 * S, 0.018 * S], [0.041 * S, 0.052 * S], [0.038 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const brassClamp = makeMesh('post_brass_collar', brassClampGeo, matBrass);
  brassClamp.position.set(L.postX, L.baseSlabH + 0.042 * S, L.postZ);
  animGroup.add(brassClamp);
  brassClampGeo.dispose();

  const nodeRingGeo = makeLatheProfile([
    [0, -0.012 * S], [0.032 * S, -0.012 * S], [0.0365 * S, 0], [0.032 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  for (const [nIdx, ny] of [0.34 * S, 0.66 * S, 0.98 * S, 1.26 * S].entries()) {
    const nRing = makeMesh(`stand_bamboo_node_${nIdx + 1}`, nodeRingGeo, matBambooDark);
    const shiftFrac = ny > 1.0 * S ? (ny - 1.0 * S) / (0.4 * S) : 0;
    nRing.position.set(L.postX + 0.022 * S * shiftFrac, ny, L.postZ + 0.016 * S * shiftFrac);
    animGroup.add(nRing);
  }
  nodeRingGeo.dispose();

  const braceA = [L.postX + 0.008 * S, 1.12 * S, L.postZ + 0.006 * S];
  const braceB = [L.postX * 0.45, 1.49 * S, L.postZ * 0.45];
  makeStrutBetween('stand_diagonal_brace', braceA, braceB, [0.014 * S, 0.013 * S], matBambooDark, {
    embed: 0.018 * S, radialSeg: 10, parent: animGroup
  });

  const lashGeo = new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, 14);
  for (const [lIdx, lPos, lRot] of [
    [1, braceA, [Math.PI * 0.5, 0, 0.15]],
    [2, braceB, [0.42, 0.35, 0.65]]
  ]) {
    const lash = makeMesh(`stand_twine_lashing_${lIdx}`, lashGeo, matTwine);
    lash.position.set(lPos[0], lPos[1], lPos[2]);
    lash.rotation.set(lRot[0], lRot[1], lRot[2]);
    animGroup.add(lash);
  }
  lashGeo.dispose();

  const mainHookPts = [
    [0, L.hookY + 0.024 * S, 0],
    [0, L.hookY - 0.024 * S, 0],
    [0, L.chimePivotY - 0.012 * S, 0.014 * S],
    [0, L.chimePivotY + 0.004 * S, 0.022 * S]
  ];
  const mainHookGeo = makeTaperedTube(mainHookPts, 0.0065 * S, 14, 8, { capEnds: true });
  const mainHook = markNamedPart(makeMesh('brass_suspension_hook', mainHookGeo, matBrass));
  animGroup.add(mainHook);
  mainHookGeo.dispose();

  // 3. Suspended Wind Chime Cluster (chime_cluster_pivot -> clapper_pivot -> wind_sail_pivot)
  const chimePivot = markNamedPart(mountPivotAtLocal('chime_cluster_pivot', animGroup, [0, L.chimePivotY, 0], {
    role: 'chime_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] },
    idleMotion: { swayAmpDeg: 7, swayHz: 0.55 }
  }));
  const chimeSwayOffset = makeOffsetGroup(chimePivot, 'chime_sway_offset', {
    rot: [breezeAmount * 0.13, 0, breezeAmount * 0.16]
  });

  const topRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 14);
  const topRing = makeMesh('chime_top_ring', topRingGeo, matBrass);
  topRing.position.set(0, -0.012 * S, 0);
  chimeSwayOffset.add(topRing);
  topRingGeo.dispose();

  makeStrutBetween('chime_main_cord', [0, -0.024 * S, 0], [0, -L.crownDrop + 0.015 * S, 0], 0.0042 * S, matTwine, {
    embed: 0.014 * S, radialSeg: 8, parent: chimeSwayOffset
  });

  const beadGeo = makeLatheProfile([
    [0, -L.rBead], [L.rBead * 0.82, -L.rBead * 0.65], [L.rBead, 0],
    [L.rBead * 0.82, L.rBead * 0.65], [0, L.rBead]
  ], 12);
  const crownBead = makeMesh('chime_crown_bead', beadGeo, matBead);
  crownBead.position.set(0, -L.crownDrop + L.crownH * 0.68, 0);
  chimeSwayOffset.add(crownBead);

  const crownGeo = makeLatheProfile([
    [0, 0], [L.rCrown * 0.94, 0], [L.rCrown, 0.012 * S], [L.rCrown * 0.92, 0.036 * S],
    [L.rCrown * 0.64, 0.058 * S], [L.rCrown * 0.28, L.crownH], [0, L.crownH]
  ], 20);
  const crownMesh = markNamedPart(makeMesh('chime_bamboo_crown', crownGeo, matBambooDark));
  crownMesh.position.set(0, -L.crownDrop - 0.015 * S, 0);
  chimeSwayOffset.add(crownMesh);
  crownGeo.dispose();

  const crownDiscGeo = makeLatheProfile([
    [0, 0], [L.rCrown * 0.84, 0], [L.rCrown * 0.86, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const crownDisc = makeMesh('chime_suspension_disc', crownDiscGeo, matBamboo);
  crownDisc.position.set(0, -L.crownDrop - 0.026 * S, 0);
  chimeSwayOffset.add(crownDisc);
  crownDiscGeo.dispose();

  const eyeletGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const tubeNodeGeo = makeLatheProfile([
    [0, -0.007 * S], [L.rTube * 1.06, -0.007 * S], [L.rTube * 1.15, 0],
    [L.rTube * 1.06, 0.007 * S], [0, 0.007 * S]
  ], 12);

  for (let i = 0; i < L.tubeCount; i++) {
    const ang = (i / L.tubeCount) * Math.PI * 2 + 0.32;
    const tx = Math.cos(ang) * L.rRing;
    const tz = Math.sin(ang) * L.rRing;
    const frac = L.tubeCount > 1 ? i / (L.tubeCount - 1) : 0.5;
    const tubeLen = (0.24 + frac * 0.16) * S;
    const cordLen = (0.048 + (i % 2) * 0.010) * S;
    const tubeTopY = -L.crownDrop - 0.024 * S - cordLen;
    const tiltX = (rand() - 0.5) * 0.04;
    const tiltZ = (rand() - 0.5) * 0.04;

    const eyelet = makeMesh(`chime_eyelet_${i + 1}`, eyeletGeo, matBrass);
    eyelet.position.set(tx, -L.crownDrop - 0.025 * S, tz);
    chimeSwayOffset.add(eyelet);

    makeStrutBetween(`chime_tube_cord_${i + 1}`, [tx, -L.crownDrop - 0.024 * S, tz], [tx, tubeTopY - 0.006 * S, tz], 0.0028 * S, matTwine, {
      embed: 0.012 * S, radialSeg: 6, parent: chimeSwayOffset
    });

    const tubeGeo = makeLatheProfile([
      [0, -tubeLen],
      [L.rTube * 0.88, -tubeLen],
      [L.rTube, -tubeLen + 0.018 * S],
      [L.rTube * 0.98, -tubeLen * 0.52],
      [L.rTube * 1.04, -tubeLen * 0.48],
      [L.rTube * 0.98, -tubeLen * 0.44],
      [L.rTube, -0.012 * S],
      [L.rTube * 0.86, 0],
      [0, 0]
    ], 12);
    const tubeMesh = makeMesh(`bamboo_chime_tube_${i + 1}`, tubeGeo, i % 2 === 0 ? matBamboo : matSailWood);
    tubeMesh.position.set(tx, tubeTopY, tz);
    tubeMesh.rotation.set(tiltX, ang, tiltZ);
    chimeSwayOffset.add(tubeMesh);
    tubeGeo.dispose();

    const tNode = makeMesh(`chime_tube_node_${i + 1}`, tubeNodeGeo, matBambooDark);
    tNode.position.set(tx, tubeTopY - tubeLen * 0.48, tz);
    tNode.rotation.set(tiltX, ang, tiltZ);
    chimeSwayOffset.add(tNode);
  }
  eyeletGeo.dispose();
  tubeNodeGeo.dispose();

  // 4. Central Clapper / Striker Pendulum
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', chimeSwayOffset, [0, L.clapperPivotY, 0], {
    role: 'clapper_pendulum',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-28, 28] },
    idleMotion: { swayAmpDeg: 11, swayHz: 0.72 }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_offset', {
    rot: [breezeAmount * 0.11, 0, breezeAmount * 0.14]
  });

  makeStrutBetween('clapper_cord', [0, 0.008 * S, 0], [0, -L.clapperDrop, 0], 0.0035 * S, matTwine, {
    embed: 0.014 * S, radialSeg: 6, parent: clapperOffset
  });

  const clapperBead = makeMesh('clapper_accent_bead', beadGeo, matBead);
  clapperBead.position.set(0, -L.clapperDrop + 0.032 * S, 0);
  clapperOffset.add(clapperBead);

  const clapperGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rClapper * 0.85, -0.012 * S], [L.rClapper, 0],
    [L.rClapper * 0.85, 0.012 * S], [0, 0.014 * S]
  ], 16);
  const clapperDisc = markNamedPart(makeMesh('wooden_striker_disc', clapperGeo, matBambooDark));
  clapperDisc.position.set(0, -L.clapperDrop, 0);
  clapperOffset.add(clapperDisc);
  clapperGeo.dispose();

  // 5. Wind-Catcher Sail Paddle & Dual-Sided Zen Crest Decals
  const sailPivot = markNamedPart(mountPivotAtLocal('wind_sail_pivot', clapperOffset, [0, L.sailPivotY, 0], {
    role: 'wind_sail',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-32, 32], y: [-45, 45], z: [-32, 32] },
    idleMotion: { swayAmpDeg: 15, swayHz: 0.88 }
  }));
  const sailOffset = makeOffsetGroup(sailPivot, 'sail_offset', {
    rot: [breezeAmount * 0.15, breezeAmount * 0.24, breezeAmount * 0.17]
  });

  makeStrutBetween('wind_sail_cord', [0, 0.012 * S, 0], [0, -L.sailDrop + L.sailH * 0.45, 0], 0.0032 * S, matTwine, {
    embed: 0.014 * S, radialSeg: 6, parent: sailOffset
  });

  const sailPts = [
    [0, L.sailH * 0.5],
    [L.sailW * 0.42, L.sailH * 0.28],
    [L.sailW * 0.50, -L.sailH * 0.10],
    [L.sailW * 0.34, -L.sailH * 0.44],
    [0, -L.sailH * 0.52],
    [-L.sailW * 0.34, -L.sailH * 0.44],
    [-L.sailW * 0.50, -L.sailH * 0.10],
    [-L.sailW * 0.42, L.sailH * 0.28]
  ];
  const sailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sailPts, L.sailThick, 0.004 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const sailMesh = markNamedPart(makeMesh('wind_catcher_sail', sailGeo, matSailWood));
  sailMesh.position.set(0, -L.sailDrop, 0);
  sailOffset.add(sailMesh);
  sailGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.011 * S, 0.0036 * S, 8, 12);
  const sailGrommet = makeMesh('sail_brass_grommet', grommetGeo, matBrass);
  sailGrommet.position.set(0, -L.sailDrop + L.sailH * 0.46, 0);
  sailOffset.add(sailGrommet);
  grommetGeo.dispose();

  const sailTasselBead = makeMesh('sail_tassel_bead', beadGeo, matBead);
  sailTasselBead.position.set(0, -L.sailDrop - L.sailH * 0.55, 0);
  sailOffset.add(sailTasselBead);
  beadGeo.dispose();

  mountSurfaceDecal('wind_sail_crest_front', sailMesh, matSailDecal, [L.sailW * 0.72, L.sailH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: sailOffset
  });
  mountSurfaceDecal('wind_sail_crest_back', sailMesh, matSailDecal, [L.sailW * 0.72, L.sailH * 0.68], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: sailOffset
  });

  // 6. Optional Hanging Firefly Lantern Charm (Asymmetric Focal Accent + Localized Night Glow)
  if (L.hasLanternCharm) {
    const twigPts = [
      [L.postX + 0.006 * S, 1.06 * S, L.postZ + 0.005 * S],
      [L.postX - 0.065 * S, 1.15 * S, L.postZ + 0.025 * S],
      [L.charmHookX, L.charmHookY + 0.014 * S, L.charmHookZ]
    ];
    const twigGeo = makeTaperedTube(twigPts, [0.012 * S, 0.0095 * S, 0.0075 * S], 12, 8, { capEnds: true });
    const twigMesh = makeMesh('lantern_side_twig', twigGeo, matBambooDark);
    animGroup.add(twigMesh);
    twigGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_charm_pivot', animGroup, [L.charmHookX, L.charmHookY, L.charmHookZ], {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 6, swayHz: 0.62 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', {
      rot: [breezeAmount * 0.09, 0, breezeAmount * 0.11]
    });

    makeStrutBetween('lantern_cord', [0, 0.012 * S, 0], [0, -0.068 * S, 0], 0.0028 * S, matTwine, {
      embed: 0.012 * S, radialSeg: 6, parent: lanternOffset
    });

    const lCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.10, 0.016 * S], [L.rLantern * 0.42, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const lCap = makeMesh('lantern_top_cap', lCapGeo, matBambooDark);
    lCap.position.set(0, -0.092 * S, 0);
    lanternOffset.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.92, 0], [L.rLantern * 1.04, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const lBase = makeMesh('lantern_bottom_cap', lBaseGeo, matBambooDark);
    lBase.position.set(0, -0.215 * S, 0);
    lanternOffset.add(lBase);
    lBaseGeo.dispose();

    const lCoreGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.86, 0], [L.rLantern, 0.035 * S], [L.rLantern * 0.96, 0.062 * S],
      [L.rLantern, 0.088 * S], [L.rLantern * 0.86, 0.116 * S], [0, 0.116 * S]
    ], 14);
    const lCore = markNamedPart(makeMesh('lantern_firefly_core', lCoreGeo, matLanternGlow, false));
    lCore.position.set(0, -0.204 * S, 0);
    lanternOffset.add(lCore);
    lCoreGeo.dispose();

    for (let r = 0; r < 4; r++) {
      const rAng = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rx = Math.cos(rAng) * (L.rLantern * 1.03);
      const rz = Math.sin(rAng) * (L.rLantern * 1.03);
      makeStrutBetween(`lantern_rib_${r + 1}`, [rx, -0.090 * S, rz], [rx, -0.206 * S, rz], 0.0038 * S, matBrass, {
        embed: 0.010 * S, radialSeg: 6, parent: lanternOffset
      });
    }

    const lTasselGeo = makeLatheProfile([
      [0, -0.048 * S], [0.012 * S, -0.044 * S], [0.007 * S, -0.012 * S], [0, 0]
    ], 10);
    const lTassel = makeMesh('lantern_tassel', lTasselGeo, matTwine);
    lTassel.position.set(0, -0.212 * S, 0);
    lanternOffset.add(lTassel);
    lTasselGeo.dispose();
  }

  // 7. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0.09 * S, L.baseSlabH, 0.07 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', chimeSwayOffset, [0, -L.crownDrop - 0.18 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bamboo_wind_chime',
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