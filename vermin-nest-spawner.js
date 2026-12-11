// Asset: vermin_nest_spawner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated dungeon burrow spawner with hinged iron grate, pulsing brood core, egg clusters, and hazard post.

export const meta = {
  id: 'vermin_nest_spawner',
  name: 'Vermin Nest Spawner',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'enemy_spawner', 'openable_hatch', 'destructible_nest', 'customizable_colorway'],
  sceneTags: ['dungeon', 'vermin', 'nest', 'spawner', 'burrow', 'prop', 'fantasy', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed burrow pit for spawn VFX or loot drops',
    top_stack: 'Top center of the hinged iron grate for status markers or small props',
    slot_1: 'Front-right rim alcove for bait, trap triggers, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sewer_moss',
      options: ['sewer_moss', 'plague_crypt', 'ember_burrow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nestRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    eggClusterCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 0,
      max: 8,
      step: 1
    },
    hasWarningSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sewer Moss Burrow',
      values: { colorway: 'sewer_moss', accentColor: '', nestRadius: 0.62, eggClusterCount: 5, hasWarningSign: true, openAmount: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Sealed Dormant Den',
      values: { colorway: 'plague_crypt', accentColor: '', nestRadius: 0.48, eggClusterCount: 0, hasWarningSign: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Swarming Brood Nest',
      values: { colorway: 'ember_burrow', accentColor: '', nestRadius: 0.80, eggClusterCount: 8, hasWarningSign: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Night Plague Spawner',
      values: { colorway: 'plague_crypt', accentColor: '#76FF03', nestRadius: 0.66, eggClusterCount: 6, hasWarningSign: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unmarked Ember Pit',
      values: { colorway: 'ember_burrow', accentColor: '#FF9E2C', nestRadius: 0.72, eggClusterCount: 3, hasWarningSign: false, openAmount: 0.40, nightMode: false }
    }
  },
  relatedAssets: [
    'sewer_rat_minion',
    'dungeon_floor_grate',
    'toxic_slime_puddle',
    'wooden_dungeon_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sewer_moss', 'plague_crypt', 'ember_burrow'], 'sewer_moss');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nestRadius = clamp(options.nestRadius, 0.48, 0.80, 0.62);
  const eggClusterCount = clampInt(options.eggClusterCount, 0, 8, 5);
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, nestRadius, eggClusterCount, hasWarningSign, openAmount, nightMode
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
    sewer_moss: {
      mound: '#5E5343',
      stone: '#6B747E',
      wood: '#7A5230',
      bone: '#E6DCC8',
      iron: '#3A414A',
      brass: '#C9963E',
      egg: '#7BA85B',
      pit: '#1D1A21',
      glow: '#88FF3B'
    },
    plague_crypt: {
      mound: '#4A4754',
      stone: '#606675',
      wood: '#5A4132',
      bone: '#D8D4C5',
      iron: '#2F3542',
      brass: '#A69056',
      egg: '#6E5A9E',
      pit: '#16131E',
      glow: '#00E5FF'
    },
    ember_burrow: {
      mound: '#4F3B33',
      stone: '#5E5654',
      wood: '#5C3824',
      bone: '#E2D0B6',
      iron: '#353136',
      brass: '#D4923A',
      egg: '#B85A3A',
      pit: '#1C1210',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sewer_moss;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = nestRadius / 0.62;
  const rMound = nestRadius;
  const moundH = 0.26 * S;
  const rRimOuter = nestRadius * 0.74;
  const rRimInner = nestRadius * 0.50;
  const collarBaseY = 0.14 * S;
  const collarTopY = 0.34 * S;
  const pitFloorY = 0.09 * S;
  const rGrate = rRimInner + 0.042 * S;
  const grateThick = 0.032 * S;
  const hingeY = collarTopY + grateThick * 0.5;
  const hingeZ = -rGrate;
  const coreY = pitFloorY + 0.085 * S;
  const rCore = rRimInner * 0.34;
  const rEgg = 0.068 * S;
  const signX = -(rMound * 0.86);
  const signZ = rMound * 0.28;
  const signPostH = 0.72 * S;

  const L = strictLayout({
    S, rMound, moundH, rRimOuter, rRimInner, collarBaseY, collarTopY,
    pitFloorY, rGrate, grateThick, hingeY, hingeZ, coreY, rCore, rEgg,
    signX, signZ, signPostH, eggClusterCount, hasWarningSign
  });

  const matMound = makeMat('mat_nest_mound', 'stone_mineral', {
    color: pal.mound, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_nest_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_nest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBone = makeMat('mat_nest_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.52, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_nest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_nest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEgg = makeMat('mat_nest_egg', 'organic_skin', {
    color: pal.egg, roughness: 0.16, metalness: 0.08,
    microTexture: true, microKind: 'hide_wrinkle', surfaceFinish: 'glossy'
  });
  const matPit = makeMat('mat_nest_pit_dark', 'secondary_trim', {
    color: pal.pit, roughness: 0.92, metalness: 0.0
  });
  const matCore = makeMat('mat_nest_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sewer_moss;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nest_mound) matByName.mat_nest_mound.color.set(p.mound);
    if (matByName.mat_nest_stone) matByName.mat_nest_stone.color.set(p.stone);
    if (matByName.mat_nest_wood) matByName.mat_nest_wood.color.set(p.wood);
    if (matByName.mat_nest_bone) matByName.mat_nest_bone.color.set(p.bone);
    if (matByName.mat_nest_iron) matByName.mat_nest_iron.color.set(p.iron);
    if (matByName.mat_nest_brass) matByName.mat_nest_brass.color.set(p.brass);
    if (matByName.mat_nest_egg) matByName.mat_nest_egg.color.set(p.egg);
    if (matByName.mat_nest_pit_dark) matByName.mat_nest_pit_dark.color.set(p.pit);
    if (matByName.mat_nest_core) {
      matByName.mat_nest_core.color.set(gHex);
      setDayEmissive(matByName.mat_nest_core, gHex, 0.24);
      setNightEmissive(matByName.mat_nest_core, gHex, 1.45);
    }
  });

  // 1. Primary Earthen Burrow Mound (watertight stepped lathe + organic outer lobes)
  const moundProfile = [
    [0, 0],
    [L.rMound * 1.02, 0],
    [L.rMound * 0.98, 0.05 * S],
    [L.rMound * 0.88, 0.13 * S],
    [L.rRimOuter * 1.06, L.moundH * 0.88],
    [L.rRimOuter * 0.96, L.moundH],
    [L.rRimInner * 0.98, L.moundH],
    [L.rRimInner * 0.92, L.pitFloorY],
    [0, L.pitFloorY]
  ];
  const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(moundProfile, lodSeg(14, 10), [1.04, 1.0, 0.96], 34)));
  const moundMesh = markNamedPart(makeMesh('nest_mound_base', moundGeo, matMound));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // 2. Sculpted Hollow Stone Wellhead Collar
  const collarProfile = [
    [L.rRimInner, L.collarBaseY],
    [L.rRimOuter, L.collarBaseY],
    [L.rRimOuter * 1.03, L.collarBaseY + 0.06 * S],
    [L.rRimOuter * 1.01, L.collarTopY - 0.024 * S],
    [L.rRimOuter * 0.96, L.collarTopY],
    [L.rRimInner + 0.018 * S, L.collarTopY],
    [L.rRimInner, L.collarTopY - 0.020 * S],
    [L.rRimInner, L.collarBaseY]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(collarProfile, lodSeg(12, 8), null, 38)));
  const collarMesh = markNamedPart(makeMesh('nest_stone_collar', collarGeo, matStone));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Recessed Dark Pit Void Floor
  const pitProfile = [
    [0, L.pitFloorY - 0.012 * S],
    [L.rRimInner * 0.98, L.pitFloorY - 0.012 * S],
    [L.rRimInner * 0.98, L.pitFloorY + 0.016 * S],
    [0, L.pitFloorY + 0.016 * S]
  ];
  const pitGeo = makeLatheProfile(pitProfile, lodSeg(12, 8));
  const pitMesh = markNamedPart(makeMesh('nest_pit_void', pitGeo, matPit, false));
  animGroup.add(pitMesh);
  pitGeo.dispose();

  // 3. Individual Faceted Rim Capstones & Perimeter Boulders (360-degree detail)
  const capStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.13 * S, 0.016 * S, { segments: 1, smoothness: 2.35, taper: 0.92 }));
  const stoneCount = 8;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + 0.22;
    const rad = (L.rRimInner + L.rRimOuter) * 0.5;
    const stone = makeMesh(`nest_capstone_${i + 1}`, capStoneGeo, matStone);
    stone.position.set(Math.cos(ang) * rad, L.collarTopY - 0.032 * S + (rand() - 0.5) * 0.010 * S, Math.sin(ang) * rad);
    stone.rotation.set((rand() - 0.5) * 0.06, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.06);
    animGroup.add(stone);
  }
  capStoneGeo.dispose();

  const rubbleAngles = [0.45, 1.35, 2.35, 3.65, 4.75, 5.65];
  const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 17 })));
  for (let i = 0; i < rubbleAngles.length; i++) {
    const ang = rubbleAngles[i];
    const dist = L.rMound * (0.82 + (i % 2) * 0.08);
    const rock = makeMesh(`nest_rubble_${i + 1}`, rubbleGeo, i % 2 === 0 ? matStone : matMound);
    rock.position.set(Math.cos(ang) * dist, 0.048 * S, Math.sin(ang) * dist);
    rock.rotation.set(0.05 * (i % 3 - 1), ang * 1.3, 0.04 * (i % 2 ? 1 : -1));
    animGroup.add(rock);
  }
  rubbleGeo.dispose();

  // 4. Pulsing Bioluminescent Brood Core (core_pivot Standard Energy Core Node)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.9 }
  }));
  const coreHeartGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCore, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.05, seed: 23
  })));
  const coreHeart = markNamedPart(makeMesh('nest_brood_core', coreHeartGeo, matCore, false));
  corePivot.add(coreHeart);
  coreHeartGeo.dispose();

  for (let v = 0; v < 3; v++) {
    const a = (v / 3) * Math.PI * 2 + 0.4;
    const veinPts = [
      [Math.cos(a) * L.rCore * 0.65, -0.01 * S, Math.sin(a) * L.rCore * 0.65],
      [Math.cos(a + 0.18) * L.rRimInner * 0.56, 0.015 * S, Math.sin(a + 0.18) * L.rRimInner * 0.56],
      [Math.cos(a + 0.30) * L.rRimInner * 0.84, 0.03 * S, Math.sin(a + 0.30) * L.rRimInner * 0.84]
    ];
    const veinGeo = makeTaperedTube(veinPts, [0.022 * S, 0.014 * S, 0.008 * S], 8, 6, { capEnds: true });
    const vein = makeMesh(`nest_brood_vein_${v + 1}`, veinGeo, matCore, false);
    corePivot.add(vein);
    veinGeo.dispose();
  }

  // 5. Arching Bleached Bone Ribs & Tangled Root Tendrils (Clear of Grate Hinge Arc)
  const ribDefs = [
    { ang: 0.65, h: 0.36 * S, lean: 0.14 * S },
    { ang: 1.15, h: 0.28 * S, lean: 0.11 * S },
    { ang: -0.78, h: 0.32 * S, lean: 0.12 * S },
    { ang: 2.35, h: 0.26 * S, lean: 0.10 * S }
  ];
  for (let i = 0; i < ribDefs.length; i++) {
    const rd = ribDefs[i];
    const r0 = L.rRimOuter * 0.96;
    const cx = Math.cos(rd.ang);
    const cz = Math.sin(rd.ang);
    const pts = [
      [cx * r0, L.collarBaseY + 0.02 * S, cz * r0],
      [cx * (r0 + rd.lean * 0.95), L.collarTopY + rd.h * 0.48, cz * (r0 + rd.lean * 0.95)],
      [cx * (r0 + rd.lean * 0.35), L.collarTopY + rd.h, cz * (r0 + rd.lean * 0.35)]
    ];
    const ribGeo = makeTaperedTube(pts, [0.028 * S, 0.020 * S, 0.009 * S], 10, 7, { capEnds: true });
    const rib = makeMesh(`nest_bone_rib_${i + 1}`, ribGeo, matBone);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const rootAngles = [0.15, 2.05, 4.10];
  for (let i = 0; i < rootAngles.length; i++) {
    const a = rootAngles[i];
    const pts = [
      [Math.cos(a) * L.rRimOuter * 0.88, L.collarBaseY + 0.06 * S, Math.sin(a) * L.rRimOuter * 0.88],
      [Math.cos(a + 0.16) * L.rMound * 0.84, 0.10 * S, Math.sin(a + 0.16) * L.rMound * 0.84],
      [Math.cos(a + 0.28) * L.rMound * 1.00, 0.018 * S, Math.sin(a + 0.28) * L.rMound * 1.00]
    ];
    const rootGeo = makeTaperedTube(pts, [0.026 * S, 0.019 * S, 0.010 * S], 8, 6, { capEnds: true });
    const rootMesh = makeMesh(`nest_root_tendril_${i + 1}`, rootGeo, matWood);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  // Front Peeking Vermin Alcove Eyes (high-contrast focal affordance on +Z face)
  const alcoveFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.08 * S, 0.018 * S, { segments: 1, smoothness: 2.3 }));
  const alcoveFrame = makeMesh('nest_front_alcove', alcoveFrameGeo, matPit);
  alcoveFrame.position.set(0, 0.11 * S, L.rMound * 0.84);
  animGroup.add(alcoveFrame);
  alcoveFrameGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eye = makeMesh(`nest_alcove_eye_${side}`, eyeGeo, matCore, false);
    eye.position.set(sx * 0.032 * S, 0.115 * S, L.rMound * 0.88);
    animGroup.add(eye);
  }
  eyeGeo.dispose();

  // 6. Vermin Brood Egg Sacs (Controlled by eggClusterCount structure knob)
  if (L.eggClusterCount > 0) {
    const eggGeo = makeSmoothBlob(L.rEgg, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 0.86, scaleY: 1.24, scaleZ: 0.86, seed: 31
    });
    const eggCapGeo = new THREE.SphereGeometry(L.rEgg * 0.34, 8, 6);
    const eggSlots = [
      { x: 0.14 * S, y: L.pitFloorY + 0.068 * S, z: 0.11 * S, sc: 0.92, rx: 0.14, rz: -0.18 },
      { x: -0.15 * S, y: L.pitFloorY + 0.065 * S, z: 0.09 * S, sc: 0.86, rx: 0.10, rz: 0.20 },
      { x: 0.04 * S, y: L.pitFloorY + 0.062 * S, z: -0.15 * S, sc: 0.84, rx: -0.16, rz: 0.08 },
      { x: L.rRimOuter * 0.84, y: 0.13 * S, z: L.rRimOuter * 0.52, sc: 1.08, rx: 0.22, rz: -0.26 },
      { x: L.rRimOuter * 0.98, y: 0.09 * S, z: L.rRimOuter * 0.32, sc: 0.88, rx: 0.18, rz: -0.32 },
      { x: -L.rRimOuter * 0.72, y: 0.12 * S, z: L.rRimOuter * 0.68, sc: 0.96, rx: 0.24, rz: 0.22 },
      { x: L.rRimOuter * 0.62, y: 0.12 * S, z: -L.rRimOuter * 0.76, sc: 0.94, rx: -0.22, rz: -0.18 },
      { x: -L.rRimOuter * 0.82, y: 0.10 * S, z: -L.rRimOuter * 0.44, sc: 0.85, rx: -0.16, rz: 0.24 }
    ];
    for (let i = 0; i < L.eggClusterCount; i++) {
      const slot = eggSlots[i];
      const egg = makeMesh(`nest_egg_sac_${i + 1}`, eggGeo, matEgg);
      egg.position.set(slot.x, slot.y, slot.z);
      egg.rotation.set(slot.rx, i * 0.9, slot.rz);
      egg.scale.set(slot.sc, slot.sc, slot.sc);
      animGroup.add(egg);

      if (i % 2 === 0) {
        const glowSpot = makeMesh(`nest_egg_glow_${i + 1}`, eggCapGeo, matCore, false);
        glowSpot.position.set(slot.x, slot.y + L.rEgg * 0.72 * slot.sc, slot.z);
        animGroup.add(glowSpot);
      }
    }
    eggGeo.dispose();
    eggCapGeo.dispose();
  }

  // 7. Articulated Hinged Iron Sewer Grate (lid_pivot -> lid_open_offset, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Rear iron hinge knuckles anchored to stone collar
  const knuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.085 * S, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`nest_hinge_knuckle_${side}`, knuckleGeo, matBrass);
    knuckle.position.set(sx * L.rGrate * 0.44, L.hingeY, L.hingeZ);
    animGroup.add(knuckle);

    makeStrutBetween(`nest_hinge_strap_${side}`, [sx * L.rGrate * 0.44, 0, 0], [sx * L.rGrate * 0.44, 0, 0.08 * S], [0.018 * S, 0.015 * S], matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: lidOffset
    });
  }
  knuckleGeo.dispose();

  // Grate outer circular ring (watertight lathe)
  const ringIn = L.rGrate - 0.044 * S;
  const grateRingProfile = [
    [ringIn, -L.grateThick * 0.5],
    [L.rGrate, -L.grateThick * 0.5],
    [L.rGrate + 0.008 * S, 0],
    [L.rGrate, L.grateThick * 0.5],
    [ringIn, L.grateThick * 0.5],
    [ringIn, -L.grateThick * 0.5]
  ];
  const grateRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(grateRingProfile, lodSeg(18, 12), null, 36));
  const grateRing = markNamedPart(makeMesh('nest_grate_ring', grateRingGeo, matIron));
  grateRing.position.set(0, 0, L.rGrate);
  lidOffset.add(grateRing);
  grateRingGeo.dispose();

  // Longitudinal iron grate bars
  const barOffsets = [-0.64, -0.32, 0.0, 0.32, 0.64];
  for (let i = 0; i < barOffsets.length; i++) {
    const bx = barOffsets[i] * ringIn;
    const halfChord = Math.sqrt(Math.max(0.01, ringIn * ringIn - bx * bx));
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.grateThick * 0.78, halfChord * 2 + 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
    const bar = makeMesh(`nest_grate_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(bx, 0, L.rGrate);
    lidOffset.add(bar);
    barGeo.dispose();
  }

  // Transverse crossbar (offset slightly in Y to prevent coplanar Z-fighting)
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(ringIn * 2 + 0.022 * S, L.grateThick * 0.68, 0.032 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const crossBar = makeMesh('nest_grate_crossbar', crossGeo, matIron);
  crossBar.position.set(0, 0.007 * S, L.rGrate);
  lidOffset.add(crossBar);
  crossGeo.dispose();

  // Front brass clasp, glowing rune lock & domed perimeter rivets
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S], [0.036 * S, -0.042 * S], [0, -0.062 * S], [-0.036 * S, -0.042 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const clasp = markNamedPart(makeMesh('nest_grate_clasp', claspGeo, matBrass));
  clasp.position.set(0, -0.006 * S, L.rGrate * 2 + 0.006 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const claspGem = makeMesh('nest_grate_gem', claspGemGeo, matCore, false);
  claspGem.position.set(0, -0.004 * S, L.rGrate * 2 + 0.024 * S);
  lidOffset.add(claspGem);
  claspGemGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let r = 0; r < 6; r++) {
    const a = (r / 6) * Math.PI * 2 + 0.25;
    const rad = L.rGrate - 0.022 * S;
    const rivet = makeMesh(`nest_grate_rivet_${r + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(a) * rad, L.grateThick * 0.5 + 0.004 * S, L.rGrate + Math.sin(a) * rad);
    lidOffset.add(rivet);
  }
  rivetGeo.dispose();

  // 8. Asymmetric Side Warning Signpost & Hazard Crest Decal (Controlled by hasWarningSign knob)
  if (L.hasWarningSign) {
    const signGroup = makeGroup('nest_warning_sign_group');
    signGroup.position.set(L.signX, 0, L.signZ);
    signGroup.rotation.set(0.04, 0.42, -0.07);
    animGroup.add(signGroup);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.signPostH, 0.068 * S, 0.012 * S, { segments: 1, smoothness: 2.3, taper: 0.88 }));
    const postMesh = markNamedPart(makeMesh('nest_sign_post', postGeo, matWood));
    postMesh.position.set(0, L.signPostH * 0.5 - 0.015 * S, 0);
    signGroup.add(postMesh);
    postGeo.dispose();

    const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.048 * S, 0.084 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
    const collarBand = makeMesh('nest_sign_iron_band', collarBandGeo, matIron);
    collarBand.position.set(0, L.signPostH * 0.24, 0);
    signGroup.add(collarBand);
    collarBandGeo.dispose();

    const boardW = 0.28 * S;
    const boardH = 0.22 * S;
    const boardD = 0.036 * S;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.010 * S, { segments: 1, smoothness: 2.4 }));
    const boardMesh = markNamedPart(makeMesh('nest_sign_board', boardGeo, matWood));
    boardMesh.position.set(0.03 * S, L.signPostH * 0.78, 0.036 * S);
    signGroup.add(boardMesh);
    boardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_nest_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#38261A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E6DCC8';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, 42, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.24, 18, 0, Math.PI * 2);
      ctx2d.arc(w * 0.66, h * 0.24, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#241710';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.42, 8, 0, Math.PI * 2);
      ctx2d.arc(w * 0.58, h * 0.42, 8, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('VERMIN', w * 0.5, h * 0.84, w - 44);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });

    mountSurfaceDecal('nest_sign_crest_decal', boardMesh, matSignDecal, [boardW * 0.86, boardH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGroup
    });

    makeStrutBetween('nest_sign_brace', [0, L.signPostH * 0.34, 0], [0.16 * S, 0.14 * S, -0.08 * S], [0.020 * S, 0.018 * S], matWood, {
      embed: 0.015 * S, radialSeg: 8, parent: signGroup
    });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coreY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.grateThick * 0.5 + 0.008 * S, L.rGrate], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rRimOuter * 0.78, 0.16 * S, L.rRimOuter * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_nest_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_nest_grate',
    type: 'box',
    parentNode: lidOffset,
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