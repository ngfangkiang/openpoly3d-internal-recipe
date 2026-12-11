// Asset: oversized_striped_candle | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Style: vinyl_chibi
// Primary: Lathe ceramic saucer + plump striped wax pillar + helical ribbons + volumetric flame

export const meta = {
  id: 'oversized_striped_candle',
  name: 'Oversized Striped Candle',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'candle', 'striped', 'festive', 'cozy', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Flame apex anchor for ember particles, smoke wisps, or warm light aura',
    slot_1: 'Saucer dish tray slot beside the wax pillar for a matchbox or snuffer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'peppermint_holiday',
      options: ['peppermint_holiday', 'winter_mint', 'royal_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    stripeCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasFestiveBow: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Peppermint Holiday Pillar',
      values: { colorway: 'peppermint_holiday', accentColor: '', candleHeight: 0.82, stripeCount: 3, hasFestiveBow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Winter Votive',
      values: { colorway: 'winter_mint', accentColor: '', candleHeight: 0.55, stripeCount: 2, hasFestiveBow: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Banquet Candle',
      values: { colorway: 'royal_amber', accentColor: '', candleHeight: 1.15, stripeCount: 4, hasFestiveBow: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Hearth Glow',
      values: { colorway: 'peppermint_holiday', accentColor: '#FF9E2C', candleHeight: 0.90, stripeCount: 3, hasFestiveBow: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Frost Stripe Pillar',
      values: { colorway: 'winter_mint', accentColor: '#00E5FF', candleHeight: 1.05, stripeCount: 4, hasFestiveBow: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_candle_snuffer',
    'festive_gift_box',
    'holiday_wreath_plaque',
    'cozy_lantern_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, sat, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['peppermint_holiday', 'winter_mint', 'royal_amber'], 'peppermint_holiday');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.55, 1.15, 0.82);
  const stripeCount = clampInt(options.stripeCount, 2, 4, 3);
  const hasFestiveBow = options.hasFestiveBow !== undefined ? Boolean(options.hasFestiveBow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, stripeCount, hasFestiveBow, nightMode, scale: scaleVal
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
    peppermint_holiday: {
      wax: '#FFF5E6',
      stripe: '#C93B4B',
      dish: '#4C5563',
      brass: '#D4A24C',
      ribbon: '#2E6F40',
      pool: '#FFE6B8',
      flameCore: '#FFF1B5',
      flameHalo: '#FF9E2C'
    },
    winter_mint: {
      wax: '#F2F8FC',
      stripe: '#3B9C9C',
      dish: '#3F4B5C',
      brass: '#C5D1DE',
      ribbon: '#2F6FD6',
      pool: '#DDF6FA',
      flameCore: '#E8FCFF',
      flameHalo: '#5ECBFF'
    },
    royal_amber: {
      wax: '#FBF0D9',
      stripe: '#8E3248',
      dish: '#4E3A2F',
      brass: '#E2B44B',
      ribbon: '#C93B4B',
      pool: '#FFDD99',
      flameCore: '#FFF3C4',
      flameHalo: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.peppermint_holiday;
  const flameHaloHex = resolveHex(accentColor, pal.flameHalo);

  const S = scaleVal;
  const footH = 0.022 * S;
  const dishH = 0.095 * S;
  const dishFloorY = footH + 0.036 * S;
  const rDishBase = 0.255 * S;
  const rDishRim = 0.345 * S;
  const rDishInner = 0.295 * S;
  const rPillar = 0.205 * S;
  const pillarBaseY = dishFloorY - 0.012 * S;
  const pillarH = candleHeight * S;
  const pillarTopY = pillarBaseY + pillarH;
  const craterDepth = 0.058 * S;
  const craterFloorY = pillarTopY - craterDepth;
  const rCrater = rPillar * 0.62;
  const poolY = craterFloorY + 0.022 * S;
  const wickH = 0.072 * S;
  const flameBaseY = poolY + wickH * 0.78;
  const rFlame = 0.052 * S;
  const flameH = 0.165 * S;
  const stripeY0 = pillarBaseY + 0.055 * S;
  const stripeY1 = pillarTopY - 0.048 * S;
  const bowY = pillarBaseY + pillarH * 0.26;

  const L = strictLayout({
    S, footH, dishH, dishFloorY, rDishBase, rDishRim, rDishInner,
    rPillar, pillarBaseY, pillarH, pillarTopY, craterDepth, craterFloorY, rCrater,
    poolY, wickH, flameBaseY, rFlame, flameH, stripeY0, stripeY1, bowY,
    stripeCount, hasFestiveBow
  });

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matStripe = makeMat('mat_candle_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.38, metalness: 0.03, aoMode: 'warm'
  });
  const matDish = makeMat('mat_candle_dish', 'stone_mineral', {
    color: pal.dish, roughness: 0.78, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_candle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_candle_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matWick = makeMat('mat_candle_wick', 'wood_natural', {
    color: '#2B241E', roughness: 0.90, metalness: 0.0
  });
  const matPool = makeMat('mat_candle_pool', 'primary_surface', {
    color: pal.pool, roughness: 0.14, metalness: 0.04,
    emissive: flameHaloHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: flameHaloHex, dayEmissiveIntensity: 0.08,
    nightEmissive: flameHaloHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_candle_flame_core', 'emissive_core', {
    color: pal.flameCore, roughness: 0.12, metalness: 0.0,
    emissive: pal.flameCore, emissiveIntensity: nightMode ? 2.15 : 0.85,
    dayEmissive: pal.flameCore, dayEmissiveIntensity: 0.85,
    nightEmissive: pal.flameCore, nightEmissiveIntensity: 2.15
  });
  const matFlameHalo = makeMat('mat_candle_flame_halo', 'emissive_core', {
    color: flameHaloHex, roughness: 0.16, metalness: 0.0,
    transparent: true, opacity: 0.34, depthWrite: false,
    emissive: flameHaloHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: flameHaloHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHaloHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.peppermint_holiday;
    const hHex = rHex(applied.accentColor, p.flameHalo);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_candle_stripe) matByName.mat_candle_stripe.color.set(p.stripe);
    if (matByName.mat_candle_dish) matByName.mat_candle_dish.color.set(p.dish);
    if (matByName.mat_candle_brass) matByName.mat_candle_brass.color.set(p.brass);
    if (matByName.mat_candle_ribbon) matByName.mat_candle_ribbon.color.set(p.ribbon);
    if (matByName.mat_candle_pool) {
      matByName.mat_candle_pool.color.set(p.pool);
      setDayEmissive(matByName.mat_candle_pool, hHex, 0.08);
      setNightEmissive(matByName.mat_candle_pool, hHex, 0.42);
    }
    if (matByName.mat_candle_flame_core) {
      matByName.mat_candle_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_candle_flame_core, p.flameCore, 0.85);
      setNightEmissive(matByName.mat_candle_flame_core, p.flameCore, 2.15);
    }
    if (matByName.mat_candle_flame_halo) {
      matByName.mat_candle_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_candle_flame_halo, hHex, 0.45);
      setNightEmissive(matByName.mat_candle_flame_halo, hHex, 1.55);
    }
  });

  const dishSeg = lodSeg(28, 16);
  const dishGeo = makeLatheProfile([
    [0, L.footH * 0.65],
    [L.rDishBase * 0.92, L.footH * 0.65],
    [L.rDishBase, L.footH + 0.014 * S],
    [L.rDishBase * 1.08, L.footH + 0.030 * S],
    [L.rDishRim * 0.96, L.footH + L.dishH * 0.68],
    [L.rDishRim, L.footH + L.dishH * 0.92],
    [L.rDishRim * 0.97, L.footH + L.dishH],
    [L.rDishInner, L.footH + L.dishH * 0.96],
    [L.rDishInner * 0.90, L.dishFloorY + 0.012 * S],
    [L.rPillar * 1.06, L.dishFloorY],
    [0, L.dishFloorY]
  ], dishSeg, null, 28);
  const dishMesh = markNamedPart(makeMesh('candle_dish_base', dishGeo, matDish));
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH * 1.15, 0.068 * S, 0.012 * S, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const footPad = makeMesh(`candle_dish_foot_${i + 1}`, footPadGeo, matBrass);
    footPad.position.set(
      Math.cos(ang) * (L.rDishBase * 0.78),
      L.footH * 0.575,
      Math.sin(ang) * (L.rDishBase * 0.78)
    );
    footPad.rotation.y = -ang;
    animGroup.add(footPad);
  }
  footPadGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rDishRim * 0.985, 0.011 * S, 8, dishSeg);
  const rimBand = markNamedPart(makeMesh('candle_dish_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.footH + L.dishH * 0.95, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const beadCount = 12;
  const beadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < beadCount; i++) {
    const ang = (i / beadCount) * Math.PI * 2;
    const bead = makeMesh(`candle_rim_bead_${i + 1}`, beadGeo, matBrass);
    bead.position.set(
      Math.cos(ang) * (L.rDishRim * 0.985),
      L.footH + L.dishH * 0.96,
      Math.sin(ang) * (L.rDishRim * 0.985)
    );
    animGroup.add(bead);
  }
  beadGeo.dispose();

  const handlePts = [
    [L.rDishRim - 0.018 * S, L.footH + L.dishH * 0.86, 0],
    [L.rDishRim + 0.065 * S, L.footH + L.dishH * 1.12, 0],
    [L.rDishRim + 0.118 * S, L.footH + L.dishH * 0.84, 0],
    [L.rDishRim + 0.105 * S, L.footH + L.dishH * 0.36, 0],
    [L.rDishRim + 0.048 * S, L.footH + L.dishH * 0.16, 0],
    [L.rDishBase * 0.96, L.footH + L.dishH * 0.34, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.014 * S, 0.017 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.015 * S], 18, 10, {
    profile: 'round', capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('candle_dish_handle', handleGeo, matBrass));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.048 * S, 0.006 * S, 2, 2.3));
  const thumbRest = makeMesh('candle_handle_thumb_rest', thumbRestGeo, matBrass);
  thumbRest.position.set(L.rDishRim + 0.048 * S, L.footH + L.dishH * 1.15, 0);
  thumbRest.rotation.z = -0.35;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  const topBracket = makeMesh('candle_handle_bracket_top', bracketGeo, matBrass);
  topBracket.position.set(L.rDishRim - 0.012 * S, L.footH + L.dishH * 0.84, 0);
  animGroup.add(topBracket);
  const botBracket = makeMesh('candle_handle_bracket_bot', bracketGeo, matBrass);
  botBracket.position.set(L.rDishBase * 1.01, L.footH + L.dishH * 0.36, 0);
  animGroup.add(botBracket);
  bracketGeo.dispose();

  const rCrest = 0.042 * S;
  const crestPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    crestPts.push([Math.cos(a) * rCrest, Math.sin(a) * rCrest]);
  }
  const crestPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.016 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const crestPlaque = markNamedPart(makeMesh('candle_dish_crest_plaque', crestPlaqueGeo, matBrass));
  crestPlaque.position.set(0, L.footH + L.dishH * 0.56, L.rDishRim * 0.94);
  crestPlaque.rotation.x = -0.26;
  animGroup.add(crestPlaque);
  crestPlaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_candle_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C066';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF5E0';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const rad = i % 2 === 0 ? w * 0.28 : w * 0.11;
      const px = w * 0.5 + Math.cos(a) * rad;
      const py = h * 0.5 + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('candle_dish_crest_decal', crestPlaque, matCrestDecal, [rCrest * 1.72, rCrest * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const evalPillarRadius = (y) => {
    const u = sat((y - L.pillarBaseY) / L.pillarH);
    return L.rPillar * (0.97 + 0.055 * Math.sin(u * Math.PI) - 0.032 * u);
  };

  const pillarPairs = [[0, L.pillarBaseY]];
  const bodySteps = 14;
  for (let i = 0; i <= bodySteps; i++) {
    const u = i / bodySteps;
    const y = L.pillarBaseY + u * (L.pillarH - 0.018 * S);
    const r = evalPillarRadius(y);
    pillarPairs.push([r, y]);
  }
  const rTopOuter = evalPillarRadius(L.pillarTopY - 0.018 * S);
  pillarPairs.push([rTopOuter * 0.94, L.pillarTopY]);
  pillarPairs.push([rTopOuter * 0.80, L.pillarTopY - 0.004 * S]);
  pillarPairs.push([L.rCrater * 1.04, L.pillarTopY - 0.020 * S]);
  pillarPairs.push([L.rCrater * 0.84, L.craterFloorY + 0.008 * S]);
  pillarPairs.push([0, L.craterFloorY]);

  const pillarSeg = lodSeg(28, 18);
  const pillarGeo = makeLatheProfile(pillarPairs, pillarSeg, null, 38);
  const pillarMesh = markNamedPart(makeMesh('candle_wax_pillar', pillarGeo, matWax));
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const stripeWidth = (0.095 - (L.stripeCount - 2) * 0.012) * S;
  const stripeTurns = 0.85 + (L.pillarH / (0.82 * S)) * 0.35;
  for (let i = 0; i < L.stripeCount; i++) {
    const startDeg = (i / L.stripeCount) * 360 + 18;
    const stripeGeo = wrapRibbonOnSurface(evalPillarRadius, L.stripeY0, L.stripeY1, {
      turns: stripeTurns,
      samples: lodSeg(42, 24),
      thickness: 0.012 * S,
      width: stripeWidth,
      embed: 0.004 * S,
      startDeg,
      profile: 'strap'
    });
    const stripeMesh = markNamedPart(makeMesh(`candle_stripe_ribbon_${i + 1}`, stripeGeo, matStripe));
    animGroup.add(stripeMesh);
    stripeGeo.dispose();
  }

  const poolGeo = makeLatheProfile([
    [0, L.craterFloorY - 0.004 * S],
    [L.rCrater * 0.94, L.craterFloorY - 0.004 * S],
    [L.rCrater * 0.96, L.poolY - 0.004 * S],
    [L.rCrater * 0.88, L.poolY],
    [0, L.poolY + 0.002 * S]
  ], lodSeg(20, 14), null, 30);
  const poolMesh = markNamedPart(makeMesh('candle_melt_pool', poolGeo, matPool));
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const dripSpecs = [
    { azDeg: 28, len: 0.22 * S, rad: 0.019 * S },
    { azDeg: 96, len: 0.14 * S, rad: 0.016 * S },
    { azDeg: 162, len: 0.26 * S, rad: 0.020 * S },
    { azDeg: 235, len: 0.17 * S, rad: 0.017 * S },
    { azDeg: 312, len: 0.12 * S, rad: 0.015 * S }
  ];
  for (let i = 0; i < dripSpecs.length; i++) {
    const ds = dripSpecs[i];
    const az = (ds.azDeg + (rand() - 0.5) * 6) * (Math.PI / 180);
    const cx = Math.sin(az);
    const cz = Math.cos(az);
    const yStart = L.pillarTopY - 0.006 * S;
    const yMid1 = yStart - ds.len * 0.35;
    const yMid2 = yStart - ds.len * 0.72;
    const yEnd = yStart - ds.len;
    const r0 = evalPillarRadius(yStart) - 0.008 * S;
    const r1 = evalPillarRadius(yMid1) + ds.rad * 0.32;
    const r2 = evalPillarRadius(yMid2) + ds.rad * 0.38;
    const r3 = evalPillarRadius(yEnd) + ds.rad * 0.52;
    const dripGeo = makeTaperedTube([
      [cx * (r0 * 0.88), yStart + 0.004 * S, cz * (r0 * 0.88)],
      [cx * r1, yMid1, cz * r1],
      [cx * r2, yMid2, cz * r2],
      [cx * r3, yEnd, cz * r3]
    ], [ds.rad * 1.05, ds.rad * 0.82, ds.rad * 0.72, ds.rad * 1.25], 12, 8, {
      profile: 'round', capEnds: true
    });
    const dripMesh = makeMesh(`candle_wax_drip_${i + 1}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  for (const [pIdx, paz, prad] of [[1, 0.55, 0.036 * S], [2, 2.35, 0.028 * S]]) {
    const puddleGeo = makeSmoothBlob(prad, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.15, seed: 11 + pIdx
    });
    const puddle = makeMesh(`candle_dish_wax_puddle_${pIdx}`, puddleGeo, matWax);
    const dist = L.rPillar * 1.04 + prad * 0.55;
    puddle.position.set(Math.sin(paz) * dist, L.dishFloorY + prad * 0.12, Math.cos(paz) * dist);
    animGroup.add(puddle);
    puddleGeo.dispose();
  }

  if (L.hasFestiveBow) {
    const rBowCollar = evalPillarRadius(L.bowY);
    const collarGeo = makeLatheProfile([
      [rBowCollar - 0.004 * S, L.bowY - 0.032 * S],
      [rBowCollar + 0.016 * S, L.bowY - 0.028 * S],
      [rBowCollar + 0.018 * S, L.bowY + 0.028 * S],
      [rBowCollar - 0.004 * S, L.bowY + 0.032 * S],
      [rBowCollar - 0.004 * S, L.bowY - 0.032 * S]
    ], pillarSeg, null, 24);
    const collarMesh = markNamedPart(makeMesh('candle_ribbon_collar', collarGeo, matRibbon));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const bowAz = 0.42;
    const bx = Math.sin(bowAz) * (rBowCollar + 0.020 * S);
    const bz = Math.cos(bowAz) * (rBowCollar + 0.020 * S);
    const bowGroup = new THREE.Group();
    bowGroup.name = 'candle_bow_cluster';
    bowGroup.position.set(bx, L.bowY, bz);
    bowGroup.rotation.y = bowAz;
    animGroup.add(bowGroup);

    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.036 * S, 0.012 * S, 2, 2.3));
    const knotMesh = markNamedPart(makeMesh('candle_bow_knot', knotGeo, matRibbon));
    knotMesh.position.set(0, 0, 0.008 * S);
    bowGroup.add(knotMesh);
    knotGeo.dispose();

    for (const sgn of [-1, 1]) {
      const loopPts = [
        [sgn * 0.012 * S, 0.004 * S, 0.006 * S],
        [sgn * 0.075 * S, 0.054 * S, 0.022 * S],
        [sgn * 0.118 * S, 0.018 * S, 0.014 * S],
        [sgn * 0.092 * S, -0.040 * S, 0.010 * S],
        [sgn * 0.016 * S, -0.010 * S, 0.006 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.014 * S, 0.022 * S, 0.024 * S, 0.019 * S, 0.014 * S], 16, 8, {
        profile: 'ribbon', aspect: 0.48, normalHint: [0, 0, 1], capEnds: true
      });
      const loopMesh = makeMesh(`candle_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
      bowGroup.add(loopMesh);
      loopGeo.dispose();

      const tailLen = sgn > 0 ? 0.155 * S : 0.125 * S;
      const tailPts = [
        [sgn * 0.014 * S, -0.014 * S, 0.010 * S],
        [sgn * 0.038 * S, -tailLen * 0.48, 0.024 * S],
        [sgn * 0.062 * S, -tailLen, 0.018 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.018 * S, 0.021 * S, 0.025 * S], 12, 8, {
        profile: 'ribbon', aspect: 0.34, normalHint: [0, 0, 1], capEnds: true
      });
      const tailMesh = makeMesh(`candle_bow_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRibbon);
      bowGroup.add(tailMesh);
      tailGeo.dispose();
    }

    const charmGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const charmMesh = makeMesh('candle_bow_charm', charmGeo, matBrass);
    charmMesh.position.set(0, -0.032 * S, 0.024 * S);
    bowGroup.add(charmMesh);
    charmGeo.dispose();
  }

  const wickGeo = makeTaperedTube([
    [0, L.poolY - 0.014 * S, 0],
    [0.003 * S, L.poolY + L.wickH * 0.48, 0.002 * S],
    [0.009 * S, L.poolY + L.wickH, 0.005 * S]
  ], [0.008 * S, 0.007 * S, 0.005 * S], 10, 8, {
    profile: 'round', capEnds: true
  });
  const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const flamePivot = markNamedPart(mountPivotAtLocal('flame_pivot', animGroup, [0.004 * S, L.flameBaseY, 0.002 * S], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 1.8, bobAmpMeters: 0.006 * S, bobHz: 2.2 }
  }));

  const flameGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rFlame * 0.65, 0.012 * S],
    [L.rFlame, L.flameH * 0.28],
    [L.rFlame * 0.86, L.flameH * 0.54],
    [L.rFlame * 0.42, L.flameH * 0.80],
    [0, L.flameH]
  ], lodSeg(18, 12), null, 45);
  const flamePair = makeVolumetricShellPair('candle_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.64,
    gltfSafeOpaqueCore: true
  });
  flamePivot.add(flamePair.group);
  flameGeo.dispose();

  addSocket('flame_fx', flamePivot, [0, L.flameH * 0.92, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [-L.rPillar * 1.24, L.dishFloorY + 0.004 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([dishMesh, handleMesh], {
    name: 'col_candle_dish',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pillarMesh, {
    name: 'col_candle_pillar',
    type: 'capsule',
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