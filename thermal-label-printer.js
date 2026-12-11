// Asset: thermal_label_printer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop thermal shipping label printer with hinged hollow clamshell lid, internal label roll & platen roller, OLED readout, rear I/O bay, and toggleable external tray.
export const meta = {
  id: 'thermal_label_printer',
  name: 'Thermal Label Printer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desktop_printer', 'openable_cover', 'label_dispenser', 'customizable_colorway'],
  sceneTags: ['label_printer', 'printer', 'office_tech', 'shipping', 'thermal', 'desk_hardware', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow media bay for loading thermal label rolls',
    top_stack: 'Top crown of clamshell lid for stacking small label boxes or accessories',
    output_slot: 'Front thermal exit slot for dispensed shipping labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_white',
      options: ['studio_white', 'graphite_pro', 'logistics_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasExternalTray: {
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
      min: 0.8,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio White 4x6',
      values: { colorway: 'studio_white', accentColor: '', bodyWidth: 0.24, hasExternalTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Labeler',
      values: { colorway: 'graphite_pro', accentColor: '', bodyWidth: 0.18, hasExternalTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Freight Printer',
      values: { colorway: 'logistics_amber', accentColor: '', bodyWidth: 0.32, hasExternalTray: true, openAmount: 0.7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Shift Dispatch',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyWidth: 0.26, hasExternalTray: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Media Bay',
      values: { colorway: 'studio_white', accentColor: '#3FB950', bodyWidth: 0.22, hasExternalTray: false, openAmount: 0.8, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'barcode_handheld_scanner',
    'thermal_label_roll_pack',
    'shipping_postage_scale',
    'packing_tape_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_white', 'graphite_pro', 'logistics_amber'], 'studio_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.18, 0.32, 0.24);
  const hasExternalTray = options.hasExternalTray !== undefined ? Boolean(options.hasExternalTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasExternalTray, openAmount, nightMode, scale: scaleVal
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
    studio_white:    { shell: '#EAEFF5', trim: '#3E4652', rubber: '#262B33', metal: '#B8C4D0', paper: '#F7F4EC', glass: '#7FA8C4', led: '#00E5FF', latch: '#2F6FD6' },
    graphite_pro:    { shell: '#3C434E', trim: '#232830', rubber: '#1B1F26', metal: '#B4C0CC', paper: '#F6F3EB', glass: '#6D8DA6', led: '#3FB950', latch: '#D4A24C' },
    logistics_amber: { shell: '#E29A2B', trim: '#2E343E', rubber: '#22262E', metal: '#BAC5D0', paper: '#F8F5ED', glass: '#7395AD', led: '#FF9E2C', latch: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseH = 0.115 * S;
  const baseD = 0.265 * S;
  const footH = 0.014 * S;
  const wallT = 0.022 * S;
  const bayDepth = baseH * 0.78;
  const lidH = 0.056 * S;
  const archH = 0.036 * S;
  const hingeY = footH + baseH;
  const hingeZ = -baseD * 0.5 + 0.012 * S;
  const rRoll = 0.044 * S;
  const rCore = 0.017 * S;
  const rSpindle = 0.009 * S;
  const rPlaten = 0.013 * S;
  const rollW = Math.max(0.08 * S, baseW - wallT * 2 - 0.042 * S);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, bayDepth,
    lidH, archH, hingeY, hingeZ, rRoll, rCore, rSpindle, rPlaten, rollW,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
  });

  const matShell = makeMat('mat_printer_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.05, microKind: 'rubber'
  });
  const matLatch = makeMat('mat_printer_latch', 'secondary_trim', {
    color: pal.latch, roughness: 0.46, metalness: 0.06
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.01
  });
  const matCore = makeMat('mat_printer_core', 'wood_natural', {
    color: '#9C7A54', roughness: 0.82, metalness: 0.01
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_printer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_printer_oled_decal', (ctx, w, h) => {
    ctx.fillStyle = '#0D1520';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1E344D';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#00E5FF';
    ctx.fillRect(24, 24, 18, 18);
    ctx.font = 'bold 34px monospace';
    ctx.fillText('READY  4x6"', 56, 46, w - 80);
    ctx.fillStyle = '#B8D4E8';
    ctx.font = '24px monospace';
    ctx.fillText('300 DPI  USB/BT', 24, 96, w - 48);
    ctx.fillStyle = '#1C2E42';
    ctx.fillRect(24, 124, w - 48, 22);
    ctx.fillStyle = '#3FB950';
    ctx.fillRect(24, 124, Math.round((w - 48) * 0.78), 22);
    ctx.fillStyle = '#8AA6BF';
    ctx.font = '20px monospace';
    ctx.fillText('MEDIA: 78%   JOBS: 04', 24, 182, w - 48);
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = i % 3 === 0 ? '#00E5FF' : '#D9E8F5';
      const bw = i % 2 === 0 ? 6 : 12;
      ctx.fillRect(24 + i * 24, 200, bw, 32);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matLabelDecal = makeCanvasDecal('mat_printer_label_decal', (ctx, w, h) => {
    ctx.fillStyle = '#F7F4EC';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1A1E24';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#1A1E24';
    ctx.fillRect(10, 10, w - 20, 44);
    ctx.fillStyle = '#F7F4EC';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('PRIORITY EXPRESS', 22, 42, w - 44);
    ctx.fillStyle = '#1A1E24';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('ZONE: KL-04  WT: 1.2KG', 22, 82, w - 44);
    ctx.fillRect(20, 96, w - 40, 3);
    ctx.font = '16px monospace';
    ctx.fillText('TRK# OP3D-9048-MY', 22, 124, w - 44);
    for (let i = 0; i < 24; i++) {
      const bw = (i * 7) % 3 === 0 ? 6 : 3;
      ctx.fillRect(22 + i * 9, 144, bw, 74);
    }
    ctx.font = '14px monospace';
    ctx.fillText('0019 4820 7731', 54, 236, w - 80);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.01, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_printer_rear_plate', (ctx, w, h) => {
    ctx.fillStyle = '#232830';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#7E8A98';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#DCE4EE';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('LP-300 THERMAL', 18, 42, w - 36);
    ctx.fillStyle = '#9BA7B5';
    ctx.font = '18px monospace';
    ctx.fillText('24V DC  2.5A  USB-C', 18, 76, w - 36);
    ctx.fillText('CE  FC  ROHS  CLASS-A', 18, 104, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_printer_shell) matByName.mat_printer_shell.color.set(p.shell);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_latch) matByName.mat_printer_latch.color.set(p.latch);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_glass) matByName.mat_printer_glass.color.set(p.glass);
    if (matByName.mat_printer_led) {
      matByName.mat_printer_led.color.set(lHex);
      setDayEmissive(matByName.mat_printer_led, lHex, 0.28);
      setNightEmissive(matByName.mat_printer_led, lHex, 1.45);
    }
    if (matByName.mat_printer_oled_decal) {
      setDayEmissive(matByName.mat_printer_oled_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_printer_oled_decal, '#FFFFFF', 0.95);
    }
  });

  // 1. Rubber Feet & Hollow Lower Base Chassis
  const footGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, L.footH * 0.65], [0.017 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.bayDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('printer_lower_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower perimeter rubber bumper skirt
  const skirtGeo = makeRoundedBox(L.baseW + 0.008 * S, 0.018 * S, L.baseD + 0.008 * S, 0.008 * S, 2, L.smooth);
  const skirtMesh = makeMesh('printer_base_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Front Control Fascia, OLED Screen, Feed Button, Exit Slot & Tear Bar
  const fasciaW = L.baseW * 0.92;
  const fasciaH = L.baseH * 0.84;
  const fasciaD = 0.026 * S;
  const fasciaZ = L.baseD * 0.5 + fasciaD * 0.35;
  const fasciaMesh = markNamedPart(makeMesh('printer_front_fascia', makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.008 * S, 2, L.smooth), matTrim));
  fasciaMesh.position.set(0, L.footH + L.baseH * 0.48, fasciaZ);
  animGroup.add(fasciaMesh);

  // Front paper exit slot & serrated steel tear bar
  const slotW = L.rollW + 0.014 * S;
  const slotH = 0.016 * S;
  const slotY = L.footH + L.baseH * 0.78;
  const exitSlotMesh = markNamedPart(makeMesh('printer_exit_slot', makeRecessedPanel(slotW, slotH, 0.020 * S, 0.004 * S, 0.014 * S, 0.002 * S, { upAxis: '+z' }), matRubber));
  exitSlotMesh.position.set(0, slotY, fasciaZ + fasciaD * 0.32);
  animGroup.add(exitSlotMesh);

  const tearBarMesh = markNamedPart(makeMesh('printer_tear_bar', bakeConvexEdgeHighlight(makeRoundedBox(slotW - 0.006 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.8)), matMetal));
  tearBarMesh.position.set(0, slotY + slotH * 0.42, fasciaZ + fasciaD * 0.52);
  animGroup.add(tearBarMesh);

  // Front OLED Screen Module (offset left-of-center for hero asymmetry)
  const screenW = Math.min(0.088 * S, fasciaW * 0.44);
  const screenH = 0.042 * S;
  const screenX = -fasciaW * 0.16;
  const screenY = L.footH + L.baseH * 0.38;
  const screenFrame = markNamedPart(makeMesh('printer_oled_bezel', makeRoundedBox(screenW + 0.012 * S, screenH + 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.6), matRubber));
  screenFrame.position.set(screenX, screenY, fasciaZ + fasciaD * 0.46);
  animGroup.add(screenFrame);

  const screenPlate = makeMesh('printer_oled_plate', makeRoundedBox(screenW, screenH, 0.004 * S, 0.002 * S, 1, 2.6), matRubber);
  screenPlate.position.set(screenX, screenY, fasciaZ + fasciaD * 0.58);
  animGroup.add(screenPlate);
  mountSurfaceDecal('printer_oled_decal', screenPlate, matOledDecal, [screenW * 0.94, screenH * 0.92], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // Chunky Feed Button + Glowing LED Collar + Secondary Buttons (right side of fascia)
  const btnX = fasciaW * 0.28;
  const btnY = screenY;
  const feedRing = makeMesh('printer_feed_led_ring', new THREE.TorusGeometry(0.015 * S, 0.0032 * S, 8, 16), matLed, false);
  feedRing.position.set(btnX, btnY, fasciaZ + fasciaD * 0.52);
  animGroup.add(feedRing);

  const feedBtn = markNamedPart(makeMesh('printer_feed_button', makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.007 * S, 2, 2.4), matShell));
  feedBtn.position.set(btnX, btnY, fasciaZ + fasciaD * 0.54);
  animGroup.add(feedBtn);

  const auxBtnGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (const [bTag, bx] of [['pause', btnX - 0.036 * S], ['cancel', btnX - 0.056 * S]]) {
    const ab = makeMesh(`printer_btn_${bTag}`, auxBtnGeo, matShell);
    ab.position.set(bx, btnY - 0.010 * S, fasciaZ + fasciaD * 0.50);
    animGroup.add(ab);
  }
  auxBtnGeo.dispose();

  const statusLed = makeMesh('printer_status_led', makeRoundedBox(0.028 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4), matLed, false);
  statusLed.position.set(btnX - 0.046 * S, btnY + 0.012 * S, fasciaZ + fasciaD * 0.52);
  animGroup.add(statusLed);

  // 3. Side Release Latches & Cooling Vents
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.044 * S, 0.005 * S, 1, 2.6));
  const ventGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.068 * S, 0.002 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const latch = markNamedPart(makeMesh(`printer_latch_${tag}`, latchGeo, matLatch));
    latch.position.set(sgn * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.80, L.baseD * 0.16);
    animGroup.add(latch);

    for (let vi = 0; vi < 3; vi++) {
      const vent = makeMesh(`printer_vent_${tag}_${vi + 1}`, ventGeo, matTrim);
      vent.position.set(sgn * (L.baseW * 0.5 + 0.002 * S), L.footH + 0.036 * S + vi * 0.013 * S, -L.baseD * 0.18);
      animGroup.add(vent);
    }
  }
  latchGeo.dispose();
  ventGeo.dispose();

  // 4. Hollow Media Bay Internals (Spindle, Guide Flanges, Label Roll, Platen Roller)
  const rollY = L.footH + L.baseH - L.bayDepth + L.rRoll + 0.012 * S;
  const rollZ = -0.024 * S;

  const spindleGeo = makeLatheProfile([[0, -L.baseW * 0.44], [L.rSpindle, -L.baseW * 0.44], [L.rSpindle, L.baseW * 0.44], [0, L.baseW * 0.44]], 10);
  const spindleMesh = markNamedPart(makeMesh('printer_spindle_shaft', spindleGeo, matMetal));
  spindleMesh.rotation.z = Math.PI / 2;
  spindleMesh.position.set(0, rollY, rollZ);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const rollGeo = makeLatheProfile([
    [0, -L.rollW * 0.5], [L.rRoll, -L.rollW * 0.5], [L.rRoll, L.rollW * 0.5], [0, L.rollW * 0.5]
  ], 18);
  const labelRoll = markNamedPart(makeMesh('printer_label_roll', rollGeo, matPaper));
  labelRoll.rotation.z = Math.PI / 2;
  labelRoll.position.set(0, rollY, rollZ);
  animGroup.add(labelRoll);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -L.rollW * 0.52], [L.rCore, -L.rollW * 0.52], [L.rCore, L.rollW * 0.52], [0, L.rollW * 0.52]
  ], 12);
  const coreMesh = makeMesh('printer_roll_core', coreGeo, matCore);
  coreMesh.rotation.z = Math.PI / 2;
  coreMesh.position.set(0, rollY, rollZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const flangeGeo = makeRoundedBox(0.008 * S, L.rRoll * 1.45, L.rRoll * 1.45, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`printer_media_guide_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matLatch);
    flange.position.set(sgn * (L.rollW * 0.5 + 0.009 * S), rollY - 0.006 * S, rollZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const platenGeo = makeLatheProfile([
    [0, -L.rollW * 0.52], [L.rPlaten, -L.rollW * 0.52], [L.rPlaten, L.rollW * 0.52], [0, L.rollW * 0.52]
  ], 14);
  const platenMesh = markNamedPart(makeMesh('printer_platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = Math.PI / 2;
  platenMesh.position.set(0, L.footH + L.baseH - 0.016 * S, L.baseD * 0.5 - L.wallT - 0.014 * S);
  animGroup.add(platenMesh);
  platenGeo.dispose();

  const webLen = (L.baseD * 0.5 - L.wallT - 0.014 * S) - rollZ;
  const paperWeb = makeMesh('printer_paper_web', makeRoundedBox(L.rollW * 0.96, 0.003 * S, webLen, 0.001 * S, 1, 2.4), matPaper);
  paperWeb.position.set(0, rollY + L.rRoll * 0.52, rollZ + webLen * 0.5);
  paperWeb.rotation.x = 0.16;
  animGroup.add(paperWeb);

  // 5. Rear I/O Port Bay, Power Switch, Ports & Spec Nameplate (BACK 3/4 Polish)
  const rearBayW = L.baseW * 0.62;
  const rearBayH = 0.042 * S;
  const rearBayZ = -L.baseD * 0.5 - 0.002 * S;
  const rearBayY = L.footH + 0.046 * S;
  const rearBay = markNamedPart(makeMesh('printer_rear_io_bay', makeRecessedPanel(rearBayW, rearBayH, 0.018 * S, 0.007 * S, 0.012 * S, 0.003 * S, { upAxis: '-z' }), matTrim));
  rearBay.position.set(0, rearBayY, rearBayZ);
  animGroup.add(rearBay);

  const pwrSwitch = makeMesh('printer_power_switch', makeRoundedBox(0.016 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5), matLatch);
  pwrSwitch.position.set(-rearBayW * 0.30, rearBayY, rearBayZ - 0.004 * S);
  animGroup.add(pwrSwitch);

  const dcJack = makeMesh('printer_dc_jack', makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.010 * S], [0, 0.010 * S]], 10), matMetal);
  dcJack.rotation.x = Math.PI / 2;
  dcJack.position.set(-rearBayW * 0.06, rearBayY, rearBayZ - 0.001 * S);
  animGroup.add(dcJack);

  const usbPort = makeMesh('printer_usb_port', makeRoundedBox(0.016 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.5), matMetal);
  usbPort.position.set(rearBayW * 0.14, rearBayY, rearBayZ - 0.002 * S);
  animGroup.add(usbPort);

  const lanPort = makeMesh('printer_lan_port', makeRoundedBox(0.018 * S, 0.015 * S, 0.008 * S, 0.002 * S, 1, 2.5), matMetal);
  lanPort.position.set(rearBayW * 0.34, rearBayY, rearBayZ - 0.002 * S);
  animGroup.add(lanPort);

  const rearPlateW = L.baseW * 0.48;
  const rearPlateH = 0.026 * S;
  const rearPlate = makeMesh('printer_rear_spec_plate', makeRoundedBox(rearPlateW, rearPlateH, 0.004 * S, 0.001 * S, 1, 2.4), matTrim);
  rearPlate.position.set(0, L.footH + L.baseH - 0.024 * S, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  mountSurfaceDecal('printer_rear_plate_decal', rearPlate, matRearPlateDecal, [rearPlateW * 0.94, rearPlateH * 0.90], {
    face: '-z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // Rear hinge knuckles bridging base and clamshell lid
  const hingeKnuckleGeo = makeLatheProfile([[0, -0.018 * S], [0.011 * S, -0.018 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 10);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`printer_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sgn * (L.baseW * 0.32), L.hingeY, L.hingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Articulated Clamshell Top Cover (lid_pivot at upper-rear rim, hollow vaulted shell)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-88, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = L.baseD * 0.5 - 0.012 * S;
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.92, L.lidH, L.baseD, L.baseD * 0.86, L.archH, {
    hollow: true, wallThickness: 0.014 * S
  });
  const lidMesh = markNamedPart(makeMesh('printer_clamshell_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top recessed smoked-glass inspection window (TOP-DOWN polish)
  const winW = L.baseW * 0.56;
  const winD = L.baseD * 0.34;
  const winY = L.lidH + L.archH - 0.005 * S;
  const winFrame = markNamedPart(makeMesh('printer_window_frame', makeRecessedPanel(winW, 0.012 * S, winD, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }), matTrim));
  winFrame.position.set(0, winY, lidCenterZ - 0.010 * S);
  lidOffset.add(winFrame);

  const winGlass = makeMesh('printer_window_glass', makeRoundedBox(winW - 0.016 * S, 0.004 * S, winD - 0.016 * S, 0.002 * S, 1, 2.4), matGlass, false);
  winGlass.position.set(0, winY + 0.002 * S, lidCenterZ - 0.010 * S);
  lidOffset.add(winGlass);

  // Side accent trim strips along lid flanks
  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.baseD * 0.64, 0.004 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const lt = makeMesh(`printer_lid_trim_${sgn > 0 ? 'l' : 'r'}`, lidTrimGeo, matTrim);
    lt.position.set(sgn * (L.baseW * 0.5 - 0.002 * S), L.lidH * 0.55, lidCenterZ);
    lidOffset.add(lt);
  }
  lidTrimGeo.dispose();

  // Internal thermal printhead assembly mounted under front lip of lid
  const printhead = markNamedPart(makeMesh('printer_printhead_bar', makeRoundedBox(L.rollW, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6), matMetal));
  printhead.position.set(0, 0.012 * S, L.baseD - 0.044 * S);
  lidOffset.add(printhead);

  // 7. Toggleable Structure: External Rear Label Tray & Emerging Printed Shipping Label
  if (hasExternalTray) {
    const trayW = L.rollW + 0.026 * S;
    const trayD = 0.105 * S;
    const trayZ = -L.baseD * 0.5 - trayD * 0.5 - 0.010 * S;
    const trayDeck = markNamedPart(makeMesh('printer_ext_tray_deck', makeRoundedBox(trayW, 0.012 * S, trayD, 0.005 * S, 2, L.smooth), matTrim));
    trayDeck.position.set(0, 0.006 * S, trayZ);
    animGroup.add(trayDeck);

    const wallH = 0.052 * S;
    const sideWallGeo = makeRoundedBox(0.010 * S, wallH, trayD * 0.88, 0.004 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const tw = makeMesh(`printer_ext_tray_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matShell);
      tw.position.set(sgn * (trayW * 0.5 - 0.006 * S), 0.010 * S + wallH * 0.5, trayZ);
      animGroup.add(tw);
      makeStrutBetween(
        `printer_ext_tray_bridge_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (trayW * 0.36), 0.014 * S, -L.baseD * 0.5 + 0.012 * S],
        [sgn * (trayW * 0.36), 0.010 * S, trayZ + trayD * 0.35],
        0.007 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
      );
    }
    sideWallGeo.dispose();

    const stackMesh = markNamedPart(makeMesh('printer_ext_label_stack', makeRoundedBox(L.rollW, 0.028 * S, trayD * 0.76, 0.003 * S, 1, 2.5), matPaper));
    stackMesh.position.set(0, 0.012 * S + 0.014 * S, trayZ);
    animGroup.add(stackMesh);

    // Emerging printed shipping label protruding cleanly from front exit slot
    const outLabelW = L.rollW * 0.88;
    const outLabelD = 0.088 * S;
    const outLabel = markNamedPart(makeMesh('printer_printed_label', makeRoundedBox(outLabelW, 0.003 * S, outLabelD, 0.001 * S, 1, 2.4), matPaper));
    outLabel.position.set(0, slotY - 0.010 * S, fasciaZ + fasciaD * 0.45 + outLabelD * 0.44);
    outLabel.rotation.x = 0.24;
    animGroup.add(outLabel);
    mountSurfaceDecal('printer_printed_label_decal', outLabel, matLabelDecal, [outLabelW * 0.92, outLabelD * 0.90], {
      face: '+y', surfaceOffset: 0.002 * S, parent: outLabel
    });
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, rollY, rollZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('output_slot', animGroup, [0, slotY, fasciaZ + fasciaD * 0.60], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_printer_body',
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