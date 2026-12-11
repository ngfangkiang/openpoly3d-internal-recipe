// Asset: tactical_motion_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted armored dual floodlight with articulated yoke pivots, PIR Fresnel sensor pod, side override lever, and optional brush-guard cage + RF telemetry pack.
export const meta = {
  id: 'tactical_motion_light',
  name: 'Tactical Motion Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'motion_sensor', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'security', 'floodlight', 'motion_sensor', 'lamp', 'wall_mount', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    beam_l: 'Front lens emitter origin of the left articulated floodlight head',
    beam_r: 'Front lens emitter origin of the right articulated floodlight head',
    top_stack: 'Top mounting deck of the armored junction box for auxiliary beacon or antenna modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'slate_tactical', 'desert_tan', 'hazard_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.84,
      step: 0.04
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Olive Drab Perimeter Flood',
      values: { colorway: 'olive_drab', accentColor: '', armSpan: 0.64, hasProtectiveCage: true, tiltAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Slate',
      values: { colorway: 'slate_tactical', accentColor: '', armSpan: 0.48, hasProtectiveCage: false, tiltAmount: 0.1, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Desert Outpost Array',
      values: { colorway: 'desert_tan', accentColor: '', armSpan: 0.84, hasProtectiveCage: true, tiltAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Alert Active Flood',
      values: { colorway: 'hazard_black', accentColor: '#00E5FF', armSpan: 0.68, hasProtectiveCage: true, tiltAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Amber Stripped Unit',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', armSpan: 0.76, hasProtectiveCage: false, tiltAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_security_camera',
    'tactical_junction_box',
    'industrial_alarm_beacon',
    'armored_wall_intercom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'slate_tactical', 'desert_tan', 'hazard_black'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpan = clamp(options.armSpan, 0.48, 0.84, 0.64);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armSpan, hasProtectiveCage, tiltAmount, nightMode, scale: scaleVal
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
    olive_drab:     { body: '#4F5D46', trim: '#2E343B', steel: '#9AA6B2', rubber: '#23272D', lever: '#C93B4B', led: '#FFF6E5', status: '#FF9E2C' },
    slate_tactical: { body: '#46505C', trim: '#262C34', steel: '#B2BECB', rubber: '#1F2329', lever: '#D97706', led: '#E8F7FF', status: '#00E5FF' },
    desert_tan:     { body: '#A89472', trim: '#4A4238', steel: '#A5AEBA', rubber: '#2B2825', lever: '#C93B4B', led: '#FFF4DC', status: '#FF9E2C' },
    hazard_black:   { body: '#2F343C', trim: '#1E2228', steel: '#B8C4D0', rubber: '#191C20', lever: '#EAB308', led: '#E6F9FF', status: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const plateW = 0.25 * S;
  const plateH = 0.27 * S;
  const plateD = 0.026 * S;
  const gasketD = 0.010 * S;
  const boxW = 0.20 * S;
  const boxH = 0.21 * S;
  const boxD = 0.125 * S;
  const boxCenterY = 0.02 * S;
  const boxCenterZ = gasketD + plateD + boxD * 0.5 - 0.010 * S;
  const boxTopY = boxCenterY + boxH * 0.5;
  const boxBotY = boxCenterY - boxH * 0.5;
  const armHalfSpan = Math.max(boxW * 0.5 + 0.11 * S, (armSpan * 0.5 - 0.075 * S) * S);
  const lampW = 0.175 * S;
  const lampH = 0.132 * S;
  const lampD = 0.092 * S;
  const lampY = boxCenterY + 0.032 * S;
  const lampZ = boxCenterZ + 0.068 * S;
  const sensorY = boxBotY - 0.062 * S;
  const sensorZ = boxCenterZ + 0.036 * S;
  const sensorW = 0.112 * S;
  const sensorH = 0.078 * S;
  const sensorD = 0.082 * S;
  const tiltRad = (0.08 + tiltAmount * 0.68);
  const leverRad = (tiltAmount - 0.5) * 0.95;

  const L = strictLayout({
    S, plateW, plateH, plateD, gasketD,
    boxW, boxH, boxD, boxCenterY, boxCenterZ, boxTopY, boxBotY,
    armHalfSpan, lampW, lampH, lampD, lampY, lampZ,
    sensorY, sensorZ, sensorW, sensorH, sensorD,
    tiltRad, leverRad, hasProtectiveCage
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const wPreset = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matBody = makeMat('mat_tactical_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: wPreset
  });
  const matTrim = makeMat('mat_tactical_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.26,
    microTexture: true, microKind: 'knurled_grip', weathering: wPreset
  });
  const matSteel = makeMat('mat_tactical_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: wPreset
  });
  const matRubber = makeMat('mat_tactical_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLever = makeMat('mat_tactical_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matPirDome = makeMat('mat_pir_dome', 'glass_clear', {
    color: '#DDE8EE', roughness: 0.24, metalness: 0.06,
    transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_lamp_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_sensor_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.12, metalness: 0.12,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.28,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_tactical_body) matByName.mat_tactical_body.color.set(p.body);
    if (matByName.mat_tactical_trim) matByName.mat_tactical_trim.color.set(p.trim);
    if (matByName.mat_tactical_steel) matByName.mat_tactical_steel.color.set(p.steel);
    if (matByName.mat_tactical_rubber) matByName.mat_tactical_rubber.color.set(p.rubber);
    if (matByName.mat_tactical_lever) matByName.mat_tactical_lever.color.set(p.lever);
    if (matByName.mat_lamp_led_core) {
      matByName.mat_lamp_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_led_core, lHex, 0.20);
      setNightEmissive(matByName.mat_lamp_led_core, lHex, 1.65);
    }
    if (matByName.mat_sensor_status_led) {
      matByName.mat_sensor_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_sensor_status_led, sHex, 0.28);
      setNightEmissive(matByName.mat_sensor_status_led, sHex, 1.50);
    }
  });

  // 1. Wall Gasket & Chamfered Octagonal Mounting Plate (back at z = 0)
  const hwG = L.plateW * 0.52;
  const hhG = L.plateH * 0.52;
  const chG = 0.032 * S;
  const gasketPts = [
    [-hwG + chG, -hhG], [hwG - chG, -hhG], [hwG, -hhG + chG], [hwG, hhG - chG],
    [hwG - chG, hhG], [-hwG + chG, hhG], [-hwG, hhG - chG], [-hwG, -hhG + chG]
  ];
  const gasketGeo = makeBeveledExtrude(gasketPts, L.gasketD, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const gasketMesh = makeMesh('wall_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.boxCenterY, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const hwP = L.plateW * 0.49;
  const hhP = L.plateH * 0.49;
  const chP = 0.030 * S;
  const platePts = [
    [-hwP + chP, -hhP], [hwP - chP, -hhP], [hwP, -hhP + chP], [hwP, hhP - chP],
    [hwP - chP, hhP], [-hwP + chP, hhP], [-hwP, hhP - chP], [-hwP, -hhP + chP]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const plateMesh = markNamedPart(makeMesh('wall_mount_plate', plateGeo, matTrim));
  plateMesh.position.set(0, L.boxCenterY, L.gasketD + L.plateD * 0.5 - 0.002 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rBolt = 0.011 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(rBolt * 1.38, rBolt * 1.38, 0.006 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.plateW * 0.37);
      const by = L.boxCenterY + sy * (L.plateH * 0.37);
      const bz = L.gasketD + L.plateD + 0.003 * S;
      const washer = makeMesh(`mount_washer_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, washerGeo, matSteel);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(bx, by, bz - 0.002 * S);
      animGroup.add(washer);

      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, by, bz + 0.004 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Central Armored Junction Box & Front Recessed Status Bay
  const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, smooth, 0.96));
  const boxMesh = markNamedPart(makeMesh('junction_box', boxGeo, matBody));
  boxMesh.position.set(0, L.boxCenterY, L.boxCenterZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const frontBayW = L.boxW * 0.72;
  const frontBayH = L.boxH * 0.32;
  const frontBayD = 0.022 * S;
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(frontBayW, frontBayH, frontBayD, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }));
  const bayMesh = makeMesh('status_bay_frame', bayGeo, matTrim);
  bayMesh.position.set(0, L.boxCenterY + 0.042 * S, L.boxCenterZ + L.boxD * 0.5 + 0.002 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const statusBarGeo = makeRoundedBox(frontBayW * 0.68, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const statusBar = markNamedPart(makeMesh('status_led_bar', statusBarGeo, matStatusLed, false));
  statusBar.position.set(0, L.boxCenterY + 0.042 * S, L.boxCenterZ + L.boxD * 0.5 + 0.006 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  const frontStencilMat = makeCanvasDecal('mat_front_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#EAB308';
    ctx2d.fillRect(10, 10, w - 20, 22);
    ctx2d.fillStyle = '#181B20';
    for (let x = -16; x < w; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10);
      ctx2d.lineTo(x + 14, 10);
      ctx2d.lineTo(x + 4, 32);
      ctx2d.lineTo(x - 10, 32);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F3F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 MOTION', w * 0.5, h * 0.58, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('IP67 · ARMED 24V', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('junction_front_stencil', boxMesh, frontStencilMat, [L.boxW * 0.72, L.boxH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.044 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const topWarnMat = makeCanvasDecal('mat_top_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAB308';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EAB308';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH LUMEN', w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DO NOT OBSTRUCT', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.12 });
  if (!L.hasProtectiveCage) {
    mountSurfaceDecal('junction_top_warning', boxMesh, topWarnMat, [L.boxW * 0.68, L.boxD * 0.58], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Macro Asymmetric Right-Side (-X) Armored Conduit Cable & Gland
  const rConduit = 0.014 * S;
  const glandGeo = new THREE.CylinderGeometry(rConduit * 1.45, rConduit * 1.55, 0.022 * S, 6);
  const glandMesh = makeMesh('conduit_gland_nut', glandGeo, matSteel);
  glandMesh.rotation.z = Math.PI * 0.5;
  glandMesh.position.set(-L.boxW * 0.5 - 0.006 * S, L.boxCenterY - 0.048 * S, L.boxCenterZ - 0.012 * S);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const conduitPts = [
    [-L.boxW * 0.5 + 0.006 * S, L.boxCenterY - 0.048 * S, L.boxCenterZ - 0.012 * S],
    [-L.boxW * 0.5 - 0.042 * S, L.boxCenterY - 0.056 * S, L.boxCenterZ - 0.018 * S],
    [-L.boxW * 0.5 - 0.046 * S, L.boxCenterY - 0.095 * S, L.gasketD + L.plateD + 0.010 * S],
    [-L.plateW * 0.34, L.boxCenterY - 0.102 * S, L.gasketD + L.plateD * 0.5]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, rConduit, 12, 8, { profile: 'round', capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('power_conduit_cable', conduitGeo, matRubber));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 4. Left-Side (+X) Articulated Tactical Override Lever (hinge_mechanism baseline lock)
  const leverOriginX = L.boxW * 0.5 + 0.008 * S;
  const leverOriginY = L.boxCenterY - 0.032 * S;
  const leverOriginZ = L.boxCenterZ + 0.006 * S;
  const leverBossGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.022 * S, 10);
  const leverBoss = makeMesh('override_lever_boss', leverBossGeo, matTrim);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverBoss.position.set(leverOriginX - 0.004 * S, leverOriginY, leverOriginZ);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverOriginX + 0.006 * S, leverOriginY, leverOriginZ], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [L.leverRad, 0, 0] });

  makeStrutBetween('override_lever_arm', [0, 0, 0], [0.018 * S, 0.068 * S, 0.012 * S], 0.007 * S, matSteel, { embed: 0.006 * S, parent: leverOffset });
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.044 * S, 0.007 * S, 1, 2.4));
  const gripMesh = makeMesh('override_lever_grip', gripGeo, matLever);
  gripMesh.position.set(0.020 * S, 0.072 * S, 0.014 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 5. Optional Top Tactical Battery / Telemetry Pack + Asymmetric RF Whip Antenna (structure knob)
  if (L.hasProtectiveCage) {
    const packW = L.boxW * 0.76;
    const packH = 0.056 * S;
    const packD = L.boxD * 0.72;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.012 * S, 2, smooth, 0.94));
    const packMesh = markNamedPart(makeMesh('top_battery_pack', packGeo, matTrim));
    packMesh.position.set(0, L.boxTopY + packH * 0.5 - 0.008 * S, L.boxCenterZ - 0.004 * S);
    animGroup.add(packMesh);
    packGeo.dispose();

    const packRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW + 0.010 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5));
    for (const [rIdx, rz] of [[1, -0.022 * S], [2, 0.022 * S]]) {
      const rib = makeMesh(`battery_strap_${rIdx}`, packRibGeo, matSteel);
      rib.position.set(0, L.boxTopY + packH * 0.54 - 0.006 * S, L.boxCenterZ - 0.004 * S + rz);
      animGroup.add(rib);
    }
    packRibGeo.dispose();

    const antX = -packW * 0.34;
    const antY = L.boxTopY + packH - 0.010 * S;
    const antZ = L.boxCenterZ - 0.014 * S;
    const antBaseGeo = new THREE.CylinderGeometry(0.014 * S, 0.018 * S, 0.022 * S, 8);
    const antBase = makeMesh('telemetry_antenna_base', antBaseGeo, matSteel);
    antBase.position.set(antX, antY + 0.008 * S, antZ);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antWhipGeo = new THREE.CylinderGeometry(0.0045 * S, 0.008 * S, 0.135 * S, 8);
    const antWhip = markNamedPart(makeMesh('telemetry_antenna_whip', antWhipGeo, matRubber));
    antWhip.position.set(antX, antY + 0.078 * S, antZ);
    animGroup.add(antWhip);
    antWhipGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const antTip = makeMesh('telemetry_antenna_tip', antTipGeo, matLever);
    antTip.position.set(antX, antY + 0.146 * S, antZ);
    animGroup.add(antTip);
    antTipGeo.dispose();
  }

  // 6. Twin Articulated Floodlight Yoke Arms & Pivoting Lamp Heads
  const rArm = 0.016 * S;
  const lampHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.lampW, L.lampH, L.lampD, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }));
  const ledBoardGeo = makeRoundedBox(L.lampW - 0.044 * S, L.lampH - 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const lensGeo = makeRoundedBox(L.lampW - 0.038 * S, L.lampH - 0.038 * S, 0.008 * S, 0.004 * S, 1, 2.2);
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW * 0.78, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  const collarGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.028 * S, 10);
  const knuckleGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.034 * S, 10);
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW + 0.016 * S, 0.014 * S, 0.048 * S, 0.005 * S, 1, 2.4));

  const lampOffsets = {};
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const armStartX = sgn * (L.boxW * 0.5 - 0.010 * S);
    const armEndX = sgn * L.armHalfSpan;

    const sideCollar = makeMesh(`yoke_root_collar_${side}`, collarGeo, matTrim);
    sideCollar.rotation.z = Math.PI * 0.5;
    sideCollar.position.set(sgn * (L.boxW * 0.5 + 0.006 * S), L.lampY, L.boxCenterZ + 0.008 * S);
    animGroup.add(sideCollar);

    makeStrutBetween(`yoke_arm_${side}`, [armStartX, L.lampY, L.boxCenterZ + 0.008 * S], [armEndX, L.lampY, L.lampZ - 0.012 * S], rArm, matSteel, { embed: 0.015 * S, parent: animGroup });

    const knuckle = makeMesh(`yoke_knuckle_${side}`, knuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(armEndX, L.lampY, L.lampZ - 0.012 * S);
    animGroup.add(knuckle);

    const lampPivot = markNamedPart(mountPivotAtLocal(`lamp_${side}_pivot`, animGroup, [armEndX, L.lampY, L.lampZ - 0.012 * S], {
      role: 'lamp_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-20, 65] },
      defaultOpenRatio: tiltAmount
    }));
    const lampOffset = makeOffsetGroup(lampPivot, `lamp_${side}_offset`, { rot: [L.tiltRad, 0, 0] });
    lampOffsets[side] = lampOffset;

    // U-bracket bridge from knuckle into rear of lamp housing
    makeStrutBetween(`lamp_yoke_bridge_${side}`, [0, 0, 0], [0, 0, 0.032 * S], 0.015 * S, matSteel, { embed: 0.010 * S, parent: lampOffset });

    const headCenterZ = 0.044 * S;
    const housing = markNamedPart(makeMesh(`lamp_housing_${side}`, lampHousingGeo, matBody));
    housing.position.set(0, 0, headCenterZ);
    lampOffset.add(housing);

    // Rear heatsink cooling fins (back_34 & top_down detail)
    for (const [fIdx, fy] of [[1, -0.036 * S], [2, -0.012 * S], [3, 0.012 * S], [4, 0.036 * S]]) {
      const fin = makeMesh(`lamp_heatsink_${side}_${fIdx}`, finGeo, matTrim);
      fin.position.set(0, fy, headCenterZ - L.lampD * 0.5 - 0.006 * S);
      lampOffset.add(fin);
    }

    // Recessed LED Emitter Core & Clear Front Lens
    const ledBoard = makeMesh(`lamp_led_array_${side}`, ledBoardGeo, matLedCore, false);
    ledBoard.position.set(0, 0, headCenterZ + L.lampD * 0.5 - 0.022 * S);
    lampOffset.add(ledBoard);

    const lens = makeMesh(`lamp_lens_${side}`, lensGeo, matGlass, false);
    lens.position.set(0, 0, headCenterZ + L.lampD * 0.5 - 0.008 * S);
    lampOffset.add(lens);

    // Optional Armored Visor Hood & Protective Wire Brush-Guard Cage
    if (L.hasProtectiveCage) {
      const hood = makeMesh(`lamp_visor_hood_${side}`, hoodGeo, matTrim);
      hood.position.set(0, L.lampH * 0.5 + 0.004 * S, headCenterZ + L.lampD * 0.36);
      lampOffset.add(hood);

      const cageZ = headCenterZ + L.lampD * 0.5 + 0.012 * S;
      const cageHW = L.lampW * 0.44;
      const cageHH = L.lampH * 0.42;
      const rBar = 0.0045 * S;
      for (const [bIdx, by] of [[1, -cageHH * 0.45], [2, cageHH * 0.45]]) {
        makeStrutBetween(`lamp_cage_h_${side}_${bIdx}`, [-cageHW, by, cageZ], [cageHW, by, cageZ], rBar, matSteel, { embed: 0.004 * S, parent: lampOffset });
      }
      for (const [vIdx, vx] of [[1, -cageHW * 0.92], [2, 0], [3, cageHW * 0.92]]) {
        makeStrutBetween(`lamp_cage_v_${side}_${vIdx}`, [vx, -cageHH, cageZ], [vx, cageHH, cageZ], rBar, matSteel, { embed: 0.004 * S, parent: lampOffset });
      }
      // Side standoffs anchoring cage back into housing bezel
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          makeStrutBetween(`lamp_cage_post_${side}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
            [sx * cageHW * 0.92, sy * cageHH * 0.85, headCenterZ + L.lampD * 0.38],
            [sx * cageHW * 0.92, sy * cageHH * 0.85, cageZ],
            rBar * 1.15, matSteel, { embed: 0.004 * S, parent: lampOffset }
          );
        }
      }
    }

    addSocket(`beam_${side}`, lampOffset, [0, 0, headCenterZ + L.lampD * 0.5 + 0.016 * S], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_muzzle']
    });
    addAutoCollider(lampOffset, {
      name: `col_lamp_${side}`,
      type: 'box',
      parentNode: lampOffset,
      layer: 'prop'
    });
  }
  lampHousingGeo.dispose();
  ledBoardGeo.dispose();
  lensGeo.dispose();
  finGeo.dispose();
  collarGeo.dispose();
  knuckleGeo.dispose();
  hoodGeo.dispose();

  // 7. Lower Articulated PIR Motion Sensor Pod
  makeStrutBetween('sensor_stalk', [0, L.boxBotY + 0.012 * S, L.boxCenterZ + 0.016 * S], [0, L.sensorY + 0.022 * S, L.sensorZ - 0.008 * S], 0.017 * S, matSteel, { embed: 0.012 * S, parent: animGroup });

  const sensorPivot = markNamedPart(mountPivotAtLocal('sensor_pivot', animGroup, [0, L.sensorY + 0.022 * S, L.sensorZ - 0.008 * S], {
    role: 'pir_sensor_aim',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-25, 35], y: [-55, 55] }
  }));
  const sensorOffset = makeOffsetGroup(sensorPivot, 'sensor_aim_offset', { rot: [0.16, 0, 0] });

  const sensorBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sensorW, L.sensorH, L.sensorD, 0.016 * S, 2, smooth, 0.92));
  const sensorBody = markNamedPart(makeMesh('pir_sensor_body', sensorBodyGeo, matTrim));
  sensorBody.position.set(0, -0.022 * S, 0.012 * S);
  sensorOffset.add(sensorBody);
  sensorBodyGeo.dispose();

  // Closed watertight Fresnel PIR dome via makeLatheProfile
  const rDome = 0.036 * S;
  const domePairs = [
    [0, 0],
    [rDome, 0],
    [rDome * 0.96, 0.012 * S],
    [rDome * 0.80, 0.026 * S],
    [rDome * 0.48, 0.036 * S],
    [0, 0.040 * S]
  ];
  const domeGeo = makeLatheProfile(domePairs, 16);
  const domeMesh = markNamedPart(makeMesh('pir_fresnel_dome', domeGeo, matPirDome, false));
  domeMesh.rotation.x = Math.PI * 0.5;
  domeMesh.position.set(0, -0.022 * S, 0.012 * S + L.sensorD * 0.44);
  sensorOffset.add(domeMesh);
  domeGeo.dispose();

  const domeBezelGeo = new THREE.TorusGeometry(rDome * 1.02, 0.007 * S, 8, 16);
  const domeBezel = makeMesh('pir_dome_bezel', domeBezelGeo, matSteel);
  domeBezel.position.set(0, -0.022 * S, 0.012 * S + L.sensorD * 0.46);
  sensorOffset.add(domeBezel);
  domeBezelGeo.dispose();

  const rLed = 0.008 * S;
  const statusBeadGeo = new THREE.SphereGeometry(rLed, 8, 6);
  const statusBead = makeMesh('pir_armed_led', statusBeadGeo, matStatusLed, false);
  statusBead.position.set(L.sensorW * 0.34, -0.004 * S, 0.012 * S + L.sensorD * 0.50);
  sensorOffset.add(statusBead);
  statusBeadGeo.dispose();

  const rDial = 0.010 * S;
  const dialGeo = new THREE.CylinderGeometry(rDial, rDial, 0.012 * S, 8);
  for (const [dIdx, dx] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    const dial = makeMesh(`pir_sensitivity_dial_${dIdx}`, dialGeo, matSteel);
    dial.position.set(dx, -0.022 * S - L.sensorH * 0.5 - 0.003 * S, 0.010 * S);
    sensorOffset.add(dial);
  }
  dialGeo.dispose();

  // 8. Top Socket & Primary Collider
  const topSocketY = L.hasProtectiveCage ? (L.boxTopY + 0.048 * S) : L.boxTopY;
  addSocket('top_stack', animGroup, [0, topSocketY, L.boxCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider([plateMesh, boxMesh, sensorBody], {
    name: 'col_mount_body',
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