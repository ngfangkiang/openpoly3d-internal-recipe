// Asset: smart_smoke_sensor | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Photoelectric smart smoke sensor with hinged service cover, recessed optical bay, 360° louver vents, LED alarm ring & optional wire guard cage.

export const meta = {
  id: 'smart_smoke_sensor',
  name: 'Smart Smoke Sensor',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'placeable_ceiling', 'openable_housing', 'alarm_trigger', 'customizable_colorway'],
  sceneTags: ['sensor', 'smoke', 'alarm', 'safety', 'iot', 'trigger', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed optical smoke chamber bay for battery or sensor core swaps',
    top_stack: 'Top center of the service cover for status VFX or warning signifiers',
    wall_mount: 'Rear conduit terminal collar for ceiling or wall wiring attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'industrial_hazard', 'stealth_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sensorDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Smart Home White',
      values: { colorway: 'clinical_white', accentColor: '', sensorDiameter: 0.44, hasProtectiveCage: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Graphite Pod',
      values: { colorway: 'stealth_graphite', accentColor: '', sensorDiameter: 0.34, hasProtectiveCage: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Industrial Caged Service Open',
      values: { colorway: 'industrial_hazard', accentColor: '', sensorDiameter: 0.56, hasProtectiveCage: true, openAmount: 0.65, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Active Alarm Night Mode',
      values: { colorway: 'stealth_graphite', accentColor: '#FF3B30', sensorDiameter: 0.46, hasProtectiveCage: false, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Hazard Inspection',
      values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', sensorDiameter: 0.50, hasProtectiveCage: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull',
    'ceiling_sprinkler_head',
    'emergency_exit_sign',
    'smart_thermostat_hub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'industrial_hazard', 'stealth_graphite'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sensorDiameter = clamp(options.sensorDiameter, 0.34, 0.58, 0.44);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, sensorDiameter, hasProtectiveCage, openAmount, nightMode, scale: scaleVal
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
    clinical_white: {
      body: '#EEF2F6',
      trim: '#3D4652',
      metal: '#B8C4D0',
      pcb: '#266A4A',
      battery: '#D97B29',
      ledDay: '#2FD67B',
      ledNight: '#FF3B30'
    },
    industrial_hazard: {
      body: '#E3B23C',
      trim: '#2D323A',
      metal: '#9CA7B4',
      pcb: '#1F5C42',
      battery: '#C93B4B',
      ledDay: '#FF9E2C',
      ledNight: '#FF3B30'
    },
    stealth_graphite: {
      body: '#414954',
      trim: '#232830',
      metal: '#A6B4C2',
      pcb: '#215A45',
      battery: '#3282D6',
      ledDay: '#00E5FF',
      ledNight: '#FF3B30'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledDayHex = resolveHex(accentColor, pal.ledDay);
  const ledNightHex = resolveHex(accentColor, pal.ledNight);

  const S = scaleVal;
  const rOuter = sensorDiameter * 0.5 * S;
  const rBase = rOuter * 0.96;
  const footH = 0.008 * S;
  const baseH = 0.028 * S;
  const lowerH = 0.054 * S;
  const ventH = 0.024 * S;
  const hingeY = footH + baseH + lowerH + ventH - 0.008 * S;
  const hingeZ = -rOuter * 0.88;
  const zCenterInLid = -hingeZ;
  const lidH = 0.044 * S;
  const rLidTop = rOuter * 0.82;
  const rDish = rOuter * 0.42;
  const rLedRing = rOuter * 0.36;
  const rLedTube = 0.0085 * S;
  const rButton = rOuter * 0.28;
  const rButtonFlat = rOuter * 0.23;
  const innerBayW = rOuter * 1.18;
  const innerBayH = lowerH * 0.86;
  const cageLift = 0.036 * S;
  const rConduit = 0.018 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, rOuter, rBase, footH, baseH, lowerH, ventH,
    hingeY, hingeZ, zCenterInLid, lidH, rLidTop, rDish,
    rLedRing, rLedTube, rButton, rButtonFlat,
    innerBayW, innerBayH, cageLift, rConduit, smooth
  });

  const matBody = makeMat('mat_sensor_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sensor_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_sensor_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPcb = makeMat('mat_sensor_pcb', 'secondary_trim', {
    color: pal.pcb,
    roughness: 0.66,
    metalness: 0.08
  });
  const matBattery = makeMat('mat_sensor_battery', 'primary_surface', {
    color: pal.battery,
    roughness: 0.36,
    metalness: 0.16
  });
  const matLens = makeMat('mat_sensor_lens', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.56,
    depthWrite: false
  });
  const matLed = makeMat('mat_sensor_led', 'emissive_core', {
    color: nightMode ? ledNightHex : ledDayHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: nightMode ? ledNightHex : ledDayHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledDayHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledNightHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const dHex = rHex(applied.accentColor, p.ledDay);
    const nHex = rHex(applied.accentColor, p.ledNight);
    if (matByName.mat_sensor_body) matByName.mat_sensor_body.color.set(p.body);
    if (matByName.mat_sensor_trim) matByName.mat_sensor_trim.color.set(p.trim);
    if (matByName.mat_sensor_metal) matByName.mat_sensor_metal.color.set(p.metal);
    if (matByName.mat_sensor_pcb) matByName.mat_sensor_pcb.color.set(p.pcb);
    if (matByName.mat_sensor_battery) matByName.mat_sensor_battery.color.set(p.battery);
    if (matByName.mat_sensor_led) {
      matByName.mat_sensor_led.color.set(applied.nightMode ? nHex : dHex);
      setDayEmissive(matByName.mat_sensor_led, dHex, 0.28);
      setNightEmissive(matByName.mat_sensor_led, nHex, 1.45);
    }
  });

  const radialSeg = lodSeg(32, 18);

  const footGeo = makeRoundedBox(0.044 * S, L.footH, 0.032 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`sensor_gasket_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, L.footH * 0.5, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.006 * S],
    [L.rBase, L.baseH - 0.006 * S],
    [L.rBase * 0.94, L.baseH],
    [0, L.baseH]
  ], radialSeg);
  const baseFlange = markNamedPart(makeMesh('sensor_mount_plate', baseFlangeGeo, matTrim));
  baseFlange.position.set(0, L.footH - 0.002 * S, 0);
  animGroup.add(baseFlange);
  baseFlangeGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.016 * S, 0.042 * S, 0.005 * S, 1, 2.6));
  const screwGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.008 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const lx = Math.cos(ang) * (L.rBase + 0.006 * S);
    const lz = Math.sin(ang) * (L.rBase + 0.006 * S);
    const lug = makeMesh(`sensor_mount_lug_${i + 1}`, lugGeo, matTrim);
    lug.position.set(lx, L.footH + 0.010 * S, lz);
    lug.rotation.y = -ang;
    animGroup.add(lug);

    const screw = makeMesh(`sensor_mount_screw_${i + 1}`, screwGeo, matMetal);
    screw.position.set(Math.cos(ang) * (L.rBase + 0.012 * S), L.footH + 0.020 * S, Math.sin(ang) * (L.rBase + 0.012 * S));
    animGroup.add(screw);
  }
  lugGeo.dispose();
  screwGeo.dispose();

  const lowerSkirtGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.96, 0],
    [L.rOuter, 0.010 * S],
    [L.rOuter, L.lowerH - 0.012 * S],
    [L.rOuter * 0.93, L.lowerH],
    [0, L.lowerH]
  ], radialSeg);
  const lowerSkirt = markNamedPart(makeMesh('sensor_lower_housing', lowerSkirtGeo, matBody));
  lowerSkirt.position.set(0, L.footH + L.baseH - 0.004 * S, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const ventCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.85, 0],
    [L.rOuter * 0.85, L.ventH],
    [0, L.ventH]
  ], radialSeg);
  const ventCore = markNamedPart(makeMesh('sensor_vent_channel', ventCoreGeo, matTrim));
  ventCore.position.set(0, L.footH + L.baseH + L.lowerH - 0.008 * S, 0);
  animGroup.add(ventCore);
  ventCoreGeo.dispose();

  const finCount = 16;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.ventH + 0.006 * S, 0.026 * S, 0.003 * S, 1, 2.4));
  const finY = L.footH + L.baseH + L.lowerH + L.ventH * 0.5 - 0.006 * S;
  for (let i = 0; i < finCount; i++) {
    const ang = (i / finCount) * Math.PI * 2;
    const fin = makeMesh(`sensor_vent_fin_${i + 1}`, finGeo, matBody);
    fin.position.set(Math.cos(ang) * L.rOuter * 0.89, finY, Math.sin(ang) * L.rOuter * 0.89);
    fin.rotation.y = -ang + 0.32;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const bayY = L.footH + L.baseH + L.lowerH + L.ventH - L.innerBayH * 0.5 - 0.008 * S;
  const bayGeo = makeRecessedPanel(L.innerBayW, L.innerBayH, L.innerBayW, 0.018 * S, L.innerBayH * 0.74, 0.006 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('sensor_inner_bay', bayGeo, matTrim));
  bayMesh.position.set(0, bayY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const pcbFloorY = bayY - L.innerBayH * 0.20;
  const pcbGeo = makeRoundedBox(L.innerBayW * 0.78, 0.008 * S, L.innerBayW * 0.78, 0.003 * S, 1, 2.4);
  const pcbMesh = markNamedPart(makeMesh('sensor_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, pcbFloorY, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const chamberGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.26, 0],
    [L.rOuter * 0.26, 0.026 * S],
    [L.rOuter * 0.22, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(20, 12));
  const chamberMesh = markNamedPart(makeMesh('sensor_optical_chamber', chamberGeo, matTrim));
  chamberMesh.position.set(-L.rOuter * 0.16, pcbFloorY + 0.003 * S, L.rOuter * 0.08);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.16, 0],
    [L.rOuter * 0.14, 0.010 * S],
    [L.rOuter * 0.08, 0.016 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 10));
  const lensMesh = makeMesh('sensor_optical_lens', lensGeo, matLens, false);
  lensMesh.position.set(-L.rOuter * 0.16, pcbFloorY + 0.033 * S, L.rOuter * 0.08);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const buzzerGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.18, 0],
    [L.rOuter * 0.18, 0.016 * S],
    [L.rOuter * 0.15, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(18, 12));
  const buzzerMesh = markNamedPart(makeMesh('sensor_piezo_buzzer', buzzerGeo, matMetal));
  buzzerMesh.position.set(L.rOuter * 0.20, pcbFloorY + 0.003 * S, L.rOuter * 0.18);
  animGroup.add(buzzerMesh);
  buzzerGeo.dispose();

  const batGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.072 * S],
    [0.014 * S, 0.076 * S],
    [0, 0.076 * S]
  ], lodSeg(14, 10));
  const capGeo = makeRoundedBox(0.012 * S, 0.022 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (const [idx, zOff] of [[1, -L.rOuter * 0.16], [2, -L.rOuter * 0.34]]) {
    const cell = makeMesh(`sensor_battery_cell_${idx}`, batGeo, matBattery);
    cell.rotation.z = -Math.PI * 0.5;
    cell.position.set(-0.038 * S, pcbFloorY + 0.018 * S, zOff);
    animGroup.add(cell);

    const termPos = makeMesh(`sensor_battery_term_${idx}`, capGeo, matMetal);
    termPos.position.set(0.042 * S, pcbFloorY + 0.016 * S, zOff);
    animGroup.add(termPos);
  }
  batGeo.dispose();
  capGeo.dispose();

  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.044 * S, 0.008 * S, 2, L.smooth));
  const conduitBox = markNamedPart(makeMesh('sensor_rear_terminal', conduitBoxGeo, matTrim));
  conduitBox.position.set(0, L.footH + L.baseH + L.lowerH * 0.45, -L.rOuter * 0.91);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0],
    [L.rConduit * 1.32, 0],
    [L.rConduit * 1.32, 0.012 * S],
    [L.rConduit, 0.014 * S],
    [L.rConduit, 0.032 * S],
    [L.rConduit * 0.72, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(14, 10));
  const gland = makeMesh('sensor_conduit_gland', glandGeo, matMetal);
  gland.rotation.x = -Math.PI * 0.5;
  gland.position.set(0, L.footH + L.baseH + L.lowerH * 0.45, -L.rOuter * 0.91 - 0.016 * S);
  animGroup.add(gland);
  glandGeo.dispose();

  const matRatingDecal = makeCanvasDecal('mat_sensor_rating_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OP-3D SMOKE', 18, 40, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DC 9V  UL-217', 18, 70, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    for (let bx = 18; bx < w - 22; bx += 9) {
      const bw = (bx % 27 === 0) ? 5 : 3;
      ctx2d.fillRect(bx, 86, bw, 24);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('sensor_rating_plate', conduitBox, matRatingDecal, [0.082 * S, 0.038 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const hingeKnuckle = makeMesh('sensor_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.position.set(0, L.hingeY - 0.006 * S, L.hingeZ - 0.006 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCrownGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.94, 0],
    [L.rOuter * 0.98, 0.010 * S],
    [L.rOuter * 0.96, 0.024 * S],
    [L.rLidTop, L.lidH - 0.004 * S],
    [L.rDish + 0.012 * S, L.lidH],
    [L.rDish, L.lidH - 0.009 * S],
    [0, L.lidH - 0.009 * S]
  ], radialSeg);
  const lidCrown = markNamedPart(makeMesh('sensor_service_lid', lidCrownGeo, matBody));
  lidCrown.position.set(0, 0, L.zCenterInLid);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const trimBezelGeo = new THREE.TorusGeometry(L.rDish + 0.008 * S, 0.008 * S, 10, radialSeg);
  const trimBezel = makeMesh('sensor_dish_bezel', trimBezelGeo, matMetal);
  trimBezel.rotation.x = Math.PI * 0.5;
  trimBezel.position.set(0, L.lidH - 0.002 * S, L.zCenterInLid);
  lidOffset.add(trimBezel);
  trimBezelGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rLedRing, L.rLedTube, 10, radialSeg);
  const ledRing = markNamedPart(makeMesh('sensor_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.lidH - 0.006 * S, L.zCenterInLid);
  lidOffset.add(ledRing);
  ledRingGeo.dispose();

  const buttonGeo = makeLatheProfile([
    [0, 0],
    [L.rButton, 0],
    [L.rButton, 0.009 * S],
    [L.rButtonFlat, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(24, 14));
  const testButton = markNamedPart(makeMesh('sensor_test_button', buttonGeo, matBody));
  testButton.position.set(0, L.lidH - 0.010 * S, L.zCenterInLid);
  lidOffset.add(testButton);
  buttonGeo.dispose();

  const matButtonDecal = makeCanvasDecal('mat_sensor_button_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 22, 26, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 52);
    ctx2d.lineTo(cx, cy - 22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TEST', cx, cy + 28, w * 0.68);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HUSH', cx, cy + 56, w * 0.62);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });
  const decalDiam = L.rButtonFlat * 1.72;
  mountSurfaceDecal('sensor_button_label', testButton, matButtonDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const latchMesh = markNamedPart(makeMesh('sensor_front_latch', latchGeo, matTrim));
  latchMesh.position.set(0, 0.008 * S, L.zCenterInLid + L.rOuter * 0.94);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const grilleBarGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let g = 0; g < 3; g++) {
    const bar = makeMesh(`sensor_siren_port_${g + 1}`, grilleBarGeo, matTrim);
    bar.position.set(L.rOuter * 0.56, L.lidH - 0.002 * S, L.zCenterInLid + (g - 1) * 0.018 * S + L.rOuter * 0.14);
    bar.rotation.y = -0.35;
    lidOffset.add(bar);
  }
  grilleBarGeo.dispose();

  if (hasProtectiveCage) {
    const cageRingGeo = new THREE.TorusGeometry(L.rOuter * 0.96, 0.0075 * S, 8, radialSeg);
    const cageRing = markNamedPart(makeMesh('sensor_cage_rim', cageRingGeo, matMetal));
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, 0.012 * S, L.zCenterInLid);
    lidOffset.add(cageRing);
    cageRingGeo.dispose();

    const crownRingGeo = new THREE.TorusGeometry(L.rOuter * 0.34, 0.007 * S, 8, lodSeg(20, 12));
    const crownRing = makeMesh('sensor_cage_crown_ring', crownRingGeo, matMetal);
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0, L.lidH + L.cageLift, L.zCenterInLid);
    lidOffset.add(crownRing);
    crownRingGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rOuter * 0.96, 0.012 * S, L.zCenterInLid + sa * L.rOuter * 0.96],
        [ca * L.rOuter * 0.90, L.lidH * 0.92 + 0.014 * S, L.zCenterInLid + sa * L.rOuter * 0.90],
        [ca * L.rOuter * 0.62, L.lidH + L.cageLift * 0.96, L.zCenterInLid + sa * L.rOuter * 0.62],
        [ca * L.rOuter * 0.34, L.lidH + L.cageLift, L.zCenterInLid + sa * L.rOuter * 0.34]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.007 * S, 0.0065 * S, 0.0065 * S], 12, 8, { profile: 'round' });
      const rib = makeMesh(`sensor_cage_rib_${i + 1}`, ribGeo, matMetal);
      lidOffset.add(rib);
      ribGeo.dispose();

      const clampBracket = makeMesh(`sensor_cage_clamp_${i + 1}`, clampGeo, matTrim);
      clampBracket.position.set(ca * L.rOuter * 0.95, 0.012 * S, L.zCenterInLid + sa * L.rOuter * 0.95);
      clampBracket.rotation.y = -ang;
      lidOffset.add(clampBracket);
    }
    clampGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, pcbFloorY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + (hasProtectiveCage ? L.cageLift + 0.008 * S : 0.006 * S), L.zCenterInLid], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.footH + L.baseH + L.lowerH * 0.45, -L.rOuter * 0.91 - 0.052 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sensor_body',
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