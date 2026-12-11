// Asset: flatbed_document_scanner | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'flatbed_document_scanner',
  name: 'Flatbed Document Scanner',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['openable_lid', 'document_scanner', 'prismatic_scan_bar', 'customizable_colorway'],
  sceneTags: ['scanner', 'flatbed', 'office', 'tech', 'document', 'peripheral', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Glass flatbed platen surface for placing documents, books, or photo pickups',
    top_stack: 'Top surface of the scanner lid or feeder hood for stacking folders or small office props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'obsidian_pro', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.52,
      step: 0.04
    },
    hasAutoFeeder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Silver ADF Scanner',
      values: { colorway: 'studio_silver', accentColor: '', bodyWidth: 0.42, hasAutoFeeder: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slim Flatbed',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyWidth: 0.36, hasAutoFeeder: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide-Format Pro ADF Open',
      values: { colorway: 'studio_silver', accentColor: '', bodyWidth: 0.52, hasAutoFeeder: true, openAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Scan Mode',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyWidth: 0.44, hasAutoFeeder: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Beige Slim Flatbed',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', bodyWidth: 0.48, hasAutoFeeder: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_laser_printer',
    'paper_shredder_bin',
    'ergonomic_monitor_stand',
    'desktop_document_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'obsidian_pro', 'retro_beige'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.52, 0.42);
  const hasAutoFeeder = options.hasAutoFeeder !== undefined ? Boolean(options.hasAutoFeeder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasAutoFeeder, openAmount, nightMode, scale: scaleVal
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
    studio_silver: { body: '#D8DEE6', trim: '#3D4450', metal: '#B8C4D0', rubber: '#262B33', foam: '#F4F6F9', paper: '#FFFDF7', glow: '#00E5FF', led: '#3FB950' },
    obsidian_pro:  { body: '#2E343E', trim: '#1B1F26', metal: '#9AA6B4', rubber: '#14171C', foam: '#E4E9EF', paper: '#FFFDF7', glow: '#00E5FF', led: '#3FB950' },
    retro_beige:   { body: '#DDD3BE', trim: '#6B6254', metal: '#A8B2BC', rubber: '#3A3630', foam: '#F5EFE2', paper: '#FFFBF0', glow: '#FF9E2C', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const bodyW = bodyWidth * S;
  const bodyD = 0.52 * S;
  const footH = 0.014 * S;
  const skirtH = 0.018 * S;
  const baseH = 0.072 * S;
  const bezelW = 0.042 * S;
  const bayDepth = baseH * 0.68;
  const deckY = footH + skirtH + baseH;
  const bayFloorY = deckY - bayDepth;
  const glassW = bodyW - bezelW * 2 - 0.008 * S;
  const glassD = bodyD - bezelW * 2 - 0.036 * S;
  const glassThick = 0.006 * S;
  const glassCenterZ = -0.014 * S;
  const glassTopY = deckY - 0.006 * S;
  const scanTravel = glassD - 0.068 * S;
  const scanRestZ = nightMode ? 0.04 * S : -0.04 * S;
  const hingeY = deckY + 0.002 * S;
  const hingeZ = -bodyD * 0.5 + 0.022 * S;
  const lidThick = 0.026 * S;
  const adfH = 0.056 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyD, footH, skirtH, baseH, bezelW, bayDepth,
    deckY, bayFloorY, glassW, glassD, glassThick, glassCenterZ, glassTopY,
    scanTravel, scanRestZ, hingeY, hingeZ, lidThick, adfH, hasAutoFeeder
  });

  const matBody = makeMat('mat_scanner_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_scanner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06
  });
  const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_scanner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_scanner_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
  });
  const matPaper = makeMat('mat_scanner_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.80, metalness: 0.0
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matScanGlow = makeMat('mat_scanner_beam', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_scanner_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.05,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.35 : 0.45,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.45,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.35
  });

  const matOledDecal = makeCanvasDecal('mat_scanner_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B425B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('READY  600 DPI', 18, 42, w - 36);
    ctx2d.fillStyle = '#8FB8D8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('A4 COLOR · PDF', 18, 76, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(18, 92, w - 90, 12);
    ctx2d.fillStyle = '#1E3144';
    ctx2d.fillRect(w - 68, 92, 50, 12);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.05,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matDocDecal = makeCanvasDecal('mat_scanner_doc_page', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(24, 24, w - 48, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('QUARTERLY TECHNICAL BRIEF', 34, 43, w - 68);
    ctx2d.fillStyle = '#4A5568';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(24, 72 + i * 18, (i === 5 ? 0.55 : 0.85) * (w - 48), 7);
    }
    ctx2d.fillStyle = '#E6ECF5';
    ctx2d.fillRect(24, 192, w - 48, 96);
    const barColors = ['#2F6FD6', '#00A8C6', '#3FB950', '#FF9E2C'];
    const barHeights = [46, 68, 54, 76];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(42 + i * 50, 276 - barHeights[i], 30, barHeights[i]);
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w - 110, h - 54, 82, 28);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('VERIFIED', w - 102, h - 35, 68);
  }, { width: 256, height: 360, transparent: false, roughness: 0.82, metalness: 0.0 });

  const matBadgeDecal = makeCanvasDecal('mat_scanner_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('OPTISCAN PRO', 24, 41, w - 48);
  }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.40 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
    if (matByName.mat_scanner_trim) matByName.mat_scanner_trim.color.set(p.trim);
    if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
    if (matByName.mat_scanner_rubber) matByName.mat_scanner_rubber.color.set(p.rubber);
    if (matByName.mat_scanner_foam) matByName.mat_scanner_foam.color.set(p.foam);
    if (matByName.mat_scanner_paper) matByName.mat_scanner_paper.color.set(p.paper);
    if (matByName.mat_scanner_beam) {
      matByName.mat_scanner_beam.color.set(gHex);
      setDayEmissive(matByName.mat_scanner_beam, gHex, 0.38);
      setNightEmissive(matByName.mat_scanner_beam, gHex, 1.55);
    }
    if (matByName.mat_scanner_led) {
      setDayEmissive(matByName.mat_scanner_led, p.led, 0.45);
      setNightEmissive(matByName.mat_scanner_led, p.led, 1.35);
    }
    if (matByName.mat_scanner_oled) {
      setDayEmissive(matByName.mat_scanner_oled, gHex, 0.35);
      setNightEmissive(matByName.mat_scanner_oled, gHex, 0.95);
    }
  });

  // 1. Rubber isolation feet & lower skirt plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, L.footH * 0.5], [0.020 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`scanner_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtMesh = markNamedPart(makeMesh(
    'scanner_lower_skirt',
    makeRoundedBox(L.bodyW * 0.95, L.skirtH + 0.008 * S, L.bodyD * 0.95, 0.009 * S, { segments: 2, smoothness: L.smooth, taper: 1.04 }),
    matTrim
  ));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);

  // 2. Main hollowed flatbed chassis
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, L.bezelW, L.bayDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('scanner_chassis_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.skirtH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const cavityLiner = makeMesh(
    'scanner_cavity_floor',
    makeRoundedBox(L.glassW - 0.008 * S, 0.006 * S, L.glassD - 0.008 * S, 0.002 * S, 1, 2.6),
    matRubber
  );
  cavityLiner.position.set(0, L.bayFloorY + 0.004 * S, L.glassCenterZ);
  animGroup.add(cavityLiner);

  // Twin steel optical guide rails
  const railZ0 = L.glassCenterZ - L.glassD * 0.46;
  const railZ1 = L.glassCenterZ + L.glassD * 0.46;
  const railY = L.bayFloorY + 0.014 * S;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `scanner_guide_rail_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.glassW * 0.34), railY, railZ0],
      [sgn * (L.glassW * 0.34), railY, railZ1],
      0.0045 * S,
      matMetal,
      { parent: animGroup, embed: 0.006 * S, radialSeg: 8 }
    );
  }

  // 3. Articulated CIS/CCD optical scan bar (prismatic_slide along Z)
  const scanBarPivot = markNamedPart(mountPivotAtLocal('scan_bar_pivot', animGroup, [0, railY + 0.008 * S, L.glassCenterZ], {
    role: 'scan_carriage_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.scanTravel * 0.5, L.scanTravel * 0.5] },
    defaultOpenRatio: 0.35
  }));
  const scanBarOff = makeOffsetGroup(scanBarPivot, 'scan_bar_offset', { rot: [0, 0, 0], pos: [0, 0, L.scanRestZ] });

  const carriageMesh = markNamedPart(makeMesh(
    'scanner_optical_carriage',
    bakeConvexEdgeHighlight(makeRoundedBox(L.glassW - 0.014 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.6)),
    matTrim
  ));
  const beamStrip = makeMesh(
    'scanner_cis_light_bar',
    makeRoundedBox(L.glassW - 0.028 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.4),
    matScanGlow,
    false
  );
  beamStrip.position.set(0, 0.009 * S, 0);
  scanBarOff.add(carriageMesh, beamStrip);

  const bushingGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.036 * S, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const bush = makeMesh(`scanner_rail_bushing_${sgn > 0 ? 'l' : 'r'}`, bushingGeo, matMetal);
    bush.position.set(sgn * (L.glassW * 0.34), -0.006 * S, 0);
    scanBarOff.add(bush);
  }
  bushingGeo.dispose();

  // 4. Flatbed glass platen & resting document sheet
  const glassMesh = markNamedPart(makeMesh(
    'scanner_glass_platen',
    makeRoundedBox(L.glassW, L.glassThick, L.glassD, 0.002 * S, 1, 2.8),
    matGlass,
    false
  ));
  glassMesh.position.set(0, L.glassTopY - L.glassThick * 0.5, L.glassCenterZ);
  animGroup.add(glassMesh);

  const platenRimTrim = makeMesh(
    'scanner_platen_frame_trim',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.glassW + 0.022 * S, 0.008 * S, L.glassD + 0.022 * S, 0.012 * S, 0.007 * S, 0.002 * S, { upAxis: '+y', omitBack: true })),
    matMetal
  );
  platenRimTrim.position.set(0, L.deckY + 0.002 * S, L.glassCenterZ);
  animGroup.add(platenRimTrim);

  const docW = L.glassW * 0.72;
  const docD = L.glassD * 0.78;
  const docSheet = markNamedPart(makeMesh(
    'scanner_document_sheet',
    makeRoundedBox(docW, 0.0025 * S, docD, 0.0008 * S, 1, 2.8),
    matPaper
  ));
  docSheet.position.set(-L.glassW * 0.06, L.glassTopY + 0.0022 * S, L.glassCenterZ - L.glassD * 0.04);
  docSheet.rotation.y = 0.035;
  animGroup.add(docSheet);
  mountSurfaceDecal('scanner_doc_print', docSheet, matDocDecal, [docW * 0.94, docD * 0.94], {
    face: '+y', surfaceOffset: 0.0012 * S, parent: animGroup
  });

  // 5. Front control console (+Z hero face)
  const consoleW = L.bodyW * 0.76;
  const consoleH = 0.026 * S;
  const consoleD = 0.044 * S;
  const consoleMesh = markNamedPart(makeMesh(
    'scanner_front_console',
    bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.007 * S, 2, L.smooth)),
    matTrim
  ));
  consoleMesh.position.set(0, L.deckY - 0.012 * S, L.bodyD * 0.5 - 0.012 * S);
  consoleMesh.rotation.x = 0.36;
  animGroup.add(consoleMesh);

  const oledBezel = makeMesh(
    'scanner_oled_bezel',
    makeRoundedBox(0.088 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.6),
    matRubber
  );
  oledBezel.position.set(-consoleW * 0.24, L.deckY - 0.002 * S, L.bodyD * 0.5 - 0.010 * S);
  oledBezel.rotation.x = 0.36;
  animGroup.add(oledBezel);
  mountSurfaceDecal('scanner_oled_screen', oledBezel, matOledDecal, [0.078 * S, 0.020 * S], {
    face: '+y', surfaceOffset: 0.0022 * S, parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  for (const [bIdx, bxOff] of [0.01, 0.045, 0.08, 0.115].entries()) {
    const isPrimary = bIdx === 0;
    const btn = makeMesh(`scanner_btn_${bIdx + 1}`, btnGeo, isPrimary ? matScanGlow : matMetal, !isPrimary);
    btn.position.set(bxOff * S, L.deckY + 0.001 * S, L.bodyD * 0.5 - 0.008 * S);
    btn.rotation.x = 0.36;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const powerLed = makeMesh('scanner_power_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matPowerLed, false);
  powerLed.position.set(-consoleW * 0.44, L.deckY - 0.001 * S, L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(powerLed);

  // 6. Rear I/O panel, ports, cooling louvers & hinge knuckles (-Z back 3/4 detail)
  const rearBayW = L.bodyW * 0.42;
  const rearBayH = L.baseH * 0.56;
  const rearIoBay = markNamedPart(makeMesh(
    'scanner_rear_io_bay',
    makeRecessedPanel(rearBayW, rearBayH, 0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearIoBay.position.set(-L.bodyW * 0.16, L.footH + L.skirtH + L.baseH * 0.46, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearIoBay);

  const usbPort = makeMesh('scanner_usb_port', makeRoundedBox(0.018 * S, 0.016 * S, 0.012 * S, 0.002 * S, 1, 2.6), matMetal);
  usbPort.position.set(-L.bodyW * 0.24, L.footH + L.skirtH + L.baseH * 0.46, -L.bodyD * 0.5 - 0.006 * S);
  const dcJack = makeMesh('scanner_dc_power_jack', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 10), matMetal);
  dcJack.rotation.x = Math.PI / 2;
  dcJack.position.set(-L.bodyW * 0.12, L.footH + L.skirtH + L.baseH * 0.46, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(usbPort, dcJack);

  const louverGeo = makeRoundedBox(0.095 * S, 0.0045 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`scanner_rear_louver_${i + 1}`, louverGeo, matRubber);
    louver.position.set(L.bodyW * 0.22, L.footH + L.skirtH + 0.022 * S + i * 0.010 * S, -L.bodyD * 0.5 - 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const kn = makeMesh(`scanner_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.position.set(sgn * (L.bodyW * 0.34), L.hingeY - 0.004 * S, L.hingeZ - 0.006 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 7. Hinged scanner lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidDepth = L.bodyD - 0.024 * S;
  const lidCenterZ = lidDepth * 0.5;
  const lidMesh = markNamedPart(makeMesh(
    'scanner_lid_shell',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.99, L.lidThick, lidDepth, 0.009 * S, { segments: 2, smoothness: L.smooth, taper: 0.97 })),
    matBody
  ));
  lidMesh.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);

  const foamPad = markNamedPart(makeMesh(
    'scanner_lid_foam_pad',
    makeRoundedBox(L.glassW * 0.94, 0.006 * S, L.glassD * 0.94, 0.002 * S, 1, 2.6),
    matFoam
  ));
  foamPad.position.set(0, -0.0015 * S, lidCenterZ - 0.010 * S);
  lidOffset.add(foamPad);

  const liftLip = makeMesh(
    'scanner_lid_lift_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.34, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.5)),
    matMetal
  );
  liftLip.position.set(0, L.lidThick * 0.42, lidDepth + 0.005 * S);
  lidOffset.add(liftLip);

  let topStackY = L.lidThick;

  if (L.hasAutoFeeder) {
    // Auto Document Feeder (ADF) hood + flip-up paper input tray + output catch
    const adfW = L.bodyW * 0.78;
    const adfD = lidDepth * 0.48;
    const adfPts = [
      [-adfD * 0.5, 0],
      [adfD * 0.5, 0],
      [adfD * 0.36, L.adfH],
      [-adfD * 0.34, L.adfH]
    ];
    const adfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(adfPts, adfW, 0.008 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const adfHood = markNamedPart(makeMesh('scanner_adf_hood', adfGeo, matBody));
    adfHood.position.set(0, L.lidThick - 0.004 * S, lidCenterZ - lidDepth * 0.14);
    lidOffset.add(adfHood);
    adfGeo.dispose();

    const feedSlot = makeMesh(
      'scanner_adf_feed_slot',
      makeRecessedPanel(adfW * 0.80, 0.018 * S, 0.022 * S, 0.006 * S, 0.014 * S, 0.003 * S, { upAxis: '+z' }),
      matTrim
    );
    feedSlot.position.set(0, L.lidThick + L.adfH * 0.42, lidCenterZ + adfD * 0.30);
    lidOffset.add(feedSlot);

    const inputTray = markNamedPart(makeMesh(
      'scanner_adf_input_tray',
      bakeConvexEdgeHighlight(makeRoundedBox(adfW * 0.78, 0.008 * S, 0.15 * S, 0.003 * S, 1, 2.6)),
      matTrim
    ));
    inputTray.position.set(0, L.lidThick + L.adfH + 0.026 * S, lidCenterZ - adfD * 0.44);
    inputTray.rotation.x = 0.42;
    lidOffset.add(inputTray);

    const guideGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.068 * S, 0.003 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
      const guide = makeMesh(`scanner_adf_guide_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matMetal);
      guide.position.set(sgn * (adfW * 0.30), L.lidThick + L.adfH + 0.032 * S, lidCenterZ - adfD * 0.42);
      guide.rotation.x = 0.42;
      lidOffset.add(guide);
    }
    guideGeo.dispose();

    const outputCatch = makeMesh(
      'scanner_adf_output_catch',
      makeRoundedBox(adfW * 0.76, 0.006 * S, 0.095 * S, 0.003 * S, 1, 2.6),
      matTrim
    );
    outputCatch.position.set(0, L.lidThick + 0.005 * S, lidCenterZ + lidDepth * 0.24);
    lidOffset.add(outputCatch);

    mountSurfaceDecal('scanner_adf_badge', adfHood, matBadgeDecal, [0.11 * S, 0.026 * S], {
      face: '+y', surfaceOffset: 0.0035 * S, parent: lidOffset
    });
    topStackY = L.lidThick + L.adfH;
  } else {
    // Sleek minimalist top accent strip & badge
    const accentStrip = makeMesh(
      'scanner_lid_accent_strip',
      bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.005 * S, 0.028 * S, 0.002 * S, 1, 2.6)),
      matMetal
    );
    accentStrip.position.set(0, L.lidThick + 0.0015 * S, lidCenterZ + lidDepth * 0.22);
    lidOffset.add(accentStrip);

    mountSurfaceDecal('scanner_lid_badge', lidMesh, matBadgeDecal, [0.12 * S, 0.028 * S], {
      face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0035 * S, parent: lidOffset
    });
  }

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.glassTopY + 0.005 * S, L.glassCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topStackY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_scanner_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_scanner_lid',
    type: 'box',
    parentNode: lidOffset,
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