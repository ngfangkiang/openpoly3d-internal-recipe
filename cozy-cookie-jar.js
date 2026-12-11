// Asset: cozy_cookie_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted apothecary glass jar with stacked chocolate-chip cookies, ceramic lid, bail clasp & ribbon.

export const meta = {
  id: 'cozy_cookie_jar',
  name: 'Cozy Cookie Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['cookie_jar', 'cookies', 'food', 'bakery', 'kitchen', 'glass', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the cookie jar for hand grab or countertop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bakery_cream',
      options: ['bakery_cream', 'gingham_berry', 'matcha_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cookieCount: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 3,
      max: 9,
      step: 1
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasBailClaspAndRibbon: {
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
      label: 'Classic Bakery Jar',
      values: { colorway: 'bakery_cream', accentColor: '', cookieCount: 6, jarHeight: 0.34, hasBailClaspAndRibbon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Countertop Jar',
      values: { colorway: 'gingham_berry', accentColor: '', cookieCount: 3, jarHeight: 0.26, hasBailClaspAndRibbon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Family Cookie Jar',
      values: { colorway: 'bakery_cream', accentColor: '', cookieCount: 9, jarHeight: 0.44, hasBailClaspAndRibbon: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Snack Glow',
      values: { colorway: 'matcha_mint', accentColor: '#FF9E2C', cookieCount: 7, jarHeight: 0.36, hasBailClaspAndRibbon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Berry Apothecary',
      values: { colorway: 'gingham_berry', accentColor: '#C93B4B', cookieCount: 5, jarHeight: 0.30, hasBailClaspAndRibbon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'milk_carafe_bottle',
    'glazed_donut_plate',
    'artisan_tea_mug',
    'strawberry_shortcake_slice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bakery_cream', 'gingham_berry', 'matcha_mint'], 'bakery_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cookieCount = clampInt(options.cookieCount, 3, 9, 6);
  const jarHeight = clamp(options.jarHeight, 0.26, 0.44, 0.34);
  const hasBailClaspAndRibbon = options.hasBailClaspAndRibbon !== undefined ? Boolean(options.hasBailClaspAndRibbon) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cookieCount, jarHeight, hasBailClaspAndRibbon, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    bakery_cream: {
      lid: '#F3E5D0',
      hardware: '#D4A24C',
      ribbon: '#C93B4B',
      dough: '#C88B4B',
      chip: '#3B2316',
      wood: '#9C6B3F',
      glow: '#FF9E2C'
    },
    gingham_berry: {
      lid: '#E87A8A',
      hardware: '#B8C4D0',
      ribbon: '#FFF3E0',
      dough: '#D69E58',
      chip: '#6B2034',
      wood: '#8A5A36',
      glow: '#FF6B9D'
    },
    matcha_mint: {
      lid: '#6CA87C',
      hardware: '#D4A24C',
      ribbon: '#E0A43B',
      dough: '#91AA5C',
      chip: '#FBF0D9',
      wood: '#7E5430',
      glow: '#FFD56B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bakery_cream;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    coasterH: 0.018 * S,
    bodyH: jarHeight * S,
    neckH: 0.040 * S,
    gasketH: 0.014 * S,
    lidH: 0.050 * S,
    knobH: 0.042 * S,
    rBase: 0.106 * S,
    rBelly: 0.146 * S,
    rNeck: 0.102 * S,
    rLip: 0.116 * S,
    rCookie: 0.062 * S,
    cookieThick: 0.024 * S,
    rChip: 0.0095 * S,
    cookieCount,
    hasBailClaspAndRibbon
  });

  const jarBottomY = L.coasterH - 0.004 * S;
  const neckBaseY = jarBottomY + L.bodyH;
  const neckTopY = neckBaseY + L.neckH;
  const lidBaseY = neckTopY + L.gasketH * 0.55;
  const lidTopY = lidBaseY + L.lidH;

  const evalOuterR = (yWorld) => {
    const u = Math.max(0, Math.min(1, (yWorld - jarBottomY) / L.bodyH));
    if (u < 0.14) {
      const t = u / 0.14;
      const smooth = t * t * (3 - 2 * t);
      return L.rBase + (L.rBelly * 0.94 - L.rBase) * smooth;
    }
    if (u <= 0.78) {
      const t = (u - 0.14) / 0.64;
      return L.rBelly * (0.94 + 0.06 * Math.sin(t * Math.PI));
    }
    const t = (u - 0.78) / 0.22;
    const smooth = t * t * (3 - 2 * t);
    return L.rBelly * 0.94 + (L.rNeck - L.rBelly * 0.94) * smooth;
  };

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#E6F7FF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLid = makeMat('mat_jar_lid', 'primary_surface', {
    color: pal.lid,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.20
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: '#EDE3D5',
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_jar_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
    color: ribbonHex,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matDough = makeMat('mat_cookie_dough', 'organic_skin', {
    color: pal.dough,
    roughness: 0.80,
    metalness: 0.0,
    aoMode: 'warm',
    microKind: 'cork'
  });
  const matChip = makeMat('mat_cookie_chip', 'secondary_trim', {
    color: pal.chip,
    roughness: 0.20,
    metalness: 0.06
  });
  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlowStar = makeMat('mat_jar_glow_star', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bakery_cream;
    const rColor = rHex(applied.accentColor, p.ribbon);
    const gColor = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jar_lid) matByName.mat_jar_lid.color.set(p.lid);
    if (matByName.mat_jar_hardware) matByName.mat_jar_hardware.color.set(p.hardware);
    if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(rColor);
    if (matByName.mat_cookie_dough) matByName.mat_cookie_dough.color.set(p.dough);
    if (matByName.mat_cookie_chip) matByName.mat_cookie_chip.color.set(p.chip);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_glow_star) {
      matByName.mat_jar_glow_star.color.set(gColor);
      setDayEmissive(matByName.mat_jar_glow_star, gColor, 0.16);
      setNightEmissive(matByName.mat_jar_glow_star, gColor, 1.35);
    }
  });

  // Primary 1: Turned Wooden Base Coaster
  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 1.02, 0],
    [L.rBase * 1.09, L.coasterH * 0.48],
    [L.rBase * 1.04, L.coasterH],
    [L.rBase * 0.92, L.coasterH],
    [L.rBase * 0.88, L.coasterH * 0.72],
    [0, L.coasterH * 0.72]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('jar_wood_coaster', coasterGeo, matWood)));
  coasterGeo.dispose();

  // Primary 2: Plump Apothecary Glass Jar Body
  const glassPts = [[0, jarBottomY], [L.rBase * 0.86, jarBottomY]];
  for (let i = 0; i <= 10; i++) {
    const y = jarBottomY + (i / 10) * L.bodyH;
    glassPts.push([evalOuterR(y), y]);
  }
  glassPts.push(
    [L.rNeck, neckBaseY + L.neckH * 0.65],
    [L.rLip, neckBaseY + L.neckH * 0.82],
    [L.rLip, neckTopY],
    [L.rNeck * 0.88, neckTopY],
    [L.rNeck * 0.88, neckBaseY]
  );
  const glassGeo = makeLatheProfile(glassPts, 20);
  animGroup.add(markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false)));
  glassGeo.dispose();

  // Primary 3: Chunky Silicone Seal Gasket
  const gasketGeo = makeLatheProfile([
    [0, neckBaseY + L.neckH * 0.45],
    [L.rNeck * 0.86, neckBaseY + L.neckH * 0.45],
    [L.rNeck * 0.86, neckTopY - 0.002 * S],
    [L.rLip * 1.02, neckTopY + L.gasketH * 0.25],
    [L.rLip * 1.02, neckTopY + L.gasketH * 0.85],
    [L.rNeck * 0.90, neckTopY + L.gasketH],
    [0, neckTopY + L.gasketH]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('jar_silicone_gasket', gasketGeo, matGasket)));
  gasketGeo.dispose();

  // Primary 4: Domed Glazed Ceramic Lid
  const lidGeo = makeLatheProfile([
    [0, lidBaseY],
    [L.rLip * 1.03, lidBaseY],
    [L.rLip * 1.07, lidBaseY + L.lidH * 0.30],
    [L.rLip * 1.01, lidBaseY + L.lidH * 0.65],
    [L.rNeck * 0.72, lidBaseY + L.lidH * 0.92],
    [L.rNeck * 0.38, lidTopY],
    [0, lidTopY]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('jar_ceramic_lid', lidGeo, matLid)));
  lidGeo.dispose();

  // Primary 5: Chunky Finial Knob & Glowing Top Star Medallion
  const knobGeo = makeLatheProfile([
    [0, lidTopY - 0.008 * S],
    [0.020 * S, lidTopY - 0.008 * S],
    [0.017 * S, lidTopY + L.knobH * 0.28],
    [0.036 * S, lidTopY + L.knobH * 0.62],
    [0.034 * S, lidTopY + L.knobH * 0.86],
    [0.022 * S, lidTopY + L.knobH],
    [0, lidTopY + L.knobH]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('jar_lid_knob', knobGeo, matLid)));
  knobGeo.dispose();

  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
    const rad = i % 2 === 0 ? 0.017 * S : 0.0085 * S;
    starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.008 * S, 0.002 * S, {
    axis: 'y',
    bevelSegments: 1
  }));
  const starMedallion = markNamedPart(makeMesh('jar_lid_star_medallion', starGeo, matGlowStar, false));
  starMedallion.position.set(0, lidTopY + L.knobH + 0.001 * S, 0);
  animGroup.add(starMedallion);
  starGeo.dispose();

  // Secondary 1: Front Ceramic Plaque + "COOKIES" Decal
  const plaqueY = jarBottomY + L.bodyH * 0.50;
  const plaqueZ = evalOuterR(plaqueY) + 0.006 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.068 * S, 0.014 * S, 0.008 * S, 2, 2.4));
  const frontPlaque = markNamedPart(makeMesh('jar_front_plaque', plaqueGeo, matLid));
  frontPlaque.position.set(0, plaqueY, plaqueZ);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C98A4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COOKIES', w * 0.5, h * 0.48, w - 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.78, w - 56);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.02 });
  mountSurfaceDecal('jar_label_decal', frontPlaque, matLabelDecal, [0.112 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Secondary 2: Back-3/4 Ceramic Maker's Stamp Medallion
  const backStampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.030 * S, 0.006 * S],
    [0.024 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 14));
  const backStamp = makeMesh('jar_back_stamp', backStampGeo, matLid);
  backStamp.rotation.x = -Math.PI * 0.5;
  backStamp.position.set(0, plaqueY, -(evalOuterR(plaqueY) + 0.002 * S));
  animGroup.add(backStamp);
  backStampGeo.dispose();

  // Secondary 3: Stacked Opaque Chocolate-Chip Cookies Inside Jar
  const interiorFloorY = jarBottomY + 0.016 * S;
  const interiorCeilY = neckBaseY - 0.026 * S;
  const availableStackH = Math.max(0.06 * S, interiorCeilY - interiorFloorY - L.cookieThick);
  const stepY = Math.min(L.cookieThick * 0.96, availableStackH / Math.max(1, L.cookieCount - 1));
  const chipGeo = new THREE.SphereGeometry(L.rChip, 6, 5);

  for (let i = 0; i < L.cookieCount; i++) {
    const cy = interiorFloorY + L.cookieThick * 0.55 + i * stepY;
    const maxSafeR = Math.max(0.008 * S, evalOuterR(cy) - 0.016 * S - L.rCookie);
    const spiralAng = i * 2.39996 + 0.4;
    const radialDist = i === 0 ? maxSafeR * 0.35 : maxSafeR * (0.55 + 0.35 * ((i % 3) / 2));
    const cx = Math.cos(spiralAng) * radialDist;
    const cz = Math.sin(spiralAng) * radialDist;
    const tiltX = (rand() - 0.5) * 0.18;
    const tiltZ = (rand() - 0.5) * 0.18;

    const cookieGeo = makeSmoothBlob(L.rCookie, {
      wSeg: 10,
      hSeg: 7,
      amp: 0.07,
      freq: 3.4,
      scaleX: 1.0,
      scaleY: L.cookieThick / (L.rCookie * 1.9),
      scaleZ: 0.98,
      seed: 13 + i * 7
    });
    const cookieMesh = makeMesh(`jar_cookie_${i + 1}`, cookieGeo, matDough);
    cookieMesh.position.set(cx, cy, cz);
    cookieMesh.rotation.set(tiltX, spiralAng, tiltZ);
    animGroup.add(cookieMesh);
    cookieGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const ca = spiralAng + c * 2.094 + 0.35;
      const cr = L.rCookie * (c === 0 ? 0.34 : 0.62);
      const chip = makeMesh(`jar_cookie_${i + 1}_chip_${c + 1}`, chipGeo, matChip);
      chip.position.set(
        cx + Math.cos(ca) * cr,
        cy + L.cookieThick * 0.42,
        cz + Math.sin(ca) * cr
      );
      chip.scale.set(1.0, 0.65, 1.0);
      animGroup.add(chip);
    }
  }
  chipGeo.dispose();

  // Tertiary 1: Bottom Cookie Crumb Clusters
  const crumbGeo = makeFaceted(new THREE.DodecahedronGeometry(0.012 * S, 0));
  for (const [ci, crx, crz, cs] of [
    [1, 0.048, 0.056, 1.0],
    [2, -0.056, 0.042, 0.85],
    [3, 0.022, -0.062, 0.78]
  ]) {
    const crumb = makeMesh(`jar_crumb_cluster_${ci}`, crumbGeo, matDough);
    crumb.position.set(crx * S, interiorFloorY + 0.006 * S, crz * S);
    crumb.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
    crumb.scale.set(cs, cs * 0.65, cs);
    animGroup.add(crumb);
  }
  crumbGeo.dispose();

  // Tertiary 2: Optional Bail-Wire Clasp, Rear Hinge, Neck Ribbon & Hanging Bakery Tag
  if (L.hasBailClaspAndRibbon) {
    const collarY = neckBaseY + L.neckH * 0.36;
    const collarR = L.rNeck + 0.008 * S;
    const wireCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rNeck - 0.002 * S, collarY - 0.006 * S],
      [collarR, collarY - 0.005 * S],
      [collarR, collarY + 0.005 * S],
      [L.rNeck - 0.002 * S, collarY + 0.006 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_neck_wire_collar', wireCollarGeo, matHardware)));
    wireCollarGeo.dispose();

    // Rear hinge knuckle on -Z bridging collar to ceramic lid
    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    const rearHinge = markNamedPart(makeMesh('jar_rear_hinge_knuckle', hingeGeo, matHardware));
    rearHinge.position.set(0, neckTopY + 0.004 * S, -(collarR + 0.006 * S));
    animGroup.add(rearHinge);
    hingeGeo.dispose();

    // Front bail-wire latch hoop & lever strictly outside evalOuterR(y)
    const bailZ = Math.max(L.rLip, evalOuterR(neckBaseY - 0.03 * S)) + 0.014 * S;
    const bailPts = [
      [-0.028 * S, collarY, collarR],
      [-0.032 * S, neckTopY + 0.012 * S, bailZ],
      [-0.026 * S, lidBaseY + L.lidH * 0.42, L.rLip * 1.05],
      [0.026 * S, lidBaseY + L.lidH * 0.42, L.rLip * 1.05],
      [0.032 * S, neckTopY + 0.012 * S, bailZ],
      [0.028 * S, collarY, collarR]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 14, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('jar_front_bail_wire', bailGeo, matHardware)));
    bailGeo.dispose();

    const leverY = neckBaseY - 0.024 * S;
    const leverZ = evalOuterR(leverY) + 0.016 * S;
    const leverPts = [
      [-0.022 * S, collarY, collarR + 0.004 * S],
      [-0.020 * S, leverY, leverZ],
      [0.020 * S, leverY, leverZ],
      [0.022 * S, collarY, collarR + 0.004 * S]
    ];
    const leverGeo = makeTaperedTube(leverPts, 0.0042 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('jar_front_bail_lever', leverGeo, matHardware));
    leverGeo.dispose();

    const claspTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.010 * S, 0.004 * S, 1, 2.5));
    const claspTab = makeMesh('jar_clasp_thumb_tab', claspTabGeo, matGlowStar, false);
    claspTab.position.set(0, leverY - 0.004 * S, leverZ + 0.004 * S);
    animGroup.add(claspTab);
    claspTabGeo.dispose();

    // Soft cloth neck ribbon wrap + asymmetric side bow (azimuth 42 deg)
    const ribbonY = neckBaseY + L.neckH * 0.06;
    const ribbonR = L.rNeck + 0.010 * S;
    const ribbonBandGeo = makeLatheProfile([
      [L.rNeck - 0.002 * S, ribbonY - 0.010 * S],
      [ribbonR, ribbonY - 0.009 * S],
      [ribbonR, ribbonY + 0.009 * S],
      [L.rNeck - 0.002 * S, ribbonY + 0.010 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('jar_neck_ribbon_band', ribbonBandGeo, matRibbon)));
    ribbonBandGeo.dispose();

    const bowAz = 0.74;
    const bowCos = Math.cos(bowAz);
    const bowSin = Math.sin(bowAz);
    const knotX = bowSin * (ribbonR + 0.006 * S);
    const knotZ = bowCos * (ribbonR + 0.006 * S);

    const knotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.9, scaleZ: 0.85, seed: 3 });
    const bowKnot = makeMesh('jar_ribbon_knot', knotGeo, matRibbon);
    bowKnot.position.set(knotX, ribbonY, knotZ);
    animGroup.add(bowKnot);
    knotGeo.dispose();

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
      const tx = bowCos * sgn;
      const tz = -bowSin * sgn;
      const loopPts = [
        [knotX, ribbonY, knotZ],
        [knotX + tx * 0.028 * S + bowSin * 0.012 * S, ribbonY + 0.018 * S, knotZ + tz * 0.028 * S + bowCos * 0.012 * S],
        [knotX + tx * 0.044 * S + bowSin * 0.016 * S, ribbonY + 0.002 * S, knotZ + tz * 0.044 * S + bowCos * 0.016 * S],
        [knotX + tx * 0.026 * S + bowSin * 0.012 * S, ribbonY - 0.014 * S, knotZ + tz * 0.026 * S + bowCos * 0.012 * S],
        [knotX, ribbonY, knotZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.0085 * S, 12, 6, { profile: 'ribbon', aspect: 0.55 });
      animGroup.add(makeMesh(`jar_ribbon_bow_${sideTag}`, loopGeo, matRibbon));
      loopGeo.dispose();

      const tailPts = [];
      for (let k = 0; k <= 4; k++) {
        const ty = ribbonY - k * 0.022 * S;
        const tr = Math.max(ribbonR + 0.008 * S, evalOuterR(ty) + 0.012 * S);
        const tailAz = bowAz + sgn * (0.08 + k * 0.045);
        tailPts.push([Math.sin(tailAz) * tr, ty, Math.cos(tailAz) * tr]);
      }
      const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.011 * S], 10, 6, { profile: 'ribbon', aspect: 0.45 });
      animGroup.add(makeMesh(`jar_ribbon_tail_${sideTag}`, tailGeo, matRibbon));
      tailGeo.dispose();
    }

    // Hanging Wooden Bakery Tag strictly outside max evalOuterR across its vertical span
    const tagY = ribbonY - 0.072 * S;
    const tagMaxR = Math.max(evalOuterR(tagY - 0.026 * S), evalOuterR(tagY), evalOuterR(tagY + 0.026 * S)) + 0.012 * S;
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.054 * S, 0.007 * S, 0.003 * S, 1, 2.5));
    const tagMesh = makeMesh('jar_bakery_tag', tagGeo, matWood);
    tagMesh.position.set(bowSin * tagMaxR, tagY, bowCos * tagMaxR);
    tagMesh.rotation.set(0, bowAz, -0.08);
    animGroup.add(tagMesh);
    tagGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, jarBottomY + L.bodyH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_cookie_jar_main',
    type: 'capsule',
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