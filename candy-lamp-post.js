// Asset: candy_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Vinyl-chibi candy-cane street lamp with 3D spiral ribbon, hanging sugar-glass lantern(s) & optional street sign

export const meta = {
  id: 'candy_lamp_post',
  name: 'Candy Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['candy', 'lamp', 'streetlamp', 'lantern', 'fairytale', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of peppermint finial for perches or festive VFX accents',
    slot_1: 'Primary hanging lantern core anchor for warm light or sparkle VFX',
    slot_2: 'Secondary hanging lantern core anchor when double-arm layout is active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'peppermint_classic',
      options: ['peppermint_classic', 'cotton_candy', 'caramel_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.30,
      max: 3.60,
      step: 0.10
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasSignAndBow: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Peppermint Street Lamp',
      values: { colorway: 'peppermint_classic', accentColor: '', postHeight: 2.95, lanternCount: 'single', hasSignAndBow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cotton-Candy Post',
      values: { colorway: 'cotton_candy', accentColor: '', postHeight: 2.30, lanternCount: 'single', hasSignAndBow: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Twin Caramel Lamp',
      values: { colorway: 'caramel_mint', accentColor: '', postHeight: 3.55, lanternCount: 'double', hasSignAndBow: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Sugar Promenade',
      values: { colorway: 'peppermint_classic', accentColor: '#FF9E2C', postHeight: 3.05, lanternCount: 'double', hasSignAndBow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Berry Lantern Post',
      values: { colorway: 'cotton_candy', accentColor: '#00E5FF', postHeight: 2.75, lanternCount: 'double', hasSignAndBow: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'peppermint_park_bench',
    'gingerbread_signpost',
    'lollipop_garden_bollard',
    'sugar_crystal_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['peppermint_classic', 'cotton_candy', 'caramel_mint'], 'peppermint_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.30, 3.60, 2.95);
  const lanternCount = pick(options.lanternCount, ['single', 'double'], 'single');
  const hasSignAndBow = options.hasSignAndBow !== undefined ? Boolean(options.hasSignAndBow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasSignAndBow, nightMode, scale: scaleVal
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
    peppermint_classic: {
      wafer: '#C8925A',
      frosting: '#FFF6E8',
      stripe: '#D93B52',
      trim: '#8C4D2E',
      brass: '#D8A64A',
      glass: '#BCE8FF',
      glow: '#FF9E2C',
      gumA: '#3FB97A',
      gumB: '#FF6B9D'
    },
    cotton_candy: {
      wafer: '#D6A678',
      frosting: '#FFF5FB',
      stripe: '#FF6EA8',
      trim: '#69B8E8',
      brass: '#E2B85C',
      glass: '#D6F3FF',
      glow: '#7CE8FF',
      gumA: '#FFD166',
      gumB: '#B07BFF'
    },
    caramel_mint: {
      wafer: '#B37A46',
      frosting: '#F4FFF7',
      stripe: '#35A87A',
      trim: '#7D4427',
      brass: '#D49E44',
      glass: '#C9F7E4',
      glow: '#FFB84D',
      gumA: '#E85D75',
      gumB: '#56C2E6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.peppermint_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.44 * S;
  const rPlinth = 0.30 * S;
  const rPoleBot = 0.088 * S;
  const rPoleTop = 0.062 * S;
  const poleTopY = totalH - 0.24 * S;
  const isDouble = lanternCount === 'double';
  const armMountY = poleTopY - 0.28 * S;
  const armReach = (isDouble ? 0.52 : 0.56) * S;
  const armPeakY = poleTopY + 0.12 * S;
  const hookTipY = poleTopY - 0.06 * S;
  const chainLen = 0.13 * S;
  const lanternH = 0.42 * S;
  const rGlobe = 0.135 * S;
  const rCore = 0.056 * S;
  const signY = plinthH + (poleTopY - plinthH) * 0.52;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rPoleBot, rPoleTop, poleTopY,
    isDouble, armMountY, armReach, armPeakY, hookTipY,
    chainLen, lanternH, rGlobe, rCore, signY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWafer = makeMat('mat_lamp_wafer', 'stone_mineral', {
    color: pal.wafer, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cork', aoMode: 'warm'
  });
  const matFrosting = makeMat('mat_lamp_frosting', 'primary_surface', {
    color: pal.frosting, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matStripe = makeMat('mat_lamp_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.06, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGumA = makeMat('mat_lamp_gum_a', 'secondary_trim', {
    color: pal.gumA, roughness: 0.18, metalness: 0.06
  });
  const matGumB = makeMat('mat_lamp_gum_b', 'secondary_trim', {
    color: pal.gumB, roughness: 0.18, metalness: 0.06
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.peppermint_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_wafer) matByName.mat_lamp_wafer.color.set(p.wafer);
    if (matByName.mat_lamp_frosting) matByName.mat_lamp_frosting.color.set(p.frosting);
    if (matByName.mat_lamp_stripe) matByName.mat_lamp_stripe.color.set(p.stripe);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_gum_a) matByName.mat_lamp_gum_a.color.set(p.gumA);
    if (matByName.mat_lamp_gum_b) matByName.mat_lamp_gum_b.color.set(p.gumB);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.65);
    }
  });

  // 1. Tiered Wafer & Frosting Plinth Base
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, 0.08 * S],
    [L.rPlinth * 0.86, 0.11 * S],
    [L.rPlinth * 0.82, 0.26 * S],
    [L.rPlinth * 0.68, 0.34 * S],
    [L.rPlinth * 0.56, L.plinthH],
    [0, L.plinthH]
  ], 16, null, 38);
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matWafer));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const frostingCollarGeo = makeLatheProfile([
    [0, 0.25 * S],
    [L.rPlinth * 0.88, 0.25 * S],
    [L.rPlinth * 0.92, 0.30 * S],
    [L.rPlinth * 0.84, 0.36 * S],
    [L.rPlinth * 0.62, L.plinthH + 0.015 * S],
    [0, L.plinthH + 0.015 * S]
  ], 18, null, 45);
  const frostingCollar = markNamedPart(makeMesh('plinth_frosting_collar', frostingCollarGeo, matFrosting));
  animGroup.add(frostingCollar);
  frostingCollarGeo.dispose();

  const dripGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 0.88, scaleY: 1.45, scaleZ: 0.88, seed: 11 });
  const gumGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S], [0.028 * S, 0.042 * S], [0.012 * S, 0.056 * S], [0, 0.060 * S]
  ], 12, null, 45);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const rDrip = L.rPlinth * 0.86;
    const drip = makeMesh(`plinth_icing_drip_${i + 1}`, dripGeo, matFrosting);
    drip.position.set(Math.cos(ang) * rDrip, 0.22 * S + (i % 2) * 0.025 * S, Math.sin(ang) * rDrip);
    drip.rotation.set((rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
    animGroup.add(drip);

    const gumAng = ang + Math.PI / 6;
    const rGum = L.rPlinth * 0.72;
    const gum = makeMesh(`plinth_gumdrop_${i + 1}`, gumGeo, i % 2 === 0 ? matGumA : matGumB);
    gum.position.set(Math.cos(gumAng) * rGum, 0.345 * S, Math.sin(gumAng) * rGum);
    gum.rotation.set(Math.sin(gumAng) * 0.22, gumAng, -Math.cos(gumAng) * 0.22);
    animGroup.add(gum);
  }
  dripGeo.dispose();
  gumGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rPoleBot * 1.62, L.plinthH - 0.015 * S],
    [L.rPoleBot * 1.54, L.plinthH + 0.045 * S],
    [L.rPoleBot * 1.32, L.plinthH + 0.095 * S],
    [L.rPoleBot * 1.18, L.plinthH + 0.115 * S],
    [0, L.plinthH + 0.115 * S]
  ], 16, null, 36));
  const baseCollar = markNamedPart(makeMesh('pole_base_collar', baseCollarGeo, matBrass));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rRiv = L.rPoleBot * 1.48;
    const riv = makeMesh(`base_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.cos(ang) * rRiv, L.plinthH + 0.032 * S, Math.sin(ang) * rRiv);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  // 2. Tapered Candy-Cane Shaft + Twin 3D Helical Peppermint Ribbons
  const poleBotY = L.plinthH + 0.06 * S;
  const evalPoleR = (y) => {
    const t = Math.max(0, Math.min(1, (y - poleBotY) / Math.max(0.01, L.poleTopY - poleBotY)));
    return L.rPoleBot + (L.rPoleTop - L.rPoleBot) * t;
  };
  const shaftGeo = makeLatheProfile([
    [0, poleBotY - 0.04 * S],
    [L.rPoleBot, poleBotY - 0.04 * S],
    [L.rPoleBot * 0.96, poleBotY + (L.poleTopY - poleBotY) * 0.35],
    [L.rPoleTop * 1.06, poleBotY + (L.poleTopY - poleBotY) * 0.72],
    [L.rPoleTop, L.poleTopY],
    [0, L.poleTopY]
  ], 18, null, 45);
  const shaftMesh = markNamedPart(makeMesh('candy_cane_shaft', shaftGeo, matFrosting));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const spiralTurns = Math.max(2.5, (L.poleTopY - poleBotY) / (0.62 * S));
  const stripeGeoA = wrapRibbonOnSurface(evalPoleR, poleBotY + 0.05 * S, L.poleTopY - 0.04 * S, {
    turns: spiralTurns, samples: 56, thickness: 0.008 * S, width: 0.052 * S, embed: 0.003 * S, startDeg: 0, profile: 'strap'
  });
  const stripeMeshA = markNamedPart(makeMesh('candy_spiral_stripe_1', stripeGeoA, matStripe));
  animGroup.add(stripeMeshA);
  stripeGeoA.dispose();

  const stripeGeoB = wrapRibbonOnSurface(evalPoleR, poleBotY + 0.05 * S, L.poleTopY - 0.04 * S, {
    turns: spiralTurns, samples: 56, thickness: 0.008 * S, width: 0.030 * S, embed: 0.003 * S, startDeg: 180, profile: 'strap'
  });
  const stripeMeshB = makeMesh('candy_spiral_stripe_2', stripeGeoB, matTrim);
  animGroup.add(stripeMeshB);
  stripeGeoB.dispose();

  const midCollarY = poleBotY + (L.poleTopY - poleBotY) * 0.44;
  const rMidPole = evalPoleR(midCollarY);
  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, midCollarY - 0.055 * S],
    [rMidPole * 1.48, midCollarY - 0.042 * S],
    [rMidPole * 1.62, midCollarY],
    [rMidPole * 1.48, midCollarY + 0.042 * S],
    [0, midCollarY + 0.055 * S]
  ], 16, null, 38));
  const midCollar = markNamedPart(makeMesh('pole_mid_collar', midCollarGeo, matBrass));
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  // 3. Peppermint Swirl Lollipop Top Finial
  const finialCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleTopY - 0.04 * S],
    [L.rPoleTop * 1.55, L.poleTopY - 0.02 * S],
    [L.rPoleTop * 1.72, L.poleTopY + 0.03 * S],
    [L.rPoleTop * 1.28, L.poleTopY + 0.08 * S],
    [0, L.poleTopY + 0.08 * S]
  ], 16, null, 38));
  const finialCup = markNamedPart(makeMesh('finial_brass_cup', finialCupGeo, matBrass));
  animGroup.add(finialCup);
  finialCupGeo.dispose();

  const finialDiscY = L.poleTopY + 0.165 * S;
  const rFinial = 0.095 * S;
  const finialDiscGeo = makeLatheProfile([
    [0, -0.034 * S],
    [rFinial * 0.72, -0.034 * S],
    [rFinial, -0.014 * S],
    [rFinial, 0.014 * S],
    [rFinial * 0.72, 0.034 * S],
    [0, 0.034 * S]
  ], 18, null, 45);
  const finialDisc = markNamedPart(makeMesh('finial_peppermint_disc', finialDiscGeo, matFrosting));
  finialDisc.rotation.x = Math.PI / 2;
  finialDisc.position.set(0, finialDiscY, 0);
  animGroup.add(finialDisc);
  finialDiscGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(rFinial * 0.94, 0.018 * S, 8, 18);
  const finialRing = makeMesh('finial_candy_rim', finialRingGeo, matStripe);
  finialRing.position.set(0, finialDiscY, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const finialGemF = makeMesh('finial_gem_front', finialGemGeo, matGumA);
  finialGemF.position.set(0, finialDiscY, 0.034 * S);
  animGroup.add(finialGemF);
  const finialGemB = makeMesh('finial_gem_back', finialGemGeo, matGumA);
  finialGemB.position.set(0, finialDiscY, -0.034 * S);
  animGroup.add(finialGemB);
  finialGemGeo.dispose();

  // 4. Cantilevered Candy-Cane Scroll Arm(s) & Hanging Sugar-Glass Lantern(s)
  const armCuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.armMountY - 0.065 * S],
    [L.rPoleTop * 1.56, L.armMountY - 0.055 * S],
    [L.rPoleTop * 1.66, L.armMountY],
    [L.rPoleTop * 1.56, L.armMountY + 0.055 * S],
    [0, L.armMountY + 0.065 * S]
  ], 16, null, 38));
  const armCuff = markNamedPart(makeMesh('arm_mount_cuff', armCuffGeo, matBrass));
  animGroup.add(armCuff);
  armCuffGeo.dispose();

  const armConfigs = L.isDouble
    ? [
        { tag: 'l', dirX: 1, dirZ: 0, socketName: 'slot_1' },
        { tag: 'r', dirX: -1, dirZ: 0, socketName: 'slot_2' }
      ]
    : [
        { tag: 'main', dirX: 0, dirZ: 1, socketName: 'slot_1' }
      ];

  const lanternCapGeo = makeLatheProfile([
    [0, 0.14 * S],
    [L.rGlobe * 0.42, 0.125 * S],
    [L.rGlobe * 0.92, 0.070 * S],
    [L.rGlobe * 1.24, 0.015 * S],
    [L.rGlobe * 1.20, -0.012 * S],
    [0, -0.012 * S]
  ], 16, null, 36);
  const creamTuftGeo = makeLatheProfile([
    [0, 0.12 * S],
    [L.rGlobe * 0.46, 0.13 * S],
    [L.rGlobe * 0.34, 0.175 * S],
    [L.rGlobe * 0.16, 0.215 * S],
    [0, 0.235 * S]
  ], 14, null, 45);
  const globeGeo = makeLatheProfile([
    [0, -L.lanternH * 0.56],
    [L.rGlobe * 0.72, -L.lanternH * 0.56],
    [L.rGlobe * 0.96, -L.lanternH * 0.34],
    [L.rGlobe, -L.lanternH * 0.14],
    [L.rGlobe * 0.90, 0.0],
    [0, 0.0]
  ], 16, null, 45);
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.lanternH * 0.54],
    [L.rGlobe * 0.84, -L.lanternH * 0.54],
    [L.rGlobe * 0.78, -L.lanternH * 0.62],
    [L.rGlobe * 0.42, -L.lanternH * 0.68],
    [L.rGlobe * 0.20, -L.lanternH * 0.78],
    [0, -L.lanternH * 0.82]
  ], 16, null, 36));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const wickPedestalGeo = makeLatheProfile([
    [0, -L.lanternH * 0.56],
    [L.rCore * 0.88, -L.lanternH * 0.56],
    [L.rCore * 0.52, -L.lanternH * 0.44],
    [L.rCore * 0.62, -L.lanternH * 0.38],
    [0, -L.lanternH * 0.38]
  ], 10, null, 35);
  const bailRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12);

  for (const cfg of armConfigs) {
    const { tag, dirX, dirZ, socketName } = cfg;
    const armPts = [
      [dirX * 0.02 * S, L.armMountY, dirZ * 0.02 * S],
      [dirX * L.armReach * 0.38, L.armMountY + 0.18 * S, dirZ * L.armReach * 0.38],
      [dirX * L.armReach * 0.78, L.armPeakY, dirZ * L.armReach * 0.78],
      [dirX * L.armReach * 1.04, L.armPeakY - 0.06 * S, dirZ * L.armReach * 1.04],
      [dirX * L.armReach, L.hookTipY, dirZ * L.armReach]
    ];
    const armGeo = makeTaperedTube(armPts, [0.036 * S, 0.032 * S, 0.028 * S, 0.024 * S, 0.020 * S], 20, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`candy_arm_${tag}`, armGeo, matStripe));
    animGroup.add(armMesh);
    armGeo.dispose();

    const scrollPts = [
      [dirX * 0.03 * S, L.armMountY - 0.18 * S, dirZ * 0.03 * S],
      [dirX * L.armReach * 0.24, L.armMountY - 0.10 * S, dirZ * L.armReach * 0.24],
      [dirX * L.armReach * 0.46, L.armMountY + 0.04 * S, dirZ * L.armReach * 0.46],
      [dirX * L.armReach * 0.56, L.armMountY + 0.20 * S, dirZ * L.armReach * 0.56]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.016 * S], 16, 8, { capEnds: true });
    const scrollMesh = makeMesh(`arm_brass_scroll_${tag}`, scrollGeo, matBrass);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const hx = dirX * L.armReach;
    const hz = dirZ * L.armReach;
    const lanternTopY = L.hookTipY - L.chainLen;

    const chainStrut = makeStrutBetween(
      `lantern_chain_${tag}`,
      [hx, L.hookTipY + 0.01 * S, hz],
      [hx, lanternTopY + 0.22 * S - 0.01 * S, hz],
      0.010 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    chainStrut.castShadow = true;

    const hookRing = makeMesh(`lantern_bail_top_${tag}`, bailRingGeo, matBrass);
    hookRing.position.set(hx, L.hookTipY - 0.015 * S, hz);
    if (dirX !== 0) hookRing.rotation.y = Math.PI / 2;
    animGroup.add(hookRing);

    const botRing = makeMesh(`lantern_bail_bot_${tag}`, bailRingGeo, matBrass);
    botRing.position.set(hx, lanternTopY + 0.225 * S, hz);
    if (dirZ !== 0) botRing.rotation.y = Math.PI / 2;
    animGroup.add(botRing);

    const cap = markNamedPart(makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matTrim));
    cap.position.set(hx, lanternTopY, hz);
    animGroup.add(cap);

    const tuft = makeMesh(`lantern_cream_tuft_${tag}`, creamTuftGeo, matFrosting);
    tuft.position.set(hx, lanternTopY, hz);
    animGroup.add(tuft);

    const globe = markNamedPart(makeMesh(`lantern_globe_${tag}`, globeGeo, matGlass, false));
    globe.position.set(hx, lanternTopY, hz);
    animGroup.add(globe);

    const cup = markNamedPart(makeMesh(`lantern_cup_${tag}`, cupGeo, matBrass));
    cup.position.set(hx, lanternTopY, hz);
    animGroup.add(cup);

    const wickPed = makeMesh(`lantern_wick_pedestal_${tag}`, wickPedestalGeo, matBrass);
    wickPed.position.set(hx, lanternTopY, hz);
    animGroup.add(wickPed);

    const coreY = lanternTopY - L.lanternH * 0.28;
    const core = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false));
    core.position.set(hx, coreY, hz);
    core.rotation.y = Math.PI / 4;
    animGroup.add(core);

    for (let r = 0; r < 4; r++) {
      const rAng = (r / 4) * Math.PI * 2 + Math.PI / 4;
      const cx = Math.cos(rAng);
      const cz = Math.sin(rAng);
      const ribPts = [
        [hx + cx * L.rGlobe * 0.94, lanternTopY + 0.005 * S, hz + cz * L.rGlobe * 0.94],
        [hx + cx * (L.rGlobe + 0.012 * S), lanternTopY - L.lanternH * 0.16, hz + cz * (L.rGlobe + 0.012 * S)],
        [hx + cx * (L.rGlobe + 0.006 * S), lanternTopY - L.lanternH * 0.36, hz + cz * (L.rGlobe + 0.006 * S)],
        [hx + cx * L.rGlobe * 0.78, lanternTopY - L.lanternH * 0.56, hz + cz * L.rGlobe * 0.78]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.010 * S, 10, 6, { capEnds: true });
      const rib = makeMesh(`lantern_rib_${tag}_${r + 1}`, ribGeo, matBrass);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    addSocket(socketName, animGroup, [hx, coreY, hz], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }
  lanternCapGeo.dispose();
  creamTuftGeo.dispose();
  globeGeo.dispose();
  cupGeo.dispose();
  coreGeo.dispose();
  wickPedestalGeo.dispose();
  bailRingGeo.dispose();

  // 5. Optional Hanging Candy Street Sign & Ribbon Bow (Macro Asymmetry)
  if (hasSignAndBow) {
    // Sign extends toward -X when single (+Z lantern), or toward +Z when double (±X lanterns)
    const signOnZ = L.isDouble;
    const sDirX = signOnZ ? 0 : -1;
    const sDirZ = signOnZ ? 1 : 0;
    const signArmLen = 0.50 * S;
    const signBarY = L.signY + 0.14 * S;

    const signCollarR = evalPoleR(signBarY);
    const signCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, signBarY - 0.036 * S],
      [signCollarR * 1.46, signBarY - 0.028 * S],
      [signCollarR * 1.54, signBarY],
      [signCollarR * 1.46, signBarY + 0.028 * S],
      [0, signBarY + 0.036 * S]
    ], 14, null, 38));
    const signCollar = makeMesh('sign_bracket_collar', signCollarGeo, matBrass);
    animGroup.add(signCollar);
    signCollarGeo.dispose();

    makeStrutBetween(
      'sign_bracket_bar',
      [0, signBarY, 0],
      [sDirX * signArmLen, signBarY, sDirZ * signArmLen],
      0.016 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'sign_bracket_brace',
      [0, signBarY - 0.16 * S, 0],
      [sDirX * signArmLen * 0.45, signBarY - 0.005 * S, sDirZ * signArmLen * 0.45],
      0.011 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const tipBall = makeMesh('sign_bracket_tip', new THREE.SphereGeometry(0.024 * S, 10, 8), matBrass);
    tipBall.position.set(sDirX * signArmLen, signBarY, sDirZ * signArmLen);
    animGroup.add(tipBall);

    const boardW = 0.36 * S;
    const boardH = 0.16 * S;
    const boardD = 0.034 * S;
    const boardCenterDist = 0.28 * S;
    const boardY = signBarY - 0.15 * S;

    for (const [ci, frac] of [[1, 0.32], [2, 0.78]]) {
      const dist = signArmLen * frac;
      makeStrutBetween(
        `sign_chain_${ci}`,
        [sDirX * dist, signBarY - 0.005 * S, sDirZ * dist],
        [sDirX * dist, boardY + boardH * 0.5 - 0.012 * S, sDirZ * dist],
        0.008 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const boardPts = [
      [-boardW * 0.5, -boardH * 0.5],
      [boardW * 0.36, -boardH * 0.5],
      [boardW * 0.52, 0],
      [boardW * 0.36, boardH * 0.5],
      [-boardW * 0.5, boardH * 0.5]
    ];
    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, boardD, 0.008 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const boardMesh = markNamedPart(makeMesh('candy_street_sign', boardGeo, matTrim));
    boardMesh.position.set(sDirX * boardCenterDist, boardY, sDirZ * boardCenterDist);
    if (signOnZ) boardMesh.rotation.y = Math.PI / 2;
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_candy_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D93B52';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#6E3820';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUGAR LN', w * 0.48, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04 });

    mountSurfaceDecal('sign_decal_front', boardMesh, matSignDecal, [boardW * 0.72, boardH * 0.70], {
      face: '+z',
      offsetUV: [-0.018 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: boardMesh
    });
    mountSurfaceDecal('sign_decal_back', boardMesh, matSignDecal, [boardW * 0.72, boardH * 0.70], {
      face: '-z',
      offsetUV: [0.018 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: boardMesh
    });

    // Chunky Vinyl Ribbon Bow on Pole below Arm Collar
    const bowY = L.armMountY - 0.14 * S;
    const bowZ = evalPoleR(bowY) + 0.016 * S;
    const bowKnotGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.052 * S, 0.016 * S, 2, L.smoothness);
    const bowKnot = markNamedPart(makeMesh('candy_bow_knot', bowKnotGeo, matStripe));
    bowKnot.position.set(0, bowY, bowZ);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sx of [-1, 1]) {
      const loopPts = [
        [sx * 0.015 * S, bowY, bowZ],
        [sx * 0.095 * S, bowY + 0.055 * S, bowZ + 0.025 * S],
        [sx * 0.145 * S, bowY + 0.005 * S, bowZ + 0.018 * S],
        [sx * 0.095 * S, bowY - 0.048 * S, bowZ + 0.022 * S],
        [sx * 0.015 * S, bowY, bowZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.020 * S, 0.028 * S, 0.030 * S, 0.026 * S, 0.018 * S], 16, 8, {
        profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, 1], capEnds: true
      });
      const loop = makeMesh(`candy_bow_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matStripe);
      animGroup.add(loop);
      loopGeo.dispose();

      const tailPts = [
        [sx * 0.020 * S, bowY - 0.015 * S, bowZ],
        [sx * 0.068 * S, bowY - 0.105 * S, bowZ + 0.026 * S],
        [sx * 0.095 * S, bowY - 0.215 * S, bowZ + 0.014 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.020 * S, 0.026 * S, 0.032 * S], 10, 8, {
        profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1], capEnds: true
      });
      const tail = makeMesh(`candy_bow_tail_${sx > 0 ? 'l' : 'r'}`, tailGeo, matStripe);
      animGroup.add(tail);
      tailGeo.dispose();
    }
  }

  // 6. Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, finialDiscY + rFinial + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, shaftMesh, finialDisc], {
    name: 'col_candy_lamp_post',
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