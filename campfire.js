// Asset: campfire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan stone-ring campfire with criss-cross logs, glowing ember bed, sculpted flames,
// optional lashed wooden cooking tripod with cast-iron stew pot, and side seating log with enamel mug.

export const meta = {
  id: 'campfire',
  name: 'Campfire',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'cooking_station', 'light_source', 'warmth_zone', 'customizable_colorway'],
  sceneTags: ['camping', 'campfire', 'fire', 'outdoor', 'cooking', 'survival', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cooking_pot_slot: 'Center cooking point above the flames for a suspended pot, kettle, or grill',
    flame_vfx_origin: 'Center of the firewood stack for dynamic fire, smoke, or ember VFX emitters',
    side_prop_slot: 'Clear ground spot beside the stone ring for a lantern, backpack, or firewood bundle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_camp',
      options: ['pine_camp', 'alpine_granite', 'autumn_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSeatingLog: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pine Camp Hearth',
      values: { colorway: 'pine_camp', accentColor: '', ringRadius: 0.62, hasCookingTripod: true, hasSeatingLog: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trailside Fire Ring',
      values: { colorway: 'alpine_granite', accentColor: '', ringRadius: 0.48, hasCookingTripod: false, hasSeatingLog: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Basecamp Hearth',
      values: { colorway: 'autumn_hearth', accentColor: '', ringRadius: 0.82, hasCookingTripod: true, hasSeatingLog: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ember Glow',
      values: { colorway: 'pine_camp', accentColor: '#FF6B1A', ringRadius: 0.64, hasCookingTripod: true, hasSeatingLog: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alpine Cooking Tripod',
      values: { colorway: 'alpine_granite', accentColor: '#00E5FF', ringRadius: 0.70, hasCookingTripod: true, hasSeatingLog: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'canvas_camping_tent',
    'camping_lantern',
    'stacked_firewood_pile',
    'enamel_camp_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_camp', 'alpine_granite', 'autumn_hearth'], 'pine_camp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.48, 0.82, 0.62);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const hasSeatingLog = options.hasSeatingLog !== undefined ? Boolean(options.hasSeatingLog) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, hasCookingTripod, hasSeatingLog, nightMode, scale: scaleVal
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
    pine_camp: {
      stoneA: '#7A828E', stoneB: '#66707C', ash: '#45484E',
      bark: '#6E4726', woodCut: '#C99A63', pole: '#8C5E35',
      rope: '#CBB184', iron: '#353B44', brass: '#D4A24C',
      mug: '#C93B4B', stew: '#D97B29',
      flameOuter: '#FF6B1A', flameInner: '#FFD15C', ember: '#FF4514'
    },
    alpine_granite: {
      stoneA: '#8B95A1', stoneB: '#5D6673', ash: '#3E434B',
      bark: '#5B402D', woodCut: '#BE9B74', pole: '#7A593E',
      rope: '#C2B49A', iron: '#2F3640', brass: '#C8A55C',
      mug: '#2F6FD6', stew: '#C86D24',
      flameOuter: '#FF7D24', flameInner: '#FFE07A', ember: '#FF531A'
    },
    autumn_hearth: {
      stoneA: '#84786D', stoneB: '#6B5F55', ash: '#47413D',
      bark: '#7B4624', woodCut: '#D49E5A', pole: '#945B2F',
      rope: '#D4B47C', iron: '#3C3532', brass: '#E0AC48',
      mug: '#3B8C5A', stew: '#E08222',
      flameOuter: '#FF5E1A', flameInner: '#FFC84A', ember: '#E83B10'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_camp;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rRing = ringRadius * S;
  const rAsh = rRing * 0.84;
  const ashH = 0.085 * S;
  const stoneCount = 12;
  const rStoneBase = Math.max(0.11 * S, (Math.PI * rRing) / stoneCount * 0.92);
  const rLog = 0.058 * S;
  const logLen = rRing * 1.18;
  const flameBaseY = ashH * 0.72;
  const tripodH = Math.max(1.38 * S, rRing * 2.15);
  const rTripodBase = rRing + rStoneBase + 0.14 * S;
  const potY = flameBaseY + 0.46 * S;
  const rPot = 0.21 * S;
  const potH = 0.23 * S;
  const benchX = rRing + rStoneBase + 0.36 * S;
  const benchZ = 0.16 * S;
  const benchLen = 0.92 * S;
  const rBench = 0.135 * S;
  const benchCenterY = rBench + 0.065 * S;
  const kindlingX = -(rRing + rStoneBase + 0.22 * S);
  const kindlingZ = -(rRing * 0.45);

  const L = strictLayout({
    S, rRing, rAsh, ashH, stoneCount, rStoneBase, rLog, logLen,
    flameBaseY, tripodH, rTripodBase, potY, rPot, potH,
    benchX, benchZ, benchLen, rBench, benchCenterY, kindlingX, kindlingZ
  });

  const matStoneA = makeMat('mat_camp_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneB = makeMat('mat_camp_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.87, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_camp_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.01, microKind: 'stone'
  });
  const matBark = makeMat('mat_camp_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoodCut = makeMat('mat_camp_wood_cut', 'wood_natural', {
    color: pal.woodCut, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matPole = makeMat('mat_camp_pole', 'wood_natural', {
    color: pal.pole, roughness: 0.72, metalness: 0.02, microKind: 'bark'
  });
  const matRope = makeMat('mat_camp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.01, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_camp_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matIron = makeMat('mat_camp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMug = makeMat('mat_camp_mug', 'primary_surface', {
    color: pal.mug, roughness: 0.16, metalness: 0.08, surfaceFinish: 'glossy'
  });
  const matMugRim = makeMat('mat_camp_mug_rim', 'secondary_trim', {
    color: '#2B3038', roughness: 0.22, metalness: 0.42, hdrMetalness: 0.78
  });
  const matStew = makeMat('mat_camp_stew', 'secondary_trim', {
    color: pal.stew, roughness: 0.14, metalness: 0.04,
    emissive: pal.stew, emissiveIntensity: nightMode ? 0.32 : 0.06,
    dayEmissive: pal.stew, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.stew, nightEmissiveIntensity: 0.32
  });
  const matEmber = makeMat('mat_camp_ember', 'emissive_core', {
    color: emberHex, roughness: 0.45, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_camp_flame_outer', 'emissive_core', {
    color: flameOuterHex, roughness: 0.20, metalness: 0.02,
    emissive: flameOuterHex, emissiveIntensity: nightMode ? 1.45 : 0.55,
    dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.55,
    nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_camp_flame_inner', 'emissive_core', {
    color: pal.flameInner, roughness: 0.16, metalness: 0.02,
    emissive: pal.flameInner, emissiveIntensity: nightMode ? 1.75 : 0.65,
    dayEmissive: pal.flameInner, dayEmissiveIntensity: 0.65,
    nightEmissive: pal.flameInner, nightEmissiveIntensity: 1.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_camp;
    const fHex = rHex(applied.accentColor, p.flameOuter);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_camp_stone_a) matByName.mat_camp_stone_a.color.set(p.stoneA);
    if (matByName.mat_camp_stone_b) matByName.mat_camp_stone_b.color.set(p.stoneB);
    if (matByName.mat_camp_ash) matByName.mat_camp_ash.color.set(p.ash);
    if (matByName.mat_camp_bark) matByName.mat_camp_bark.color.set(p.bark);
    if (matByName.mat_camp_wood_cut) matByName.mat_camp_wood_cut.color.set(p.woodCut);
    if (matByName.mat_camp_pole) matByName.mat_camp_pole.color.set(p.pole);
    if (matByName.mat_camp_rope) matByName.mat_camp_rope.color.set(p.rope);
    if (matByName.mat_camp_iron) matByName.mat_camp_iron.color.set(p.iron);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_camp_mug) matByName.mat_camp_mug.color.set(p.mug);
    if (matByName.mat_camp_stew) {
      matByName.mat_camp_stew.color.set(p.stew);
      setDayEmissive(matByName.mat_camp_stew, p.stew, 0.06);
      setNightEmissive(matByName.mat_camp_stew, p.stew, 0.32);
    }
    if (matByName.mat_camp_ember) {
      matByName.mat_camp_ember.color.set(eHex);
      setDayEmissive(matByName.mat_camp_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_camp_ember, eHex, 1.55);
    }
    if (matByName.mat_camp_flame_outer) {
      matByName.mat_camp_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_camp_flame_outer, fHex, 0.55);
      setNightEmissive(matByName.mat_camp_flame_outer, fHex, 1.45);
    }
    if (matByName.mat_camp_flame_inner) {
      matByName.mat_camp_flame_inner.color.set(p.flameInner);
      setDayEmissive(matByName.mat_camp_flame_inner, p.flameInner, 0.65);
      setNightEmissive(matByName.mat_camp_flame_inner, p.flameInner, 1.75);
    }
  });

  // 1. Scorched ash mound & glowing ember bed
  const ashGeo = makeLatheProfile([
    [0, 0], [L.rAsh, 0], [L.rAsh * 0.92, L.ashH * 0.42],
    [L.rAsh * 0.55, L.ashH * 0.88], [0, L.ashH]
  ], lodSeg(18, 10));
  const ashMesh = markNamedPart(makeMesh('campfire_ash_bed', ashGeo, matAsh));
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(L.rAsh * 0.52, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 3.4,
    scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const emberBed = markNamedPart(makeMesh('campfire_ember_bed', emberMoundGeo, matEmber, false));
  emberBed.position.set(0, L.ashH * 0.72, 0);
  animGroup.add(emberBed);
  emberMoundGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  for (let ci = 0; ci < 6; ci++) {
    const cAng = (ci / 6) * Math.PI * 2 + 0.35;
    const cDist = L.rAsh * (0.24 + (ci % 2) * 0.16);
    const coal = makeMesh(`campfire_coal_${ci + 1}`, coalGeo, ci % 2 === 0 ? matEmber : matAsh, false);
    coal.position.set(Math.cos(cAng) * cDist, L.ashH * 0.82, Math.sin(cAng) * cDist);
    coal.rotation.set(rand() * 0.6, cAng, rand() * 0.5);
    coal.scale.set(1.15, 0.58, 0.92);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 2. Ring of 12 faceted cobblestones
  for (let i = 0; i < L.stoneCount; i++) {
    const ang = (i / L.stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const rScaleX = 0.92 + rand() * 0.28;
    const rScaleY = 0.62 + rand() * 0.24;
    const rScaleZ = 0.86 + rand() * 0.26;
    const stoneRaw = makeSmoothBlob(L.rStoneBase, {
      wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.15, freq: 2.6,
      scaleX: rScaleX, scaleY: rScaleY, scaleZ: rScaleZ, seed: 100 + i * 17
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(stoneRaw));
    const stone = makeMesh(`campfire_stone_${i + 1}`, stoneGeo, i % 3 === 0 ? matStoneB : matStoneA);
    const radialJitter = (rand() - 0.5) * 0.03 * S;
    const stoneH = L.rStoneBase * rScaleY;
    stone.position.set(
      Math.cos(ang) * (L.rRing + radialJitter),
      stoneH * 0.76,
      Math.sin(ang) * (L.rRing + radialJitter)
    );
    stone.rotation.set((rand() - 0.5) * 0.12, -ang + (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.12);
    animGroup.add(stone);
    stoneGeo.dispose();
  }

  // 3. Criss-crossed firewood logs (3 base logs + 3 angled teepee logs)
  const logCapGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rLog * 0.88, -0.008 * S], [L.rLog * 0.88, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(10, 6));

  for (let li = 0; li < 6; li++) {
    const isUpper = li >= 3;
    const ang = ((li % 3) / 3) * Math.PI * 2 + (isUpper ? Math.PI / 3 + 0.18 : 0.12);
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const halfLen = L.logLen * (isUpper ? 0.44 : 0.48);
    const yStart = isUpper ? L.ashH * 0.72 + L.rLog * 0.65 : L.ashH * 0.55 + L.rLog * 0.55;
    const yEnd = isUpper ? L.flameBaseY + 0.24 * S : L.ashH * 0.95 + L.rLog * 1.15;
    const pA = [cosA * halfLen, yStart, sinA * halfLen];
    const pMid = [cosA * halfLen * 0.12, (yStart + yEnd) * 0.5 + 0.015 * S, sinA * halfLen * 0.12];
    const pB = [-cosA * halfLen * (isUpper ? 0.32 : 0.82), yEnd, -sinA * halfLen * (isUpper ? 0.32 : 0.82)];
    const logGeo = makeTaperedTube([pA, pMid, pB], [L.rLog, L.rLog * 0.94, L.rLog * 0.82], lodSeg(10, 6), lodSeg(8, 6));
    const logMesh = markNamedPart(makeMesh(`campfire_log_${li + 1}`, logGeo, matBark));
    animGroup.add(logMesh);
    logGeo.dispose();

    const dirX = pB[0] - pA[0];
    const dirY = pB[1] - pA[1];
    const dirZ = pB[2] - pA[2];
    const dirVec = new THREE.Vector3(dirX, dirY, dirZ).normalize();
    const capMesh = makeMesh(`campfire_log_cap_${li + 1}`, logCapGeo, matWoodCut);
    capMesh.position.set(pA[0], pA[1], pA[2]);
    capMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec);
    animGroup.add(capMesh);
  }
  logCapGeo.dispose();

  // 4. Stylized layered campfire flames under core_pivot (Zeroed Rest Pose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { bobAmpMeters: 0.016 * S, bobHz: 2.2 }
  }));

  const makeFlameTongueGeo = (h, rMax, leanX, leanZ) => makeTaperedTube(
    [
      [0, 0, 0],
      [leanX * 0.25, h * 0.32, leanZ * 0.25],
      [leanX * 0.65, h * 0.68, leanZ * 0.65],
      [leanX, h, leanZ]
    ],
    [rMax * 0.55, rMax, rMax * 0.56, 0.004 * S],
    lodSeg(10, 6),
    lodSeg(8, 6),
    { capEnds: true }
  );

  const mainFlameGeo = makeFlameTongueGeo(0.42 * S, 0.135 * S, 0.025 * S, -0.018 * S);
  const mainFlame = markNamedPart(makeMesh('campfire_flame_main', mainFlameGeo, matFlameOuter, false));
  corePivot.add(mainFlame);
  mainFlameGeo.dispose();

  const innerFlameGeo = makeFlameTongueGeo(0.28 * S, 0.088 * S, -0.012 * S, 0.012 * S);
  const innerFlame = makeMesh('campfire_flame_inner', innerFlameGeo, matFlameInner, false);
  innerFlame.position.set(0, 0.015 * S, 0.012 * S);
  corePivot.add(innerFlame);
  innerFlameGeo.dispose();

  const tongueConfigs = [
    [0.095, 0.045, 0.30, 0.072, 0.055, 0.025],
    [-0.088, 0.052, 0.27, 0.068, -0.048, 0.032],
    [0.025, -0.092, 0.31, 0.074, 0.018, -0.052],
    [-0.065, -0.068, 0.24, 0.060, -0.042, -0.036]
  ];
  for (let ti = 0; ti < tongueConfigs.length; ti++) {
    const [tx, tz, th, tr, lx, lz] = tongueConfigs[ti];
    const tGeo = makeFlameTongueGeo(th * S, tr * S, lx * S, lz * S);
    const tMesh = makeMesh(`campfire_flame_tongue_${ti + 1}`, tGeo, ti % 2 === 0 ? matFlameOuter : matFlameInner, false);
    tMesh.position.set(tx * S, 0.01 * S, tz * S);
    corePivot.add(tMesh);
    tGeo.dispose();
  }

  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const sparkPos = [
    [0.08, 0.48, 0.05], [-0.07, 0.56, -0.04], [0.03, 0.64, -0.07], [-0.09, 0.42, 0.08]
  ];
  for (let si = 0; si < sparkPos.length; si++) {
    const [sx, sy, sz] = sparkPos[si];
    const spark = makeMesh(`campfire_spark_${si + 1}`, sparkGeo, si % 2 === 0 ? matFlameInner : matFlameOuter, false);
    spark.position.set(sx * S, sy * S, sz * S);
    spark.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // 5. Optional lashed wooden cooking tripod & hanging cast-iron stew pot
  if (hasCookingTripod) {
    const apexY = L.tripodH;
    const poleAngles = [Math.PI * 0.22, Math.PI * 0.88, Math.PI * 1.54];
    for (let pi = 0; pi < 3; pi++) {
      const a = poleAngles[pi];
      const bx = Math.cos(a) * L.rTripodBase;
      const bz = Math.sin(a) * L.rTripodBase;
      const tipX = -Math.cos(a) * 0.14 * S;
      const tipZ = -Math.sin(a) * 0.14 * S;
      const tipY = apexY + 0.22 * S;
      const pole = makeStrutBetween(
        `tripod_pole_${pi + 1}`,
        [bx, 0, bz],
        [tipX, tipY, tipZ],
        [0.032 * S, 0.024 * S],
        matPole,
        { embedA: 0.0, embedB: 0.0, radialSeg: lodSeg(10, 6), parent: animGroup }
      );
      if (pi === 0) markNamedPart(pole);
    }

    const lashGeo = wrapRibbonOnSurface(
      () => 0.058 * S,
      apexY - 0.055 * S,
      apexY + 0.065 * S,
      { turns: 4.5, samples: 44, thickness: 0.016 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round' }
    );
    const lashMesh = markNamedPart(makeMesh('tripod_rope_lashing', lashGeo, matRope));
    animGroup.add(lashMesh);
    lashGeo.dispose();

    const bailTopY = L.potY + L.potH * 0.5 + 0.145 * S;
    const chainTopY = apexY - 0.03 * S;
    const chainSpan = Math.max(0.18 * S, chainTopY - bailTopY);
    const linkCount = Math.max(4, Math.round(chainSpan / (0.068 * S)));
    const linkStep = chainSpan / linkCount;
    const linkGeo = new THREE.TorusGeometry(linkStep * 0.62, 0.009 * S, 6, 10);

    for (let ci = 0; ci < linkCount; ci++) {
      const link = makeMesh(`tripod_chain_link_${ci + 1}`, linkGeo, matIron);
      link.position.set(0, chainTopY - linkStep * (ci + 0.5), 0);
      link.scale.set(0.72, 1.12, 1.0);
      if (ci % 2 === 1) link.rotation.y = Math.PI * 0.5;
      animGroup.add(link);
    }
    linkGeo.dispose();

    // Cast-iron stew pot body
    const potGeo = makeLatheProfile([
      [0, 0],
      [L.rPot * 0.68, 0.012 * S],
      [L.rPot * 0.98, L.potH * 0.34],
      [L.rPot * 0.94, L.potH * 0.72],
      [L.rPot * 0.84, L.potH * 0.90],
      [L.rPot * 0.96, L.potH * 0.96],
      [L.rPot * 0.96, L.potH],
      [L.rPot * 0.80, L.potH],
      [L.rPot * 0.78, L.potH * 0.78],
      [0, L.potH * 0.76]
    ], lodSeg(18, 10));
    const potMesh = markNamedPart(makeMesh('campfire_stew_pot', potGeo, matIron));
    potMesh.position.set(0, L.potY - L.potH * 0.5, 0);
    animGroup.add(potMesh);
    potGeo.dispose();

    // Bubbling stew surface inside pot
    const stewGeo = makeLatheProfile([
      [0, 0], [L.rPot * 0.78, 0], [L.rPot * 0.76, 0.018 * S], [0, 0.024 * S]
    ], lodSeg(14, 8));
    const stewMesh = makeMesh('campfire_stew_surface', stewGeo, matStew);
    stewMesh.position.set(0, L.potY + L.potH * 0.34, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    // Side lug ears & arched bail handle
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`pot_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
      lug.position.set(sx * (L.rPot * 0.92), L.potY + L.potH * 0.42, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const bailPts = [];
    for (let bi = 0; bi <= 10; bi++) {
      const bt = bi / 10;
      const bAng = bt * Math.PI;
      bailPts.push([
        Math.cos(bAng) * (L.rPot * 0.96),
        L.potY + L.potH * 0.42 + Math.sin(bAng) * 0.165 * S,
        0
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.011 * S, lodSeg(14, 8), 6);
    const bailMesh = makeMesh('pot_bail_handle', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // Slightly ajar domed lid + brass knob
    const lidGeo = makeLatheProfile([
      [0, 0], [L.rPot * 0.88, 0], [L.rPot * 0.90, 0.016 * S],
      [L.rPot * 0.64, 0.048 * S], [L.rPot * 0.24, 0.064 * S], [0, 0.068 * S]
    ], lodSeg(16, 8));
    const potLid = markNamedPart(makeMesh('campfire_pot_lid', lidGeo, matIron));
    potLid.position.set(-0.042 * S, L.potY + L.potH * 0.48, -0.028 * S);
    potLid.rotation.set(0.14, 0.25, 0.20);
    animGroup.add(potLid);
    lidGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.012 * S, 0.018 * S],
      [0.026 * S, 0.028 * S], [0.024 * S, 0.044 * S], [0, 0.048 * S]
    ], lodSeg(12, 8));
    const lidKnob = makeMesh('pot_lid_knob', knobGeo, matBrass);
    lidKnob.position.set(0, 0.062 * S, 0);
    potLid.add(lidKnob);
    knobGeo.dispose();

    // Wooden ladle resting out of the open side of the pot
    const ladleHandle = makeStrutBetween(
      'pot_wooden_ladle',
      [0.02 * S, L.potY + L.potH * 0.26, 0.02 * S],
      [0.18 * S, L.potY + L.potH * 0.72, 0.14 * S],
      [0.011 * S, 0.014 * S],
      matWoodCut,
      { radialSeg: 8, parent: animGroup }
    );
    markNamedPart(ladleHandle);
  }

  // 6. Optional rustic seating log + enamel camp mug with decal badge
  if (hasSeatingLog) {
    const benchGroup = markNamedPart(mountPivotAtLocal('seating_log_anchor', animGroup, [L.benchX, 0, L.benchZ], null));
    benchGroup.rotation.y = -0.32;

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.12 * S, 0.016 * S, 1, 2.5));
    for (const [ci, cz] of [[1, -L.benchLen * 0.30], [2, L.benchLen * 0.30]]) {
      const chock = makeMesh(`seating_log_chock_${ci}`, chockGeo, matBark);
      chock.position.set(0, 0.055 * S, cz);
      benchGroup.add(chock);
    }
    chockGeo.dispose();

    const benchGeo = makeTaperedTube(
      [[0, L.benchCenterY, -L.benchLen * 0.5], [0.012 * S, L.benchCenterY + 0.008 * S, 0], [0, L.benchCenterY, L.benchLen * 0.5]],
      [L.rBench, L.rBench * 1.04, L.rBench * 0.96],
      lodSeg(12, 8),
      lodSeg(12, 8)
    );
    const benchMesh = markNamedPart(makeMesh('campfire_seating_log', benchGeo, matBark));
    benchGroup.add(benchMesh);
    benchGeo.dispose();

    const benchCapGeo = makeLatheProfile([
      [0, -0.008 * S], [L.rBench * 0.90, -0.008 * S], [L.rBench * 0.90, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(12, 8));
    for (const sz of [-1, 1]) {
      const bCap = makeMesh(`seating_log_cap_${sz > 0 ? 'f' : 'b'}`, benchCapGeo, matWoodCut);
      bCap.position.set(0, L.benchCenterY, sz * (L.benchLen * 0.5));
      bCap.rotation.x = Math.PI * 0.5;
      benchGroup.add(bCap);
    }
    benchCapGeo.dispose();

    // Enamel camp mug resting on the seating log
    const rMug = 0.052 * S;
    const mugH = 0.095 * S;
    const mugBaseY = L.benchCenterY + L.rBench * 0.95;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug * 0.96, 0], [rMug, mugH * 0.14],
      [rMug, mugH * 0.92], [rMug * 1.06, mugH],
      [rMug * 0.86, mugH], [rMug * 0.84, mugH * 0.16], [0, mugH * 0.14]
    ], lodSeg(14, 8));
    const mugMesh = markNamedPart(makeMesh('campfire_enamel_mug', mugGeo, matMug));
    mugMesh.position.set(0, mugBaseY, L.benchLen * 0.24);
    mugMesh.rotation.y = -0.65;
    benchGroup.add(mugMesh);
    mugGeo.dispose();

    const mugRim = makeMesh('campfire_mug_rim', new THREE.TorusGeometry(rMug * 0.96, 0.007 * S, 6, 14), matMugRim);
    mugRim.rotation.x = Math.PI * 0.5;
    mugRim.position.set(0, mugH * 0.97, 0);
    mugMesh.add(mugRim);

    const mugHandlePts = [
      [rMug * 0.92, mugH * 0.78, 0],
      [rMug * 1.48, mugH * 0.72, 0],
      [rMug * 1.48, mugH * 0.28, 0],
      [rMug * 0.92, mugH * 0.24, 0]
    ];
    const mugHandleGeo = makeTaperedTube(mugHandlePts, 0.009 * S, 10, 6);
    const mugHandle = makeMesh('campfire_mug_handle', mugHandleGeo, matMug);
    mugMesh.add(mugHandle);
    mugHandleGeo.dispose();

    const matMugDecal = makeCanvasDecal('mat_camp_mug_badge', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.20);
      ctx2d.lineTo(w * 0.72, h * 0.64);
      ctx2d.lineTo(w * 0.28, h * 0.64);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillRect(w * 0.46, h * 0.64, w * 0.08, h * 0.14);
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CAMP', w * 0.5, h * 0.89, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.04 });

    mountSurfaceDecal('campfire_mug_badge', mugMesh, matMugDecal, [rMug * 1.05, rMug * 1.05], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: mugMesh
    });
  }

  // 7. Rear-left kindling firewood bundle (adds rich back_34 & top_down storytelling detail)
  const rStick = 0.036 * S;
  const stickLen = 0.42 * S;
  const bundleOffsets = [
    [-rStick * 1.05, rStick, 0],
    [rStick * 1.05, rStick, 0],
    [0, rStick + rStick * Math.sqrt(3), 0]
  ];
  const bundleRoot = mountPivotAtLocal('kindling_bundle_anchor', animGroup, [L.kindlingX, 0, L.kindlingZ], null);
  bundleRoot.rotation.y = 0.72;

  for (let ki = 0; ki < bundleOffsets.length; ki++) {
    const [kx, ky] = bundleOffsets[ki];
    const kGeo = makeTaperedTube(
      [[kx, ky, -stickLen * 0.5], [kx, ky, stickLen * 0.5]],
      [rStick, rStick * 0.92],
      6,
      lodSeg(8, 6)
    );
    const kMesh = makeMesh(`campfire_kindling_${ki + 1}`, kGeo, matBark);
    bundleRoot.add(kMesh);
    kGeo.dispose();
  }

  const strapPts = [];
  const strapCy = rStick * 1.58;
  const strapRx = rStick * 2.15;
  const strapRy = rStick * 1.65;
  for (let si = 0; si < 14; si++) {
    const sa = (si / 14) * Math.PI * 2;
    strapPts.push([Math.cos(sa) * strapRx, strapCy + Math.sin(sa) * strapRy, 0]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 16, 6, { closed: true, profile: 'strap' });
  const strapMesh = markNamedPart(makeMesh('campfire_kindling_strap', strapGeo, matLeather));
  bundleRoot.add(strapMesh);
  strapGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('cooking_pot_slot', animGroup, [0, L.potY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('flame_vfx_origin', corePivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('side_prop_slot', animGroup, [-(L.rRing + L.rStoneBase + 0.24 * S), 0, L.rRing * 0.55], [0, 0.55, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_campfire_hearth',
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