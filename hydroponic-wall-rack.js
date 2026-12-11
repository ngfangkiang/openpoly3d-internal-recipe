// Asset: hydroponic_wall_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted multi-tier smart hydroponic growing rack with hinged top service hatch,
// sliding lower harvest tray, recirculating nutrient manifold, full-spectrum LED bars, and OLED controller.

export const meta = {
  id: 'hydroponic_wall_rack',
  name: 'Hydroponic Wall Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['hydroponic', 'garden', 'planter', 'wall_rack', 'smart_farm', 'botanical', 'indoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top header service bay interior for filter cartridges or nutrient packs',
    top_stack: 'Top center of the hinged header service lid for compact sensors or bottles',
    slot_1: 'Lower sliding harvest tray left planter pod slot',
    slot_2: 'Lower sliding harvest tray center planter pod slot',
    slot_3: 'Lower sliding harvest tray right planter pod slot',
    pipe_port: 'Lower left manifold intake port for external water supply lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_lab',
      options: ['nordic_lab', 'botanical_oak', 'cyber_hydro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.80,
      max: 1.45,
      step: 0.05
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasControlUnit: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic 3-Tier Lab Rack',
      values: { colorway: 'nordic_lab', accentColor: '', rackWidth: 1.10, tierCount: 3, hasControlUnit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2-Tier Herb Rack',
      values: { colorway: 'botanical_oak', accentColor: '', rackWidth: 0.80, tierCount: 2, hasControlUnit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand 4-Tier Open Harvest',
      values: { colorway: 'nordic_lab', accentColor: '', rackWidth: 1.45, tierCount: 4, hasControlUnit: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Bloom Spectrum',
      values: { colorway: 'cyber_hydro', accentColor: '#FF3B6B', rackWidth: 1.15, tierCount: 3, hasControlUnit: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Oak Counter Rack',
      values: { colorway: 'botanical_oak', accentColor: '#00E5FF', rackWidth: 1.30, tierCount: 2, hasControlUnit: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'nutrient_dosing_bottle_set',
    'wall_mounted_watering_hose_reel',
    'indoor_compost_caddy',
    'seedling_propagation_dome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_lab', 'botanical_oak', 'cyber_hydro'], 'nordic_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.80, 1.45, 1.10);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasControlUnit = options.hasControlUnit !== undefined ? Boolean(options.hasControlUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, tierCount, hasControlUnit, openAmount, nightMode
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
    nordic_lab:    { body: '#E8ECEF', trim: '#B8C4D0', dark: '#3A414A', trough: '#D6DFE6', brass: '#D4A24C', leafA: '#56A846', leafB: '#2E6F40', water: '#2FB5C8', led: '#FFF2D6', status: '#00E5FF' },
    botanical_oak: { body: '#9C6B3F', trim: '#D4A24C', dark: '#4A3828', trough: '#EFE6D8', brass: '#D4A24C', leafA: '#5CB248', leafB: '#357A44', water: '#38B8A8', led: '#FFE8B8', status: '#56E39F' },
    cyber_hydro:   { body: '#363E4A', trim: '#8E9BAA', dark: '#222730', trough: '#485262', brass: '#C99642', leafA: '#4BB858', leafB: '#2A7A4C', water: '#1AD1E8', led: '#E066FF', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_lab;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = 1.0;
  const backD = 0.046 * S;
  const resH = 0.24 * S;
  const resD = 0.25 * S;
  const tierStepY = 0.34 * S;
  const headerH = 0.13 * S;
  const headerD = 0.21 * S;
  const totalH = resH + tierCount * tierStepY + headerH + 0.08 * S;
  const uprightW = 0.044 * S;
  const uprightD = 0.052 * S;
  const trayW = rackWidth - uprightW * 2 - 0.056 * S;
  const trayH = 0.095 * S;
  const trayD = 0.225 * S;
  const drawerStroke = 0.20 * S;
  const podCount = clampInt(Math.round(trayW / 0.24), 3, 5, 4);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, rackW: rackWidth, totalH, backD, resH, resD,
    tierStepY, headerH, headerD, uprightW, uprightD,
    trayW, trayH, trayD, drawerStroke, tierCount, podCount,
    hasControlUnit, smoothVal,
    resY: resH * 0.5 + 0.02 * S,
    firstTierY: resH + 0.14 * S,
    headerY: totalH - headerH * 0.5 - 0.02 * S
  });

  const matBody = makeMat('mat_rack_body', colorway === 'botanical_oak' ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'botanical_oak' ? 0.74 : 0.44,
    metalness: 0.04,
    microKind: colorway === 'botanical_oak' ? 'wood' : 'panel_lines',
    weathering: 'none'
  });
  const matTrim = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_rack_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.62, metalness: 0.18, microKind: 'rubber'
  });
  const matTrough = makeMat('mat_rack_trough', 'primary_surface', {
    color: pal.trough, roughness: 0.42, metalness: 0.04
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matClay = makeMat('mat_hydro_substrate', 'stone_mineral', {
    color: '#5C4332', roughness: 0.88, metalness: 0.02, microKind: 'cork'
  });
  const matLeafA = makeMat('mat_plant_leaf_a', 'organic_skin', {
    color: pal.leafA, roughness: 0.68, metalness: 0.02
  });
  const matLeafB = makeMat('mat_plant_leaf_b', 'organic_skin', {
    color: pal.leafB, roughness: 0.72, metalness: 0.02
  });
  const matWater = makeMat('mat_nutrient_water', 'secondary_trim', {
    color: pal.water, roughness: 0.12, metalness: 0.10,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.35 : 0.06,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.35
  });
  const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGrowLed = makeMat('mat_grow_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.12, metalness: 0.05,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.28,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_lab;
    const gLed = rHex(applied.accentColor, p.led);
    const sLed = rHex(applied.accentColor, p.status);
    if (matByName.mat_rack_body) matByName.mat_rack_body.color.set(p.body);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.trim);
    if (matByName.mat_rack_dark) matByName.mat_rack_dark.color.set(p.dark);
    if (matByName.mat_rack_trough) matByName.mat_rack_trough.color.set(p.trough);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_plant_leaf_a) matByName.mat_plant_leaf_a.color.set(p.leafA);
    if (matByName.mat_plant_leaf_b) matByName.mat_plant_leaf_b.color.set(p.leafB);
    if (matByName.mat_nutrient_water) {
      matByName.mat_nutrient_water.color.set(p.water);
      setDayEmissive(matByName.mat_nutrient_water, p.water, 0.06);
      setNightEmissive(matByName.mat_nutrient_water, p.water, 0.35);
    }
    if (matByName.mat_grow_led) {
      matByName.mat_grow_led.color.set(gLed);
      setDayEmissive(matByName.mat_grow_led, gLed, 0.32);
      setNightEmissive(matByName.mat_grow_led, gLed, 1.55);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sLed);
      setDayEmissive(matByName.mat_status_led, sLed, 0.28);
      setNightEmissive(matByName.mat_status_led, sLed, 1.45);
    }
  });

  const backGeo = makeRecessedPanel(L.rackW, L.totalH, L.backD, 0.052 * S, 0.018 * S, 0.010 * S, { face: '+z' });
  const backMesh = markNamedPart(makeMesh('rack_backplate', backGeo, matBody));
  backMesh.position.set(0, L.totalH * 0.5, L.backD * 0.5);
  animGroup.add(backMesh);
  backGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.78, 0.055 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const rearConduitGeo = makeRoundedBox(0.065 * S, L.totalH * 0.76, 0.014 * S, 0.004 * S, 1, 2.6);
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
  for (const [ci, cy] of [[1, L.totalH * 0.22], [2, L.totalH * 0.80]]) {
    const cleat = makeMesh(`rear_wall_cleat_${ci}`, cleatGeo, matTrim);
    cleat.position.set(0, cy, -0.005 * S);
    animGroup.add(cleat);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`rear_cleat_bolt_${ci}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matDark);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.rackW * 0.32), cy, -0.012 * S);
      animGroup.add(bolt);
    }
  }
  const rearConduit = makeMesh('rear_cable_conduit', rearConduitGeo, matDark);
  rearConduit.position.set(0, L.totalH * 0.5, -0.004 * S);
  animGroup.add(rearConduit);
  cleatGeo.dispose(); rearConduitGeo.dispose(); boltGeo.dispose();

  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, L.totalH + 0.016 * S, L.uprightD, 0.010 * S, 2, L.smoothVal));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.012 * S, 0.022 * S, L.uprightD + 0.012 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ux = sx * (L.rackW * 0.5 - L.uprightW * 0.5);
    const uz = L.backD + L.uprightD * 0.5 - 0.012 * S;
    const upright = markNamedPart(makeMesh(`rack_upright_${sideTag}`, uprightGeo, matTrim));
    upright.position.set(ux, L.totalH * 0.5, uz);
    animGroup.add(upright);
    for (const [ci, cy] of [['top', L.totalH + 0.008 * S], ['bot', 0.002 * S]]) {
      const cap = makeMesh(`rack_upright_cap_${sideTag}_${ci}`, capGeo, matDark);
      cap.position.set(ux, cy, uz);
      animGroup.add(cap);
    }
    for (let ri = 0; ri < 4; ri++) {
      const rv = makeMesh(`rack_upright_rivet_${sideTag}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(ux, 0.14 * S + ri * ((L.totalH - 0.28 * S) / 3), uz + L.uprightD * 0.5 + 0.002 * S);
      animGroup.add(rv);
    }
  }
  uprightGeo.dispose(); capGeo.dispose(); rivetGeo.dispose();

  const resW = L.rackW - L.uprightW * 2 + 0.012 * S;
  const resCenterZ = L.backD + L.resD * 0.5 - 0.012 * S;
  const resGeo = bakeConvexEdgeHighlight(makeRoundedBox(resW, L.resH, L.resD, 0.016 * S, 2, L.smoothVal));
  const resMesh = markNamedPart(makeMesh('nutrient_reservoir', resGeo, matTrough));
  resMesh.position.set(0, L.resY, resCenterZ);
  animGroup.add(resMesh);
  resGeo.dispose();

  const sightBayW = resW * 0.34;
  const sightBayH = L.resH * 0.52;
  const sightBayGeo = makeRecessedPanel(sightBayW, sightBayH, 0.028 * S, 0.016 * S, 0.018 * S, 0.005 * S, { face: '+z' });
  const sightBay = markNamedPart(makeMesh('reservoir_sight_frame', sightBayGeo, matDark));
  sightBay.position.set(-resW * 0.20, L.resY, resCenterZ + L.resD * 0.5 + 0.002 * S);
  animGroup.add(sightBay);
  sightBayGeo.dispose();

  const waterBarGeo = makeRoundedBox(sightBayW - 0.036 * S, sightBayH * 0.62, 0.010 * S, 0.003 * S, 1, 2.5);
  const waterBar = makeMesh('reservoir_water_level', waterBarGeo, matWater, false);
  waterBar.position.set(-resW * 0.20, L.resY - sightBayH * 0.10, resCenterZ + L.resD * 0.5 + 0.002 * S);
  animGroup.add(waterBar);
  waterBarGeo.dispose();

  const sightGlassGeo = makeRoundedBox(sightBayW - 0.032 * S, sightBayH - 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const sightGlass = makeMesh('reservoir_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(-resW * 0.20, L.resY, resCenterZ + L.resD * 0.5 + 0.012 * S);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const capLatheGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.024 * S, 0.024 * S],
    [0.024 * S, 0.036 * S], [0.018 * S, 0.040 * S], [0, 0.040 * S]
  ], 10);
  const fillCap = markNamedPart(makeMesh('reservoir_fill_cap', capLatheGeo, matBrass));
  fillCap.position.set(resW * 0.34, L.resY + L.resH * 0.5 - 0.004 * S, resCenterZ + L.resD * 0.20);
  animGroup.add(fillCap);
  capLatheGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_hydro_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#56E39F';
    ctx2d.fillRect(22, 22, 16, h - 44);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HYDRO-PRO V1', 52, 46, w - 70);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('RECIRCULATING SUMP', 52, 74, w - 70);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('reservoir_front_badge', resMesh, matBadgeDecal, [resW * 0.34, L.resH * 0.38], {
    face: '+z',
    offsetUV: [resW * 0.22, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const headerW = resW;
  const headerCenterZ = L.backD + L.headerD * 0.5 - 0.012 * S;
  const headerGeo = makeRecessedPanel(headerW, L.headerH, L.headerD, 0.024 * S, L.headerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const headerMesh = markNamedPart(makeMesh('header_service_bay', headerGeo, matBody));
  headerMesh.position.set(0, L.headerY, headerCenterZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const filterGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.030 * S, 0.010 * S], [0.030 * S, 0.068 * S],
    [0.022 * S, 0.076 * S], [0.014 * S, 0.076 * S], [0.014 * S, 0.084 * S], [0, 0.084 * S]
  ], 10);
  for (const [fi, fx] of [[1, -headerW * 0.24], [2, 0], [3, headerW * 0.24]]) {
    const cart = makeMesh(`header_filter_cart_${fi}`, filterGeo, fi === 2 ? matBrass : matTrim);
    cart.position.set(fx, L.headerY - L.headerH * 0.24, headerCenterZ);
    animGroup.add(cart);
  }
  filterGeo.dispose();

  const lidHingeY = L.headerY + L.headerH * 0.5;
  const lidHingeZ = headerCenterZ - L.headerD * 0.5 + 0.010 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidThick = 0.024 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW + 0.012 * S, lidThick, L.headerD + 0.010 * S, 0.008 * S, 2, L.smoothVal));
  const lidMesh = markNamedPart(makeMesh('header_service_lid', lidGeo, matTrim));
  lidMesh.position.set(0, lidThick * 0.5, L.headerD * 0.5 - 0.008 * S);
  lidOff.add(lidMesh);
  lidGeo.dispose();

  const lidPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const lidPull = makeMesh('header_lid_pull', lidPullGeo, matBrass);
  lidPull.position.set(0, lidThick + 0.004 * S, L.headerD - 0.024 * S);
  lidOff.add(lidPull);
  lidPullGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.048 * S, 8);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`header_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matDark);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (headerW * 0.34), lidHingeY, lidHingeZ);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const bracketShape = [
    [0, 0], [L.trayD * 0.86, 0], [L.trayD * 0.86, -0.022 * S],
    [0.032 * S, -0.072 * S], [0, -0.072 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketShape, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const troughGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.72, 0.008 * S, { upAxis: '+y' });
  const deckGeo = makeRoundedBox(L.trayW - 0.046 * S, 0.012 * S, L.trayD - 0.046 * S, 0.004 * S, 1, 2.6);
  const podCupGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.042 * S, 0.048 * S], [0.050 * S, 0.052 * S],
    [0.050 * S, 0.060 * S], [0.038 * S, 0.060 * S], [0.034 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const soilGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.5, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 19 });
  const lightHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.94, 0.026 * S, 0.058 * S, 0.008 * S, 2, L.smoothVal));
  const lightStripGeo = makeRoundedBox(L.trayW * 0.86, 0.008 * S, 0.032 * S, 0.002 * S, 1, 2.4);

  let drawerOff = animGroup;
  const trayCenterZ = L.backD + L.trayD * 0.5 + 0.012 * S;

  for (let t = 0; t < L.tierCount; t++) {
    const ty = L.firstTierY + t * L.tierStepY;
    const isSlideTier = t === 0;
    let tierHost = animGroup;
    let localY = ty;
    let localZ = trayCenterZ;

    if (isSlideTier) {
      const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_harvest_pivot', animGroup, [0, ty, trayCenterZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
      }));
      drawerOff = makeOffsetGroup(drawerPivot, 'drawer_harvest_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
      tierHost = drawerOff;
      localY = 0;
      localZ = 0;

      const railGeo = makeRoundedBox(0.014 * S, 0.024 * S, L.trayD + L.drawerStroke * 0.85, 0.004 * S, 1, 2.5);
      for (const sx of [-1, 1]) {
        const rail = makeMesh(`harvest_slide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
        rail.position.set(sx * (L.trayW * 0.5 + 0.009 * S), ty - L.trayH * 0.10, trayCenterZ + openAmount * L.drawerStroke * 0.45);
        animGroup.add(rail);
      }
      railGeo.dispose();

      const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6));
      const handle = makeMesh('harvest_tray_handle', handleGeo, matBrass);
      handle.position.set(0, 0, L.trayD * 0.5 + 0.014 * S);
      tierHost.add(handle);
      handleGeo.dispose();
    }

    for (const sx of [-1, 1]) {
      const brk = makeMesh(`tier_${t + 1}_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matDark);
      brk.position.set(sx * (L.trayW * 0.40), ty - L.trayH * 0.44, L.backD - 0.008 * S);
      animGroup.add(brk);
    }

    const trough = markNamedPart(makeMesh(`tier_${t + 1}_trough`, troughGeo, matTrough));
    trough.position.set(0, localY, localZ);
    tierHost.add(trough);

    const deck = makeMesh(`tier_${t + 1}_deck`, deckGeo, matDark);
    deck.position.set(0, localY + L.trayH * 0.28, localZ);
    tierHost.add(deck);

    const podSpan = L.trayW - 0.18 * S;
    for (let p = 0; p < L.podCount; p++) {
      const u = L.podCount > 1 ? p / (L.podCount - 1) - 0.5 : 0;
      const px = u * podSpan;
      const pz = localZ + (p % 2 === 0 ? 0.006 * S : -0.006 * S);

      const cup = makeMesh(`tier_${t + 1}_pod_${p + 1}`, podCupGeo, matDark);
      cup.position.set(px, localY + L.trayH * 0.16, pz);
      tierHost.add(cup);

      const soil = makeMesh(`tier_${t + 1}_soil_${p + 1}`, soilGeo, matClay);
      soil.position.set(px, localY + L.trayH * 0.68, pz);
      tierHost.add(soil);

      const leafMat = (t + p) % 2 === 0 ? matLeafA : matLeafB;
      const clump = makeGroundFoliageClump(`tier_${t + 1}_plant_clump_${p + 1}`, leafMat, {
        blades: 6,
        width: 0.044 * S,
        height: (0.095 + (rand() * 0.025)) * S,
        tiltDeg: 32 + rand() * 14,
        shadow: true
      });
      clump.position.set(px, localY + L.trayH * 0.72, pz);
      clump.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
      tierHost.add(clump);

      const crownGeo = makeSmoothBlob(0.036 * S + rand() * 0.008 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.18, scaleY: 0.65, scaleZ: 1.12, seed: 31 + t * 11 + p * 7
      });
      const crown = makeMesh(`tier_${t + 1}_plant_crown_${p + 1}`, crownGeo, (t + p) % 2 === 0 ? matLeafB : matLeafA);
      crown.position.set(px, localY + L.trayH * 0.96, pz);
      crown.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      tierHost.add(crown);
      crownGeo.dispose();
    }

    const lightY = ty + 0.235 * S;
    const lightZ = trayCenterZ + 0.015 * S;
    const hood = markNamedPart(makeMesh(`tier_${t + 1}_light_hood`, lightHoodGeo, matTrim));
    hood.position.set(0, lightY, lightZ);
    animGroup.add(hood);

    const strip = makeMesh(`tier_${t + 1}_led_strip`, lightStripGeo, matGrowLed, false);
    strip.position.set(0, lightY - 0.014 * S, lightZ);
    animGroup.add(strip);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `tier_${t + 1}_light_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.rackW * 0.5 - L.uprightW * 0.5), lightY + 0.010 * S, L.backD + 0.010 * S],
        [sx * (L.trayW * 0.42), lightY, lightZ],
        0.008 * S, matDark, { parent: animGroup, embed: 0.014 * S }
      );
    }
  }
  bracketGeo.dispose(); troughGeo.dispose(); deckGeo.dispose();
  podCupGeo.dispose(); soilGeo.dispose(); lightHoodGeo.dispose(); lightStripGeo.dispose();

  const pipeX = L.rackW * 0.5 - L.uprightW - 0.014 * S;
  const pipeZ = L.backD + 0.056 * S;
  const mainPipeGeo = makeTaperedTube([
    [pipeX, L.resY + L.resH * 0.35, pipeZ],
    [pipeX, L.firstTierY, pipeZ],
    [pipeX, L.headerY - L.headerH * 0.35, pipeZ]
  ], 0.014 * S, 16, 8);
  const mainPipe = markNamedPart(makeMesh('manifold_main_pipe', mainPipeGeo, matBrass));
  animGroup.add(mainPipe);
  mainPipeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.022 * S, 0.026 * S], [0.020 * S, 0.034 * S], [0, 0.034 * S]
  ], 8);
  for (let t = 0; t < L.tierCount; t++) {
    const ty = L.firstTierY + t * L.tierStepY;
    const col = makeMesh(`manifold_collar_${t + 1}`, collarGeo, matDark);
    col.position.set(pipeX, ty - 0.017 * S, pipeZ);
    animGroup.add(col);
    makeStrutBetween(
      `manifold_feed_${t + 1}`,
      [pipeX, ty, pipeZ],
      [L.trayW * 0.5 - 0.010 * S, ty, pipeZ + 0.024 * S],
      0.008 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
    );
  }
  collarGeo.dispose();

  const intakePortGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.017 * S, 0.028 * S], [0.017 * S, 0.044 * S], [0, 0.044 * S]
  ], 8);
  const intakePort = markNamedPart(makeMesh('manifold_intake_port', intakePortGeo, matBrass));
  intakePort.rotation.z = -Math.PI * 0.5;
  intakePort.position.set(L.rackW * 0.5 - 0.006 * S, L.resY, resCenterZ - 0.02 * S);
  animGroup.add(intakePort);
  intakePortGeo.dispose();

  if (L.hasControlUnit) {
    const ctrlW = 0.145 * S;
    const ctrlH = 0.24 * S;
    const ctrlD = 0.088 * S;
    const ctrlX = -(L.rackW * 0.5 + ctrlW * 0.5 - 0.014 * S);
    const ctrlY = L.resH + 0.26 * S;
    const ctrlZ = L.backD + ctrlD * 0.5 + 0.006 * S;

    const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, ctrlD, 0.014 * S, 2, L.smoothVal));
    const ctrlBox = markNamedPart(makeMesh('smart_control_unit', ctrlBoxGeo, matDark));
    ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);
    ctrlBoxGeo.dispose();

    const bezelGeo = makeRecessedPanel(ctrlW * 0.78, ctrlH * 0.52, 0.016 * S, 0.010 * S, 0.010 * S, 0.003 * S, { face: '+z' });
    const bezel = makeMesh('control_screen_bezel', bezelGeo, matTrim);
    bezel.position.set(ctrlX, ctrlY + ctrlH * 0.14, ctrlZ + ctrlD * 0.5 + 0.002 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const matOledDecal = makeCanvasDecal('mat_hydro_oled_ui', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1622';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#56E39F';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('pH  6.2', 26, 62, w - 52);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.fillText('EC  1.4', 26, 114, w - 52);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('22C  84%', 26, 166, w - 52);
      ctx2d.fillStyle = '#1E3A52';
      ctx2d.fillRect(26, 192, w - 52, 24);
      ctx2d.fillStyle = '#56E39F';
      ctx2d.fillRect(26, 192, (w - 52) * 0.84, 24);
    }, {
      width: 256, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
      emissive: '#33D9FF', emissiveIntensity: nightMode ? 0.85 : 0.25,
      dayEmissive: '#33D9FF', dayEmissiveIntensity: 0.25,
      nightEmissive: '#33D9FF', nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('control_oled_screen', bezel, matOledDecal, [ctrlW * 0.64, ctrlH * 0.42], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const btnGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.014 * S, 8);
    for (const [bi, bx] of [[1, -0.036 * S], [2, 0], [3, 0.036 * S]]) {
      const btn = makeMesh(`control_btn_${bi}`, btnGeo, bi === 2 ? matStatusLed : matTrim, false);
      btn.rotation.x = Math.PI * 0.5;
      btn.position.set(ctrlX + bx, ctrlY - ctrlH * 0.28, ctrlZ + ctrlD * 0.5 + 0.005 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    const flexTubeGeo = makeTaperedTube([
      [ctrlX + 0.012 * S, ctrlY - ctrlH * 0.46, ctrlZ],
      [ctrlX + 0.024 * S, L.resY + 0.06 * S, ctrlZ + 0.012 * S],
      [-(resW * 0.46), L.resY + 0.03 * S, resCenterZ]
    ], 0.009 * S, 12, 8);
    const flexTube = makeMesh('control_sensor_conduit', flexTubeGeo, matDark);
    animGroup.add(flexTube);
    flexTubeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.headerY, headerCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOff, [0, lidThick, L.headerD * 0.5 - 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (const [si, sx] of [[1, -L.trayW * 0.30], [2, 0], [3, L.trayW * 0.30]]) {
    addSocket(`slot_${si}`, drawerOff, [sx, L.trayH * 0.48, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('pipe_port', animGroup, [L.rackW * 0.5 + 0.038 * S, L.resY, resCenterZ - 0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_hydroponic_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_harvest_tray',
    type: 'box',
    parentNode: drawerOff,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}