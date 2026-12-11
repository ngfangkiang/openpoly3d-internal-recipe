// Asset: park_water_fountain | Pack: nature | OpenPoly3D V1.0 Recipe
// Tiered stylized park water fountain with stepped octagonal plinth, fluted pedestal,
// cascading water arcs, bronze plaque, optional underwater lights, and perched sparrow.

export const meta = {
  id: 'park_water_fountain',
  name: 'Park Water Fountain',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'park_landmark',
    'water_feature',
    'night_lighting',
    'customizable_colorway'
  ],
  sceneTags: ['park', 'fountain', 'water', 'nature', 'plaza', 'garden', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plaza approach anchor facing the dedication plaque',
    roof_mount: 'Crown finial top mount for floating VFX or decorative topper',
    rim_perch: 'Basin rim perch anchor for small park props or collectibles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'limestone_park',
      options: ['limestone_park', 'mossy_granite', 'terracotta_courtyard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.95,
      step: 0.1
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasParkAccents: {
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
      label: 'Classic Limestone Fountain',
      values: {
        colorway: 'limestone_park',
        accentColor: '',
        basinRadius: 1.55,
        tierCount: 2,
        hasParkAccents: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Granite Basin',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        basinRadius: 1.25,
        tierCount: 1,
        hasParkAccents: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Three-Tier Plaza Fountain',
      values: {
        colorway: 'limestone_park',
        accentColor: '',
        basinRadius: 1.95,
        tierCount: 3,
        hasParkAccents: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Moonlit Courtyard Fountain',
      values: {
        colorway: 'terracotta_courtyard',
        accentColor: '#00E5FF',
        basinRadius: 1.65,
        tierCount: 2,
        hasParkAccents: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Triple-Tier Monument',
      values: {
        colorway: 'mossy_granite',
        accentColor: '#FF9E2C',
        basinRadius: 1.75,
        tierCount: 3,
        hasParkAccents: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'victorian_park_lamp',
    'park_stone_planter',
    'park_drinking_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump, makeShockwaveRingGeo,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['limestone_park', 'mossy_granite', 'terracotta_courtyard'], 'limestone_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 1.25, 1.95, 1.55);
  const tierCount = clampInt(options.tierCount, 1, 3, 2);
  const hasParkAccents = options.hasParkAccents !== undefined ? Boolean(options.hasParkAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, tierCount, hasParkAccents, nightMode, scale: scaleVal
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
    limestone_park: {
      stone: '#CFC9BE',
      stoneTrim: '#B5AEA0',
      plinth: '#8A8D93',
      brass: '#C99A48',
      water: '#4AC6D8',
      foam: '#DDF6FA',
      moss: '#4D9444',
      flower: '#F06A7A',
      glow: '#FFAE42'
    },
    mossy_granite: {
      stone: '#7E868E',
      stoneTrim: '#636B73',
      plinth: '#545B63',
      brass: '#969F6E',
      water: '#3BB8B0',
      foam: '#D4F5F0',
      moss: '#3B7E3E',
      flower: '#F4C64E',
      glow: '#00E5FF'
    },
    terracotta_courtyard: {
      stone: '#D6A684',
      stoneTrim: '#B87E5B',
      plinth: '#8A6F5E',
      brass: '#D8A24A',
      water: '#3AAFD4',
      foam: '#E2F7FC',
      moss: '#569E4A',
      flower: '#FF7043',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.limestone_park;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rPlinthBase = rBasin + 0.34 * S;
  const rPlinthStep = rBasin + 0.16 * S;
  const plinthBaseH = 0.12 * S;
  const plinthStepH = 0.10 * S;
  const basinY0 = plinthBaseH + plinthStepH - 0.015 * S;
  const basinH = 0.56 * S;
  const basinRimY = basinY0 + basinH;
  const waterMainY = basinY0 + basinH * 0.72;
  const rPedestal = Math.min(0.36 * S, rBasin * 0.24);
  const pedBaseH = 0.30 * S;
  const pedShaftH = 0.76 * S;
  const tier1Y = basinY0 + 0.14 * S + pedBaseH + pedShaftH;
  const rBowl1 = Math.min(rBasin * 0.50, 0.84 * S);
  const bowl1H = 0.24 * S;
  const tier2ShaftH = 0.54 * S;
  const tier2Y = tier1Y + bowl1H * 0.65 + tier2ShaftH;
  const rBowl2 = rBowl1 * 0.66;
  const bowl2H = 0.20 * S;
  const tier3ShaftH = 0.42 * S;
  const tier3Y = tier2Y + bowl2H * 0.65 + tier3ShaftH;
  const rBowl3 = rBowl2 * 0.64;
  const bowl3H = 0.16 * S;

  const L = strictLayout({
    S, rBasin, rPlinthBase, rPlinthStep, plinthBaseH, plinthStepH,
    basinY0, basinH, basinRimY, waterMainY,
    rPedestal, pedBaseH, pedShaftH,
    tier1Y, rBowl1, bowl1H,
    tier2ShaftH, tier2Y, rBowl2, bowl2H,
    tier3ShaftH, tier3Y, rBowl3, bowl3H
  });

  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_fountain_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_fountain_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_fountain_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.84, depthWrite: false, renderOrder: 2
  });
  registerMaterialEffect(matWater, { scrollUV: [0.04, 0.06], pulseHz: 0.45, pulseAmpRange: [0.94, 1.04] });

  const matFoam = makeMat('mat_fountain_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.18, metalness: 0.06, aoBottom: 0.88, aoTop: 1.0
  });
  const matMoss = makeMat('mat_fountain_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matFlower = makeMat('mat_fountain_flower', 'cloth_accent', {
    color: pal.flower, roughness: 0.46, metalness: 0.02
  });
  const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.limestone_park;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_stone_trim) matByName.mat_fountain_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_fountain_plinth) matByName.mat_fountain_plinth.color.set(p.plinth);
    if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
    if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
    if (matByName.mat_fountain_foam) matByName.mat_fountain_foam.color.set(p.foam);
    if (matByName.mat_fountain_moss) matByName.mat_fountain_moss.color.set(p.moss);
    if (matByName.mat_fountain_flower) matByName.mat_fountain_flower.color.set(p.flower);
    if (matByName.mat_fountain_glow) {
      matByName.mat_fountain_glow.color.set(g);
      setDayEmissive(matByName.mat_fountain_glow, g, 0.15);
      setNightEmissive(matByName.mat_fountain_glow, g, 1.55);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Stone Plinth
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBase), L.plinthBaseH, 0.018 * S,
    { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }
  ));
  const plinthBase = markNamedPart(makeMesh('fountain_plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthStep), L.plinthStepH, 0.016 * S,
    { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 }
  ));
  const plinthStep = markNamedPart(makeMesh('fountain_plinth_step', plinthStepGeo, matStoneTrim));
  plinthStep.position.set(0, L.plinthBaseH + L.plinthStepH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  // 2. Main Sculpted Stone Basin (Watertight Lathe)
  const segMain = lodSeg(24, 16);
  const rInner = L.rBasin - 0.19 * S;
  const basinProfile = [
    [0, 0],
    [L.rBasin + 0.04 * S, 0],
    [L.rBasin + 0.05 * S, 0.08 * S],
    [L.rBasin - 0.01 * S, 0.16 * S],
    [L.rBasin - 0.02 * S, L.basinH - 0.13 * S],
    [L.rBasin + 0.07 * S, L.basinH - 0.05 * S],
    [L.rBasin + 0.07 * S, L.basinH],
    [rInner - 0.02 * S, L.basinH],
    [rInner, L.basinH - 0.06 * S],
    [rInner - 0.02 * S, 0.14 * S],
    [0, 0.14 * S]
  ];
  const basinGeo = makeLatheProfile(basinProfile, segMain);
  const basinMesh = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinY0, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 8 Chunky Coping Capstones around Basin Rim
  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.065 * S, 0.25 * S, 0.018 * S, 2, 2.4));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rCoping = L.rBasin - 0.03 * S;
    const coping = makeMesh(`fountain_coping_${i + 1}`, copingGeo, matStoneTrim);
    coping.position.set(Math.sin(ang) * rCoping, L.basinRimY + 0.022 * S, Math.cos(ang) * rCoping);
    coping.rotation.y = ang;
    animGroup.add(coping);
  }
  copingGeo.dispose();

  // Main Basin Water Surface (named water_surface per static_diorama contract)
  const waterDiscGeo = makeLatheProfile([
    [0, 0], [rInner - 0.01 * S, 0], [rInner - 0.01 * S, 0.024 * S], [0, 0.024 * S]
  ], segMain);
  const waterSurface = markNamedPart(makeMesh('water_surface', waterDiscGeo, matWater, false));
  waterSurface.position.set(0, L.waterMainY, 0);
  animGroup.add(waterSurface);
  waterDiscGeo.dispose();

  // 3. Central Fluted Pedestal
  const segCol = lodSeg(18, 12);
  const pedBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rPedestal * 1.48, 0],
    [L.rPedestal * 1.45, 0.09 * S],
    [L.rPedestal * 1.24, 0.18 * S],
    [L.rPedestal * 1.06, L.pedBaseH],
    [0, L.pedBaseH]
  ], segCol);
  const pedBase = markNamedPart(makeMesh('fountain_pedestal_base', pedBaseGeo, matStoneTrim));
  pedBase.position.set(0, L.basinY0 + 0.12 * S, 0);
  animGroup.add(pedBase);
  pedBaseGeo.dispose();

  const pedShaftGeo = makeLatheProfile([
    [0, 0],
    [L.rPedestal * 1.02, 0],
    [L.rPedestal * 0.86, L.pedShaftH * 0.25],
    [L.rPedestal * 0.94, L.pedShaftH * 0.55],
    [L.rPedestal * 0.78, L.pedShaftH * 0.85],
    [L.rPedestal * 1.10, L.pedShaftH],
    [0, L.pedShaftH]
  ], segCol);
  const pedShaft = markNamedPart(makeMesh('fountain_pedestal_shaft', pedShaftGeo, matStone));
  pedShaft.position.set(0, L.basinY0 + 0.12 * S + L.pedBaseH - 0.01 * S, 0);
  animGroup.add(pedShaft);
  pedShaftGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.pedShaftH * 0.76, 0.08 * S, 0.02 * S, 2, 2.3));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const flute = makeMesh(`fountain_pedestal_flute_${i + 1}`, fluteGeo, matStoneTrim);
    flute.position.set(
      Math.sin(a) * (L.rPedestal * 0.86),
      L.basinY0 + 0.12 * S + L.pedBaseH + L.pedShaftH * 0.48,
      Math.cos(a) * (L.rPedestal * 0.86)
    );
    flute.rotation.y = a;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // Helper inside buildAsset: Sculpted Watertight Tier Bowl + 4 Brass Spouts + Cascading Jets
  const buildTierBowl = (tierIdx, yPos, rBowl, bowlH, dropTargetY, dropTargetR, azOffset) => {
    const rBowlInner = rBowl - 0.10 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [rBowl * 0.34, 0],
      [rBowl * 0.68, bowlH * 0.28],
      [rBowl * 0.96, bowlH * 0.68],
      [rBowl * 1.04, bowlH * 0.88],
      [rBowl * 1.02, bowlH],
      [rBowlInner, bowlH],
      [rBowlInner - 0.04 * S, bowlH * 0.45],
      [0, bowlH * 0.36]
    ], segMain);
    const bowlMesh = markNamedPart(makeMesh(`fountain_bowl_${tierIdx}`, bowlGeo, matStone));
    bowlMesh.position.set(0, yPos, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const bowlWaterGeo = makeLatheProfile([
      [0, 0], [rBowlInner - 0.01 * S, 0], [rBowlInner - 0.01 * S, 0.018 * S], [0, 0.018 * S]
    ], segCol);
    const bowlWater = makeMesh(`fountain_bowl_water_${tierIdx}`, bowlWaterGeo, matWater, false);
    bowlWater.position.set(0, yPos + bowlH * 0.78, 0);
    animGroup.add(bowlWater);
    bowlWaterGeo.dispose();

    const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.065 * S, 0.13 * S, 0.018 * S, 2, 2.4));
    const splashGeo = makeShockwaveRingGeo(0.03 * S, 0.11 * S, 0.025 * S, {
      radialSeg: 14, ringSeg: 4, waveCount: 5, waveAmp: 0.012 * S
    });

    for (let s = 0; s < 4; s++) {
      const ang = azOffset + (s / 4) * Math.PI * 2;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);

      const spout = makeMesh(`fountain_spout_t${tierIdx}_${s + 1}`, spoutGeo, matBrass);
      spout.position.set(sx * (rBowl * 0.98), yPos + bowlH * 0.82, sz * (rBowl * 0.98));
      spout.rotation.y = ang;
      animGroup.add(spout);

      const startR = rBowl * 1.04;
      const startY = yPos + bowlH * 0.80;
      const midR = (startR + dropTargetR) * 0.5 + 0.08 * S;
      const midY = startY * 0.62 + dropTargetY * 0.38 + 0.05 * S;
      const arcPts = [
        [sx * startR, startY, sz * startR],
        [sx * (startR + (midR - startR) * 0.55), startY + 0.03 * S, sz * (startR + (midR - startR) * 0.55)],
        [sx * midR, midY, sz * midR],
        [sx * dropTargetR, dropTargetY + 0.01 * S, sz * dropTargetR]
      ];
      const jetGeo = makeTaperedTube(arcPts, [0.018 * S, 0.022 * S, 0.026 * S, 0.032 * S], lodSeg(12, 8), 8);
      const jet = makeMesh(`fountain_jet_t${tierIdx}_${s + 1}`, jetGeo, matFoam, false);
      animGroup.add(jet);
      jetGeo.dispose();

      const splash = makeMesh(`fountain_splash_t${tierIdx}_${s + 1}`, splashGeo, matFoam, false);
      splash.position.set(sx * dropTargetR, dropTargetY + 0.018 * S, sz * dropTargetR);
      animGroup.add(splash);
    }
    spoutGeo.dispose();
    splashGeo.dispose();
  };

  // Tier 1 Bowl (Always present)
  buildTierBowl(1, L.tier1Y, L.rBowl1, L.bowl1H, L.waterMainY, Math.min(rInner - 0.16 * S, L.rBowl1 + 0.34 * S), 0);

  let crownBaseY = L.tier1Y + L.bowl1H * 0.72;
  let crownTargetR = L.rBowl1 * 0.56;
  let crownTargetY = L.tier1Y + L.bowl1H * 0.80;

  if (tierCount >= 2) {
    const shaft2Geo = makeLatheProfile([
      [0, 0],
      [L.rPedestal * 0.78, 0],
      [L.rPedestal * 0.62, L.tier2ShaftH * 0.45],
      [L.rPedestal * 0.56, L.tier2ShaftH * 0.82],
      [L.rPedestal * 0.76, L.tier2ShaftH],
      [0, L.tier2ShaftH]
    ], segCol);
    const shaft2 = markNamedPart(makeMesh('fountain_pedestal_tier2', shaft2Geo, matStoneTrim));
    shaft2.position.set(0, L.tier1Y + L.bowl1H * 0.62, 0);
    animGroup.add(shaft2);
    shaft2Geo.dispose();

    buildTierBowl(2, L.tier2Y, L.rBowl2, L.bowl2H, L.tier1Y + L.bowl1H * 0.79, L.rBowl1 * 0.64, Math.PI / 4);
    crownBaseY = L.tier2Y + L.bowl2H * 0.72;
    crownTargetR = L.rBowl2 * 0.56;
    crownTargetY = L.tier2Y + L.bowl2H * 0.80;
  }

  if (tierCount >= 3) {
    const shaft3Geo = makeLatheProfile([
      [0, 0],
      [L.rPedestal * 0.56, 0],
      [L.rPedestal * 0.44, L.tier3ShaftH * 0.5],
      [L.rPedestal * 0.58, L.tier3ShaftH],
      [0, L.tier3ShaftH]
    ], segCol);
    const shaft3 = markNamedPart(makeMesh('fountain_pedestal_tier3', shaft3Geo, matStoneTrim));
    shaft3.position.set(0, L.tier2Y + L.bowl2H * 0.62, 0);
    animGroup.add(shaft3);
    shaft3Geo.dispose();

    buildTierBowl(3, L.tier3Y, L.rBowl3, L.bowl3H, L.tier2Y + L.bowl2H * 0.79, L.rBowl2 * 0.64, 0);
    crownBaseY = L.tier3Y + L.bowl3H * 0.72;
    crownTargetR = L.rBowl3 * 0.58;
    crownTargetY = L.tier3Y + L.bowl3H * 0.80;
  }

  // 4. Sculpted Brass Crown Finial + 4 Arching Crown Jets
  const finialH = 0.42 * S;
  const rFinial = 0.14 * S;
  const finialGeo = makeLatheProfile([
    [0, 0],
    [rFinial * 1.15, 0],
    [rFinial * 0.90, finialH * 0.18],
    [rFinial * 1.22, finialH * 0.45],
    [rFinial * 0.95, finialH * 0.72],
    [rFinial * 0.48, finialH * 0.90],
    [0, finialH]
  ], segCol);
  const finialMesh = markNamedPart(makeMesh('fountain_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, crownBaseY - 0.02 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const crownTopY = crownBaseY + finialH - 0.04 * S;
  for (let c = 0; c < 4; c++) {
    const ang = (c / 4) * Math.PI * 2 + Math.PI / 4;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const crownArcPts = [
      [sx * 0.03 * S, crownTopY, sz * 0.03 * S],
      [sx * (crownTargetR * 0.38), crownTopY + 0.24 * S, sz * (crownTargetR * 0.38)],
      [sx * (crownTargetR * 0.76), crownTopY + 0.10 * S, sz * (crownTargetR * 0.76)],
      [sx * crownTargetR, crownTargetY, sz * crownTargetR]
    ];
    const cJetGeo = makeTaperedTube(crownArcPts, [0.016 * S, 0.022 * S, 0.020 * S, 0.024 * S], lodSeg(12, 8), 8);
    const cJet = makeMesh(`fountain_crown_jet_${c + 1}`, cJetGeo, matFoam, false);
    animGroup.add(cJet);
    cJetGeo.dispose();
  }

  // 5. Front Bronze Dedication Plaque (+Z Hero Face)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.06 * S, 0.014 * S, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('fountain_plaque_frame', plaqueFrameGeo, matStoneTrim));
  plaqueFrame.position.set(0, L.basinY0 + L.basinH * 0.48, L.rBasin + 0.012 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_fountain_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2D1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A24A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#9E7532';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('CENTRAL PARK', w * 0.5, h * 0.38, w - 76);
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillStyle = '#D8A24A';
    ctx2d.fillText('FOUNTAIN · EST. 1924', w * 0.5, h * 0.68, w - 76);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.45 });

  mountSurfaceDecal('fountain_plaque_decal', plaqueFrame, matPlaqueDecal, [0.38 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Optional Hero Asymmetric Park Accents (Sparrow, Underwater Uplights, Moss & Flowers)
  if (hasParkAccents) {
    // Underwater Brass Lamp Pods + Emissive Lenses
    const podGeo = makeLatheProfile([
      [0, 0], [0.085 * S, 0], [0.095 * S, 0.05 * S], [0.075 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const lensGeo = new THREE.SphereGeometry(0.056 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const rLightRing = Math.min(rInner - 0.24 * S, L.rPedestal * 1.48 + 0.22 * S);
    for (let li = 0; li < 4; li++) {
      const a = (li / 4) * Math.PI * 2 + Math.PI / 4;
      const lx = Math.sin(a) * rLightRing;
      const lz = Math.cos(a) * rLightRing;
      const pod = makeMesh(`fountain_light_pod_${li + 1}`, podGeo, matBrass);
      pod.position.set(lx, L.basinY0 + 0.13 * S, lz);
      const lens = makeMesh(`fountain_light_lens_${li + 1}`, lensGeo, matGlow, false);
      lens.position.set(lx, L.basinY0 + 0.21 * S, lz);
      animGroup.add(pod, lens);
    }
    podGeo.dispose();
    lensGeo.dispose();

    // Perched Bronze Sparrow on Front-Right Basin Rim (Hero Asymmetry)
    const birdAng = -0.66;
    const rBird = L.rBasin - 0.02 * S;
    const bx = Math.sin(birdAng) * rBird;
    const bz = Math.cos(birdAng) * rBird;
    const by = L.basinRimY + 0.078 * S;

    const birdBody = markNamedPart(makeMesh('fountain_bird_body', makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.90, scaleZ: 1.35, seed: 11
    }), matBrass));
    birdBody.position.set(bx, by, bz);
    birdBody.rotation.y = birdAng + 0.9;
    animGroup.add(birdBody);

    const birdHead = makeMesh('fountain_bird_head', makeSmoothBlob(0.046 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.95, scaleY: 0.95, scaleZ: 1.0, seed: 13
    }), matBrass);
    birdHead.position.set(bx + Math.sin(birdAng + 0.9) * 0.055 * S, by + 0.055 * S, bz + Math.cos(birdAng + 0.9) * 0.055 * S);
    animGroup.add(birdHead);

    const birdTail = makeMesh('fountain_bird_tail', makeRoundedBox(0.042 * S, 0.016 * S, 0.095 * S, 0.006 * S, 1, 2.4), matBrass);
    birdTail.position.set(bx - Math.sin(birdAng + 0.9) * 0.085 * S, by + 0.015 * S, bz - Math.cos(birdAng + 0.9) * 0.085 * S);
    birdTail.rotation.set(0.32, birdAng + 0.9, 0);
    animGroup.add(birdTail);

    const birdBeak = makeMesh('fountain_bird_beak', makeLatheProfile([[0, 0], [0.016 * S, 0], [0, 0.042 * S]], 8), matBrass);
    birdBeak.position.set(bx + Math.sin(birdAng + 0.9) * 0.092 * S, by + 0.052 * S, bz + Math.cos(birdAng + 0.9) * 0.092 * S);
    birdBeak.rotation.set(Math.PI * 0.5, 0, -(birdAng + 0.9));
    animGroup.add(birdBeak);

    // Asymmetric Moss Cushions, Grass Tufts & Park Flowers (Clamped Strictly Inside Plinth)
    const rAccent = L.rPlinthBase - 0.16 * S;
    const mossGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: 21
    });
    const flowerGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 31
    });

    for (const [ci, cAng] of [[1, 0.68], [2, 2.42], [3, -2.18]]) {
      const mx = Math.sin(cAng) * rAccent;
      const mz = Math.cos(cAng) * rAccent;
      const moss = makeMesh(`fountain_moss_${ci}`, mossGeo, matMoss);
      moss.position.set(mx, L.plinthBaseH + 0.03 * S, mz);
      moss.rotation.y = cAng + (rand() - 0.5) * 0.4;
      animGroup.add(moss);

      const tuft = makeGroundFoliageClump(`fountain_grass_${ci}`, matMoss, {
        blades: 6, width: 0.045 * S, height: 0.18 * S, tiltDeg: 24
      });
      tuft.position.set(mx * 0.97, L.plinthBaseH + 0.01 * S, mz * 0.97);
      tuft.rotation.y = cAng;
      animGroup.add(tuft);

      const fl = makeMesh(`fountain_flower_${ci}`, flowerGeo, matFlower);
      fl.position.set(mx + Math.cos(cAng) * 0.05 * S, L.plinthBaseH + 0.095 * S, mz - Math.sin(cAng) * 0.05 * S);
      animGroup.add(fl);
    }
    mossGeo.dispose();
    flowerGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBase + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, crownTopY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('rim_perch', animGroup, [L.rBasin - 0.02 * S, L.basinRimY + 0.055 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBase, plinthStep, basinMesh], {
    name: 'col_fountain_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([pedBase, pedShaft, finialMesh], {
    name: 'col_fountain_column',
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