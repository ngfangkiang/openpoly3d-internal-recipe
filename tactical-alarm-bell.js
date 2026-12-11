// Asset: tactical_alarm_bell | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'tactical_alarm_bell',
  name: 'Tactical Alarm Bell',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_wall', 'triggerable_alarm', 'audio_visual_signifier', 'customizable_colorway'],
  sceneTags: ['tactical', 'alarm', 'bell', 'security', 'trigger', 'military', 'industrial', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top conduit port for attaching wall-mounted strobe beacons, sirens, or pipe runs',
    interior_socket: 'Center front bell face for acoustic shockwave rings or alert status VFX',
    wall_mount: 'Rear mounting plate flush plane for snapping onto bunker or corridor walls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_alert',
      options: ['crimson_alert', 'olive_bunker', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Bunker Alarm',
      values: { colorway: 'crimson_alert', accentColor: '', bellDiameter: 0.36, hasProtectiveCage: true, hasStrobeBeacon: true, triggered: false, nightMode: false }
    },
    compact_min: {
      label: 'Compact Uncaged Gong',
      values: { colorway: 'olive_bunker', accentColor: '', bellDiameter: 0.26, hasProtectiveCage: false, hasStrobeBeacon: false, triggered: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Hazard Siren Bell',
      values: { colorway: 'hazard_amber', accentColor: '', bellDiameter: 0.48, hasProtectiveCage: true, hasStrobeBeacon: true, triggered: true, nightMode: false }
    },
    night_or_state: {
      label: 'Red Alert Night Strobe',
      values: { colorway: 'crimson_alert', accentColor: '#FF2A3C', bellDiameter: 0.38, hasProtectiveCage: true, hasStrobeBeacon: true, triggered: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Gong with Beacon',
      values: { colorway: 'olive_bunker', accentColor: '#FF9E2C', bellDiameter: 0.42, hasProtectiveCage: false, hasStrobeBeacon: true, triggered: false, nightMode: false }
    }
  },
  relatedAssets: [
    'tactical_pull_station',
    'bunker_wall_strobe',
    'armored_junction_box',
    'security_keypad_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_alert', 'olive_bunker', 'hazard_amber'], 'crimson_alert');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellDiameter = clamp(options.bellDiameter, 0.26, 0.48, 0.36);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const triggered = Boolean(options.triggered);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bellDiameter, hasProtectiveCage, hasStrobeBeacon, triggered, nightMode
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
    crimson_alert: { bell: '#C93B4B', housing: '#3A414A', plate: '#525964', brass: '#D4A24C', rubber: '#282D34', emissive: '#FF3B30', glass: '#FF8A80' },
    olive_bunker:  { bell: '#4F6A4A', housing: '#333A34', plate: '#5A6358', brass: '#CFA44C', rubber: '#262A26', emissive: '#FF9E2C', glass: '#FFD180' },
    hazard_amber:  { bell: '#E09A28', housing: '#2E333B', plate: '#4A515C', brass: '#B8C4D0', rubber: '#22262C', emissive: '#00E5FF', glass: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_alert;
  const emissiveHex = resolveHex(accentColor, pal.emissive);
  const dayGlow = triggered ? 0.85 : 0.20;
  const nightGlow = triggered ? 1.55 : 1.15;

  const S = bellDiameter / 0.36;
  const rBell = bellDiameter * 0.5;
  const gasketD = 0.008 * S;
  const plateW = Math.max(0.32 * S, bellDiameter * 1.14);
  const plateH = Math.max(0.48 * S, bellDiameter * 1.54);
  const plateD = 0.028 * S;
  const plateFrontZ = gasketD + plateD;
  const boxW = plateW * 0.64;
  const boxH = plateH * 0.34;
  const boxD = 0.112 * S;
  const bellCenterY = plateH * 0.155;
  const boxCenterY = -plateH * 0.275;
  const bellBaseZ = plateFrontZ + 0.036 * S;
  const bellDepth = rBell * 0.52;
  const strikerPivotY = boxCenterY + boxH * 0.42;
  const strikerPivotZ = plateFrontZ + boxD * 0.56;
  const strikerArmLen = Math.max(0.05 * S, (bellCenterY - rBell) - strikerPivotY + 0.024 * S);
  const leverPivotX = boxW * 0.5 + 0.012 * S;
  const leverPivotY = boxCenterY + 0.008 * S;
  const leverPivotZ = plateFrontZ + boxD * 0.48;
  const strobeBaseY = plateH * 0.5 - 0.010 * S;
  const strobeH = 0.145 * S;
  const strobeTopY = strobeBaseY + strobeH;

  const L = strictLayout({
    S, rBell, gasketD, plateW, plateH, plateD, plateFrontZ,
    boxW, boxH, boxD, bellCenterY, boxCenterY, bellBaseZ, bellDepth,
    strikerPivotY, strikerPivotZ, strikerArmLen,
    leverPivotX, leverPivotY, leverPivotZ,
    strobeBaseY, strobeH, strobeTopY
  });

  const matBell = makeMat('mat_alarm_bell', 'primary_surface', {
    color: pal.bell, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matHousing = makeMat('mat_alarm_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.65,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPlate = makeMat('mat_alarm_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.72, metalness: 0.24,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_alarm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_alarm_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_alarm_emissive', 'emissive_core', {
    color: emissiveHex, roughness: 0.14, metalness: 0.12,
    emissive: emissiveHex, emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: emissiveHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: emissiveHex, nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_alarm_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_alert;
    const eHex = rHex(applied.accentColor, p.emissive);
    const isTrig = Boolean(applied.triggered);
    if (matByName.mat_alarm_bell) matByName.mat_alarm_bell.color.set(p.bell);
    if (matByName.mat_alarm_housing) matByName.mat_alarm_housing.color.set(p.housing);
    if (matByName.mat_alarm_plate) matByName.mat_alarm_plate.color.set(p.plate);
    if (matByName.mat_alarm_brass) matByName.mat_alarm_brass.color.set(p.brass);
    if (matByName.mat_alarm_glass) matByName.mat_alarm_glass.color.set(p.glass);
    if (matByName.mat_alarm_emissive) {
      matByName.mat_alarm_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_alarm_emissive, eHex, isTrig ? 0.85 : 0.20);
      setNightEmissive(matByName.mat_alarm_emissive, eHex, isTrig ? 1.55 : 1.15);
    }
  });

  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const ch = 0.048 * S;
  const platePts = [
    [-hw + ch, hh], [hw - ch, hh], [hw, hh - ch], [hw, -hh + ch],
    [hw - ch, -hh], [-hw + ch, -hh], [-hw, -hh + ch], [-hw, hh - ch]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('alarm_back_plate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, L.gasketD + L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const gasketGeo = makeBeveledExtrude(
    platePts.map(([px, py]) => [px * 0.94, py * 0.95]),
    L.gasketD + 0.004 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  const gasketMesh = makeMesh('alarm_wall_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plateH * 0.68, 0.022 * S, 0.005 * S, 1, 2.5));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rib = makeMesh(`plate_side_rib_${tag}`, ribGeo, matHousing);
    rib.position.set(sx * (hw - 0.028 * S), 0.02 * S, L.plateFrontZ + 0.004 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rWasher = 0.020 * S;
  const rBolt = 0.013 * S;
  const washerGeo = makeLatheProfile([[0, 0], [rWasher, 0], [rWasher, 0.006 * S], [0, 0.006 * S]], 12);
  const boltPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    boltPts.push([Math.cos(a) * rBolt, Math.sin(a) * rBolt]);
  }
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  for (const [ix, sx] of [['l', 1], ['r', -1]]) {
    for (const [iy, sy] of [['t', 1], ['b', -1]]) {
      const bx = sx * (hw - 0.048 * S);
      const by = sy * (hh - 0.048 * S);
      const washer = makeMesh(`mount_washer_${ix}_${iy}`, washerGeo, matHousing);
      washer.rotation.x = Math.PI / 2;
      washer.position.set(bx, by, L.plateFrontZ - 0.002 * S);
      animGroup.add(washer);

      const bolt = makeMesh(`mount_bolt_${ix}_${iy}`, boltGeo, matBrass);
      bolt.position.set(bx, by, L.plateFrontZ + 0.008 * S);
      animGroup.add(bolt);
    }
  }
  washerGeo.dispose();
  boltGeo.dispose();

  const standoffGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.016 * S], [0.042 * S, 0.022 * S],
    [0.042 * S, 0.054 * S], [0.050 * S, 0.060 * S], [0, 0.060 * S]
  ], 18);
  const standoff = makeMesh('bell_standoff_hub', standoffGeo, matHousing);
  standoff.rotation.x = Math.PI / 2;
  standoff.position.set(0, L.bellCenterY, L.plateFrontZ - 0.010 * S);
  animGroup.add(standoff);
  standoffGeo.dispose();

  const bellProfile = [
    [0, 0.008 * S],
    [L.rBell * 0.86, 0.008 * S],
    [L.rBell * 0.94, 0.0],
    [L.rBell * 1.00, 0.010 * S],
    [L.rBell * 1.01, 0.024 * S],
    [L.rBell * 0.96, L.bellDepth * 0.34],
    [L.rBell * 0.82, L.bellDepth * 0.66],
    [L.rBell * 0.56, L.bellDepth * 0.90],
    [L.rBell * 0.32, L.bellDepth * 0.99],
    [L.rBell * 0.24, L.bellDepth * 0.95],
    [0, L.bellDepth * 0.95]
  ];
  const bellGeo = makeLatheProfile(bellProfile, 32, null, 45);
  const bellMesh = markNamedPart(makeMesh('alarm_gong_dome', bellGeo, matBell));
  bellMesh.rotation.x = Math.PI / 2;
  bellMesh.position.set(0, L.bellCenterY, L.bellBaseZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const rCapWasher = 0.036 * S;
  const capWasherGeo = makeLatheProfile([[0, 0], [rCapWasher, 0], [rCapWasher, 0.010 * S], [rCapWasher * 0.78, 0.014 * S], [0, 0.014 * S]], 18);
  const capWasher = makeMesh('bell_center_washer', capWasherGeo, matHousing);
  capWasher.rotation.x = Math.PI / 2;
  capWasher.position.set(0, L.bellCenterY, L.bellBaseZ + L.bellDepth * 0.92);
  animGroup.add(capWasher);
  capWasherGeo.dispose();

  const rNut = 0.024 * S;
  const nutPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    nutPts.push([Math.cos(a) * rNut, Math.sin(a) * rNut]);
  }
  const nutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nutPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
  const capNut = markNamedPart(makeMesh('bell_center_nut', nutGeo, matBrass));
  capNut.position.set(0, L.bellCenterY, L.bellBaseZ + L.bellDepth * 0.96 + 0.010 * S);
  animGroup.add(capNut);
  nutGeo.dispose();

  const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.014 * S, 2, 2.55, 0.96));
  const boxMesh = markNamedPart(makeMesh('solenoid_junction_box', boxGeo, matHousing));
  boxMesh.position.set(0, L.boxCenterY, L.plateFrontZ + L.boxD * 0.5 - 0.010 * S);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const boxFrontZ = L.plateFrontZ + L.boxD - 0.010 * S;
  const panelGeo = makeRecessedPanel(L.boxW * 0.80, L.boxH * 0.64, 0.020 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const panelMesh = makeMesh('junction_front_panel', panelGeo, matPlate);
  panelMesh.position.set(0, L.boxCenterY - 0.004 * S, boxFrontZ + 0.008 * S);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const matStencil = makeCanvasDecal('mat_alarm_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E09A28';
    for (let x = -h; x < w + h; x += 26) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 12, 0);
      ctx2d.lineTo(x - 4, 18);
      ctx2d.lineTo(x - 16, 18);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18);
      ctx2d.lineTo(x + 12, h - 18);
      ctx2d.lineTo(x - 4, h);
      ctx2d.lineTo(x - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALARM // SEC-04', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('junction_warning_stencil', panelMesh, matStencil, [L.boxW * 0.62, L.boxH * 0.42], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0.014 * S, 0.014 * S], [0, 0.014 * S]], 14);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(-L.boxW * 0.36, L.boxCenterY + L.boxH * 0.34, boxFrontZ - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCore = makeMesh('status_led_core', new THREE.SphereGeometry(0.011 * S, 10, 8), matEmissive, false);
  ledCore.position.set(-L.boxW * 0.36, L.boxCenterY + L.boxH * 0.34, boxFrontZ + 0.010 * S);
  animGroup.add(ledCore);

  const glandGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.017 * S, 0.022 * S],
    [0.017 * S, 0.040 * S], [0.012 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  for (const [idx, gx] of [[1, -L.boxW * 0.24], [2, L.boxW * 0.24]]) {
    const gland = makeMesh(`bottom_cable_gland_${idx}`, glandGeo, matBrass);
    gland.rotation.x = Math.PI;
    gland.position.set(gx, L.boxCenterY - L.boxH * 0.5 + 0.008 * S, L.plateFrontZ + L.boxD * 0.45);
    animGroup.add(gland);
  }
  glandGeo.dispose();

  const conduitPts = [
    [-L.boxW * 0.5 + 0.010 * S, L.boxCenterY + 0.012 * S, L.plateFrontZ + L.boxD * 0.44],
    [-L.boxW * 0.5 - 0.036 * S, L.boxCenterY + 0.012 * S, L.plateFrontZ + L.boxD * 0.44],
    [-L.boxW * 0.5 - 0.044 * S, L.boxCenterY + 0.070 * S, L.plateFrontZ + 0.030 * S],
    [-L.boxW * 0.5 - 0.036 * S, L.bellCenterY - L.rBell * 0.48, L.plateFrontZ + 0.024 * S],
    [-L.rBell * 0.42, L.bellCenterY - L.rBell * 0.44, L.plateFrontZ - 0.006 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.015 * S, 18, 10, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('side_armored_conduit', conduitGeo, matBrass));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const conduitClampGeo = makeRoundedBox(0.022 * S, 0.038 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  const conduitClamp = makeMesh('conduit_mount_clamp', conduitClampGeo, matHousing);
  conduitClamp.position.set(-L.boxW * 0.5 - 0.038 * S, (L.boxCenterY + L.bellCenterY) * 0.5, L.plateFrontZ + 0.014 * S);
  animGroup.add(conduitClamp);
  conduitClampGeo.dispose();

  const strikerPivot = markNamedPart(mountPivotAtLocal('striker_pivot', animGroup, [0, L.strikerPivotY, L.strikerPivotZ], {
    role: 'striker_hammer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 28] }
  }));
  const strikerOffset = makeOffsetGroup(strikerPivot, 'striker_offset', { rot: [0, 0, triggered ? 0.24 : 0] });

  const bootGeo = makeLatheProfile([
    [0, -0.018 * S], [0.024 * S, -0.018 * S], [0.022 * S, 0.006 * S],
    [0.016 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const strikerBoot = makeMesh('striker_dust_boot', bootGeo, matRubber);
  strikerOffset.add(strikerBoot);
  bootGeo.dispose();

  const armTopZ = (L.bellBaseZ + 0.018 * S) - L.strikerPivotZ;
  const strikerArm = makeStrutBetween(
    'striker_hammer_arm',
    [0, -0.006 * S, 0],
    [0, L.strikerArmLen, armTopZ],
    [0.009 * S, 0.008 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 10, parent: strikerOffset }
  );
  markNamedPart(strikerArm);

  const rHead = 0.024 * S;
  const headGeo = makeLatheProfile([
    [0, -rHead * 0.85], [rHead * 0.72, -rHead * 0.78], [rHead, -rHead * 0.32],
    [rHead, rHead * 0.32], [rHead * 0.72, rHead * 0.78], [0, rHead * 0.85]
  ], 16);
  const strikerHead = markNamedPart(makeMesh('striker_mallet_head', headGeo, matBrass));
  strikerHead.position.set(0, L.strikerArmLen + 0.004 * S, armTopZ);
  strikerOffset.add(strikerHead);
  headGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: triggered ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [triggered ? 0.92 : 0, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.020 * S], [0.026 * S, -0.020 * S], [0.026 * S, 0.018 * S],
    [0.020 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const leverHub = makeMesh('lever_trunnion_hub', hubGeo, matBrass);
  leverHub.rotation.z = -Math.PI / 2;
  leverOffset.add(leverHub);
  hubGeo.dispose();

  makeStrutBetween(
    'lever_throw_arm',
    [0.004 * S, 0, 0],
    [0.036 * S, 0.068 * S, 0.056 * S],
    [0.009 * S, 0.008 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 10, parent: leverOffset }
  );

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.4));
  const leverGrip = markNamedPart(makeMesh('lever_pull_handle', gripGeo, matBell));
  leverGrip.position.set(0.036 * S, 0.072 * S, 0.058 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const gripCapGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`lever_grip_cap_${tag}`, gripCapGeo, matRubber);
    cap.position.set(0.036 * S + sx * 0.032 * S, 0.072 * S, 0.058 * S);
    leverOffset.add(cap);
  }
  gripCapGeo.dispose();

  if (hasProtectiveCage) {
    const rRing = L.rBell + 0.030 * S;
    const cageZ = L.bellBaseZ + L.bellDepth + 0.034 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.008 * S, 8, 28);
    const cageBaseRing = markNamedPart(makeMesh('cage_base_ring', ringGeo, matHousing));
    cageBaseRing.position.set(0, L.bellCenterY, L.plateFrontZ + 0.010 * S);
    animGroup.add(cageBaseRing);
    ringGeo.dispose();

    const frontHoopGeo = new THREE.TorusGeometry(L.rBell * 0.56, 0.007 * S, 8, 24);
    const frontHoop = makeMesh('cage_front_hoop', frontHoopGeo, matHousing);
    frontHoop.position.set(0, L.bellCenterY, cageZ);
    animGroup.add(frontHoop);
    frontHoopGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5));
    const ribAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < ribAngles.length; i++) {
      const a = ribAngles[i];
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribPts = [
        [ca * rRing, L.bellCenterY + sa * rRing, L.plateFrontZ - 0.004 * S],
        [ca * (rRing + 0.006 * S), L.bellCenterY + sa * (rRing + 0.006 * S), L.bellBaseZ + L.bellDepth * 0.48],
        [ca * (L.rBell * 0.84), L.bellCenterY + sa * (L.rBell * 0.84), L.bellBaseZ + L.bellDepth * 0.96],
        [ca * (L.rBell * 0.54), L.bellCenterY + sa * (L.rBell * 0.54), cageZ]
      ];
      const cRibGeo = makeTaperedTube(ribPts, 0.0075 * S, 14, 8, { capEnds: true });
      const cRib = makeMesh(`cage_guard_rib_${i + 1}`, cRibGeo, matHousing);
      animGroup.add(cRib);
      cRibGeo.dispose();

      const cClamp = makeMesh(`cage_clamp_${i + 1}`, clampGeo, matBrass);
      cClamp.position.set(ca * rRing, L.bellCenterY + sa * rRing, L.plateFrontZ + 0.006 * S);
      cClamp.rotation.z = a;
      animGroup.add(cClamp);
    }
    clampGeo.dispose();
  }

  if (hasStrobeBeacon) {
    const strobeZ = L.plateFrontZ + 0.044 * S;
    const neckGeo = makeLatheProfile([
      [0, -0.018 * S], [0.032 * S, -0.018 * S], [0.032 * S, 0.016 * S],
      [0.056 * S, 0.028 * S], [0.058 * S, 0.048 * S], [0, 0.048 * S]
    ], 18);
    const strobeBase = markNamedPart(makeMesh('strobe_beacon_base', neckGeo, matHousing));
    strobeBase.position.set(0, L.strobeBaseY, strobeZ);
    animGroup.add(strobeBase);
    neckGeo.dispose();

    const mountFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.072 * S, 0.008 * S, 1, 2.5));
    const mountFlange = makeMesh('strobe_wall_bracket', mountFlangeGeo, matHousing);
    mountFlange.position.set(0, L.strobeBaseY + 0.014 * S, L.plateFrontZ + 0.014 * S);
    animGroup.add(mountFlange);
    mountFlangeGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const strobeCore = markNamedPart(makeMesh('strobe_emitter_core', coreGeo, matEmissive, false));
    strobeCore.scale.set(1.0, 1.35, 1.0);
    strobeCore.position.set(0, L.strobeBaseY + 0.086 * S, strobeZ);
    animGroup.add(strobeCore);
    coreGeo.dispose();

    const rDome = 0.046 * S;
    const domeGeo = makeLatheProfile([
      [0, 0], [rDome, 0], [rDome, 0.054 * S], [rDome * 0.86, 0.080 * S],
      [rDome * 0.54, 0.094 * S], [0, 0.098 * S]
    ], 22);
    const strobeDome = markNamedPart(makeMesh('strobe_fresnel_dome', domeGeo, matGlass, false));
    strobeDome.position.set(0, L.strobeBaseY + 0.044 * S, strobeZ);
    animGroup.add(strobeDome);
    domeGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(rDome * 0.72, 0.006 * S, 8, 18);
    const capRing = makeMesh('strobe_guard_cap', capRingGeo, matBrass);
    capRing.rotation.x = Math.PI / 2;
    capRing.position.set(0, L.strobeTopY - 0.006 * S, strobeZ);
    animGroup.add(capRing);
    capRingGeo.dispose();

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `strobe_guard_bar_${tag}`,
        [sx * (rDome + 0.006 * S), L.strobeBaseY + 0.036 * S, strobeZ],
        [sx * (rDome * 0.72), L.strobeTopY - 0.006 * S, strobeZ],
        0.0055 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, hasStrobeBeacon ? L.strobeTopY : L.plateH * 0.5, L.plateFrontZ + 0.044 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bellCenterY, L.bellBaseZ + L.bellDepth + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_alarm_body',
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