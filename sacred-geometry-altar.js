// Asset: sacred_geometry_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sacred Geometry Altar: stepped octagonal sanctum, fluted pedestal, recessed basin,
// Flower-of-Life inlay decal, levitating Merkaba core, and concentric armillary rings.

export const meta = {
  id: 'sacred_geometry_altar',
  name: 'Sacred Geometry Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_focal_point', 'relic_pedestal', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'sacred_geometry', 'shrine', 'arcane', 'fantasy', 'prop', 'ritual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the recessed sacred altar basin for placing relics, tomes, or quest artifacts',
    slot_1: 'Front-left offering plinth on the altar dais for candles, chalices, or small props',
    slot_2: 'Front-right offering plinth on the altar dais for candles, chalices, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celestial_marble',
      options: ['celestial_marble', 'obsidian_astral', 'verdant_monolith']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasCornerPillars: {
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
      label: 'Celestial Marble Sanctum',
      values: { colorway: 'celestial_marble', accentColor: '', altarHeight: 1.15, ringCount: 2, hasCornerPillars: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Moss Shrine',
      values: { colorway: 'verdant_monolith', accentColor: '', altarHeight: 0.90, ringCount: 0, hasCornerPillars: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Astral Orrery Altar',
      values: { colorway: 'celestial_marble', accentColor: '#FF9E2C', altarHeight: 1.45, ringCount: 3, hasCornerPillars: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Obsidian Astral Awakening',
      values: { colorway: 'obsidian_astral', accentColor: '#00E5FF', altarHeight: 1.20, ringCount: 2, hasCornerPillars: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Triple-Ring Monolith',
      values: { colorway: 'verdant_monolith', accentColor: '#FF3B6B', altarHeight: 1.05, ringCount: 3, hasCornerPillars: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_crystal_brazier',
    'runic_obelisk_pillar',
    'sacred_relic_chalice',
    'stone_temple_step_tile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celestial_marble', 'obsidian_astral', 'verdant_monolith'], 'celestial_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarHeight = clamp(options.altarHeight, 0.90, 1.45, 1.15);
  const ringCount = clampInt(options.ringCount, 0, 3, 2);
  const hasCornerPillars = options.hasCornerPillars !== undefined ? Boolean(options.hasCornerPillars) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarHeight, ringCount, hasCornerPillars, nightMode, scale: scaleVal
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
    celestial_marble: { stone: '#CFCBC2', stoneDark: '#7A828E', brass: '#D4A24C', iron: '#434B56', crystal: '#00E5FF' },
    obsidian_astral:  { stone: '#363C47', stoneDark: '#232831', brass: '#E0AE52', iron: '#5B6472', crystal: '#FF3B6B' },
    verdant_monolith: { stone: '#7C857A', stoneDark: '#4D594E', brass: '#C79B46', iron: '#39423B', crystal: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.celestial_marble;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const tier1H = 0.10 * S;
  const tier2H = 0.085 * S;
  const tier3H = 0.070 * S;
  const daisTopY = tier1H + tier2H + tier3H;
  const rTier1 = 0.78 * S;
  const rTier2 = 0.63 * S;
  const rTier3 = 0.48 * S;
  const altarH = altarHeight * S;
  const tableH = 0.095 * S;
  const basinH = 0.056 * S;
  const pedestalTopY = altarH - tableH - basinH;
  const pedestalH = Math.max(0.28 * S, pedestalTopY - daisTopY);
  const rTable = 0.45 * S;
  const basinW = 0.50 * S;
  const coreY = altarH + 0.34 * S;
  const rCore = 0.115 * S;
  const rRingBase = 0.215 * S;
  const rPlinth = 0.068 * S;

  const L = strictLayout({
    S, tier1H, tier2H, tier3H, daisTopY,
    rTier1, rTier2, rTier3, altarH, tableH, basinH,
    pedestalTopY, pedestalH, rTable, basinW, coreY,
    rCore, rRingBase, rPlinth, ringCount, hasCornerPillars
  });

  const makeRegularPoly = (sides, radius, rotOffset = 0) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const ang = rotOffset + (i / sides) * Math.PI * 2;
      pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCrystal = makeMat('mat_altar_crystal', 'emissive_core', {
    color: crystalHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: crystalHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMandalaDecal = makeCanvasDecal('mat_altar_mandala_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.45;
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();

    const rSeed = rMax * 0.36;
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3.2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rSeed, 0, Math.PI * 2);
    ctx2d.stroke();

    const ringPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * rSeed;
      const py = cy + Math.sin(a) * rSeed;
      ringPts.push([px, py]);
      ctx2d.beginPath();
      ctx2d.arc(px, py, rSeed, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#9CEBFF';
    ctx2d.lineWidth = 2.6;
    for (const startIdx of [0, 1]) {
      ctx2d.beginPath();
      for (let k = 0; k < 3; k++) {
        const idx = (startIdx + k * 2) % 6;
        const [px, py] = ringPts[idx];
        if (k === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.35,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_altar_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9CEBFF';
    ctx2d.lineWidth = 4;
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, 22);
    ctx2d.lineTo(cx + 34, cy);
    ctx2d.lineTo(cx, h - 22);
    ctx2d.lineTo(cx - 34, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.stroke();
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + sx * 54, cy);
      ctx2d.lineTo(cx + sx * 96, cy);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx + sx * 76, cy, 8, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.28,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celestial_marble;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_crystal) {
      matByName.mat_altar_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_altar_crystal, cHex, 0.22);
      setNightEmissive(matByName.mat_altar_crystal, cHex, 1.45);
    }
    if (matByName.mat_altar_mandala_decal) {
      setDayEmissive(matByName.mat_altar_mandala_decal, cHex, 0.14);
      setNightEmissive(matByName.mat_altar_mandala_decal, cHex, 1.05);
    }
    if (matByName.mat_altar_rune_decal) {
      setDayEmissive(matByName.mat_altar_rune_decal, cHex, 0.10);
      setNightEmissive(matByName.mat_altar_rune_decal, cHex, 0.90);
    }
  });

  // 1. Primary Massing: Stepped Octagonal Dais
  const octRot = Math.PI / 8;
  const tier1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(8, L.rTier1, octRot),
    L.tier1H, 0.014 * S, { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const tier1Mesh = markNamedPart(makeMesh('altar_dais_tier1', tier1Geo, matStoneDark));
  tier1Mesh.position.set(0, L.tier1H * 0.5, 0);
  animGroup.add(tier1Mesh);
  tier1Geo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(8, L.rTier2, octRot),
    L.tier2H + 0.012 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const tier2Mesh = markNamedPart(makeMesh('altar_dais_tier2', tier2Geo, matStone));
  tier2Mesh.position.set(0, L.tier1H + L.tier2H * 0.5 - 0.006 * S, 0);
  animGroup.add(tier2Mesh);
  tier2Geo.dispose();

  const tier3Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(8, L.rTier3, octRot),
    L.tier3H + 0.012 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const tier3Mesh = markNamedPart(makeMesh('altar_dais_tier3', tier3Geo, matStoneDark));
  tier3Mesh.position.set(0, L.tier1H + L.tier2H + L.tier3H * 0.5 - 0.006 * S, 0);
  animGroup.add(tier3Mesh);
  tier3Geo.dispose();

  const inlayOuter = makeRegularPoly(8, L.rTier2 * 0.92, octRot);
  const inlayInner = makeRegularPoly(8, L.rTier2 * 0.84, octRot).reverse();
  const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    inlayOuter, 0.016 * S, 0.003 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [inlayInner] }
  ));
  const inlayMesh = markNamedPart(makeMesh('altar_dais_brass_inlay', inlayGeo, matBrass));
  inlayMesh.position.set(0, L.tier1H + L.tier2H + 0.004 * S, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // Front Processional Step (+Z) & Rear Carved Stele (-Z) for 4-view silhouette richness
  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.tier1H * 0.92, 0.22 * S, 0.014 * S, 2, 2.5));
  const frontStep = markNamedPart(makeMesh('altar_front_step', frontStepGeo, matStone));
  frontStep.position.set(0, L.tier1H * 0.46, L.rTier1 * 0.92);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  const rearSteleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.14 * S, 0], [0.11 * S, 0.34 * S], [0, 0.44 * S], [-0.11 * S, 0.34 * S]],
    0.065 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const rearStele = markNamedPart(makeMesh('altar_rear_stele', rearSteleGeo, matStone));
  rearStele.position.set(0, L.tier1H + L.tier2H - 0.012 * S, -L.rTier2 * 0.86);
  animGroup.add(rearStele);
  rearSteleGeo.dispose();

  // 2. Central Fluted Pedestal & Hexagonal Buttress Ribs
  const pedProfile = [
    [0.0, 0.0],
    [0.34 * S, 0.0],
    [0.34 * S, 0.05 * S],
    [0.27 * S, 0.11 * S],
    [0.19 * S, L.pedestalH * 0.48],
    [0.21 * S, L.pedestalH * 0.72],
    [0.31 * S, L.pedestalH * 0.90],
    [0.36 * S, L.pedestalH],
    [0.0, L.pedestalH]
  ];
  const pedGeo = makeLatheProfile(pedProfile, lodSeg(24, 12));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal_column', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY - 0.015 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const ribPts = [
    [0, 0.02 * S, 0.31 * S],
    [0, L.pedestalH * 0.28, 0.24 * S],
    [0, L.pedestalH * 0.56, 0.21 * S],
    [0, L.pedestalH * 0.88, 0.30 * S],
    [0, L.pedestalH + 0.01 * S, 0.34 * S]
  ];
  const ribGeo = makeTaperedTube(ribPts, [0.026 * S, 0.020 * S, 0.018 * S, 0.022 * S, 0.028 * S], lodSeg(14, 8), lodSeg(8, 6), {
    profile: 'd_trim',
    normalHint: [0, 0, 1]
  });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`altar_pedestal_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matBrass : matStoneDark);
    rib.position.set(0, L.daisTopY - 0.015 * S, 0);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(0.205 * S, 0.018 * S, lodSeg(10, 6), lodSeg(24, 14));
  const waistRing = makeMesh('altar_pedestal_collar', waistRingGeo, matBrass);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.daisTopY + L.pedestalH * 0.48 - 0.015 * S, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // 3. Altar Table Capital & Upward-Opening Recessed Sanctum Basin
  const tableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(8, L.rTable, octRot),
    L.tableH, 0.014 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const tableMesh = markNamedPart(makeMesh('altar_table_capital', tableGeo, matStone));
  tableMesh.position.set(0, L.pedestalTopY + L.tableH * 0.5 - 0.012 * S, 0);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.basinW, L.basinH + 0.014 * S, L.basinW,
    0.048 * S, L.basinH * 0.62, 0.010 * S,
    { upAxis: '+y' }
  ));
  const basinMesh = markNamedPart(makeMesh('altar_sanctum_basin', basinGeo, matIron));
  basinMesh.position.set(0, L.pedestalTopY + L.tableH + L.basinH * 0.5 - 0.018 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Mount circular Flower-of-Life mandala decal inside the recessed basin floor
  const basinFloorY = L.pedestalTopY + L.tableH + L.basinH - 0.018 * S - L.basinH * 0.62;
  const mandalaPlinthGeo = makeBeveledExtrude(
    makeRegularPoly(16, L.basinW * 0.37, 0),
    0.016 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }
  );
  const mandalaPlinth = makeMesh('altar_mandala_disk', mandalaPlinthGeo, matStoneDark);
  mandalaPlinth.position.set(0, basinFloorY + 0.008 * S, 0);
  animGroup.add(mandalaPlinth);
  mandalaPlinthGeo.dispose();

  mountSurfaceDecal('altar_mandala_inlay', mandalaPlinth, matMandalaDecal, [L.basinW * 0.68, L.basinW * 0.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Mount front & rear geometric rune plaques on Tier 2 / Rear Stele
  const frontPlaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const frontPlaqueHost = makeMesh('altar_front_plaque', frontPlaqueHostGeo, matIron);
  frontPlaqueHost.position.set(0, L.pedestalTopY + L.tableH * 0.44 - 0.012 * S, L.rTable * 0.90);
  animGroup.add(frontPlaqueHost);

  const rearPlaqueHost = makeMesh('altar_rear_plaque', frontPlaqueHostGeo, matIron);
  rearPlaqueHost.position.set(0, L.pedestalTopY + L.tableH * 0.44 - 0.012 * S, -L.rTable * 0.90);
  animGroup.add(rearPlaqueHost);
  frontPlaqueHostGeo.dispose();

  mountSurfaceDecal('altar_front_rune', frontPlaqueHost, matRuneDecal, [0.20 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('altar_rear_rune', rearPlaqueHost, matRuneDecal, [0.20 * S, 0.088 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Corner brass rivets on the sanctum basin + asymmetric astrolabe pointer accent
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`altar_basin_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.basinW * 0.44), L.pedestalTopY + L.tableH + L.basinH - 0.016 * S, sz * (L.basinW * 0.44));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.008 * S, 0.12 * S], [0, 0.155 * S], [-0.008 * S, 0.12 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const astrolabePointer = markNamedPart(makeMesh('altar_astrolabe_pointer', pointerGeo, matBrass));
  astrolabePointer.position.set(L.basinW * 0.38, L.pedestalTopY + L.tableH + L.basinH - 0.022 * S, L.basinW * 0.34);
  astrolabePointer.rotation.set(0.28, 0.55, -0.35);
  animGroup.add(astrolabePointer);
  pointerGeo.dispose();

  // 4. Front-Left & Front-Right Offering Plinths (slot_1, slot_2)
  const offeringBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeRegularPoly(6, L.rPlinth, 0),
    0.095 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const offeringRimGeo = new THREE.TorusGeometry(L.rPlinth * 0.72, 0.010 * S, 8, 16);
  const offeringPos = [
    ['slot_1', 'l', -0.26 * S, 0.58 * S],
    ['slot_2', 'r', 0.26 * S, 0.58 * S]
  ];
  for (const [sockName, tag, ox, oz] of offeringPos) {
    const oBase = markNamedPart(makeMesh(`altar_offering_plinth_${tag}`, offeringBaseGeo, matStone));
    oBase.position.set(ox, L.tier1H + 0.042 * S, oz);
    oBase.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(oBase);

    const oRim = makeMesh(`altar_offering_rim_${tag}`, offeringRimGeo, matBrass);
    oRim.rotation.x = Math.PI * 0.5;
    oRim.position.set(ox, L.tier1H + 0.090 * S, oz);
    animGroup.add(oRim);

    addSocket(sockName, animGroup, [ox, L.tier1H + 0.095 * S, oz], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  offeringBaseGeo.dispose();
  offeringRimGeo.dispose();

  // 5. Optional 4 Corner Sacred Obelisk Pylons (structure knob: hasCornerPillars)
  if (L.hasCornerPillars) {
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.12 * S, 0.145 * S, 0.012 * S, 2, 2.6));
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.46 * S, 0.115 * S, 0.012 * S, 2, 2.6, 0.72));
    const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.034 * S, 0.105 * S, 0.008 * S, 1, 3.0));
    const pylonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    pylonTipGeo.scale(0.78, 1.55, 0.78);

    const pDist = 0.50 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pGroup = makeGroup(`altar_pillar_${tag}`);
        pGroup.position.set(sx * pDist, L.tier1H - 0.014 * S, sz * pDist);
        pGroup.rotation.y = Math.atan2(sx, sz);

        const pBase = makeMesh(`altar_pillar_base_${tag}`, pylonBaseGeo, matStoneDark);
        pBase.position.set(0, 0.06 * S, 0);
        pGroup.add(pBase);

        const pShaft = makeMesh(`altar_pillar_shaft_${tag}`, pylonShaftGeo, matStone);
        pShaft.position.set(0, 0.11 * S + 0.23 * S, 0);
        pGroup.add(pShaft);

        const pCollar = makeMesh(`altar_pillar_collar_${tag}`, pylonCollarGeo, matBrass);
        pCollar.position.set(0, 0.56 * S, 0);
        pGroup.add(pCollar);

        const pTip = makeMesh(`altar_pillar_crystal_${tag}`, pylonTipGeo, matCrystal, false);
        pTip.position.set(0, 0.625 * S, 0);
        pGroup.add(pTip);

        animGroup.add(pGroup);
      }
    }
    pylonBaseGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCollarGeo.dispose();
    pylonTipGeo.dispose();
  }

  // 6. Floating Sacred Geometry Merkaba Core (core_pivot) & Concentric Armillary Rings
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.65 }
  }));

  const tetraGeoA = bakeConvexEdgeHighlight(makeFaceted(new THREE.TetrahedronGeometry(L.rCore, 0)));
  const merkabaUp = makeMesh('altar_merkaba_up', tetraGeoA, matCrystal, false);
  merkabaUp.userData.allowFloat = true;
  corePivot.add(merkabaUp);

  const merkabaDown = makeMesh('altar_merkaba_down', tetraGeoA, matCrystal, false);
  merkabaDown.rotation.set(Math.PI, Math.PI / 3, 0);
  merkabaDown.userData.allowFloat = true;
  corePivot.add(merkabaDown);
  tetraGeoA.dispose();

  const innerCageGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.58, 0)));
  const innerCage = makeMesh('altar_merkaba_heart', innerCageGeo, matBrass, false);
  innerCage.userData.allowFloat = true;
  corePivot.add(innerCage);
  innerCageGeo.dispose();

  const ringTilts = [
    [0.42, 0.0, 0.22],
    [-0.52, 0.85, -0.30],
    [0.18, -0.65, 0.68]
  ];
  const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < L.ringCount; i++) {
    const rRing = L.rRingBase + i * 0.068 * S;
    const spinAxis = i % 2 === 0 ? 'y' : 'x';
    const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${i + 1}_pivot`, animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: [spinAxis],
      limitsDeg: { [spinAxis]: [-360, 360] },
      idleMotion: { spinRpm: (i % 2 === 0 ? 1 : -1) * (16 - i * 3), spinAxis, bobAmpMeters: 0.015 * S, bobHz: 0.55 }
    }));
    const ringTiltOffset = makeOffsetGroup(ringPivot, `ring_${i + 1}_tilt_offset`, { rot: ringTilts[i] });

    const ringGeo = new THREE.TorusGeometry(rRing, (0.015 - i * 0.0018) * S, lodSeg(10, 6), lodSeg(32, 18));
    const ringMesh = makeMesh(`altar_armillary_ring_${i + 1}`, ringGeo, i === 1 ? matIron : matBrass, false);
    ringMesh.userData.allowFloat = true;
    ringTiltOffset.add(ringMesh);
    ringGeo.dispose();

    for (let n = 0; n < 4; n++) {
      const a = (n / 4) * Math.PI * 2;
      const nodeMesh = makeMesh(`altar_ring_${i + 1}_node_${n + 1}`, nodeGeo, n % 2 === 0 ? matCrystal : matBrass, false);
      nodeMesh.position.set(Math.cos(a) * rRing, Math.sin(a) * rRing, 0);
      nodeMesh.rotation.z = a;
      nodeMesh.userData.allowFloat = true;
      ringTiltOffset.add(nodeMesh);
    }
  }
  nodeGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, basinFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'prop_small', 'vfx_status']
  });

  addAutoCollider([tier1Mesh, tier2Mesh, tier3Mesh, pedMesh, tableMesh, basinMesh], {
    name: 'col_altar_structure',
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