// Asset: thermal_tag_printer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Desktop thermal barcode & shipping tag printer with hinged hollow clamshell lid, interior label roll, platen roller, LCD pod, and protruding printed tag.
export const meta = {
  id: 'thermal_tag_printer',
  name: 'Thermal Tag Printer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_device', 'customizable_colorway'],
  sceneTags: ['printer', 'tag', 'label', 'barcode', 'office', 'warehouse', 'tech', 'desktop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside thermal media bay for replacement label rolls or status pickups',
    top_stack: 'Top center of clamshell lid for stacking small boxes, scanners, or desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_pearl',
      options: ['studio_pearl', 'industrial_slate', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    printerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasLcdModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPrintedTag: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Pearl Tag Printer',
      values: { colorway: 'studio_pearl', accentColor: '', printerWidth: 0.38, hasLcdModule: true, hasPrintedTag: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Countertop Unit',
      values: { colorway: 'industrial_slate', accentColor: '', printerWidth: 0.30, hasLcdModule: false, hasPrintedTag: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Industrial Open Bay',
      values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', printerWidth: 0.48, hasLcdModule: true, hasPrintedTag: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Active Print',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', printerWidth: 0.40, hasLcdModule: true, hasPrintedTag: true, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retro Beige Labeler',
      values: { colorway: 'retro_beige', accentColor: '#FF5A36', printerWidth: 0.44, hasLcdModule: false, hasPrintedTag: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'handheld_barcode_scanner',
    'thermal_label_roll_pack',
    'shipping_parcel_scale',
    'desktop_pos_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_pearl', 'industrial_slate', 'retro_beige'], 'studio_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const printerWidth = clamp(options.printerWidth, 0.30, 0.48, 0.38);
  const hasLcdModule = options.hasLcdModule !== undefined ? Boolean(options.hasLcdModule) : true;
  const hasPrintedTag = options.hasPrintedTag !== undefined ? Boolean(options.hasPrintedTag) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, printerWidth, hasLcdModule, hasPrintedTag, openAmount, nightMode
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
    studio_pearl:     { body: '#E8ECF1', trim: '#39414C', accent: '#2F6FD6', led: '#00E5FF', metal: '#B8C4D0', paper: '#FAF7F0' },
    industrial_slate: { body: '#49525E', trim: '#252B33', accent: '#FF8A2B', led: '#3FB950', metal: '#AEB9C5', paper: '#F7F4EC' },
    retro_beige:      { body: '#DDD3BE', trim: '#534A40', accent: '#D94E3B', led: '#FF9E2C', metal: '#B4B9BE', paper: '#FFF8EA' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_pearl;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const bodyW = printerWidth;
  const bodyD = 0.40;
  const footH = 0.022;
  const baseH = 0.138;
  const wallT = 0.028;
  const lidH = 0.068;
  const lidArchH = 0.042;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -bodyD * 0.5;
  const cavityFloorY = footH + baseH * 0.26;
  const innerW = bodyW - wallT * 2;
  const innerD = bodyD - wallT * 2;
  const rRoll = 0.058;
  const rCore = 0.022;
  const rollW = innerW * 0.72;
  const rollCenterY = cavityFloorY + rRoll + 0.008;
  const rollCenterZ = -0.032;
  const rPlaten = 0.015;
  const platenY = lidHingeY - 0.020;
  const platenZ = innerD * 0.5 - 0.024;
  const tagW = Math.min(rollW * 0.88, 0.20);
  const tagLen = 0.145;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    bodyW, bodyD, footH, baseH, wallT, lidH, lidArchH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD,
    rRoll, rCore, rollW, rollCenterY, rollCenterZ,
    rPlaten, platenY, platenZ, tagW, tagLen, smooth
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.60, metalness: 0.08,
    microTexture: true, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: '#232830', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_printer_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.36, metalness: 0.06
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matCore = makeMat('mat_printer_core', 'wood_natural', {
    color: '#A9845B', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_printer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_printer_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(22, 24, 14, 40);
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('READY', 48, 58, w - 76);
    ctx2d.fillStyle = '#A8D8FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('300 DPI  THERMAL', 24, 114, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('TAGS: 042  ROLL: 85%', 24, 156, w - 48);
    ctx2d.fillStyle = '#1C314A';
    ctx2d.fillRect(24, 184, w - 48, 30);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(28, 188, (w - 56) * 0.78, 22);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matTagDecal = makeCanvasDecal('mat_printer_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF7F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C2128';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#1C2128';
    ctx2d.fillRect(18, 18, w - 36, 78);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.fillText('PRIORITY TAG', 36, 72, w - 72);
    ctx2d.fillStyle = '#1C2128';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('ID: #OP-0429', 36, 148, w - 72);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ZONE A4  100x70mm', 36, 194, w - 72);
    ctx2d.fillRect(34, 218, w - 68, 5);
    const barWidths = [10, 4, 14, 6, 4, 12, 8, 4, 16, 6, 10, 4, 8, 14, 4, 10, 6, 12, 4, 14];
    let bx = 42;
    for (let i = 0; i < barWidths.length && bx < w - 52; i++) {
      ctx2d.fillRect(bx, 248, barWidths[i], 150);
      bx += barWidths[i] + (i % 3 === 0 ? 12 : 8);
    }
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('0 42918 77301 5', 86, 444, w - 120);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.0, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_printer_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL: TP-300X', 16, 42, w - 32);
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('24V DC  2.5A  CE', 16, 78, w - 32);
    ctx2d.fillText('SN: 2026-0429-MY', 16, 108, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_pearl;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_accent) matByName.mat_printer_accent.color.set(aHex);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_paper) matByName.mat_printer_paper.color.set(p.paper);
    if (matByName.mat_printer_led) {
      matByName.mat_printer_led.color.set(lHex);
      setDayEmissive(matByName.mat_printer_led, lHex, 0.26);
      setNightEmissive(matByName.mat_printer_led, lHex, 1.45);
    }
    if (matByName.mat_printer_lcd_decal) {
      setDayEmissive(matByName.mat_printer_lcd_decal, '#38BDF8', 0.22);
      setNightEmissive(matByName.mat_printer_lcd_decal, lHex, 0.95);
    }
  });

  // --- Lower Hollow Chassis Base ---
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, L.wallT, L.baseH * 0.74, 0.012, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('printer_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Four Anti-Slip Rubber Feet (bottom strictly at y = 0, top embedded 8mm into base)
  const footGeo = makeRoundedBox(0.056, L.footH + 0.008, 0.056, 0.010, 1, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044), (L.footH + 0.008) * 0.5, sz * (L.bodyD * 0.5 - 0.048));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Lower Side Trim Bumper & Release Latches + Vent Ribs
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.036, 0.058, 0.006, 1, L.smooth));
  const ventGeo = makeRoundedBox(0.010, 0.009, 0.13, 0.003, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latch = markNamedPart(makeMesh(`lid_latch_${tag}`, latchGeo, matAccent));
    latch.position.set(sx * (L.bodyW * 0.5 + 0.004), L.lidHingeY - 0.026, L.bodyD * 0.24);
    animGroup.add(latch);

    for (let v = 0; v < 3; v++) {
      const vent = makeMesh(`side_vent_${tag}_${v + 1}`, ventGeo, matTrim);
      vent.position.set(sx * (L.bodyW * 0.5 + 0.001), L.footH + 0.036 + v * 0.018, -0.04);
      animGroup.add(vent);
    }
  }
  latchGeo.dispose();
  ventGeo.dispose();

  // --- Interior Thermal Media Bay (Roll, Spindle, Guides, Platen Roller, Paper Web) ---
  const rollGeo = makeLatheProfile([
    [0, -L.rollW * 0.5],
    [L.rRoll, -L.rollW * 0.5],
    [L.rRoll, L.rollW * 0.5],
    [0, L.rollW * 0.5]
  ], 24);
  const rollMesh = markNamedPart(makeMesh('thermal_tag_roll', rollGeo, matPaper));
  rollMesh.rotation.z = Math.PI * 0.5;
  rollMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -(L.rollW * 0.5 + 0.006)],
    [L.rCore, -(L.rollW * 0.5 + 0.006)],
    [L.rCore, L.rollW * 0.5 + 0.006],
    [0, L.rollW * 0.5 + 0.006]
  ], 16);
  const coreMesh = makeMesh('tag_roll_core', coreGeo, matCore);
  coreMesh.rotation.z = Math.PI * 0.5;
  coreMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, -(L.innerW * 0.48)],
    [0.010, -(L.innerW * 0.48)],
    [0.010, L.innerW * 0.48],
    [0, L.innerW * 0.48]
  ], 12);
  const spindleMesh = makeMesh('roll_spindle', spindleGeo, matMetal);
  spindleMesh.rotation.z = Math.PI * 0.5;
  spindleMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const guideH = (L.rollCenterY - L.cavityFloorY) + 0.022;
  const guideGeo = makeRoundedBox(0.014, guideH, 0.044, 0.005, 1, L.smooth);
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`roll_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matTrim);
    guide.position.set(sx * (L.rollW * 0.5 + 0.015), L.cavityFloorY - 0.005 + guideH * 0.5, L.rollCenterZ);
    animGroup.add(guide);
  }
  guideGeo.dispose();

  const platenGeo = makeLatheProfile([
    [0, -(L.innerW * 0.44)],
    [L.rPlaten, -(L.innerW * 0.44)],
    [L.rPlaten, L.innerW * 0.44],
    [0, L.innerW * 0.44]
  ], 16);
  const platenMesh = markNamedPart(makeMesh('platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = Math.PI * 0.5;
  platenMesh.position.set(0, L.platenY, L.platenZ);
  animGroup.add(platenMesh);
  platenGeo.dispose();

  const platenAxleGeo = makeLatheProfile([
    [0, -(L.innerW * 0.50)],
    [0.006, -(L.innerW * 0.50)],
    [0.006, L.innerW * 0.50],
    [0, L.innerW * 0.50]
  ], 10);
  const platenAxle = makeMesh('platen_axle', platenAxleGeo, matMetal);
  platenAxle.rotation.z = Math.PI * 0.5;
  platenAxle.position.set(0, L.platenY, L.platenZ);
  animGroup.add(platenAxle);
  platenAxleGeo.dispose();

  const webLen = Math.hypot(L.platenZ - L.rollCenterZ, (L.platenY + L.rPlaten) - (L.rollCenterY + L.rRoll * 0.55));
  const webGeo = makeRoundedBox(L.tagW, 0.003, webLen, 0.001, 1, 2.2);
  const webMesh = makeMesh('paper_feed_web', webGeo, matPaper);
  webMesh.position.set(0, (L.platenY + L.rPlaten + L.rollCenterY + L.rRoll * 0.55) * 0.5, (L.platenZ + L.rollCenterZ) * 0.5);
  webMesh.rotation.x = Math.atan2((L.rollCenterY + L.rRoll * 0.55) - (L.platenY + L.rPlaten), L.platenZ - L.rollCenterZ);
  animGroup.add(webMesh);
  webGeo.dispose();

  // --- Front Exit Bezel, Metallic Tear Bar & Control Panel (+Z) ---
  const exitBezelW = L.bodyW * 0.64;
  const exitBezelGeo = makeRoundedBox(exitBezelW, 0.044, 0.024, 0.006, 1, L.smooth);
  const exitBezel = markNamedPart(makeMesh('front_exit_bezel', exitBezelGeo, matTrim));
  exitBezel.position.set(-L.bodyW * 0.08, L.lidHingeY - 0.030, L.bodyD * 0.5 + 0.005);
  animGroup.add(exitBezel);
  exitBezelGeo.dispose();

  const slotMouthGeo = makeRoundedBox(L.tagW + 0.020, 0.011, 0.012, 0.002, 1, 2.2);
  const slotMouth = makeMesh('exit_slot_mouth', slotMouthGeo, matRubber);
  slotMouth.position.set(-L.bodyW * 0.08, L.lidHingeY - 0.028, L.bodyD * 0.5 + 0.013);
  animGroup.add(slotMouth);
  slotMouthGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW + 0.028, 0.008, 0.014, 0.002, 1, 2.4));
  const tearBar = markNamedPart(makeMesh('metal_tear_bar', tearBarGeo, matMetal));
  tearBar.position.set(-L.bodyW * 0.08, L.lidHingeY - 0.017, L.bodyD * 0.5 + 0.014);
  animGroup.add(tearBar);
  tearBarGeo.dispose();

  // Asymmetric Front-Right Control Cluster (Feed Button + Pause Button + Glowing Status LED)
  const ctrlX = L.bodyW * 0.36;
  const ctrlBezelGeo = makeRoundedBox(0.068, 0.088, 0.018, 0.008, 1, L.smooth);
  const ctrlBezel = markNamedPart(makeMesh('front_control_bezel', ctrlBezelGeo, matTrim));
  ctrlBezel.position.set(ctrlX, L.footH + L.baseH * 0.54, L.bodyD * 0.5 + 0.004);
  animGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  const feedBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.024, 0.014, 0.006, 1, L.smooth));
  const feedBtn = markNamedPart(makeMesh('feed_button', feedBtnGeo, matAccent));
  feedBtn.position.set(ctrlX, L.footH + L.baseH * 0.42, L.bodyD * 0.5 + 0.012);
  animGroup.add(feedBtn);
  feedBtnGeo.dispose();

  const pauseBtnGeo = makeLatheProfile([
    [0, -0.007], [0.011, -0.007], [0.011, 0.007], [0, 0.007]
  ], 14);
  const pauseBtn = makeMesh('pause_button', pauseBtnGeo, matMetal);
  pauseBtn.rotation.x = Math.PI * 0.5;
  pauseBtn.position.set(ctrlX - 0.012, L.footH + L.baseH * 0.68, L.bodyD * 0.5 + 0.011);
  animGroup.add(pauseBtn);
  pauseBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009, 12, 10);
  const statusLed = markNamedPart(makeMesh('status_led', ledGeo, matLed, false));
  statusLed.position.set(ctrlX + 0.015, L.footH + L.baseH * 0.68, L.bodyD * 0.5 + 0.011);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // --- Optional Protruding Printed Tag + Front Catcher Tray (hasPrintedTag) ---
  if (hasPrintedTag) {
    const tagGeo = makeRoundedBox(L.tagW, L.tagLen, 0.004, 0.001, 1, 2.2);
    const tagMesh = markNamedPart(makeMesh('printed_barcode_tag', tagGeo, matPaper));
    const tagTilt = -0.46;
    tagMesh.rotation.x = tagTilt;
    tagMesh.position.set(
      -L.bodyW * 0.08,
      L.lidHingeY - 0.028 - Math.cos(tagTilt) * (L.tagLen * 0.44),
      L.bodyD * 0.5 + 0.012 + Math.sin(-tagTilt) * (L.tagLen * 0.44)
    );
    animGroup.add(tagMesh);
    tagGeo.dispose();

    mountSurfaceDecal('printed_tag_label', tagMesh, matTagDecal, [L.tagW * 0.90, L.tagLen * 0.88], {
      face: '+z',
      surfaceOffset: 0.003,
      parent: animGroup
    });

    const trayW = exitBezelW + 0.018;
    const trayGeo = makeRoundedBox(trayW, 0.016, 0.095, 0.005, 1, L.smooth);
    const trayMesh = markNamedPart(makeMesh('tag_catcher_tray', trayGeo, matTrim));
    trayMesh.position.set(-L.bodyW * 0.08, L.footH + 0.004, L.bodyD * 0.5 + 0.042);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayLipGeo = makeRoundedBox(trayW, 0.024, 0.012, 0.004, 1, L.smooth);
    const trayLip = makeMesh('tag_tray_lip', trayLipGeo, matAccent);
    trayLip.position.set(-L.bodyW * 0.08, L.footH + 0.012, L.bodyD * 0.5 + 0.086);
    animGroup.add(trayLip);
    trayLipGeo.dispose();

    const trayFootGeo = makeRoundedBox(0.032, L.footH, 0.028, 0.006, 1, L.smooth);
    for (const sx of [-1, 1]) {
      const tf = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}`, trayFootGeo, matRubber);
      tf.position.set(-L.bodyW * 0.08 + sx * (trayW * 0.38), L.footH * 0.5, L.bodyD * 0.5 + 0.072);
      animGroup.add(tf);
    }
    trayFootGeo.dispose();
  }

  // --- Rear I/O Port Bay, Power Switch, Hinge Knuckles & Spec Plate (-Z Back-3/4 Polish) ---
  const rearBayW = L.bodyW * 0.58;
  const rearBayGeo = makeRecessedPanel(rearBayW, 0.056, 0.020, 0.009, 0.012, 0.004, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matTrim));
  rearBay.position.set(L.bodyW * 0.08, L.footH + 0.046, -L.bodyD * 0.5 - 0.002);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const usbGeo = makeRoundedBox(0.022, 0.020, 0.014, 0.003, 1, 2.4);
  const usbPort = makeMesh('rear_usb_port', usbGeo, matMetal);
  usbPort.position.set(L.bodyW * 0.08 - rearBayW * 0.26, L.footH + 0.046, -L.bodyD * 0.5 - 0.002);
  animGroup.add(usbPort);
  usbGeo.dispose();

  const ethGeo = makeRoundedBox(0.026, 0.022, 0.014, 0.003, 1, 2.4);
  const ethPort = makeMesh('rear_eth_port', ethGeo, matMetal);
  ethPort.position.set(L.bodyW * 0.08, L.footH + 0.046, -L.bodyD * 0.5 - 0.002);
  animGroup.add(ethPort);
  ethGeo.dispose();

  const jackGeo = makeLatheProfile([[0, -0.008], [0.009, -0.008], [0.009, 0.008], [0, 0.008]], 12);
  const dcJack = makeMesh('rear_dc_jack', jackGeo, matRubber);
  dcJack.rotation.x = Math.PI * 0.5;
  dcJack.position.set(L.bodyW * 0.08 + rearBayW * 0.28, L.footH + 0.046, -L.bodyD * 0.5 - 0.002);
  animGroup.add(dcJack);
  jackGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.036, 0.016, 0.004, 1, L.smooth));
  const rearSwitch = markNamedPart(makeMesh('rear_power_switch', rockerGeo, matAccent));
  rearSwitch.position.set(-L.bodyW * 0.34, L.footH + 0.048, -L.bodyD * 0.5 - 0.006);
  animGroup.add(rearSwitch);
  rockerGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', baseMesh, matRearPlateDecal, [0.105, 0.048], {
    face: '-z',
    offsetUV: [0, 0.036],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const knuckleGeo = makeLatheProfile([[0, -0.024], [0.014, -0.024], [0.014, 0.024], [0, 0.024]], 14);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (L.bodyW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // --- Hinged Clamshell Top Lid (Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW, L.bodyW * 0.94, L.lidH, L.bodyD, L.bodyD * 0.90, L.lidArchH, {
    hollow: true, wallThickness: 0.022
  });
  const lidMesh = markNamedPart(makeMesh('printer_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top Viewing Window (Recessed Dark Frame + Smoked Glass Pane)
  const winW = L.bodyW * 0.54;
  const winD = L.bodyD * 0.34;
  const winFrameGeo = makeRecessedPanel(winW, 0.016, winD, 0.014, 0.010, 0.005, { upAxis: '+y' });
  const winFrame = markNamedPart(makeMesh('lid_window_frame', winFrameGeo, matTrim));
  winFrame.position.set(0, L.lidH + L.lidArchH - 0.002, L.bodyD * 0.42);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.026, 0.006, winD - 0.026, 0.002, 1, 2.2);
  const winGlass = markNamedPart(makeMesh('lid_window_glass', winGlassGeo, matGlass, false));
  winGlass.position.set(0, L.lidH + L.lidArchH + 0.002, L.bodyD * 0.42);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  // Side Lid Accent Strips
  const lidStripGeo = makeRoundedBox(0.010, 0.018, L.bodyD * 0.62, 0.004, 1, L.smooth);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`lid_side_strip_${sx > 0 ? 'l' : 'r'}`, lidStripGeo, matTrim);
    strip.position.set(sx * (L.bodyW * 0.5 - 0.001), L.lidH * 0.48, L.bodyD * 0.48);
    lidOffset.add(strip);
  }
  lidStripGeo.dispose();

  // Underside Thermal Printhead Assembly (visible when lid opens)
  const phBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.84, 0.022, 0.036, 0.005, 1, 2.4));
  const phBar = markNamedPart(makeMesh('thermal_printhead', phBarGeo, matMetal));
  phBar.position.set(0, 0.012, L.bodyD - 0.056);
  lidOffset.add(phBar);
  phBarGeo.dispose();

  const finGeo = makeRoundedBox(0.008, 0.012, 0.032, 0.002, 1, 2.2);
  for (let f = -2; f <= 2; f++) {
    const fin = makeMesh(`printhead_fin_${f + 3}`, finGeo, matTrim);
    fin.position.set(f * (L.innerW * 0.14), 0.024, L.bodyD - 0.056);
    lidOffset.add(fin);
  }
  finGeo.dispose();

  // Optional Top-Front Angled OLED/LCD Display Pod (hasLcdModule)
  if (hasLcdModule) {
    const lcdPod = makeGroup('lcd_module_pod');
    lcdPod.position.set(-L.bodyW * 0.06, L.lidH + L.lidArchH * 0.72, L.bodyD * 0.78);
    lcdPod.rotation.x = -0.92;
    lidOffset.add(lcdPod);

    const podW = Math.min(L.bodyW * 0.56, 0.22);
    const podH = 0.088;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, 0.032, 0.008, 1, L.smooth));
    const podMesh = markNamedPart(makeMesh('lcd_pod_housing', podGeo, matTrim));
    lcdPod.add(podMesh);
    podGeo.dispose();

    const screenW = podW * 0.84;
    const screenH = podH * 0.76;
    const screenGeo = makeRoundedBox(screenW, screenH, 0.008, 0.003, 1, 2.2);
    const screenMesh = markNamedPart(makeMesh('lcd_screen_panel', screenGeo, matRubber, false));
    screenMesh.position.set(0, 0, 0.015);
    lcdPod.add(screenMesh);
    screenGeo.dispose();

    mountSurfaceDecal('lcd_screen_decal', screenMesh, matLcdDecal, [screenW * 0.94, screenH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0035,
      parent: lcdPod
    });
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.045, L.rollCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.005, L.bodyD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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