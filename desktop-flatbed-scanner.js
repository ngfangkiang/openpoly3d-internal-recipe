// Asset: desktop_flatbed_scanner | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Desktop flatbed document scanner with hinged lid, optional ADF feeder, recessed optical bay, and sliding scan carriage.

export const meta = {
  id: 'desktop_flatbed_scanner',
  name: 'Desktop Flatbed Scanner',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_tabletop', 'openable_lid', 'scanning_mechanism', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'scanner', 'office', 'flatbed', 'document', 'prop', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Flatbed glass platen surface for placing documents, photos, or small props to scan',
    top_stack: 'Top center of the closed scanner lid for stacking papers, folders, or small office items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_beige',
      options: ['retro_beige', 'studio_silver', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasAutoFeeder: {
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Beige ADF Scanner',
      values: { colorway: 'retro_beige', accentColor: '', scannerWidth: 0.48, hasAutoFeeder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Flatbed',
      values: { colorway: 'studio_silver', accentColor: '', scannerWidth: 0.38, hasAutoFeeder: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Obsidian Pro Open',
      values: { colorway: 'obsidian_pro', accentColor: '', scannerWidth: 0.62, hasAutoFeeder: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Scan',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', scannerWidth: 0.50, hasAutoFeeder: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flatbed Amber Preview',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', scannerWidth: 0.54, hasAutoFeeder: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'retro_crt_monitor',
    'desktop_laser_printer',
    'mechanical_office_keyboard',
    'desk_document_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_beige', 'studio_silver', 'obsidian_pro'], 'retro_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scannerWidth = clamp(options.scannerWidth, 0.38, 0.62, 0.48);
  const hasAutoFeeder = options.hasAutoFeeder !== undefined ? Boolean(options.hasAutoFeeder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, scannerWidth, hasAutoFeeder, openAmount, nightMode, scale: scaleVal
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
    retro_beige:   { body: '#DFD7C4', trim: '#6D675D', metal: '#B8C4D0', btn: '#3B8C5A', scan: '#00E5FF', glass: '#9AD8FA' },
    studio_silver: { body: '#CDD5DE', trim: '#49525E', metal: '#D0DBE6', btn: '#2F6FD6', scan: '#00E5FF', glass: '#A2DCF8' },
    obsidian_pro:  { body: '#363C46', trim: '#23272F', metal: '#98A4B3', btn: '#FF9E2C', scan: '#00E5FF', glass: '#84C6EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_beige;
  const scanHex = resolveHex(accentColor, pal.scan);

  const S = scaleVal;
  const baseW = scannerWidth * S;
  const baseD = Math.max(0.34, scannerWidth * 0.78) * S;
  const footH = 0.016 * S;
  const rFoot = 0.022 * S;
  const baseH = 0.092 * S;
  const wallBorder = 0.036 * S;
  const recessDepth = 0.044 * S;
  const cavityFloorY = footH + baseH - recessDepth;
  const glassY = footH + baseH - 0.009 * S;
  const innerW = baseW - wallBorder * 2;
  const innerD = baseD - wallBorder * 2;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5 + 0.014 * S;
  const lidW = baseW - 0.010 * S;
  const lidD = baseD - 0.014 * S;
  const lidThick = 0.030 * S;
  const adfW = lidW * 0.74;
  const adfH = 0.054 * S;
  const adfD = lidD * 0.44;
  const scanBarTravel = Math.max(0.06 * S, innerD * 0.36);
  const consoleW = Math.min(baseW * 0.76, 0.36 * S);
  const consoleH = 0.044 * S;
  const consoleD = 0.040 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, rFoot, baseH, wallBorder, recessDepth,
    cavityFloorY, glassY, innerW, innerD, lidHingeY, lidHingeZ,
    lidW, lidD, lidThick, adfW, adfH, adfD, scanBarTravel,
    consoleW, consoleH, consoleD,
    smooth: Math.min(2.65, Math.max(2.2, roleProfile.smoothness || 2.45))
  });

  const matBody = makeMat('mat_scanner_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_scanner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_scanner_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matButton = makeMat('mat_scanner_button', 'secondary_trim', {
    color: pal.btn, roughness: 0.36, metalness: 0.06
  });
  const matPaper = makeMat('mat_scanner_paper', 'cloth_accent', {
    color: '#F5F0E6', roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matScanGlow = makeMat('mat_scanner_glow', 'emissive_core', {
    color: scanHex, roughness: 0.14, metalness: 0.12,
    emissive: scanHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: scanHex, dayEmissiveIntensity: 0.38,
    nightEmissive: scanHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_beige;
    const sHex = rHex(applied.accentColor, p.scan);
    if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
    if (matByName.mat_scanner_trim) matByName.mat_scanner_trim.color.set(p.trim);
    if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
    if (matByName.mat_scanner_button) matByName.mat_scanner_button.color.set(p.btn);
    if (matByName.mat_scanner_glass) matByName.mat_scanner_glass.color.set(p.glass);
    if (matByName.mat_scanner_glow) {
      matByName.mat_scanner_glow.color.set(sHex);
      setDayEmissive(matByName.mat_scanner_glow, sHex, 0.38);
      setNightEmissive(matByName.mat_scanner_glow, sHex, 1.55);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('scanner_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.016 * S, 0.022 * S, L.baseD - 0.016 * S, 0.008 * S, 2, L.smooth));
  const skirtMesh = makeMesh('scanner_lower_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.footH + 0.012 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footProfile = [
    [0, 0],
    [L.rFoot * 0.85, 0],
    [L.rFoot, L.footH * 0.28],
    [L.rFoot * 0.94, L.footH],
    [0, L.footH]
  ];
  const footGeo = makeLatheProfile(footProfile, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scanner_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const railOffsetX = L.innerW * 0.36;
  const railY = L.cavityFloorY + 0.010 * S;
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `scanner_guide_rail_${tag}`,
      [sx * railOffsetX, railY, -L.innerD * 0.5 + 0.006 * S],
      [sx * railOffsetX, railY, L.innerD * 0.5 - 0.006 * S],
      0.0045 * S,
      matMetal,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const scanBarPivot = markNamedPart(mountPivotAtLocal('scan_bar_pivot', animGroup, [0, L.cavityFloorY + 0.014 * S, 0], {
    role: 'scan_carriage',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.scanBarTravel, L.scanBarTravel] },
    defaultOpenRatio: openAmount
  }));
  const scanSlideZ = (openAmount - 0.5) * 2 * L.scanBarTravel * 0.65;
  const scanBarOffset = makeOffsetGroup(scanBarPivot, 'scan_bar_offset', { rot: [0, 0, 0], pos: [0, 0, scanSlideZ] });

  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.016 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.5));
  const carriageMesh = markNamedPart(makeMesh('scan_carriage_body', carriageGeo, matRubber));
  scanBarOffset.add(carriageMesh);
  carriageGeo.dispose();

  const lampGeo = makeRoundedBox(L.innerW - 0.036 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const lampMesh = markNamedPart(makeMesh('scan_carriage_lamp', lampGeo, matScanGlow, false));
  lampMesh.position.set(0, 0.010 * S, 0);
  scanBarOffset.add(lampMesh);
  lampGeo.dispose();

  const bushingGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.5);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const bush = makeMesh(`scan_carriage_bushing_${tag}`, bushingGeo, matMetal);
    bush.position.set(sx * railOffsetX, -0.002 * S, 0);
    scanBarOffset.add(bush);
  }
  bushingGeo.dispose();

  const glassGeo = makeRoundedBox(L.innerW - 0.004 * S, 0.006 * S, L.innerD - 0.004 * S, 0.002 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('scanner_platen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.glassY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const docW = L.innerW * 0.68;
  const docD = L.innerD * 0.72;
  const docGeo = makeRoundedBox(docW, 0.003 * S, docD, 0.001 * S, 1, 2.0);
  const docMesh = markNamedPart(makeMesh('scanner_doc_sheet', docGeo, matPaper, false));
  docMesh.position.set(-0.012 * S, L.glassY + 0.0055 * S, 0.006 * S);
  docMesh.rotation.y = 0.035;
  animGroup.add(docMesh);
  docGeo.dispose();

  const matDocDecal = makeCanvasDecal('mat_scanner_doc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B5C8A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2A4365';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TECH SPEC // REV 4', 28, 48, w - 56);
    ctx2d.fillStyle = '#526071';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(28, 70 + i * 20, (w - 64) * (i % 2 === 0 ? 0.92 : 0.72), 8);
    }
    ctx2d.strokeStyle = '#00A3C4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 198, w - 56, 36);
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, transparent: false });
  mountSurfaceDecal('scanner_doc_print', docMesh, matDocDecal, [docW * 0.92, docD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const consolePts = [
    [-L.consoleD * 0.5, -L.consoleH * 0.5],
    [L.consoleD * 0.5, -L.consoleH * 0.5],
    [L.consoleD * 0.34, L.consoleH * 0.42],
    [-L.consoleD * 0.5, L.consoleH * 0.5]
  ];
  const consoleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(consolePts, L.consoleW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const consoleMesh = markNamedPart(makeMesh('scanner_control_deck', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 + L.consoleD * 0.24);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const lcdW = L.consoleW * 0.38;
  const lcdH = L.consoleH * 0.56;
  const lcdFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(lcdW + 0.010 * S, lcdH + 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const lcdFrame = makeMesh('scanner_lcd_screen', lcdFrameGeo, matRubber);
  lcdFrame.position.set(-L.consoleW * 0.24, L.footH + L.baseH * 0.48, L.baseD * 0.5 + L.consoleD * 0.64);
  lcdFrame.rotation.x = -0.18;
  animGroup.add(lcdFrame);
  lcdFrameGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_scanner_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('READY 600DPI', 18, 46, w - 36);
    ctx2d.fillStyle = '#184A57';
    ctx2d.fillRect(18, 68, w - 36, 22);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(22, 72, (w - 44) * 0.68, 14);
  }, {
    width: 256, height: 112, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('scanner_lcd_readout', lcdFrame, matLcdDecal, [lcdW, lcdH], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const btnNames = ['scanner_btn_scan', 'scanner_btn_copy', 'scanner_btn_pdf', 'scanner_btn_power'];
  for (const [bIdx, bName] of btnNames.entries()) {
    const bx = L.consoleW * 0.04 + bIdx * (0.036 * S);
    const btnMat = bIdx === 0 ? matButton : matMetal;
    const btn = makeMesh(bName, btnGeo, btnMat);
    btn.position.set(bx, L.footH + L.baseH * 0.48, L.baseD * 0.5 + L.consoleD * 0.64);
    btn.rotation.x = -0.18;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const powerLed = makeMesh('scanner_power_led', ledGeo, matScanGlow, false);
  powerLed.position.set(L.consoleW * 0.44, L.footH + L.baseH * 0.52, L.baseD * 0.5 + L.consoleD * 0.62);
  animGroup.add(powerLed);
  ledGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, L.baseD * 0.62, 0.004 * S, 1, 2.4));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const sideTrim = makeMesh(`scanner_side_trim_${tag}`, sideTrimGeo, matTrim);
    sideTrim.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(sideTrim);
  }
  sideTrimGeo.dispose();

  const ioBayGeo = makeRecessedPanel(0.14 * S, 0.042 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('scanner_rear_io_bay', ioBayGeo, matRubber));
  ioBay.position.set(-L.baseW * 0.22, L.footH + L.baseH * 0.42, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const portGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (const [pIdx, px] of [[1, -0.040], [2, 0.0], [3, 0.040]]) {
    const port = makeMesh(`scanner_rear_port_${pIdx}`, portGeo, matMetal);
    port.position.set(-L.baseW * 0.22 + px * S, L.footH + L.baseH * 0.42, -L.baseD * 0.5 - 0.007 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const ventGeo = makeRoundedBox(0.11 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`scanner_rear_vent_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(L.baseW * 0.22, L.footH + L.baseH * (0.28 + vi * 0.12), -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.4);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`scanner_hinge_knuckle_${tag}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.010 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('scanner_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5 + 0.003 * S, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const padGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.008 * S, L.innerD - 0.014 * S, 0.003 * S, 1, 2.2);
  const padMesh = makeMesh('scanner_lid_pad', padGeo, matPaper);
  padMesh.position.set(0, 0.002 * S, L.lidD * 0.5);
  lidOffset.add(padMesh);
  padGeo.dispose();

  const liftLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.32, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const liftLip = makeMesh('scanner_lid_handle', liftLipGeo, matTrim);
  liftLip.position.set(0, L.lidThick * 0.52, L.lidD + 0.005 * S);
  lidOffset.add(liftLip);
  liftLipGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_scanner_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(10, 14, 14, h - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SCAN-PRO 9000', 36, 42, w - 48);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35, transparent: false });
  mountSurfaceDecal('scanner_brand_badge', lidMesh, matBadgeDecal, [0.14 * S, 0.032 * S], {
    face: '+y',
    offsetUV: [0, -L.lidD * 0.34],
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  if (hasAutoFeeder) {
    const adfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.adfW, L.adfH, L.adfD, 0.012 * S, 2, L.smooth));
    const adfMesh = markNamedPart(makeMesh('scanner_adf_housing', adfGeo, matBody));
    adfMesh.position.set(0, L.lidThick + L.adfH * 0.46, L.lidD * 0.42);
    lidOffset.add(adfMesh);
    adfGeo.dispose();

    const adfTrimGeo = makeRoundedBox(L.adfW * 0.92, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const adfGlowStrip = makeMesh('scanner_adf_status_strip', adfTrimGeo, matScanGlow, false);
    adfGlowStrip.position.set(0, L.lidThick + L.adfH * 0.58, L.lidD * 0.42 + L.adfD * 0.5 + 0.002 * S);
    lidOffset.add(adfGlowStrip);
    adfTrimGeo.dispose();

    const trayW = L.adfW * 0.78;
    const trayD = L.lidD * 0.34;
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.012 * S, trayD, 0.004 * S, 1, 2.4));
    const inputTray = markNamedPart(makeMesh('scanner_adf_input_tray', trayGeo, matTrim));
    inputTray.position.set(0, L.lidThick + L.adfH * 0.72, L.lidD * 0.20);
    inputTray.rotation.x = 0.22;
    lidOffset.add(inputTray);
    trayGeo.dispose();

    const guideGeo = makeRoundedBox(0.012 * S, 0.022 * S, trayD * 0.78, 0.003 * S, 1, 2.2);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const guide = makeMesh(`scanner_adf_guide_${tag}`, guideGeo, matRubber);
      guide.position.set(sx * (trayW * 0.42), L.lidThick + L.adfH * 0.84, L.lidD * 0.20);
      guide.rotation.x = 0.22;
      lidOffset.add(guide);
    }
    guideGeo.dispose();

    const paperStackGeo = makeRoundedBox(trayW * 0.74, 0.010 * S, trayD * 0.84, 0.002 * S, 1, 2.0);
    const paperStack = makeMesh('scanner_adf_paper_stack', paperStackGeo, matPaper);
    paperStack.position.set(0, L.lidThick + L.adfH * 0.82, L.lidD * 0.21);
    paperStack.rotation.set(0.22, 0.02, 0);
    lidOffset.add(paperStack);
    paperStackGeo.dispose();

    const outLipGeo = makeRoundedBox(L.adfW * 0.82, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.2);
    const outLip = makeMesh('scanner_adf_output_lip', outLipGeo, matTrim);
    outLip.position.set(0, L.lidThick + 0.008 * S, L.lidD * 0.76);
    lidOffset.add(outLip);
    outLipGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.glassY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + (hasAutoFeeder ? L.adfH : 0) + 0.004 * S, L.lidD * 0.48], [0, 0, 0], {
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
    parentNode: lidPivot,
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