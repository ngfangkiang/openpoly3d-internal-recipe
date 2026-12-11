// Asset: retail_cash_drawer | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// POS heavy-duty cash drawer with prismatic sliding till tray, bill weights, key lock, and optional cash contents.

export const meta = {
  id: 'retail_cash_drawer',
  name: 'Retail POS Money Drawer',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_drawer', 'cash_storage', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'cash_drawer', 'money', 'pos', 'checkout', 'counter', 'till'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rubberized pad for stacking a POS touchscreen terminal or receipt printer',
    interior_socket: 'Inside sliding cash tray for loose receipts, keys, or pickup items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_charcoal',
      options: ['matte_charcoal', 'retail_ivory', 'brass_vintage']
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
      max: 0.52,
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
      default: 0.65,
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Charcoal POS Till (Open)',
      values: { colorway: 'matte_charcoal', accentColor: '', drawerWidth: 0.44, hasCashContents: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Ivory Till',
      values: { colorway: 'retail_ivory', accentColor: '', drawerWidth: 0.36, hasCashContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vintage Brass Till',
      values: { colorway: 'brass_vintage', accentColor: '', drawerWidth: 0.52, hasCashContents: true, openAmount: 1.0, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Shift Checkout Till',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', drawerWidth: 0.46, hasCashContents: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ivory Tray',
      values: { colorway: 'retail_ivory', accentColor: '#FF9E2C', drawerWidth: 0.48, hasCashContents: false, openAmount: 0.85, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'pos_touchscreen_terminal',
    'thermal_receipt_printer',
    'barcode_hand_scanner',
    'retail_checkout_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_charcoal', 'retail_ivory', 'brass_vintage'], 'matte_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drawerWidth = clamp(options.drawerWidth, 0.36, 0.52, 0.44);
  const hasCashContents = options.hasCashContents !== undefined ? Boolean(options.hasCashContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drawerWidth, hasCashContents, openAmount, nightMode, scale: S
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
    matte_charcoal: {
      body: '#2E343D', trim: '#B8C4D0', tray: '#232830', rubber: '#1F2329',
      brass: '#D4A24C', led: '#3FB950', bills: ['#529B63', '#4A8FA3', '#C98A42', '#8263A8']
    },
    retail_ivory: {
      body: '#E7E4DC', trim: '#8F9AA8', tray: '#343A44', rubber: '#2B3038',
      brass: '#D4A24C', led: '#00E5FF', bills: ['#55A368', '#488EA8', '#D19347', '#8667AD']
    },
    brass_vintage: {
      body: '#4A3628', trim: '#D8A84E', tray: '#2F231C', rubber: '#261D17',
      brass: '#E5B94E', led: '#FF9E2C', bills: ['#5D915E', '#628A84', '#C48A47', '#96656E']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_charcoal;
  const ledHex = resolveHex(accentColor, pal.led);

  const bodyW = drawerWidth * S;
  const bodyH = 0.115 * S;
  const bodyD = 0.42 * S;
  const footH = 0.016 * S;
  const wallT = 0.014 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const trayW = bodyW - wallT * 2 - 0.024 * S;
  const trayH = bodyH - wallT * 2 - 0.014 * S;
  const trayD = bodyD - wallT - 0.020 * S;
  const trayWall = 0.008 * S;
  const trayFloorLocalY = -trayH * 0.5 + trayH * 0.20;
  const drawerStroke = trayD * 0.72;
  const rFoot = 0.018 * S;
  const rLock = 0.013 * S;
  const rBolt = 0.0045 * S;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, wallT, bodyCenterY,
    trayW, trayH, trayD, trayWall, trayFloorLocalY, drawerStroke,
    rFoot, rLock, rBolt, smoothVal,
    billCols: 4, coinCols: 5
  });

  const matBody = makeMat('mat_drawer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.56, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_drawer_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_drawer_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.64, metalness: 0.04
  });
  const matRubber = makeMat('mat_drawer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_drawer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_drawer_copper', 'metal_hardware', {
    color: '#C77A4A', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matLed = makeMat('mat_drawer_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const billMats = pal.bills.map((hex, i) =>
    makeMat(`mat_bill_note_${i + 1}`, 'cloth_accent', {
      color: hex, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_charcoal;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drawer_body) matByName.mat_drawer_body.color.set(p.body);
    if (matByName.mat_drawer_trim) matByName.mat_drawer_trim.color.set(p.trim);
    if (matByName.mat_drawer_tray) matByName.mat_drawer_tray.color.set(p.tray);
    if (matByName.mat_drawer_rubber) matByName.mat_drawer_rubber.color.set(p.rubber);
    if (matByName.mat_drawer_brass) matByName.mat_drawer_brass.color.set(p.brass);
    p.bills.forEach((bHex, i) => {
      const m = matByName[`mat_bill_note_${i + 1}`];
      if (m) m.color.set(bHex);
    });
    if (matByName.mat_drawer_led) {
      matByName.mat_drawer_led.color.set(lHex);
      setDayEmissive(matByName.mat_drawer_led, lHex, 0.28);
      setNightEmissive(matByName.mat_drawer_led, lHex, 1.45);
    }
  });

  // 1. Outer Steel Housing (Hollow Front-Opening Cavity)
  const housingGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.wallT, L.bodyD - L.wallT, 0.008 * S, { upAxis: '+z' }
  );
  const housingMesh = markNamedPart(makeMesh('drawer_housing_shell', housingGeo, matBody));
  housingMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.84, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`drawer_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Top Non-Slip POS Pad & Corner Alignment Nibs
  const topPadMesh = markNamedPart(makeMesh(
    'housing_top_pad',
    makeRoundedBox(L.bodyW - 0.064 * S, 0.008 * S, L.bodyD - 0.064 * S, 0.004 * S, 1, 2.5),
    matRubber
  ));
  topPadMesh.position.set(0, L.footH + L.bodyH + 0.003 * S, 0);
  animGroup.add(topPadMesh);

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.004 * S], [L.rBolt * 0.55, 0.006 * S], [0, 0.006 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideRib = makeMesh(
      `housing_side_rib_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.34, L.bodyD - 0.048 * S, 0.004 * S, 1, 2.6)),
      matTrim
    );
    sideRib.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY, 0);
    animGroup.add(sideRib);

    const rail = makeMesh(
      `drawer_slide_rail_${tag}`,
      makeRoundedBox(0.009 * S, 0.022 * S, L.bodyD - L.wallT - 0.024 * S, 0.002 * S, 1, 2.6),
      matTrim
    );
    rail.position.set(sx * (L.bodyW * 0.5 - L.wallT - 0.005 * S), L.bodyCenterY - 0.006 * S, 0.004 * S);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`housing_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), L.footH + L.bodyH - 0.001 * S, sz * (L.bodyD * 0.5 - 0.018 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Front Top-Right Status LED Indicator
  const ledBezel = makeMesh(
    'housing_status_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6)),
    matTrim
  );
  ledBezel.position.set(-L.bodyW * 0.5 + 0.042 * S, L.footH + L.bodyH - 0.006 * S, L.bodyD * 0.5 + 0.002 * S);
  const ledCore = markNamedPart(makeMesh(
    'housing_status_led',
    makeRoundedBox(0.014 * S, 0.0045 * S, 0.006 * S, 0.002 * S, 1, 2.2),
    matLed,
    false
  ));
  ledCore.position.set(-L.bodyW * 0.5 + 0.042 * S, L.footH + L.bodyH - 0.006 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ledBezel, ledCore);

  // Rear Service Panel (Back 3/4 Detail: I/O Plate, RJ11 Cash-Kick Port, Grounding Lug, Louvers, Serial Label)
  const rearPlate = markNamedPart(makeMesh(
    'housing_rear_plate',
    makeRecessedPanel(L.bodyW * 0.52, L.bodyH * 0.66, 0.014 * S, 0.009 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
    matTray
  ));
  rearPlate.position.set(L.bodyW * 0.14, L.bodyCenterY, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);

  const rjPort = makeMesh('rear_rj11_port', makeRoundedBox(0.024 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.5), matRubber);
  rjPort.position.set(L.bodyW * 0.05, L.bodyCenterY, -L.bodyD * 0.5 - 0.006 * S);
  const cableBootGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.008 * S, 0.012 * S], [0.005 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const cableBoot = makeMesh('rear_cable_grommet', cableBootGeo, matRubber);
  cableBoot.rotation.x = -Math.PI * 0.5;
  cableBoot.position.set(L.bodyW * 0.15, L.bodyCenterY, -L.bodyD * 0.5 - 0.004 * S);
  cableBootGeo.dispose();

  const groundLug = makeMesh('rear_ground_screw', makeRoundedBox(0.012 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4), matBrass);
  groundLug.position.set(L.bodyW * 0.25, L.bodyCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rjPort, cableBoot, groundLug);

  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(
      `rear_vent_slat_${vi + 1}`,
      makeRoundedBox(L.bodyW * 0.24, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5),
      matTrim
    );
    vent.position.set(-L.bodyW * 0.28, L.bodyCenterY + (vi - 1) * 0.018 * S, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(vent);
  }

  const matRearLabel = makeCanvasDecal('mat_rear_spec_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('POS-DRW 24V DC', 16, 34, w - 32);
    ctx2d.font = '14px monospace';
    ctx2d.fillText('RJ12 KICK · CE FC', 16, 56, w - 32);
    for (let bi = 0; bi < 18; bi++) {
      ctx2d.fillRect(16 + bi * 11, 66, bi % 3 === 0 ? 5 : 2, 18);
    }
  }, { width: 256, height: 96, roughness: 0.55, metalness: 0.02 });
  mountSurfaceDecal('housing_rear_label', housingMesh, matRearLabel, [0.11 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [-0.08 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Prismatic Sliding Money Drawer Assembly
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.bodyCenterY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  // Front Fascia Panel
  const fasciaMesh = markNamedPart(makeMesh(
    'drawer_front_fascia',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.008 * S, L.bodyH - 0.008 * S, 0.020 * S, 0.006 * S, 2, L.smoothVal)),
    matBody
  ));
  fasciaMesh.position.set(0, 0, 0.008 * S);
  drawerOff.add(fasciaMesh);

  // Twin Check / Media Deposit Slots
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const slotBezel = makeMesh(
      `drawer_check_slot_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.24, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
      matTrim
    );
    slotBezel.position.set(sx * L.bodyW * 0.27, 0.018 * S, 0.017 * S);
    const slotDark = makeMesh(
      `drawer_check_opening_${tag}`,
      makeRoundedBox(L.bodyW * 0.20, 0.006 * S, 0.006 * S, 0.0015 * S, 1, 2.4),
      matRubber
    );
    slotDark.position.set(sx * L.bodyW * 0.27, 0.018 * S, 0.020 * S);
    drawerOff.add(slotBezel, slotDark);
  }

  // Front Brushed Steel Pull Handle
  const handleW = L.bodyW * 0.26;
  const handleBar = markNamedPart(makeMesh(
    'drawer_handle_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
    matTrim
  ));
  handleBar.position.set(0, -0.024 * S, 0.032 * S);
  drawerOff.add(handleBar);
  for (const sx of [-1, 1]) {
    const post = makeMesh(
      `drawer_handle_post_${sx > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.012 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.5),
      matTrim
    );
    post.position.set(sx * (handleW * 0.5 - 0.008 * S), -0.024 * S, 0.021 * S);
    drawerOff.add(post);
  }

  // Center 3-Position Cylindrical Key Lock + Inserted Brass Key
  const lockBezelGeo = makeLatheProfile([
    [0, 0], [L.rLock * 1.18, 0], [L.rLock * 1.12, 0.007 * S], [L.rLock * 0.85, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const lockBezel = markNamedPart(makeMesh('drawer_key_lock', lockBezelGeo, matTrim));
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(0, 0.016 * S, 0.015 * S);
  lockBezelGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, -0.008 * S], [0.010 * S, -0.008 * S], [0.013 * S, 0.006 * S], [0, 0.014 * S], [-0.013 * S, 0.006 * S]],
    0.004 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const keyBlade = makeMesh('drawer_key_blade', makeRoundedBox(0.0035 * S, 0.006 * S, 0.016 * S, 0.001 * S, 1, 2.4), matBrass);
  keyBlade.position.set(0, 0.016 * S, 0.026 * S);
  const keyBow = markNamedPart(makeMesh('drawer_key_bow', keyBowGeo, matBrass));
  keyBow.rotation.set(Math.PI * 0.5, 0, 0.32);
  keyBow.position.set(0, 0.016 * S, 0.041 * S);
  drawerOff.add(lockBezel, keyBlade, keyBow);
  keyBowGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_drawer_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TILL · 01', w * 0.5, h * 0.64, w - 20);
  }, { width: 192, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('drawer_front_badge', fasciaMesh, matFrontBadge, [0.072 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [L.bodyW * 0.27, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOff
  });

  // Upward-Opening Hollow Cash Tray
  const trayCenterZ = -L.trayD * 0.5 - 0.004 * S;
  const trayMesh = markNamedPart(makeMesh(
    'drawer_till_tray',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayH * 0.80, 0.004 * S, { upAxis: '+y' }),
    matTray
  ));
  trayMesh.position.set(0, -0.002 * S, trayCenterZ);
  drawerOff.add(trayMesh);

  // Interior Compartment Dividers (Rear 4 Bill Slots + Front 5 Coin Wells)
  const innerW = L.trayW - L.trayWall * 2 - 0.004 * S;
  const innerD = L.trayD - L.trayWall * 2 - 0.004 * S;
  const divH = L.trayH * 0.70;
  const divY = L.trayFloorLocalY + divH * 0.5 - 0.002 * S;
  const coinZoneD = innerD * 0.34;
  const billZoneD = innerD - coinZoneD - 0.008 * S;
  const crossZ = trayCenterZ + innerD * 0.5 - coinZoneD;
  const billCenterZ = crossZ - billZoneD * 0.5 - 0.004 * S;
  const coinCenterZ = crossZ + coinZoneD * 0.5 + 0.004 * S;

  const crossDiv = markNamedPart(makeMesh(
    'tray_cross_divider',
    makeRoundedBox(innerW, divH, 0.007 * S, 0.002 * S, 1, 2.5),
    matTray
  ));
  crossDiv.position.set(0, divY, crossZ);
  drawerOff.add(crossDiv);

  const billSlotW = innerW / L.billCols;
  for (let i = 1; i < L.billCols; i++) {
    const bx = -innerW * 0.5 + i * billSlotW;
    const bDiv = makeMesh(
      `tray_bill_divider_${i}`,
      makeRoundedBox(0.006 * S, divH, billZoneD - 0.004 * S, 0.002 * S, 1, 2.5),
      matTray
    );
    bDiv.position.set(bx, divY, billCenterZ);
    drawerOff.add(bDiv);
  }

  const coinSlotW = innerW / L.coinCols;
  for (let i = 1; i < L.coinCols; i++) {
    const cx = -innerW * 0.5 + i * coinSlotW;
    const cDiv = makeMesh(
      `tray_coin_divider_${i}`,
      makeRoundedBox(0.006 * S, divH * 0.92, coinZoneD - 0.004 * S, 0.002 * S, 1, 2.5),
      matTray
    );
    cDiv.position.set(cx, divY - 0.002 * S, coinCenterZ);
    drawerOff.add(cDiv);
  }

  // 4 Spring-Loaded Wire Bill Weights / Clips
  const clipRearZ = crossZ - billZoneD + 0.012 * S;
  for (let i = 0; i < L.billCols; i++) {
    const slotX = -innerW * 0.5 + (i + 0.5) * billSlotW;
    const clipY = hasCashContents ? (L.trayFloorLocalY + 0.024 * S) : (L.trayFloorLocalY + 0.010 * S);
    const clipArm = makeMesh(
      `drawer_bill_clip_arm_${i + 1}`,
      makeRoundedBox(0.006 * S, 0.005 * S, billZoneD * 0.62, 0.0018 * S, 1, 2.4),
      matTrim
    );
    clipArm.position.set(slotX, clipY + 0.005 * S, clipRearZ + billZoneD * 0.31);
    clipArm.rotation.x = 0.06;
    const clipPad = makeMesh(
      `drawer_bill_clip_pad_${i + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(billSlotW * 0.54, 0.007 * S, 0.018 * S, 0.0025 * S, 1, 2.5)),
      matTrim
    );
    clipPad.position.set(slotX, clipY + 0.001 * S, clipRearZ + billZoneD * 0.58);
    drawerOff.add(clipArm, clipPad);
  }

  // 3. Optional Cash Contents (Banknote Stacks + Printed Top Bill Decal + Coin Stacks)
  if (hasCashContents) {
    const matNoteDecal = makeCanvasDecal('mat_banknote_face_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E5F2E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6F42';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#4B8E5C';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#3B7D4E';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.18, h * 0.26, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1D4A2B';
      ctx2d.font = 'bold 28px serif';
      ctx2d.fillText('100', 26, 52, 64);
      ctx2d.fillText('100', w - 82, h - 28, 64);
    }, { width: 192, height: 256, roughness: 0.78, metalness: 0.0 });

    for (let i = 0; i < L.billCols; i++) {
      const slotX = -innerW * 0.5 + (i + 0.5) * billSlotW;
      const stackH = (0.016 + (i % 2) * 0.006 + rand() * 0.004) * S;
      const noteW = billSlotW - 0.016 * S;
      const noteD = billZoneD - 0.022 * S;
      const billStack = markNamedPart(makeMesh(
        `cash_bill_stack_${i + 1}`,
        makeRoundedBox(noteW, stackH, noteD, 0.002 * S, 1, 2.6),
        billMats[i % billMats.length]
      ));
      billStack.position.set(slotX, L.trayFloorLocalY + stackH * 0.5 - 0.001 * S, billCenterZ);
      billStack.rotation.y = (rand() - 0.5) * 0.05;
      drawerOff.add(billStack);

      if (i === 0 || i === 2) {
        mountSurfaceDecal(`cash_bill_print_${i + 1}`, billStack, matNoteDecal, [noteW * 0.88, noteD * 0.88], {
          face: '+y',
          surfaceOffset: 0.0025 * S,
          parent: drawerOff
        });
      }
    }

    const coinMats = [matBrass, matTrim, matCopper, matBrass, matTrim];
    for (let ci = 0; ci < L.coinCols; ci++) {
      const cx = -innerW * 0.5 + (ci + 0.5) * coinSlotW;
      const rCoin = Math.min(coinSlotW * 0.34, 0.015 * S);
      const stackH = (0.014 + ((ci * 3) % 4) * 0.004) * S;
      const coinGeo = makeLatheProfile([
        [0, 0], [rCoin, 0], [rCoin, stackH], [rCoin * 0.92, stackH + 0.0015 * S], [0, stackH + 0.0015 * S]
      ], 12);
      const coinStack = makeMesh(`cash_coin_stack_${ci + 1}`, coinGeo, coinMats[ci % coinMats.length]);
      coinStack.position.set(cx - rCoin * 0.18, L.trayFloorLocalY - 0.001 * S, coinCenterZ - 0.006 * S);
      drawerOff.add(coinStack);

      const coinSide = makeMesh(`cash_coin_loose_${ci + 1}`, coinGeo, coinMats[(ci + 1) % coinMats.length]);
      coinSide.scale.set(0.86, 0.45, 0.86);
      coinSide.position.set(cx + rCoin * 0.35, L.trayFloorLocalY - 0.001 * S, coinCenterZ + 0.014 * S);
      coinSide.rotation.set(0.12 * (ci % 2 ? 1 : -1), ci * 0.7, 0.14);
      drawerOff.add(coinSide);
      coinGeo.dispose();
    }
  }

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.007 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, L.trayFloorLocalY + 0.025 * S, coinCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_cash_drawer_housing',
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