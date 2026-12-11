// Asset: office_multifunction_printer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop multifunction office printer with hinged flatbed scanner lid, optional ADF feeder,
// prismatic sliding paper tray, 512px backlit LCD console, and recessed rear duplexer bay.

export const meta = {
  id: 'office_multifunction_printer',
  name: 'Office Multifunction Printer',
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
  affordances: ['office_equipment', 'openable_lid', 'sliding_paper_tray', 'customizable_colorway'],
  sceneTags: ['office', 'printer', 'scanner', 'workstation', 'tech', 'desk_prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Flatbed scanner glass center for placing documents or small cards',
    interior_socket: 'Inside sliding front paper cassette tray for paper reams or pickups',
    top_stack: 'Top surface of scanner lid or ADF feeder for stacking folders or small office props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cloud_white',
      options: ['cloud_white', 'graphite_pro', 'mint_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    printerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.62,
      step: 0.02
    },
    hasAdfFeeder: {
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
      min: 0.80,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cloud White MFP',
      values: { colorway: 'cloud_white', accentColor: '', printerWidth: 0.50, hasAdfFeeder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Home Printer',
      values: { colorway: 'mint_studio', accentColor: '', printerWidth: 0.42, hasAdfFeeder: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Graphite Pro Open',
      values: { colorway: 'graphite_pro', accentColor: '', printerWidth: 0.62, hasAdfFeeder: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Office Active',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', printerWidth: 0.52, hasAdfFeeder: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flatbed Studio Edition',
      values: { colorway: 'cloud_white', accentColor: '#FF9E2C', printerWidth: 0.56, hasAdfFeeder: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_office_desk',
    'dual_monitor_stand',
    'desktop_paper_shredder',
    'office_filing_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cloud_white', 'graphite_pro', 'mint_studio'], 'cloud_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const printerWidth = clamp(options.printerWidth, 0.42, 0.62, 0.50);
  const hasAdfFeeder = options.hasAdfFeeder !== undefined ? Boolean(options.hasAdfFeeder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, printerWidth, hasAdfFeeder, openAmount, nightMode, scale: S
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
    cloud_white:  { body: '#ECEFF4', trim: '#3B4252', rubber: '#282D37', metal: '#B8C4D0', led: '#00E5FF', btnOk: '#3B8C5A', btnStop: '#C93B4B' },
    graphite_pro: { body: '#434A56', trim: '#262B33', rubber: '#1C2026', metal: '#A6B4C4', led: '#38BDF8', btnOk: '#2F9E68', btnStop: '#E0485A' },
    mint_studio:  { body: '#D9ECE5', trim: '#3D5258', rubber: '#273539', metal: '#C4D0DC', led: '#2F6FD6', btnOk: '#3B8C5A', btnStop: '#D94E5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cloud_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const baseW = printerWidth * S;
  const baseD = 0.44 * S;
  const footH = 0.022 * S;
  const lowerH = 0.165 * S;
  const midH = 0.088 * S;
  const scanH = 0.058 * S;
  const lidH = 0.036 * S;
  const adfH = 0.056 * S;
  const lowerTopY = footH + lowerH;
  const midTopY = lowerTopY + midH;
  const scanTopY = midTopY + scanH;
  const lidHingeY = scanTopY;
  const lidHingeZ = -baseD * 0.5 + 0.024 * S;
  const trayW = baseW * 0.66;
  const trayH = lowerH * 0.56;
  const trayD = baseD * 0.68;
  const trayStroke = 0.14 * S;
  const sidePillarW = baseW * 0.13;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, baseW, baseD, footH, lowerH, midH, scanH, lidH, adfH,
    lowerTopY, midTopY, scanTopY, lidHingeY, lidHingeZ,
    trayW, trayH, trayD, trayStroke, sidePillarW, smooth,
    hasAdfFeeder
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.06, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: '#F8F9FA', roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBtnOk = makeMat('mat_printer_btn_ok', 'cloth_accent', {
    color: pal.btnOk, roughness: 0.36, metalness: 0.04
  });
  const matBtnStop = makeMat('mat_printer_btn_stop', 'cloth_accent', {
    color: pal.btnStop, roughness: 0.36, metalness: 0.04
  });
  const matLed = makeMat('mat_printer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_printer_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A4A6B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('READY  A4', 34, 72, w - 180);
    ctx2d.fillStyle = '#8FE3FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('WIFI  DUPLEX  600DPI', 34, 122, w - 68);
    const inks = [['C', '#00B8D9', 0.82], ['M', '#E040FB', 0.68], ['Y', '#FFCA28', 0.90], ['K', '#90A4AE', 0.56]];
    for (let i = 0; i < inks.length; i++) {
      const [label, col, lvl] = inks[i];
      const bx = 36 + i * 96;
      ctx2d.fillStyle = '#1E2D40';
      ctx2d.fillRect(bx, 152, 72, 28);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(bx + 3, 155, Math.round(66 * lvl), 22);
      ctx2d.fillStyle = '#CFD8DC';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText(label, bx + 28, 210, 40);
    }
    ctx2d.fillStyle = '#132A42';
    ctx2d.fillRect(w - 134, 30, 98, 96);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('01', w - 116, 98, 76);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.06, transparent: false,
    emissive: '#6EDBFF', emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: '#6EDBFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#6EDBFF', nightEmissiveIntensity: 1.15
  });

  const matPageDecal = makeCanvasDecal('mat_printer_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8F9FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(24, 24, w - 48, 26);
    ctx2d.fillStyle = '#7A828E';
    for (let row = 0; row < 5; row++) {
      ctx2d.fillRect(24, 68 + row * 22, (w - 48) * (row === 4 ? 0.62 : 0.94), 9);
    }
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(28, 190, 36, 42);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(78, 172, 36, 60);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(128, 158, 36, 74);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cloud_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_btn_ok) matByName.mat_printer_btn_ok.color.set(p.btnOk);
    if (matByName.mat_printer_btn_stop) matByName.mat_printer_btn_stop.color.set(p.btnStop);
    if (matByName.mat_printer_led) {
      matByName.mat_printer_led.color.set(gHex);
      setDayEmissive(matByName.mat_printer_led, gHex, 0.30);
      setNightEmissive(matByName.mat_printer_led, gHex, 1.45);
    }
    if (matByName.mat_printer_lcd_decal) {
      setDayEmissive(matByName.mat_printer_lcd_decal, '#6EDBFF', 0.24);
      setNightEmissive(matByName.mat_printer_lcd_decal, '#6EDBFF', 1.15);
    }
  });

  // 1. Rubber Feet (4x lathe pads)
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Main Chassis with Recessed Front Paper-Cassette Cavity
  const lowerBodyGeo = makeRecessedPanel(L.baseW, L.lowerH, L.baseD, L.baseW * 0.14, L.baseD * 0.52, 0.014 * S, { upAxis: '+z' });
  const lowerBody = markNamedPart(makeMesh('printer_lower_chassis', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  // Side molded accent strips & hand grips
  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.lowerH * 0.42, L.baseD * 0.54, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`printer_side_trim_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matTrim);
    grip.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.lowerH * 0.52, -0.01 * S);
    animGroup.add(grip);
  }
  sideGripGeo.dispose();

  // 3. Prismatic Sliding Front Paper Cassette Tray (Zeroed Rest Pose)
  const trayRestZ = L.baseD * 0.5 - 0.018 * S;
  const drawerTrayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.lowerH * 0.42, trayRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerTrayOff = makeOffsetGroup(drawerTrayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.72, 0.006 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('printer_paper_tray_box', trayBoxGeo, matTrim));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  drawerTrayOff.add(trayBox);
  trayBoxGeo.dispose();

  const trayFace = makeMesh('printer_paper_tray_face', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.022 * S, L.trayH + 0.012 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matBody);
  trayFace.position.set(0, 0, 0.008 * S);
  const trayHandle = makeMesh('printer_paper_tray_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.36, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matMetal);
  trayHandle.position.set(0, 0.006 * S, 0.022 * S);
  const paperReam = makeMesh('printer_paper_ream', makeRoundedBox(L.trayW - 0.048 * S, L.trayH * 0.46, L.trayD - 0.048 * S, 0.004 * S, 1, 2.8), matPaper);
  paperReam.position.set(0, -L.trayH * 0.06, -L.trayD * 0.5);
  drawerTrayOff.add(trayFace, trayHandle, paperReam);

  // 4. Mid Recessed Output Bay (Twin Side Pillars + Back Wall + Tilted Output Tray + Printed Sheet)
  const midBackD = 0.085 * S;
  const midBack = makeMesh('printer_mid_back_wall', makeRoundedBox(L.baseW - 0.012 * S, L.midH + 0.012 * S, midBackD, 0.010 * S, 2, L.smooth), matTrim);
  midBack.position.set(0, L.lowerTopY + L.midH * 0.5, -L.baseD * 0.5 + midBackD * 0.5 + 0.004 * S);
  animGroup.add(midBack);

  const pillarGeo = makeRoundedBox(L.sidePillarW, L.midH + 0.016 * S, L.baseD - 0.016 * S, 0.010 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const pillar = makeMesh(`printer_mid_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matBody);
    pillar.position.set(sx * (L.baseW * 0.5 - L.sidePillarW * 0.5), L.lowerTopY + L.midH * 0.5, 0);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  const outputDeck = markNamedPart(makeMesh('printer_output_deck', makeRoundedBox(L.baseW - L.sidePillarW * 2 + 0.01 * S, 0.016 * S, L.baseD * 0.68, 0.005 * S, 1, 2.6), matTrim));
  outputDeck.position.set(0, L.lowerTopY + 0.014 * S, 0.045 * S);
  outputDeck.rotation.x = 0.06;
  animGroup.add(outputDeck);

  // Paper feed rollers inside output bay
  const rRoller = 0.012 * S;
  const rollerGeo = makeLatheProfile([[0, 0], [rRoller, 0], [rRoller, 0.032 * S], [0, 0.032 * S]], 10);
  for (const [rIdx, rx] of [[1, -0.09 * S], [2, 0], [3, 0.09 * S]]) {
    const roller = makeMesh(`printer_output_roller_${rIdx}`, rollerGeo, matRubber);
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(rx + 0.016 * S, L.lowerTopY + 0.038 * S, -L.baseD * 0.24);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const outputSheet = markNamedPart(makeMesh('printer_output_sheet', makeRoundedBox(L.baseW * 0.44, 0.004 * S, L.baseD * 0.56, 0.002 * S, 1, 2.8), matPaper));
  outputSheet.position.set(-0.01 * S, L.lowerTopY + 0.028 * S, 0.095 * S);
  outputSheet.rotation.set(0.06, 0.03, 0);
  animGroup.add(outputSheet);
  mountSurfaceDecal('printer_output_sheet_art', outputSheet, matPageDecal, [L.baseW * 0.40, L.baseD * 0.50], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: outputSheet
  });

  // 5. Upper Flatbed Scanner Unit (True Upward Cavity + Scanner Glass + Moving Lamp Bar)
  const scanDeckGeo = makeRecessedPanel(L.baseW, L.scanH, L.baseD, 0.042 * S, L.scanH * 0.54, 0.012 * S, { upAxis: '+y' });
  const scanDeck = markNamedPart(makeMesh('printer_scanner_deck', scanDeckGeo, matBody));
  scanDeck.position.set(0, L.midTopY + L.scanH * 0.5, 0);
  animGroup.add(scanDeck);
  scanDeckGeo.dispose();

  const scanBedInnerW = L.baseW - 0.092 * S;
  const scanBedInnerD = L.baseD - 0.092 * S;
  const scanCavityFloor = makeMesh('printer_scan_cavity_floor', makeRoundedBox(scanBedInnerW, 0.008 * S, scanBedInnerD, 0.003 * S, 1, 2.6), matTrim);
  scanCavityFloor.position.set(0, L.scanTopY - L.scanH * 0.44, 0);
  const scanCarriage = makeMesh('printer_scan_carriage_bar', makeRoundedBox(0.026 * S, 0.012 * S, scanBedInnerD - 0.02 * S, 0.004 * S, 1, 2.6), matMetal);
  scanCarriage.position.set(-scanBedInnerW * 0.18, L.scanTopY - L.scanH * 0.30, 0);
  const scanLamp = makeMesh('printer_scan_carriage_led', makeRoundedBox(0.008 * S, 0.006 * S, scanBedInnerD - 0.04 * S, 0.002 * S, 1, 2.6), matLed, false);
  scanLamp.position.set(-scanBedInnerW * 0.18, L.scanTopY - L.scanH * 0.22, 0);
  const scanGlass = markNamedPart(makeMesh('printer_scanner_glass', makeRoundedBox(scanBedInnerW, 0.006 * S, scanBedInnerD, 0.002 * S, 1, 2.8), matGlass, false));
  scanGlass.position.set(0, L.scanTopY - 0.010 * S, 0);
  animGroup.add(scanCavityFloor, scanCarriage, scanLamp, scanGlass);

  // 6. Front Control Panel Console (Angled Bezel + 512px LCD + Tactile Buttons + Status Bar)
  const panelW = L.baseW * 0.56;
  const panelH = 0.068 * S;
  const panelD = 0.056 * S;
  const consoleGroup = markNamedPart(K.makeGroup('printer_control_console'));
  consoleGroup.position.set(L.baseW * 0.16, L.midTopY + L.scanH * 0.42, L.baseD * 0.5 + 0.012 * S);
  consoleGroup.rotation.x = -0.34;
  animGroup.add(consoleGroup);

  const panelHousing = makeMesh('printer_console_housing', bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, panelD, 0.010 * S, 2, L.smooth)), matTrim);
  consoleGroup.add(panelHousing);

  const lcdBezel = makeMesh('printer_lcd_bezel', makeRoundedBox(panelW * 0.50, panelH * 0.68, 0.010 * S, 0.004 * S, 1, 2.6), matRubber);
  lcdBezel.position.set(-panelW * 0.16, 0, panelD * 0.5 + 0.002 * S);
  consoleGroup.add(lcdBezel);

  mountSurfaceDecal('printer_lcd_screen', lcdBezel, matScreenDecal, [panelW * 0.46, panelH * 0.60], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: consoleGroup
  });

  const rBtn = 0.010 * S;
  const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn * 0.88, 0.008 * S], [0, 0.008 * S]], 10);
  const btnStart = makeMesh('printer_btn_start', btnGeo, matBtnOk);
  btnStart.rotation.x = Math.PI * 0.5;
  btnStart.position.set(panelW * 0.22, 0.012 * S, panelD * 0.5);
  const btnStop = makeMesh('printer_btn_stop', btnGeo, matBtnStop);
  btnStop.rotation.x = Math.PI * 0.5;
  btnStop.position.set(panelW * 0.34, 0.012 * S, panelD * 0.5);
  const btnPower = makeMesh('printer_btn_power', btnGeo, matMetal);
  btnPower.rotation.x = Math.PI * 0.5;
  btnPower.position.set(panelW * 0.28, -0.014 * S, panelD * 0.5);
  consoleGroup.add(btnStart, btnStop, btnPower);
  btnGeo.dispose();

  const statusBar = makeMesh('printer_status_led_bar', makeRoundedBox(panelW * 0.24, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.6), matLed, false);
  statusBar.position.set(-panelW * 0.36, -panelH * 0.40, panelD * 0.5 + 0.002 * S);
  consoleGroup.add(statusBar);

  // Front-left metallic brand badge strip
  const brandBadge = makeMesh('printer_brand_badge', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.18, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6)), matMetal);
  brandBadge.position.set(-L.baseW * 0.32, L.midTopY + L.scanH * 0.52, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(brandBadge);

  // 7. Rear Service Panel, Duplexer Module, Cooling Louvers & Power Ports (Back 3/4 Polish)
  const rearDuplexer = markNamedPart(makeMesh('printer_rear_duplexer', makeRecessedPanel(L.baseW * 0.56, L.lowerH * 0.72, 0.032 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matTrim));
  rearDuplexer.position.set(0, L.footH + L.lowerH * 0.50, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearDuplexer);

  const louverGeo = makeRoundedBox(L.baseW * 0.14, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`printer_rear_louver_${i + 1}`, louverGeo, matRubber);
    louver.position.set(L.baseW * 0.36, L.footH + L.lowerH * 0.30 + i * 0.022 * S, -L.baseD * 0.5 - 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const portBlock = makeMesh('printer_rear_port_bay', makeRoundedBox(0.082 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.6), matRubber);
  portBlock.position.set(-L.baseW * 0.36, L.footH + L.lowerH * 0.32, -L.baseD * 0.5 - 0.005 * S);
  const powerProng = makeMesh('printer_rear_power_socket', makeRoundedBox(0.026 * S, 0.018 * S, 0.012 * S, 0.002 * S, 1, 2.6), matMetal);
  powerProng.position.set(-L.baseW * 0.38, L.footH + L.lowerH * 0.32, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(portBlock, powerProng);

  // 8. Hinged Scanner Lid Pivot (Upper-Rear Rim, Zeroed Rest Pose, Opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const lidLenZ = L.baseD - 0.024 * S;
  const lidSlab = markNamedPart(makeMesh('printer_scanner_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.006 * S, L.lidH, lidLenZ, 0.012 * S, 2, L.smooth)), matBody));
  lidSlab.position.set(0, L.lidH * 0.5, lidLenZ * 0.5 - 0.006 * S);
  lidOffset.add(lidSlab);

  const lidFoamPad = makeMesh('printer_lid_backing_pad', makeRoundedBox(scanBedInnerW - 0.016 * S, 0.008 * S, scanBedInnerD - 0.016 * S, 0.003 * S, 1, 2.8), matPaper);
  lidFoamPad.position.set(0, 0.002 * S, lidLenZ * 0.5);
  lidOffset.add(lidFoamPad);

  const lidLiftLip = makeMesh('printer_lid_lift_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.28, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matMetal);
  lidLiftLip.position.set(0, L.lidH * 0.34, lidLenZ + 0.002 * S);
  lidOffset.add(lidLiftLip);

  // Twin rear mechanical hinge knuckles bridging deck and lid
  const rHinge = 0.014 * S;
  const hingeGeo = makeLatheProfile([[0, 0], [rHinge, 0], [rHinge, 0.044 * S], [0, 0.044 * S]], 10);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.32);
    const knuckle = makeMesh(`printer_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx + 0.022 * S, 0, -0.006 * S);
    lidPivot.add(knuckle);
    makeStrutBetween(`printer_hinge_bridge_${sx > 0 ? 'l' : 'r'}`, [hx, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.008 * S], [hx, L.lidHingeY + 0.004 * S, L.lidHingeZ - 0.008 * S], 0.011 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  }
  hingeGeo.dispose();

  // 9. Optional Automatic Document Feeder (ADF) Structure Module on Scanner Lid
  let topSocketY = L.lidH;
  if (L.hasAdfFeeder) {
    const adfW = L.baseW * 0.62;
    const adfD = lidLenZ * 0.64;
    const adfBase = markNamedPart(makeMesh('printer_adf_housing', bakeConvexEdgeHighlight(makeRoundedBox(adfW, L.adfH, adfD, 0.012 * S, 2, L.smooth)), matBody));
    adfBase.position.set(-L.baseW * 0.14, L.lidH + L.adfH * 0.5 - 0.006 * S, lidLenZ * 0.48);
    lidOffset.add(adfBase);

    const adfRollerCover = makeMesh('printer_adf_roller_cover', makeRoundedBox(adfW * 0.36, L.adfH + 0.012 * S, adfD + 0.012 * S, 0.010 * S, 2, L.smooth), matTrim);
    adfRollerCover.position.set(-L.baseW * 0.32, L.lidH + L.adfH * 0.52 - 0.004 * S, lidLenZ * 0.48);
    lidOffset.add(adfRollerCover);

    const adfTray = markNamedPart(makeMesh('printer_adf_input_tray', makeRoundedBox(L.baseW * 0.44, 0.010 * S, adfD * 0.82, 0.004 * S, 1, 2.6), matTrim));
    adfTray.position.set(L.baseW * 0.14, L.lidH + L.adfH * 0.72, lidLenZ * 0.48);
    adfTray.rotation.z = 0.18;
    lidOffset.add(adfTray);

    const guideGeo = makeRoundedBox(L.baseW * 0.24, 0.016 * S, 0.009 * S, 0.003 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const guide = makeMesh(`printer_adf_guide_${sz > 0 ? 'f' : 'b'}`, guideGeo, matMetal);
      guide.position.set(L.baseW * 0.14, L.lidH + L.adfH * 0.82, lidLenZ * 0.48 + sz * adfD * 0.30);
      guide.rotation.z = 0.18;
      lidOffset.add(guide);
    }
    guideGeo.dispose();

    const adfSheet = makeMesh('printer_adf_feed_sheet', makeRoundedBox(L.baseW * 0.34, 0.004 * S, adfD * 0.54, 0.002 * S, 1, 2.8), matPaper);
    adfSheet.position.set(L.baseW * 0.12, L.lidH + L.adfH * 0.79, lidLenZ * 0.48);
    adfSheet.rotation.z = 0.18;
    lidOffset.add(adfSheet);

    topSocketY = L.lidH + L.adfH;
  } else {
    const lidRecessTrim = makeMesh('printer_lid_top_trim', makeRoundedBox(L.baseW * 0.76, 0.008 * S, lidLenZ * 0.68, 0.006 * S, 1, 2.6), matTrim);
    lidRecessTrim.position.set(0, L.lidH + 0.001 * S, lidLenZ * 0.48);
    lidOffset.add(lidRecessTrim);
  }

  // 10. Strongly-Bound Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.scanTopY - 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerTrayOff, [0, -0.005 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, topSocketY, lidLenZ * 0.48], [0, 0, 0], {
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