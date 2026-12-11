// Asset: bakery_register | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Artisan Bakery Cash Register with prismatic cash drawer, mechanical crank, dual display & service bell

export const meta = {
  id: 'bakery_register',
  name: 'Artisan Bakery Cash Register',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_counter', 'openable_drawer', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['bakery', 'cafe', 'register', 'cash_register', 'retro_tech', 'shop', 'cozy', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding cash drawer tray for coins, notes, or key pickups',
    top_stack: 'Flat top crown of register hood for small signs, tip jars, or props',
    slot_1: 'Adjacent countertop spot beside register for pastry cards or bell'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_brass',
      options: ['cream_brass', 'mint_patisserie', 'espresso_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    registerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasReceiptAndBell: {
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
      label: 'Buttercream & Brass',
      values: { colorway: 'cream_brass', accentColor: '', registerWidth: 0.56, hasReceiptAndBell: true, drawerOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Till',
      values: { colorway: 'mint_patisserie', accentColor: '', registerWidth: 0.46, hasReceiptAndBell: false, drawerOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Espresso Patisserie',
      values: { colorway: 'espresso_copper', accentColor: '', registerWidth: 0.72, hasReceiptAndBell: true, drawerOpen: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Bakery Glow',
      values: { colorway: 'espresso_copper', accentColor: '#FF9E2C', registerWidth: 0.58, hasReceiptAndBell: true, drawerOpen: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Patisserie',
      values: { colorway: 'mint_patisserie', accentColor: '#00E5FF', registerWidth: 0.66, hasReceiptAndBell: false, drawerOpen: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bakery_pastry_display_case',
    'vintage_espresso_machine',
    'countertop_bread_basket',
    'chalkboard_bakery_menu'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_brass', 'mint_patisserie', 'espresso_copper'], 'cream_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.46, 0.72, 0.56);
  const hasReceiptAndBell = options.hasReceiptAndBell !== undefined ? Boolean(options.hasReceiptAndBell) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasReceiptAndBell, drawerOpen, nightMode, scale: scaleVal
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
    cream_brass: {
      enamel: '#F6EBD8',
      wood: '#8A5630',
      brass: '#D4A24C',
      iron: '#3A414A',
      keyCap: '#FFF8EC',
      keyAccent: '#C94A4A',
      paper: '#FBF5E6',
      bill: '#6BA368',
      glow: '#FF9E2C'
    },
    mint_patisserie: {
      enamel: '#BFE3D2',
      wood: '#9C6B3F',
      brass: '#DFB664',
      iron: '#424C56',
      keyCap: '#FFFDF7',
      keyAccent: '#D95D6F',
      paper: '#FFF9EE',
      bill: '#74AD70',
      glow: '#00E5FF'
    },
    espresso_copper: {
      enamel: '#4A3328',
      wood: '#5E381F',
      brass: '#C97F4B',
      iron: '#2C3138',
      keyCap: '#F2E5CE',
      keyAccent: '#D4623B',
      paper: '#F5EBD6',
      bill: '#5E945B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const regW = registerWidth * S;
  const regD = 0.44 * S;
  const footH = 0.028 * S;
  const plinthH = 0.138 * S;
  const upperBaseY = footH + plinthH;
  const bodyW = regW * 0.90;
  const hoodTopY = 0.355 * S;
  const frontLipY = 0.056 * S;
  const deckTopY = 0.206 * S;
  const frontZ = regD * 0.44;
  const deckRearZ = 0.015 * S;
  const hoodFrontZ = -0.025 * S;
  const rearZ = -regD * 0.44;
  const drawerW = regW - 0.080 * S;
  const drawerH = plinthH - 0.078 * S;
  const drawerD = regD * 0.72;
  const maxSlide = regD * 0.56;
  const rFoot = 0.026 * S;
  const rBell = 0.058 * S;
  const rCoin = 0.016 * S;
  const bellX = regW * 0.5 + rBell + 0.044 * S;
  const bellZ = 0.055 * S;
  const slopeDy = deckTopY - frontLipY;
  const slopeDz = frontZ - deckRearZ;
  const slopeLen = Math.hypot(slopeDy, slopeDz);
  const slopeAngle = Math.atan2(slopeDy, slopeDz);

  const L = strictLayout({
    S, regW, regD, footH, plinthH, upperBaseY, bodyW, hoodTopY,
    frontLipY, deckTopY, frontZ, deckRearZ, hoodFrontZ, rearZ,
    drawerW, drawerH, drawerD, maxSlide, rFoot, rBell, rCoin,
    bellX, bellZ, slopeDy, slopeDz, slopeLen, slopeAngle,
    hasReceiptAndBell: hasReceiptAndBell ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matEnamel = makeMat('mat_register_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.38,
    clearcoatRoughness: 0.22
  });
  const matWood = makeMat('mat_register_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03
  });
  const matBrass = makeMat('mat_register_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_register_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.46,
    metalness: 0.44,
    hdrMetalness: 0.76
  });
  const matKeyCap = makeMat('mat_register_keycap', 'secondary_trim', {
    color: pal.keyCap,
    roughness: 0.46,
    metalness: 0.02
  });
  const matKeyAccent = makeMat('mat_register_key_accent', 'cloth_accent', {
    color: pal.keyAccent,
    roughness: 0.44,
    metalness: 0.04
  });
  const matPaper = makeMat('mat_register_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0
  });
  const matBill = makeMat('mat_register_bill', 'cloth_accent', {
    color: pal.bill,
    roughness: 0.86,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_register_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_register_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_register_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18221F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#243530';
    ctx2d.fillRect(24, 24, w - 48, h * 0.52);
    ctx2d.fillStyle = '#FFCA6B';
    ctx2d.font = 'bold 94px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$ 12.50', w - 44, h * 0.36, w - 96);
    ctx2d.fillStyle = '#B8E0C8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('2x CROISSANT  ·  1x LATTE', 34, h * 0.77, w - 68);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.24,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matBackBadge = makeCanvasDecal('mat_register_back_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2D2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 36px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LA PETITE BOULANGERIE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('NO. 1928 · ARTISAN TILL', w * 0.5, h * 0.72, w - 36);
  }, {
    width: 512,
    height: 160,
    transparent: false,
    roughness: 0.32,
    metalness: 0.35
  });

  const matReceiptDecal = makeCanvasDecal('mat_register_receipt', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF5E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#4A3A2E';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOULANGERIE', w * 0.5, 36, w - 24);
    ctx2d.fillRect(20, 52, w - 40, 3);
    ctx2d.font = '18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CROISSANT   4.50', 22, 86, w - 44);
    ctx2d.fillText('BRIOCHE     3.80', 22, 118, w - 44);
    ctx2d.fillText('CAFE LATTE  4.20', 22, 150, w - 44);
    ctx2d.fillRect(20, 170, w - 40, 3);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TOTAL      12.50', 22, 206, w - 44);
    ctx2d.font = '16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THANK YOU!', w * 0.5, 240, w - 30);
  }, {
    width: 256,
    height: 256,
    transparent: false,
    roughness: 0.88,
    metalness: 0.0
  });

  const matMarqueeDecal = makeCanvasDecal('mat_register_marquee', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382319';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B964';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH BAKERY', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 512,
    height: 128,
    transparent: false,
    roughness: 0.30,
    metalness: 0.22,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_register_enamel) matByName.mat_register_enamel.color.set(p.enamel);
    if (matByName.mat_register_wood) matByName.mat_register_wood.color.set(p.wood);
    if (matByName.mat_register_brass) matByName.mat_register_brass.color.set(p.brass);
    if (matByName.mat_register_iron) matByName.mat_register_iron.color.set(p.iron);
    if (matByName.mat_register_keycap) matByName.mat_register_keycap.color.set(p.keyCap);
    if (matByName.mat_register_key_accent) matByName.mat_register_key_accent.color.set(p.keyAccent);
    if (matByName.mat_register_paper) matByName.mat_register_paper.color.set(p.paper);
    if (matByName.mat_register_bill) matByName.mat_register_bill.color.set(p.bill);
    if (matByName.mat_register_glow) {
      matByName.mat_register_glow.color.set(gHex);
      setDayEmissive(matByName.mat_register_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_register_glow, gHex, 1.45);
    }
    if (matByName.mat_register_screen) {
      setDayEmissive(matByName.mat_register_screen, gHex, 0.14);
      setNightEmissive(matByName.mat_register_screen, gHex, 0.95);
    }
    if (matByName.mat_register_marquee) {
      setDayEmissive(matByName.mat_register_marquee, gHex, 0.06);
      setNightEmissive(matByName.mat_register_marquee, gHex, 0.55);
    }
  });

  // 1. Turned Bun Feet (4x, grounded cleanly at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.78, 0],
    [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.86, L.footH * 0.85],
    [L.rFoot * 0.65, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`register_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.regW * 0.5 - 0.048 * S), 0, sz * (L.regD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow Wooden Cash Drawer Plinth (+Z front cavity for prismatic drawer)
  const plinthGeo = makeRecessedPanel(L.regW, L.plinthH, L.regD, 0.032 * S, L.regD * 0.78, 0.012 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('register_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Plinth Brass Corner Brackets & Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.plinthH + 0.008 * S, 0.038 * S, 0.008 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.regW * 0.5 - 0.011 * S), L.footH + L.plinthH * 0.5, sz * (L.regD * 0.5 - 0.011 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.regW * 0.5 + 0.006 * S), L.footH + L.plinthH * 0.5, sz * (L.regD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();

  // Waist Brass Molding Collar between Plinth and Upper Enamel Body
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, 0.022 * S, L.regD * 0.92, 0.008 * S, 2, smoothVal));
  const waistMesh = markNamedPart(makeMesh('register_waist_collar', waistGeo, matBrass));
  waistMesh.position.set(0, L.upperBaseY + 0.004 * S, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // 3. Sliding Cash Drawer (Prismatic Joint + Zeroed Rest Pose + Interior Bills & Coins)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlide] },
    defaultOpenRatio: drawerOpen
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, drawerOpen * L.maxSlide] });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('cash_drawer_tray', trayGeo, matWood));
  trayMesh.position.set(0, 0, L.regD * 0.5 - L.drawerD * 0.5 - 0.014 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const faceGeo = makeRoundedBox(L.regW - 0.044 * S, L.plinthH - 0.042 * S, 0.022 * S, 0.008 * S, 2, smoothVal);
  const faceMesh = markNamedPart(makeMesh('cash_drawer_front', faceGeo, matWood));
  faceMesh.position.set(0, 0, L.regD * 0.5 + 0.004 * S);
  drawerOffset.add(faceMesh);
  faceGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.046 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, L.regD * 0.5 + 0.016 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullLoopGeo = makeTaperedTube([
    [-0.044 * S, 0.002 * S, 0],
    [-0.036 * S, -0.008 * S, 0.024 * S],
    [0, -0.012 * S, 0.028 * S],
    [0.036 * S, -0.008 * S, 0.024 * S],
    [0.044 * S, 0.002 * S, 0]
  ], 0.0075 * S, 14, 8);
  const pullLoop = markNamedPart(makeMesh('drawer_pull_handle', pullLoopGeo, matBrass));
  pullLoop.position.set(0, 0, L.regD * 0.5 + 0.018 * S);
  drawerOffset.add(pullLoop);
  pullLoopGeo.dispose();

  const keyholeGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.013 * S, 0.008 * S], [0.008 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const keyhole = makeMesh('drawer_keyhole', keyholeGeo, matBrass);
  keyhole.rotation.x = Math.PI * 0.5;
  keyhole.position.set(L.regW * 0.30, 0.004 * S, L.regD * 0.5 + 0.012 * S);
  drawerOffset.add(keyhole);
  keyholeGeo.dispose();

  // Interior Cash Tray Dividers, Banknotes & Brass Coins
  const innerTrayZ = L.regD * 0.5 - L.drawerD * 0.5 - 0.014 * S;
  const innerFloorY = -L.drawerH * 0.5 + L.drawerH * 0.24;
  const divLongGeo = makeRoundedBox(0.010 * S, L.drawerH * 0.62, L.drawerD - 0.036 * S, 0.003 * S, 1, 2.5);
  for (const [dIdx, dx] of [[-1, -L.drawerW * 0.16], [1, L.drawerW * 0.16]]) {
    const div = makeMesh(`drawer_divider_${dIdx > 0 ? 'l' : 'r'}`, divLongGeo, matWood);
    div.position.set(dx, innerFloorY + L.drawerH * 0.28, innerTrayZ);
    drawerOffset.add(div);
  }
  divLongGeo.dispose();

  const billStackGeo = makeRoundedBox(L.drawerW * 0.24, 0.018 * S, L.drawerD * 0.42, 0.004 * S, 1, 2.5);
  const billBandGeo = makeRoundedBox(L.drawerW * 0.25, 0.021 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  for (const [bIdx, bx] of [[1, -L.drawerW * 0.31], [2, 0]]) {
    const bills = makeMesh(`cash_bills_${bIdx}`, billStackGeo, matBill);
    bills.position.set(bx, innerFloorY + 0.009 * S, innerTrayZ - 0.018 * S);
    bills.rotation.y = (rand() - 0.5) * 0.06;
    drawerOffset.add(bills);
    const band = makeMesh(`cash_bill_band_${bIdx}`, billBandGeo, matPaper);
    band.position.copy(bills.position);
    band.rotation.copy(bills.rotation);
    drawerOffset.add(band);
  }
  billStackGeo.dispose();
  billBandGeo.dispose();

  const coinStackGeo = makeLatheProfile([
    [0, 0], [L.rCoin, 0], [L.rCoin, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [cIdx, cx, cz] of [
    [1, L.drawerW * 0.28, innerTrayZ - 0.045 * S],
    [2, L.drawerW * 0.34, innerTrayZ + 0.015 * S],
    [3, L.drawerW * 0.25, innerTrayZ + 0.055 * S]
  ]) {
    const stack = makeMesh(`cash_coins_${cIdx}`, coinStackGeo, matBrass);
    stack.position.set(cx, innerFloorY, cz);
    drawerOffset.add(stack);
  }
  coinStackGeo.dispose();

  // 4. Sculpted Enamel Upper Register Chassis (Side-profile Beveled Extrude along X)
  const chassisProfile2D = [
    [L.rearZ, 0],
    [L.frontZ, 0],
    [L.frontZ, L.frontLipY],
    [L.deckRearZ, L.deckTopY],
    [L.hoodFrontZ, L.hoodTopY - 0.024 * S],
    [L.hoodFrontZ - 0.042 * S, L.hoodTopY],
    [L.rearZ + 0.048 * S, L.hoodTopY],
    [L.rearZ, L.hoodTopY - 0.052 * S]
  ];
  const chassisGeo = makeBeveledExtrude(chassisProfile2D, L.bodyW, 0.018 * S, {
    axis: 'x',
    cornerRadius: 0.020 * S,
    cornerSegments: 3,
    bevelSegments: 2
  });
  const chassisMesh = markNamedPart(makeMesh('register_enamel_body', chassisGeo, matEnamel));
  chassisMesh.position.set(0, L.upperBaseY + 0.010 * S, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Decorative Brass Side Cheek Trim Ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, L.regD * 0.72, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`register_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matBrass);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.upperBaseY + 0.055 * S, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 5. Sloped Mechanical Keypad Deck & 16 Tactile Keys
  const keypadHost = new THREE.Group();
  keypadHost.name = 'keypad_deck_group';
  const deckMidZ = (L.frontZ + L.deckRearZ) * 0.5;
  const deckMidY = L.upperBaseY + 0.010 * S + (L.frontLipY + L.deckTopY) * 0.5;
  keypadHost.position.set(0, deckMidY, deckMidZ);
  keypadHost.rotation.x = L.slopeAngle;
  animGroup.add(keypadHost);

  const deckW = L.bodyW * 0.80;
  const deckD = L.slopeLen * 0.84;
  const keyBedGeo = makeRecessedPanel(deckW, 0.024 * S, deckD, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const keyBed = markNamedPart(makeMesh('register_keypad_bed', keyBedGeo, matIron));
  keyBed.position.set(0, 0.006 * S, 0);
  keypadHost.add(keyBed);
  keyBedGeo.dispose();

  const keyCols = 4;
  const keyRows = 4;
  const keySpanX = deckW - 0.056 * S;
  const keySpanZ = deckD - 0.072 * S;
  const keyStepX = keySpanX / keyCols;
  const keyStepZ = keySpanZ / keyRows;
  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyStepX * 0.74, 0.018 * S, keyStepZ * 0.72, 0.005 * S, 1, 2.4, 0.88));
  const keyStemGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0065 * S, 0.020 * S, 8);

  for (let row = 0; row < keyRows; row++) {
    for (let col = 0; col < keyCols; col++) {
      const kx = -keySpanX * 0.5 + (col + 0.5) * keyStepX;
      const kz = -keySpanZ * 0.5 + (row + 0.5) * keyStepZ - 0.012 * S;
      const isActionCol = col === keyCols - 1;
      const keyMat = isActionCol ? matKeyAccent : matKeyCap;
      const stepLift = (keyRows - 1 - row) * 0.0035 * S;

      const stem = makeMesh(`key_stem_${row}_${col}`, keyStemGeo, matIron);
      stem.position.set(kx, 0.012 * S + stepLift * 0.5, kz);
      keypadHost.add(stem);

      const cap = makeMesh(`key_cap_${row}_${col}`, keyCapGeo, keyMat);
      cap.position.set(kx, 0.024 * S + stepLift, kz);
      keypadHost.add(cap);
    }
  }
  keyCapGeo.dispose();
  keyStemGeo.dispose();

  // Wide Front "TOTAL / OPEN" Bar
  const spaceBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW * 0.62, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  const spaceBar = markNamedPart(makeMesh('register_total_bar', spaceBarGeo, matBrass));
  spaceBar.position.set(0, 0.022 * S, deckD * 0.5 - 0.024 * S);
  keypadHost.add(spaceBar);
  spaceBarGeo.dispose();

  // 6. Front Operator Price Display Bay + Glass + Emissive Power Jewel
  const dispW = L.bodyW * 0.72;
  const dispH = 0.096 * S;
  const dispD = 0.034 * S;
  const dispCenterY = L.upperBaseY + 0.010 * S + L.deckTopY + 0.072 * S;

  const frontBayGeo = makeRecessedPanel(dispW, dispH, dispD, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('register_front_display_bay', frontBayGeo, matBrass));
  frontBay.position.set(0, dispCenterY, L.hoodFrontZ + 0.010 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const screenGeo = makeRoundedBox(dispW - 0.032 * S, dispH - 0.030 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const frontScreenHost = makeMesh('register_front_screen_backing', screenGeo, matIron, false);
  frontScreenHost.position.set(0, dispCenterY, L.hoodFrontZ + 0.016 * S);
  animGroup.add(frontScreenHost);
  mountSurfaceDecal('register_front_screen_decal', frontScreenHost, matScreenDecal, [dispW - 0.034 * S, dispH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(dispW - 0.026 * S, dispH - 0.024 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const frontGlass = makeMesh('register_front_glass', glassGeo, matGlass, false);
  frontGlass.position.set(0, dispCenterY, L.hoodFrontZ + 0.027 * S);
  animGroup.add(frontGlass);

  // Glowing Status Indicator Jewel beside Front Display
  const jewelBezelGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.010 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const jewelBezel = makeMesh('register_status_bezel', jewelBezelGeo, matBrass);
  jewelBezel.rotation.x = Math.PI * 0.5;
  jewelBezel.position.set(dispW * 0.5 + 0.024 * S, dispCenterY, L.hoodFrontZ + 0.004 * S);
  animGroup.add(jewelBezel);
  jewelBezelGeo.dispose();

  const jewelGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const statusJewel = markNamedPart(makeMesh('register_status_jewel', jewelGeo, matGlow, false));
  statusJewel.position.set(dispW * 0.5 + 0.024 * S, dispCenterY, L.hoodFrontZ + 0.016 * S);
  animGroup.add(statusJewel);
  jewelGeo.dispose();

  // 7. Rear Customer Display, Louvered Brass Vents, Maker's Plaque & Cord Stub (back_34 polish)
  const rearBayGeo = makeRecessedPanel(dispW * 0.86, dispH * 0.84, dispD, 0.013 * S, 0.015 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('register_rear_display_bay', rearBayGeo, matBrass));
  rearBay.position.set(0, dispCenterY, L.rearZ - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearScreenHost = makeMesh('register_rear_screen_backing', screenGeo, matIron, false);
  rearScreenHost.scale.set(0.86, 0.84, 1);
  rearScreenHost.position.set(0, dispCenterY, L.rearZ - 0.014 * S);
  animGroup.add(rearScreenHost);
  mountSurfaceDecal('register_rear_screen_decal', rearScreenHost, matScreenDecal, [(dispW - 0.034 * S) * 0.86, (dispH - 0.032 * S) * 0.84], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearGlass = makeMesh('register_rear_glass', glassGeo, matGlass, false);
  rearGlass.scale.set(0.86, 0.84, 1);
  rearGlass.position.set(0, dispCenterY, L.rearZ - 0.025 * S);
  animGroup.add(rearGlass);
  screenGeo.dispose();
  glassGeo.dispose();

  // Rear Brass Maker's Plaque & Cooling Vent Louvers
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.60, 0.064 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const backPlaque = markNamedPart(makeMesh('register_back_plaque', backPlaqueGeo, matBrass));
  backPlaque.position.set(0, L.upperBaseY + 0.145 * S, L.rearZ - 0.005 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();
  mountSurfaceDecal('register_back_badge_decal', backPlaque, matBackBadge, [L.bodyW * 0.54, 0.052 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = makeRoundedBox(L.bodyW * 0.52, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let vi = 0; vi < 3; vi++) {
    const louver = makeMesh(`rear_vent_louver_${vi + 1}`, louverGeo, matIron);
    louver.position.set(0, L.upperBaseY + 0.048 * S + vi * 0.018 * S, L.rearZ - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.30, L.upperBaseY + 0.042 * S, L.rearZ + 0.010 * S],
    [-L.bodyW * 0.32, L.upperBaseY + 0.032 * S, L.rearZ - 0.038 * S],
    [-L.bodyW * 0.28, L.footH + 0.035 * S, L.rearZ - 0.056 * S],
    [-L.bodyW * 0.22, 0.012 * S, L.rearZ - 0.048 * S]
  ], 0.0085 * S, 14, 8);
  const powerCord = makeMesh('register_power_cord', cordGeo, matIron);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 8. Right-Side Mechanical Crank Lever (Articulated Pivot, Zeroed Rest Pose)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [
    -L.bodyW * 0.5,
    L.upperBaseY + 0.145 * S,
    -0.045 * S
  ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_rest_offset', { rot: [-0.32, 0, 0] });

  const bossGeo = makeLatheProfile([
    [0, -0.018 * S], [0.026 * S, -0.018 * S], [0.028 * S, 0.014 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const crankBoss = makeMesh('crank_boss', bossGeo, matBrass);
  crankBoss.rotation.z = Math.PI * 0.5;
  crankOffset.add(crankBoss);
  bossGeo.dispose();

  const armLen = 0.145 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, armLen, 0.026 * S, 0.006 * S, 1, 2.5));
  const crankArm = markNamedPart(makeMesh('crank_arm', crankArmGeo, matBrass));
  crankArm.position.set(-0.022 * S, armLen * 0.44, 0);
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.016 * S, 0.018 * S],
    [0.019 * S, 0.052 * S],
    [0.015 * S, 0.078 * S],
    [0, 0.084 * S]
  ], 14);
  const crankHandle = markNamedPart(makeMesh('crank_wood_handle', handleGeo, matWood));
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.026 * S, armLen * 0.84, 0);
  crankOffset.add(crankHandle);
  handleGeo.dispose();

  // 9. Conditional Structure: Receipt Dispenser, Top Bakery Marquee & Countertop Brass Service Bell
  if (hasReceiptAndBell) {
    // Left-Top Receipt Dispenser Hood & Curled Printed Receipt
    const slotX = L.bodyW * 0.30;
    const slotY = L.upperBaseY + 0.010 * S + L.hoodTopY;
    const slotZ = (L.hoodFrontZ + L.rearZ) * 0.5;

    const receiptHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.095 * S, 0.010 * S, 2, smoothVal));
    const receiptHood = markNamedPart(makeMesh('receipt_printer_hood', receiptHoodGeo, matBrass));
    receiptHood.position.set(slotX, slotY + 0.010 * S, slotZ);
    animGroup.add(receiptHood);
    receiptHoodGeo.dispose();

    const cutterGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const cutter = makeMesh('receipt_tear_bar', cutterGeo, matIron);
    cutter.position.set(slotX, slotY + 0.028 * S, slotZ + 0.022 * S);
    animGroup.add(cutter);
    cutterGeo.dispose();

    const receiptGeo = makeSubdividedSheet(0.072 * S, 0.105 * S, 0.004 * S, {
      segX: 4,
      segY: 10,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.0,
      curveZ: 0.034 * S,
      slopeZ: 0.018 * S,
      centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('bakery_receipt_paper', receiptGeo, matReceiptDecal));
    receiptMesh.position.set(slotX, slotY + 0.014 * S, slotZ);
    animGroup.add(receiptMesh);
    receiptGeo.dispose();

    // Ornate Top Bakery Marquee Crest
    const marqueeW = L.bodyW * 0.62;
    const marqueeH = 0.072 * S;
    const marqueePostGeo = new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.036 * S, 10);
    for (const sx of [-1, 1]) {
      const post = makeMesh(`marquee_post_${sx > 0 ? 'l' : 'r'}`, marqueePostGeo, matBrass);
      post.position.set(sx * marqueeW * 0.34, slotY + 0.012 * S, L.hoodFrontZ - 0.055 * S);
      animGroup.add(post);
    }
    marqueePostGeo.dispose();

    const marqueeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.020 * S, 0.008 * S, 2, smoothVal));
    const marqueeFrame = markNamedPart(makeMesh('bakery_top_marquee', marqueeFrameGeo, matBrass));
    marqueeFrame.position.set(0, slotY + 0.052 * S, L.hoodFrontZ - 0.055 * S);
    animGroup.add(marqueeFrame);
    marqueeFrameGeo.dispose();

    mountSurfaceDecal('bakery_marquee_front_decal', marqueeFrame, matMarqueeDecal, [marqueeW - 0.024 * S, marqueeH - 0.018 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('bakery_marquee_back_decal', marqueeFrame, matMarqueeDecal, [marqueeW - 0.024 * S, marqueeH - 0.018 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Countertop Brass Service Bell (Sum-of-radii spaced cleanly beside plinth at y = 0)
    const bellBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBell * 1.06, 0],
      [L.rBell * 1.04, 0.012 * S],
      [L.rBell * 0.96, 0.018 * S],
      [0, 0.018 * S]
    ], 18);
    const bellBase = makeMesh('service_bell_base', bellBaseGeo, matIron);
    bellBase.position.set(L.bellX, 0, L.bellZ);
    animGroup.add(bellBase);
    bellBaseGeo.dispose();

    const bellDomeGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rBell * 0.94, 0.012 * S],
      [L.rBell * 0.92, 0.028 * S],
      [L.rBell * 0.72, 0.050 * S],
      [L.rBell * 0.36, 0.062 * S],
      [0, 0.066 * S]
    ], 18);
    const bellDome = markNamedPart(makeMesh('service_bell_dome', bellDomeGeo, matBrass));
    bellDome.position.set(L.bellX, 0, L.bellZ);
    animGroup.add(bellDome);
    bellDomeGeo.dispose();

    const plungerGeo = makeLatheProfile([
      [0, 0.058 * S],
      [0.008 * S, 0.058 * S],
      [0.008 * S, 0.074 * S],
      [0.016 * S, 0.076 * S],
      [0.015 * S, 0.084 * S],
      [0, 0.086 * S]
    ], 12);
    const bellPlunger = makeMesh('service_bell_plunger', plungerGeo, matBrass);
    bellPlunger.position.set(L.bellX, 0, L.bellZ);
    animGroup.add(bellPlunger);
    plungerGeo.dispose();
  }
  rivetGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, innerFloorY + 0.020 * S, innerTrayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.upperBaseY + 0.010 * S + L.hoodTopY, (L.hoodFrontZ + L.rearZ) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bellX, 0, L.bellZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, chassisMesh, frontBay, rearBay], {
    name: 'col_register_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([trayMesh, faceMesh], {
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