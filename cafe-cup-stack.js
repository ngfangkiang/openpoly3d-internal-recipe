// Asset: cafe_cup_stack | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stacked stoneware cafe cups on recessed walnut tray with latte art, brass spoon & biscotti

export const meta = {
  id: 'cafe_cup_stack',
  name: 'Cafe Cup Stack',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'cup', 'stack', 'latte', 'food', 'drink', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or placing the cafe cup stack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_cream',
      options: ['artisan_cream', 'matcha_sage', 'espresso_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasTrayAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Cream Stack',
      values: { colorway: 'artisan_cream', accentColor: '', cupCount: 3, hasTrayAndSpoon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Double Espresso Pair',
      values: { colorway: 'espresso_terracotta', accentColor: '', cupCount: 2, hasTrayAndSpoon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Matcha Tower',
      values: { colorway: 'matcha_sage', accentColor: '', cupCount: 5, hasTrayAndSpoon: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Night Roastery',
      values: { colorway: 'espresso_terracotta', accentColor: '#FF9E2C', cupCount: 4, hasTrayAndSpoon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Sage Stack',
      values: { colorway: 'matcha_sage', accentColor: '#E07A5F', cupCount: 4, hasTrayAndSpoon: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'artisan_croissant_plate',
    'vintage_espresso_machine',
    'iced_matcha_tumbler',
    'cafe_pastry_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeGroup,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_cream', 'matcha_sage', 'espresso_terracotta'], 'artisan_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupCount = clampInt(options.cupCount, 2, 5, 3);
  const hasTrayAndSpoon = options.hasTrayAndSpoon !== undefined ? Boolean(options.hasTrayAndSpoon) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, cupCount, hasTrayAndSpoon, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_cream: {
      ceramic: '#F5EDE0',
      trim: '#C96F4B',
      saucer: '#EAE0D0',
      latte: '#B87A4B',
      foam: '#FFF7EC',
      wood: '#7C4E2C',
      cork: '#B6895B',
      brass: '#D4A24C',
      biscotti: '#C79256',
      choco: '#472B1B',
      glow: '#FF9E2C'
    },
    matcha_sage: {
      ceramic: '#DCE6D5',
      trim: '#4A7856',
      saucer: '#CDD9C5',
      latte: '#7FA650',
      foam: '#F6FAEE',
      wood: '#8F623B',
      cork: '#BA9064',
      brass: '#D8B058',
      biscotti: '#CFA066',
      choco: '#3E5934',
      glow: '#9EE86F'
    },
    espresso_terracotta: {
      ceramic: '#C46849',
      trim: '#46332B',
      saucer: '#AD573B',
      latte: '#6E4226',
      foam: '#F6E7D4',
      wood: '#5E3A22',
      cork: '#A67B52',
      brass: '#E0AC52',
      biscotti: '#C28B4E',
      choco: '#361E14',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = 0.34 * S;
  const trayD = 0.24 * S;
  const trayH = 0.026 * S;
  const trayBorder = 0.016 * S;
  const trayRecess = 0.014 * S;
  const trayFloorY = hasTrayAndSpoon ? (trayH - trayRecess) : 0;
  const stackCenterX = hasTrayAndSpoon ? -0.048 * S : 0;

  const rSaucer = 0.088 * S;
  const saucerH = 0.020 * S;
  const cupH = 0.112 * S;
  const rCupBot = 0.054 * S;
  const rCupMid = 0.070 * S;
  const rCupTop = 0.076 * S;
  const wallT = 0.008 * S;
  const stackStepY = cupH * 0.72;
  const cupStartY = trayFloorY + saucerH * 0.44;
  const totalStackTopY = cupStartY + (cupCount - 1) * stackStepY + cupH;

  const L = strictLayout({
    S, cupCount, hasTrayAndSpoon,
    trayW, trayD, trayH, trayBorder, trayRecess, trayFloorY, stackCenterX,
    rSaucer, saucerH, cupH, rCupBot, rCupMid, rCupTop, wallT, stackStepY, cupStartY, totalStackTopY
  });

  const matCeramic = makeMat('mat_cup_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.20, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_cup_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.06, aoMode: 'warm'
  });
  const matSaucer = makeMat('mat_cup_saucer', 'primary_surface', {
    color: pal.saucer, roughness: 0.24, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matLatte = makeMat('mat_cup_latte', 'organic_skin', {
    color: pal.latte, roughness: 0.30, metalness: 0.02, aoMode: 'warm'
  });
  const matFoam = makeMat('mat_cup_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.52, metalness: 0.0, aoMode: 'warm'
  });
  const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matCork = makeMat('mat_cafe_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBiscotti = makeMat('mat_cafe_biscotti', 'organic_skin', {
    color: pal.biscotti, roughness: 0.84, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
  });
  const matChoco = makeMat('mat_cafe_choco', 'organic_skin', {
    color: pal.choco, roughness: 0.22, metalness: 0.04, aoMode: 'warm'
  });
  const matSugar = makeMat('mat_cafe_sugar', 'stone_mineral', {
    color: '#FAF6EE', roughness: 0.88, metalness: 0.0
  });
  const matGlow = makeMat('mat_cafe_badge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_cream;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cup_ceramic) matByName.mat_cup_ceramic.color.set(p.ceramic);
    if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(p.trim);
    if (matByName.mat_cup_saucer) matByName.mat_cup_saucer.color.set(p.saucer);
    if (matByName.mat_cup_latte) matByName.mat_cup_latte.color.set(p.latte);
    if (matByName.mat_cup_foam) matByName.mat_cup_foam.color.set(p.foam);
    if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
    if (matByName.mat_cafe_cork) matByName.mat_cafe_cork.color.set(p.cork);
    if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
    if (matByName.mat_cafe_biscotti) matByName.mat_cafe_biscotti.color.set(p.biscotti);
    if (matByName.mat_cafe_choco) matByName.mat_cafe_choco.color.set(p.choco);
    if (matByName.mat_cafe_badge_glow) {
      matByName.mat_cafe_badge_glow.color.set(g);
      setDayEmissive(matByName.mat_cafe_badge_glow, g, 0.12);
      setNightEmissive(matByName.mat_cafe_badge_glow, g, 1.35);
    }
  });

  const matLogoDecal = makeCanvasDecal('mat_cafe_logo_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B2618';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF5E4';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE', w * 0.5, h * 0.44, w * 0.66);
    ctx2d.fillStyle = '#E6B85C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ROAST', w * 0.5, h * 0.66, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

  const matLatteArtDecal = makeCanvasDecal('mat_latte_art_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#9C6236';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF7EC';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.76);
    ctx2d.bezierCurveTo(w * 0.18, h * 0.56, w * 0.22, h * 0.24, w * 0.5, h * 0.38);
    ctx2d.bezierCurveTo(w * 0.78, h * 0.24, w * 0.82, h * 0.56, w * 0.5, h * 0.76);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B87A4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.02 });

  if (L.hasTrayAndSpoon) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('cafe_wooden_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const handlePtsL = [
      [-L.trayW * 0.5 + 0.006 * S, L.trayH * 0.55, -0.042 * S],
      [-L.trayW * 0.5 - 0.018 * S, L.trayH * 0.62, -0.032 * S],
      [-L.trayW * 0.5 - 0.022 * S, L.trayH * 0.65, 0],
      [-L.trayW * 0.5 - 0.018 * S, L.trayH * 0.62, 0.032 * S],
      [-L.trayW * 0.5 + 0.006 * S, L.trayH * 0.55, 0.042 * S]
    ];
    const handlePtsR = handlePtsL.map(([x, y, z]) => [-x, y, z]);
    for (const [side, pts] of [['l', handlePtsL], ['r', handlePtsR]]) {
      const hGeo = makeTaperedTube(pts, 0.0055 * S, 12, 8);
      animGroup.add(makeMesh(`tray_brass_handle_${side}`, hGeo, matBrass));
      hGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`tray_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
        stud.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayH + 0.001 * S, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(stud);
      }
    }
    studGeo.dispose();

    const spoonGroup = makeGroup('cafe_espresso_spoon');
    spoonGroup.position.set(0.068 * S, L.trayFloorY + 0.004 * S, 0.004 * S);
    spoonGroup.rotation.y = 0.06;
    const bowlGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.82, scaleY: 0.28, scaleZ: 1.35, seed: 3 });
    const bowlMesh = makeMesh('spoon_bowl', bowlGeo, matBrass);
    bowlMesh.position.set(0, 0.002 * S, 0.048 * S);
    spoonGroup.add(bowlMesh);
    bowlGeo.dispose();

    const stemGeo = makeTaperedTube([
      [0, 0.003 * S, 0.036 * S],
      [0, 0.004 * S, 0.002 * S],
      [0, 0.005 * S, -0.052 * S]
    ], [0.0024 * S, 0.0030 * S, 0.0052 * S], 10, 6, { profile: 'strap', aspect: 0.55 });
    spoonGroup.add(makeMesh('spoon_stem', stemGeo, matBrass));
    stemGeo.dispose();
    animGroup.add(markNamedPart(spoonGroup));

    const biscottiGeo = makeRoundedBox(0.030 * S, 0.016 * S, 0.068 * S, 0.005 * S, 2, 2.3);
    const biscotti = markNamedPart(makeMesh('cafe_biscotti', biscottiGeo, matBiscotti));
    biscotti.position.set(0.118 * S, L.trayFloorY + 0.008 * S, -0.024 * S);
    biscotti.rotation.y = -0.10;
    animGroup.add(biscotti);
    biscottiGeo.dispose();

    const dipGeo = makeRoundedBox(0.032 * S, 0.0175 * S, 0.024 * S, 0.005 * S, 2, 2.3);
    const dip = makeMesh('cafe_biscotti_dip', dipGeo, matChoco);
    dip.position.set(0.118 * S + Math.sin(-0.10) * 0.023 * S, L.trayFloorY + 0.0082 * S, -0.024 * S + Math.cos(-0.10) * 0.023 * S);
    dip.rotation.y = -0.10;
    animGroup.add(dip);
    dipGeo.dispose();

    const sugarGeo = makeRoundedBox(0.019 * S, 0.019 * S, 0.019 * S, 0.003 * S, 1, 2.6);
    const sugar1 = makeMesh('cafe_sugar_cube_1', sugarGeo, matSugar);
    sugar1.position.set(0.112 * S, L.trayFloorY + 0.0095 * S, 0.056 * S);
    sugar1.rotation.y = 0.24;
    animGroup.add(sugar1);

    const sugar2 = makeMesh('cafe_sugar_cube_2', sugarGeo, matSugar);
    sugar2.position.set(0.122 * S, L.trayFloorY + 0.028 * S, 0.052 * S);
    sugar2.rotation.y = -0.35;
    animGroup.add(sugar2);
    sugarGeo.dispose();
  }

  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.66, 0],
    [L.rSaucer * 0.72, L.saucerH * 0.25],
    [L.rSaucer, L.saucerH],
    [L.rSaucer * 0.94, L.saucerH + 0.003 * S],
    [L.rSaucer * 0.64, L.saucerH * 0.48],
    [0, L.saucerH * 0.44]
  ], 24);
  const saucerMesh = markNamedPart(makeMesh('cup_base_saucer', saucerGeo, matSaucer));
  saucerMesh.position.set(L.stackCenterX, L.trayFloorY, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const corkPadGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.60, 0],
    [L.rSaucer * 0.60, 0.004 * S],
    [0, 0.004 * S]
  ], 18);
  const corkPad = makeMesh('cup_base_coaster', corkPadGeo, matCork);
  corkPad.position.set(L.stackCenterX, L.trayFloorY + L.saucerH * 0.42, 0);
  animGroup.add(corkPad);
  corkPadGeo.dispose();

  const saucerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSaucer * 0.92, L.saucerH - 0.002 * S],
    [L.rSaucer * 1.02, L.saucerH - 0.001 * S],
    [L.rSaucer * 1.02, L.saucerH + 0.004 * S],
    [L.rSaucer * 0.92, L.saucerH + 0.004 * S],
    [L.rSaucer * 0.92, L.saucerH - 0.002 * S]
  ], 24));
  const saucerRim = makeMesh('cup_saucer_rim', saucerRimGeo, matBrass);
  saucerRim.position.set(L.stackCenterX, L.trayFloorY, 0);
  animGroup.add(saucerRim);
  saucerRimGeo.dispose();

  const badgeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]
  ], 14));
  const badgeBezel = makeMesh('saucer_badge_bezel', badgeBezelGeo, matBrass);
  badgeBezel.rotation.x = Math.PI * 0.5;
  badgeBezel.position.set(L.stackCenterX, L.trayFloorY + L.saucerH * 0.55, L.rSaucer * 0.88);
  animGroup.add(badgeBezel);
  badgeBezelGeo.dispose();

  const badgeGlowGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const badgeGlow = markNamedPart(makeMesh('saucer_badge_glow', badgeGlowGeo, matGlow, false));
  badgeGlow.scale.set(1.0, 1.0, 0.45);
  badgeGlow.position.set(L.stackCenterX, L.trayFloorY + L.saucerH * 0.55, L.rSaucer * 0.88 + 0.007 * S);
  animGroup.add(badgeGlow);
  badgeGlowGeo.dispose();

  const cupBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rCupBot, 0],
    [L.rCupBot * 1.04, 0.014 * S],
    [L.rCupMid, L.cupH * 0.46],
    [L.rCupTop, L.cupH * 0.92],
    [L.rCupTop - 0.002 * S, L.cupH],
    [L.rCupTop - L.wallT, L.cupH],
    [L.rCupMid - L.wallT, L.cupH * 0.48],
    [L.rCupBot - L.wallT * 0.85, 0.018 * S],
    [0, 0.016 * S]
  ], 22);

  const cupRimBandGeo = makeLatheProfile([
    [L.rCupTop - 0.002 * S, L.cupH * 0.81],
    [L.rCupTop + 0.0035 * S, L.cupH * 0.82],
    [L.rCupTop + 0.0035 * S, L.cupH * 0.94],
    [L.rCupTop - 0.001 * S, L.cupH * 0.95],
    [L.rCupTop - 0.002 * S, L.cupH * 0.81]
  ], 22);

  const cupFootRingGeo = makeLatheProfile([
    [L.rCupBot - 0.002 * S, 0.004 * S],
    [L.rCupBot * 1.07, 0.006 * S],
    [L.rCupBot * 1.08, 0.020 * S],
    [L.rCupBot - 0.002 * S, 0.022 * S],
    [L.rCupBot - 0.002 * S, 0.004 * S]
  ], 20);

  const handlePts = [
    [L.rCupTop - 0.014 * S, L.cupH * 0.78, 0],
    [L.rCupTop + 0.026 * S, L.cupH * 0.80, 0],
    [L.rCupTop + 0.036 * S, L.cupH * 0.56, 0],
    [L.rCupMid + 0.026 * S, L.cupH * 0.30, 0],
    [L.rCupBot - 0.010 * S, L.cupH * 0.24, 0]
  ];
  const cupHandleGeo = makeTaperedTube(handlePts, [0.0085 * S, 0.0092 * S, 0.0095 * S, 0.0088 * S, 0.0082 * S], 14, 8, { profile: 'd_trim', aspect: 0.78 });

  let baseCupMesh = null;
  let topCupGroup = null;

  for (let i = 0; i < L.cupCount; i++) {
    const cupGrp = makeGroup(`cafe_cup_${i + 1}`);
    const cy = L.cupStartY + i * L.stackStepY;
    cupGrp.position.set(L.stackCenterX, cy, 0);

    const handleYaw = i === 0 ? 0.58 : (0.58 + i * 1.25);
    cupGrp.rotation.y = handleYaw;
    if (i > 0) {
      const tiltX = (rand() - 0.5) * 0.055;
      const tiltZ = (rand() - 0.5) * 0.055;
      cupGrp.rotation.x = tiltX;
      cupGrp.rotation.z = tiltZ;
    }

    const bodyMat = i % 2 === 0 ? matCeramic : matSaucer;
    const cupMesh = markNamedPart(makeMesh(`cup_body_${i + 1}`, cupBodyGeo, bodyMat));
    cupGrp.add(cupMesh);

    const rimBand = makeMesh(`cup_rim_band_${i + 1}`, cupRimBandGeo, matTrim);
    cupGrp.add(rimBand);

    const footRing = makeMesh(`cup_foot_ring_${i + 1}`, cupFootRingGeo, matTrim);
    cupGrp.add(footRing);

    const handleMesh = makeMesh(`cup_handle_${i + 1}`, cupHandleGeo, bodyMat);
    cupGrp.add(handleMesh);

    animGroup.add(cupGrp);
    if (i === 0) baseCupMesh = cupMesh;
    if (i === L.cupCount - 1) topCupGroup = cupGrp;
  }

  cupBodyGeo.dispose();
  cupRimBandGeo.dispose();
  cupFootRingGeo.dispose();
  cupHandleGeo.dispose();

  if (baseCupMesh) {
    mountSurfaceDecal('cup_front_cafe_logo', baseCupMesh, matLogoDecal, [0.054 * S, 0.054 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -0.004 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: baseCupMesh.parent
    });
  }

  if (topCupGroup) {
    const rLiq = L.rCupTop - L.wallT - 0.0015 * S;
    const liqY = L.cupH - 0.018 * S;
    const liqGeo = makeLatheProfile([
      [0, liqY - 0.010 * S],
      [rLiq * 0.98, liqY - 0.010 * S],
      [rLiq, liqY],
      [0, liqY + 0.0025 * S]
    ], 20);
    const liqMesh = markNamedPart(makeMesh('top_cup_latte_surface', liqGeo, matLatte));
    topCupGroup.add(liqMesh);
    liqGeo.dispose();

    mountSurfaceDecal('top_cup_latte_art', liqMesh, matLatteArtDecal, [rLiq * 1.72, rLiq * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: topCupGroup
    });

    const foamPuffGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.4, scaleY: 0.42, scaleZ: 1.1, seed: 11 });
    const foamPuff = makeMesh('top_cup_foam_swirl', foamPuffGeo, matFoam);
    foamPuff.position.set(0.016 * S, liqY + 0.003 * S, -0.012 * S);
    topCupGroup.add(foamPuff);
    foamPuffGeo.dispose();

    const stirrerGeo = makeRoundedBox(0.008 * S, 0.092 * S, 0.0035 * S, 0.0012 * S, 1, 2.4);
    const stirrer = markNamedPart(makeMesh('top_cup_wood_stirrer', stirrerGeo, matWood));
    stirrer.position.set(-0.024 * S, liqY + 0.020 * S, -0.018 * S);
    stirrer.rotation.set(-0.18, 0.42, 0.34);
    topCupGroup.add(stirrer);
    stirrerGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalStackTopY * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_cafe_cup_stack',
    type: L.hasTrayAndSpoon ? 'box' : 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}