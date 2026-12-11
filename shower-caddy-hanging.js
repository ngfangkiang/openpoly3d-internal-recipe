// Asset: shower_caddy_hanging | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'shower_caddy_hanging',
  name: 'Hanging Shower Caddy',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_storage', 'bathroom_organizer', 'customizable_colorway'],
  sceneTags: ['bathroom', 'shower', 'caddy', 'hanging', 'organizer', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Upper basket floor for shampoo, conditioner, or bath bottles',
    slot_2: 'Lower soap tray surface for bar soap or small toiletries',
    wall_mount: 'Rear shower-pipe hook and suction stabilizer anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_black', 'warm_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caddyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasBathItems: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Spa Caddy',
      values: { colorway: 'brushed_steel', accentColor: '', caddyWidth: 0.32, tierCount: 2, hasBathItems: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matte Black Rack',
      values: { colorway: 'matte_black', accentColor: '', caddyWidth: 0.26, tierCount: 2, hasBathItems: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Tier Brass Caddy',
      values: { colorway: 'warm_brass', accentColor: '', caddyWidth: 0.42, tierCount: 3, hasBathItems: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Spa Night Glow Caddy',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', caddyWidth: 0.34, tierCount: 3, hasBathItems: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty 3-Tier Brass Frame',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', caddyWidth: 0.38, tierCount: 3, hasBathItems: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_towel_bar',
    'ceramic_soap_dispenser',
    'modern_shower_head_set',
    'wooden_bath_mat_slatted'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_black', 'warm_brass'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caddyWidth = clamp(options.caddyWidth, 0.26, 0.42, 0.32);
  const tierCount = clampInt(options.tierCount, 2, 3, 2);
  const hasBathItems = options.hasBathItems !== undefined ? Boolean(options.hasBathItems) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, caddyWidth, tierCount, hasBathItems, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C4CDD6', metalRough: 0.26, metalness: 0.56,
      rubber: '#363C45', bottleA: '#4E9A8A', bottleB: '#E6A67C',
      soap: '#FFF4E0', loofah: '#7CC6B8', glow: '#00E5FF'
    },
    matte_black: {
      metal: '#2C313A', metalRough: 0.38, metalness: 0.48,
      rubber: '#1E2228', bottleA: '#D9A76A', bottleB: '#5B87A8',
      soap: '#F5EAD6', loofah: '#E07A7A', glow: '#00E5FF'
    },
    warm_brass: {
      metal: '#D4A24C', metalRough: 0.24, metalness: 0.58,
      rubber: '#4A3F35', bottleA: '#3B7A6C', bottleB: '#F2E4CE',
      soap: '#FFF8EB', loofah: '#E6B97A', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.glow);

  const W = caddyWidth * S;
  const D = 0.128 * S;
  const backZ = -D * 0.5;
  const frontZ = D * 0.5;
  const tierStep = 0.215 * S;
  const soapY = 0.115 * S;
  const firstBasketY = soapY + 0.175 * S;
  const topBasketY = firstBasketY + (tierCount - 2) * tierStep;
  const neckY = topBasketY + 0.165 * S;
  const hookTopY = neckY + 0.135 * S;
  const rRod = 0.0062 * S;
  const rWire = 0.0038 * S;
  const spineHalfX = W * 0.33;

  const L = strictLayout({
    S, W, D, backZ, frontZ, tierCount, tierStep,
    soapY, firstBasketY, topBasketY, neckY, hookTopY,
    rRod, rWire, spineHalfX
  });

  const matMetal = makeMat('mat_caddy_metal', 'metal_hardware', {
    color: pal.metal, roughness: pal.metalRough, metalness: pal.metalness,
    hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_caddy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSilicone = makeMat('mat_caddy_silicone', 'glass_clear', {
    color: '#DCE8F0', roughness: 0.28, metalness: 0.05,
    transparent: true, opacity: 0.68, depthWrite: false
  });
  const matBottleA = makeMat('mat_bath_bottle_a', 'primary_surface', {
    color: pal.bottleA, roughness: 0.36, metalness: 0.04
  });
  const matBottleB = makeMat('mat_bath_bottle_b', 'primary_surface', {
    color: pal.bottleB, roughness: 0.40, metalness: 0.04
  });
  const matSoap = makeMat('mat_bath_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.50, metalness: 0.02
  });
  const matLoofah = makeMat('mat_bath_loofah', 'cloth_accent', {
    color: pal.loofah, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matLed = makeMat('mat_caddy_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_caddy_metal) {
      matByName.mat_caddy_metal.color.set(p.metal);
      setBasePbr(matByName.mat_caddy_metal, { roughness: p.metalRough, metalness: p.metalness, hdrMetalness: 0.90 });
    }
    if (matByName.mat_caddy_rubber) matByName.mat_caddy_rubber.color.set(p.rubber);
    if (matByName.mat_bath_bottle_a) matByName.mat_bath_bottle_a.color.set(p.bottleA);
    if (matByName.mat_bath_bottle_b) matByName.mat_bath_bottle_b.color.set(p.bottleB);
    if (matByName.mat_bath_soap) matByName.mat_bath_soap.color.set(p.soap);
    if (matByName.mat_bath_loofah) matByName.mat_bath_loofah.color.set(p.loofah);
    if (matByName.mat_caddy_led) {
      matByName.mat_caddy_led.color.set(gHex);
      setDayEmissive(matByName.mat_caddy_led, gHex, 0.12);
      setNightEmissive(matByName.mat_caddy_led, gHex, 1.35);
    }
  });

  // 1. Primary Structural Frame: Twin Vertical Spines + Over-Showerhead Hook
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xSpine = sgn * L.spineHalfX;
    const spinePts = [
      [xSpine, 0.048 * S, L.backZ],
      [xSpine, L.topBasketY + 0.065 * S, L.backZ],
      [sgn * L.spineHalfX * 0.56, L.neckY, L.backZ + 0.004 * S],
      [sgn * 0.024 * S, L.hookTopY - 0.036 * S, L.backZ + 0.008 * S]
    ];
    const spineGeo = makeTaperedTube(spinePts, L.rRod, 18, 10, { capEnds: true });
    const spineMesh = markNamedPart(makeMesh(`caddy_spine_${tag}`, spineGeo, matMetal));
    animGroup.add(spineMesh);
    spineGeo.dispose();
  }

  // Arched over-pipe hook + ribbed rubber non-slip sleeve
  const hookPts = [
    [-0.024 * S, L.hookTopY - 0.036 * S, L.backZ + 0.008 * S],
    [-0.026 * S, L.hookTopY - 0.006 * S, L.backZ + 0.010 * S],
    [0, L.hookTopY + 0.012 * S, L.backZ + 0.012 * S],
    [0.026 * S, L.hookTopY - 0.006 * S, L.backZ + 0.010 * S],
    [0.024 * S, L.hookTopY - 0.036 * S, L.backZ + 0.008 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, L.rRod * 1.08, 16, 10, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('caddy_top_hook', hookGeo, matMetal));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const gripGeo = makeTaperedTube(hookPts.slice(1, 4), L.rRod * 1.75, 12, 10, { capEnds: true });
  const gripMesh = markNamedPart(makeMesh('caddy_hook_grip', gripGeo, matRubber));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Top collar clamp + bottom hook rail + rear stabilizer bar
  const neckClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.4));
  const neckClamp = markNamedPart(makeMesh('caddy_neck_clamp', neckClampGeo, matRubber));
  neckClamp.position.set(0, L.hookTopY - 0.042 * S, L.backZ + 0.008 * S);
  animGroup.add(neckClamp);
  neckClampGeo.dispose();

  makeStrutBetween('caddy_bottom_bar', [-L.W * 0.44, 0.052 * S, L.backZ], [L.W * 0.44, 0.052 * S, L.backZ], L.rRod * 0.92, matMetal, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('caddy_neck_brace', [-L.spineHalfX * 0.62, L.neckY - 0.008 * S, L.backZ], [L.spineHalfX * 0.62, L.neckY - 0.008 * S, L.backZ], L.rRod * 0.85, matMetal, { parent: animGroup, embed: 0.008 * S });

  // Rear Suction Cups (Back 3/4 detail)
  const cupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.006 * S], [0.011 * S, 0.016 * S],
    [0.009 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cup = markNamedPart(makeMesh(`caddy_suction_cup_${tag}`, cupGeo, matSilicone));
    cup.rotation.x = Math.PI * 0.5;
    cup.position.set(sgn * L.spineHalfX, L.soapY + 0.095 * S, L.backZ - 0.020 * S);
    animGroup.add(cup);

    const cupBoss = makeMesh(`caddy_suction_boss_${tag}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5), matRubber);
    cupBoss.position.set(sgn * L.spineHalfX, L.soapY + 0.095 * S, L.backZ - 0.003 * S);
    animGroup.add(cupBoss);
  }
  cupGeo.dispose();

  // Helper closure for building a wire-framed basket tier
  const buildBasketTier = (namePrefix, baseY, basketW, basketD, guardH, slatCount) => {
    const halfW = basketW * 0.5;
    const zBack = L.backZ;
    const zFront = L.backZ + basketD;
    const rCorner = 0.018 * S;

    const makeLoopPts = (yVal) => [
      [-halfW + rCorner, yVal, zBack],
      [-halfW, yVal, zBack + rCorner],
      [-halfW, yVal, zFront - rCorner],
      [-halfW + rCorner, yVal, zFront],
      [halfW - rCorner, yVal, zFront],
      [halfW, yVal, zFront - rCorner],
      [halfW, yVal, zBack + rCorner],
      [halfW - rCorner, yVal, zBack]
    ];

    const rimBotGeo = makeTaperedTube(makeLoopPts(baseY), L.rWire * 1.15, 28, 8, { closed: true });
    const rimBot = markNamedPart(makeMesh(`${namePrefix}_rim_bot`, rimBotGeo, matMetal));
    animGroup.add(rimBot);
    rimBotGeo.dispose();

    const rimTopGeo = makeTaperedTube(makeLoopPts(baseY + guardH), L.rWire * 1.25, 28, 8, { closed: true });
    const rimTop = markNamedPart(makeMesh(`${namePrefix}_rim_top`, rimTopGeo, matMetal));
    animGroup.add(rimTop);
    rimTopGeo.dispose();

    // Vertical corner & front guard struts
    const postPositions = [
      [-halfW, zBack + rCorner], [halfW, zBack + rCorner],
      [-halfW, zFront - rCorner], [halfW, zFront - rCorner],
      [-halfW * 0.42, zFront], [0, zFront], [halfW * 0.42, zFront]
    ];
    for (let i = 0; i < postPositions.length; i++) {
      const [px, pz] = postPositions[i];
      makeStrutBetween(
        `${namePrefix}_post_${i + 1}`,
        [px, baseY, pz], [px, baseY + guardH, pz],
        L.rWire * 0.88, matMetal, { parent: animGroup, embed: 0.004 * S }
      );
    }

    // Drainage bottom slats
    const slatGeo = makeRoundedBox(basketW - 0.016 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.4);
    for (let s = 0; s < slatCount; s++) {
      const frac = (s + 0.5) / slatCount;
      const sz = zBack + 0.012 * S + frac * (basketD - 0.024 * S);
      const slat = makeMesh(`${namePrefix}_slat_${s + 1}`, slatGeo, matMetal);
      slat.position.set(0, baseY - 0.001 * S, sz);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    // Rear cross-brace welding basket into vertical spines
    makeStrutBetween(
      `${namePrefix}_rear_brace`,
      [-halfW + 0.008 * S, baseY + guardH * 0.5, zBack],
      [halfW - 0.008 * S, baseY + guardH * 0.5, zBack],
      L.rRod * 0.78, matMetal, { parent: animGroup, embed: 0.006 * S }
    );

    return { baseY, zBack, zFront, halfW };
  };

  // 2. Main Bottle Baskets (1 or 2 upper tiers depending on tierCount)
  const basketInfos = [];
  const mainTierCount = L.tierCount - 1;
  for (let t = 0; t < mainTierCount; t++) {
    const ty = L.firstBasketY + t * L.tierStep;
    const info = buildBasketTier(`caddy_basket_${t + 1}`, ty, L.W, L.D, 0.068 * S, 5);
    basketInfos.push(info);
  }

  // Front Branded Spa Nameplate on Top Basket + Canvas Decal
  const topInfo = basketInfos[basketInfos.length - 1];
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const plateMesh = markNamedPart(makeMesh('caddy_front_plaque', plateGeo, matMetal));
  plateMesh.position.set(0, topInfo.baseY + 0.036 * S, topInfo.zFront + 0.005 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_caddy_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPA · 01', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 84, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('caddy_plaque_label', plateMesh, matPlaqueDecal, [0.078 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Subtle Waterproof Ambient LED Strip tucked under Top Basket
  const ledGeo = makeRoundedBox(L.W * 0.62, 0.007 * S, 0.009 * S, 0.003 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('caddy_led_strip', ledGeo, matLed, false));
  ledMesh.position.set(0, topInfo.baseY - 0.006 * S, L.backZ + 0.014 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 3. Lower Soap Dish Tray
  const soapInfo = buildBasketTier('caddy_soap_tray', L.soapY, L.W * 0.86, L.D * 0.86, 0.028 * S, 4);

  // 4. Bottom J-Hooks (4 hooks) + Right-Side Razor Cradle
  const hookXs = [-L.W * 0.34, -L.W * 0.12, L.W * 0.12, L.W * 0.34];
  for (let h = 0; h < hookXs.length; h++) {
    const hx = hookXs[h];
    const jPts = [
      [hx, 0.056 * S, L.backZ],
      [hx, 0.024 * S, L.backZ + 0.006 * S],
      [hx, 0.008 * S, L.backZ + 0.020 * S],
      [hx, 0.022 * S, L.backZ + 0.032 * S]
    ];
    const jGeo = makeTaperedTube(jPts, L.rWire * 0.95, 12, 8, { capEnds: true });
    const jHook = markNamedPart(makeMesh(`caddy_hook_${h + 1}`, jGeo, matMetal));
    animGroup.add(jHook);
    jGeo.dispose();

    const tipBall = makeMesh(`caddy_hook_tip_${h + 1}`, new THREE.SphereGeometry(L.rWire * 1.45, 8, 6), matRubber);
    tipBall.position.set(hx, 0.023 * S, L.backZ + 0.033 * S);
    animGroup.add(tipBall);
  }

  // Side Razor Cradle on +X of Soap Tray
  for (const dz of [-0.010 * S, 0.010 * S]) {
    const prongPts = [
      [soapInfo.halfW, L.soapY + 0.016 * S, L.backZ + L.D * 0.45 + dz],
      [soapInfo.halfW + 0.028 * S, L.soapY + 0.016 * S, L.backZ + L.D * 0.45 + dz],
      [soapInfo.halfW + 0.034 * S, L.soapY + 0.026 * S, L.backZ + L.D * 0.45 + dz]
    ];
    const pGeo = makeTaperedTube(prongPts, L.rWire * 0.85, 8, 8, { capEnds: true });
    const pMesh = makeMesh(`caddy_razor_prong_${dz > 0 ? 'f' : 'b'}`, pGeo, matMetal);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // 5. Optional Stocked Bath Items (Shampoo, Conditioner, Scrub Jar, Bar Soap, Loofah, Razor)
  if (hasBathItems) {
    const floorOffset = 0.0025 * S;
    const zBottleCenter = L.backZ + L.D * 0.50;

    // Shampoo Pump Bottle (Left of Top Basket)
    const rShampoo = 0.030 * S;
    const shampooH = 0.145 * S;
    const shampooGeo = makeLatheProfile([
      [0, 0], [rShampoo * 0.92, 0], [rShampoo, 0.012 * S],
      [rShampoo, shampooH * 0.78], [rShampoo * 0.44, shampooH * 0.94],
      [rShampoo * 0.38, shampooH], [0, shampooH]
    ], 16);
    const shampooX = -L.W * 0.25;
    const shampooY = topInfo.baseY + floorOffset;
    const shampooMesh = markNamedPart(makeMesh('bath_shampoo_bottle', shampooGeo, matBottleA));
    shampooMesh.position.set(shampooX, shampooY, zBottleCenter);
    animGroup.add(shampooMesh);
    shampooGeo.dispose();

    const pumpCollar = makeMesh('bath_shampoo_collar', makeLatheProfile([
      [0, 0], [rShampoo * 0.42, 0], [rShampoo * 0.42, 0.018 * S],
      [rShampoo * 0.18, 0.018 * S], [rShampoo * 0.18, 0.034 * S], [0, 0.034 * S]
    ], 12), matRubber);
    pumpCollar.position.set(shampooX, shampooY + shampooH - 0.002 * S, zBottleCenter);
    animGroup.add(pumpCollar);

    const spoutPts = [
      [shampooX, shampooY + shampooH + 0.030 * S, zBottleCenter],
      [shampooX, shampooY + shampooH + 0.032 * S, zBottleCenter + 0.028 * S],
      [shampooX, shampooY + shampooH + 0.025 * S, zBottleCenter + 0.036 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, 0.0045 * S, 8, 8, { capEnds: true });
    animGroup.add(makeMesh('bath_shampoo_spout', spoutGeo, matRubber));
    spoutGeo.dispose();

    const matBottleDecal = makeCanvasDecal('mat_shampoo_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF8EE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2E4C46';
      ctx2d.fillRect(0, 0, w, 20);
      ctx2d.fillStyle = '#2B3538';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SHAMPOO', w * 0.5, h * 0.52, w - 20);
      ctx2d.font = '18px sans-serif';
      ctx2d.fillStyle = '#5E7478';
      ctx2d.fillText('BOTANICAL', w * 0.5, h * 0.78, w - 20);
    }, { width: 192, height: 128, roughness: 0.55, metalness: 0.02 });
    mountSurfaceDecal('bath_shampoo_decal', shampooMesh, matBottleDecal, [0.042 * S, 0.048 * S], {
      face: '+z', offsetUV: [0, -0.006 * S], surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Conditioner Squeeze Bottle (Right of Top Basket)
    const rCond = 0.026 * S;
    const condH = 0.132 * S;
    const condGeo = makeLatheProfile([
      [0, 0], [rCond * 0.76, 0], [rCond * 0.78, 0.022 * S],
      [rCond * 1.05, condH * 0.88], [rCond * 0.92, condH], [0, condH]
    ], 14);
    const condX = L.W * 0.23;
    const condMesh = markNamedPart(makeMesh('bath_conditioner_bottle', condGeo, matBottleB));
    condMesh.position.set(condX, shampooY, zBottleCenter - 0.004 * S);
    condMesh.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(condMesh);
    condGeo.dispose();

    const condCap = makeMesh('bath_conditioner_cap', makeLatheProfile([
      [0, 0], [rCond * 0.82, 0], [rCond * 0.80, 0.022 * S], [0, 0.022 * S]
    ], 12), matRubber);
    condCap.position.set(condX, shampooY, zBottleCenter - 0.004 * S);
    animGroup.add(condCap);

    // Extra Mid-Tier Scrub Jar & Rolled Cloth when tierCount === 3
    if (basketInfos.length >= 2) {
      const midInfo = basketInfos[0];
      const midY = midInfo.baseY + floorOffset;
      const rJar = 0.032 * S;
      const jarH = 0.056 * S;
      const jarGeo = makeLatheProfile([
        [0, 0], [rJar * 0.92, 0], [rJar, 0.010 * S],
        [rJar, jarH * 0.82], [rJar * 0.94, jarH], [0, jarH]
      ], 14);
      const jarMesh = markNamedPart(makeMesh('bath_scrub_jar', jarGeo, matBottleB));
      jarMesh.position.set(-L.W * 0.22, midY, zBottleCenter);
      animGroup.add(jarMesh);
      jarGeo.dispose();

      const jarLid = makeMesh('bath_scrub_lid', makeLatheProfile([
        [0, 0], [rJar * 1.02, 0], [rJar * 1.02, 0.014 * S], [rJar * 0.94, 0.018 * S], [0, 0.018 * S]
      ], 14), matRubber);
      jarLid.position.set(-L.W * 0.22, midY + jarH - 0.003 * S, zBottleCenter);
      animGroup.add(jarLid);

      const clothGeo = makeRoundedBox(0.095 * S, 0.048 * S, 0.064 * S, 0.018 * S, 2, 2.2);
      const clothMesh = markNamedPart(makeMesh('bath_washcloth_roll', clothGeo, matLoofah));
      clothMesh.position.set(L.W * 0.18, midY + 0.024 * S, zBottleCenter);
      clothMesh.rotation.y = 0.08;
      animGroup.add(clothMesh);
      clothGeo.dispose();
    }

    // Artisan Bar Soap on Lower Soap Dish
    const soapBarGeo = makeRoundedBox(0.086 * S, 0.028 * S, 0.056 * S, 0.012 * S, 2, 2.2);
    const soapBar = markNamedPart(makeMesh('bath_bar_soap', soapBarGeo, matSoap));
    soapBar.position.set(-L.W * 0.06, L.soapY + floorOffset + 0.014 * S, L.backZ + L.D * 0.43);
    soapBar.rotation.y = -0.07;
    animGroup.add(soapBar);
    soapBarGeo.dispose();

    // Hanging Loofah Sponge on Hook 1 (Embedded cord loop, zero floating)
    const hx1 = hookXs[0];
    const cordPts = [
      [hx1, 0.016 * S, L.backZ + 0.024 * S],
      [hx1, -0.008 * S, L.backZ + 0.026 * S],
      [hx1, -0.032 * S, L.backZ + 0.028 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0026 * S, 8, 6, { capEnds: true });
    animGroup.add(makeMesh('bath_loofah_cord', cordGeo, matSoap));
    cordGeo.dispose();

    const loofahGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 12, hSeg: 10, amp: 0.16, freq: 5.5, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.0, seed: 19
    });
    const loofahMesh = markNamedPart(makeMesh('bath_loofah_sponge', loofahGeo, matLoofah));
    loofahMesh.position.set(hx1, -0.048 * S, L.backZ + 0.030 * S);
    animGroup.add(loofahMesh);
    loofahGeo.dispose();

    // Safety Razor seated in Right-Side Cradle
    const razorX = soapInfo.halfW + 0.016 * S;
    const razorZ = L.backZ + L.D * 0.45;
    const razorHandleGeo = makeLatheProfile([
      [0, 0], [0.0055 * S, 0], [0.0065 * S, 0.018 * S],
      [0.0048 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);
    const razorHandle = markNamedPart(makeMesh('bath_razor_handle', razorHandleGeo, matMetal));
    razorHandle.position.set(razorX, L.soapY - 0.068 * S, razorZ);
    animGroup.add(razorHandle);
    razorHandleGeo.dispose();

    const razorHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, 0.042 * S, 0.003 * S, 1, 2.4));
    const razorHead = makeMesh('bath_razor_head', razorHeadGeo, matRubber);
    razorHead.position.set(razorX, L.soapY + 0.022 * S, razorZ);
    animGroup.add(razorHead);
    razorHeadGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [0, topInfo.baseY + 0.004 * S, L.backZ + L.D * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.soapY + 0.004 * S, L.backZ + L.D * 0.43], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.hookTopY - 0.010 * S, L.backZ], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_shower_caddy_main',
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