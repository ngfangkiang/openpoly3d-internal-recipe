// Asset: giant_pink_frosted_donut | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_pink_frosted_donut',
  name: 'Giant Pink Frosted Donut',
  pack: 'candy_fairytale',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'night_glow', 'customizable_colorway'],
  sceneTags: ['candy', 'donut', 'fairytale', 'dessert', 'pink', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front biscuit plinth landing for miniature candy props or pickups',
    roof_mount: 'Top crown of the giant frosted donut for flags, toppers, or status VFX',
    interior_socket: 'Center of the giant donut hole for floating collectibles or portals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_pink',
      options: ['strawberry_pink', 'cotton_candy', 'caramel_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    donutRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasCandyBaseAndSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sprinkleDensity: {
      type: 'select',
      group: 'structure',
      default: 'normal',
      options: ['minimal', 'normal', 'loaded']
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
      label: 'Strawberry Pink Classic',
      values: {
        colorway: 'strawberry_pink',
        accentColor: '',
        donutRadius: 1.15,
        hasCandyBaseAndSign: true,
        sprinkleDensity: 'normal',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bakery Donut',
      values: {
        colorway: 'strawberry_pink',
        accentColor: '',
        donutRadius: 0.90,
        hasCandyBaseAndSign: false,
        sprinkleDensity: 'minimal',
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Cotton Candy Monument',
      values: {
        colorway: 'cotton_candy',
        accentColor: '',
        donutRadius: 1.45,
        hasCandyBaseAndSign: true,
        sprinkleDensity: 'loaded',
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Sugarlit Night Donut',
      values: {
        colorway: 'strawberry_pink',
        accentColor: '#FF3B6B',
        donutRadius: 1.20,
        hasCandyBaseAndSign: true,
        sprinkleDensity: 'loaded',
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Caramel Berry Ring',
      values: {
        colorway: 'caramel_berry',
        accentColor: '#FF9E2C',
        donutRadius: 1.30,
        hasCandyBaseAndSign: false,
        sprinkleDensity: 'normal',
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'giant_swirl_lollipop',
    'gingerbread_bakery_cottage',
    'pastel_macaron_bench',
    'peppermint_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_pink', 'cotton_candy', 'caramel_berry'], 'strawberry_pink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const donutRadius = clamp(options.donutRadius, 0.90, 1.45, 1.15);
  const hasCandyBaseAndSign = options.hasCandyBaseAndSign !== undefined ? Boolean(options.hasCandyBaseAndSign) : true;
  const sprinkleDensity = pick(options.sprinkleDensity, ['minimal', 'normal', 'loaded'], 'normal');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, donutRadius, hasCandyBaseAndSign, sprinkleDensity, nightMode, scale: S
  });

  inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    strawberry_pink: {
      dough: '#E4A865',
      fryBand: '#F5D6A4',
      frosting: '#FF7BB0',
      cream: '#FFF6E8',
      wafer: '#B87A4B',
      waferDark: '#87532E',
      cherry: '#D9264B',
      sprinkleA: '#FFE156',
      sprinkleB: '#4DD8FF',
      sprinkleC: '#7AE582',
      glow: '#FF4F9A'
    },
    cotton_candy: {
      dough: '#E9B578',
      fryBand: '#F8DFB4',
      frosting: '#FF8FD4',
      cream: '#F2FAFF',
      wafer: '#C88D5E',
      waferDark: '#945E37',
      cherry: '#FF3B7F',
      sprinkleA: '#7CF0FF',
      sprinkleB: '#FFF07C',
      sprinkleC: '#B892FF',
      glow: '#00E5FF'
    },
    caramel_berry: {
      dough: '#D8924C',
      fryBand: '#F1CA8E',
      frosting: '#F4629B',
      cream: '#FFF2DC',
      wafer: '#9C6236',
      waferDark: '#6B3E1F',
      cherry: '#C9243F',
      sprinkleA: '#FFD166',
      sprinkleB: '#FF9E2C',
      sprinkleC: '#90E0EF',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_pink;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rMajor = donutRadius * S;
  const rTube = Math.max(0.36 * S, rMajor * 0.36);
  const rFrost = rTube * 1.08;
  const plinthH = 0.24 * S;
  const collarH = 0.08 * S;
  const rPlinth = rMajor + rTube + 0.32 * S;
  const rCollar = rPlinth - 0.14 * S;
  const plinthTopY = plinthH + collarH;
  const donutCenterY = plinthTopY + rMajor + rTube * 0.72;
  const rCherry = 0.15 * S;
  const rCane = 0.062 * S;

  const L = strictLayout({
    S,
    rMajor,
    rTube,
    rFrost,
    plinthH,
    collarH,
    rPlinth,
    rCollar,
    plinthTopY,
    donutCenterY,
    rCherry,
    rCane,
    hasCandyBaseAndSign
  });

  const matDough = makeMat('mat_donut_dough', 'primary_surface', {
    color: pal.dough,
    roughness: 0.78,
    metalness: 0.02,
    aoMode: 'warm',
    aoBottom: 0.62,
    microKind: 'cork'
  });
  const matFryBand = makeMat('mat_donut_fry_band', 'secondary_trim', {
    color: pal.fryBand,
    roughness: 0.72,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matFrosting = makeMat('mat_donut_frosting', 'primary_surface', {
    color: pal.frosting,
    roughness: 0.18,
    metalness: 0.04,
    clearcoat: 0.68,
    clearcoatRoughness: 0.14,
    aoMode: 'warm',
    aoBottom: 0.72
  });
  const matCream = makeMat('mat_donut_cream', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.52,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWafer = makeMat('mat_donut_wafer', 'wood_natural', {
    color: pal.wafer,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matWaferDark = makeMat('mat_donut_wafer_dark', 'wood_natural', {
    color: pal.waferDark,
    roughness: 0.80,
    metalness: 0.02
  });
  const matCherry = makeMat('mat_donut_cherry', 'cloth_accent', {
    color: pal.cherry,
    roughness: 0.12,
    metalness: 0.06,
    clearcoat: 0.82,
    clearcoatRoughness: 0.10
  });
  const matBrass = makeMat('mat_donut_brass', 'metal_hardware', {
    color: '#E0AE52',
    roughness: 0.26,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matSprinkleA = makeMat('mat_sprinkle_a', 'secondary_trim', { color: pal.sprinkleA, roughness: 0.16, metalness: 0.04 });
  const matSprinkleB = makeMat('mat_sprinkle_b', 'secondary_trim', { color: pal.sprinkleB, roughness: 0.16, metalness: 0.04 });
  const matSprinkleC = makeMat('mat_sprinkle_c', 'secondary_trim', { color: pal.sprinkleC, roughness: 0.16, metalness: 0.04 });
  const matSprinkleW = makeMat('mat_sprinkle_white', 'secondary_trim', { color: '#FFFDF7', roughness: 0.20, metalness: 0.02 });
  const matSugarGlow = makeMat('mat_sugar_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_pink;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_donut_dough) matByName.mat_donut_dough.color.set(p.dough);
    if (matByName.mat_donut_fry_band) matByName.mat_donut_fry_band.color.set(p.fryBand);
    if (matByName.mat_donut_frosting) matByName.mat_donut_frosting.color.set(p.frosting);
    if (matByName.mat_donut_cream) matByName.mat_donut_cream.color.set(p.cream);
    if (matByName.mat_donut_wafer) matByName.mat_donut_wafer.color.set(p.wafer);
    if (matByName.mat_donut_wafer_dark) matByName.mat_donut_wafer_dark.color.set(p.waferDark);
    if (matByName.mat_donut_cherry) matByName.mat_donut_cherry.color.set(p.cherry);
    if (matByName.mat_sprinkle_a) matByName.mat_sprinkle_a.color.set(p.sprinkleA);
    if (matByName.mat_sprinkle_b) matByName.mat_sprinkle_b.color.set(p.sprinkleB);
    if (matByName.mat_sprinkle_c) matByName.mat_sprinkle_c.color.set(p.sprinkleC);
    if (matByName.mat_sugar_glow) {
      matByName.mat_sugar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sugar_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_sugar_glow, gHex, 1.45);
    }
  });

  // 1. Biscuit Plinth, Stepped Caramel Collar & Cream Cushion Puddle
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.25],
    [L.rPlinth * 0.98, L.plinthH * 0.85],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(24, 16));
  const plinthMesh = markNamedPart(makeMesh('donut_wafer_plinth', plinthGeo, matWafer));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rCollar, L.plinthH - 0.015 * S],
    [L.rCollar * 0.97, L.plinthTopY - 0.012 * S],
    [L.rCollar * 0.92, L.plinthTopY],
    [0, L.plinthTopY]
  ], lodSeg(24, 16));
  const collarMesh = markNamedPart(makeMesh('donut_plinth_collar', collarGeo, matWaferDark));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const puddleGeo = makeSmoothBlob(L.rMajor * 0.72, {
    wSeg: lodSeg(16, 10),
    hSeg: lodSeg(10, 6),
    amp: 0.08,
    freq: 3.6,
    scaleX: 1.18,
    scaleY: 0.14,
    scaleZ: 0.82,
    seed: 19
  });
  const puddleMesh = markNamedPart(makeMesh('donut_cream_puddle', puddleGeo, matCream));
  puddleMesh.position.set(0, L.plinthTopY + 0.025 * S, 0);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  // Twin curved biscuit support wedges hugging the bottom of the upright donut
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.22 * S, 0.05 * S, 2, 2.4, 0.82));
  for (const sz of [-1, 1]) {
    const cradle = makeMesh(`donut_cradle_${sz > 0 ? 'f' : 'b'}`, cradleGeo, matWaferDark);
    cradle.position.set(0, L.plinthTopY + 0.11 * S, sz * (L.rTube * 0.76));
    cradle.rotation.x = sz * 0.24;
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 2. Primary Hero Silhouette: Giant Upright Yeast Donut Ring + Equatorial Fry Band
  const ringPts = [];
  const ringRadii = [];
  const ringSteps = 32;
  for (let i = 0; i < ringSteps; i++) {
    const a = (i / ringSteps) * Math.PI * 2;
    const wobble = 1.0 + 0.035 * Math.sin(a * 3 + 0.5) + 0.02 * Math.cos(a * 5);
    ringPts.push([
      Math.cos(a) * L.rMajor,
      L.donutCenterY + Math.sin(a) * L.rMajor,
      0
    ]);
    ringRadii.push(L.rTube * wobble);
  }
  const doughGeo = makeTaperedTube(ringPts, ringRadii, lodSeg(36, 22), lodSeg(16, 10), {
    closed: true,
    profile: 'round',
    aspect: 0.94,
    normalHint: [0, 0, 1]
  });
  const doughMesh = markNamedPart(makeMesh('donut_dough_ring', doughGeo, matDough));
  animGroup.add(doughMesh);
  doughGeo.dispose();

  // Pale golden equatorial fry line around the outer rim
  const fryPts = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const rOut = L.rMajor + L.rTube * 0.88;
    fryPts.push([Math.cos(a) * rOut, L.donutCenterY + Math.sin(a) * rOut, 0]);
  }
  const fryGeo = makeTaperedTube(fryPts, L.rTube * 0.20, lodSeg(28, 18), lodSeg(8, 6), {
    closed: true,
    profile: 'round',
    aspect: 0.65,
    normalHint: [0, 0, 1]
  });
  const fryMesh = makeMesh('donut_fry_band', fryGeo, matFryBand);
  animGroup.add(fryMesh);
  fryGeo.dispose();

  // 3. Secondary Hero Silhouette: Thick Glossy Pink Frosting Mantle + Wavy Drips (Front & Back)
  const frostPts = [];
  const frostRadii = [];
  const frostSteps = 26;
  const startAng = -0.26 * Math.PI;
  const endAng = 1.26 * Math.PI;
  for (let i = 0; i <= frostSteps; i++) {
    const u = i / frostSteps;
    const a = startAng + u * (endAng - startAng);
    const endTaper = Math.sin(Math.min(1, u * 5.0) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - u) * 5.0) * Math.PI * 0.5);
    const wave = 1.0 + 0.045 * Math.sin(u * Math.PI * 7);
    const rLift = L.rMajor + 0.022 * S;
    frostPts.push([
      Math.cos(a) * rLift,
      L.donutCenterY + Math.sin(a) * rLift,
      0
    ]);
    frostRadii.push(L.rFrost * (0.76 + 0.24 * endTaper) * wave);
  }
  const frostGeo = makeTaperedTube(frostPts, frostRadii, lodSeg(30, 18), lodSeg(16, 10), {
    closed: false,
    capEnds: true,
    profile: 'round',
    aspect: 0.96,
    normalHint: [0, 0, 1]
  });
  const frostMesh = markNamedPart(makeMesh('donut_pink_frosting', frostGeo, matFrosting));
  animGroup.add(frostMesh);
  frostGeo.dispose();

  // Sculpted frosting drips cascading along both front (+Z) and back (-Z) faces
  const dripGeo = makeLatheProfile([
    [0, -0.18 * S],
    [0.068 * S, -0.15 * S],
    [0.088 * S, -0.07 * S],
    [0.062 * S, 0.06 * S],
    [0.082 * S, 0.16 * S],
    [0, 0.18 * S]
  ], lodSeg(10, 8));

  const dripAngles = [0.05, 0.22, 0.42, 0.62, 0.80, 0.96];
  let dripIdx = 0;
  for (const sz of [1, -1]) {
    for (const frac of dripAngles) {
      dripIdx += 1;
      const a = -0.12 * Math.PI + frac * 1.24 * Math.PI;
      const dripLenScale = 0.85 + rand() * 0.55;
      const dripRadScale = 0.85 + rand() * 0.35;
      const phi = sz > 0 ? (0.34 + rand() * 0.14) * Math.PI : -(0.34 + rand() * 0.14) * Math.PI;
      const px = (L.rMajor + (L.rFrost - 0.03 * S) * Math.cos(phi)) * Math.cos(a);
      const py = L.donutCenterY + (L.rMajor + (L.rFrost - 0.03 * S) * Math.cos(phi)) * Math.sin(a) - 0.04 * S;
      const pz = (L.rFrost - 0.025 * S) * Math.sin(phi);
      const drip = makeMesh(`frosting_drip_${dripIdx}`, dripGeo, matFrosting);
      drip.position.set(px, py, pz);
      drip.scale.set(dripRadScale, dripLenScale, dripRadScale * 0.72);
      drip.rotation.set(sz * 0.16, 0, (rand() - 0.5) * 0.24);
      animGroup.add(drip);
    }
  }
  dripGeo.dispose();

  // 4. Hero Asymmetric Topper: Whipped Cream Rosette + Glossy Cherry + Glowing Star Sugar
  const topperAng = Math.PI * 0.44;
  const topperX = Math.cos(topperAng) * (L.rMajor + L.rFrost * 0.82);
  const topperY = L.donutCenterY + Math.sin(topperAng) * (L.rMajor + L.rFrost * 0.82);

  const swirlPts = [];
  const swirlRadii = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const ang = t * Math.PI * 3.8;
    const rSwirl = (0.22 * (1 - t * 0.78)) * S;
    swirlPts.push([
      topperX + Math.cos(ang) * rSwirl,
      topperY - 0.04 * S + t * 0.26 * S,
      Math.sin(ang) * rSwirl
    ]);
    swirlRadii.push((0.085 - t * 0.048) * S);
  }
  const swirlGeo = makeTaperedTube(swirlPts, swirlRadii, lodSeg(22, 14), lodSeg(10, 8), {
    closed: false,
    capEnds: true
  });
  const swirlMesh = markNamedPart(makeMesh('donut_cream_rosette', swirlGeo, matCream));
  animGroup.add(swirlMesh);
  swirlGeo.dispose();

  const cherryGeo = makeSmoothBlob(L.rCherry, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.05,
    scaleX: 1.04,
    scaleY: 0.94,
    scaleZ: 1.02,
    seed: 42
  });
  const cherryMesh = markNamedPart(makeMesh('donut_top_cherry', cherryGeo, matCherry));
  cherryMesh.position.set(topperX, topperY + 0.26 * S, 0.02 * S);
  animGroup.add(cherryMesh);
  cherryGeo.dispose();

  const stemPts = [
    [topperX, topperY + 0.36 * S, 0.02 * S],
    [topperX + 0.06 * S, topperY + 0.52 * S, 0.04 * S],
    [topperX + 0.16 * S, topperY + 0.60 * S, 0.02 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.018 * S, 0.014 * S, 0.011 * S], 10, 6, { capEnds: true });
  const stemMesh = makeMesh('donut_cherry_stem', stemGeo, matWaferDark);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // Glowing star sugar gem nestled beside the cream rosette
  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
  const starMesh = makeMesh('donut_crown_sugar_gem', starGeo, matSugarGlow, false);
  starMesh.position.set(topperX - 0.28 * S, topperY + 0.08 * S, 0.16 * S);
  starMesh.rotation.set(0.35, 0.6, 0.25);
  animGroup.add(starMesh);
  starGeo.dispose();

  // 5. Colorful Rainbow Sprinkles on Front, Back & Crown Frosting
  const sprinkleCount = sprinkleDensity === 'loaded' ? 34 : (sprinkleDensity === 'minimal' ? 14 : 24);
  const sprinkleGeo = makeRoundedBox(0.038 * S, 0.125 * S, 0.038 * S, 0.016 * S, 1, 2.2);
  const sprinkleMats = [matSprinkleA, matSprinkleB, matSprinkleC, matSprinkleW];

  for (let i = 0; i < sprinkleCount; i++) {
    const u = (i + 0.5) / sprinkleCount;
    const theta = -0.14 * Math.PI + u * 1.28 * Math.PI;
    const sideBand = i % 3;
    const phi = sideBand === 0
      ? (0.28 + rand() * 0.26) * Math.PI
      : (sideBand === 1 ? -(0.28 + rand() * 0.26) * Math.PI : (rand() - 0.5) * 0.28 * Math.PI);
    const rSurf = L.rFrost - 0.008 * S;
    const sx = (L.rMajor + rSurf * Math.cos(phi)) * Math.cos(theta);
    const sy = L.donutCenterY + (L.rMajor + rSurf * Math.cos(phi)) * Math.sin(theta);
    const sz = rSurf * Math.sin(phi);

    const sp = makeMesh(`donut_sprinkle_${i + 1}`, sprinkleGeo, sprinkleMats[i % sprinkleMats.length]);
    sp.position.set(sx, sy, sz);
    const nx = Math.cos(phi) * Math.cos(theta);
    const ny = Math.cos(phi) * Math.sin(theta);
    const nz = Math.sin(phi);
    const qAlign = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(nx, ny, nz));
    const qSpin = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rand() * Math.PI * 2);
    sp.quaternion.copy(qAlign).multiply(qSpin);
    animGroup.add(sp);
  }
  sprinkleGeo.dispose();

  // 6. Back-3/4 Polish: Pastel Macaron Cushions on Rear Plinth (always present for 4-view richness)
  const macShellGeo = makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.26 * S, 0.035 * S],
    [0.22 * S, 0.095 * S],
    [0, 0.105 * S]
  ], lodSeg(14, 10));
  const macFillGeo = makeLatheProfile([
    [0, 0],
    [0.23 * S, 0],
    [0.23 * S, 0.05 * S],
    [0, 0.05 * S]
  ], lodSeg(14, 10));

  for (const [mi, mx, mz, mMat] of [
    [1, -0.58 * S, -(L.rCollar * 0.54), matFrosting],
    [2, 0.54 * S, -(L.rCollar * 0.56), matSprinkleB]
  ]) {
    const botShell = makeMesh(`rear_macaron_bot_${mi}`, macShellGeo, mMat);
    botShell.position.set(mx, L.plinthTopY - 0.01 * S, mz);
    const fill = makeMesh(`rear_macaron_fill_${mi}`, macFillGeo, matCream);
    fill.position.set(mx, L.plinthTopY + 0.08 * S, mz);
    const topShell = makeMesh(`rear_macaron_top_${mi}`, macShellGeo, mMat);
    topShell.position.set(mx, L.plinthTopY + 0.12 * S, mz);
    animGroup.add(botShell, fill, topShell);
  }
  macShellGeo.dispose();
  macFillGeo.dispose();

  // 7. Structure Knob Props: Striped Candy Cane, Gumdrops, Sugar Crystals & Bakery Wafer Plaque
  if (L.hasCandyBaseAndSign) {
    // Striped Candy Cane on front-left of plinth (clamped safely inside rCollar)
    const caneBaseX = -(L.rCollar * 0.56);
    const caneBaseZ = L.rCollar * 0.36;
    const canePts = [
      [caneBaseX, L.plinthTopY - 0.03 * S, caneBaseZ],
      [caneBaseX - 0.03 * S, L.plinthTopY + 0.56 * S, caneBaseZ + 0.02 * S],
      [caneBaseX - 0.06 * S, L.plinthTopY + 1.06 * S, caneBaseZ + 0.03 * S],
      [caneBaseX + 0.04 * S, L.plinthTopY + 1.24 * S, caneBaseZ + 0.03 * S],
      [caneBaseX + 0.22 * S, L.plinthTopY + 1.22 * S, caneBaseZ + 0.02 * S],
      [caneBaseX + 0.28 * S, L.plinthTopY + 1.04 * S, caneBaseZ + 0.01 * S]
    ];
    const caneGeo = makeTaperedTube(canePts, L.rCane, lodSeg(22, 14), lodSeg(10, 8), { capEnds: true });
    const caneMesh = markNamedPart(makeMesh('candy_cane_body', caneGeo, matCream));
    animGroup.add(caneMesh);
    caneGeo.dispose();

    const stripeGeo = new THREE.TorusGeometry(L.rCane * 1.02, 0.018 * S, 8, 12);
    for (let si = 0; si < 5; si++) {
      const sy = L.plinthTopY + (0.16 + si * 0.20) * S;
      const st = makeMesh(`candy_cane_stripe_${si + 1}`, stripeGeo, matCherry);
      st.position.set(caneBaseX - (0.01 + si * 0.009) * S, sy, caneBaseZ + (0.008 + si * 0.004) * S);
      st.rotation.set(Math.PI * 0.42, 0.2, 0.32);
      animGroup.add(st);
    }
    stripeGeo.dispose();

    // Glossy Gumdrops & Glowing Sugar Crystals clustered on plinth
    const gumdropGeo = makeLatheProfile([
      [0, 0],
      [0.14 * S, 0],
      [0.15 * S, 0.06 * S],
      [0.11 * S, 0.17 * S],
      [0.05 * S, 0.22 * S],
      [0, 0.23 * S]
    ], lodSeg(12, 8));

    const gumPlacements = [
      [1, -(L.rCollar * 0.38), L.rCollar * 0.56, matSprinkleC, 1.0],
      [2, -(L.rCollar * 0.62), L.rCollar * 0.10, matSprinkleA, 0.85],
      [3, L.rCollar * 0.62, L.rCollar * 0.14, matFrosting, 0.92]
    ];
    for (const [gi, gx, gz, gMat, gScale] of gumPlacements) {
      const gd = makeMesh(`plinth_gumdrop_${gi}`, gumdropGeo, gMat);
      gd.position.set(gx, L.plinthTopY - 0.015 * S, gz);
      gd.scale.setScalar(gScale);
      animGroup.add(gd);
    }
    gumdropGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    for (const [ci, cx, cz, cScale] of [
      [1, -(L.rCollar * 0.24), L.rCollar * 0.64, 1.0],
      [2, L.rCollar * 0.26, L.rCollar * 0.66, 0.85],
      [3, L.rCollar * 0.44, -(L.rCollar * 0.36), 0.90]
    ]) {
      const cr = makeMesh(`plinth_sugar_crystal_${ci}`, crystalGeo, matSugarGlow, false);
      cr.position.set(cx, L.plinthTopY + 0.05 * S * cScale, cz);
      cr.scale.set(cScale, cScale * 1.35, cScale);
      cr.rotation.set(0.2 * ci, 0.8 * ci, 0.15 * ci);
      animGroup.add(cr);
    }
    crystalGeo.dispose();

    // Bakery Wafer Plaque on front-right of plinth with 512px Decal
    const signX = L.rCollar * 0.48;
    const signZ = L.rCollar * 0.44;
    const signBoardY = L.plinthTopY + 0.42 * S;
    for (const dx of [-0.18 * S, 0.18 * S]) {
      makeStrutBetween(
        `plaque_post_${dx > 0 ? 'l' : 'r'}`,
        [signX + dx, L.plinthTopY - 0.02 * S, signZ],
        [signX + dx, signBoardY - 0.12 * S, signZ],
        0.028 * S,
        matWaferDark,
        { parent: animGroup, embed: 0.02 * S }
      );
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.075 * S, 0.022 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('donut_bakery_plaque', plaqueGeo, matWaferDark));
    plaqueMesh.position.set(signX, signBoardY, signZ);
    plaqueMesh.rotation.y = -0.32;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const pin = makeMesh(`plaque_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
      pin.position.set(signX + sx * 0.24 * S * Math.cos(-0.32), signBoardY + 0.11 * S, signZ - sx * 0.24 * S * Math.sin(-0.32) + 0.036 * S);
      animGroup.add(pin);
    }
    pinGeo.dispose();

    const plaqueDecalMat = makeCanvasDecal('mat_donut_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF4E6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FF7BB0';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#E4A865';
      ctx2d.beginPath();
      ctx2d.arc(92, h * 0.5, 44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FF7BB0';
      ctx2d.beginPath();
      ctx2d.arc(92, h * 0.5, 38, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF4E6';
      ctx2d.beginPath();
      ctx2d.arc(92, h * 0.5, 16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#7A3E24';
      ctx2d.font = 'bold 52px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DONUT', 158, h * 0.39, w - 188);
      ctx2d.fillStyle = '#E64980';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('LAND', 162, h * 0.69, w - 192);
    }, {
      width: 512,
      height: 256,
      roughness: 0.36,
      metalness: 0.05,
      dayEmissive: '#000000',
      dayEmissiveIntensity: 0.0,
      nightEmissive: '#FF85B8',
      nightEmissiveIntensity: 0.45
    });
    mountSurfaceDecal('donut_plaque_face', plaqueMesh, plaqueDecalMat, [0.54 * S, 0.26 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rCollar * 0.78], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.donutCenterY + L.rMajor + L.rFrost, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.donutCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_donut_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider([doughMesh, frostMesh], {
    name: 'col_donut_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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