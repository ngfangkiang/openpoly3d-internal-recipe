// Asset: sand_timer_hourglass | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Turned wood & brass hourglass with blown glass bulbs, dynamic sand progress, celestial top dial, and optional astrolabe gimbal rings.
// Knobs: colorway, accentColor, timerHeight, pillarCount, hasGimbalRings, sandProgress, nightMode.

export const meta = {
  id: 'sand_timer_hourglass',
  name: 'Sand Timer Hourglass',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'countdown_timer', 'customizable_colorway'],
  sceneTags: ['hourglass', 'sand_timer', 'dungeon', 'alchemy', 'study', 'prop', 'chronometer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top cap center for small candles, gems, or arcane tokens',
    vfx_origin: 'Center waist of the hourglass for time-magic glow or shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'ebony_silver', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    timerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasGimbalRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sandProgress: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Hourglass',
      values: { colorway: 'royal_brass', accentColor: '', timerHeight: 0.58, pillarCount: 4, hasGimbalRings: true, sandProgress: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pocket Timer',
      values: { colorway: 'ebony_silver', accentColor: '', timerHeight: 0.44, pillarCount: 3, hasGimbalRings: false, sandProgress: 0.15, nightMode: false }
    },
    grand_max: {
      label: 'Grand Celestial Chronometer',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', timerHeight: 0.76, pillarCount: 6, hasGimbalRings: true, sandProgress: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Nocturne Hourglass',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', timerHeight: 0.62, pillarCount: 4, hasGimbalRings: true, sandProgress: 0.50, nightMode: true }
    },
    alt_silhouette: {
      label: 'Slender Scholar Glass',
      values: { colorway: 'ebony_silver', accentColor: '#FF3B6B', timerHeight: 0.68, pillarCount: 3, hasGimbalRings: false, sandProgress: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'alchemist_potion_rack',
    'brass_armillary_sphere',
    'wax_sealed_spellbook',
    'antique_desk_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'ebony_silver', 'arcane_obsidian'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const timerHeight = clamp(options.timerHeight, 0.44, 0.76, 0.58);
  const pillarCount = clampInt(options.pillarCount, 3, 6, 4);
  const hasGimbalRings = options.hasGimbalRings !== undefined ? Boolean(options.hasGimbalRings) : true;
  const sandProgress = clamp(options.sandProgress, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, timerHeight, pillarCount, hasGimbalRings, sandProgress, nightMode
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
    royal_brass:     { wood: '#7D4F2A', metal: '#D4A24C', iron: '#3A414A', sand: '#E2C285', gem: '#FF9E2C', dialBg: '#2B1D12' },
    ebony_silver:    { wood: '#3D3638', metal: '#B8C4D0', iron: '#2A3038', sand: '#D8CFC0', gem: '#FF3B6B', dialBg: '#22262E' },
    arcane_obsidian: { wood: '#2B2F3B', metal: '#9AA8BA', iron: '#1E222B', sand: '#9ED8E8', gem: '#00E5FF', dialBg: '#161B26' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rBase = 0.185;
  const footH = 0.024;
  const plinthH = 0.068;
  const capH = 0.056;
  const baseTopY = footH + plinthH;
  const capTopY = timerHeight;
  const capBotY = capTopY - capH;
  const chamberH = capBotY - baseTopY;
  const midY = baseTopY + chamberH * 0.5;
  const rBulbMax = 0.092;
  const rNeck = 0.017;
  const rPillarRing = rBase * 0.80;
  const rPillarShaft = 0.011;
  const rGimbal = 0.113;

  const L = strictLayout({
    timerHeight, pillarCount, hasGimbalRings, sandProgress,
    rBase, footH, plinthH, capH, baseTopY, capBotY, capTopY,
    chamberH, midY, rBulbMax, rNeck, rPillarRing, rPillarShaft, rGimbal
  });

  const matWood = makeMat('mat_timer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_timer_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_timer_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matSand = makeMat('mat_timer_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_timer_glass', 'glass_clear', {
    color: '#B8E8FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matGem = makeMat('mat_timer_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_timer_wood) matByName.mat_timer_wood.color.set(p.wood);
    if (matByName.mat_timer_metal) matByName.mat_timer_metal.color.set(p.metal);
    if (matByName.mat_timer_iron) matByName.mat_timer_iron.color.set(p.iron);
    if (matByName.mat_timer_sand) matByName.mat_timer_sand.color.set(p.sand);
    if (matByName.mat_timer_gem) {
      matByName.mat_timer_gem.color.set(gHex);
      setDayEmissive(matByName.mat_timer_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_timer_gem, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 16);
  const bulbSeg = lodSeg(28, 18);

  // 1. Turned Wood Plinth Base & Stepped Brass Rim
  const basePlinthGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBase * 0.96, L.footH],
    [L.rBase * 1.00, L.footH + L.plinthH * 0.18],
    [L.rBase * 0.95, L.footH + L.plinthH * 0.42],
    [L.rBase * 0.87, L.footH + L.plinthH * 0.65],
    [L.rBase * 0.91, L.footH + L.plinthH * 0.84],
    [L.rBase * 0.85, L.baseTopY],
    [0, L.baseTopY]
  ], radialSeg);
  const basePlinth = markNamedPart(makeMesh('timer_base_plinth', basePlinthGeo, matWood));
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH + L.plinthH * 0.14],
    [L.rBase * 1.022, L.footH + L.plinthH * 0.16],
    [L.rBase * 1.022, L.footH + L.plinthH * 0.30],
    [L.rBase * 0.96, L.footH + L.plinthH * 0.34],
    [0, L.footH + L.plinthH * 0.34]
  ], radialSeg));
  const baseRim = markNamedPart(makeMesh('timer_base_brass_rim', baseRimGeo, matMetal));
  animGroup.add(baseRim);
  baseRimGeo.dispose();

  // 2. Sculpted Top Cap & Brass Bezel
  const topCapGeo = makeLatheProfile([
    [0, L.capBotY],
    [L.rBase * 0.85, L.capBotY],
    [L.rBase * 0.92, L.capBotY + L.capH * 0.24],
    [L.rBase * 0.88, L.capBotY + L.capH * 0.55],
    [L.rBase * 0.94, L.capBotY + L.capH * 0.82],
    [L.rBase * 0.86, L.capTopY],
    [0, L.capTopY]
  ], radialSeg);
  const topCap = markNamedPart(makeMesh('timer_top_cap', topCapGeo, matWood));
  animGroup.add(topCap);
  topCapGeo.dispose();

  const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capBotY + L.capH * 0.68],
    [L.rBase * 0.965, L.capBotY + L.capH * 0.72],
    [L.rBase * 0.965, L.capBotY + L.capH * 0.86],
    [L.rBase * 0.88, L.capBotY + L.capH * 0.92],
    [0, L.capBotY + L.capH * 0.92]
  ], radialSeg));
  const topRim = markNamedPart(makeMesh('timer_top_brass_rim', topRimGeo, matMetal));
  animGroup.add(topRim);
  topRimGeo.dispose();

  // 3. Top Celestial Dial Decal (Unobstructed +Y Top-Down Detail)
  const matDialDecal = makeCanvasDecal('mat_timer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 6, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.74, cy + Math.sin(a) * rOuter * 0.74);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.92, cy + Math.sin(a) * rOuter * 0.92);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.metal;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tipR = i % 2 === 0 ? rOuter * 0.64 : rOuter * 0.42;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(a + 0.24) * rOuter * 0.16, cy + Math.sin(a + 0.24) * rOuter * 0.16);
      ctx2d.lineTo(cx + Math.cos(a - 0.24) * rOuter * 0.16, cy + Math.sin(a - 0.24) * rOuter * 0.16);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = gemHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  const dialDiam = L.rBase * 0.86 * 2 * 0.84;
  mountSurfaceDecal('timer_top_dial', topCap, matDialDecal, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Lower & Upper Brass Bulb Cup Sockets
  const cupH = 0.028;
  const botCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseTopY - 0.010],
    [L.rBulbMax * 0.96, L.baseTopY - 0.010],
    [L.rBulbMax * 0.98, L.baseTopY + cupH * 0.55],
    [L.rBulbMax * 0.86, L.baseTopY + cupH],
    [0, L.baseTopY + cupH]
  ], radialSeg));
  const botCup = markNamedPart(makeMesh('timer_bulb_cup_bot', botCupGeo, matMetal));
  animGroup.add(botCup);
  botCupGeo.dispose();

  const topCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capBotY - cupH],
    [L.rBulbMax * 0.86, L.capBotY - cupH],
    [L.rBulbMax * 0.98, L.capBotY - cupH * 0.55],
    [L.rBulbMax * 0.96, L.capBotY + 0.010],
    [0, L.capBotY + 0.010]
  ], radialSeg));
  const topCup = markNamedPart(makeMesh('timer_bulb_cup_top', topCupGeo, matMetal));
  animGroup.add(topCup);
  topCupGeo.dispose();

  // 5. Bun Feet, Turned Baluster Pillars & Perimeter Acorn Finials
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018, 0],
    [0.026, L.footH * 0.45],
    [0.022, L.footH + 0.010],
    [0, L.footH + 0.010]
  ], 12));

  const pBot = L.baseTopY - 0.010;
  const pTop = L.capBotY + 0.010;
  const pSpan = pTop - pBot;
  const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, pBot],
    [L.rPillarShaft * 1.55, pBot],
    [L.rPillarShaft * 1.55, pBot + pSpan * 0.07],
    [L.rPillarShaft * 1.15, pBot + pSpan * 0.13],
    [L.rPillarShaft * 0.92, pBot + pSpan * 0.28],
    [L.rPillarShaft * 1.28, pBot + pSpan * 0.46],
    [L.rPillarShaft * 1.48, pBot + pSpan * 0.50],
    [L.rPillarShaft * 1.28, pBot + pSpan * 0.54],
    [L.rPillarShaft * 0.92, pBot + pSpan * 0.72],
    [L.rPillarShaft * 1.15, pBot + pSpan * 0.87],
    [L.rPillarShaft * 1.55, pBot + pSpan * 0.93],
    [L.rPillarShaft * 1.55, pTop],
    [0, pTop]
  ], 14));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capTopY - 0.008],
    [0.015, L.capTopY - 0.008],
    [0.017, L.capTopY + 0.006],
    [0.011, L.capTopY + 0.018],
    [0.013, L.capTopY + 0.026],
    [0.005, L.capTopY + 0.036],
    [0, L.capTopY + 0.040]
  ], 12));

  const angleOffset = Math.PI / L.pillarCount;
  for (let i = 0; i < L.pillarCount; i++) {
    const ang = angleOffset + (i / L.pillarCount) * Math.PI * 2;
    const cx = Math.cos(ang) * L.rPillarRing;
    const cz = Math.sin(ang) * L.rPillarRing;

    const foot = makeMesh(`timer_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(cx * 1.04, 0, cz * 1.04);
    animGroup.add(foot);

    const pillar = makeMesh(`timer_pillar_${i + 1}`, pillarGeo, matMetal);
    pillar.position.set(cx, 0, cz);
    animGroup.add(pillar);

    const finial = makeMesh(`timer_finial_${i + 1}`, finialGeo, matMetal);
    finial.position.set(cx, 0, cz);
    animGroup.add(finial);
  }
  footGeo.dispose();
  pillarGeo.dispose();
  finialGeo.dispose();

  // 6. Front Nameplate Plaque (+Z) & Rear Decorative Medallion (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.036, 0.018, 0.005, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('timer_front_plaque', plaqueGeo, matMetal));
  frontPlaque.position.set(0, L.footH + L.plinthH * 0.56, L.rBase * 0.90);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_timer_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONOS XII', w * 0.5, h * 0.52, w - 20);
  }, { width: 192, height: 64, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('timer_front_nameplate', frontPlaque, matPlaqueDecal, [0.084, 0.028], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const rearCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.018], [0.032, 0.018], [0.024, -0.016], [0, -0.024], [-0.024, -0.016]],
    0.016, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const rearCrest = makeMesh('timer_rear_medallion', rearCrestGeo, matMetal);
  rearCrest.position.set(0, L.footH + L.plinthH * 0.56, -L.rBase * 0.90);
  animGroup.add(rearCrest);
  rearCrestGeo.dispose();

  // 7. Continuous Blown Glass Bulbs (Analytic Radius Curve)
  const glassBotY = L.baseTopY + cupH * 0.35;
  const glassTopY = L.capBotY - cupH * 0.35;
  const halfGlassH = (glassTopY - glassBotY) * 0.5;
  const evalBulbRadius = (uNorm) => {
    const a = Math.abs(uNorm);
    if (a < 0.08) return L.rNeck;
    const t = (a - 0.08) / 0.92;
    const bell = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.88);
    return L.rNeck + (L.rBulbMax - L.rNeck) * Math.max(0.08, bell);
  };

  const glassPairs = [[0, glassBotY]];
  const sampleSteps = 26;
  for (let s = 0; s <= sampleSteps; s++) {
    const frac = s / sampleSteps;
    const uNorm = frac * 2 - 1;
    const yVal = L.midY + uNorm * halfGlassH;
    const rVal = s === 0 || s === sampleSteps ? L.rBulbMax * 0.72 : evalBulbRadius(uNorm);
    glassPairs.push([rVal, yVal]);
  }
  glassPairs.push([0, glassTopY]);

  const glassGeo = makeLatheProfile(glassPairs, bulbSeg);
  const glassMesh = markNamedPart(makeMesh('timer_glass_bulbs', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 8. Sculpted Brass Waist Collar & Localized Arcane Rune Ring
  const waistCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.midY - 0.018],
    [L.rNeck + 0.015, L.midY - 0.018],
    [L.rNeck + 0.021, L.midY - 0.008],
    [L.rNeck + 0.021, L.midY + 0.008],
    [L.rNeck + 0.015, L.midY + 0.018],
    [0, L.midY + 0.018]
  ], radialSeg));
  const waistCollar = markNamedPart(makeMesh('timer_waist_collar', waistCollarGeo, matMetal));
  animGroup.add(waistCollar);
  waistCollarGeo.dispose();

  const waistRuneGeo = new THREE.TorusGeometry(L.rNeck + 0.021, 0.0038, 8, radialSeg);
  const waistRune = markNamedPart(makeMesh('timer_waist_rune_ring', waistRuneGeo, matGem, false));
  waistRune.rotation.x = Math.PI * 0.5;
  waistRune.position.set(0, L.midY, 0);
  animGroup.add(waistRune);
  waistRuneGeo.dispose();

  // 9. Dynamic Interior Sand (Upper Funnel, Lower Repose Mound, Falling Stream)
  const sandInset = 0.0075;
  const upperRem = 1.0 - L.sandProgress;
  if (upperRem > 0.04) {
    const uTopMax = 0.14 + upperRem * 0.62;
    const uBotMin = 0.06;
    const funnelDip = L.sandProgress > 0.04 ? Math.min(0.022, halfGlassH * upperRem * 0.24) : 0.004;
    const upperPairs = [[0, L.midY + uBotMin * halfGlassH]];
    const uSegs = 10;
    for (let k = 0; k <= uSegs; k++) {
      const f = k / uSegs;
      const u = uBotMin + f * (uTopMax - uBotMin);
      const rOuter = Math.max(0.006, evalBulbRadius(u) - sandInset);
      upperPairs.push([rOuter, L.midY + u * halfGlassH]);
    }
    const yTopRim = L.midY + uTopMax * halfGlassH;
    const rTopRim = Math.max(0.008, evalBulbRadius(uTopMax) - sandInset);
    upperPairs.push([rTopRim * 0.55, yTopRim - funnelDip * 0.45]);
    upperPairs.push([0, yTopRim - funnelDip]);

    const upperSandGeo = makeLatheProfile(upperPairs, 20);
    const upperSand = markNamedPart(makeMesh('timer_sand_upper', upperSandGeo, matSand, false));
    animGroup.add(upperSand);
    upperSandGeo.dispose();
  }

  let lowerPeakY = glassBotY + 0.012;
  if (L.sandProgress > 0.04) {
    const uFloor = -0.94;
    const yFloor = L.midY + uFloor * halfGlassH;
    const fillFrac = L.sandProgress;
    const uEdge = uFloor + 0.10 + fillFrac * 0.36;
    const yEdge = L.midY + uEdge * halfGlassH;
    lowerPeakY = yEdge + 0.016 + fillFrac * halfGlassH * 0.28;
    const lowerPairs = [[0, yFloor]];
    const lSegs = 8;
    for (let k = 0; k <= lSegs; k++) {
      const f = k / lSegs;
      const u = uFloor + f * (uEdge - uFloor);
      const rOuter = Math.max(0.010, evalBulbRadius(u) - sandInset);
      lowerPairs.push([rOuter, L.midY + u * halfGlassH]);
    }
    const rShoulder = Math.max(0.012, evalBulbRadius(uEdge) - sandInset);
    lowerPairs.push([rShoulder * 0.48, yEdge + (lowerPeakY - yEdge) * 0.58]);
    lowerPairs.push([0, lowerPeakY]);

    const lowerSandGeo = makeLatheProfile(lowerPairs, 20);
    const lowerSand = markNamedPart(makeMesh('timer_sand_lower', lowerSandGeo, matSand, false));
    animGroup.add(lowerSand);
    lowerSandGeo.dispose();
  }

  if (L.sandProgress > 0.04 && L.sandProgress < 0.96) {
    const streamTopY = L.midY + 0.012;
    const streamBotY = Math.max(glassBotY + 0.008, lowerPeakY - 0.010);
    const streamGeo = makeLatheProfile([
      [0, streamBotY],
      [0.0048, streamBotY],
      [0.0032, (streamBotY + streamTopY) * 0.5],
      [0.0042, streamTopY],
      [0, streamTopY]
    ], 10);
    const sandStream = markNamedPart(makeMesh('timer_sand_stream', streamGeo, matSand, false));
    animGroup.add(sandStream);
    streamGeo.dispose();
  }

  // 10. Optional Astrolabe Gimbal Rings (Autonomous Rotary Extension)
  if (L.hasGimbalRings) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.midY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 4, spinAxis: 'y' }
    }));

    const eqRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGimbal, 0.0062, 10, radialSeg));
    const eqRing = markNamedPart(makeMesh('timer_gimbal_equator', eqRingGeo, matMetal));
    eqRing.rotation.x = Math.PI * 0.5;
    ringPivot.add(eqRing);
    eqRingGeo.dispose();

    const merRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGimbal * 0.98, 0.0052, 10, radialSeg));
    const merRing = markNamedPart(makeMesh('timer_gimbal_meridian', merRingGeo, matMetal));
    merRing.rotation.set(0.32, 0.0, 0.28);
    ringPivot.add(merRing);
    merRingGeo.dispose();

    const trunnionGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012, 0)));
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `timer_gimbal_spoke_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.rNeck + 0.014), 0, 0],
        [sx * L.rGimbal, 0, 0],
        0.0045,
        matMetal,
        { embed: 0.006, radialSeg: 8, parent: ringPivot }
      );

      const stud = makeMesh(`timer_gimbal_gem_${sx > 0 ? 'l' : 'r'}`, trunnionGemGeo, matGem, false);
      stud.position.set(sx * (L.rGimbal + 0.007), 0, 0);
      ringPivot.add(stud);
    }
    trunnionGemGeo.dispose();
  }

  // 11. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', animGroup, [0, L.midY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hourglass_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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