// Asset: helium_party_balloon | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted glossy helium balloon bouquet with foil star companions, weighted gift plinth, and curling ribbons.
// Rig: static_diorama (zeroed balloon_sway_pivot) | Sockets: top_stack, slot_1 | Colliders: weight + canopy

export const meta = {
  id: 'helium_party_balloon',
  name: 'Helium Party Balloon',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'festive_decor', 'customizable_colorway', 'night_glow'],
  sceneTags: ['holiday', 'party', 'balloon', 'helium', 'celebration', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown point above hero balloon for floating status icons or celebration VFX',
    slot_1: 'Floor-level side anchor beside balloon weight for small gift boxes or party favors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_pop',
      options: ['carnival_pop', 'pastel_dream', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stringHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.75,
      max: 1.55,
      step: 0.1
    },
    bouquetCount: {
      type: 'select',
      group: 'structure',
      default: 'trio',
      options: ['single', 'trio', 'bouquet_5']
    },
    hasTasselGarland: {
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
      label: 'Carnival Pop Trio',
      values: { colorway: 'carnival_pop', accentColor: '', stringHeight: 1.15, bouquetCount: 'trio', hasTasselGarland: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Pastel',
      values: { colorway: 'pastel_dream', accentColor: '', stringHeight: 0.75, bouquetCount: 'single', hasTasselGarland: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Midnight Bouquet',
      values: { colorway: 'midnight_gold', accentColor: '', stringHeight: 1.55, bouquetCount: 'bouquet_5', hasTasselGarland: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Celebration',
      values: { colorway: 'midnight_gold', accentColor: '#00E5FF', stringHeight: 1.25, bouquetCount: 'trio', hasTasselGarland: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low Pastel Cluster',
      values: { colorway: 'pastel_dream', accentColor: '#FF3B6B', stringHeight: 0.95, bouquetCount: 'bouquet_5', hasTasselGarland: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'birthday_layer_cake',
    'festive_gift_box_stack',
    'party_bunting_garland',
    'confetti_popper_cannon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_pop', 'pastel_dream', 'midnight_gold'], 'carnival_pop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stringHeight = clamp(options.stringHeight, 0.75, 1.55, 1.15);
  const bouquetCount = pick(options.bouquetCount, ['single', 'trio', 'bouquet_5'], 'trio');
  const hasTasselGarland = options.hasTasselGarland !== undefined ? Boolean(options.hasTasselGarland) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stringHeight, bouquetCount, hasTasselGarland, nightMode, scale: scaleVal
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
    carnival_pop: {
      hero: '#E83B5A',
      compA: '#2F80ED',
      compB: '#FFB830',
      foil: '#F2C94C',
      weight: '#344966',
      ribbon: '#FFF4E0',
      brass: '#D4A24C',
      led: '#FF9E2C'
    },
    pastel_dream: {
      hero: '#FF7EB6',
      compA: '#7AD7F0',
      compB: '#B892FF',
      foil: '#F7D08A',
      weight: '#6B5B95',
      ribbon: '#FFF8F0',
      brass: '#E2B866',
      led: '#FF5FA2'
    },
    midnight_gold: {
      hero: '#243B6B',
      compA: '#C93B4B',
      compB: '#2E7D6B',
      foil: '#E8BE54',
      weight: '#2B2F3A',
      ribbon: '#F5DFB0',
      brass: '#D9A74A',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_pop;
  const ledHex = resolveHex(accentColor, pal.led);
  const heroHex = accentColor ? resolveHex(accentColor, pal.hero) : pal.hero;

  const S = scaleVal;
  const rWeight = 0.115 * S;
  const weightH = 0.145 * S;
  const eyeletY = weightH + 0.022 * S;
  const rHero = 0.20 * S;
  const heroH = 0.255 * S;
  const heroCenterY = stringHeight * S + heroH * 0.94;
  const balloonCountNum = bouquetCount === 'bouquet_5' ? 5 : (bouquetCount === 'trio' ? 3 : 1);

  const L = strictLayout({
    S,
    rWeight,
    weightH,
    eyeletY,
    stringH: stringHeight * S,
    rHero,
    heroH,
    heroCenterY,
    balloonCountNum,
    hasTasselGarland
  });

  const matWeight = makeMat('mat_balloon_weight', 'cloth_accent', {
    color: pal.weight,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_balloon_ribbon', 'secondary_trim', {
    color: pal.ribbon,
    roughness: 0.50,
    metalness: 0.06
  });
  const matBrass = makeMat('mat_balloon_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFoil = makeMat('mat_balloon_foil', 'metal_hardware', {
    color: pal.foil,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92,
    clearcoat: 0.55,
    hdrClearcoat: 0.80
  });
  const matHero = makeMat('mat_balloon_hero', 'primary_surface', {
    color: heroHex,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10,
    hdrClearcoat: 0.95,
    surfaceFinish: 'glossy',
    aoMode: 'warm'
  });
  const matCompA = makeMat('mat_balloon_comp_a', 'primary_surface', {
    color: pal.compA,
    roughness: 0.15,
    metalness: 0.06,
    clearcoat: 0.82,
    clearcoatRoughness: 0.11,
    hdrClearcoat: 0.92,
    surfaceFinish: 'glossy',
    aoMode: 'warm'
  });
  const matCompB = makeMat('mat_balloon_comp_b', 'primary_surface', {
    color: pal.compB,
    roughness: 0.15,
    metalness: 0.06,
    clearcoat: 0.82,
    clearcoatRoughness: 0.11,
    hdrClearcoat: 0.92,
    surfaceFinish: 'glossy',
    aoMode: 'warm'
  });
  const matLed = makeMat('mat_balloon_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_pop;
    const hasAcc = typeof applied.accentColor === 'string' && applied.accentColor.trim().length > 0;
    const hHex = hasAcc ? rHex(applied.accentColor, p.hero) : p.hero;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_balloon_weight) matByName.mat_balloon_weight.color.set(p.weight);
    if (matByName.mat_balloon_ribbon) matByName.mat_balloon_ribbon.color.set(p.ribbon);
    if (matByName.mat_balloon_brass) matByName.mat_balloon_brass.color.set(p.brass);
    if (matByName.mat_balloon_foil) matByName.mat_balloon_foil.color.set(p.foil);
    if (matByName.mat_balloon_hero) matByName.mat_balloon_hero.color.set(hHex);
    if (matByName.mat_balloon_comp_a) matByName.mat_balloon_comp_a.color.set(p.compA);
    if (matByName.mat_balloon_comp_b) matByName.mat_balloon_comp_b.color.set(p.compB);
    if (matByName.mat_balloon_led) {
      matByName.mat_balloon_led.color.set(lHex);
      setDayEmissive(matByName.mat_balloon_led, lHex, 0.18);
      setNightEmissive(matByName.mat_balloon_led, lHex, 1.55);
    }
  });

  // 1. Weighted Decorative Party Base (Grounded at y = 0)
  const weightGroup = makeGroup('balloon_weight_group');
  animGroup.add(weightGroup);

  const weightProfile = [
    [0, 0],
    [L.rWeight * 0.94, 0],
    [L.rWeight * 1.02, L.weightH * 0.14],
    [L.rWeight * 0.96, L.weightH * 0.52],
    [L.rWeight * 0.78, L.weightH * 0.84],
    [L.rWeight * 0.56, L.weightH * 0.95],
    [L.rWeight * 0.48, L.weightH],
    [0, L.weightH]
  ];
  const weightGeo = makeLatheProfile(weightProfile, lodSeg(18, 12));
  const weightMesh = markNamedPart(makeMesh('balloon_weight_base', weightGeo, matWeight));
  weightGroup.add(weightMesh);
  weightGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rWeight * 0.56, 0],
    [L.rWeight * 0.62, 0.014 * S],
    [L.rWeight * 0.54, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 10));
  const collarMesh = markNamedPart(makeMesh('balloon_weight_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.weightH - 0.012 * S, 0);
  weightGroup.add(collarMesh);
  collarGeo.dispose();

  const wrapBandGeo = makeRoundedBox(L.rWeight * 2.08, L.weightH * 0.18, 0.024 * S, 0.006 * S, 1, roleProfile.smoothness);
  const wrapBandX = makeMesh('balloon_weight_ribbon_x', wrapBandGeo, matRibbon);
  wrapBandX.position.set(0, L.weightH * 0.44, 0);
  weightGroup.add(wrapBandX);
  const wrapBandZ = makeMesh('balloon_weight_ribbon_z', wrapBandGeo, matRibbon);
  wrapBandZ.position.set(0, L.weightH * 0.44, 0);
  wrapBandZ.rotation.y = Math.PI * 0.5;
  weightGroup.add(wrapBandZ);
  wrapBandGeo.dispose();

  const bowPtsL = [
    [0, 0, 0],
    [-0.032 * S, 0.026 * S, 0.012 * S],
    [-0.062 * S, 0.018 * S, 0.018 * S],
    [-0.048 * S, -0.014 * S, 0.012 * S],
    [0, -0.006 * S, 0]
  ];
  const bowGeoL = makeTaperedTube(bowPtsL, [0.008 * S, 0.014 * S, 0.016 * S, 0.012 * S, 0.008 * S], lodSeg(12, 8), 8, {
    profile: 'ribbon',
    aspect: 0.45,
    normalHint: [0, 0, 1]
  });
  const bowL = makeMesh('balloon_weight_bow_l', bowGeoL, matRibbon);
  bowL.position.set(0, L.weightH * 0.46, L.rWeight * 0.96);
  weightGroup.add(bowL);
  const bowR = makeMesh('balloon_weight_bow_r', bowGeoL, matRibbon);
  bowR.position.set(0, L.weightH * 0.46, L.rWeight * 0.96);
  bowR.rotation.y = Math.PI;
  bowR.rotation.z = Math.PI;
  weightGroup.add(bowR);
  bowGeoL.dispose();

  const bowKnotGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.4);
  const bowKnot = makeMesh('balloon_weight_bow_knot', bowKnotGeo, matBrass);
  bowKnot.position.set(0, L.weightH * 0.46, L.rWeight * 0.99);
  weightGroup.add(bowKnot);
  bowKnotGeo.dispose();

  const tinselGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.011 * S, 0],
    [0.011 * S, 0],
    [0.016 * S, 0.072 * S],
    [0, 0.095 * S],
    [-0.016 * S, 0.072 * S]
  ], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  for (let ti = 0; ti < 6; ti++) {
    const ang = (ti / 6) * Math.PI * 2 + 0.25;
    const petal = makeMesh(`balloon_weight_tinsel_${ti + 1}`, tinselGeo, ti % 2 === 0 ? matFoil : matRibbon);
    petal.position.set(Math.cos(ang) * L.rWeight * 0.34, L.weightH - 0.004 * S, Math.sin(ang) * L.rWeight * 0.34);
    petal.rotation.set(0.46 + (rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.10);
    weightGroup.add(petal);
  }
  tinselGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, lodSeg(14, 10));
  const eyeletMesh = markNamedPart(makeMesh('balloon_tether_eyelet', eyeletGeo, matBrass));
  eyeletMesh.position.set(0, L.eyeletY, 0);
  weightGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  // 2. Zeroed Sway Pivot for Helium Bouquet
  const swayPivot = markNamedPart(mountPivotAtLocal('balloon_sway_pivot', animGroup, [0, L.eyeletY, 0], {
    role: 'balloon_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.65, bobAmpMeters: 0.02, bobHz: 0.8 }
  }));

  // Helper: Sculpted Teardrop Latex Balloon Geometry (centered at y = 0, neck at y = -hVal * 0.94)
  function createLatexBalloonGeo(rVal, hVal) {
    const pairs = [
      [0, -hVal * 0.94],
      [rVal * 0.14, -hVal * 0.90],
      [rVal * 0.34, -hVal * 0.72],
      [rVal * 0.62, -hVal * 0.44],
      [rVal * 0.86, -hVal * 0.12],
      [rVal * 0.99, hVal * 0.16],
      [rVal * 0.98, hVal * 0.42],
      [rVal * 0.84, hVal * 0.68],
      [rVal * 0.58, hVal * 0.88],
      [rVal * 0.28, hVal * 0.97],
      [0, hVal]
    ];
    return makeLatheProfile(pairs, lodSeg(22, 14));
  }

  // Helper: Sculpted 5-Point Mylar Foil Star Balloon Geometry
  function createStarFoilGeo(rOuter) {
    const pts = [];
    const rInner = rOuter * 0.48;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
      const r = i % 2 === 0 ? rOuter : rInner;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.056 * S, 0.022 * S, {
      axis: 'z',
      cornerRadius: 0.014 * S,
      bevelDepth: 0.024 * S,
      bevelSegments: 2,
      smoothBevel: true
    }));
  }

  const neckLipGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.022 * S, -0.024 * S],
    [0.014 * S, -0.008 * S],
    [0.016 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(12, 8));
  const tieBandGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 12);

  // Build Hero Balloon + Tether + Streamer + Festive Decal
  const heroLocalY = L.heroCenterY - L.eyeletY;
  const heroNeckY = heroLocalY - L.heroH * 0.94;
  const heroGeo = createLatexBalloonGeo(L.rHero, L.heroH);
  const heroMesh = markNamedPart(makeMesh('hero_balloon_body', heroGeo, matHero));
  heroMesh.position.set(0, heroLocalY, 0);
  swayPivot.add(heroMesh);
  heroGeo.dispose();

  const heroLip = makeMesh('hero_balloon_neck_lip', neckLipGeo, matHero);
  heroLip.position.set(0, heroNeckY, 0);
  swayPivot.add(heroLip);

  const heroTie = makeMesh('hero_balloon_tie_band', tieBandGeo, matRibbon);
  heroTie.rotation.x = Math.PI * 0.5;
  heroTie.position.set(0, heroNeckY - 0.006 * S, 0);
  swayPivot.add(heroTie);

  const ledCoreGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const heroLedCore = markNamedPart(makeMesh('hero_balloon_led_core', ledCoreGeo, matLed, false));
  heroLedCore.position.set(0, heroNeckY + 0.028 * S, 0);
  swayPivot.add(heroLedCore);

  const heroStringPts = [
    [0, -0.012 * S, 0],
    [0.018 * S, heroNeckY * 0.28, 0.012 * S],
    [-0.016 * S, heroNeckY * 0.58, -0.010 * S],
    [0.010 * S, heroNeckY * 0.84, 0.008 * S],
    [0, heroNeckY + 0.012 * S, 0]
  ];
  const heroStringGeo = makeTaperedTube(heroStringPts, 0.0055 * S, lodSeg(18, 12), 6, {
    profile: 'ribbon',
    aspect: 1.9,
    normalHint: [0, 0, 1]
  });
  const heroStringMesh = markNamedPart(makeMesh('hero_balloon_string', heroStringGeo, matRibbon));
  swayPivot.add(heroStringMesh);
  heroStringGeo.dispose();

  const streamerPts = [];
  for (let si = 0; si <= 10; si++) {
    const t = si / 10;
    const ang = t * Math.PI * 3.2;
    const rCurl = (0.014 + t * 0.016) * S;
    streamerPts.push([
      Math.cos(ang) * rCurl + 0.012 * S,
      heroNeckY - 0.006 * S - t * 0.24 * S,
      Math.sin(ang) * rCurl + 0.010 * S
    ]);
  }
  const streamerGeo = makeTaperedTube(streamerPts, 0.0045 * S, lodSeg(18, 12), 6, {
    profile: 'ribbon',
    aspect: 2.2,
    normalHint: [1, 0, 0]
  });
  const streamerMesh = makeMesh('hero_balloon_streamer', streamerGeo, matFoil);
  swayPivot.add(streamerMesh);
  streamerGeo.dispose();

  // Festive Front Decal on Hero Balloon
  const matPartyDecal = makeCanvasDecal('mat_balloon_party_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFE28A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    const dots = [[0.26, 0.28, '#FFE28A'], [0.74, 0.28, '#7AD7F0'], [0.24, 0.72, '#FF8A80'], [0.76, 0.72, '#FFE28A']];
    for (const [dx, dy, col] of dots) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(w * dx, h * dy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF9E8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARTY!', w * 0.5, h * 0.52, w * 0.64);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.12
  });
  mountSurfaceDecal('hero_balloon_front_decal', heroMesh, matPartyDecal, [L.rHero * 1.05, L.rHero * 1.05], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.032 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: swayPivot
  });

  // Top-Down & Back-3/4 Polish on Hero Balloon
  const crownStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.034 * S], [0.011 * S, 0.011 * S], [0.034 * S, 0.008 * S], [0.016 * S, -0.008 * S],
    [0.022 * S, -0.030 * S], [0, -0.016 * S], [-0.022 * S, -0.030 * S], [-0.016 * S, -0.008 * S],
    [-0.034 * S, 0.008 * S], [-0.011 * S, 0.011 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const crownStar = makeMesh('hero_balloon_crown_star', crownStarGeo, matFoil);
  crownStar.rotation.x = -Math.PI * 0.5;
  crownStar.position.set(0, heroLocalY + L.heroH - 0.005 * S, 0);
  swayPivot.add(crownStar);
  crownStarGeo.dispose();

  const dotGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const backDots = [
    [0, heroLocalY + 0.07 * S, -L.rHero * 0.95],
    [-L.rHero * 0.62, heroLocalY + 0.02 * S, -L.rHero * 0.72],
    [L.rHero * 0.64, heroLocalY + 0.09 * S, -L.rHero * 0.66]
  ];
  for (let di = 0; di < backDots.length; di++) {
    const dMesh = makeMesh(`hero_balloon_back_dot_${di + 1}`, dotGeo, di === 0 ? matFoil : matRibbon);
    dMesh.position.set(backDots[di][0], backDots[di][1], backDots[di][2]);
    dMesh.scale.set(1.0, 1.0, 0.45);
    swayPivot.add(dMesh);
  }
  dotGeo.dispose();

  // 3. Companion Balloons (Structure Knob: single | trio | bouquet_5)
  const companionSpecs = [
    {
      name: 'star_left',
      kind: 'star',
      r: 0.16 * S,
      h: 0.16 * S,
      pos: [-0.31 * S, heroLocalY - 0.18 * S, 0.16 * S],
      rot: [0.06, 0.38, 0.14],
      mat: matFoil
    },
    {
      name: 'latex_right',
      kind: 'latex',
      r: 0.175 * S,
      h: 0.22 * S,
      pos: [0.34 * S, heroLocalY - 0.17 * S, -0.16 * S],
      rot: [-0.08, -0.35, -0.14],
      mat: matCompA
    },
    {
      name: 'latex_front_r',
      kind: 'latex',
      r: 0.155 * S,
      h: 0.195 * S,
      pos: [0.25 * S, heroLocalY - 0.36 * S, 0.24 * S],
      rot: [0.10, 0.25, -0.10],
      mat: matCompB
    },
    {
      name: 'star_back_l',
      kind: 'star',
      r: 0.145 * S,
      h: 0.145 * S,
      pos: [-0.24 * S, heroLocalY - 0.38 * S, -0.24 * S],
      rot: [-0.08, -0.45, 0.12],
      mat: matCompA
    }
  ];

  const activeCompanions = L.balloonCountNum === 5 ? companionSpecs : (L.balloonCountNum === 3 ? companionSpecs.slice(0, 2) : []);
  for (let ci = 0; ci < activeCompanions.length; ci++) {
    const spec = activeCompanions[ci];
    const [bx, by, bz] = spec.pos;
    const bGeo = spec.kind === 'star' ? createStarFoilGeo(spec.r) : createLatexBalloonGeo(spec.r, spec.h);
    const bMesh = markNamedPart(makeMesh(`companion_balloon_${spec.name}`, bGeo, spec.mat));
    bMesh.position.set(bx, by, bz);
    bMesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    swayPivot.add(bMesh);
    bGeo.dispose();

    const neckOffset = spec.kind === 'star' ? spec.r * 0.72 : spec.h * 0.94;
    const cNeckY = by - neckOffset;
    const cLip = makeMesh(`companion_lip_${spec.name}`, neckLipGeo, spec.mat);
    cLip.position.set(bx, cNeckY, bz);
    swayPivot.add(cLip);

    const cTie = makeMesh(`companion_tie_${spec.name}`, tieBandGeo, matRibbon);
    cTie.rotation.x = Math.PI * 0.5;
    cTie.position.set(bx, cNeckY - 0.005 * S, bz);
    swayPivot.add(cTie);

    const cStrPts = [
      [0, -0.012 * S, 0],
      [bx * 0.34, cNeckY * 0.36, bz * 0.34],
      [bx * 0.74, cNeckY * 0.72, bz * 0.74],
      [bx, cNeckY + 0.012 * S, bz]
    ];
    const cStrGeo = makeTaperedTube(cStrPts, 0.0045 * S, lodSeg(14, 10), 6, {
      profile: 'ribbon',
      aspect: 1.8,
      normalHint: [0, 0, 1]
    });
    const cStrMesh = makeMesh(`companion_string_${spec.name}`, cStrGeo, matRibbon);
    swayPivot.add(cStrMesh);
    cStrGeo.dispose();
  }

  neckLipGeo.dispose();
  tieBandGeo.dispose();

  // 4. Optional Tassel Garland & Fairy-Light Beads (Structure Knob: hasTasselGarland)
  if (L.hasTasselGarland) {
    const tasselGeo = makeLatheProfile([
      [0, -0.072 * S],
      [0.026 * S, -0.072 * S],
      [0.019 * S, -0.032 * S],
      [0.010 * S, 0],
      [0, 0]
    ], lodSeg(12, 8));
    const capGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const beadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const tasselMats = [matFoil, matCompA, matHero, matCompB];

    for (let ti = 0; ti < 4; ti++) {
      const frac = 0.24 + ti * 0.18;
      const ty = heroNeckY * frac;
      const tx = (ti % 2 === 0 ? 1 : -1) * 0.015 * S;
      const tz = (ti % 2 === 0 ? 1 : -1) * 0.010 * S;

      const tSkirt = makeMesh(`ribbon_tassel_${ti + 1}`, tasselGeo, tasselMats[ti % tasselMats.length]);
      tSkirt.position.set(tx, ty, tz);
      tSkirt.rotation.set(0.06 * (ti % 2 === 0 ? 1 : -1), ti * 0.8, 0.08 * (ti % 2 === 0 ? -1 : 1));
      swayPivot.add(tSkirt);

      const tCap = makeMesh(`ribbon_tassel_cap_${ti + 1}`, capGeo, matBrass);
      tCap.position.set(tx, ty + 0.004 * S, tz);
      swayPivot.add(tCap);

      const fBead = makeMesh(`ribbon_fairy_led_${ti + 1}`, beadGeo, matLed, false);
      fBead.position.set(tx * 0.6, ty + 0.045 * S, tz * 0.6 + 0.008 * S);
      swayPivot.add(fBead);
    }
    tasselGeo.dispose();
    capGeo.dispose();
    beadGeo.dispose();
  }
  ledCoreGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', swayPivot, [0, heroLocalY + L.heroH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rWeight + 0.14 * S, 0, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(weightGroup, {
    name: 'col_balloon_weight',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayPivot, {
    name: 'col_balloon_canopy',
    type: 'capsule',
    parentNode: swayPivot,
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