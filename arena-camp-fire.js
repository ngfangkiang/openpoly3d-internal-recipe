// Asset: arena_camp_fire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized gladiator arena campfire with iron-banded stone hearth, sculpted embers/flames,
// optional forged cooking tripod & kettle, and asymmetric log bench + arena buckler + firewood stack.

export const meta = {
  id: 'arena_camp_fire',
  name: 'Arena Camp Fire',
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
  affordances: ['placeable_floor', 'light_source', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['arena', 'campfire', 'fire', 'brazier', 'outdoor', 'camping', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center hearth anchor above logs for cooking vessels or ambient fire VFX',
    slot_1: 'Front-left perimeter camp anchor for bedrolls, packs, or weapon props',
    slot_2: 'Front-right perimeter camp anchor for crates, lanterns, or camp supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_stone',
      options: ['gladiator_stone', 'iron_hearth', 'volcanic_arena']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.45,
      max: 0.78,
      step: 0.03
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShieldBench: {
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
      label: 'Gladiator Camp Hearth',
      values: { colorway: 'gladiator_stone', accentColor: '', ringRadius: 0.58, hasCookingTripod: true, hasShieldBench: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Firepit',
      values: { colorway: 'iron_hearth', accentColor: '', ringRadius: 0.45, hasCookingTripod: false, hasShieldBench: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arena War-Fire',
      values: { colorway: 'volcanic_arena', accentColor: '', ringRadius: 0.78, hasCookingTripod: true, hasShieldBench: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Blaze',
      values: { colorway: 'volcanic_arena', accentColor: '#FF7A1A', ringRadius: 0.61, hasCookingTripod: true, hasShieldBench: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Iron Hearth',
      values: { colorway: 'iron_hearth', accentColor: '#00E5FF', ringRadius: 0.67, hasCookingTripod: false, hasShieldBench: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'camp_cooking_cauldron',
    'arena_banner_stand',
    'iron_spit_roast_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_stone', 'iron_hearth', 'volcanic_arena'], 'gladiator_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.45, 0.78, 0.58);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const hasShieldBench = options.hasShieldBench !== undefined ? Boolean(options.hasShieldBench) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, hasCookingTripod, hasShieldBench, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    gladiator_stone: {
      stone: '#8C857B', plinth: '#726C64', ash: '#383432',
      wood: '#8D5B34', charred: '#3A2A22', iron: '#3C434D', brass: '#D4A24C',
      leather: '#5A3A22', ember: '#FF5A1F', flameInner: '#FFE066', flameOuter: '#FF8C1A'
    },
    iron_hearth: {
      stone: '#6D7682', plinth: '#545C66', ash: '#2D3138',
      wood: '#785032', charred: '#2E231D', iron: '#343B46', brass: '#C49A48',
      leather: '#4B3220', ember: '#FF6B2B', flameInner: '#FFF0A0', flameOuter: '#FF9E2C'
    },
    volcanic_arena: {
      stone: '#524D52', plinth: '#3E3A40', ash: '#262226',
      wood: '#6E4528', charred: '#261C18', iron: '#2F333B', brass: '#E0A43B',
      leather: '#542D1E', ember: '#FF3B1F', flameInner: '#FFD24C', flameOuter: '#FF5E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_stone;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameInnerHex = accentColor ? resolveHex(accentColor, pal.flameInner) : pal.flameInner;

  const S = scaleVal;
  const rRing = ringRadius * S;
  const plinthH = 0.052 * S;
  const rPlinth = rRing + 0.165 * S;
  const stoneW = (2 * Math.PI * rRing) / 10 * 0.90;
  const stoneH = 0.175 * S;
  const stoneD = 0.155 * S;
  const ashTopY = plinthH + 0.082 * S;
  const flameBaseY = ashTopY - 0.015 * S;
  const flameH = 0.44 * S;
  const flameTopY = flameBaseY + flameH;
  const tripodApexY = 1.18 * S;
  const rTripodBase = rRing + stoneD * 0.62;
  const potY = flameBaseY + 0.48 * S;
  const rPot = 0.155 * S;
  const rLog = 0.052 * S;
  const rShield = 0.235 * S;

  const L = strictLayout({
    S, rRing, plinthH, rPlinth, stoneW, stoneH, stoneD,
    ashTopY, flameBaseY, flameH, flameTopY,
    tripodApexY, rTripodBase, potY, rPot, rLog, rShield,
    hasCookingTripod, hasShieldBench
  });

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_hearth_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matAsh = makeMat('mat_ash_bed', 'primary_surface', {
    color: pal.ash, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_firewood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matCharred = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.charred, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.60 : 0.50,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.50,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_flame_inner', 'emissive_core', {
    color: flameInnerHex, roughness: 0.18, metalness: 0.0,
    emissive: flameInnerHex, emissiveIntensity: nightMode ? 1.85 : 0.80,
    dayEmissive: flameInnerHex, dayEmissiveIntensity: 0.80,
    nightEmissive: flameInnerHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameOuterHex, roughness: 0.22, metalness: 0.0,
    emissive: flameOuterHex, emissiveIntensity: nightMode ? 1.45 : 0.48,
    dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.48,
    nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_stone;
    const eHex = rHex(applied.accentColor, p.ember);
    const foHex = rHex(applied.accentColor, p.flameOuter);
    const fiHex = applied.accentColor ? rHex(applied.accentColor, p.flameInner) : p.flameInner;
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_plinth) matByName.mat_hearth_plinth.color.set(p.plinth);
    if (matByName.mat_ash_bed) matByName.mat_ash_bed.color.set(p.ash);
    if (matByName.mat_firewood) matByName.mat_firewood.color.set(p.wood);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.charred);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.50);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.60);
    }
    if (matByName.mat_flame_inner) {
      matByName.mat_flame_inner.color.set(fiHex);
      setDayEmissive(matByName.mat_flame_inner, fiHex, 0.80);
      setNightEmissive(matByName.mat_flame_inner, fiHex, 1.85);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(foHex);
      setDayEmissive(matByName.mat_flame_outer, foHex, 0.48);
      setNightEmissive(matByName.mat_flame_outer, foHex, 1.45);
    }
  });

  // 1. Stepped octagonal arena flagstone plinth & sculpted ash bed
  const hearthGroup = makeGroup('hearth_base_group');
  animGroup.add(hearthGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.68],
    [L.rPlinth - 0.025 * S, L.plinthH],
    [0, L.plinthH]
  ], 10)));
  const plinthMesh = markNamedPart(makeMesh('arena_hearth_plinth', plinthGeo, matPlinth));
  hearthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rRing * 0.84, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.plinthH + 0.015 * S, 0);
  hearthGroup.add(ashMesh);
  ashGeo.dispose();

  // 2. Ring of 10 carved arena hearth stones + forged iron retaining band + riveted clamps
  const stoneCount = 10;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + 0.14;
    const hJitter = 0.90 + (i % 3) * 0.09 + (rand() - 0.5) * 0.06;
    const wJitter = 0.94 + (rand() - 0.5) * 0.08;
    const sH = L.stoneH * hJitter;
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(L.stoneW * wJitter, sH, L.stoneD, 0.026 * S, 1, 2.6, 0.90)
    ));
    const stone = makeMesh(`hearth_stone_${i + 1}`, sGeo, matStone);
    stone.position.set(
      Math.sin(ang) * L.rRing,
      L.plinthH + sH * 0.5 - 0.016 * S,
      Math.cos(ang) * L.rRing
    );
    stone.rotation.set(
      (rand() - 0.5) * 0.06,
      ang,
      (rand() - 0.5) * 0.06
    );
    hearthGroup.add(stone);
    sGeo.dispose();
  }

  const bandPts = [];
  const bandSegs = 20;
  const rBand = L.rRing + L.stoneD * 0.46;
  const bandY = L.plinthH + L.stoneH * 0.44;
  for (let i = 0; i < bandSegs; i++) {
    const a = (i / bandSegs) * Math.PI * 2;
    bandPts.push([Math.sin(a) * rBand, bandY, Math.cos(a) * rBand]);
  }
  const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.018 * S, 24, 6, {
    closed: true, profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0]
  }));
  const bandMesh = markNamedPart(makeMesh('arena_iron_ring_band', bandGeo, matIron));
  hearthGroup.add(bandMesh);
  bandGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.044 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.PI * 0.2;
    const clampMesh = makeMesh(`hearth_iron_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(Math.sin(a) * (rBand + 0.006 * S), bandY, Math.cos(a) * (rBand + 0.006 * S));
    clampMesh.rotation.y = a;
    hearthGroup.add(clampMesh);

    const rivetMesh = makeMesh(`hearth_brass_rivet_${i + 1}`, rivetGeo, matBrass);
    rivetMesh.position.set(Math.sin(a) * (rBand + 0.028 * S), bandY, Math.cos(a) * (rBand + 0.028 * S));
    hearthGroup.add(rivetMesh);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Front arena plaque with crisp canvas crest decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.125 * S, 0.036 * S, 0.009 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('arena_hearth_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.plinthH + L.stoneH * 0.48, rBand + 0.018 * S);
  hearthGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('arena_plaque_crest', plaqueMesh, matPlaqueDecal, [0.20 * S, 0.095 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: hearthGroup
  });

  // 3. Criss-crossed split firewood logs & glowing ember bed
  const logLen = L.rRing * 1.18;
  const logGeo = makeLatheProfile([
    [0, -logLen * 0.5],
    [L.rLog * 0.88, -logLen * 0.5],
    [L.rLog * 1.02, -logLen * 0.18],
    [L.rLog * 0.94, logLen * 0.20],
    [L.rLog * 0.78, logLen * 0.5],
    [0, logLen * 0.5]
  ], 8);
  const charTipGeo = makeLatheProfile([
    [0, 0],
    [L.rLog * 0.84, 0],
    [L.rLog * 0.72, logLen * 0.24],
    [0, logLen * 0.26]
  ], 8);

  const logCount = 6;
  for (let i = 0; i < logCount; i++) {
    const a = (i / logCount) * Math.PI * 2 + 0.32;
    const isUpper = i % 2 === 1;
    const rDist = L.rRing * (isUpper ? 0.34 : 0.42);
    const logMesh = makeMesh(`firewood_log_${i + 1}`, logGeo, matWood);
    logMesh.position.set(
      Math.sin(a) * rDist,
      L.ashTopY + (isUpper ? 0.095 : 0.032) * S,
      Math.cos(a) * rDist
    );
    logMesh.rotation.set(
      (isUpper ? 0.96 : 1.24) + (rand() - 0.5) * 0.08,
      a,
      (rand() - 0.5) * 0.12
    );
    animGroup.add(logMesh);

    const charTip = makeMesh(`firewood_char_tip_${i + 1}`, charTipGeo, matCharred);
    charTip.position.set(
      Math.sin(a) * (rDist * 0.42),
      L.ashTopY + (isUpper ? 0.14 : 0.055) * S,
      Math.cos(a) * (rDist * 0.42)
    );
    charTip.rotation.copy(logMesh.rotation);
    animGroup.add(charTip);
  }
  logGeo.dispose();
  charTipGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.18;
    const rE = L.rRing * (0.16 + (i % 3) * 0.12);
    const ember = makeMesh(`hearth_ember_${i + 1}`, emberGeo, matEmber, false);
    ember.position.set(Math.sin(a) * rE, L.ashTopY + 0.008 * S, Math.cos(a) * rE);
    ember.scale.set(1.15, 0.68, 0.95);
    ember.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 4. Stylized sculpted flame core under standard core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { bobAmpMeters: 0.02, bobHz: 1.6 }
  }));

  const innerFlameGeo = makeTaperedTube([
    [0, 0, 0],
    [0.015 * S, L.flameH * 0.28, -0.01 * S],
    [-0.018 * S, L.flameH * 0.62, 0.012 * S],
    [0.008 * S, L.flameH * 0.96, 0]
  ], [0.068 * S, 0.088 * S, 0.048 * S, 0.006 * S], 12, 8);
  const innerFlame = markNamedPart(makeMesh('flame_core_tongue', innerFlameGeo, matFlameInner, false));
  corePivot.add(innerFlame);
  innerFlameGeo.dispose();

  const petalCount = 4;
  for (let i = 0; i < petalCount; i++) {
    const a = (i / petalCount) * Math.PI * 2 + 0.4;
    const hScale = 0.72 + (i % 2) * 0.18;
    const pGeo = makeTaperedTube([
      [Math.sin(a) * 0.075 * S, 0, Math.cos(a) * 0.075 * S],
      [Math.sin(a) * 0.115 * S, L.flameH * 0.30 * hScale, Math.cos(a) * 0.115 * S],
      [Math.sin(a + 0.35) * 0.065 * S, L.flameH * 0.66 * hScale, Math.cos(a + 0.35) * 0.065 * S],
      [Math.sin(a + 0.60) * 0.020 * S, L.flameH * 0.92 * hScale, Math.cos(a + 0.60) * 0.020 * S]
    ], [0.045 * S, 0.062 * S, 0.036 * S, 0.005 * S], 10, 7);
    const petal = makeMesh(`flame_outer_petal_${i + 1}`, pGeo, matFlameOuter, false);
    corePivot.add(petal);
    pGeo.dispose();
  }

  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  for (const [si, sx, sy, sz] of [[1, -0.07, 0.48, 0.05], [2, 0.09, 0.56, -0.06], [3, -0.02, 0.64, -0.04]]) {
    const spark = makeMesh(`flame_spark_${si}`, sparkGeo, matFlameInner, false);
    spark.position.set(sx * S, sy * S, sz * S);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // 5. Optional forged iron cooking tripod + arena stew kettle
  if (L.hasCookingTripod) {
    const tripodGroup = makeGroup('cooking_tripod_group');
    animGroup.add(tripodGroup);

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.095 * S, 0.012 * S, 1, 2.8));
    const apexPos = [0, L.tripodApexY, 0];
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI * 0.16;
      const fx = Math.sin(a) * L.rTripodBase;
      const fz = Math.cos(a) * L.rTripodBase;
      const footPad = makeMesh(`tripod_foot_pad_${i + 1}`, footPadGeo, matIron);
      footPad.position.set(fx, 0.024 * S, fz);
      footPad.rotation.y = a;
      tripodGroup.add(footPad);

      makeStrutBetween(`tripod_leg_${i + 1}`, [fx, 0.025 * S, fz], apexPos, [0.022 * S, 0.016 * S], matIron, {
        embed: 0.018 * S, radialSeg: 8, parent: tripodGroup
      });
    }
    footPadGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.045 * S],
      [0.056 * S, -0.045 * S],
      [0.064 * S, 0],
      [0.048 * S, 0.055 * S],
      [0.016 * S, 0.115 * S],
      [0, 0.135 * S]
    ], 10));
    const apexCollar = markNamedPart(makeMesh('tripod_apex_finial', collarGeo, matBrass));
    apexCollar.position.set(0, L.tripodApexY, 0);
    tripodGroup.add(apexCollar);
    collarGeo.dispose();

    const potRimY = L.potY + 0.16 * S;
    const bailTopY = potRimY + 0.12 * S;
    makeStrutBetween('kettle_chain_stem', [0, L.tripodApexY - 0.02 * S, 0], [0, bailTopY, 0], 0.010 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: tripodGroup
    });

    const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 10);
    for (let li = 0; li < 4; li++) {
      const t = (li + 0.5) / 4;
      const ly = bailTopY + (L.tripodApexY - 0.04 * S - bailTopY) * t;
      const link = makeMesh(`kettle_chain_link_${li + 1}`, linkGeo, matIron);
      link.position.set(0, ly, 0);
      link.rotation.y = (li % 2) * (Math.PI * 0.5);
      tripodGroup.add(link);
    }
    linkGeo.dispose();

    const kettleGeo = makeLatheProfile([
      [0, 0],
      [L.rPot * 0.72, 0.008 * S],
      [L.rPot * 1.04, 0.075 * S],
      [L.rPot * 0.96, 0.138 * S],
      [L.rPot * 1.08, 0.162 * S],
      [L.rPot * 0.92, 0.162 * S],
      [L.rPot * 0.86, 0.135 * S],
      [0, 0.135 * S]
    ], 14);
    const kettleMesh = markNamedPart(makeMesh('arena_stew_kettle', kettleGeo, matIron));
    kettleMesh.position.set(0, L.potY, 0);
    tripodGroup.add(kettleMesh);
    kettleGeo.dispose();

    const stewGeo = makeLatheProfile([
      [0, 0],
      [L.rPot * 0.85, 0],
      [L.rPot * 0.85, 0.012 * S],
      [0, 0.012 * S]
    ], 12);
    const stewMesh = makeMesh('kettle_stew_surface', stewGeo, matEmber, false);
    stewMesh.position.set(0, L.potY + 0.134 * S, 0);
    tripodGroup.add(stewMesh);
    stewGeo.dispose();

    const bailPts = [
      [-L.rPot * 1.02, potRimY - 0.01 * S, 0],
      [-L.rPot * 0.78, bailTopY - 0.025 * S, 0],
      [0, bailTopY, 0],
      [L.rPot * 0.78, bailTopY - 0.025 * S, 0],
      [L.rPot * 1.02, potRimY - 0.01 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.011 * S, 12, 6);
    const bailMesh = makeMesh('kettle_bail_handle', bailGeo, matBrass);
    tripodGroup.add(bailMesh);
    bailGeo.dispose();

    addAutoCollider(tripodGroup, {
      name: 'col_tripod_frame',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 6. Optional asymmetric arena camp cluster: split-log bench + stacked firewood + leaned arena buckler
  if (L.hasShieldBench) {
    const clusterGroup = makeGroup('arena_camp_cluster');
    animGroup.add(clusterGroup);

    // Split-log camp bench on back-left perimeter (sum-of-radii spaced clear of hearth)
    const benchDist = L.rPlinth + 0.30 * S;
    const benchAng = -Math.PI * 0.68;
    const benchGroup = makeGroup('camp_log_bench');
    benchGroup.position.set(Math.sin(benchAng) * benchDist, 0, Math.cos(benchAng) * benchDist);
    benchGroup.rotation.y = benchAng;
    clusterGroup.add(benchGroup);

    const benchW = 0.74 * S;
    const benchSeatH = 0.25 * S;
    const benchBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, benchSeatH - 0.04 * S, 0.20 * S, 0.016 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const blk = makeMesh(`bench_support_${sx > 0 ? 'l' : 'r'}`, benchBlockGeo, matWood);
      blk.position.set(sx * (benchW * 0.34), (benchSeatH - 0.04 * S) * 0.5, 0);
      benchGroup.add(blk);
    }
    benchBlockGeo.dispose();

    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.11 * S, 0.25 * S, 0.028 * S, 1, 2.4));
    const seatMesh = markNamedPart(makeMesh('camp_bench_seat', seatGeo, matWood));
    seatMesh.position.set(0, benchSeatH, 0);
    benchGroup.add(seatMesh);
    seatGeo.dispose();

    const benchStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.122 * S, 0.264 * S, 0.008 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`bench_iron_strap_${sx > 0 ? 'l' : 'r'}`, benchStrapGeo, matIron);
      strap.position.set(sx * (benchW * 0.38), benchSeatH, 0);
      benchGroup.add(strap);
    }
    benchStrapGeo.dispose();

    // Reserve firewood stack (3-log pyramid analytically computed) on right perimeter
    const stackDist = L.rPlinth + 0.24 * S;
    const stackAng = Math.PI * 0.44;
    const stackGroup = makeGroup('reserve_firewood_stack');
    stackGroup.position.set(Math.sin(stackAng) * stackDist, 0, Math.cos(stackAng) * stackDist);
    stackGroup.rotation.y = stackAng + 0.35;
    clusterGroup.add(stackGroup);

    const rStackLog = 0.048 * S;
    const stackLen = 0.42 * S;
    const stackLogGeo = makeLatheProfile([
      [0, -stackLen * 0.5],
      [rStackLog, -stackLen * 0.5],
      [rStackLog * 1.04, 0],
      [rStackLog * 0.96, stackLen * 0.5],
      [0, stackLen * 0.5]
    ], 8);
    const yRow1 = rStackLog;
    const yRow2 = rStackLog + rStackLog * Math.sqrt(3);
    const stackOffsets = [
      [-rStackLog * 1.04, yRow1],
      [rStackLog * 1.04, yRow1],
      [0, yRow2]
    ];
    for (let i = 0; i < stackOffsets.length; i++) {
      const [lx, ly] = stackOffsets[i];
      const sLog = makeMesh(`reserve_log_${i + 1}`, stackLogGeo, matWood);
      sLog.rotation.x = Math.PI * 0.5;
      sLog.position.set(lx, ly, 0);
      stackGroup.add(sLog);
    }
    stackLogGeo.dispose();

    const bundleStrapPts = [
      [-rStackLog * 2.10, yRow1 * 0.45, 0],
      [rStackLog * 2.10, yRow1 * 0.45, 0],
      [rStackLog * 1.25, yRow2 + rStackLog * 0.92, 0],
      [-rStackLog * 1.25, yRow2 + rStackLog * 0.92, 0]
    ];
    const bundleStrapGeo = makeTaperedTube(bundleStrapPts, 0.012 * S, 16, 6, {
      closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1]
    });
    const bundleStrap = makeMesh('reserve_log_leather_strap', bundleStrapGeo, matLeather);
    stackGroup.add(bundleStrap);
    bundleStrapGeo.dispose();

    // Leaned round arena buckler resting against front-right hearth stone
    const shieldAng = Math.PI * 0.24;
    const shieldTilt = -0.34;
    const shieldDist = rBand + 0.105 * S;
    const shieldGroup = makeGroup('arena_buckler_group');
    shieldGroup.position.set(
      Math.sin(shieldAng) * shieldDist,
      L.rShield * Math.cos(Math.abs(shieldTilt)) + 0.006 * S,
      Math.cos(shieldAng) * shieldDist
    );
    shieldGroup.rotation.set(shieldTilt, shieldAng, 0);
    clusterGroup.add(shieldGroup);

    const shieldDiskGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rShield * 0.92, -0.016 * S],
      [L.rShield, 0],
      [L.rShield, 0.018 * S],
      [L.rShield * 0.86, 0.024 * S],
      [0, 0.028 * S]
    ], 16);
    const shieldDisk = markNamedPart(makeMesh('arena_buckler_disk', shieldDiskGeo, matWood));
    shieldDisk.rotation.x = Math.PI * 0.5;
    shieldGroup.add(shieldDisk);
    shieldDiskGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield, 0.016 * S, 8, 18);
    const shieldRim = makeMesh('arena_buckler_rim', shieldRimGeo, matIron);
    shieldGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const bossGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.056 * S, 0.036 * S],
      [0.024 * S, 0.058 * S],
      [0, 0.064 * S]
    ], 12);
    const shieldBoss = makeMesh('arena_buckler_boss', bossGeo, matBrass);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0, 0.022 * S);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_buckler_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, h * 0.22);
      ctx2d.lineTo(w * 0.78, h * 0.78);
      ctx2d.moveTo(w * 0.78, h * 0.22);
      ctx2d.lineTo(w * 0.22, h * 0.78);
      ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.12 });
    mountSurfaceDecal('arena_buckler_crest', shieldDisk, matShieldDecal, [L.rShield * 1.48, L.rShield * 1.48], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: shieldGroup
    });

    addAutoCollider(benchGroup, {
      name: 'col_camp_bench',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 7. Standard sockets & primary hearth collider
  addSocket('top_stack', animGroup, [0, L.flameTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.rPlinth - 0.14 * S, 0, L.rPlinth * 0.58], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rPlinth + 0.14 * S, 0, L.rPlinth * 0.58], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hearthGroup, {
    name: 'col_hearth_base',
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