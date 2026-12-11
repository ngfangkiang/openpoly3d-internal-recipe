// Asset: giant_rubber_ducky | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 25.6m harbor rubber ducky landmark on a stepped maritime pontoon plinth.
// Vinyl-chibi G2 massing, sculpted bill/wings/tail, jaunty sailor cap, floodlights & 512px plaque.

export const meta = {
  id: 'giant_rubber_ducky',
  name: 'Giant Rubber Ducky Harbor Landmark',
  pack: 'city_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16D_world_landmark',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 11.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['world_landmark', 'night_beacon', 'harbor_monument'],
  sceneTags: ['landmark', 'monument', 'duck', 'rubber_ducky', 'harbor', 'city', 'vinyl', 'waterfront'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'bubblegum_pink', 'mint_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.90,
      max: 1.12,
      step: 0.02
    },
    hasSailorGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloodlights: {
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
      min: 0.92,
      max: 1.08,
      step: 0.04
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Harbor Ducky',
      values: { colorway: 'classic_yellow', accentColor: '', headRatio: 1.0, hasSailorGear: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Mint Ducky',
      values: { colorway: 'mint_harbor', accentColor: '', headRatio: 0.92, hasSailorGear: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
    },
    grand_max: {
      label: 'Grand Festival Ducky',
      values: { colorway: 'classic_yellow', accentColor: '', headRatio: 1.10, hasSailorGear: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
    },
    night_or_state: {
      label: 'Neon Harbor Night Ducky',
      values: { colorway: 'bubblegum_pink', accentColor: '#00E5FF', headRatio: 1.02, hasSailorGear: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unadorned Pink Pop Ducky',
      values: { colorway: 'bubblegum_pink', accentColor: '#FF9E2C', headRatio: 1.06, hasSailorGear: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_promenade_pier',
    'inflatable_flamingo_float',
    'waterfront_ferry_terminal',
    'coastal_lighthouse_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    buildStylizedEye, placeOnPlinth, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'bubblegum_pink', 'mint_harbor'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headRatio = clamp(options.headRatio, 0.90, 1.12, 1.0);
  const hasSailorGear = options.hasSailorGear !== undefined ? Boolean(options.hasSailorGear) : true;
  const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.92, 1.08, 1.0);

  setAppliedOptions({ colorway, accentColor, headRatio, hasSailorGear, hasFloodlights, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_yellow: { vinyl: '#FFD028', bill: '#FF6B1A', blush: '#FF8A80', hull: '#3A414A', deck: '#9C6B3F', ribbon: '#2F6FD6', glow: '#FF9E2C' },
    bubblegum_pink: { vinyl: '#FF7EB3', bill: '#FF5A4E', blush: '#FF5277', hull: '#343A4A', deck: '#8E6856', ribbon: '#00B8D4', glow: '#00E5FF' },
    mint_harbor:    { vinyl: '#6EE2C8', bill: '#FF7A29', blush: '#FF968A', hull: '#323E48', deck: '#A67B51', ribbon: '#C93B4B', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    headRatio,
    smoothness: clamp(roleProfile && roleProfile.smoothness, 2.25, 2.55, 2.38),
    rWaterSkirt: 10.6 * S,
    waterSkirtH: 0.46 * S,
    hullW: 15.8 * S,
    hullH: 1.32 * S,
    hullD: 19.2 * S,
    deckW: 14.6 * S,
    deckH: 0.66 * S,
    deckD: 18.0 * S,
    deckTopY: 2.36 * S,
    bodyLen: 15.6 * S,
    bodyHalfW: 6.7 * S,
    bodyMidY: 7.4 * S,
    neckBaseY: 12.1 * S,
    neckTopY: 15.6 * S,
    neckZ: 3.55 * S,
    rHead: 4.35 * S * headRatio,
    headY: (18.6 + (headRatio - 1.0) * 1.6) * S,
    headZ: 3.85 * S,
    rEye: 0.84 * S * headRatio
  });

  const matVinyl = makeMat('mat_duck_vinyl', 'primary_surface', {
    color: pal.vinyl, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.32, clearcoatRoughness: 0.28, aoMode: 'warm'
  });
  const matBill = makeMat('mat_duck_bill', 'organic_skin', {
    color: pal.bill, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.28, clearcoatRoughness: 0.28, aoMode: 'warm'
  });
  const matBlush = makeMat('mat_duck_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matHull = makeMat('mat_duck_hull', 'metal_hardware', {
    color: pal.hull, roughness: 0.56, metalness: 0.46, hdrMetalness: 0.80,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_duck_deck', 'wood_natural', {
    color: pal.deck, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_duck_rubber', 'secondary_trim', {
    color: '#2A2F38', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_duck_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_duck_water', 'secondary_trim', {
    color: '#2E7EA6', roughness: 0.16, metalness: 0.12
  });
  const matCanvas = makeMat('mat_duck_canvas', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_duck_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBuoy = makeMat('mat_duck_buoy', 'secondary_trim', {
    color: '#D93B3B', roughness: 0.48, metalness: 0.04
  });
  const matGlow = makeMat('mat_duck_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_duck_vinyl) matByName.mat_duck_vinyl.color.set(p.vinyl);
    if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
    if (matByName.mat_duck_blush) matByName.mat_duck_blush.color.set(p.blush);
    if (matByName.mat_duck_hull) matByName.mat_duck_hull.color.set(p.hull);
    if (matByName.mat_duck_deck) matByName.mat_duck_deck.color.set(p.deck);
    if (matByName.mat_duck_ribbon) matByName.mat_duck_ribbon.color.set(p.ribbon);
    if (matByName.mat_duck_glow) {
      matByName.mat_duck_glow.color.set(gHex);
      setDayEmissive(matByName.mat_duck_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_duck_glow, gHex, 1.65);
    }
  });

  function makeOvalSection(rx, ry, seg = 16, flatBot = 0.0) {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      const x = Math.cos(a) * rx;
      let y = Math.sin(a) * ry;
      if (y < 0 && flatBot > 0) y *= (1.0 - flatBot);
      pts.push([x, y]);
    }
    return pts;
  }

  // --- 1. Harbor Pontoon Plinth & Waterline Wake ---
  const pontoonGroup = makeGroup('duck_pontoon_group');
  animGroup.add(pontoonGroup);

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rWaterSkirt, 0],
    [L.rWaterSkirt * 0.96, L.waterSkirtH * 0.45],
    [L.rWaterSkirt * 0.86, L.waterSkirtH],
    [0, L.waterSkirtH]
  ], 24, [1.0, 1.0, 1.14]);
  const waterSkirt = markNamedPart(makeMesh('duck_water_skirt', skirtGeo, matWater));
  pontoonGroup.add(waterSkirt);
  skirtGeo.dispose();

  const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.24 * S, 2, L.smoothness, 0.96));
  const hullMesh = markNamedPart(makeMesh('duck_pontoon_hull', hullGeo, matHull));
  hullMesh.position.set(0, L.waterSkirtH + L.hullH * 0.5 - 0.06 * S, 0);
  pontoonGroup.add(hullMesh);
  hullGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.16 * S, 2, L.smoothness);
  const deckMesh = markNamedPart(makeMesh('duck_pontoon_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
  pontoonGroup.add(deckMesh);
  deckGeo.dispose();

  const trimCapGeo = makeRoundedBox(L.deckW + 0.36 * S, 0.22 * S, L.deckD + 0.36 * S, 0.07 * S, 1, 2.5);
  const trimCap = makeMesh('duck_pontoon_gunwale', trimCapGeo, matBrass);
  trimCap.position.set(0, L.deckTopY - L.deckH + 0.08 * S, 0);
  pontoonGroup.add(trimCap);
  trimCapGeo.dispose();

  const entryGeo = makeRecessedPanel(3.1 * S, 1.68 * S, 0.82 * S, 0.32 * S, 0.50 * S, 0.06 * S);
  const entryVestibule = markNamedPart(makeMesh('duck_entry_vestibule', entryGeo, matHull));
  entryVestibule.position.set(0, L.waterSkirtH + 0.88 * S, L.hullD * 0.5 + 0.08 * S);
  pontoonGroup.add(entryVestibule);
  entryGeo.dispose();

  const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.4 * S, 1.24 * S, 0.44 * S, 0.08 * S, 2, 2.4));
  const plaquePedestal = markNamedPart(makeMesh('duck_plaque_pedestal', plaqueBaseGeo, matHull));
  plaquePedestal.position.set(4.1 * S, L.deckTopY + 0.56 * S, L.deckD * 0.5 - 0.85 * S);
  pontoonGroup.add(plaquePedestal);
  plaqueBaseGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_duck_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR DUCK NO. 01', w * 0.5, h * 0.40, w - 76);
    ctx2d.fillStyle = '#EAE4D8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('WATERFRONT MONUMENT', w * 0.5, h * 0.72, w - 96);
  }, {
    width: 512, height: 192,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('duck_harbor_plaque', plaquePedestal, matPlaque, [2.85 * S, 0.88 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.020 * S,
    parent: pontoonGroup
  });

  const rearHatchGeo = makeRecessedPanel(2.4 * S, 1.15 * S, 0.54 * S, 0.22 * S, 0.28 * S, 0.05 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('duck_rear_hatch', rearHatchGeo, matHull));
  rearHatch.position.set(0, L.waterSkirtH + 0.76 * S, -L.hullD * 0.5 - 0.05 * S);
  pontoonGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const fenderGeo = makeRoundedBox(0.56 * S, 0.68 * S, 2.4 * S, 0.14 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const [fi, fz] of [-5.8, 0, 5.8].entries()) {
      const fender = makeMesh(`duck_fender_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, fenderGeo, matRubber);
      fender.position.set(sx * (L.hullW * 0.5 + 0.14 * S), L.waterSkirtH + L.hullH * 0.48, fz * S);
      pontoonGroup.add(fender);
    }
  }
  fenderGeo.dispose();

  const rBollard = 0.36 * S;
  const bollardGeo = makeLatheProfile([
    [0, 0],
    [rBollard * 1.25, 0],
    [rBollard * 1.18, 0.18 * S],
    [rBollard * 0.78, 0.24 * S],
    [rBollard * 0.74, 0.88 * S],
    [rBollard * 1.05, 0.94 * S],
    [rBollard * 0.95, 1.12 * S],
    [0, 1.12 * S]
  ], 14);
  for (const [bi, [bx, bz]] of [[-0.44, 0.44], [0.44, 0.44], [-0.44, -0.44], [0.44, -0.44]].entries()) {
    const bol = makeMesh(`duck_bollard_${bi + 1}`, bollardGeo, matBrass);
    bol.position.set(bx * L.deckW, L.deckTopY - 0.04 * S, bz * L.deckD);
    pontoonGroup.add(bol);
  }
  bollardGeo.dispose();

  const navSideGeo = makeRoundedBox(0.16 * S, 0.16 * S, 5.4 * S, 0.04 * S, 1, 2.5);
  const navEndGeo = makeRoundedBox(4.2 * S, 0.16 * S, 0.16 * S, 0.04 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`duck_nav_strip_${sx > 0 ? 'l' : 'r'}`, navSideGeo, matGlow, false);
    strip.position.set(sx * (L.deckW * 0.5 + 0.06 * S), L.deckTopY - 0.18 * S, 0);
    pontoonGroup.add(strip);
  }
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`duck_nav_strip_${sz > 0 ? 'f' : 'b'}`, navEndGeo, matGlow, false);
    strip.position.set(0, L.deckTopY - 0.18 * S, sz * (L.deckD * 0.5 + 0.06 * S));
    pontoonGroup.add(strip);
  }
  navSideGeo.dispose();
  navEndGeo.dispose();

  // --- 2. Primary Sculpted Vinyl Duck Body, Tail & Wings ---
  const bodyPath = [
    [0, 7.6 * S, -7.8 * S],
    [0, 6.9 * S, -5.6 * S],
    [0, 6.8 * S, -2.4 * S],
    [0, 7.1 * S,  1.2 * S],
    [0, 7.8 * S,  4.8 * S],
    [0, 8.2 * S,  7.5 * S]
  ];
  const bodyStations = [
    { t: 0.00, profile: makeOvalSection(1.4 * S, 1.1 * S, 18, 0.12) },
    { t: 0.14, profile: makeOvalSection(4.8 * S, 3.8 * S, 18, 0.18) },
    { t: 0.36, profile: makeOvalSection(6.6 * S, 5.1 * S, 18, 0.22) },
    { t: 0.62, profile: makeOvalSection(6.7 * S, 5.3 * S, 18, 0.22) },
    { t: 0.84, profile: makeOvalSection(5.4 * S, 4.9 * S, 18, 0.18) },
    { t: 0.96, profile: makeOvalSection(2.8 * S, 2.7 * S, 18, 0.12) },
    { t: 1.00, profile: makeOvalSection(0.6 * S, 0.6 * S, 18, 0.05) }
  ];
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 26, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('duck_body_main', bodyGeo, matVinyl));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [6.15 * S, 0],
    [6.25 * S, 0.45 * S],
    [5.85 * S, 0.92 * S],
    [0, 0.92 * S]
  ], 24, [1.0, 1.0, 1.18]);
  const collarRing = makeMesh('duck_base_collar', collarGeo, matVinyl);
  collarRing.position.set(0, L.deckTopY - 0.10 * S, -0.2 * S);
  animGroup.add(collarRing);
  collarGeo.dispose();

  const tailPath = [
    [0, 8.2 * S, -6.2 * S],
    [0, 9.6 * S, -8.3 * S],
    [0, 11.4 * S, -9.8 * S],
    [0, 12.6 * S, -10.5 * S]
  ];
  const tailStations = [
    { t: 0.00, profile: makeOvalSection(3.6 * S, 2.6 * S, 14, 0.15) },
    { t: 0.35, profile: makeOvalSection(2.8 * S, 2.0 * S, 14, 0.12) },
    { t: 0.72, profile: makeOvalSection(1.5 * S, 1.15 * S, 14, 0.08) },
    { t: 1.00, profile: makeOvalSection(0.32 * S, 0.28 * S, 14, 0.0) }
  ];
  const tailGeo = makeLoftSurface(tailPath, tailStations, {
    tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const tailMesh = markNamedPart(makeMesh('duck_tail_wedge', tailGeo, matVinyl));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tailPlumeGeo = makeSmoothBlob(1.35 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.65, scaleY: 0.85, scaleZ: 1.45, seed: 21 });
  for (const sx of [-1, 1]) {
    const plume = makeMesh(`duck_tail_plume_${sx > 0 ? 'l' : 'r'}`, tailPlumeGeo, matVinyl);
    plume.position.set(sx * 1.45 * S, 9.9 * S, -8.2 * S);
    plume.rotation.set(0.55, sx * -0.28, sx * -0.18);
    animGroup.add(plume);
  }
  tailPlumeGeo.dispose();

  for (const sx of [-1, 1]) {
    const wingPath = [
      [sx * 5.85 * S, 8.0 * S,  2.8 * S],
      [sx * 6.95 * S, 7.8 * S,  0.2 * S],
      [sx * 6.75 * S, 8.2 * S, -3.1 * S],
      [sx * 5.35 * S, 8.9 * S, -5.6 * S]
    ];
    const wingStations = [
      { t: 0.00, profile: makeOvalSection(0.55 * S, 1.35 * S, 12, 0.0) },
      { t: 0.25, profile: makeOvalSection(1.25 * S, 2.75 * S, 12, 0.0) },
      { t: 0.62, profile: makeOvalSection(1.18 * S, 2.55 * S, 12, 0.0) },
      { t: 0.88, profile: makeOvalSection(0.75 * S, 1.65 * S, 12, 0.0) },
      { t: 1.00, profile: makeOvalSection(0.24 * S, 0.55 * S, 12, 0.0) }
    ];
    const wingGeo = makeLoftSurface(wingPath, wingStations, {
      tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const wingMesh = markNamedPart(makeMesh(`duck_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matVinyl));
    animGroup.add(wingMesh);
    wingGeo.dispose();

    const featherTipGeo = makeSmoothBlob(0.82 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.55, scaleY: 0.72, scaleZ: 1.55, seed: 33 });
    for (const [ti, [ty, tz]] of [[8.4, -4.7], [9.3, -5.1]].entries()) {
      const tip = makeMesh(`duck_wing_tip_${sx > 0 ? 'l' : 'r'}_${ti + 1}`, featherTipGeo, matVinyl);
      tip.position.set(sx * (5.85 - ti * 0.25) * S, ty * S, tz * S);
      tip.rotation.set(0.22 + ti * 0.16, sx * -0.30, 0);
      animGroup.add(tip);
    }
    featherTipGeo.dispose();
  }

  // Asymmetric rear-left brass inflatable air valve
  const rValve = 0.62 * S;
  const valveBaseGeo = makeLatheProfile([
    [0, 0],
    [rValve * 1.15, 0],
    [rValve * 1.05, 0.22 * S],
    [rValve * 0.78, 0.26 * S],
    [rValve * 0.78, 0.44 * S],
    [0, 0.44 * S]
  ], 16);
  const valveBase = markNamedPart(makeMesh('duck_air_valve_base', valveBaseGeo, matBrass));
  valveBase.position.set(4.15 * S, 4.95 * S, -5.65 * S);
  valveBase.rotation.set(-0.92, 0.56, -0.45);
  animGroup.add(valveBase);
  valveBaseGeo.dispose();

  const valveCapGeo = makeRoundedBox(0.56 * S, 0.26 * S, 0.56 * S, 0.08 * S, 1, 2.3);
  const valveCap = makeMesh('duck_air_valve_cap', valveCapGeo, matRubber);
  valveCap.position.set(4.42 * S, 5.14 * S, -5.92 * S);
  valveCap.rotation.set(-0.92, 0.56, -0.45);
  animGroup.add(valveCap);
  valveCapGeo.dispose();

  // --- 3. Sculpted Neck, Oversized Vinyl Head, Bill, Eyes & Crown ---
  const neckGeo = makeLatheProfile([
    [0, 0],
    [3.85 * S, 0],
    [3.35 * S, 1.35 * S],
    [2.92 * S * headRatio, 2.85 * S],
    [3.10 * S * headRatio, 3.95 * S],
    [0, 3.95 * S]
  ], 20, [1.02, 1.0, 1.06]);
  const neckMesh = markNamedPart(makeMesh('duck_neck_collar', neckGeo, matVinyl));
  neckMesh.position.set(0, L.neckBaseY, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 24, hSeg: 18, amp: 0.022, freq: 2.0,
    scaleX: 1.04, scaleY: 0.96, scaleZ: 1.08, seed: 11
  });
  const headMesh = markNamedPart(makeMesh('duck_head_cranium', headGeo, matVinyl));
  headMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const billUpperPath = [
    [0, L.headY - 0.55 * S * headRatio, L.headZ + 3.05 * S * headRatio],
    [0, L.headY - 0.72 * S * headRatio, L.headZ + 4.85 * S * headRatio],
    [0, L.headY - 0.58 * S * headRatio, L.headZ + 6.65 * S * headRatio],
    [0, L.headY - 0.36 * S * headRatio, L.headZ + 7.55 * S * headRatio]
  ];
  const billUpperStations = [
    { t: 0.00, profile: makeOvalSection(2.05 * S * headRatio, 1.15 * S * headRatio, 16, 0.35) },
    { t: 0.40, profile: makeOvalSection(2.38 * S * headRatio, 0.92 * S * headRatio, 16, 0.45) },
    { t: 0.80, profile: makeOvalSection(1.92 * S * headRatio, 0.58 * S * headRatio, 16, 0.40) },
    { t: 1.00, profile: makeOvalSection(0.65 * S * headRatio, 0.24 * S * headRatio, 16, 0.20) }
  ];
  const billUpperGeo = makeLoftSurface(billUpperPath, billUpperStations, {
    tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const billUpper = markNamedPart(makeMesh('duck_bill_upper', billUpperGeo, matBill));
  animGroup.add(billUpper);
  billUpperGeo.dispose();

  const billLowerPath = [
    [0, L.headY - 1.32 * S * headRatio, L.headZ + 2.95 * S * headRatio],
    [0, L.headY - 1.48 * S * headRatio, L.headZ + 4.55 * S * headRatio],
    [0, L.headY - 1.24 * S * headRatio, L.headZ + 6.15 * S * headRatio]
  ];
  const billLowerStations = [
    { t: 0.00, profile: makeOvalSection(1.65 * S * headRatio, 0.68 * S * headRatio, 14, 0.15) },
    { t: 0.55, profile: makeOvalSection(1.52 * S * headRatio, 0.52 * S * headRatio, 14, 0.15) },
    { t: 1.00, profile: makeOvalSection(0.55 * S * headRatio, 0.22 * S * headRatio, 14, 0.10) }
  ];
  const billLowerGeo = makeLoftSurface(billLowerPath, billLowerStations, {
    tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const billLower = markNamedPart(makeMesh('duck_bill_lower', billLowerGeo, matBill));
  animGroup.add(billLower);
  billLowerGeo.dispose();

  const nostrilGeo = makeSmoothBlob(0.18 * S * headRatio, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.75, scaleY: 0.55, scaleZ: 1.35, seed: 5 });
  for (const sx of [-1, 1]) {
    const nostril = makeMesh(`duck_nostril_${sx > 0 ? 'l' : 'r'}`, nostrilGeo, matRubber);
    nostril.position.set(sx * 0.72 * S * headRatio, L.headY - 0.16 * S * headRatio, L.headZ + 5.15 * S * headRatio);
    nostril.rotation.y = sx * 0.22;
    animGroup.add(nostril);
  }
  nostrilGeo.dispose();

  const blushGeo = makeSmoothBlob(0.88 * S * headRatio, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.35, seed: 9 });
  for (const sx of [-1, 1]) {
    const eye = buildStylizedEye(`duck_eye_${sx > 0 ? 'l' : 'r'}`, {
      radius: L.rEye,
      irisColor: '#1B2432',
      scleraColor: '#FFFFFF',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.55,
      showLash: true,
      skinMat: matVinyl
    });
    eye.group.position.set(
      sx * 2.18 * S * headRatio,
      L.headY + 0.82 * S * headRatio,
      L.headZ + 3.68 * S * headRatio
    );
    eye.group.rotation.set(-0.08, sx * 0.44, 0);
    animGroup.add(eye.group);

    const blush = makeMesh(`duck_blush_${sx > 0 ? 'l' : 'r'}`, blushGeo, matBlush);
    blush.position.set(
      sx * 2.75 * S * headRatio,
      L.headY - 0.42 * S * headRatio,
      L.headZ + 3.35 * S * headRatio
    );
    blush.rotation.set(0.05, sx * 0.56, 0);
    animGroup.add(blush);
  }
  blushGeo.dispose();

  const headTopY = L.headY + L.rHead * 0.94;
  const tuft1Geo = makeTaperedTube([
    [0.0, headTopY - 0.35 * S, L.headZ + 0.15 * S],
    [0.12 * S, headTopY + 0.65 * S, L.headZ - 0.15 * S],
    [0.24 * S, headTopY + 1.25 * S, L.headZ - 0.95 * S]
  ], [0.58 * S, 0.42 * S, 0.14 * S], 10, 10, { capEnds: true });
  const tuft2Geo = makeTaperedTube([
    [-0.18 * S, headTopY - 0.35 * S, L.headZ - 0.35 * S],
    [-0.32 * S, headTopY + 0.42 * S, L.headZ - 0.85 * S],
    [-0.45 * S, headTopY + 0.85 * S, L.headZ - 1.55 * S]
  ], [0.46 * S, 0.32 * S, 0.12 * S], 8, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('duck_crown_tuft_1', tuft1Geo, matVinyl)));
  animGroup.add(makeMesh('duck_crown_tuft_2', tuft2Geo, matVinyl));
  tuft1Geo.dispose();
  tuft2Geo.dispose();

  // --- 4. Optional Jaunty Sailor Cap, Lifebuoy & Anchor Chains (Macro Asymmetry) ---
  let beaconY = headTopY + 1.55 * S;
  let beaconX = 0;
  let beaconZ = L.headZ - 0.25 * S;

  if (hasSailorGear) {
    const capGroup = makeGroup('duck_sailor_cap_group');
    capGroup.position.set(0.65 * S * headRatio, headTopY - 0.18 * S, L.headZ + 0.12 * S);
    capGroup.rotation.set(-0.08, 0.12, -0.24);
    animGroup.add(capGroup);

    const capBrimGeo = makeLatheProfile([
      [0, 0],
      [2.65 * S * headRatio, 0],
      [2.85 * S * headRatio, 0.48 * S],
      [2.45 * S * headRatio, 0.92 * S],
      [0, 0.92 * S]
    ], 22);
    const capBrim = markNamedPart(makeMesh('duck_sailor_cap_brim', capBrimGeo, matCanvas));
    capGroup.add(capBrim);
    capBrimGeo.dispose();

    const capCrownGeo = makeLatheProfile([
      [0, 0.65 * S],
      [2.32 * S * headRatio, 0.65 * S],
      [2.58 * S * headRatio, 1.38 * S],
      [1.85 * S * headRatio, 1.92 * S],
      [0, 2.02 * S]
    ], 22);
    const capCrown = markNamedPart(makeMesh('duck_sailor_cap_crown', capCrownGeo, matCanvas));
    capGroup.add(capCrown);
    capCrownGeo.dispose();

    const capBandGeo = makeLatheProfile([
      [0, 0.42 * S],
      [2.56 * S * headRatio, 0.42 * S],
      [2.52 * S * headRatio, 0.96 * S],
      [0, 0.96 * S]
    ], 22);
    const capBand = makeMesh('duck_sailor_cap_band', capBandGeo, matRibbon);
    capGroup.add(capBand);
    capBandGeo.dispose();

    const capBadgeGeo = makeRoundedBox(0.58 * S, 0.46 * S, 0.18 * S, 0.06 * S, 1, 2.3);
    const capBadge = makeMesh('duck_sailor_cap_badge', capBadgeGeo, matBrass);
    capBadge.position.set(0, 0.70 * S, 2.54 * S * headRatio);
    capGroup.add(capBadge);
    capBadgeGeo.dispose();

    for (const [ri, rx] of [-0.36, 0.36].entries()) {
      const ribGeo = makeTaperedTube([
        [rx * S, 0.65 * S, -2.42 * S * headRatio],
        [(rx * 1.4) * S, -0.05 * S, -3.25 * S * headRatio],
        [(rx * 1.8) * S, -0.82 * S, -3.78 * S * headRatio]
      ], [0.24 * S, 0.28 * S, 0.32 * S], 8, 8, { profile: 'ribbon', aspect: 0.28, capEnds: true });
      const rib = makeMesh(`duck_sailor_ribbon_${ri + 1}`, ribGeo, matRibbon);
      capGroup.add(rib);
      ribGeo.dispose();
    }

    beaconX = 1.12 * S * headRatio;
    beaconY = headTopY + 2.38 * S;
    beaconZ = L.headZ - 0.04 * S;

    // Starboard pontoon lifesaver buoy ring (macro asymmetry)
    const rBuoy = 1.18 * S;
    const buoyGroup = makeGroup('duck_lifebuoy_group');
    buoyGroup.position.set(-L.deckW * 0.5 + 0.18 * S, L.deckTopY + 1.05 * S, 3.2 * S);
    buoyGroup.rotation.set(0, Math.PI * 0.5, 0.12);
    pontoonGroup.add(buoyGroup);

    const buoyRing = markNamedPart(makeMesh('duck_lifebuoy_ring', new THREE.TorusGeometry(rBuoy, 0.30 * S, 10, 20), matBuoy));
    buoyGroup.add(buoyRing);

    const buoyStrapGeo = makeRoundedBox(0.38 * S, 0.66 * S, 0.66 * S, 0.06 * S, 1, 2.4);
    for (let si = 0; si < 4; si++) {
      const ang = si * Math.PI * 0.5;
      const strap = makeMesh(`duck_lifebuoy_strap_${si + 1}`, buoyStrapGeo, matCanvas);
      strap.position.set(Math.cos(ang) * rBuoy, Math.sin(ang) * rBuoy, 0);
      strap.rotation.z = ang;
      buoyGroup.add(strap);
    }
    buoyStrapGeo.dispose();

    const buoyPost = makeStrutBetween('duck_lifebuoy_post',
      [-L.deckW * 0.5 + 0.36 * S, L.deckTopY - 0.05 * S, 3.2 * S],
      [-L.deckW * 0.5 + 0.24 * S, L.deckTopY + 1.95 * S, 3.2 * S],
      0.16 * S, matBrass, { embed: 0.06 * S, parent: pontoonGroup }
    );
    markNamedPart(buoyPost);

    // Bow mooring chain struts bridging bollards to bow hull
    for (const sx of [-1, 1]) {
      makeStrutBetween(`duck_anchor_chain_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.44 * L.deckW, L.deckTopY + 0.62 * S, 0.44 * L.deckD],
        [sx * 0.28 * L.deckW, L.deckTopY - 0.05 * S, 0.48 * L.deckD],
        0.11 * S, matBrass, { embed: 0.05 * S, parent: pontoonGroup }
      );
    }
  }

  // Aviation crown beacon mast & emissive sphere
  const mast = makeStrutBetween('duck_beacon_mast',
    [beaconX * 0.85, beaconY - 1.15 * S, beaconZ],
    [beaconX, beaconY, beaconZ],
    [0.12 * S, 0.08 * S], matBrass, { embed: 0.12 * S, parent: animGroup }
  );
  markNamedPart(mast);

  const beacon = markNamedPart(makeMesh('duck_aviation_beacon', new THREE.SphereGeometry(0.36 * S, 12, 8), matGlow, false));
  beacon.position.set(beaconX, beaconY + 0.24 * S, beaconZ);
  animGroup.add(beacon);

  // --- 5. Optional 4-Corner Harbor Floodlights ---
  if (hasFloodlights) {
    const stanchionGeo = makeRoundedBox(0.54 * S, 1.35 * S, 0.54 * S, 0.09 * S, 1, 2.4);
    const housingGeo = makeRoundedBox(0.84 * S, 0.52 * S, 0.68 * S, 0.08 * S, 1, 2.4);
    const lensGeo = new THREE.SphereGeometry(0.28 * S, 10, 8);
    for (const [fi, [fx, fz]] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]].entries()) {
      const post = makeMesh(`duck_floodlight_post_${fi + 1}`, stanchionGeo, matHull);
      placeOnPlinth(post, deckMesh, { xRatio: fx, zRatio: fz, margin: 0.65 * S, embed: 0.06 * S });
      pontoonGroup.add(post);

      const yaw = Math.atan2(-post.position.x, -post.position.z);
      const head = makeMesh(`duck_floodlight_head_${fi + 1}`, housingGeo, matBrass);
      head.position.set(post.position.x, post.position.y + 0.82 * S, post.position.z);
      head.rotation.set(-0.42 + (rand() - 0.5) * 0.06, yaw, 0);
      pontoonGroup.add(head);

      const lens = makeMesh(`duck_floodlight_lens_${fi + 1}`, lensGeo, matGlow, false);
      lens.position.set(
        head.position.x + Math.sin(yaw) * 0.26 * S,
        head.position.y + 0.14 * S,
        head.position.z + Math.cos(yaw) * 0.26 * S
      );
      pontoonGroup.add(lens);
    }
    stanchionGeo.dispose();
    housingGeo.dispose();
    lensGeo.dispose();
  }

  // --- 6. Standard Landmark Sockets & Analytical Colliders ---
  addSocket('front_entry', animGroup, [0, L.waterSkirtH, L.hullD * 0.5 + 0.65 * S], [0, 0, 0], {
    accepts: ['character_npc']
  });
  addSocket('roof_mount', animGroup, [beaconX, beaconY + 0.68 * S, beaconZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(pontoonGroup, { name: 'col_duck_pontoon', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(bodyMesh, { name: 'col_duck_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(headMesh, { name: 'col_duck_head', type: 'sphere', parentNode: animGroup, layer: 'architecture' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}