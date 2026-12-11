// Asset: blue_plastic_water_drum | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'blue_plastic_water_drum',
  name: 'Blue Plastic Water Drum',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'water_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'water', 'drum', 'barrel', 'hdpe', 'utility', 'storage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper water drum cavity for submerged filter or refill VFX',
    top_stack: 'Top center of closed drum lid for stacking buckets, jugs, or camp lanterns',
    pipe_out: 'Front spigot outlet nozzle for hose coupling or water stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_hdpe',
      options: ['cobalt_hdpe', 'teal_utility', 'slate_rain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasSpigotAndStand: {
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
      label: 'Cobalt 200L Water Drum',
      values: { colorway: 'cobalt_hdpe', accentColor: '', drumHeight: 0.88, hasSpigotAndStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Teal Utility Drum',
      values: { colorway: 'teal_utility', accentColor: '', drumHeight: 0.68, hasSpigotAndStand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Camp Reserve Drum',
      values: { colorway: 'cobalt_hdpe', accentColor: '', drumHeight: 1.08, hasSpigotAndStand: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Illuminated Rain Drum',
      values: { colorway: 'slate_rain', accentColor: '#00E5FF', drumHeight: 0.92, hasSpigotAndStand: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor-Seated Open Drum',
      values: { colorway: 'teal_utility', accentColor: '#FF9E2C', drumHeight: 0.80, hasSpigotAndStand: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'collapsible_water_jerrycan',
    'hand_crank_water_filter',
    'camping_wash_basin_stand',
    'portable_solar_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_hdpe', 'teal_utility', 'slate_rain'], 'cobalt_hdpe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.68, 1.08, 0.88);
  const hasSpigotAndStand = options.hasSpigotAndStand !== undefined ? Boolean(options.hasSpigotAndStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasSpigotAndStand, openAmount, nightMode, scale: scaleVal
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
    cobalt_hdpe:  { hdpe: '#1E63C6', lid: '#272E38', steel: '#B8C4D0', brass: '#D4A24C', valve: '#D93B3B', water: '#38BDF8', led: '#00E5FF', hose: '#6CC4E8' },
    teal_utility: { hdpe: '#1B828E', lid: '#253136', steel: '#B4C0CA', brass: '#CFA049', valve: '#E0642A', water: '#4CE0D2', led: '#00F5D4', hose: '#7DD6CC' },
    slate_rain:   { hdpe: '#34587A', lid: '#232830', steel: '#A8B4C0', brass: '#C99B48', valve: '#C93B4B', water: '#58B6E8', led: '#FF9E2C', hose: '#7FA8C8' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_hdpe;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const standH = hasSpigotAndStand ? 0.145 * S : 0;
  const bodyH = drumHeight * S;
  const rBase = 0.268 * S;
  const rBody = 0.288 * S;
  const rHoop = 0.308 * S;
  const rRim = 0.274 * S;
  const rInner = 0.246 * S;
  const cavityFloorY = standH + bodyH - 0.135 * S;
  const waterY = standH + bodyH - 0.068 * S;
  const lidH = 0.046 * S;
  const lidHingeY = standH + bodyH + 0.008 * S;
  const lidHingeZ = -rRim - 0.006 * S;
  const rStand = rBase + 0.022 * S;
  const spigotY = standH + 0.135 * S;
  const spigotTipZ = rBody + 0.118 * S;

  const L = strictLayout({
    S, standH, bodyH, rBase, rBody, rHoop, rRim, rInner,
    cavityFloorY, waterY, lidH, lidHingeY, lidHingeZ, rStand,
    spigotY, spigotTipZ, hasSpigotAndStand
  });

  const matHdpe = makeMat('mat_drum_hdpe', 'primary_surface', {
    color: pal.hdpe,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_lid_polymer', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_rubber_gasket', 'secondary_trim', {
    color: '#22262D',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steel_clamp', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_spigot', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_valve_grip', 'cloth_accent', {
    color: pal.valve,
    roughness: 0.56,
    metalness: 0.04
  });
  const matHose = makeMat('mat_siphon_hose', 'secondary_trim', {
    color: pal.hose,
    roughness: 0.36,
    metalness: 0.04
  });
  const matWater = makeMat('mat_water_interior', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.34 : 0.06,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.water,
    nightEmissiveIntensity: 0.34
  });
  const matSightGlass = makeMat('mat_sight_glass', 'glass_clear', {
    color: '#B8ECFF',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_hdpe;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drum_hdpe) matByName.mat_drum_hdpe.color.set(p.hdpe);
    if (matByName.mat_lid_polymer) matByName.mat_lid_polymer.color.set(p.lid);
    if (matByName.mat_steel_clamp) matByName.mat_steel_clamp.color.set(p.steel);
    if (matByName.mat_brass_spigot) matByName.mat_brass_spigot.color.set(p.brass);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.valve);
    if (matByName.mat_siphon_hose) matByName.mat_siphon_hose.color.set(p.hose);
    if (matByName.mat_water_interior) {
      matByName.mat_water_interior.color.set(p.water);
      setDayEmissive(matByName.mat_water_interior, p.water, 0.06);
      setNightEmissive(matByName.mat_water_interior, p.water, 0.34);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_status_led, gHex, 0.22);
      setNightEmissive(matByName.mat_status_led, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 18);

  // 1. Primary Sculpted Blow-Molded HDPE Drum Body (Watertight with Hollow Upper Cavity)
  const h1 = L.bodyH * 0.29;
  const h2 = L.bodyH * 0.35;
  const h3 = L.bodyH * 0.65;
  const h4 = L.bodyH * 0.71;
  const drumProfile = [
    [0, 0],
    [L.rBase - 0.018 * S, 0],
    [L.rBase, 0.014 * S],
    [L.rBase + 0.012 * S, 0.042 * S],
    [L.rBody, 0.075 * S],
    [L.rBody, h1 - 0.022 * S],
    [L.rHoop, h1],
    [L.rHoop, h2],
    [L.rBody, h2 + 0.022 * S],
    [L.rBody, h3 - 0.022 * S],
    [L.rHoop, h3],
    [L.rHoop, h4],
    [L.rBody, h4 + 0.022 * S],
    [L.rBody, L.bodyH - 0.095 * S],
    [L.rRim + 0.008 * S, L.bodyH - 0.032 * S],
    [L.rRim, L.bodyH],
    [L.rInner, L.bodyH],
    [L.rInner, L.bodyH - 0.135 * S],
    [0, L.bodyH - 0.135 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, radialSeg);
  const drumMesh = markNamedPart(makeMesh('drum_body', drumGeo, matHdpe));
  drumMesh.position.set(0, L.standH, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Bottom Rubber Wear Rim
  const chimeGeo = makeLatheProfile([
    [L.rBase - 0.022 * S, 0],
    [L.rBase + 0.008 * S, 0],
    [L.rBase + 0.010 * S, 0.026 * S],
    [L.rBase - 0.014 * S, 0.026 * S],
    [L.rBase - 0.022 * S, 0]
  ], radialSeg);
  const chimeMesh = makeMesh('drum_bottom_chime', chimeGeo, matRubber);
  chimeMesh.position.set(0, L.standH, 0);
  animGroup.add(chimeMesh);
  chimeGeo.dispose();

  // Interior Potable Water Surface + Floating Level Bobber
  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.004 * S, 0],
    [L.rInner - 0.004 * S, 0.018 * S],
    [L.rInner * 0.55, 0.022 * S],
    [0, 0.019 * S]
  ], lodSeg(20, 14));
  const waterMesh = markNamedPart(makeMesh('drum_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY - 0.016 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const floatGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.004 * S],
    [0.036 * S, 0.020 * S],
    [0.022 * S, 0.034 * S],
    [0, 0.038 * S]
  ], 14);
  const floatMesh = makeMesh('drum_water_float', floatGeo, matValve);
  floatMesh.position.set(0.065 * S, L.waterY - 0.008 * S, 0.042 * S);
  animGroup.add(floatMesh);
  floatGeo.dispose();

  // 2. Galvanized Steel Locking Clamp Ring & Asymmetric Front-Right Toggle Latch
  const clampRingGeo = makeLatheProfile([
    [L.rRim - 0.004 * S, -0.018 * S],
    [L.rRim + 0.016 * S, -0.018 * S],
    [L.rRim + 0.020 * S, 0.0],
    [L.rRim + 0.016 * S, 0.018 * S],
    [L.rRim - 0.004 * S, 0.018 * S],
    [L.rRim - 0.004 * S, -0.018 * S]
  ], radialSeg);
  const clampRing = markNamedPart(makeMesh('drum_clamp_ring', clampRingGeo, matSteel));
  clampRing.position.set(0, L.standH + L.bodyH - 0.006 * S, 0);
  animGroup.add(clampRing);
  clampRingGeo.dispose();

  const latchAng = 0.42;
  const latchGroup = makeOffsetGroup(animGroup, 'drum_latch_anchor', {
    rot: [0, latchAng, 0],
    pos: [0, L.standH + L.bodyH - 0.008 * S, 0]
  });
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.034 * S, 0.007 * S, 2, 2.5));
  const latchBase = markNamedPart(makeMesh('drum_clamp_latch_base', latchBaseGeo, matSteel));
  latchBase.position.set(0, 0, L.rRim + 0.016 * S);
  latchGroup.add(latchBase);
  latchBaseGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0.012 * S], [0.088 * S, 0.010 * S], [0.096 * S, -0.008 * S], [-0.016 * S, -0.012 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
  ));
  const latchLever = makeMesh('drum_clamp_latch_lever', latchLeverGeo, matValve);
  latchLever.position.set(0.018 * S, 0.0, L.rRim + 0.032 * S);
  latchGroup.add(latchLever);
  latchLeverGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rvt = makeMesh(`drum_latch_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rvt.position.set(sx * 0.022 * S, 0, L.rRim + 0.034 * S);
    latchGroup.add(rvt);
  }
  rivetGeo.dispose();

  // 3. Asymmetric Front-Left Vertical Water-Level Sight Gauge & Night LED Indicator
  const gaugeAng = -0.58;
  const gaugeHost = makeOffsetGroup(animGroup, 'drum_gauge_anchor', {
    rot: [0, gaugeAng, 0],
    pos: [0, L.standH + L.bodyH * 0.50, 0]
  });
  const gaugeH = L.bodyH * 0.42;
  const gaugeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, gaugeH + 0.04 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const gaugeFrame = markNamedPart(makeMesh('drum_level_gauge_housing', gaugeFrameGeo, matLid));
  gaugeFrame.position.set(0, 0, L.rBody + 0.002 * S);
  gaugeHost.add(gaugeFrame);
  gaugeFrameGeo.dispose();

  const sightTubeGeo = makeLatheProfile([
    [0, -gaugeH * 0.45],
    [0.012 * S, -gaugeH * 0.45],
    [0.012 * S, gaugeH * 0.45],
    [0, gaugeH * 0.45]
  ], 12);
  const sightTube = makeMesh('drum_level_sight_tube', sightTubeGeo, matSightGlass, false);
  sightTube.position.set(0, 0, L.rBody + 0.014 * S);
  gaugeHost.add(sightTube);
  sightTubeGeo.dispose();

  const sightColGeo = makeLatheProfile([
    [0, -gaugeH * 0.44],
    [0.008 * S, -gaugeH * 0.44],
    [0.008 * S, gaugeH * 0.24],
    [0, gaugeH * 0.24]
  ], 10);
  const sightCol = makeMesh('drum_level_water_column', sightColGeo, matWater, false);
  sightCol.position.set(0, 0, L.rBody + 0.014 * S);
  gaugeHost.add(sightCol);
  sightColGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.4);
  const ledBezel = makeMesh('drum_led_bezel', ledBezelGeo, matSteel);
  ledBezel.position.set(0, gaugeH * 0.50 + 0.004 * S, L.rBody + 0.012 * S);
  gaugeHost.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 1)));
  const ledLens = markNamedPart(makeMesh('drum_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(0, gaugeH * 0.50 + 0.004 * S, L.rBody + 0.022 * S);
  gaugeHost.add(ledLens);
  ledLensGeo.dispose();

  // 4. Side Molded Carry Handles (+X / -X) for Silhouette Richness
  const handleY = L.standH + L.bodyH * 0.79;
  const bossGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.042 * S, 0.008 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [bi, bz] of [[1, -0.056 * S], [2, 0.056 * S]]) {
      const boss = makeMesh(`drum_handle_boss_${tag}_${bi}`, bossGeo, matLid);
      boss.position.set(sx * (L.rBody - 0.004 * S), handleY, bz);
      animGroup.add(boss);
    }
    const handlePts = [
      [sx * (L.rBody - 0.006 * S), handleY, -0.056 * S],
      [sx * (L.rBody + 0.034 * S), handleY + 0.008 * S, -0.036 * S],
      [sx * (L.rBody + 0.042 * S), handleY + 0.010 * S, 0],
      [sx * (L.rBody + 0.034 * S), handleY + 0.008 * S, 0.036 * S],
      [sx * (L.rBody - 0.006 * S), handleY, 0.056 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 14, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`drum_carry_handle_${tag}`, handleGeo, matLid));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  bossGeo.dispose();

  // 5. Rear (-Z) Siphon Hose Clip & Coiled Hose Accent (Back-3/4 Polish)
  const rearClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.034 * S, 0.008 * S, 2, 2.4));
  const rearClip = makeMesh('drum_rear_hose_clip', rearClipGeo, matSteel);
  rearClip.position.set(0.075 * S, L.standH + L.bodyH * 0.50, -L.rBody - 0.004 * S);
  animGroup.add(rearClip);
  rearClipGeo.dispose();

  const hosePts = [];
  const hoseSteps = 20;
  for (let i = 0; i <= hoseSteps; i++) {
    const t = i / hoseSteps;
    const ang = t * Math.PI * 2;
    const hr = 0.088 * S;
    hosePts.push([
      0.075 * S + Math.cos(ang) * hr,
      L.standH + L.bodyH * 0.50 + Math.sin(ang) * hr,
      -L.rBody - 0.022 * S - Math.sin(ang * 2) * 0.005 * S
    ]);
  }
  const hoseGeo = makeTaperedTube(hosePts, 0.011 * S, 24, 8, { closed: true, profile: 'round' });
  const hoseMesh = markNamedPart(makeMesh('drum_rear_siphon_hose', hoseGeo, matHose));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 6. Rear Hinge Bracket & Zeroed Hinged Lid Pivot (lid_pivot -> lid_open_offset)
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.056 * S, 0.038 * S, 0.008 * S, 2, 2.5));
  const hingeBracket = makeMesh('drum_hinge_bracket', hingeBracketGeo, matSteel);
  hingeBracket.position.set(0, L.lidHingeY - 0.020 * S, L.lidHingeZ + 0.010 * S);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.052 * S],
    [0.015 * S, -0.052 * S],
    [0.015 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 12);
  const knuckle = makeMesh('lid_hinge_knuckle', knuckleGeo, matBrass);
  knuckle.rotation.z = Math.PI * 0.5;
  lidOffset.add(knuckle);
  knuckleGeo.dispose();

  const lidCenterZ = -L.lidHingeZ;
  const lidProfile = [
    [0, 0.006 * S],
    [L.rInner - 0.006 * S, 0.006 * S],
    [L.rInner, -0.010 * S],
    [L.rRim + 0.014 * S, -0.010 * S],
    [L.rRim + 0.018 * S, 0.022 * S],
    [L.rRim + 0.004 * S, L.lidH],
    [L.rInner + 0.012 * S, L.lidH],
    [L.rInner - 0.004 * S, L.lidH - 0.014 * S],
    [0.092 * S, L.lidH - 0.014 * S],
    [0.084 * S, L.lidH - 0.005 * S],
    [0, L.lidH - 0.005 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg);
  const lidMesh = markNamedPart(makeMesh('drum_lid', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Main 2-inch Bung Cap & 3/4-inch Vent Bung Cap on Lid Top (Top-Down Polish)
  const mainBungGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.024 * S],
    [0.038 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const mainBung = markNamedPart(makeMesh('lid_bung_main', mainBungGeo, matHdpe));
  mainBung.position.set(-0.115 * S, L.lidH - 0.014 * S, lidCenterZ + 0.055 * S);
  lidOffset.add(mainBung);
  mainBungGeo.dispose();

  const bungBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const bungBar = makeMesh('lid_bung_main_bar', bungBarGeo, matSteel);
  bungBar.position.set(-0.115 * S, L.lidH + 0.020 * S, lidCenterZ + 0.055 * S);
  lidOffset.add(bungBar);
  bungBarGeo.dispose();

  const ventBungGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.030 * S, 0.020 * S],
    [0.024 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 14);
  const ventBung = markNamedPart(makeMesh('lid_bung_vent', ventBungGeo, matValve));
  ventBung.position.set(0.115 * S, L.lidH - 0.014 * S, lidCenterZ - 0.048 * S);
  lidOffset.add(ventBung);
  ventBungGeo.dispose();

  // 7. Conditional Heavy-Duty Tubular Stand & Front Brass Dispensing Spigot
  if (hasSpigotAndStand) {
    const standTopGeo = makeLatheProfile([
      [L.rStand - 0.020 * S, -0.014 * S],
      [L.rStand + 0.014 * S, -0.014 * S],
      [L.rStand + 0.014 * S, 0.020 * S],
      [L.rStand - 0.020 * S, 0.020 * S],
      [L.rStand - 0.020 * S, -0.014 * S]
    ], radialSeg);
    const standTop = markNamedPart(makeMesh('drum_stand_cradle', standTopGeo, matSteel));
    standTop.position.set(0, L.standH, 0);
    animGroup.add(standTop);
    standTopGeo.dispose();

    const footPadGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.025 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    for (const [li, ang] of [[1, Math.PI * 0.25], [2, Math.PI * 0.75], [3, Math.PI * 1.25], [4, Math.PI * 1.75]]) {
      const topX = Math.cos(ang) * L.rStand;
      const topZ = Math.sin(ang) * L.rStand;
      const botX = Math.cos(ang) * (L.rStand + 0.036 * S);
      const botZ = Math.sin(ang) * (L.rStand + 0.036 * S);
      makeStrutBetween(`drum_stand_leg_${li}`, [topX, L.standH, topZ], [botX, 0.014 * S, botZ], 0.016 * S, matSteel, {
        embed: 0.010 * S,
        radialSeg: 10,
        parent: animGroup
      });
      const pad = makeMesh(`drum_stand_foot_${li}`, footPadGeo, matRubber);
      pad.position.set(botX, 0, botZ);
      animGroup.add(pad);
    }
    footPadGeo.dispose();

    // Cross Braces Connecting Stand Legs
    const braceY = L.standH * 0.42;
    const rBrace = L.rStand + 0.020 * S;
    makeStrutBetween('drum_stand_brace_x', [-rBrace * 0.72, braceY, -rBrace * 0.72], [rBrace * 0.72, braceY, rBrace * 0.72], 0.011 * S, matSteel, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('drum_stand_brace_z', [-rBrace * 0.72, braceY, rBrace * 0.72], [rBrace * 0.72, braceY, -rBrace * 0.72], 0.011 * S, matSteel, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    // Front Drip Catch Tray under Spigot
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.12 * S, 0.008 * S, 2, 2.4));
    const trayMesh = markNamedPart(makeMesh('stand_drip_tray', trayGeo, matLid));
    trayMesh.position.set(0, 0.012 * S, L.spigotTipZ - 0.012 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    // Front Brass Dispensing Spigot Bulkhead + Curved Nozzle + Articulated Valve Lever
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      hexPts.push([Math.cos(a) * 0.036 * S, Math.sin(a) * 0.036 * S]);
    }
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.028 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const flangeMesh = markNamedPart(makeMesh('spigot_bulkhead_nut', flangeGeo, matBrass));
    flangeMesh.position.set(0, L.spigotY, L.rBody + 0.004 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const spigotPts = [
      [0, L.spigotY, L.rBody - 0.012 * S],
      [0, L.spigotY, L.rBody + 0.068 * S],
      [0, L.spigotY - 0.008 * S, L.spigotTipZ - 0.010 * S],
      [0, L.spigotY - 0.036 * S, L.spigotTipZ]
    ];
    const spigotGeo = makeTaperedTube(spigotPts, [0.020 * S, 0.018 * S, 0.016 * S, 0.013 * S], 16, 12, { profile: 'round' });
    const spigotMesh = markNamedPart(makeMesh('spigot_nozzle', spigotGeo, matBrass));
    animGroup.add(spigotMesh);
    spigotGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.022 * S, L.rBody + 0.064 * S], {
      role: 'valve_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 90] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, openAmount * (Math.PI * 0.48), 0] });

    const stemGeo = makeLatheProfile([[0, -0.014 * S], [0.011 * S, -0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const stemMesh = makeMesh('spigot_valve_stem', stemGeo, matBrass);
    leverOffset.add(stemMesh);
    stemGeo.dispose();

    const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    const leverGrip = markNamedPart(makeMesh('spigot_valve_handle', leverGripGeo, matValve));
    leverGrip.position.set(0.034 * S, 0.016 * S, 0);
    leverOffset.add(leverGrip);
    leverGripGeo.dispose();
  }

  // 8. High-Resolution Canvas Decals (Front Potable Water Badge & Circular Lid Seal)
  const matFrontLabel = makeCanvasDecal('mat_drum_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F8FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#14448C';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.strokeStyle = '#14448C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POTABLE WATER', w * 0.5, 38, w - 40);

    // Stylized Water Droplet Icon
    ctx2d.fillStyle = '#1E88E5';
    ctx2d.beginPath();
    ctx2d.moveTo(96, 86);
    ctx2d.bezierCurveTo(132, 134, 132, 188, 96, 198);
    ctx2d.bezierCurveTo(60, 188, 60, 134, 96, 86);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.ellipse(84, 152, 8, 16, -0.25, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#142842';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('200L · HDPE-2', 162, 138, w - 190);

    ctx2d.fillStyle = '#3B5470';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FOOD GRADE · BPA FREE', 162, 178, w - 190);

    ctx2d.fillStyle = '#1E88E5';
    ctx2d.fillRect(162, 196, 300, 12);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('drum_front_label', drumMesh, matFrontLabel, [0.34 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matLidSeal = makeCanvasDecal('mat_lid_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1A3B6E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#7BD3F7';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEALED', cx, cy - 10, w * 0.65);
    ctx2d.fillStyle = '#7BD3F7';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('H2O SAFE', cx, cy + 32, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('lid_top_seal', lidMesh, matLidSeal, [0.145 * S, 0.145 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasSpigotAndStand) {
    addSocket('pipe_out', animGroup, [0, L.spigotY - 0.036 * S, L.spigotTipZ], [0, 0, 0], {
      accepts: ['pipe_port', 'vfx_status']
    });
  }
  addAutoCollider(animGroup, {
    name: 'col_water_drum',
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