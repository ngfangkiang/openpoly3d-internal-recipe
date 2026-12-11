// Asset: retro_cash_register | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized tabletop retro cash register with sliding cash drawer, angled mechanical keypad,
// dual-sided LED display hood, pop-up sale flag, and toggleable thermal receipt printer + side crank.

export const meta = {
  id: 'retro_cash_register',
  name: 'Retro Cash Register',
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
  affordances: ['placeable_tabletop', 'openable_drawer', 'interactive_keypad', 'customizable_colorway'],
  sceneTags: ['retro', 'cash_register', 'shop', 'retail', 'pos', 'countertop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding cash drawer for bills, coins, or small key pickups',
    top_stack: 'Top display hood deck for stacking a service bell, tip jar, or tabletop sign',
    slot_1: 'Side counter dock for a handheld barcode scanner or receipt pen'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'brass_antique', 'cream_pos']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    hasReceiptPrinter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawerOpen: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Diner Register',
      values: { colorway: 'mint_retro', accentColor: '', bodyWidth: 0.46, hasReceiptPrinter: true, drawerOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter POS',
      values: { colorway: 'cream_pos', accentColor: '', bodyWidth: 0.38, hasReceiptPrinter: false, drawerOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Brass Till',
      values: { colorway: 'brass_antique', accentColor: '', bodyWidth: 0.58, hasReceiptPrinter: true, drawerOpen: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Open Till',
      values: { colorway: 'mint_retro', accentColor: '#00E5FF', bodyWidth: 0.48, hasReceiptPrinter: true, drawerOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Brass Register',
      values: { colorway: 'brass_antique', accentColor: '#FF9E2C', bodyWidth: 0.52, hasReceiptPrinter: false, drawerOpen: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_barcode_scanner',
    'brass_service_bell',
    'ceramic_tip_jar',
    'retro_credit_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'brass_antique', 'cream_pos'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.38, 0.58, 0.46);
  const hasReceiptPrinter = options.hasReceiptPrinter !== undefined ? Boolean(options.hasReceiptPrinter) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasReceiptPrinter, drawerOpen, nightMode, scale: scaleVal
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
    mint_retro:    { body: '#63B8AE', trim: '#2E3540', metal: '#D4A24C', keyLight: '#FFF6E5', keyRed: '#D1495B', keyGreen: '#3B8C5A', wood: '#8C5A34', led: '#00E5FF', bill: '#77A876' },
    brass_antique: { body: '#4D3B32', trim: '#282321', metal: '#E0AE4C', keyLight: '#F4E8D1', keyRed: '#C93B4B', keyGreen: '#4A8C5C', wood: '#6E4726', led: '#FF9E2C', bill: '#6E9A70' },
    cream_pos:     { body: '#E5DAC6', trim: '#3B424D', metal: '#B8C4D0', keyLight: '#FFFDF7', keyRed: '#D64550', keyGreen: '#2F8F63', wood: '#9C6B3F', led: '#4CFF9E', bill: '#72A67A' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const baseD = 0.42 * S;
  const footH = 0.022 * S;
  const baseH = 0.116 * S;
  const deckY = footH + baseH;
  const drawerSlideMax = baseD * 0.56;
  const drawerW = bodyW - 0.060 * S;
  const drawerH = baseH - 0.036 * S;
  const drawerD = baseD * 0.78;
  const upperW = bodyW * 0.90;
  const upperHalfD = baseD * 0.44;
  const dispW = upperW * 0.78;
  const dispH = 0.086 * S;
  const dispD = 0.118 * S;
  const dispCenterY = deckY + 0.258 * S;
  const dispCenterZ = -upperHalfD * 0.56;
  const displayTopY = dispCenterY + dispH * 0.5 + 0.012 * S;
  const keySlopeAngle = Math.atan2(0.098, upperHalfD - 0.036);
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const L = strictLayout({
    S, bodyW, baseD, footH, baseH, deckY,
    drawerSlideMax, drawerW, drawerH, drawerD,
    upperW, upperHalfD, dispW, dispH, dispD,
    dispCenterY, dispCenterZ, displayTopY, keySlopeAngle,
    hasReceiptPrinter
  });

  const matBody = makeMat('mat_reg_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.10, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_reg_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_reg_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeyLight = makeMat('mat_reg_key_light', 'secondary_trim', {
    color: pal.keyLight, roughness: 0.46, metalness: 0.02
  });
  const matKeyRed = makeMat('mat_reg_key_red', 'cloth_accent', {
    color: pal.keyRed, roughness: 0.44, metalness: 0.02
  });
  const matKeyGreen = makeMat('mat_reg_key_green', 'cloth_accent', {
    color: pal.keyGreen, roughness: 0.44, metalness: 0.02
  });
  const matWood = makeMat('mat_reg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matPaper = makeMat('mat_reg_paper', 'cloth_accent', {
    color: '#F7F3E8', roughness: 0.86, metalness: 0.0
  });
  const matBill = makeMat('mat_reg_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#C8ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matLed = makeMat('mat_reg_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_reg_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E191B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#244247';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#183035';
    ctx2d.fillRect(18, 18, w - 36, 36);
    ctx2d.fillStyle = '#8CE8F2';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SALE  REG-01', 28, 44, w - 56);
    ctx2d.fillStyle = '#00F0FF';
    ctx2d.font = 'bold 88px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('$42.50', w - 28, h - 38, w - 56);
  }, {
    width: 512, height: 192,
    roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.10 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matRearBadgeDecal = makeCanvasDecal('mat_reg_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY POS', w * 0.5, 58, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MODEL MK-IV  240V', w * 0.5, 98, w - 36);
  }, { width: 320, height: 128, roughness: 0.34, metalness: 0.24, transparent: false });

  const matFlagDecal = makeCanvasDecal('mat_reg_flag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SALE!', w * 0.5, h * 0.66, w - 28);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_reg_body) matByName.mat_reg_body.color.set(p.body);
    if (matByName.mat_reg_trim) matByName.mat_reg_trim.color.set(p.trim);
    if (matByName.mat_reg_metal) matByName.mat_reg_metal.color.set(p.metal);
    if (matByName.mat_reg_key_light) matByName.mat_reg_key_light.color.set(p.keyLight);
    if (matByName.mat_reg_key_red) matByName.mat_reg_key_red.color.set(p.keyRed);
    if (matByName.mat_reg_key_green) matByName.mat_reg_key_green.color.set(p.keyGreen);
    if (matByName.mat_reg_wood) matByName.mat_reg_wood.color.set(p.wood);
    if (matByName.mat_reg_bill) matByName.mat_reg_bill.color.set(p.bill);
    if (matByName.mat_reg_led) {
      matByName.mat_reg_led.color.set(lHex);
      setDayEmissive(matByName.mat_reg_led, lHex, 0.25);
      setNightEmissive(matByName.mat_reg_led, lHex, 1.45);
    }
    if (matByName.mat_reg_display_decal) {
      setDayEmissive(matByName.mat_reg_display_decal, lHex, 0.28);
      setNightEmissive(matByName.mat_reg_display_decal, lHex, 1.10);
    }
  });

  // ---- 1. Rubberized Feet & Recessed Cash-Drawer Plinth ----
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.6], [rFoot * 0.82, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`reg_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.bodyW, L.baseH, L.baseD, 0.024 * S, L.baseD * 0.82, 0.011 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('register_base_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, L.baseD * 0.86, 0.004 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`reg_base_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matMetal);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(rail);
  }
  sideTrimGeo.dispose();

  mountSurfaceDecal('reg_rear_spec_plate', plinthMesh, matRearBadgeDecal, [L.bodyW * 0.44, L.baseH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear power cord grommet & coiled stub for back_34 detail
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);
  const grommet = makeMesh('reg_power_grommet', grommetGeo, matTrim);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(-L.bodyW * 0.34, L.footH + L.baseH * 0.42, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.34, L.footH + L.baseH * 0.42, -L.baseD * 0.5 - 0.006 * S],
    [-L.bodyW * 0.34, L.footH + L.baseH * 0.34, -L.baseD * 0.5 - 0.036 * S],
    [-L.bodyW * 0.28, L.footH + 0.012 * S, -L.baseD * 0.5 - 0.044 * S],
    [-L.bodyW * 0.20, L.footH + 0.008 * S, -L.baseD * 0.5 - 0.026 * S]
  ], 0.0065 * S, 10, 8, { capEnds: true });
  animGroup.add(makeMesh('reg_power_cord_stub', cordGeo, matTrim));
  cordGeo.dispose();

  // ---- 2. Sliding Cash Drawer (Prismatic Joint + Interior Till) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.footH + L.baseH * 0.5, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: drawerOpen
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, drawerOpen * L.drawerSlideMax] });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('cash_drawer_tray', trayGeo, matTrim));
  trayMesh.position.set(0, -0.003 * S, L.baseD * 0.5 - L.drawerD * 0.5 - 0.012 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.036 * S, L.baseH - 0.024 * S, 0.022 * S, 0.007 * S, 2, smoothVal));
  const faceMesh = markNamedPart(makeMesh('cash_drawer_face', faceGeo, matBody));
  faceMesh.position.set(0, 0, L.baseD * 0.5 - 0.005 * S);
  drawerOffset.add(faceMesh);
  faceGeo.dispose();

  // Brass drawer pull handle + escutcheons + key cylinder
  const handlePts = [
    [-0.068 * S, -0.004 * S, L.baseD * 0.5 + 0.002 * S],
    [-0.062 * S, -0.004 * S, L.baseD * 0.5 + 0.032 * S],
    [0.062 * S, -0.004 * S, L.baseD * 0.5 + 0.032 * S],
    [0.068 * S, -0.004 * S, L.baseD * 0.5 + 0.002 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 12, 8, { capEnds: true });
  drawerOffset.add(markNamedPart(makeMesh('drawer_pull_handle', handleGeo, matMetal)));
  handleGeo.dispose();

  const rLock = 0.015 * S;
  const lockCylGeo = makeLatheProfile([
    [0, 0], [rLock, 0], [rLock, 0.010 * S], [rLock * 0.78, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const lockCyl = makeMesh('drawer_key_cylinder', lockCylGeo, matMetal);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(L.bodyW * 0.34, 0.004 * S, L.baseD * 0.5 + 0.004 * S);
  drawerOffset.add(lockCyl);
  lockCylGeo.dispose();

  // Interior till dividers, stacked bills, and coin stacks
  const divGeo = makeRoundedBox(0.009 * S, L.drawerH * 0.62, L.drawerD * 0.84, 0.002 * S, 1, 2.5);
  for (const [dIdx, dx] of [[1, -L.drawerW * 0.16], [2, L.drawerW * 0.16]]) {
    const divMesh = makeMesh(`till_divider_${dIdx}`, divGeo, matWood);
    divMesh.position.set(dx, 0.002 * S, trayMesh.position.z);
    drawerOffset.add(divMesh);
  }
  divGeo.dispose();

  const billGeo = makeRoundedBox(L.drawerW * 0.24, 0.022 * S, L.drawerD * 0.56, 0.004 * S, 1, 2.6);
  const strapGeo = makeRoundedBox(L.drawerW * 0.255, 0.025 * S, 0.024 * S, 0.002 * S, 1, 2.6);
  for (const [bIdx, bx] of [[1, -L.drawerW * 0.32], [2, 0]]) {
    const stack = makeMesh(`till_bill_stack_${bIdx}`, billGeo, matBill);
    stack.position.set(bx, -L.drawerH * 0.14, trayMesh.position.z + 0.01 * S);
    stack.rotation.y = (rand() - 0.5) * 0.08;
    drawerOffset.add(stack);

    const strap = makeMesh(`till_bill_band_${bIdx}`, strapGeo, matPaper);
    strap.position.set(bx, -L.drawerH * 0.14, trayMesh.position.z + 0.01 * S);
    strap.rotation.y = stack.rotation.y;
    drawerOffset.add(strap);
  }
  billGeo.dispose(); strapGeo.dispose();

  const rCoin = 0.019 * S;
  const coinGeo = makeLatheProfile([
    [0, 0], [rCoin, 0], [rCoin, 0.026 * S], [rCoin * 0.92, 0.028 * S], [0, 0.028 * S]
  ], 12);
  for (const [cIdx, cz] of [[1, -0.055 * S], [2, 0.005 * S], [3, 0.065 * S]]) {
    const coinStack = makeMesh(`till_coin_stack_${cIdx}`, coinGeo, matMetal);
    coinStack.position.set(L.drawerW * 0.32 + (rand() - 0.5) * 0.012 * S, -L.drawerH * 0.24, trayMesh.position.z + cz);
    drawerOffset.add(coinStack);
  }
  coinGeo.dispose();

  // ---- 3. Sculpted Sloped Upper Register Housing ----
  const upperProfile2D = [
    [-L.upperHalfD, -0.012 * S],
    [L.upperHalfD, -0.012 * S],
    [L.upperHalfD, 0.044 * S],
    [0.016 * S, 0.146 * S],
    [-0.018 * S, 0.214 * S],
    [-0.042 * S, 0.232 * S],
    [-L.upperHalfD + 0.022 * S, 0.232 * S],
    [-L.upperHalfD, 0.202 * S]
  ];
  const upperGeo = makeBeveledExtrude(upperProfile2D, L.upperW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const upperMesh = markNamedPart(makeMesh('register_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.deckY, -0.006 * S);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Side cheek accent trim bands + brass rivets
  const cheekTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.082 * S, L.upperHalfD * 1.15, 0.005 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`reg_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekTrimGeo, matMetal);
    cheek.position.set(sx * (L.upperW * 0.5 + 0.006 * S), L.deckY + 0.072 * S, -0.032 * S);
    animGroup.add(cheek);

    for (const [rIdx, rz] of [[1, -0.105 * S], [2, 0.042 * S]]) {
      const riv = makeMesh(`reg_cheek_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx}`, rivetGeo, matTrim);
      riv.position.set(sx * (L.upperW * 0.5 + 0.012 * S), L.deckY + 0.072 * S, rz);
      animGroup.add(riv);
    }
  }
  cheekTrimGeo.dispose(); rivetGeo.dispose();

  // Rear cooling vent recess on upper back (-Z)
  const ventGeo = makeRecessedPanel(L.upperW * 0.62, 0.088 * S, 0.022 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const ventMesh = markNamedPart(makeMesh('register_rear_vent', ventGeo, matTrim));
  ventMesh.position.set(0, L.deckY + 0.118 * S, -L.upperHalfD - 0.008 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(L.upperW * 0.50, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`reg_rear_louver_${lv + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.deckY + (0.098 + lv * 0.020) * S, -L.upperHalfD - 0.013 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // ---- 4. Angled Mechanical Keypad Deck ----
  const keypadGroup = makeGroup('keypad_deck_group');
  keypadGroup.position.set(0, L.deckY + 0.096 * S, (L.upperHalfD + 0.016 * S) * 0.5 - 0.004 * S);
  keypadGroup.rotation.x = L.keySlopeAngle;
  animGroup.add(keypadGroup);

  const padW = L.upperW * 0.80;
  const padD = 0.148 * S;
  const padBezelGeo = makeRecessedPanel(padW, 0.024 * S, padD, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
  const padBezel = markNamedPart(makeMesh('keypad_bezel', padBezelGeo, matTrim));
  padBezel.position.set(0, -0.002 * S, 0);
  keypadGroup.add(padBezel);
  padBezelGeo.dispose();

  const keyCols = 4;
  const keyRows = 3;
  const keyW = (padW - 0.044 * S) / keyCols - 0.010 * S;
  const keyD = (padD - 0.042 * S) / keyRows - 0.010 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, 0.022 * S, keyD, 0.005 * S, 2, 2.3, 0.86));
  const stemGeo = makeRoundedBox(keyW * 0.58, 0.014 * S, keyD * 0.58, 0.002 * S, 1, 2.5);

  for (let r = 0; r < keyRows; r++) {
    for (let c = 0; c < keyCols; c++) {
      const kx = -padW * 0.5 + 0.022 * S + (c + 0.5) * ((padW - 0.044 * S) / keyCols);
      const kz = -padD * 0.5 + 0.021 * S + (r + 0.5) * ((padD - 0.042 * S) / keyRows);
      let kMat = matKeyLight;
      if (c === keyCols - 1 && r === 0) kMat = matKeyRed;
      else if (c === keyCols - 1 && r === 1) kMat = matMetal;
      else if (c === keyCols - 1 && r === 2) kMat = matKeyGreen;

      const stem = makeMesh(`key_stem_${r}_${c}`, stemGeo, matTrim);
      stem.position.set(kx, 0.004 * S, kz);
      keypadGroup.add(stem);

      const cap = makeMesh(`key_cap_${r}_${c}`, keyGeo, kMat);
      cap.position.set(kx, 0.016 * S, kz);
      keypadGroup.add(cap);
    }
  }
  keyGeo.dispose(); stemGeo.dispose();

  // Status power LED on upper-right bezel corner
  const rLed = 0.0085 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledMesh = markNamedPart(makeMesh('register_status_led', ledGeo, matLed, false));
  ledMesh.position.set(-L.upperW * 0.36, L.deckY + 0.184 * S, -0.002 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // ---- 5. Dual-Sided Top Digital Display Hood & Pop-Up Sale Flag ----
  const dispHoodGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.014 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const dispHood = markNamedPart(makeMesh('register_display_hood', dispHoodGeo, matMetal));
  dispHood.position.set(0, L.dispCenterY, L.dispCenterZ);
  animGroup.add(dispHood);
  dispHoodGeo.dispose();

  // Front LED readout decal seated inside the recessed hood + clear glass lens in front
  mountSurfaceDecal('reg_display_front_screen', dispHood, matDisplayDecal, [L.dispW - 0.032 * S, L.dispH - 0.032 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(L.dispW - 0.030 * S, L.dispH - 0.030 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const lensMesh = makeMesh('register_display_glass', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.dispCenterY, L.dispCenterZ + L.dispD * 0.5 - 0.005 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Rear customer-facing mini display window for back_34 polish
  const rearDispGeo = makeRecessedPanel(L.dispW * 0.72, L.dispH * 0.68, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearDisp = makeMesh('register_display_rear', rearDispGeo, matTrim);
  rearDisp.position.set(0, L.dispCenterY, L.dispCenterZ - L.dispD * 0.5 - 0.004 * S);
  animGroup.add(rearDisp);
  rearDispGeo.dispose();

  mountSurfaceDecal('reg_display_rear_screen', rearDisp, matDisplayDecal, [L.dispW * 0.56, L.dispH * 0.48], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Pop-up "SALE!" price flag (prismatic slide along +Y)
  const flagPivot = markNamedPart(mountPivotAtLocal('price_flag_pivot', animGroup, [0, L.dispCenterY + L.dispH * 0.30, L.dispCenterZ], {
    role: 'flag_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.056 * S] },
    defaultOpenRatio: drawerOpen
  }));
  const flagOffset = makeOffsetGroup(flagPivot, 'price_flag_offset', { pos: [0, drawerOpen * 0.056 * S, 0] });

  const flagRodGeo = makeRoundedBox(0.010 * S, 0.058 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const flagRod = makeMesh('price_flag_rod', flagRodGeo, matMetal);
  flagRod.position.set(0, -0.010 * S, 0);
  flagOffset.add(flagRod);
  flagRodGeo.dispose();

  const flagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const flagPlate = markNamedPart(makeMesh('price_flag_plate', flagPlateGeo, matMetal));
  flagPlate.position.set(0, 0.024 * S, 0);
  flagOffset.add(flagPlate);
  flagPlateGeo.dispose();

  mountSurfaceDecal('price_flag_front_decal', flagPlate, matFlagDecal, [0.104 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: flagOffset
  });

  // ---- 6. Structure Knob: Thermal Receipt Printer Module + Side Hand Crank ----
  if (hasReceiptPrinter) {
    const printerW = 0.098 * S;
    const printerH = 0.132 * S;
    const printerD = 0.148 * S;
    const printerX = L.upperW * 0.5 + printerW * 0.36;
    const printerY = L.deckY + 0.156 * S;
    const printerZ = -0.048 * S;

    const printerGeo = bakeConvexEdgeHighlight(makeRoundedBox(printerW, printerH, printerD, 0.016 * S, 2, smoothVal));
    const printerMesh = markNamedPart(makeMesh('receipt_printer_bay', printerGeo, matBody));
    printerMesh.position.set(printerX, printerY, printerZ);
    animGroup.add(printerMesh);
    printerGeo.dispose();

    const slotGeo = makeRoundedBox(printerW * 0.72, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.5);
    const slotMesh = makeMesh('receipt_paper_slot', slotGeo, matTrim);
    slotMesh.position.set(printerX, printerY + printerH * 0.5 - 0.002 * S, printerZ + 0.012 * S);
    animGroup.add(slotMesh);
    slotGeo.dispose();

    const tearGeo = makeRoundedBox(printerW * 0.74, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.6);
    const tearMesh = makeMesh('receipt_tear_bar', tearGeo, matMetal);
    tearMesh.position.set(printerX, printerY + printerH * 0.5 + 0.004 * S, printerZ + 0.024 * S);
    animGroup.add(tearMesh);
    tearGeo.dispose();

    const receiptPts = [
      [printerX, printerY + printerH * 0.5 - 0.006 * S, printerZ + 0.012 * S],
      [printerX, printerY + printerH * 0.5 + 0.036 * S, printerZ + 0.018 * S],
      [printerX, printerY + printerH * 0.5 + 0.068 * S, printerZ + 0.044 * S],
      [printerX, printerY + printerH * 0.5 + 0.056 * S, printerZ + 0.082 * S]
    ];
    const receiptGeo = makeTaperedTube(receiptPts, 0.028 * S, 12, 8, {
      profile: 'ribbon', aspect: 0.10, widthHint: [1, 0, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('receipt_paper_ribbon', receiptGeo, matPaper)));
    receiptGeo.dispose();

    // Right-side vintage mechanical hand crank (-X)
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [-L.upperW * 0.5 - 0.004 * S, L.deckY + 0.088 * S, -0.028 * S], {
      role: 'crank_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 90] },
      defaultOpenRatio: drawerOpen
    }));
    const crankOffset = makeOffsetGroup(crankPivot, 'crank_rot_offset', { rot: [drawerOpen * 0.85, 0, 0] });

    const rHub = 0.022 * S;
    const hubGeo = makeLatheProfile([
      [0, 0], [rHub, 0], [rHub, 0.018 * S], [rHub * 0.72, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const hubMesh = makeMesh('crank_hub', hubGeo, matMetal);
    hubMesh.rotation.z = Math.PI * 0.5;
    crankOffset.add(hubMesh);
    hubGeo.dispose();

    const armGeo = makeTaperedTube([
      [-0.018 * S, 0, 0],
      [-0.032 * S, 0.048 * S, 0.024 * S],
      [-0.036 * S, 0.096 * S, 0.036 * S]
    ], [0.010 * S, 0.0085 * S, 0.0075 * S], 10, 8, { capEnds: true });
    crankOffset.add(makeMesh('crank_arm', armGeo, matMetal));
    armGeo.dispose();

    const rGrip = 0.014 * S;
    const gripGeo = makeLatheProfile([
      [0, 0], [rGrip * 0.75, 0], [rGrip, 0.018 * S], [rGrip * 0.92, 0.048 * S], [rGrip * 0.65, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const gripMesh = markNamedPart(makeMesh('crank_wood_grip', gripGeo, matWood));
    gripMesh.rotation.z = Math.PI * 0.5;
    gripMesh.position.set(-0.034 * S, 0.096 * S, 0.036 * S);
    crankOffset.add(gripMesh);
    gripGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', drawerOffset, [0, 0.006 * S, trayMesh.position.z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.displayTopY, L.dispCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.022 * S, L.deckY + 0.052 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_register_body',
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