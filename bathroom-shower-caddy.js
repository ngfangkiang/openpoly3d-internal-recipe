// Asset: bathroom_shower_caddy | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Over-showerhead tiered spa caddy with recessed drainage baskets, teak slats, rear suction cups, and optional toiletries.

export const meta = {
  id: 'bathroom_shower_caddy',
  name: 'Spa Shower Caddy',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'storage_organizer', 'bathroom_fixture', 'customizable_colorway'],
  sceneTags: ['bathroom', 'shower', 'caddy', 'organizer', 'interior', 'spa', 'rack', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting plane aligned to shower wall tile',
    shelf_slot_1: 'Lower drainage basket center for soap or bottles',
    shelf_slot_2: 'Upper drainage basket center for tall shampoo bottles',
    shelf_slot_3: 'Top tier basket center (present when basketTiers is 3)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_chrome',
      options: ['brushed_chrome', 'matte_black_teak', 'warm_brass_spa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caddyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    basketTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasToiletries: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Chrome Spa Caddy',
      values: { colorway: 'brushed_chrome', accentColor: '', caddyWidth: 0.34, basketTiers: 2, hasToiletries: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Matte Rack',
      values: { colorway: 'matte_black_teak', accentColor: '', caddyWidth: 0.28, basketTiers: 2, hasToiletries: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Tier Brass Caddy',
      values: { colorway: 'warm_brass_spa', accentColor: '', caddyWidth: 0.44, basketTiers: 3, hasToiletries: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Spa Glow Caddy',
      values: { colorway: 'matte_black_teak', accentColor: '#00E5FF', caddyWidth: 0.36, basketTiers: 2, hasToiletries: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty 3-Tier Brass Organizer',
      values: { colorway: 'warm_brass_spa', accentColor: '#FF9E2C', caddyWidth: 0.40, basketTiers: 3, hasToiletries: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_towel_bar',
    'ceramic_bathroom_vanity',
    'rain_showerhead_fixture',
    'bamboo_bath_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_chrome', 'matte_black_teak', 'warm_brass_spa'], 'brushed_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caddyWidth = clamp(options.caddyWidth, 0.28, 0.44, 0.34);
  const basketTiers = clampInt(options.basketTiers, 2, 3, 2);
  const hasToiletries = options.hasToiletries !== undefined ? Boolean(options.hasToiletries) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, caddyWidth, basketTiers, hasToiletries, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_chrome:   { frame: '#B8C4D0', trim: '#8F9CAA', wood: '#C49A6C', rubber: '#3A414A', bottleA: '#3B8C75', bottleB: '#F2E8D8', soap: '#F7C9B6', loofah: '#78C2AD', glow: '#FFF2C6' },
    matte_black_teak: { frame: '#2E333B', trim: '#525964', wood: '#9C6B3F', rubber: '#22262D', bottleA: '#D97B48', bottleB: '#E6DEC8', soap: '#EEF5FB', loofah: '#E09F5A', glow: '#FF9E2C' },
    warm_brass_spa:   { frame: '#D4A24C', trim: '#A87C32', wood: '#8B5E34', rubber: '#3E362E', bottleA: '#2F6FD6', bottleB: '#FFF6E5', soap: '#F4C6A8', loofah: '#C97B84', glow: '#FFBE55' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_chrome;
  const accentHex = resolveHex(accentColor, pal.bottleA);
  const glowHex = resolveHex(accentColor, pal.glow);

  const basketW = caddyWidth * S;
  const basketD = 0.135 * S;
  const basketH = 0.068 * S;
  const tierSpacing = 0.235 * S;
  const bottomBarY = 0.055 * S;
  const lowestBasketY = 0.145 * S;
  const topBasketY = lowestBasketY + (basketTiers - 1) * tierSpacing;
  const headerY = topBasketY + 0.185 * S;
  const neckTopY = headerY + 0.145 * S;
  const railX = basketW * 0.42;
  const backZ = -basketD * 0.5 - 0.014 * S;
  const rRail = 0.0085 * S;
  const rWire = 0.0045 * S;
  const rNeck = 0.0115 * S;
  const rSuction = 0.028 * S;

  const L = strictLayout({
    S, basketW, basketD, basketH, tierSpacing, bottomBarY, lowestBasketY,
    topBasketY, headerY, neckTopY, railX, backZ, rRail, rWire, rNeck, rSuction,
    basketTiers, hasToiletries
  });

  const sm = roleProfile.smoothness || 2.4;
  const matFrame = makeMat('mat_caddy_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_caddy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matRubber = makeMat('mat_caddy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBottleA = makeMat('mat_caddy_bottle_a', 'primary_surface', {
    color: accentHex, roughness: 0.36, metalness: 0.04
  });
  const matBottleB = makeMat('mat_caddy_bottle_b', 'cloth_accent', {
    color: pal.bottleB, roughness: 0.44, metalness: 0.02
  });
  const matSoap = makeMat('mat_caddy_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.56, metalness: 0.02
  });
  const matLoofah = makeMat('mat_caddy_loofah', 'cloth_accent', {
    color: pal.loofah, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_caddy_glass', 'glass_clear', {
    color: '#AEE4F7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_caddy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_chrome;
    const aHex = rHex(applied.accentColor, p.bottleA);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_caddy_frame) matByName.mat_caddy_frame.color.set(p.frame);
    if (matByName.mat_caddy_trim) matByName.mat_caddy_trim.color.set(p.trim);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_caddy_rubber) matByName.mat_caddy_rubber.color.set(p.rubber);
    if (matByName.mat_caddy_bottle_a) matByName.mat_caddy_bottle_a.color.set(aHex);
    if (matByName.mat_caddy_bottle_b) matByName.mat_caddy_bottle_b.color.set(p.bottleB);
    if (matByName.mat_caddy_soap) matByName.mat_caddy_soap.color.set(p.soap);
    if (matByName.mat_caddy_loofah) matByName.mat_caddy_loofah.color.set(p.loofah);
    if (matByName.mat_caddy_glow) {
      matByName.mat_caddy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_caddy_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_caddy_glow, gHex, 1.45);
    }
  });

  // 1. Primary Structural Frame: Over-Showerhead Hook, Header Bar, Twin Vertical Rails & Bottom Bar
  const neckPts = [
    [-0.044 * S, L.headerY - 0.006 * S, L.backZ],
    [-0.046 * S, L.headerY + 0.068 * S, L.backZ],
    [-0.036 * S, L.neckTopY - 0.022 * S, L.backZ],
    [0, L.neckTopY, L.backZ],
    [0.036 * S, L.neckTopY - 0.022 * S, L.backZ],
    [0.046 * S, L.headerY + 0.068 * S, L.backZ],
    [0.044 * S, L.headerY - 0.006 * S, L.backZ]
  ];
  const neckGeo = makeTaperedTube(neckPts, L.rNeck, 20, 10, { capEnds: true });
  const neckMesh = markNamedPart(makeMesh('caddy_neck_hook', neckGeo, matFrame));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const gripPts = [
    [-0.038 * S, L.neckTopY - 0.026 * S, L.backZ],
    [-0.022 * S, L.neckTopY - 0.005 * S, L.backZ],
    [0, L.neckTopY, L.backZ],
    [0.022 * S, L.neckTopY - 0.005 * S, L.backZ],
    [0.038 * S, L.neckTopY - 0.026 * S, L.backZ]
  ];
  const gripGeo = makeTaperedTube(gripPts, L.rNeck * 1.38, 14, 10, { capEnds: true });
  const gripMesh = markNamedPart(makeMesh('caddy_neck_grip', gripGeo, matRubber));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basketW * 0.92, 0.026 * S, 0.028 * S, 0.008 * S, 2, sm));
  const headerMesh = markNamedPart(makeMesh('caddy_header_bar', headerGeo, matFrame));
  headerMesh.position.set(0, L.headerY, L.backZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const ledGeo = makeRoundedBox(L.basketW * 0.62, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('caddy_spa_led_strip', ledGeo, matGlow, false));
  ledMesh.position.set(0, L.headerY - 0.013 * S, L.backZ + 0.009 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rNeck * 1.45, 0], [L.rNeck * 1.45, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const collar = makeMesh(`caddy_neck_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(sgn * 0.044 * S, L.headerY + 0.006 * S, L.backZ);
    animGroup.add(collar);

    const railXPos = sgn * L.railX;
    makeStrutBetween(`caddy_rail_${tag}`,
      [railXPos, L.bottomBarY, L.backZ],
      [railXPos, L.headerY, L.backZ],
      L.rRail, matFrame, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
    );
  }
  collarGeo.dispose();

  makeStrutBetween('caddy_back_spine',
    [0, L.lowestBasketY, L.backZ - 0.006 * S],
    [0, L.headerY, L.backZ - 0.006 * S],
    L.rWire * 1.15, matTrim, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  // Rear Suction Cups (Back-3/4 visual detail)
  const suctionGeo = makeLatheProfile([
    [0, 0], [L.rSuction, 0], [L.rSuction * 0.92, 0.009 * S],
    [L.rSuction * 0.42, 0.018 * S], [L.rSuction * 0.34, 0.026 * S], [0, 0.026 * S]
  ], 14);
  for (const [si, sy] of [[1, L.lowestBasketY + 0.015 * S], [2, L.topBasketY + 0.065 * S]]) {
    for (const sgn of [-1, 1]) {
      const tag = `${si}_${sgn > 0 ? 'l' : 'r'}`;
      const cup = markNamedPart(makeMesh(`caddy_suction_cup_${tag}`, suctionGeo, matRubber));
      cup.rotation.x = Math.PI * 0.5;
      cup.position.set(sgn * L.railX, sy, L.backZ - 0.028 * S);
      animGroup.add(cup);
      makeStrutBetween(`caddy_suction_stem_${tag}`,
        [sgn * L.railX, sy, L.backZ],
        [sgn * L.railX, sy, L.backZ - 0.016 * S],
        L.rWire * 1.1, matTrim, { embed: 0.005 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  suctionGeo.dispose();

  // Bottom Towel Bar, Hanging J-Hooks & Razor Prongs
  const bottomBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basketW * 0.94, 0.018 * S, 0.020 * S, 0.006 * S, 2, sm));
  const bottomBar = markNamedPart(makeMesh('caddy_bottom_bar', bottomBarGeo, matFrame));
  bottomBar.position.set(0, L.bottomBarY, L.backZ);
  animGroup.add(bottomBar);
  bottomBarGeo.dispose();

  const towelRailPts = [
    [-L.railX, L.bottomBarY, L.backZ],
    [-L.railX, L.bottomBarY, L.backZ + 0.068 * S],
    [L.railX, L.bottomBarY, L.backZ + 0.068 * S],
    [L.railX, L.bottomBarY, L.backZ]
  ];
  const towelRailGeo = makeTaperedTube(towelRailPts, L.rWire * 1.25, 18, 8, { capEnds: true });
  const towelRail = markNamedPart(makeMesh('caddy_washcloth_bar', towelRailGeo, matTrim));
  animGroup.add(towelRail);
  towelRailGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (L.basketW * 0.30);
    const hookPts = [
      [hx, L.bottomBarY + 0.002 * S, L.backZ + 0.004 * S],
      [hx, L.bottomBarY - 0.036 * S, L.backZ + 0.010 * S],
      [hx, L.bottomBarY - 0.048 * S, L.backZ + 0.032 * S],
      [hx, L.bottomBarY - 0.026 * S, L.backZ + 0.046 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, L.rWire * 1.15, 12, 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh(`caddy_hook_${tag}`, hookGeo, matFrame));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const tipBall = makeMesh(`caddy_hook_tip_${tag}`, new THREE.SphereGeometry(L.rWire * 1.75, 8, 6), matTrim);
    tipBall.position.set(hx, L.bottomBarY - 0.024 * S, L.backZ + 0.046 * S);
    animGroup.add(tipBall);
  }

  for (const dx of [-0.013 * S, 0.013 * S]) {
    const tag = dx > 0 ? 'l' : 'r';
    const rx = L.basketW * 0.14 + dx;
    const prongPts = [
      [rx, L.bottomBarY, L.backZ + 0.065 * S],
      [rx, L.bottomBarY - 0.004 * S, L.backZ + 0.105 * S],
      [rx, L.bottomBarY + 0.012 * S, L.backZ + 0.112 * S]
    ];
    const pGeo = makeTaperedTube(prongPts, L.rWire * 0.95, 8, 6, { capEnds: true });
    animGroup.add(makeMesh(`caddy_razor_prong_${tag}`, pGeo, matFrame));
    pGeo.dispose();
  }

  // 2. Tiered Drainage Baskets (2 or 3 Tiers)
  const slatCount = 5;
  const slatW = L.basketW - 0.040 * S;
  const slatGeo = makeRoundedBox(slatW, 0.007 * S, 0.013 * S, 0.0025 * S, 1, 2.4);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  let topBasketFrontBadgeHost = null;

  for (let ti = 0; ti < L.basketTiers; ti++) {
    const tierNum = ti + 1;
    const by = L.lowestBasketY + ti * L.tierSpacing;
    const trayH = 0.028 * S;
    const trayGeo = makeRecessedPanel(L.basketW, trayH, L.basketD, 0.014 * S, trayH * 0.62, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh(`caddy_basket_tray_${tierNum}`, trayGeo, matFrame));
    trayMesh.position.set(0, by, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (let si = 0; si < slatCount; si++) {
      const sz = -L.basketD * 0.34 + (si / (slatCount - 1)) * (L.basketD * 0.68);
      const slat = makeMesh(`caddy_basket_${tierNum}_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(0, by - trayH * 0.10 + 0.006 * S, sz);
      animGroup.add(slat);
    }

    const railY = by + L.basketH;
    const halfW = L.basketW * 0.5 - 0.007 * S;
    const frontZ = L.basketD * 0.5 - 0.007 * S;
    const rearZ = -L.basketD * 0.5 + 0.007 * S;
    const guardPts = [
      [-halfW, railY, rearZ],
      [-halfW, railY, frontZ],
      [halfW, railY, frontZ],
      [halfW, railY, rearZ]
    ];
    const guardGeo = makeTaperedTube(guardPts, L.rWire * 1.15, 18, 8, { capEnds: true });
    const guardMesh = markNamedPart(makeMesh(`caddy_basket_guard_${tierNum}`, guardGeo, matTrim));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * halfW;
        const pz = sz > 0 ? frontZ : rearZ;
        makeStrutBetween(`caddy_basket_${tierNum}_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [px, by + trayH * 0.25, pz],
          [px, railY, pz],
          L.rWire, matFrame, { embed: 0.005 * S, radialSeg: 8, parent: animGroup }
        );
      }
      const brk = makeMesh(`caddy_basket_${tierNum}_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
      brk.position.set(sx * L.railX, by, L.backZ + 0.011 * S);
      animGroup.add(brk);
    }

    if (ti === L.basketTiers - 1) {
      const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5));
      const badgePlate = markNamedPart(makeMesh('caddy_brand_plate', badgePlateGeo, matTrim));
      badgePlate.position.set(0, by, L.basketD * 0.5 + 0.004 * S);
      animGroup.add(badgePlate);
      badgePlateGeo.dispose();
      topBasketFrontBadgeHost = badgePlate;
    }

    addSocket(`shelf_slot_${tierNum}`, animGroup, [0, by + 0.006 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  slatGeo.dispose();
  bracketGeo.dispose();

  if (topBasketFrontBadgeHost) {
    const matBrandDecal = makeCanvasDecal('mat_caddy_brand_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242A32';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SPA LUX', w * 0.5, h * 0.52, w - 24);
    }, { width: 160, height: 48, roughness: 0.30, metalness: 0.20 });
    mountSurfaceDecal('caddy_brand_decal', topBasketFrontBadgeHost, matBrandDecal, [0.078 * S, 0.018 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });
  }

  // 3. Optional Toiletries Population (Shampoo, Conditioner, Soap, Scrub Brush, Loofah, Safety Razor)
  if (L.hasToiletries) {
    const upperFloorY = L.topBasketY + 0.004 * S;
    const lowerFloorY = L.lowestBasketY + 0.004 * S;

    // Shampoo Pump Bottle (Upper Basket Left)
    const rShampoo = 0.036 * S;
    const shampooH = 0.145 * S;
    const shampooX = -L.basketW * 0.24;
    const shampooGeo = makeLatheProfile([
      [0, 0], [rShampoo * 0.90, 0], [rShampoo, 0.015 * S], [rShampoo, shampooH * 0.78],
      [rShampoo * 0.88, shampooH * 0.92], [rShampoo * 0.42, shampooH], [0, shampooH]
    ], 16);
    const shampooMesh = markNamedPart(makeMesh('caddy_shampoo_bottle', shampooGeo, matBottleA));
    shampooMesh.position.set(shampooX, upperFloorY, 0.004 * S);
    shampooMesh.rotation.y = (rand() - 0.5) * 0.18;
    animGroup.add(shampooMesh);
    shampooGeo.dispose();

    const pumpNeckGeo = makeLatheProfile([
      [0, 0], [rShampoo * 0.48, 0], [rShampoo * 0.48, 0.016 * S],
      [rShampoo * 0.22, 0.016 * S], [rShampoo * 0.22, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const pumpNeck = makeMesh('caddy_shampoo_pump_collar', pumpNeckGeo, matTrim);
    pumpNeck.position.set(shampooX, upperFloorY + shampooH - 0.004 * S, 0.004 * S);
    animGroup.add(pumpNeck);
    pumpNeckGeo.dispose();

    const nozzlePts = [
      [shampooX, upperFloorY + shampooH + 0.028 * S, 0.004 * S],
      [shampooX, upperFloorY + shampooH + 0.034 * S, 0.022 * S],
      [shampooX, upperFloorY + shampooH + 0.026 * S, 0.044 * S]
    ];
    const nozzleGeo = makeTaperedTube(nozzlePts, [0.007 * S, 0.006 * S, 0.0045 * S], 8, 8, { capEnds: true });
    animGroup.add(makeMesh('caddy_shampoo_nozzle', nozzleGeo, matTrim));
    nozzleGeo.dispose();

    const matBottleLabel = makeCanvasDecal('mat_shampoo_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B8C75';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2B333C';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BOTANICAL', w * 0.5, h * 0.44, w - 24);
      ctx2d.fillStyle = '#3B8C75';
      ctx2d.font = '18px sans-serif';
      ctx2d.fillText('SHAMPOO', w * 0.5, h * 0.70, w - 24);
    }, { width: 160, height: 128, roughness: 0.46, metalness: 0.02 });
    mountSurfaceDecal('caddy_shampoo_label', shampooMesh, matBottleLabel, [0.052 * S, 0.058 * S], {
      face: '+z',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.003 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Conditioner Bottle (Upper Basket Right)
    const rCond = 0.030 * S;
    const condH = 0.132 * S;
    const condX = L.basketW * 0.16;
    const condGeo = makeLatheProfile([
      [0, 0], [rCond * 0.85, 0], [rCond, 0.020 * S], [rCond * 1.06, condH * 0.74],
      [rCond * 0.72, condH * 0.90], [rCond * 0.46, condH], [0, condH]
    ], 16);
    const condMesh = markNamedPart(makeMesh('caddy_conditioner_bottle', condGeo, matBottleB));
    condMesh.position.set(condX, upperFloorY, -0.004 * S);
    condMesh.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(condMesh);
    condGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rCond * 0.56, 0], [rCond * 0.54, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const condCap = makeMesh('caddy_conditioner_cap', capGeo, matBottleA);
    condCap.position.set(condX, upperFloorY + condH - 0.003 * S, -0.004 * S);
    animGroup.add(condCap);
    capGeo.dispose();

    // Frosted Glass Bath Oil / Wash Bottle (Middle Tier if 3 tiers, else Upper Center-Right)
    const oilFloorY = L.basketTiers >= 3 ? (L.lowestBasketY + L.tierSpacing + 0.004 * S) : lowerFloorY;
    const oilX = L.basketTiers >= 3 ? (-L.basketW * 0.16) : (L.basketW * 0.26);
    const rOil = 0.026 * S;
    const oilH = 0.098 * S;
    const oilGlassGeo = makeLatheProfile([
      [0, 0], [rOil * 0.90, 0], [rOil, 0.014 * S], [rOil, oilH * 0.75],
      [rOil * 0.52, oilH], [0, oilH]
    ], 14);
    const oilLiquidGeo = makeLatheProfile([
      [0, 0.006 * S], [rOil * 0.80, 0.006 * S], [rOil * 0.80, oilH * 0.64], [0, oilH * 0.64]
    ], 12);
    const oilGlass = markNamedPart(makeMesh('caddy_bath_oil_bottle', oilGlassGeo, matGlass, false));
    oilGlass.position.set(oilX, oilFloorY, 0.004 * S);
    const oilLiquid = makeMesh('caddy_bath_oil_liquid', oilLiquidGeo, matBottleA, false);
    oilLiquid.position.set(oilX, oilFloorY, 0.004 * S);
    const oilCap = makeMesh('caddy_bath_oil_cap', makeRoundedBox(rOil * 0.95, 0.020 * S, rOil * 0.95, 0.005 * S, 1, 2.5), matWood);
    oilCap.position.set(oilX, oilFloorY + oilH + 0.007 * S, 0.004 * S);
    animGroup.add(oilLiquid, oilGlass, oilCap);
    oilGlassGeo.dispose();
    oilLiquidGeo.dispose();

    // Artisan Soap Bar on Ribbed Pad (Lower Basket Left)
    const soapX = -L.basketW * 0.22;
    const soapPad = makeMesh('caddy_soap_pad', makeRoundedBox(0.096 * S, 0.010 * S, 0.068 * S, 0.004 * S, 1, 2.4), matWood);
    soapPad.position.set(soapX, lowerFloorY + 0.004 * S, 0.002 * S);
    const soapBar = markNamedPart(makeMesh('caddy_soap_bar', makeRoundedBox(0.082 * S, 0.028 * S, 0.054 * S, 0.012 * S, 2, 2.2), matSoap));
    soapBar.position.set(soapX, lowerFloorY + 0.022 * S, 0.002 * S);
    soapBar.rotation.y = 0.08;
    animGroup.add(soapPad, soapBar);

    // Hanging Bath Loofah Puff (Left Bottom Hook)
    const loofahX = L.basketW * 0.30;
    const loofahTopY = L.bottomBarY - 0.044 * S;
    const rLoofah = 0.042 * S;
    const cordPts = [
      [loofahX, loofahTopY + 0.006 * S, L.backZ + 0.032 * S],
      [loofahX, loofahTopY - 0.024 * S, L.backZ + 0.034 * S],
      [loofahX, loofahTopY - 0.052 * S, L.backZ + 0.032 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0035 * S, 8, 6, { capEnds: true });
    animGroup.add(makeMesh('caddy_loofah_cord', cordGeo, matBottleB));
    cordGeo.dispose();

    const loofahGeo = makeSmoothBlob(rLoofah, {
      wSeg: 14, hSeg: 10, amp: 0.14, freq: 4.2, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.94, seed: 19
    });
    const loofahMesh = markNamedPart(makeMesh('caddy_bath_loofah', loofahGeo, matLoofah));
    loofahMesh.position.set(loofahX, loofahTopY - 0.072 * S, L.backZ + 0.032 * S);
    animGroup.add(loofahMesh);
    loofahGeo.dispose();

    // Safety Razor Cradled in Bottom Prongs
    const razorX = L.basketW * 0.14;
    const razorY = L.bottomBarY + 0.002 * S;
    const razorZ = L.backZ + 0.094 * S;
    const razorHandleGeo = makeLatheProfile([
      [0, -0.092 * S], [0.007 * S, -0.092 * S], [0.006 * S, -0.050 * S],
      [0.005 * S, -0.008 * S], [0.007 * S, 0], [0, 0]
    ], 10);
    const razorHandle = markNamedPart(makeMesh('caddy_safety_razor', razorHandleGeo, matTrim));
    razorHandle.position.set(razorX, razorY, razorZ);
    const razorHead = makeMesh('caddy_razor_head', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.011 * S, 0.022 * S, 0.004 * S, 1, 2.5)), matFrame);
    razorHead.position.set(razorX, razorY + 0.004 * S, razorZ);
    animGroup.add(razorHandle, razorHead);
    razorHandleGeo.dispose();
  }

  // 4. Sockets & Colliders
  addSocket('wall_mount', animGroup, [0, L.lowestBasketY + (L.headerY - L.lowestBasketY) * 0.5, L.backZ - 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_caddy_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}