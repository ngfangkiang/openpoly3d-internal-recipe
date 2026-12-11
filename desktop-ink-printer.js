// Asset: desktop_ink_printer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Hinged flatbed scanner lid, prismatic paper tray, OLED console & optional CMYK EcoTank pod.

export const meta = {
  id: 'desktop_ink_printer',
  name: 'Desktop Ink Printer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_scanner_lid', 'sliding_paper_tray', 'customizable_colorway'],
  sceneTags: ['printer', 'inkjet', 'office', 'desktop', 'scanner', 'tech', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of closed scanner lid for resting document folders or small office props',
    interior_socket: 'Flatbed scanner glass platen beneath the hinged lid for documents or photos',
    slot_1: 'Front sliding paper output tray for printed document sheets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_white',
      options: ['studio_white', 'matte_graphite', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.58,
      step: 0.02
    },
    hasInkTanks: {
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
      min: 0.85,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio EcoTank Printer',
      values: { colorway: 'studio_white', accentColor: '', bodyWidth: 0.48, hasInkTanks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Inkjet',
      values: { colorway: 'matte_graphite', accentColor: '', bodyWidth: 0.42, hasInkTanks: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Wide Format Open Pro',
      values: { colorway: 'matte_graphite', accentColor: '', bodyWidth: 0.58, hasInkTanks: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Print Job',
      values: { colorway: 'studio_white', accentColor: '#00E5FF', bodyWidth: 0.50, hasInkTanks: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Minimal Inkjet',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', bodyWidth: 0.52, hasInkTanks: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_paper_shredder',
    'dual_monitor_desk_arm',
    'desk_organizer_caddy',
    'ergonomic_mesh_office_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_white', 'matte_graphite', 'retro_beige'], 'studio_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.42, 0.58, 0.48);
  const hasInkTanks = options.hasInkTanks !== undefined ? Boolean(options.hasInkTanks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasInkTanks, openAmount, nightMode, scale: scaleVal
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
    studio_white:   { body: '#ECEFF4', trim: '#3B4252', metal: '#B8C4D0', rubber: '#262A32', led: '#00E5FF', screenBg: '#102130' },
    matte_graphite: { body: '#3A404B', trim: '#23272F', metal: '#9AA7B6', rubber: '#1C1F26', led: '#3FB950', screenBg: '#122620' },
    retro_beige:    { body: '#DDD1BC', trim: '#6B5B4B', metal: '#C4B39A', rubber: '#3C342D', led: '#FF9E2C', screenBg: '#2A2218' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.172 * S;
  const bodyD = 0.365 * S;
  const footH = 0.016 * S;
  const rFoot = 0.022 * S;
  const scannerH = 0.036 * S;
  const lidH = 0.026 * S;
  const lidHingeY = footH + bodyH + scannerH - 0.004 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.024 * S;
  const bayW = bodyW * 0.62;
  const bayH = bodyH * 0.44;
  const bayD = 0.056 * S;
  const trayW = bayW - 0.028 * S;
  const trayH = 0.036 * S;
  const trayD = 0.22 * S;
  const trayStroke = 0.135 * S;
  const trayY = footH + 0.034 * S;
  const tankW = 0.086 * S;
  const tankH = 0.128 * S;
  const tankD = 0.165 * S;
  const ctrlW = 0.142 * S;
  const ctrlH = 0.054 * S;
  const ctrlD = 0.024 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rFoot, scannerH, lidH,
    lidHingeY, lidHingeZ, bayW, bayH, bayD,
    trayW, trayH, trayD, trayStroke, trayY,
    tankW, tankH, tankD, ctrlW, ctrlH, ctrlD
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: '#F6F4EE', roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#AEE3F8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_printer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matInkC = makeMat('mat_printer_ink_c', 'secondary_trim', { color: '#00B8E6', roughness: 0.14, metalness: 0.08 });
  const matInkM = makeMat('mat_printer_ink_m', 'secondary_trim', { color: '#E62E8A', roughness: 0.14, metalness: 0.08 });
  const matInkY = makeMat('mat_printer_ink_y', 'secondary_trim', { color: '#F5C400', roughness: 0.14, metalness: 0.08 });
  const matInkK = makeMat('mat_printer_ink_k', 'secondary_trim', { color: '#1F232A', roughness: 0.16, metalness: 0.08 });

  const matScreenDecal = makeCanvasDecal('mat_printer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B6E8C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('READY  Wi-Fi', 18, 38, w - 36);
    ctx2d.fillStyle = '#9BD8F2';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('A4 COLOR  •  COPIES: 01', 18, 66, w - 36);
    const bars = [
      { x: 18, c: '#00B8E6', f: 0.85, lbl: 'C' },
      { x: 74, c: '#E62E8A', f: 0.72, lbl: 'M' },
      { x: 130, c: '#F5C400', f: 0.90, lbl: 'Y' },
      { x: 186, c: '#CBD5E1', f: 0.65, lbl: 'K' }
    ];
    for (const b of bars) {
      ctx2d.fillStyle = '#1E2D3B';
      ctx2d.fillRect(b.x, 82, 42, 26);
      ctx2d.fillStyle = b.c;
      ctx2d.fillRect(b.x + 2, 84, Math.round(38 * b.f), 22);
      ctx2d.fillStyle = '#0B1117';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText(b.lbl, b.x + 14, 100, 20);
    }
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.05
  });

  const matPrintoutDecal = makeCanvasDecal('mat_printer_printout_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF8F3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(24, 24, w - 48, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('Q4 DESIGN BRIEF', 34, 44, w - 68);
    ctx2d.fillStyle = '#4A5568';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(24, 70 + i * 16, (i === 3 ? 0.55 : 0.82) * (w - 48), 7);
    }
    const cols = ['#00B8E6', '#E62E8A', '#F5C400', '#3B8C5A'];
    for (let i = 0; i < 4; i++) {
      const barH = 34 + ((i * 19) % 44);
      ctx2d.fillStyle = cols[i];
      ctx2d.fillRect(32 + i * 50, 214 - barH, 34, barH);
    }
    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 148, w - 48, 72);
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, transparent: false });

  const matBrandDecal = makeCanvasDecal('mat_printer_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(4, 6, w - 8, h - 12);
    ctx2d.fillStyle = '#00B8E6';
    ctx2d.fillRect(14, 18, 12, 28);
    ctx2d.fillStyle = '#E62E8A';
    ctx2d.fillRect(30, 18, 12, 28);
    ctx2d.fillStyle = '#F5C400';
    ctx2d.fillRect(46, 18, 12, 28);
    ctx2d.fillStyle = '#F1F5F9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CHROMAJET PRO', 70, 41, w - 82);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_led) {
      matByName.mat_printer_led.color.set(gHex);
      setDayEmissive(matByName.mat_printer_led, gHex, 0.32);
      setNightEmissive(matByName.mat_printer_led, gHex, 1.45);
    }
    if (matByName.mat_printer_screen_decal) {
      setDayEmissive(matByName.mat_printer_screen_decal, '#38BDF8', 0.22);
      setNightEmissive(matByName.mat_printer_screen_decal, '#38BDF8', 1.05);
    }
  });

  // 1. Rubberized Feet (4x, grounded cleanly on y = 0)
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Primary Chassis Housing & Side Sculpted Trim Grooves
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 2, smoothVal, 0.97);
  const chassisMesh = markNamedPart(makeMesh('printer_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, 0.026 * S, L.bodyD * 0.95, 0.008 * S, 1, 2.6));
  const plinthMesh = makeMesh('printer_lower_plinth', plinthGeo, matTrim);
  plinthMesh.position.set(0, L.footH + 0.013 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  for (const sx of [-1, 1]) {
    const ventBay = makeMesh(
      `printer_side_recess_${sx > 0 ? 'l' : 'r'}`,
      makeRecessedPanel(0.018 * S, L.bodyH * 0.46, L.bodyD * 0.44, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
      matTrim
    );
    ventBay.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.footH + L.bodyH * 0.56, -0.04 * S);
    animGroup.add(ventBay);
  }

  // 3. Front Recessed Output Bay & Internal Paper Feed Roller
  const outputBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.014 * S, 0.036 * S, 0.007 * S, { upAxis: '+z' });
  const outputBay = markNamedPart(makeMesh('printer_output_bay', outputBayGeo, matTrim));
  outputBay.position.set(-0.025 * S, L.footH + L.bodyH * 0.44, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(outputBay);
  outputBayGeo.dispose();

  const rRoller = 0.011 * S;
  const rollerGeo = makeLatheProfile([
    [0, -L.bayW * 0.42], [rRoller, -L.bayW * 0.42], [rRoller, L.bayW * 0.42], [0, L.bayW * 0.42]
  ], 10);
  const rollerMesh = makeMesh('printer_feed_roller', rollerGeo, matMetal);
  rollerMesh.rotation.z = Math.PI * 0.5;
  rollerMesh.position.set(-0.025 * S, L.footH + L.bodyH * 0.52, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  // 4. Prismatic Sliding Front Paper Output/Input Tray (Zeroed Pivot + Offset Group)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [-0.025 * S, L.trayY, L.bodyD * 0.5 + 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.72, 0.006 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('printer_paper_tray', trayBoxGeo, matBody));
  trayBox.position.set(0, 0, -L.trayD * 0.5 + 0.032 * S);
  trayOffset.add(trayBox);
  trayBoxGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.010 * S, L.trayH + 0.006 * S, 0.018 * S, 0.006 * S, 2, 2.5));
  const trayLip = makeMesh('printer_tray_front_lip', trayLipGeo, matTrim);
  trayLip.position.set(0, 0.002 * S, 0.034 * S);
  const trayHandle = makeMesh('printer_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matMetal);
  trayHandle.position.set(0, 0.004 * S, 0.044 * S);
  trayOffset.add(trayLip, trayHandle);
  trayLipGeo.dispose();

  const paperStackGeo = makeRoundedBox(L.trayW - 0.044 * S, 0.016 * S, L.trayD - 0.044 * S, 0.003 * S, 1, 2.6);
  const paperStack = markNamedPart(makeMesh('printer_paper_stack', paperStackGeo, matPaper));
  paperStack.position.set(0, 0.003 * S, -L.trayD * 0.5 + 0.032 * S);
  trayOffset.add(paperStack);
  paperStackGeo.dispose();

  mountSurfaceDecal('printer_printout_sheet', paperStack, matPrintoutDecal, [L.trayW - 0.056 * S, L.trayD - 0.056 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: trayOffset
  });

  // 5. Tilted Ergonomic Front OLED Control Console & Buttons
  const ctrlX = -L.bodyW * 0.5 + L.ctrlW * 0.5 + 0.022 * S;
  const ctrlY = L.footH + L.bodyH - 0.036 * S;
  const ctrlZ = L.bodyD * 0.5 + 0.014 * S;
  const ctrlBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.007 * S, 2, 2.5));
  const ctrlBezel = markNamedPart(makeMesh('printer_control_panel', ctrlBezelGeo, matTrim));
  ctrlBezel.position.set(ctrlX, ctrlY, ctrlZ);
  ctrlBezel.rotation.x = -0.38;
  animGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  mountSurfaceDecal('printer_oled_screen', ctrlBezel, matScreenDecal, [L.ctrlW * 0.58, L.ctrlH * 0.68], {
    face: '+z',
    offsetUV: [-0.020 * S, 0],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rBtn = 0.0068 * S;
  const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn * 0.9, 0.008 * S], [0, 0.008 * S]], 10);
  const btnOffsets = [[0.036, 0.011], [0.054, 0.011], [0.036, -0.011], [0.054, -0.011]];
  for (const [bIdx, [bx, by]] of btnOffsets.entries()) {
    const btn = makeMesh(`printer_btn_${bIdx + 1}`, btnGeo, bIdx === 0 ? matLed : matMetal, false);
    btn.rotation.x = Math.PI * 0.5 - 0.38;
    btn.position.set(ctrlX + bx * S, ctrlY + by * S * Math.cos(0.38) + 0.005 * S, ctrlZ + 0.010 * S - by * S * Math.sin(0.38));
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusLedBar = markNamedPart(makeMesh('printer_status_led', makeRoundedBox(0.044 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.6), matLed, false));
  statusLedBar.position.set(L.bodyW * 0.5 - 0.058 * S, L.footH + L.bodyH - 0.022 * S, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(statusLedBar);

  // 6. Flatbed Scanner Deck, Glass Platen & Internal Optical Scan Bar
  const scannerDeckGeo = makeRecessedPanel(L.bodyW * 0.96, L.scannerH, L.bodyD * 0.94, 0.028 * S, L.scannerH * 0.68, 0.008 * S, { upAxis: '+y' });
  const scannerDeck = markNamedPart(makeMesh('printer_scanner_deck', scannerDeckGeo, matTrim));
  scannerDeck.position.set(0, L.footH + L.bodyH + L.scannerH * 0.5 - 0.005 * S, 0);
  animGroup.add(scannerDeck);
  scannerDeckGeo.dispose();

  const platenW = L.bodyW * 0.96 - 0.062 * S;
  const platenD = L.bodyD * 0.94 - 0.062 * S;
  const platenGlass = markNamedPart(makeMesh('printer_scanner_glass', makeRoundedBox(platenW, 0.006 * S, platenD, 0.002 * S, 1, 2.6), matGlass, false));
  platenGlass.position.set(0, L.footH + L.bodyH + L.scannerH - 0.012 * S, 0);
  animGroup.add(platenGlass);

  const scanBar = makeMesh('printer_scan_lamp_bar', makeRoundedBox(0.018 * S, 0.008 * S, platenD * 0.92, 0.003 * S, 1, 2.6), matLed, false);
  scanBar.position.set(-platenW * 0.24, L.footH + L.bodyH + L.scannerH - 0.020 * S, 0);
  animGroup.add(scanBar);

  // 7. Hinged Flatbed Scanner Lid (Zeroed Pivot + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-86, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`printer_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    kn.position.set(sx * (L.bodyW * 0.34), -0.004 * S, 0);
    lidOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const lidDepth = L.bodyD * 0.96;
  const lidCenterZ = lidDepth * 0.5 - 0.018 * S;
  const lidShellGeo = makeRoundedBox(L.bodyW * 0.98, L.lidH, lidDepth, 0.011 * S, 2, smoothVal);
  const lidShell = markNamedPart(makeMesh('printer_scanner_lid', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidH * 0.5 + 0.002 * S, lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidTrimStrip = makeMesh('printer_lid_accent_strip', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.007 * S, 0.028 * S, 0.003 * S, 1, 2.6)), matMetal);
  lidTrimStrip.position.set(0, L.lidH + 0.004 * S, lidCenterZ + lidDepth * 0.34);
  const lidLiftLip = makeMesh('printer_lid_lift_lip', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matTrim);
  lidLiftLip.position.set(0, 0.007 * S, lidCenterZ + lidDepth * 0.5 + 0.004 * S);
  const lidUnderPad = makeMesh('printer_lid_pressure_pad', makeRoundedBox(platenW * 0.92, 0.006 * S, platenD * 0.92, 0.002 * S, 1, 2.6), matPaper);
  lidUnderPad.position.set(0, 0.001 * S, lidCenterZ);
  lidOffset.add(lidTrimStrip, lidLiftLip, lidUnderPad);

  mountSurfaceDecal('printer_top_brand_badge', lidShell, matBrandDecal, [0.16 * S, 0.040 * S], {
    face: '+y',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 8. Rear Service Duplexer, Cooling Louvers & Power/USB Ports (BACK 3/4 Polish)
  const rearDuplexGeo = makeRecessedPanel(L.bodyW * 0.56, L.bodyH * 0.62, 0.026 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearDuplex = markNamedPart(makeMesh('printer_rear_duplexer', rearDuplexGeo, matTrim));
  rearDuplex.position.set(0, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearDuplex);
  rearDuplexGeo.dispose();

  const portRecess = makeMesh(
    'printer_rear_io_bay',
    makeRecessedPanel(0.088 * S, 0.044 * S, 0.020 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
    matRubber
  );
  portRecess.position.set(-L.bodyW * 0.36, L.footH + 0.056 * S, -L.bodyD * 0.5 - 0.004 * S);
  const usbPort = makeMesh('printer_usb_port', makeRoundedBox(0.018 * S, 0.016 * S, 0.010 * S, 0.002 * S, 1, 2.6), matMetal);
  usbPort.position.set(-L.bodyW * 0.36 - 0.018 * S, L.footH + 0.056 * S, -L.bodyD * 0.5 - 0.008 * S);
  const powerInlet = makeMesh('printer_power_inlet', makeRoundedBox(0.026 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.6), matTrim);
  powerInlet.position.set(-L.bodyW * 0.36 + 0.018 * S, L.footH + 0.056 * S, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(portRecess, usbPort, powerInlet);

  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`printer_rear_louver_${i + 1}`, makeRoundedBox(0.072 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.6), matRubber);
    slat.position.set(L.bodyW * 0.36, L.footH + 0.042 * S + i * 0.018 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(slat);
  }

  // 9. Optional Structure Knob: Side CMYK EcoTank Pod + Rear Upright Sheet Feeder
  if (hasInkTanks) {
    const tankX = L.bodyW * 0.5 + L.tankW * 0.5 - 0.014 * S;
    const tankY = L.footH + L.tankH * 0.5 + 0.012 * S;
    const tankZ = L.bodyD * 0.5 - L.tankD * 0.5 - 0.026 * S;
    const tankPodGeo = makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.014 * S, 2, smoothVal);
    const tankPod = markNamedPart(makeMesh('printer_cmyk_tank_pod', tankPodGeo, matBody));
    tankPod.position.set(tankX, tankY, tankZ);
    animGroup.add(tankPod);
    tankPodGeo.dispose();

    const tankLid = makeMesh('printer_cmyk_tank_cap_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.tankW * 0.92, 0.016 * S, L.tankD * 0.92, 0.005 * S, 1, 2.6)), matTrim);
    tankLid.position.set(tankX, tankY + L.tankH * 0.5 + 0.004 * S, tankZ);
    animGroup.add(tankLid);

    const inkMats = [
      { id: 'c', mat: matInkC, level: 0.78 },
      { id: 'm', mat: matInkM, level: 0.64 },
      { id: 'y', mat: matInkY, level: 0.86 },
      { id: 'k', mat: matInkK, level: 0.55 }
    ];
    const winSlotH = L.tankH * 0.56;
    const winZStep = (L.tankD - 0.042 * S) / 3;
    const winZ0 = tankZ - (L.tankD - 0.042 * S) * 0.5;
    for (const [idx, ink] of inkMats.entries()) {
      const wz = winZ0 + idx * winZStep;
      const winFrame = makeMesh(`printer_ink_window_${ink.id}`, makeRoundedBox(0.012 * S, winSlotH, 0.024 * S, 0.003 * S, 1, 2.6), matTrim);
      winFrame.position.set(tankX + L.tankW * 0.5 - 0.002 * S, tankY - 0.004 * S, wz);
      const barH = winSlotH * 0.82 * ink.level;
      const inkBar = makeMesh(`printer_ink_bar_${ink.id}`, makeRoundedBox(0.008 * S, barH, 0.015 * S, 0.002 * S, 1, 2.6), ink.mat);
      inkBar.position.set(tankX + L.tankW * 0.5 + 0.005 * S, tankY - 0.004 * S - (winSlotH * 0.82 - barH) * 0.5, wz);
      const capDot = makeMesh(`printer_ink_cap_${ink.id}`, makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.6), ink.mat);
      capDot.position.set(tankX, tankY + L.tankH * 0.5 + 0.014 * S, wz);
      animGroup.add(winFrame, inkBar, capDot);
    }

    // Rear angled upright paper feed chute (strictly behind lid sweep envelope)
    const chuteBaseZ = -L.bodyD * 0.5 - 0.028 * S;
    const chuteBaseY = L.footH + L.bodyH * 0.62;
    const chuteH = 0.165 * S;
    const chuteW = L.bodyW * 0.54;
    const chuteTilt = 0.28;
    const chuteSupport = markNamedPart(makeMesh('printer_rear_paper_chute', makeRoundedBox(chuteW, chuteH, 0.014 * S, 0.005 * S, 1, 2.6), matTrim));
    chuteSupport.position.set(0, chuteBaseY + chuteH * 0.44 * Math.cos(chuteTilt), chuteBaseZ - chuteH * 0.44 * Math.sin(chuteTilt));
    chuteSupport.rotation.x = -chuteTilt;
    const rearSheets = makeMesh('printer_rear_feed_sheets', makeRoundedBox(chuteW * 0.86, chuteH * 0.88, 0.010 * S, 0.002 * S, 1, 2.6), matPaper);
    rearSheets.position.set(0, chuteBaseY + chuteH * 0.44 * Math.cos(chuteTilt) + 0.004 * S, chuteBaseZ - chuteH * 0.44 * Math.sin(chuteTilt) + 0.012 * S);
    rearSheets.rotation.x = -chuteTilt;
    animGroup.add(chuteSupport, rearSheets);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `printer_chute_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * (chuteW * 0.38), chuteBaseY - 0.010 * S, -L.bodyD * 0.5 + 0.012 * S],
        [sx * (chuteW * 0.38), chuteBaseY + 0.018 * S, chuteBaseZ - 0.008 * S],
        0.009 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
      );
    }
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH + L.scannerH - 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', trayOffset, [0, 0.014 * S, -L.trayD * 0.5 + 0.032 * S], [0, 0, 0], {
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