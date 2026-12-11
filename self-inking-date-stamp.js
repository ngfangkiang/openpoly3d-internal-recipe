// Asset: self_inking_date_stamp | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Spring-loaded plunger, 180-deg flipping date die & slide-out ink cartridge
export const meta = {
  id: 'self_inking_date_stamp',
  name: 'Self-Inking Date Stamp',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'office_stationery', 'customizable_colorway'],
  sceneTags: ['office', 'stamp', 'date_stamp', 'stationery', 'retro_tech', 'desk_prop', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open bottom stamping window beneath the flipping date die for paper sheets or ink VFX',
    top_stack: 'Top crown of the hinged acrylic index cover for stacking small desk tokens or labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'office_cobalt',
      options: ['office_cobalt', 'classic_crimson', 'steel_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stampWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    hasProtectiveGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Office Cobalt Date Stamp',
      values: { colorway: 'office_cobalt', accentColor: '', stampWidth: 0.58, hasProtectiveGuard: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Stamp',
      values: { colorway: 'steel_charcoal', accentColor: '', stampWidth: 0.48, hasProtectiveGuard: false, pressAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy-Duty Pressed Stamp',
      values: { colorway: 'classic_crimson', accentColor: '', stampWidth: 0.72, hasProtectiveGuard: true, pressAmount: 1.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Backlit Night-Shift Stamp',
      values: { colorway: 'steel_charcoal', accentColor: '#00E5FF', stampWidth: 0.62, hasProtectiveGuard: true, pressAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Gear Stamp',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', stampWidth: 0.68, hasProtectiveGuard: false, pressAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_ink_pad_refill',
    'brass_office_stapler',
    'rotary_desk_calendar',
    'stamped_document_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['office_cobalt', 'classic_crimson', 'steel_charcoal'], 'office_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stampWidth = clamp(options.stampWidth, 0.48, 0.72, 0.58);
  const hasProtectiveGuard = options.hasProtectiveGuard !== undefined ? Boolean(options.hasProtectiveGuard) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, stampWidth, hasProtectiveGuard, pressAmount, nightMode, scale: scaleVal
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
    office_cobalt:   { body: '#2F6FD6', trim: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', ink: '#1D4ED8', accent: '#00E5FF', rubber: '#3A414A' },
    classic_crimson: { body: '#C93B4B', trim: '#342B2D', steel: '#C4CCD4', brass: '#D4A24C', ink: '#B91C1C', accent: '#FF9E2C', rubber: '#3A3538' },
    steel_charcoal:  { body: '#525964', trim: '#282D35', steel: '#B8C4D0', brass: '#D4A24C', ink: '#3B8C5A', accent: '#00E5FF', rubber: '#2E333B' }
  };
  const pal = PALETTES[colorway] || PALETTES.office_cobalt;
  const accentHex = resolveHex(accentColor, pal.accent);
  const inkHex = resolveHex(accentColor, pal.ink);

  const S = scaleVal;
  const baseW = stampWidth * S;
  const baseD = 0.34 * S;
  const footH = 0.044 * S;
  const footWall = 0.042 * S;
  const collarH = 0.072 * S;
  const pillarW = 0.088 * S;
  const pillarH = 0.42 * S;
  const pillarD = baseD * 0.72;
  const pillarX = baseW * 0.5 - pillarW * 0.5 - 0.012 * S;
  const inkTrayY = footH + collarH + 0.255 * S;
  const inkTrayW = baseW - pillarW * 2 - 0.036 * S;
  const inkTrayH = 0.056 * S;
  const inkTrayD = baseD * 0.78;
  const diePivotY = footH + collarH + 0.145 * S;
  const strokeY = 0.135 * S;
  const handleBaseY = footH + collarH + 0.19 * S;
  const handleH = 0.34 * S;
  const handleW = baseW + 0.036 * S;
  const handleD = baseD + 0.022 * S;
  const crownY = handleBaseY + handleH;
  const crownW = handleW * 0.84;
  const crownD = handleD * 0.74;
  const crownH = 0.095 * S;
  const lidHingeY = crownY + crownH;
  const lidHingeZ = -crownD * 0.44;
  const rWheel = 0.052 * S;
  const rRod = 0.014 * S;
  const rSpring = 0.024 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, baseW, baseD, footH, footWall, collarH,
    pillarW, pillarH, pillarD, pillarX,
    inkTrayY, inkTrayW, inkTrayH, inkTrayD,
    diePivotY, strokeY, handleBaseY, handleH, handleW, handleD,
    crownY, crownW, crownD, crownH, lidHingeY, lidHingeZ,
    rWheel, rRod, rSpring, smooth, hasProtectiveGuard
  });

  const matBody = makeMat('mat_stamp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_stamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_stamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_stamp_grip', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_stamp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_stamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matInk = makeMat('mat_stamp_ink', 'cloth_accent', {
    color: inkHex, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_stamp_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_stamp_glow', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.office_cobalt;
    const aHex = rHex(applied.accentColor, p.accent);
    const iHex = rHex(applied.accentColor, p.ink);
    if (matByName.mat_stamp_body) matByName.mat_stamp_body.color.set(p.body);
    if (matByName.mat_stamp_trim) matByName.mat_stamp_trim.color.set(p.trim);
    if (matByName.mat_stamp_rubber) matByName.mat_stamp_rubber.color.set(p.rubber);
    if (matByName.mat_stamp_grip) matByName.mat_stamp_grip.color.set(p.trim);
    if (matByName.mat_stamp_steel) matByName.mat_stamp_steel.color.set(p.steel);
    if (matByName.mat_stamp_brass) matByName.mat_stamp_brass.color.set(p.brass);
    if (matByName.mat_stamp_ink) matByName.mat_stamp_ink.color.set(iHex);
    if (matByName.mat_stamp_glow) {
      matByName.mat_stamp_glow.color.set(aHex);
      setDayEmissive(matByName.mat_stamp_glow, aHex, 0.14);
      setNightEmissive(matByName.mat_stamp_glow, aHex, 1.35);
    }
  });

  // 1. Stationary Base Frame: Non-slip rubber foot perimeter (open bottom stamping aperture)
  const footFBGeo = makeRoundedBox(L.baseW, L.footH, L.footWall, 0.010 * S, 2, L.smooth);
  const footSideGeo = makeRoundedBox(L.footWall, L.footH - 0.004 * S, L.baseD - L.footWall * 2 + 0.014 * S, 0.008 * S, 2, L.smooth);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const m = markNamedPart(makeMesh(`stamp_foot_${tag}`, footFBGeo, matRubber));
    m.position.set(0, L.footH * 0.5, sz * (L.baseD * 0.5 - L.footWall * 0.5));
    animGroup.add(m);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const m = makeMesh(`stamp_foot_${tag}`, footSideGeo, matRubber);
    m.position.set(sx * (L.baseW * 0.5 - L.footWall * 0.5), L.footH * 0.5, 0);
    animGroup.add(m);
  }
  footFBGeo.dispose();
  footSideGeo.dispose();

  // Frosted acrylic alignment collar above rubber base
  const colW = L.baseW - 0.016 * S;
  const colD = L.baseD - 0.016 * S;
  const colT = 0.026 * S;
  const colY = L.footH + L.collarH * 0.5 - 0.006 * S;
  const colFBGeo = makeRoundedBox(colW, L.collarH + 0.012 * S, colT, 0.006 * S, 1, 2.4);
  const colLRGeo = makeRoundedBox(colT, L.collarH + 0.004 * S, colD - colT * 2 + 0.012 * S, 0.006 * S, 1, 2.4);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const m = makeMesh(`stamp_align_collar_${tag}`, colFBGeo, matGlass, false);
    m.position.set(0, colY, sz * (colD * 0.5 - colT * 0.5));
    animGroup.add(m);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const m = makeMesh(`stamp_align_collar_${tag}`, colLRGeo, matGlass, false);
    m.position.set(sx * (colW * 0.5 - colT * 0.5), colY, 0);
    animGroup.add(m);
  }
  colFBGeo.dispose();
  colLRGeo.dispose();

  // Twin vertical steel guide towers with recessed side tracks + chrome guide rods + return springs
  const pillarBaseY = L.footH + L.collarH - 0.012 * S;
  for (const [tag, sx, axisFace] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const pGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.pillarW, L.pillarH, L.pillarD,
      0.018 * S, 0.022 * S, 0.008 * S,
      { upAxis: axisFace }
    ));
    const pillar = markNamedPart(makeMesh(`stamp_pillar_${tag}`, pGeo, matSteel));
    pillar.position.set(sx * L.pillarX, pillarBaseY + L.pillarH * 0.5, 0);
    animGroup.add(pillar);
    pGeo.dispose();

    const rodX = sx * (L.pillarX + sx * 0.012 * S);
    makeStrutBetween(
      `stamp_guide_rod_${tag}`,
      [rodX, L.footH + 0.010 * S, 0],
      [rodX, pillarBaseY + L.pillarH - 0.020 * S, 0],
      L.rRod, matBrass, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );

    const springGeo = wrapRibbonOnSurface(
      L.rSpring,
      pillarBaseY + 0.035 * S,
      pillarBaseY + L.pillarH * 0.62,
      { turns: 6, samples: 44, thickness: 0.007 * S, width: 0.008 * S, profile: 'round' }
    );
    const springMesh = makeMesh(`stamp_return_spring_${tag}`, springGeo, matSteel);
    springMesh.position.set(rodX, 0, 0);
    animGroup.add(springMesh);
    springGeo.dispose();
  }

  // Structural rear spine & lower front crossbar bridging the twin towers
  const bridgeSpanW = L.pillarX * 2 - L.pillarW + 0.028 * S;
  const rearBridgeGeo = makeRoundedBox(bridgeSpanW, 0.14 * S, 0.038 * S, 0.010 * S, 2, L.smooth);
  const rearBridge = markNamedPart(makeMesh('stamp_rear_bridge', rearBridgeGeo, matTrim));
  rearBridge.position.set(0, L.footH + L.collarH + 0.08 * S, -L.pillarD * 0.5 + 0.020 * S);
  animGroup.add(rearBridge);
  rearBridgeGeo.dispose();

  const frontBridgeGeo = makeRoundedBox(bridgeSpanW, 0.054 * S, 0.034 * S, 0.008 * S, 2, L.smooth);
  const frontBridge = makeMesh('stamp_front_bridge', frontBridgeGeo, matTrim);
  frontBridge.position.set(0, L.footH + L.collarH + 0.028 * S, L.pillarD * 0.5 - 0.018 * S);
  animGroup.add(frontBridge);
  frontBridgeGeo.dispose();

  // Rear metal serial / specification plate decal for back_34 detail
  const matSerialDecal = makeCanvasDecal('mat_stamp_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL D-2026 PRO', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PAD REF: #4912-INK', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35, transparent: false });
  mountSurfaceDecal('stamp_rear_spec_plate', rearBridge, matSerialDecal, [bridgeSpanW * 0.68, 0.095 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Removable Slide-Out Ink Pad Cartridge (prismatic_slide along +Z)
  const drawerInkPivot = markNamedPart(mountPivotAtLocal('drawer_ink_pivot', animGroup, [0, L.inkTrayY, 0], {
    role: 'ink_pad_cartridge',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: 0.0
  }));
  const drawerInkOffset = makeOffsetGroup(drawerInkPivot, 'drawer_ink_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const trayGeo = makeRoundedBox(L.inkTrayW, L.inkTrayH, L.inkTrayD, 0.010 * S, 2, L.smooth);
  const trayMesh = markNamedPart(makeMesh('ink_pad_tray', trayGeo, matTrim));
  trayMesh.position.set(0, 0, 0);
  drawerInkOffset.add(trayMesh);
  trayGeo.dispose();

  const feltGeo = makeRoundedBox(L.inkTrayW - 0.028 * S, 0.024 * S, L.inkTrayD - 0.036 * S, 0.006 * S, 1, 2.2);
  const feltMesh = markNamedPart(makeMesh('ink_felt_pad', feltGeo, matInk));
  feltMesh.position.set(0, -L.inkTrayH * 0.5 - 0.004 * S, 0);
  drawerInkOffset.add(feltMesh);
  feltGeo.dispose();

  const tabPts = [
    [-L.inkTrayW * 0.28, -0.020 * S],
    [L.inkTrayW * 0.28, -0.020 * S],
    [L.inkTrayW * 0.22, 0.020 * S],
    [-L.inkTrayW * 0.22, 0.020 * S]
  ];
  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabPts, 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const tab = makeMesh(`ink_pull_tab_${tag}`, tabGeo, matBody);
    tab.position.set(0, 0, sz * (L.inkTrayD * 0.5 + 0.006 * S));
    drawerInkOffset.add(tab);
  }
  tabGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.inkTrayW * 0.42, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const ledStrip = makeMesh('ink_status_led', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, 0, L.inkTrayD * 0.5 + 0.021 * S);
  drawerInkOffset.add(ledStrip);
  ledStripGeo.dispose();

  // 3. Spring-Loaded Plunger Handle Assembly (prismatic_slide along Y)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, 0, 0], {
    role: 'stamp_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.strokeY, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressAmount * L.strokeY, 0]
  });

  // Upper telescoping handle hood (hollow skirt walls around the upper guide towers + sculpted crown)
  const hoodWallT = 0.032 * S;
  const hoodY = L.handleBaseY + L.handleH * 0.5;
  const hoodFBGeo = makeRoundedBox(L.handleW, L.handleH, hoodWallT, 0.014 * S, 2, L.smooth);
  const hoodLRGeo = makeRoundedBox(hoodWallT, L.handleH - 0.008 * S, L.handleD - hoodWallT * 2 + 0.016 * S, 0.012 * S, 2, L.smooth);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const m = markNamedPart(makeMesh(`plunger_hood_${tag}`, hoodFBGeo, matBody));
    m.position.set(0, hoodY, sz * (L.handleD * 0.5 - hoodWallT * 0.5));
    plungerOffset.add(m);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const m = makeMesh(`plunger_hood_${tag}`, hoodLRGeo, matBody);
    m.position.set(sx * (L.handleW * 0.5 - hoodWallT * 0.5), hoodY, 0);
    plungerOffset.add(m);
  }
  hoodFBGeo.dispose();
  hoodLRGeo.dispose();

  // Front accent groove trim band on the plunger hood
  const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.72, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const trim = makeMesh(`plunger_trim_band_${tag}`, hoodTrimGeo, matSteel);
    trim.position.set(0, L.handleBaseY + L.handleH * 0.72, sz * (L.handleD * 0.5 + 0.004 * S));
    plungerOffset.add(trim);
  }
  hoodTrimGeo.dispose();

  // Soft-touch knurled ergonomic palm grips on left & right flanks
  const gripGeo = makeRoundedBox(0.022 * S, L.handleH * 0.58, L.handleD * 0.62, 0.008 * S, 2, 2.3);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const grip = makeMesh(`plunger_palm_grip_${tag}`, gripGeo, matGrip);
    grip.position.set(sx * (L.handleW * 0.5 + 0.004 * S), L.handleBaseY + L.handleH * 0.58, 0);
    plungerOffset.add(grip);
  }
  gripGeo.dispose();

  // Ergonomic palm crown cap with recessed top index window well (+Y)
  const crownCapGeo = makeRoundedBox(L.handleW + 0.012 * S, 0.044 * S, L.handleD + 0.010 * S, 0.016 * S, 2, L.smooth);
  const crownCap = makeMesh('plunger_shoulder_cap', crownCapGeo, matBody);
  crownCap.position.set(0, L.crownY - 0.006 * S, 0);
  plungerOffset.add(crownCap);
  crownCapGeo.dispose();

  const crownWellGeo = makeRecessedPanel(
    L.crownW, L.crownH, L.crownD,
    0.030 * S, 0.032 * S, 0.014 * S,
    { upAxis: '+y' }
  );
  const crownWell = markNamedPart(makeMesh('plunger_index_bezel', crownWellGeo, matBody));
  crownWell.position.set(0, L.crownY + L.crownH * 0.5 - 0.008 * S, 0);
  plungerOffset.add(crownWell);
  crownWellGeo.dispose();

  // Printed paper date index card seated inside the recessed crown well
  const cardW = L.crownW - 0.072 * S;
  const cardD = L.crownD - 0.072 * S;
  const cardGeo = makeRoundedBox(cardW, 0.012 * S, cardD, 0.003 * S, 1, 2.2);
  const cardMesh = markNamedPart(makeMesh('index_card_plate', cardGeo, matTrim));
  cardMesh.position.set(0, L.crownY + L.crownH - 0.034 * S, 0);
  plungerOffset.add(cardMesh);
  cardGeo.dispose();

  const matIndexDecal = makeCanvasDecal('mat_stamp_index_card', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D4ED8';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#1D4ED8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RECEIVED', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 50px monospace';
    ctx2d.fillText('08 DEC 2026', w * 0.5, h * 0.78, w - 56);
  }, { width: 512, height: 256, roughness: 0.65, metalness: 0.02, transparent: false });
  mountSurfaceDecal('index_card_label', cardMesh, matIndexDecal, [cardW * 0.94, cardD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: plungerOffset
  });

  // 4. Hinged Clear Acrylic Index Window Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', plungerOffset, [0, L.lidHingeY - 0.010 * S, L.lidHingeZ], {
    role: 'index_cover_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  const coverGeo = makeRoundedBox(L.crownW - 0.024 * S, 0.022 * S, L.crownD * 0.88, 0.008 * S, 2, 2.3);
  const coverMesh = markNamedPart(makeMesh('index_cover_glass', coverGeo, matGlass, false));
  coverMesh.position.set(0, 0.010 * S, L.crownD * 0.44);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const coverTabGeo = makeRoundedBox(0.085 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const coverTab = makeMesh('index_cover_latch', coverTabGeo, matGlow, false);
  coverTab.position.set(0, 0.012 * S, L.crownD * 0.88 + 0.004 * S);
  lidOffset.add(coverTab);
  coverTabGeo.dispose();

  // 5. Internal Flipping Date-Die Carriage (rotates 180 deg around X when pressed)
  const dieFlipPivot = markNamedPart(mountPivotAtLocal('die_flip_pivot', plungerOffset, [0, L.diePivotY, 0], {
    role: 'date_die_flip',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 180] },
    defaultOpenRatio: pressAmount
  }));
  const dieFlipOffset = makeOffsetGroup(dieFlipPivot, 'die_flip_offset', {
    rot: [pressAmount * Math.PI, 0, 0]
  });

  const dieSpanW = L.inkTrayW - 0.020 * S;
  makeStrutBetween(
    'die_axle_shaft',
    [-L.pillarX + 0.020 * S, 0, 0],
    [L.pillarX - 0.020 * S, 0, 0],
    0.015 * S, matBrass, { embed: 0.012 * S, radialSeg: 10, parent: dieFlipOffset }
  );

  const dieChassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(dieSpanW, 0.044 * S, L.inkTrayD * 0.72, 0.008 * S, 2, 2.4));
  const dieChassis = markNamedPart(makeMesh('die_carriage_chassis', dieChassisGeo, matSteel));
  dieChassis.position.set(0, 0.020 * S, 0);
  dieFlipOffset.add(dieChassis);
  dieChassisGeo.dispose();

  // Raised vulcanized rubber date die platen facing +Y at rest (contacts ink pad) & -Y when pressed
  const diePadGeo = makeRoundedBox(dieSpanW * 0.86, 0.022 * S, L.inkTrayD * 0.56, 0.005 * S, 1, 2.2);
  const diePad = markNamedPart(makeMesh('die_rubber_platen', diePadGeo, matRubber));
  diePad.position.set(0, 0.048 * S, 0);
  dieFlipOffset.add(diePad);
  diePadGeo.dispose();

  const matDieFaceDecal = makeCanvasDecal('mat_stamp_die_face', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A828E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#9EA7B3';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('08 DEC 2026', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 128, roughness: 0.86, metalness: 0.02, transparent: false });
  mountSurfaceDecal('die_rubber_glyphs', diePad, matDieFaceDecal, [dieSpanW * 0.78, L.inkTrayD * 0.46], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: dieFlipOffset
  });

  // 4 Iconic Knurled Date Adjustment Thumb-Wheels + Endless Rubber Date Bands
  const cogPts = makeCogPoints(14, L.rWheel, L.rWheel * 0.84, 0.48);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.024 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const bandGeo = makeRoundedBox(0.020 * S, 0.056 * S, 0.068 * S, 0.005 * S, 1, 2.2);
  const wheelOffsets = [-0.33, -0.11, 0.11, 0.33];
  for (let i = 0; i < wheelOffsets.length; i++) {
    const wx = wheelOffsets[i] * dieSpanW;
    const wheel = makeMesh(`date_thumb_wheel_${i + 1}`, wheelGeo, i % 2 === 0 ? matTrim : matBrass);
    wheel.position.set(wx, -0.012 * S, 0);
    dieFlipOffset.add(wheel);

    const band = makeMesh(`date_rubber_band_${i + 1}`, bandGeo, matRubber);
    band.position.set(wx, 0.014 * S, 0);
    dieFlipOffset.add(band);
  }
  wheelGeo.dispose();
  bandGeo.dispose();

  // 6. Optional Heavy-Duty Protective Guards, Side Lock Buttons & Rear Desk Tether (structure knob)
  if (L.hasProtectiveGuard) {
    const lockBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.058 * S, 0.064 * S, 0.008 * S, 2, 2.4));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const btn = markNamedPart(makeMesh(`side_lock_button_${tag}`, lockBtnGeo, matBrass));
      btn.position.set(sx * (L.handleW * 0.5 + 0.008 * S), L.handleBaseY + 0.048 * S, 0);
      plungerOffset.add(btn);
    }
    lockBtnGeo.dispose();

    const guardPts = [
      [-dieSpanW * 0.46, -0.036 * S],
      [dieSpanW * 0.46, -0.036 * S],
      [dieSpanW * 0.40, 0.024 * S],
      [-dieSpanW * 0.40, 0.024 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const guard = markNamedPart(makeMesh(`date_wheel_guard_${tag}`, guardGeo, matSteel));
      guard.position.set(0, -0.006 * S, sz * (L.inkTrayD * 0.36 + 0.012 * S));
      dieFlipOffset.add(guard);

      for (const sx of [-1, 1]) {
        const rivet = makeMesh(`guard_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rivet.position.set(sx * dieSpanW * 0.36, -0.006 * S, sz * (L.inkTrayD * 0.36 + 0.020 * S));
        dieFlipOffset.add(rivet);
      }
    }
    guardGeo.dispose();
    rivetGeo.dispose();

    const tetherGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16);
    const tether = makeMesh('rear_tether_loop', tetherGeo, matSteel);
    tether.position.set(0, L.crownY - 0.020 * S, -L.handleD * 0.5 - 0.010 * S);
    plungerOffset.add(tether);
    tetherGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH * 0.4, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.024 * S, L.crownD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_stamp_body',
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