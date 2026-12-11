// Asset: cleansing_pool_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sanctuary purification font with hollowed lathe stone bowl, luminous water, bronze spout stele, flanking lanterns & floating lotus core.

export const meta = {
  id: 'cleansing_pool_basin',
  name: 'Cleansing Pool Basin',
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
  affordances: ['placeable_floor', 'healing_fountain', 'interactive_shrine', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shrine', 'basin', 'fountain', 'cleansing', 'water', 'sanctuary', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the cleansing water surface for healing aura VFX or floating relics',
    front_entry: 'Front ground approach point where characters kneel or interact with the basin',
    top_stack: 'Front stone rim ledge for placing candles, incense, or small ritual offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'temple_jade',
      options: ['temple_jade', 'sunlit_marble', 'obsidian_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.82,
      step: 0.04
    },
    hasLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLadleAndSpout: {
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
      label: 'Temple Jade Cleansing Basin',
      values: { colorway: 'temple_jade', accentColor: '', basinRadius: 0.62, hasLanterns: true, hasLadleAndSpout: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chapel Font',
      values: { colorway: 'sunlit_marble', accentColor: '', basinRadius: 0.46, hasLanterns: false, hasLadleAndSpout: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Sanctum Pool',
      values: { colorway: 'sunlit_marble', accentColor: '#00E5FF', basinRadius: 0.82, hasLanterns: true, hasLadleAndSpout: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Obsidian Shrine',
      values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', basinRadius: 0.66, hasLanterns: true, hasLadleAndSpout: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Amber Ritual Basin',
      values: { colorway: 'temple_jade', accentColor: '#FF9E2C', basinRadius: 0.74, hasLanterns: false, hasLadleAndSpout: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sanctuary_incense_brazier',
    'carved_stone_offering_pedestal',
    'bamboo_ritual_water_ladle',
    'mossy_shrine_lantern_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['temple_jade', 'sunlit_marble', 'obsidian_sanctum'], 'temple_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.46, 0.82, 0.62);
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const hasLadleAndSpout = options.hasLadleAndSpout !== undefined ? Boolean(options.hasLadleAndSpout) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasLanterns, hasLadleAndSpout, nightMode, scale: scaleVal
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
    temple_jade: {
      stone: '#7E8A87',
      stoneTrim: '#5C6966',
      bronze: '#C99A4E',
      wood: '#9C6B3F',
      water: '#48D1CC',
      core: '#00E5FF',
      pebble: '#697279',
      lantern: '#FF9E2C'
    },
    sunlit_marble: {
      stone: '#D6D2C8',
      stoneTrim: '#A8A294',
      bronze: '#D4A24C',
      wood: '#8C5E36',
      water: '#5CCBF5',
      core: '#38BDF8',
      pebble: '#8E8A82',
      lantern: '#FFB347'
    },
    obsidian_sanctum: {
      stone: '#464C58',
      stoneTrim: '#313742',
      bronze: '#B88D48',
      wood: '#6E4726',
      water: '#36B8C8',
      core: '#00E5FF',
      pebble: '#3D434E',
      lantern: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.temple_jade;
  const coreHex = resolveHex(accentColor, pal.core);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rInner = rBasin * 0.80;
  const rPlinth = rBasin * 1.18;
  const rPlinthUpper = rBasin * 0.96;
  const rPedestal = rBasin * 0.44;
  const plinthLowerH = 0.085 * S;
  const plinthUpperH = 0.075 * S;
  const yPlinthTop = plinthLowerH + plinthUpperH;
  const pedestalH = 0.36 * S;
  const yBowlBot = yPlinthTop + pedestalH - 0.02 * S;
  const bowlH = 0.36 * S;
  const yRim = yBowlBot + bowlH;
  const yFloor = yBowlBot + 0.10 * S;
  const yWater = yRim - 0.055 * S;
  const rWater = rInner * 0.975;
  const steleW = Math.min(rBasin * 0.72, 0.48 * S);
  const steleH = 0.56 * S;
  const steleD = 0.14 * S;
  const steleZ = -(rBasin + steleD * 0.32);

  const L = strictLayout({
    S, rBasin, rInner, rPlinth, rPlinthUpper, rPedestal,
    plinthLowerH, plinthUpperH, yPlinthTop, pedestalH,
    yBowlBot, bowlH, yRim, yFloor, yWater, rWater,
    steleW, steleH, steleD, steleZ,
    hasLanterns, hasLadleAndSpout
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_basin_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_basin_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matPebble = makeMat('mat_basin_pebble', 'primary_surface', {
    color: pal.pebble,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWater = makeMat('mat_cleansing_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.32 : 0.08,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_purification_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: lanternHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: lanternHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: lanternHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: lanternHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matWater, {
    scrollUV: [0.02, 0.06],
    pulseHz: 0.45,
    pulseAmpRange: [0.85, 1.15]
  });
  registerMaterialEffect(matCore, {
    pulseHz: 0.75,
    pulseAmpRange: [0.82, 1.22]
  });

  const matRuneDecal = makeCanvasDecal('mat_basin_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.45;
    ctx2d.fillStyle = '#384148';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.44);
    ctx2d.quadraticCurveTo(cx + rOuter * 0.34, cy + rOuter * 0.08, cx, cy + rOuter * 0.38);
    ctx2d.quadraticCurveTo(cx - rOuter * 0.34, cy + rOuter * 0.08, cx, cy - rOuter * 0.44);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      const wy = cy + rOuter * (0.24 + i * 0.14);
      const ww = rOuter * (0.36 - i * 0.08);
      ctx2d.beginPath();
      ctx2d.moveTo(cx - ww, wy);
      ctx2d.quadraticCurveTo(cx, wy + 8, cx + ww, wy);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.22,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.temple_jade;
    const cHex = rHex(applied.accentColor, p.core);
    const lHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_trim) matByName.mat_basin_trim.color.set(p.stoneTrim);
    if (matByName.mat_basin_bronze) matByName.mat_basin_bronze.color.set(p.bronze);
    if (matByName.mat_ladle_wood) matByName.mat_ladle_wood.color.set(p.wood);
    if (matByName.mat_basin_pebble) matByName.mat_basin_pebble.color.set(p.pebble);
    if (matByName.mat_cleansing_water) {
      matByName.mat_cleansing_water.color.set(p.water);
      setDayEmissive(matByName.mat_cleansing_water, cHex, 0.08);
      setNightEmissive(matByName.mat_cleansing_water, cHex, 0.32);
    }
    if (matByName.mat_purification_core) {
      matByName.mat_purification_core.color.set(cHex);
      setDayEmissive(matByName.mat_purification_core, cHex, 0.28);
      setNightEmissive(matByName.mat_purification_core, cHex, 1.55);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_glow, lHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, lHex, 1.45);
    }
    if (matByName.mat_basin_rune_decal) {
      setDayEmissive(matByName.mat_basin_rune_decal, cHex, 0.12);
      setNightEmissive(matByName.mat_basin_rune_decal, cHex, 0.85);
    }
  });

  const segMain = lodSeg(24, 14);
  const segRing = lodSeg(20, 12);

  // 1. Stepped Stone Plinth (two non-coplanar chamfered octagonal tiers)
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthLowerH * 0.72],
    [L.rPlinth * 0.96, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8));
  const plinthLowerMesh = markNamedPart(makeMesh('basin_plinth_lower', plinthLowerGeo, matStoneTrim));
  plinthLowerMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthLowerMesh);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthLowerH - 0.01 * S],
    [L.rPlinthUpper, L.plinthLowerH - 0.01 * S],
    [L.rPlinthUpper, L.yPlinthTop - 0.016 * S],
    [L.rPlinthUpper * 0.94, L.yPlinthTop],
    [0, L.yPlinthTop]
  ], 8));
  const plinthUpperMesh = markNamedPart(makeMesh('basin_plinth_upper', plinthUpperGeo, matStone));
  plinthUpperMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpperMesh);
  plinthUpperGeo.dispose();

  // 2. Sculpted Pedestal Column
  const pedestalGeo = makeLatheProfile([
    [0, L.yPlinthTop - 0.015 * S],
    [L.rPedestal * 1.18, L.yPlinthTop - 0.015 * S],
    [L.rPedestal * 1.14, L.yPlinthTop + 0.045 * S],
    [L.rPedestal * 0.92, L.yPlinthTop + 0.09 * S],
    [L.rPedestal * 0.80, L.yPlinthTop + L.pedestalH * 0.50],
    [L.rPedestal * 0.95, L.yPlinthTop + L.pedestalH * 0.82],
    [L.rPedestal * 1.24, L.yBowlBot + 0.03 * S],
    [0, L.yBowlBot + 0.03 * S]
  ], segMain);
  const pedestalMesh = markNamedPart(makeMesh('basin_pedestal', pedestalGeo, matStone));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  // 3. Watertight Hollowed Stone Basin Bowl
  const bowlGeo = makeLatheProfile([
    [0, L.yBowlBot],
    [L.rPedestal * 1.18, L.yBowlBot],
    [L.rBasin * 0.72, L.yBowlBot + L.bowlH * 0.16],
    [L.rBasin * 0.96, L.yBowlBot + L.bowlH * 0.48],
    [L.rBasin * 1.04, L.yRim - 0.045 * S],
    [L.rBasin * 1.06, L.yRim - 0.014 * S],
    [L.rBasin * 0.99, L.yRim + 0.018 * S],
    [L.rInner * 1.05, L.yRim + 0.018 * S],
    [L.rInner, L.yRim - 0.012 * S],
    [L.rInner * 0.94, L.yWater - 0.02 * S],
    [L.rInner * 0.76, L.yFloor + 0.035 * S],
    [L.rInner * 0.52, L.yFloor],
    [0, L.yFloor]
  ], segMain);
  const bowlMesh = markNamedPart(makeMesh('basin_bowl', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 4. Pedestal Buttress Ribs & Rim Bronze Brackets (4 diagonal diagonals at ±45°, ±135°)
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [L.rBasin * 0.36, 0],
    [L.rBasin * 0.30, L.pedestalH * 0.22],
    [L.rBasin * 0.24, L.pedestalH * 0.62],
    [L.rBasin * 0.44, L.pedestalH + 0.05 * S],
    [0, L.pedestalH + 0.05 * S]
  ], 0.068 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.105 * S, 0.115 * S, 0.016 * S, 2, 2.3));
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (const [idx, ang] of diagAngles.entries()) {
    const rib = makeMesh(`pedestal_rib_${idx + 1}`, ribGeo, matStoneTrim);
    rib.position.set(
      Math.cos(ang) * (L.rPedestal * 0.76),
      L.yPlinthTop - 0.01 * S,
      Math.sin(ang) * (L.rPedestal * 0.76)
    );
    rib.rotation.y = -ang;
    animGroup.add(rib);

    const bDist = L.rBasin * 1.00;
    const bracket = makeMesh(`rim_bracket_${idx + 1}`, bracketGeo, matBronze);
    bracket.position.set(Math.cos(ang) * bDist, L.yRim - 0.025 * S, Math.sin(ang) * bDist);
    bracket.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(bracket);

    const rDist = L.rBasin * 1.06;
    const rivet = makeMesh(`rim_rivet_${idx + 1}`, rivetGeo, matBronze);
    rivet.position.set(Math.cos(ang) * rDist, L.yRim - 0.025 * S, Math.sin(ang) * rDist);
    animGroup.add(rivet);
  }
  ribGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Carved Rune Medallion Boss & Decal
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.075 * S, 0.024 * S, 2, 2.3));
  const frontBoss = markNamedPart(makeMesh('front_boss', bossGeo, matStoneTrim));
  frontBoss.position.set(0, L.yBowlBot + L.bowlH * 0.58, L.rBasin * 0.99);
  animGroup.add(frontBoss);
  bossGeo.dispose();

  mountSurfaceDecal('basin_front_medallion', frontBoss, matRuneDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Luminous Cleansing Water Surface & Concentric Ripple Ring
  const waterGeo = makeLatheProfile([
    [0, L.yWater - 0.012 * S],
    [L.rWater, L.yWater - 0.012 * S],
    [L.rWater, L.yWater],
    [L.rWater * 0.62, L.yWater + 0.004 * S],
    [L.rWater * 0.30, L.yWater - 0.002 * S],
    [0, L.yWater + 0.003 * S]
  ], segMain);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleGeo = new THREE.TorusGeometry(L.rWater * 0.56, 0.011 * S, 8, segRing);
  rippleGeo.rotateX(Math.PI * 0.5);
  const rippleMesh = markNamedPart(makeMesh('water_ripple_ring', rippleGeo, matCore, false));
  rippleMesh.position.set(0, L.yWater + 0.008 * S, 0);
  animGroup.add(rippleMesh);
  rippleGeo.dispose();

  // 7. Floating Purification Lotus & Energy Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yWater + 0.024 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.6 }
  }));

  const lotusPadGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.115 * S, -0.014 * S],
    [0.125 * S, 0.004 * S],
    [0.08 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  const lotusBase = markNamedPart(makeMesh('lotus_base', lotusPadGeo, matStoneTrim));
  corePivot.add(lotusBase);
  lotusPadGeo.dispose();

  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.036 * S, 0.026 * S],
    [0.028 * S, 0.075 * S],
    [0, 0.102 * S],
    [-0.028 * S, 0.075 * S],
    [-0.036 * S, 0.026 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  for (let i = 0; i < 6; i++) {
    const pAng = (i / 6) * Math.PI * 2;
    const petal = makeMesh(`lotus_petal_${i + 1}`, petalGeo, matStone);
    petal.position.set(Math.cos(pAng) * 0.042 * S, 0.006 * S, Math.sin(pAng) * 0.042 * S);
    petal.rotation.order = 'YXZ';
    petal.rotation.y = -pAng + Math.PI * 0.5;
    petal.rotation.x = 0.62;
    corePivot.add(petal);
  }
  petalGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const coreCrystal = markNamedPart(makeMesh('core_crystal', crystalGeo, matCore, false));
  coreCrystal.position.set(0, 0.085 * S, 0);
  corePivot.add(coreCrystal);
  crystalGeo.dispose();

  // 8. Asymmetric River Pebbles at Front-Left Plinth Edge
  const pebbleSpecs = [
    { name: 'pebble_1', r: 0.068 * S, x: -L.rPlinth * 0.72, z: L.rPlinth * 0.58, sx: 1.25, sy: 0.58, sz: 0.95, seed: 11 },
    { name: 'pebble_2', r: 0.048 * S, x: -L.rPlinth * 0.84, z: L.rPlinth * 0.44, sx: 1.10, sy: 0.65, sz: 0.90, seed: 23 },
    { name: 'pebble_3', r: 0.052 * S, x: L.rPlinth * 0.78, z: L.rPlinth * 0.52, sx: 1.18, sy: 0.56, sz: 0.88, seed: 37 }
  ];
  for (const ps of pebbleSpecs) {
    const pGeo = makeSmoothBlob(ps.r, {
      wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.6,
      scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: ps.seed
    });
    const pMesh = makeMesh(ps.name, pGeo, matPebble);
    pMesh.position.set(ps.x, ps.r * ps.sy * 0.72, ps.z);
    pMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // 9. Optional Rear Water-Spout Stele, Arcing Stream & Rim Cleansing Ladle (structure knob)
  let steleMesh = null;
  if (L.hasLadleAndSpout) {
    const steleBaseY = L.yPlinthTop - 0.015 * S;
    const steleTotalH = (L.yRim - steleBaseY) + L.steleH;
    const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW, steleTotalH, L.steleD, 0.026 * S, 2, 2.35, 0.90));
    steleMesh = markNamedPart(makeMesh('spout_stele', steleGeo, matStone));
    steleMesh.position.set(0, steleBaseY + steleTotalH * 0.5, L.steleZ);
    animGroup.add(steleMesh);
    steleGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 1.14, 0.078 * S, L.steleD * 1.32, 0.022 * S, 2, 2.3));
    const capMesh = markNamedPart(makeMesh('spout_arch_cap', capGeo, matStoneTrim));
    capMesh.position.set(0, steleBaseY + steleTotalH + 0.018 * S, L.steleZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    mountSurfaceDecal('stele_back_motif', steleMesh, matRuneDecal, [L.steleW * 0.56, L.steleW * 0.56], {
      face: '-z',
      shape: 'circle',
      offsetUV: [0, 0.14 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const spoutY = L.yRim + 0.24 * S;
    const spoutCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.13 * S, 0.055 * S, 0.018 * S, 2, 2.3));
    const spoutCollar = makeMesh('spout_collar', spoutCollarGeo, matBronze);
    spoutCollar.position.set(0, spoutY, L.steleZ + L.steleD * 0.5);
    animGroup.add(spoutCollar);
    spoutCollarGeo.dispose();

    const spoutPts = [
      [0, spoutY, L.steleZ + L.steleD * 0.38],
      [0, spoutY - 0.01 * S, L.steleZ + L.steleD * 0.5 + 0.14 * S],
      [0, spoutY - 0.035 * S, -L.rInner * 0.62]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.036 * S, 0.032 * S, 0.026 * S], 10, 10, { capEnds: true });
    const spoutMouth = markNamedPart(makeMesh('bronze_spout_mouth', spoutGeo, matBronze));
    animGroup.add(spoutMouth);
    spoutGeo.dispose();

    const streamStartZ = -L.rInner * 0.64;
    const streamEndZ = -L.rInner * 0.34;
    const streamPts = [
      [0, spoutY - 0.042 * S, streamStartZ],
      [0, spoutY - 0.095 * S, (streamStartZ + streamEndZ) * 0.52],
      [0, (spoutY + L.yWater) * 0.5, streamEndZ - 0.02 * S],
      [0, L.yWater - 0.015 * S, streamEndZ]
    ];
    const streamGeo = makeTaperedTube(streamPts, [0.019 * S, 0.016 * S, 0.018 * S, 0.024 * S], 12, 8, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('water_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const splashGeo = new THREE.TorusGeometry(0.055 * S, 0.010 * S, 8, 14);
    splashGeo.rotateX(Math.PI * 0.5);
    const splashMesh = makeMesh('water_splash_ring', splashGeo, matCore, false);
    splashMesh.position.set(0, L.yWater + 0.008 * S, streamEndZ);
    animGroup.add(splashMesh);
    splashGeo.dispose();

    // Asymmetric Ritual Ladle resting across Front-Right Basin Rim
    const ladleY = L.yRim + 0.034 * S;
    const restPegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.5));
    const restA = makeMesh('ladle_rest_l', restPegGeo, matBronze);
    restA.position.set(L.rBasin * 0.34, L.yRim + 0.018 * S, L.rBasin * 0.84);
    animGroup.add(restA);
    const restB = makeMesh('ladle_rest_r', restPegGeo, matBronze);
    restB.position.set(L.rBasin * 0.78, L.yRim + 0.018 * S, L.rBasin * 0.44);
    animGroup.add(restB);
    restPegGeo.dispose();

    const ladleHandlePts = [
      [L.rBasin * 0.24, ladleY, L.rBasin * 0.94],
      [L.rBasin * 0.58, ladleY + 0.004 * S, L.rBasin * 0.62],
      [L.rBasin * 0.94, ladleY, L.rBasin * 0.28]
    ];
    const ladleHandleGeo = makeTaperedTube(ladleHandlePts, [0.015 * S, 0.013 * S, 0.011 * S], 10, 8, { capEnds: true });
    const ladleHandle = markNamedPart(makeMesh('ladle_handle', ladleHandleGeo, matWood));
    animGroup.add(ladleHandle);
    ladleHandleGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.052 * S, 0.068 * S],
      [0.044 * S, 0.072 * S],
      [0.036 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 14);
    const ladleCup = markNamedPart(makeMesh('ladle_cup', cupGeo, matWood));
    ladleCup.position.set(L.rBasin * 0.24, ladleY - 0.028 * S, L.rBasin * 0.94);
    animGroup.add(ladleCup);
    cupGeo.dispose();
  }

  // 10. Optional Flanking Sanctuary Stone Lanterns (structure knob)
  if (L.hasLanterns) {
    const lBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.018 * S, 2, 2.3));
    const lPostGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.058 * S, 0.22 * S],
      [0.078 * S, 0.42 * S],
      [0, 0.42 * S]
    ], 10);
    const lCageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.165 * S, 0.155 * S, 0.016 * S, 1, 2.5));
    const lCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const lRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.165 * S, 0],
      [0.145 * S, 0.035 * S],
      [0.055 * S, 0.115 * S],
      [0, 0.125 * S]
    ], 4));
    const lFinialGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);

    const lanternDistX = L.rPlinth * 0.88;
    const lanternZ = -L.rPlinth * 0.62;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * lanternDistX;

      const lBase = makeMesh(`lantern_base_${tag}`, lBaseGeo, matStoneTrim);
      lBase.position.set(lx, 0.04 * S, lanternZ);
      animGroup.add(lBase);

      const lPost = makeMesh(`lantern_post_${tag}`, lPostGeo, matStone);
      lPost.position.set(lx, 0.065 * S, lanternZ);
      animGroup.add(lPost);

      const cageY = 0.555 * S;
      const lCage = makeMesh(`lantern_cage_${tag}`, lCageGeo, matBronze);
      lCage.position.set(lx, cageY, lanternZ);
      lCage.scale.set(0.32, 1.0, 1.0);
      animGroup.add(lCage);

      const lCageCross = makeMesh(`lantern_cage_cross_${tag}`, lCageGeo, matBronze);
      lCageCross.position.set(lx, cageY, lanternZ);
      lCageCross.scale.set(1.0, 1.0, 0.32);
      animGroup.add(lCageCross);

      const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lCoreGeo, matLanternGlow, false));
      lCore.position.set(lx, cageY, lanternZ);
      animGroup.add(lCore);

      const lRoof = makeMesh(`lantern_roof_${tag}`, lRoofGeo, matStoneTrim);
      lRoof.position.set(lx, cageY + 0.075 * S, lanternZ);
      lRoof.rotation.y = Math.PI * 0.25;
      animGroup.add(lRoof);

      const lFinial = makeMesh(`lantern_finial_${tag}`, lFinialGeo, matBronze);
      lFinial.position.set(lx, cageY + 0.21 * S, lanternZ);
      animGroup.add(lFinial);
    }

    lBaseGeo.dispose();
    lPostGeo.dispose();
    lCageGeo.dispose();
    lCoreGeo.dispose();
    lRoofGeo.dispose();
    lFinialGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.yWater + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.yRim + 0.022 * S, L.rBasin * 0.94], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLowerMesh, plinthUpperMesh, pedestalMesh, bowlMesh], {
    name: 'col_basin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (steleMesh) {
    addAutoCollider(steleMesh, {
      name: 'col_spout_stele',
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