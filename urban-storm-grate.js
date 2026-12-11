// Asset: urban_storm_grate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_storm_grate',
  name: 'Urban Storm Grate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_cover', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'storm_grate', 'drain', 'sewer', 'municipal', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed storm catch basin for sewer debris, water FX, or hidden pickup',
    top_stack: 'Top center of hinged cast-iron grate for traffic cones, crates, or small street props',
    slot_1: 'Rear curb-apron mount for street marker, bollard, or hazard beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_iron',
      options: ['municipal_iron', 'weathered_rust', 'civic_hazard']
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    barCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasCurbInlet: {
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
      label: 'Municipal Street Grate',
      values: { colorway: 'municipal_iron', grateWidth: 0.96, barCount: 6, hasCurbInlet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Drain',
      values: { colorway: 'weathered_rust', grateWidth: 0.72, barCount: 4, hasCurbInlet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Highway Catch Basin',
      values: { colorway: 'civic_hazard', grateWidth: 1.24, barCount: 8, hasCurbInlet: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Flood Watch Grate',
      values: { colorway: 'civic_hazard', grateWidth: 1.00, barCount: 6, hasCurbInlet: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Flush Flat Grate',
      values: { colorway: 'weathered_rust', grateWidth: 1.08, barCount: 7, hasCurbInlet: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_traffic_cone',
    'cast_iron_manhole_cover',
    'street_fire_hydrant',
    'municipal_bollard_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_iron', 'weathered_rust', 'civic_hazard'], 'municipal_iron');
  const grateWidth = clamp(options.grateWidth, 0.72, 1.24, 0.96);
  const barCount = clampInt(options.barCount, 4, 8, 6);
  const hasCurbInlet = options.hasCurbInlet !== undefined ? Boolean(options.hasCurbInlet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, grateWidth, barCount, hasCurbInlet, openAmount, nightMode, scale: scaleVal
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
    municipal_iron: {
      concrete: '#7B828C',
      curb: '#69717C',
      iron: '#39404A',
      steel: '#8B96A4',
      brass: '#C99B48',
      water: '#1F3A44',
      silt: '#4E463C',
      beacon: '#FF9E2C'
    },
    weathered_rust: {
      concrete: '#76736C',
      curb: '#646059',
      iron: '#4C3D36',
      steel: '#7B6D64',
      brass: '#B57A3D',
      water: '#243538',
      silt: '#544335',
      beacon: '#FFB347'
    },
    civic_hazard: {
      concrete: '#6F7782',
      curb: '#565E68',
      iron: '#2E343D',
      steel: '#A5B0BD',
      brass: '#E2AE36',
      water: '#1A394A',
      silt: '#46433E',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_iron;

  const S = scaleVal;
  const basinW = (grateWidth + 0.24) * S;
  const basinD = 0.76 * S;
  const basinH = 0.24 * S;
  const wallT = 0.085 * S;
  const frameW = grateWidth * S;
  const frameD = 0.56 * S;
  const frameH = 0.048 * S;
  const frameBorder = 0.046 * S;
  const grateW = frameW - frameBorder * 2 - 0.014 * S;
  const grateD = frameD - frameBorder * 2 - 0.014 * S;
  const grateH = 0.036 * S;
  const lidHingeY = basinH + frameH * 0.62;
  const lidHingeZ = -grateD * 0.5;
  const curbW = basinW + 0.04 * S;
  const curbD = 0.24 * S;
  const curbH = 0.22 * S;
  const curbFrontZ = -basinD * 0.5 - 0.012 * S;
  const curbCenterZ = curbFrontZ - curbD * 0.5;
  const rBolt = 0.015 * S;
  const rPin = 0.013 * S;
  const rPipe = 0.068 * S;
  const rCap = 0.068 * S;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, basinW, basinD, basinH, wallT,
    frameW, frameD, frameH, frameBorder,
    grateW, grateD, grateH, lidHingeY, lidHingeZ,
    curbW, curbD, curbH, curbFrontZ, curbCenterZ,
    rBolt, rPin, rPipe, rCap, smoothness
  });

  const matConcrete = makeMat('mat_grate_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matCurb = makeMat('mat_grate_curb', 'stone_mineral', {
    color: pal.curb, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_grate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_grate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_grate_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWater = makeMat('mat_grate_water', 'primary_surface', {
    color: pal.water, roughness: 0.10, metalness: 0.24, surfaceFinish: 'glossy'
  });
  const matSilt = makeMat('mat_grate_silt', 'primary_surface', {
    color: pal.silt, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'stone'
  });
  const matBeacon = makeMat('mat_grate_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.16,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_iron;
    if (matByName.mat_grate_concrete) matByName.mat_grate_concrete.color.set(p.concrete);
    if (matByName.mat_grate_curb) matByName.mat_grate_curb.color.set(p.curb);
    if (matByName.mat_grate_iron) matByName.mat_grate_iron.color.set(p.iron);
    if (matByName.mat_grate_steel) matByName.mat_grate_steel.color.set(p.steel);
    if (matByName.mat_grate_brass) matByName.mat_grate_brass.color.set(p.brass);
    if (matByName.mat_grate_water) matByName.mat_grate_water.color.set(p.water);
    if (matByName.mat_grate_silt) matByName.mat_grate_silt.color.set(p.silt);
    if (matByName.mat_grate_beacon) {
      matByName.mat_grate_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_grate_beacon, p.beacon, 0.20);
      setNightEmissive(matByName.mat_grate_beacon, p.beacon, 1.45);
    }
  });

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallT, L.basinH * 0.78, 0.015 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('basin_concrete_body', basinGeo, matConcrete));
  basinMesh.position.set(0, L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const innerW = L.basinW - L.wallT * 2 - 0.016 * S;
  const innerD = L.basinD - L.wallT * 2 - 0.016 * S;
  const floorY = L.basinH * 0.22;

  const waterGeo = makeRoundedBox(innerW, 0.022 * S, innerD, 0.005 * S, 1, 2.4);
  const waterMesh = markNamedPart(makeMesh('basin_water_pool', waterGeo, matWater, false));
  waterMesh.position.set(0, floorY + 0.016 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const pipeGeo = makeLatheProfile([
    [0, 0], [L.rPipe * 1.18, 0], [L.rPipe * 1.18, 0.022 * S],
    [L.rPipe, 0.026 * S], [L.rPipe, 0.075 * S], [L.rPipe * 0.82, 0.075 * S], [0, 0.075 * S]
  ], 14);
  const pipeMesh = markNamedPart(makeMesh('basin_outflow_pipe', pipeGeo, matSteel));
  pipeMesh.rotation.x = Math.PI * 0.5;
  pipeMesh.position.set(-innerW * 0.18, floorY + L.rPipe * 0.72, -innerD * 0.5 - 0.006 * S);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const siltGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.45, scaleY: 0.34, scaleZ: 0.88, seed: 19
  });
  const siltMesh = makeMesh('basin_silt_mound', siltGeo, matSilt, false);
  siltMesh.position.set(innerW * 0.22, floorY + 0.024 * S, innerD * 0.14);
  animGroup.add(siltMesh);
  siltGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.028 * S, {
    wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: 1.2, scaleY: 0.6, scaleZ: 0.9, seed: 31
  })));
  for (const [pi, px, pz] of [[1, 0.16, 0.08], [2, -0.22, 0.18]]) {
    const pebble = makeMesh(`basin_debris_stone_${pi}`, pebbleGeo, matCurb, false);
    pebble.position.set(px * S, floorY + 0.032 * S, pz * S);
    pebble.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.frameBorder, L.frameH * 0.84, 0.007 * S, { upAxis: '+y' })
  );
  const frameMesh = markNamedPart(makeMesh('grate_outer_frame', frameGeo, matIron));
  frameMesh.position.set(0, L.basinH + L.frameH * 0.5 - 0.008 * S, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.012 * S],
    [L.rBolt * 0.85, 0.022 * S], [0, 0.024 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`apron_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(
        sx * (L.frameW * 0.5 + 0.048 * S),
        L.basinH - 0.004 * S,
        sz * (L.frameD * 0.5 + 0.036 * S)
      );
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.052 * S, 0.008 * S, 2, L.smoothness));
  const pinGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rPin, -0.042 * S], [L.rPin, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hx = sx * (L.grateW * 0.34);
    const knuckle = makeMesh(`grate_hinge_knuckle_${sideTag}`, knuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.018 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`grate_hinge_pin_${sideTag}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const openRad = openAmount * (78 * Math.PI / 180);
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openRad, 0, 0] });

  const railT = 0.032 * S;
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.grateH, railT, 0.006 * S, 2, L.smoothness));
  const railFront = markNamedPart(makeMesh('grate_rail_front', railFBGeo, matIron));
  railFront.position.set(0, 0, L.grateD - railT * 0.5);
  lidOffset.add(railFront);

  const railRear = makeMesh('grate_rail_rear', railFBGeo, matIron);
  railRear.position.set(0, 0, railT * 0.5);
  lidOffset.add(railRear);
  railFBGeo.dispose();

  const sideLen = L.grateD - railT * 2 + 0.008 * S;
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(railT, L.grateH - 0.004 * S, sideLen, 0.005 * S, 2, L.smoothness));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const sideRail = makeMesh(`grate_rail_${sideTag}`, railLRGeo, matIron);
    sideRail.position.set(sx * (L.grateW * 0.5 - railT * 0.5), -0.002 * S, L.grateD * 0.5);
    lidOffset.add(sideRail);
  }
  railLRGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW - railT * 1.6, L.grateH * 0.58, 0.024 * S, 0.004 * S, 2, L.smoothness));
  const spineMesh = markNamedPart(makeMesh('grate_center_spine', spineGeo, matSteel));
  spineMesh.position.set(0, -L.grateH * 0.16, L.grateD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const barSpan = L.grateD - railT * 1.4;
  const barW = Math.min(0.036 * S, (L.grateW - railT * 2) / (barCount * 2.15));
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, L.grateH * 0.92, barSpan, 0.005 * S, 2, L.smoothness));
  const usableW = L.grateW - railT * 2 - barW;
  for (let i = 0; i < barCount; i++) {
    const frac = barCount > 1 ? (i / (barCount - 1)) - 0.5 : 0;
    const barMesh = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    barMesh.position.set(frac * usableW, 0.002 * S, L.grateD * 0.5);
    lidOffset.add(barMesh);
  }
  barGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-0.055 * S, 0.006 * S, L.grateD - railT * 0.45],
    [-0.055 * S, 0.028 * S, L.grateD - railT * 0.45],
    [0.055 * S, 0.028 * S, L.grateD - railT * 0.45],
    [0.055 * S, 0.006 * S, L.grateD - railT * 0.45]
  ], 0.009 * S, 12, 8);
  const handleMesh = markNamedPart(makeMesh('grate_lift_handle', handleGeo, matSteel));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.032 * S, 0.005 * S, 2, L.smoothness));
  const latchMesh = markNamedPart(makeMesh('grate_front_latch', latchGeo, matBrass));
  latchMesh.position.set(L.grateW * 0.26, 0.008 * S, L.grateD - 0.004 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const catBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.068 * S, 0.006 * S, 2, L.smoothness));
  const catBase = markNamedPart(makeMesh('apron_reflector_housing', catBaseGeo, matSteel));
  catBase.position.set(L.basinW * 0.34, L.basinH + 0.008 * S, L.basinD * 0.5 - 0.044 * S);
  animGroup.add(catBase);
  catBaseGeo.dispose();

  const catLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const catLens = markNamedPart(makeMesh('apron_reflector_lens', catLensGeo, matBeacon, false));
  catLens.position.set(L.basinW * 0.34, L.basinH + 0.012 * S, L.basinD * 0.5 - 0.012 * S);
  animGroup.add(catLens);
  catLensGeo.dispose();

  if (hasCurbInlet) {
    const curbBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.basinH, L.curbD, 0.014 * S, 2, L.smoothness));
    const curbBase = markNamedPart(makeMesh('curb_foundation_block', curbBaseGeo, matConcrete));
    curbBase.position.set(0, L.basinH * 0.5, L.curbCenterZ);
    animGroup.add(curbBase);
    curbBaseGeo.dispose();

    const curbHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.016 * S, L.curbH, L.curbD - 0.012 * S, 0.018 * S, 2, L.smoothness, 0.96));
    const curbHood = markNamedPart(makeMesh('curb_inlet_hood', curbHoodGeo, matCurb));
    curbHood.position.set(0, L.basinH + L.curbH * 0.5 - 0.010 * S, L.curbCenterZ);
    animGroup.add(curbHood);
    curbHoodGeo.dispose();

    const throatW = L.frameW * 0.84;
    const throatH = L.curbH * 0.48;
    const throatGeo = makeRecessedPanel(throatW, throatH, 0.044 * S, 0.022 * S, 0.032 * S, 0.006 * S, { upAxis: '+z' });
    const throatMesh = markNamedPart(makeMesh('curb_throat_inlet', throatGeo, matIron));
    throatMesh.position.set(0, L.basinH + throatH * 0.52, L.curbFrontZ + 0.008 * S);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    for (const [gi, gx] of [[1, -throatW * 0.26], [2, 0], [3, throatW * 0.26]]) {
      makeStrutBetween(
        `curb_throat_bar_${gi}`,
        [gx, L.basinH + 0.016 * S, L.curbFrontZ + 0.016 * S],
        [gx, L.basinH + throatH - 0.004 * S, L.curbFrontZ + 0.016 * S],
        0.009 * S,
        matSteel,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const capGeo = makeLatheProfile([
      [0, 0], [L.rCap, 0], [L.rCap, 0.016 * S], [L.rCap * 0.88, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const capMesh = markNamedPart(makeMesh('curb_cleanout_cap', capGeo, matIron));
    capMesh.position.set(-L.curbW * 0.24, L.basinH + L.curbH - 0.014 * S, L.curbCenterZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const curbBeaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    const curbBeacon = markNamedPart(makeMesh('curb_warning_beacon', curbBeaconGeo, matBeacon, false));
    curbBeacon.position.set(L.curbW * 0.26, L.basinH + L.curbH * 0.72, L.curbFrontZ + 0.012 * S);
    animGroup.add(curbBeacon);
    curbBeaconGeo.dispose();
  }

  const matPlaqueDecal = makeCanvasDecal('mat_drain_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2AE36';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STORM DRAIN', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#E2AE36';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO DUMPING', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('drain_front_plaque', basinMesh, matPlaqueDecal, [0.28 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [-L.basinW * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matHazardDecal = makeCanvasDecal('mat_drain_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E2AE36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1B1F26';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('drain_hazard_strip', basinMesh, matHazardDecal, [0.34 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [L.basinW * 0.22, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('interior_socket', animGroup, [0, floorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.grateH * 0.5 + 0.004 * S, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    [0, hasCurbInlet ? L.basinH + L.curbH - 0.008 * S : L.basinH + 0.002 * S, hasCurbInlet ? L.curbCenterZ : -L.basinD * 0.5 + 0.045 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_storm_grate_body',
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