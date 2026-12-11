// Asset: wire_shower_caddy | Pack: interior | OpenPoly3D V1.0 Recipe
// Hanging over-showerhead wire caddy with modular drainage baskets, suction mounts, hooks & optional spa toiletries.

export const meta = {
  id: 'wire_shower_caddy',
  name: 'Wire Shower Caddy',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_storage', 'bathroom_organizer', 'customizable_colorway'],
  sceneTags: ['bathroom', 'shower', 'caddy', 'wire', 'storage', 'interior', 'spa', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    shelf_slot_1: 'Top wire basket center for shampoo bottles or small bathroom props',
    shelf_slot_2: 'Lower wire basket center for body wash jars or soap dispensers',
    wall_mount: 'Rear suction-cup plane for flush mounting against shower tile walls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_chrome',
      options: ['brushed_chrome', 'matte_black', 'warm_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caddyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.40,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome Spa Caddy',
      values: { colorway: 'brushed_chrome', accentColor: '', caddyWidth: 0.30, basketTiers: 2, hasToiletries: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Matte Black',
      values: { colorway: 'matte_black', accentColor: '', caddyWidth: 0.24, basketTiers: 2, hasToiletries: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Tier Brass Spa',
      values: { colorway: 'warm_brass', accentColor: '', caddyWidth: 0.40, basketTiers: 3, hasToiletries: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Spa Glow',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', caddyWidth: 0.32, basketTiers: 2, hasToiletries: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 3-Tier Empty Rack',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', caddyWidth: 0.36, basketTiers: 3, hasToiletries: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'wall_towel_bar',
    'bamboo_bath_mat',
    'frosted_vanity_mirror'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_chrome', 'matte_black', 'warm_brass'], 'brushed_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caddyWidth = clamp(options.caddyWidth, 0.24, 0.40, 0.30);
  const basketTiers = clampInt(options.basketTiers, 2, 3, 2);
  const hasToiletries = options.hasToiletries !== undefined ? Boolean(options.hasToiletries) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, caddyWidth, basketTiers, hasToiletries, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_chrome: {
      wire: '#C4CFD9', wireRough: 0.22, grip: '#4A525E',
      bottleA: '#7AC7B8', bottleB: '#F2EFE9', soap: '#F4B6A8',
      liquid: '#4DB6AC', loofah: '#E8A598', glow: '#00E5FF'
    },
    matte_black: {
      wire: '#2D323A', wireRough: 0.34, grip: '#1D2128',
      bottleA: '#D98A5C', bottleB: '#E6DFD3', soap: '#C7D6C1',
      liquid: '#E09F5A', loofah: '#D9C5A7', glow: '#00E5FF'
    },
    warm_brass: {
      wire: '#D4A24C', wireRough: 0.25, grip: '#5A4636',
      bottleA: '#5E8C7F', bottleB: '#FFF6E5', soap: '#E8C59E',
      liquid: '#79B791', loofah: '#F0D5B8', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_chrome;
  const accentHex = resolveHex(accentColor, pal.glow);

  const tierSpacing = 0.215 * S;
  const soapY = 0.085 * S;
  const firstBasketY = soapY + 0.145 * S;
  const topBasketY = firstBasketY + (basketTiers - 1) * tierSpacing;
  const neckBaseY = topBasketY + 0.135 * S;
  const neckPeakY = neckBaseY + 0.105 * S;

  const L = strictLayout({
    S,
    caddyW: caddyWidth * S,
    caddyD: 0.118 * S,
    basketH: 0.068 * S,
    basketTiers,
    hasToiletries,
    tierSpacing,
    soapY,
    firstBasketY,
    topBasketY,
    neckBaseY,
    neckPeakY,
    spineX: caddyWidth * 0.27 * S,
    backZ: -0.056 * S,
    rMainWire: 0.0048 * S,
    rBasketWire: 0.0036 * S,
    rRibWire: 0.0025 * S,
    rHookWire: 0.0032 * S,
    rSuction: 0.024 * S
  });

  const matWire = makeMat('mat_caddy_wire', 'metal_hardware', {
    color: pal.wire, roughness: pal.wireRough, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_caddy_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBottleA = makeMat('mat_spa_bottle_a', 'primary_surface', {
    color: pal.bottleA, roughness: 0.44, metalness: 0.04
  });
  const matBottleB = makeMat('mat_spa_bottle_b', 'primary_surface', {
    color: pal.bottleB, roughness: 0.48, metalness: 0.02
  });
  const matSoap = makeMat('mat_spa_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.62, metalness: 0.02
  });
  const matLoofah = makeMat('mat_spa_loofah', 'cloth_accent', {
    color: pal.loofah, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_spa_glass', 'glass_clear', {
    color: '#D8F1F8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLiquid = makeMat('mat_spa_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.16, metalness: 0.06
  });
  const matGlow = makeMat('mat_spa_glow', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_caddy_wire) {
      matByName.mat_caddy_wire.color.set(p.wire);
      matByName.mat_caddy_wire.roughness = p.wireRough;
    }
    if (matByName.mat_caddy_grip) matByName.mat_caddy_grip.color.set(p.grip);
    if (matByName.mat_spa_bottle_a) matByName.mat_spa_bottle_a.color.set(p.bottleA);
    if (matByName.mat_spa_bottle_b) matByName.mat_spa_bottle_b.color.set(p.bottleB);
    if (matByName.mat_spa_soap) matByName.mat_spa_soap.color.set(p.soap);
    if (matByName.mat_spa_loofah) matByName.mat_spa_loofah.color.set(p.loofah);
    if (matByName.mat_spa_liquid) matByName.mat_spa_liquid.color.set(p.liquid);
    if (matByName.mat_spa_glow) {
      matByName.mat_spa_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spa_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_spa_glow, gHex, 1.45);
    }
  });

  // 1. Over-Showerhead Arch Hook & Non-Slip Rubber Collar
  const neckPts = [
    [-L.spineX, L.neckBaseY - 0.015 * S, L.backZ],
    [-L.spineX * 0.62, L.neckBaseY + 0.030 * S, L.backZ],
    [-0.032 * S, L.neckBaseY + 0.068 * S, L.backZ],
    [-0.026 * S, L.neckPeakY - 0.008 * S, L.backZ],
    [0, L.neckPeakY, L.backZ],
    [0.026 * S, L.neckPeakY - 0.008 * S, L.backZ],
    [0.032 * S, L.neckBaseY + 0.068 * S, L.backZ],
    [L.spineX * 0.62, L.neckBaseY + 0.030 * S, L.backZ],
    [L.spineX, L.neckBaseY - 0.015 * S, L.backZ]
  ];
  const neckArchGeo = makeTaperedTube(neckPts, L.rMainWire, 20, 8, { capEnds: true });
  const neckArch = markNamedPart(makeMesh('caddy_neck_arch', neckArchGeo, matWire));
  animGroup.add(neckArch);
  neckArchGeo.dispose();

  const gripPts = [
    [-0.029 * S, L.neckBaseY + 0.072 * S, L.backZ],
    [-0.025 * S, L.neckPeakY - 0.007 * S, L.backZ],
    [0, L.neckPeakY + 0.001 * S, L.backZ],
    [0.025 * S, L.neckPeakY - 0.007 * S, L.backZ],
    [0.029 * S, L.neckBaseY + 0.072 * S, L.backZ]
  ];
  const neckGripGeo = makeTaperedTube(gripPts, L.rMainWire * 1.85, 14, 8, { capEnds: true });
  const neckGrip = markNamedPart(makeMesh('caddy_neck_grip', neckGripGeo, matGrip));
  animGroup.add(neckGrip);
  neckGripGeo.dispose();

  makeStrutBetween(
    'caddy_neck_collar_bar',
    [-L.spineX * 0.72, L.neckBaseY + 0.026 * S, L.backZ],
    [L.spineX * 0.72, L.neckBaseY + 0.026 * S, L.backZ],
    L.rBasketWire, matWire, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
  );

  // 2. Twin Vertical Back Spine Rails, Cross-Braces & Rear Suction Cups
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.spineX;
    const spine = markNamedPart(makeStrutBetween(
      `caddy_spine_${tag}`,
      [sx, L.soapY - 0.012 * S, L.backZ],
      [sx, L.neckBaseY, L.backZ],
      L.rMainWire, matWire, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 }
    ));
    void spine;
  }

  const suctionGeo = makeLatheProfile([
    [0, 0],
    [L.rSuction, 0],
    [L.rSuction * 0.94, 0.006 * S],
    [L.rSuction * 0.45, 0.014 * S],
    [L.rSuction * 0.34, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const suctionY = L.firstBasketY + L.basketH * 0.55;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cup = markNamedPart(makeMesh(`caddy_suction_${tag}`, suctionGeo, matGrip));
    cup.rotation.x = Math.PI * 0.5;
    cup.position.set(sgn * L.spineX, suctionY, L.backZ - 0.020 * S);
    animGroup.add(cup);
  }
  suctionGeo.dispose();

  // Rear upper stabilizer brace for back_34 structural richness
  makeStrutBetween(
    'caddy_rear_brace_top',
    [-L.spineX, L.topBasketY + L.basketH, L.backZ],
    [L.spineX, L.topBasketY + L.basketH, L.backZ],
    L.rBasketWire, matWire, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
  );

  // 3. Modular Wire Shelf Baskets (2 or 3 Tiers)
  const makeBasketLoopPts = (w, d, y, zBack) => {
    const hw = w * 0.5;
    const rC = 0.016 * S;
    const zF = zBack + d;
    return [
      [-hw + rC, y, zBack],
      [hw - rC, y, zBack],
      [hw, y, zBack + rC],
      [hw, y, zF - rC],
      [hw - rC, y, zF],
      [-hw + rC, y, zF],
      [-hw, y, zF - rC],
      [-hw, y, zBack + rC]
    ];
  };

  const basketZBack = L.backZ + L.rMainWire * 1.15;
  const basketZFront = basketZBack + L.caddyD;
  const ribCount = 5;
  const basketYs = [];

  for (let t = 0; t < L.basketTiers; t++) {
    const by = L.firstBasketY + t * L.tierSpacing;
    basketYs.push(by);
    const tierTag = `t${t + 1}`;

    const botLoopGeo = makeTaperedTube(makeBasketLoopPts(L.caddyW, L.caddyD, by, basketZBack), L.rBasketWire, 24, 6, { closed: true });
    const botLoop = markNamedPart(makeMesh(`caddy_basket_${tierTag}_bot`, botLoopGeo, matWire));
    animGroup.add(botLoop);
    botLoopGeo.dispose();

    const topLoopGeo = makeTaperedTube(makeBasketLoopPts(L.caddyW, L.caddyD, by + L.basketH, basketZBack), L.rBasketWire, 24, 6, { closed: true });
    const topLoop = markNamedPart(makeMesh(`caddy_basket_${tierTag}_top`, topLoopGeo, matWire));
    animGroup.add(topLoop);
    topLoopGeo.dispose();

    // 4 vertical corner stanchions joining bottom & top rails
    const postHalfW = L.caddyW * 0.5 - 0.010 * S;
    for (const sx of [-1, 1]) {
      for (const [pTag, pz] of [['b', basketZBack + 0.008 * S], ['f', basketZFront - 0.008 * S]]) {
        makeStrutBetween(
          `caddy_basket_${tierTag}_post_${sx > 0 ? 'l' : 'r'}_${pTag}`,
          [sx * postHalfW, by, pz],
          [sx * postHalfW, by + L.basketH, pz],
          L.rRibWire * 1.15, matWire, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
        );
      }
    }

    // Parallel bottom drainage wire ribs
    for (let r = 0; r < ribCount; r++) {
      const frac = (r + 1) / (ribCount + 1) - 0.5;
      const rx = frac * (L.caddyW - 0.036 * S);
      makeStrutBetween(
        `caddy_basket_${tierTag}_rib_${r + 1}`,
        [rx, by - 0.0012 * S, basketZBack + 0.002 * S],
        [rx, by - 0.0012 * S, basketZFront - 0.002 * S],
        L.rRibWire, matWire, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }
  }

  // Front Embossed Metal Brand Nameplate on Top Basket
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, roleProfile.smoothness));
  const brandPlate = markNamedPart(makeMesh('caddy_brand_plate', plateGeo, matWire));
  brandPlate.position.set(0, L.topBasketY + L.basketH * 0.5, basketZFront + 0.003 * S);
  animGroup.add(brandPlate);
  plateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_caddy_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4DCE4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUA WIRE', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('caddy_brand_decal', brandPlate, matBrandDecal, [0.076 * S, 0.018 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 4. Lower Integrated Wire Soap Dish & 4 Curved Hanging Hooks
  const soapW = L.caddyW * 0.54;
  const soapD = L.caddyD * 0.84;
  const soapLoopGeo = makeTaperedTube(makeBasketLoopPts(soapW, soapD, L.soapY, basketZBack), L.rBasketWire, 20, 6, { closed: true });
  const soapDish = markNamedPart(makeMesh('caddy_soap_dish', soapLoopGeo, matWire));
  animGroup.add(soapDish);
  soapLoopGeo.dispose();

  for (let sr = 0; sr < 3; sr++) {
    const sx = ((sr + 1) / 4 - 0.5) * (soapW - 0.024 * S);
    makeStrutBetween(
      `caddy_soap_rib_${sr + 1}`,
      [sx, L.soapY - 0.0012 * S, basketZBack + 0.002 * S],
      [sx, L.soapY - 0.0012 * S, basketZBack + soapD - 0.002 * S],
      L.rRibWire, matWire, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
    );
  }
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `caddy_soap_hanger_${tag}`,
      [sgn * L.spineX, L.firstBasketY, basketZBack + 0.002 * S],
      [sgn * (soapW * 0.45), L.soapY, basketZBack + 0.002 * S],
      L.rRibWire * 1.15, matWire, { parent: animGroup, embed: 0.005 * S, radialSeg: 6 }
    );
  }

  // 4 Bottom Accessory J-Hooks (2 outer bottom hooks + 2 inner razor hooks)
  const hookXs = [-L.caddyW * 0.42, -L.spineX * 0.92, L.spineX * 0.92, L.caddyW * 0.42];
  for (const [hi, hx] of hookXs.entries()) {
    const isOuter = hi === 0 || hi === 3;
    const hTopY = isOuter ? L.firstBasketY : L.soapY;
    const hZ = isOuter ? basketZFront - 0.012 * S : basketZBack + soapD * 0.55;
    const hPts = [
      [hx, hTopY + 0.004 * S, hZ],
      [hx, hTopY - 0.042 * S, hZ],
      [hx, hTopY - 0.056 * S, hZ + 0.012 * S],
      [hx, hTopY - 0.048 * S, hZ + 0.024 * S],
      [hx, hTopY - 0.036 * S, hZ + 0.025 * S]
    ];
    const hGeo = makeTaperedTube(hPts, L.rHookWire, 12, 6, { capEnds: true });
    const hMesh = makeMesh(`caddy_hook_${hi + 1}`, hGeo, matWire);
    animGroup.add(hMesh);
    hGeo.dispose();
  }

  // 5. Clip-On Waterproof Spa Shower Timer / Ambient Night-Light Pod (Localized Accent <= 10%)
  const podX = L.caddyW * 0.34;
  const podY = L.topBasketY + L.basketH + 0.016 * S;
  const podZ = basketZBack + 0.010 * S;
  const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.012 * S, 2, 2.4));
  const podBody = markNamedPart(makeMesh('caddy_spa_light_pod', podBodyGeo, matGrip));
  podBody.position.set(podX, podY, podZ);
  animGroup.add(podBody);
  podBodyGeo.dispose();

  const podRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 8, 16);
  const podRing = markNamedPart(makeMesh('caddy_spa_light_ring', podRingGeo, matGlow, false));
  podRing.position.set(podX, podY, podZ + 0.012 * S);
  animGroup.add(podRing);
  podRingGeo.dispose();

  // 6. Optional Stylized Spa Toiletries (Structure Toggle)
  if (L.hasToiletries) {
    const topShelfY = L.topBasketY + L.rRibWire * 0.6;
    const lowShelfY = L.firstBasketY + L.rRibWire * 0.6;
    const midZ = basketZBack + L.caddyD * 0.5;

    // A. Pump Shampoo Bottle (Top Basket Left)
    const rShamp = 0.029 * S;
    const shampH = 0.135 * S;
    const shampGeo = makeLatheProfile([
      [0, 0],
      [rShamp * 0.85, 0],
      [rShamp, 0.014 * S],
      [rShamp, shampH * 0.78],
      [rShamp * 0.46, shampH * 0.94],
      [rShamp * 0.42, shampH],
      [0, shampH]
    ], 14);
    const shampX = -L.caddyW * 0.24;
    const shampoo = markNamedPart(makeMesh('caddy_shampoo_bottle', shampGeo, matBottleA));
    shampoo.position.set(shampX, topShelfY, midZ);
    animGroup.add(shampoo);
    shampGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [rShamp * 0.48, 0], [rShamp * 0.48, 0.018 * S], [rShamp * 0.22, 0.018 * S], [rShamp * 0.22, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const collar = makeMesh('caddy_shampoo_pump_stem', collarGeo, matGrip);
    collar.position.set(shampX, topShelfY + shampH - 0.003 * S, midZ);
    animGroup.add(collar);
    collarGeo.dispose();

    const nozzleGeo = makeTaperedTube([
      [shampX, topShelfY + shampH + 0.030 * S, midZ - 0.004 * S],
      [shampX, topShelfY + shampH + 0.032 * S, midZ + 0.018 * S],
      [shampX, topShelfY + shampH + 0.025 * S, midZ + 0.030 * S]
    ], [0.0065 * S, 0.0052 * S, 0.0042 * S], 10, 6, { capEnds: true });
    const nozzle = makeMesh('caddy_shampoo_nozzle', nozzleGeo, matGrip);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const matSpaLabel = makeCanvasDecal('mat_spa_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF9F0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#4A6B62';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2F4842';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BOTANICAL', w * 0.5, h * 0.42, w - 34);
      ctx2d.font = '600 20px sans-serif';
      ctx2d.fillStyle = '#6E8F85';
      ctx2d.fillText('SHAMPOO', w * 0.5, h * 0.68, w - 34);
    }, { width: 192, height: 192, roughness: 0.55, metalness: 0.02 });
    mountSurfaceDecal('caddy_shampoo_label', shampoo, matSpaLabel, [0.036 * S, 0.052 * S], {
      face: '+z', offsetUV: [0, -0.006 * S], surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: animGroup
    });

    // B. Inverted Conditioner Squeeze Tube (Top Basket Center-Right)
    const condX = L.caddyW * 0.06;
    const condCapGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.017 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const condCap = makeMesh('caddy_conditioner_cap', condCapGeo, matGrip);
    condCap.position.set(condX, topShelfY, midZ + 0.004 * S);
    animGroup.add(condCap);
    condCapGeo.dispose();

    const condBodyGeo = makeRoundedBox(0.044 * S, 0.112 * S, 0.026 * S, 0.010 * S, 2, 2.3, 1.18);
    const condBody = markNamedPart(makeMesh('caddy_conditioner_tube', condBodyGeo, matBottleB));
    condBody.position.set(condX, topShelfY + 0.018 * S + 0.056 * S, midZ + 0.004 * S);
    condBody.rotation.z = -0.045;
    animGroup.add(condBody);
    condBodyGeo.dispose();

    // C. Frosted Glass Body Wash Jar with Inner Liquid Core (Lower Basket Right)
    const jarX = L.caddyW * 0.22;
    const rJar = 0.028 * S;
    const jarH = 0.074 * S;
    const jarOuterGeo = makeLatheProfile([
      [0, 0], [rJar * 0.88, 0], [rJar, 0.010 * S], [rJar, jarH - 0.008 * S], [rJar * 0.88, jarH], [0, jarH]
    ], 14);
    const jarOuter = markNamedPart(makeMesh('caddy_wash_jar', jarOuterGeo, matGlass, false));
    jarOuter.position.set(jarX, lowShelfY, midZ);
    animGroup.add(jarOuter);
    jarOuterGeo.dispose();

    const jarCoreGeo = makeLatheProfile([
      [0, 0.005 * S], [rJar * 0.78, 0.005 * S], [rJar * 0.82, jarH * 0.74], [0, jarH * 0.74]
    ], 12);
    const jarCore = makeMesh('caddy_wash_liquid', jarCoreGeo, matLiquid, false);
    jarCore.position.set(jarX, lowShelfY, midZ);
    animGroup.add(jarCore);
    jarCoreGeo.dispose();

    const jarLidGeo = makeLatheProfile([
      [0, 0], [rJar * 0.94, 0], [rJar * 0.94, 0.016 * S], [rJar * 0.86, 0.019 * S], [0, 0.019 * S]
    ], 12);
    const jarLid = makeMesh('caddy_wash_jar_lid', jarLidGeo, matWire);
    jarLid.position.set(jarX, lowShelfY + jarH - 0.002 * S, midZ);
    animGroup.add(jarLid);
    jarLidGeo.dispose();

    // D. Small Facial Cleanser Bottle (Lower Basket Left)
    const cleanX = -L.caddyW * 0.22;
    const cleanGeo = makeRoundedBox(0.044 * S, 0.095 * S, 0.036 * S, 0.012 * S, 2, 2.35);
    const cleanser = makeMesh('caddy_cleanser_bottle', cleanGeo, matBottleB);
    cleanser.position.set(cleanX, lowShelfY + 0.0475 * S, midZ - 0.002 * S);
    animGroup.add(cleanser);
    cleanGeo.dispose();

    const cleanCapGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const cleanCap = makeMesh('caddy_cleanser_cap', cleanCapGeo, matWire);
    cleanCap.position.set(cleanX, lowShelfY + 0.092 * S, midZ - 0.002 * S);
    animGroup.add(cleanCap);
    cleanCapGeo.dispose();

    // E. Artisan Bar Soap in Bottom Soap Dish
    const soapGeo = makeRoundedBox(0.074 * S, 0.024 * S, 0.048 * S, 0.010 * S, 2, 2.2);
    const soapBar = markNamedPart(makeMesh('caddy_soap_bar', soapGeo, matSoap));
    soapBar.position.set(0, L.soapY + 0.012 * S, basketZBack + soapD * 0.5);
    soapBar.rotation.y = 0.06;
    animGroup.add(soapBar);
    soapGeo.dispose();

    // F. Hanging Bath Loofah Pouf on Outer Left Hook (Embedded Cord + Soft Pouf)
    const loofX = hookXs[0];
    const loofZ = basketZFront - 0.012 * S + 0.018 * S;
    const cordGeo = makeTaperedTube([
      [loofX, L.firstBasketY - 0.052 * S, loofZ],
      [loofX, L.firstBasketY - 0.088 * S, loofZ + 0.004 * S]
    ], 0.0024 * S, 6, 6, { capEnds: true });
    const loofCord = makeMesh('caddy_loofah_cord', cordGeo, matBottleB);
    animGroup.add(loofCord);
    cordGeo.dispose();

    const loofahGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 12, hSeg: 9, amp: 0.14, freq: 4.5, scaleX: 1.0, scaleY: 1.05, scaleZ: 0.92, seed: 19
    });
    const loofah = markNamedPart(makeMesh('caddy_loofah_pouf', loofahGeo, matLoofah));
    loofah.position.set(loofX, L.firstBasketY - 0.118 * S, loofZ + 0.004 * S);
    animGroup.add(loofah);
    loofahGeo.dispose();

    // G. Hanging Safety Razor on Outer Right Hook
    const razX = hookXs[3];
    const razZ = basketZFront - 0.012 * S + 0.018 * S;
    const razHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    const razHead = markNamedPart(makeMesh('caddy_razor_head', razHeadGeo, matWire));
    razHead.position.set(razX, L.firstBasketY - 0.048 * S, razZ);
    animGroup.add(razHead);
    razHeadGeo.dispose();

    const razHandle = makeStrutBetween(
      'caddy_razor_handle',
      [razX, L.firstBasketY - 0.052 * S, razZ],
      [razX, L.firstBasketY - 0.142 * S, razZ + 0.006 * S],
      [0.0042 * S, 0.0052 * S], matGrip, { parent: animGroup, embed: 0.004 * S, radialSeg: 8 }
    );
    void razHandle;
  }

  // Sockets & Colliders
  const topMidZ = basketZBack + L.caddyD * 0.5;
  addSocket('shelf_slot_1', animGroup, [0, L.topBasketY + L.rRibWire, topMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_2', animGroup, [0, L.firstBasketY + L.rRibWire, topMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, suctionY, L.backZ - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_wire_shower_caddy',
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