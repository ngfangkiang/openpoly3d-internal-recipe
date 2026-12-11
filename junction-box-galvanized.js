// Asset: junction_box_galvanized | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'junction_box_galvanized',
  name: 'Galvanized Junction Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'electrical_panel', 'customizable_colorway'],
  sceneTags: ['industrial', 'electrical', 'junction_box', 'galvanized', 'steel', 'wall_mount', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed enclosure cavity for relay modules, fuses, or pickup items',
    top_stack: 'Top entry plane above the rain hood for vertical conduit runs or status beacons',
    slot_1: 'Bottom-left cable gland port for incoming armored power conduit',
    slot_2: 'Bottom-right cable gland port for outgoing load conduit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_galvanized',
      options: ['raw_galvanized', 'weathered_zinc', 'safety_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    conduitCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Raw Galvanized Box',
      values: { colorway: 'raw_galvanized', accentColor: '', boxWidth: 0.46, conduitCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unwired Box',
      values: { colorway: 'weathered_zinc', accentColor: '', boxWidth: 0.36, conduitCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 3-Conduit Panel',
      values: { colorway: 'safety_enamel', accentColor: '', boxWidth: 0.64, conduitCount: 3, openAmount: 0.7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Live Inspection Night',
      values: { colorway: 'raw_galvanized', accentColor: '#FF9E2C', boxWidth: 0.48, conduitCount: 2, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Weathered Enclosure',
      values: { colorway: 'weathered_zinc', accentColor: '#00E5FF', boxWidth: 0.56, conduitCount: 1, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'steel_conduit_pipe_kit',
    'industrial_breaker_lever',
    'wall_mounted_warning_beacon',
    'heavy_power_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_galvanized', 'weathered_zinc', 'safety_enamel'], 'raw_galvanized');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.64, 0.46);
  const conduitCount = clampInt(options.conduitCount, 0, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, conduitCount, openAmount, nightMode, scale: scaleVal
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
    raw_galvanized: { shell: '#B4BEC8', trim: '#3D454F', hardware: '#C8D0D8', brass: '#D4A24C', led: '#3FB950' },
    weathered_zinc: { shell: '#8A949E', trim: '#343A42', hardware: '#A8B2BC', brass: '#B8893E', led: '#FF9E2C' },
    safety_enamel:  { shell: '#6E7D8B', trim: '#2E343C', hardware: '#D4A24C', brass: '#E0AE48', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_galvanized;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.56 * S;
  const boxD = 0.22 * S;
  const flangeThick = 0.014 * S;
  const bodyBackZ = flangeThick;
  const bodyFrontZ = bodyBackZ + boxD;
  const wallBorder = 0.028 * S;
  const cavityDepth = boxD * 0.78;
  const cavityBackZ = bodyFrontZ - cavityDepth;
  const doorThick = 0.030 * S;
  const doorOverhang = 0.008 * S;
  const doorHingeX = -boxW * 0.5 - doorOverhang;
  const doorCenterX = boxW * 0.5 + doorOverhang;
  const lugSpanX = boxW * 0.34;
  const rGland = 0.022 * S;
  const rBolt = 0.011 * S;
  const rWire = 0.0075 * S;
  const rLed = 0.016 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, flangeThick, bodyBackZ, bodyFrontZ,
    wallBorder, cavityDepth, cavityBackZ, doorThick, doorOverhang,
    doorHingeX, doorCenterX, lugSpanX, rGland, rBolt, rWire, rLed, conduitCount
  });

  const matGalv = makeMat('mat_jbox_galvanized', 'primary_surface', {
    color: pal.shell,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkSteel = makeMat('mat_jbox_dark_steel', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.3
  });
  const matHardware = makeMat('mat_jbox_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_jbox_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_jbox_copper', 'metal_hardware', {
    color: '#C87644',
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_jbox_rubber', 'secondary_trim', {
    color: '#252A30',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matWireRed = makeMat('mat_jbox_wire_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.54, metalness: 0.04 });
  const matWireBlue = makeMat('mat_jbox_wire_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.54, metalness: 0.04 });
  const matWireGreen = makeMat('mat_jbox_wire_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.54, metalness: 0.04 });
  const matBreakerBody = makeMat('mat_jbox_breaker_body', 'secondary_trim', { color: '#E2E6EA', roughness: 0.62, metalness: 0.04 });
  const matLens = makeMat('mat_jbox_lens', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_jbox_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_galvanized;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_jbox_galvanized) matByName.mat_jbox_galvanized.color.set(p.shell);
    if (matByName.mat_jbox_dark_steel) matByName.mat_jbox_dark_steel.color.set(p.trim);
    if (matByName.mat_jbox_hardware) matByName.mat_jbox_hardware.color.set(p.hardware);
    if (matByName.mat_jbox_brass) matByName.mat_jbox_brass.color.set(p.brass);
    if (matByName.mat_jbox_led) {
      matByName.mat_jbox_led.color.set(lHex);
      setDayEmissive(matByName.mat_jbox_led, lHex, 0.24);
      setNightEmissive(matByName.mat_jbox_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Galvanized Enclosure Body
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallBorder, L.cavityDepth, 0.010 * S, { face: '+z' });
  const bodyMesh = markNamedPart(makeMesh('jbox_enclosure_body', bodyGeo, matGalv));
  bodyMesh.position.set(0, L.boxH * 0.5, L.bodyBackZ + L.boxD * 0.5);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Neoprene Perimeter Gasket Strips around Front Rim
  const gasketThick = 0.008 * S;
  const gasketDepth = 0.008 * S;
  const gasketHGeo = makeRoundedBox(L.boxW - L.wallBorder * 1.1, gasketThick, gasketDepth, 0.002 * S, 1, 2.4);
  const gasketVGeo = makeRoundedBox(gasketThick, L.boxH - L.wallBorder * 1.8, gasketDepth, 0.002 * S, 1, 2.4);
  for (const [gi, gy] of [[1, L.boxH - L.wallBorder * 0.55], [2, L.wallBorder * 0.55]]) {
    const gStrip = makeMesh(`jbox_gasket_h_${gi}`, gasketHGeo, matRubber);
    gStrip.position.set(0, gy, L.bodyFrontZ + gasketDepth * 0.35);
    animGroup.add(gStrip);
  }
  for (const [gi, gx] of [[1, -L.boxW * 0.5 + L.wallBorder * 0.55], [2, L.boxW * 0.5 - L.wallBorder * 0.55]]) {
    const gStrip = makeMesh(`jbox_gasket_v_${gi}`, gasketVGeo, matRubber);
    gStrip.position.set(gx, L.boxH * 0.5, L.bodyFrontZ + gasketDepth * 0.35);
    animGroup.add(gStrip);
  }
  gasketHGeo.dispose();
  gasketVGeo.dispose();

  // 2. Rear Wall-Mounting Lugs, Lag Bolts & Back Stiffening Ribs (Back-3/4 Polish)
  const lugPts = [
    [-0.032 * S, -0.022 * S],
    [0.032 * S, -0.022 * S],
    [0.024 * S, 0.036 * S],
    [-0.024 * S, 0.036 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, L.flangeThick, 0.003 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (const [sx, xTag] of [[-1, 'r'], [1, 'l']]) {
    for (const [sy, yTag] of [[-1, 'b'], [1, 't']]) {
      const lug = makeMesh(`jbox_mount_lug_${yTag}_${xTag}`, lugGeo, matDarkSteel);
      lug.position.set(sx * L.lugSpanX, sy > 0 ? L.boxH + 0.012 * S : -0.012 * S, L.flangeThick * 0.5);
      if (sy < 0) lug.rotation.z = Math.PI;
      animGroup.add(lug);

      const bolt = makeMesh(`jbox_mount_bolt_${yTag}_${xTag}`, boltGeo, matHardware);
      bolt.position.set(sx * L.lugSpanX, sy > 0 ? L.boxH + 0.026 * S : -0.026 * S, L.flangeThick + 0.004 * S);
      animGroup.add(bolt);
    }
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.boxH * 0.74, L.flangeThick * 0.9, 0.004 * S, 1, 2.5));
  for (const [ri, rx] of [[1, -L.boxW * 0.24], [2, L.boxW * 0.24]]) {
    const rib = makeMesh(`jbox_back_rib_${ri}`, backRibGeo, matDarkSteel);
    rib.position.set(rx, L.boxH * 0.5, L.flangeThick * 0.5);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  // Top Sloped Rain-Drip Hood (Top-Down & Front Silhouette Accent)
  const hoodPts = [
    [-L.boxD * 0.48, 0],
    [L.boxD * 0.50 + L.doorThick + 0.022 * S, -0.014 * S],
    [L.boxD * 0.50 + L.doorThick + 0.022 * S, 0.002 * S],
    [-L.boxD * 0.48, 0.022 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.boxW + 0.026 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const rainHood = markNamedPart(makeMesh('jbox_rain_hood', hoodGeo, matGalv));
  rainHood.position.set(0, L.boxH + 0.008 * S, L.bodyBackZ + L.boxD * 0.5);
  animGroup.add(rainHood);
  hoodGeo.dispose();

  // External Grounding Stud on Lower-Right Exterior Side Wall
  const extLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.032 * S, 0.004 * S, 1, 2.6));
  const extLug = makeMesh('jbox_ext_ground_lug', extLugGeo, matCopper);
  extLug.position.set(L.boxW * 0.5 + 0.006 * S, 0.095 * S, L.bodyBackZ + L.boxD * 0.45);
  animGroup.add(extLug);
  extLugGeo.dispose();

  // 3. Bottom & Top Knockouts + Structure-Driven Cable Glands & Armored Conduits
  const koGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.005 * S],
    [0.018 * S, 0.007 * S],
    [0, 0.007 * S]
  ], lodSeg(12, 8));

  const glandGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rGland * 1.18, 0.008 * S],
    [L.rGland * 1.18, -0.014 * S],
    [L.rGland * 0.92, -0.018 * S],
    [L.rGland * 0.92, -0.042 * S],
    [L.rGland * 1.12, -0.046 * S],
    [L.rGland * 1.12, -0.062 * S],
    [L.rGland * 0.72, -0.068 * S],
    [0, -0.068 * S]
  ], lodSeg(10, 6));
  const bootGeo = makeLatheProfile([
    [0, -0.062 * S],
    [L.rGland * 0.76, -0.062 * S],
    [L.rGland * 0.64, -0.105 * S],
    [L.rGland * 0.54, -0.135 * S],
    [0, -0.135 * S]
  ], lodSeg(10, 6));

  const portXs = [-L.boxW * 0.27, 0, L.boxW * 0.27];
  const activePorts = L.conduitCount === 0 ? [] : L.conduitCount === 1 ? [1] : L.conduitCount === 2 ? [0, 2] : [0, 1, 2];

  for (const [idx, px] of portXs.entries()) {
    if (activePorts.includes(idx)) {
      const gland = markNamedPart(makeMesh(`jbox_conduit_gland_${idx + 1}`, glandGeo, matBrass));
      gland.position.set(px, 0.002 * S, L.bodyBackZ + L.boxD * 0.48);
      animGroup.add(gland);

      const boot = makeMesh(`jbox_conduit_boot_${idx + 1}`, bootGeo, matRubber);
      boot.position.set(px, 0.002 * S, L.bodyBackZ + L.boxD * 0.48);
      animGroup.add(boot);
    } else {
      const ko = makeMesh(`jbox_knockout_bot_${idx + 1}`, koGeo, matGalv);
      ko.rotation.x = Math.PI;
      ko.position.set(px, 0.002 * S, L.bodyBackZ + L.boxD * 0.48);
      animGroup.add(ko);
    }
  }
  koGeo.dispose();
  glandGeo.dispose();
  bootGeo.dispose();

  // 4. Interior Electrical Sub-Panel, DIN Rail, Breaker, Busbar & Wire Harnesses
  const innerPlateW = L.boxW - L.wallBorder * 2.5;
  const innerPlateH = L.boxH - L.wallBorder * 2.5;
  const innerPlateZ = L.cavityBackZ + 0.008 * S;
  const backplateGeo = makeRoundedBox(innerPlateW, innerPlateH, 0.012 * S, 0.004 * S, 1, 2.5);
  const backplate = markNamedPart(makeMesh('jbox_inner_backplate', backplateGeo, matDarkSteel));
  backplate.position.set(0, L.boxH * 0.5, innerPlateZ);
  animGroup.add(backplate);
  backplateGeo.dispose();

  const dinRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerPlateW * 0.88, 0.036 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const dinRail = markNamedPart(makeMesh('jbox_din_rail', dinRailGeo, matHardware));
  dinRail.position.set(0, L.boxH * 0.58, innerPlateZ + 0.012 * S);
  animGroup.add(dinRail);
  dinRailGeo.dispose();

  const breakerW = Math.min(innerPlateW * 0.56, 0.16 * S);
  const breakerGeo = bakeConvexEdgeHighlight(makeRoundedBox(breakerW, 0.105 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  const breaker = markNamedPart(makeMesh('jbox_breaker_module', breakerGeo, matBreakerBody));
  breaker.position.set(-innerPlateW * 0.10, L.boxH * 0.58, innerPlateZ + 0.044 * S);
  animGroup.add(breaker);
  breakerGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(breakerW * 0.62, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.4));
  const toggle = markNamedPart(makeMesh('jbox_breaker_toggle', toggleGeo, matWireRed));
  toggle.position.set(-innerPlateW * 0.10, L.boxH * 0.59, innerPlateZ + 0.080 * S);
  toggle.rotation.x = -0.35;
  animGroup.add(toggle);
  toggleGeo.dispose();

  // Internal Fault/Power Status Diode beside Breaker
  const innerDiode = makeMesh('jbox_inner_status_led', new THREE.SphereGeometry(0.011 * S, 8, 8), matLed, false);
  innerDiode.position.set(innerPlateW * 0.28, L.boxH * 0.60, innerPlateZ + 0.028 * S);
  animGroup.add(innerDiode);

  // Lower Terminal Strip & Copper Earth Busbar
  const termGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerPlateW * 0.72, 0.046 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  const termBlock = markNamedPart(makeMesh('jbox_terminal_strip', termGeo, matRubber));
  termBlock.position.set(0, L.boxH * 0.27, innerPlateZ + 0.024 * S);
  animGroup.add(termBlock);
  termGeo.dispose();

  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerPlateW * 0.68, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const busbar = markNamedPart(makeMesh('jbox_copper_busbar', busbarGeo, matCopper));
  busbar.position.set(0, L.boxH * 0.36, innerPlateZ + 0.020 * S);
  animGroup.add(busbar);
  busbarGeo.dispose();

  // 3 Sculpted Internal Insulated Wire Harnesses
  const wireZ = innerPlateZ + 0.036 * S;
  const wireSpecs = [
    { name: 'jbox_wire_live', mat: matWireRed, x0: -innerPlateW * 0.22, x1: -innerPlateW * 0.18, yTop: L.boxH * 0.53 },
    { name: 'jbox_wire_neutral', mat: matWireBlue, x0: 0, x1: -innerPlateW * 0.04, yTop: L.boxH * 0.53 },
    { name: 'jbox_wire_earth', mat: matWireGreen, x0: innerPlateW * 0.22, x1: innerPlateW * 0.16, yTop: L.boxH * 0.37 }
  ];
  for (const ws of wireSpecs) {
    const pts = [
      [ws.x0, L.wallBorder * 1.15, wireZ],
      [ws.x0 * 0.92, L.boxH * 0.22, wireZ + 0.014 * S],
      [ws.x1, L.boxH * 0.36, wireZ + 0.018 * S],
      [ws.x1, ws.yTop, wireZ + 0.006 * S]
    ];
    const wGeo = makeTaperedTube(pts, L.rWire, lodSeg(10, 6), lodSeg(6, 5), { capEnds: true });
    animGroup.add(makeMesh(ws.name, wGeo, ws.mat));
    wGeo.dispose();
  }

  // Fixed Left-Side Hinge Leaves on Enclosure Body
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const hingeYs = [L.boxH * 0.24, L.boxH * 0.76];
  for (const [hi, hy] of hingeYs.entries()) {
    const leaf = makeMesh(`jbox_hinge_leaf_${hi + 1}`, hingeLeafGeo, matDarkSteel);
    leaf.position.set(-L.boxW * 0.5 - 0.004 * S, hy, L.bodyFrontZ - 0.012 * S);
    animGroup.add(leaf);
  }
  hingeLeafGeo.dispose();

  // 5. Hinged Galvanized Front Door (Zeroed Rest Pose + Offset Sink)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.boxH * 0.5, L.bodyFrontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorW = L.boxW + L.doorOverhang * 2;
  const doorH = L.boxH + L.doorOverhang * 2;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, L.doorThick, 0.010 * S, 2, 2.55));
  const doorPanel = markNamedPart(makeMesh('jbox_door_panel', doorGeo, matGalv));
  doorPanel.position.set(L.doorCenterX, 0, L.doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorGeo.dispose();

  // Raised Stamped Center Panel on Door Front
  const embossGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.76, doorH * 0.76, 0.010 * S, 0.008 * S, 1, 2.5));
  const embossPanel = makeMesh('jbox_door_emboss', embossGeo, matGalv);
  embossPanel.position.set(L.doorCenterX, 0, L.doorThick + 0.004 * S);
  doorOffset.add(embossPanel);
  embossGeo.dispose();

  // Co-Moving Hinge Barrels at x = 0 inside doorOffset
  const barrelGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.064 * S, lodSeg(10, 6));
  for (const [hi, hy] of hingeYs.entries()) {
    const barrel = makeMesh(`jbox_hinge_barrel_${hi + 1}`, barrelGeo, matHardware);
    barrel.position.set(0, hy - L.boxH * 0.5, 0.002 * S);
    doorOffset.add(barrel);
  }
  barrelGeo.dispose();

  // Right-Side Quarter-Turn Compression Latch & Padlock Hasp
  const latchX = doorW - 0.036 * S;
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const latchBase = markNamedPart(makeMesh('jbox_door_latch_base', latchBaseGeo, matDarkSteel));
  latchBase.position.set(latchX, 0, L.doorThick + 0.009 * S);
  doorOffset.add(latchBase);
  latchBaseGeo.dispose();

  const latchTurnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const latchTurn = makeMesh('jbox_door_latch_handle', latchTurnGeo, matBrass);
  latchTurn.position.set(latchX, 0, L.doorThick + 0.022 * S);
  latchTurn.rotation.z = openAmount > 0.05 ? Math.PI * 0.5 : 0;
  doorOffset.add(latchTurn);
  latchTurnGeo.dispose();

  const haspLoop = makeMesh('jbox_padlock_hasp', new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12), matHardware);
  haspLoop.rotation.y = Math.PI * 0.5;
  haspLoop.position.set(doorW - 0.008 * S, -0.055 * S, L.doorThick + 0.010 * S);
  doorOffset.add(haspLoop);

  // Upper-Right Pilot Indicator Lamp Assembly (Focal Emissive Affordance)
  const pilotX = doorW - 0.068 * S;
  const pilotY = doorH * 0.34;
  const bezelGeo = new THREE.CylinderGeometry(L.rLed * 1.38, L.rLed * 1.48, 0.014 * S, lodSeg(12, 8));
  bezelGeo.rotateX(Math.PI * 0.5);
  const pilotBezel = markNamedPart(makeMesh('jbox_pilot_bezel', bezelGeo, matDarkSteel));
  pilotBezel.position.set(pilotX, pilotY, L.doorThick + 0.007 * S);
  doorOffset.add(pilotBezel);
  bezelGeo.dispose();

  const pilotCore = markNamedPart(makeMesh('jbox_pilot_led_core', new THREE.SphereGeometry(L.rLed * 0.78, 10, 8), matLed, false));
  pilotCore.position.set(pilotX, pilotY, L.doorThick + 0.014 * S);
  doorOffset.add(pilotCore);

  const pilotDome = makeMesh('jbox_pilot_lens_dome', new THREE.SphereGeometry(L.rLed * 1.12, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matLens, false);
  pilotDome.rotation.x = Math.PI * 0.5;
  pilotDome.position.set(pilotX, pilotY, L.doorThick + 0.012 * S);
  doorOffset.add(pilotDome);

  // 6. High-Contrast Industrial Hazard & Rating Decals
  const matHazardDecal = makeCanvasDecal('mat_jbox_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Hazard triangle
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.80, h * 0.64);
    ctx2d.lineTo(w * 0.20, h * 0.64);
    ctx2d.closePath();
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    // Lightning bolt
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, 62);
    ctx2d.lineTo(w * 0.42, 112);
    ctx2d.lineTo(w * 0.52, 112);
    ctx2d.lineTo(w * 0.46, 152);
    ctx2d.lineTo(w * 0.60, 100);
    ctx2d.lineTo(w * 0.50, 100);
    ctx2d.closePath();
    ctx2d.fill();
    // Label text with explicit maxWidth
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION 400V', w * 0.5, h * 0.80, w - 40);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('IP65 GALV STEEL', w * 0.5, h * 0.91, w - 40);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('jbox_hazard_decal', embossPanel, matHazardDecal, [Math.min(doorW * 0.46, 0.20 * S), Math.min(doorH * 0.36, 0.20 * S)], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const matSpecDecal = makeCanvasDecal('mat_jbox_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEMA 4X · ZINC', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TYPE JB-400G', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });

  mountSurfaceDecal('jbox_side_spec_decal', bodyMesh, matSpecDecal, [0.13 * S, 0.068 * S], {
    face: '+x',
    offsetUV: [0, 0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.boxH * 0.46, innerPlateZ + 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boxH + 0.032 * S, L.bodyBackZ + L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.boxW * 0.27, -0.005 * S, L.bodyBackZ + L.boxD * 0.48], [Math.PI, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.boxW * 0.27, -0.005 * S, L.bodyBackZ + L.boxD * 0.48], [Math.PI, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_junction_box_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}