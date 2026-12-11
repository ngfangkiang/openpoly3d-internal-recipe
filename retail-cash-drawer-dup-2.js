// Asset: retail_cash_drawer | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide)
// Heavy-duty POS retail cash drawer with sliding 4-bill/5-coin till, key lock & rear I/O bay

export const meta = {
  id: 'retail_cash_drawer',
  name: 'Retail Cash Drawer',
  pack: 'retail_shop',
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
  affordances: ['placeable_tabletop', 'openable_drawer', 'retail_pos_hardware', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'cash_drawer', 'pos', 'checkout', 'register', 'counter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of cash drawer housing for stacking a POS monitor, receipt printer, or card terminal',
    interior_socket: 'Inside sliding cash till tray for bills, coins, or receipt pickups',
    slot_1: 'Rear RJ12/POS cable port for connecting a receipt printer or checkout terminal'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'clinical_white', 'stainless_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drawerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.50,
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
      label: 'Obsidian POS Drawer',
      values: { colorway: 'matte_obsidian', accentColor: '', drawerWidth: 0.42, hasCashContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Till',
      values: { colorway: 'clinical_white', accentColor: '', drawerWidth: 0.36, hasCashContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Full Register',
      values: { colorway: 'stainless_pro', accentColor: '', drawerWidth: 0.50, hasCashContents: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Checkout',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', drawerWidth: 0.44, hasCashContents: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Boutique White Open Till',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', drawerWidth: 0.48, hasCashContents: false, openAmount: 0.40, nightMode: false, scale: 1.10 }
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
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'clinical_white', 'stainless_pro'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drawerWidth = clamp(options.drawerWidth, 0.36, 0.50, 0.42);
  const hasCashContents = options.hasCashContents !== undefined ? Boolean(options.hasCashContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.40, 1.0);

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
    matte_obsidian: { body: '#2B3038', trim: '#434B57', steel: '#B8C4D0', tray: '#1F232A', rubber: '#181B20', led: '#3FB950', bodyRough: 0.44, bodyMetal: 0.24 },
    clinical_white: { body: '#E8EDF2', trim: '#C6D0DA', steel: '#B2BECB', tray: '#2D333D', rubber: '#22262E', led: '#00E5FF', bodyRough: 0.38, bodyMetal: 0.08 },
    stainless_pro:  { body: '#8C97A4', trim: '#4E5763', steel: '#CDD6E0', tray: '#232830', rubber: '#1A1E24', led: '#FF9E2C', bodyRough: 0.28, bodyMetal: 0.52 }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const cabW = drawerWidth * S;
  const cabH = 0.108 * S;
  const cabD = 0.42 * S;
  const footH = 0.016 * S;
  const wallT = 0.018 * S;
  const deckH = 0.010 * S;
  const trayW = cabW - wallT * 2.5;
  const trayH = cabH - wallT * 1.9;
  const trayD = cabD - wallT * 2.1;
  const drawerStroke = trayD * 0.72;
  const cabTopY = footH + cabH + deckH;
  const rFoot = 0.020 * S;
  const rLock = 0.014 * S;
  const rBolt = 0.0055 * S;
  const rCoin = 0.014 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, wallT, deckH,
    trayW, trayH, trayD, drawerStroke, cabTopY,
    rFoot, rLock, rBolt, rCoin
  });

  const matBody = makeMat('mat_drawer_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: Math.min(0.88, pal.bodyMetal + 0.32),
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_drawer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.45
  });
  const matSteel = makeMat('mat_drawer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_drawer_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.64, metalness: 0.04
  });
  const matRubber = makeMat('mat_drawer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_drawer_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBillGreen = makeMat('mat_cash_bill_green', 'cloth_accent', { color: '#589C68', roughness: 0.84, metalness: 0.0 });
  const matBillBlue = makeMat('mat_cash_bill_blue', 'cloth_accent', { color: '#5D8BB8', roughness: 0.84, metalness: 0.0 });
  const matBillAmber = makeMat('mat_cash_bill_amber', 'cloth_accent', { color: '#C89B54', roughness: 0.84, metalness: 0.0 });
  const matBillCoral = makeMat('mat_cash_bill_coral', 'cloth_accent', { color: '#B86A6A', roughness: 0.84, metalness: 0.0 });
  const matCoinGold = makeMat('mat_cash_coin_gold', 'metal_hardware', { color: '#E2B448', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matCoinSilver = makeMat('mat_cash_coin_silver', 'metal_hardware', { color: '#C4CDD6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drawer_body) {
      matByName.mat_drawer_body.color.set(p.body);
      setBasePbr(matByName.mat_drawer_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: Math.min(0.88, p.bodyMetal + 0.32) });
    }
    if (matByName.mat_drawer_trim) matByName.mat_drawer_trim.color.set(p.trim);
    if (matByName.mat_drawer_steel) matByName.mat_drawer_steel.color.set(p.steel);
    if (matByName.mat_drawer_tray) matByName.mat_drawer_tray.color.set(p.tray);
    if (matByName.mat_drawer_rubber) matByName.mat_drawer_rubber.color.set(p.rubber);
    if (matByName.mat_drawer_led) {
      matByName.mat_drawer_led.color.set(gHex);
      setDayEmissive(matByName.mat_drawer_led, gHex, 0.35);
      setNightEmissive(matByName.mat_drawer_led, gHex, 1.45);
    }
  });

  // 1. Primary Cabinet Shell (hollow +Z front cavity for sliding drawer)
  const cabShellGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD - L.wallT * 1.4, 0.008 * S, { upAxis: '+z' });
  const cabShell = markNamedPart(makeMesh('cash_cabinet_shell', cabShellGeo, matBody));
  cabShell.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabShell);
  cabShellGeo.dispose();

  // Reinforced Top Deck + Anti-Slip POS Pads
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.014 * S, L.deckH, L.cabD - 0.014 * S, 0.004 * S, 2, 2.5));
  const topDeck = markNamedPart(makeMesh('cash_top_deck', topDeckGeo, matTrim));
  topDeck.position.set(0, L.footH + L.cabH + L.deckH * 0.5 - 0.002 * S, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const padGeo = makeRoundedBox(L.cabW * 0.34, 0.004 * S, L.cabD * 0.66, 0.002 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const pad = makeMesh(`cash_top_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matRubber);
    pad.position.set(sgn * L.cabW * 0.24, L.cabTopY, 0.01 * S);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 4 Rubber Feet + Side Trim Ribs + Fastener Bolts
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.84, L.footH], [0, L.footH]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.72], [L.rFoot * 1.06, L.footH * 0.72],
    [L.rFoot * 1.06, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.044 * S);
      const fz = sz * (L.cabD * 0.5 - 0.048 * S);
      const foot = makeMesh(`cash_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`cash_foot_collar_${tag}`, footCollarGeo, matSteel);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.018 * S, L.cabD - 0.04 * S, 0.003 * S, 1, 2.5));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.004 * S], [L.rBolt * 0.65, 0.006 * S], [0, 0.006 * S]
  ], 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rib = makeMesh(`cash_side_rib_${tag}`, sideRibGeo, matTrim);
    rib.position.set(sgn * (L.cabW * 0.5 + 0.003 * S), L.footH + L.cabH * 0.5, 0);
    animGroup.add(rib);

    for (const [bIdx, bz] of [[1, -L.cabD * 0.36], [2, L.cabD * 0.36]]) {
      const bolt = makeMesh(`cash_side_bolt_${tag}_${bIdx}`, boltGeo, matSteel);
      bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bolt.position.set(sgn * (L.cabW * 0.5 + 0.006 * S), L.footH + L.cabH * 0.5, bz);
      animGroup.add(bolt);
    }
  }
  sideRibGeo.dispose();
  boltGeo.dispose();

  // 2. Rear Service Panel (-Z detail: I/O bay, RJ12 jack, louvers, release tab, spec decal)
  const rearBayGeo = makeRecessedPanel(0.14 * S, 0.056 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('cash_rear_io_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + L.cabH * 0.48, -L.cabD * 0.5 - 0.007 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rj12Port = makeMesh('cash_rear_rj12_port', makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.5), matRubber);
  rj12Port.position.set(-0.022 * S, L.footH + L.cabH * 0.48, -L.cabD * 0.5 - 0.010 * S);
  const kensington = makeMesh('cash_rear_kensington', makeRoundedBox(0.016 * S, 0.010 * S, 0.010 * S, 0.002 * S, 1, 2.5), matSteel);
  kensington.position.set(0.032 * S, L.footH + L.cabH * 0.48, -L.cabD * 0.5 - 0.010 * S);
  const releaseTab = makeMesh('cash_rear_release_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5)), matSteel);
  releaseTab.position.set(0, L.footH + 0.014 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rj12Port, kensington, releaseTab);

  const louverGeo = makeRoundedBox(0.068 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const vent = makeMesh(`cash_rear_vent_${i + 1}`, louverGeo, matRubber);
    vent.position.set(-L.cabW * 0.30, L.footH + L.cabH * (0.30 + i * 0.20), -L.cabD * 0.5 - 0.003 * S);
    animGroup.add(vent);
  }
  louverGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('POS-420 HEAVY DUTY', 18, 36, w - 36);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('24V DC  RJ12 TRIGGER', 18, 64, w - 36);
    ctx2d.fillText('S/N: OP3D-9042-MY', 18, 92, w - 36);
    for (let b = 0; b < 18; b++) {
      ctx2d.fillRect(18 + b * 11, 102, b % 3 === 0 ? 6 : 3, 14);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('cash_rear_spec_plate', cabShell, matRearSpecDecal, [0.10 * S, 0.050 * S], {
    face: '-z',
    offsetUV: [-L.cabW * 0.30, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Sliding Drawer Mechanism (prismatic_slide along +Z)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.footH + L.cabH * 0.5, L.cabD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  // Telescopic Steel Slide Rails
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.026 * S, L.trayD * 0.96, 0.002 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`drawer_slide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
    rail.position.set(sgn * (L.trayW * 0.5 + 0.005 * S), 0, -L.trayD * 0.5 - 0.008 * S);
    drawerOff.add(rail);
  }
  railGeo.dispose();

  // Upward-Opening Hollow Cash Till Tray
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.80, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drawer_till_tray', trayGeo, matTray));
  trayMesh.position.set(0, -0.002 * S, -L.trayD * 0.5 - 0.008 * S);
  drawerOff.add(trayMesh);
  trayGeo.dispose();

  // Internal Dividers: 4 Rear Bill Bays + 5 Front Coin Cups
  const innerW = L.trayW - 0.024 * S;
  const innerD = L.trayD - 0.024 * S;
  const trayFloorY = -L.trayH * 0.34;
  const divH = L.trayH * 0.68;
  const midDivZ = -L.trayD * 0.42;

  const midDiv = makeMesh('drawer_mid_divider', makeRoundedBox(innerW, divH, 0.010 * S, 0.002 * S, 1, 2.5), matTray);
  midDiv.position.set(0, trayFloorY + divH * 0.5, midDivZ);
  drawerOff.add(midDiv);

  const billBayD = (L.trayD - 0.024 * S) * 0.56;
  const billCenterZ = midDivZ - billBayD * 0.5 - 0.004 * S;
  const billSlotW = innerW / 4;
  const billDivGeo = makeRoundedBox(0.008 * S, divH, billBayD, 0.002 * S, 1, 2.5);
  for (let i = 1; i <= 3; i++) {
    const bx = -innerW * 0.5 + billSlotW * i;
    const bDiv = makeMesh(`drawer_bill_div_${i}`, billDivGeo, matTray);
    bDiv.position.set(bx, trayFloorY + divH * 0.5, billCenterZ);
    drawerOff.add(bDiv);
  }
  billDivGeo.dispose();

  const coinBayD = (L.trayD - 0.024 * S) * 0.36;
  const coinCenterZ = midDivZ + coinBayD * 0.5 + 0.004 * S;
  const coinSlotW = innerW / 5;
  const coinDivGeo = makeRoundedBox(0.007 * S, divH * 0.85, coinBayD, 0.002 * S, 1, 2.5);
  for (let i = 1; i <= 4; i++) {
    const cx = -innerW * 0.5 + coinSlotW * i;
    const cDiv = makeMesh(`drawer_coin_div_${i}`, coinDivGeo, matTray);
    cDiv.position.set(cx, trayFloorY + divH * 0.425, coinCenterZ);
    drawerOff.add(cDiv);
  }
  coinDivGeo.dispose();

  // 4 Spring-Loaded Steel Bill Clips
  const clipArmGeo = makeTaperedTube(
    [[0, 0.008 * S, -billBayD * 0.44], [0, 0.016 * S, -billBayD * 0.12], [0, 0.006 * S, billBayD * 0.24]],
    [0.0032 * S, 0.0030 * S, 0.0028 * S], 10, 6, { profile: 'round' }
  );
  const clipPadGeo = makeRoundedBox(billSlotW * 0.44, 0.007 * S, 0.018 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const bx = -innerW * 0.5 + billSlotW * (i + 0.5);
    const clipY = trayFloorY + (hasCashContents ? 0.022 * S : 0.008 * S);
    const arm = makeMesh(`drawer_bill_clip_arm_${i + 1}`, clipArmGeo, matSteel);
    arm.position.set(bx, clipY, billCenterZ);
    const pad = makeMesh(`drawer_bill_clip_pad_${i + 1}`, clipPadGeo, matRubber);
    pad.position.set(bx, clipY + 0.005 * S, billCenterZ + billBayD * 0.24);
    drawerOff.add(arm, pad);
  }
  clipArmGeo.dispose();
  clipPadGeo.dispose();

  // Conditional Cash Contents: Banknote Stacks & Coin Piles
  if (hasCashContents) {
    const billMats = [matBillGreen, matBillBlue, matBillAmber, matBillCoral];
    const billStackGeo = makeRoundedBox(billSlotW * 0.78, 0.016 * S, billBayD * 0.80, 0.003 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
      const bx = -innerW * 0.5 + billSlotW * (i + 0.5);
      const stack = markNamedPart(makeMesh(`cash_bill_stack_${i + 1}`, billStackGeo, billMats[i]));
      stack.position.set(bx, trayFloorY + 0.010 * S, billCenterZ);
      stack.rotation.y = (i % 2 === 0 ? 1 : -1) * 0.03;
      drawerOff.add(stack);
    }
    billStackGeo.dispose();

    const coinStackGeo = makeLatheProfile([
      [0, 0], [L.rCoin, 0], [L.rCoin, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (let i = 0; i < 5; i++) {
      const cx = -innerW * 0.5 + coinSlotW * (i + 0.5);
      const coinMat = i % 2 === 0 ? matCoinGold : matCoinSilver;
      const pileA = makeMesh(`cash_coin_pile_${i + 1}a`, coinStackGeo, coinMat);
      pileA.position.set(cx - 0.009 * S, trayFloorY + 0.002 * S, coinCenterZ - 0.008 * S);
      const pileB = makeMesh(`cash_coin_pile_${i + 1}b`, coinStackGeo, coinMat);
      pileB.position.set(cx + 0.010 * S, trayFloorY + 0.002 * S, coinCenterZ + 0.010 * S);
      pileB.scale.set(0.86, 0.72, 0.86);
      drawerOff.add(pileA, pileB);
    }
    coinStackGeo.dispose();
  }

  // 4. Front Drawer Faceplate, Media Deposit Slots, Key Lock & Status LED
  const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.006 * S, L.cabH - 0.006 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const frontMesh = markNamedPart(makeMesh('drawer_front_panel', frontGeo, matBody));
  frontMesh.position.set(0, 0, 0.002 * S);
  drawerOff.add(frontMesh);
  frontGeo.dispose();

  const slotBezelGeo = makeRecessedPanel(L.cabW * 0.25, 0.018 * S, 0.012 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '+z' });
  for (const sgn of [-1, 1]) {
    const slotBezel = makeMesh(`drawer_media_slot_${sgn > 0 ? 'l' : 'r'}`, slotBezelGeo, matTrim);
    slotBezel.position.set(sgn * L.cabW * 0.28, -L.cabH * 0.14, 0.012 * S);
    drawerOff.add(slotBezel);
  }
  slotBezelGeo.dispose();

  // Center Cylindrical Key Lock + Key Grip
  const lockBezelGeo = makeLatheProfile([
    [0, 0], [L.rLock * 1.18, 0], [L.rLock * 1.18, 0.006 * S], [L.rLock * 0.96, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const lockBarrelGeo = makeLatheProfile([
    [0, 0], [L.rLock * 0.78, 0], [L.rLock * 0.78, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const lockBezel = markNamedPart(makeMesh('drawer_lock_bezel', lockBezelGeo, matSteel));
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(0, 0.002 * S, 0.011 * S);
  const lockBarrel = makeMesh('drawer_lock_cylinder', lockBarrelGeo, matTrim);
  lockBarrel.rotation.x = Math.PI * 0.5;
  lockBarrel.position.set(0, 0.002 * S, 0.012 * S);
  const keySlot = makeMesh('drawer_key_slot', makeRoundedBox(0.004 * S, 0.014 * S, 0.006 * S, 0.001 * S, 1, 2.4), matRubber);
  keySlot.position.set(0, 0.002 * S, 0.025 * S);
  const keyGrip = makeMesh('drawer_key_fob', bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.024 * S, 0.024 * S, 0.003 * S, 1, 2.4)), matSteel);
  keyGrip.position.set(0, 0.002 * S, 0.036 * S);
  keyGrip.rotation.z = openAmount > 0.05 ? Math.PI * 0.25 : 0;
  drawerOff.add(lockBezel, lockBarrel, keySlot, keyGrip);
  lockBezelGeo.dispose();
  lockBarrelGeo.dispose();

  // Localized Power/Unlock Status LED Pill
  const ledMesh = markNamedPart(makeMesh('drawer_status_led', makeRoundedBox(0.018 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matLed, false));
  ledMesh.position.set(L.cabW * 0.11, 0.002 * S, 0.014 * S);
  drawerOff.add(ledMesh);

  // Front Brand Badge Decal
  const matFrontBadge = makeCanvasDecal('mat_front_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MYPOS PRO', 24, 42, w - 48);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('drawer_front_badge', frontMesh, matFrontBadge, [0.095 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [-L.cabW * 0.28, L.cabH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: drawerOff
  });

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.cabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, trayFloorY + 0.018 * S, -L.trayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-0.022 * S, L.footH + L.cabH * 0.48, -L.cabD * 0.5 - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cash_drawer_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_cash_drawer_tray',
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