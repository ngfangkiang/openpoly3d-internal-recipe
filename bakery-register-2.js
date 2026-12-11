// Asset: bakery_register | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi vintage bakery cash register with sliding cash drawer, crank & price marquee.
// Rig: hinge_mechanism (drawer_cash_pivot prismatic_slide, crank_pivot & flag_pivot rigid_pivot).

export const meta = {
  id: 'bakery_register',
  name: 'Bakery Register',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_counter', 'openable_drawer', 'interactive_register', 'customizable_colorway'],
  sceneTags: ['bakery', 'register', 'cash_register', 'patisserie', 'cafe', 'retro', 'shop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside open cash drawer compartment for coins, banknotes, or bakery tokens',
    top_stack: 'Top crown deck of register for small pastry sign, mini figurine, or stamp',
    slot_1: 'Counter space right beside register for receipt tray, pastry bag, or tip cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_patisserie',
      options: ['mint_patisserie', 'cream_brass', 'berry_boulangerie']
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
      max: 0.60,
      step: 0.02
    },
    hasReceiptAndBell: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Patisserie Register',
      values: { colorway: 'mint_patisserie', accentColor: '', bodyWidth: 0.48, hasReceiptAndBell: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Counter Unit',
      values: { colorway: 'cream_brass', accentColor: '', bodyWidth: 0.40, hasReceiptAndBell: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Berry Boulangerie',
      values: { colorway: 'berry_boulangerie', accentColor: '', bodyWidth: 0.60, hasReceiptAndBell: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Bakery Rush',
      values: { colorway: 'mint_patisserie', accentColor: '#FF9E2C', bodyWidth: 0.50, hasReceiptAndBell: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Brass Cashier',
      values: { colorway: 'cream_brass', accentColor: '#FF3B6B', bodyWidth: 0.54, hasReceiptAndBell: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bakery_pastry_display_case',
    'vintage_brass_counter_bell',
    'artisan_bread_basket',
    'cafe_menu_chalkboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_patisserie', 'cream_brass', 'berry_boulangerie'], 'mint_patisserie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.40, 0.60, 0.48);
  const hasReceiptAndBell = options.hasReceiptAndBell !== undefined ? Boolean(options.hasReceiptAndBell) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasReceiptAndBell, openAmount, nightMode, scale: scaleVal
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
    mint_patisserie:   { enamel: '#76C0A8', wood: '#9C6B3F', brass: '#D4A24C', iron: '#3A414A', keyCap: '#FFF6E5', totalKey: '#E05A5A', glow: '#FF9E2C', bill: '#56A846', coin: '#F2B83B' },
    cream_brass:       { enamel: '#EFE0C4', wood: '#7A4E2B', brass: '#DFAD4E', iron: '#3D3834', keyCap: '#FFF9F0', totalKey: '#C94A5A', glow: '#FF9E2C', bill: '#4D9B52', coin: '#F4C145' },
    berry_boulangerie: { enamel: '#C74B5B', wood: '#8C5C34', brass: '#D9A84E', iron: '#363A42', keyCap: '#FFF5E6', totalKey: '#4CA88B', glow: '#00E5FF', bill: '#56A846', coin: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_patisserie;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseD = 0.42 * S;
  const footH = 0.024 * S;
  const baseH = 0.128 * S;
  const drawerW = baseW - 0.068 * S;
  const drawerH = baseH - 0.068 * S;
  const drawerD = baseD * 0.72;
  const drawerSlideMax = drawerD * 0.76;
  const drawerCenterY = footH + baseH * 0.5;
  const drawerRestZ = baseD * 0.5 - drawerD * 0.5 - 0.008 * S;

  const turretW = baseW * 0.86;
  const turretH = 0.25 * S;
  const turretD = baseD * 0.84;
  const turretBaseY = footH + baseH - 0.008 * S;

  const slopeZ0 = 0.50 * turretD;
  const slopeY0 = 0.24 * turretH;
  const slopeZ1 = 0.06 * turretD;
  const slopeY1 = 0.84 * turretH;
  const slopeDz = slopeZ0 - slopeZ1;
  const slopeDy = slopeY1 - slopeY0;
  const slopeLen = Math.hypot(slopeDz, slopeDy);
  const slopeTiltX = Math.atan2(slopeDy, slopeDz);
  const slopeMidZ = (slopeZ0 + slopeZ1) * 0.5;
  const slopeMidY = turretBaseY + (slopeY0 + slopeY1) * 0.5;

  const marqueeW = turretW * 0.76;
  const marqueeH = 0.112 * S;
  const marqueeD = 0.096 * S;
  const marqueeY = turretBaseY + turretH + marqueeH * 0.5 - 0.008 * S;
  const marqueeZ = -0.22 * turretD;

  const crankY = turretBaseY + turretH * 0.46;
  const crankZ = -0.14 * turretD;
  const bellPadW = 0.135 * S;
  const bellPadD = 0.165 * S;
  const bellPadX = -baseW * 0.5 - bellPadW * 0.5 + 0.018 * S;
  const bellPadZ = 0.06 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH,
    drawerW, drawerH, drawerD, drawerSlideMax, drawerCenterY, drawerRestZ,
    turretW, turretH, turretD, turretBaseY,
    slopeLen, slopeTiltX, slopeMidZ, slopeMidY,
    marqueeW, marqueeH, marqueeD, marqueeY, marqueeZ,
    crankY, crankZ, bellPadW, bellPadD, bellPadX, bellPadZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matEnamel = makeMat('mat_reg_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.06, clearcoat: 0.32, clearcoatRoughness: 0.22
  });
  const matWood = makeMat('mat_reg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_reg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_reg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_reg_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matKeyCap = makeMat('mat_reg_keycap', 'secondary_trim', {
    color: pal.keyCap, roughness: 0.42, metalness: 0.02
  });
  const matTotalKey = makeMat('mat_reg_total_key', 'cloth_accent', {
    color: pal.totalKey, roughness: 0.40, metalness: 0.04
  });
  const matPaper = makeMat('mat_reg_paper', 'secondary_trim', {
    color: '#FFF8EB', roughness: 0.86, metalness: 0.0
  });
  const matBill = makeMat('mat_reg_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCoin = makeMat('mat_reg_coin', 'metal_hardware', {
    color: pal.coin, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_reg_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_reg_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#362D24';
    ctx2d.fillRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$12.50', w * 0.5, h * 0.53, w - 76);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH BAKED', w * 0.5, 48, w - 80);
  }, {
    width: 512, height: 256, roughness: 0.28, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearMarqueeDecal = makeCanvasDecal('mat_reg_rear_marquee', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MERCI · $12.50', w * 0.5, h * 0.52, w - 44);
  }, {
    width: 256, height: 128, roughness: 0.34, metalness: 0.15, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_reg_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7DC94';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PATISSERIE', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35, transparent: false });

  const matFlagDecal = makeCanvasDecal('mat_reg_flag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C74B5B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C74B5B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.53, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.08, transparent: false });

  const matSerialDecal = makeCanvasDecal('mat_reg_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1928-BKR', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.40, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_patisserie;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reg_enamel) matByName.mat_reg_enamel.color.set(p.enamel);
    if (matByName.mat_reg_wood) matByName.mat_reg_wood.color.set(p.wood);
    if (matByName.mat_reg_brass) matByName.mat_reg_brass.color.set(p.brass);
    if (matByName.mat_reg_iron) matByName.mat_reg_iron.color.set(p.iron);
    if (matByName.mat_reg_keycap) matByName.mat_reg_keycap.color.set(p.keyCap);
    if (matByName.mat_reg_total_key) matByName.mat_reg_total_key.color.set(p.totalKey);
    if (matByName.mat_reg_bill) matByName.mat_reg_bill.color.set(p.bill);
    if (matByName.mat_reg_coin) matByName.mat_reg_coin.color.set(p.coin);
    if (matByName.mat_reg_glow) {
      matByName.mat_reg_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reg_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_reg_glow, gHex, 1.35);
    }
    if (matByName.mat_reg_display_decal) {
      setDayEmissive(matByName.mat_reg_display_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_reg_display_decal, gHex, 1.15);
    }
    if (matByName.mat_reg_rear_marquee) {
      setDayEmissive(matByName.mat_reg_rear_marquee, gHex, 0.10);
      setNightEmissive(matByName.mat_reg_rear_marquee, gHex, 0.75);
    }
  });

  // 1. Primary Oak Plinth & Rubber-Cushioned Feet
  const plinthGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.028 * S, L.baseD * 0.80, 0.010 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('register_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.008 * S], [0.024 * S, 0.018 * S], [0.028 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH + 0.008 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`register_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const trim = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      trim.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(trim);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.72, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerTrimGeo.dispose(); rivetGeo.dispose();

  mountSurfaceDecal('register_rear_serial', plinthMesh, matSerialDecal, [0.14 * S, 0.052 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Articulated Prismatic Sliding Cash Drawer
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.drawerCenterY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cash_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.036 * S, L.baseH - 0.034 * S, 0.022 * S, 0.007 * S, 2, smoothVal));
  const drawerFront = markNamedPart(makeMesh('cash_drawer_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const handlePts = [
    [-0.058 * S, 0, L.drawerD * 0.5 + 0.016 * S],
    [-0.044 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0, 0, L.drawerD * 0.5 + 0.048 * S],
    [0.044 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0.058 * S, 0, L.drawerD * 0.5 + 0.016 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 16, 10, { profile: 'round', capEnds: true });
  const handleMesh = markNamedPart(makeMesh('cash_drawer_handle', handleGeo, matBrass));
  drawerOffset.add(handleMesh);
  handleGeo.dispose();

  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.006 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const ros = makeMesh(`drawer_rosette_${sx > 0 ? 'l' : 'r'}`, rosetteGeo, matBrass);
    ros.rotation.x = Math.PI * 0.5;
    ros.position.set(sx * 0.058 * S, 0, L.drawerD * 0.5 + 0.018 * S);
    drawerOffset.add(ros);
  }
  rosetteGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.020 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const keyhole = makeMesh('drawer_keyhole', keyholeGeo, matBrass);
  keyhole.position.set(0.115 * S, 0.006 * S, L.drawerD * 0.5 + 0.021 * S);
  drawerOffset.add(keyhole);
  keyholeGeo.dispose();

  // Interior cash tray dividers, banknotes & coins
  const trayFloorY = -L.drawerH * 0.5 + L.drawerH * 0.26;
  const divH = L.drawerH * 0.56;
  const crossDivGeo = makeRoundedBox(L.drawerW - 0.032 * S, divH, 0.008 * S, 0.002 * S, 1, 2.4);
  const crossDiv = makeMesh('drawer_divider_cross', crossDivGeo, matWood);
  crossDiv.position.set(0, trayFloorY + divH * 0.5, 0.015 * S);
  drawerOffset.add(crossDiv);
  crossDivGeo.dispose();

  const longDivGeo = makeRoundedBox(0.008 * S, divH, L.drawerD - 0.034 * S, 0.002 * S, 1, 2.4);
  for (const [dIdx, dx] of [-L.drawerW * 0.16, L.drawerW * 0.16].entries()) {
    const lDiv = makeMesh(`drawer_divider_long_${dIdx + 1}`, longDivGeo, matWood);
    lDiv.position.set(dx, trayFloorY + divH * 0.5, 0);
    drawerOffset.add(lDiv);
  }
  longDivGeo.dispose();

  const billGeo = makeRoundedBox(L.drawerW * 0.24, 0.006 * S, L.drawerD * 0.36, 0.0015 * S, 1, 2.2);
  const billClipGeo = makeRoundedBox(L.drawerW * 0.18, 0.005 * S, 0.012 * S, 0.0015 * S, 1, 2.4);
  for (const [bIdx, bx] of [-L.drawerW * 0.31, 0, L.drawerW * 0.31].entries()) {
    for (let layer = 0; layer < 2; layer++) {
      const bill = makeMesh(`drawer_bill_${bIdx + 1}_${layer + 1}`, billGeo, matBill);
      bill.position.set(bx, trayFloorY + 0.003 * S + layer * 0.0065 * S, -L.drawerD * 0.20);
      bill.rotation.y = (layer === 0 ? 0.03 : -0.025) * (bIdx - 1);
      drawerOffset.add(bill);
    }
    const clip = makeMesh(`drawer_bill_clip_${bIdx + 1}`, billClipGeo, matBrass);
    clip.position.set(bx, trayFloorY + 0.016 * S, -L.drawerD * 0.28);
    drawerOffset.add(clip);
  }
  billGeo.dispose(); billClipGeo.dispose();

  const rCoin = 0.018 * S;
  const coinStackGeo = makeLatheProfile([
    [0, 0], [rCoin, 0], [rCoin, 0.016 * S], [rCoin * 0.92, 0.019 * S], [0, 0.019 * S]
  ], 14);
  for (const [cIdx, cx] of [-L.drawerW * 0.31, 0, L.drawerW * 0.31].entries()) {
    const coin = makeMesh(`drawer_coins_${cIdx + 1}`, coinStackGeo, matCoin);
    coin.position.set(cx, trayFloorY, L.drawerD * 0.23);
    drawerOffset.add(coin);
  }
  coinStackGeo.dispose();

  // 3. Upper Curved Enamel Register Turret & Brass Trim Ribs
  const turretPts = [
    [-0.50 * L.turretD, 0],
    [0.50 * L.turretD, 0],
    [0.50 * L.turretD, 0.24 * L.turretH],
    [0.06 * L.turretD, 0.84 * L.turretH],
    [-0.02 * L.turretD, L.turretH],
    [-0.44 * L.turretD, L.turretH],
    [-0.50 * L.turretD, 0.86 * L.turretH]
  ];
  const turretGeo = makeBeveledExtrude(turretPts, L.turretW, 0.016 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  const turretMesh = markNamedPart(makeMesh('register_turret_body', turretGeo, matEnamel));
  turretMesh.position.set(0, L.turretBaseY, 0);
  animGroup.add(turretMesh);
  turretGeo.dispose();

  const ribPts = [
    [-0.48 * L.turretD, 0.01 * L.turretH],
    [0.48 * L.turretD, 0.01 * L.turretH],
    [0.48 * L.turretD, 0.24 * L.turretH],
    [0.05 * L.turretD, 0.83 * L.turretH],
    [-0.02 * L.turretD, 0.98 * L.turretH],
    [-0.43 * L.turretD, 0.98 * L.turretH],
    [-0.48 * L.turretD, 0.85 * L.turretH]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.016 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`turret_brass_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBrass);
    rib.position.set(sx * (L.turretW * 0.5 + 0.008 * S), L.turretBaseY, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Rear ventilation grille on turret back (-Z)
  const rearVentGeo = makeRecessedPanel(L.turretW * 0.62, L.turretH * 0.44, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = makeMesh('turret_rear_vent', rearVentGeo, matIron);
  rearVent.position.set(0, L.turretBaseY + L.turretH * 0.48, -L.turretD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.turretW * 0.52, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`turret_rear_louver_${lv + 1}`, louverGeo, matBrass);
    louver.position.set(0, L.turretBaseY + L.turretH * (0.38 + lv * 0.10), -L.turretD * 0.5 - 0.012 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Front PATISSERIE badge plate
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.54, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const badgePlate = makeMesh('register_front_badge_plate', badgePlateGeo, matBrass);
  badgePlate.position.set(0, L.turretBaseY + 0.032 * S, L.turretD * 0.5 + 0.012 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('register_front_badge', badgePlate, matBadgeDecal, [L.turretW * 0.48, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sloped Keyboard Bed & Mechanical Typewriter Keys
  const keybedGroup = new THREE.Group();
  keybedGroup.name = 'register_keybed_group';
  keybedGroup.position.set(0, L.slopeMidY, L.slopeMidZ);
  keybedGroup.rotation.x = L.slopeTiltX;
  animGroup.add(keybedGroup);

  const keyBezelGeo = makeRecessedPanel(L.turretW * 0.84, 0.026 * S, L.slopeLen * 0.84, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
  const keyBezel = markNamedPart(makeMesh('register_keypad_bezel', keyBezelGeo, matIron));
  keyBezel.position.set(0, 0.008 * S, 0);
  keybedGroup.add(keyBezel);
  keyBezelGeo.dispose();

  const rKey = 0.016 * S;
  const keyStemGeo = makeLatheProfile([
    [0, 0], [rKey * 0.36, 0], [rKey * 0.36, 0.018 * S], [rKey * 1.04, 0.020 * S], [rKey * 1.04, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const keyCapGeo = makeLatheProfile([
    [0, 0.026 * S], [rKey * 0.88, 0.026 * S], [rKey * 0.84, 0.034 * S], [0, 0.035 * S]
  ], 12);

  const keyCols = 4;
  const keyRows = 3;
  const keySpanX = L.turretW * 0.58;
  const keySpanZ = L.slopeLen * 0.56;
  for (let row = 0; row < keyRows; row++) {
    for (let col = 0; col < keyCols; col++) {
      const kx = -keySpanX * 0.5 - 0.022 * S + (col / (keyCols - 1)) * keySpanX;
      const kz = -keySpanZ * 0.5 + (row / (keyRows - 1)) * keySpanZ;
      const stem = makeMesh(`key_stem_${row + 1}_${col + 1}`, keyStemGeo, matBrass);
      stem.position.set(kx, 0.006 * S, kz);
      keybedGroup.add(stem);

      const cap = makeMesh(`key_cap_${row + 1}_${col + 1}`, keyCapGeo, matKeyCap);
      cap.position.set(kx, 0.006 * S, kz);
      keybedGroup.add(cap);
    }
  }
  keyStemGeo.dispose(); keyCapGeo.dispose();

  const totalKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, L.slopeLen * 0.42, 0.006 * S, 1, 2.6));
  const totalKey = markNamedPart(makeMesh('register_total_key', totalKeyGeo, matTotalKey));
  totalKey.position.set(L.turretW * 0.31, 0.024 * S, 0.012 * S);
  keybedGroup.add(totalKey);
  totalKeyGeo.dispose();

  // 5. Top Price Display Marquee Box & Pop-Up OPEN Flag
  const marqueeGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.014 * S, 0.026 * S, 0.007 * S, { upAxis: '+z' });
  const marqueeMesh = markNamedPart(makeMesh('register_price_marquee', marqueeGeo, matBrass));
  marqueeMesh.position.set(0, L.marqueeY, L.marqueeZ);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const displayBackGeo = makeRoundedBox(L.marqueeW - 0.032 * S, L.marqueeH - 0.032 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const displayBack = makeMesh('marquee_display_back', displayBackGeo, matIron);
  displayBack.position.set(0, L.marqueeY, L.marqueeZ + L.marqueeD * 0.5 - 0.024 * S);
  animGroup.add(displayBack);
  displayBackGeo.dispose();

  mountSurfaceDecal('marquee_price_readout', displayBack, matDisplayDecal, [L.marqueeW - 0.036 * S, L.marqueeH - 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.marqueeW - 0.030 * S, L.marqueeH - 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const glassPane = makeMesh('marquee_front_glass', glassGeo, matGlass, false);
  glassPane.position.set(0, L.marqueeY, L.marqueeZ + L.marqueeD * 0.5 - 0.005 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  mountSurfaceDecal('marquee_rear_customer_readout', marqueeMesh, matRearMarqueeDecal, [L.marqueeW * 0.78, L.marqueeH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lampBeadGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const bead = makeMesh(`marquee_lamp_bead_${sx > 0 ? 'l' : 'r'}`, lampBeadGeo, matGlow, false);
    bead.position.set(sx * (L.marqueeW * 0.5 + 0.004 * S), L.marqueeY + L.marqueeH * 0.24, L.marqueeZ + 0.006 * S);
    animGroup.add(bead);
  }
  lampBeadGeo.dispose();

  // Hinged Pop-Up Flag on Marquee Crown
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.marqueeY + L.marqueeH * 0.5 - 0.004 * S, L.marqueeZ - L.marqueeD * 0.12], {
    role: 'indicator_flag',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const flagOffset = makeOffsetGroup(flagPivot, 'flag_open_offset', {
    rot: [-(1 - openAmount) * 0.58, 0, 0]
  });

  const flagStemGeo = makeRoundedBox(0.014 * S, 0.034 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const flagStem = makeMesh('marquee_flag_stem', flagStemGeo, matBrass);
  flagStem.position.set(0, 0.014 * S, 0);
  flagOffset.add(flagStem);
  flagStemGeo.dispose();

  const flagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const flagPlate = markNamedPart(makeMesh('marquee_flag_plate', flagPlateGeo, matBrass));
  flagPlate.position.set(0, 0.052 * S, 0);
  flagOffset.add(flagPlate);
  flagPlateGeo.dispose();

  mountSurfaceDecal('marquee_flag_sign', flagPlate, matFlagDecal, [0.098 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: flagOffset
  });

  // 6. Side Mechanical Crank Handle (-X cheek)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [-L.turretW * 0.5 - 0.016 * S, L.crankY, L.crankZ], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_spin_offset', {
    rot: [-openAmount * 1.45, 0, 0]
  });

  const crankHubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.024 * S, -0.022 * S], [0.026 * S, 0.008 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const crankHub = makeMesh('crank_hub', crankHubGeo, matBrass);
  crankHub.rotation.z = Math.PI * 0.5;
  crankOffset.add(crankHub);
  crankHubGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.118 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const crankArm = markNamedPart(makeMesh('crank_arm', crankArmGeo, matBrass));
  crankArm.position.set(-0.012 * S, 0.050 * S, 0);
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.016 * S, 0.018 * S], [0.018 * S, 0.048 * S], [0.013 * S, 0.068 * S], [0, 0.072 * S]
  ], 14);
  const crankGrip = markNamedPart(makeMesh('crank_wooden_grip', crankGripGeo, matWood));
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.016 * S, 0.098 * S, 0);
  crankOffset.add(crankGrip);
  crankGripGeo.dispose();

  // 7. Structure Knob: Receipt Paper Roll (+X) & Countertop Brass Service Bell (-X Side Tray)
  if (hasReceiptAndBell) {
    const rRoll = 0.036 * S;
    const rollX = L.turretW * 0.5 + 0.036 * S;
    const rollY = L.turretBaseY + L.turretH * 0.56;
    const rollZ = -0.18 * L.turretD;

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.086 * S, 0.086 * S, 0.008 * S, 1, 2.6));
    const bracket = markNamedPart(makeMesh('receipt_printer_housing', bracketGeo, matEnamel));
    bracket.position.set(L.turretW * 0.5 + 0.022 * S, rollY - 0.012 * S, rollZ);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const rollGeo = makeLatheProfile([
      [0, -0.026 * S], [rRoll, -0.026 * S], [rRoll, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const paperRoll = markNamedPart(makeMesh('receipt_paper_roll', rollGeo, matPaper));
    paperRoll.rotation.z = -Math.PI * 0.5;
    paperRoll.position.set(rollX + 0.006 * S, rollY + 0.014 * S, rollZ);
    animGroup.add(paperRoll);
    rollGeo.dispose();

    const receiptPts = [
      [rollX + 0.006 * S, rollY + 0.036 * S, rollZ + 0.024 * S],
      [rollX + 0.008 * S, rollY + 0.022 * S, rollZ + 0.072 * S],
      [rollX + 0.010 * S, rollY - 0.024 * S, rollZ + 0.098 * S],
      [rollX + 0.008 * S, rollY - 0.068 * S, rollZ + 0.082 * S]
    ];
    const receiptGeo = makeTaperedTube(receiptPts, 0.024 * S, 14, 8, {
      profile: 'ribbon', aspect: 0.12, normalHint: [0, 0, 1], capEnds: true
    });
    const receiptSlip = markNamedPart(makeMesh('receipt_curled_slip', receiptGeo, matPaper));
    animGroup.add(receiptSlip);
    receiptGeo.dispose();

    const tearBarGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    const tearBar = makeMesh('receipt_tear_bar', tearBarGeo, matBrass);
    tearBar.position.set(rollX + 0.006 * S, rollY + 0.032 * S, rollZ + 0.044 * S);
    animGroup.add(tearBar);
    tearBarGeo.dispose();

    // Integrated Oak Side Tray & Brass Countertop Service Bell
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellPadW, 0.024 * S, L.bellPadD, 0.006 * S, 1, 2.6));
    const sideTray = markNamedPart(makeMesh('service_bell_tray', trayGeo, matWood));
    sideTray.position.set(L.bellPadX, L.footH + 0.012 * S, L.bellPadZ);
    animGroup.add(sideTray);
    trayGeo.dispose();

    const trayFootGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.016 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 10);
    for (const sz of [-1, 1]) {
      const tFoot = makeMesh(`bell_tray_foot_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matRubber);
      tFoot.position.set(L.bellPadX - L.bellPadW * 0.30, 0, L.bellPadZ + sz * (L.bellPadD * 0.32));
      animGroup.add(tFoot);
    }
    trayFootGeo.dispose();

    const bellY = L.footH + 0.022 * S;
    const rBell = 0.046 * S;
    const bellBaseGeo = makeLatheProfile([
      [0, 0], [rBell * 1.08, 0], [rBell * 1.08, 0.010 * S], [rBell * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const bellBase = makeMesh('service_bell_base', bellBaseGeo, matIron);
    bellBase.position.set(L.bellPadX - 0.006 * S, bellY, L.bellPadZ);
    animGroup.add(bellBase);
    bellBaseGeo.dispose();

    const bellDomeGeo = makeLatheProfile([
      [0, 0.010 * S], [rBell, 0.010 * S], [rBell * 0.98, 0.024 * S],
      [rBell * 0.80, 0.044 * S], [rBell * 0.44, 0.056 * S], [0, 0.059 * S]
    ], 18);
    const bellDome = markNamedPart(makeMesh('service_bell_dome', bellDomeGeo, matBrass));
    bellDome.position.set(L.bellPadX - 0.006 * S, bellY, L.bellPadZ);
    animGroup.add(bellDome);
    bellDomeGeo.dispose();

    const plungerGeo = makeLatheProfile([
      [0, 0.054 * S], [0.006 * S, 0.054 * S], [0.006 * S, 0.066 * S],
      [0.014 * S, 0.068 * S], [0.014 * S, 0.075 * S], [0, 0.076 * S]
    ], 12);
    const bellPlunger = makeMesh('service_bell_plunger', plungerGeo, matBrass);
    bellPlunger.position.set(L.bellPadX - 0.006 * S, bellY, L.bellPadZ);
    animGroup.add(bellPlunger);
    plungerGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('interior_socket', drawerOffset, [0, trayFloorY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.marqueeY + L.marqueeH * 0.5, L.marqueeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.10 * S, 0, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bakery_register_body',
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