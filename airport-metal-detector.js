// Asset: airport_metal_detector | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Walk-through airport security archway with segmented zone LEDs, rotary warning beacon,
// removable operator wand console, and stainless-steel divesting tray chute.

export const meta = {
  id: 'airport_metal_detector',
  name: 'Airport Metal Detector',
  pack: 'airport_port',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'security_scanner', 'rotary_beacon', 'walkthrough_portal'],
  sceneTags: ['airport', 'security', 'metal_detector', 'scanner', 'checkpoint', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left overhead conduit port for terminal power or data cabling',
    port_b: 'Right overhead conduit port for linking adjacent security gates',
    slot_1: 'Walk-through floor scan zone center for status VFX or calibration props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terminal_slate',
      options: ['terminal_slate', 'tsa_navy', 'customs_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasSideConsole: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTraySlide: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terminal Slate Gate',
      values: { colorway: 'terminal_slate', accentColor: '', archWidth: 1.00, hasSideConsole: true, hasTraySlide: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Arch',
      values: { colorway: 'tsa_navy', accentColor: '', archWidth: 0.85, hasSideConsole: false, hasTraySlide: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Accessible Customs Gate',
      values: { colorway: 'customs_amber', accentColor: '', archWidth: 1.25, hasSideConsole: true, hasTraySlide: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night High-Alert Checkpoint',
      values: { colorway: 'tsa_navy', accentColor: '#FF3B6B', archWidth: 1.05, hasSideConsole: true, hasTraySlide: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tray-Only Customs Lane',
      values: { colorway: 'customs_amber', accentColor: '#00E5FF', archWidth: 1.15, hasSideConsole: false, hasTraySlide: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_xray_baggage_scanner',
    'airport_retractable_stanchion',
    'airport_checkin_kiosk',
    'airport_luggage_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferHeroMechVehicleRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terminal_slate', 'tsa_navy', 'customs_amber'], 'terminal_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 0.85, 1.25, 1.00);
  const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
  const hasTraySlide = options.hasTraySlide !== undefined ? Boolean(options.hasTraySlide) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, hasSideConsole, hasTraySlide, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    terminal_slate: { body: '#DCE3EC', trim: '#3A4350', steel: '#B8C4D0', rubber: '#262B33', tray: '#4E6B8A', led: '#00E5FF', beacon: '#FF9E2C' },
    tsa_navy:       { body: '#2E4A72', trim: '#1F2A3A', steel: '#C2CCD8', rubber: '#22262E', tray: '#3D526B', led: '#3FB950', beacon: '#FF3B6B' },
    customs_amber:  { body: '#E5DFD3', trim: '#383E46', steel: '#B6C0CA', rubber: '#282B30', tray: '#D49A3A', led: '#FF9E2C', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.terminal_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const innerW = archWidth * 0.78 * S;
  const pillarW = 0.145 * S;
  const pillarH = 1.94 * S;
  const pillarD = 0.62 * S;
  const bootH = 0.056 * S;
  const bootW = pillarW + 0.056 * S;
  const bootD = pillarD + 0.068 * S;
  const pillarX = innerW * 0.5 + pillarW * 0.5;
  const totalW = innerW + pillarW * 2;
  const matH = 0.018 * S;
  const headerW = totalW + 0.06 * S;
  const headerH = 0.24 * S;
  const headerD = pillarD + 0.04 * S;
  const headerY = bootH + pillarH + headerH * 0.5 - 0.012 * S;
  const capH = 0.036 * S;
  const headerTopY = headerY + headerH * 0.5 + capH;
  const rBeacon = 0.068 * S;
  const beaconX = -innerW * 0.26;
  const antBoxX = innerW * 0.28;

  const L = strictLayout({
    S, innerW, pillarW, pillarH, pillarD, bootH, bootW, bootD,
    pillarX, totalW, matH, headerW, headerH, headerD, headerY,
    capH, headerTopY, rBeacon, beaconX, antBoxX,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_det_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_det_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
  });
  const matSteel = makeMat('mat_det_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_det_rotor', 'metal_hardware', {
    color: '#E6B84C', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_det_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTray = makeMat('mat_det_tray', 'cloth_accent', {
    color: pal.tray, roughness: 0.52, metalness: 0.06
  });
  const matGlass = makeMat('mat_det_glass', 'glass_clear', {
    color: '#CBEBFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_det_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconCore = makeMat('mat_det_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  const matHeaderScreen = makeCanvasDecal('mat_det_header_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A60';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = nightMode ? '#FF3B6B' : '#3FB950';
    ctx2d.fillRect(22, 22, 128, h - 44);
    ctx2d.fillStyle = '#0A1018';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(nightMode ? 'ALERT' : 'PASS', 86, h * 0.5, 114);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SECURITY CHECK', 170, h * 0.36, 310);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ZONES: 18  CNT: 0418', 170, h * 0.70, 310);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.06,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matFloorDecal = makeCanvasDecal('mat_det_floor_mat', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B838';
    ctx2d.fillRect(14, 14, w - 28, 18);
    ctx2d.fillRect(14, h - 32, w - 28, 18);
    ctx2d.strokeStyle = '#E8B838';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.62);
    ctx2d.lineTo(w * 0.50, h * 0.36);
    ctx2d.lineTo(w * 0.72, h * 0.62);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WALK THROUGH', w * 0.5, h * 0.82, w - 48);
  }, { width: 256, height: 256, transparent: false, roughness: 0.84, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terminal_slate;
    const lHex = rHex(applied.accentColor, p.led);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_det_body) matByName.mat_det_body.color.set(p.body);
    if (matByName.mat_det_trim) matByName.mat_det_trim.color.set(p.trim);
    if (matByName.mat_det_steel) matByName.mat_det_steel.color.set(p.steel);
    if (matByName.mat_det_rubber) matByName.mat_det_rubber.color.set(p.rubber);
    if (matByName.mat_det_tray) matByName.mat_det_tray.color.set(p.tray);
    if (matByName.mat_det_led) {
      matByName.mat_det_led.color.set(lHex);
      setDayEmissive(matByName.mat_det_led, lHex, 0.28);
      setNightEmissive(matByName.mat_det_led, lHex, 1.55);
    }
    if (matByName.mat_det_beacon_core) {
      matByName.mat_det_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_det_beacon_core, bHex, 0.35);
      setNightEmissive(matByName.mat_det_beacon_core, bHex, 1.75);
    }
    if (matByName.mat_det_header_screen) {
      setDayEmissive(matByName.mat_det_header_screen, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_det_header_screen, lHex, 1.15);
    }
  });

  // Walk-through non-slip floor mat
  const matGeo = makeRoundedBox(L.innerW + 0.024 * S, L.matH, L.pillarD * 0.90, 0.006 * S, 1, 2.8);
  const floorMat = markNamedPart(makeMesh('det_floor_mat', matGeo, matRubber));
  floorMat.position.set(0, L.matH * 0.5, 0);
  animGroup.add(floorMat);
  matGeo.dispose();

  mountSurfaceDecal('det_floor_chevron', floorMat, matFloorDecal, [L.innerW * 0.72, L.pillarD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Left (+X) and Right (-X) Detector Pillar Groups
  const pillarLGroup = makeGroup('det_pillar_l_grp');
  const pillarRGroup = makeGroup('det_pillar_r_grp');
  animGroup.add(pillarLGroup, pillarRGroup);

  const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW, L.bootH, L.bootD, 0.014 * S, 2, L.smooth));
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.022 * S, 2, L.smooth));
  const bumperGeo = makeRoundedBox(L.pillarW + 0.028 * S, 0.075 * S, L.pillarD + 0.032 * S, 0.016 * S, 1, 2.5);
  const innerPlateGeo = makeRoundedBox(0.016 * S, L.pillarH * 0.78, L.pillarD * 0.72, 0.006 * S, 1, 2.8);
  const bezelGeo = makeRoundedBox(0.044 * S, L.pillarH * 0.84, 0.020 * S, 0.006 * S, 1, 2.8);
  const ledBarGeo = makeRoundedBox(0.024 * S, 0.24 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 8);

  for (const [sgn, tag, grp] of [[1, 'l', pillarLGroup], [-1, 'r', pillarRGroup]]) {
    const px = sgn * L.pillarX;

    const boot = markNamedPart(makeMesh(`det_boot_${tag}`, bootGeo, matRubber));
    boot.position.set(px, L.bootH * 0.5, 0);
    grp.add(boot);

    const col = markNamedPart(makeMesh(`det_pillar_${tag}`, colGeo, matBody));
    col.position.set(px, L.bootH + L.pillarH * 0.5 - 0.008 * S, 0);
    grp.add(col);

    // Inner recessed-look emitter/receiver sensor plate
    const innerPlate = makeMesh(`det_sensor_plate_${tag}`, innerPlateGeo, matTrim);
    innerPlate.position.set(px - sgn * (L.pillarW * 0.5 + 0.003 * S), L.bootH + L.pillarH * 0.5, 0);
    grp.add(innerPlate);

    // Waist & lower rubber impact bumpers
    for (const [bi, by] of [[1, 0.24 * S], [2, 0.94 * S]]) {
      const bump = makeMesh(`det_bumper_${tag}_${bi}`, bumperGeo, matRubber);
      bump.position.set(px, L.bootH + by, 0);
      grp.add(bump);
    }

    // Outer floor anchor bolts
    for (const [zi, sz] of [[1, 1], [2, -1]]) {
      const bolt = makeMesh(`det_bolt_${tag}_${zi}`, boltGeo, matSteel);
      bolt.position.set(px + sgn * (L.bootW * 0.36), L.bootH - 0.004 * S, sz * (L.bootD * 0.38));
      grp.add(bolt);
    }

    // Front (+Z) and Rear (-Z) vertical LED zone indicator channels
    for (const [fz, fTag] of [[1, 'f'], [-1, 'b']]) {
      const bezel = makeMesh(`det_led_bezel_${tag}_${fTag}`, bezelGeo, matTrim);
      bezel.position.set(px, L.bootH + L.pillarH * 0.5, fz * (L.pillarD * 0.5 + 0.006 * S));
      grp.add(bezel);

      for (let seg = 0; seg < 4; seg++) {
        const ly = L.bootH + 0.34 * S + seg * 0.38 * S;
        const bar = makeMesh(`det_led_${tag}_${fTag}_${seg + 1}`, ledBarGeo, matLed, false);
        bar.position.set(px, ly, fz * (L.pillarD * 0.5 + 0.015 * S));
        grp.add(bar);
      }
    }
  }
  bootGeo.dispose(); colGeo.dispose(); bumperGeo.dispose();
  innerPlateGeo.dispose(); bezelGeo.dispose(); ledBarGeo.dispose(); boltGeo.dispose();

  // Overhead Header Crossbeam Group
  const headerGroup = makeGroup('det_header_grp');
  animGroup.add(headerGroup);

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.026 * S, 2, L.smooth));
  const headerMain = markNamedPart(makeMesh('det_header_beam', headerGeo, matBody));
  headerMain.position.set(0, L.headerY, 0);
  headerGroup.add(headerMain);
  headerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW - 0.06 * S, L.capH, L.headerD - 0.06 * S, 0.012 * S, 2, L.smooth));
  const headerCap = markNamedPart(makeMesh('det_header_cap', capGeo, matTrim));
  headerCap.position.set(0, L.headerY + L.headerH * 0.5 + L.capH * 0.5 - 0.006 * S, 0);
  headerGroup.add(headerCap);
  capGeo.dispose();

  // Front (+Z) Recessed Status Display Bay + Screen + Protective Glass
  const dispW = Math.min(L.innerW * 0.88, 0.78 * S);
  const dispH = L.headerH * 0.68;
  const dispFrameGeo = makeRecessedPanel(dispW, dispH, 0.044 * S, 0.022 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const dispFrame = markNamedPart(makeMesh('det_display_frame', dispFrameGeo, matTrim));
  dispFrame.position.set(0, L.headerY, L.headerD * 0.5 + 0.016 * S);
  headerGroup.add(dispFrame);
  dispFrameGeo.dispose();

  const screenGeo = makeRoundedBox(dispW - 0.052 * S, dispH - 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.8);
  const screenPlate = makeMesh('det_display_plate', screenGeo, matRubber, false);
  screenPlate.position.set(0, L.headerY, L.headerD * 0.5 + 0.020 * S);
  headerGroup.add(screenPlate);
  screenGeo.dispose();

  mountSurfaceDecal('det_display_readout', screenPlate, matHeaderScreen, [dispW - 0.058 * S, dispH - 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: headerGroup
  });

  const lensGeo = makeRoundedBox(dispW - 0.046 * S, dispH - 0.046 * S, 0.008 * S, 0.003 * S, 1, 2.8);
  const dispLens = makeMesh('det_display_glass', lensGeo, matGlass, false);
  dispLens.position.set(0, L.headerY, L.headerD * 0.5 + 0.036 * S);
  headerGroup.add(dispLens);
  lensGeo.dispose();

  // Rear (-Z) Header Service Hatch, Cooling Louvers & Exit Status Bar
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(dispW * 0.92, L.headerH * 0.64, 0.024 * S, 0.008 * S, 1, 2.6));
  const rearHatch = markNamedPart(makeMesh('det_rear_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.headerY, -L.headerD * 0.5 - 0.008 * S);
  headerGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = makeRoundedBox(dispW * 0.72, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`det_rear_louver_${lv + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.headerY - 0.042 * S + lv * 0.028 * S, -L.headerD * 0.5 - 0.019 * S);
    headerGroup.add(louver);
  }
  louverGeo.dispose();

  const rearStatusGeo = makeRoundedBox(dispW * 0.64, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.8);
  const rearStatus = makeMesh('det_rear_status_bar', rearStatusGeo, matLed, false);
  rearStatus.position.set(0, L.headerY + 0.048 * S, -L.headerD * 0.5 - 0.019 * S);
  headerGroup.add(rearStatus);
  rearStatusGeo.dispose();

  // Side Conduit Power/Data Flanges (port_a / port_b)
  const portGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.018 * S],
    [0.032 * S, 0.018 * S], [0.032 * S, 0.046 * S], [0, 0.046 * S]
  ], 12);
  for (const [sgn, tag] of [[-1, 'a'], [1, 'b']]) {
    const port = makeMesh(`det_conduit_port_${tag}`, portGeo, matSteel);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.headerW * 0.5 - 0.006 * S), L.headerY, -0.06 * S);
    headerGroup.add(port);
  }
  portGeo.dispose();

  // Rotary Warning Beacon Assembly (Top Header, Offset Left for Hero Asymmetry)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.024 * S],
    [L.rBeacon * 0.96, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('det_beacon_base', beaconBaseGeo, matSteel));
  beaconBase.position.set(L.beaconX, L.headerTopY - 0.008 * S, 0);
  headerGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.beaconX, L.headerTopY + 0.048 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorCoreGeo = makeLatheProfile([
    [0, -0.026 * S], [0.020 * S, -0.026 * S], [0.024 * S, 0.012 * S],
    [0.014 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  rotorPivot.add(makeMesh('det_beacon_core', rotorCoreGeo, matBeaconCore, false));
  rotorCoreGeo.dispose();

  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const reflector = markNamedPart(makeMesh('det_beacon_reflector', reflectorGeo, matRotor));
  reflector.position.set(0, 0.002 * S, 0);
  rotorPivot.add(reflector);
  reflectorGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.058 * S],
    [L.rBeacon * 0.86, 0.092 * S], [L.rBeacon * 0.52, 0.114 * S], [0, 0.120 * S]
  ], 16);
  const beaconDome = makeMesh('det_beacon_dome', domeGeo, matGlass, false);
  beaconDome.position.set(L.beaconX, L.headerTopY + 0.022 * S, 0);
  headerGroup.add(beaconDome);
  domeGeo.dispose();

  // Top-Right RF Telemetry Junction Box & Dual Calibration Antennas (Outside Beacon Sweep)
  const antBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  const antBox = markNamedPart(makeMesh('det_rf_box', antBoxGeo, matTrim));
  antBox.position.set(L.antBoxX, L.headerTopY + 0.018 * S, -0.04 * S);
  headerGroup.add(antBox);
  antBoxGeo.dispose();

  const antGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.010 * S, 0.03 * S],
    [0.006 * S, 0.15 * S], [0.011 * S, 0.165 * S], [0, 0.172 * S]
  ], 8);
  for (const [ai, ax] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const ant = makeMesh(`det_rf_antenna_${ai}`, antGeo, matSteel);
    ant.position.set(L.antBoxX + ax, L.headerTopY + 0.038 * S, -0.04 * S);
    headerGroup.add(ant);
  }
  antGeo.dispose();

  // Optional Asymmetric Side Operator Console + Handheld Security Wand (-X Pillar)
  if (hasSideConsole) {
    const conX = -L.pillarX - L.pillarW * 0.5;
    const conY = 1.18 * S;

    makeStrutBetween('det_console_bracket', [conX + 0.02 * S, conY - 0.06 * S, 0], [conX - 0.11 * S, conY, 0], [0.024 * S, 0.020 * S], matTrim, {
      embed: 0.015 * S, radialSeg: 8, parent: pillarRGroup
    });

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.20 * S, 0.018 * S, 2, 2.5));
    const podMesh = markNamedPart(makeMesh('det_operator_console', podGeo, matBody));
    podMesh.position.set(conX - 0.15 * S, conY + 0.02 * S, 0);
    pillarRGroup.add(podMesh);
    podGeo.dispose();

    const matKeypad = makeCanvasDecal('mat_det_keypad', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#18202C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.fillRect(22, 20, w - 44, 54);
      ctx2d.fillStyle = '#0B121A';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SENS: 85%', w * 0.5, 56, w - 64);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillStyle = (r === 2 && c === 2) ? '#FF3B6B' : '#4A5668';
          ctx2d.fillRect(28 + c * 68, 96 + r * 46, 52, 34);
        }
      }
    }, { width: 256, height: 256, transparent: false, roughness: 0.30, metalness: 0.05 });

    mountSurfaceDecal('det_console_keypad', podMesh, matKeypad, [0.15 * S, 0.18 * S], {
      face: '-x',
      surfaceOffset: 0.0045 * S,
      parent: pillarRGroup
    });

    // Holster & Handheld Metal Detector Wand
    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.068 * S, 0.010 * S, 1, 2.6));
    const holster = makeMesh('det_wand_holster', holsterGeo, matTrim);
    holster.position.set(conX - 0.024 * S, conY - 0.24 * S, 0.14 * S);
    pillarRGroup.add(holster);
    holsterGeo.dispose();

    const wandGripGeo = makeRoundedBox(0.036 * S, 0.16 * S, 0.040 * S, 0.012 * S, 1, 2.4);
    const wandGrip = markNamedPart(makeMesh('det_hand_wand_grip', wandGripGeo, matRubber));
    wandGrip.position.set(conX - 0.032 * S, conY - 0.20 * S, 0.14 * S);
    pillarRGroup.add(wandGrip);
    wandGripGeo.dispose();

    const wandHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.20 * S, 0.072 * S, 0.008 * S, 1, 2.4));
    const wandHead = makeMesh('det_hand_wand_paddle', wandHeadGeo, matTrim);
    wandHead.position.set(conX - 0.032 * S, conY - 0.04 * S, 0.14 * S);
    pillarRGroup.add(wandHead);
    wandHeadGeo.dispose();

    const cablePts = [
      [conX - 0.12 * S, conY - 0.08 * S, 0.04 * S],
      [conX - 0.14 * S, conY - 0.24 * S, 0.07 * S],
      [conX - 0.10 * S, conY - 0.34 * S, 0.11 * S],
      [conX - 0.032 * S, conY - 0.27 * S, 0.14 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.008 * S, 12, 6);
    pillarRGroup.add(makeMesh('det_wand_cable', cableGeo, matRubber));
    cableGeo.dispose();
  }

  // Optional Asymmetric Stainless-Steel Personal Items Tray Slide (+X Pillar)
  if (hasTraySlide) {
    const chX = L.pillarX + L.pillarW * 0.5;
    const chY = 0.86 * S;
    const chuteW = 0.28 * S;
    const chuteD = L.pillarD * 1.18;

    const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(chuteW, 0.028 * S, chuteD, 0.008 * S, 1, 2.6));
    const chuteBed = markNamedPart(makeMesh('det_tray_slide_bed', bedGeo, matSteel));
    chuteBed.position.set(chX + chuteW * 0.5 + 0.006 * S, chY, 0);
    pillarLGroup.add(chuteBed);
    bedGeo.dispose();

    const railGeo = makeRoundedBox(0.020 * S, 0.056 * S, chuteD, 0.006 * S, 1, 2.6);
    const outerRail = makeMesh('det_tray_slide_rail', railGeo, matTrim);
    outerRail.position.set(chX + chuteW + 0.002 * S, chY + 0.034 * S, 0);
    pillarLGroup.add(outerRail);
    railGeo.dispose();

    for (const [bi, sz] of [[1, 1], [2, -1]]) {
      makeStrutBetween(`det_tray_brace_${bi}`,
        [chX - 0.015 * S, chY - 0.24 * S, sz * (chuteD * 0.34)],
        [chX + chuteW * 0.78, chY - 0.006 * S, sz * (chuteD * 0.34)],
        [0.018 * S, 0.016 * S], matTrim, { embed: 0.015 * S, radialSeg: 8, parent: pillarLGroup }
      );
    }

    const trayGeo = makeRecessedPanel(chuteW * 0.82, 0.048 * S, chuteD * 0.44, 0.018 * S, 0.032 * S, 0.006 * S, { upAxis: '+y' });
    for (const [ti, tz] of [[1, -chuteD * 0.20], [2, chuteD * 0.22]]) {
      const tray = makeMesh(`det_security_tray_${ti}`, trayGeo, matTray);
      tray.position.set(chX + chuteW * 0.48 + 0.006 * S, chY + 0.036 * S, tz);
      pillarLGroup.add(tray);
    }
    trayGeo.dispose();
  }

  // Hardware Interface Sockets
  addSocket('port_a', animGroup, [-L.headerW * 0.5 - 0.042 * S, L.headerY, -0.06 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.headerW * 0.5 + 0.042 * S, L.headerY, -0.06 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('slot_1', animGroup, [0, L.matH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  // 3 Analytical Box Colliders (Preserves True Walk-Through Portal Opening)
  addAutoCollider(pillarLGroup, { name: 'col_det_pillar_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(pillarRGroup, { name: 'col_det_pillar_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(headerGroup, { name: 'col_det_header', type: 'box', parentNode: animGroup, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}