// Asset: garden_wind_chime | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized artisan garden wind chime on an arched timber-and-brass stand with tuned tubes, painted wind sail, and optional night firefly lantern.

export const meta = {
  id: 'garden_wind_chime',
  name: 'Garden Wind Chime',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ambient_audio_prop', 'sway_interactive', 'customizable_colorway'],
  sceneTags: ['camping', 'garden', 'patio', 'wind_chime', 'artisan', 'cozy', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Plinth deck surface for placing a small tea candle, pebble charm, or pickup',
    slot_1: 'Secondary front plinth perch for small garden figurines or incense holders'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_bamboo',
      options: ['warm_bamboo', 'verdigris_bronze', 'zen_cherry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 5,
      max: 8,
      step: 1
    },
    hasLanternCharm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Warm Bamboo Chime',
      values: { colorway: 'warm_bamboo', accentColor: '', tubeCount: 6, hasLanternCharm: true, breezeTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Patio Chime',
      values: { colorway: 'zen_cherry', accentColor: '', tubeCount: 5, hasLanternCharm: false, breezeTilt: 0.2, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Verdigris Chime',
      values: { colorway: 'verdigris_bronze', accentColor: '', tubeCount: 8, hasLanternCharm: true, breezeTilt: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firefly Evening Chime',
      values: { colorway: 'verdigris_bronze', accentColor: '#FF9E2C', tubeCount: 7, hasLanternCharm: true, breezeTilt: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Breezy Octet Chime',
      values: { colorway: 'zen_cherry', accentColor: '#FF3B6B', tubeCount: 8, hasLanternCharm: false, breezeTilt: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camp_brass_lantern',
    'wooden_garden_bench',
    'stone_bird_bath',
    'ceramic_patio_planter'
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
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_bamboo', 'verdigris_bronze', 'zen_cherry'], 'warm_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeCount = clampInt(options.tubeCount, 5, 8, 6);
  const hasLanternCharm = options.hasLanternCharm !== undefined ? Boolean(options.hasLanternCharm) : true;
  const breezeTilt = clamp(options.breezeTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeCount, hasLanternCharm, breezeTilt, nightMode, scale: scaleVal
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
    warm_bamboo: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      tube: '#D8B268',
      brass: '#D4A24C',
      iron: '#3E4652',
      cord: '#D9C8AE',
      stone: '#7A828E',
      glass: '#D6F0FA',
      glow: '#FF9E2C'
    },
    verdigris_bronze: {
      wood: '#6A4E3B',
      woodDark: '#473325',
      tube: '#5E9B8B',
      brass: '#C99648',
      iron: '#323A42',
      cord: '#C4B79E',
      stone: '#6D7680',
      glass: '#B8ECEE',
      glow: '#00E5FF'
    },
    zen_cherry: {
      wood: '#7E3F36',
      woodDark: '#522620',
      tube: '#C9D2DC',
      brass: '#D9A752',
      iron: '#3A3D45',
      cord: '#E8D5C4',
      stone: '#807A78',
      glass: '#FFE6EC',
      glow: '#FF5E7E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.024 * S;
  const baseW = 0.44 * S;
  const baseH = 0.056 * S;
  const baseD = 0.44 * S;
  const baseTopY = footH + baseH;
  const stepW = 0.34 * S;
  const stepH = 0.028 * S;
  const stepD = 0.34 * S;
  const stepTopY = baseTopY + stepH - 0.006 * S;
  const postZ = -0.115 * S;
  const hookY = 1.315 * S;
  const rRing = 0.082 * S;
  const rTube = 0.0135 * S;
  const rPost = 0.021 * S;
  const rStriker = 0.036 * S;
  const rLantern = 0.040 * S;
  const crownTopRelY = -0.072 * S;
  const discRelY = -0.168 * S;
  const tubeTopRelY = -0.252 * S;
  const minTubeLen = 0.27 * S;
  const maxTubeLen = 0.45 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, stepW, stepH, stepD, stepTopY,
    postZ, hookY, rRing, rTube, rPost, rStriker, rLantern,
    crownTopRelY, discRelY, tubeTopRelY, minTubeLen, maxTubeLen,
    tubeCount, hasLanternCharm
  });

  const matWood = makeMat('mat_chime_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chime_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03
  });
  const matTube = makeMat('mat_chime_tube', 'primary_surface', {
    color: pal.tube, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_chime_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chime_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCord = makeMat('mat_chime_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_chime_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02
  });
  const matGlass = makeMat('mat_chime_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_chime_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chime_wood) matByName.mat_chime_wood.color.set(p.wood);
    if (matByName.mat_chime_wood_dark) matByName.mat_chime_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chime_tube) matByName.mat_chime_tube.color.set(p.tube);
    if (matByName.mat_chime_brass) matByName.mat_chime_brass.color.set(p.brass);
    if (matByName.mat_chime_iron) matByName.mat_chime_iron.color.set(p.iron);
    if (matByName.mat_chime_cord) matByName.mat_chime_cord.color.set(p.cord);
    if (matByName.mat_chime_stone) matByName.mat_chime_stone.color.set(p.stone);
    if (matByName.mat_chime_glass) matByName.mat_chime_glass.color.set(p.glass);
    if (matByName.mat_chime_glow) {
      matByName.mat_chime_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chime_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_chime_glow, gHex, 1.45);
    }
  });

  // --- Primary Base & Stand ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH + 0.008 * S, 0.072 * S, 0.010 * S, 1, 2.4));
  const cornerRivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const stud = makeMesh(`stand_stud_${tag}`, cornerRivetGeo, matBrass);
      stud.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.baseTopY + 0.003 * S, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(stud);
    }
  }
  footGeo.dispose();
  cornerRivetGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, 2.4, 0.96);
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.012 * S, 2, 2.4, 0.94);
  const stepMesh = markNamedPart(makeMesh('stand_plinth_step', stepGeo, matWoodDark));
  stepMesh.position.set(0, L.baseTopY + L.stepH * 0.5 - 0.006 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DDA8';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WIND SONG', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('stand_front_plaque', plinthMesh, matPlaqueDecal, [0.16 * S, 0.034 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Decorative garden river pebbles on plinth
  const pebbleGeoA = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.92, seed: 11 });
  const pebbleA = makeMesh('plinth_pebble_1', pebbleGeoA, matStone);
  pebbleA.position.set(-0.095 * S, L.stepTopY + 0.012 * S, 0.085 * S);
  pebbleA.rotation.y = 0.45;
  animGroup.add(pebbleA);
  pebbleGeoA.dispose();

  const pebbleGeoB = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.55, scaleZ: 0.88, seed: 23 });
  const pebbleB = makeMesh('plinth_pebble_2', pebbleGeoB, matStone);
  pebbleB.position.set(-0.048 * S, L.stepTopY + 0.009 * S, 0.108 * S);
  pebbleB.rotation.y = -0.62;
  animGroup.add(pebbleB);
  pebbleGeoB.dispose();

  // Arched Shepherd's-Hook Stand Post + Collar + Diagonal Brace
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.048 * S, 0.016 * S],
    [0.036 * S, 0.042 * S],
    [0.030 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 16);
  const postCollar = markNamedPart(makeMesh('stand_post_collar', collarGeo, matBrass));
  postCollar.position.set(0, L.stepTopY - 0.008 * S, L.postZ);
  animGroup.add(postCollar);
  collarGeo.dispose();

  const postPoints = [
    [0, L.stepTopY - 0.014 * S, L.postZ],
    [0, 0.46 * S, -0.148 * S],
    [0, 0.92 * S, -0.158 * S],
    [0, 1.24 * S, -0.132 * S],
    [0, 1.385 * S, -0.058 * S],
    [0, 1.375 * S, 0.004 * S],
    [0, 1.335 * S, 0.002 * S]
  ];
  const postGeo = makeTaperedTube(postPoints, [L.rPost * 1.18, L.rPost * 1.05, L.rPost * 0.96, L.rPost * 0.88, L.rPost * 0.78, L.rPost * 0.66, L.rPost * 0.52], 28, 12, {
    capEnds: true,
    normalHint: [1, 0, 0]
  });
  const postMesh = markNamedPart(makeMesh('stand_arch_post', postGeo, matWood));
  animGroup.add(postMesh);
  postGeo.dispose();

  makeStrutBetween('stand_rear_brace', [0, L.stepTopY + 0.005 * S, -0.032 * S], [0, 0.34 * S, -0.140 * S], [0.011 * S, 0.010 * S], matIron, {
    embed: 0.014 * S, radialSeg: 8, parent: animGroup
  });

  const bracePinGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const bracePin = makeMesh('stand_brace_pin', bracePinGeo, matBrass);
  bracePin.position.set(0, 0.34 * S, -0.140 * S);
  animGroup.add(bracePin);
  bracePinGeo.dispose();

  // Top Brass Hanging Hook Ring
  const hookRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16);
  const hookRing = markNamedPart(makeMesh('stand_hook_ring', hookRingGeo, matBrass));
  hookRing.position.set(0, L.hookY + 0.010 * S, 0);
  hookRing.rotation.y = Math.PI * 0.5;
  animGroup.add(hookRing);
  hookRingGeo.dispose();

  // --- Optional Asymmetric Side Firefly Lantern Charm ---
  if (hasLanternCharm) {
    const lanternX = 0.142 * S;
    const lanternY = 0.98 * S;
    const lanternZ = -0.145 * S;

    const armGeo = makeTaperedTube([
      [0, 1.02 * S, -0.155 * S],
      [0.068 * S, 1.055 * S, -0.150 * S],
      [lanternX, 1.045 * S, lanternZ],
      [lanternX, 1.015 * S, lanternZ]
    ], [0.009 * S, 0.0075 * S, 0.0065 * S, 0.0055 * S], 14, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lantern_side_bracket', armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lanternRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);
    const lanternRing = makeMesh('lantern_hang_ring', lanternRingGeo, matBrass);
    lanternRing.position.set(lanternX, 1.008 * S, lanternZ);
    animGroup.add(lanternRing);
    lanternRingGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0.030 * S],
      [0.012 * S, 0.026 * S],
      [L.rLantern * 1.05, 0.006 * S],
      [L.rLantern * 1.10, 0],
      [0, 0]
    ], 14);
    const capMesh = markNamedPart(makeMesh('lantern_charm_cap', capGeo, matBrass));
    capMesh.position.set(lanternX, lanternY, lanternZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.072 * S],
      [L.rLantern * 0.72, -0.070 * S],
      [L.rLantern * 0.95, -0.036 * S],
      [L.rLantern * 0.86, 0.002 * S],
      [0, 0.002 * S]
    ], 12);
    const glassMesh = markNamedPart(makeMesh('lantern_charm_glass', glassGeo, matGlass, false));
    glassMesh.position.set(lanternX, lanternY, lanternZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, -0.092 * S],
      [0.014 * S, -0.088 * S],
      [L.rLantern * 0.80, -0.072 * S],
      [L.rLantern * 0.76, -0.066 * S],
      [0, -0.066 * S]
    ], 14);
    const cupMesh = makeMesh('lantern_charm_cup', cupGeo, matBrass);
    cupMesh.position.set(lanternX, lanternY, lanternZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const coreMesh = markNamedPart(makeMesh('lantern_firefly_core', coreGeo, matGlow, false));
    coreMesh.position.set(lanternX, lanternY - 0.036 * S, lanternZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();
  }

  // --- Swaying Wind Chime Assembly (Zeroed Rest Pose) ---
  const chimePivot = markNamedPart(mountPivotAtLocal('chime_pivot', animGroup, [0, L.hookY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 12], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.45 }
  }));
  const chimeOffset = makeOffsetGroup(chimePivot, 'chime_breeze_offset', {
    rot: [-breezeTilt * 0.16, 0, breezeTilt * 0.12]
  });

  // Top suspension cord & finial bead
  makeStrutBetween('chime_top_cord', [0, 0.006 * S, 0], [0, L.crownTopRelY - 0.012 * S, 0], [0.0055 * S, 0.0055 * S], matCord, {
    embed: 0.006 * S, radialSeg: 8, parent: chimeOffset
  });

  const finialGeo = makeLatheProfile([
    [0, 0.024 * S],
    [0.016 * S, 0.014 * S],
    [0.018 * S, 0.004 * S],
    [0.012 * S, -0.008 * S],
    [0, -0.008 * S]
  ], 14);
  const finialMesh = makeMesh('chime_crown_finial', finialGeo, matBrass);
  finialMesh.position.set(0, L.crownTopRelY, 0);
  chimeOffset.add(finialMesh);
  finialGeo.dispose();

  // Turned wooden crown canopy + brass trim band + decorative studs
  const crownGeo = makeLatheProfile([
    [0, 0.004 * S],
    [0.032 * S, 0.002 * S],
    [0.082 * S, -0.024 * S],
    [0.118 * S, -0.056 * S],
    [0.124 * S, -0.072 * S],
    [0.116 * S, -0.080 * S],
    [0, -0.080 * S]
  ], 24);
  const crownMesh = markNamedPart(makeMesh('chime_crown_canopy', crownGeo, matWood));
  crownMesh.position.set(0, L.crownTopRelY, 0);
  chimeOffset.add(crownMesh);
  crownGeo.dispose();

  const crownRimGeo = new THREE.TorusGeometry(0.120 * S, 0.0075 * S, 8, 24);
  const crownRim = makeMesh('chime_crown_rim', crownRimGeo, matBrass);
  crownRim.rotation.x = Math.PI * 0.5;
  crownRim.position.set(0, L.crownTopRelY - 0.072 * S, 0);
  chimeOffset.add(crownRim);
  crownRimGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const crownGem = makeMesh('chime_crown_gem', crownGemGeo, matGlow, false);
  crownGem.position.set(0, L.crownTopRelY - 0.048 * S, 0.104 * S);
  chimeOffset.add(crownGem);
  crownGemGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`chime_crown_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(a) * 0.121 * S, L.crownTopRelY - 0.072 * S, Math.cos(a) * 0.121 * S);
    chimeOffset.add(stud);
  }
  studGeo.dispose();

  // Lower wooden suspension disc
  const discGeo = makeLatheProfile([
    [0, 0.018 * S],
    [0.094 * S, 0.018 * S],
    [0.102 * S, 0.010 * S],
    [0.102 * S, -0.008 * S],
    [0.092 * S, -0.014 * S],
    [0, -0.014 * S]
  ], 22);
  const discMesh = markNamedPart(makeMesh('chime_suspension_disc', discGeo, matWoodDark));
  discMesh.position.set(0, L.discRelY, 0);
  chimeOffset.add(discMesh);
  discGeo.dispose();

  // Tuned Chime Tubes (5..8) + Twin V-Cords
  for (let i = 0; i < tubeCount; i++) {
    const frac = i / tubeCount;
    const ang = frac * Math.PI * 2 - Math.PI * 0.25;
    const tx = Math.sin(ang) * L.rRing;
    const tz = Math.cos(ang) * L.rRing;
    const tubeLen = L.minTubeLen + (L.maxTubeLen - L.minTubeLen) * (i / Math.max(1, tubeCount - 1));
    const microTilt = (rand() - 0.5) * 0.025;

    const tubeGeo = makeLatheProfile([
      [0, 0],
      [L.rTube * 0.72, 0],
      [L.rTube * 0.96, -0.006 * S],
      [L.rTube, -0.014 * S],
      [L.rTube, -tubeLen + 0.012 * S],
      [L.rTube * 0.94, -tubeLen],
      [L.rTube * 0.65, -tubeLen],
      [L.rTube * 0.65, -tubeLen + 0.018 * S],
      [0, -tubeLen + 0.018 * S]
    ], 14);
    const tubeMesh = makeMesh(`chime_tube_${i + 1}`, tubeGeo, matTube);
    tubeMesh.position.set(tx, L.tubeTopRelY, tz);
    tubeMesh.rotation.z = microTilt;
    chimeOffset.add(tubeMesh);
    tubeGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(L.rTube * 1.04, 0.0026 * S, 6, 12);
    const collarRing = makeMesh(`chime_tube_band_${i + 1}`, collarRingGeo, matBrass);
    collarRing.rotation.x = Math.PI * 0.5;
    collarRing.position.set(tx, L.tubeTopRelY - 0.022 * S, tz);
    chimeOffset.add(collarRing);
    collarRingGeo.dispose();

    const tanX = Math.cos(ang) * L.rTube * 0.78;
    const tanZ = -Math.sin(ang) * L.rTube * 0.78;
    makeStrutBetween(`chime_cord_a_${i + 1}`, [tx + tanX * 0.55, L.discRelY - 0.008 * S, tz + tanZ * 0.55], [tx + tanX, L.tubeTopRelY - 0.016 * S, tz + tanZ], [0.0026 * S, 0.0026 * S], matCord, {
      embed: 0.005 * S, radialSeg: 6, parent: chimeOffset
    });
    makeStrutBetween(`chime_cord_b_${i + 1}`, [tx - tanX * 0.55, L.discRelY - 0.008 * S, tz - tanZ * 0.55], [tx - tanX, L.tubeTopRelY - 0.016 * S, tz - tanZ], [0.0026 * S, 0.0026 * S], matCord, {
      embed: 0.005 * S, radialSeg: 6, parent: chimeOffset
    });
  }

  // --- Nested Central Clapper & Wind-Catcher Sail ---
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', chimeOffset, [0, L.discRelY - 0.008 * S, 0], {
    role: 'clapper_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-28, 28] },
    idleMotion: { swayAmpDeg: 9.0, swayHz: 0.72 }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_breeze_offset', {
    rot: [-breezeTilt * 0.22, 0, breezeTilt * 0.18]
  });

  makeStrutBetween('clapper_upper_cord', [0, 0.008 * S, 0], [0, -0.30 * S, 0], [0.0038 * S, 0.0038 * S], matCord, {
    embed: 0.006 * S, radialSeg: 6, parent: clapperOffset
  });

  const strikerGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rStriker * 0.86, 0.014 * S],
    [L.rStriker, 0.006 * S],
    [L.rStriker, -0.006 * S],
    [L.rStriker * 0.86, -0.014 * S],
    [0, -0.014 * S]
  ], 18);
  const strikerMesh = markNamedPart(makeMesh('chime_striker_disc', strikerGeo, matWood));
  strikerMesh.position.set(0, -0.30 * S, 0);
  clapperOffset.add(strikerMesh);
  strikerGeo.dispose();

  const strikerRingGeo = new THREE.TorusGeometry(L.rStriker * 1.01, 0.0035 * S, 6, 18);
  const strikerRing = makeMesh('chime_striker_rim', strikerRingGeo, matBrass);
  strikerRing.rotation.x = Math.PI * 0.5;
  strikerRing.position.set(0, -0.30 * S, 0);
  clapperOffset.add(strikerRing);
  strikerRingGeo.dispose();

  makeStrutBetween('clapper_lower_cord', [0, -0.30 * S, 0], [0, -0.685 * S, 0], [0.0036 * S, 0.0036 * S], matCord, {
    embed: 0.008 * S, radialSeg: 6, parent: clapperOffset
  });

  const beadGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  for (const [bIdx, by, bMat] of [[1, -0.46 * S, matBrass], [2, -0.58 * S, matWoodDark]]) {
    const bead = makeMesh(`clapper_bead_${bIdx}`, beadGeo, bMat);
    bead.position.set(0, by, 0);
    clapperOffset.add(bead);
  }
  beadGeo.dispose();

  // Sculpted Wind-Catcher Sail + Front/Back Botanical Decals
  const sailPts = [
    [0, 0.095 * S],
    [0.046 * S, 0.052 * S],
    [0.056 * S, -0.015 * S],
    [0.036 * S, -0.072 * S],
    [0, -0.098 * S],
    [-0.036 * S, -0.072 * S],
    [-0.056 * S, -0.015 * S],
    [-0.046 * S, 0.052 * S]
  ];
  const sailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sailPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const sailMesh = markNamedPart(makeMesh('chime_wind_sail', sailGeo, matWood));
  sailMesh.position.set(0, -0.775 * S, 0);
  clapperOffset.add(sailMesh);
  sailGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 12);
  const grommetMesh = makeMesh('chime_sail_grommet', grommetGeo, matBrass);
  grommetMesh.position.set(0, -0.698 * S, 0);
  clapperOffset.add(grommetMesh);
  grommetGeo.dispose();

  const matSailDecal = makeCanvasDecal('mat_chime_sail_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C574';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.quadraticCurveTo(w * 0.84, h * 0.45, w * 0.5, h * 0.86);
    ctx2d.quadraticCurveTo(w * 0.16, h * 0.45, w * 0.5, h * 0.14);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F7E7B8';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.stroke();

    for (const fy of [0.38, 0.54, 0.68]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * fy);
      ctx2d.lineTo(w * 0.30, h * (fy - 0.08));
      ctx2d.moveTo(w * 0.5, h * fy);
      ctx2d.lineTo(w * 0.70, h * (fy - 0.08));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FFE08A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.24, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('sail_decal_front', sailMesh, matSailDecal, [0.082 * S, 0.145 * S], {
    face: '+z',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: clapperOffset
  });
  mountSurfaceDecal('sail_decal_back', sailMesh, matSailDecal, [0.082 * S, 0.145 * S], {
    face: '-z',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: clapperOffset
  });

  // --- Sockets & Colliders ---
  addSocket('top_stack', animGroup, [0.095 * S, L.stepTopY, 0.085 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.0, L.stepTopY, 0.115 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, stepMesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chimePivot, {
    name: 'col_chime_bundle',
    type: 'capsule',
    parentNode: chimePivot,
    axis: 'y',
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