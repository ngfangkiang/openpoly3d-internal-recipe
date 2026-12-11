// Asset: ceiling_smoke_detector | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tiered ceiling smoke detector with 360-degree louvered optical chamber, status LED beacon, test button, optional conduit backbox, and industrial wire guard.

export const meta = {
  id: 'ceiling_smoke_detector',
  name: 'Ceiling Smoke Detector',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'alarm_sensor', 'status_beacon', 'customizable_colorway'],
  sceneTags: ['smoke_detector', 'fire_alarm', 'sensor', 'ceiling', 'safety', 'trigger', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Bottom center ceiling/wall mounting surface anchor for snapping to ceiling sockets',
    top_stack: 'Status LED beacon emitter anchor for attaching alarm strobe or smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'commercial_ivory',
      options: ['commercial_ivory', 'industrial_slate', 'emergency_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasWireGuard: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasConduitBox: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Commercial Ceiling Detector',
      values: { colorway: 'commercial_ivory', accentColor: '', bodyDiameter: 0.36, hasWireGuard: false, hasConduitBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Flush Residential Unit',
      values: { colorway: 'commercial_ivory', accentColor: '', bodyDiameter: 0.28, hasWireGuard: false, hasConduitBox: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Warehouse Guarded Detector',
      values: { colorway: 'industrial_slate', accentColor: '', bodyDiameter: 0.46, hasWireGuard: true, hasConduitBox: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Fire Alarm Alert',
      values: { colorway: 'emergency_crimson', accentColor: '#FF2E43', bodyDiameter: 0.38, hasWireGuard: true, hasConduitBox: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Caged Corridor Sensor',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bodyDiameter: 0.42, hasWireGuard: true, hasConduitBox: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull_station',
    'ceiling_sprinkler_head',
    'emergency_exit_light_sign',
    'industrial_alarm_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['commercial_ivory', 'industrial_slate', 'emergency_crimson'], 'commercial_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyDiameter = clamp(options.bodyDiameter, 0.26, 0.48, 0.36);
  const hasWireGuard = options.hasWireGuard !== undefined ? Boolean(options.hasWireGuard) : false;
  const hasConduitBox = options.hasConduitBox !== undefined ? Boolean(options.hasConduitBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyDiameter, hasWireGuard, hasConduitBox, nightMode, scale: scaleVal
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
    commercial_ivory:  { shell: '#EAE6DC', base: '#3F4650', metal: '#B8C4D0', accent: '#C93B4B', led: '#FF2E43' },
    industrial_slate:  { shell: '#565F6B', base: '#2F353F', metal: '#B0BCC8', accent: '#D4A24C', led: '#FF9E2C' },
    emergency_crimson: { shell: '#C93B4B', base: '#343A44', metal: '#C6D0DA', accent: '#FFF6E5', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.commercial_ivory;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBody = bodyDiameter * 0.5 * S;
  const rBase = rBody * 1.05;
  const rChamber = rBody * 0.78;
  const rCrown = rBody * 0.90;
  const rFlatCap = rBody * 0.62;
  const boxH = hasConduitBox ? 0.056 * S : 0.0;
  const baseH = 0.028 * S;
  const skirtH = 0.036 * S;
  const chamberH = 0.044 * S;
  const crownH = 0.038 * S;
  const yBaseStart = hasConduitBox ? boxH - 0.006 * S : 0.0;
  const ySkirtStart = yBaseStart + baseH - 0.005 * S;
  const yChamberStart = ySkirtStart + skirtH - 0.006 * S;
  const yCrownStart = yChamberStart + chamberH - 0.006 * S;
  const yTopDeck = yCrownStart + crownH;
  const rGuard = rBase + 0.022 * S;
  const guardPeakY = yTopDeck + 0.052 * S;

  const L = strictLayout({
    S, rBody, rBase, rChamber, rCrown, rFlatCap,
    boxH, baseH, skirtH, chamberH, crownH,
    yBaseStart, ySkirtStart, yChamberStart, yCrownStart, yTopDeck,
    rGuard, guardPeakY, hasWireGuard, hasConduitBox
  });

  const matShell = makeMat('mat_detector_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_detector_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_detector_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_detector_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.48,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_detector_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_detector_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.commercial_ivory;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_detector_shell) matByName.mat_detector_shell.color.set(p.shell);
    if (matByName.mat_detector_base) matByName.mat_detector_base.color.set(p.base);
    if (matByName.mat_detector_metal) matByName.mat_detector_metal.color.set(p.metal);
    if (matByName.mat_detector_accent) matByName.mat_detector_accent.color.set(p.accent);
    if (matByName.mat_detector_led) {
      matByName.mat_detector_led.color.set(lHex);
      setDayEmissive(matByName.mat_detector_led, lHex, 0.28);
      setNightEmissive(matByName.mat_detector_led, lHex, 1.85);
    }
  });

  const radSeg = lodSeg(26, 16);

  if (L.hasConduitBox) {
    const boxW = L.rBase * 1.42;
    const backboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, L.boxH, boxW, 0.014 * S, 2, 2.4));
    const backboxMesh = markNamedPart(makeMesh('conduit_backbox', backboxGeo, matBase));
    backboxMesh.position.set(0, L.boxH * 0.5, 0);
    animGroup.add(backboxMesh);
    backboxGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.6));
    const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.009 * S, 8);
    for (const [idx, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
      const ex = sx * (boxW * 0.5 + 0.010 * S);
      const ez = sz * (boxW * 0.5 + 0.010 * S);
      const ear = makeMesh(`conduit_ear_${idx + 1}`, earGeo, matBase);
      ear.position.set(ex, 0.007 * S, ez);
      animGroup.add(ear);

      const screw = makeMesh(`conduit_screw_${idx + 1}`, screwGeo, matMetal);
      screw.position.set(ex, 0.015 * S, ez);
      animGroup.add(screw);
    }
    earGeo.dispose();
    screwGeo.dispose();

    const glandProfile = [
      [0, 0],
      [0.018 * S, 0],
      [0.020 * S, 0.014 * S],
      [0.015 * S, 0.018 * S],
      [0.015 * S, 0.042 * S],
      [0.019 * S, 0.046 * S],
      [0.019 * S, 0.056 * S],
      [0, 0.056 * S]
    ];
    const glandGeo = makeLatheProfile(glandProfile, lodSeg(14, 8));
    const nutGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.012 * S, 6);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const gland = markNamedPart(makeMesh(`conduit_gland_${side}`, glandGeo, matMetal));
      gland.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      gland.position.set(sgn * (boxW * 0.5 - 0.012 * S), L.boxH * 0.5, 0);
      animGroup.add(gland);

      const nut = makeMesh(`conduit_locknut_${side}`, nutGeo, matMetal);
      nut.rotation.z = Math.PI * 0.5;
      nut.position.set(sgn * (boxW * 0.5 + 0.008 * S), L.boxH * 0.5, 0);
      animGroup.add(nut);
    }
    glandGeo.dispose();
    nutGeo.dispose();
  }

  const mountBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.006 * S],
    [L.rBase, L.baseH * 0.72],
    [L.rBody * 1.01, L.baseH],
    [0, L.baseH]
  ], radSeg);
  const mountBaseMesh = markNamedPart(makeMesh('detector_mount_base', mountBaseGeo, matBase));
  mountBaseMesh.position.set(0, L.yBaseStart, 0);
  animGroup.add(mountBaseMesh);
  mountBaseGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const tab = makeMesh(`mount_tab_${i + 1}`, tabGeo, matShell);
    tab.position.set(Math.cos(ang) * (L.rBase - 0.004 * S), L.yBaseStart + L.baseH * 0.62, Math.sin(ang) * (L.rBase - 0.004 * S));
    tab.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(tab);
  }
  tabGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.99, 0],
    [L.rBody, L.skirtH * 0.35],
    [L.rBody * 0.98, L.skirtH * 0.80],
    [L.rBody * 0.93, L.skirtH],
    [0, L.skirtH]
  ], radSeg);
  const skirtMesh = markNamedPart(makeMesh('detector_lower_housing', skirtGeo, matShell));
  skirtMesh.position.set(0, L.ySkirtStart, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const chamberGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber, 0],
    [L.rChamber * 1.01, L.chamberH * 0.5],
    [L.rChamber * 0.96, L.chamberH],
    [0, L.chamberH]
  ], radSeg);
  const chamberMesh = markNamedPart(makeMesh('smoke_chamber_core', chamberGeo, matBase));
  chamberMesh.position.set(0, L.yChamberStart, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const louverCount = 12;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.chamberH + 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.6));
  const rLouverMid = (L.rChamber + L.rBody * 0.92) * 0.5;
  for (let i = 0; i < louverCount; i++) {
    const ang = (i / louverCount) * Math.PI * 2;
    const louver = makeMesh(`intake_louver_${i + 1}`, louverGeo, matShell);
    louver.position.set(
      Math.cos(ang) * rLouverMid,
      L.yChamberStart + L.chamberH * 0.5,
      Math.sin(ang) * rLouverMid
    );
    louver.rotation.y = -ang + 0.36;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.91, 0],
    [L.rCrown, L.crownH * 0.24],
    [L.rCrown * 0.95, L.crownH * 0.62],
    [L.rFlatCap * 1.14, L.crownH * 0.88],
    [L.rFlatCap, L.crownH],
    [0, L.crownH]
  ], radSeg);
  const crownMesh = markNamedPart(makeMesh('detector_upper_crown', crownGeo, matShell));
  crownMesh.position.set(0, L.yCrownStart, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const sirenRibGeo = makeRoundedBox(0.030 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  const rSirenArc = L.rFlatCap * 1.20;
  for (let i = 0; i < 8; i++) {
    const ang = -Math.PI * 0.78 + (i / 7) * (Math.PI * 0.56);
    const rib = makeMesh(`siren_vent_${i + 1}`, sirenRibGeo, matBase);
    rib.position.set(
      Math.cos(ang) * rSirenArc,
      L.yCrownStart + L.crownH * 0.80,
      Math.sin(ang) * rSirenArc
    );
    rib.rotation.y = -ang;
    rib.rotation.z = -0.30;
    animGroup.add(rib);
  }
  sirenRibGeo.dispose();

  const btnX = -L.rFlatCap * 0.50;
  const btnZ = L.rFlatCap * 0.44;
  const btnBezelGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.027 * S, 0.009 * S],
    [0.022 * S, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(16, 10));
  const btnBezel = markNamedPart(makeMesh('test_button_bezel', btnBezelGeo, matMetal));
  btnBezel.position.set(btnX, L.yTopDeck - 0.004 * S, btnZ);
  animGroup.add(btnBezel);
  btnBezelGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.019 * S, 0.010 * S],
    [0.014 * S, 0.014 * S],
    [0, 0.015 * S]
  ], lodSeg(16, 10));
  const btnCap = markNamedPart(makeMesh('test_button_cap', btnCapGeo, matAccent));
  btnCap.position.set(btnX, L.yTopDeck + 0.002 * S, btnZ);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  const ledX = L.rFlatCap * 0.46;
  const ledZ = L.rFlatCap * 0.46;
  const beaconCorePivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [ledX, L.yTopDeck, ledZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.022 * S, 0.010 * S],
    [0.018 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(16, 10));
  const ledBezel = makeMesh('led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(0, -0.004 * S, 0);
  beaconCorePivot.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.013 * S, lodSeg(14, 10), lodSeg(10, 8));
  const ledCore = markNamedPart(makeMesh('led_core', ledCoreGeo, matLed, false));
  ledCore.position.set(0, 0.008 * S, 0);
  beaconCorePivot.add(ledCore);
  ledCoreGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(0.018 * S, lodSeg(16, 10), lodSeg(10, 8), 0, Math.PI * 2, 0, Math.PI * 0.60);
  const ledDome = makeMesh('led_dome_glass', ledDomeGeo, matGlass, false);
  ledDome.position.set(0, 0.005 * S, 0);
  beaconCorePivot.add(ledDome);
  ledDomeGeo.dispose();

  const alarmRingGeo = new THREE.TorusGeometry(L.rCrown * 0.94, 0.0045 * S, 8, radSeg);
  const alarmRing = markNamedPart(makeMesh('alarm_accent_ring', alarmRingGeo, matLed, false));
  alarmRing.rotation.x = Math.PI * 0.5;
  alarmRing.position.set(0, L.yCrownStart + L.crownH * 0.34, 0);
  animGroup.add(alarmRing);
  alarmRingGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const latchMesh = markNamedPart(makeMesh('tamper_latch', latchGeo, matMetal));
  latchMesh.position.set(0, L.ySkirtStart + L.skirtH * 0.48, -(L.rBody - 0.002 * S));
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const rearPlate = makeMesh('rear_serial_plate', rearPlateGeo, matBase);
  rearPlate.position.set(0, L.yCrownStart + L.crownH * 0.44, -(L.rCrown * 0.94));
  rearPlate.rotation.x = 0.24;
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_detector_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F5F2EA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3F4650';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 52);
    ctx2d.lineTo(cx + 30, cy - 6);
    ctx2d.lineTo(cx - 30, cy - 6);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', cx, cy - 22, 24);

    ctx2d.fillStyle = '#2B313A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SMOKE ALARM', cx, cy + 26, w * 0.68);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#565F6B';
    ctx2d.fillText('TEST WEEKLY', cx, cy + 54, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  const decalDiam = L.rFlatCap * 0.92;
  mountSurfaceDecal('detector_top_label', crownMesh, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasWireGuard) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.026 * S, 0.004 * S, 1, 2.6));
    const clampY = L.yBaseStart + L.baseH * 0.5;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const cl = makeMesh(`guard_clamp_${i + 1}`, clampGeo, matMetal);
      cl.position.set(Math.cos(ang) * (L.rBase + 0.008 * S), clampY, Math.sin(ang) * (L.rBase + 0.008 * S));
      cl.rotation.y = -ang;
      animGroup.add(cl);
    }
    clampGeo.dispose();

    const wireRadius = 0.0055 * S;
    for (const [archIdx, yaw] of [[1, Math.PI * 0.25], [2, -Math.PI * 0.25]]) {
      const pts = [];
      const steps = 10;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const theta = t * Math.PI;
        const rHoriz = Math.cos(theta) * L.rGuard;
        const py = clampY + Math.sin(theta) * (L.guardPeakY - clampY);
        pts.push([Math.cos(yaw) * rHoriz, py, Math.sin(yaw) * rHoriz]);
      }
      const archGeo = makeTaperedTube(pts, wireRadius, { tubularSeg: lodSeg(20, 12), radialSeg: 8 });
      const archMesh = markNamedPart(makeMesh(`guard_arch_${archIdx}`, archGeo, matMetal));
      animGroup.add(archMesh);
      archGeo.dispose();
    }

    const rRingLow = L.rGuard * Math.cos(0.42);
    const yRingLow = clampY + Math.sin(0.42) * (L.guardPeakY - clampY);
    const ringLowGeo = new THREE.TorusGeometry(rRingLow, wireRadius * 0.92, 8, radSeg);
    const ringLow = makeMesh('guard_ring_low', ringLowGeo, matMetal);
    ringLow.rotation.x = Math.PI * 0.5;
    ringLow.position.set(0, yRingLow, 0);
    animGroup.add(ringLow);
    ringLowGeo.dispose();

    const rRingHigh = L.rGuard * Math.cos(0.98);
    const yRingHigh = clampY + Math.sin(0.98) * (L.guardPeakY - clampY);
    const ringHighGeo = new THREE.TorusGeometry(rRingHigh, wireRadius * 0.92, 8, radSeg);
    const ringHigh = makeMesh('guard_ring_high', ringHighGeo, matMetal);
    ringHigh.rotation.x = Math.PI * 0.5;
    ringHigh.position.set(0, yRingHigh, 0);
    animGroup.add(ringHigh);
    ringHighGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [Math.PI, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', beaconCorePivot, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_smoke_detector_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}