// Asset: sacrificial_ceremonial_bowl | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'sacrificial_ceremonial_bowl',
  name: 'Sacrificial Ceremonial Bowl',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_vessel', 'light_emitter', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'ritual', 'sacrificial', 'ceremonial', 'bowl', 'brazier', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ceremonial basin for ritual offerings, relics, or flame VFX',
    top_stack: 'Top center of the bowl rim for floating runes, smoke VFX, or stacked props',
    slot_1: 'Front ceremonial rim spout for incense, candles, or pouring VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'verdigris_bronze', 'crimson_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    pedestalStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod_claws',
      options: ['tripod_claws', 'stepped_plinth']
    },
    hasRitualOfferings: {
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
      label: 'Obsidian Ritual Tripod',
      values: { colorway: 'obsidian_gold', accentColor: '', bowlRadius: 0.34, pedestalStyle: 'tripod_claws', hasRitualOfferings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bronze Plinth',
      values: { colorway: 'verdigris_bronze', accentColor: '', bowlRadius: 0.26, pedestalStyle: 'stepped_plinth', hasRitualOfferings: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Brazier',
      values: { colorway: 'crimson_basalt', accentColor: '', bowlRadius: 0.46, pedestalStyle: 'tripod_claws', hasRitualOfferings: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Blood-Moon Ritual',
      values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', bowlRadius: 0.36, pedestalStyle: 'tripod_claws', hasRitualOfferings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Temple Stepped Plinth Basin',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', bowlRadius: 0.40, pedestalStyle: 'stepped_plinth', hasRitualOfferings: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ritual_sacrificial_dagger',
    'carved_stone_altar_table',
    'hanging_temple_censer',
    'arcane_rune_candle_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'verdigris_bronze', 'crimson_basalt'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.26, 0.46, 0.34);
  const pedestalStyle = pick(options.pedestalStyle, ['tripod_claws', 'stepped_plinth'], 'tripod_claws');
  const hasRitualOfferings = options.hasRitualOfferings !== undefined ? Boolean(options.hasRitualOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, pedestalStyle, hasRitualOfferings, nightMode, scale: scaleVal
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
    obsidian_gold:    { stone: '#454954', bowl: '#2B2E38', trim: '#D4A24C', iron: '#353B45', elixir: '#6E1428', glow: '#FF3B6B' },
    verdigris_bronze: { stone: '#68737A', bowl: '#4E6B62', trim: '#C89B54', iron: '#394648', elixir: '#144D5A', glow: '#00E5FF' },
    crimson_basalt:   { stone: '#54474A', bowl: '#4B282E', trim: '#E0A84B', iron: '#3A3236', elixir: '#7A2312', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBowl = bowlRadius * S;
  const pedestalH = (pedestalStyle === 'tripod_claws' ? 0.25 : 0.23) * S;
  const bowlH = 0.26 * S;
  const bowlBotY = pedestalH - 0.028 * S;
  const rimTopY = bowlBotY + bowlH;
  const rRim = rBowl * 1.04;
  const innerFloorY = bowlBotY + bowlH * 0.21;
  const liquidY = bowlBotY + bowlH * 0.68;
  const rLiquid = rBowl * 0.79;
  const rBaseRing = rBowl * 0.84;
  const baseRingH = 0.046 * S;

  const L = strictLayout({
    S, rBowl, pedestalH, bowlH, bowlBotY, rimTopY, rRim,
    innerFloorY, liquidY, rLiquid, rBaseRing, baseRingH
  });

  const matStone = makeMat('mat_bowl_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBowl = makeMat('mat_bowl_body', 'primary_surface', {
    color: pal.bowl,
    roughness: 0.54,
    metalness: 0.20,
    hdrMetalness: 0.48,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bowl_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_bowl_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matElixir = makeMat('mat_ritual_elixir', 'secondary_trim', {
    color: pal.elixir,
    roughness: 0.10,
    metalness: 0.14,
    clearcoat: 0.6,
    clearcoatRoughness: 0.08
  });
  const matGlow = makeMat('mat_ritual_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.38 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  const matMedallionDecal = makeCanvasDecal('mat_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#2A2420';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0B052';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F6D37A';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.24, cy + Math.sin(a) * rad * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.78, cy + Math.sin(a) * rad * 0.78);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.28
  });

  const matBasinSigil = makeCanvasDecal('mat_basin_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD27A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.64, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2;
      const a1 = ((i + 2) / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rad * 0.86, cy + Math.sin(a0) * rad * 0.86);
      ctx2d.lineTo(cx + Math.cos(a1) * rad * 0.86, cy + Math.sin(a1) * rad * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFE8B0';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.77, cy + Math.sin(a) * rad * 0.77, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bowl_stone) matByName.mat_bowl_stone.color.set(p.stone);
    if (matByName.mat_bowl_body) matByName.mat_bowl_body.color.set(p.bowl);
    if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(p.trim);
    if (matByName.mat_bowl_iron) matByName.mat_bowl_iron.color.set(p.iron);
    if (matByName.mat_ritual_elixir) matByName.mat_ritual_elixir.color.set(p.elixir);
    if (matByName.mat_ritual_glow) {
      matByName.mat_ritual_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ritual_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_ritual_glow, gHex, 1.38);
    }
    if (matByName.mat_basin_sigil_decal) {
      setDayEmissive(matByName.mat_basin_sigil_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_basin_sigil_decal, gHex, 1.15);
    }
  });

  const segLathe = lodSeg(28, 16);

  // 1. Primary Hollow Sculpted Ceremonial Basin (Watertight Double-Walled Lathe)
  const basinGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowl * 0.42, L.bowlBotY],
    [L.rBowl * 0.56, L.bowlBotY + L.bowlH * 0.14],
    [L.rBowl * 0.88, L.bowlBotY + L.bowlH * 0.42],
    [L.rBowl * 0.98, L.bowlBotY + L.bowlH * 0.72],
    [L.rBowl * 0.92, L.bowlBotY + L.bowlH * 0.86],
    [L.rBowl * 1.06, L.bowlBotY + L.bowlH * 0.95],
    [L.rBowl * 1.03, L.rimTopY],
    [L.rBowl * 0.90, L.rimTopY],
    [L.rBowl * 0.84, L.bowlBotY + L.bowlH * 0.85],
    [L.rBowl * 0.76, L.bowlBotY + L.bowlH * 0.56],
    [L.rBowl * 0.52, L.bowlBotY + L.bowlH * 0.30],
    [L.rBowl * 0.34, L.innerFloorY],
    [0, L.innerFloorY]
  ], segLathe, null, 42);
  const basinMesh = markNamedPart(makeMesh('ceremonial_bowl_basin', basinGeo, matBowl));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Gilded Rim Collar & Lower Belly Trim Ring
  const rimCollarGeo = new THREE.TorusGeometry(L.rBowl * 1.005, 0.022 * S, 10, segLathe);
  const rimCollar = markNamedPart(makeMesh('bowl_rim_collar', rimCollarGeo, matTrim));
  rimCollar.rotation.x = Math.PI / 2;
  rimCollar.position.set(0, L.bowlBotY + L.bowlH * 0.94, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rBowl * 0.895, 0.015 * S, 8, segLathe);
  const bellyBand = markNamedPart(makeMesh('bowl_belly_band', bellyBandGeo, matTrim));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, L.bowlBotY + L.bowlH * 0.42, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  // 2. Pedestal Structure (Tripod Claws vs. Stepped Stone Plinth)
  if (pedestalStyle === 'tripod_claws') {
    const baseRingGeo = makeLatheProfile([
      [0, 0],
      [L.rBaseRing, 0],
      [L.rBaseRing * 0.96, L.baseRingH * 0.72],
      [L.rBaseRing * 0.88, L.baseRingH],
      [L.rBaseRing * 0.62, L.baseRingH],
      [L.rBaseRing * 0.54, L.baseRingH * 0.52],
      [0, L.baseRingH * 0.44]
    ], segLathe, null, 38);
    const baseRing = markNamedPart(makeMesh('tripod_base_plinth', baseRingGeo, matStone));
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const baseTrimGeo = new THREE.TorusGeometry(L.rBaseRing * 0.92, 0.012 * S, 8, segLathe);
    const baseTrim = makeMesh('tripod_base_trim', baseTrimGeo, matTrim);
    baseTrim.rotation.x = Math.PI / 2;
    baseTrim.position.set(0, L.baseRingH * 0.82, 0);
    animGroup.add(baseTrim);
    baseTrimGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.044 * S, -0.020 * S],
      [0.044 * S, -0.020 * S],
      [0.056 * S, 0.028 * S],
      [0.026 * S, 0.068 * S],
      [-0.026 * S, 0.068 * S],
      [-0.056 * S, 0.028 * S]
    ], 0.036 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }));

    const collarGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.048 * S, 0.020 * S],
      [0.042 * S, 0.040 * S],
      [0, 0.040 * S]
    ], 12);

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rFoot = L.rBaseRing * 0.78;
      const rKnee = L.rBowl * 0.84;
      const rTop = L.rBowl * 0.62;
      const legPts = [
        [ca * rFoot, L.baseRingH * 0.65, sa * rFoot],
        [ca * rKnee, L.pedestalH * 0.56, sa * rKnee],
        [ca * (rTop + 0.04 * S), L.bowlBotY + L.bowlH * 0.22, sa * (rTop + 0.04 * S)],
        [ca * (rTop * 0.82), L.bowlBotY + L.bowlH * 0.34, sa * (rTop * 0.82)]
      ];
      const legGeo = makeTaperedTube(
        legPts,
        [0.038 * S, 0.034 * S, 0.042 * S, 0.032 * S],
        12, 10,
        { profile: 'round', capEnds: true }
      );
      const legMesh = markNamedPart(makeMesh(`tripod_leg_${i + 1}`, legGeo, matIron));
      animGroup.add(legMesh);
      legGeo.dispose();

      const clawMesh = makeMesh(`tripod_claw_${i + 1}`, clawGeo, matTrim);
      clawMesh.position.set(ca * rFoot, L.baseRingH * 0.88, sa * rFoot);
      clawMesh.rotation.y = -ang + Math.PI / 2;
      animGroup.add(clawMesh);

      const kneeCollar = makeMesh(`tripod_knee_collar_${i + 1}`, collarGeo, matTrim);
      kneeCollar.position.set(ca * rKnee, L.pedestalH * 0.52, sa * rKnee);
      animGroup.add(kneeCollar);
    }
    clawGeo.dispose();
    collarGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, L.bowlBotY - 0.085 * S],
      [0.018 * S, L.bowlBotY - 0.060 * S],
      [0.056 * S, L.bowlBotY - 0.025 * S],
      [0.040 * S, L.bowlBotY + 0.015 * S],
      [0, L.bowlBotY + 0.020 * S]
    ], 16);
    const finialMesh = markNamedPart(makeMesh('bowl_under_finial', finialGeo, matTrim));
    animGroup.add(finialMesh);
    finialGeo.dispose();
  } else {
    const octPts = (rad) => {
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
      }
      return pts;
    };
    const tier1H = 0.064 * S;
    const tier2H = 0.118 * S;
    const tier3H = 0.052 * S;

    const tier1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rBaseRing * 0.96), tier1H, 0.012 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const tier1 = markNamedPart(makeMesh('plinth_tier_base', tier1Geo, matStone));
    tier1.position.set(0, tier1H * 0.5, 0);
    animGroup.add(tier1);
    tier1Geo.dispose();

    const tier2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rBowl * 0.58), tier2H, 0.010 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const tier2 = markNamedPart(makeMesh('plinth_tier_column', tier2Geo, matStone));
    tier2.position.set(0, tier1H + tier2H * 0.5 - 0.006 * S, 0);
    animGroup.add(tier2);
    tier2Geo.dispose();

    const tier3Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rBowl * 0.68), tier3H, 0.010 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    const tier3 = markNamedPart(makeMesh('plinth_tier_capital', tier3Geo, matTrim));
    tier3.position.set(0, tier1H + tier2H + tier3H * 0.5 - 0.014 * S, 0);
    animGroup.add(tier3);
    tier3Geo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [0.115 * S, 0],
      [0.092 * S, 0.055 * S],
      [0.052 * S, 0.145 * S],
      [0, 0.155 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const bMesh = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matIron);
      bMesh.position.set(Math.cos(ang) * (L.rBowl * 0.44), tier1H - 0.008 * S, Math.sin(ang) * (L.rBowl * 0.44));
      bMesh.rotation.y = -ang + Math.PI / 2;
      animGroup.add(bMesh);
    }
    buttressGeo.dispose();
  }

  // 3. Secondary Ritual Ornamentation (4-View Detail: Rim Crests, Handles, Medallions, Rivets)
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.055 * S, -0.022 * S],
    [0.055 * S, -0.022 * S],
    [0.042 * S, 0.036 * S],
    [0, 0.068 * S],
    [-0.042 * S, 0.036 * S]
  ], 0.030 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const crest = makeMesh(`bowl_rim_crest_${i + 1}`, crestGeo, matTrim);
    crest.position.set(Math.sin(ang) * (L.rBowl * 0.99), L.rimTopY + 0.004 * S, Math.cos(ang) * (L.rBowl * 0.99));
    crest.rotation.y = ang;
    crest.rotation.x = 0.24;
    animGroup.add(crest);
  }
  crestGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.088 * S, 0.012 * S, 2, 2.4));
  const dropRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const boss = markNamedPart(makeMesh(`bowl_handle_boss_${sideTag}`, bossGeo, matTrim));
    boss.position.set(sx * (L.rBowl * 0.955), L.bowlBotY + L.bowlH * 0.64, 0);
    animGroup.add(boss);

    const ring = markNamedPart(makeMesh(`bowl_handle_ring_${sideTag}`, dropRingGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.18;
    ring.position.set(sx * (L.rBowl * 0.985 + 0.012 * S), L.bowlBotY + L.bowlH * 0.52, 0);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  dropRingGeo.dispose();

  const medFrameGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.068 * S, -0.014 * S],
    [0.072 * S, 0.006 * S],
    [0.060 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const medGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));

  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    const medMesh = markNamedPart(makeMesh(`bowl_medallion_${faceTag}`, medFrameGeo, matTrim));
    medMesh.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
    medMesh.position.set(0, L.bowlBotY + L.bowlH * 0.62, sz * (L.rBowl * 0.945));
    animGroup.add(medMesh);

    mountSurfaceDecal(`bowl_medallion_crest_${faceTag}`, medMesh, matMedallionDecal, [0.106 * S, 0.106 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: medMesh
    });

    const gemMesh = makeMesh(`bowl_medallion_gem_${faceTag}`, medGemGeo, matGlow, false);
    gemMesh.position.set(0, L.bowlBotY + L.bowlH * 0.62, sz * (L.rBowl * 0.945 + 0.024 * S));
    animGroup.add(gemMesh);
  }
  medFrameGeo.dispose();
  medGemGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rStud = L.rBowl * 0.902;
    const rivet = makeMesh(`bowl_belly_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.sin(ang) * rStud, L.bowlBotY + L.bowlH * 0.42, Math.cos(ang) * rStud);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Tertiary Basin Contents & Ritual Offerings
  if (hasRitualOfferings) {
    const poolGeo = makeLatheProfile([
      [0, L.innerFloorY + 0.004 * S],
      [L.rLiquid, L.innerFloorY + 0.004 * S],
      [L.rLiquid, L.liquidY - 0.006 * S],
      [L.rLiquid * 0.92, L.liquidY],
      [0, L.liquidY]
    ], segLathe);
    const poolMesh = markNamedPart(makeMesh('ritual_elixir_pool', poolGeo, matElixir));
    animGroup.add(poolMesh);
    poolGeo.dispose();

    mountSurfaceDecal('ritual_basin_sigil', poolMesh, matBasinSigil, [L.rLiquid * 1.56, L.rLiquid * 1.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    heroCrystalGeo.scale(0.76, 1.55, 0.76);
    const heroCrystal = markNamedPart(makeMesh('ritual_core_crystal', heroCrystalGeo, matGlow, false));
    heroCrystal.position.set(0, L.liquidY + 0.044 * S, 0);
    heroCrystal.rotation.set(0.06, 0.35, -0.05);
    animGroup.add(heroCrystal);
    heroCrystalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    shardGeo.scale(0.68, 1.45, 0.68);
    const shardOffsets = [
      [-0.085, 0.018, 0.052, 0.28, 0.5, -0.32],
      [0.092, 0.014, 0.034, -0.22, 1.8, 0.26],
      [-0.018, 0.020, -0.094, -0.34, 2.7, 0.14]
    ];
    for (let i = 0; i < shardOffsets.length; i++) {
      const [sx, sy, sz, rx, ry, rz] = shardOffsets[i];
      const shard = makeMesh(`ritual_crystal_shard_${i + 1}`, shardGeo, matGlow, false);
      shard.position.set(sx * S, L.liquidY + sy * S, sz * S);
      shard.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    const coneGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.016 * S, 0.038 * S],
      [0, 0.058 * S]
    ], 10);
    const emberGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const coneSpecs = [
      [L.rBowl * 0.94, L.rimTopY - 0.005 * S, L.rBowl * 0.32],
      [L.rBowl * 0.86, L.rimTopY - 0.005 * S, L.rBowl * 0.48]
    ];
    for (let i = 0; i < coneSpecs.length; i++) {
      const [cx, cy, cz] = coneSpecs[i];
      const cone = makeMesh(`ritual_incense_cone_${i + 1}`, coneGeo, matStone);
      cone.position.set(cx, cy, cz);
      animGroup.add(cone);

      const ember = makeMesh(`ritual_incense_ember_${i + 1}`, emberGeo, matGlow, false);
      ember.position.set(cx, cy + 0.054 * S, cz);
      animGroup.add(ember);
    }
    coneGeo.dispose();
    emberGeo.dispose();

    const offeringRingGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 16);
    const ring1 = makeMesh('ritual_offering_ring_1', offeringRingGeo, matTrim);
    ring1.position.set(-L.rLiquid * 0.46, L.liquidY + 0.006 * S, L.rLiquid * 0.36);
    ring1.rotation.set(Math.PI * 0.42, 0.3, 0.25);
    animGroup.add(ring1);

    const ring2 = makeMesh('ritual_offering_ring_2', offeringRingGeo, matTrim);
    ring2.position.set(L.rLiquid * 0.42, L.liquidY + 0.004 * S, -L.rLiquid * 0.34);
    ring2.rotation.set(Math.PI * 0.48, -0.4, -0.2);
    animGroup.add(ring2);
    offeringRingGeo.dispose();
  } else {
    const floorSealGeo = makeLatheProfile([
      [0, L.innerFloorY - 0.002 * S],
      [L.rBowl * 0.32, L.innerFloorY - 0.002 * S],
      [L.rBowl * 0.30, L.innerFloorY + 0.010 * S],
      [0, L.innerFloorY + 0.010 * S]
    ], 20);
    const floorSeal = markNamedPart(makeMesh('basin_floor_seal', floorSealGeo, matTrim));
    animGroup.add(floorSeal);
    floorSealGeo.dispose();

    mountSurfaceDecal('basin_empty_sigil', floorSeal, matBasinSigil, [L.rBowl * 0.52, L.rBowl * 0.52], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 5. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, hasRitualOfferings ? L.liquidY + 0.02 * S : L.innerFloorY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.rimTopY + 0.01 * S, L.rRim * 0.90], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ceremonial_bowl',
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