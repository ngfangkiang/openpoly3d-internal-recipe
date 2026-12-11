// Asset: gold_coin_fountain | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted 2-tier vinyl-chibi treasure fountain with overflowing gold coin hoards, cascading coin arcs, corner rune braziers, and rotating lucky-coin crown.
export const meta = {
  id: 'gold_coin_fountain',
  name: 'Gold Coin Fountain',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'wishing_fountain', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'fountain', 'gold', 'coin', 'treasure', 'shrine', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower coin basin for loot drops, wishing relics, or aura VFX',
    top_stack: 'Apex above lucky coin crown for floating quest markers or shimmer VFX',
    slot_1: 'Front-left basin rim perch for small goblets, candles, or coin stacks',
    slot_2: 'Front-right basin rim perch for small goblets, candles, or coin stacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_marble',
      options: ['royal_marble', 'obsidian_vault', 'jade_palace']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasCoinStreams: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBraziers: {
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
      label: 'Royal Marble Coin Fountain',
      values: { colorway: 'royal_marble', accentColor: '', tierHeight: 1.0, hasCoinStreams: true, hasCornerBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jade Wishing Basin',
      values: { colorway: 'jade_palace', accentColor: '', tierHeight: 0.85, hasCoinStreams: false, hasCornerBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Treasury Monument',
      values: { colorway: 'royal_marble', accentColor: '', tierHeight: 1.25, hasCoinStreams: true, hasCornerBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Vault Night Shrine',
      values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', tierHeight: 1.05, hasCoinStreams: true, hasCornerBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Jade Cascade',
      values: { colorway: 'jade_palace', accentColor: '#FF9E2C', tierHeight: 1.15, hasCoinStreams: true, hasCornerBraziers: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'gold_coin_pouch',
    'dungeon_stone_brazier',
    'gilded_wishing_well'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_marble', 'obsidian_vault', 'jade_palace'], 'royal_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierHeight = clamp(options.tierHeight, 0.85, 1.25, 1.0);
  const hasCoinStreams = options.hasCoinStreams !== undefined ? Boolean(options.hasCoinStreams) : true;
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierHeight, hasCoinStreams, hasCornerBraziers, nightMode, scale: scaleVal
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
    royal_marble:   { stone: '#EAE2D3', stoneDark: '#6B7280', trim: '#D4A24C', gold: '#F5C242', goldDeep: '#D49524', glow: '#FF9E2C' },
    obsidian_vault: { stone: '#3B4252', stoneDark: '#232833', trim: '#B8C4D0', gold: '#F2B83B', goldDeep: '#C78A20', glow: '#00E5FF' },
    jade_palace:    { stone: '#578A73', stoneDark: '#314D41', trim: '#E0B24C', gold: '#FFD147', goldDeep: '#D69A22', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = tierHeight;
  const plinthH = 0.22 * S;
  const rPlinth = 1.12 * S;
  const basinH = 0.44 * S;
  const rBasin = 0.86 * S;
  const basinFloorY = plinthH + 0.14 * S;
  const basinRimY = plinthH + basinH;
  const midBasinY = basinRimY + 0.62 * S * H;
  const rMidBasin = 0.50 * S;
  const midBasinH = 0.24 * S;
  const topSpoutY = midBasinY + midBasinH + 0.44 * S * H;
  const crownY = topSpoutY + 0.26 * S;
  const rCrownCoin = 0.20 * S;
  const rCoin = 0.068 * S;
  const rCorner = rPlinth * 0.80;

  const L = strictLayout({
    S, H, plinthH, rPlinth, basinH, rBasin, basinFloorY, basinRimY,
    midBasinY, rMidBasin, midBasinH, topSpoutY, crownY, rCrownCoin, rCoin, rCorner,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_fountain_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_fountain_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGold = makeMat('mat_fountain_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGoldDeep = makeMat('mat_fountain_gold_deep', 'metal_hardware', {
    color: pal.goldDeep, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_stone_dark) matByName.mat_fountain_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
    if (matByName.mat_fountain_gold) matByName.mat_fountain_gold.color.set(p.gold);
    if (matByName.mat_fountain_gold_deep) matByName.mat_fountain_gold_deep.color.set(p.goldDeep);
    if (matByName.mat_fountain_glow) {
      matByName.mat_fountain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_fountain_glow, gHex, 1.55);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.48],
    [L.rPlinth * 0.94, L.plinthH * 0.54],
    [L.rPlinth * 0.94, L.plinthH * 0.92],
    [L.rPlinth * 0.90, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('fountain_plinth_base', plinthGeo, matStoneDark));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rBasin * 0.86, L.plinthH - 0.02 * S],
    [L.rBasin * 0.92, L.plinthH + L.basinH * 0.22],
    [L.rBasin * 0.96, L.plinthH + L.basinH * 0.72],
    [L.rBasin * 1.05, L.basinRimY - 0.05 * S],
    [L.rBasin * 1.05, L.basinRimY],
    [L.rBasin * 0.86, L.basinRimY],
    [L.rBasin * 0.82, L.basinRimY - 0.06 * S],
    [L.rBasin * 0.76, L.basinFloorY],
    [0, L.basinFloorY]
  ], 16));
  const basinMesh = markNamedPart(makeMesh('fountain_basin_outer', basinGeo, matStone));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimTrimGeo = new THREE.TorusGeometry(L.rBasin * 1.045, 0.024 * S, 8, 24);
  rimTrimGeo.rotateX(Math.PI * 0.5);
  const rimTrim = markNamedPart(makeMesh('fountain_rim_trim', rimTrimGeo, matTrim));
  rimTrim.position.set(0, L.basinRimY - 0.024 * S, 0);
  animGroup.add(rimTrim);
  rimTrimGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.basinH * 0.84, 0.08 * S, 0.014 * S, 2, L.smoothness, 0.92));
  const studGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const px = Math.sin(ang) * (L.rBasin * 0.93);
    const pz = Math.cos(ang) * (L.rBasin * 0.93);
    const pil = makeMesh(`fountain_basin_pilaster_${i + 1}`, pilasterGeo, matStoneDark);
    pil.position.set(px, L.plinthH + L.basinH * 0.44, pz);
    pil.rotation.y = ang;
    animGroup.add(pil);

    const stud = makeMesh(`fountain_basin_stud_${i + 1}`, studGeo, matTrim);
    stud.position.set(Math.sin(ang) * (L.rBasin * 0.975), L.plinthH + L.basinH * 0.56, Math.cos(ang) * (L.rBasin * 0.975));
    animGroup.add(stud);
  }
  pilasterGeo.dispose();
  studGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.048 * S, 0.012 * S, 2, L.smoothness));
  const plaqueFrame = markNamedPart(makeMesh('fountain_front_plaque', plaqueFrameGeo, matTrim));
  plaqueFrame.position.set(0, L.plinthH + L.basinH * 0.46, L.rBasin * 0.97);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_fountain_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.gold;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORTUNA', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });
  mountSurfaceDecal('fountain_plaque_text', plaqueFrame, matPlaqueDecal, [0.30 * S, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lowerMoundGeo = makeSmoothBlob(L.rBasin * 0.72, {
    wSeg: 14, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 11
  });
  const lowerMound = markNamedPart(makeMesh('fountain_lower_coin_mound', lowerMoundGeo, matGoldDeep));
  lowerMound.position.set(0, L.basinFloorY + 0.11 * S, 0);
  animGroup.add(lowerMound);
  lowerMoundGeo.dispose();

  const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.013 * S],
    [L.rCoin * 0.82, -0.013 * S],
    [L.rCoin, -0.016 * S],
    [L.rCoin, 0.016 * S],
    [L.rCoin * 0.82, 0.013 * S],
    [0, 0.013 * S]
  ], 12));

  for (let ci = 0; ci < 12; ci++) {
    const a = (ci * Math.PI * 2) / 12 + (rand() - 0.5) * 0.25;
    const rad = L.rBasin * (0.34 + (ci % 3) * 0.14);
    const cy = L.basinFloorY + 0.22 * S - (rad / L.rBasin) * 0.07 * S;
    const coin = makeMesh(`fountain_basin_coin_${ci + 1}`, coinGeo, matGold);
    coin.position.set(Math.sin(a) * rad, cy, Math.cos(a) * rad);
    coin.rotation.set((rand() - 0.5) * 0.55, a, (rand() - 0.5) * 0.55);
    animGroup.add(coin);
  }

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  for (const [gi, gx, gz] of [[1, 0.36, 0.26], [2, -0.38, 0.20], [3, 0.06, -0.44]]) {
    const gem = makeMesh(`fountain_hoard_gem_${gi}`, gemGeo, matGlow, false);
    gem.position.set(gx * S, L.basinFloorY + 0.21 * S, gz * S);
    gem.rotation.set(0.35 * gi, 0.8 * gi, 0.25 * gi);
    animGroup.add(gem);
  }
  gemGeo.dispose();

  const colH = L.midBasinY - L.basinFloorY + 0.06 * S;
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.24 * S, colH * 0.14],
    [0.17 * S, colH * 0.26],
    [0.15 * S, colH * 0.52],
    [0.19 * S, colH * 0.62],
    [0.14 * S, colH * 0.72],
    [0.21 * S, colH * 0.90],
    [0.25 * S, colH],
    [0, colH]
  ], 14));
  const colMesh = markNamedPart(makeMesh('fountain_pedestal_column', colGeo, matStone));
  colMesh.position.set(0, L.basinFloorY - 0.02 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const colCollarGeo = new THREE.TorusGeometry(0.185 * S, 0.026 * S, 8, 18);
  colCollarGeo.rotateX(Math.PI * 0.5);
  const colCollar = makeMesh('fountain_column_collar', colCollarGeo, matTrim);
  colCollar.position.set(0, L.basinFloorY + colH * 0.60, 0);
  animGroup.add(colCollar);
  colCollarGeo.dispose();

  const midBasinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [L.rMidBasin * 0.78, L.midBasinH * 0.28],
    [L.rMidBasin * 0.98, L.midBasinH * 0.72],
    [L.rMidBasin * 1.06, L.midBasinH * 0.92],
    [L.rMidBasin * 1.06, L.midBasinH],
    [L.rMidBasin * 0.88, L.midBasinH],
    [L.rMidBasin * 0.76, L.midBasinH * 0.38],
    [0, L.midBasinH * 0.34]
  ], 16));
  const midBasinMesh = markNamedPart(makeMesh('fountain_mid_basin', midBasinGeo, matStone));
  midBasinMesh.position.set(0, L.midBasinY, 0);
  animGroup.add(midBasinMesh);
  midBasinGeo.dispose();

  const midTrimGeo = new THREE.TorusGeometry(L.rMidBasin * 1.055, 0.019 * S, 8, 20);
  midTrimGeo.rotateX(Math.PI * 0.5);
  const midTrim = makeMesh('fountain_mid_rim_trim', midTrimGeo, matTrim);
  midTrim.position.set(0, L.midBasinY + L.midBasinH - 0.018 * S, 0);
  animGroup.add(midTrim);
  midTrimGeo.dispose();

  const midMoundGeo = makeSmoothBlob(L.rMidBasin * 0.72, {
    wSeg: 12, hSeg: 7, amp: 0.08, freq: 3.6, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 23
  });
  const midMound = markNamedPart(makeMesh('fountain_mid_coin_mound', midMoundGeo, matGoldDeep));
  midMound.position.set(0, L.midBasinY + L.midBasinH * 0.78, 0);
  animGroup.add(midMound);
  midMoundGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.14 * S, 0.018 * S, 2, L.smoothness, 0.84));
  for (let si = 0; si < 4; si++) {
    const a = (si * Math.PI) / 2;
    const spout = makeMesh(`fountain_mid_spout_${si + 1}`, spoutGeo, matTrim);
    spout.position.set(Math.sin(a) * (L.rMidBasin * 1.01), L.midBasinY + L.midBasinH * 0.80, Math.cos(a) * (L.rMidBasin * 1.01));
    spout.rotation.y = a;
    animGroup.add(spout);
  }
  spoutGeo.dispose();

  const spireH = L.topSpoutY - (L.midBasinY + L.midBasinH * 0.55);
  const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.16 * S, 0],
    [0.12 * S, spireH * 0.25],
    [0.095 * S, spireH * 0.62],
    [0.145 * S, spireH * 0.78],
    [0.19 * S, spireH * 0.96],
    [0.19 * S, spireH],
    [0.14 * S, spireH],
    [0.08 * S, spireH * 0.86],
    [0, spireH * 0.84]
  ], 14));
  const spireMesh = markNamedPart(makeMesh('fountain_upper_spire', spireGeo, matTrim));
  spireMesh.position.set(0, L.midBasinY + L.midBasinH * 0.55, 0);
  animGroup.add(spireMesh);
  spireGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.8 }
  }));

  const stemLen = L.crownY - L.topSpoutY + 0.06 * S;
  const stemGeo = new THREE.CylinderGeometry(0.022 * S, 0.032 * S, stemLen, 8);
  const stemMesh = makeMesh('fountain_crown_stem', stemGeo, matTrim);
  stemMesh.position.set(0, -stemLen * 0.5, 0);
  corePivot.add(stemMesh);
  stemGeo.dispose();

  const crownOffset = makeOffsetGroup(corePivot, 'crown_coin_offset', { rot: [0, 0, 0] });
  const heroCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rCrownCoin * 0.82, -0.028 * S],
    [L.rCrownCoin, -0.038 * S],
    [L.rCrownCoin, 0.038 * S],
    [L.rCrownCoin * 0.82, 0.028 * S],
    [0, 0.028 * S]
  ], 16));
  heroCoinGeo.rotateX(Math.PI * 0.5);
  const heroCoinMesh = markNamedPart(makeMesh('fountain_crown_coin', heroCoinGeo, matGold));
  crownOffset.add(heroCoinMesh);
  heroCoinGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const crownGem = makeMesh('fountain_crown_gem', crownGemGeo, matGlow, false);
  crownGem.position.set(0, L.rCrownCoin + 0.03 * S, 0);
  crownOffset.add(crownGem);
  crownGemGeo.dispose();

  const matCoinEmblem = makeCanvasDecal('mat_fountain_coin_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#B87A14';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF3B0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE882';
    ctx2d.beginPath();
    for (let k = 0; k < 8; k++) {
      const rr = k % 2 === 0 ? w * 0.25 : w * 0.11;
      const aa = (k * Math.PI) / 4 - Math.PI / 2;
      const px = w * 0.5 + Math.cos(aa) * rr;
      const py = h * 0.5 + Math.sin(aa) * rr;
      if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.45 });

  mountSurfaceDecal('fountain_coin_emblem_f', heroCoinMesh, matCoinEmblem, [L.rCrownCoin * 1.48, L.rCrownCoin * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: crownOffset
  });
  mountSurfaceDecal('fountain_coin_emblem_b', heroCoinMesh, matCoinEmblem, [L.rCrownCoin * 1.48, L.rCrownCoin * 1.48], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: crownOffset
  });

  if (hasCoinStreams) {
    const splashGeo = new THREE.TorusGeometry(0.095 * S, 0.022 * S, 6, 12);
    splashGeo.rotateX(Math.PI * 0.5);

    for (let si = 0; si < 4; si++) {
      const a = (si * Math.PI) / 2;
      const dx = Math.sin(a);
      const dz = Math.cos(a);

      const upPts = [
        [dx * 0.12 * S, L.topSpoutY - 0.02 * S, dz * 0.12 * S],
        [dx * 0.22 * S, L.topSpoutY + 0.06 * S, dz * 0.22 * S],
        [dx * 0.30 * S, (L.topSpoutY + L.midBasinY + L.midBasinH) * 0.5, dz * 0.30 * S],
        [dx * 0.34 * S, L.midBasinY + L.midBasinH * 0.65, dz * 0.34 * S]
      ];
      const upArcGeo = makeTaperedTube(upPts, [0.022 * S, 0.026 * S, 0.028 * S, 0.032 * S], 10, 6);
      const upArc = makeMesh(`fountain_upper_stream_${si + 1}`, upArcGeo, matGold);
      animGroup.add(upArc);
      upArcGeo.dispose();

      const lowStartR = L.rMidBasin * 1.04;
      const lowEndR = L.rBasin * 0.56;
      const lowStartY = L.midBasinY + L.midBasinH * 0.78;
      const lowEndY = L.basinFloorY + 0.14 * S;
      const lowPts = [
        [dx * lowStartR, lowStartY, dz * lowStartR],
        [dx * (lowStartR + 0.12 * S), lowStartY - 0.04 * S, dz * (lowStartR + 0.12 * S)],
        [dx * ((lowStartR + lowEndR) * 0.52 + 0.08 * S), (lowStartY + lowEndY) * 0.54, dz * ((lowStartR + lowEndR) * 0.52 + 0.08 * S)],
        [dx * lowEndR, lowEndY, dz * lowEndR]
      ];
      const lowArcGeo = makeTaperedTube(lowPts, [0.028 * S, 0.032 * S, 0.034 * S, 0.040 * S], 12, 6);
      const lowArc = markNamedPart(makeMesh(`fountain_lower_stream_${si + 1}`, lowArcGeo, matGold));
      animGroup.add(lowArc);
      lowArcGeo.dispose();

      const tumble1 = makeMesh(`fountain_stream_coin_hi_${si + 1}`, coinGeo, matGold);
      tumble1.position.set(lowPts[1][0], lowPts[1][1], lowPts[1][2]);
      tumble1.rotation.set(0.7, a + 0.4, 0.5);
      animGroup.add(tumble1);

      const tumble2 = makeMesh(`fountain_stream_coin_lo_${si + 1}`, coinGeo, matGold);
      tumble2.position.set(lowPts[2][0], lowPts[2][1], lowPts[2][2]);
      tumble2.rotation.set(1.1, a - 0.3, 0.8);
      animGroup.add(tumble2);

      const splash = makeMesh(`fountain_coin_splash_${si + 1}`, splashGeo, matGold);
      splash.position.set(dx * lowEndR, lowEndY + 0.03 * S, dz * lowEndR);
      animGroup.add(splash);
    }
    splashGeo.dispose();
  }
  coinGeo.dispose();

  if (hasCornerBraziers) {
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.18 * S, 0.022 * S, 2, L.smoothness, 0.86));
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.06 * S, 0],
      [0.125 * S, 0.075 * S],
      [0.125 * S, 0.095 * S],
      [0.095 * S, 0.095 * S],
      [0.055 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 10));
    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1)));

    for (let bi = 0; bi < 4; bi++) {
      const a = Math.PI * 0.25 + (bi * Math.PI) / 2;
      const bx = Math.sin(a) * L.rCorner;
      const bz = Math.cos(a) * L.rCorner;

      const ped = makeMesh(`fountain_brazier_pedestal_${bi + 1}`, pedGeo, matStone);
      ped.position.set(bx, L.plinthH + 0.15 * S, bz);
      ped.rotation.y = a;
      animGroup.add(ped);

      const bowl = makeMesh(`fountain_brazier_bowl_${bi + 1}`, bowlGeo, matTrim);
      bowl.position.set(bx, L.plinthH + 0.30 * S, bz);
      animGroup.add(bowl);

      const orb = makeMesh(`fountain_brazier_orb_${bi + 1}`, orbGeo, matGlow, false);
      orb.position.set(bx, L.plinthH + 0.40 * S, bz);
      animGroup.add(orb);
    }
    pedGeo.dispose();
    bowlGeo.dispose();
    orbGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', corePivot, [0, L.rCrownCoin + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rBasin * 0.68, L.basinRimY, L.rBasin * 0.68], [0, -Math.PI * 0.25, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rBasin * 0.68, L.basinRimY, L.rBasin * 0.68], [0, Math.PI * 0.25, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, basinMesh], {
    name: 'col_fountain_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, midBasinMesh, spireMesh], {
    name: 'col_fountain_spire',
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