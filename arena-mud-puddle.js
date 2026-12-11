// Asset: arena_mud_puddle | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl diorama arena mud hazard puddle with bubbling mud, sunken debris & optional hazard beacon
export const meta = {
  id: 'arena_mud_puddle',
  name: 'Arena Mud Puddle',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'slow_hazard_zone', 'arena_obstacle', 'customizable_colorway'],
  sceneTags: ['arena', 'mud', 'puddle', 'hazard', 'obstacle', 'minigame', 'casual', 'swamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tile_center: 'Center of the mud puddle surface for splash VFX or status zone emitters',
    front_entry: 'Front approach edge of the mud berm for warning decals or impact VFX',
    top_stack: 'Flat top of the sunken arena plank for small pickups or bonus props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_arena',
      options: ['classic_arena', 'swamp_mire', 'tar_pit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    puddleRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.85,
      max: 1.75,
      step: 0.05
    },
    bubbleCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
    },
    hasHazardMarker: {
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
      label: 'Classic Arena Mud',
      values: { colorway: 'classic_arena', accentColor: '', puddleRadius: 1.25, bubbleCount: 4, hasHazardMarker: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Splash Puddle',
      values: { colorway: 'classic_arena', accentColor: '', puddleRadius: 0.85, bubbleCount: 1, hasHazardMarker: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mire Hazard',
      values: { colorway: 'swamp_mire', accentColor: '', puddleRadius: 1.75, bubbleCount: 6, hasHazardMarker: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tar Pit',
      values: { colorway: 'tar_pit', accentColor: '#FF9E2C', puddleRadius: 1.30, bubbleCount: 5, hasHazardMarker: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bog Patch',
      values: { colorway: 'swamp_mire', accentColor: '#3FB950', puddleRadius: 1.55, bubbleCount: 3, hasHazardMarker: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_bumper_post',
    'arena_boost_pad',
    'wooden_arena_barricade',
    'hazard_warning_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_arena', 'swamp_mire', 'tar_pit'], 'classic_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const puddleRadius = clamp(options.puddleRadius, 0.85, 1.75, 1.25);
  const bubbleCount = clampInt(options.bubbleCount, 0, 6, 4);
  const hasHazardMarker = options.hasHazardMarker !== undefined ? Boolean(options.hasHazardMarker) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, puddleRadius, bubbleCount, hasHazardMarker, nightMode, scale: scaleVal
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
    classic_arena: {
      berm: '#9E7B54',
      wet: '#634328',
      liquid: '#4B311D',
      wood: '#9C6B3F',
      stone: '#7A828E',
      tire: '#2E333B',
      iron: '#3A414A',
      brass: '#D4A24C',
      weed: '#56A846',
      glow: '#FF9E2C'
    },
    swamp_mire: {
      berm: '#6E6648',
      wet: '#3F462A',
      liquid: '#2E3D22',
      wood: '#7A5634',
      stone: '#656E6B',
      tire: '#28302C',
      iron: '#343D3B',
      brass: '#C99E48',
      weed: '#3B8C5A',
      glow: '#3FB950'
    },
    tar_pit: {
      berm: '#5B555E',
      wet: '#302D35',
      liquid: '#1B1A22',
      wood: '#6E4726',
      stone: '#525964',
      tire: '#23262E',
      iron: '#3E4652',
      brass: '#D4A24C',
      weed: '#5E7A48',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_arena;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = puddleRadius * S;
  const rPool = rOuter * 0.78;
  const ovalX = 1.08;
  const ovalZ = 0.92;
  const bermH = 0.14 * S;
  const poolY = 0.088 * S;
  const postH = 1.18 * S;
  const rPost = 0.052 * S;
  const signW = 0.44 * S;
  const signH = 0.34 * S;
  const rTire = 0.24 * S;
  const rBeacon = 0.064 * S;
  const postX = -rOuter * 0.72;
  const postZ = -rOuter * 0.52;
  const L = strictLayout({
    S, rOuter, rPool, ovalX, ovalZ, bermH, poolY,
    postH, rPost, signW, signH, rTire, rBeacon, postX, postZ
  });

  const matBerm = makeMat('mat_mud_berm', 'stone_mineral', {
    color: pal.berm, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWet = makeMat('mat_mud_wet', 'primary_surface', {
    color: pal.wet, roughness: 0.54, metalness: 0.04, weathering: 'subtle'
  });
  const matLiquid = makeMat('mat_mud_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.14, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
  });
  registerMaterialEffect(matLiquid, { scrollUV: [0.02, 0.015] });

  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02
  });
  const matTire = makeMat('mat_rubber_tire', 'secondary_trim', {
    color: pal.tire, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWeed = makeMat('mat_weed_tuft', 'cloth_accent', {
    color: pal.weed, roughness: 0.82, metalness: 0.0
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_arena;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mud_berm) matByName.mat_mud_berm.color.set(p.berm);
    if (matByName.mat_mud_wet) matByName.mat_mud_wet.color.set(p.wet);
    if (matByName.mat_mud_liquid) matByName.mat_mud_liquid.color.set(p.liquid);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_rubber_tire) matByName.mat_rubber_tire.color.set(p.tire);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
    if (matByName.mat_weed_tuft) matByName.mat_weed_tuft.color.set(p.weed);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.20);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.40);
    }
  });

  // 1. Primary Massing: Sculpted Outer Arena Berm Basin
  const bermGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter, 0],
    [L.rOuter * 0.97, L.bermH * 0.56],
    [L.rOuter * 0.87, L.bermH],
    [L.rPool * 1.04, L.bermH * 0.92],
    [L.rPool * 0.94, L.poolY - 0.026 * S],
    [0, L.poolY - 0.026 * S]
  ], 28, [L.ovalX, 1.0, L.ovalZ], 42);
  const bermMesh = markNamedPart(makeMesh('mud_outer_berm', bermGeo, matBerm));
  animGroup.add(bermMesh);
  bermGeo.dispose();

  // Organic Mud Bank Lobes breaking oval symmetry around the berm
  const lobeSpecs = [
    { ang: 0.35, rFrac: 0.92, sx: 1.30, sz: 0.92, h: 0.11 },
    { ang: 1.45, rFrac: 0.90, sx: 1.10, sz: 1.25, h: 0.13 },
    { ang: 2.38, rFrac: 0.94, sx: 1.28, sz: 0.95, h: 0.12 },
    { ang: 3.55, rFrac: 0.91, sx: 1.20, sz: 1.05, h: 0.14 },
    { ang: 4.62, rFrac: 0.93, sx: 1.05, sz: 1.32, h: 0.11 },
    { ang: 5.58, rFrac: 0.89, sx: 1.35, sz: 0.90, h: 0.12 }
  ];
  for (let i = 0; i < lobeSpecs.length; i++) {
    const lb = lobeSpecs[i];
    const rLobe = L.rOuter * 0.24;
    const lobeGeo = makeSmoothBlob(rLobe, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.4,
      scaleX: lb.sx, scaleY: lb.h / (rLobe / S) * 0.55, scaleZ: lb.sz, seed: 11 + i * 7
    });
    const lobeMesh = makeMesh(`mud_bank_lobe_${i + 1}`, lobeGeo, matBerm);
    const lx = Math.cos(lb.ang) * L.rOuter * L.ovalX * lb.rFrac;
    const lz = Math.sin(lb.ang) * L.rOuter * L.ovalZ * lb.rFrac;
    lobeMesh.position.set(lx, L.bermH * 0.42, lz);
    lobeMesh.rotation.y = lb.ang + (rand() - 0.5) * 0.3;
    animGroup.add(lobeMesh);
    lobeGeo.dispose();
  }

  // Sculpted Wet Shoreline Rim Ring
  const rimPts = [];
  const rimSegs = 24;
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    const wobble = 1.0 + 0.045 * Math.sin(a * 3 + 0.8) + 0.03 * Math.cos(a * 5 - 0.4);
    rimPts.push([
      Math.cos(a) * L.rPool * L.ovalX * 0.99 * wobble,
      L.poolY + 0.008 * S,
      Math.sin(a) * L.rPool * L.ovalZ * 0.99 * wobble
    ]);
  }
  const wetRimGeo = makeTaperedTube(rimPts, 0.058 * S, 36, 10, {
    closed: true, profile: 'round', aspect: 0.42, normalHint: [0, 1, 0]
  });
  const wetRimMesh = markNamedPart(makeMesh('mud_wet_rim', wetRimGeo, matWet));
  animGroup.add(wetRimMesh);
  wetRimGeo.dispose();

  // Glossy Liquid Mud Surface under water_surface_pivot
  const waterPivot = markNamedPart(mountPivotAtLocal('water_surface_pivot', animGroup, [0, L.poolY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.55 }
  }));

  const poolGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rPool * 0.98, -0.016 * S],
    [L.rPool * 1.00, 0.0],
    [L.rPool * 0.82, 0.008 * S],
    [L.rPool * 0.44, 0.004 * S],
    [0, 0.010 * S]
  ], 28, [L.ovalX, 1.0, L.ovalZ], 48);
  const poolMesh = markNamedPart(makeMesh('mud_surface_pool', poolGeo, matLiquid));
  waterPivot.add(poolMesh);
  poolGeo.dispose();

  // Concentric Mud Ripple Rings on liquid surface
  for (let ri = 0; ri < 2; ri++) {
    const rRing = L.rPool * (0.34 + ri * 0.26);
    const ringPts = [];
    for (let s = 0; s < 20; s++) {
      const a = (s / 20) * Math.PI * 2;
      const w = 1.0 + 0.05 * Math.sin(a * 3 + ri * 1.7);
      ringPts.push([
        Math.cos(a) * rRing * L.ovalX * w + (ri === 0 ? 0.08 * S : -0.05 * S),
        0.009 * S,
        Math.sin(a) * rRing * L.ovalZ * w + (ri === 0 ? -0.04 * S : 0.05 * S)
      ]);
    }
    const ringGeo = makeTaperedTube(ringPts, (0.018 - ri * 0.004) * S, 28, 8, {
      closed: true, profile: 'round', aspect: 0.36, normalHint: [0, 1, 0]
    });
    const ringMesh = makeMesh(`mud_ripple_ring_${ri + 1}`, ringGeo, matLiquid);
    waterPivot.add(ringMesh);
    ringGeo.dispose();
  }

  // 2. Structure Knob: Bubbling Mud Blisters & Burst Crater
  const bubbleLayout = [
    { x: 0.10, z: -0.06, r: 0.115, burst: true },
    { x: -0.26, z: 0.16, r: 0.088, burst: false },
    { x: 0.36, z: 0.24, r: 0.072, burst: false },
    { x: -0.14, z: -0.34, r: 0.095, burst: false },
    { x: 0.42, z: -0.26, r: 0.066, burst: false },
    { x: -0.44, z: -0.06, r: 0.078, burst: false }
  ];
  for (let bi = 0; bi < bubbleCount; bi++) {
    const b = bubbleLayout[bi];
    const bx = b.x * L.rPool * L.ovalX;
    const bz = b.z * L.rPool * L.ovalZ;
    const rBub = b.r * S;
    if (b.burst) {
      const craterGeo = makeLatheProfile([
        [0, -0.01 * S],
        [rBub * 1.12, -0.01 * S],
        [rBub * 1.04, rBub * 0.56],
        [rBub * 0.72, rBub * 0.64],
        [rBub * 0.58, rBub * 0.20],
        [0, rBub * 0.18]
      ], 16, null, 36);
      const craterMesh = markNamedPart(makeMesh(`mud_bubble_${bi + 1}`, craterGeo, matLiquid));
      craterMesh.position.set(bx, 0.004 * S, bz);
      waterPivot.add(craterMesh);
      craterGeo.dispose();

      const coreGeo = makeSmoothBlob(rBub * 0.42, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 0.55, seed: 51 });
      const coreMesh = makeMesh('mud_bubble_glow_core', coreGeo, matBeacon, false);
      coreMesh.position.set(bx, rBub * 0.18, bz);
      waterPivot.add(coreMesh);
      coreGeo.dispose();
    } else {
      const bubGeo = makeSmoothBlob(rBub, {
        wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleY: 0.78, seed: 31 + bi * 5
      });
      const bubMesh = makeMesh(`mud_bubble_${bi + 1}`, bubGeo, matLiquid);
      bubMesh.position.set(bx, rBub * 0.18, bz);
      waterPivot.add(bubMesh);
      bubGeo.dispose();
    }
  }

  // 3. Sunken Arena Duckboard Planks & Rivets (Always present for floor storytelling & top_stack socket)
  const plankGroup = makeOffsetGroup(animGroup, 'sunken_plank_group', {
    rot: [0.06, 0.34, -0.07],
    pos: [L.rPool * 0.36, L.poolY + 0.018 * S, L.rPool * 0.32]
  });
  const plankW = 0.62 * S;
  const plankH = 0.052 * S;
  const plankD = 0.22 * S;
  const plankGeo1 = bakeConvexEdgeHighlight(makeRoundedBox(plankW, plankH, plankD, 0.012 * S, 2, 2.5, 0.96));
  const plank1 = markNamedPart(makeMesh('mud_sunken_plank_1', plankGeo1, matWood));
  plankGroup.add(plank1);
  plankGeo1.dispose();

  const plankGeo2 = bakeConvexEdgeHighlight(makeRoundedBox(plankW * 0.78, plankH * 0.92, plankD * 0.86, 0.011 * S, 2, 2.5, 0.95));
  const plank2 = makeMesh('mud_sunken_plank_2', plankGeo2, matWood);
  plank2.position.set(-0.08 * S, -0.016 * S, -plankD * 1.06);
  plank2.rotation.set(-0.05, -0.14, 0.04);
  plankGroup.add(plank2);
  plankGeo2.dispose();

  const nailGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [ni, nx, nz] of [[1, -0.22, -0.06], [2, -0.22, 0.06], [3, 0.22, -0.06], [4, 0.22, 0.06]]) {
    const nail = makeMesh(`mud_plank_nail_${ni}`, nailGeo, matIron);
    nail.position.set(nx * S, plankH * 0.50, nz * S);
    plankGroup.add(nail);
  }
  nailGeo.dispose();

  // 4. Perimeter Arena Cobblestones, Mud Clods & Berm Weed Tufts (360-degree 4-view detail)
  const cobbleSpecs = [
    { ang: 0.88, rF: 0.92, r: 0.11, sx: 1.25, sy: 0.56, sz: 0.95 },
    { ang: 2.02, rF: 0.89, r: 0.13, sx: 1.10, sy: 0.62, sz: 1.18 },
    { ang: 3.12, rF: 0.93, r: 0.10, sx: 1.32, sy: 0.50, sz: 0.88 },
    { ang: 4.30, rF: 0.90, r: 0.12, sx: 1.15, sy: 0.58, sz: 1.04 },
    { ang: 5.42, rF: 0.94, r: 0.095, sx: 1.20, sy: 0.54, sz: 0.96 }
  ];
  for (let ci = 0; ci < cobbleSpecs.length; ci++) {
    const c = cobbleSpecs[ci];
    const rockRaw = makeSmoothBlob(c.r * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8,
      scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: 70 + ci * 13
    });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rockRaw));
    const rockMesh = makeMesh(`arena_cobble_${ci + 1}`, rockGeo, matStone);
    const rx = Math.cos(c.ang) * L.rOuter * L.ovalX * c.rF;
    const rz = Math.sin(c.ang) * L.rOuter * L.ovalZ * c.rF;
    rockMesh.position.set(rx, L.bermH * 0.68, rz);
    rockMesh.rotation.set((rand() - 0.5) * 0.12, c.ang + rand() * 0.6, (rand() - 0.5) * 0.12);
    animGroup.add(rockMesh);
    rockGeo.dispose();
  }

  const clodAngles = [0.18, 1.72, 3.68, 4.95];
  for (let di = 0; di < clodAngles.length; di++) {
    const a = clodAngles[di];
    const clodGeo = makeSmoothBlob((0.068 + (di % 2) * 0.018) * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.96, seed: 95 + di * 9
    });
    const clodMesh = makeMesh(`mud_clod_${di + 1}`, clodGeo, matWet);
    clodMesh.position.set(
      Math.cos(a) * L.rPool * L.ovalX * 1.06,
      L.bermH * 0.78,
      Math.sin(a) * L.rPool * L.ovalZ * 1.06
    );
    clodMesh.rotation.y = a + 0.4;
    animGroup.add(clodMesh);
    clodGeo.dispose();
  }

  const weedAngles = [1.18, 2.75, 4.02, 5.88];
  for (let wi = 0; wi < weedAngles.length; wi++) {
    const a = weedAngles[wi];
    const weedMesh = makeGroundFoliageClump(`berm_weed_tuft_${wi + 1}`, matWeed, {
      blades: 5, width: 0.055 * S, height: 0.16 * S, tiltDeg: 26
    });
    weedMesh.position.set(
      Math.cos(a) * L.rOuter * L.ovalX * 0.90,
      L.bermH * 0.74,
      Math.sin(a) * L.rOuter * L.ovalZ * 0.90
    );
    weedMesh.rotation.y = a + rand() * 0.8;
    animGroup.add(weedMesh);
  }

  // 5. Structure Knob: Arena Hazard Signpost, Warning Beacon & Sunken Bumper Tire
  if (hasHazardMarker) {
    // Half-submerged rubber arena bumper tire on front-left rim
    const tirePivot = makeOffsetGroup(animGroup, 'sunken_tire_group', {
      rot: [0.46, 0.58, -0.32],
      pos: [-L.rPool * 0.54, L.poolY + 0.045 * S, L.rPool * 0.48]
    });
    const tireGeo = new THREE.TorusGeometry(L.rTire, 0.088 * S, 12, 22);
    const tireMesh = markNamedPart(makeMesh('mud_sunken_tire', tireGeo, matTire));
    tirePivot.add(tireMesh);
    tireGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -0.048 * S], [L.rTire * 0.62, -0.048 * S],
      [L.rTire * 0.66, 0.048 * S], [0, 0.048 * S]
    ], 14, null, 38);
    const hubMesh = makeMesh('mud_sunken_tire_hub', hubGeo, matIron);
    hubMesh.rotation.x = Math.PI / 2;
    tirePivot.add(hubMesh);
    hubGeo.dispose();

    // Tilted Arena Hazard Signpost embedded into rear-left berm
    const postGroup = makeOffsetGroup(animGroup, 'hazard_post_group', {
      rot: [0.05, 0.28, -0.06],
      pos: [L.postX, L.bermH * 0.62, L.postZ]
    });

    const postGeo = makeLatheProfile([
      [0, -0.04 * S],
      [L.rPost * 1.18, -0.04 * S],
      [L.rPost * 1.05, L.postH * 0.52],
      [L.rPost * 0.90, L.postH],
      [0, L.postH]
    ], 14, null, 38);
    const postMesh = markNamedPart(makeMesh('hazard_sign_post', postGeo, matWood));
    postGroup.add(postMesh);
    postGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPost * 1.55, 0], [L.rPost * 1.48, 0.095 * S], [0, 0.095 * S]
    ], 14, null, 34));
    const collarMesh = makeMesh('hazard_post_collar', collarGeo, matIron);
    collarMesh.position.set(0, 0.015 * S, 0);
    postGroup.add(collarMesh);
    collarGeo.dispose();

    // Beveled Octagonal Hazard Signboard
    const sw = L.signW * 0.5;
    const sh = L.signH * 0.5;
    const cCut = 0.065 * S;
    const signPts = [
      [-sw + cCut, sh], [sw - cCut, sh],
      [sw, sh - cCut], [sw, -sh + cCut],
      [sw - cCut, -sh], [-sw + cCut, -sh],
      [-sw, -sh + cCut], [-sw, sh - cCut]
    ];
    const signBoardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(signPts, 0.036 * S, 0.009 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const signBoard = markNamedPart(makeMesh('hazard_sign_board', signBoardGeo, matIron));
    signBoard.position.set(0, L.postH * 0.72, L.rPost + 0.014 * S);
    postGroup.add(signBoard);
    signBoardGeo.dispose();

    // Back Mounting Strap & Rivets (back_34 detail)
    const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.5, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    const backStrap = makeMesh('hazard_sign_back_bracket', backStrapGeo, matBrass);
    backStrap.position.set(0, L.postH * 0.72, -L.rPost * 0.85);
    postGroup.add(backStrap);
    backStrapGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [bi, bx, by] of [[1, -0.04, 0.04], [2, 0.04, 0.04], [3, -0.04, -0.04], [4, 0.04, -0.04]]) {
      const bolt = makeMesh(`hazard_back_bolt_${bi}`, boltGeo, matIron);
      bolt.position.set(bx * S, L.postH * 0.72 + by * S, -L.rPost * 1.18);
      postGroup.add(bolt);
    }
    boltGeo.dispose();

    // 512px Canvas Decal on Front of Signboard
    const matHazardDecal = makeCanvasDecal('mat_mud_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5B82E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#23262E';
      for (let i = -h; i < w + h; i += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(i, 0);
        ctx2d.lineTo(i + 20, 0);
        ctx2d.lineTo(i - 12, 34);
        ctx2d.lineTo(i - 32, 34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(i, h - 34);
        ctx2d.lineTo(i + 20, h - 34);
        ctx2d.lineTo(i - 12, h);
        ctx2d.lineTo(i - 32, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#23262E';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      // Mud splash icon
      ctx2d.fillStyle = '#4B311D';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.44, 72, 34, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.31, 14, 0, Math.PI * 2);
      ctx2d.arc(w * 0.67, h * 0.29, 12, 0, Math.PI * 2);
      ctx2d.arc(w * 0.52, h * 0.24, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#23262E';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SLOW MUD', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 384, roughness: 0.38, metalness: 0.08 });

    mountSurfaceDecal('hazard_sign_decal', signBoard, matHazardDecal, [L.signW * 0.84, L.signH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: postGroup
    });

    // Top Warning Beacon Lantern under beacon_core_pivot
    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', postGroup, [0, L.postH + L.rBeacon * 1.15, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.rBeacon * 1.18],
      [L.rBeacon * 1.15, -L.rBeacon * 1.18],
      [L.rBeacon * 1.24, -L.rBeacon * 0.72],
      [0, -L.rBeacon * 0.72]
    ], 14, null, 34));
    const lanternBase = makeMesh('hazard_beacon_base', lanternBaseGeo, matIron);
    beaconPivot.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.rBeacon * 0.78],
      [L.rBeacon * 1.38, L.rBeacon * 0.78],
      [L.rBeacon * 1.05, L.rBeacon * 1.25],
      [L.rBeacon * 0.25, L.rBeacon * 1.48],
      [0, L.rBeacon * 1.52]
    ], 14, null, 34));
    const lanternCap = makeMesh('hazard_beacon_cap', lanternCapGeo, matBrass);
    beaconPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.86, 1)));
    const beaconCore = markNamedPart(makeMesh('hazard_beacon_lens', coreGeo, matBeacon, false));
    beaconPivot.add(beaconCore);
    coreGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const a = (ci / 3) * Math.PI * 2 + 0.4;
      const gx = Math.cos(a) * L.rBeacon * 1.06;
      const gz = Math.sin(a) * L.rBeacon * 1.06;
      makeStrutBetween(
        `hazard_beacon_cage_${ci + 1}`,
        [gx, -L.rBeacon * 0.78, gz],
        [gx, L.rBeacon * 0.84, gz],
        0.008 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: beaconPivot }
      );
    }
  }

  // Standard Sockets
  addSocket('tile_center', waterPivot, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.bermH * 0.65, L.rOuter * L.ovalZ], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });
  addSocket('top_stack', plankGroup, [0, plankH * 0.5 + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  // Analytical Colliders
  addCollider({
    name: 'col_mud_basin',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bermH * 0.5, 0],
    halfExtents: [L.rOuter * L.ovalX, L.bermH * 0.5, L.rOuter * L.ovalZ],
    layer: 'terrain'
  });
  if (hasHazardMarker) {
    addCollider({
      name: 'col_hazard_post',
      type: 'box',
      parentNode: animGroup,
      center: [L.postX, L.bermH * 0.62 + L.postH * 0.55, L.postZ],
      halfExtents: [L.signW * 0.55, L.postH * 0.6, L.signW * 0.35],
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