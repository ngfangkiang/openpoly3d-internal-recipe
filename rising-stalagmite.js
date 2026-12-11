// Asset: rising_stalagmite | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Kinetic dungeon trap with prismatic-slide stalagmite cluster, fractured floor mound & rune collar.

export const meta = {
  id: 'rising_stalagmite',
  name: 'Rising Stalagmite Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'prismatic_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'stalagmite', 'hazard', 'cave', 'stone', 'arcane', 'kinetic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the rising main stalagmite spire for impact or status VFX',
    interior_socket: 'Center of the fractured cavern fissure for dust, magma, or rune emitters',
    slot_1: 'Front pressure trigger plate for status signifiers or small prop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cavern_basalt',
      options: ['cavern_basalt', 'obsidian_magma', 'frost_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spikeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    hasRuneCollar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    riseAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Cavern Basalt Trap',
      values: { colorway: 'cavern_basalt', accentColor: '', spikeHeight: 1.35, hasRuneCollar: true, riseAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Primed Limestone Vent',
      values: { colorway: 'frost_limestone', accentColor: '', spikeHeight: 0.95, hasRuneCollar: false, riseAmount: 0.35, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Magma Spire',
      values: { colorway: 'obsidian_magma', accentColor: '', spikeHeight: 1.85, hasRuneCollar: true, riseAmount: 1.0, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Glowing Obsidian Hazard',
      values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', spikeHeight: 1.45, hasRuneCollar: true, riseAmount: 0.9, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Natural Frost Cluster',
      values: { colorway: 'frost_limestone', accentColor: '#00E5FF', spikeHeight: 1.65, hasRuneCollar: false, riseAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'floor_spike_plate',
    'cave_crystal_cluster',
    'dungeon_pressure_rune',
    'crumbling_stone_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cavern_basalt', 'obsidian_magma', 'frost_limestone'], 'cavern_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spikeHeight = clamp(options.spikeHeight, 0.95, 1.85, 1.35);
  const hasRuneCollar = options.hasRuneCollar !== undefined ? Boolean(options.hasRuneCollar) : true;
  const riseAmount = clamp(options.riseAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spikeHeight, hasRuneCollar, riseAmount, nightMode, scale: scaleVal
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
    cavern_basalt: {
      stoneMain: '#6E7580',
      stoneDark: '#444A54',
      stoneLight: '#97A0AC',
      iron: '#3A414A',
      brass: '#D4A24C',
      crystal: '#00E5FF'
    },
    obsidian_magma: {
      stoneMain: '#47414C',
      stoneDark: '#2B2730',
      stoneLight: '#6F5F68',
      iron: '#36323B',
      brass: '#D88A3C',
      crystal: '#FF6A1A'
    },
    frost_limestone: {
      stoneMain: '#8A9AA8',
      stoneDark: '#596876',
      stoneLight: '#C5D5E2',
      iron: '#485564',
      brass: '#B8C8D8',
      crystal: '#3CE8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cavern_basalt;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const rPlinth = 0.64 * S;
  const plinthH = 0.14 * S;
  const moundH = 0.34 * S;
  const rWellOuter = 0.44 * S;
  const rWellInner = 0.29 * S;
  const rRing = 0.47 * S;
  const spireH = spikeHeight * S;
  const rMainBase = 0.23 * S;
  const fissureBaseY = 0.02 * S;
  const maxRise = 0.24 * S;
  const triggerZ = 0.56 * S;
  const triggerH = 0.068 * S;

  const L = strictLayout({
    S, rPlinth, plinthH, moundH, rWellOuter, rWellInner, rRing,
    spireH, rMainBase, fissureBaseY, maxRise, triggerZ, triggerH,
    hasRuneCollar: hasRuneCollar ? 1 : 0
  });

  const matStoneMain = makeMat('mat_stalagmite_stone', 'stone_mineral', {
    color: pal.stoneMain,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_stalagmite_shale', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneLight = makeMat('mat_stalagmite_calcite', 'stone_mineral', {
    color: pal.stoneLight,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCrystal = makeMat('mat_trap_crystal', 'emissive_core', {
    color: crystalHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: crystalHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cavern_basalt;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_stalagmite_stone) matByName.mat_stalagmite_stone.color.set(p.stoneMain);
    if (matByName.mat_stalagmite_shale) matByName.mat_stalagmite_shale.color.set(p.stoneDark);
    if (matByName.mat_stalagmite_calcite) matByName.mat_stalagmite_calcite.color.set(p.stoneLight);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_crystal) {
      matByName.mat_trap_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_trap_crystal, cHex, 0.22);
      setNightEmissive(matByName.mat_trap_crystal, cHex, 1.45);
    }
    if (matByName.mat_trap_rune_decal) {
      setDayEmissive(matByName.mat_trap_rune_decal, cHex, 0.25);
      setNightEmissive(matByName.mat_trap_rune_decal, cHex, 1.35);
    }
  });

  const makeOctagonPts = (radius, jitter = 0.04) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const r = radius * (1 + (rand() - 0.5) * jitter * 2);
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth, 0.05),
    L.plinthH,
    0.018 * S,
    { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('trap_stone_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0.02 * S],
    [L.rPlinth * 0.86, 0.02 * S],
    [L.rPlinth * 0.80, L.plinthH + 0.05 * S],
    [L.rWellOuter * 1.12, L.moundH * 0.78],
    [L.rWellOuter, L.moundH],
    [L.rWellInner, L.moundH - 0.03 * S],
    [L.rWellInner * 0.92, 0.05 * S],
    [0, 0.05 * S]
  ], 10)));
  const moundMesh = markNamedPart(makeMesh('fissure_crater_mound', moundGeo, matStoneMain));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const pitFloorGeo = makeLatheProfile([
    [0, 0.02 * S],
    [L.rWellInner * 1.02, 0.02 * S],
    [L.rWellInner * 1.02, 0.065 * S],
    [0, 0.065 * S]
  ], 10);
  const pitFloor = makeMesh('fissure_pit_floor', pitFloorGeo, matStoneDark);
  animGroup.add(pitFloor);
  pitFloorGeo.dispose();

  const slabConfigs = [
    { ang: 0.25, w: 0.26, h: 0.09, d: 0.22, tilt: 0.42, dist: 0.41, y: 0.22 },
    { ang: 1.28, w: 0.24, h: 0.10, d: 0.20, tilt: 0.48, dist: 0.39, y: 0.24 },
    { ang: 2.35, w: 0.28, h: 0.085, d: 0.21, tilt: 0.38, dist: 0.42, y: 0.21 },
    { ang: 3.38, w: 0.23, h: 0.095, d: 0.19, tilt: 0.46, dist: 0.40, y: 0.23 },
    { ang: 4.42, w: 0.27, h: 0.09, d: 0.22, tilt: 0.40, dist: 0.41, y: 0.22 },
    { ang: 5.45, w: 0.22, h: 0.085, d: 0.18, tilt: 0.44, dist: 0.38, y: 0.23 }
  ];
  for (const [idx, sc] of slabConfigs.entries()) {
    const slabGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(sc.w * S, sc.h * S, sc.d * S, 0.016 * S, { segments: 1, smoothness: 2.2, taper: 0.84 })
    ));
    const slab = makeMesh(`upheaval_slab_${idx + 1}`, slabGeo, idx % 2 === 0 ? matStoneMain : matStoneLight);
    slab.position.set(Math.sin(sc.ang) * sc.dist * S, sc.y * S, Math.cos(sc.ang) * sc.dist * S);
    slab.rotation.set(sc.tilt, sc.ang, (rand() - 0.5) * 0.16);
    animGroup.add(slab);
    slabGeo.dispose();
  }

  const rubbleConfigs = [
    { ang: 0.72, dist: 0.55, r: 0.068 },
    { ang: 1.88, dist: 0.57, r: 0.056 },
    { ang: 2.86, dist: 0.54, r: 0.072 },
    { ang: 4.02, dist: 0.56, r: 0.060 },
    { ang: 5.08, dist: 0.53, r: 0.064 }
  ];
  for (const [idx, rc] of rubbleConfigs.entries()) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeSmoothBlob(rc.r * S, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.4, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.96, seed: 11 + idx * 7 })
    ));
    const rock = makeMesh(`floor_rubble_${idx + 1}`, rockGeo, idx % 2 === 0 ? matStoneDark : matStoneMain);
    rock.position.set(Math.sin(rc.ang) * rc.dist * S, L.plinthH + rc.r * 0.32 * S, Math.cos(rc.ang) * rc.dist * S);
    rock.rotation.set((rand() - 0.5) * 0.2, rc.ang, (rand() - 0.5) * 0.2);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  if (hasRuneCollar) {
    const ringPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ringPts.push([Math.sin(a) * L.rRing, L.moundH * 0.78, Math.cos(a) * L.rRing]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.036 * S, 32, 8, {
      closed: true,
      profile: 'rect',
      aspect: 0.78,
      normalHint: [0, 1, 0]
    }));
    const ringMesh = markNamedPart(makeMesh('trap_iron_collar', ringGeo, matIron));
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.14 * S, 0.012 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.019 * S, 8, 6);
    const stakeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.038 * S, 0.10 * S],
      [0.022 * S, 0.16 * S],
      [0, 0.19 * S]
    ], 6)));

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const clampMesh = makeMesh(`collar_clamp_${i + 1}`, clampGeo, matIron);
      clampMesh.position.set(Math.sin(a) * L.rRing, L.moundH * 0.76, Math.cos(a) * L.rRing);
      clampMesh.rotation.y = a;
      animGroup.add(clampMesh);

      const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(a) * (L.rRing + 0.012 * S), L.moundH * 0.76 + 0.052 * S, Math.cos(a) * (L.rRing + 0.012 * S));
      animGroup.add(rivet);

      const stake = makeMesh(`plinth_anchor_stake_${i + 1}`, stakeGeo, matIron);
      stake.position.set(Math.sin(a) * (L.rPlinth * 0.84), L.plinthH * 0.65, Math.cos(a) * (L.rPlinth * 0.84));
      stake.rotation.set(0.24 * Math.cos(a), 0, -0.24 * Math.sin(a));
      animGroup.add(stake);
    }
    clampGeo.dispose();
    rivetGeo.dispose();
    stakeGeo.dispose();

    const triggerPadGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.28 * S, L.triggerH, 0.24 * S, 0.014 * S, { segments: 1, smoothness: 2.5, taper: 0.90 })
    );
    const triggerPad = markNamedPart(makeMesh('trap_trigger_plate', triggerPadGeo, matIron));
    triggerPad.position.set(0, L.plinthH + L.triggerH * 0.42, L.triggerZ);
    animGroup.add(triggerPad);
    triggerPadGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `trigger_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.095 * S, L.plinthH + L.triggerH * 0.5, L.triggerZ - 0.08 * S],
        [sx * 0.14 * S, L.moundH * 0.78, L.rRing * 0.94],
        [0.016 * S, 0.018 * S],
        matBrass,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const triggerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const triggerGem = markNamedPart(makeMesh('trigger_warning_gem', triggerGemGeo, matCrystal, false));
    triggerGem.position.set(0, L.plinthH + L.triggerH * 0.92, L.triggerZ + 0.088 * S);
    triggerGem.rotation.set(0.25, Math.PI / 4, 0);
    animGroup.add(triggerGem);
    triggerGemGeo.dispose();

    const matRuneDecal = makeCanvasDecal('mat_trap_rune_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#242A33';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = crystalHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - w * 0.30);
      ctx2d.lineTo(cx + w * 0.26, cy + w * 0.16);
      ctx2d.lineTo(cx - w * 0.26, cy + w * 0.16);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = crystalHex;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + w * 0.02, w * 0.08, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      size: 256,
      clipCircle: true,
      roughness: 0.28,
      metalness: 0.18,
      emissive: crystalHex,
      emissiveIntensity: nightMode ? 1.35 : 0.25,
      dayEmissive: crystalHex,
      dayEmissiveIntensity: 0.25,
      nightEmissive: crystalHex,
      nightEmissiveIntensity: 1.35,
      nightUseAccent: true
    });
    mountSurfaceDecal('trigger_rune_seal', triggerPad, matRuneDecal, [0.16 * S, 0.16 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const stalagmitePivot = markNamedPart(mountPivotAtLocal('stalagmite_pivot', animGroup, [0, L.fissureBaseY, 0], {
    role: 'trap_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxRise] },
    defaultOpenRatio: riseAmount
  }));
  const stalagmiteOffset = makeOffsetGroup(stalagmitePivot, 'stalagmite_rise_offset', {
    pos: [0, riseAmount * L.maxRise, 0]
  });

  const makeRockProfile = (sides, irregularity) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      const r = 1.0 + (rand() - 0.5) * irregularity;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };
  const spireProfile = makeRockProfile(7, 0.24);
  const mainPath = [
    [0, 0, 0],
    [0.012 * S, L.spireH * 0.24, 0.010 * S],
    [-0.018 * S, L.spireH * 0.52, 0.016 * S],
    [0.014 * S, L.spireH * 0.80, -0.012 * S],
    [0.022 * S, L.spireH, 0.008 * S]
  ];
  const mainSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(mainPath, [
    { t: 0.00, profile: spireProfile, scaleX: L.rMainBase * 1.18, scaleY: L.rMainBase * 1.12 },
    { t: 0.22, profile: spireProfile, scaleX: L.rMainBase * 0.96, scaleY: L.rMainBase * 0.92, twistDeg: 8 },
    { t: 0.45, profile: spireProfile, scaleX: L.rMainBase * 0.72, scaleY: L.rMainBase * 0.78, twistDeg: -6 },
    { t: 0.72, profile: spireProfile, scaleX: L.rMainBase * 0.42, scaleY: L.rMainBase * 0.40, twistDeg: 10 },
    { t: 0.92, profile: spireProfile, scaleX: L.rMainBase * 0.16, scaleY: L.rMainBase * 0.14 },
    { t: 1.00, profile: spireProfile, scaleX: 0.006 * S, scaleY: 0.006 * S }
  ], { tubularSeg: 10, radialSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] })));
  const mainSpire = markNamedPart(makeMesh('stalagmite_main_spire', mainSpireGeo, matStoneMain));
  stalagmiteOffset.add(mainSpire);
  mainSpireGeo.dispose();

  const ribConfigs = [
    { ang: 0.55, hRatio: 0.76, r: 0.072, dist: 0.115 },
    { ang: 2.65, hRatio: 0.68, r: 0.068, dist: 0.110 },
    { ang: 4.55, hRatio: 0.72, r: 0.066, dist: 0.108 }
  ];
  for (const [idx, rc] of ribConfigs.entries()) {
    const rH = L.spireH * rc.hRatio;
    const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0.01 * S],
      [rc.r * S * 1.15, 0.01 * S],
      [rc.r * S * 0.92, rH * 0.35],
      [rc.r * S * 0.58, rH * 0.72],
      [0, rH]
    ], 5)));
    const rib = makeMesh(`stalagmite_rib_${idx + 1}`, ribGeo, idx === 0 ? matStoneLight : matStoneMain);
    rib.position.set(Math.sin(rc.ang) * rc.dist * S, 0, Math.cos(rc.ang) * rc.dist * S);
    rib.rotation.set(0.06 * Math.cos(rc.ang), rc.ang, -0.06 * Math.sin(rc.ang));
    stalagmiteOffset.add(rib);
    ribGeo.dispose();
  }

  const flankConfigs = [
    { ang: 0.38, dist: 0.165, hRatio: 0.68, r: 0.118, tilt: 0.16, mat: matStoneMain },
    { ang: 1.92, dist: 0.175, hRatio: 0.58, r: 0.112, tilt: 0.21, mat: matStoneLight },
    { ang: 3.48, dist: 0.170, hRatio: 0.64, r: 0.115, tilt: 0.18, mat: matStoneMain },
    { ang: 5.05, dist: 0.160, hRatio: 0.50, r: 0.105, tilt: 0.23, mat: matStoneDark }
  ];
  for (const [idx, fc] of flankConfigs.entries()) {
    const fH = L.spireH * fc.hRatio;
    const flankGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [fc.r * S * 1.16, 0],
      [fc.r * S * 0.96, fH * 0.24],
      [fc.r * S * 0.70, fH * 0.56],
      [fc.r * S * 0.34, fH * 0.84],
      [0, fH]
    ], 6)));
    const flank = markNamedPart(makeMesh(`stalagmite_flank_${idx + 1}`, flankGeo, fc.mat));
    flank.position.set(Math.sin(fc.ang) * fc.dist * S, 0, Math.cos(fc.ang) * fc.dist * S);
    flank.rotation.set(fc.tilt * Math.cos(fc.ang), fc.ang, -fc.tilt * Math.sin(fc.ang));
    stalagmiteOffset.add(flank);
    flankGeo.dispose();
  }

  const makeCrystalGeo = (r, h) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [r * 0.82, 0],
    [r, h * 0.68],
    [0, h]
  ], 6)));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', stalagmiteOffset, [0.02 * S, L.spireH * 0.34, 0.135 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const coreMainGeo = makeCrystalGeo(0.056 * S, 0.26 * S);
  const coreMain = makeMesh('core_crystal_main', coreMainGeo, matCrystal, false);
  coreMain.rotation.set(0.42, 0.15, -0.12);
  corePivot.add(coreMain);
  coreMainGeo.dispose();

  const coreSubGeo = makeCrystalGeo(0.036 * S, 0.17 * S);
  for (const [si, sx, rx, rz] of [[1, -0.038, 0.56, 0.32], [2, 0.040, 0.52, -0.34]]) {
    const sub = makeMesh(`core_crystal_sub_${si}`, coreSubGeo, matCrystal, false);
    sub.position.set(sx * S, -0.02 * S, -0.01 * S);
    sub.rotation.set(rx, si * 0.6, rz);
    corePivot.add(sub);
  }
  coreSubGeo.dispose();

  const veinConfigs = [
    { ang: 1.18, yRatio: 0.38, dist: 0.145, r: 0.036, h: 0.19, tilt: 0.48 },
    { ang: 2.74, yRatio: 0.44, dist: 0.135, r: 0.038, h: 0.21, tilt: 0.44 },
    { ang: 4.18, yRatio: 0.32, dist: 0.155, r: 0.034, h: 0.18, tilt: 0.52 },
    { ang: 5.72, yRatio: 0.48, dist: 0.125, r: 0.032, h: 0.16, tilt: 0.40 }
  ];
  for (const [idx, vc] of veinConfigs.entries()) {
    const vGeo = makeCrystalGeo(vc.r * S, vc.h * S);
    const vein = makeMesh(`crystal_vein_${idx + 1}`, vGeo, matCrystal, false);
    vein.position.set(Math.sin(vc.ang) * vc.dist * S, L.spireH * vc.yRatio, Math.cos(vc.ang) * vc.dist * S);
    vein.rotation.set(vc.tilt * Math.cos(vc.ang), vc.ang, -vc.tilt * Math.sin(vc.ang));
    stalagmiteOffset.add(vein);
    vGeo.dispose();
  }

  addSocket('top_stack', stalagmiteOffset, [0.022 * S, L.spireH, 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('interior_socket', animGroup, [0, L.moundH * 0.85, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + L.triggerH, L.triggerZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, moundMesh], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_stalagmite_cluster',
    type: 'capsule',
    parentNode: stalagmiteOffset,
    center: [0, L.spireH * 0.48, 0],
    radius: L.rMainBase * 1.15,
    height: L.spireH * 0.96,
    axis: 'y',
    layer: 'mechanism'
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