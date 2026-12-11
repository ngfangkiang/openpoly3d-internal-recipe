// Asset: cash_drawer_open | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Countertop POS cash drawer with prismatic sliding till, spring bill clips, banknotes, coins, key lock, and rear RJ11 I/O bay.

export const meta = {
  id: 'cash_drawer_open',
  name: 'Open POS Cash Drawer',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['openable_drawer', 'retail_pos', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['retail', 'cash_drawer', 'pos', 'checkout', 'money', 'shop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top non-slip steel deck for mounting a POS terminal, receipt printer, or barcode scanner',
    interior_socket: 'Inside the sliding till tray for cash bundles, receipts, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'clinical_ivory', 'retro_mint']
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
      default: 0.85,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Open POS Till',
      values: { colorway: 'matte_obsidian', accentColor: '', drawerWidth: 0.44, hasCashContents: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ivory Till',
      values: { colorway: 'clinical_ivory', accentColor: '', drawerWidth: 0.36, hasCashContents: false, openAmount: 0.35, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Retro Mint Cashbox',
      values: { colorway: 'retro_mint', accentColor: '', drawerWidth: 0.54, hasCashContents: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Shift Checkout',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', drawerWidth: 0.46, hasCashContents: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Audit Drawer',
      values: { colorway: 'clinical_ivory', accentColor: '#FF9E2C', drawerWidth: 0.50, hasCashContents: false, openAmount: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pos_touchscreen_terminal',
    'thermal_receipt_printer',
    'handheld_barcode_scanner',
    'retail_checkout_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'clinical_ivory', 'retro_mint'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drawerWidth = clamp(options.drawerWidth, 0.36, 0.54, 0.44);
  const hasCashContents = options.hasCashContents !== undefined ? Boolean(options.hasCashContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, drawerWidth, hasCashContents, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    matte_obsidian: { casing: '#2B313B', trim: '#3D4552', tray: '#23272F', rubber: '#1D2026', chrome: '#C6D1DC', brass: '#D9A74A', fob: '#C93B4B', led: '#3FB950' },
    clinical_ivory: { casing: '#E8E4DA', trim: '#C8C3B8', tray: '#343A44', rubber: '#474D57', chrome: '#B8C4D0', brass: '#D4A24C', fob: '#2F6FD6', led: '#00E5FF' },
    retro_mint:     { casing: '#6CA89A', trim: '#4B7D72', tray: '#2D343B', rubber: '#262B31', chrome: '#D0DBE5', brass: '#E2B354', fob: '#FF9E2C', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const caseW = drawerWidth * S;
  const caseH = 0.112 * S;
  const caseD = 0.42 * S;
  const footH = 0.016 * S;
  const wallT = 0.016 * S;
  const backT = 0.028 * S;
  const frontW = caseW - 0.014 * S;
  const frontH = caseH - 0.016 * S;
  const frontT = 0.020 * S;
  const trayW = caseW - wallT * 2 - 0.018 * S;
  const trayH = caseH - wallT * 2 - 0.012 * S;
  const trayD = caseD - backT - 0.036 * S;
  const trayWallT = 0.011 * S;
  const trayFloorThick = trayH * 0.20;
  const drawerCenterY = footH + caseH * 0.5;
  const drawerStroke = 0.29 * S;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, caseW, caseH, caseD, footH, wallT, backT,
    frontW, frontH, frontT, trayW, trayH, trayD, trayWallT, trayFloorThick,
    drawerCenterY, drawerStroke, smooth
  });

  const matCase = makeMat('mat_drawer_casing', 'primary_surface', {
    color: pal.casing, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.55,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_drawer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.22, hdrMetalness: 0.48
  });
  const matTray = makeMat('mat_drawer_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.76, metalness: 0.04
  });
  const matRubber = makeMat('mat_drawer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_drawer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_drawer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_drawer_copper', 'metal_hardware', {
    color: '#B86B43', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matFob = makeMat('mat_drawer_fob', 'cloth_accent', {
    color: pal.fob, roughness: 0.46, metalness: 0.04
  });
  const matBillGreen = makeMat('mat_bill_green', 'cloth_accent', { color: '#78A87A', roughness: 0.84, metalness: 0.0 });
  const matBillBlue  = makeMat('mat_bill_blue',  'cloth_accent', { color: '#6E95B8', roughness: 0.84, metalness: 0.0 });
  const matBillWarm  = makeMat('mat_bill_warm',  'cloth_accent', { color: '#C8A96E', roughness: 0.84, metalness: 0.0 });
  const matBillRose  = makeMat('mat_bill_rose',  'cloth_accent', { color: '#C4848B', roughness: 0.84, metalness: 0.0 });
  const matReceipt   = makeMat('mat_receipt_paper', 'cloth_accent', { color: '#F5F2EA', roughness: 0.86, metalness: 0.0 });
  const matLed = makeMat('mat_drawer_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drawer_casing) matByName.mat_drawer_casing.color.set(p.casing);
    if (matByName.mat_drawer_trim) matByName.mat_drawer_trim.color.set(p.trim);
    if (matByName.mat_drawer_tray) matByName.mat_drawer_tray.color.set(p.tray);
    if (matByName.mat_drawer_rubber) matByName.mat_drawer_rubber.color.set(p.rubber);
    if (matByName.mat_drawer_chrome) matByName.mat_drawer_chrome.color.set(p.chrome);
    if (matByName.mat_drawer_brass) matByName.mat_drawer_brass.color.set(p.brass);
    if (matByName.mat_drawer_fob) matByName.mat_drawer_fob.color.set(p.fob);
    if (matByName.mat_drawer_led) {
      matByName.mat_drawer_led.color.set(gHex);
      setDayEmissive(matByName.mat_drawer_led, gHex, 0.22);
      setNightEmissive(matByName.mat_drawer_led, gHex, 1.45);
    }
  });

  // 1. Primary Outer Steel Casing (Hollow Front Bay via upAxis: '+z')
  const caseGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.caseD - L.backT, 0.008 * S, { upAxis: '+z' })
  );
  const caseMesh = markNamedPart(makeMesh('cash_drawer_housing', caseGeo, matCase));
  caseMesh.position.set(0, L.drawerCenterY, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Top Non-Slip POS Mounting Pad & Side Trim Rails
  const topPadGeo = makeRoundedBox(L.caseW * 0.84, 0.008 * S, L.caseD * 0.80, 0.003 * S, 2, L.smooth);
  const topPad = markNamedPart(makeMesh('housing_top_pad', topPadGeo, matRubber));
  topPad.position.set(0, L.footH + L.caseH + 0.004 * S, -0.006 * S);
  animGroup.add(topPad);
  topPadGeo.dispose();

  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, L.caseD - 0.036 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const band = makeMesh(`housing_side_trim_${tag}`, sideBandGeo, matTrim);
    band.position.set(sx * (L.caseW * 0.5 + 0.003 * S), L.drawerCenterY, 0);
    animGroup.add(band);

    const innerRail = makeMesh(`housing_inner_rail_${tag}`, makeRoundedBox(0.010 * S, 0.024 * S, L.caseD - L.backT - 0.02 * S, 0.002 * S, 1, 2.6), matChrome);
    innerRail.position.set(sx * (L.caseW * 0.5 - L.wallT - 0.004 * S), L.drawerCenterY, 0.01 * S);
    animGroup.add(innerRail);
  }
  sideBandGeo.dispose();

  // 4 Rubber Feet (Closed Watertight Lathe)
  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, 0.004 * S], [rFoot * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`housing_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.044 * S), 0, sz * (L.caseD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Rear Service Bay & Cooling Louvers (BACK 3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.caseW * 0.42, L.caseH * 0.54, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('housing_rear_io_bay', rearBayGeo, matTrim));
  mountOnBounds(rearBay, caseMesh, '-z', 0.004 * S, [-L.caseW * 0.16, 0, 0], animGroup);
  rearBayGeo.dispose();

  const rjPort = makeMesh('rear_rj11_port', makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.002 * S, 1, 2.8), matRubber);
  rjPort.position.set(-L.caseW * 0.24, L.drawerCenterY, -L.caseD * 0.5 - 0.006 * S);
  const pwrJack = makeMesh('rear_power_jack', makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0, 0.014 * S]], 10), matChrome);
  pwrJack.rotation.x = -Math.PI * 0.5;
  pwrJack.position.set(-L.caseW * 0.14, L.drawerCenterY, -L.caseD * 0.5 - 0.004 * S);
  const cableBoot = makeMesh('rear_cable_grommet', makeLatheProfile([[0, 0], [0.011 * S, 0], [0.008 * S, 0.026 * S], [0.006 * S, 0.036 * S], [0, 0.036 * S]], 10), matRubber);
  cableBoot.rotation.x = -Math.PI * 0.5;
  cableBoot.position.set(-L.caseW * 0.05, L.drawerCenterY, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rjPort, pwrJack, cableBoot);

  const ventGeo = makeRoundedBox(L.caseW * 0.26, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, ventGeo, matTrim);
    slat.position.set(L.caseW * 0.22, L.drawerCenterY - 0.024 * S + vi * 0.016 * S, -L.caseD * 0.5 - 0.003 * S);
    animGroup.add(slat);
  }
  ventGeo.dispose();

  // 3. Prismatic Sliding Drawer Assembly (Zeroed Rest Pose + Offset Group)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerCenterY, L.caseD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  // Front Steel Faceplate
  const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frontW, L.frontH, L.frontT, 0.008 * S, 2, L.smooth));
  const frontMesh = markNamedPart(makeMesh('drawer_front_panel', frontGeo, matCase));
  frontMesh.position.set(0, 0, L.frontT * 0.5);
  drawerOff.add(frontMesh);
  frontGeo.dispose();

  // Twin Check / Media Insertion Slots + Finger Pull Recess
  const slotBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.26, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const slotHoleGeo = makeRoundedBox(L.frontW * 0.22, 0.006 * S, 0.006 * S, 0.001 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bezel = makeMesh(`front_media_bezel_${tag}`, slotBezelGeo, matTrim);
    bezel.position.set(sx * (L.frontW * 0.28), L.frontH * 0.16, L.frontT + 0.002 * S);
    const hole = makeMesh(`front_media_slot_${tag}`, slotHoleGeo, matRubber);
    hole.position.set(sx * (L.frontW * 0.28), L.frontH * 0.16, L.frontT + 0.005 * S);
    drawerOff.add(bezel, hole);
  }
  slotBezelGeo.dispose();
  slotHoleGeo.dispose();

  const pullHandle = makeMesh('drawer_front_pull', bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.26, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matChrome);
  pullHandle.position.set(0, -L.frontH * 0.30, L.frontT + 0.006 * S);
  drawerOff.add(pullHandle);

  // 3-Position Key Lock Cylinder + Brass Key & Fob (Hero Asymmetry)
  const rLock = 0.015 * S;
  const lockBezelGeo = makeLatheProfile([[0, 0], [rLock, 0], [rLock, 0.008 * S], [rLock * 0.82, 0.011 * S], [0, 0.011 * S]], 14);
  const lockCyl = markNamedPart(makeMesh('drawer_key_lock', lockBezelGeo, matChrome));
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(0, L.frontH * 0.12, L.frontT - 0.001 * S);
  drawerOff.add(lockCyl);
  lockBezelGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.005 * S, 0.004 * S, 1, 2.5));
  const keyBladeGeo = makeRoundedBox(0.008 * S, 0.003 * S, 0.018 * S, 0.001 * S, 1, 2.8);
  const keyGroup = makeOffsetGroup(drawerOff, 'drawer_key_group', { rot: [0, 0, -0.32], pos: [0, L.frontH * 0.12, L.frontT + 0.010 * S] });
  const keyBlade = makeMesh('drawer_key_blade', keyBladeGeo, matBrass);
  keyBlade.position.set(0, 0, 0.007 * S);
  const keyBow = markNamedPart(makeMesh('drawer_key_bow', keyBowGeo, matBrass));
  keyBow.position.set(0, 0, 0.022 * S);
  keyBow.rotation.y = Math.PI * 0.5;
  const keyFob = makeMesh('drawer_key_fob', makeRoundedBox(0.006 * S, 0.026 * S, 0.018 * S, 0.003 * S, 1, 2.4), matFob);
  keyFob.position.set(0.003 * S, -0.020 * S, 0.036 * S);
  keyFob.rotation.set(0.24, 0.15, 0.18);
  keyGroup.add(keyBlade, keyBow, keyFob);
  keyBowGeo.dispose();
  keyBladeGeo.dispose();

  // Status LED Indicator Pill (Day/Night Emissive Affordance)
  const ledMesh = markNamedPart(makeMesh('drawer_status_led', makeRoundedBox(0.016 * S, 0.007 * S, 0.006 * S, 0.003 * S, 1, 2.6), matLed, false));
  ledMesh.position.set(L.frontW * 0.08, L.frontH * 0.12, L.frontT + 0.002 * S);
  drawerOff.add(ledMesh);

  // Front Brand Plate Decal
  const matFrontBadge = makeCanvasDecal('mat_pos_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POS-400 PRO', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('drawer_front_badge', frontMesh, matFrontBadge, [0.095 * S, 0.022 * S], {
    face: '+z',
    offsetUV: [-L.frontW * 0.28, -L.frontH * 0.24],
    surfaceOffset: 0.004 * S,
    parent: drawerOff
  });

  // 4. Hollow Sliding Till Tray (upAxis: '+y' for True Interior Cavity)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWallT, L.trayH * 0.80, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drawer_till_tray', trayGeo, matTray));
  trayMesh.position.set(0, -0.003 * S, -L.trayD * 0.5);
  drawerOff.add(trayMesh);
  trayGeo.dispose();

  // Telescoping Steel Slide Rails on Left & Right Tray Flanks
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, L.trayD + 0.012 * S, 0.002 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`drawer_slide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome);
    rail.position.set(sx * (L.trayW * 0.5 + 0.004 * S), -0.002 * S, -L.trayD * 0.5 - 0.006 * S);
    drawerOff.add(rail);
  }
  railGeo.dispose();

  // Interior Layout Coordinates inside Tray
  const innerW = L.trayW - L.trayWallT * 2;
  const innerD = L.trayD - L.trayWallT * 2;
  const trayFloorY = -0.003 * S - L.trayH * 0.5 + L.trayFloorThick;
  const divH = L.trayH * 0.72;
  const divY = trayFloorY + divH * 0.5 - 0.002 * S;
  const coinZoneD = innerD * 0.34;
  const billZoneD = innerD - coinZoneD - 0.008 * S;
  const midDivZ = -L.trayWallT - coinZoneD;

  // Transverse Divider (Separating Front Coin Wells from Rear Bill Bays)
  const transDiv = makeMesh('till_divider_transverse', makeRoundedBox(innerW + 0.004 * S, divH, 0.008 * S, 0.002 * S, 1, 2.6), matTray);
  transDiv.position.set(0, divY, midDivZ);
  drawerOff.add(transDiv);

  // 4 Bill Bays (3 Longitudinal Dividers + 4 Spring-Loaded Chrome Clips)
  const billCount = 4;
  const billBayW = innerW / billCount;
  const billCenterZ = midDivZ - 0.004 * S - billZoneD * 0.5;
  const billDivGeo = makeRoundedBox(0.007 * S, divH, billZoneD + 0.004 * S, 0.002 * S, 1, 2.6);
  for (let i = 1; i < billCount; i++) {
    const dx = -innerW * 0.5 + i * billBayW;
    const div = makeMesh(`till_bill_divider_${i}`, billDivGeo, matTray);
    div.position.set(dx, divY, billCenterZ);
    drawerOff.add(div);
  }
  billDivGeo.dispose();

  // 5 Coin Wells (4 Longitudinal Dividers + Curved Scoop Ramps)
  const coinCount = 5;
  const coinBayW = innerW / coinCount;
  const coinCenterZ = -L.trayWallT - coinZoneD * 0.5;
  const coinDivGeo = makeRoundedBox(0.006 * S, divH * 0.90, coinZoneD + 0.004 * S, 0.002 * S, 1, 2.6);
  for (let i = 1; i < coinCount; i++) {
    const dx = -innerW * 0.5 + i * coinBayW;
    const div = makeMesh(`till_coin_divider_${i}`, coinDivGeo, matTray);
    div.position.set(dx, trayFloorY + divH * 0.44, coinCenterZ);
    drawerOff.add(div);
  }
  coinDivGeo.dispose();

  // Curved Coin Scoop Ramp along Front of Coin Wells
  const scoopRamp = makeMesh('till_coin_scoop_ramp', makeRoundedBox(innerW - 0.006 * S, 0.012 * S, coinZoneD * 0.42, 0.004 * S, 1, 2.4), matTrim);
  scoopRamp.position.set(0, trayFloorY + 0.004 * S, -L.trayWallT - coinZoneD * 0.16);
  scoopRamp.rotation.x = 0.34;
  drawerOff.add(scoopRamp);

  // Bill Stacks, Spring Clips, Coin Stacks & Receipt Slip
  const billMats = [matBillGreen, matBillBlue, matBillWarm, matBillRose];
  const billLabels = ['$1', '$5', '$10', '$20'];
  const billColors = ['#2E5B34', '#264B6E', '#7A5B22', '#7D3540'];
  const billHeights = [0.018 * S, 0.024 * S, 0.020 * S, 0.014 * S];
  const clipPadGeo = makeRoundedBox(billBayW * 0.52, 0.007 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  const clipHingeGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6);

  for (let bi = 0; bi < billCount; bi++) {
    const bx = -innerW * 0.5 + (bi + 0.5) * billBayW;
    const stackH = hasCashContents ? billHeights[bi] : 0;

    if (hasCashContents) {
      const bW = billBayW - 0.014 * S;
      const bD = billZoneD - 0.020 * S;
      const stackGeo = makeRoundedBox(bW, stackH, bD, 0.002 * S, 1, 2.8);
      const stackMesh = markNamedPart(makeMesh(`bill_stack_${bi + 1}`, stackGeo, billMats[bi]));
      stackMesh.position.set(bx, trayFloorY + stackH * 0.5, billCenterZ);
      stackMesh.rotation.y = (bi % 2 === 0 ? 1 : -1) * 0.025;
      drawerOff.add(stackMesh);
      stackGeo.dispose();

      const labelTxt = billLabels[bi];
      const inkHex = billColors[bi];
      const matBillDecal = makeCanvasDecal(`mat_bill_decal_${bi + 1}`, (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = inkHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = inkHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(labelTxt, w * 0.5, h * 0.52, w - 36);
      }, { width: 128, height: 256, roughness: 0.84, metalness: 0.0 });
      mountSurfaceDecal(`bill_top_print_${bi + 1}`, stackMesh, matBillDecal, [bW * 0.88, bD * 0.88], {
        face: '+y',
        surfaceOffset: 0.0025 * S,
        parent: drawerOff
      });
    }

    // Spring-Loaded Chrome Bill Weight Clip (Always Present; Rests on Bills or Floor)
    const hingeZ = -L.trayD + L.trayWallT + 0.010 * S;
    const hingeY = trayFloorY + divH * 0.72;
    const padY = trayFloorY + stackH + 0.005 * S;
    const padZ = billCenterZ + billZoneD * 0.14;

    const clipBase = makeMesh(`bill_clip_hinge_${bi + 1}`, clipHingeGeo, matChrome);
    clipBase.position.set(bx, hingeY, hingeZ);
    const clipPad = makeMesh(`bill_clip_pad_${bi + 1}`, clipPadGeo, matRubber);
    clipPad.position.set(bx, padY, padZ);
    drawerOff.add(clipBase, clipPad);

    makeStrutBetween(
      `bill_clip_arm_${bi + 1}`,
      [bx, hingeY, hingeZ],
      [bx, padY + 0.003 * S, padZ - 0.004 * S],
      0.0035 * S,
      matChrome,
      { parent: drawerOff, embed: 0.004 * S }
    );
  }
  clipPadGeo.dispose();
  clipHingeGeo.dispose();

  // Coin Stacks & Printed Receipt Slip (when hasCashContents === true)
  if (hasCashContents) {
    const coinDefs = [
      { mat: matBrass,  rCoin: 0.014 * S, h: 0.022 * S },
      { mat: matChrome, rCoin: 0.013 * S, h: 0.028 * S },
      { mat: matChrome, rCoin: 0.011 * S, h: 0.018 * S },
      { mat: matCopper, rCoin: 0.012 * S, h: 0.024 * S },
      { mat: matBrass,  rCoin: 0.010 * S, h: 0.015 * S }
    ];
    for (let ci = 0; ci < coinCount; ci++) {
      const def = coinDefs[ci];
      const cx = -innerW * 0.5 + (ci + 0.5) * coinBayW;
      const coinGeo = makeLatheProfile([
        [0, 0], [def.rCoin, 0], [def.rCoin, def.h], [def.rCoin * 0.92, def.h + 0.001 * S], [0, def.h + 0.001 * S]
      ], 12);
      const stackA = makeMesh(`coin_stack_${ci + 1}_a`, coinGeo, def.mat);
      stackA.position.set(cx - def.rCoin * 0.35, trayFloorY, coinCenterZ - 0.010 * S);
      const stackB = makeMesh(`coin_stack_${ci + 1}_b`, coinGeo, def.mat);
      stackB.position.set(cx + def.rCoin * 0.42, trayFloorY, coinCenterZ + 0.012 * S);
      stackB.scale.y = 0.65;
      drawerOff.add(stackA, stackB);
      coinGeo.dispose();
    }

    // Printed Paper Receipt Slip Tucked Over Left Bill Bay
    const receiptW = billBayW * 0.72;
    const receiptD = billZoneD * 0.56;
    const receiptMesh = makeMesh('pos_receipt_slip', makeRoundedBox(receiptW, 0.002 * S, receiptD, 0.0005 * S, 1, 2.8), matReceipt);
    receiptMesh.position.set(-innerW * 0.5 + billBayW * 0.5, trayFloorY + billHeights[0] + 0.012 * S, billCenterZ - 0.015 * S);
    receiptMesh.rotation.set(0.04, 0.14, -0.03);
    drawerOff.add(receiptMesh);

    const matReceiptDecal = makeCanvasDecal('mat_receipt_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5F2EA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2B313B';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('RECEIPT #0482', w * 0.5, 36, w - 20);
      ctx2d.fillRect(18, 54, w - 36, 3);
      ctx2d.font = '16px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('ITEM A   12.50', 18, 86, w - 36);
      ctx2d.fillText('ITEM B    8.00', 18, 114, w - 36);
      ctx2d.fillRect(18, 134, w - 36, 2);
      ctx2d.font = 'bold 18px monospace';
      ctx2d.fillText('TOTAL    20.50', 18, 166, w - 36);
    }, { width: 160, height: 224, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('pos_receipt_print', receiptMesh, matReceiptDecal, [receiptW * 0.90, receiptD * 0.90], {
      face: '+y',
      surfaceOffset: 0.002 * S,
      parent: drawerOff
    });
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.footH + L.caseH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, trayFloorY + 0.018 * S, billCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(caseMesh, {
    name: 'col_cash_drawer_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_cash_drawer_till',
    type: 'box',
    parentNode: drawerOff,
    layer: 'mechanism'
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