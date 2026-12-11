// Asset: arena_crown_pedestal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_crown_pedestal',
  name: 'Arena Crown Pedestal',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'objective_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'crown', 'pedestal', 'trophy', 'royal', 'objective', 'gameplay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top velvet cushion mount inside the pedestal dome for the arena crown or relic pickup',
    top_stack: 'Apex finial mount atop the hinged protective dome',
    slot_1: 'Front-left brazier bowl anchor for arena flame or status VFX',
    slot_2: 'Front-right brazier bowl anchor for arena flame or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champion_gold',
      options: ['champion_gold', 'obsidian_colosseum', 'celestial_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasVictoryCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Champion Gold Pedestal',
      values: { colorway: 'champion_gold', accentColor: '', pedestalHeight: 1.12, hasVictoryCrown: true, hasCornerBraziers: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Altar',
      values: { colorway: 'celestial_marble', accentColor: '', pedestalHeight: 0.85, hasVictoryCrown: false, hasCornerBraziers: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Colosseum Throne',
      values: { colorway: 'champion_gold', accentColor: '#FF9E2C', pedestalHeight: 1.45, hasVictoryCrown: true, hasCornerBraziers: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Obsidian Night Arena',
      values: { colorway: 'obsidian_colosseum', accentColor: '#00E5FF', pedestalHeight: 1.20, hasVictoryCrown: true, hasCornerBraziers: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Reliquary Pillar',
      values: { colorway: 'obsidian_colosseum', accentColor: '#FF3B6B', pedestalHeight: 1.00, hasVictoryCrown: true, hasCornerBraziers: false, openAmount: 0.9, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_champion_crown',
    'arena_flame_brazier',
    'arena_victory_banner',
    'arena_launchpad_tile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champion_gold', 'obsidian_colosseum', 'celestial_marble'], 'champion_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.45, 1.12);
  const hasVictoryCrown = options.hasVictoryCrown !== undefined ? Boolean(options.hasVictoryCrown) : true;
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasVictoryCrown, hasCornerBraziers, openAmount, nightMode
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
    champion_gold:      { stone: '#DCD7CE', stoneDark: '#8E8A82', velvet: '#B8293D', bronze: '#B68438', gold: '#F0BC42', iron: '#3A414A', glow: '#FF9E2C' },
    obsidian_colosseum: { stone: '#3C424D', stoneDark: '#262B33', velvet: '#6B244C', bronze: '#A87C44', gold: '#E5B23E', iron: '#232830', glow: '#00E5FF' },
    celestial_marble:   { stone: '#EAEFF5', stoneDark: '#A8B4C2', velvet: '#2957A8', bronze: '#9AA8B8', gold: '#F2C94C', iron: '#434C59', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.champion_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const H = pedestalHeight * S;
  const dais1W = 1.12 * S;
  const dais1H = 0.11 * S;
  const dais1D = 1.12 * S;
  const dais2W = 0.84 * S;
  const dais2H = 0.10 * S;
  const dais2D = 0.84 * S;
  const capW = 0.72 * S;
  const capH = 0.16 * S;
  const capD = 0.72 * S;
  const colW = 0.54 * S;
  const colD = 0.54 * S;
  const colBotY = dais1H + dais2H;
  const colH = Math.max(0.32 * S, H - colBotY - capH);
  const topDeckY = colBotY + colH + capH;
  const basinDepth = 0.052 * S;
  const basinFloorY = topDeckY - basinDepth;
  const cushionTopY = topDeckY + 0.028 * S;
  const rDome = capW * 0.36;
  const domeH = 0.35 * S;
  const lidHingeY = topDeckY;
  const lidHingeZ = -rDome - 0.024 * S;
  const rCrown = 0.125 * S;
  const brazierOffset = dais1W * 0.5 - 0.11 * S;
  const brazierTopY = dais1H + 0.34 * S;

  const L = strictLayout({
    S, H, dais1W, dais1H, dais1D, dais2W, dais2H, dais2D,
    capW, capH, capD, colW, colD, colBotY, colH, topDeckY,
    basinDepth, basinFloorY, cushionTopY, rDome, domeH,
    lidHingeY, lidHingeZ, rCrown, brazierOffset, brazierTopY
  });

  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_pedestal_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_pedestal_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBronze = makeMat('mat_pedestal_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGold = makeMat('mat_pedestal_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_pedestal_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_dome_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_arena_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champion_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_stone_dark) matByName.mat_pedestal_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_pedestal_velvet) matByName.mat_pedestal_velvet.color.set(p.velvet);
    if (matByName.mat_pedestal_bronze) matByName.mat_pedestal_bronze.color.set(p.bronze);
    if (matByName.mat_pedestal_gold) matByName.mat_pedestal_gold.color.set(p.gold);
    if (matByName.mat_pedestal_iron) matByName.mat_pedestal_iron.color.set(p.iron);
    if (matByName.mat_arena_emissive) {
      matByName.mat_arena_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_arena_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_arena_emissive, gHex, 1.45);
    }
  });

  // 1. Stepped Ceremonial Dais (Tier 1 + Tier 2 + Bronze Step Lip)
  const dais1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.dais1W, L.dais1H, L.dais1D, 0.024 * S, 2, 2.4, 0.96));
  const dais1Mesh = markNamedPart(makeMesh('pedestal_dais_lower', dais1Geo, matStoneDark));
  dais1Mesh.position.set(0, L.dais1H * 0.5, 0);
  animGroup.add(dais1Mesh);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.dais2W, L.dais2H, L.dais2D, 0.020 * S, 2, 2.4, 0.95));
  const dais2Mesh = markNamedPart(makeMesh('pedestal_dais_upper', dais2Geo, matStone));
  dais2Mesh.position.set(0, L.dais1H + L.dais2H * 0.5, 0);
  animGroup.add(dais2Mesh);
  dais2Geo.dispose();

  const stepTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dais2W + 0.036 * S, 0.024 * S, L.dais2D + 0.036 * S, 0.008 * S, 1, 2.6));
  const stepTrimMesh = makeMesh('pedestal_dais_trim', stepTrimGeo, matBronze);
  stepTrimMesh.position.set(0, L.dais1H + 0.014 * S, 0);
  animGroup.add(stepTrimMesh);
  stepTrimGeo.dispose();

  // 2. Central Fluted Column Shaft + 4 Corner Pilasters + Top/Bottom Collars
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.022 * S, 2, 2.5, 0.94));
  const shaftMesh = markNamedPart(makeMesh('pedestal_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.colBotY + L.colH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.072 * S, 0.052 * S, L.colD + 0.072 * S, 0.012 * S, 2, 2.4));
  const baseCollar = makeMesh('pedestal_collar_bottom', baseCollarGeo, matBronze);
  baseCollar.position.set(0, L.colBotY + 0.026 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.064 * S, 0.044 * S, L.colD + 0.064 * S, 0.010 * S, 2, 2.4));
  const topCollar = makeMesh('pedestal_collar_top', topCollarGeo, matBronze);
  topCollar.position.set(0, L.colBotY + L.colH - 0.022 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.colH - 0.04 * S, 0.082 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pil = makeMesh(`pedestal_pilaster_${tag}`, pilasterGeo, matStoneDark);
      pil.position.set(sx * (L.colW * 0.5 - 0.016 * S), L.colBotY + L.colH * 0.5, sz * (L.colD * 0.5 - 0.016 * S));
      animGroup.add(pil);

      const rivTop = makeMesh(`pedestal_rivet_top_${tag}`, rivetGeo, matGold);
      rivTop.position.set(sx * (L.colW * 0.5 + 0.018 * S), L.colBotY + L.colH - 0.022 * S, sz * (L.colD * 0.5 + 0.018 * S));
      animGroup.add(rivTop);

      const rivBot = makeMesh(`pedestal_rivet_bot_${tag}`, rivetGeo, matGold);
      rivBot.position.set(sx * (L.colW * 0.5 + 0.022 * S), L.colBotY + 0.026 * S, sz * (L.colD * 0.5 + 0.022 * S));
      animGroup.add(rivBot);
    }
  }
  pilasterGeo.dispose();

  // Side recessed architectural relief panels (+X and -X)
  const reliefH = Math.max(0.18 * S, L.colH - 0.14 * S);
  const reliefW = L.colD * 0.54;
  for (const side of ['+x', '-x']) {
    const sx = side === '+x' ? 1 : -1;
    const panelGeo = makeRecessedPanel(0.032 * S, reliefH, reliefW, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: side });
    const panelMesh = makeMesh(`pedestal_side_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matStoneDark);
    panelMesh.position.set(sx * (L.colW * 0.5 + 0.008 * S), L.colBotY + L.colH * 0.5, 0);
    animGroup.add(panelMesh);
    panelGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, reliefH * 0.62, 0.038 * S, 0.004 * S, 1, 2.6));
    const inlay = makeMesh(`pedestal_side_inlay_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matBronze);
    inlay.position.set(sx * (L.colW * 0.5 + 0.012 * S), L.colBotY + L.colH * 0.5, 0);
    animGroup.add(inlay);
    inlayGeo.dispose();
  }

  // Front (+Z) Heraldic Arena Plaque & Decal
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.12 * S], [0.14 * S, 0.12 * S], [0.12 * S, -0.08 * S], [0, -0.15 * S], [-0.12 * S, -0.08 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('pedestal_front_crest', frontPlaqueGeo, matBronze));
  frontPlaque.position.set(0, L.colBotY + L.colH * 0.52, L.colD * 0.5 + 0.008 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_arena_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F0BC42';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F0BC42';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.60);
    ctx2d.lineTo(w * 0.30, h * 0.32);
    ctx2d.lineTo(w * 0.42, h * 0.48);
    ctx2d.lineTo(w * 0.50, h * 0.24);
    ctx2d.lineTo(w * 0.58, h * 0.48);
    ctx2d.lineTo(w * 0.70, h * 0.32);
    ctx2d.lineTo(w * 0.76, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHAMPION', w * 0.5, h * 0.78, w - 44);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('pedestal_emblem_decal', frontPlaque, matEmblemDecal, [0.19 * S, 0.19 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back (-Z) Ceremonial Rune Seal & Service Plate (Back-3/4 Polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const backPlate = markNamedPart(makeMesh('pedestal_back_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.colBotY + L.colH * 0.5, -L.colD * 0.5 - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const backRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const backRune = makeMesh('pedestal_back_rune', backRuneGeo, matGlow, false);
  backRune.position.set(0, L.colBotY + L.colH * 0.5, -L.colD * 0.5 - 0.022 * S);
  backRune.scale.set(1.0, 1.35, 0.45);
  animGroup.add(backRune);
  backRuneGeo.dispose();

  // 3. Upper Capital Altar Basin & Plush Velvet Cushion
  const capGeo = makeRecessedPanel(L.capW, L.capH, L.capD, 0.078 * S, L.basinDepth, 0.016 * S, { upAxis: '+y' });
  const capMesh = markNamedPart(makeMesh('pedestal_capital', capGeo, matStone));
  capMesh.position.set(0, L.topDeckY - L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const capRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW + 0.032 * S, 0.032 * S, L.capD + 0.032 * S, 0.008 * S, 1, 2.5));
  const capRim = makeMesh('pedestal_capital_trim', capRimGeo, matBronze);
  capRim.position.set(0, L.topDeckY - L.capH + 0.018 * S, 0);
  animGroup.add(capRim);
  capRimGeo.dispose();

  const cushionGeo = makeRoundedBox(0.38 * S, 0.088 * S, 0.38 * S, 0.036 * S, 2, 2.1);
  const cushionMesh = markNamedPart(makeMesh('pedestal_velvet_cushion', cushionGeo, matVelvet));
  cushionMesh.position.set(0, L.basinFloorY + 0.040 * S, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.006 * S], [0.020 * S, 0.024 * S], [0.011 * S, 0.044 * S], [0, 0.050 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tassel = makeMesh(`cushion_tassel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tasselGeo, matGold);
      tassel.position.set(sx * 0.185 * S, L.basinFloorY + 0.022 * S, sz * 0.185 * S);
      tassel.rotation.set(sz * 0.45, 0, -sx * 0.45);
      animGroup.add(tassel);
    }
  }
  tasselGeo.dispose();

  // 4. Victory Crown on Core Pivot (Structure Knob: hasVictoryCrown)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cushionTopY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.85 }
  }));

  if (hasVictoryCrown) {
    const bandGeo = makeLatheProfile([
      [L.rCrown * 0.84, 0.000 * S],
      [L.rCrown * 0.96, 0.000 * S],
      [L.rCrown * 1.04, 0.028 * S],
      [L.rCrown * 1.08, 0.068 * S],
      [L.rCrown * 0.96, 0.072 * S],
      [L.rCrown * 0.90, 0.032 * S],
      [L.rCrown * 0.84, 0.000 * S]
    ], 24);
    const crownBand = markNamedPart(makeMesh('arena_crown_band', bandGeo, matGold));
    crownBand.position.set(0, -0.004 * S, 0);
    corePivot.add(crownBand);
    bandGeo.dispose();

    const innerCapGeo = makeSmoothBlob(L.rCrown * 0.86, {
      wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 3
    });
    const innerCap = makeMesh('arena_crown_velvet_cap', innerCapGeo, matVelvet);
    innerCap.position.set(0, 0.048 * S, 0);
    corePivot.add(innerCap);
    innerCapGeo.dispose();

    const pointGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.034 * S, 0], [0.034 * S, 0], [0.018 * S, 0.068 * S], [0, 0.115 * S], [-0.018 * S, 0.068 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const orbGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);

      const pt = makeMesh(`arena_crown_point_${i + 1}`, pointGeo, matGold);
      pt.position.set(sinA * L.rCrown * 1.00, 0.058 * S, cosA * L.rCrown * 1.00);
      pt.rotation.y = ang;
      pt.rotation.x = 0.16;
      corePivot.add(pt);

      const orb = makeMesh(`arena_crown_orb_${i + 1}`, orbGeo, matGold);
      orb.position.set(sinA * (L.rCrown * 1.08), 0.172 * S, cosA * (L.rCrown * 1.08));
      corePivot.add(orb);

      const gem = makeMesh(`arena_crown_gem_${i + 1}`, gemGeo, matGlow, false);
      gem.position.set(sinA * (L.rCrown * 1.06), 0.036 * S, cosA * (L.rCrown * 1.06));
      gem.rotation.y = ang;
      gem.scale.set(0.85, 1.15, 0.65);
      corePivot.add(gem);
    }
    pointGeo.dispose();
    orbGeo.dispose();
    gemGeo.dispose();

    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const heroGem = markNamedPart(makeMesh('arena_crown_hero_gem', heroGemGeo, matGlow, false));
    heroGem.position.set(0, 0.092 * S, L.rCrown * 1.08);
    heroGem.scale.set(0.85, 1.30, 0.60);
    corePivot.add(heroGem);
    heroGemGeo.dispose();
  }

  // 5. Hinged Ceremonial Crystal Dome & Gilded Cage (Zeroed Rest Pose + Open Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const domeCenterZ = -L.lidHingeZ;

  // Watertight hollow crystal dome shell (inner cavity clears the victory crown)
  const domePts = [];
  const domeSteps = 10;
  const wallT = 0.012 * S;
  for (let i = 0; i <= domeSteps; i++) {
    const theta = (i / domeSteps) * (Math.PI * 0.5);
    domePts.push([Math.sin(theta) * L.rDome, Math.cos(theta) * L.domeH]);
  }
  for (let i = domeSteps; i >= 0; i--) {
    const theta = (i / domeSteps) * (Math.PI * 0.5);
    domePts.push([Math.sin(theta) * (L.rDome - wallT), Math.max(0.0, Math.cos(theta) * (L.domeH - wallT))]);
  }
  const domeGlassGeo = makeLatheProfile(domePts, 24);
  const domeGlassMesh = markNamedPart(makeMesh('pedestal_dome_glass', domeGlassGeo, matGlass, false));
  domeGlassMesh.position.set(0, 0.012 * S, domeCenterZ);
  lidOffset.add(domeGlassMesh);
  domeGlassGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rDome + 0.004 * S, 0.016 * S, 10, 28);
  const bezelMesh = markNamedPart(makeMesh('pedestal_dome_bezel', bezelGeo, matGold));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, 0.014 * S, domeCenterZ);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  // 4 curved gilded meridian ribs hugging the dome exterior
  for (let rIdx = 0; rIdx < 4; rIdx++) {
    const a = (rIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ribPts = [];
    for (let s = 0; s <= 8; s++) {
      const th = (s / 8) * (Math.PI * 0.5);
      const rad = Math.sin(th) * (L.rDome + 0.008 * S);
      const y = 0.014 * S + Math.cos(th) * (L.domeH + 0.006 * S);
      ribPts.push([Math.sin(a) * rad, y, domeCenterZ + Math.cos(a) * rad]);
    }
    const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.011 * S, 0.012 * S], 10, 6, { profile: 'd_trim' });
    const ribMesh = makeMesh(`pedestal_dome_rib_${rIdx + 1}`, ribGeo, matBronze);
    lidOffset.add(ribMesh);
    ribGeo.dispose();
  }

  // Apex Finial on Dome Crown
  const finialGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0.004 * S], [0.036 * S, 0.022 * S],
    [0.018 * S, 0.036 * S], [0.026 * S, 0.060 * S], [0.014 * S, 0.088 * S], [0, 0.112 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('pedestal_dome_finial', finialGeo, matGold));
  finialMesh.position.set(0, L.domeH + 0.008 * S, domeCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  // Front Clasp Latch (+Z) & Rear Twin Hinge Knuckles (-Z)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const claspMesh = makeMesh('pedestal_dome_clasp', claspGeo, matGold);
  claspMesh.position.set(0, 0.006 * S, domeCenterZ + L.rDome + 0.014 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.048 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`pedestal_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(sx * 0.082 * S, 0.002 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Optional 4 Corner Arena Braziers (Structure Knob: hasCornerBraziers)
  if (hasCornerBraziers) {
    const bFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.046 * S, 0.14 * S, 0.010 * S, 1, 2.6));
    const bStemGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.032 * S, 0.05 * S], [0.026 * S, 0.16 * S], [0.042 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    const bBowlGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0.006 * S], [0.095 * S, 0.052 * S], [0.102 * S, 0.088 * S],
      [0.082 * S, 0.090 * S], [0.058 * S, 0.044 * S], [0, 0.038 * S]
    ], 14);
    const bEmberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bx = sx * L.brazierOffset;
        const bz = sz * L.brazierOffset;

        const bFoot = makeMesh(`brazier_foot_${bTag}`, bFootGeo, matStoneDark);
        bFoot.position.set(bx, L.dais1H + 0.016 * S, bz);
        animGroup.add(bFoot);

        const bStem = makeMesh(`brazier_stem_${bTag}`, bStemGeo, matIron);
        bStem.position.set(bx, L.dais1H + 0.036 * S, bz);
        animGroup.add(bStem);

        const bBowl = makeMesh(`brazier_bowl_${bTag}`, bBowlGeo, matBronze);
        bBowl.position.set(bx, L.dais1H + 0.246 * S, bz);
        animGroup.add(bBowl);

        const bEmber = makeMesh(`brazier_ember_${bTag}`, bEmberGeo, matGlow, false);
        bEmber.position.set(bx, L.brazierTopY - 0.004 * S, bz);
        bEmber.scale.set(1.0, 1.35, 1.0);
        bEmber.rotation.y = (sx + sz) * 0.4;
        animGroup.add(bEmber);
      }
    }
    bFootGeo.dispose();
    bStemGeo.dispose();
    bBowlGeo.dispose();
    bEmberGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cushionTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.domeH + 0.120 * S, domeCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.brazierOffset, L.brazierTopY + 0.03 * S, L.brazierOffset], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.brazierOffset, L.brazierTopY + 0.03 * S, L.brazierOffset], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pedestal_body',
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