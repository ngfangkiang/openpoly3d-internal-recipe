// Asset: card_hourglass_prop | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop card-game hourglass timer with turned brass frame, opaque dual-bulb sand, arcane waist core, and optional fanned playing cards.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'card_hourglass_prop',
  name: 'Card Hourglass Prop',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_timer', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card', 'hourglass', 'timer', 'tabletop', 'prop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for tabletop pickup or hand display',
    top_stack: 'Top cap surface for placing a mini token, die, or card marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_velvet',
      options: ['royal_velvet', 'gilded_arcane', 'crimson_casino']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sandProgress: {
      type: 'number',
      group: 'proportion',
      default: 0.35,
      min: 0.15,
      max: 0.85,
      step: 0.05
    },
    hasCardFan: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Velvet Timer',
      values: { colorway: 'royal_velvet', accentColor: '', sandProgress: 0.35, hasCardFan: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Casino Glass',
      values: { colorway: 'crimson_casino', accentColor: '', sandProgress: 0.20, hasCardFan: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arcane Hourglass',
      values: { colorway: 'gilded_arcane', accentColor: '', sandProgress: 0.80, hasCardFan: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Midnight Turn',
      values: { colorway: 'gilded_arcane', accentColor: '#00E5FF', sandProgress: 0.50, hasCardFan: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Crimson Timer',
      values: { colorway: 'crimson_casino', accentColor: '#FF9E2C', sandProgress: 0.65, hasCardFan: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_set',
    'velvet_card_deck_box',
    'brass_dealer_token',
    'tabletop_score_tracker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_velvet', 'gilded_arcane', 'crimson_casino'], 'royal_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sandProgress = clamp(options.sandProgress, 0.15, 0.85, 0.35);
  const hasCardFan = options.hasCardFan !== undefined ? Boolean(options.hasCardFan) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, sandProgress, hasCardFan, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'epic'
  });

  const PALETTES = {
    royal_velvet:   { wood: '#6E4726', velvet: '#274C9C', brass: '#D4A24C', darkMetal: '#3A414A', sand: '#E6C27A', glow: '#FF9E2C', card: '#FFF6E5' },
    gilded_arcane:  { wood: '#4A364B', velvet: '#4C2B78', brass: '#E2B454', darkMetal: '#323846', sand: '#D4D9F2', glow: '#00E5FF', card: '#F7F3EA' },
    crimson_casino: { wood: '#5A2D24', velvet: '#A62838', brass: '#D8A648', darkMetal: '#2E333B', sand: '#EAC480', glow: '#FF3B6B', card: '#FFF8EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_velvet;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.016 * S;
  const baseW = 0.236 * S;
  const baseD = 0.236 * S;
  const baseH = 0.044 * S;
  const baseTopY = footH + baseH;
  const chamberH = 0.292 * S;
  const capW = 0.228 * S;
  const capD = 0.228 * S;
  const capH = 0.038 * S;
  const capBotY = baseTopY + chamberH;
  const capTopY = capBotY + capH;
  const glassBotY = baseTopY + 0.004 * S;
  const glassTopY = capBotY - 0.004 * S;
  const glassH = glassTopY - glassBotY;
  const waistY = glassBotY + glassH * 0.5;
  const rBulb = 0.072 * S;
  const rWaist = 0.014 * S;
  const rSeat = 0.056 * S;
  const pillarOff = 0.086 * S;
  const rPillar = 0.013 * S;
  const cardW = 0.068 * S;
  const cardH = 0.104 * S;
  const cardD = 0.0045 * S;

  const L = strictLayout({
    S, footH, baseW, baseD, baseH, baseTopY, chamberH,
    capW, capD, capH, capBotY, capTopY,
    glassBotY, glassTopY, glassH, waistY,
    rBulb, rWaist, rSeat, pillarOff, rPillar,
    cardW, cardH, cardD
  });

  const matWood = makeMat('mat_hourglass_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_hourglass_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_hourglass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_hourglass_iron', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSand = makeMat('mat_hourglass_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.80, metalness: 0.02
  });
  const matCard = makeMat('mat_card_stock', 'primary_surface', {
    color: pal.card, roughness: 0.52, metalness: 0.02
  });
  const matGlass = makeMat('mat_hourglass_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matCoreGlow = makeMat('mat_hourglass_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_velvet;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hourglass_wood) matByName.mat_hourglass_wood.color.set(p.wood);
    if (matByName.mat_hourglass_velvet) matByName.mat_hourglass_velvet.color.set(p.velvet);
    if (matByName.mat_hourglass_brass) matByName.mat_hourglass_brass.color.set(p.brass);
    if (matByName.mat_hourglass_iron) matByName.mat_hourglass_iron.color.set(p.darkMetal);
    if (matByName.mat_hourglass_sand) matByName.mat_hourglass_sand.color.set(p.sand);
    if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
    if (matByName.mat_hourglass_core) {
      matByName.mat_hourglass_core.color.set(gHex);
      setDayEmissive(matByName.mat_hourglass_core, gHex, 0.28);
      setNightEmissive(matByName.mat_hourglass_core, gHex, 1.35);
    }
  });

  // Base plinth, stepped brass trim, velvet inlay, and 4 bun feet
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.96 });
  const baseMesh = markNamedPart(makeMesh('hourglass_base_plinth', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, 0.011 * S, L.baseD + 0.012 * S, 0.005 * S, 2, 2.5));
  const baseRim = makeMesh('hourglass_base_rim', baseRimGeo, matBrass);
  baseRim.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(baseRim);
  baseRimGeo.dispose();

  const baseVelvetGeo = makeLatheProfile([
    [0, 0], [L.rSeat * 1.42, 0], [L.rSeat * 1.36, 0.007 * S], [0, 0.007 * S]
  ], 18);
  const baseVelvet = makeMesh('hourglass_base_velvet', baseVelvetGeo, matVelvet);
  baseVelvet.position.set(0, L.baseTopY - 0.001 * S, 0);
  animGroup.add(baseVelvet);
  baseVelvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, L.footH * 0.55], [0.017 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`hourglass_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Top cap, stepped brass crown, circular velvet medallion, and 4 corner acorn finials
  const capGeo = makeRoundedBox(L.capW, L.capH, L.capD, 0.011 * S, { segments: 2, smoothness: 2.4, taper: 1.04 });
  const capMesh = markNamedPart(makeMesh('hourglass_top_cap', capGeo, matWood));
  capMesh.position.set(0, L.capBotY + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const topBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.capW * 0.39, 0], [L.capW * 0.41, 0.009 * S], [L.capW * 0.35, 0.011 * S],
    [L.capW * 0.35, 0.007 * S], [0, 0.007 * S]
  ], 20));
  const topBezel = makeMesh('hourglass_top_bezel', topBezelGeo, matBrass);
  topBezel.position.set(0, L.capTopY - 0.002 * S, 0);
  animGroup.add(topBezel);
  topBezelGeo.dispose();

  const topDialPadGeo = makeLatheProfile([
    [0, 0], [L.capW * 0.34, 0], [L.capW * 0.34, 0.008 * S], [0, 0.008 * S]
  ], 20);
  const topDialPad = markNamedPart(makeMesh('hourglass_top_dial_pad', topDialPadGeo, matVelvet));
  topDialPad.position.set(0, L.capTopY - 0.001 * S, 0);
  animGroup.add(topDialPad);
  topDialPadGeo.dispose();

  const matTopDial = makeCanvasDecal('mat_hourglass_top_dial', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx2d.fillStyle = '#1E2A4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F7E2A6';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('♠', cx, cy - r * 0.42, 42);
    ctx2d.fillText('♣', cx, cy + r * 0.44, 42);
    ctx2d.fillStyle = '#E0485A';
    ctx2d.fillText('♥', cx + r * 0.44, cy + 2, 42);
    ctx2d.fillText('♦', cx - r * 0.44, cy + 2, 42);
    ctx2d.fillStyle = '#E2B454';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 22);
    ctx2d.lineTo(cx + 18, cy);
    ctx2d.lineTo(cx, cy + 22);
    ctx2d.lineTo(cx - 18, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

  const dialDiam = L.capW * 0.62;
  mountSurfaceDecal('hourglass_top_dial_decal', topDialPad, matTopDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [0.015 * S, -0.008 * S], [0.018 * S, 0.006 * S],
    [0.011 * S, 0.016 * S], [0.014 * S, 0.025 * S], [0.006 * S, 0.034 * S], [0, 0.038 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fin = makeMesh(`hourglass_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
      fin.position.set(sx * L.pillarOff, L.capTopY, sz * L.pillarOff);
      animGroup.add(fin);
    }
  }
  finialGeo.dispose();

  // 4 Turned brass corner pillars + waist filigree ring & connecting struts
  const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [L.rPillar * 1.45, -0.010 * S], [L.rPillar * 1.45, 0.018 * S],
    [L.rPillar * 0.85, 0.034 * S], [L.rPillar * 0.95, L.chamberH * 0.44],
    [L.rPillar * 1.42, L.chamberH * 0.50], [L.rPillar * 0.95, L.chamberH * 0.56],
    [L.rPillar * 0.85, L.chamberH - 0.034 * S], [L.rPillar * 1.45, L.chamberH - 0.018 * S],
    [L.rPillar * 1.45, L.chamberH + 0.010 * S], [0, L.chamberH + 0.010 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = markNamedPart(makeMesh(`hourglass_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matBrass));
      pil.position.set(sx * L.pillarOff, L.baseTopY, sz * L.pillarOff);
      animGroup.add(pil);
    }
  }
  pillarGeo.dispose();

  const waistRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rWaist + 0.012 * S, 0.0055 * S, 8, 20));
  const waistRing = makeMesh('hourglass_waist_ring', waistRingGeo, matBrass);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.waistY, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const rWaistRingOut = L.rWaist + 0.015 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const diag = Math.SQRT1_2;
      makeStrutBetween(
        `hourglass_waist_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * diag * rWaistRingOut, L.waistY, sz * diag * rWaistRingOut],
        [sx * L.pillarOff, L.waistY, sz * L.pillarOff],
        0.0042 * S,
        matDarkMetal,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // Brass glass seating cups (bottom and top)
  const seatCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [L.rSeat * 1.15, -0.006 * S], [L.rSeat * 1.18, 0.014 * S],
    [L.rSeat * 1.04, 0.020 * S], [0, 0.012 * S]
  ], 18));
  const botCup = makeMesh('hourglass_bottom_cup', seatCupGeo, matBrass);
  botCup.position.set(0, L.baseTopY, 0);
  animGroup.add(botCup);

  const topCup = makeMesh('hourglass_top_cup', seatCupGeo, matBrass);
  topCup.rotation.z = Math.PI;
  topCup.position.set(0, L.capBotY, 0);
  animGroup.add(topCup);
  seatCupGeo.dispose();

  // Analytical outer glass radius curve (symmetric upper & lower bulbs)
  const evalGlassR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.glassBotY) / L.glassH));
    const halfU = u < 0.5 ? u * 2 : (1 - u) * 2;
    if (halfU < 0.14) {
      const t = halfU / 0.14;
      return L.rSeat + (L.rBulb - L.rSeat) * Math.sin(t * Math.PI * 0.5);
    }
    const t = (halfU - 0.14) / 0.86;
    const smooth = 0.5 * (1 + Math.cos(t * Math.PI));
    return L.rWaist + (L.rBulb - L.rWaist) * Math.pow(smooth, 0.85);
  };

  const glassPts = [[0, L.glassBotY]];
  const gSamples = 26;
  for (let i = 0; i <= gSamples; i++) {
    const y = L.glassBotY + (i / gSamples) * L.glassH;
    glassPts.push([evalGlassR(y), y]);
  }
  glassPts.push([0, L.glassTopY]);
  const glassGeo = makeLatheProfile(glassPts, 22);
  animGroup.add(markNamedPart(makeMesh('hourglass_outer_glass', glassGeo, matGlass, false)));
  glassGeo.dispose();

  // Opaque lower sand mound (bottom strictly >= glassBotY + 0.012*S)
  const lowSandBaseY = L.glassBotY + 0.014 * S;
  const lowSandMaxH = (L.glassH * 0.44);
  const lowSandRimY = lowSandBaseY + lowSandMaxH * (0.18 + 0.54 * sandProgress);
  const lowSandPeakY = Math.min(L.waistY - 0.022 * S, lowSandRimY + 0.032 * S);
  const lowSandGeo = makeLatheProfile([
    [0, lowSandBaseY],
    [evalGlassR(lowSandBaseY) * 0.82, lowSandBaseY],
    [evalGlassR((lowSandBaseY + lowSandRimY) * 0.5) * 0.84, (lowSandBaseY + lowSandRimY) * 0.5],
    [evalGlassR(lowSandRimY) * 0.82, lowSandRimY],
    [evalGlassR(lowSandRimY) * 0.42, (lowSandRimY + lowSandPeakY) * 0.52],
    [0, lowSandPeakY]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('hourglass_lower_sand', lowSandGeo, matSand)));
  lowSandGeo.dispose();

  // Opaque upper sand reservoir (scales inversely with sandProgress)
  const upRem = 1 - sandProgress;
  const upSandBotY = L.waistY + 0.016 * S;
  const upSandTopY = upSandBotY + (L.glassH * 0.42) * (0.24 + 0.62 * upRem);
  const upSandDipY = Math.max(upSandBotY + 0.010 * S, upSandTopY - 0.018 * S);
  const upSandGeo = makeLatheProfile([
    [0, upSandBotY],
    [evalGlassR(upSandBotY) * 0.72, upSandBotY],
    [evalGlassR((upSandBotY + upSandTopY) * 0.5) * 0.82, (upSandBotY + upSandTopY) * 0.5],
    [evalGlassR(upSandTopY) * 0.82, upSandTopY],
    [evalGlassR(upSandTopY) * 0.36, (upSandTopY + upSandDipY) * 0.5],
    [0, upSandDipY]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('hourglass_upper_sand', upSandGeo, matSand)));
  upSandGeo.dispose();

  // Energy Core: glowing falling sand stream + faceted arcane crystal heart at waist
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.waistY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const streamBotLocalY = lowSandPeakY - L.waistY - 0.008 * S;
  const streamTopLocalY = upSandBotY - L.waistY + 0.008 * S;
  const streamGeo = makeLatheProfile([
    [0, streamBotLocalY],
    [0.0055 * S, streamBotLocalY],
    [0.0026 * S, 0],
    [0.0048 * S, streamTopLocalY],
    [0, streamTopLocalY]
  ], 10);
  corePivot.add(markNamedPart(makeMesh('hourglass_sand_stream', streamGeo, matCoreGlow, false)));
  streamGeo.dispose();

  const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const heartMesh = markNamedPart(makeMesh('hourglass_waist_crystal', heartGeo, matCoreGlow, false));
  heartMesh.scale.set(0.75, 1.35, 0.75);
  corePivot.add(heartMesh);
  heartGeo.dispose();

  // Front & back brass base plaques + front decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('hourglass_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('hourglass_back_plaque', plaqueGeo, matBrass);
  backPlaque.position.set(0, L.footH + L.baseH * 0.54, -(L.baseD * 0.5 + 0.002 * S));
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_hourglass_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7E2A6';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURN TIMER', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('hourglass_front_plaque_decal', frontPlaque, matPlaqueDecal, [0.104 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Optional structure knob: Brass side card-holder cradle + 3 fanned playing cards
  if (hasCardFan) {
    const drawCardFace = (rank, suit, suitColor, accentBg) => (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF9EE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = accentBg;
      ctx2d.fillRect(28, 66, w - 56, h - 132);
      ctx2d.fillStyle = suitColor;
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'top';
      ctx2d.fillText(rank, 22, 18, 64);
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.fillText(suit, 24, 62, 56);
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 118px Georgia, serif';
      ctx2d.fillText(suit, w * 0.5, h * 0.52, w - 64);
    };

    const matCardAce = makeCanvasDecal('mat_card_face_ace', drawCardFace('A', '♠', '#1F2430', '#ECE7DC'), { width: 256, height: 384, roughness: 0.44, metalness: 0.04 });
    const matCardQueen = makeCanvasDecal('mat_card_face_queen', drawCardFace('Q', '♥', '#C93246', '#F8E7E9'), { width: 256, height: 384, roughness: 0.44, metalness: 0.04 });
    const matCardWild = makeCanvasDecal('mat_card_face_wild', drawCardFace('X', '♦', '#B87A1E', '#F7EFD8'), { width: 256, height: 384, roughness: 0.44, metalness: 0.06 });
    const matCardBack = makeCanvasDecal('mat_card_back_pattern', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#20386B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B454';
      ctx2d.lineWidth = 12;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(32, 32, w - 64, h - 64);
      ctx2d.fillStyle = '#E2B454';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.25);
      ctx2d.lineTo(w * 0.72, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.75);
      ctx2d.lineTo(w * 0.28, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 384, roughness: 0.46, metalness: 0.08 });

    // Side brass card tray welded into the right edge of the base plinth
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.052 * S, 0.005 * S, 2, 2.5));
    const cardTray = markNamedPart(makeMesh('hourglass_card_tray', trayGeo, matBrass));
    cardTray.position.set(L.baseW * 0.5 + 0.020 * S, L.footH + 0.015 * S, 0.042 * S);
    animGroup.add(cardTray);
    trayGeo.dispose();

    const clipLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.6));
    const clipLip = makeMesh('hourglass_card_clip', clipLipGeo, matDarkMetal);
    clipLip.position.set(L.baseW * 0.5 + 0.024 * S, L.footH + 0.030 * S, 0.064 * S);
    animGroup.add(clipLip);
    clipLipGeo.dispose();

    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.002 * S, 1, 2.2);
    const cardSpecs = [
      { id: 'back',  ox: 0.014, oy: 0.072, oz: 0.032, rz: 0.14,  ry: -0.22, matFace: matCardWild,  hasBack: true },
      { id: 'mid',   ox: 0.026, oy: 0.074, oz: 0.042, rz: -0.04, ry: -0.18, matFace: matCardQueen, hasBack: false },
      { id: 'front', ox: 0.038, oy: 0.072, oz: 0.052, rz: -0.22, ry: -0.14, matFace: matCardAce,   hasBack: false }
    ];
    for (const spec of cardSpecs) {
      const cardMesh = markNamedPart(makeMesh(`playing_card_${spec.id}`, cardGeo, matCard));
      cardMesh.position.set(L.baseW * 0.5 + spec.ox * S, L.footH + spec.oy * S, spec.oz * S);
      cardMesh.rotation.set(-0.08, spec.ry, spec.rz);
      animGroup.add(cardMesh);

      mountSurfaceDecal(`playing_card_${spec.id}_face`, cardMesh, spec.matFace, [L.cardW * 0.94, L.cardH * 0.94], {
        face: '+z',
        surfaceOffset: 0.0028 * S,
        conformToSurface: 'auto',
        parent: cardMesh
      });
      if (spec.hasBack) {
        mountSurfaceDecal(`playing_card_${spec.id}_back`, cardMesh, matCardBack, [L.cardW * 0.94, L.cardH * 0.94], {
          face: '-z',
          surfaceOffset: 0.0028 * S,
          conformToSurface: 'auto',
          parent: cardMesh
        });
      }
    }
    cardGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.waistY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_card_hourglass_main',
    type: 'box',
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