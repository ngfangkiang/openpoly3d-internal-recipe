// Asset: stone_ring_campfire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan stone-ring campfire with ember pit, crossed logs, hearth block, and optional lashed cooking tripod & cast-iron kettle.

export const meta = {
  id: 'stone_ring_campfire',
  name: 'Stone Ring Campfire',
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
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'campfire', 'outdoor', 'hearth', 'survival', 'cozy', 'firepit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember bed for fire VFX, smoke emitters, or ritual pickups',
    top_stack: 'Cooking zone above the flames or kettle rim for stew pots and steam VFX',
    slot_1: 'Flat timber hearth block beside the stone ring for mugs, lanterns, or camp tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_granite',
      options: ['forest_granite', 'alpine_slate', 'canyon_sandstone']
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
      step: 0.04
    },
    stoneCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 7,
      max: 14,
      step: 1
    },
    hasCookingTripod: {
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
      label: 'Ranger Campfire & Tripod',
      values: { colorway: 'forest_granite', accentColor: '', ringRadius: 0.62, stoneCount: 10, hasCookingTripod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trailhead Fire Pit',
      values: { colorway: 'alpine_slate', accentColor: '', ringRadius: 0.48, stoneCount: 8, hasCookingTripod: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Basecamp Hearth & Kettle',
      values: { colorway: 'canyon_sandstone', accentColor: '', ringRadius: 0.82, stoneCount: 14, hasCookingTripod: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ember Watch',
      values: { colorway: 'alpine_slate', accentColor: '#FF6B1A', ringRadius: 0.66, stoneCount: 12, hasCookingTripod: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Bonfire Ring',
      values: { colorway: 'canyon_sandstone', accentColor: '#FF9E2C', ringRadius: 0.72, stoneCount: 11, hasCookingTripod: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'canvas_aframe_tent',
    'chopped_firewood_rack',
    'camping_brass_lantern',
    'wooden_camp_log_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_granite', 'alpine_slate', 'canyon_sandstone'], 'forest_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.48, 0.82, 0.62);
  const stoneCount = clampInt(options.stoneCount, 7, 14, 10);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, stoneCount, hasCookingTripod, nightMode, scale: scaleVal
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
    forest_granite:   { stoneA: '#7A828E', stoneB: '#656D78', bark: '#6E4726', split: '#B68452', rope: '#C8A876', iron: '#353C46', brass: '#D4A24C', ember: '#FF6E1A', flame: '#FFB32C', moss: '#4E8A3E', stew: '#B85428' },
    alpine_slate:     { stoneA: '#647080', stoneB: '#4E5866', bark: '#5C3D28', split: '#A87D54', rope: '#BFB094', iron: '#2C323B', brass: '#C99E52', ember: '#FF5E1A', flame: '#FF9E2C', moss: '#3E7A4A', stew: '#A94B24' },
    canyon_sandstone: { stoneA: '#B4825A', stoneB: '#996A46', bark: '#7D4F2A', split: '#C89862', rope: '#D4B684', iron: '#3D3734', brass: '#DFAA46', ember: '#FF781F', flame: '#FFC238', moss: '#6B8842', stew: '#C45D2A' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_granite;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rRing = ringRadius * S;
  const rStoneBase = Math.min(0.145 * S, (Math.PI * rRing) / stoneCount * 0.94);
  const stoneH = 0.165 * S;
  const padOuterR = rRing + rStoneBase * 1.15;
  const ashTopY = 0.088 * S;
  const tripodFootR = rRing + rStoneBase * 1.35;
  const tripodApexY = 1.24 * S;
  const kettleBotY = ashTopY + 0.36 * S;
  const kettleH = 0.25 * S;
  const rKettle = 0.175 * S;
  const kettleRimY = kettleBotY + kettleH;
  const hearthX = -(rRing + rStoneBase + 0.19 * S);
  const hearthZ = 0.24 * S;
  const hearthW = 0.28 * S;
  const hearthH = 0.17 * S;
  const hearthD = 0.24 * S;
  const bundleX = rRing + rStoneBase + 0.18 * S;
  const bundleZ = -0.22 * S;

  const L = strictLayout({
    S, rRing, rStoneBase, stoneH, padOuterR, ashTopY,
    tripodFootR, tripodApexY, kettleBotY, kettleH, rKettle, kettleRimY,
    hearthX, hearthZ, hearthW, hearthH, hearthD, bundleX, bundleZ
  });

  const matStoneA = makeMat('mat_campfire_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneB = makeMat('mat_campfire_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_campfire_ash', 'stone_mineral', {
    color: '#343235', roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matBark = makeMat('mat_campfire_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matSplit = makeMat('mat_campfire_split', 'wood_natural', {
    color: pal.split, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matCharred = makeMat('mat_campfire_charred', 'wood_natural', {
    color: '#2B2422', roughness: 0.88, metalness: 0.01, microKind: 'bark'
  });
  const matRope = makeMat('mat_campfire_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_campfire_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_campfire_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStew = makeMat('mat_campfire_stew', 'organic_skin', {
    color: pal.stew, roughness: 0.16, metalness: 0.05
  });
  const matMoss = makeMat('mat_campfire_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.84, metalness: 0.0
  });
  const matEmber = makeMat('mat_campfire_ember', 'emissive_core', {
    color: emberHex, roughness: 0.24, metalness: 0.0,
    emissive: emberHex, emissiveIntensity: nightMode ? 2.15 : 0.82,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.82,
    nightEmissive: emberHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_campfire_flame', 'emissive_core', {
    color: flameHex, roughness: 0.28, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.52,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.52,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_granite;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_campfire_stone_a) matByName.mat_campfire_stone_a.color.set(p.stoneA);
    if (matByName.mat_campfire_stone_b) matByName.mat_campfire_stone_b.color.set(p.stoneB);
    if (matByName.mat_campfire_bark) matByName.mat_campfire_bark.color.set(p.bark);
    if (matByName.mat_campfire_split) matByName.mat_campfire_split.color.set(p.split);
    if (matByName.mat_campfire_rope) matByName.mat_campfire_rope.color.set(p.rope);
    if (matByName.mat_campfire_iron) matByName.mat_campfire_iron.color.set(p.iron);
    if (matByName.mat_campfire_brass) matByName.mat_campfire_brass.color.set(p.brass);
    if (matByName.mat_campfire_moss) matByName.mat_campfire_moss.color.set(p.moss);
    if (matByName.mat_campfire_stew) matByName.mat_campfire_stew.color.set(p.stew);
    if (matByName.mat_campfire_ember) {
      matByName.mat_campfire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_campfire_ember, eHex, 0.82);
      setNightEmissive(matByName.mat_campfire_ember, eHex, 2.15);
    }
    if (matByName.mat_campfire_flame) {
      matByName.mat_campfire_flame.color.set(fHex);
      setDayEmissive(matByName.mat_campfire_flame, fHex, 0.52);
      setNightEmissive(matByName.mat_campfire_flame, fHex, 1.55);
    }
  });

  // 1. Compacted ash & earth firepit pad (watertight lathe base seated at y = 0)
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.padOuterR, 0],
    [L.padOuterR * 0.96, 0.026 * S],
    [L.rRing * 0.82, 0.042 * S],
    [L.rRing * 0.52, 0.068 * S],
    [L.rRing * 0.22, L.ashTopY],
    [0, L.ashTopY]
  ], lodSeg(22, 14));
  const padMesh = markNamedPart(makeMesh('campfire_ash_bed', padGeo, matAsh));
  animGroup.add(padMesh);
  padGeo.dispose();

  // 2. Sculpted river stone ring with organic micro-variation
  const ringGroup = new THREE.Group();
  ringGroup.name = 'stone_ring_group';
  animGroup.add(ringGroup);

  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.09;
    const radialJitter = (rand() - 0.5) * 0.032 * S;
    const rPos = L.rRing + radialJitter;
    const sx = 1.05 + rand() * 0.28;
    const sy = 0.72 + rand() * 0.26;
    const sz = 0.86 + rand() * 0.24;
    const stGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rStoneBase, {
      wSeg: lodSeg(10, 8),
      hSeg: lodSeg(8, 6),
      amp: 0.14,
      freq: 2.35,
      scaleX: sx,
      scaleY: sy,
      scaleZ: sz,
      seed: 17 + i * 13
    }), 0.14);
    const stMesh = makeMesh(`ring_stone_${i + 1}`, stGeo, i % 2 === 0 ? matStoneA : matStoneB);
    const stY = Math.max(0.055 * S, L.rStoneBase * sy * 0.68);
    stMesh.position.set(Math.cos(ang) * rPos, stY, Math.sin(ang) * rPos);
    stMesh.rotation.set((rand() - 0.5) * 0.12, -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.28, (rand() - 0.5) * 0.12);
    ringGroup.add(stMesh);
    stGeo.dispose();
  }

  // Secondary outer cobbles & cozy grass tufts tucked around perimeter
  for (let c = 0; c < 4; c++) {
    const ang = (c / 4) * Math.PI * 2 + 0.42;
    const cobGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.058 * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.9, seed: 91 + c * 7
    }), 0.12);
    const cob = makeMesh(`outer_cobble_${c + 1}`, cobGeo, c % 2 === 0 ? matStoneB : matStoneA);
    const rCob = L.rRing + L.rStoneBase * 1.12;
    cob.position.set(Math.cos(ang) * rCob, 0.032 * S, Math.sin(ang) * rCob);
    cob.rotation.y = rand() * Math.PI * 2;
    ringGroup.add(cob);
    cobGeo.dispose();
  }

  for (let g = 0; g < 3; g++) {
    const gAng = 0.78 + g * 2.08;
    const tuft = makeGroundFoliageClump(`ring_moss_tuft_${g + 1}`, matMoss, {
      blades: 5, width: 0.032 * S, height: 0.085 * S, tiltDeg: 28, shadow: false
    });
    const rTuft = L.rRing + L.rStoneBase * 1.06;
    tuft.position.set(Math.cos(gAng) * rTuft, 0.012 * S, Math.sin(gAng) * rTuft);
    tuft.rotation.y = gAng;
    animGroup.add(tuft);
  }

  // 3. Crossed firewood logs & glowing charcoal ember nuggets
  const logCount = 5;
  const rLog = 0.044 * S;
  const logLen = L.rRing * 1.06;
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.25;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const outerR = L.rRing * 0.74;
    const innerR = 0.06 * S;
    const pOuter = [cosA * outerR, L.ashTopY * 0.65 + (i % 2) * 0.022 * S, sinA * outerR];
    const pMid = [cosA * (outerR * 0.48), L.ashTopY + 0.068 * S + (i % 3) * 0.016 * S, sinA * (outerR * 0.48)];
    const pInner = [-cosA * innerR, L.ashTopY + 0.145 * S + (i % 2) * 0.025 * S, -sinA * innerR];

    const logGeo = makeTaperedTube([pOuter, pMid, pInner], [rLog * 1.08, rLog * 0.96, rLog * 0.72], 8, 8, {
      capEnds: true, normalHint: [0, 1, 0]
    });
    const logMesh = makeMesh(`fire_log_${i + 1}`, logGeo, matBark);
    animGroup.add(logMesh);
    logGeo.dispose();

    // Lighter split-wood end cap on outer butt of each log
    const capGeo = makeLatheProfile([[0, 0], [rLog * 0.88, 0], [rLog * 0.84, 0.016 * S], [0, 0.016 * S]], 8);
    const capMesh = makeMesh(`fire_log_cut_${i + 1}`, capGeo, matSplit, false);
    capMesh.position.set(pOuter[0], pOuter[1], pOuter[2]);
    capMesh.lookAt(pMid[0], pMid[1], pMid[2]);
    capMesh.rotateX(-Math.PI * 0.5);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // Charred inner cross-logs & glowing ember coals
  for (let k = 0; k < 3; k++) {
    const ang = k * 2.09 + 0.6;
    const cLog = makeStrutBetween(
      `charred_log_${k + 1}`,
      [Math.cos(ang) * L.rRing * 0.42, L.ashTopY * 0.75, Math.sin(ang) * L.rRing * 0.42],
      [Math.cos(ang + 2.4) * L.rRing * 0.32, L.ashTopY + 0.07 * S, Math.sin(ang + 2.4) * L.rRing * 0.32],
      [0.032 * S, 0.026 * S],
      matCharred,
      { radialSeg: 7, parent: animGroup }
    );
    cLog.castShadow = true;
  }

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.18);
  for (let e = 0; e < 7; e++) {
    const eAng = (e / 7) * Math.PI * 2 + 0.18;
    const eRad = (e === 0 ? 0.02 : 0.11 + (e % 3) * 0.055) * S;
    const coal = makeMesh(`ember_coal_${e + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.cos(eAng) * eRad, L.ashTopY + 0.014 * S, Math.sin(eAng) * eRad);
    coal.scale.set(1.15, 0.68, 0.92);
    coal.rotation.set(0.3 * e, 0.9 * e, 0.2 * e);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4. Stylized sculpted flame core on standard core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ashTopY + 0.02 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] },
    idleMotion: { bobAmpMeters: 0.014 * S, bobHz: 1.6 }
  }));

  const flameSpecs = [
    { name: 'flame_core_main', mat: matEmber, pts: [[0, 0, 0], [0.015 * S, 0.11 * S, -0.01 * S], [-0.012 * S, 0.22 * S, 0.012 * S], [0.006 * S, 0.30 * S, 0]], radii: [0.085 * S, 0.072 * S, 0.038 * S, 0.005 * S] },
    { name: 'flame_tongue_1', mat: matFlame, pts: [[0.06 * S, 0, 0.04 * S], [0.08 * S, 0.09 * S, 0.05 * S], [0.045 * S, 0.19 * S, 0.02 * S], [0.018 * S, 0.26 * S, 0.01 * S]], radii: [0.055 * S, 0.044 * S, 0.024 * S, 0.004 * S] },
    { name: 'flame_tongue_2', mat: matFlame, pts: [[-0.065 * S, 0, 0.035 * S], [-0.085 * S, 0.08 * S, 0.045 * S], [-0.05 * S, 0.17 * S, 0.02 * S], [-0.02 * S, 0.24 * S, 0]], radii: [0.052 * S, 0.042 * S, 0.022 * S, 0.004 * S] },
    { name: 'flame_tongue_3', mat: matFlame, pts: [[0.02 * S, 0, -0.07 * S], [0.035 * S, 0.095 * S, -0.085 * S], [0.015 * S, 0.185 * S, -0.045 * S], [0, 0.25 * S, -0.018 * S]], radii: [0.054 * S, 0.043 * S, 0.022 * S, 0.004 * S] },
    { name: 'flame_tongue_4', mat: matFlame, pts: [[-0.04 * S, 0, -0.055 * S], [-0.055 * S, 0.075 * S, -0.06 * S], [-0.028 * S, 0.15 * S, -0.025 * S], [-0.01 * S, 0.21 * S, -0.01 * S]], radii: [0.046 * S, 0.036 * S, 0.018 * S, 0.004 * S] }
  ];
  for (const f of flameSpecs) {
    const fGeo = makeTaperedTube(f.pts, f.radii, 9, 8, { capEnds: true, normalHint: [1, 0, 0] });
    const fMesh = makeMesh(f.name, fGeo, f.mat, false);
    corePivot.add(fMesh);
    fGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
  for (const [si, sx, sy, sz] of [[1, 0.05, 0.34, 0.03], [2, -0.06, 0.39, -0.02], [3, 0.02, 0.44, -0.05]]) {
    const sp = makeMesh(`flame_spark_${si}`, sparkGeo, matEmber, false);
    sp.position.set(sx * S, sy * S, sz * S);
    sp.userData.allowFloat = true;
    corePivot.add(sp);
  }
  sparkGeo.dispose();

  // 5. Asymmetric side storytelling: Timber hearth block with woodburned trail emblem + strapped spare log bundle + iron poker
  const hearthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthH, L.hearthD, 0.022 * S, 2, 2.35, 0.96), 0.12);
  const hearthMesh = markNamedPart(makeMesh('camp_hearth_block', hearthGeo, matBark));
  hearthMesh.position.set(L.hearthX, L.hearthH * 0.5, L.hearthZ);
  hearthMesh.rotation.y = 0.34;
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const matTrailBadge = makeCanvasDecal('mat_campfire_trail_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#5D3C20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D6A2';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.55);
    ctx2d.lineTo(cx + rad * 0.36, cy + rad * 0.18);
    ctx2d.lineTo(cx - rad * 0.36, cy + rad * 0.18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3B2512';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 04', cx, cy + rad * 0.46, rad * 1.45);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('camp_hearth_emblem', hearthMesh, matTrailBadge, [0.15 * S, 0.15 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Spare firewood bundle (3 logs in analytical pyramid + twin hemp rope straps)
  const bundleGroup = new THREE.Group();
  bundleGroup.name = 'spare_firewood_bundle';
  bundleGroup.position.set(L.bundleX, 0, L.bundleZ);
  bundleGroup.rotation.y = -0.52;
  animGroup.add(bundleGroup);

  const rSpare = 0.042 * S;
  const spareLen = 0.38 * S;
  const spareOffsets = [
    [-rSpare * 1.02, rSpare, 0],
    [rSpare * 1.02, rSpare, 0],
    [0, rSpare + rSpare * Math.sqrt(3), 0]
  ];
  for (let sIdx = 0; sIdx < spareOffsets.length; sIdx++) {
    const [ox, oy] = spareOffsets[sIdx];
    const spGeo = makeTaperedTube([[ox, oy, -spareLen * 0.5], [ox, oy, spareLen * 0.5]], [rSpare, rSpare * 0.94], 6, 8, {
      capEnds: true, normalHint: [0, 1, 0]
    });
    const spMesh = makeMesh(`spare_log_${sIdx + 1}`, spGeo, sIdx === 2 ? matSplit : matBark);
    bundleGroup.add(spMesh);
    spGeo.dispose();
  }

  for (const [bIdx, bz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const strapPts = [
      [-rSpare * 2.08, rSpare * 0.72, bz],
      [0, rSpare * 0.08, bz],
      [rSpare * 2.08, rSpare * 0.72, bz],
      [rSpare * 1.15, rSpare * 2.65, bz],
      [0, rSpare * 3.82, bz],
      [-rSpare * 1.15, rSpare * 2.65, bz]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 16, 6, { closed: true, profile: 'strap', normalHint: [0, 0, 1] });
    const strapMesh = makeMesh(`spare_bundle_strap_${bIdx}`, strapGeo, matRope, false);
    bundleGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // Forged iron fire poker leaning against the right-front stone
  const pPokerBase = [L.rRing + L.rStoneBase * 1.48, 0.012 * S, 0.34 * S];
  const pPokerTop = [L.rRing + L.rStoneBase * 0.65, 0.44 * S, 0.22 * S];
  makeStrutBetween('camp_fire_poker_shaft', pPokerBase, pPokerTop, [0.009 * S, 0.009 * S], matIron, { radialSeg: 7, parent: animGroup });
  const pokerRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 7, 12);
  const pokerRing = makeMesh('camp_fire_poker_ring', pokerRingGeo, matBrass, false);
  pokerRing.position.set(pPokerTop[0], pPokerTop[1] + 0.022 * S, pPokerTop[2]);
  pokerRing.rotation.y = 0.45;
  animGroup.add(pokerRing);
  pokerRingGeo.dispose();

  // 6. Optional lashed timber cooking tripod + hanging cast-iron camp kettle
  if (hasCookingTripod) {
    const tripodGroup = new THREE.Group();
    tripodGroup.name = 'cooking_tripod_assembly';
    animGroup.add(tripodGroup);

    const rPole = 0.028 * S;
    for (let t = 0; t < 3; t++) {
      const tAng = (t / 3) * Math.PI * 2 + Math.PI / 6;
      const footX = Math.cos(tAng) * L.tripodFootR;
      const footZ = Math.sin(tAng) * L.tripodFootR;
      const overRatio = 0.13;
      const tipX = -footX * overRatio;
      const tipY = L.tripodApexY + L.tripodApexY * overRatio;
      const tipZ = -footZ * overRatio;
      makeStrutBetween(
        `tripod_pole_${t + 1}`,
        [footX, 0, footZ],
        [tipX, tipY, tipZ],
        [rPole * 1.15, rPole * 0.82],
        matBark,
        { radialSeg: 8, parent: tripodGroup }
      );
    }

    // Thick hemp rope lashing coils at tripod apex
    for (let w = 0; w < 3; w++) {
      const lashGeo = new THREE.TorusGeometry(0.056 * S, 0.015 * S, 7, 14);
      const lash = makeMesh(`tripod_lashing_${w + 1}`, lashGeo, matRope, false);
      lash.position.set(0, L.tripodApexY - 0.025 * S + w * 0.026 * S, 0);
      lash.rotation.set(Math.PI * 0.5 + (w - 1) * 0.14, 0, (w - 1) * 0.12);
      tripodGroup.add(lash);
      lashGeo.dispose();
    }

    // Hanging kettle pendulum pivot (zeroed rest pose)
    const potSwingPivot = markNamedPart(mountPivotAtLocal('pot_swing_pivot', tripodGroup, [0, L.tripodApexY - 0.045 * S, 0], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-12, 12], z: [-12, 12] },
      idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
    }));

    const localKettleRimY = L.kettleRimY - (L.tripodApexY - 0.045 * S);
    const bailTopLocalY = localKettleRimY + 0.135 * S;
    const chainSpan = Math.max(0.08 * S, -bailTopLocalY);
    const linkCount = 4;
    const linkStep = chainSpan / linkCount;
    const linkGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    for (let li = 0; li < linkCount; li++) {
      const link = makeMesh(`tripod_chain_link_${li + 1}`, linkGeo, matIron, false);
      link.position.set(0, -linkStep * (li + 0.5), 0);
      link.rotation.y = (li % 2) * (Math.PI * 0.5);
      potSwingPivot.add(link);
    }
    linkGeo.dispose();

    // Sculpted cast-iron camp kettle (watertight hollow-topped lathe vessel)
    const localKettleBotY = L.kettleBotY - (L.tripodApexY - 0.045 * S);
    const kettleGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.68, 0.008 * S],
      [L.rKettle * 0.96, L.kettleH * 0.28],
      [L.rKettle * 1.02, L.kettleH * 0.55],
      [L.rKettle * 0.90, L.kettleH * 0.86],
      [L.rKettle * 0.98, L.kettleH * 0.96],
      [L.rKettle * 0.94, L.kettleH],
      [L.rKettle * 0.84, L.kettleH],
      [L.rKettle * 0.82, L.kettleH * 0.72],
      [0, L.kettleH * 0.72]
    ], lodSeg(20, 14));
    const kettleMesh = markNamedPart(makeMesh('cast_iron_kettle', kettleGeo, matIron));
    kettleMesh.position.set(0, localKettleBotY, 0);
    potSwingPivot.add(kettleMesh);
    kettleGeo.dispose();

    // Brass bail lugs & curved iron bail handle
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.028 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`kettle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass, false);
      lug.position.set(sx * L.rKettle * 0.96, localKettleRimY - 0.015 * S, 0);
      potSwingPivot.add(lug);
    }
    lugGeo.dispose();

    const bailPts = [
      [-L.rKettle * 0.96, localKettleRimY - 0.005 * S, 0],
      [-L.rKettle * 0.82, localKettleRimY + 0.095 * S, 0],
      [0, bailTopLocalY, 0],
      [L.rKettle * 0.82, localKettleRimY + 0.095 * S, 0],
      [L.rKettle * 0.96, localKettleRimY - 0.005 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.009 * S, 14, 7, { capEnds: true, normalHint: [0, 0, 1] });
    const bailMesh = makeMesh('kettle_bail_handle', bailGeo, matIron, false);
    potSwingPivot.add(bailMesh);
    bailGeo.dispose();

    // Simmering stew broth & wooden stirring ladle
    const stewGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.81, 0],
      [L.rKettle * 0.81, 0.024 * S],
      [0, 0.028 * S]
    ], 16);
    const stewMesh = makeMesh('kettle_stew_surface', stewGeo, matStew, false);
    stewMesh.position.set(0, localKettleBotY + L.kettleH * 0.78, 0);
    potSwingPivot.add(stewMesh);
    stewGeo.dispose();

    const ladleStart = [0.02 * S, localKettleBotY + L.kettleH * 0.78, -0.02 * S];
    const ladleEnd = [L.rKettle * 0.92, localKettleRimY + 0.14 * S, 0.08 * S];
    makeStrutBetween('kettle_wooden_ladle', ladleStart, ladleEnd, [0.012 * S, 0.010 * S], matSplit, {
      radialSeg: 7, shadow: false, parent: potSwingPivot
    });

    addCollider({
      name: 'col_tripod_frame',
      type: 'capsule',
      parentNode: animGroup,
      center: [0, L.tripodApexY * 0.54, 0],
      radius: L.rKettle * 1.45,
      height: L.tripodApexY * 0.85,
      axis: 'y',
      layer: 'prop'
    });
  }

  // Standard sockets & primary ground collider
  addSocket('interior_socket', animGroup, [0, L.ashTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasCookingTripod ? L.kettleRimY + 0.02 * S : L.ashTopY + 0.30 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.hearthX, L.hearthH, L.hearthZ], [0, 0.34, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(ringGroup, {
    name: 'col_campfire_ring',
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