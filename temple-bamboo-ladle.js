// Asset: temple_bamboo_ladle | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese temple purification bamboo water ladle (hishaku) with hollow cup, sacred water, optional bamboo rest cradle, and shrine tassel.

export const meta = {
  id: 'temple_bamboo_ladle',
  name: 'Temple Bamboo Ladle',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_prop', 'collectible_pickup', 'customizable_colorway'],
  sceneTags: ['temple', 'shrine', 'bamboo', 'ladle', 'hishaku', 'feudal_japan', 'zen', 'water', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-handle grip point for character hand attachment',
    pickup_center: 'Center pickup anchor for shrine water-basin placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_kyoto',
      options: ['aged_kyoto', 'fresh_jade', 'lacquered_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.40,
      max: 0.70,
      step: 0.05
    },
    hasBambooRest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShrineTassel: {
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
      label: 'Kyoto Chozuya Ladle',
      values: { colorway: 'aged_kyoto', accentColor: '', handleLength: 0.54, hasBambooRest: true, hasShrineTassel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Fresh Bamboo Ladle',
      values: { colorway: 'fresh_jade', accentColor: '', handleLength: 0.40, hasBambooRest: false, hasShrineTassel: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Lacquered Shrine Ladle',
      values: { colorway: 'lacquered_shrine', accentColor: '', handleLength: 0.70, hasBambooRest: true, hasShrineTassel: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Purification Ladle',
      values: { colorway: 'aged_kyoto', accentColor: '#00E5FF', handleLength: 0.55, hasBambooRest: true, hasShrineTassel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tasseled Garden Ladle',
      values: { colorway: 'fresh_jade', accentColor: '#FF9E2C', handleLength: 0.60, hasBambooRest: false, hasShrineTassel: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_tsukubai_basin',
    'bamboo_water_spout',
    'shrine_wooden_ema_rack',
    'mossy_stone_garden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_kyoto', 'fresh_jade', 'lacquered_shrine'], 'aged_kyoto');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.40, 0.70, 0.54);
  const hasBambooRest = options.hasBambooRest !== undefined ? Boolean(options.hasBambooRest) : true;
  const hasShrineTassel = options.hasShrineTassel !== undefined ? Boolean(options.hasShrineTassel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasBambooRest, hasShrineTassel, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    aged_kyoto: {
      bamboo: '#C9A462',
      bambooInner: '#E4CFA0',
      rattan: '#6B4829',
      brass: '#D4A24C',
      silk: '#C93B4B',
      water: '#62C8D8',
      waterGlow: '#00E5FF',
      petal: '#FFB3C1',
      restBamboo: '#8C6E3B'
    },
    fresh_jade: {
      bamboo: '#6F9E54',
      bambooInner: '#CBE0A8',
      rattan: '#5B4631',
      brass: '#C9A558',
      silk: '#2F6FD6',
      water: '#56C5C5',
      waterGlow: '#4CF2E0',
      petal: '#FFF0F5',
      restBamboo: '#4E7A3C'
    },
    lacquered_shrine: {
      bamboo: '#8F2D28',
      bambooInner: '#D6B178',
      rattan: '#2E2624',
      brass: '#E6B84C',
      silk: '#E8A838',
      water: '#74D2E8',
      waterGlow: '#FF9E2C',
      petal: '#FFD166',
      restBamboo: '#3D2622'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_kyoto;
  const waterGlowHex = resolveHex(accentColor, pal.waterGlow);
  const silkHex = resolveHex(accentColor, pal.silk);

  const S = scaleVal;
  const rCup = 0.072 * S;
  const wallThick = 0.013 * S;
  const rCupInner = rCup - wallThick;
  const cupH = 0.122 * S;
  const floorThick = 0.016 * S;
  const handleLen = handleLength * S;
  const rHandle = 0.0155 * S;
  const restH = hasBambooRest ? 0.068 * S : 0.0;
  const rRail = 0.014 * S;
  const ladleBaseY = hasBambooRest ? (restH + rRail * 0.52) : 0.0;
  const cupX = handleLen * 0.36;
  const handleY = ladleBaseY + cupH * 0.56;
  const handleTailX = cupX - handleLen;
  const waterY = ladleBaseY + cupH * 0.74;

  const L = strictLayout({
    S, rCup, wallThick, rCupInner, cupH, floorThick,
    handleLen, rHandle, restH, rRail, ladleBaseY,
    cupX, handleY, handleTailX, waterY
  });

  const matBamboo = makeMat('mat_bamboo_primary', 'wood_natural', {
    color: pal.bamboo,
    roughness: Math.min(0.68, roleProfile.roughnessLadder.primary || 0.64),
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matBambooInner = makeMat('mat_bamboo_inner', 'wood_natural', {
    color: pal.bambooInner,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'wood'
  });
  const matRestBamboo = makeMat('mat_rest_bamboo', 'wood_natural', {
    color: pal.restBamboo,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matRattan = makeMat('mat_rattan_wrap', 'cloth_accent', {
    color: pal.rattan,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilk = makeMat('mat_silk_cord', 'cloth_accent', {
    color: silkHex,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWater = makeMat('mat_water_sacred', 'emissive_core', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    emissive: waterGlowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.08,
    nightEmissive: waterGlowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matPetal = makeMat('mat_blossom_petal', 'organic_skin', {
    color: pal.petal,
    roughness: 0.44,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_kyoto;
    const wGlow = rHex(applied.accentColor, p.waterGlow);
    const sHex = rHex(applied.accentColor, p.silk);
    if (matByName.mat_bamboo_primary) matByName.mat_bamboo_primary.color.set(p.bamboo);
    if (matByName.mat_bamboo_inner) matByName.mat_bamboo_inner.color.set(p.bambooInner);
    if (matByName.mat_rest_bamboo) matByName.mat_rest_bamboo.color.set(p.restBamboo);
    if (matByName.mat_rattan_wrap) matByName.mat_rattan_wrap.color.set(p.rattan);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(sHex);
    if (matByName.mat_blossom_petal) matByName.mat_blossom_petal.color.set(p.petal);
    if (matByName.mat_water_sacred) {
      matByName.mat_water_sacred.color.set(p.water);
      setDayEmissive(matByName.mat_water_sacred, p.water, 0.08);
      setNightEmissive(matByName.mat_water_sacred, wGlow, 0.95);
    }
  });

  // 1. Hollow Bamboo Cup (double-walled lathe with bamboo node ridge)
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.88, 0],
    [L.rCup * 0.98, 0.012 * S],
    [L.rCup * 1.04, L.cupH * 0.24],
    [L.rCup * 0.99, L.cupH * 0.30],
    [L.rCup * 1.01, L.cupH * 0.68],
    [L.rCup * 0.98, L.cupH - 0.008 * S],
    [L.rCup * 0.92, L.cupH],
    [L.rCupInner + 0.003 * S, L.cupH],
    [L.rCupInner, L.cupH - 0.008 * S],
    [L.rCupInner * 0.97, L.floorThick + 0.006 * S],
    [L.rCupInner * 0.85, L.floorThick],
    [0, L.floorThick]
  ], 20);
  const cupMesh = markNamedPart(makeMesh('ladle_cup_body', cupGeo, matBamboo));
  cupMesh.position.set(L.cupX, L.ladleBaseY, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // Inner pale bamboo liner ring at the top lip
  const lipRingGeo = makeLatheProfile([
    [L.rCupInner * 0.99, L.cupH - 0.006 * S],
    [L.rCup * 0.93, L.cupH - 0.004 * S],
    [L.rCup * 0.92, L.cupH + 0.003 * S],
    [L.rCupInner * 0.99, L.cupH + 0.002 * S]
  ], 18);
  const lipRing = makeMesh('ladle_cup_inner_lip', lipRingGeo, matBambooInner);
  lipRing.position.set(L.cupX, L.ladleBaseY, 0);
  animGroup.add(lipRing);
  lipRingGeo.dispose();

  // Brass reinforcement bands around the cup
  const brassBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCup * 0.99, 0],
    [L.rCup * 1.045, 0.003 * S],
    [L.rCup * 1.045, 0.011 * S],
    [L.rCup * 0.99, 0.014 * S]
  ], 18));
  const topBand = markNamedPart(makeMesh('ladle_cup_rim_band', brassBandGeo, matBrass));
  topBand.position.set(L.cupX, L.ladleBaseY + L.cupH * 0.82, 0);
  animGroup.add(topBand);

  const botBand = makeMesh('ladle_cup_base_band', brassBandGeo, matBrass);
  botBand.position.set(L.cupX, L.ladleBaseY + L.cupH * 0.14, 0);
  animGroup.add(botBand);
  brassBandGeo.dispose();

  // Sacred spring water inside the hollow cup (opaque glossy with meniscus)
  const waterGeo = makeLatheProfile([
    [0, L.floorThick + 0.005 * S],
    [L.rCupInner * 0.95, L.floorThick + 0.005 * S],
    [L.rCupInner * 0.96, L.waterY - L.ladleBaseY + 0.003 * S],
    [L.rCupInner * 0.80, L.waterY - L.ladleBaseY],
    [0, L.waterY - L.ladleBaseY - 0.001 * S]
  ], 18);
  const waterMesh = markNamedPart(makeMesh('ladle_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(L.cupX, L.ladleBaseY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Floating sakura/temple blossom petals on water surface
  const petalPts = [
    [0, -0.014 * S], [0.011 * S, -0.004 * S], [0.009 * S, 0.011 * S],
    [0.002 * S, 0.007 * S], [0, 0.012 * S], [-0.002 * S, 0.007 * S],
    [-0.009 * S, 0.011 * S], [-0.011 * S, -0.004 * S]
  ];
  const petalGeo = makeBeveledExtrude(petalPts, 0.0035 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 });
  for (const [pIdx, px, pz, pyRot, pScale] of [
    [1, 0.016, 0.014, 0.45, 1.0],
    [2, -0.020, -0.012, 2.35, 0.78]
  ]) {
    const petal = makeMesh(`ladle_blossom_petal_${pIdx}`, petalGeo, matPetal, false);
    petal.position.set(L.cupX + px * S, L.waterY + 0.0015 * S, pz * S);
    petal.rotation.set((rand() - 0.5) * 0.08, pyRot, (rand() - 0.5) * 0.08);
    petal.scale.setScalar(pScale);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // Front circular temple crest decal on cup outer +Z face
  const matCrestDecal = makeCanvasDecal('mat_ladle_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3E2716',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B',
      transparentBg: false
    });
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('ladle_cup_crest', cupMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Segmented Bamboo Handle (rotation.z = +PI/2 maps +Y -> -X)
  const shaftStart = L.rCup - 0.006 * S;
  const shaftEnd = L.handleLen;
  const shaftSpan = shaftEnd - shaftStart;
  const n1 = shaftStart + shaftSpan * 0.30;
  const n2 = shaftStart + shaftSpan * 0.64;
  const n3 = shaftStart + shaftSpan * 0.90;
  const rH = L.rHandle;

  const handleGeo = makeLatheProfile([
    [0, shaftStart],
    [rH * 1.10, shaftStart],
    [rH * 1.02, n1 - 0.012 * S],
    [rH * 1.24, n1 - 0.003 * S],
    [rH * 1.24, n1 + 0.003 * S],
    [rH * 0.98, n1 + 0.012 * S],
    [rH * 0.94, n2 - 0.012 * S],
    [rH * 1.18, n2 - 0.003 * S],
    [rH * 1.18, n2 + 0.003 * S],
    [rH * 0.92, n2 + 0.012 * S],
    [rH * 0.88, n3 - 0.010 * S],
    [rH * 1.12, n3 - 0.003 * S],
    [rH * 1.12, n3 + 0.003 * S],
    [rH * 0.88, n3 + 0.010 * S],
    [rH * 0.90, shaftEnd - 0.008 * S],
    [rH * 0.65, shaftEnd],
    [0, shaftEnd]
  ], 16);
  const handleMesh = markNamedPart(makeMesh('ladle_handle_shaft', handleGeo, matBamboo));
  handleMesh.position.set(L.cupX, L.handleY, 0);
  handleMesh.rotation.z = Math.PI * 0.5;
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Reinforced bamboo socket collar where handle meets cup (-X side)
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.rCup - 0.008 * S],
    [rH * 1.55, L.rCup - 0.004 * S],
    [rH * 1.48, L.rCup + 0.024 * S],
    [rH * 1.18, L.rCup + 0.034 * S],
    [0, L.rCup + 0.034 * S]
  ], 14));
  const collarMesh = markNamedPart(makeMesh('ladle_cup_collar', collarGeo, matBrass));
  collarMesh.position.set(L.cupX, L.handleY, 0);
  collarMesh.rotation.z = Math.PI * 0.5;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Traditional hishaku through-peg nub on far (+X) side of cup
  const pegGeo = makeLatheProfile([
    [0, 0],
    [rH * 1.05, 0],
    [rH * 0.96, 0.022 * S],
    [rH * 0.62, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const pegMesh = markNamedPart(makeMesh('ladle_through_peg', pegGeo, matBambooInner));
  pegMesh.position.set(L.cupX + L.rCup - 0.006 * S, L.handleY, 0);
  pegMesh.rotation.z = -Math.PI * 0.5;
  animGroup.add(pegMesh);
  pegGeo.dispose();

  const pegPin = makeMesh('ladle_peg_brass_pin', new THREE.SphereGeometry(0.006 * S, 8, 6), matBrass);
  pegPin.position.set(L.cupX + L.rCup + 0.022 * S, L.handleY, 0);
  animGroup.add(pegPin);

  // Hand-wrapped rattan cord bindings near cup collar and handle grip
  const wrapPositions = [L.cupX - L.rCup - 0.045 * S, L.cupX - L.handleLen * 0.56];
  for (const [wIdx, wx] of wrapPositions.entries()) {
    const ringPts = [];
    const rWrap = rH * 1.14;
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      ringPts.push([wx, L.handleY + Math.cos(a) * rWrap, Math.sin(a) * rWrap]);
    }
    const wrapGeo = makeTaperedTube(ringPts, 0.0055 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
    animGroup.add(makeMesh(`ladle_rattan_wrap_${wIdx + 1}`, wrapGeo, matRattan));
    wrapGeo.dispose();
  }

  // Brass end-cap and decorative rivets on handle
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, shaftEnd - 0.026 * S],
    [rH * 1.08, shaftEnd - 0.024 * S],
    [rH * 1.06, shaftEnd - 0.004 * S],
    [rH * 0.72, shaftEnd + 0.006 * S],
    [0, shaftEnd + 0.008 * S]
  ], 14));
  const handleCap = markNamedPart(makeMesh('ladle_handle_cap', capGeo, matBrass));
  handleCap.position.set(L.cupX, L.handleY, 0);
  handleCap.rotation.z = Math.PI * 0.5;
  animGroup.add(handleCap);
  capGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const [rIdx, rz] of [[1, 1], [2, -1]]) {
    const rv = makeMesh(`ladle_collar_rivet_${rIdx}`, rivetGeo, matBrass);
    rv.position.set(L.cupX - L.rCup - 0.012 * S, L.handleY, rz * rH * 1.48);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Brass hanging eyelet ring at handle tail
  const eyeletMesh = makeMesh('ladle_tail_eyelet', new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 8, 14), matBrass);
  eyeletMesh.position.set(L.handleTailX - 0.014 * S, L.handleY, 0);
  eyeletMesh.rotation.x = Math.PI * 0.18;
  animGroup.add(eyeletMesh);

  // 3. Optional Bamboo Rest Cradle (structure knob)
  if (hasBambooRest) {
    const restCenterX = L.cupX - L.handleLen * 0.34;
    const restLenX = L.handleLen * 0.62;
    const railZOff = L.rCup * 0.58;
    const railY = L.restH;
    const railGeo = makeLatheProfile([
      [0, -restLenX * 0.5],
      [L.rRail * 0.90, -restLenX * 0.5],
      [L.rRail * 1.02, -restLenX * 0.25],
      [L.rRail * 1.18, 0],
      [L.rRail * 1.02, restLenX * 0.25],
      [L.rRail * 0.90, restLenX * 0.5],
      [0, restLenX * 0.5]
    ], 14);

    for (const [sIdx, sz] of [[1, -1], [2, 1]]) {
      const rail = markNamedPart(makeMesh(`cradle_rail_${sIdx}`, railGeo, matRestBamboo));
      rail.position.set(restCenterX, railY, sz * railZOff);
      rail.rotation.z = Math.PI * 0.5;
      animGroup.add(rail);
    }
    railGeo.dispose();

    // Crossbar dowels & 4 bamboo legs resting flat on y = 0
    const legOffX = restLenX * 0.34;
    const legGeo = makeLatheProfile([
      [0, 0],
      [L.rRail * 1.05, 0],
      [L.rRail * 0.96, railY + L.rRail * 0.35],
      [0, railY + L.rRail * 0.42]
    ], 12);

    for (const [xIdx, sx] of [[1, -1], [2, 1]]) {
      const lx = restCenterX + sx * legOffX;
      const crossBar = makeStrutBetween(
        `cradle_crossbar_${xIdx}`,
        [lx, railY - L.rRail * 0.35, -railZOff - 0.014 * S],
        [lx, railY - L.rRail * 0.35, railZOff + 0.014 * S],
        L.rRail * 0.72,
        matRestBamboo,
        { radialSeg: 10, parent: animGroup }
      );
      crossBar.rotation.y = 0;

      for (const [zIdx, sz] of [[1, -1], [2, 1]]) {
        const leg = makeMesh(`cradle_leg_${xIdx}_${zIdx}`, legGeo, matRestBamboo);
        leg.position.set(lx, 0, sz * railZOff);
        animGroup.add(leg);

        const lashPts = [];
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          lashPts.push([lx + Math.cos(a) * L.rRail * 1.25, railY - L.rRail * 0.15, sz * railZOff + Math.sin(a) * L.rRail * 1.25]);
        }
        const lashGeo = makeTaperedTube(lashPts, 0.0042 * S, 12, 6, { closed: true, profile: 'strap' });
        animGroup.add(makeMesh(`cradle_lashing_${xIdx}_${zIdx}`, lashGeo, matRattan));
        lashGeo.dispose();
      }
    }
    legGeo.dispose();

    // Saddle cradle support under handle shaft so handle rests cleanly on the cradle
    const handleRestX = restCenterX - legOffX;
    const saddleSupport = makeStrutBetween(
      'cradle_handle_saddle',
      [handleRestX, railY - L.rRail * 0.35, 0],
      [handleRestX, L.handleY - L.rHandle * 0.55, 0],
      [L.rRail * 0.85, L.rRail * 0.70],
      matRestBamboo,
      { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(saddleSupport);
  } else {
    // Low bamboo balance heel under mid-handle when resting directly on floor
    const heelX = L.cupX - L.handleLen * 0.62;
    const heelBlock = makeMesh(
      'ladle_balance_heel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.handleY - L.rHandle * 0.35, 0.044 * S, 0.008 * S, 1, 2.5)),
      matRestBamboo
    );
    heelBlock.position.set(heelX, (L.handleY - L.rHandle * 0.35) * 0.5, 0);
    animGroup.add(heelBlock);
  }

  // 4. Optional Shrine Silk Tassel & Ema Charm Tag (structure knob + hero asymmetry)
  if (hasShrineTassel) {
    const tAnchorX = L.handleTailX - 0.022 * S;
    const tAnchorY = L.handleY - 0.004 * S;
    const lowY = Math.max(0.026 * S, tAnchorY - 0.052 * S);

    const cordPts = [
      [tAnchorX, tAnchorY, 0],
      [tAnchorX - 0.026 * S, (tAnchorY + lowY) * 0.55, 0.018 * S],
      [tAnchorX - 0.048 * S, lowY + 0.012 * S, 0.042 * S],
      [tAnchorX - 0.064 * S, lowY, 0.056 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 12, 6);
    animGroup.add(markNamedPart(makeMesh('shrine_tassel_cord', cordGeo, matSilk)));
    cordGeo.dispose();

    // Brass suzu shrine bell bead
    const rBead = 0.012 * S;
    const bellBead = makeMesh('shrine_suzu_bell', new THREE.SphereGeometry(rBead, 10, 8), matBrass);
    bellBead.position.set(tAnchorX - 0.048 * S, lowY + 0.012 * S, 0.042 * S);
    animGroup.add(bellBead);

    // Sculpted crimson silk tassel tuft
    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0.002 * S],
      [0.012 * S, 0.024 * S],
      [0.007 * S, 0.036 * S],
      [0, 0.038 * S]
    ], 12);
    const tasselMesh = markNamedPart(makeMesh('shrine_silk_tassel', tasselGeo, matSilk));
    tasselMesh.position.set(tAnchorX - 0.064 * S, lowY, 0.056 * S);
    tasselMesh.rotation.set(0.85, 0.42, -0.55);
    animGroup.add(tasselMesh);
    tasselGeo.dispose();

    // Miniature wooden temple ema charm plaque tied beside the bell
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.009 * S, 0.003 * S, 1, 2.6));
    const tagMesh = markNamedPart(makeMesh('shrine_ema_charm', tagGeo, matBambooInner));
    tagMesh.position.set(tAnchorX - 0.030 * S, lowY + 0.004 * S, 0.032 * S);
    tagMesh.rotation.set(-0.68, 0.55, 0.25);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matCharmDecal = makeCanvasDecal('mat_charm_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8D4A8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 128, roughness: 0.48, metalness: 0.05 });
    mountSurfaceDecal('shrine_ema_decal', tagMesh, matCharmDecal, [0.028 * S, 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });
  }

  addSocket('grip', animGroup, [L.cupX - L.handleLen * 0.55, L.handleY, 0], [0, 0, Math.PI * 0.5], {
    provides: 'tool'
  });
  addSocket('pickup_center', animGroup, [L.cupX * 0.25, L.handleY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_temple_bamboo_ladle',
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