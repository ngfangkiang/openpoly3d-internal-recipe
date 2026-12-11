// Asset: exposed_sparking_wires | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Industrial floor-mounted junction hazard with hinged breaker door, severed conduits, frayed copper cables, and 3D branching arcs.

export const meta = {
  id: 'exposed_sparking_wires',
  name: 'Exposed Sparking Wires',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trigger', 'openable_panel', 'customizable_colorway'],
  sceneTags: ['electric', 'hazard', 'wires', 'sparks', 'industrial', 'trap', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside junction box cavity for fuse modules or status VFX',
    top_stack: 'Top center of junction box for warning beacons or small props',
    vfx_origin: 'Center of the live spark gap between severed copper wire tips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_yellow',
      options: ['industrial_yellow', 'cyber_slate', 'rust_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    wireCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSafetyGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Live Junction Hazard',
      values: { colorway: 'industrial_yellow', accentColor: '', scale: 1.0, wireCount: 4, hasSafetyGuard: true, openAmount: 0.7, nightMode: false }
    },
    compact_min: {
      label: 'Compact Severed Conduit',
      values: { colorway: 'rust_hazard', accentColor: '', scale: 0.75, wireCount: 3, hasSafetyGuard: false, openAmount: 0.4, nightMode: false }
    },
    grand_max: {
      label: 'High-Voltage Surge Rig',
      values: { colorway: 'industrial_yellow', accentColor: '', scale: 1.30, wireCount: 6, hasSafetyGuard: true, openAmount: 0.9, nightMode: false }
    },
    night_or_state: {
      label: 'Night Arc Overload',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', scale: 1.05, wireCount: 5, hasSafetyGuard: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unshielded Cable Cluster',
      values: { colorway: 'cyber_slate', accentColor: '#FF9E2C', scale: 0.95, wireCount: 6, hasSafetyGuard: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'circuit_breaker_switch',
    'industrial_cable_reel',
    'high_voltage_warning_sign',
    'damaged_power_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
    makeLightningBoltGeo, makeVolumetricShellPair, makeVfxAlphaGradient,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_yellow', 'cyber_slate', 'rust_hazard'], 'industrial_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const wireCount = clampInt(options.wireCount, 3, 6, 4);
  const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, wireCount, hasSafetyGuard, openAmount, nightMode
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
    industrial_yellow: {
      housing: '#E5A823',
      plinth: '#626A75',
      steel: '#8A96A6',
      darkMetal: '#333A44',
      rubber: '#2B3038',
      copper: '#D97B43',
      ceramic: '#E9EEF2',
      wireA: '#D93B3B',
      wireB: '#2E75D6',
      wireC: '#E8B828',
      spark: '#00E5FF',
      sparkWarm: '#FFE875'
    },
    cyber_slate: {
      housing: '#4A5D75',
      plinth: '#48505C',
      steel: '#9EB0C4',
      darkMetal: '#272E38',
      rubber: '#232830',
      copper: '#E08A4F',
      ceramic: '#DCE8F5',
      wireA: '#FF3B6B',
      wireB: '#00B8D9',
      wireC: '#9B5DE5',
      spark: '#38F2FF',
      sparkWarm: '#B8FBFF'
    },
    rust_hazard: {
      housing: '#B85D3B',
      plinth: '#5B5650',
      steel: '#7D7B76',
      darkMetal: '#36322E',
      rubber: '#292624',
      copper: '#CC713C',
      ceramic: '#E6DEC8',
      wireA: '#C93B3B',
      wireB: '#3B7A57',
      wireC: '#D49A2A',
      spark: '#FF9E2C',
      sparkWarm: '#FFF0A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
  const sparkHex = resolveHex(accentColor, pal.spark);

  const S = scaleVal;
  const plinthW = 0.94 * S;
  const plinthH = 0.085 * S;
  const plinthD = 0.78 * S;
  const boxW = 0.46 * S;
  const boxH = 0.56 * S;
  const boxD = 0.28 * S;
  const footH = 0.035 * S;
  const boxZ = -0.14 * S;
  const boxCenterY = plinthH + footH + boxH * 0.5 - 0.008 * S;
  const boxTopY = boxCenterY + boxH * 0.5;
  const boxFrontZ = boxZ + boxD * 0.5;
  const boxBackZ = boxZ - boxD * 0.5;
  const doorThick = 0.028 * S;
  const sparkX = 0.04 * S;
  const sparkY = plinthH + 0.26 * S;
  const sparkZ = 0.17 * S;
  const rConduit = 0.032 * S;
  const rCable = 0.017 * S;
  const rCopper = 0.0085 * S;
  const rGuard = 0.018 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    boxW, boxH, boxD, footH, boxZ, boxCenterY, boxTopY, boxFrontZ, boxBackZ,
    doorThick, sparkX, sparkY, sparkZ,
    rConduit, rCable, rCopper, rGuard,
    wireCount, hasSafetyGuard, openAmount
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const arcRamp = ['#FFFFFF', pal.sparkWarm, sparkHex, '#10346B'];

  const matPlinth = makeMat('mat_hazard_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matHousing = makeMat('mat_junction_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_conduit_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_scorch_iron', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_cable_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_bare_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_ceramic_insulator', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.06
  });
  const matWireA = makeMat('mat_wire_red', 'cloth_accent', {
    color: pal.wireA, roughness: 0.54, metalness: 0.04, microKind: 'rubber'
  });
  const matWireB = makeMat('mat_wire_blue', 'cloth_accent', {
    color: pal.wireB, roughness: 0.54, metalness: 0.04, microKind: 'rubber'
  });
  const matWireC = makeMat('mat_wire_amber', 'cloth_accent', {
    color: pal.wireC, roughness: 0.54, metalness: 0.04, microKind: 'rubber'
  });

  const arcGradTex = makeVfxAlphaGradient('dissolve_noise', {
    size: 128, wrap: 'repeat', steps: 4, seed: 19, colorRamp: arcRamp
  });
  const matArc = makeMat('mat_electric_arc', 'emissive_core', {
    color: '#FFFFFF',
    map: arcGradTex,
    alphaTest: 0.35,
    roughness: 0.14,
    metalness: 0.05,
    vfxVertexFade: true,
    emissive: sparkHex,
    emissiveIntensity: nightMode ? 2.1 : 1.15,
    dayEmissive: sparkHex,
    dayEmissiveIntensity: 1.15,
    nightEmissive: sparkHex,
    nightEmissiveIntensity: 2.1,
    nightUseAccent: true
  });
  registerMaterialEffect(matArc, {
    scrollUV: [0, -2.6],
    pulseHz: 3.4,
    pulseAmpRange: [0.75, 1.45]
  });

  const matSparkCore = makeMat('mat_spark_core', 'emissive_core', {
    color: '#FFFFFF',
    roughness: 0.12,
    metalness: 0.08,
    emissive: sparkHex,
    emissiveIntensity: nightMode ? 2.2 : 1.25,
    dayEmissive: sparkHex,
    dayEmissiveIntensity: 1.25,
    nightEmissive: sparkHex,
    nightEmissiveIntensity: 2.2,
    nightUseAccent: true
  });
  const matSparkHalo = makeMat('mat_spark_halo', 'emissive_core', {
    color: sparkHex,
    roughness: 0.15,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.42 : 0.28,
    depthWrite: false,
    emissive: sparkHex,
    emissiveIntensity: nightMode ? 1.65 : 0.95,
    dayEmissive: sparkHex,
    dayEmissiveIntensity: 0.95,
    nightEmissive: sparkHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: '#FF3B30',
    roughness: 0.14,
    metalness: 0.10,
    emissive: '#FF3B30',
    emissiveIntensity: nightMode ? 1.8 : 0.75,
    dayEmissive: '#FF3B30',
    dayEmissiveIntensity: 0.75,
    nightEmissive: '#FF3B30',
    nightEmissiveIntensity: 1.8
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
    const sHex = rHex(applied.accentColor, p.spark);
    if (matByName.mat_hazard_plinth) matByName.mat_hazard_plinth.color.set(p.plinth);
    if (matByName.mat_junction_housing) matByName.mat_junction_housing.color.set(p.housing);
    if (matByName.mat_conduit_steel) matByName.mat_conduit_steel.color.set(p.steel);
    if (matByName.mat_scorch_iron) matByName.mat_scorch_iron.color.set(p.darkMetal);
    if (matByName.mat_cable_rubber) matByName.mat_cable_rubber.color.set(p.rubber);
    if (matByName.mat_bare_copper) matByName.mat_bare_copper.color.set(p.copper);
    if (matByName.mat_ceramic_insulator) matByName.mat_ceramic_insulator.color.set(p.ceramic);
    if (matByName.mat_wire_red) matByName.mat_wire_red.color.set(p.wireA);
    if (matByName.mat_wire_blue) matByName.mat_wire_blue.color.set(p.wireB);
    if (matByName.mat_wire_amber) matByName.mat_wire_amber.color.set(p.wireC);
    if (matByName.mat_electric_arc) {
      setDayEmissive(matByName.mat_electric_arc, sHex, 1.15);
      setNightEmissive(matByName.mat_electric_arc, sHex, 2.1);
    }
    if (matByName.mat_spark_core) {
      setDayEmissive(matByName.mat_spark_core, sHex, 1.25);
      setNightEmissive(matByName.mat_spark_core, sHex, 2.2);
    }
    if (matByName.mat_spark_halo) {
      matByName.mat_spark_halo.color.set(sHex);
      matByName.mat_spark_halo.opacity = applied.nightMode ? 0.42 : 0.28;
      setDayEmissive(matByName.mat_spark_halo, sHex, 0.95);
      setNightEmissive(matByName.mat_spark_halo, sHex, 1.65);
    }
    if (matByName.mat_status_led) {
      setDayEmissive(matByName.mat_status_led, '#FF3B30', 0.75);
      setNightEmissive(matByName.mat_status_led, '#FF3B30', 1.8);
    }
  });

  // 1. Primary Massing: Grounded Hazard Plinth + Scorch Grate Plate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.95));
  const plinthMesh = markNamedPart(makeMesh('hazard_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const scorchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.018 * S, 0.34 * S, 0.008 * S, 1, 2.5));
  const scorchPlate = markNamedPart(makeMesh('scorch_grate_plate', scorchPlateGeo, matDarkMetal));
  scorchPlate.position.set(0.02 * S, L.plinthH + 0.006 * S, 0.17 * S);
  animGroup.add(scorchPlate);
  scorchPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.009 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.plinthW * 0.5 - 0.075 * S);
      const bz = sz * (L.plinthD * 0.5 - 0.075 * S);
      const wMesh = makeMesh(`plinth_washer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, washerGeo, matDarkMetal);
      wMesh.position.set(bx, L.plinthH + 0.004 * S, bz);
      animGroup.add(wMesh);
      const bMesh = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bMesh.position.set(bx, L.plinthH + 0.015 * S, bz);
      animGroup.add(bMesh);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Hollow Industrial Junction Box + Rear Cooling Fins + Mounting Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.014 * S, L.boxD * 0.88, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`box_mount_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * (L.boxW * 0.34), L.plinthH + L.footH * 0.5 - 0.004 * S, L.boxZ);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.036 * S, L.boxD * 0.72, 0.012 * S, { upAxis: '+z' });
  const boxMesh = markNamedPart(makeMesh('junction_box', boxGeo, matHousing));
  boxMesh.position.set(0, L.boxCenterY, L.boxZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.036 * S, 0.032 * S, L.boxD + 0.032 * S, 0.010 * S, 2, 2.5));
  const roofCap = markNamedPart(makeMesh('junction_rain_hood', roofCapGeo, matDarkMetal));
  roofCap.position.set(0, L.boxTopY + 0.010 * S, L.boxZ + 0.008 * S);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  // Back-3/4 Detail: Rear Cooling Ribs & Mounting Brackets
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.78, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matDarkMetal);
    fin.position.set(0, L.boxCenterY - 0.14 * S + fi * 0.092 * S, L.boxBackZ - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Top-Down Detail: Cable Glands + Status Warning Pilot Lamp
  const glandGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.018 * S], [0.026 * S, 0.026 * S],
    [0.026 * S, 0.052 * S], [0.020 * S, 0.062 * S], [0, 0.062 * S]
  ], 10);
  for (const [gi, gx] of [-0.13 * S, 0.13 * S].entries()) {
    const gland = makeMesh(`top_cable_gland_${gi + 1}`, glandGeo, matSteel);
    gland.position.set(gx, L.boxTopY + 0.018 * S, L.boxZ - 0.02 * S);
    animGroup.add(gland);
  }
  glandGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.022 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matDarkMetal);
  ledBezel.position.set(0, L.boxTopY + 0.022 * S, L.boxZ + 0.055 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledDome = markNamedPart(makeMesh('status_led_dome', new THREE.SphereGeometry(0.020 * S, 10, 8), matLed, false));
  ledDome.position.set(0, L.boxTopY + 0.052 * S, L.boxZ + 0.055 * S);
  animGroup.add(ledDome);

  // Interior Cavity: Ceramic Insulators & Copper Busbars
  const backWallZ = L.boxFrontZ - L.boxD * 0.72;
  const insulatorGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0.018 * S, 0.024 * S],
    [0.026 * S, 0.036 * S], [0.018 * S, 0.048 * S], [0.024 * S, 0.064 * S], [0, 0.064 * S]
  ], 10);
  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.66, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  for (const [bi, by] of [L.boxCenterY + 0.11 * S, L.boxCenterY - 0.07 * S].entries()) {
    const bar = markNamedPart(makeMesh(`copper_busbar_${bi + 1}`, busbarGeo, matCopper));
    bar.position.set(0, by, backWallZ + 0.056 * S);
    animGroup.add(bar);
    for (const sx of [-1, 1]) {
      const ins = makeMesh(`ceramic_insulator_${bi + 1}_${sx > 0 ? 'l' : 'r'}`, insulatorGeo, matCeramic);
      ins.rotation.x = Math.PI * 0.5;
      ins.position.set(sx * 0.11 * S, by, backWallZ - 0.006 * S);
      animGroup.add(ins);
    }
  }
  insulatorGeo.dispose();
  busbarGeo.dispose();

  // 3. Hinged Breaker Access Door (door_l_pivot at -X edge, swings outward on -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.boxW * 0.5, L.boxCenterY, L.boxFrontZ], {
    role: 'panel_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.016 * S, L.boxH - 0.018 * S, L.doorThick, 0.009 * S, 2, 2.5));
  const doorMesh = markNamedPart(makeMesh('junction_door_panel', doorGeo, matHousing));
  doorMesh.position.set(L.boxW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const doorLatch = makeMesh('door_handle_latch', latchGeo, matDarkMetal);
  doorLatch.position.set(L.boxW - 0.048 * S, 0, L.doorThick + 0.010 * S);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.055 * S, 8);
  for (const [hi, hy] of [-0.16 * S, 0.16 * S].entries()) {
    const knuckle = makeMesh(`door_hinge_${hi + 1}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(0.004 * S, hy, 0.006 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // High-Voltage Warning Sign Decal on Door Outer Face
  const matHazardDecal = makeCanvasDecal('mat_high_voltage_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2026';
    for (let i = -h; i < w + h; i += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 16, 0);
      ctx2d.lineTo(i - 16, 26);
      ctx2d.lineTo(i - 32, 26);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 26);
      ctx2d.lineTo(i + 16, h - 26);
      ctx2d.lineTo(i - 16, h);
      ctx2d.lineTo(i - 32, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 32, w - 20, h - 64);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 48);
    ctx2d.lineTo(w * 0.78, h * 0.68);
    ctx2d.lineTo(w * 0.22, h * 0.68);
    ctx2d.closePath();
    ctx2d.fillStyle = '#FFE047';
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1C2026';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, 76);
    ctx2d.lineTo(w * 0.42, 126);
    ctx2d.lineTo(w * 0.51, 126);
    ctx2d.lineTo(w * 0.46, 162);
    ctx2d.lineTo(w * 0.60, 114);
    ctx2d.lineTo(w * 0.50, 114);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h - 42, w - 36);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('door_warning_sign', doorMesh, matHazardDecal, [L.boxW * 0.68, L.boxH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Rear Service Plate Decal (Back-3/4 Detail)
  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EAAB8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('480V / 3-PHASE', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('UNIT MK-IV', w * 0.5, 86, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('rear_spec_plate', boxMesh, matRearSpecDecal, [L.boxW * 0.56, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.19 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Side Circuit-Breaker Throw Lever (lever_pivot on +X wall)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.5, L.boxCenterY + 0.03 * S, L.boxZ + 0.02 * S], {
    role: 'breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: 0.8
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [-0.58, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.042 * S, 10);
  const leverHub = makeMesh('breaker_lever_hub', leverHubGeo, matDarkMetal);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(0.012 * S, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('breaker_lever_arm', [0.025 * S, 0, 0], [0.055 * S, 0.16 * S, 0], [0.011 * S, 0.010 * S], matSteel, {
    embed: 0.012 * S, parent: leverOffset
  });
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.034 * S, 0.034 * S, 0.010 * S, 2, 2.4));
  const leverGrip = markNamedPart(makeMesh('breaker_lever_grip', gripGeo, matWireA));
  leverGrip.position.set(0.068 * S, 0.165 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 5. Severed Floor Conduit Pipes + Flanges
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.018 * S], [0.042 * S, 0.024 * S],
    [0.042 * S, 0.050 * S], [0, 0.050 * S]
  ], 10);
  const conduitLeftPts = [
    [-0.32 * S, L.plinthH - 0.015 * S, 0.14 * S],
    [-0.31 * S, L.plinthH + 0.12 * S, 0.15 * S],
    [-0.24 * S, L.plinthH + 0.21 * S, 0.16 * S]
  ];
  const conduitRightPts = [
    [0.32 * S, L.plinthH - 0.015 * S, 0.18 * S],
    [0.31 * S, L.plinthH + 0.11 * S, 0.18 * S],
    [0.24 * S, L.plinthH + 0.19 * S, 0.17 * S]
  ];
  for (const [ci, pts] of [conduitLeftPts, conduitRightPts].entries()) {
    const cGeo = makeTaperedTube(pts, [L.rConduit, L.rConduit, L.rConduit * 0.96], 12, 10);
    const cMesh = markNamedPart(makeMesh(`severed_conduit_${ci + 1}`, cGeo, matSteel));
    animGroup.add(cMesh);
    cGeo.dispose();

    const flMesh = makeMesh(`conduit_flange_${ci + 1}`, flangeGeo, matDarkMetal);
    flMesh.position.set(pts[0][0], L.plinthH - 0.004 * S, pts[0][2]);
    animGroup.add(flMesh);
  }
  flangeGeo.dispose();

  // 6. Exposed Insulated Power Cables + Stripped Frayed Copper Strands (wireCount: 3..6)
  const wireMats = [matWireA, matWireB, matWireC, matRubber, matWireA, matWireB];
  const wireTemplates = [
    {
      start: [-0.10 * S, L.boxCenterY + 0.08 * S, backWallZ + 0.045 * S],
      midA: [-0.14 * S, L.boxCenterY - 0.02 * S, L.boxFrontZ + 0.12 * S],
      midB: [-0.10 * S, L.sparkY + 0.05 * S, L.sparkZ + 0.02 * S],
      tip: [L.sparkX - 0.085 * S, L.sparkY + 0.02 * S, L.sparkZ + 0.01 * S]
    },
    {
      start: [0.10 * S, L.boxCenterY - 0.07 * S, backWallZ + 0.045 * S],
      midA: [0.15 * S, L.boxCenterY - 0.12 * S, L.boxFrontZ + 0.11 * S],
      midB: [0.16 * S, L.sparkY - 0.02 * S, L.sparkZ - 0.01 * S],
      tip: [L.sparkX + 0.085 * S, L.sparkY + 0.01 * S, L.sparkZ - 0.01 * S]
    },
    {
      start: [conduitRightPts[2][0] + 0.02 * S, conduitRightPts[2][1] - 0.02 * S, conduitRightPts[2][2]],
      midA: [0.21 * S, L.sparkY + 0.02 * S, L.sparkZ + 0.04 * S],
      midB: [0.14 * S, L.sparkY - 0.04 * S, L.sparkZ + 0.05 * S],
      tip: [L.sparkX + 0.065 * S, L.sparkY - 0.05 * S, L.sparkZ + 0.04 * S]
    },
    {
      start: [conduitLeftPts[2][0] - 0.02 * S, conduitLeftPts[2][1] - 0.02 * S, conduitLeftPts[2][2]],
      midA: [-0.19 * S, L.sparkY + 0.03 * S, L.sparkZ + 0.03 * S],
      midB: [-0.12 * S, L.sparkY - 0.04 * S, L.sparkZ + 0.04 * S],
      tip: [L.sparkX - 0.068 * S, L.sparkY - 0.045 * S, L.sparkZ + 0.03 * S]
    },
    {
      start: [0.02 * S, L.boxCenterY + 0.11 * S, backWallZ + 0.045 * S],
      midA: [0.04 * S, L.boxCenterY + 0.06 * S, L.boxFrontZ + 0.14 * S],
      midB: [0.02 * S, L.sparkY + 0.12 * S, L.sparkZ - 0.02 * S],
      tip: [L.sparkX - 0.01 * S, L.sparkY + 0.085 * S, L.sparkZ - 0.02 * S]
    },
    {
      start: [-0.04 * S, L.boxCenterY - 0.08 * S, backWallZ + 0.045 * S],
      midA: [-0.05 * S, L.plinthH + 0.11 * S, L.boxFrontZ + 0.13 * S],
      midB: [0.03 * S, L.plinthH + 0.12 * S, L.sparkZ + 0.08 * S],
      tip: [L.sparkX + 0.02 * S, L.sparkY - 0.085 * S, L.sparkZ + 0.05 * S]
    }
  ];

  const exposedTips = [];
  for (let wi = 0; wi < L.wireCount; wi++) {
    const wt = wireTemplates[wi];
    const wMat = wireMats[wi % wireMats.length];
    const jacketGeo = makeTaperedTube([wt.start, wt.midA, wt.midB, wt.tip], [L.rCable, L.rCable * 0.96, L.rCable * 0.94, L.rCable * 0.92], 16, 8);
    const jacketMesh = markNamedPart(makeMesh(`insulated_cable_${wi + 1}`, jacketGeo, wMat));
    animGroup.add(jacketMesh);
    jacketGeo.dispose();

    const dir = new THREE.Vector3(
      L.sparkX - wt.tip[0],
      L.sparkY - wt.tip[1],
      L.sparkZ - wt.tip[2]
    ).normalize();
    const coreEnd = [
      wt.tip[0] + dir.x * 0.038 * S,
      wt.tip[1] + dir.y * 0.038 * S,
      wt.tip[2] + dir.z * 0.038 * S
    ];
    const coreGeo = makeTaperedTube([wt.tip, coreEnd], [L.rCopper, L.rCopper * 0.75], 6, 6);
    const coreMesh = makeMesh(`copper_core_${wi + 1}`, coreGeo, matCopper);
    animGroup.add(coreMesh);
    coreGeo.dispose();
    exposedTips.push(coreEnd);

    // 2 splayed frayed copper filaments per cable
    for (const sgn of [-1, 1]) {
      const jitterX = (rand() - 0.5) * 0.018 * S;
      const jitterY = sgn * 0.022 * S + (rand() - 0.5) * 0.012 * S;
      const jitterZ = (rand() - 0.5) * 0.018 * S;
      const strandTip = [
        coreEnd[0] + dir.x * 0.024 * S + jitterX,
        coreEnd[1] + dir.y * 0.024 * S + jitterY,
        coreEnd[2] + dir.z * 0.024 * S + jitterZ
      ];
      const strandGeo = makeTaperedTube([wt.tip, coreEnd, strandTip], [L.rCopper * 0.52, L.rCopper * 0.42, L.rCopper * 0.22], 6, 5);
      const strandMesh = makeMesh(`copper_strand_${wi + 1}_${sgn > 0 ? 'a' : 'b'}`, strandGeo, matCopper);
      animGroup.add(strandMesh);
      strandGeo.dispose();
    }
  }

  // 7. Optional Safety Guard Rail Frame (hasSafetyGuard structure knob)
  if (L.hasSafetyGuard) {
    const gHalfW = L.plinthW * 0.44;
    const gFrontZ = 0.06 * S;
    const gBackZ = -L.plinthD * 0.42;
    const gTopY = L.plinthH + 0.36 * S;
    const guardPtsL = [
      [-gHalfW, L.plinthH - 0.012 * S, gFrontZ],
      [-gHalfW, gTopY, gFrontZ],
      [-gHalfW, gTopY, gBackZ],
      [-gHalfW + 0.14 * S, gTopY, gBackZ]
    ];
    const guardPtsR = [
      [gHalfW, L.plinthH - 0.012 * S, gFrontZ],
      [gHalfW, gTopY, gFrontZ],
      [gHalfW, gTopY, gBackZ],
      [gHalfW - 0.14 * S, gTopY, gBackZ]
    ];
    const gGeoL = makeTaperedTube(guardPtsL, L.rGuard, 18, 8);
    const gMeshL = markNamedPart(makeMesh('safety_guard_rail_l', gGeoL, matHousing));
    animGroup.add(gMeshL);
    gGeoL.dispose();

    const gGeoR = makeTaperedTube(guardPtsR, L.rGuard, 18, 8);
    const gMeshR = markNamedPart(makeMesh('safety_guard_rail_r', gGeoR, matHousing));
    animGroup.add(gMeshR);
    gGeoR.dispose();

    makeStrutBetween('safety_guard_rear_bar', [-gHalfW + 0.12 * S, gTopY, gBackZ], [gHalfW - 0.12 * S, gTopY, gBackZ], L.rGuard, matDarkMetal, {
      embed: 0.015 * S, parent: animGroup
    });

    const postBaseGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.024 * S, 8);
    for (const sx of [-1, 1]) {
      const pBase = makeMesh(`guard_post_base_${sx > 0 ? 'l' : 'r'}`, postBaseGeo, matDarkMetal);
      pBase.position.set(sx * gHalfW, L.plinthH + 0.008 * S, gFrontZ);
      animGroup.add(pBase);
    }
    postBaseGeo.dispose();
  }

  // 8. Core Pivot + Branched 3D Electric Arcs + Volumetric Spark Flash (Zero glTF Sort-Pop)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.sparkX, L.sparkY, L.sparkZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 2.2 }
  }));

  const flashGeo = makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 1));
  const flashPair = makeVolumetricShellPair('spark_arc_flash', flashGeo, matSparkCore, matSparkHalo, { coreScale: 0.62 });
  flashPair.coreMesh.userData.allowFloat = true;
  flashPair.haloMesh.userData.allowFloat = true;
  corePivot.add(flashPair.group);
  flashGeo.dispose();

  const arcPairs = [
    [0, 1],
    [2, 0],
    [1, Math.min(3, exposedTips.length - 1)]
  ];
  if (exposedTips.length >= 5) arcPairs.push([4, 1]);
  if (exposedTips.length >= 6) arcPairs.push([5, 3]);

  for (const [ai, pair] of arcPairs.entries()) {
    const pA = exposedTips[pair[0]];
    const pB = exposedTips[pair[1]];
    if (!pA || !pB) continue;
    const boltGeo = makeLightningBoltGeo(pA, pB, {
      segments: 9,
      jaggedness: 0.036 * S,
      radius: 0.0085 * S,
      branches: 2,
      seed: 31 + ai * 17
    });
    const boltMesh = markNamedPart(makeMesh(`electric_arc_${ai + 1}`, boltGeo, matArc, false));
    boltMesh.userData.allowFloat = true;
    animGroup.add(boltMesh);
    boltGeo.dispose();
  }

  // Radiating Opaque Hot Spark Shards (allowFloat: true)
  const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
  const shardCount = 5 + L.wireCount;
  for (let si = 0; si < shardCount; si++) {
    const ang = (si / shardCount) * Math.PI * 2 + 0.35;
    const dist = (0.085 + (si % 3) * 0.038) * S;
    const yOff = ((si % 4) - 1.5) * 0.042 * S;
    const shard = makeMesh(`spark_shard_${si + 1}`, shardGeo, matSparkCore, false);
    shard.position.set(Math.cos(ang) * dist, yOff, Math.sin(ang) * dist * 0.82);
    shard.rotation.set(ang * 0.7, ang, si * 0.5);
    shard.scale.set(0.65, 1.85, 0.65);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boxCenterY, L.boxZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boxTopY + 0.026 * S, L.boxZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_hazard_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boxMesh, {
    name: 'col_junction_box',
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