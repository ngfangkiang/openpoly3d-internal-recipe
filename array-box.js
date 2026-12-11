// Asset: array_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Industrial NEMA-4X Array Combiner & Junction Box with hinged front door, DIN-rail breaker array,
// side rotary isolator lever, telemetry window, bottom cable glands, and day/night status LEDs.

export const meta = {
  id: 'array_box',
  name: 'Industrial Array Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'electrical_junction', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'industrial', 'electrical', 'array_box', 'combiner', 'junction', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cabinet cavity above the DIN-rail breaker array for diagnostic modules or status VFX',
    top_stack: 'Top center of rain hood for stacking small telemetry beacons, tools, or warning lamps',
    slot_1: 'Bottom center conduit manifold port for connecting external power or signal pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_slate',
      options: ['industrial_slate', 'solar_safety', 'arctic_lab']
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.60,
      max: 1.08,
      step: 0.06
    },
    moduleColumns: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTelemetryMast: {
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
      label: 'Industrial Slate Array Box',
      values: { colorway: 'industrial_slate', boxWidth: 0.78, moduleColumns: 4, hasTelemetryMast: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Channel Lab Box',
      values: { colorway: 'arctic_lab', boxWidth: 0.60, moduleColumns: 2, hasTelemetryMast: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 6-Channel Solar Combiner',
      values: { colorway: 'solar_safety', boxWidth: 1.08, moduleColumns: 6, hasTelemetryMast: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Telemetry Box',
      values: { colorway: 'industrial_slate', boxWidth: 0.84, moduleColumns: 5, hasTelemetryMast: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Safety Box',
      values: { colorway: 'solar_safety', boxWidth: 0.96, moduleColumns: 4, hasTelemetryMast: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'analog_telemetry_console',
    'heavy_power_conduit_reel',
    'industrial_hazard_beacon',
    'portable_oscilloscope_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_slate', 'solar_safety', 'arctic_lab'], 'industrial_slate');
  const boxWidth = clamp(options.boxWidth, 0.60, 1.08, 0.78);
  const moduleColumns = clampInt(options.moduleColumns, 2, 6, 4);
  const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, boxWidth, moduleColumns, hasTelemetryMast, openAmount, nightMode, scale: scaleVal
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
    industrial_slate: {
      body: '#525C68', trim: '#2E343D', metal: '#B8C4D0', copper: '#D48A4C',
      accent: '#E07A2F', led: '#00E5FF', screenBg: '#0D222C', labelBg: '#2B313B'
    },
    solar_safety: {
      body: '#D99B26', trim: '#2D323A', metal: '#BAC5D0', copper: '#C97B3A',
      accent: '#C93B4B', led: '#FF9E2C', screenBg: '#1D1A0E', labelBg: '#23262C'
    },
    arctic_lab: {
      body: '#D8E0E8', trim: '#3D4652', metal: '#AEB9C6', copper: '#D49A54',
      accent: '#2F6FD6', led: '#00E5FF', screenBg: '#102133', labelBg: '#2A3340'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_slate;

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.86 * S;
  const boxD = 0.34 * S;
  const footH = 0.10 * S;
  const wallT = 0.044 * S;
  const recessDepth = boxD * 0.76;
  const doorThick = 0.042 * S;
  const boxCenterY = footH + boxH * 0.5;
  const hoodH = 0.056 * S;
  const topCapTopY = footH + boxH + hoodH;
  const innerW = boxW - wallT * 2;
  const innerH = boxH - wallT * 2;
  const innerBackZ = boxD * 0.5 - recessDepth;
  const winW = Math.min(boxW * 0.56, 0.44 * S);
  const winH = 0.22 * S;
  const winDepth = 0.036 * S;
  const rGland = 0.022 * S;
  const rHinge = 0.017 * S;
  const rLed = 0.014 * S;
  const rBolt = 0.010 * S;
  const rAntenna = 0.008 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, recessDepth, doorThick,
    boxCenterY, hoodH, topCapTopY, innerW, innerH, innerBackZ,
    winW, winH, winDepth, rGland, rHinge, rLed, rBolt, rAntenna,
    moduleColumns, hasTelemetryMast
  });

  const matBody = makeMat('mat_array_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.54,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_array_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_array_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_array_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_array_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matBreaker = makeMat('mat_array_breaker', 'secondary_trim', {
    color: '#3A424D', roughness: 0.62, metalness: 0.06
  });
  const matGlass = makeMat('mat_array_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_array_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_array_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.led;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.led;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ARRAY TELEMETRY', 24, 52, w - 48);
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText(`CH:${String(moduleColumns).padStart(2, '0')}  480V DC`, 24, 114, w - 48);
    const barCount = Math.max(2, moduleColumns);
    const barGap = 14;
    const barW = Math.floor((w - 48 - barGap * (barCount - 1)) / barCount);
    for (let i = 0; i < barCount; i++) {
      const bx = 24 + i * (barW + barGap);
      const bh = 38 + ((i * 19) % 44);
      ctx2d.fillStyle = '#1D3B4A';
      ctx2d.fillRect(bx, 136, barW, 88);
      ctx2d.fillStyle = pal.led;
      ctx2d.fillRect(bx + 3, 136 + (88 - bh), barW - 6, bh - 3);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08,
    transparent: false,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.led, nightEmissiveIntensity: 0.95
  });

  const matLabelDecal = makeCanvasDecal('mat_array_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CAUTION: PV ARRAY COMBINER', 24, 42, w - 48);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 64, w - 20, h - 76);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText(`NEMA-4X  |  ${moduleColumns}-STRING BUS`, 24, 112, w - 48);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('ISOLATE BEFORE OPENING DOOR', 24, 152, w - 48);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
    if (matByName.mat_array_body) matByName.mat_array_body.color.set(p.body);
    if (matByName.mat_array_trim) matByName.mat_array_trim.color.set(p.trim);
    if (matByName.mat_array_metal) matByName.mat_array_metal.color.set(p.metal);
    if (matByName.mat_array_copper) matByName.mat_array_copper.color.set(p.copper);
    if (matByName.mat_array_accent) matByName.mat_array_accent.color.set(p.accent);
    if (matByName.mat_array_led) {
      matByName.mat_array_led.color.set(p.led);
      setDayEmissive(matByName.mat_array_led, p.led, 0.22);
      setNightEmissive(matByName.mat_array_led, p.led, 1.45);
    }
    if (matByName.mat_array_screen_decal) {
      setDayEmissive(matByName.mat_array_screen_decal, p.led, 0.28);
      setNightEmissive(matByName.mat_array_screen_decal, p.led, 0.95);
    }
  });

  // --- Primary Cabinet Shell (Hollow Forward-Opening Cavity) ---
  const cabinetGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.016 * S, { face: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('array_cabinet_shell', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // --- Plinth Feet & Conduit Guard Rails ---
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.012 * S, L.boxD + 0.024 * S, 0.014 * S, 2, smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const skid = markNamedPart(makeMesh(`array_base_skid_${tag}`, skidGeo, matTrim));
    skid.position.set(sx * (L.boxW * 0.5 - 0.068 * S), L.footH * 0.5 + 0.004 * S, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.16 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, smooth));
  const crossRail = makeMesh('array_base_cross_rail', crossRailGeo, matTrim);
  crossRail.position.set(0, L.footH * 0.42, -L.boxD * 0.34);
  animGroup.add(crossRail);
  crossRailGeo.dispose();

  // --- Top Sloped Rain Hood & Side Cooling Louvers ---
  const hoodPts = [
    [-L.boxD * 0.54, 0],
    [L.boxD * 0.58 + L.doorThick, 0],
    [L.boxD * 0.56 + L.doorThick, L.hoodH * 0.58],
    [-L.boxD * 0.52, L.hoodH]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.boxW + 0.044 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('array_rain_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.footH + L.boxH - 0.008 * S, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.boxD * 0.52, 0.006 * S, 1, 2.8));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    for (let li = 0; li < 4; li++) {
      const louver = makeMesh(`array_side_louver_${tag}_${li + 1}`, louverGeo, matTrim);
      louver.position.set(sx * (L.boxW * 0.5 + 0.005 * S), L.footH + 0.16 * S + li * 0.048 * S, -0.02 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // --- Rear Wall-Mount Flanges, Cooling Fins & Grounding Lug (Back-3/4 Polish) ---
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.072 * S, 0.056 * S, 0.026 * S, 0.008 * S, 1, smooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  for (const [fTag, fy] of [['top', L.footH + L.boxH - 0.12 * S], ['bot', L.footH + 0.12 * S]]) {
    const flange = makeMesh(`array_rear_flange_${fTag}`, flangeGeo, matMetal);
    flange.position.set(0, fy, -L.boxD * 0.5 - 0.006 * S);
    animGroup.add(flange);
    for (const [bTag, bx] of [['l', 1], ['r', -1]]) {
      const bolt = makeMesh(`array_flange_bolt_${fTag}_${bTag}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx * (L.boxW * 0.5 + 0.018 * S), fy, -L.boxD * 0.5 - 0.016 * S);
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.boxH * 0.56, 0.024 * S, 0.005 * S, 1, 2.8));
  const finCount = 5;
  for (let fi = 0; fi < finCount; fi++) {
    const u = (fi / (finCount - 1)) - 0.5;
    const fin = makeMesh(`array_rear_fin_${fi + 1}`, rearFinGeo, matTrim);
    fin.position.set(u * (L.boxW * 0.66), L.boxCenterY, -L.boxD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  const groundLugGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.015 * S, 0.016 * S], [0.015 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const groundLug = makeMesh('array_ground_lug', groundLugGeo, matCopper);
  groundLug.rotation.x = -Math.PI * 0.5;
  groundLug.position.set(-L.boxW * 0.34, L.footH + 0.07 * S, -L.boxD * 0.5 + 0.006 * S);
  animGroup.add(groundLug);
  groundLugGeo.dispose();

  // --- Bottom Cable Gland Array (Driven by moduleColumns) ---
  const glandGeo = makeLatheProfile([
    [0, 0], [L.rGland * 0.65, 0], [L.rGland * 0.68, 0.034 * S],
    [L.rGland, 0.040 * S], [L.rGland, 0.064 * S],
    [L.rGland * 1.18, 0.068 * S], [L.rGland * 1.18, 0.088 * S], [0, 0.088 * S]
  ], 10);
  const glandSpan = Math.max(0.14 * S, L.innerW - 0.14 * S);
  for (let i = 0; i < L.moduleColumns; i++) {
    const u = L.moduleColumns === 1 ? 0 : (i / (L.moduleColumns - 1)) - 0.5;
    const gx = u * glandSpan;
    const gland = makeMesh(`array_cable_gland_${i + 1}`, glandGeo, matTrim);
    gland.position.set(gx, L.footH - 0.074 * S, 0.02 * S);
    animGroup.add(gland);
  }
  glandGeo.dispose();

  // --- Optional Top Telemetry Array Mast (Structure Knob) ---
  if (L.hasTelemetryMast) {
    const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.044 * S, 0.12 * S, 0.010 * S, 1, smooth));
    const mastBase = markNamedPart(makeMesh('array_telemetry_hub', mastBaseGeo, matTrim));
    mastBase.position.set(L.boxW * 0.24, L.topCapTopY + 0.010 * S, -0.02 * S);
    animGroup.add(mastBase);
    mastBaseGeo.dispose();

    const whipGeo = makeLatheProfile([
      [0, 0], [L.rAntenna * 1.6, 0], [L.rAntenna * 1.4, 0.036 * S],
      [L.rAntenna, 0.044 * S], [L.rAntenna * 0.65, 0.26 * S],
      [L.rAntenna * 1.35, 0.275 * S], [0, 0.29 * S]
    ], 10);
    for (const [aTag, ax] of [['l', -0.044 * S], ['r', 0.044 * S]]) {
      const whip = makeMesh(`array_antenna_whip_${aTag}`, whipGeo, matMetal);
      whip.position.set(L.boxW * 0.24 + ax, L.topCapTopY + 0.026 * S, -0.02 * S);
      animGroup.add(whip);
    }
    whipGeo.dispose();

    const beaconGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.024 * S], [0.018 * S, 0.048 * S], [0, 0.056 * S]
    ], 12);
    const beacon = makeMesh('array_mast_beacon', beaconGeo, matLed, false);
    beacon.position.set(L.boxW * 0.24, L.topCapTopY + 0.028 * S, 0.022 * S);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  // --- Internal DIN-Rail & Breaker Array (Revealed When Door Opens) ---
  const backPlateGeo = makeRoundedBox(L.innerW - 0.032 * S, L.innerH - 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  const backPlate = makeMesh('array_internal_backplate', backPlateGeo, matMetal);
  backPlate.position.set(0, L.boxCenterY, L.innerBackZ + 0.012 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const dinRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.064 * S, 0.034 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const [rTag, ry] of [['upper', L.boxCenterY + 0.14 * S], ['lower', L.boxCenterY - 0.14 * S]]) {
    const rail = makeMesh(`array_din_rail_${rTag}`, dinRailGeo, matTrim);
    rail.position.set(0, ry, L.innerBackZ + 0.028 * S);
    animGroup.add(rail);
  }
  dinRailGeo.dispose();

  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.088 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const busbar = markNamedPart(makeMesh('array_copper_busbar', busbarGeo, matCopper));
  busbar.position.set(0, L.boxCenterY - 0.01 * S, L.innerBackZ + 0.058 * S);
  animGroup.add(busbar);
  busbarGeo.dispose();

  const slotW = (L.innerW - 0.10 * S) / L.moduleColumns;
  const modW = Math.min(0.11 * S, slotW * 0.80);
  const modGeo = bakeConvexEdgeHighlight(makeRoundedBox(modW, 0.17 * S, 0.088 * S, 0.008 * S, 1, smooth));
  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(modW * 0.42, 0.034 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const termGeo = bakeConvexEdgeHighlight(makeRoundedBox(modW * 0.84, 0.092 * S, 0.068 * S, 0.007 * S, 1, smooth));
  const ledDotGeo = new THREE.SphereGeometry(L.rLed * 0.65, 8, 6);

  for (let i = 0; i < L.moduleColumns; i++) {
    const mx = -((L.moduleColumns - 1) * 0.5) * slotW + i * slotW;
    const mod = makeMesh(`array_breaker_mod_${i + 1}`, modGeo, matBreaker);
    mod.position.set(mx, L.boxCenterY + 0.14 * S, L.innerBackZ + 0.066 * S);
    animGroup.add(mod);

    const toggle = makeMesh(`array_breaker_toggle_${i + 1}`, toggleGeo, matAccent);
    toggle.position.set(mx, L.boxCenterY + 0.145 * S, L.innerBackZ + 0.114 * S);
    toggle.rotation.x = i % 2 === 0 ? -0.25 : 0.25;
    animGroup.add(toggle);

    const ledDot = makeMesh(`array_breaker_led_${i + 1}`, ledDotGeo, matLed, false);
    ledDot.position.set(mx, L.boxCenterY + 0.20 * S, L.innerBackZ + 0.112 * S);
    animGroup.add(ledDot);

    const term = makeMesh(`array_terminal_block_${i + 1}`, termGeo, matTrim);
    term.position.set(mx, L.boxCenterY - 0.15 * S, L.innerBackZ + 0.058 * S);
    animGroup.add(term);
  }
  modGeo.dispose(); toggleGeo.dispose(); termGeo.dispose();

  // --- Side Rotary Isolator Switch (Right Side +X, Clear of Door Swing) ---
  const isoBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.13 * S, 0.13 * S, 0.010 * S, 1, smooth));
  const isoBase = makeMesh('array_isolator_housing', isoBaseGeo, matTrim);
  isoBase.position.set(L.boxW * 0.5 + 0.012 * S, L.boxCenterY + 0.10 * S, 0.02 * S);
  animGroup.add(isoBase);
  isoBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.5 + 0.028 * S, L.boxCenterY + 0.10 * S, 0.02 * S], {
    role: 'isolator_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const leverHubGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0, 0.026 * S]], 10);
  const leverHub = makeMesh('array_isolator_hub', leverHubGeo, matMetal);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverPivot.add(leverHub);
  leverHubGeo.dispose();

  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const leverBar = markNamedPart(makeMesh('array_isolator_handle', leverBarGeo, matAccent));
  leverBar.position.set(0.028 * S, 0.036 * S, 0);
  leverPivot.add(leverBar);
  leverBarGeo.dispose();

  // --- Hinged Front Door (door_l_pivot at -X Viewer-Left, Opens Outward -Y) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.boxW * 0.5, L.boxCenterY, L.boxD * 0.5], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  // Twin Chunky Barrel Hinges along -X edge
  const hingeGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const [hTag, hy] of [['top', L.boxH * 0.28], ['bot', -L.boxH * 0.28]]) {
    const hinge = makeMesh(`array_door_hinge_${hTag}`, hingeGeo, matMetal);
    hinge.position.set(-0.006 * S, hy, 0.010 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.012 * S, L.boxH - 0.014 * S, L.doorThick, 0.014 * S, 2, smooth));
  const doorMesh = markNamedPart(makeMesh('array_front_door', doorGeo, matBody));
  doorMesh.position.set(L.boxW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Recessed Telemetry Inspection Window + Opaque Screen + Front Polycarbonate Glass
  const winBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.winW, L.winH, L.winDepth, 0.018 * S, L.winDepth * 0.64, 0.006 * S, { face: '+z' }));
  const winBezel = markNamedPart(makeMesh('array_window_bezel', winBezelGeo, matTrim));
  winBezel.position.set(L.boxW * 0.46, L.boxH * 0.14, L.doorThick + L.winDepth * 0.5 - 0.008 * S);
  doorOffset.add(winBezel);
  winBezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.winW - 0.040 * S, L.winH - 0.040 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  const screenBack = makeMesh('array_screen_panel', screenBackGeo, matTrim);
  screenBack.position.set(L.boxW * 0.46, L.boxH * 0.14, L.doorThick + 0.006 * S);
  doorOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('array_telemetry_display', screenBack, matScreenDecal, [L.winW - 0.046 * S, L.winH - 0.046 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: doorOffset
  });

  const glassGeo = makeRoundedBox(L.winW - 0.038 * S, L.winH - 0.038 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const glassPane = makeMesh('array_window_glass', glassGeo, matGlass, false);
  glassPane.position.set(L.boxW * 0.46, L.boxH * 0.14, L.doorThick + L.winDepth - 0.012 * S);
  doorOffset.add(glassPane);
  glassGeo.dispose();

  // Upper Status Pilot Lamps (3 LEDs in Bezels)
  const ledBezelGeo = makeLatheProfile([[0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.35, 0.014 * S], [0, 0.014 * S]], 10);
  for (let pi = 0; pi < 3; pi++) {
    const px = L.boxW * 0.46 + (pi - 1) * 0.072 * S;
    const py = L.boxH * 0.34;
    const bezel = makeMesh(`array_pilot_bezel_${pi + 1}`, ledBezelGeo, matMetal);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(px, py, L.doorThick - 0.004 * S);
    doorOffset.add(bezel);

    const lamp = makeMesh(`array_pilot_led_${pi + 1}`, ledDotGeo, matLed, false);
    lamp.position.set(px, py, L.doorThick + 0.011 * S);
    doorOffset.add(lamp);
  }
  ledBezelGeo.dispose(); ledDotGeo.dispose();

  // Rotary Quarter-Turn Door Latch & Padlock Hasp on +X Door Edge
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, smooth));
  const latchPlate = markNamedPart(makeMesh('array_door_latch_plate', latchPlateGeo, matMetal));
  latchPlate.position.set(L.boxW - 0.058 * S, -0.02 * S, L.doorThick + 0.006 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  const latchHandle = makeMesh('array_door_latch_handle', latchHandleGeo, matAccent);
  latchHandle.position.set(L.boxW - 0.058 * S, -0.02 * S, L.doorThick + 0.024 * S);
  doorOffset.add(latchHandle);
  latchHandleGeo.dispose();

  // Lower Front Hazard & Specification Nameplate Decal
  mountSurfaceDecal('array_front_nameplate', doorMesh, matLabelDecal, [Math.min(L.boxW * 0.68, 0.46 * S), 0.155 * S], {
    face: '+z',
    offsetUV: [-0.02 * S, -L.boxH * 0.23],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 4 Corner Fastener Bolts on Front Door
  for (const [cxTag, cx] of [['l', 0.048 * S], ['r', L.boxW - 0.048 * S]]) {
    for (const [cyTag, cy] of [['t', L.boxH * 0.41], ['b', -L.boxH * 0.41]]) {
      const bolt = makeMesh(`array_door_bolt_${cxTag}_${cyTag}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(cx, cy, L.doorThick + 0.004 * S);
      doorOffset.add(bolt);
    }
  }
  boltGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.boxCenterY, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topCapTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH * 0.5, 0.02 * S], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_array_box_body',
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