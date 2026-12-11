// Asset: smoke_alarm_ceiling | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'smoke_alarm_ceiling',
  name: 'Ceiling Smoke Alarm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'interactive_trigger', 'openable_housing', 'night_indicator', 'customizable_colorway'],
  sceneTags: ['smoke_alarm', 'ceiling', 'detector', 'safety', 'sensor', 'fire_alarm', 'trigger', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mounting base cavity for 9V battery, sensor module, or smoke VFX',
    top_stack: 'Center of detector crown for alarm pulse or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_white',
      options: ['ceramic_white', 'industrial_red', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    mountStyle: {
      type: 'select',
      group: 'structure',
      default: 'commercial_strobe',
      options: ['flush_home', 'commercial_strobe', 'industrial_conduit']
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
      min: 0.6,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Commercial Strobe Alarm',
      values: { colorway: 'ceramic_white', accentColor: '', housingDiameter: 0.36, mountStyle: 'commercial_strobe', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Detector',
      values: { colorway: 'ceramic_white', accentColor: '', housingDiameter: 0.28, mountStyle: 'flush_home', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Industrial Conduit Alarm',
      values: { colorway: 'industrial_red', accentColor: '', housingDiameter: 0.46, mountStyle: 'industrial_conduit', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Alert',
      values: { colorway: 'matte_charcoal', accentColor: '#FF2A3C', housingDiameter: 0.38, mountStyle: 'commercial_strobe', openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Service Inspection',
      values: { colorway: 'industrial_red', accentColor: '#FF9E2C', housingDiameter: 0.34, mountStyle: 'industrial_conduit', openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'fire_alarm_pull_station',
    'ceiling_sprinkler_head',
    'emergency_exit_sign',
    'wall_fire_extinguisher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_white', 'industrial_red', 'matte_charcoal'], 'ceramic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingDiameter = clamp(options.housingDiameter, 0.26, 0.48, 0.36);
  const mountStyle = pick(options.mountStyle, ['flush_home', 'commercial_strobe', 'industrial_conduit'], 'commercial_strobe');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingDiameter, mountStyle, openAmount, nightMode, scale: scaleVal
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
    ceramic_white:  { housing: '#F2EFE9', trim: '#3D444E', metal: '#B8C4D0', button: '#E2DDD3', led: '#FF2E3B', pcb: '#2C7A56' },
    industrial_red: { housing: '#C93B4B', trim: '#2E333B', metal: '#C2CCD6', button: '#F2EFE9', led: '#FF9E2C', pcb: '#276B4B' },
    matte_charcoal: { housing: '#3B424C', trim: '#232830', metal: '#9AA6B4', button: '#525B68', led: '#00E5FF', pcb: '#2A7252' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBase = housingDiameter * 0.5 * S;
  const baseH = 0.038 * S;
  const floorY = 0.012 * S;
  const rCavity = rBase * 0.80;
  const rShroudBot = rBase * 0.94;
  const rShroudMid = rBase * 0.88;
  const rShroudTop = rBase * 0.72;
  const ventBandH = 0.032 * S;
  const shroudH = 0.094 * S;
  const rTopCap = rBase * 0.66;
  const topCapH = 0.014 * S;
  const rButton = rBase * 0.21;
  const buttonH = 0.014 * S;
  const rLedRing = rButton * 1.18;
  const hingeZ = -rBase * 0.92;
  const lidCenterZ = -hingeZ;
  const totalLidH = shroudH + topCapH;
  const hasStrobeBeacon = mountStyle === 'commercial_strobe' || mountStyle === 'industrial_conduit';
  const hasConduitBox = mountStyle === 'industrial_conduit';
  const rStrobe = rBase * 0.19;
  const conduitW = 0.078 * S;
  const conduitH = 0.034 * S;
  const conduitD = 0.088 * S;
  const conduitX = rBase + conduitW * 0.36;
  const conduitPipeTipX = conduitX + conduitW * 0.5 + 0.038 * S;

  const L = strictLayout({
    S, rBase, baseH, floorY, rCavity,
    rShroudBot, rShroudMid, rShroudTop, ventBandH, shroudH,
    rTopCap, topCapH, rButton, buttonH, rLedRing,
    hingeZ, lidCenterZ, totalLidH,
    hasStrobeBeacon, hasConduitBox, rStrobe,
    conduitW, conduitH, conduitD, conduitX, conduitPipeTipX
  });

  const matHousing = makeMat('mat_alarm_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.14,
    clearcoatRoughness: 0.36,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.05,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_alarm_rubber', 'secondary_trim', {
    color: '#262B33',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matButton = makeMat('mat_alarm_button', 'primary_surface', {
    color: pal.button,
    roughness: 0.48,
    metalness: 0.04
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
  const matPcb = makeMat('mat_alarm_pcb', 'cloth_accent', {
    color: pal.pcb,
    roughness: 0.66,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_alarm_glass', 'glass_clear', {
    color: '#E8F6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matLed = makeMat('mat_alarm_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_alarm_housing) matByName.mat_alarm_housing.color.set(p.housing);
    if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
    if (matByName.mat_alarm_metal) matByName.mat_alarm_metal.color.set(p.metal);
    if (matByName.mat_alarm_button) matByName.mat_alarm_button.color.set(p.button);
    if (matByName.mat_alarm_pcb) matByName.mat_alarm_pcb.color.set(p.pcb);
    if (matByName.mat_alarm_led) {
      matByName.mat_alarm_led.color.set(lHex);
      setDayEmissive(matByName.mat_alarm_led, lHex, 0.24);
      setNightEmissive(matByName.mat_alarm_led, lHex, 1.65);
    }
  });

  const radialSeg = lodSeg(32, 16);

  // 1. Stationary Ceiling Mounting Baseplate (true hollow cavity via LatheProfile)
  const basePlateGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.006 * S],
    [L.rBase, L.baseH * 0.58],
    [L.rBase * 0.94, L.baseH],
    [L.rCavity, L.baseH],
    [L.rCavity, L.floorY],
    [0, L.floorY]
  ], radialSeg);
  const basePlateMesh = markNamedPart(makeMesh('alarm_base_plate', basePlateGeo, matHousing));
  animGroup.add(basePlateMesh);
  basePlateGeo.dispose();

  // Mounting Flange Screw Bosses (4x radial)
  const screwGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.008 * S, 8);
  const screwAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (const [idx, ang] of screwAngles.entries()) {
    const sx = Math.cos(ang) * L.rBase * 0.87;
    const sz = Math.sin(ang) * L.rBase * 0.87;
    const screw = makeMesh(`alarm_mount_screw_${idx + 1}`, screwGeo, matMetal);
    screw.position.set(sx, L.baseH + 0.001 * S, sz);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Front Tamper-Release Latch on Baseplate
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const latchMesh = markNamedPart(makeMesh('alarm_tamper_latch', latchGeo, matTrim));
  latchMesh.position.set(0, L.baseH * 0.55, L.rBase + 0.004 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  // Rear Hinge Knuckles & Pin (bridges baseplate and lid_pivot)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  for (const [sideTag, sx] of [['l', 0.028 * S], ['r', -0.028 * S]]) {
    const knuckle = makeMesh(`alarm_hinge_knuckle_${sideTag}`, knuckleGeo, matMetal);
    knuckle.position.set(sx, L.baseH - 0.004 * S, L.hingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.082 * S, 8);
  const pinMesh = makeMesh('alarm_hinge_pin', pinGeo, matMetal);
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, L.baseH, L.hingeZ - 0.006 * S);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // 2. Interior Electronics (visible when openAmount > 0)
  const pcbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCavity * 1.38, 0.007 * S, L.rCavity * 1.18, 0.003 * S, 1, 2.4));
  const pcbMesh = markNamedPart(makeMesh('alarm_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.floorY + 0.004 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  // Optical Smoke Labyrinth Chamber
  const chamberGeo = makeLatheProfile([
    [0, 0],
    [L.rCavity * 0.34, 0],
    [L.rCavity * 0.34, 0.017 * S],
    [L.rCavity * 0.28, 0.021 * S],
    [0, 0.021 * S]
  ], lodSeg(18, 12));
  const chamberMesh = markNamedPart(makeMesh('alarm_optical_chamber', chamberGeo, matRubber));
  chamberMesh.position.set(-L.rCavity * 0.32, L.floorY + 0.006 * S, -L.rCavity * 0.14);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Brass Piezo Siren Disc
  const piezoGeo = makeLatheProfile([
    [0, 0],
    [L.rCavity * 0.24, 0],
    [L.rCavity * 0.24, 0.008 * S],
    [L.rCavity * 0.18, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(16, 10));
  const piezoMesh = markNamedPart(makeMesh('alarm_piezo_disc', piezoGeo, matBrass));
  piezoMesh.position.set(-L.rCavity * 0.18, L.floorY + 0.006 * S, L.rCavity * 0.34);
  animGroup.add(piezoMesh);
  piezoGeo.dispose();

  // 9V Backup Battery & Dual Snap Terminals
  const battW = L.rCavity * 0.38;
  const battH = 0.022 * S;
  const battD = L.rCavity * 0.64;
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(battW, battH, battD, 0.004 * S, 1, 2.5));
  const battMesh = markNamedPart(makeMesh('alarm_battery_9v', battGeo, matTrim));
  battMesh.position.set(L.rCavity * 0.32, L.floorY + 0.007 * S + battH * 0.5, 0.004 * S);
  animGroup.add(battMesh);
  battGeo.dispose();

  const battCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(battW * 1.02, battH * 1.02, battD * 0.26, 0.004 * S, 1, 2.5));
  const battCap = makeMesh('alarm_battery_collar', battCapGeo, matBrass);
  battCap.position.set(L.rCavity * 0.32, L.floorY + 0.007 * S + battH * 0.5, battD * 0.38 + 0.004 * S);
  animGroup.add(battCap);
  battCapGeo.dispose();

  const termGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.008 * S, 8);
  for (const [ti, tx] of [[1, -battW * 0.24], [2, battW * 0.24]]) {
    const term = makeMesh(`alarm_battery_term_${ti}`, termGeo, matMetal);
    term.rotation.x = Math.PI * 0.5;
    term.position.set(L.rCavity * 0.32 + tx, L.floorY + 0.007 * S + battH * 0.5, battD * 0.52 + 0.004 * S);
    animGroup.add(term);
  }
  termGeo.dispose();

  // 3. Optional Stationary Industrial Conduit Junction Box (+X side, below hinge plane)
  if (L.hasConduitBox) {
    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.conduitW, L.conduitH, L.conduitD, 0.007 * S, 2, 2.4));
    const boxMesh = markNamedPart(makeMesh('alarm_conduit_box', boxGeo, matMetal));
    boxMesh.position.set(L.conduitX, L.conduitH * 0.5 + 0.002 * S, 0);
    animGroup.add(boxMesh);
    boxGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.012 * S],
      [0.013 * S, 0.016 * S],
      [0.013 * S, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(14, 10));
    const collarMesh = markNamedPart(makeMesh('alarm_conduit_collar', collarGeo, matMetal));
    collarMesh.rotation.z = -Math.PI * 0.5;
    collarMesh.position.set(L.conduitX + L.conduitW * 0.44, L.conduitH * 0.5 + 0.002 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14);
    const grommetMesh = makeMesh('alarm_conduit_grommet', grommetGeo, matRubber);
    grommetMesh.rotation.y = Math.PI * 0.5;
    grommetMesh.position.set(L.conduitX + L.conduitW * 0.5 + 0.011 * S, L.conduitH * 0.5 + 0.002 * S, 0);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();
  }

  // 4. Hinged Detector Housing (lid_pivot at rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.baseH, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Lower Detector Trim Collar (sits cleanly above baseplate rim)
  const lowerLipGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rShroudBot, 0.002 * S],
    [L.rShroudBot * 1.01, 0.012 * S],
    [L.rShroudMid, 0.022 * S],
    [0, 0.022 * S]
  ], radialSeg);
  const lowerLipMesh = markNamedPart(makeMesh('alarm_shroud_lower', lowerLipGeo, matHousing));
  lowerLipMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lowerLipMesh);
  lowerLipGeo.dispose();

  // Recessed Dark Acoustic / Smoke Vent Core Cylinder
  const ventCoreGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rShroudMid * 0.84, 0.018 * S],
    [L.rShroudMid * 0.84, 0.018 * S + L.ventBandH + 0.008 * S],
    [0, 0.018 * S + L.ventBandH + 0.008 * S]
  ], radialSeg);
  const ventCoreMesh = markNamedPart(makeMesh('alarm_vent_core', ventCoreGeo, matRubber));
  ventCoreMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(ventCoreMesh);
  ventCoreGeo.dispose();

  // 12 Radial Smoke-Intake Louver Fins (embedded into vent core + upper/lower lips)
  const finCount = 12;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.ventBandH + 0.014 * S, 0.030 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < finCount; i++) {
    const ang = (i / finCount) * Math.PI * 2;
    const rFin = L.rShroudMid * 0.88;
    const fin = makeMesh(`alarm_vent_fin_${i + 1}`, finGeo, matHousing);
    fin.position.set(Math.sin(ang) * rFin, 0.020 * S + L.ventBandH * 0.5, L.lidCenterZ + Math.cos(ang) * rFin);
    fin.rotation.y = ang + 0.28;
    lidOffset.add(fin);
  }
  finGeo.dispose();

  // Upper Chamfered Detector Dome Shroud
  const upperStartY = 0.020 * S + L.ventBandH;
  const upperShroudGeo = makeLatheProfile([
    [0, upperStartY],
    [L.rShroudMid * 0.98, upperStartY],
    [L.rShroudMid, upperStartY + 0.010 * S],
    [L.rShroudTop * 1.06, L.shroudH - 0.012 * S],
    [L.rShroudTop, L.shroudH],
    [0, L.shroudH]
  ], radialSeg);
  const upperShroudMesh = markNamedPart(makeMesh('alarm_shroud_upper', upperShroudGeo, matHousing));
  upperShroudMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(upperShroudMesh);
  upperShroudGeo.dispose();

  // Raised Flat-Topped Faceplate Crown (decal host)
  const topCapGeo = makeLatheProfile([
    [0, 0],
    [L.rTopCap * 1.02, 0],
    [L.rTopCap, L.topCapH * 0.72],
    [L.rTopCap * 0.94, L.topCapH],
    [0, L.topCapH]
  ], radialSeg);
  const topCapMesh = markNamedPart(makeMesh('alarm_top_cap', topCapGeo, matHousing));
  topCapMesh.position.set(0, L.shroudH - 0.003 * S, L.lidCenterZ);
  lidOffset.add(topCapMesh);
  topCapGeo.dispose();

  // Circular Safety / Push-To-Test Canvas Decal on Top Cap
  const matTopDecal = makeCanvasDecal('mat_alarm_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);

    // Outer acoustic grille ring & warning band
    ctx2d.strokeStyle = '#3D444E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    // Radial speaker slot ticks
    ctx2d.strokeStyle = '#262B33';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) > 0.72) continue;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * h * 0.35);
      ctx2d.stroke();
    }

    // Crisp top & bottom labels with explicit maxWidth
    ctx2d.fillStyle = '#2B313A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMOKE ALARM', cx, cy - h * 0.30, w * 0.54);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('PUSH TO TEST', cx, cy + h * 0.30, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

  const decalDiam = L.rTopCap * 1.72;
  mountSurfaceDecal('alarm_top_label_decal', topCapMesh, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0042 * S,
    parent: lidOffset
  });

  // Central Tactile Test / Hush Push Button & Emissive Status Halo Ring
  const ledRingGeo = new THREE.TorusGeometry(L.rLedRing, 0.0055 * S, 8, lodSeg(24, 14));
  const ledRingMesh = markNamedPart(makeMesh('alarm_status_ring', ledRingGeo, matLed, false));
  ledRingMesh.rotation.x = Math.PI * 0.5;
  ledRingMesh.position.set(0, L.totalLidH + 0.001 * S, L.lidCenterZ);
  lidOffset.add(ledRingMesh);
  ledRingGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0],
    [L.rButton, 0],
    [L.rButton * 0.96, L.buttonH * 0.72],
    [L.rButton * 0.84, L.buttonH],
    [0, L.buttonH * 0.92]
  ], lodSeg(20, 12));
  const btnMesh = markNamedPart(makeMesh('alarm_test_button', btnGeo, matButton));
  btnMesh.position.set(0, L.totalLidH - 0.004 * S, L.lidCenterZ);
  lidOffset.add(btnMesh);
  btnGeo.dispose();

  // Front-Facing Directional Status LED Bezel & Emissive Bead
  const ledBezelGeo = new THREE.CylinderGeometry(0.013 * S, 0.016 * S, 0.012 * S, 10);
  const ledBezel = makeMesh('alarm_front_led_bezel', ledBezelGeo, matTrim);
  ledBezel.rotation.x = Math.PI * 0.35;
  ledBezel.position.set(0, L.shroudH - 0.012 * S, L.lidCenterZ + L.rShroudTop * 0.96);
  lidOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBeadGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const ledBead = markNamedPart(makeMesh('alarm_front_led_bead', ledBeadGeo, matLed, false));
  ledBead.position.set(0, L.shroudH - 0.009 * S, L.lidCenterZ + L.rShroudTop * 1.01);
  lidOffset.add(ledBead);
  ledBeadGeo.dispose();

  // 5. Optional Commercial Emergency Strobe Beacon (front-left shoulder asymmetry)
  if (L.hasStrobeBeacon) {
    const strobeX = -L.rShroudTop * 0.56;
    const strobeZ = L.lidCenterZ + L.rShroudTop * 0.56;
    const strobeBaseY = L.shroudH - 0.008 * S;

    const strobeCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rStrobe * 1.12, 0],
      [L.rStrobe * 1.06, 0.012 * S],
      [L.rStrobe * 0.94, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(18, 12));
    const strobeCollar = markNamedPart(makeMesh('alarm_strobe_collar', strobeCollarGeo, matMetal));
    strobeCollar.position.set(strobeX, strobeBaseY, strobeZ);
    lidOffset.add(strobeCollar);
    strobeCollarGeo.dispose();

    const strobeCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-L.rStrobe * 0.38, 0], [L.rStrobe * 0.38, 0], [L.rStrobe * 0.28, 0.026 * S], [-L.rStrobe * 0.28, 0.026 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const strobeCore = markNamedPart(makeMesh('alarm_strobe_core', strobeCoreGeo, matLed, false));
    strobeCore.position.set(strobeX, strobeBaseY + 0.012 * S, strobeZ);
    lidOffset.add(strobeCore);
    strobeCoreGeo.dispose();

    const strobeDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rStrobe * 0.96, 0],
      [L.rStrobe * 0.92, 0.024 * S],
      [L.rStrobe * 0.68, 0.042 * S],
      [L.rStrobe * 0.30, 0.048 * S],
      [0, 0.049 * S]
    ], lodSeg(20, 12));
    const strobeDome = markNamedPart(makeMesh('alarm_strobe_dome', strobeDomeGeo, matGlass, false));
    strobeDome.position.set(strobeX, strobeBaseY + 0.012 * S, strobeZ);
    lidOffset.add(strobeDome);
    strobeDomeGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.totalLidH + L.buttonH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  if (L.hasConduitBox) {
    addSocket('pipe_entry', animGroup, [L.conduitPipeTipX, L.conduitH * 0.5 + 0.002 * S, 0], [0, Math.PI * 0.5, 0], {
      accepts: ['pipe_port']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_smoke_alarm',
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