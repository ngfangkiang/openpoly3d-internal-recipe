// Asset: biometric_thumb_scanner | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted biometric thumb scanner terminal with hinged armored shield, recessed optical scan bay, OLED status display, optional tactile keypad deck, and asymmetric armored conduit.
export const meta = {
  id: 'biometric_thumb_scanner',
  name: 'Biometric Thumb Scanner',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['biometric', 'scanner', 'security', 'keypad', 'scifi', 'trigger', 'terminal', 'access'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed optical thumb scan platter for scan beam or hand-press status VFX',
    top_stack: 'Top crown of scanner housing for mounting a mini security beacon or camera module',
    wall_mount: 'Rear mounting plane flush against wall surface for conduit or bracket coupling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'clinical_white', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.24,
      max: 0.36,
      step: 0.02
    },
    hasKeypadDeck: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideConduit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Security Terminal',
      values: { colorway: 'tactical_slate', accentColor: '', unitWidth: 0.28, hasKeypadDeck: true, hasSideConduit: true, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Compact Clinical Reader',
      values: { colorway: 'clinical_white', accentColor: '', unitWidth: 0.24, hasKeypadDeck: false, hasSideConduit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Vault Access Unit',
      values: { colorway: 'hazard_amber', accentColor: '', unitWidth: 0.36, hasKeypadDeck: true, hasSideConduit: true, openAmount: 0.9, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Active Scan',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', unitWidth: 0.30, hasKeypadDeck: true, hasSideConduit: false, openAmount: 0.85, nightMode: true }
    },
    alt_silhouette: {
      label: 'Industrial Conduit Scanner',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', unitWidth: 0.32, hasKeypadDeck: false, hasSideConduit: true, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'security_keycard_reader',
    'armored_bulkhead_door',
    'wall_mounted_cctv_camera',
    'emergency_override_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'clinical_white', 'hazard_amber'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.24, 0.36, 0.28);
  const hasKeypadDeck = options.hasKeypadDeck !== undefined ? Boolean(options.hasKeypadDeck) : true;
  const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasKeypadDeck, hasSideConduit, openAmount, nightMode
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
    tactical_slate: { chassis: '#46505E', frame: '#2A3038', metal: '#9AA7B8', trim: '#D4A24C', glow: '#00E5FF', glass: '#8FD3F4' },
    clinical_white: { chassis: '#DCE4EC', frame: '#4C5664', metal: '#B8C4D0', trim: '#2F6FD6', glow: '#3FB950', glass: '#AEE4FA' },
    hazard_amber:   { chassis: '#D48A2B', frame: '#2E333B', metal: '#8F9AA8', trim: '#3A414A', glow: '#FF9E2C', glass: '#9CD8F2' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = unitWidth;
  const keypadH = hasKeypadDeck ? 0.115 : 0.0;
  const scannerH = 0.345;
  const bodyH = scannerH + keypadH;
  const backPlateD = 0.018;
  const bodyD = 0.088;
  const chassisZ = backPlateD - 0.006 + bodyD * 0.5;
  const frontZ = backPlateD - 0.006 + bodyD;
  const scanBayW = bodyW * 0.68;
  const scanBayH = 0.158;
  const scanBayD = 0.026;
  const scanBayCenterY = keypadH + 0.118;
  const oledW = bodyW * 0.74;
  const oledH = 0.068;
  const oledD = 0.018;
  const oledCenterY = keypadH + 0.268;
  const lidW = scanBayW + 0.016;
  const lidH = scanBayH + 0.016;
  const lidD = 0.016;
  const lidHingeY = scanBayCenterY + scanBayH * 0.5 + 0.009;
  const lidHingeZ = frontZ + 0.014;

  const L = strictLayout({
    bodyW, bodyH, bodyD, scannerH, keypadH, backPlateD, chassisZ, frontZ,
    scanBayW, scanBayH, scanBayD, scanBayCenterY,
    oledW, oledH, oledD, oledCenterY,
    lidW, lidH, lidD, lidHingeY, lidHingeZ,
    hasKeypadDeck, hasSideConduit
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matChassis = makeMat('mat_scanner_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_scanner_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_scanner_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_scanner_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScanDecal = makeCanvasDecal('mat_scan_pad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#081822';
    ctx2d.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.48;
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    for (let r = 24; r <= 122; r += 16) {
      ctx2d.beginPath();
      ctx2d.ellipse(cx, cy, r * 0.72, r * 0.96, 0, 0.25, Math.PI * 1.85);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#7CF7FF';
    ctx2d.lineWidth = 6;
    const m = 28;
    const bLen = 42;
    ctx2d.beginPath();
    ctx2d.moveTo(m, m + bLen); ctx2d.lineTo(m, m); ctx2d.lineTo(m + bLen, m);
    ctx2d.moveTo(w - m - bLen, m); ctx2d.lineTo(w - m, m); ctx2d.lineTo(w - m, m + bLen);
    ctx2d.moveTo(m, h - m - bLen); ctx2d.lineTo(m, h - m); ctx2d.lineTo(m + bLen, h - m);
    ctx2d.moveTo(w - m - bLen, h - m); ctx2d.lineTo(w - m, h - m); ctx2d.lineTo(w - m, h - m - bLen);
    ctx2d.stroke();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(m + 8, cy - 2, w - (m + 8) * 2, 4);

    ctx2d.fillStyle = '#B8F8FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PLACE THUMB', cx, h - 22, w - 64);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.1,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_oled_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BIO-LOCK v4', 28, 72, w - 160);

    ctx2d.fillStyle = '#9BF4FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ID SCAN READY', 28, 124, w - 160);

    for (let bi = 0; bi < 4; bi++) {
      ctx2d.fillStyle = bi < 3 ? '#3FB950' : '#264452';
      ctx2d.fillRect(w - 110 + bi * 22, 92 - bi * 14, 14, 34 + bi * 14);
    }
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.20, metalness: 0.1,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.1,
    nightUseAccent: true
  });

  const matSerialDecal = makeCanvasDecal('mat_serial_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let sx = -24; sx < w; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h); ctx2d.lineTo(sx + 16, h);
      ctx2d.lineTo(sx + 28, h - 14); ctx2d.lineTo(sx + 12, h - 14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEC-BIO // MK-IV', w * 0.5, 34, w - 24);
  }, { width: 256, height: 64, transparent: false, roughness: 0.36, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scanner_chassis) matByName.mat_scanner_chassis.color.set(p.chassis);
    if (matByName.mat_scanner_frame) matByName.mat_scanner_frame.color.set(p.frame);
    if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
    if (matByName.mat_scanner_trim) matByName.mat_scanner_trim.color.set(p.trim);
    if (matByName.mat_scanner_glass) matByName.mat_scanner_glass.color.set(p.glass);
    if (matByName.mat_scanner_emissive) {
      matByName.mat_scanner_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_scanner_emissive, gHex, 0.32);
      setNightEmissive(matByName.mat_scanner_emissive, gHex, 1.45);
    }
    if (matByName.mat_scan_pad_decal) {
      setDayEmissive(matByName.mat_scan_pad_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_scan_pad_decal, gHex, 1.15);
    }
    if (matByName.mat_oled_display_decal) {
      setDayEmissive(matByName.mat_oled_display_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_oled_display_decal, gHex, 1.10);
    }
  });

  // --- Primary Back Mounting Plate & Corner Bolts ---
  const bpW = L.bodyW + 0.032;
  const bpH = L.bodyH + 0.028;
  const bpCh = 0.022;
  const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bpW * 0.5 + bpCh, bpH * 0.5], [bpW * 0.5 - bpCh, bpH * 0.5],
    [bpW * 0.5, bpH * 0.5 - bpCh], [bpW * 0.5, -bpH * 0.5 + bpCh],
    [bpW * 0.5 - bpCh, -bpH * 0.5], [-bpW * 0.5 + bpCh, -bpH * 0.5],
    [-bpW * 0.5, -bpH * 0.5 + bpCh], [-bpW * 0.5, bpH * 0.5 - bpCh]
  ], L.backPlateD, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 2 }));
  const backPlate = markNamedPart(makeMesh('scanner_backplate', backPlateGeo, matMetal));
  backPlate.position.set(0, L.bodyH * 0.5, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.012, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy === 1 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.004), sy === 1 ? L.bodyH - 0.004 : 0.004, L.backPlateD + 0.002);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const junctionGeo = makeRoundedBox(L.bodyW * 0.54, 0.052, 0.024, 0.006, { segments: 1, smoothness: 2.3 });
  const junctionBox = makeMesh('rear_junction_boss', junctionGeo, matFrame);
  junctionBox.position.set(0, L.bodyH * 0.5, 0.014);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  // --- Primary Chassis Housing & Armored Side Bumpers ---
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const chassis = markNamedPart(makeMesh('scanner_chassis', chassisGeo, matChassis));
  chassis.position.set(0, L.bodyH * 0.5, L.chassisZ);
  animGroup.add(chassis);
  chassisGeo.dispose();

  const bumperGeo = makeRoundedBox(0.022, L.bodyH * 0.86, L.bodyD * 0.72, 0.008, { segments: 2, smoothness: 2.3 });
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.008, L.bodyD * 0.56, 0.002, { segments: 1, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matFrame);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.003), L.bodyH * 0.5, L.chassisZ - 0.002);
    animGroup.add(bumper);

    for (let fi = 0; fi < 3; fi++) {
      const fin = makeMesh(`cooling_fin_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matMetal);
      fin.position.set(sx * (L.bodyW * 0.5 + 0.011), L.keypadH + 0.14 + fi * 0.036, L.chassisZ - 0.008);
      animGroup.add(fin);
    }
  }
  bumperGeo.dispose();
  finGeo.dispose();

  // --- Top Glare Brow & Emissive Status LED Bar ---
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.024, L.bodyD * 0.84, 0.008, { segments: 2, smoothness: 2.4 }));
  const browHood = markNamedPart(makeMesh('top_brow_hood', browGeo, matFrame));
  browHood.position.set(0, L.bodyH + 0.004, L.chassisZ + 0.008);
  animGroup.add(browHood);
  browGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.bodyW * 0.54, 0.013, 0.014, 0.005, { segments: 1, smoothness: 2.2 });
  const ledBar = markNamedPart(makeMesh('status_led_bar', ledBarGeo, matEmissive, false));
  ledBar.position.set(0, L.bodyH - 0.016, L.frontZ + 0.003);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const ledCapGeo = makeRoundedBox(0.016, 0.018, 0.016, 0.004, { segments: 1, smoothness: 2.4 });
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`status_led_cap_${sx > 0 ? 'l' : 'r'}`, ledCapGeo, matMetal);
    cap.position.set(sx * (L.bodyW * 0.27 + 0.006), L.bodyH - 0.016, L.frontZ + 0.003);
    animGroup.add(cap);
  }
  ledCapGeo.dispose();

  // --- Recessed Top OLED Status Display ---
  const oledBezelGeo = makeRecessedPanel(L.oledW, L.oledH, L.oledD, 0.009, 0.010, 0.004, { face: '+z' });
  const oledBezel = markNamedPart(makeMesh('oled_display_bezel', oledBezelGeo, matFrame));
  oledBezel.position.set(0, L.oledCenterY, L.frontZ + L.oledD * 0.5 - 0.004);
  animGroup.add(oledBezel);
  oledBezelGeo.dispose();

  const oledBackingGeo = makeRoundedBox(L.oledW - 0.020, L.oledH - 0.020, 0.006, 0.002, { segments: 1, smoothness: 2.2 });
  const oledBacking = makeMesh('oled_screen_backing', oledBackingGeo, matFrame);
  oledBacking.position.set(0, L.oledCenterY, L.frontZ + 0.004);
  animGroup.add(oledBacking);
  oledBackingGeo.dispose();

  mountSurfaceDecal('oled_screen_decal', oledBacking, matOledDecal, [L.oledW - 0.022, L.oledH - 0.022], {
    face: '+z',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const oledGlassGeo = makeRoundedBox(L.oledW - 0.018, L.oledH - 0.018, 0.004, 0.002, { segments: 1, smoothness: 2.2 });
  const oledGlass = makeMesh('oled_cover_glass', oledGlassGeo, matGlass, false);
  oledGlass.position.set(0, L.oledCenterY, L.frontZ + 0.012);
  animGroup.add(oledGlass);
  oledGlassGeo.dispose();

  // --- Recessed Optical Thumb Scanner Bay + core_pivot ---
  const scanBezelGeo = makeRecessedPanel(L.scanBayW, L.scanBayH, L.scanBayD, 0.014, 0.016, 0.005, { face: '+z' });
  const scanBezel = markNamedPart(makeMesh('scan_bay_bezel', scanBezelGeo, matFrame));
  scanBezel.position.set(0, L.scanBayCenterY, L.frontZ + L.scanBayD * 0.5 - 0.005);
  animGroup.add(scanBezel);
  scanBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.scanBayCenterY, L.frontZ + 0.006], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));

  const platterW = L.scanBayW - 0.032;
  const platterH = L.scanBayH - 0.032;
  const platterGeo = makeRoundedBox(platterW, platterH, 0.008, 0.005, { segments: 1, smoothness: 2.2 });
  const scanPlatter = markNamedPart(makeMesh('scan_optical_platter', platterGeo, matMetal));
  scanPlatter.position.set(0, 0, 0);
  corePivot.add(scanPlatter);
  platterGeo.dispose();

  mountSurfaceDecal('scan_thumb_reticle_decal', scanPlatter, matScanDecal, [platterW - 0.006, platterH - 0.006], {
    face: '+z',
    surfaceOffset: 0.0042,
    parent: corePivot
  });

  const coreRingGeo = new THREE.TorusGeometry(Math.min(platterW, platterH) * 0.44, 0.0042, 8, 24);
  const coreRing = makeMesh('scan_core_ring', coreRingGeo, matEmissive, false);
  coreRing.position.set(0, 0, 0.009);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const prismGlassGeo = makeRoundedBox(platterW - 0.002, platterH - 0.002, 0.005, 0.004, { segments: 1, smoothness: 2.2 });
  const prismGlass = makeMesh('scan_prism_glass', prismGlassGeo, matGlass, false);
  prismGlass.position.set(0, 0, 0.013);
  corePivot.add(prismGlass);
  prismGlassGeo.dispose();

  const laserBarGeo = makeRoundedBox(0.006, platterH * 0.72, 0.006, 0.002, { segments: 1, smoothness: 2.2 });
  for (const sx of [-1, 1]) {
    const laserBar = makeMesh(`scan_laser_bar_${sx > 0 ? 'l' : 'r'}`, laserBarGeo, matEmissive, false);
    laserBar.position.set(sx * (platterW * 0.5 + 0.003), 0, 0.007);
    corePivot.add(laserBar);
  }
  laserBarGeo.dispose();

  // --- Hinged Protective Weather/Tamper Shield (lid_pivot) ---
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.018, 0.022, 0.005, { segments: 1, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.lidW * 0.34), L.lidHingeY, L.lidHingeZ - 0.006);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0055, 0.0055, L.lidW * 0.82, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('lid_hinge_pin', pinGeo, matTrim);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const shieldFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.016, 0.010, 0.004, { face: '+z' }));
  const shieldFrame = markNamedPart(makeMesh('lid_shield_frame', shieldFrameGeo, matChassis));
  shieldFrame.position.set(0, -L.lidH * 0.5 - 0.002, L.lidD * 0.5 + 0.004);
  lidOffset.add(shieldFrame);
  shieldFrameGeo.dispose();

  const shieldWindowGeo = makeRoundedBox(L.lidW - 0.036, L.lidH - 0.036, 0.005, 0.003, { segments: 1, smoothness: 2.2 });
  const shieldWindow = makeMesh('lid_shield_window', shieldWindowGeo, matGlass, false);
  shieldWindow.position.set(0, -L.lidH * 0.5 - 0.002, L.lidD * 0.5 + 0.006);
  lidOffset.add(shieldWindow);
  shieldWindowGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.42, 0.014, 0.022, 0.004, { segments: 1, smoothness: 2.4 }));
  const pullTab = markNamedPart(makeMesh('lid_pull_tab', pullTabGeo, matTrim));
  pullTab.position.set(0, -L.lidH - 0.006, L.lidD + 0.008);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055, 8, 6);
  for (const sx of [-1, 1]) {
    const rMesh = makeMesh(`lid_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rMesh.position.set(sx * (L.lidW * 0.5 - 0.012), -L.lidH + 0.010, L.lidD + 0.005);
    lidOffset.add(rMesh);
  }
  rivetGeo.dispose();

  // --- Optional Lower Tactile Override Keypad Deck (Structure Knob 1) ---
  if (L.hasKeypadDeck) {
    const deckBezelGeo = makeRecessedPanel(L.bodyW * 0.78, 0.086, 0.018, 0.010, 0.008, 0.004, { face: '+z' });
    const deckBezel = markNamedPart(makeMesh('keypad_deck_bezel', deckBezelGeo, matFrame));
    deckBezel.position.set(0, 0.056, L.frontZ + 0.005);
    animGroup.add(deckBezel);
    deckBezelGeo.dispose();

    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.022, 0.014, 0.004, { segments: 1, smoothness: 2.3 }));
    const colSpacing = (L.bodyW * 0.56) * 0.5;
    for (let row = 0; row < 2; row++) {
      for (let col = -1; col <= 1; col++) {
        const isConfirm = row === 0 && col === 1;
        const keyMesh = makeMesh(`keypad_btn_r${row + 1}_c${col + 2}`, keyGeo, isConfirm ? matTrim : matMetal);
        keyMesh.position.set(col * colSpacing, 0.040 + row * 0.032, L.frontZ + 0.011);
        animGroup.add(keyMesh);
      }
    }
    keyGeo.dispose();

    const chinGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.016, L.bodyD * 0.78, 0.005, { segments: 1, smoothness: 2.4 }));
    const chinGuard = makeMesh('keypad_chin_guard', chinGuardGeo, matMetal);
    chinGuard.position.set(0, 0.005, L.chassisZ + 0.006);
    animGroup.add(chinGuard);
    chinGuardGeo.dispose();
  }

  // --- Optional Asymmetric Armored Side Conduit & Telemetry Antenna (Structure Knob 2) ---
  if (L.hasSideConduit) {
    const sideX = L.bodyW * 0.5;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.022, 0.026, 0.005, { segments: 1, smoothness: 2.4 }));
    for (const [ci, cy] of [[1, L.bodyH * 0.72], [2, L.bodyH * 0.28]]) {
      const cMesh = makeMesh(`conduit_clamp_${ci}`, clampGeo, matMetal);
      cMesh.position.set(sideX + 0.014, cy, L.chassisZ - 0.006);
      animGroup.add(cMesh);
    }
    clampGeo.dispose();

    const pipeGeo = makeTaperedTube([
      [sideX - 0.006, L.bodyH * 0.72, L.chassisZ - 0.006],
      [sideX + 0.032, L.bodyH * 0.70, L.chassisZ - 0.006],
      [sideX + 0.034, L.bodyH * 0.28, L.chassisZ - 0.006],
      [sideX + 0.030, L.bodyH * 0.14, L.backPlateD + 0.018],
      [sideX + 0.024, L.bodyH * 0.14, 0.006]
    ], 0.011, 18, 10, { profile: 'round' });
    const conduitPipe = markNamedPart(makeMesh('side_armored_conduit', pipeGeo, matFrame));
    animGroup.add(conduitPipe);
    pipeGeo.dispose();

    const wallCollarGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.014, 10);
    wallCollarGeo.rotateX(Math.PI * 0.5);
    const wallCollar = makeMesh('conduit_wall_collar', wallCollarGeo, matMetal);
    wallCollar.position.set(sideX + 0.024, L.bodyH * 0.14, 0.008);
    animGroup.add(wallCollar);
    wallCollarGeo.dispose();

    const antennaGeo = makeLatheProfile([
      [0.0, 0.0], [0.012, 0.0], [0.012, 0.014],
      [0.008, 0.018], [0.006, 0.068], [0.004, 0.088], [0.0, 0.092]
    ], 10);
    const antenna = markNamedPart(makeMesh('telemetry_antenna', antennaGeo, matFrame));
    antenna.position.set(sideX + 0.016, L.bodyH * 0.72 + 0.008, L.chassisZ - 0.006);
    animGroup.add(antenna);
    antennaGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.006, 8, 6);
    const antTip = makeMesh('telemetry_antenna_tip', antTipGeo, matEmissive, false);
    antTip.position.set(sideX + 0.016, L.bodyH * 0.72 + 0.100, L.chassisZ - 0.006);
    animGroup.add(antTip);
    antTipGeo.dispose();
  }

  // --- Bottom Serial Plate Decal (Top/Bottom & 3/4 Micro-Detail) ---
  mountSurfaceDecal('chassis_top_serial_plate', browHood, matSerialDecal, [L.bodyW * 0.52, 0.024], {
    face: '+y',
    surfaceOffset: 0.0042,
    parent: animGroup
  });

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.scanBayCenterY, L.frontZ + 0.018], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH + 0.016, L.chassisZ + 0.008], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.bodyH * 0.5, 0], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_scanner_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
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