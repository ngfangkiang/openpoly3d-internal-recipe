// Asset: wooden_skiff_boat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy clinker-styled wooden fishing skiff with hollow lofted hull, hinged bow locker, articulated oars & rudder.
// Rig: hinge_mechanism | Pivot: bottom-center | Forward: +Z

export const meta = {
  id: 'wooden_skiff_boat',
  name: 'Wooden Skiff Boat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'seatable_prop', 'customizable_colorway'],
  sceneTags: ['fishing', 'boat', 'skiff', 'wood', 'cozy', 'watercraft', 'harbor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bow storage locker cavity for tackle, bait, or small pickups',
    seat_point: 'Midships rowing thwart bench center for seated angler or cargo',
    top_stack: 'Top center of the bow locker lid for resting lanterns or tackle boxes',
    driver_seat: 'Stern steering bench seat aligned with the rudder tiller'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_classic',
      options: ['cedar_classic', 'coastal_teal', 'weathered_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullLength: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasFishingGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Cozy Skiff',
      values: { colorway: 'cedar_classic', accentColor: '', hullLength: 3.2, hasFishingGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy',
      values: { colorway: 'weathered_driftwood', accentColor: '', hullLength: 2.6, hasFishingGear: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Coastal Skiff Open',
      values: { colorway: 'coastal_teal', accentColor: '', hullLength: 3.8, hasFishingGear: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Night Fisher',
      values: { colorway: 'coastal_teal', accentColor: '#FF9E2C', hullLength: 3.4, hasFishingGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Rowboat Open',
      values: { colorway: 'cedar_classic', accentColor: '#00E5FF', hullLength: 3.0, hasFishingGear: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_fishing_dock_pier',
    'cozy_tackle_box',
    'harbor_mooring_bollard',
    'wicker_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFuselageCockpitSection,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_classic', 'coastal_teal', 'weathered_driftwood'], 'cedar_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullLength = clamp(options.hullLength, 2.6, 3.8, 3.2);
  const hasFishingGear = options.hasFishingGear !== undefined ? Boolean(options.hasFishingGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullLength, hasFishingGear, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_classic:       { hull: '#9C6B3F', darkWood: '#6E4726', paint: '#C93B4B', brass: '#D4A24C', iron: '#3A414A', rope: '#D8C39E', leather: '#5A3A22', glow: '#FF9E2C' },
    coastal_teal:        { hull: '#A8784A', darkWood: '#68462A', paint: '#2D7D8A', brass: '#D9AA52', iron: '#38414C', rope: '#E2D1AE', leather: '#5C3C24', glow: '#FF9E2C' },
    weathered_driftwood: { hull: '#857768', darkWood: '#594E43', paint: '#52657A', brass: '#B89452', iron: '#353B42', rope: '#C9B99B', leather: '#4D392B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = hullLength * S;
  const halfL = len * 0.5;
  const beam = 1.24 * S;
  const halfW = beam * 0.5;
  const keelH = 0.055 * S;
  const floorY = keelH + 0.065 * S;
  const gunwaleMid = 0.48 * S;
  const gunwaleStern = 0.53 * S;
  const gunwaleBow = 0.59 * S;
  const lockerD = 0.34 * S;
  const lockerZ = halfL * 0.44;
  const lockerW = halfW * 1.16;
  const lockerH = 0.24 * S;
  const lockerTopY = floorY + lockerH;
  const midBenchY = floorY + 0.24 * S;
  const sternBenchY = floorY + 0.25 * S;
  const oarlockZ = 0.16 * S;
  const oarlockX = halfW * 0.94;

  const L = strictLayout({
    S, len, halfL, beam, halfW, keelH, floorY,
    gunwaleMid, gunwaleStern, gunwaleBow,
    lockerD, lockerZ, lockerW, lockerH, lockerTopY,
    midBenchY, sternBenchY, oarlockZ, oarlockX,
    smooth: roleProfile.smoothness || 2.35
  });

  const matHull = makeMat('mat_skiff_hull', 'wood_natural', {
    color: pal.hull, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_skiff_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matPaint = makeMat('mat_skiff_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_skiff_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_skiff_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRope = makeMat('mat_skiff_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_skiff_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matGlass = makeMat('mat_skiff_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_skiff_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_skiff_hull) matByName.mat_skiff_hull.color.set(p.hull);
    if (matByName.mat_skiff_dark_wood) matByName.mat_skiff_dark_wood.color.set(p.darkWood);
    if (matByName.mat_skiff_paint) matByName.mat_skiff_paint.color.set(p.paint);
    if (matByName.mat_skiff_brass) matByName.mat_skiff_brass.color.set(p.brass);
    if (matByName.mat_skiff_iron) matByName.mat_skiff_iron.color.set(p.iron);
    if (matByName.mat_skiff_rope) matByName.mat_skiff_rope.color.set(p.rope);
    if (matByName.mat_skiff_leather) matByName.mat_skiff_leather.color.set(p.leather);
    if (matByName.mat_skiff_glow) {
      matByName.mat_skiff_glow.color.set(gHex);
      setDayEmissive(matByName.mat_skiff_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_skiff_glow, gHex, 1.55);
    }
  });

  // 1. Primary Hollow Wooden Skiff Hull (Lofted 10-vertex U-channel + closed stern transom & bow foredeck)
  const hullStations = [
    { t: 0.00, profile: makeFuselageCockpitSection(L.halfW * 0.64, L.gunwaleStern, L.gunwaleStern, L.keelH + 0.04 * S, L.halfW * 0.50, { chineY: L.keelH + 0.14 * S, bellyWidthRatio: 0.64, closed: true, crownY: L.gunwaleStern }) },
    { t: 0.04, profile: makeFuselageCockpitSection(L.halfW * 0.67, L.gunwaleStern, L.gunwaleStern, L.keelH + 0.03 * S, L.halfW * 0.54, { chineY: L.keelH + 0.13 * S, bellyWidthRatio: 0.66, closed: true, crownY: L.gunwaleStern }) },
    { t: 0.06, profile: makeFuselageCockpitSection(L.halfW * 0.70, L.gunwaleStern - 0.01 * S, L.floorY, L.keelH + 0.02 * S, L.halfW * 0.58, { chineY: L.keelH + 0.12 * S, sillWidth: 0.05 * S, bellyWidthRatio: 0.68 }) },
    { t: 0.26, profile: makeFuselageCockpitSection(L.halfW * 0.92, L.gunwaleMid + 0.015 * S, L.floorY, L.keelH, L.halfW * 0.79, { chineY: L.keelH + 0.10 * S, sillWidth: 0.055 * S, bellyWidthRatio: 0.72 }) },
    { t: 0.50, profile: makeFuselageCockpitSection(L.halfW * 1.00, L.gunwaleMid, L.floorY, L.keelH, L.halfW * 0.87, { chineY: L.keelH + 0.095 * S, sillWidth: 0.055 * S, bellyWidthRatio: 0.74 }) },
    { t: 0.70, profile: makeFuselageCockpitSection(L.halfW * 0.84, L.gunwaleMid + 0.04 * S, L.floorY, L.keelH + 0.015 * S, L.halfW * 0.71, { chineY: L.keelH + 0.12 * S, sillWidth: 0.055 * S, bellyWidthRatio: 0.64 }) },
    { t: 0.78, profile: makeFuselageCockpitSection(L.halfW * 0.69, L.gunwaleBow - 0.02 * S, L.floorY + 0.02 * S, L.keelH + 0.04 * S, L.halfW * 0.56, { chineY: L.keelH + 0.15 * S, sillWidth: 0.05 * S, bellyWidthRatio: 0.54 }) },
    { t: 0.81, profile: makeFuselageCockpitSection(L.halfW * 0.63, L.gunwaleBow - 0.01 * S, L.gunwaleBow - 0.01 * S, L.keelH + 0.06 * S, L.halfW * 0.50, { chineY: L.keelH + 0.17 * S, bellyWidthRatio: 0.48, closed: true, crownY: L.gunwaleBow }) },
    { t: 0.93, profile: makeFuselageCockpitSection(L.halfW * 0.28, L.gunwaleBow + 0.025 * S, L.gunwaleBow + 0.025 * S, L.keelH + 0.15 * S, L.halfW * 0.20, { chineY: L.keelH + 0.24 * S, bellyWidthRatio: 0.34, closed: true, crownY: L.gunwaleBow + 0.03 * S }) },
    { t: 1.00, profile: makeFuselageCockpitSection(L.halfW * 0.045, L.gunwaleBow + 0.05 * S, L.gunwaleBow + 0.05 * S, L.keelH + 0.25 * S, L.halfW * 0.02, { chineY: L.keelH + 0.32 * S, bellyWidthRatio: 0.25, closed: true, crownY: L.gunwaleBow + 0.055 * S }) }
  ];
  const hullGeo = makeLoftSurface([[0, 0, -L.halfL], [0, 0, L.halfL]], hullStations, {
    tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
  });
  const hullMesh = markNamedPart(makeMesh('skiff_hull', hullGeo, matHull));
  hullMesh.userData.aoOccluder = false;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Keel skeg & twin bottom rub-strakes (solid y=0 ground resting pads)
  const keelPts = [
    [-L.halfL + 0.02 * S, L.keelH + 0.06 * S],
    [-L.halfL + 0.02 * S, 0],
    [L.halfL * 0.56, 0],
    [L.halfL * 0.88, L.keelH + 0.16 * S],
    [L.halfL + 0.02 * S, L.gunwaleBow + 0.06 * S],
    [L.halfL - 0.05 * S, L.gunwaleBow + 0.06 * S],
    [L.halfL * 0.82, L.keelH + 0.18 * S],
    [L.halfL * 0.50, L.keelH + 0.05 * S]
  ];
  const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelPts, 0.065 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const keelMesh = markNamedPart(makeMesh('skiff_keel_stem', keelGeo, matDarkWood));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.keelH + 0.02 * S, L.len * 0.54, 0.010 * S, 1, L.smooth));
  for (const sgn of [-1, 1]) {
    const runner = makeMesh(`skiff_bilge_runner_${sgn > 0 ? 'l' : 'r'}`, runnerGeo, matDarkWood);
    runner.position.set(sgn * L.halfW * 0.44, (L.keelH + 0.02 * S) * 0.5, -0.06 * S);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // Painted gunwale rub-rails & lower chine accent trim
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gunwalePts = [
      [sgn * L.halfW * 0.65, L.gunwaleStern, -L.halfL + 0.01 * S],
      [sgn * L.halfW * 0.93, L.gunwaleMid + 0.015 * S, -L.halfL * 0.48],
      [sgn * L.halfW * 1.01, L.gunwaleMid, 0],
      [sgn * L.halfW * 0.85, L.gunwaleMid + 0.04 * S, L.halfL * 0.40],
      [sgn * L.halfW * 0.64, L.gunwaleBow - 0.005 * S, L.halfL * 0.62],
      [sgn * L.halfW * 0.29, L.gunwaleBow + 0.028 * S, L.halfL * 0.86],
      [sgn * L.halfW * 0.04, L.gunwaleBow + 0.055 * S, L.halfL]
    ];
    const gwGeo = makeTaperedTube(gunwalePts, 0.032 * S, 24, 8, {
      profile: 'd_trim', aspect: 1.35, normalHint: [sgn, 0.25, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh(`skiff_gunwale_${tag}`, gwGeo, matPaint)));
    gwGeo.dispose();

    const chinePts = [
      [sgn * L.halfW * 0.56, L.keelH + 0.16 * S, -L.halfL + 0.03 * S],
      [sgn * L.halfW * 0.82, L.keelH + 0.12 * S, -L.halfL * 0.45],
      [sgn * L.halfW * 0.90, L.keelH + 0.11 * S, 0],
      [sgn * L.halfW * 0.72, L.keelH + 0.14 * S, L.halfL * 0.42],
      [sgn * L.halfW * 0.26, L.keelH + 0.24 * S, L.halfL * 0.86]
    ];
    const chGeo = makeTaperedTube(chinePts, 0.018 * S, 18, 6, {
      profile: 'd_trim', aspect: 1.2, normalHint: [sgn, -0.1, 0], capEnds: true
    });
    animGroup.add(makeMesh(`skiff_chine_strake_${tag}`, chGeo, matDarkWood));
    chGeo.dispose();
  }

  // Interior structural ribs & slatted floorboards (top-down craftsmanship)
  const ribZList = [-0.74, -0.38, -0.02, 0.34].map((f) => f * L.halfL * 0.88);
  const ribHalfW = [0.76, 0.87, 0.88, 0.76];
  for (let i = 0; i < ribZList.length; i++) {
    const rz = ribZList[i];
    const rw = L.halfW * ribHalfW[i];
    const ribPts = [
      [-rw, L.gunwaleMid - 0.03 * S, rz],
      [-rw * 0.86, L.floorY + 0.05 * S, rz],
      [-rw * 0.45, L.floorY + 0.008 * S, rz],
      [rw * 0.45, L.floorY + 0.008 * S, rz],
      [rw * 0.86, L.floorY + 0.05 * S, rz],
      [rw, L.gunwaleMid - 0.03 * S, rz]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.018 * S, 16, 6, { profile: 'rect', normalHint: [0, 0, 1], capEnds: true });
    animGroup.add(makeMesh(`skiff_rib_${i + 1}`, ribGeo, matDarkWood));
    ribGeo.dispose();
  }

  const slatLen = L.len * 0.64;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, slatLen, 0.005 * S, 1, L.smooth));
  for (let i = -2; i <= 2; i++) {
    const slat = makeMesh(`skiff_floor_slat_${i + 3}`, slatGeo, i % 2 === 0 ? matDarkWood : matHull);
    slat.position.set(i * 0.132 * S, L.floorY + 0.022 * S, -0.14 * S);
    slat.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 2. Thwart Benches (Midships Rowing Seat & Stern Steering Bench) + Knee Brackets
  const midBenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.90, 0.044 * S, 0.28 * S, 0.010 * S, 2, L.smooth));
  const midBench = markNamedPart(makeMesh('skiff_mid_thwart', midBenchGeo, matDarkWood));
  midBench.position.set(0, L.midBenchY, -0.06 * S);
  animGroup.add(midBench);
  midBenchGeo.dispose();

  const sternBenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.68, 0.044 * S, 0.30 * S, 0.010 * S, 2, L.smooth));
  const sternBench = markNamedPart(makeMesh('skiff_stern_bench', sternBenchGeo, matDarkWood));
  sternBench.position.set(0, L.sternBenchY, -L.halfL * 0.72);
  animGroup.add(sternBench);
  sternBenchGeo.dispose();

  const kneeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0.095 * S, -0.03 * S], [0.03 * S, -0.11 * S], [0, -0.11 * S]],
    0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [bTag, bz, bx, by] of [['mid', -0.06 * S, L.halfW * 0.86, L.midBenchY], ['stern', -L.halfL * 0.72, L.halfW * 0.64, L.sternBenchY]]) {
    for (const sgn of [-1, 1]) {
      const k = makeMesh(`skiff_knee_${bTag}_${sgn > 0 ? 'l' : 'r'}`, kneeGeo, matHull);
      k.position.set(sgn * bx, by - 0.01 * S, bz);
      if (sgn > 0) k.rotation.y = Math.PI;
      animGroup.add(k);

      const bolt = makeMesh(`skiff_bench_bolt_${bTag}_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bolt.position.set(sgn * (bx - 0.06 * S), by + 0.024 * S, bz);
      animGroup.add(bolt);
    }
  }
  kneeGeo.dispose();

  // 3. Hinged Bow Storage Locker (Mandatory hinge_mechanism lid_pivot)
  const lockerBaseGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.042 * S, L.lockerH * 0.74, 0.010 * S, { upAxis: '+y' });
  const lockerBase = markNamedPart(makeMesh('skiff_bow_locker_base', lockerBaseGeo, matDarkWood));
  lockerBase.position.set(0, L.floorY + L.lockerH * 0.5, L.lockerZ);
  animGroup.add(lockerBase);
  lockerBaseGeo.dispose();

  // Tackle & glow jewel inside bow locker
  const innerTackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW * 0.42, 0.09 * S, L.lockerD * 0.52, 0.012 * S, 1, L.smooth));
  const innerTackle = makeMesh('skiff_locker_tackle_box', innerTackleGeo, matPaint);
  innerTackle.position.set(-L.lockerW * 0.16, L.floorY + 0.095 * S, L.lockerZ);
  innerTackle.rotation.y = 0.18;
  animGroup.add(innerTackle);
  innerTackleGeo.dispose();

  const innerRollGeo = new THREE.TorusGeometry(0.068 * S, 0.020 * S, 8, 16);
  innerRollGeo.rotateX(Math.PI * 0.5);
  const innerRoll = makeMesh('skiff_locker_rope_spare', innerRollGeo, matRope);
  innerRoll.position.set(L.lockerW * 0.20, L.floorY + 0.075 * S, L.lockerZ);
  animGroup.add(innerRoll);
  innerRollGeo.dispose();

  // lid_pivot at upper-rear rim (Z <= lockerZ) opening upward around -X
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lockerTopY, L.lockerZ - L.lockerD * 0.5], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW + 0.03 * S, 0.036 * S, L.lockerD + 0.025 * S, 0.008 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('skiff_locker_lid', lidGeo, matHull));
  lidMesh.position.set(0, 0.018 * S, L.lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, L.lockerD * 0.72, 0.004 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const strap = makeMesh(`skiff_locker_hinge_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sgn * L.lockerW * 0.30, 0.038 * S, L.lockerD * 0.36);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const latchPlate = makeMesh('skiff_locker_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 2.8)), matBrass);
  latchPlate.position.set(0, -0.012 * S, L.lockerD + 0.014 * S);
  lidOffset.add(latchPlate);

  const latchJewel = makeMesh('skiff_locker_compass_gem', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
  latchJewel.position.set(0, -0.010 * S, L.lockerD + 0.026 * S);
  lidOffset.add(latchJewel);

  // 4. Articulated Stern Rudder & Tiller (rudder_pivot)
  const transomZ = -L.halfL;
  const pintleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.055 * S, 0.006 * S, 1, 2.8));
  for (const [pIdx, py] of [[1, L.keelH + 0.14 * S], [2, L.keelH + 0.36 * S]]) {
    const pintle = makeMesh(`skiff_rudder_pintle_${pIdx}`, pintleGeo, matBrass);
    pintle.position.set(0, py, transomZ - 0.015 * S);
    animGroup.add(pintle);
  }
  pintleGeo.dispose();

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.keelH + 0.24 * S, transomZ - 0.035 * S], {
    role: 'rudder_steer', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-38, 38] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, openAmount * 0.32, 0] });

  const rudderPts = [
    [0, 0.28 * S],
    [-0.08 * S, 0.25 * S],
    [-0.24 * S, 0.04 * S],
    [-0.28 * S, -0.20 * S],
    [-0.05 * S, -0.22 * S],
    [0.01 * S, -0.18 * S]
  ];
  const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rudderPts, 0.038 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const rudderBlade = markNamedPart(makeMesh('skiff_rudder_blade', rudderGeo, matDarkWood));
  rudderOffset.add(rudderBlade);
  rudderGeo.dispose();

  const tillerPts = [
    [0, 0.26 * S, -0.02 * S],
    [0, 0.31 * S, 0.14 * S],
    [0, 0.33 * S, 0.42 * S],
    [0, 0.32 * S, 0.64 * S]
  ];
  const tillerGeo = makeTaperedTube(tillerPts, [0.024 * S, 0.021 * S, 0.018 * S, 0.015 * S], 14, 8, { capEnds: true });
  rudderOffset.add(markNamedPart(makeMesh('skiff_rudder_tiller', tillerGeo, matHull)));
  tillerGeo.dispose();

  const rPin = 0.014 * S;
  const rudderPin = makeMesh('skiff_rudder_post_pin', new THREE.CylinderGeometry(rPin, rPin, 0.30 * S, 8), matBrass);
  rudderPin.position.set(0, 0.02 * S, 0.012 * S);
  rudderOffset.add(rudderPin);

  // 5. Brass Oarlocks & Articulated Wooden Oars (oar_l_pivot / oar_r_pivot)
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.18 * S, 0.008 * S, 1, L.smooth));
  const hornGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12, Math.PI * 1.15);
  const oarBladePts = [
    [0, 0.024 * S], [0.46 * S, 0.068 * S], [0.54 * S, 0.056 * S],
    [0.54 * S, -0.056 * S], [0.46 * S, -0.068 * S], [0, -0.024 * S]
  ];
  const oarBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(oarBladePts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rOar = 0.022 * S;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pad = makeMesh(`skiff_oarlock_pad_${tag}`, padGeo, matDarkWood);
    pad.position.set(sgn * L.oarlockX, L.gunwaleMid + 0.022 * S, L.oarlockZ);
    animGroup.add(pad);

    const horn = makeMesh(`skiff_oarlock_horn_${tag}`, hornGeo, matBrass);
    horn.rotation.z = Math.PI * 0.92;
    horn.position.set(sgn * L.oarlockX, L.gunwaleMid + 0.068 * S, L.oarlockZ);
    animGroup.add(horn);

    const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${tag}_pivot`, animGroup, [sgn * L.oarlockX, L.gunwaleMid + 0.066 * S, L.oarlockZ], {
      role: 'oar_sweep', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'z'],
      limitsDeg: { y: [-35, 35], z: [-18, 22] }
    }));
    const sweepY = sgn * (0.28 + openAmount * 0.24);
    const dipZ = -sgn * (0.14 - openAmount * 0.08);
    const oarOffset = makeOffsetGroup(oarPivot, `oar_${tag}_offset`, { rot: [0, sweepY, dipZ] });

    const shaftPts = [
      [-sgn * 0.44 * S, 0, 0],
      [-sgn * 0.10 * S, 0, 0],
      [sgn * 0.36 * S, 0, 0],
      [sgn * 0.88 * S, 0, 0]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [rOar * 0.72, rOar, rOar * 0.95, rOar * 0.82], 14, 8, { capEnds: true });
    oarOffset.add(markNamedPart(makeMesh(`skiff_oar_shaft_${tag}`, shaftGeo, matHull)));
    shaftGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, -0.075 * S], [rOar * 1.24, -0.075 * S], [rOar * 1.24, 0.075 * S], [0, 0.075 * S]
    ], 10);
    collarGeo.rotateZ(Math.PI * 0.5);
    oarOffset.add(makeMesh(`skiff_oar_collar_${tag}`, collarGeo, matLeather));
    collarGeo.dispose();

    const blade = makeMesh(`skiff_oar_blade_${tag}`, oarBladeGeo, matPaint);
    blade.position.set(sgn * 0.84 * S, 0, 0);
    if (sgn < 0) blade.rotation.y = Math.PI;
    oarOffset.add(blade);
  }
  padGeo.dispose(); hornGeo.dispose(); oarBladeGeo.dispose();

  // 6. Bow Mooring Cleat & Transom 512px Nameplate Plaque
  const cleatBase = makeMesh('skiff_bow_cleat_base', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.8)), matBrass);
  cleatBase.position.set(0, L.gunwaleBow + 0.028 * S, L.halfL * 0.76);
  const cleatHorn = makeMesh('skiff_bow_cleat_horn', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.22 * S, 0.008 * S, 1, 2.8)), matBrass);
  cleatHorn.position.set(0, L.gunwaleBow + 0.052 * S, L.halfL * 0.76);
  animGroup.add(cleatBase, cleatHorn);

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const transomPlaque = markNamedPart(makeMesh('skiff_transom_plaque', plaqueGeo, matDarkWood));
  transomPlaque.position.set(0, L.gunwaleStern - 0.13 * S, transomZ - 0.004 * S);
  animGroup.add(transomPlaque);
  plaqueGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_skiff_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY SKIFF • 04', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('skiff_transom_decal', transomPlaque, matNameplate, [0.50 * S, 0.105 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Asymmetric Cozy Fishing Gear (Bow Brass Lantern on Starboard Davit, Port Fishing Rod, Wicker Creel & Mooring Rope)
  if (hasFishingGear) {
    // Starboard bow crooked iron davit & glowing brass lantern
    const davitBaseX = -L.halfW * 0.34;
    const davitBaseZ = L.halfL * 0.72;
    const davitPts = [
      [davitBaseX, L.gunwaleBow - 0.03 * S, davitBaseZ],
      [davitBaseX - 0.03 * S, L.gunwaleBow + 0.24 * S, davitBaseZ + 0.06 * S],
      [davitBaseX - 0.08 * S, L.gunwaleBow + 0.42 * S, davitBaseZ + 0.18 * S],
      [davitBaseX - 0.08 * S, L.gunwaleBow + 0.38 * S, davitBaseZ + 0.26 * S]
    ];
    const davitGeo = makeTaperedTube(davitPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S], 14, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('skiff_lantern_davit', davitGeo, matIron)));
    davitGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('bow_lantern_pivot', animGroup, [davitBaseX - 0.08 * S, L.gunwaleBow + 0.37 * S, davitBaseZ + 0.26 * S], {
      role: 'hanging_lantern', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const rLantern = 0.072 * S;
    const lCapGeo = makeLatheProfile([
      [0, 0], [0.022 * S, -0.015 * S], [rLantern * 1.15, -0.065 * S], [rLantern * 0.85, -0.075 * S], [0, -0.075 * S]
    ], 12);
    const lBaseGeo = makeLatheProfile([
      [0, -0.22 * S], [rLantern * 0.92, -0.22 * S], [rLantern * 1.05, -0.255 * S], [0, -0.255 * S]
    ], 12);
    const lGlassGeo = makeLatheProfile([
      [0, -0.075 * S], [rLantern * 0.78, -0.085 * S], [rLantern * 0.86, -0.15 * S], [rLantern * 0.74, -0.22 * S], [0, -0.22 * S]
    ], 12);
    lanternPivot.add(
      makeMesh('skiff_lantern_cap', lCapGeo, matBrass),
      makeMesh('skiff_lantern_base', lBaseGeo, matBrass),
      makeMesh('skiff_lantern_glass', lGlassGeo, matGlass, false)
    );
    lCapGeo.dispose(); lBaseGeo.dispose(); lGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.195 * S], [0.024 * S, -0.175 * S], [0.018 * S, -0.135 * S], [0, -0.105 * S]
    ], 10);
    lanternPivot.add(makeMesh('skiff_lantern_flame', flameGeo, matGlow, false));
    flameGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = Math.cos(a) * rLantern * 0.92;
      const gz = Math.sin(a) * rLantern * 0.92;
      makeStrutBetween(`skiff_lantern_guard_${i + 1}`, [gx, -0.072 * S, gz], [gx, -0.222 * S, gz], 0.0055 * S, matBrass, { parent: lanternPivot });
    }

    // Port aft fishing rod resting across gunwale
    const rodPts = [
      [L.halfW * 0.42, L.sternBenchY + 0.06 * S, -L.halfL * 0.62],
      [L.halfW * 0.78, L.gunwaleMid + 0.06 * S, -L.halfL * 0.20],
      [L.halfW * 1.06, L.gunwaleMid + 0.16 * S, L.halfL * 0.18],
      [L.halfW * 1.26, L.gunwaleMid + 0.30 * S, L.halfL * 0.52]
    ];
    const rodGeo = makeTaperedTube(rodPts, [0.017 * S, 0.013 * S, 0.009 * S, 0.0045 * S], 16, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('skiff_fishing_rod', rodGeo, matDarkWood)));
    rodGeo.dispose();

    const rReel = 0.042 * S;
    const reelGeo = makeLatheProfile([
      [0, -0.022 * S], [rReel, -0.022 * S], [rReel * 0.68, -0.010 * S], [rReel * 0.68, 0.010 * S], [rReel, 0.022 * S], [0, 0.022 * S]
    ], 12);
    reelGeo.rotateZ(Math.PI * 0.5);
    const reel = makeMesh('skiff_fishing_reel', reelGeo, matBrass);
    reel.position.set(L.halfW * 0.54, L.sternBenchY + 0.095 * S, -L.halfL * 0.48);
    animGroup.add(reel);
    reelGeo.dispose();

    // Wicker fish creel basket on cockpit floor (starboard aft)
    const creelGeo = makeLatheProfile([
      [0, 0], [0.14 * S, 0], [0.165 * S, 0.08 * S], [0.145 * S, 0.19 * S], [0.155 * S, 0.21 * S], [0, 0.21 * S]
    ], 14, [1.15, 1.0, 0.85]);
    const creel = markNamedPart(makeMesh('skiff_wicker_creel', creelGeo, matRope));
    creel.position.set(-L.halfW * 0.36, L.floorY + 0.028 * S, -L.halfL * 0.36);
    creel.rotation.y = 0.42;
    animGroup.add(creel);
    creelGeo.dispose();

    // Coiled mooring rope on bow foredeck (port side)
    const rRope = 0.095 * S;
    const ropeCoilGeo = new THREE.TorusGeometry(rRope, 0.019 * S, 8, 18);
    ropeCoilGeo.rotateX(Math.PI * 0.5);
    for (let layer = 0; layer < 2; layer++) {
      const coil = makeMesh(`skiff_bow_rope_${layer + 1}`, ropeCoilGeo, matRope);
      coil.position.set(L.halfW * 0.22, L.gunwaleBow + 0.022 * S + layer * 0.030 * S, L.halfL * 0.66);
      coil.scale.setScalar(1 - layer * 0.14);
      animGroup.add(coil);
    }
    ropeCoilGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + L.lockerH * 0.52, L.lockerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.036 * S, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point', animGroup, [0, L.midBenchY + 0.022 * S, -0.06 * S], [0, Math.PI, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('driver_seat', animGroup, [0, L.sternBenchY + 0.022 * S, -L.halfL * 0.72], [0, 0, 0], {
    accepts: ['character_driver']
  });

  addAutoCollider(hullMesh, { name: 'col_skiff_hull', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(rudderBlade, { name: 'col_skiff_rudder', type: 'box', parentNode: rudderPivot, layer: 'prop' });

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