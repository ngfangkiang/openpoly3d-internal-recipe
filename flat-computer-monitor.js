// Asset: flat_computer_monitor | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'flat_computer_monitor',
  name: 'Flat Computer Monitor',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_display', 'tilt_adjustable', 'height_adjustable', 'customizable_colorway'],
  sceneTags: ['monitor', 'computer', 'display', 'office', 'tech', 'workstation', 'desk', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rim of the display frame for webcams, lightbars, or mini desk figurines',
    slot_1: 'Front tray area on the monitor base plate for small desk items or USB drives'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_studio',
      options: ['silver_studio', 'space_black', 'arctic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.86,
      step: 0.04
    },
    hasWebcamBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '27" Silver Studio Display',
      values: { colorway: 'silver_studio', accentColor: '', screenWidth: 0.62, hasWebcamBar: true, tiltAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '22" Compact Arctic Monitor',
      values: { colorway: 'arctic_white', accentColor: '', screenWidth: 0.48, hasWebcamBar: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '38" Space Black Ultrawide',
      values: { colorway: 'space_black', accentColor: '', screenWidth: 0.86, hasWebcamBar: true, tiltAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Dark Mode Setup',
      values: { colorway: 'space_black', accentColor: '#00E5FF', screenWidth: 0.66, hasWebcamBar: true, tiltAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Bezel Display',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', screenWidth: 0.78, hasWebcamBar: false, tiltAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mechanical_desk_keyboard',
    'ergonomic_wireless_mouse',
    'adjustable_standing_desk',
    'articulated_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_studio', 'space_black', 'arctic_white'], 'silver_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.48, 0.86, 0.62);
  const hasWebcamBar = options.hasWebcamBar !== undefined ? Boolean(options.hasWebcamBar) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasWebcamBar, tiltAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    silver_studio: { metal: '#C4CCD6', rear: '#8B95A3', bezel: '#252A33', rubber: '#22262E', accent: '#00E5FF' },
    space_black:   { metal: '#353C47', rear: '#282E38', bezel: '#1A1E26', rubber: '#181B22', accent: '#3B9EFF' },
    arctic_white:  { metal: '#E4E9F0', rear: '#CBD3DE', bezel: '#2B313C', rubber: '#474F5C', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_studio;
  const accentHex = resolveHex(accentColor, pal.accent);

  const panelW = screenWidth * S;
  const panelH = clamp(screenWidth * 0.57, 0.30, 0.42, 0.36) * S;
  const frameD = 0.024 * S;
  const rearD = 0.018 * S;
  const bezelW = 0.014 * S;
  const chinExtra = 0.014 * S;
  const screenW = panelW - bezelW * 2;
  const screenH = panelH - bezelW * 2 - chinExtra;
  const screenRecess = 0.010 * S;
  const footH = 0.006 * S;
  const baseW = clamp(screenWidth * 0.44, 0.22, 0.34, 0.27) * S;
  const baseH = 0.014 * S;
  const baseD = 0.21 * S;
  const standW = 0.088 * S;
  const standD = 0.026 * S;
  const standH = 0.36 * S;
  const standZ = -baseD * 0.30;
  const hingeY = footH + baseH + standH * 0.80;
  const hingeZOffset = 0.048 * S;
  const panelOffsetZ = 0.028 * S;
  const camW = 0.095 * S;
  const camH = 0.026 * S;
  const camD = 0.028 * S;
  const rLens = 0.009 * S;
  const rScrew = 0.0045 * S;
  const rLed = 0.0038 * S;
  const heightTravel = 0.06 * S;

  const L = strictLayout({
    S, panelW, panelH, frameD, rearD, bezelW, chinExtra, screenW, screenH, screenRecess,
    footH, baseW, baseH, baseD, standW, standD, standH, standZ,
    hingeY, hingeZOffset, panelOffsetZ, camW, camH, camD, rLens, rScrew, rLed, heightTravel
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRear = makeMat('mat_monitor_rear', 'primary_surface', {
    color: pal.rear, roughness: 0.68, metalness: 0.08, microKind: 'panel_lines'
  });
  const matBezel = makeMat('mat_monitor_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.42, metalness: 0.06
  });
  const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_monitor_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.14, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_monitor_led', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_monitor_screen', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0D1524');
    grad.addColorStop(0.55, '#132238');
    grad.addColorStop(1, '#1A2D4A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#09101C';
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.fillStyle = '#FF5F56';
    ctx2d.beginPath(); ctx2d.arc(18, 13, 4.5, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#FFBD2E';
    ctx2d.beginPath(); ctx2d.arc(32, 13, 4.5, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#27C93F';
    ctx2d.beginPath(); ctx2d.arc(46, 13, 4.5, 0, Math.PI * 2); ctx2d.fill();

    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY3D STUDIO WORKSPACE', w * 0.5, 17, w - 140);

    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    ctx2d.fillRect(16, 40, 118, h - 82);
    ctx2d.fillRect(146, 40, w - 162, 118);
    ctx2d.fillRect(146, 170, (w - 174) * 0.5, h - 212);
    ctx2d.fillRect(146 + (w - 174) * 0.5 + 12, 170, (w - 174) * 0.5, h - 212);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(28, 56, 72, 8);
    ctx2d.fillStyle = '#3B9EFF';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(28, 78 + i * 24, 52 + ((i * 19) % 42), 7);
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(164, 134);
    ctx2d.lineTo(222, 102);
    ctx2d.lineTo(286, 116);
    ctx2d.lineTo(354, 72);
    ctx2d.lineTo(426, 86);
    ctx2d.lineTo(480, 58);
    ctx2d.stroke();

    const barColors = ['#00E5FF', '#3B9EFF', '#27C93F', '#FF9E2C', '#FF3B6B'];
    for (let i = 0; i < 5; i++) {
      const bh = 28 + ((i * 23 + 17) % 62);
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(164 + i * 28, h - 54 - bh, 18, bh);
    }

    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SYSTEM TELEMETRY', 332, 198, 150);
    ctx2d.fillStyle = '#8FA6C0';
    ctx2d.font = '11px sans-serif';
    ctx2d.fillText('FPS: 120   SYNC: ACTIVE', 332, 222, 150);
    ctx2d.fillText('CALIBRATION: sRGB 100%', 332, 242, 150);

    ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
    ctx2d.fillRect(w * 0.25, h - 28, w * 0.5, 18);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = barColors[i % barColors.length];
      ctx2d.fillRect(w * 0.30 + i * 36, h - 24, 14, 10);
    }
  }, {
    width: 512, height: 320, roughness: 0.24, metalness: 0.04, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_studio;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
    if (matByName.mat_monitor_rear) matByName.mat_monitor_rear.color.set(p.rear);
    if (matByName.mat_monitor_bezel) matByName.mat_monitor_bezel.color.set(p.bezel);
    if (matByName.mat_monitor_rubber) matByName.mat_monitor_rubber.color.set(p.rubber);
    if (matByName.mat_monitor_led) {
      matByName.mat_monitor_led.color.set(aHex);
      setDayEmissive(matByName.mat_monitor_led, aHex, 0.28);
      setNightEmissive(matByName.mat_monitor_led, aHex, 1.45);
    }
    if (matByName.mat_monitor_screen) {
      setDayEmissive(matByName.mat_monitor_screen, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_monitor_screen, '#FFFFFF', 0.92);
    }
  });

  // --- Base & Stand Assembly ---
  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.004 * S, 0.024 * S, 0.003 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`monitor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.030 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.008 * S, 2, smooth));
  const basePlate = markNamedPart(makeMesh('monitor_base_plate', basePlateGeo, matMetal));
  basePlate.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.024 * S, 0.014 * S, L.standD + 0.026 * S, 0.006 * S, 2, smooth));
  const baseCollar = makeMesh('monitor_base_collar', baseCollarGeo, matBezel);
  baseCollar.position.set(0, L.footH + L.baseH + 0.004 * S, L.standZ);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const standColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.008 * S, 2, smooth));
  const standCol = markNamedPart(makeMesh('monitor_stand_column', standColGeo, matMetal));
  standCol.position.set(0, L.footH + L.baseH + L.standH * 0.5 - 0.004 * S, L.standZ);
  animGroup.add(standCol);
  standColGeo.dispose();

  const cableGrommetGeo = makeRoundedBox(L.standW * 0.44, 0.056 * S, L.standD + 0.008 * S, 0.008 * S, 2, 2.3);
  const cableGrommet = markNamedPart(makeMesh('monitor_cable_grommet', cableGrommetGeo, matRubber));
  cableGrommet.position.set(0, L.footH + L.baseH + 0.085 * S, L.standZ);
  animGroup.add(cableGrommet);
  cableGrommetGeo.dispose();

  const railGeo = makeRoundedBox(0.022 * S, L.standH * 0.54, 0.008 * S, 0.003 * S, 1, smooth);
  const railSlot = makeMesh('monitor_stand_rail', railGeo, matBezel);
  railSlot.position.set(0, L.footH + L.baseH + L.standH * 0.68, L.standZ + L.standD * 0.5 + 0.001 * S);
  animGroup.add(railSlot);
  railGeo.dispose();

  // --- Height Slide & Tilt Articulation ---
  const heightPivot = markNamedPart(mountPivotAtLocal('stand_height_pivot', animGroup, [0, L.hingeY, L.standZ], {
    role: 'height_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.04 * S, L.heightTravel] },
    defaultOpenRatio: 0.0
  }));
  const heightOffset = makeOffsetGroup(heightPivot, 'stand_height_offset', { pos: [0, 0, 0] });

  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.016 * S, 0.072 * S, L.standD + 0.016 * S, 0.008 * S, 2, smooth));
  const carriage = markNamedPart(makeMesh('monitor_height_carriage', carriageGeo, matMetal));
  heightOffset.add(carriage);
  carriageGeo.dispose();

  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.042 * S, L.hingeZOffset + 0.024 * S, 0.008 * S, 2, smooth));
  const neckArm = markNamedPart(makeMesh('monitor_neck_arm', neckGeo, matMetal));
  neckArm.position.set(0, 0, L.hingeZOffset * 0.5);
  heightOffset.add(neckArm);
  neckGeo.dispose();

  const barrelGeo = makeLatheProfile([
    [0, -0.036 * S], [0.016 * S, -0.036 * S], [0.018 * S, -0.028 * S],
    [0.018 * S, 0.028 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const hingeBarrel = markNamedPart(makeMesh('monitor_hinge_barrel', barrelGeo, matBezel));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, 0, L.hingeZOffset);
  heightOffset.add(hingeBarrel);
  barrelGeo.dispose();

  const screenTiltPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', heightOffset, [0, 0, L.hingeZOffset], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 8] },
    defaultOpenRatio: tiltAmount
  }));
  const screenTiltOffset = makeOffsetGroup(screenTiltPivot, 'screen_tilt_offset', { rot: [-tiltAmount * 0.28, 0, 0] });

  // --- Display Head Assembly ---
  const vesaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.112 * S, 0.016 * S, 0.006 * S, 2, smooth));
  const vesaPlate = markNamedPart(makeMesh('monitor_vesa_plate', vesaGeo, matBezel));
  vesaPlate.position.set(0, 0, 0.008 * S);
  screenTiltOffset.add(vesaPlate);
  vesaGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`monitor_vesa_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * 0.042 * S, sy * 0.042 * S, 0.002 * S);
      screenTiltOffset.add(screw);
    }
  }
  screwGeo.dispose();

  const rearShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW - 0.022 * S, L.panelH - 0.022 * S, L.rearD, 0.012 * S, 2, 2.4));
  const rearShell = markNamedPart(makeMesh('monitor_rear_shell', rearShellGeo, matRear));
  rearShell.position.set(0, 0, L.panelOffsetZ - L.frameD * 0.5 - L.rearD * 0.35);
  screenTiltOffset.add(rearShell);
  rearShellGeo.dispose();

  const ventW = L.panelW * 0.42;
  const ventGeo = makeRoundedBox(ventW, 0.007 * S, 0.006 * S, 0.002 * S, 1, smooth);
  for (let i = 0; i < 3; i++) {
    const vent = makeMesh(`monitor_rear_vent_${i + 1}`, ventGeo, matBezel);
    vent.position.set(0, L.panelH * 0.32 - i * 0.014 * S, L.panelOffsetZ - L.frameD * 0.5 - L.rearD * 0.82);
    screenTiltOffset.add(vent);
  }
  ventGeo.dispose();

  const ioBayGeo = makeRecessedPanel(0.145 * S, 0.036 * S, 0.014 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('monitor_io_bay', ioBayGeo, matBezel));
  ioBay.position.set(-L.panelW * 0.22, -L.panelH * 0.30, L.panelOffsetZ - L.frameD * 0.5 - L.rearD * 0.78);
  screenTiltOffset.add(ioBay);
  ioBayGeo.dispose();

  const portGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, smooth);
  for (let p = 0; p < 3; p++) {
    const port = makeMesh(`monitor_io_port_${p + 1}`, portGeo, matMetal);
    port.position.set(-L.panelW * 0.22 + (p - 1) * 0.034 * S, -L.panelH * 0.30, L.panelOffsetZ - L.frameD * 0.5 - L.rearD * 0.80);
    screenTiltOffset.add(port);
  }
  portGeo.dispose();

  const osdGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.012 * S, 8);
  const osdJoy = markNamedPart(makeMesh('monitor_osd_joystick', osdGeo, matRubber));
  osdJoy.rotation.x = Math.PI * 0.5;
  osdJoy.position.set(-L.panelW * 0.42, -L.panelH * 0.32, L.panelOffsetZ - L.frameD * 0.5 - L.rearD * 0.86);
  screenTiltOffset.add(osdJoy);
  osdGeo.dispose();

  const ambientBarGeo = makeRoundedBox(L.panelW * 0.46, 0.009 * S, 0.007 * S, 0.003 * S, 1, 2.4);
  const ambientBar = markNamedPart(makeMesh('monitor_rear_led_bar', ambientBarGeo, matLed, false));
  ambientBar.position.set(0, L.panelH * 0.16, L.panelOffsetZ - L.frameD * 0.5 - L.rearD * 0.86);
  screenTiltOffset.add(ambientBar);
  ambientBarGeo.dispose();

  const outerFrameGeo = makeRecessedPanel(L.panelW, L.panelH, L.frameD, L.bezelW, L.screenRecess, 0.006 * S, { upAxis: '+z' });
  const outerFrame = markNamedPart(makeMesh('monitor_outer_frame', outerFrameGeo, matMetal));
  outerFrame.position.set(0, 0, L.panelOffsetZ);
  screenTiltOffset.add(outerFrame);
  outerFrameGeo.dispose();

  const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW - 0.008 * S, L.bezelW + L.chinExtra, 0.008 * S, 0.003 * S, 1, smooth));
  const chinBar = markNamedPart(makeMesh('monitor_chin_bar', chinGeo, matBezel));
  chinBar.position.set(0, -L.panelH * 0.5 + (L.bezelW + L.chinExtra) * 0.5, L.panelOffsetZ + L.frameD * 0.5 - 0.001 * S);
  screenTiltOffset.add(chinBar);
  chinGeo.dispose();

  const powerLedGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  const powerLed = markNamedPart(makeMesh('monitor_power_led', powerLedGeo, matLed, false));
  powerLed.position.set(-L.panelW * 0.44, -L.panelH * 0.5 + (L.bezelW + L.chinExtra) * 0.5, L.panelOffsetZ + L.frameD * 0.5 + 0.003 * S);
  screenTiltOffset.add(powerLed);
  powerLedGeo.dispose();

  const screenCenterY = L.chinExtra * 0.5;
  const screenPanelGeo = makeRoundedBox(L.screenW, L.screenH, 0.006 * S, 0.002 * S, 1, smooth);
  const screenPanel = markNamedPart(makeMesh('monitor_screen_panel', screenPanelGeo, matBezel));
  screenPanel.position.set(0, screenCenterY, L.panelOffsetZ + L.frameD * 0.5 - L.screenRecess + 0.003 * S);
  screenTiltOffset.add(screenPanel);
  screenPanelGeo.dispose();

  mountSurfaceDecal('monitor_screen_ui', screenPanel, matScreenDecal, [L.screenW * 0.985, L.screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: screenTiltOffset
  });

  const frontGlassGeo = makeRoundedBox(L.screenW, L.screenH, 0.003 * S, 0.002 * S, 1, smooth);
  const frontGlass = makeMesh('monitor_front_glass', frontGlassGeo, matGlass, false);
  frontGlass.position.set(0, screenCenterY, L.panelOffsetZ + L.frameD * 0.5 - 0.0015 * S);
  screenTiltOffset.add(frontGlass);
  frontGlassGeo.dispose();

  // --- Optional Magnetic 4K Webcam & Mic Bar ---
  if (hasWebcamBar) {
    const camY = L.panelH * 0.5 + L.camH * 0.5 - 0.003 * S;
    const camZ = L.panelOffsetZ + 0.002 * S;

    const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.008 * S, 2, 2.3));
    const camBody = markNamedPart(makeMesh('monitor_webcam_body', camBodyGeo, matBezel));
    camBody.position.set(0, camY, camZ);
    screenTiltOffset.add(camBody);
    camBodyGeo.dispose();

    const camClipGeo = makeRoundedBox(L.camW * 0.56, 0.018 * S, 0.016 * S, 0.004 * S, 1, smooth);
    const camClip = makeMesh('monitor_webcam_clip', camClipGeo, matRubber);
    camClip.position.set(0, L.panelH * 0.5 - 0.005 * S, L.panelOffsetZ - L.frameD * 0.5 - 0.004 * S);
    screenTiltOffset.add(camClip);
    camClipGeo.dispose();

    const lensBarrelGeo = makeLatheProfile([
      [0, 0], [L.rLens * 1.15, 0], [L.rLens * 1.15, 0.007 * S], [L.rLens * 0.85, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const lensBarrel = markNamedPart(makeMesh('monitor_webcam_lens', lensBarrelGeo, matMetal));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(0, camY, camZ + L.camD * 0.5 - 0.002 * S);
    screenTiltOffset.add(lensBarrel);
    lensBarrelGeo.dispose();

    const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.72, 10, 8);
    const lensGlass = makeMesh('monitor_webcam_glass', lensGlassGeo, matGlass, false);
    lensGlass.scale.set(1, 1, 0.45);
    lensGlass.position.set(0, camY, camZ + L.camD * 0.5 + 0.006 * S);
    screenTiltOffset.add(lensGlass);
    lensGlassGeo.dispose();

    const camLedGeo = new THREE.SphereGeometry(L.rLed * 0.78, 8, 6);
    const camLed = makeMesh('monitor_webcam_led', camLedGeo, matLed, false);
    camLed.position.set(0.022 * S, camY, camZ + L.camD * 0.5 + 0.001 * S);
    screenTiltOffset.add(camLed);
    camLedGeo.dispose();

    const micGeo = makeRoundedBox(0.012 * S, 0.004 * S, 0.004 * S, 0.0015 * S, 1, smooth);
    for (const sx of [-1, 1]) {
      const mic = makeMesh(`monitor_webcam_mic_${sx > 0 ? 'l' : 'r'}`, micGeo, matMetal);
      mic.position.set(sx * 0.034 * S, camY, camZ + L.camD * 0.5 + 0.001 * S);
      screenTiltOffset.add(mic);
    }
    micGeo.dispose();
  }

  // --- Sockets & Colliders ---
  addSocket('top_stack', screenTiltOffset, [0, L.panelH * 0.5 + (hasWebcamBar ? L.camH : 0), L.panelOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH, L.baseD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([basePlate, standCol], {
    name: 'col_monitor_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([outerFrame, rearShell], {
    name: 'col_monitor_panel',
    type: 'box',
    parentNode: screenTiltOffset,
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