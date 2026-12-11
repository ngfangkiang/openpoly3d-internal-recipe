// Asset: bakery_cash_register | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized vintage artisan bakery cash register with sliding cash drawer, crank lever, receipt roll, and service bell.
// Rig: hinge_mechanism (drawer_cash_pivot prismatic_slide + crank_lever_pivot rigid_pivot)

export const meta = {
  id: 'bakery_cash_register',
  name: 'Bakery Cash Register',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'counter',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_counter', 'openable_drawer', 'crank_interactable', 'customizable_colorway'],
  sceneTags: ['bakery', 'cafe', 'shop', 'cash_register', 'retro', 'counter', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cash drawer tray for coins, bills, or key pickups',
    top_stack: 'Top crown behind price turret for small bakery signs or figurines',
    slot_1: 'Front counter ledge in front of key bank for small receipts or coins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_patisserie',
      options: ['cream_patisserie', 'mint_boulangerie', 'burgundy_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    registerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.60,
      step: 0.02
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_bakery',
      options: ['full_bakery', 'receipt_only', 'minimal_counter']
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Patisserie Register',
      values: {
        colorway: 'cream_patisserie',
        accentColor: '',
        registerWidth: 0.48,
        accessoryKit: 'full_bakery',
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Mint Till',
      values: {
        colorway: 'mint_boulangerie',
        accentColor: '',
        registerWidth: 0.42,
        accessoryKit: 'minimal_counter',
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Burgundy Brass Register',
      values: {
        colorway: 'burgundy_vintage',
        accentColor: '',
        registerWidth: 0.60,
        accessoryKit: 'full_bakery',
        openAmount: 0.7,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Evening Bakery Checkout',
      values: {
        colorway: 'burgundy_vintage',
        accentColor: '#FF9E2C',
        registerWidth: 0.50,
        accessoryKit: 'full_bakery',
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Mint Receipt Counter Unit',
      values: {
        colorway: 'mint_boulangerie',
        accentColor: '#FF3B6B',
        registerWidth: 0.54,
        accessoryKit: 'receipt_only',
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'bakery_pastry_display_case',
    'artisan_espresso_machine',
    'vintage_brass_counter_scale',
    'chalkboard_bakery_menu_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_patisserie', 'mint_boulangerie', 'burgundy_vintage'], 'cream_patisserie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.42, 0.60, 0.48);
  const accessoryKit = pick(options.accessoryKit, ['full_bakery', 'receipt_only', 'minimal_counter'], 'full_bakery');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, accessoryKit, openAmount, nightMode, scale: scaleVal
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
    cream_patisserie: {
      enamel: '#F5E8D3',
      wood: '#8C5B34',
      brass: '#D8A64A',
      iron: '#3A3D45',
      keyCap: '#FFF9EE',
      saleKey: '#C94B4B',
      bill: '#7BAE7F',
      glow: '#FFAE42'
    },
    mint_boulangerie: {
      enamel: '#88C4B4',
      wood: '#9A6C42',
      brass: '#DEB25A',
      iron: '#374247',
      keyCap: '#FFF8EC',
      saleKey: '#E06B58',
      bill: '#78A87C',
      glow: '#FFE082'
    },
    burgundy_vintage: {
      enamel: '#7C2B36',
      wood: '#683E24',
      brass: '#E0AD4A',
      iron: '#2E3138',
      keyCap: '#FBF3E4',
      saleKey: '#3B8C5A',
      bill: '#6E9E75',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_patisserie;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = registerWidth * S;
  const baseD = 0.40 * S;
  const footH = 0.022 * S;
  const baseH = 0.135 * S;
  const wallT = 0.020 * S;
  const drawerW = baseW - wallT * 2 - 0.012 * S;
  const drawerH = baseH - wallT * 2 - 0.012 * S;
  const drawerD = baseD * 0.76;
  const drawerSlideMax = drawerD * 0.72;
  const drawerPivotY = footH + wallT + 0.006 * S + drawerH * 0.5;
  const drawerPivotZ = baseD * 0.5 - drawerD * 0.5 - 0.008 * S;

  const bodyBaseY = footH + baseH - 0.006 * S;
  const bodyW = baseW * 0.90;
  const bodyH = 0.210 * S;
  const bodyD = baseD * 0.88;
  const bodyCenterZ = -0.010 * S;

  const turretBaseY = bodyBaseY + bodyH - 0.008 * S;
  const turretW = bodyW * 0.80;
  const turretH = 0.112 * S;
  const turretD = 0.130 * S;
  const turretZ = bodyCenterZ - bodyD * 0.25;

  const rBell = 0.048 * S;
  const rKey = 0.015 * S;
  const rCoin = 0.014 * S;
  const rRoll = 0.032 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, wallT,
    drawerW, drawerH, drawerD, drawerSlideMax, drawerPivotY, drawerPivotZ,
    bodyBaseY, bodyW, bodyH, bodyD, bodyCenterZ,
    turretBaseY, turretW, turretH, turretD, turretZ,
    rBell, rKey, rCoin, rRoll
  });

  const matEnamel = makeMat('mat_reg_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.10,
    clearcoat: 0.42,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_reg_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_reg_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_reg_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.84,
    metalness: 0.08,
    microKind: 'rubber'
  });
  const matKeyCap = makeMat('mat_reg_keycap', 'secondary_trim', {
    color: pal.keyCap,
    roughness: 0.44,
    metalness: 0.04
  });
  const matSaleKey = makeMat('mat_reg_salekey', 'cloth_accent', {
    color: pal.saleKey,
    roughness: 0.42,
    metalness: 0.05
  });
  const matPaper = makeMat('mat_reg_paper', 'cloth_accent', {
    color: '#FAF4E8',
    roughness: 0.88,
    metalness: 0.0
  });
  const matBill = makeMat('mat_reg_bill', 'cloth_accent', {
    color: pal.bill,
    roughness: 0.86,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#D8F1FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_reg_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matDisplayFront = makeCanvasDecal('mat_reg_display_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const cardColors = ['#FFF8E7', '#FFF8E7', '#FFF8E7', '#FFE5B4'];
    const digits = ['$', '1', '2', '.50'];
    const cardW = (w - 84) / 4;
    for (let i = 0; i < 4; i++) {
      const cx = 24 + i * (cardW + 12);
      ctx2d.fillStyle = cardColors[i];
      ctx2d.fillRect(cx, 32, cardW, h - 104);
      ctx2d.strokeStyle = '#8C5B34';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(cx, 32, cardW, h - 104);
      ctx2d.fillStyle = '#241B15';
      ctx2d.font = 'bold 74px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(digits[i], cx + cardW * 0.5, 32 + (h - 104) * 0.52, cardW - 14);
    }
    ctx2d.fillStyle = '#F2C572';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CROISSANT · SOURDOUGH · LATTE', w * 0.5, h - 38, w - 56);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.32,
    metalness: 0.06,
    dayEmissive: '#FFF1D0',
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  const matDisplayRear = makeCanvasDecal('mat_reg_display_rear', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#231C18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFE4A8';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOTAL $12.50', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#D8A64A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MERCI · FRESH DAILY', w * 0.5, h * 0.76, w - 48);
  }, {
    width: 512,
    height: 192,
    transparent: false,
    roughness: 0.34,
    metalness: 0.08,
    dayEmissive: '#FFE8B8',
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_reg_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2416';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DCA0';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LA BOULANGERIE', w * 0.5, h * 0.52, w - 40);
  }, {
    width: 512,
    height: 128,
    transparent: false,
    roughness: 0.28,
    metalness: 0.35
  });

  const matReceipt = makeCanvasDecal('mat_reg_receipt', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF4E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#38302A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PATISSERIE', w * 0.5, 36, w - 24);
    ctx2d.font = '20px monospace';
    ctx2d.textAlign = 'left';
    const lines = [
      '------------------',
      '2x CROISSANT  6.50',
      '1x BAGUETTE   3.00',
      '1x CAFE AU L  3.00',
      '------------------',
      'TOTAL       $12.50',
      '   THANK YOU!     '
    ];
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillText(lines[i], 14, 72 + i * 26, w - 28);
    }
  }, {
    width: 256,
    height: 256,
    transparent: false,
    roughness: 0.88,
    metalness: 0.0,
    doubleSide: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_patisserie;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reg_enamel) matByName.mat_reg_enamel.color.set(p.enamel);
    if (matByName.mat_reg_wood) matByName.mat_reg_wood.color.set(p.wood);
    if (matByName.mat_reg_brass) matByName.mat_reg_brass.color.set(p.brass);
    if (matByName.mat_reg_iron) matByName.mat_reg_iron.color.set(p.iron);
    if (matByName.mat_reg_keycap) matByName.mat_reg_keycap.color.set(p.keyCap);
    if (matByName.mat_reg_salekey) matByName.mat_reg_salekey.color.set(p.saleKey);
    if (matByName.mat_reg_bill) matByName.mat_reg_bill.color.set(p.bill);
    if (matByName.mat_reg_glow) {
      matByName.mat_reg_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reg_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_reg_glow, gHex, 1.4);
    }
    if (matByName.mat_reg_display_front) {
      setDayEmissive(matByName.mat_reg_display_front, '#FFF1D0', 0.12);
      setNightEmissive(matByName.mat_reg_display_front, gHex, 0.75);
    }
    if (matByName.mat_reg_display_rear) {
      setDayEmissive(matByName.mat_reg_display_rear, '#FFE8B8', 0.10);
      setNightEmissive(matByName.mat_reg_display_rear, gHex, 0.65);
    }
  });

  // 1. Base Cabinet (Hollow +Z Drawer Bay) & Corner Feet
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseD * 0.84, 0.008 * S, { upAxis: '+z' });
  const baseMesh = markNamedPart(makeMesh('register_base_cabinet', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, L.footH * 0.35],
    [0.026 * S, L.footH],
    [0, L.footH]
  ], 12);
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH + 0.008 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`register_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const trim = makeMesh(`base_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      trim.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(trim);

      const rivet = makeMesh(`base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerTrimGeo.dispose();

  // Rear (-Z) base inspection plate & brass trim rail
  const rearBasePlateGeo = makeRecessedPanel(L.baseW * 0.68, L.baseH * 0.62, 0.014 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
  const rearBasePlate = makeMesh('rear_base_plate', rearBasePlateGeo, matBrass);
  rearBasePlate.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearBasePlate);
  rearBasePlateGeo.dispose();

  // 2. Articulated Sliding Cash Drawer (prismatic_slide, Zeroed Rest Pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.drawerPivotY, L.drawerPivotZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', [0, 0, 0], [0, 0, openAmount * L.drawerSlideMax]);

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cash_drawer_tray', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.030 * S, L.baseH - 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const drawerFront = markNamedPart(makeMesh('cash_drawer_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.012 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const drawerBrassBorderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.068 * S, L.baseH - 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const drawerBrassBorder = makeMesh('cash_drawer_inlay', drawerBrassBorderGeo, matBrass);
  drawerBrassBorder.position.set(0, 0, L.drawerD * 0.5 + 0.020 * S);
  drawerOffset.add(drawerBrassBorder);
  drawerBrassBorderGeo.dispose();

  const pullGeo = makeTaperedTube([
    [-0.045 * S, 0, L.drawerD * 0.5 + 0.018 * S],
    [-0.042 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0, 0, L.drawerD * 0.5 + 0.048 * S],
    [0.042 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0.045 * S, 0, L.drawerD * 0.5 + 0.018 * S]
  ], 0.008 * S, 14, 8);
  const drawerPull = markNamedPart(makeMesh('cash_drawer_pull', pullGeo, matBrass));
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const lockBossGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 12);
  const drawerLock = makeMesh('cash_drawer_lock', lockBossGeo, matIron);
  drawerLock.rotation.x = Math.PI * 0.5;
  drawerLock.position.set(L.baseW * 0.30, 0.004 * S, L.drawerD * 0.5 + 0.022 * S);
  drawerOffset.add(drawerLock);
  lockBossGeo.dispose();

  // Interior cash dividers, bills, and coin stacks
  const divXGeo = makeRoundedBox(0.007 * S, L.drawerH * 0.50, L.drawerD - 0.028 * S, 0.002 * S, 1, 2.5);
  for (const dx of [-L.drawerW * 0.16, L.drawerW * 0.16]) {
    const div = makeMesh(`drawer_divider_${dx > 0 ? 'l' : 'r'}`, divXGeo, matWood);
    div.position.set(dx, -L.drawerH * 0.08, 0);
    drawerOffset.add(div);
  }
  divXGeo.dispose();

  const divZGeo = makeRoundedBox(L.drawerW - 0.028 * S, L.drawerH * 0.48, 0.007 * S, 0.002 * S, 1, 2.5);
  const divZ = makeMesh('drawer_divider_mid', divZGeo, matWood);
  divZ.position.set(0, -L.drawerH * 0.09, L.drawerD * 0.10);
  drawerOffset.add(divZ);
  divZGeo.dispose();

  const billStackGeo = makeRoundedBox(L.drawerW * 0.24, L.drawerH * 0.28, L.drawerD * 0.34, 0.003 * S, 1, 2.5);
  for (const [idx, bx] of [[-1, -L.drawerW * 0.31], [0, 0], [1, L.drawerW * 0.31]]) {
    const bills = makeMesh(`drawer_bills_${idx + 2}`, billStackGeo, matBill);
    bills.position.set(bx, -L.drawerH * 0.18, -L.drawerD * 0.18);
    drawerOffset.add(bills);
  }
  billStackGeo.dispose();

  const coinStackGeo = makeLatheProfile([
    [0, 0],
    [L.rCoin, 0],
    [L.rCoin, L.drawerH * 0.34],
    [0, L.drawerH * 0.34]
  ], 10);
  for (const [ci, cx, cz] of [[1, -L.drawerW * 0.30, L.drawerD * 0.27], [2, 0, L.drawerD * 0.28], [3, L.drawerW * 0.30, L.drawerD * 0.26]]) {
    const coins = makeMesh(`drawer_coins_${ci}`, coinStackGeo, matBrass);
    coins.position.set(cx, -L.drawerH * 0.34, cz);
    drawerOffset.add(coins);
  }
  coinStackGeo.dispose();

  // 3. Upper Sculpted Register Body (Sloped Artisan Profile)
  const frontLipY = 0.048 * S;
  const slopeTopY = 0.162 * S;
  const slopeTopZ = 0.018 * S;
  const upperProfile = [
    [-L.bodyD * 0.5, 0],
    [L.bodyD * 0.5, 0],
    [L.bodyD * 0.5, frontLipY],
    [slopeTopZ, slopeTopY],
    [-0.010 * S, L.bodyH],
    [-L.bodyD * 0.5, L.bodyH]
  ];
  const upperBodyGeo = makeBeveledExtrude(upperProfile, L.bodyW, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  });
  const upperBody = markNamedPart(makeMesh('register_upper_body', upperBodyGeo, matEnamel));
  upperBody.position.set(0, L.bodyBaseY, L.bodyCenterZ);
  animGroup.add(upperBody);
  upperBodyGeo.dispose();

  // Side decorative brass arch trim plates & rivets
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.56, L.bodyD * 0.54, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`body_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matBrass);
    sideTrim.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyBaseY + L.bodyH * 0.42, L.bodyCenterZ - 0.025 * S);
    animGroup.add(sideTrim);

    for (const rz of [-0.06 * S, 0.04 * S]) {
      const sideRivet = makeMesh(`body_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      sideRivet.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.bodyBaseY + L.bodyH * 0.62, L.bodyCenterZ + rz);
      animGroup.add(sideRivet);
    }
  }
  sideTrimGeo.dispose();
  rivetGeo.dispose();

  // Rear (-Z) upper service louvers & bakery maker's badge (back_34 polish)
  const rearUpperRecessGeo = makeRecessedPanel(L.bodyW * 0.66, L.bodyH * 0.58, 0.016 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const rearUpperRecess = makeMesh('rear_service_panel', rearUpperRecessGeo, matBrass);
  rearUpperRecess.position.set(0, L.bodyBaseY + L.bodyH * 0.52, L.bodyCenterZ - L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(rearUpperRecess);
  rearUpperRecessGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.50, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matIron);
    louver.position.set(0, L.bodyBaseY + L.bodyH * (0.34 + li * 0.11), L.bodyCenterZ - L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Front brass counter ledge below keys
  const frontLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, 0.018 * S, 0.042 * S, 0.005 * S, 2, 2.5));
  const frontLedge = makeMesh('front_counter_ledge', frontLedgeGeo, matBrass);
  frontLedge.position.set(0, L.bodyBaseY + frontLipY - 0.004 * S, L.bodyCenterZ + L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(frontLedge);
  frontLedgeGeo.dispose();

  // 4. Sloped Vintage Key Bank (3x4 tactile enamel keys + wide SALE bar)
  const slopeDz = L.bodyD * 0.5 - slopeTopZ;
  const slopeDy = slopeTopY - frontLipY;
  const slopeLen = Math.hypot(slopeDz, slopeDy);
  const slopeAng = Math.atan2(slopeDy, slopeDz);

  const keyBankGroup = makeGroup('key_bank_group');
  keyBankGroup.position.set(
    0,
    L.bodyBaseY + frontLipY + slopeDy * 0.5,
    L.bodyCenterZ + slopeTopZ + slopeDz * 0.5
  );
  keyBankGroup.rotation.x = slopeAng;
  animGroup.add(keyBankGroup);

  const keyBezelGeo = makeRecessedPanel(L.bodyW * 0.84, 0.024 * S, slopeLen * 0.84, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const keyBezel = markNamedPart(makeMesh('keyboard_bezel', keyBezelGeo, matIron));
  keyBezel.position.set(0, 0.002 * S, 0);
  keyBankGroup.add(keyBezel);
  keyBezelGeo.dispose();

  const keyStemGeo = makeLatheProfile([
    [0, 0],
    [L.rKey * 0.45, 0],
    [L.rKey * 0.45, 0.016 * S],
    [L.rKey * 1.06, 0.016 * S],
    [L.rKey * 1.06, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const keyCapGeo = makeLatheProfile([
    [0, 0],
    [L.rKey * 0.90, 0],
    [L.rKey * 0.92, 0.007 * S],
    [L.rKey * 0.65, 0.010 * S],
    [0, 0.010 * S]
  ], 10);

  const keySpanX = L.bodyW * 0.56;
  const keySpanZ = slopeLen * 0.54;
  for (let row = 0; row < 3; row++) {
    const kz = -keySpanZ * 0.5 + (row / 2) * keySpanZ;
    for (let col = 0; col < 4; col++) {
      const kx = -keySpanX * 0.54 + (col / 3) * keySpanX;
      const stem = makeMesh(`key_rim_${row + 1}_${col + 1}`, keyStemGeo, matBrass);
      stem.position.set(kx, 0.004 * S, kz);
      keyBankGroup.add(stem);

      const cap = makeMesh(`key_cap_${row + 1}_${col + 1}`, keyCapGeo, matKeyCap);
      cap.position.set(kx, 0.026 * S, kz);
      keyBankGroup.add(cap);
    }
  }
  keyStemGeo.dispose();
  keyCapGeo.dispose();

  // Wide colored SALE / TOTAL action key on the right (-X)
  const saleKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, keySpanZ * 0.78, 0.007 * S, 2, 2.4));
  const saleKey = markNamedPart(makeMesh('register_sale_key', saleKeyGeo, matSaleKey));
  saleKey.position.set(L.bodyW * 0.28, 0.020 * S, 0.006 * S);
  keyBankGroup.add(saleKey);
  saleKeyGeo.dispose();

  // Status indicator lamp jewel above the SALE key
  const lampBezelGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.011 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 10);
  const lampBezel = makeMesh('status_lamp_bezel', lampBezelGeo, matBrass);
  lampBezel.position.set(L.bodyW * 0.28, 0.010 * S, -keySpanZ * 0.58);
  keyBankGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampBulbGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const lampBulb = markNamedPart(makeMesh('status_lamp_bulb', lampBulbGeo, matGlow, false));
  lampBulb.position.set(L.bodyW * 0.28, 0.022 * S, -keySpanZ * 0.58);
  keyBankGroup.add(lampBulb);
  lampBulbGeo.dispose();

  // 5. Top Price Display Turret, Glass Window, Rear Customer Display & Bakery Crown
  const turretGeo = makeRecessedPanel(L.turretW, L.turretH, L.turretD, 0.016 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const turretMesh = markNamedPart(makeMesh('price_display_turret', turretGeo, matEnamel));
  turretMesh.position.set(0, L.turretBaseY + L.turretH * 0.5, L.turretZ);
  animGroup.add(turretMesh);
  turretGeo.dispose();

  const displayBackGeo = makeRoundedBox(L.turretW - 0.036 * S, L.turretH - 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const displayBack = makeMesh('price_display_screen', displayBackGeo, matIron);
  displayBack.position.set(0, L.turretBaseY + L.turretH * 0.5, L.turretZ + L.turretD * 0.5 - 0.018 * S);
  animGroup.add(displayBack);
  displayBackGeo.dispose();

  mountSurfaceDecal('price_display_front_decal', displayBack, matDisplayFront, [L.turretW - 0.042 * S, L.turretH - 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.turretW - 0.036 * S, L.turretH - 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.5);
  const glassPane = markNamedPart(makeMesh('price_display_glass', glassGeo, matGlass, false));
  glassPane.position.set(0, L.turretBaseY + L.turretH * 0.5, L.turretZ + L.turretD * 0.5 - 0.004 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  mountSurfaceDecal('price_display_rear_decal', turretMesh, matDisplayRear, [L.turretW * 0.76, L.turretH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crownGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.turretW + 0.018 * S, L.turretW * 0.94, 0.020 * S,
    L.turretD + 0.016 * S, L.turretD * 0.92, 0.022 * S,
    { hollow: false }
  ));
  const crownCap = markNamedPart(makeMesh('turret_brass_crown', crownGeo, matBrass));
  crownCap.position.set(0, L.turretBaseY + L.turretH + 0.006 * S, L.turretZ);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const plaqueBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.72, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const plaqueBoard = markNamedPart(makeMesh('bakery_crown_sign', plaqueBoardGeo, matBrass));
  plaqueBoard.position.set(0, L.turretBaseY + L.turretH + 0.046 * S, L.turretZ + 0.018 * S);
  animGroup.add(plaqueBoard);
  plaqueBoardGeo.dispose();

  mountSurfaceDecal('bakery_crown_plaque_decal', plaqueBoard, matPlaque, [L.turretW * 0.66, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Articulated Side Crank Lever (-X side, Zeroed Rest Pose)
  const crankPivot = markNamedPart(mountPivotAtLocal(
    'crank_lever_pivot',
    animGroup,
    [-L.bodyW * 0.5, L.bodyBaseY + L.bodyH * 0.44, L.bodyCenterZ - 0.032 * S],
    {
      role: 'crank_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 90] },
      defaultOpenRatio: openAmount
    }
  ));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_lever_offset', { rot: [openAmount * 0.75, 0, 0] });

  const crankHubGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.026 * S, -0.016 * S],
    [0.026 * S, 0.012 * S],
    [0.016 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const crankHub = makeMesh('crank_brass_hub', crankHubGeo, matBrass);
  crankHub.rotation.z = Math.PI * 0.5;
  crankOffset.add(crankHub);
  crankHubGeo.dispose();

  const crankArmGeo = makeTaperedTube([
    [-0.016 * S, 0, 0],
    [-0.034 * S, 0.045 * S, 0.012 * S],
    [-0.042 * S, 0.095 * S, 0.018 * S],
    [-0.056 * S, 0.125 * S, 0.018 * S]
  ], [0.011 * S, 0.009 * S, 0.008 * S, 0.008 * S], 14, 8);
  const crankArm = markNamedPart(makeMesh('crank_brass_arm', crankArmGeo, matBrass));
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankKnobGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.017 * S, 0.024 * S],
    [0.019 * S, 0.052 * S],
    [0.013 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 12);
  const crankKnob = markNamedPart(makeMesh('crank_wood_handle', crankKnobGeo, matWood));
  crankKnob.rotation.z = Math.PI * 0.5;
  crankKnob.position.set(-0.048 * S, 0.125 * S, 0.018 * S);
  crankOffset.add(crankKnob);
  crankKnobGeo.dispose();

  // 7. Optional Side Receipt Printer (+X side, active in full_bakery & receipt_only)
  if (accessoryKit !== 'minimal_counter') {
    const printerX = L.bodyW * 0.5 + 0.034 * S;
    const printerY = L.bodyBaseY + L.bodyH * 0.54;
    const printerZ = L.bodyCenterZ - 0.038 * S;

    const printerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.096 * S, 0.118 * S, 0.012 * S, 2, 2.4));
    const printerBox = markNamedPart(makeMesh('receipt_printer_housing', printerBoxGeo, matEnamel));
    printerBox.position.set(printerX, printerY, printerZ);
    animGroup.add(printerBox);
    printerBoxGeo.dispose();

    const rollGeo = makeLatheProfile([
      [0, -0.028 * S],
      [L.rRoll, -0.028 * S],
      [L.rRoll, 0.028 * S],
      [0, 0.028 * S]
    ], 14);
    const paperRoll = markNamedPart(makeMesh('receipt_paper_roll', rollGeo, matPaper));
    paperRoll.rotation.z = -Math.PI * 0.5;
    paperRoll.position.set(printerX + 0.006 * S, printerY + 0.038 * S, printerZ - 0.006 * S);
    animGroup.add(paperRoll);
    rollGeo.dispose();

    const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.010 * S, 0.016 * S, 0.002 * S, 1, 2.6));
    const tearBar = makeMesh('receipt_tear_bar', tearBarGeo, matBrass);
    tearBar.position.set(printerX + 0.004 * S, printerY + 0.052 * S, printerZ + 0.034 * S);
    animGroup.add(tearBar);
    tearBarGeo.dispose();

    const slipGeo = makeSubdividedSheet(0.052 * S, 0.095 * S, 0.0025 * S, {
      segX: 4,
      segY: 8,
      curveZ: 0.024 * S,
      slopeZ: 0.026 * S,
      centered: false
    });
    const receiptSlip = markNamedPart(makeMesh('receipt_paper_slip', slipGeo, matReceipt));
    receiptSlip.position.set(printerX + 0.004 * S, printerY + 0.128 * S, printerZ + 0.022 * S);
    receiptSlip.rotation.x = 0.25;
    animGroup.add(receiptSlip);
    slipGeo.dispose();
  }

  // 8. Optional Counter Service Bell (-X side, seated on y = 0, active in full_bakery)
  if (accessoryKit === 'full_bakery') {
    const bellX = -L.baseW * 0.5 - L.rBell - 0.038 * S;
    const bellZ = 0.072 * S;

    const bellBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBell * 1.05, 0],
      [L.rBell * 1.02, 0.014 * S],
      [L.rBell * 0.90, 0.020 * S],
      [0, 0.020 * S]
    ], 16);
    const bellBase = makeMesh('service_bell_base', bellBaseGeo, matIron);
    bellBase.position.set(bellX, 0, bellZ);
    animGroup.add(bellBase);
    bellBaseGeo.dispose();

    const bellDomeGeo = makeLatheProfile([
      [0, 0.016 * S],
      [L.rBell * 0.94, 0.016 * S],
      [L.rBell * 0.88, 0.036 * S],
      [L.rBell * 0.62, 0.054 * S],
      [L.rBell * 0.22, 0.062 * S],
      [0, 0.063 * S]
    ], 16);
    const bellDome = markNamedPart(makeMesh('service_bell_dome', bellDomeGeo, matBrass));
    bellDome.position.set(bellX, 0, bellZ);
    animGroup.add(bellDome);
    bellDomeGeo.dispose();

    const bellBtnGeo = makeLatheProfile([
      [0, 0.058 * S],
      [0.008 * S, 0.058 * S],
      [0.014 * S, 0.070 * S],
      [0.012 * S, 0.078 * S],
      [0, 0.080 * S]
    ], 12);
    const bellBtn = makeMesh('service_bell_plunger', bellBtnGeo, matBrass);
    bellBtn.position.set(bellX, 0, bellZ);
    animGroup.add(bellBtn);
    bellBtnGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.turretBaseY + L.turretH + 0.042 * S, L.turretZ - 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bodyBaseY + frontLipY + 0.008 * S, L.bodyCenterZ + L.bodyD * 0.5 + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_register_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_cash_drawer',
    type: 'box',
    parentNode: drawerOffset,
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