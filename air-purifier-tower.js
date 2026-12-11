// Asset: air_purifier_tower | Pack: interior | OpenPoly3D V1.0 Recipe
// Smart floor-standing HEPA air purifier tower with rear hinged filter bay, recessed OLED display, and optional upper deflector louver.
export const meta = {
  id: 'air_purifier_tower',
  name: 'Smart Air Purifier Tower',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_filter_bay', 'air_filtration', 'customizable_colorway'],
  sceneTags: ['air_purifier', 'appliance', 'interior', 'smart_home', 'tower', 'filter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower rear filter bay for replaceable HEPA H13 cartridge or sensor module',
    top_stack: 'Top center rim above diffuser outlet for aroma pod or air quality puck'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_white',
      options: ['ceramic_white', 'graphite_pro', 'nordic_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasUpperLouver: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    filterDoorOpen: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic White Tower',
      values: { colorway: 'ceramic_white', accentColor: '', towerHeight: 0.88, hasUpperLouver: true, filterDoorOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Purifier',
      values: { colorway: 'nordic_sage', accentColor: '', towerHeight: 0.68, hasUpperLouver: false, filterDoorOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Graphite Pro Service Open',
      values: { colorway: 'graphite_pro', accentColor: '', towerHeight: 1.12, hasUpperLouver: true, filterDoorOpen: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Quiet Mode',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', towerHeight: 0.92, hasUpperLouver: true, filterDoorOpen: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Vortex Crown',
      values: { colorway: 'ceramic_white', accentColor: '#3FB950', towerHeight: 0.80, hasUpperLouver: false, filterDoorOpen: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_floor_humidifier',
    'ergonomic_lounge_chair',
    'nordic_side_table',
    'smart_thermostat_hub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_white', 'graphite_pro', 'nordic_sage'], 'ceramic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.68, 1.12, 0.88);
  const hasUpperLouver = options.hasUpperLouver !== undefined ? Boolean(options.hasUpperLouver) : true;
  const filterDoorOpen = clamp(options.filterDoorOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasUpperLouver, filterDoorOpen, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ceramic_white: { body: '#EDF1F5', trim: '#3B424D', metal: '#C5CFD8', filter: '#D8DFE6', glass: '#1D2530', glow: '#00E5FF' },
    graphite_pro:  { body: '#343A44', trim: '#1F242B', metal: '#B8C4D0', filter: '#C2CBD4', glass: '#11161D', glow: '#3FB950' },
    nordic_sage:   { body: '#8DA696', trim: '#394640', metal: '#D4B47C', filter: '#E2E6DE', glass: '#1B2622', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = towerHeight * S;
  const footH = 0.016 * S;
  const plinthH = 0.044 * S;
  const bodyW = 0.30 * S;
  const bodyD = 0.30 * S;
  const lowerH = Math.max(0.30 * S, (totalH - footH - plinthH) * 0.50);
  const midBandH = 0.042 * S;
  const topCrownH = 0.048 * S;
  const upperH = Math.max(0.20 * S, totalH - footH - plinthH - lowerH - midBandH - topCrownH);
  const lowerY = footH + plinthH + lowerH * 0.5;
  const midBandY = footH + plinthH + lowerH + midBandH * 0.5;
  const upperY = footH + plinthH + lowerH + midBandH + upperH * 0.5;
  const topCrownY = footH + plinthH + lowerH + midBandH + upperH + topCrownH * 0.5;
  const topRimY = footH + plinthH + lowerH + midBandH + upperH + topCrownH;
  const upperW = bodyW * 0.96;
  const upperD = bodyD * 0.96;
  const topW = upperW * 0.91;
  const topD = upperD * 0.91;
  const doorW = bodyW * 0.72;
  const doorH = lowerH * 0.84;
  const doorD = 0.020 * S;
  const doorHingeX = doorW * 0.5;
  const doorHingeZ = -bodyD * 0.5 - 0.004 * S;
  const rFilter = Math.min(bodyW, bodyD) * 0.31;
  const rFoot = 0.024 * S;
  const rCone = topW * 0.16;

  const L = strictLayout({
    S, totalH, footH, plinthH, bodyW, bodyD, lowerH, midBandH, topCrownH, upperH,
    lowerY, midBandY, upperY, topCrownY, topRimY, upperW, upperD, topW, topD,
    doorW, doorH, doorD, doorHingeX, doorHingeZ, rFilter, rFoot, rCone, hasUpperLouver
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.4;
  const matBody = makeMat('mat_purifier_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: 'none'
  });
  const matTrim = makeMat('mat_purifier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_purifier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFilter = makeMat('mat_purifier_filter', 'cloth_accent', {
    color: pal.filter, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_purifier_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_purifier_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_purifier_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#243447';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#7FA2BD';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PM2.5  ug/m3', 30, 52, w - 60);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.fillText('008', 28, 152, 210);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('EXCELLENT', w - 30, 118, 210);
    ctx2d.fillStyle = '#8EA6B8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('AUTO  HEPA H13', w - 30, 154, 210);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? '#00E5FF' : '#253545';
      ctx2d.fillRect(30 + i * 74, h - 48, 58, 18);
    }
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.82 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.82
  });

  const matSpecDecal = makeCanvasDecal('mat_purifier_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A88';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OP3D AIR-PRO H13', 18, 38, w - 36);
    ctx2d.fillStyle = '#AAB7C4';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('CADR: 420 m3/h  |  24V DC', 18, 72, w - 36);
    ctx2d.fillText('REPLACE FILTER EVERY 12M', 18, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_purifier_body) matByName.mat_purifier_body.color.set(p.body);
    if (matByName.mat_purifier_trim) matByName.mat_purifier_trim.color.set(p.trim);
    if (matByName.mat_purifier_metal) matByName.mat_purifier_metal.color.set(p.metal);
    if (matByName.mat_purifier_filter) matByName.mat_purifier_filter.color.set(p.filter);
    if (matByName.mat_purifier_glass) matByName.mat_purifier_glass.color.set(p.glass);
    if (matByName.mat_purifier_glow) {
      matByName.mat_purifier_glow.color.set(g);
      setDayEmissive(matByName.mat_purifier_glow, g, 0.28);
      setNightEmissive(matByName.mat_purifier_glow, g, 1.45);
    }
    if (matByName.mat_purifier_oled_decal) {
      setDayEmissive(matByName.mat_purifier_oled_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_purifier_oled_decal, '#FFFFFF', 0.82);
    }
  });

  // Base anti-vibration rubber feet + weighted plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.65], [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  const footOff = L.bodyW * 0.36;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`purifier_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * footOff, 0, sz * footOff);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.plinthH, L.bodyD + 0.024 * S, 0.016 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('purifier_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Lower housing with true recessed rear (-Z) HEPA filter bay cavity
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.036 * S, L.bodyD * 0.56, 0.014 * S, { upAxis: '-z' });
  const lowerMesh = markNamedPart(makeMesh('purifier_lower_chassis', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Front & side acoustic intake louver slats (proud by 6mm to prevent coplanar Z-fighting)
  const slatCount = 5;
  const frontSlatGeo = makeRoundedBox(L.bodyW * 0.72, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const sideSlatGeo = makeRoundedBox(0.012 * S, 0.016 * S, L.bodyD * 0.66, 0.004 * S, 1, 2.5);
  for (let i = 0; i < slatCount; i++) {
    const sy = L.lowerY - L.lowerH * 0.34 + (i / (slatCount - 1)) * (L.lowerH * 0.68);
    const fSlat = makeMesh(`purifier_intake_front_${i + 1}`, frontSlatGeo, matTrim);
    fSlat.position.set(0, sy, L.bodyD * 0.5 + 0.005 * S);
    animGroup.add(fSlat);

    for (const sx of [-1, 1]) {
      const sSlat = makeMesh(`purifier_intake_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideSlatGeo, matTrim);
      sSlat.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), sy, 0);
      animGroup.add(sSlat);
    }
  }
  frontSlatGeo.dispose();
  sideSlatGeo.dispose();

  // Internal cylindrical pleated HEPA cartridge inside rear recessed bay
  const filterH = L.lowerH * 0.72;
  const filterGeo = makeLatheProfile([
    [0, 0], [L.rFilter, 0], [L.rFilter, filterH], [0, filterH]
  ], 16);
  const hepaCartridge = markNamedPart(makeMesh('purifier_hepa_cartridge', filterGeo, matFilter));
  hepaCartridge.position.set(0, L.lowerY - filterH * 0.5, -L.bodyD * 0.14);
  animGroup.add(hepaCartridge);
  filterGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rFilter + 0.006 * S, 0], [L.rFilter + 0.006 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  for (const [tag, gy] of [['bot', L.lowerY - filterH * 0.5 - 0.006 * S], ['top', L.lowerY + filterH * 0.5 - 0.012 * S]]) {
    const gasket = makeMesh(`purifier_hepa_gasket_${tag}`, gasketGeo, matTrim);
    gasket.position.set(0, gy, -L.bodyD * 0.14);
    animGroup.add(gasket);
  }
  gasketGeo.dispose();

  const pullTabGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  const pullTab = makeMesh('purifier_hepa_pull_tab', pullTabGeo, matMetal);
  pullTab.position.set(0, L.lowerY + filterH * 0.24, -L.bodyD * 0.14 - L.rFilter - 0.008 * S);
  animGroup.add(pullTab);
  pullTabGeo.dispose();

  // Rear (-Z) hinged HEPA filter service door (swings outward toward -Z via +Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.lowerY, L.doorHingeZ], {
    role: 'filter_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: filterDoorOpen
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, filterDoorOpen * 1.55, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.008 * S, 2, smoothVal));
  const doorPanel = markNamedPart(makeMesh('purifier_filter_door', doorPanelGeo, matBody));
  doorPanel.position.set(-L.doorW * 0.5, 0, -L.doorD * 0.5);
  doorOff.add(doorPanel);
  doorPanelGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const doorHandle = makeMesh('purifier_door_latch', doorHandleGeo, matMetal);
  doorHandle.position.set(-L.doorW * 0.5, L.doorH * 0.36, -L.doorD - 0.006 * S);
  doorOff.add(doorHandle);
  doorHandleGeo.dispose();

  const doorVentGeo = makeRoundedBox(L.doorW * 0.68, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const dv = makeMesh(`purifier_door_vent_${i + 1}`, doorVentGeo, matTrim);
    dv.position.set(-L.doorW * 0.5, -L.doorH * 0.24 + i * 0.036 * S, -L.doorD - 0.003 * S);
    doorOff.add(dv);
  }
  doorVentGeo.dispose();

  // Waistline brushed-metal collar + localized glowing AQI status ring
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, L.midBandH, L.bodyD + 0.010 * S, 0.014 * S, 2, smoothVal));
  const collarMesh = markNamedPart(makeMesh('purifier_waist_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.midBandY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const aqiRingGeo = makeRoundedBox(L.bodyW + 0.016 * S, 0.010 * S, L.bodyD + 0.016 * S, 0.004 * S, 1, 2.6);
  const aqiRing = markNamedPart(makeMesh('purifier_aqi_ring', aqiRingGeo, matGlow, false));
  aqiRing.position.set(0, L.midBandY, 0);
  animGroup.add(aqiRing);
  aqiRingGeo.dispose();

  // Upper clean-air diffuser tower body
  const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.032 * S, 2, smoothVal, 0.92);
  const upperMesh = markNamedPart(makeMesh('purifier_upper_body', upperGeo, matBody));
  upperMesh.position.set(0, L.upperY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Front recessed OLED telemetry display + protective smoked glass lens
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.138 * S, 0.088 * S, 0.018 * S, 0.008 * S, 2, 2.6));
  const displayBezel = markNamedPart(makeMesh('purifier_oled_bezel', bezelGeo, matTrim));
  mountOnBounds(displayBezel, upperMesh, '+z', 0.005 * S, [0, L.upperH * 0.10, 0], animGroup);
  bezelGeo.dispose();

  mountSurfaceDecal('purifier_oled_screen', displayBezel, matOledDecal, [0.114 * S, 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(0.124 * S, 0.074 * S, 0.005 * S, 0.003 * S, 1, 2.5);
  const displayLens = makeMesh('purifier_oled_lens', lensGeo, matGlass, false);
  mountOnBounds(displayLens, displayBezel, '+z', -0.007 * S, [0, 0, 0], animGroup);
  lensGeo.dispose();

  // Side recessed ergonomic carry handles (+X / -X upper flanks)
  const carryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.092 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`purifier_carry_grip_${sx > 0 ? 'l' : 'r'}`, carryGeo, matMetal);
    grip.position.set(sx * (L.upperW * 0.48), L.upperY + L.upperH * 0.24, 0);
    animGroup.add(grip);
  }
  carryGeo.dispose();

  // Rear upper laser PM2.5 sensor grille + spec plate + lower power cord strain relief
  const sensorGeo = makeRecessedPanel(0.082 * S, 0.056 * S, 0.016 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const sensorPanel = markNamedPart(makeMesh('purifier_rear_sensor', sensorGeo, matTrim));
  mountOnBounds(sensorPanel, upperMesh, '-z', 0.005 * S, [0, L.upperH * 0.14, 0], animGroup);
  sensorGeo.dispose();

  mountSurfaceDecal('purifier_rear_spec_label', upperMesh, matSpecDecal, [0.11 * S, 0.055 * S], {
    face: '-z',
    offsetUV: [0, -L.upperH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rGrommet = 0.014 * S;
  const grommetGeo = makeLatheProfile([
    [0, 0], [rGrommet, 0], [rGrommet * 0.65, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const powerGrommet = makeMesh('purifier_power_grommet', grommetGeo, matTrim);
  powerGrommet.rotation.x = -Math.PI / 2;
  powerGrommet.position.set(-L.bodyW * 0.34, L.footH + L.plinthH * 0.52, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(powerGrommet);
  grommetGeo.dispose();

  // Top recessed air-outlet crown + radial diffuser vanes + central vortex nose cone
  const crownGeo = makeRecessedPanel(L.topW, L.topCrownH, L.topD, 0.026 * S, L.topCrownH * 0.72, 0.010 * S, { upAxis: '+y' });
  const crownMesh = markNamedPart(makeMesh('purifier_top_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.topCrownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, 0], [L.rCone, 0], [L.rCone * 0.72, 0.018 * S], [0, 0.028 * S]
  ], 14);
  const vortexCone = markNamedPart(makeMesh('purifier_vortex_cone', coneGeo, matMetal));
  vortexCone.position.set(0, L.topRimY - L.topCrownH * 0.68, 0);
  animGroup.add(vortexCone);
  coneGeo.dispose();

  const vaneGeo = makeRoundedBox(L.topW * 0.34, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  for (let v = 0; v < 6; v++) {
    const ang = (v / 6) * Math.PI * 2;
    const vane = makeMesh(`purifier_diffuser_vane_${v + 1}`, vaneGeo, matTrim);
    vane.position.set(Math.cos(ang) * L.topW * 0.22, L.topRimY - L.topCrownH * 0.42, Math.sin(ang) * L.topD * 0.22);
    vane.rotation.set(0.28, -ang, 0);
    animGroup.add(vane);
  }
  vaneGeo.dispose();

  // Front top-rim capacitive touch controls
  const btnGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.004 * S], [0, 0.004 * S]], 8);
  for (const [bi, bx] of [[1, -0.045], [2, -0.015], [3, 0.015], [4, 0.045]]) {
    const btn = makeMesh(`purifier_touch_btn_${bi}`, btnGeo, bi === 1 ? matGlow : matMetal, false);
    btn.position.set(bx * S, L.topRimY, L.topD * 0.44);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Structural knob branch: articulated upper directional louver hood vs open vortex crown trim
  let topSocketParent = animGroup;
  let topSocketPos = [0, L.topRimY + 0.006 * S, 0];

  if (L.hasUpperLouver) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topRimY - 0.004 * S, -L.topD * 0.36], {
      role: 'airflow_louver_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 0] },
      defaultOpenRatio: 0.35
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-0.28, 0, 0] });

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.90, 0.022 * S, L.topD * 0.72, 0.008 * S, 2, smoothVal, 0.94));
    const hoodMesh = markNamedPart(makeMesh('purifier_louver_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, 0.014 * S, L.topD * 0.34);
    lidOff.add(hoodMesh);
    hoodGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.84, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    const hoodLip = makeMesh('purifier_louver_lip', lipGeo, matMetal);
    hoodLip.position.set(0, 0.012 * S, L.topD * 0.69);
    lidOff.add(hoodLip);
    lipGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `purifier_louver_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.topW * 0.34, -0.008 * S, 0.006 * S],
        [sx * L.topW * 0.34, 0.012 * S, L.topD * 0.16],
        0.009 * S,
        matMetal,
        { parent: lidOff, embed: 0.008 * S }
      );
    }

    topSocketParent = lidOff;
    topSocketPos = [0, 0.028 * S, L.topD * 0.34];
  } else {
    const rimTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.010 * S, 0.012 * S, L.topD + 0.010 * S, 0.006 * S, 2, 2.6));
    const rimTrim = markNamedPart(makeMesh('purifier_vortex_rim', rimTrimGeo, matMetal));
    rimTrim.position.set(0, L.topRimY - 0.006 * S, 0);
    animGroup.add(rimTrim);
    rimTrimGeo.dispose();

    const aromaCapGeo = makeLatheProfile([
      [0, 0], [L.rCone * 1.15, 0], [L.rCone * 0.95, 0.016 * S], [0, 0.018 * S]
    ], 14);
    const aromaCap = markNamedPart(makeMesh('purifier_aroma_cap', aromaCapGeo, matTrim));
    aromaCap.position.set(0, L.topRimY - 0.012 * S, 0);
    animGroup.add(aromaCap);
    aromaCapGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.lowerY, -L.bodyD * 0.14], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', topSocketParent, topSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_air_purifier_body',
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