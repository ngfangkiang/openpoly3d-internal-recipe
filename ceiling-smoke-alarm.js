// Asset: ceiling_smoke_alarm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Ceiling-mounted interactive smoke alarm with hinged service housing, 360° smoke louvers, recessed battery/PCB bay, test button, LED, and optional conduit mount & strobe beacon.

export const meta = {
  id: 'ceiling_smoke_alarm',
  name: 'Ceiling Smoke Alarm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'openable_container', 'alarm_trigger', 'customizable_colorway'],
  sceneTags: ['smoke_alarm', 'ceiling', 'safety', 'sensor', 'trigger', 'interior', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed battery and sensor bay inside the smoke alarm housing',
    top_stack: 'Center face of the smoke alarm dome for status or alert VFX signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'commercial_white',
      options: ['commercial_white', 'industrial_red', 'stealth_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    alarmDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasConduitMount: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrobeBeacon: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Commercial Ceiling Alarm',
      values: { colorway: 'commercial_white', accentColor: '', alarmDiameter: 0.28, hasConduitMount: true, hasStrobeBeacon: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stealth Detector',
      values: { colorway: 'stealth_graphite', accentColor: '', alarmDiameter: 0.22, hasConduitMount: false, hasStrobeBeacon: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Industrial Fire Strobe (Open)',
      values: { colorway: 'industrial_red', accentColor: '', alarmDiameter: 0.36, hasConduitMount: true, hasStrobeBeacon: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Active Fire Alert',
      values: { colorway: 'commercial_white', accentColor: '#FF3B30', alarmDiameter: 0.30, hasConduitMount: true, hasStrobeBeacon: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Service Mode Strobe Unit',
      values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', alarmDiameter: 0.26, hasConduitMount: false, hasStrobeBeacon: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'fire_pull_station',
    'ceiling_sprinkler_head',
    'emergency_exit_sign',
    'wall_fire_extinguisher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['commercial_white', 'industrial_red', 'stealth_graphite'], 'commercial_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const alarmDiameter = clamp(options.alarmDiameter, 0.22, 0.36, 0.28);
  const hasConduitMount = options.hasConduitMount !== undefined ? Boolean(options.hasConduitMount) : true;
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, alarmDiameter, hasConduitMount, hasStrobeBeacon, openAmount, nightMode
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
    commercial_white: { shell: '#ECEAE4', trim: '#464E59', metal: '#B8C4D0', button: '#D9483B', led: '#3FB950', alarmLed: '#FF3B30' },
    industrial_red:   { shell: '#C93B3B', trim: '#343A44', metal: '#A6B2C0', button: '#F2B83B', led: '#FF9E2C', alarmLed: '#FF3B30' },
    stealth_graphite: { shell: '#3C434E', trim: '#252A32', metal: '#8F9AA8', button: '#E05A47', led: '#00E5FF', alarmLed: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.commercial_white;
  const dayLedHex = resolveHex(accentColor, pal.led);
  const nightLedHex = resolveHex(accentColor, pal.alarmLed);

  const S = alarmDiameter / 0.28;
  const rBase = alarmDiameter * 0.5;
  const boxH = hasConduitMount ? 0.044 * S : 0;
  const baseY0 = hasConduitMount ? boxH - 0.008 * S : 0;
  const baseH = 0.032 * S;
  const baseTopY = baseY0 + baseH;
  const cavityFloorY = baseY0 + 0.009 * S;
  const hingeY = baseTopY;
  const hingeZ = -rBase * 0.94;
  const lidCenterZ = -hingeZ;
  const rLid = rBase * 0.98;
  const louverH = 0.024 * S;
  const domeH = 0.042 * S;
  const lidTotalH = louverH + domeH;
  const rTopFlat = rLid * 0.62;
  const L = strictLayout({
    S, rBase, boxH, baseY0, baseH, baseTopY, cavityFloorY,
    hingeY, hingeZ, lidCenterZ, rLid, louverH, domeH, lidTotalH, rTopFlat,
    hasConduitMount, hasStrobeBeacon
  });

  const matShell = makeMat('mat_alarm_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_alarm_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_alarm_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_alarm_pcb', 'secondary_trim', {
    color: '#2E6F40',
    roughness: 0.54,
    metalness: 0.08
  });
  const matButton = makeMat('mat_alarm_button', 'cloth_accent', {
    color: pal.button,
    roughness: 0.58,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_alarm_glass', 'glass_clear', {
    color: '#DFF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_alarm_led', 'emissive_core', {
    color: nightMode ? nightLedHex : dayLedHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: nightMode ? nightLedHex : dayLedHex,
    emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: dayLedHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: nightLedHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.commercial_white;
    const dHex = rHex(applied.accentColor, p.led);
    const nHex = rHex(applied.accentColor, p.alarmLed);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_alarm_shell) matByName.mat_alarm_shell.color.set(p.shell);
    if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
    if (matByName.mat_alarm_metal) matByName.mat_alarm_metal.color.set(p.metal);
    if (matByName.mat_alarm_button) matByName.mat_alarm_button.color.set(p.button);
    if (matByName.mat_alarm_led) {
      matByName.mat_alarm_led.color.set(isNight ? nHex : dHex);
      setDayEmissive(matByName.mat_alarm_led, dHex, 0.25);
      setNightEmissive(matByName.mat_alarm_led, nHex, 1.65);
    }
  });

  const radialSeg = lodSeg(24, 14);

  if (L.hasConduitMount) {
    const rBox = L.rBase * 0.72;
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * rBox, Math.sin(a) * rBox]);
    }
    const boxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.boxH, 0.005 * L.S, {
      axis: 'y', cornerRadius: 0.008 * L.S, bevelSegments: 2
    }));
    const boxMesh = markNamedPart(makeMesh('alarm_junction_box', boxGeo, matMetal));
    boxMesh.position.set(0, L.boxH * 0.5, 0);
    animGroup.add(boxMesh);
    boxGeo.dispose();

    const conduitGeo = makeTaperedTube(
      [[0, L.boxH * 0.52, -rBox * 0.72], [0, L.boxH * 0.52, -L.rBase * 1.18]],
      [0.015 * L.S, 0.015 * L.S],
      lodSeg(8, 6), lodSeg(12, 8), { capEnds: true }
    );
    const conduitMesh = markNamedPart(makeMesh('alarm_conduit_pipe', conduitGeo, matMetal));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [0.022 * L.S, 0], [0.024 * L.S, 0.004 * L.S], [0.024 * L.S, 0.014 * L.S],
      [0.022 * L.S, 0.018 * L.S], [0, 0.018 * L.S]
    ], lodSeg(12, 8));
    const collarMesh = makeMesh('alarm_conduit_collar', collarGeo, matBrass);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, L.boxH * 0.52, -rBox * 0.90);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * L.S, 0.012 * L.S, 0.036 * L.S, 0.004 * L.S, 2, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.007 * L.S, 0.007 * L.S, 0.010 * L.S, 6);
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`alarm_mount_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
      ear.position.set(sx * (rBox + 0.012 * L.S), 0.006 * L.S, 0);
      animGroup.add(ear);

      const bolt = makeMesh(`alarm_mount_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.position.set(sx * (rBox + 0.020 * L.S), 0.013 * L.S, 0);
      animGroup.add(bolt);
    }
    earGeo.dispose();
    boltGeo.dispose();
  }

  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rBase * 1.02, 0], [L.rBase * 1.02, 0.006 * L.S], [L.rBase * 0.98, 0.009 * L.S], [0, 0.009 * L.S]
  ], radialSeg);
  const gasketMesh = makeMesh('alarm_base_gasket', gasketGeo, matTrim);
  gasketMesh.position.set(0, L.baseY0, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, 0.004 * L.S],
    [L.rBase * 0.96, 0.004 * L.S],
    [L.rBase, 0.009 * L.S],
    [L.rBase, L.baseH - 0.004 * L.S],
    [L.rBase * 0.96, L.baseH],
    [L.rBase * 0.86, L.baseH],
    [L.rBase * 0.84, 0.009 * L.S],
    [0, 0.009 * L.S]
  ], radialSeg);
  const baseMesh = markNamedPart(makeMesh('alarm_base_plate', baseGeo, matShell));
  baseMesh.position.set(0, L.baseY0, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rPcb = L.rBase * 0.72;
  const pcbPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    pcbPts.push([Math.cos(a) * rPcb, Math.sin(a) * rPcb]);
  }
  const pcbGeo = makeBeveledExtrude(pcbPts, 0.005 * L.S, 0.0015 * L.S, { axis: 'y', cornerRadius: 0.006 * L.S, bevelSegments: 1 });
  const pcbMesh = markNamedPart(makeMesh('alarm_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.cavityFloorY + 0.002 * L.S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.016 * L.S, 0.062 * L.S, 0.003 * L.S, 2, 2.6));
  const battMesh = markNamedPart(makeMesh('alarm_battery_body', battGeo, matTrim));
  battMesh.position.set(-L.rBase * 0.30, L.cavityFloorY + 0.011 * L.S, 0.006 * L.S);
  animGroup.add(battMesh);
  battGeo.dispose();

  const battCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * L.S, 0.014 * L.S, 0.014 * L.S, 0.002 * L.S, 1, 2.5));
  const battCap = makeMesh('alarm_battery_cap', battCapGeo, matBrass);
  battCap.position.set(-L.rBase * 0.30, L.cavityFloorY + 0.011 * L.S, 0.040 * L.S);
  animGroup.add(battCap);
  battCapGeo.dispose();

  const battStrapGeo = makeRoundedBox(0.044 * L.S, 0.004 * L.S, 0.014 * L.S, 0.0015 * L.S, 1, 2.4);
  const battStrap = makeMesh('alarm_battery_strap', battStrapGeo, matMetal);
  battStrap.position.set(-L.rBase * 0.30, L.cavityFloorY + 0.019 * L.S, 0.006 * L.S);
  animGroup.add(battStrap);
  battStrapGeo.dispose();

  const piezoGeo = makeLatheProfile([
    [0, 0], [0.028 * L.S, 0], [0.028 * L.S, 0.006 * L.S], [0.024 * L.S, 0.008 * L.S], [0, 0.008 * L.S]
  ], lodSeg(16, 10));
  const piezoMesh = markNamedPart(makeMesh('alarm_piezo_disc', piezoGeo, matBrass));
  piezoMesh.position.set(L.rBase * 0.30, L.cavityFloorY + 0.004 * L.S, 0.016 * L.S);
  animGroup.add(piezoMesh);
  piezoGeo.dispose();

  const chamberGeo = makeLatheProfile([
    [0, 0], [0.026 * L.S, 0], [0.026 * L.S, 0.014 * L.S], [0.022 * L.S, 0.016 * L.S], [0, 0.016 * L.S]
  ], lodSeg(14, 10));
  const chamberMesh = makeMesh('alarm_optical_chamber', chamberGeo, matTrim);
  chamberMesh.position.set(L.rBase * 0.16, L.cavityFloorY + 0.004 * L.S, -L.rBase * 0.32);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const chipGeo = makeRoundedBox(0.020 * L.S, 0.006 * L.S, 0.020 * L.S, 0.0015 * L.S, 1, 2.5);
  const chipMesh = makeMesh('alarm_ic_chip', chipGeo, matTrim);
  chipMesh.position.set(0.004 * L.S, L.cavityFloorY + 0.006 * L.S, 0.042 * L.S);
  animGroup.add(chipMesh);
  chipGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.010 * L.S], [0.008 * L.S, -0.010 * L.S], [0.008 * L.S, 0.010 * L.S], [0, 0.010 * L.S]
  ], lodSeg(10, 6));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`alarm_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * 0.024 * L.S, L.hingeY, L.hingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * L.S, 0.014 * L.S, 0.016 * L.S, 0.003 * L.S, 1, 2.6));
  const latchMesh = makeMesh('alarm_latch_catch', latchGeo, matMetal);
  latchMesh.position.set(0, L.baseTopY - 0.002 * L.S, L.rBase * 0.94);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });

  const collarWallGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 0.88, 0],
    [L.rLid * 0.86, L.louverH],
    [0, L.louverH]
  ], radialSeg);
  const collarWallMesh = markNamedPart(makeMesh('alarm_lid_collar', collarWallGeo, matTrim));
  collarWallMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(collarWallMesh);
  collarWallGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.louverH - 0.004 * L.S],
    [L.rLid * 0.96, L.louverH - 0.004 * L.S],
    [L.rLid, L.louverH + 0.003 * L.S],
    [L.rLid * 0.97, L.louverH + L.domeH * 0.42],
    [L.rLid * 0.84, L.louverH + L.domeH * 0.82],
    [L.rTopFlat, L.lidTotalH],
    [0, L.lidTotalH]
  ], radialSeg);
  const domeMesh = markNamedPart(makeMesh('alarm_lid_dome', domeGeo, matShell));
  domeMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  const louverCount = 12;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * L.S, L.louverH + 0.004 * L.S, 0.022 * L.S, 0.0025 * L.S, 1, 2.4));
  for (let i = 0; i < louverCount; i++) {
    const ang = (i / louverCount) * Math.PI * 2;
    const rFin = L.rLid * 0.91;
    const fin = makeMesh(`alarm_louver_${i + 1}`, louverGeo, matShell);
    fin.position.set(Math.sin(ang) * rFin, L.louverH * 0.5, L.lidCenterZ + Math.cos(ang) * rFin);
    fin.rotation.y = ang + 0.28;
    lidOffset.add(fin);
  }
  louverGeo.dispose();

  const sirenX = -L.rTopFlat * 0.36;
  const sirenZ = L.lidCenterZ - L.rTopFlat * 0.08;
  const rSiren = L.rTopFlat * 0.34;
  const sirenBezelGeo = new THREE.TorusGeometry(rSiren, 0.0045 * L.S, 8, lodSeg(20, 12));
  const sirenBezel = markNamedPart(makeMesh('alarm_siren_ring', sirenBezelGeo, matMetal));
  sirenBezel.rotation.x = Math.PI * 0.5;
  sirenBezel.position.set(sirenX, L.lidTotalH + 0.001 * L.S, sirenZ);
  lidOffset.add(sirenBezel);
  sirenBezelGeo.dispose();

  const sirenWellGeo = makeLatheProfile([
    [0, 0], [rSiren * 0.92, 0], [rSiren * 0.92, 0.004 * L.S], [0, 0.004 * L.S]
  ], lodSeg(16, 10));
  const sirenWell = makeMesh('alarm_siren_well', sirenWellGeo, matTrim);
  sirenWell.position.set(sirenX, L.lidTotalH - 0.001 * L.S, sirenZ);
  lidOffset.add(sirenWell);
  sirenWellGeo.dispose();

  for (const [gi, rFrac] of [[1, 0.36], [2, 0.66]]) {
    const gRingGeo = new THREE.TorusGeometry(rSiren * rFrac, 0.0024 * L.S, 6, lodSeg(16, 10));
    const gRing = makeMesh(`alarm_siren_grille_${gi}`, gRingGeo, matShell);
    gRing.rotation.x = Math.PI * 0.5;
    gRing.position.set(sirenX, L.lidTotalH + 0.003 * L.S, sirenZ);
    lidOffset.add(gRing);
    gRingGeo.dispose();
  }

  const btnX = 0.004 * L.S;
  const btnZ = L.lidCenterZ + L.rTopFlat * 0.44;
  const rBtn = 0.020 * L.S;
  const btnBezelGeo = makeLatheProfile([
    [0, 0], [rBtn * 1.24, 0], [rBtn * 1.24, 0.006 * L.S], [rBtn * 1.12, 0.009 * L.S], [0, 0.009 * L.S]
  ], lodSeg(16, 10));
  const btnBezel = makeMesh('alarm_test_bezel', btnBezelGeo, matMetal);
  btnBezel.position.set(btnX, L.lidTotalH - 0.003 * L.S, btnZ);
  lidOffset.add(btnBezel);
  btnBezelGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0], [rBtn, 0], [rBtn, 0.011 * L.S], [rBtn * 0.86, 0.014 * L.S], [0, 0.014 * L.S]
  ], lodSeg(16, 10));
  const btnCap = markNamedPart(makeMesh('alarm_test_button', btnCapGeo, matButton));
  btnCap.position.set(btnX, L.lidTotalH + 0.001 * L.S, btnZ);
  lidOffset.add(btnCap);
  btnCapGeo.dispose();

  const ledX = L.rTopFlat * 0.48;
  const ledZ = L.lidCenterZ + L.rTopFlat * 0.14;
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.014 * L.S, 0], [0.014 * L.S, 0.005 * L.S], [0.012 * L.S, 0.007 * L.S], [0, 0.007 * L.S]
  ], lodSeg(12, 8));
  const ledBezel = makeMesh('alarm_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(ledX, L.lidTotalH - 0.002 * L.S, ledZ);
  lidOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.0075 * L.S, 10, 8);
  const ledCore = markNamedPart(makeMesh('alarm_led_core', ledCoreGeo, matLed, false));
  ledCore.position.set(ledX, L.lidTotalH + 0.005 * L.S, ledZ);
  lidOffset.add(ledCore);
  ledCoreGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0105 * L.S, 12, 8);
  const ledLens = makeMesh('alarm_led_lens', ledLensGeo, matGlass, false);
  ledLens.position.set(ledX, L.lidTotalH + 0.005 * L.S, ledZ);
  lidOffset.add(ledLens);
  ledLensGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.006 * L.S, 0.006 * L.S, 0.005 * L.S, 6);
  for (const [si, sx, sz] of [[1, -L.rLid * 0.78, L.lidCenterZ + L.rLid * 0.34], [2, L.rLid * 0.78, L.lidCenterZ - L.rLid * 0.34]]) {
    const sc = makeMesh(`alarm_tamper_screw_${si}`, screwGeo, matMetal);
    sc.position.set(sx, L.louverH + L.domeH * 0.74, sz);
    lidOffset.add(sc);
  }
  screwGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_alarm_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C93B3B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#252A32';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMOKE', cx, cy - 22, w * 0.68);
    ctx2d.fillStyle = '#C93B3B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TEST WEEKLY', cx, cy + 16, w * 0.68);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DO NOT PAINT', cx, cy + 48, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.04 });

  const decalDiam = L.rTopFlat * 0.56;
  mountSurfaceDecal('alarm_top_spec_decal', domeMesh, matLabelDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [L.rTopFlat * 0.24, L.rTopFlat * 0.34],
    surfaceOffset: 0.0045 * L.S,
    parent: lidOffset
  });

  if (L.hasStrobeBeacon) {
    const strobeX = -L.rLid * 0.72;
    const strobeZ = L.lidCenterZ + L.rLid * 0.44;
    const strobeY = L.louverH + L.domeH * 0.52;

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, 0.026 * L.S, 0.056 * L.S, 0.008 * L.S, 2, 2.5));
    const podMesh = markNamedPart(makeMesh('alarm_strobe_housing', podGeo, matShell));
    podMesh.position.set(strobeX, strobeY, strobeZ);
    lidOffset.add(podMesh);
    podGeo.dispose();

    const reflGeo = makeLatheProfile([
      [0, 0], [0.020 * L.S, 0], [0.022 * L.S, 0.006 * L.S], [0.018 * L.S, 0.010 * L.S], [0, 0.010 * L.S]
    ], lodSeg(14, 8));
    const reflMesh = makeMesh('alarm_strobe_reflector', reflGeo, matMetal);
    reflMesh.position.set(strobeX, strobeY + 0.010 * L.S, strobeZ);
    lidOffset.add(reflMesh);
    reflGeo.dispose();

    const flashGeo = makeRoundedBox(0.014 * L.S, 0.016 * L.S, 0.014 * L.S, 0.004 * L.S, 1, 2.5);
    const flashMesh = markNamedPart(makeMesh('alarm_strobe_core', flashGeo, matLed, false));
    flashMesh.position.set(strobeX, strobeY + 0.024 * L.S, strobeZ);
    lidOffset.add(flashMesh);
    flashGeo.dispose();

    const strobeDomeGeo = makeLatheProfile([
      [0, 0], [0.022 * L.S, 0], [0.022 * L.S, 0.018 * L.S], [0.018 * L.S, 0.028 * L.S],
      [0.010 * L.S, 0.034 * L.S], [0, 0.036 * L.S]
    ], lodSeg(16, 10));
    const strobeDome = markNamedPart(makeMesh('alarm_strobe_dome', strobeDomeGeo, matGlass, false));
    strobeDome.position.set(strobeX, strobeY + 0.012 * L.S, strobeZ);
    lidOffset.add(strobeDome);
    strobeDomeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.012 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTotalH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_smoke_alarm_body',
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