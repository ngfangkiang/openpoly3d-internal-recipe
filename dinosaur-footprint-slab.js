// Asset: dinosaur_footprint_slab | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Sculpted prehistoric sedimentary rock slab with carved three-toed theropod footprint, embedded fossils, and optional paleontology field survey kit.

export const meta = {
  id: 'dinosaur_footprint_slab',
  name: 'Dinosaur Footprint Slab',
  pack: 'ground_scatter',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'environmental_storytelling', 'customizable_colorway', 'night_accent'],
  sceneTags: ['dinosaur', 'fossil', 'footprint', 'slab', 'rock', 'prehistoric', 'paleontology', 'scatter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    tile_center: 'Center of the carved footprint depression for status markers, amber pickups, or scan VFX',
    front_entry: 'Front ground approach point in front of the slab for placing field tools or inspection markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'red_canyon',
      options: ['red_canyon', 'limestone_quarry', 'volcanic_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    footprintDepth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.65,
      max: 1.35,
      step: 0.05
    },
    hasFieldSurveyKit: {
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
      label: 'Red Canyon Ichnite',
      values: { colorway: 'red_canyon', accentColor: '', slabWidth: 1.15, footprintDepth: 1.0, hasFieldSurveyKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Quarry Fossil',
      values: { colorway: 'limestone_quarry', accentColor: '', slabWidth: 0.85, footprintDepth: 0.75, hasFieldSurveyKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Canyon Dig Slab',
      values: { colorway: 'red_canyon', accentColor: '', slabWidth: 1.50, footprintDepth: 1.30, hasFieldSurveyKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Basalt Amber Glow',
      values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', slabWidth: 1.20, footprintDepth: 1.15, hasFieldSurveyKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Limestone Slab',
      values: { colorway: 'limestone_quarry', accentColor: '#00E5FF', slabWidth: 1.35, footprintDepth: 0.90, hasFieldSurveyKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ammonite_fossil_boulder',
    'paleontology_dig_crate',
    'prehistoric_fern_cluster',
    'triceratops_skull_outcrop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeImplicitBlob,
    makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeFoliageAlphaTexture, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['red_canyon', 'limestone_quarry', 'volcanic_basalt'], 'red_canyon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabWidth = clamp(options.slabWidth, 0.85, 1.50, 1.15);
  const footprintDepth = clamp(options.footprintDepth, 0.65, 1.35, 1.0);
  const hasFieldSurveyKit = options.hasFieldSurveyKit !== undefined ? Boolean(options.hasFieldSurveyKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slabWidth, footprintDepth, hasFieldSurveyKit, nightMode, scale: S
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
    red_canyon: {
      stone: '#C47D52',
      strata: '#8E5334',
      recess: '#6E3B22',
      fossil: '#EADCC2',
      wood: '#8A5A32',
      rope: '#D7C099',
      brass: '#D4A24C',
      steel: '#A6B2BE',
      foliage: '#4E9442',
      glow: '#FF9E2C'
    },
    limestone_quarry: {
      stone: '#C8C1B0',
      strata: '#948D7E',
      recess: '#6B6559',
      fossil: '#F2EBD9',
      wood: '#7C5330',
      rope: '#C9B590',
      brass: '#CCA04B',
      steel: '#AEB8C2',
      foliage: '#5B9E48',
      glow: '#00E5FF'
    },
    volcanic_basalt: {
      stone: '#525864',
      strata: '#363B44',
      recess: '#262A32',
      fossil: '#DDD4C3',
      wood: '#684428',
      rope: '#C2AE8C',
      brass: '#D8A248',
      steel: '#9EAAB6',
      foliage: '#448252',
      glow: '#FF7A24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.red_canyon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const slabW = slabWidth * S;
  const slabD = slabWidth * 0.88 * S;
  const strataH = 0.105 * S;
  const slabH = 0.215 * S;
  const topSurfaceY = strataH + slabH * 0.84;
  const carveDrop = 0.044 * footprintDepth * S;

  const L = strictLayout({
    S,
    slabW,
    slabD,
    strataH,
    slabH,
    topSurfaceY,
    carveDrop,
    hasFieldSurveyKit
  });

  const matStone = makeMat('mat_slab_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStrata = makeMat('mat_slab_strata', 'stone_mineral', {
    color: pal.strata,
    roughness: 0.91,
    metalness: 0.02,
    microKind: 'stone',
    aoBottom: 0.52,
    weathering: roleProfile.weatheringPreset
  });
  const matRecess = makeMat('mat_footprint_recess', 'stone_mineral', {
    color: pal.recess,
    roughness: 0.62,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matFossil = makeMat('mat_fossil_bone', 'secondary_trim', {
    color: pal.fossil,
    roughness: 0.46,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matWood = makeMat('mat_survey_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matRope = makeMat('mat_survey_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_survey_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_survey_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_amber_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const fernTex = makeFoliageAlphaTexture('fern_frond', {
    size: 256,
    seed: 19,
    baseColor: '#2E6A34',
    tipColor: '#76BA52'
  });
  const matFoliage = makeMat('mat_slab_fern', 'primary_surface', {
    color: pal.foliage,
    map: fernTex,
    alphaTest: 0.35,
    roughness: 0.78,
    metalness: 0.02,
    aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.red_canyon;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slab_stone) matByName.mat_slab_stone.color.set(p.stone);
    if (matByName.mat_slab_strata) matByName.mat_slab_strata.color.set(p.strata);
    if (matByName.mat_footprint_recess) matByName.mat_footprint_recess.color.set(p.recess);
    if (matByName.mat_fossil_bone) matByName.mat_fossil_bone.color.set(p.fossil);
    if (matByName.mat_survey_wood) matByName.mat_survey_wood.color.set(p.wood);
    if (matByName.mat_survey_rope) matByName.mat_survey_rope.color.set(p.rope);
    if (matByName.mat_survey_brass) matByName.mat_survey_brass.color.set(p.brass);
    if (matByName.mat_survey_steel) matByName.mat_survey_steel.color.set(p.steel);
    if (matByName.mat_slab_fern) matByName.mat_slab_fern.color.set(p.foliage);
    if (matByName.mat_amber_glow) {
      matByName.mat_amber_glow.color.set(gHex);
      setDayEmissive(matByName.mat_amber_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_amber_glow, gHex, 1.45);
    }
  });

  // 1. Primary Lower Sedimentary Base Strata (grounded flush at y = 0)
  const hw = L.slabW * 0.56;
  const hd = L.slabD * 0.56;
  const strataPts = [
    [-hw * 0.92, -hd * 0.78],
    [-hw * 0.32, -hd * 1.02],
    [hw * 0.48, -hd * 0.96],
    [hw * 1.02, -hd * 0.42],
    [hw * 0.96, hd * 0.46],
    [hw * 0.42, hd * 0.98],
    [-hw * 0.38, hd * 1.00],
    [-hw * 0.98, hd * 0.52],
    [-hw * 1.04, -hd * 0.18]
  ];
  const strataGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strataPts, L.strataH, 0.024 * S, {
    axis: 'y',
    cornerRadius: 0.07 * S,
    bevelSegments: 2
  }));
  const strataMesh = markNamedPart(makeMesh('slab_strata_lower', strataGeo, matStrata));
  strataMesh.position.set(0, L.strataH * 0.5, 0);
  animGroup.add(strataMesh);
  strataGeo.dispose();

  // 2. Main Sculpted Fossil Slab with Deeply Carved Three-Toed Theropod Footprint
  const sRx = L.slabW * 0.48;
  const sRy = L.slabH * 0.56;
  const sRz = L.slabD * 0.48;
  const carveY = sRy * 0.88 - L.carveDrop * 0.35;
  const fpScale = Math.min(L.slabW, L.slabD) * 0.42;
  const rToe = 0.072 * S * (0.85 + 0.15 * footprintDepth);

  const slabGeo = makeImplicitBlob([
    // Chunky organic rock slab lobes
    { op: 'add', pos: [0, 0, 0], rx: sRx, ry: sRy, rz: sRz },
    { op: 'add', pos: [-sRx * 0.38, -sRy * 0.08, sRz * 0.24], rx: sRx * 0.56, ry: sRy * 0.88, rz: sRz * 0.58 },
    { op: 'add', pos: [sRx * 0.42, -sRy * 0.05, -sRz * 0.22], rx: sRx * 0.54, ry: sRy * 0.92, rz: sRz * 0.56 },
    { op: 'add', pos: [-sRx * 0.26, -sRy * 0.10, -sRz * 0.38], rx: sRx * 0.50, ry: sRy * 0.86, rz: sRz * 0.48 },
    { op: 'add', pos: [sRx * 0.30, -sRy * 0.10, sRz * 0.34], rx: sRx * 0.48, ry: sRy * 0.84, rz: sRz * 0.48 },
    // Subtle raised displaced mud-rim lobes flanking the footprint
    { op: 'add', pos: [-fpScale * 0.58, sRy * 0.52, fpScale * 0.10], rx: fpScale * 0.28, ry: sRy * 0.36, rz: fpScale * 0.46 },
    { op: 'add', pos: [fpScale * 0.58, sRy * 0.52, fpScale * 0.10], rx: fpScale * 0.28, ry: sRy * 0.36, rz: fpScale * 0.46 },
    { op: 'add', pos: [0, sRy * 0.50, -fpScale * 0.68], rx: fpScale * 0.38, ry: sRy * 0.34, rz: fpScale * 0.24 },
    // Carved Heel / Metatarsal Pad (sub)
    { op: 'sub', pos: [0, carveY, -fpScale * 0.26], rx: rToe * 1.42, ry: L.carveDrop * 1.45, rz: rToe * 1.55 },
    // Carved Central Toe (Digit III) + Claw Tip (sub)
    { op: 'sub', a: [0, carveY, -fpScale * 0.10], b: [0, carveY + 0.006 * S, fpScale * 0.56], r: [rToe * 0.98, rToe * 0.68] },
    { op: 'sub', a: [0, carveY + 0.008 * S, fpScale * 0.54], b: [0, carveY + 0.014 * S, fpScale * 0.74], r: [rToe * 0.52, rToe * 0.22] },
    // Carved Left Toe (Digit II, +X) + Claw Tip (sub)
    { op: 'sub', a: [fpScale * 0.08, carveY, -fpScale * 0.12], b: [fpScale * 0.46, carveY + 0.006 * S, fpScale * 0.34], r: [rToe * 0.88, rToe * 0.58] },
    { op: 'sub', a: [fpScale * 0.45, carveY + 0.008 * S, fpScale * 0.33], b: [fpScale * 0.58, carveY + 0.014 * S, fpScale * 0.48], r: [rToe * 0.46, rToe * 0.20] },
    // Carved Right Toe (Digit IV, -X) + Claw Tip (sub)
    { op: 'sub', a: [-fpScale * 0.08, carveY, -fpScale * 0.12], b: [-fpScale * 0.46, carveY + 0.006 * S, fpScale * 0.34], r: [rToe * 0.88, rToe * 0.58] },
    { op: 'sub', a: [-fpScale * 0.45, carveY + 0.008 * S, fpScale * 0.33], b: [-fpScale * 0.58, carveY + 0.014 * S, fpScale * 0.48], r: [rToe * 0.46, rToe * 0.20] },
    // Subtle Hallux / Dewclaw Spur (sub)
    { op: 'sub', a: [-fpScale * 0.06, carveY + 0.008 * S, -fpScale * 0.34], b: [-fpScale * 0.22, carveY + 0.012 * S, -fpScale * 0.50], r: [rToe * 0.44, rToe * 0.20] }
  ], {
    resolution: lodSeg(26, 18),
    blend: 0.036 * S,
    noiseAmp: 0.012 * S,
    noiseFreq: 4.5,
    creaseAO: 0.46,
    seed: 42
  });
  const slabMesh = markNamedPart(makeMesh('slab_main_body', slabGeo, matStone));
  const slabCenterY = L.strataH + sRy * 0.72;
  slabMesh.position.set(0, slabCenterY, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // 3. Recessed Mineral Sediment & Subtle Glowing Amber/Mineral Pads inside the Carved Track
  const padY = slabCenterY + carveY - L.carveDrop * 0.45;
  const heelPadGeo = makeSmoothBlob(rToe * 0.92, { wSeg: 10, hSeg: 6, amp: 0.05, scaleX: 1.12, scaleY: 0.22, scaleZ: 1.24, seed: 11 });
  const heelPad = markNamedPart(makeMesh('footprint_heel_sediment', heelPadGeo, matRecess));
  heelPad.position.set(0, padY, -fpScale * 0.24);
  animGroup.add(heelPad);
  heelPadGeo.dispose();

  const toeConfigs = [
    ['center', 0, fpScale * 0.26, 0, 1.0, 2.25],
    ['left', fpScale * 0.28, fpScale * 0.13, -0.58, 0.88, 1.85],
    ['right', -fpScale * 0.28, fpScale * 0.13, 0.58, 0.88, 1.85]
  ];
  for (const [tName, tx, tz, tRotY, tSx, tSz] of toeConfigs) {
    const tGeo = makeSmoothBlob(rToe * 0.62, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: tSx, scaleY: 0.20, scaleZ: tSz, seed: 17 });
    const tMesh = makeMesh(`footprint_toe_sediment_${tName}`, tGeo, matRecess);
    tMesh.position.set(tx, padY + 0.004 * S, tz);
    tMesh.rotation.y = tRotY;
    animGroup.add(tMesh);
    tGeo.dispose();
  }

  // Localized mineral/amber resin droplet nestled in the deepest heel & center-toe pocket (<= 10% emissive accent)
  const amberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.35, seed: 23 })));
  const amberPool = markNamedPart(makeMesh('footprint_amber_vein', amberGeo, matGlow, false));
  amberPool.position.set(0, padY + 0.010 * S, -fpScale * 0.20);
  animGroup.add(amberPool);
  amberGeo.dispose();

  // 4. Stratified Side & Rear Rock Ledges (back-3/4 silhouette & geological depth)
  const ledgeSpecs = [
    ['strata_ledge_rear', 0.04 * L.slabW, L.strataH * 0.88, -L.slabD * 0.44, 0.42 * L.slabW, 0.095 * S, 0.22 * L.slabD, 0.12],
    ['strata_ledge_left', L.slabW * 0.44, L.strataH * 0.92, -L.slabD * 0.08, 0.24 * L.slabW, 0.115 * S, 0.34 * L.slabD, -0.24],
    ['strata_ledge_right', -L.slabW * 0.45, L.strataH * 0.86, L.slabD * 0.10, 0.24 * L.slabW, 0.105 * S, 0.32 * L.slabD, 0.28]
  ];
  for (const [lName, lx, ly, lz, lw, lh, ld, lRotY] of ledgeSpecs) {
    const lGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(lw, lh, ld, 0.022 * S, 1, 2.6, 0.92)));
    const lMesh = makeMesh(lName, lGeo, matStrata);
    lMesh.position.set(lx, ly, lz);
    lMesh.rotation.set((rand() - 0.5) * 0.04, lRotY, (rand() - 0.5) * 0.04);
    animGroup.add(lMesh);
    lGeo.dispose();
  }

  // 5. Secondary Embedded Prehistoric Fossils (Spiral Ammonite + Calcified Rib Fragments)
  const ammoPts = [];
  const ammoRadii = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const ang = t * Math.PI * 3.4;
    const rad = (0.012 + t * 0.068) * S;
    ammoPts.push([Math.cos(ang) * rad, 0.005 * S * t, Math.sin(ang) * rad]);
    ammoRadii.push((0.007 + t * 0.016) * S);
  }
  const ammoGeo = makeTaperedTube(ammoPts, ammoRadii, 20, 8, { capEnds: true });
  const ammoMesh = markNamedPart(makeMesh('fossil_ammonite_coil', ammoGeo, matFossil));
  ammoMesh.position.set(L.slabW * 0.36, L.strataH + 0.082 * S, -L.slabD * 0.26);
  ammoMesh.rotation.set(0.18, 0.45, -0.22);
  animGroup.add(ammoMesh);
  ammoGeo.dispose();

  const boneGeo = makeLatheProfile([
    [0, -0.075 * S],
    [0.018 * S, -0.072 * S],
    [0.022 * S, -0.056 * S],
    [0.011 * S, -0.032 * S],
    [0.010 * S, 0.032 * S],
    [0.021 * S, 0.058 * S],
    [0.016 * S, 0.072 * S],
    [0, 0.075 * S]
  ], 10);
  for (const [bi, bx, by, bz, rx, ry, rz] of [
    [1, -L.slabW * 0.34, L.strataH + 0.075 * S, -L.slabD * 0.28, 0.35, 0.4, 1.25],
    [2, -L.slabW * 0.24, L.strataH + 0.068 * S, -L.slabD * 0.36, 0.22, -0.3, 1.38]
  ]) {
    const bone = makeMesh(`fossil_bone_fragment_${bi}`, boneGeo, matFossil);
    bone.position.set(bx, by, bz);
    bone.rotation.set(rx, ry, rz);
    animGroup.add(bone);
  }
  boneGeo.dispose();

  // 6. Tertiary Perimeter Pebbles & Crevice Prehistoric Ferns (all grounded y >= 0)
  const pebbleSpecs = [
    [1, -L.slabW * 0.50, L.slabD * 0.34, 0.056 * S, 1.35, 0.68, 1.05],
    [2, L.slabW * 0.50, -L.slabD * 0.30, 0.052 * S, 1.20, 0.72, 1.15],
    [3, L.slabW * 0.38, L.slabD * 0.46, 0.044 * S, 1.28, 0.64, 0.95],
    [4, -L.slabW * 0.28, -L.slabD * 0.48, 0.060 * S, 1.40, 0.65, 1.05]
  ];
  for (const [pi, px, pz, rPebble, sx, sy, sz] of pebbleSpecs) {
    const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, {
      wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + pi
    })));
    const pMesh = makeMesh(`slab_pebble_${pi}`, pGeo, pi % 2 === 0 ? matStone : matStrata);
    pMesh.position.set(px, rPebble * sy * 0.68, pz);
    pMesh.rotation.y = pi * 1.1;
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  for (const [fi, fx, fy, fz, fw, fh, ry] of [
    [1, -L.slabW * 0.44, L.strataH * 0.88, -L.slabD * 0.20, 0.20 * S, 0.18 * S, 0.5],
    [2, L.slabW * 0.40, L.strataH * 0.86, -L.slabD * 0.36, 0.18 * S, 0.16 * S, -1.1]
  ]) {
    const fern = makeGroundFoliageClump(`slab_fern_clump_${fi}`, matFoliage, {
      blades: 5,
      width: fw,
      height: fh,
      tiltDeg: 32
    });
    fern.position.set(fx, fy, fz);
    fern.rotation.y = ry;
    animGroup.add(fern);
  }

  // 7. Optional Paleontology Field Survey Kit (Structure Knob)
  if (L.hasFieldSurveyKit) {
    // 7A. Two Wooden Excavation Grid Stakes + Brass Collars + Taut Measuring Cord
    const stakeH = 0.34 * S;
    const rStake = 0.020 * S;
    const stakeGeo = makeLatheProfile([
      [0, 0],
      [rStake * 0.45, 0.03 * S],
      [rStake, 0.07 * S],
      [rStake * 0.96, stakeH - 0.02 * S],
      [rStake * 0.72, stakeH],
      [0, stakeH]
    ], 8);
    const collarGeo = new THREE.TorusGeometry(rStake * 1.12, 0.0055 * S, 6, 12);
    const stakeLX = L.slabW * 0.47;
    const stakeLZ = -L.slabD * 0.42;
    const stakeRX = -L.slabW * 0.47;
    const stakeRZ = -L.slabD * 0.38;

    const stakeL = markNamedPart(makeMesh('survey_stake_l', stakeGeo, matWood));
    stakeL.position.set(stakeLX, L.strataH * 0.35, stakeLZ);
    stakeL.rotation.set(0.04, 0, -0.05);
    animGroup.add(stakeL);

    const stakeR = markNamedPart(makeMesh('survey_stake_r', stakeGeo, matWood));
    stakeR.position.set(stakeRX, L.strataH * 0.35, stakeRZ);
    stakeR.rotation.set(-0.03, 0, 0.05);
    animGroup.add(stakeR);

    for (const [ci, cx, cz] of [['l', stakeLX, stakeLZ], ['r', stakeRX, stakeRZ]]) {
      const col = makeMesh(`survey_stake_collar_${ci}`, collarGeo, matBrass);
      col.rotation.x = Math.PI * 0.5;
      col.position.set(cx, L.strataH * 0.35 + stakeH * 0.80, cz);
      animGroup.add(col);
    }
    stakeGeo.dispose();
    collarGeo.dispose();

    const cordY = L.strataH * 0.35 + stakeH * 0.80;
    const cordGeo = makeTaperedTube([
      [stakeLX, cordY, stakeLZ],
      [0, cordY - 0.032 * S, (stakeLZ + stakeRZ) * 0.5 - 0.02 * S],
      [stakeRX, cordY, stakeRZ]
    ], 0.0055 * S, 14, 6, { capEnds: true });
    const cordMesh = markNamedPart(makeMesh('survey_grid_cord', cordGeo, matRope));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    // 7B. Compact Solar Survey Beacon Lamp mounted atop Left Stake (localized nightEmissive)
    const beaconY = L.strataH * 0.35 + stakeH;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.068 * S, 0.006 * S, 1, 2.8));
    const beaconBase = makeMesh('survey_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(stakeLX + 0.015 * S, beaconY + 0.010 * S, stakeLZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0.004 * S],
      [0.026 * S, 0.032 * S],
      [0.022 * S, 0.054 * S],
      [0, 0.058 * S]
    ], 10);
    const beaconLens = markNamedPart(makeMesh('survey_beacon_lens', beaconLensGeo, matGlow, false));
    beaconLens.position.set(stakeLX + 0.015 * S, beaconY + 0.022 * S, stakeLZ);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.064 * S, 0.005 * S, 1, 2.8));
    const beaconCap = makeMesh('survey_beacon_cap', beaconCapGeo, matBrass);
    beaconCap.position.set(stakeLX + 0.015 * S, beaconY + 0.084 * S, stakeLZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    // 7C. Angled Brass-Framed Specimen Plaque at Front-Right (+X, +Z) with 512px Canvas Decal
    const plaqueX = L.slabW * 0.34;
    const plaqueZ = L.slabD * 0.44;
    const plaqueY = L.strataH + 0.095 * S;
    const plaqueW = 0.26 * S;
    const plaqueH = 0.145 * S;
    const plaqueD = 0.024 * S;

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 1, 2.8));
    const plaqueFrame = markNamedPart(makeMesh('specimen_plaque_frame', plaqueFrameGeo, matBrass));
    plaqueFrame.position.set(plaqueX, plaqueY, plaqueZ);
    plaqueFrame.rotation.set(-0.56, 0.24, 0);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    for (const sgn of [-1, 1]) {
      const lxOff = sgn * plaqueW * 0.30;
      makeStrutBetween(
        `specimen_plaque_leg_${sgn > 0 ? 'l' : 'r'}`,
        [plaqueX + lxOff * Math.cos(0.24), L.strataH * 0.55, plaqueZ - lxOff * Math.sin(0.24)],
        [plaqueX + lxOff * Math.cos(0.24), plaqueY - 0.015 * S, plaqueZ - lxOff * Math.sin(0.24)],
        0.009 * S,
        matSteel,
        { parent: animGroup, embed: 0.016 * S }
      );
    }

    const matPlaqueDecal = makeCanvasDecal('mat_specimen_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242930';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#F2E5C9';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('THEROPOD ICHNITE', w * 0.5, 92, w - 64);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('SITE T-04 · CRETACEOUS', w * 0.5, 148, w - 64);
      // Mini scale bar graphic
      for (let i = 0; i < 6; i++) {
        ctx2d.fillStyle = i % 2 === 0 ? '#F2E5C9' : '#3A414A';
        ctx2d.fillRect(76 + i * 60, 184, 60, 22);
      }
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = '22px monospace';
      ctx2d.fillText('SCALE 10 CM', w * 0.5, 234, w - 64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.15 });

    mountSurfaceDecal('specimen_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // 7D. Geologist Rock Hammer Resting on Front-Left Rock Ledge (-X, +Z)
    const hamX = -L.slabW * 0.36;
    const hamY = L.strataH + 0.072 * S;
    const hamZ = L.slabD * 0.34;
    const hamHandleGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    const hamHandle = markNamedPart(makeMesh('geologist_hammer_handle', hamHandleGeo, matWood));
    hamHandle.position.set(hamX, hamY, hamZ);
    hamHandle.rotation.set(0.14, 0.62, -0.08);
    animGroup.add(hamHandle);
    hamHandleGeo.dispose();

    const hamHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.078 * S, -0.015 * S],
      [0.042 * S, -0.018 * S],
      [0.048 * S, 0.018 * S],
      [-0.032 * S, 0.016 * S],
      [-0.088 * S, 0.004 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const hamHead = markNamedPart(makeMesh('geologist_hammer_head', hamHeadGeo, matSteel));
    hamHead.position.set(hamX + 0.056 * S, hamY + 0.012 * S, hamZ + 0.078 * S);
    hamHead.rotation.set(0.14, 0.62, -0.08);
    animGroup.add(hamHead);
    hamHeadGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('tile_center', animGroup, [0, L.topSurfaceY - L.carveDrop * 0.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.slabD * 0.58], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_footprint_slab',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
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