// Asset: pos_cash_drawer | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Countertop POS Cash Drawer with hollow chassis, prismatic sliding till tray,
// spring-loaded bill clips, optional cash contents, rear RJ12 I/O bay, and night LEDs.

export const meta = {
  id: 'pos_cash_drawer',
  name: 'POS Cash Drawer',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_drawer', 'retail_pos', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'pos', 'cash_drawer', 'checkout', 'counter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top non-slip deck for mounting a POS terminal, receipt printer, or card reader',
    interior_socket: 'Inside sliding cash till tray for banknotes, coins, or receipt slips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_charcoal',
      options: ['matte_charcoal', 'clinical_white', 'vintage_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drawerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasCashContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Charcoal POS Drawer',
      values: { colorway: 'matte_charcoal', accentColor: '', drawerWidth: 0.44, hasCashContents: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Till',
      values: { colorway: 'clinical_white', accentColor: '', drawerWidth: 0.36, hasCashContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Full-Open Checkout',
      values: { colorway: 'matte_charcoal', accentColor: '', drawerWidth: 0.54, hasCashContents: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Shift Neon Checkout',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', drawerWidth: 0.46, hasCashContents: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Cream Empty Till',
      values: { colorway: 'vintage_cream', accentColor: '#FF9E2C', drawerWidth: 0.48, hasCashContents: false, openAmount: 0.70, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pos_touchscreen_terminal',
    'thermal_receipt_printer',
    'barcode_handheld_scanner',
    'retail_checkout_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_charcoal', 'clinical_white', 'vintage_cream'], 'matte_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drawerWidth = clamp(options.drawerWidth, 0.36, 0.54, 0.44);
  const hasCashContents = options.hasCashContents !== undefined ? Boolean(options.hasCashContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, drawerWidth, hasCashContents, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    matte_charcoal: { body: '#2E343D', trim: '#B8C4D0', tray: '#232830', rubber: '#1C2026', brass: '#D4A24C', billA: '#56A868', billB: '#D8B98E', led: '#3FB950' },
    clinical_white: { body: '#E8EDF2', trim: '#A8B6C4', tray: '#39404A', rubber: '#2B3038', brass: '#D4A24C', billA: '#4E9F62', billB: '#89B8DC', led: '#00E5FF' },
    vintage_cream:  { body: '#E6DEC8', trim: '#C9A86A', tray: '#463A30', rubber: '#332C26', brass: '#D9A441', billA: '#5E9B64', billB: '#D9A76A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_charcoal;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = drawerWidth * S;
  const bodyH = 0.114 * S;
  const bodyD = 0.42 * S;
  const footH = 0.014 * S;
  const wallThick = 0.015 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const innerW = bodyW - wallThick * 2 - 0.008 * S;
  const innerH = bodyH - wallThick * 2 - 0.008 * S;
  const trayW = innerW - 0.016 * S;
  const trayH = innerH - 0.008 * S;
  const trayD = bodyD - 0.056 * S;
  const drawerStroke = bodyD * 0.66;
  const frontThick = 0.022 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, wallThick, bodyCenterY, bodyTopY,
    innerW, innerH, trayW, trayH, trayD, drawerStroke, frontThick, smooth
  });

  const matBody = makeMat('mat_drawer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_drawer_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_drawer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTray = makeMat('mat_drawer_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.76, metalness: 0.04
  });
  const matRubber = makeMat('mat_drawer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBillA = makeMat('mat_bill_green', 'cloth_accent', {
    color: pal.billA, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matBillB = makeMat('mat_bill_warm', 'cloth_accent', {
    color: pal.billB, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matBand = makeMat('mat_bill_band', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.80, metalness: 0.0
  });
  const matLed = makeMat('mat_drawer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_charcoal;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drawer_body) matByName.mat_drawer_body.color.set(p.body);
    if (matByName.mat_drawer_trim) matByName.mat_drawer_trim.color.set(p.trim);
    if (matByName.mat_drawer_tray) matByName.mat_drawer_tray.color.set(p.tray);
    if (matByName.mat_drawer_rubber) matByName.mat_drawer_rubber.color.set(p.rubber);
    if (matByName.mat_drawer_brass) matByName.mat_drawer_brass.color.set(p.brass);
    if (matByName.mat_bill_green) matByName.mat_bill_green.color.set(p.billA);
    if (matByName.mat_bill_warm) matByName.mat_bill_warm.color.set(p.billB);
    if (matByName.mat_drawer_led) {
      matByName.mat_drawer_led.color.set(gHex);
      setDayEmissive(matByName.mat_drawer_led, gHex, 0.22);
      setNightEmissive(matByName.mat_drawer_led, gHex, 1.45);
    }
  });

  // 1. Hollow Outer Steel Housing (+Z opening)
  const housingGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyD - L.wallThick * 1.45, 0.009 * S, { upAxis: '+z' }
  );
  const housingMesh = markNamedPart(makeMesh('drawer_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // 4 Anti-Slip Rubber Feet
  const rFootBot = 0.017 * S;
  const rFootTop = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootTop, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`drawer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044 * S), 0, sz * (L.bodyD * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Top Non-Slip POS Pad & Corner Alignment Guides
  const topPadGeo = makeRoundedBox(L.bodyW * 0.80, 0.009 * S, L.bodyD * 0.74, 0.003 * S, 1, L.smooth);
  const topPad = markNamedPart(makeMesh('drawer_top_pad', topPadGeo, matRubber));
  topPad.position.set(0, L.bodyTopY + 0.0015 * S, -0.010 * S);
  animGroup.add(topPad);
  topPadGeo.dispose();

  const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const gx = sx * (L.bodyW * 0.40 - 0.022 * S);
      const gz = -0.010 * S + sz * (L.bodyD * 0.37 + 0.004 * S);
      const guide = makeMesh(`drawer_top_guide_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guideGeo, matTrim);
      guide.position.set(gx, L.bodyTopY + 0.003 * S, gz);
      animGroup.add(guide);
    }
  }
  guideGeo.dispose();

  // Front Top Brow Trim & Status LED
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const browMesh = makeMesh('drawer_front_brow', browGeo, matTrim);
  browMesh.position.set(0, L.bodyTopY - 0.006 * S, L.bodyD * 0.5 + 0.001 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  const statusLed = markNamedPart(makeMesh(
    'drawer_status_led',
    makeRoundedBox(0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4),
    matLed, false
  ));
  statusLed.position.set(-L.bodyW * 0.5 + 0.036 * S, L.bodyTopY - 0.006 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(statusLed);

  // Side Bumper Rails & Rivets
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, L.bodyD * 0.78, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`drawer_side_rail_${tag}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY, 0);
    animGroup.add(rail);
    for (const [rIdx, rz] of [[-L.bodyD * 0.34, 1], [L.bodyD * 0.34, 2]]) {
      const riv = makeMesh(`drawer_side_rivet_${tag}_${rz}`, rivetGeo, matTrim);
      riv.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyCenterY, rIdx);
      animGroup.add(riv);
    }
  }
  sideRailGeo.dispose();
  rivetGeo.dispose();

  // Rear Service I/O Panel (-Z Back 3/4 Detail)
  const ioBayW = L.bodyW * 0.44;
  const ioBayH = L.bodyH * 0.58;
  const ioBayD = 0.016 * S;
  const ioBayGeo = makeRecessedPanel(ioBayW, ioBayH, ioBayD, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('drawer_rear_io_bay', ioBayGeo, matTray));
  ioBay.position.set(-L.bodyW * 0.16, L.bodyCenterY, -L.bodyD * 0.5 - ioBayD * 0.5 + 0.003 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const rjJack = makeMesh('drawer_rear_rj12_port', makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.003 * S, 1, 2.4), matRubber);
  rjJack.position.set(-L.bodyW * 0.24, L.bodyCenterY, -L.bodyD * 0.5 - 0.006 * S);
  const rearLed = makeMesh('drawer_rear_link_led', makeRoundedBox(0.009 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2), matLed, false);
  rearLed.position.set(-L.bodyW * 0.18, L.bodyCenterY + 0.012 * S, -L.bodyD * 0.5 - 0.008 * S);
  const releaseTab = makeMesh('drawer_rear_release_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.6)), matTrim);
  releaseTab.position.set(-L.bodyW * 0.06, L.bodyCenterY - 0.006 * S, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rjJack, rearLed, releaseTab);

  // Rear Cable Strain-Relief Grommet & Short Pigtail Stub
  const gromGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 8);
  const grom = makeMesh('drawer_rear_grommet', gromGeo, matRubber);
  grom.rotation.x = -Math.PI * 0.5;
  grom.position.set(-L.bodyW * 0.24, L.bodyCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(grom);
  gromGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.bodyW * 0.24, L.bodyCenterY, -L.bodyD * 0.5 - 0.018 * S],
    [-L.bodyW * 0.24, L.bodyCenterY - 0.014 * S, -L.bodyD * 0.5 - 0.036 * S],
    [-L.bodyW * 0.15, L.bodyCenterY - 0.024 * S, -L.bodyD * 0.5 - 0.032 * S],
    [-L.bodyW * 0.08, L.bodyCenterY - 0.022 * S, -L.bodyD * 0.5 - 0.014 * S]
  ], 0.0045 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
  const cableStub = makeMesh('drawer_rear_cable_stub', cableGeo, matRubber);
  animGroup.add(cableStub);
  cableGeo.dispose();

  // Rear Louver Vents (+X side of -Z rear face)
  const ventGeo = makeRoundedBox(L.bodyW * 0.24, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let vi = 0; vi < 3; vi++) {
    const vy = L.bodyCenterY - 0.018 * S + vi * 0.018 * S;
    const vent = makeMesh(`drawer_rear_vent_${vi + 1}`, ventGeo, matTray);
    vent.position.set(L.bodyW * 0.24, vy, -L.bodyD * 0.5 - 0.003 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_drawer_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: OP-POS44', 16, 34, w - 32);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('24V DC  RJ12 KICK', 16, 58, w - 32);
    for (let bi = 0; bi < 16; bi++) {
      ctx2d.fillRect(16 + bi * 13, 72, (bi % 3 === 0 ? 7 : 4), 24);
    }
  }, { width: 256, height: 112, roughness: 0.52, metalness: 0.05 });
  mountSurfaceDecal('drawer_rear_spec_plate', housingMesh, matRearDecal, [L.bodyW * 0.24, L.bodyH * 0.44], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.24, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Prismatic Sliding Drawer Assembly
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.bodyCenterY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  // Drawer Front Faceplate
  const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.innerW + 0.008 * S, L.innerH + 0.006 * S, L.frontThick, 0.007 * S, 2, L.smooth
  ));
  const frontPanel = markNamedPart(makeMesh('drawer_front_panel', frontGeo, matBody));
  frontPanel.position.set(0, 0, 0.004 * S);
  drawerOff.add(frontPanel);
  frontGeo.dispose();

  // Twin Front Media / Cheque Drop Slots
  const slotFrameGeo = makeRoundedBox(L.innerW * 0.24, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const slot = makeMesh(`drawer_media_slot_${sx > 0 ? 'l' : 'r'}`, slotFrameGeo, matRubber);
    slot.position.set(sx * (L.innerW * 0.30), -L.innerH * 0.24, L.frontThick * 0.5 + 0.003 * S);
    drawerOff.add(slot);
  }
  slotFrameGeo.dispose();

  // Front Pull Handle Bar
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.28, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const pullBar = markNamedPart(makeMesh('drawer_pull_handle', pullGeo, matTrim));
  pullBar.position.set(0, -L.innerH * 0.24, L.frontThick * 0.5 + 0.009 * S);
  drawerOff.add(pullBar);
  pullGeo.dispose();

  // 3-Position Cylinder Key Lock & Inserted Brass Key
  const rLockOuter = 0.015 * S;
  const rLockCore = 0.010 * S;
  const lockBezelGeo = makeLatheProfile([
    [0, 0], [rLockOuter, 0], [rLockOuter, 0.009 * S], [rLockCore, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const lockBezel = markNamedPart(makeMesh('drawer_key_lock', lockBezelGeo, matTrim));
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(0, L.innerH * 0.14, L.frontThick * 0.5 + 0.002 * S);
  drawerOff.add(lockBezel);
  lockBezelGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.011 * S, 0.012 * S], [0.011 * S, 0.012 * S], [0.014 * S, 0], [0.007 * S, -0.012 * S], [-0.007 * S, -0.012 * S], [-0.014 * S, 0]
  ], 0.004 * S, 0.0012 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const keyBow = markNamedPart(makeMesh('drawer_pos_key', keyBowGeo, matBrass));
  keyBow.position.set(0, L.innerH * 0.14, L.frontThick * 0.5 + 0.025 * S);
  drawerOff.add(keyBow);
  keyBowGeo.dispose();

  makeStrutBetween(
    'drawer_key_shaft',
    [0, L.innerH * 0.14, L.frontThick * 0.5 + 0.006 * S],
    [0, L.innerH * 0.14, L.frontThick * 0.5 + 0.020 * S],
    0.0032 * S, matBrass, { parent: drawerOff, embed: 0.003 * S }
  );

  // Front Terminal ID Badge Decal
  const matFrontDecal = makeCanvasDecal('mat_drawer_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POS-01', w * 0.5, h * 0.64, w - 20);
  }, { width: 160, height: 64, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('drawer_front_badge', frontPanel, matFrontDecal, [0.072 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [L.innerW * 0.30, L.innerH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: drawerOff
  });

  // Side Telescoping Roller Slide Rails
  const slideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.026 * S, L.trayD + 0.016 * S, 0.002 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const slideRail = makeMesh(`drawer_slide_rail_${sx > 0 ? 'l' : 'r'}`, slideRailGeo, matTrim);
    slideRail.position.set(sx * (L.trayW * 0.5 + 0.006 * S), -0.004 * S, -L.trayD * 0.5 - 0.008 * S);
    drawerOff.add(slideRail);
  }
  slideRailGeo.dispose();

  // Upward-Opening Hollow Cash Till Tray
  const trayGeo = makeRecessedPanel(
    L.trayW, L.trayH, L.trayD, 0.011 * S, L.trayH * 0.80, 0.004 * S, { upAxis: '+y' }
  );
  const trayMesh = markNamedPart(makeMesh('drawer_till_tray', trayGeo, matTray));
  trayMesh.position.set(0, -0.003 * S, -L.trayD * 0.5 - 0.008 * S);
  drawerOff.add(trayMesh);
  trayGeo.dispose();

  // Internal Tray Compartments: Rear 4 Bill Bays + Front 5 Coin Cups
  const trayInnerW = L.trayW - 0.024 * S;
  const trayInnerD = L.trayD - 0.024 * S;
  const trayFloorY = -0.003 * S - L.trayH * 0.30;
  const trayCenterZ = -L.trayD * 0.5 - 0.008 * S;
  const splitZ = trayCenterZ + trayInnerD * 0.14;
  const divH = L.trayH * 0.72;
  const divY = trayFloorY + divH * 0.5;

  const crossDiv = makeMesh('drawer_tray_cross_divider', makeRoundedBox(trayInnerW, divH, 0.008 * S, 0.002 * S, 1, 2.4), matTray);
  crossDiv.position.set(0, divY, splitZ);
  drawerOff.add(crossDiv);

  const billBayD = (splitZ - (trayCenterZ - trayInnerD * 0.5)) - 0.006 * S;
  const billBayZ = splitZ - 0.004 * S - billBayD * 0.5;
  const coinBayD = ((trayCenterZ + trayInnerD * 0.5) - splitZ) - 0.006 * S;
  const coinBayZ = splitZ + 0.004 * S + coinBayD * 0.5;

  const billDivGeo = makeRoundedBox(0.007 * S, divH, billBayD, 0.002 * S, 1, 2.4);
  for (let i = 1; i <= 3; i++) {
    const dx = -trayInnerW * 0.5 + (trayInnerW / 4) * i;
    const div = makeMesh(`drawer_bill_divider_${i}`, billDivGeo, matTray);
    div.position.set(dx, divY, billBayZ);
    drawerOff.add(div);
  }
  billDivGeo.dispose();

  const coinDivGeo = makeRoundedBox(0.007 * S, divH * 0.88, coinBayD, 0.002 * S, 1, 2.4);
  for (let i = 1; i <= 4; i++) {
    const dx = -trayInnerW * 0.5 + (trayInnerW / 5) * i;
    const div = makeMesh(`drawer_coin_divider_${i}`, coinDivGeo, matTray);
    div.position.set(dx, trayFloorY + divH * 0.44, coinBayZ);
    drawerOff.add(div);
  }
  coinDivGeo.dispose();

  // 4 Spring-Loaded Steel Bill Weights / Clips
  const billBayW = trayInnerW / 4;
  const clipPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(billBayW * 0.46, 0.007 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  for (let bi = 0; bi < 4; bi++) {
    const bx = -trayInnerW * 0.5 + billBayW * (bi + 0.5);
    const clipStartZ = trayCenterZ - trayInnerD * 0.5 + 0.006 * S;
    const clipEndZ = billBayZ + billBayD * 0.18;
    const restY = hasCashContents ? trayFloorY + 0.024 * S : trayFloorY + 0.011 * S;
    makeStrutBetween(
      `drawer_bill_clip_arm_${bi + 1}`,
      [bx, trayFloorY + divH * 0.78, clipStartZ],
      [bx, restY + 0.004 * S, clipEndZ],
      0.0032 * S, matTrim, { parent: drawerOff, embed: 0.003 * S }
    );
    const clipPad = makeMesh(`drawer_bill_clip_pad_${bi + 1}`, clipPadGeo, matRubber);
    clipPad.position.set(bx, restY, clipEndZ + 0.004 * S);
    drawerOff.add(clipPad);
  }
  clipPadGeo.dispose();

  // 3. Optional Cash Contents (Banknote Stacks + Coins)
  if (hasCashContents) {
    const billW = billBayW - 0.014 * S;
    const billD = billBayD - 0.020 * S;
    const billHeights = [0.020 * S, 0.017 * S, 0.022 * S, 0.015 * S];
    for (let bi = 0; bi < 4; bi++) {
      const bx = -trayInnerW * 0.5 + billBayW * (bi + 0.5);
      const bh = billHeights[bi];
      const bMat = bi % 2 === 0 ? matBillA : matBillB;
      const stack = markNamedPart(makeMesh(
        `cash_bill_stack_${bi + 1}`,
        makeRoundedBox(billW, bh, billD, 0.003 * S, 1, 2.6),
        bMat
      ));
      stack.position.set(bx, trayFloorY + bh * 0.5, billBayZ);
      const band = makeMesh(
        `cash_bill_band_${bi + 1}`,
        makeRoundedBox(billW + 0.003 * S, bh + 0.002 * S, 0.022 * S, 0.002 * S, 1, 2.6),
        matBand
      );
      band.position.set(bx, trayFloorY + bh * 0.5, billBayZ - 0.010 * S);
      drawerOff.add(stack, band);
    }

    const coinBayW = trayInnerW / 5;
    const rCoin = Math.min(coinBayW * 0.28, 0.014 * S);
    const coinGeo = new THREE.CylinderGeometry(rCoin, rCoin, 0.005 * S, 10);
    for (let ci = 0; ci < 5; ci++) {
      const cx = -trayInnerW * 0.5 + coinBayW * (ci + 0.5);
      const cMat = ci % 2 === 0 ? matBrass : matTrim;
      const stackCount = 3 + (ci % 2);
      for (let k = 0; k < stackCount; k++) {
        const jx = (rand() - 0.5) * 0.005 * S;
        const jz = (rand() - 0.5) * 0.006 * S;
        const coin = makeMesh(`cash_coin_${ci + 1}_${k + 1}`, coinGeo, cMat);
        coin.position.set(cx + jx, trayFloorY + 0.003 * S + k * 0.005 * S, coinBayZ + jz);
        drawerOff.add(coin);
      }
    }
    coinGeo.dispose();
  }

  // 4. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.006 * S, -0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, trayFloorY + 0.022 * S, trayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(housingMesh, {
    name: 'col_drawer_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([frontPanel, trayMesh], {
    name: 'col_drawer_tray',
    type: 'box',
    parentNode: drawerOff,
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