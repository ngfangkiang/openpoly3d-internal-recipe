// Asset: prison_walk_detector | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2m modular prison walk-through metal detector checkpoint with hinged security gate, multi-zone LED arrays, and optional belongings chute.

export const meta = {
  id: 'prison_walk_detector',
  name: 'Prison Walk-Through Detector',
  pack: 'prison_escape',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'security_scanner', 'openable_gate', 'customizable_colorway'],
  sceneTags: ['prison', 'security', 'metal_detector', 'checkpoint', 'modular', 'industrial', 'gate'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular wall mating face at X = -1.0m',
    snap_right: 'Right 2m modular wall mating face at X = +1.0m',
    front_entry: 'Front floor approach threshold facing +Z',
    slot_1: 'Belongings inspection chute or security tray drop point',
    top_stack: 'Top center of detector header for auxiliary beacons or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_steel',
      options: ['penitentiary_steel', 'high_sec_amber', 'federal_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 2.00,
      max: 2.50,
      step: 0.10
    },
    hasInspectionTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'strobe_cage',
      options: ['strobe_cage', 'dual_camera', 'minimal_cap']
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
      label: 'Penitentiary Strobe Checkpoint',
      values: { colorway: 'penitentiary_steel', accentColor: '', gateHeight: 2.20, hasInspectionTray: true, topTrimStyle: 'strobe_cage', openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Federal Arch',
      values: { colorway: 'federal_slate', accentColor: '', gateHeight: 2.00, hasInspectionTray: false, topTrimStyle: 'minimal_cap', openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall High-Sec Open Portal',
      values: { colorway: 'high_sec_amber', accentColor: '', gateHeight: 2.50, hasInspectionTray: true, topTrimStyle: 'dual_camera', openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Lockdown Alert Night',
      values: { colorway: 'penitentiary_steel', accentColor: '#FF3B30', gateHeight: 2.30, hasInspectionTray: true, topTrimStyle: 'strobe_cage', openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Dual-CCTV Pass-Through',
      values: { colorway: 'high_sec_amber', accentColor: '#00E5FF', gateHeight: 2.20, hasInspectionTray: false, topTrimStyle: 'dual_camera', openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'prison_cell_door_2m',
    'prison_guard_desk',
    'prison_cctv_wall_unit',
    'prison_barbed_fence_2m'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_steel', 'high_sec_amber', 'federal_slate'], 'penitentiary_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 2.00, 2.50, 2.20);
  const hasInspectionTray = options.hasInspectionTray !== undefined ? Boolean(options.hasInspectionTray) : true;
  const topTrimStyle = pick(options.topTrimStyle, ['strobe_cage', 'dual_camera', 'minimal_cap'], 'strobe_cage');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, hasInspectionTray, topTrimStyle, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    penitentiary_steel: {
      body: '#7B8591', dark: '#363C45', steel: '#B8C4D0', rubber: '#272B32',
      hazard: '#E59D2C', bin: '#4D5D73', alert: '#FF3B30', ready: '#2ECC71'
    },
    high_sec_amber: {
      body: '#58606B', dark: '#2C3138', steel: '#AEB9C4', rubber: '#22262C',
      hazard: '#F2A900', bin: '#C96A1E', alert: '#FF9E2C', ready: '#00E5FF'
    },
    federal_slate: {
      body: '#959FA9', dark: '#3E4652', steel: '#C8D2DC', rubber: '#2A2F36',
      hazard: '#D9534F', bin: '#5A6674', alert: '#FF3B6B', ready: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_steel;
  const alertHex = resolveHex(accentColor, pal.alert);

  const wallW = 2.0;
  const baseH = 0.038;
  const baseD = 0.72;
  const laneW = 0.82;
  const colW = 0.15;
  const colD = 0.62;
  const headerH = 0.28;
  const headerD = 0.66;
  const headerW = laneW + colW * 2 + 0.04;
  const colH = gateHeight - baseH - headerH + 0.012;
  const headerCenterY = baseH + colH - 0.012 + headerH * 0.5;
  const headerTopY = headerCenterY + headerH * 0.5;
  const colCenterX = laneW * 0.5 + colW * 0.5;
  const colOuterX = laneW * 0.5 + colW;
  const wingW = wallW * 0.5 - colOuterX;
  const wingCenterX = wallW * 0.5 - wingW * 0.5;
  const wingD = 0.22;
  const wingBulkheadH = 0.86;
  const wingTopY = Math.min(gateHeight - 0.12, 2.04);
  const trayY = 0.84;
  const totalH = headerTopY + (topTrimStyle === 'minimal_cap' ? 0.06 : 0.22);

  const L = strictLayout({
    wallW, baseH, baseD, laneW, colW, colD, headerH, headerD, headerW,
    colH, headerCenterY, headerTopY, colCenterX, colOuterX,
    wingW, wingCenterX, wingD, wingBulkheadH, wingTopY, trayY, totalH,
    gateHeight, hasInspectionTray
  });

  const smooth = roleProfile.smoothness || 2.45;
  const weath = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_det_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.16,
    microKind: 'panel_lines', weathering: weath, aoYRange: [0, L.totalH]
  });
  const matDark = makeMat('mat_det_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.48, metalness: 0.28,
    weathering: weath, aoYRange: [0, L.totalH]
  });
  const matSteel = makeMat('mat_det_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_det_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', aoYRange: [0, 0.25]
  });
  const matHazard = makeMat('mat_det_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.42, metalness: 0.08
  });
  const matBin = makeMat('mat_det_bin', 'cloth_accent', {
    color: pal.bin, roughness: 0.62, metalness: 0.04
  });
  const matGlass = makeMat('mat_det_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matAlert = makeMat('mat_det_alert', 'emissive_core', {
    color: alertHex, roughness: 0.14, metalness: 0.10,
    emissive: alertHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: alertHex, dayEmissiveIntensity: 0.28,
    nightEmissive: alertHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReady = makeMat('mat_det_ready', 'emissive_core', {
    color: pal.ready, roughness: 0.16, metalness: 0.08,
    emissive: pal.ready, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.ready, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ready, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_steel;
    const aHex = rHex(applied.accentColor, p.alert);
    if (matByName.mat_det_body) matByName.mat_det_body.color.set(p.body);
    if (matByName.mat_det_dark) matByName.mat_det_dark.color.set(p.dark);
    if (matByName.mat_det_steel) matByName.mat_det_steel.color.set(p.steel);
    if (matByName.mat_det_rubber) matByName.mat_det_rubber.color.set(p.rubber);
    if (matByName.mat_det_hazard) matByName.mat_det_hazard.color.set(p.hazard);
    if (matByName.mat_det_bin) matByName.mat_det_bin.color.set(p.bin);
    if (matByName.mat_det_alert) {
      matByName.mat_det_alert.color.set(aHex);
      setDayEmissive(matByName.mat_det_alert, aHex, 0.28);
      setNightEmissive(matByName.mat_det_alert, aHex, 1.55);
    }
    if (matByName.mat_det_ready) {
      matByName.mat_det_ready.color.set(p.ready);
      setDayEmissive(matByName.mat_det_ready, p.ready, 0.22);
      setNightEmissive(matByName.mat_det_ready, p.ready, 1.15);
    }
  });

  const floorPadGeo = makeRoundedBox(L.wallW, L.baseH, L.baseD, 0.008, {
    segments: 1, smoothness: smooth, flatAxes: ['x']
  });
  const floorPad = markNamedPart(makeMesh('checkpoint_floor_pad', floorPadGeo, matRubber));
  floorPad.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(floorPad);
  floorPadGeo.dispose();

  const treadGeo = makeRoundedBox(L.laneW - 0.06, 0.008, 0.042, 0.003, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const tz = -0.21 + i * 0.14;
    const tread = makeMesh(`floor_tread_${i + 1}`, treadGeo, matDark);
    tread.position.set(0, L.baseH + 0.002, tz);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  const thresholdStripGeo = makeRoundedBox(L.laneW - 0.04, 0.008, 0.044, 0.003, 1, 2.5);
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`floor_hazard_strip_${sz > 0 ? 'f' : 'b'}`, thresholdStripGeo, matHazard);
    strip.position.set(0, L.baseH + 0.002, sz * (L.baseD * 0.5 - 0.048));
    animGroup.add(strip);
  }
  thresholdStripGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.016, 2, smooth));
  const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.036, 0.085, L.colD + 0.036, 0.012, 1, 2.6));
  const ledStripGeo = makeRoundedBox(0.018, L.colH * 0.72, 0.016, 0.005, 1, 2.4);
  const bumperGeo = makeRoundedBox(L.colW + 0.022, 0.055, L.colD + 0.022, 0.010, 1, 2.5);
  const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.016, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const colMesh = markNamedPart(makeMesh(`detector_column_${tag}`, colGeo, matBody));
    colMesh.position.set(sgn * L.colCenterX, L.baseH - 0.012 + L.colH * 0.5, 0);
    animGroup.add(colMesh);

    const boot = makeMesh(`detector_boot_${tag}`, bootGeo, matDark);
    boot.position.set(sgn * L.colCenterX, L.baseH + 0.034, 0);
    animGroup.add(boot);

    const bumper = makeMesh(`detector_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(sgn * L.colCenterX, L.baseH + 0.34, 0);
    animGroup.add(bumper);

    const innerCoilGeo = makeRecessedPanel(0.030, L.colH * 0.76, L.colD * 0.76, 0.036, 0.016, 0.006, {
      upAxis: sgn < 0 ? '+x' : '-x'
    });
    const innerCoil = makeMesh(`detector_coil_bay_${tag}`, innerCoilGeo, matDark);
    innerCoil.position.set(sgn * (L.laneW * 0.5 + 0.004), L.baseH + L.colH * 0.52, 0);
    animGroup.add(innerCoil);
    innerCoilGeo.dispose();

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const led = makeMesh(`detector_zone_led_${tag}_${zTag}`, ledStripGeo, sz > 0 ? matAlert : matReady, false);
      led.position.set(sgn * (L.laneW * 0.5 + 0.024), L.baseH + L.colH * 0.52, sz * (L.colD * 0.5 + 0.004));
      animGroup.add(led);

      const bolt = makeMesh(`detector_foot_bolt_${tag}_${zTag}`, boltGeo, matSteel);
      bolt.position.set(sgn * (L.colCenterX + sgn * 0.06), L.baseH + 0.078, sz * (L.colD * 0.5 - 0.04));
      animGroup.add(bolt);
    }
  }
  colGeo.dispose(); bootGeo.dispose(); ledStripGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.018, 2, smooth));
  const headerMesh = markNamedPart(makeMesh('detector_header', headerGeo, matBody));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const collarGeo = makeRoundedBox(L.headerW + 0.028, 0.038, L.headerD + 0.028, 0.010, 1, 2.6);
  const headerCollar = makeMesh('detector_header_collar', collarGeo, matDark);
  headerCollar.position.set(0, L.headerCenterY - L.headerH * 0.5 + 0.016, 0);
  animGroup.add(headerCollar);
  collarGeo.dispose();

  const frontBayGeo = makeRecessedPanel(0.76, 0.175, 0.036, 0.022, 0.018, 0.006, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('detector_front_panel', frontBayGeo, matDark));
  frontBay.position.set(0, L.headerCenterY, L.headerD * 0.5 + 0.005);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_det_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A5068';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#E59D2C';
    ctx2d.fillRect(18, 16, w - 36, 28);
    ctx2d.fillStyle = '#10161D';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRISON SEC-04 // WALK-THROUGH SCANNER', w * 0.5, 36, w - 48);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ZONE: 00  SENS: HI', 28, 80, 290);

    ctx2d.fillStyle = '#2ECC71';
    ctx2d.fillRect(340, 56, 144, 52);
    ctx2d.fillStyle = '#0C1410';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PROCEED', 412, 90, 130);

    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = '14px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('REMOVE ALL METAL ITEMS BEFORE ENTRY', 28, 108, 300);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.06,
    transparent: false,
    dayEmissive: '#48A8C8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#68D4FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('detector_lcd_screen', frontBay, matLcdDecal, [0.70, 0.125], {
    face: '+z', insideRecess: true, recessDepth: 0.015, surfaceOffset: 0.004, parent: animGroup
  });

  const statusLampGeo = makeRoundedBox(0.11, 0.036, 0.020, 0.007, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const lamp = makeMesh(`header_status_lamp_${sgn < 0 ? 'l' : 'r'}`, statusLampGeo, sgn < 0 ? matReady : matAlert, false);
    lamp.position.set(sgn * 0.47, L.headerCenterY, L.headerD * 0.5 + 0.008);
    animGroup.add(lamp);
  }
  statusLampGeo.dispose();

  const rearBayGeo = makeRecessedPanel(0.68, 0.17, 0.032, 0.022, 0.015, 0.006, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('detector_rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.headerCenterY, -(L.headerD * 0.5 + 0.004));
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(0.24, 0.014, 0.012, 0.003, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`rear_louver_${i + 1}`, louverGeo, matSteel);
    lv.position.set(-0.16, L.headerCenterY - 0.042 + i * 0.028, -(L.headerD * 0.5 + 0.010));
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const rearSwitchBox = makeMesh('rear_power_box', makeRoundedBox(0.16, 0.11, 0.034, 0.008, 1, 2.5), matSteel);
  rearSwitchBox.position.set(0.18, L.headerCenterY, -(L.headerD * 0.5 + 0.014));
  animGroup.add(rearSwitchBox);

  makeStrutBetween(
    'rear_power_conduit',
    [0.18, L.headerCenterY - 0.05, -(L.headerD * 0.5 + 0.016)],
    [L.colCenterX, L.headerCenterY - 0.24, -(L.colD * 0.5 - 0.02)],
    0.014, matDark, { embed: 0.015, radialSeg: 8, parent: animGroup }
  );

  const bulkheadGeo = makeRoundedBox(L.wingW + 0.016, L.wingBulkheadH, L.wingD, 0.012, {
    segments: 1, smoothness: smooth, flatAxes: ['x']
  });
  const topRailGeo = makeRoundedBox(L.wingW + 0.016, 0.068, L.wingD + 0.016, 0.010, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const midRailGeo = makeRoundedBox(L.wingW + 0.016, 0.052, L.wingD + 0.012, 0.008, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const isRightTraySide = sgn > 0 && hasInspectionTray;
    const bhH = isRightTraySide ? L.trayY - L.baseH - 0.02 : L.wingBulkheadH;
    const wingBhGeo = isRightTraySide
      ? makeRoundedBox(L.wingW + 0.016, bhH, L.wingD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] })
      : bulkheadGeo;

    const bhMesh = markNamedPart(makeMesh(`wing_bulkhead_${tag}`, wingBhGeo, matBody));
    bhMesh.position.set(sgn * (L.wingCenterX - 0.008), L.baseH - 0.010 + bhH * 0.5, 0);
    animGroup.add(bhMesh);
    if (isRightTraySide) wingBhGeo.dispose();

    const topRail = makeMesh(`wing_top_rail_${tag}`, topRailGeo, matDark);
    topRail.position.set(sgn * (L.wingCenterX - 0.008), L.wingTopY, 0);
    animGroup.add(topRail);

    const barStartY = isRightTraySide ? L.trayY + 0.34 : L.baseH + L.wingBulkheadH - 0.01;
    if (isRightTraySide) {
      const chuteHeader = makeMesh('wing_chute_transom_r', midRailGeo, matDark);
      chuteHeader.position.set(sgn * (L.wingCenterX - 0.008), barStartY, 0);
      animGroup.add(chuteHeader);
    } else {
      const dadoCap = makeMesh(`wing_dado_cap_${tag}`, midRailGeo, matDark);
      dadoCap.position.set(sgn * (L.wingCenterX - 0.008), L.baseH + L.wingBulkheadH - 0.01, 0);
      animGroup.add(dadoCap);
    }

    const barLen = L.wingTopY - barStartY;
    const rBar = 0.015;
    const barGeo = new THREE.CylinderGeometry(rBar, rBar, barLen + 0.02, 8);
    for (let bi = 0; bi < 3; bi++) {
      const bx = sgn * (L.colOuterX + 0.085 + bi * ((L.wingW - 0.16) / 2));
      const bar = makeMesh(`wing_prison_bar_${tag}_${bi + 1}`, barGeo, matSteel);
      bar.position.set(bx, barStartY + barLen * 0.5, 0);
      animGroup.add(bar);
    }
    barGeo.dispose();
  }
  bulkheadGeo.dispose(); topRailGeo.dispose(); midRailGeo.dispose();

  if (hasInspectionTray) {
    const trayW = L.wingW - 0.07;
    const trayD = 0.64;
    const trayCenterX = L.colOuterX + trayW * 0.5 + 0.02;

    const chuteBed = markNamedPart(makeMesh(
      'inspection_chute_bed',
      bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.032, trayD, 0.008, 1, 2.5)),
      matSteel
    ));
    chuteBed.position.set(trayCenterX, L.trayY, 0);
    animGroup.add(chuteBed);

    const sideRailGeo = makeRoundedBox(0.022, 0.068, trayD, 0.006, 1, 2.4);
    for (const rs of [-1, 1]) {
      const rail = makeMesh(`chute_side_rail_${rs < 0 ? 'in' : 'out'}`, sideRailGeo, matDark);
      rail.position.set(trayCenterX + rs * (trayW * 0.5 - 0.011), L.trayY + 0.036, 0);
      animGroup.add(rail);
    }
    sideRailGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `chute_support_leg_${sz > 0 ? 'f' : 'b'}`,
        [trayCenterX, L.baseH - 0.008, sz * (trayD * 0.5 - 0.07)],
        [trayCenterX, L.trayY - 0.008, sz * (trayD * 0.5 - 0.07)],
        0.018, matDark, { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
    }

    const binGeo = makeRecessedPanel(trayW * 0.72, 0.075, 0.28, 0.018, 0.058, 0.007, { upAxis: '+y' });
    const binMesh = markNamedPart(makeMesh('belongings_tray_bin', binGeo, matBin));
    binMesh.position.set(trayCenterX, L.trayY + 0.016 + 0.0375 - 0.004, 0.05);
    animGroup.add(binMesh);
    binGeo.dispose();
  }

  if (topTrimStyle === 'strobe_cage') {
    const plinth = markNamedPart(makeMesh(
      'beacon_plinth',
      bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.048, 0.24, 0.012, 1, 2.5)),
      matDark
    ));
    plinth.position.set(0, L.headerTopY + 0.018, 0);
    animGroup.add(plinth);

    const domeGeo = makeLatheProfile([
      [0.0, 0.0], [0.072, 0.0], [0.072, 0.078], [0.062, 0.118], [0.036, 0.142], [0.0, 0.148]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.headerTopY + 0.038, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0.0, 0.0], [0.044, 0.0], [0.044, 0.062], [0.026, 0.105], [0.0, 0.112]
    ], 12);
    const coreMesh = markNamedPart(makeMesh('beacon_emissive_core', coreGeo, matAlert, false));
    coreMesh.position.set(0, L.headerTopY + 0.042, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.088, 0.009, 6, 16);
    const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, L.headerTopY + 0.145, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
      makeStrutBetween(
        `beacon_cage_strut_${ci + 1}`,
        [Math.cos(ang) * 0.088, L.headerTopY + 0.036, Math.sin(ang) * 0.088],
        [Math.cos(ang) * 0.088, L.headerTopY + 0.148, Math.sin(ang) * 0.088],
        0.008, matSteel, { embed: 0.008, radialSeg: 6, parent: animGroup }
      );
    }
  } else if (topTrimStyle === 'dual_camera') {
    const camMountGeo = makeRoundedBox(0.12, 0.065, 0.12, 0.010, 1, 2.5);
    const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.095, 0.18, 0.014, 1, 2.5));
    const camLensGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.034, 12);
    const camLedGeo = new THREE.SphereGeometry(0.010, 8, 6);

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const mount = makeMesh(`cctv_mount_${tag}`, camMountGeo, matDark);
      mount.position.set(sgn * 0.36, L.headerTopY + 0.025, 0.08);
      animGroup.add(mount);

      const camBody = markNamedPart(makeMesh(`cctv_housing_${tag}`, camBodyGeo, matSteel));
      camBody.position.set(sgn * 0.36, L.headerTopY + 0.095, 0.11);
      camBody.rotation.set(0.22, -sgn * 0.18, 0);
      animGroup.add(camBody);

      const lens = makeMesh(`cctv_lens_${tag}`, camLensGeo, matGlass, false);
      lens.rotation.x = Math.PI * 0.5;
      lens.position.set(0, -0.005, 0.092);
      camBody.add(lens);

      const recLed = makeMesh(`cctv_rec_led_${tag}`, camLedGeo, matAlert, false);
      recLed.position.set(0.032, 0.024, 0.088);
      camBody.add(recLed);
    }
    camMountGeo.dispose(); camBodyGeo.dispose(); camLensGeo.dispose(); camLedGeo.dispose();

    const antenna = makeMesh('comms_antenna', new THREE.CylinderGeometry(0.006, 0.012, 0.24, 8), matDark);
    antenna.position.set(0, L.headerTopY + 0.11, -0.14);
    animGroup.add(antenna);
  } else {
    const capPlate = markNamedPart(makeMesh(
      'header_armor_cap',
      bakeConvexEdgeHighlight(makeRoundedBox(L.headerW - 0.08, 0.046, L.headerD - 0.08, 0.012, 1, 2.5)),
      matDark
    ));
    capPlate.position.set(0, L.headerTopY + 0.016, 0);
    animGroup.add(capPlate);
  }

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.laneW * 0.5 + 0.01, 0, L.colD * 0.5 + 0.032], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.57, 0] });

  const gateW = L.laneW - 0.08;
  const gateBotY = 0.24;
  const gateTopY = 1.02;
  const hingePost = markNamedPart(makeMesh(
    'security_gate_post',
    new THREE.CylinderGeometry(0.020, 0.020, gateTopY - 0.08, 10),
    matSteel
  ));
  hingePost.position.set(0.0, 0.08 + (gateTopY - 0.08) * 0.5, 0);
  doorOff.add(hingePost);

  const knuckleGeo = makeRoundedBox(0.048, 0.044, 0.056, 0.008, 1, 2.5);
  for (const [ki, ky] of [[1, 0.34], [2, 0.92]]) {
    const knuckle = makeMesh(`gate_hinge_knuckle_${ki}`, knuckleGeo, matDark);
    knuckle.position.set(-L.laneW * 0.5 - 0.004, ky, L.colD * 0.5 + 0.016);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const railHorizGeo = new THREE.CylinderGeometry(0.016, 0.016, gateW, 10);
  for (const [ri, ry] of [[1, gateBotY + 0.04], [2, gateTopY - 0.04]]) {
    const hRail = makeMesh(`gate_rail_${ri}`, railHorizGeo, matSteel);
    hRail.rotation.z = Math.PI * 0.5;
    hRail.position.set(gateW * 0.5, ry, 0);
    doorOff.add(hRail);
  }
  railHorizGeo.dispose();

  const endStile = makeMesh(
    'gate_end_stile',
    new THREE.CylinderGeometry(0.016, 0.016, gateTopY - gateBotY - 0.04, 10),
    matSteel
  );
  endStile.position.set(gateW, (gateBotY + gateTopY) * 0.5, 0);
  doorOff.add(endStile);

  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.24, 0.14], [0.24, 0.14], [0.28, 0.10], [0.28, -0.10],
      [0.24, -0.14], [-0.24, -0.14], [-0.28, -0.10], [-0.28, 0.10]
    ],
    0.026, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const paddleMesh = markNamedPart(makeMesh('security_gate_paddle', paddleGeo, matHazard));
  paddleMesh.position.set(gateW * 0.52, (gateBotY + gateTopY) * 0.5, 0);
  doorOff.add(paddleMesh);
  paddleGeo.dispose();

  const matStopDecal = makeCanvasDecal('mat_gate_stop_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B82924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STOP', w * 0.5, 62, w - 36);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('WAIT FOR CLEAR', w * 0.5, 100, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.05 });
  mountSurfaceDecal('gate_stop_sign_decal', paddleMesh, matStopDecal, [0.46, 0.22], {
    face: '+z', surfaceOffset: 0.0045, parent: doorOff
  });

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('front_entry', animGroup, [0, L.baseH, L.baseD * 0.5], [0, 0, 0], { accepts: ['vfx_status'] });
  addSocket('slot_1', animGroup, [hasInspectionTray ? L.colOuterX + (L.wingW - 0.07) * 0.5 + 0.02 : -L.colCenterX, hasInspectionTray ? L.trayY + 0.02 : L.wingBulkheadH + L.baseH, 0.05], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headerTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addCollider({
    name: 'col_left_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [-0.705, L.gateHeight * 0.5, 0],
    halfExtents: [0.295, L.gateHeight * 0.5, L.baseD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_right_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [0.705, L.gateHeight * 0.5, 0],
    halfExtents: [0.295, L.gateHeight * 0.5, L.baseD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_detector_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.headerCenterY, 0],
    halfExtents: [L.headerW * 0.5, L.headerH * 0.5, L.headerD * 0.5],
    layer: 'architecture'
  });
  addAutoCollider(doorOff, {
    name: 'col_swing_gate',
    type: 'box',
    parentNode: doorOff,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}