// Asset: retro_cash_register | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stepped vintage mechanical cash register with sliding hollow till, hinged side crank, backlit marquee, and optional receipt dispenser.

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
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'cash_register', 'vintage', 'shop', 'counter', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding cash drawer till for coins, bills, or small key pickups',
    top_stack: 'Top of the vintage register marquee hood for small shop signs or counter bells',
    slot_1: 'Side receipt tray on the left housing for paper slips or small tickets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'mint_diner', 'crimson_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    registerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.02
    },
    hasReceiptRoll: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Antique Brass Register',
      values: { colorway: 'antique_brass', accentColor: '', registerWidth: 0.54, hasReceiptRoll: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Diner Till',
      values: { colorway: 'mint_diner', accentColor: '', registerWidth: 0.44, hasReceiptRoll: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Bakery Register',
      values: { colorway: 'crimson_bakery', accentColor: '', registerWidth: 0.68, hasReceiptRoll: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'After-Hours Backlit Register',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', registerWidth: 0.56, hasReceiptRoll: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Diner Counter Register',
      values: { colorway: 'mint_diner', accentColor: '#00E5FF', registerWidth: 0.60, hasReceiptRoll: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_counter_bell',
    'retro_rotary_phone',
    'wooden_shop_signboard',
    'brass_coin_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'mint_diner', 'crimson_bakery'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.44, 0.68, 0.54);
  const hasReceiptRoll = options.hasReceiptRoll !== undefined ? Boolean(options.hasReceiptRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasReceiptRoll, openAmount, nightMode, scale: scaleVal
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
    antique_brass: {
      body: '#C69546', wood: '#6E4726', brass: '#E2B45A', iron: '#3A414A',
      keyIvory: '#FFF6E5', keyAccent: '#C93B4B', paper: '#F4EFE4', bill: '#4D8C57', glow: '#FF9E2C'
    },
    mint_diner: {
      body: '#5BB09C', wood: '#8B5A32', brass: '#D4DBE2', iron: '#38414C',
      keyIvory: '#FFF9EE', keyAccent: '#E05A47', paper: '#F7F3EA', bill: '#4A8E59', glow: '#00E5FF'
    },
    crimson_bakery: {
      body: '#B53842', wood: '#5E3A22', brass: '#DEB156', iron: '#343A44',
      keyIvory: '#FFF5E1', keyAccent: '#2F6FD6', paper: '#F6F0E4', bill: '#4B8B56', glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = registerWidth * S;
  const baseH = 0.145 * S;
  const baseD = 0.44 * S;
  const footH = 0.024 * S;
  const wallT = 0.026 * S;

  const drawerW = baseW - wallT * 2 - 0.014 * S;
  const drawerH = baseH - wallT * 2 - 0.012 * S;
  const drawerD = baseD * 0.76;
  const drawerCenterY = footH + baseH * 0.5;
  const drawerRestZ = baseD * 0.5 - drawerD * 0.5 - 0.008 * S;
  const drawerSlideMax = 0.18 * S;

  const bodyBaseY = footH + baseH - 0.008 * S;
  const bodyW = baseW * 0.86;
  const bodyD = baseD * 0.84;
  const bodyHalfD = bodyD * 0.5;
  const bodyH = 0.275 * S;
  const deckBotY = 0.055 * S;
  const deckTopY = 0.195 * S;
  const deckTopZ = 0.025 * S;
  const hoodFrontZ = 0.008 * S;
  const hoodRearZ = -bodyHalfD + 0.025 * S;
  const rearShoulderY = 0.215 * S;

  const marqueeW = bodyW * 0.80;
  const marqueeH = 0.105 * S;
  const marqueeD = 0.135 * S;
  const marqueeY = bodyBaseY + bodyH + marqueeH * 0.5 - 0.010 * S;
  const marqueeZ = (hoodFrontZ + hoodRearZ) * 0.5;

  const crankY = bodyBaseY + 0.145 * S;
  const crankZ = -0.025 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT,
    drawerW, drawerH, drawerD, drawerCenterY, drawerRestZ, drawerSlideMax,
    bodyBaseY, bodyW, bodyD, bodyHalfD, bodyH,
    deckBotY, deckTopY, deckTopZ, hoodFrontZ, hoodRearZ, rearShoulderY,
    marqueeW, marqueeH, marqueeD, marqueeY, marqueeZ,
    crankY, crankZ, hasReceiptRoll
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matWood = makeMat('mat_reg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBody = makeMat('mat_reg_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_reg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_reg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matKeyIvory = makeMat('mat_reg_key_ivory', 'secondary_trim', {
    color: pal.keyIvory, roughness: 0.44, metalness: 0.04
  });
  const matKeyAccent = makeMat('mat_reg_key_accent', 'cloth_accent', {
    color: pal.keyAccent, roughness: 0.46, metalness: 0.04
  });
  const matPaper = makeMat('mat_reg_paper', 'secondary_trim', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matBill = makeMat('mat_reg_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLamp = makeMat('mat_reg_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_reg_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#19211E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const slotW = (w - 48) / 4;
    const digits = ['$', '1', '2', '.50'];
    for (let i = 0; i < 4; i++) {
      const sx = 24 + i * slotW;
      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.fillRect(sx + 4, 22, slotW - 8, h - 44);
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(sx + 4, 22, slotW - 8, h - 44);
      ctx2d.fillStyle = i === 0 ? '#C93B4B' : '#1E242B';
      ctx2d.font = 'bold 54px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(digits[i], sx + slotW * 0.5, h * 0.52, slotW - 18);
    }
  }, {
    width: 512, height: 160, roughness: 0.36, metalness: 0.04, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_reg_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NATIONAL NO. 42', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#D4B678';
    ctx2d.fillText('PAT. 1928 · VERIFIED', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reg_body) matByName.mat_reg_body.color.set(p.body);
    if (matByName.mat_reg_wood) matByName.mat_reg_wood.color.set(p.wood);
    if (matByName.mat_reg_brass) matByName.mat_reg_brass.color.set(p.brass);
    if (matByName.mat_reg_iron) matByName.mat_reg_iron.color.set(p.iron);
    if (matByName.mat_reg_key_ivory) matByName.mat_reg_key_ivory.color.set(p.keyIvory);
    if (matByName.mat_reg_key_accent) matByName.mat_reg_key_accent.color.set(p.keyAccent);
    if (matByName.mat_reg_lamp) {
      matByName.mat_reg_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_reg_lamp, gHex, 0.18);
      setNightEmissive(matByName.mat_reg_lamp, gHex, 1.55);
    }
    if (matByName.mat_reg_display_decal) {
      setDayEmissive(matByName.mat_reg_display_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_reg_display_decal, gHex, 0.92);
    }
  });

  // 1. Hollow Wooden Base Cabinet (+Z open bay for sliding cash drawer)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseD * 0.84, 0.012 * S, { face: '+z' });
  const baseMesh = markNamedPart(makeMesh('register_base_cabinet', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, L.footH * 0.35],
    [0.022 * S, L.footH * 0.72], [0.030 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.baseH + 0.006 * S, 0.034 * S, 0.008 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`base_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const plinthLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, 0.018 * S, L.baseD + 0.014 * S, 0.006 * S, 2, smoothVal));
  const plinthLip = makeMesh('base_top_molding', plinthLipGeo, matBrass);
  plinthLip.position.set(0, L.footH + L.baseH - 0.004 * S, 0);
  animGroup.add(plinthLip);
  plinthLipGeo.dispose();

  // 2. Articulated Prismatic Cash Drawer + Till Contents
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

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.007 * S, { upAxis: '+y' });
  const drawerMesh = markNamedPart(makeMesh('cash_drawer_till', drawerBoxGeo, matWood));
  drawerOffset.add(drawerMesh);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, smoothVal));
  const drawerFace = markNamedPart(makeMesh('cash_drawer_faceplate', drawerFaceGeo, matBrass));
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = makeTaperedTube([
    [-0.052 * S, 0, 0],
    [-0.044 * S, 0, 0.028 * S],
    [0, 0, 0.036 * S],
    [0.044 * S, 0, 0.028 * S],
    [0.052 * S, 0, 0]
  ], 0.0085 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
  const drawerPull = markNamedPart(makeMesh('cash_drawer_pull', pullGeo, matIron));
  drawerPull.position.set(0, -0.004 * S, L.drawerD * 0.5 + 0.014 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.008 * S, 0.004 * S, 1, 2.5));
  const keyhole = makeMesh('cash_drawer_keyhole', keyholeGeo, matIron);
  keyhole.position.set(L.drawerW * 0.34, 0.002 * S, L.drawerD * 0.5 + 0.018 * S);
  drawerOffset.add(keyhole);
  keyholeGeo.dispose();

  // Interior till dividers, paper bills, and coin stacks
  const divGeo = makeRoundedBox(0.009 * S, L.drawerH * 0.62, L.drawerD * 0.78, 0.002 * S, 1, 2.5);
  for (const [dIdx, dx] of [-L.drawerW * 0.16, L.drawerW * 0.16].entries()) {
    const div = makeMesh(`till_divider_${dIdx + 1}`, divGeo, matWood);
    div.position.set(dx, -0.006 * S, 0);
    drawerOffset.add(div);
  }
  divGeo.dispose();

  const billStackGeo = makeRoundedBox(L.drawerW * 0.24, 0.022 * S, L.drawerD * 0.54, 0.003 * S, 1, 2.5);
  const billStrapGeo = makeRoundedBox(L.drawerW * 0.246, 0.025 * S, 0.022 * S, 0.002 * S, 1, 2.5);
  for (const [bIdx, bx] of [-L.drawerW * 0.32, 0].entries()) {
    const bills = makeMesh(`till_bills_${bIdx + 1}`, billStackGeo, matBill);
    bills.position.set(bx, -L.drawerH * 0.22, 0.012 * S);
    drawerOffset.add(bills);

    const strap = makeMesh(`till_bill_strap_${bIdx + 1}`, billStrapGeo, matPaper);
    strap.position.set(bx, -L.drawerH * 0.22, 0.012 * S);
    drawerOffset.add(strap);
  }
  billStackGeo.dispose();
  billStrapGeo.dispose();

  const coinStackGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(12, 8));
  for (const [cIdx, cz] of [-0.045 * S, 0.008 * S, 0.058 * S].entries()) {
    const coins = makeMesh(`till_coins_${cIdx + 1}`, coinStackGeo, matBrass);
    coins.position.set(L.drawerW * 0.31, -L.drawerH * 0.36, cz);
    drawerOffset.add(coins);
  }
  coinStackGeo.dispose();

  // 3. Sculpted Stepped Upper Register Body (Extruded along X: u -> +Z, v -> +Y)
  const bodyProfile = [
    [-L.bodyHalfD, 0],
    [L.bodyHalfD, 0],
    [L.bodyHalfD, L.deckBotY],
    [L.deckTopZ, L.deckTopY],
    [L.hoodFrontZ, L.bodyH],
    [L.hoodRearZ, L.bodyH],
    [-L.bodyHalfD, L.rearShoulderY]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyProfile, L.bodyW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const bodyMesh = markNamedPart(makeMesh('register_upper_housing', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Marble/cream change-shelf ledge at front of upper body
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.016 * S, 0.068 * S, 0.005 * S, 2, smoothVal));
  const changeShelf = markNamedPart(makeMesh('register_change_shelf', shelfGeo, matKeyIvory));
  changeShelf.position.set(0, L.bodyBaseY + 0.022 * S, L.bodyHalfD + 0.024 * S);
  animGroup.add(changeShelf);
  shelfGeo.dispose();

  // Side ornate brass relief trims (left + right)
  const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.145 * S, 0.22 * S, 0.005 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const sideFrame = makeMesh(`housing_side_trim_${sx > 0 ? 'l' : 'r'}`, sideFrameGeo, matBrass);
    sideFrame.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyBaseY + 0.115 * S, -0.025 * S);
    animGroup.add(sideFrame);
  }
  sideFrameGeo.dispose();

  // Rear cooling louvers & vintage manufacturer nameplate (back_34 detail)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matIron);
    louver.position.set(0, L.bodyBaseY + 0.065 * S + li * 0.024 * S, -L.bodyHalfD - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_manufacturer_plaque', bodyMesh, matPlaqueDecal, [L.bodyW * 0.44, 0.056 * S], {
    face: '-z',
    offsetUV: [0, 0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Sloped Mechanical Keyboard Deck (3 rows x 4 columns = 12 chunky keys)
  const deckDu = L.bodyHalfD - L.deckTopZ;
  const deckDv = L.deckTopY - L.deckBotY;
  const deckLen = Math.hypot(deckDu, deckDv);
  const deckSlopeAng = Math.atan2(deckDv, deckDu);

  const keyBezelGeo = makeRecessedPanel(L.bodyW * 0.84, 0.022 * S, deckLen * 0.88, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
  const keyBezel = markNamedPart(makeMesh('keyboard_deck_bezel', keyBezelGeo, matIron));
  keyBezel.position.set(0, L.bodyBaseY + (L.deckBotY + L.deckTopY) * 0.5 + 0.004 * S, (L.bodyHalfD + L.deckTopZ) * 0.5 + 0.004 * S);
  keyBezel.rotation.x = deckSlopeAng;
  animGroup.add(keyBezel);
  keyBezelGeo.dispose();

  const keyCapGeo = makeLatheProfile([
    [0, -0.014 * S], [0.0065 * S, -0.014 * S], [0.0065 * S, 0.016 * S],
    [0.0165 * S, 0.020 * S], [0.0175 * S, 0.029 * S], [0.014 * S, 0.033 * S], [0, 0.034 * S]
  ], lodSeg(10, 8));

  const cols = 4;
  const rows = 3;
  const keySpanX = L.bodyW * 0.62;
  for (let r = 0; r < rows; r++) {
    const tRow = 0.22 + (r / (rows - 1)) * 0.56;
    const ky = L.bodyBaseY + L.deckBotY + deckDv * tRow + 0.006 * S;
    const kz = L.bodyHalfD - deckDu * tRow + 0.006 * S;
    for (let c = 0; c < cols; c++) {
      const kx = -keySpanX * 0.5 + (c / (cols - 1)) * keySpanX;
      const isAccentKey = (r === 2 && c === 3) || (r === 0 && c === 0);
      const kMat = isAccentKey ? matKeyAccent : matKeyIvory;
      const keyMesh = makeMesh(`register_key_r${r + 1}_c${c + 1}`, keyCapGeo, kMat);
      keyMesh.position.set(kx, ky, kz);
      keyMesh.rotation.x = deckSlopeAng;
      animGroup.add(keyMesh);
    }
  }
  keyCapGeo.dispose();

  // 5. Top Marquee Display Window (Front & Rear Readout + Backlit Glass + Indicator Lamp)
  const marqueeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.018 * S, 0.024 * S, 0.009 * S, { face: '+z' }));
  const marqueeMesh = markNamedPart(makeMesh('marquee_display_hood', marqueeGeo, matBrass));
  marqueeMesh.position.set(0, L.marqueeY, L.marqueeZ);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const screenBackZ = L.marqueeZ + L.marqueeD * 0.5 - 0.018 * S;
  const screenPlateGeo = makeRoundedBox(L.marqueeW - 0.044 * S, L.marqueeH - 0.040 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const screenPlate = makeMesh('marquee_screen_plate', screenPlateGeo, matIron);
  screenPlate.position.set(0, L.marqueeY, screenBackZ);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('marquee_price_display_front', screenPlate, matDisplayDecal, [L.marqueeW - 0.048 * S, L.marqueeH - 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear customer-facing price display decal on -Z of marquee hood
  mountSurfaceDecal('marquee_price_display_rear', marqueeMesh, matDisplayDecal, [L.marqueeW * 0.72, L.marqueeH * 0.56], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.marqueeW - 0.038 * S, L.marqueeH - 0.036 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const marqueeGlass = markNamedPart(makeMesh('marquee_front_glass', glassGeo, matGlass, false));
  marqueeGlass.position.set(0, L.marqueeY, L.marqueeZ + L.marqueeD * 0.5 - 0.004 * S);
  animGroup.add(marqueeGlass);
  glassGeo.dispose();

  // Ornamental top brass crest + warm dome indicator lamp
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW * 0.72, 0.020 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  const crestBar = markNamedPart(makeMesh('marquee_top_crest', crestGeo, matBrass));
  crestBar.position.set(0, L.marqueeY + L.marqueeH * 0.5 + 0.008 * S, L.marqueeZ);
  animGroup.add(crestBar);
  crestGeo.dispose();

  const lampBaseGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(10, 8));
  const lampBase = makeMesh('status_lamp_collar', lampBaseGeo, matIron);
  lampBase.position.set(L.marqueeW * 0.30, L.marqueeY + L.marqueeH * 0.5 - 0.002 * S, L.marqueeZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.015 * S, lodSeg(12, 8), lodSeg(10, 6));
  const statusLamp = markNamedPart(makeMesh('status_indicator_lamp', bulbGeo, matLamp, false));
  statusLamp.position.set(L.marqueeW * 0.30, L.marqueeY + L.marqueeH * 0.5 + 0.016 * S, L.marqueeZ);
  animGroup.add(statusLamp);
  bulbGeo.dispose();

  // 6. Right-Side Articulated Mechanical Hand Crank (lever_pivot on -X side)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bodyW * 0.5 - 0.006 * S, L.crankY, L.crankZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [-openAmount * 0.72, 0, 0]
  });

  const crankHubGeo = makeLatheProfile([
    [0, -0.014 * S], [0.028 * S, -0.014 * S], [0.026 * S, 0.016 * S],
    [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  const crankHub = makeMesh('crank_hub_boss', crankHubGeo, matBrass);
  crankHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(crankHub);
  crankHubGeo.dispose();

  const crankArmGeo = makeTaperedTube([
    [-0.014 * S, 0, 0],
    [-0.028 * S, 0.048 * S, 0.014 * S],
    [-0.036 * S, 0.098 * S, 0.030 * S],
    [-0.038 * S, 0.132 * S, 0.036 * S]
  ], [0.012 * S, 0.010 * S, 0.009 * S, 0.011 * S], lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
  const crankArm = markNamedPart(makeMesh('crank_forged_arm', crankArmGeo, matIron));
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.016 * S, 0.018 * S],
    [0.018 * S, 0.042 * S], [0.014 * S, 0.064 * S], [0.008 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(12, 8));
  const crankGrip = markNamedPart(makeMesh('crank_wood_grip', crankGripGeo, matWood));
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.032 * S, 0.132 * S, 0.036 * S);
  leverOffset.add(crankGrip);
  crankGripGeo.dispose();

  // 7. Optional Left-Side Receipt Roll Dispenser (+X hero asymmetry)
  if (L.hasReceiptRoll) {
    const recX = L.bodyW * 0.5 + 0.042 * S;
    const recY = L.bodyBaseY + 0.140 * S;
    const recZ = -0.015 * S;

    const recBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.125 * S, 0.135 * S, 0.014 * S, 2, smoothVal));
    const recBox = markNamedPart(makeMesh('receipt_dispenser_housing', recBoxGeo, matBody));
    recBox.position.set(recX, recY, recZ);
    animGroup.add(recBox);
    recBoxGeo.dispose();

    const spoolGeo = makeLatheProfile([
      [0, -0.032 * S], [0.034 * S, -0.032 * S], [0.034 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(14, 8));
    const spool = markNamedPart(makeMesh('receipt_paper_spool', spoolGeo, matPaper));
    spool.rotation.z = Math.PI * 0.5;
    spool.position.set(recX + 0.012 * S, recY + 0.012 * S, recZ);
    animGroup.add(spool);
    spoolGeo.dispose();

    const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.010 * S, 0.016 * S, 0.002 * S, 1, 2.5));
    const tearBar = makeMesh('receipt_tear_bar', tearBarGeo, matBrass);
    tearBar.position.set(recX + 0.008 * S, recY + 0.066 * S, recZ + 0.022 * S);
    animGroup.add(tearBar);
    tearBarGeo.dispose();

    const slipGeo = makeTaperedTube([
      [recX + 0.008 * S, recY + 0.056 * S, recZ + 0.010 * S],
      [recX + 0.008 * S, recY + 0.092 * S, recZ + 0.026 * S],
      [recX + 0.008 * S, recY + 0.106 * S, recZ + 0.062 * S],
      [recX + 0.008 * S, recY + 0.092 * S, recZ + 0.092 * S]
    ], 0.028 * S, lodSeg(12, 8), lodSeg(6, 4), {
      profile: 'ribbon', aspect: 0.10, normalHint: [0, 1, 0], capEnds: true
    });
    const receiptSlip = markNamedPart(makeMesh('receipt_paper_slip', slipGeo, matPaper));
    animGroup.add(receiptSlip);
    slipGeo.dispose();

    addSocket('slot_1', animGroup, [recX + 0.008 * S, recY + 0.070 * S, recZ + 0.025 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.008 * S, 0.010 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.marqueeY + L.marqueeH * 0.5 + 0.018 * S, L.marqueeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, bodyMesh, marqueeMesh], {
    name: 'col_register_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_cash_drawer',
    type: 'box',
    parentNode: drawerOffset,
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