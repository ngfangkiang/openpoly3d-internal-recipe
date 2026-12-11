// Asset: smoke_alarm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Interactive Smoke Alarm — Hinged Service Cover, 9V Battery/PCB Cavity, Prismatic Test Button & Strobe Guard
export const meta = {
  id: 'smoke_alarm',
  name: 'Interactive Smoke Alarm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['safety', 'alarm', 'smoke', 'detector', 'sensor', 'trigger', 'emergency', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside battery and optical sensor bay for 9V cell or smart telemetry module',
    top_stack: 'Top crown of alarm housing for status beacon or alert VFX emitter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'residential_white',
      options: ['residential_white', 'industrial_red', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    hasStrobeAndGuard: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Residential Smoke Detector',
      values: { colorway: 'residential_white', accentColor: '', bodyDiameter: 0.32, hasStrobeAndGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Profile Sensor',
      values: { colorway: 'residential_white', accentColor: '', bodyDiameter: 0.26, hasStrobeAndGuard: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Industrial Fire Alarm Unit',
      values: { colorway: 'industrial_red', accentColor: '#FF9E2C', bodyDiameter: 0.40, hasStrobeAndGuard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Alarm Alert Mode',
      values: { colorway: 'industrial_red', accentColor: '#FF2A3C', bodyDiameter: 0.34, hasStrobeAndGuard: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Service Maintenance',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', bodyDiameter: 0.36, hasStrobeAndGuard: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'fire_alarm_pull_station',
    'wall_mounted_fire_extinguisher',
    'emergency_exit_sign',
    'ceiling_sprinkler_head'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['residential_white', 'industrial_red', 'tactical_slate'], 'residential_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyDiameter = clamp(options.bodyDiameter, 0.26, 0.40, 0.32);
  const hasStrobeAndGuard = options.hasStrobeAndGuard !== undefined ? Boolean(options.hasStrobeAndGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyDiameter, hasStrobeAndGuard, openAmount, nightMode, scale: scaleVal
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
    residential_white: { shell: '#EEF1F5', trim: '#4A525D', metal: '#B8C4D0', button: '#D93B48', led: '#FF2E43', pcb: '#2C724A', battery: '#2E3440' },
    industrial_red:    { shell: '#C9363E', trim: '#2E333B', metal: '#C4CCD4', button: '#F2B83B', led: '#FF9E2C', pcb: '#266A43', battery: '#353B47' },
    tactical_slate:    { shell: '#4E5866', trim: '#2B313A', metal: '#AEB9C6', button: '#E85D3F', led: '#00E5FF', pcb: '#276B53', battery: '#262B33' }
  };
  const pal = PALETTES[colorway] || PALETTES.residential_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBody = bodyDiameter * 0.5 * S;
  const rMount = rBody * 1.05;
  const hMount = 0.016 * S;
  const hBase = 0.048 * S;
  const hBaseTop = hMount + hBase;
  const rInner = rBody * 0.79;
  const yCavityFloor = hMount + 0.012 * S;
  const hLid = 0.044 * S;
  const rLidCap = rBody * 0.46;
  const hingeY = hBaseTop;
  const hingeZ = -rBody * 0.92;
  const rBtn = rBody * 0.145;
  const rLed = 0.013 * S;
  const rStrobe = rBody * 0.20;
  const hStrobe = 0.042 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rBody, rMount, hMount, hBase, hBaseTop, rInner, yCavityFloor,
    hLid, rLidCap, hingeY, hingeZ, rBtn, rLed, rStrobe, hStrobe, smooth
  });

  const matShell = makeMat('mat_alarm_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_alarm_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_alarm_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_alarm_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.68, metalness: 0.08
  });
  const matBattery = makeMat('mat_alarm_battery', 'secondary_trim', {
    color: pal.battery, roughness: 0.50, metalness: 0.14
  });
  const matButton = makeMat('mat_alarm_button', 'secondary_trim', {
    color: pal.button, roughness: 0.38, metalness: 0.05
  });
  const matGlass = makeMat('mat_alarm_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_alarm_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.residential_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_alarm_shell) matByName.mat_alarm_shell.color.set(p.shell);
    if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
    if (matByName.mat_alarm_metal) matByName.mat_alarm_metal.color.set(p.metal);
    if (matByName.mat_alarm_button) matByName.mat_alarm_button.color.set(p.button);
    if (matByName.mat_alarm_pcb) matByName.mat_alarm_pcb.color.set(p.pcb);
    if (matByName.mat_alarm_battery) matByName.mat_alarm_battery.color.set(p.battery);
    if (matByName.mat_alarm_led) {
      matByName.mat_alarm_led.color.set(lHex);
      setDayEmissive(matByName.mat_alarm_led, lHex, 0.26);
      setNightEmissive(matByName.mat_alarm_led, lHex, 1.65);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Baseplate & Hollow Sensor Housing
  const mountPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rMount * 0.96, 0],
    [L.rMount, 0.004 * S],
    [L.rMount, L.hMount - 0.004 * S],
    [L.rMount * 0.95, L.hMount],
    [0, L.hMount]
  ], radialSeg);
  const mountPlate = markNamedPart(makeMesh('alarm_mount_plate', mountPlateGeo, matTrim));
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.hMount * 0.85, 0.028 * S, 0.006 * S, 1, L.smooth));
  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const lugX = Math.cos(ang) * (L.rMount + 0.006 * S);
    const lugZ = Math.sin(ang) * (L.rMount + 0.006 * S);
    const lug = makeMesh(`alarm_mount_lug_${i + 1}`, lugGeo, matTrim);
    lug.position.set(lugX, L.hMount * 0.42, lugZ);
    lug.rotation.y = -ang;
    animGroup.add(lug);

    const screw = makeMesh(`alarm_mount_screw_${i + 1}`, screwGeo, matMetal);
    screw.position.set(Math.cos(ang) * (L.rMount + 0.008 * S), L.hMount * 0.86, Math.sin(ang) * (L.rMount + 0.008 * S));
    animGroup.add(screw);
  }
  lugGeo.dispose();
  screwGeo.dispose();

  const lowerHousingGeo = makeLatheProfile([
    [0, L.hMount - 0.003 * S],
    [L.rBody * 0.98, L.hMount - 0.003 * S],
    [L.rBody, L.hMount + 0.008 * S],
    [L.rBody * 0.94, L.hMount + L.hBase * 0.45],
    [L.rBody * 0.99, L.hBaseTop - 0.008 * S],
    [L.rBody * 0.96, L.hBaseTop],
    [L.rInner + 0.008 * S, L.hBaseTop],
    [L.rInner, L.hBaseTop - 0.006 * S],
    [L.rInner, L.yCavityFloor + 0.004 * S],
    [L.rInner - 0.006 * S, L.yCavityFloor],
    [0, L.yCavityFloor]
  ], radialSeg);
  const lowerHousing = markNamedPart(makeMesh('alarm_lower_housing', lowerHousingGeo, matShell));
  animGroup.add(lowerHousing);
  lowerHousingGeo.dispose();

  // Radial smoke-intake louver fins seated around waist channel
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.hBase * 0.62, 0.024 * S, 0.003 * S, 1, 2.4));
  const finCount = 12;
  for (let i = 0; i < finCount; i++) {
    const ang = (i / finCount) * Math.PI * 2;
    const fin = makeMesh(`alarm_vent_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(Math.cos(ang) * (L.rBody * 0.96), L.hMount + L.hBase * 0.48, Math.sin(ang) * (L.rBody * 0.96));
    fin.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Rear hinge knuckle & front release latch (detailed back_34 & front_34)
  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, L.smooth));
  const hingeBlock = markNamedPart(makeMesh('alarm_hinge_knuckle', hingeBlockGeo, matMetal));
  hingeBlock.position.set(0, L.hingeY - 0.006 * S, L.hingeZ - 0.008 * S);
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.086 * S, 8);
  const hingePin = makeMesh('alarm_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, L.smooth));
  const frontLatch = markNamedPart(makeMesh('alarm_front_latch', latchGeo, matTrim));
  frontLatch.position.set(0, L.hBaseTop - 0.010 * S, L.rBody * 0.98);
  animGroup.add(frontLatch);
  latchGeo.dispose();

  // 2. Hollow Interior Electronics Cavity (9V Battery, PCB, Optical Chamber & Piezo)
  const pcbGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.91, 0],
    [L.rInner * 0.92, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(20, 12));
  const pcbMesh = markNamedPart(makeMesh('alarm_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.yCavityFloor + 0.002 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const chamberGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.34, 0],
    [L.rInner * 0.36, 0.018 * S],
    [L.rInner * 0.31, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const opticalChamber = markNamedPart(makeMesh('alarm_optical_chamber', chamberGeo, matTrim));
  opticalChamber.position.set(-L.rInner * 0.34, L.yCavityFloor + 0.007 * S, L.rInner * 0.14);
  animGroup.add(opticalChamber);
  chamberGeo.dispose();

  const piezoGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.25, 0],
    [L.rInner * 0.24, 0.010 * S],
    [0, 0.010 * S]
  ], 14);
  const piezoBuzzer = markNamedPart(makeMesh('alarm_piezo_buzzer', piezoGeo, matBrass));
  piezoBuzzer.position.set(-L.rInner * 0.16, L.yCavityFloor + 0.007 * S, -L.rInner * 0.44);
  animGroup.add(piezoBuzzer);
  piezoGeo.dispose();

  const batW = 0.044 * S;
  const batH = 0.024 * S;
  const batD = 0.076 * S;
  const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW, batH, batD, 0.005 * S, 1, 2.6));
  const batteryMesh = markNamedPart(makeMesh('alarm_battery_9v', batGeo, matBattery));
  batteryMesh.position.set(L.rInner * 0.34, L.yCavityFloor + 0.007 * S + batH * 0.5, 0.004 * S);
  animGroup.add(batteryMesh);
  batGeo.dispose();

  const termGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.010 * S, 8);
  for (const [ti, tx] of [[1, -0.010 * S], [2, 0.010 * S]]) {
    const term = makeMesh(`alarm_battery_terminal_${ti}`, termGeo, matBrass);
    term.rotation.x = Math.PI * 0.5;
    term.position.set(L.rInner * 0.34 + tx, L.yCavityFloor + 0.007 * S + batH * 0.5, 0.004 * S + batD * 0.5 + 0.003 * S);
    animGroup.add(term);
  }
  termGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW + 0.014 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.4));
  const batClip = makeMesh('alarm_battery_clip', clipGeo, matMetal);
  batClip.position.set(L.rInner * 0.34, L.yCavityFloor + 0.007 * S + batH + 0.002 * S, 0.004 * S);
  animGroup.add(batClip);
  clipGeo.dispose();

  // Optional asymmetric side electrical conduit junction box
  if (hasStrobeAndGuard) {
    const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, L.smooth));
    const conduitBox = markNamedPart(makeMesh('alarm_conduit_box', conduitBoxGeo, matTrim));
    conduitBox.position.set(-L.rBody - 0.014 * S, L.hMount + 0.018 * S, -0.012 * S);
    animGroup.add(conduitBox);
    conduitBoxGeo.dispose();

    const glandGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.014 * S, 0.018 * S],
      [0.011 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 10);
    const conduitGland = makeMesh('alarm_conduit_gland', glandGeo, matMetal);
    conduitGland.rotation.z = Math.PI * 0.5;
    conduitGland.position.set(-L.rBody - 0.034 * S, L.hMount + 0.018 * S, -0.012 * S);
    animGroup.add(conduitGland);
    glandGeo.dispose();
  }

  // 3. Articulated Hinged Upper Service Cover (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });
  const lidCenterZ = -L.hingeZ;

  const lidDomeGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rInner * 0.96, 0.004 * S],
    [L.rBody * 0.98, 0.002 * S],
    [L.rBody * 1.01, 0.010 * S],
    [L.rBody * 0.95, L.hLid * 0.56],
    [L.rBody * 0.72, L.hLid * 0.88],
    [L.rLidCap, L.hLid],
    [0, L.hLid]
  ], radialSeg);
  const lidDome = markNamedPart(makeMesh('alarm_lid_dome', lidDomeGeo, matShell));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const grilleRingGeo = new THREE.TorusGeometry(L.rBody * 0.68, 0.008 * S, 8, radialSeg);
  const grilleRing = markNamedPart(makeMesh('alarm_siren_grille_ring', grilleRingGeo, matTrim));
  grilleRing.rotation.x = Math.PI * 0.5;
  grilleRing.position.set(0, L.hLid * 0.84, lidCenterZ);
  lidOffset.add(grilleRing);
  grilleRingGeo.dispose();

  // Status LED indicator jewel on front-right shoulder
  const ledPosX = -L.rBody * 0.48;
  const ledPosZ = lidCenterZ + L.rBody * 0.42;
  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.45, 0],
    [L.rLed * 1.35, 0.008 * S],
    [0, 0.008 * S]
  ], 12);
  const ledBezel = makeMesh('alarm_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(ledPosX, L.hLid * 0.82, ledPosZ);
  lidOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 12, 8);
  const ledLens = markNamedPart(makeMesh('alarm_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(ledPosX, L.hLid * 0.82 + 0.009 * S, ledPosZ);
  lidOffset.add(ledLens);
  ledLensGeo.dispose();

  // Articulated Prismatic Test/Hush Button on front-left shoulder
  const btnX = L.rBody * 0.42;
  const btnZ = lidCenterZ + L.rBody * 0.44;
  const btnBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 1.24, 0],
    [L.rBtn * 1.18, 0.011 * S],
    [0, 0.011 * S]
  ], 14);
  const btnBezel = makeMesh('alarm_test_btn_bezel', btnBezelGeo, matTrim);
  btnBezel.position.set(btnX, L.hLid * 0.80, btnZ);
  lidOffset.add(btnBezel);
  btnBezelGeo.dispose();

  const testButtonPivot = markNamedPart(mountPivotAtLocal('test_button_pivot', lidOffset, [btnX, L.hLid * 0.80 + 0.008 * S, btnZ], {
    role: 'button_press',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.008 * S, 0] },
    defaultOpenRatio: 0
  }));
  const btnGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn, 0],
    [L.rBtn * 0.96, 0.013 * S],
    [L.rBtn * 0.72, 0.017 * S],
    [0, 0.017 * S]
  ], 14);
  const testButton = markNamedPart(makeMesh('alarm_test_button', btnGeo, matButton));
  testButtonPivot.add(testButton);
  btnGeo.dispose();

  // Circular specification & safety dial decal on unobstructed center flat crown
  const matCrownDecal = makeCanvasDecal('mat_alarm_crown_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E04B56';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMOKE', cx, cy - 28, w * 0.62);
    ctx2d.fillText('ALARM', cx, cy + 4, w * 0.62);

    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TEST WEEKLY', cx, cy + 42, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });

  const decalDiam = L.rLidCap * 1.66;
  mountSurfaceDecal('alarm_crown_badge', lidDome, matCrownDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Optional Strobe Beacon Turret + Twin Side Protective Guard Rails
  if (hasStrobeAndGuard) {
    const strobeX = -L.rBody * 0.36;
    const strobeZ = lidCenterZ - L.rBody * 0.38;

    const strobeCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rStrobe * 1.18, 0],
      [L.rStrobe * 1.08, 0.014 * S],
      [0, 0.014 * S]
    ], 16);
    const strobeBase = markNamedPart(makeMesh('alarm_strobe_base', strobeCollarGeo, matMetal));
    strobeBase.position.set(strobeX, L.hLid * 0.80, strobeZ);
    lidOffset.add(strobeBase);
    strobeCollarGeo.dispose();

    const strobeCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rStrobe * 0.56, 0],
      [L.rStrobe * 0.44, L.hStrobe * 0.62],
      [0, L.hStrobe * 0.72]
    ], 12);
    const strobeCore = markNamedPart(makeMesh('alarm_strobe_core', strobeCoreGeo, matLed, false));
    strobeCore.position.set(strobeX, L.hLid * 0.80 + 0.012 * S, strobeZ);
    lidOffset.add(strobeCore);
    strobeCoreGeo.dispose();

    const strobeDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rStrobe, 0],
      [L.rStrobe * 0.96, L.hStrobe * 0.52],
      [L.rStrobe * 0.64, L.hStrobe * 0.90],
      [0, L.hStrobe]
    ], 16);
    const strobeDome = markNamedPart(makeMesh('alarm_strobe_dome', strobeDomeGeo, matGlass, false));
    strobeDome.position.set(strobeX, L.hLid * 0.80 + 0.012 * S, strobeZ);
    lidOffset.add(strobeDome);
    strobeDomeGeo.dispose();

    // Outer perimeter steel bumper ring + twin side protective arches (keeping center crown unobstructed)
    const guardRingGeo = new THREE.TorusGeometry(L.rBody * 0.88, 0.0065 * S, 8, radialSeg);
    const guardRing = markNamedPart(makeMesh('alarm_guard_ring', guardRingGeo, matMetal));
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.set(0, L.hLid * 0.66, lidCenterZ);
    lidOffset.add(guardRing);
    guardRingGeo.dispose();

    const rWire = 0.0055 * S;
    const clipBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const archX = sx * L.rBody * 0.66;
      const zSpan = L.rBody * 0.58;
      const archGeo = makeTaperedTube([
        [archX, L.hLid * 0.58, lidCenterZ - zSpan],
        [archX * 0.94, L.hLid + 0.026 * S, lidCenterZ - zSpan * 0.5],
        [archX * 0.92, L.hLid + 0.034 * S, lidCenterZ],
        [archX * 0.94, L.hLid + 0.026 * S, lidCenterZ + zSpan * 0.5],
        [archX, L.hLid * 0.58, lidCenterZ + zSpan]
      ], rWire, 14, 8);
      const archMesh = markNamedPart(makeMesh(`alarm_guard_arch_${sx > 0 ? 'l' : 'r'}`, archGeo, matMetal));
      lidOffset.add(archMesh);
      archGeo.dispose();

      for (const sz of [-1, 1]) {
        const gClip = makeMesh(`alarm_guard_clip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clipBlockGeo, matTrim);
        gClip.position.set(archX, L.hLid * 0.58, lidCenterZ + sz * zSpan);
        lidOffset.add(gClip);
      }
    }
    clipBlockGeo.dispose();
  }

  // 4. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.yCavityFloor + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hLid + 0.008 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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