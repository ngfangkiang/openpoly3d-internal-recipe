// Asset: office_fax_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'office_fax_unit',
  name: 'Office Fax Unit',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_lid', 'prismatic_paper_tray', 'customizable_colorway'],
  sceneTags: ['office', 'fax', 'retro_tech', 'desk_appliance', 'communication', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Scanner glass platen inside the hinged document cover for placing paper sheets',
    top_stack: 'Top center of the scanner lid for stacking folders, pens, or small office props',
    slot_1: 'Left side cradle dock for telephone receiver or small desk accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'putty_beige',
      options: ['putty_beige', 'charcoal_pro', 'mint_studio']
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
      min: 0.40,
      max: 0.58,
      step: 0.03
    },
    hasHandset: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Putty Fax',
      values: { colorway: 'putty_beige', accentColor: '', bodyWidth: 0.48, hasHandset: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desktop Fax',
      values: { colorway: 'charcoal_pro', accentColor: '', bodyWidth: 0.40, hasHandset: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Studio Fax',
      values: { colorway: 'mint_studio', accentColor: '', bodyWidth: 0.58, hasHandset: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'After-Hours Standby',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', bodyWidth: 0.50, hasHandset: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Copier Deck',
      values: { colorway: 'mint_studio', accentColor: '#FF9E2C', bodyWidth: 0.52, hasHandset: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_crt_monitor',
    'rotary_office_phone',
    'filing_cabinet_drawer',
    'desk_paper_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['putty_beige', 'charcoal_pro', 'mint_studio'], 'putty_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.40, 0.58, 0.48);
  const hasHandset = options.hasHandset !== undefined ? Boolean(options.hasHandset) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasHandset, openAmount, nightMode, scale: scaleVal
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
    putty_beige:  { body: '#D9D0BE', trim: '#8F887A', dark: '#393E46', metal: '#B8C4D0', start: '#3B8C5A', stop: '#C93B4B', led: '#00E5FF', lcdBg: '#274337', lcdFg: '#9EFFB5' },
    charcoal_pro: { body: '#454C56', trim: '#2B3038', dark: '#1E2228', metal: '#A8B4C0', start: '#2F8F6B', stop: '#D64550', led: '#00E5FF', lcdBg: '#1C2E3D', lcdFg: '#7CE8FF' },
    mint_studio:  { body: '#C6DBD2', trim: '#708A82', dark: '#34423E', metal: '#C4CFD6', start: '#2F6FD6', stop: '#E05348', led: '#FF9E2C', lcdBg: '#243B34', lcdFg: '#B8FFE0' }
  };
  const pal = PALETTES[colorway] || PALETTES.putty_beige;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const S = scaleVal;
  const footH = 0.018 * S;
  const bodyW = bodyWidth * S;
  const bodyH = 0.162 * S;
  const bodyD = 0.38 * S;
  const lidW = bodyW * 0.88;
  const lidH = 0.034 * S;
  const lidD = bodyD * 0.62;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.44;
  const trayW = bodyW * 0.68;
  const trayH = 0.042 * S;
  const trayD = bodyD * 0.62;
  const trayStroke = 0.14 * S;
  const trayY = footH + 0.034 * S;
  const consoleW = bodyW * 0.86;
  const consoleH = 0.038 * S;
  const consoleD = 0.118 * S;
  const cradleW = 0.092 * S;
  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, lidW, lidH, lidD,
    lidHingeY, lidHingeZ, trayW, trayH, trayD, trayStroke, trayY,
    consoleW, consoleH, consoleD, cradleW
  });

  const matBody = makeMat('mat_fax_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.03, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_fax_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04
  });
  const matRubber = makeMat('mat_fax_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_fax_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_fax_paper', 'cloth_accent', {
    color: '#F7F3E8', roughness: 0.84, metalness: 0.0
  });
  const matStart = makeMat('mat_fax_btn_start', 'secondary_trim', {
    color: pal.start, roughness: 0.36, metalness: 0.04
  });
  const matStop = makeMat('mat_fax_btn_stop', 'secondary_trim', {
    color: pal.stop, roughness: 0.36, metalness: 0.04
  });
  const matGlass = makeMat('mat_fax_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_fax_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_fax_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('FAX READY  9600 BPS', 24, 62, w - 48);
    ctx2d.font = '26px monospace';
    ctx2d.fillText('LINE 1   08:45   MEM 98%', 24, 114, w - 48);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(w - 92 + i * 16, 128 - (i + 1) * 8, 10, (i + 1) * 8);
    }
  }, {
    width: 512, height: 160, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: pal.lcdFg, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: pal.lcdFg, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.lcdFg, nightEmissiveIntensity: 0.95
  });

  const matBadgeDecal = makeCanvasDecal('mat_fax_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('OP-FAX 9000', 18, 42, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.putty_beige;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fax_body) matByName.mat_fax_body.color.set(p.body);
    if (matByName.mat_fax_trim) matByName.mat_fax_trim.color.set(p.trim);
    if (matByName.mat_fax_rubber) matByName.mat_fax_rubber.color.set(p.dark);
    if (matByName.mat_fax_metal) matByName.mat_fax_metal.color.set(p.metal);
    if (matByName.mat_fax_btn_start) matByName.mat_fax_btn_start.color.set(p.start);
    if (matByName.mat_fax_btn_stop) matByName.mat_fax_btn_stop.color.set(p.stop);
    if (matByName.mat_fax_led) {
      matByName.mat_fax_led.color.set(gHex);
      setDayEmissive(matByName.mat_fax_led, gHex, 0.22);
      setNightEmissive(matByName.mat_fax_led, gHex, 1.45);
    }
    if (matByName.mat_fax_lcd_decal) {
      setDayEmissive(matByName.mat_fax_lcd_decal, p.lcdFg, 0.14);
      setNightEmissive(matByName.mat_fax_lcd_decal, p.lcdFg, 0.95);
    }
  });

  // 1. Primary Chassis Shell (hollow +Y scanner bay) & 4 Rubber Feet
  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, L.bodyH * 0.42, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('fax_chassis_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerSkirtGeo = makeRoundedBox(L.bodyW * 0.95, L.bodyH * 0.34, L.bodyD * 0.95, 0.010 * S, 2, smooth);
  const lowerSkirt = makeMesh('fax_lower_skirt', lowerSkirtGeo, matTrim);
  lowerSkirt.position.set(0, L.footH + L.bodyH * 0.17, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fax_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Interior Scanner Bed, Optical Scan Bar & Platen Glass
  const bedFloorY = L.footH + L.bodyH - 0.028 * S;
  const scanBar = markNamedPart(makeMesh('fax_scan_bar', makeRoundedBox(L.bodyW * 0.72, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRubber));
  scanBar.position.set(0, bedFloorY + 0.007 * S, -0.02 * S);
  const scanLamp = makeMesh('fax_scan_lamp', makeRoundedBox(L.bodyW * 0.66, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5), matLed, false);
  scanLamp.position.set(0, bedFloorY + 0.015 * S, -0.02 * S);
  const platenGlass = markNamedPart(makeMesh('fax_scanner_glass', makeRoundedBox(L.bodyW * 0.76, 0.005 * S, L.bodyD * 0.56, 0.002 * S, 1, 2.6), matGlass, false));
  platenGlass.position.set(0, L.footH + L.bodyH - 0.006 * S, -0.025 * S);
  animGroup.add(scanBar, scanLamp, platenGlass);

  // 3. Front Slanted Control Console, 512px LCD & Chunky Tactile Keypad
  const consoleGroup = markNamedPart(makeGroup('fax_control_console'));
  consoleGroup.position.set(0, L.footH + L.bodyH * 0.90, L.bodyD * 0.5 - L.consoleD * 0.42);
  consoleGroup.rotation.x = 0.28;
  animGroup.add(consoleGroup);

  const consoleDeck = makeMesh('fax_console_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.010 * S, 2, smooth)), matBody);
  consoleGroup.add(consoleDeck);

  const lcdBezelW = L.consoleW * 0.40;
  const lcdBezelD = L.consoleD * 0.62;
  const lcdBezel = markNamedPart(makeMesh('fax_lcd_bezel', makeRoundedBox(lcdBezelW, 0.012 * S, lcdBezelD, 0.004 * S, 1, 2.5), matRubber));
  lcdBezel.position.set(-L.consoleW * 0.24, L.consoleH * 0.5 + 0.003 * S, -0.004 * S);
  consoleGroup.add(lcdBezel);

  mountSurfaceDecal('fax_lcd_screen', lcdBezel, matLcdDecal, [lcdBezelW * 0.88, lcdBezelD * 0.78], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: consoleGroup
  });

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.019 * S, 0.010 * S, 0.015 * S, 0.003 * S, 1, 2.4));
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const keyMesh = makeMesh(`fax_key_${row * 3 + col}`, keyGeo, matTrim);
      keyMesh.position.set(
        L.consoleW * 0.06 + (col - 1) * 0.026 * S,
        L.consoleH * 0.5 + 0.004 * S,
        (row - 1.5) * 0.021 * S
      );
      consoleGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const btnStart = markNamedPart(makeMesh('fax_btn_start', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.013 * S, 0.028 * S, 0.005 * S, 1, 2.4)), matStart));
  btnStart.position.set(L.consoleW * 0.34, L.consoleH * 0.5 + 0.005 * S, 0.018 * S);
  const btnStop = markNamedPart(makeMesh('fax_btn_stop', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.013 * S, 0.022 * S, 0.005 * S, 1, 2.4)), matStop));
  btnStop.position.set(L.consoleW * 0.34, L.consoleH * 0.5 + 0.005 * S, -0.018 * S);
  consoleGroup.add(btnStart, btnStop);

  const ledDomeGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ledDot = makeMesh(`fax_status_led_${i + 1}`, ledDomeGeo, i === 0 ? matLed : matTrim, false);
    ledDot.position.set(-L.consoleW * 0.34 + i * 0.024 * S, L.consoleH * 0.5 + 0.004 * S, L.consoleD * 0.38);
    consoleGroup.add(ledDot);
  }
  ledDomeGeo.dispose();

  // Front Brand Badge & Paper Output Lip
  mountSurfaceDecal('fax_front_badge', baseMesh, matBadgeDecal, [0.11 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [-L.bodyW * 0.26, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const outputLip = makeMesh('fax_output_lip', makeRoundedBox(L.trayW * 0.88, 0.012 * S, 0.042 * S, 0.004 * S, 1, 2.4), matRubber);
  outputLip.position.set(0, L.footH + L.bodyH * 0.56, L.bodyD * 0.5 + 0.012 * S);
  const outSheetGeo = makeSubdividedSheet(L.trayW * 0.72, 0.095 * S, 0.003 * S, {
    segX: 4, segY: 6, curveZ: 0.022 * S, centered: false
  });
  const outSheet = markNamedPart(makeMesh('fax_output_sheet', outSheetGeo, matPaper));
  outSheet.position.set(0, L.footH + L.bodyH * 0.57, L.bodyD * 0.5 - 0.005 * S);
  outSheet.rotation.x = Math.PI * 0.44;
  animGroup.add(outputLip, outSheet);
  outSheetGeo.dispose();

  // 4. Prismatic Slide Lower Paper Cassette Tray
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_paper_pivot', animGroup, [0, L.trayY, L.bodyD * 0.5 - 0.014 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_paper_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBox = markNamedPart(makeMesh('fax_paper_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.76, 0.005 * S, { upAxis: '+y' }), matTrim));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  const trayFront = makeMesh('fax_paper_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.016 * S, L.trayH + 0.008 * S, 0.020 * S, 0.006 * S, 2, smooth)), matBody);
  trayFront.position.set(0, 0, 0.008 * S);
  const trayHandle = makeMesh('fax_paper_tray_handle', makeRoundedBox(0.092 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matRubber);
  trayHandle.position.set(0, 0.002 * S, 0.020 * S);
  const trayPaperReam = makeMesh('fax_tray_paper_ream', makeRoundedBox(L.trayW - 0.042 * S, L.trayH * 0.55, L.trayD - 0.046 * S, 0.003 * S, 1, 2.6), matPaper);
  trayPaperReam.position.set(0, -0.002 * S, -L.trayD * 0.5);
  drawerOff.add(trayBox, trayFront, trayHandle, trayPaperReam);

  // 5. Hinged Top Scanner / ADF Cover (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidMesh = markNamedPart(makeMesh('fax_scanner_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.011 * S, 2, smooth)), matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);

  const adfBay = makeMesh('fax_adf_chute', makeRecessedPanel(L.lidW * 0.78, 0.016 * S, L.lidD * 0.44, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matTrim);
  adfBay.position.set(0, L.lidH + 0.004 * S, L.lidD * 0.42);
  lidOffset.add(adfBay);

  const adfFlap = markNamedPart(makeMesh('fax_adf_paper_flap', makeRoundedBox(L.lidW * 0.66, 0.095 * S, 0.010 * S, 0.004 * S, 1, 2.4), matTrim));
  adfFlap.position.set(0, L.lidH + 0.042 * S, L.lidD * 0.16);
  adfFlap.rotation.x = -0.36;
  lidOffset.add(adfFlap);

  const adfSheet = makeMesh('fax_adf_doc_sheet', makeRoundedBox(L.lidW * 0.56, 0.115 * S, 0.004 * S, 0.002 * S, 1, 2.6), matPaper);
  adfSheet.position.set(0, L.lidH + 0.048 * S, L.lidD * 0.19);
  adfSheet.rotation.x = -0.36;
  lidOffset.add(adfSheet);

  const guideGeo = makeRoundedBox(0.012 * S, 0.022 * S, 0.036 * S, 0.003 * S, 1, 2.5);
  const hingeGeo = makeLatheProfile([[0, -0.018 * S], [0.010 * S, -0.018 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const guide = makeMesh(`fax_adf_guide_${tag}`, guideGeo, matMetal);
    guide.position.set(sgn * L.lidW * 0.30, L.lidH + 0.014 * S, L.lidD * 0.36);
    lidOffset.add(guide);

    const hinge = makeMesh(`fax_lid_hinge_${tag}`, hingeGeo, matMetal);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sgn * L.lidW * 0.34, 0.004 * S, 0.006 * S);
    lidOffset.add(hinge);
  }
  guideGeo.dispose();
  hingeGeo.dispose();

  // 6. Optional Left-Side Telephone Handset & Coiled Cord (Hero Asymmetry)
  if (hasHandset) {
    const cradleX = L.bodyW * 0.5 + L.cradleW * 0.38;
    const cradleBase = markNamedPart(makeMesh('fax_handset_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.bodyH * 0.78, L.bodyD * 0.80, 0.012 * S, 2, smooth)), matTrim));
    cradleBase.position.set(cradleX, L.footH + L.bodyH * 0.39, -0.01 * S);
    animGroup.add(cradleBase);

    const hookSwitch = makeMesh('fax_hook_switch', makeRoundedBox(0.024 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5), matRubber);
    hookSwitch.position.set(cradleX, L.footH + L.bodyH * 0.80, -0.01 * S);
    animGroup.add(hookSwitch);

    const forkGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (const [tag, fz] of [['f', 0.088 * S], ['b', -0.108 * S]]) {
      const fork = makeMesh(`fax_cradle_fork_${tag}`, forkGeo, matBody);
      fork.position.set(cradleX, L.footH + L.bodyH * 0.82, fz);
      animGroup.add(fork);
    }
    forkGeo.dispose();

    const handsetY = L.footH + L.bodyH * 0.90;
    const handlePts = [
      [cradleX, handsetY, -0.115 * S],
      [cradleX, handsetY + 0.026 * S, -0.04 * S],
      [cradleX, handsetY + 0.026 * S, 0.02 * S],
      [cradleX, handsetY, 0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.020 * S, 0.017 * S, 0.017 * S, 0.020 * S], 14, 10, {
      profile: 'rect', squareness: 0.55, capEnds: true
    });
    const handsetHandle = markNamedPart(makeMesh('fax_handset_handle', handleGeo, matBody));
    animGroup.add(handsetHandle);
    handleGeo.dispose();

    const cupGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.016 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 12);
    for (const [tag, cz] of [['ear', -0.118 * S], ['mouth', 0.098 * S]]) {
      const cup = makeMesh(`fax_handset_${tag}`, cupGeo, matBody);
      cup.position.set(cradleX, handsetY - 0.026 * S, cz);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const cordPts = [];
    const coils = 7;
    const steps = 28;
    const rCoil = 0.008 * S;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * coils * Math.PI * 2;
      const yBase = handsetY - 0.022 * S - t * (L.bodyH * 0.56);
      const zBase = 0.11 * S + Math.sin(t * Math.PI) * 0.024 * S - t * 0.05 * S;
      const xBase = cradleX + (1 - t) * 0.004 * S - t * 0.026 * S;
      cordPts.push([xBase + Math.cos(ang) * rCoil, yBase, zBase + Math.sin(ang) * rCoil]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 32, 6, { capEnds: true });
    const handsetCord = makeMesh('fax_handset_cord', cordGeo, matRubber);
    animGroup.add(handsetCord);
    cordGeo.dispose();
  }

  // 7. Back-3/4 & Right-Flank Industrial Detail (Rear I/O Bay, Ports, Vents)
  const rearBay = markNamedPart(makeMesh('fax_rear_io_bay', makeRecessedPanel(L.bodyW * 0.42, L.bodyH * 0.48, 0.020 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matRubber));
  rearBay.position.set(-L.bodyW * 0.18, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(rearBay);

  const acPort = makeMesh('fax_rear_ac_port', makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.5), matMetal);
  acPort.position.set(-L.bodyW * 0.28, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.002 * S);
  const rjPort1 = makeMesh('fax_rear_rj11_line', makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.002 * S, 1, 2.5), matMetal);
  rjPort1.position.set(-L.bodyW * 0.14, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.002 * S);
  const rjPort2 = makeMesh('fax_rear_rj11_ext', makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.002 * S, 1, 2.5), matMetal);
  rjPort2.position.set(-L.bodyW * 0.08, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.002 * S);
  const powerSwitch = makeMesh('fax_rear_power_switch', makeRoundedBox(0.022 * S, 0.030 * S, 0.016 * S, 0.004 * S, 1, 2.4), matStop);
  powerSwitch.position.set(L.bodyW * 0.26, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(acPort, rjPort1, rjPort2, powerSwitch);

  const rearVentGeo = makeRoundedBox(L.bodyW * 0.24, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const rv = makeMesh(`fax_rear_vent_${i + 1}`, rearVentGeo, matTrim);
    rv.position.set(L.bodyW * 0.10, L.footH + L.bodyH * 0.28 + i * 0.018 * S, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(rv);
  }
  rearVentGeo.dispose();

  const sideVentGeo = makeRoundedBox(0.010 * S, 0.008 * S, L.bodyD * 0.34, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const sv = makeMesh(`fax_side_vent_${i + 1}`, sideVentGeo, matTrim);
    sv.position.set(-L.bodyW * 0.5 - 0.002 * S, L.footH + L.bodyH * 0.34 + i * 0.020 * S, -0.02 * S);
    animGroup.add(sv);
  }
  sideVentGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH - 0.004 * S, -0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + L.cradleW * 0.38, L.footH + L.bodyH * 0.85, -0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_fax_main',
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