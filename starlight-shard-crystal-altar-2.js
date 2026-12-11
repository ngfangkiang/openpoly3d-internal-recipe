// Asset: starlight_shard_crystal_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal starlight dais + carved pedestal & runner + configurable rune pillars + levitating faceted crystal & astrolabe rings
export const meta = {
  id: 'starlight_shard_crystal_altar',
  name: 'Starlight Shard Crystal Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'crystal', 'starlight', 'shrine', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the altar offering cradle for relics, tomes, or ritual bowls',
    interior_socket: 'Center of the levitating starlight crystal core for aura or beam VFX',
    front_entry: 'Front ritual step approach point facing +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celestial_ivory',
      options: ['celestial_ivory', 'astral_obsidian', 'solstice_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.05
    },
    hasOrbitingRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pillarCount: {
      type: 'select',
      group: 'structure',
      default: '4',
      options: ['2', '4', '6']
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
      label: 'Celestial Ivory Altar',
      values: {
        colorway: 'celestial_ivory',
        accentColor: '',
        altarHeight: 1.85,
        hasOrbitingRings: true,
        pillarCount: '4',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Jade Wayshrine',
      values: {
        colorway: 'solstice_jade',
        accentColor: '',
        altarHeight: 1.45,
        hasOrbitingRings: false,
        pillarCount: '2',
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Astral Sanctum',
      values: {
        colorway: 'celestial_ivory',
        accentColor: '#38BDF8',
        altarHeight: 2.35,
        hasOrbitingRings: true,
        pillarCount: '6',
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Obsidian Ritual',
      values: {
        colorway: 'astral_obsidian',
        accentColor: '#00E5FF',
        altarHeight: 1.95,
        hasOrbitingRings: true,
        pillarCount: '4',
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Hex-Pillar Relic Spire',
      values: {
        colorway: 'astral_obsidian',
        accentColor: '#FF9E2C',
        altarHeight: 2.15,
        hasOrbitingRings: false,
        pillarCount: '6',
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'starlight_rune_brazier',
    'celestial_astrolabe_pedestal',
    'arcane_crystal_cluster',
    'ancient_offering_chalice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celestial_ivory', 'astral_obsidian', 'solstice_jade'], 'celestial_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarHeight = clamp(options.altarHeight, 1.45, 2.35, 1.85);
  const hasOrbitingRings = options.hasOrbitingRings !== undefined ? Boolean(options.hasOrbitingRings) : true;
  const pillarCountStr = pick(String(options.pillarCount ?? '4'), ['2', '4', '6'], '4');
  const pillarCount = parseInt(pillarCountStr, 10);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    altarHeight,
    hasOrbitingRings,
    pillarCount: pillarCountStr,
    nightMode,
    scale: scaleVal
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
    celestial_ivory: {
      stone: '#C9D1DC',
      stoneDark: '#525B6B',
      brass: '#D4A24C',
      iron: '#3A414E',
      cloth: '#2F5DA8',
      gem: '#00E5FF',
      book: '#7B3448'
    },
    astral_obsidian: {
      stone: '#484E5E',
      stoneDark: '#2C303B',
      brass: '#B8C4D0',
      iron: '#242830',
      cloth: '#5E3878',
      gem: '#FF3B6B',
      book: '#3A5878'
    },
    solstice_jade: {
      stone: '#A89F8D',
      stoneDark: '#4D635B',
      brass: '#D9A74A',
      iron: '#3E4644',
      cloth: '#2E6F54',
      gem: '#FF9E2C',
      book: '#7A492C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celestial_ivory;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = altarHeight * S;
  const step1H = 0.12 * S;
  const step2H = 0.11 * S;
  const daisTopY = step1H + step2H;
  const rStep1 = 0.80 * S;
  const rStep2 = 0.65 * S;
  const pedH = Math.max(0.58 * S, totalH * 0.38);
  const pedW = 0.46 * S;
  const pedD = 0.44 * S;
  const capH = 0.11 * S;
  const tableW = 0.66 * S;
  const tableD = 0.56 * S;
  const cradleH = 0.065 * S;
  const tableTopY = daisTopY + pedH + capH;
  const cradleTopY = tableTopY + cradleH;
  const shardH = Math.max(0.46 * S, totalH * 0.29);
  const rShardBelly = 0.115 * S;
  const crystalCenterY = cradleTopY + 0.15 * S + shardH * 0.44;
  const rPillarRing = rStep2 - 0.115 * S;
  const pillarH = pedH * 0.86 + 0.14 * S;
  const rRingOuter = 0.34 * S;
  const rRingInner = 0.25 * S;

  const L = strictLayout({
    S,
    totalH,
    step1H,
    step2H,
    daisTopY,
    rStep1,
    rStep2,
    pedH,
    pedW,
    pedD,
    capH,
    tableW,
    tableD,
    cradleH,
    tableTopY,
    cradleTopY,
    shardH,
    rShardBelly,
    crystalCenterY,
    rPillarRing,
    pillarH,
    rRingOuter,
    rRingInner,
    pillarCount,
    hasOrbitingRings: hasOrbitingRings ? 1 : 0
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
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
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBook = makeMat('mat_altar_tome', 'wood_natural', {
    color: pal.book,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matCrystal = makeMat('mat_altar_crystal', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matCrystal, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.2] });

  const matCrystalHalo = makeMat('mat_altar_crystal_halo', 'glass_clear', {
    color: gemHex,
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const matRuneCircle = makeCanvasDecal('mat_altar_rune_circle', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a0 = (i * Math.PI) / 4;
      const a1 = ((i + 3) * Math.PI) / 4;
      ctx2d.moveTo(cx + Math.cos(a0) * w * 0.34, cy + Math.sin(a0) * h * 0.34);
      ctx2d.lineTo(cx + Math.cos(a1) * w * 0.34, cy + Math.sin(a1) * h * 0.34);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = gemHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.25,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPedestalPlaque = makeCanvasDecal('mat_altar_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B37';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F3D27A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTRA', w * 0.5, h * 0.5, w * 0.54);
  }, {
    width: 256,
    height: 256,
    roughness: 0.36,
    metalness: 0.22,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celestial_ivory;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_tome) matByName.mat_altar_tome.color.set(p.book);
    if (matByName.mat_altar_crystal) {
      matByName.mat_altar_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_altar_crystal, gHex, 0.34);
      setNightEmissive(matByName.mat_altar_crystal, gHex, 1.55);
    }
    if (matByName.mat_altar_crystal_halo) matByName.mat_altar_crystal_halo.color.set(gHex);
    if (matByName.mat_altar_rune_circle) {
      setDayEmissive(matByName.mat_altar_rune_circle, gHex, 0.22);
      setNightEmissive(matByName.mat_altar_rune_circle, gHex, 1.15);
    }
    if (matByName.mat_altar_plaque) {
      setDayEmissive(matByName.mat_altar_plaque, gHex, 0.12);
      setNightEmissive(matByName.mat_altar_plaque, gHex, 0.85);
    }
  });

  // 1. Stepped Octagonal Dais & Entry Steps
  const daisGroup = makeGroup('altar_dais_group');
  animGroup.add(daisGroup);

  const step1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rStep1, 0],
    [L.rStep1 * 0.985, L.step1H * 0.78],
    [L.rStep1 * 0.94, L.step1H],
    [0, L.step1H]
  ], 8)));
  const step1Mesh = markNamedPart(makeMesh('dais_lower_tier', step1Geo, matStoneDark));
  step1Mesh.rotation.y = Math.PI / 8;
  daisGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.step1H - 0.008 * S],
    [L.rStep2, L.step1H - 0.008 * S],
    [L.rStep2 * 0.985, L.daisTopY - 0.022 * S],
    [L.rStep2 * 0.94, L.daisTopY],
    [0, L.daisTopY]
  ], 8)));
  const step2Mesh = markNamedPart(makeMesh('dais_upper_tier', step2Geo, matStone));
  step2Mesh.rotation.y = Math.PI / 8;
  daisGroup.add(step2Mesh);
  step2Geo.dispose();

  const inlayRingPts = [];
  const inlaySegs = 24;
  const rInlay = L.rStep2 * 0.68;
  for (let i = 0; i < inlaySegs; i++) {
    const a = (i / inlaySegs) * Math.PI * 2;
    inlayRingPts.push([Math.cos(a) * rInlay, L.daisTopY + 0.007 * S, Math.sin(a) * rInlay]);
  }
  const inlayGeo = makeTaperedTube(inlayRingPts, 0.014 * S, 24, 6, { closed: true, profile: 'd_trim', aspect: 0.65 });
  const inlayMesh = makeMesh('dais_brass_inlay_ring', inlayGeo, matBrass);
  daisGroup.add(inlayMesh);
  inlayGeo.dispose();

  const entryStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.step1H * 0.84, 0.22 * S, 0.016 * S, 2, 2.5, 0.94));
  const entryTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const entryStep = makeMesh(`dais_step_${tag}`, entryStepGeo, matStone);
    entryStep.position.set(0, L.step1H * 0.42, sz * (L.rStep1 * 0.91));
    daisGroup.add(entryStep);

    const entryTrim = makeMesh(`dais_step_trim_${tag}`, entryTrimGeo, matBrass);
    entryTrim.position.set(0, L.step1H * 0.84 + 0.006 * S, sz * (L.rStep1 * 0.91 + 0.088 * S));
    daisGroup.add(entryTrim);
  }
  entryStepGeo.dispose();
  entryTrimGeo.dispose();

  // 2. Central Carved Altar Pedestal, Buttresses, Capstone & Recessed Cradle
  const plinthFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 1.18, 0.075 * S, L.pedD * 1.18, 0.016 * S, 2, 2.4, 0.92));
  const plinthFoot = makeMesh('pedestal_foot_collar', plinthFootGeo, matStoneDark);
  plinthFoot.position.set(0, L.daisTopY + 0.032 * S, 0);
  animGroup.add(plinthFoot);
  plinthFootGeo.dispose();

  const pedShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.022 * S, 2, 2.35, 0.88));
  const pedShaft = markNamedPart(makeMesh('altar_pedestal_shaft', pedShaftGeo, matStone));
  pedShaft.position.set(0, L.daisTopY + L.pedH * 0.5, 0);
  animGroup.add(pedShaft);
  pedShaftGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, L.pedH * 0.26],
    [0.055 * S, L.pedH * 0.72],
    [0.095 * S, L.pedH * 0.94],
    [0, L.pedH * 0.94]
  ], 0.064 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  for (const [bIdx, ang] of [[1, Math.PI * 0.25], [2, Math.PI * 0.75], [3, -Math.PI * 0.75], [4, -Math.PI * 0.25]]) {
    const bWrap = makeGroup(`pedestal_buttress_wrap_${bIdx}`);
    bWrap.position.set(0, L.daisTopY - 0.01 * S, 0);
    bWrap.rotation.y = ang;
    const buttress = makeMesh(`pedestal_buttress_${bIdx}`, buttressGeo, matStoneDark);
    buttress.position.set(L.pedW * 0.42, 0, 0);
    bWrap.add(buttress);
    animGroup.add(bWrap);
  }
  buttressGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.capH, L.tableD, 0.022 * S, 2, 2.35, 1.08));
  const capMesh = markNamedPart(makeMesh('altar_table_slab', capGeo, matStone));
  capMesh.position.set(0, L.daisTopY + L.pedH + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const brassEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 1.03, 0.024 * S, L.tableD * 1.03, 0.008 * S, 1, 2.5));
  const brassEdge = makeMesh('altar_table_brass_trim', brassEdgeGeo, matBrass);
  brassEdge.position.set(0, L.tableTopY - 0.024 * S, 0);
  animGroup.add(brassEdge);
  brassEdgeGeo.dispose();

  const cradleW = L.tableW * 0.64;
  const cradleD = L.tableD * 0.72;
  const cradleGeo = makeRecessedPanel(cradleW, L.cradleH, cradleD, 0.048 * S, L.cradleH * 0.62, 0.010 * S, { upAxis: '+y' });
  const cradleMesh = markNamedPart(makeMesh('altar_rune_cradle', cradleGeo, matStoneDark));
  cradleMesh.position.set(0, L.tableTopY + L.cradleH * 0.5 - 0.008 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const runeDiameter = Math.min(cradleW, cradleD) * 0.72;
  mountSurfaceDecal('altar_top_rune_sigil', cradleMesh, matRuneCircle, [runeDiameter, runeDiameter], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: L.cradleH * 0.62,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('altar_front_plaque', pedShaft, matPedestalPlaque, [L.pedW * 0.48, L.pedH * 0.44], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('altar_rear_plaque', pedShaft, matPedestalPlaque, [L.pedW * 0.48, L.pedH * 0.44], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Draped Ceremonial Runner & Asymmetric Storytelling Props (Tome + Brass Censer)
  const runnerTopGeo = makeRoundedBox(0.24 * S, 0.016 * S, L.tableD * 1.05, 0.006 * S, 1, 2.4);
  const runnerTop = makeMesh('altar_cloth_runner_top', runnerTopGeo, matCloth);
  runnerTop.position.set(0, L.tableTopY + 0.003 * S, 0);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const drapeGeo = makeSubdividedSheet(0.22 * S, L.pedH * 0.56, 0.012 * S, {
    segX: 8,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.86,
    slopeZ: 0.016 * S,
    pleatAmp: 0.007 * S,
    pleatCount: 3,
    centered: false
  });
  const tasselBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.022 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  for (const [tag, sz, rotY] of [['front', 1, 0], ['rear', -1, Math.PI]]) {
    const drape = makeMesh(`altar_cloth_drape_${tag}`, drapeGeo, matCloth);
    drape.position.set(0, L.tableTopY - 0.006 * S, sz * (L.tableD * 0.525));
    drape.rotation.y = rotY;
    animGroup.add(drape);

    const tBar = makeMesh(`altar_cloth_bar_${tag}`, tasselBarGeo, matBrass);
    tBar.position.set(0, L.tableTopY - L.pedH * 0.565, sz * (L.tableD * 0.542));
    animGroup.add(tBar);
  }
  drapeGeo.dispose();
  tasselBarGeo.dispose();

  // Asymmetric left-side ritual tome
  const tomeGroup = markNamedPart(makeGroup('altar_ritual_tome'));
  tomeGroup.position.set(L.tableW * 0.36, L.tableTopY - 0.004 * S, L.tableD * 0.22);
  tomeGroup.rotation.y = 0.26;
  const tomeCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.18 * S, 0.008 * S, 1, 2.6));
  const tomeCover = makeMesh('ritual_tome_cover', tomeCoverGeo, matBook);
  tomeCover.position.set(0, 0.018 * S, 0);
  tomeGroup.add(tomeCover);
  tomeCoverGeo.dispose();

  const tomeClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.052 * S, 0.005 * S, 1, 2.8));
  const tomeClasp = makeMesh('ritual_tome_clasp', tomeClaspGeo, matBrass);
  tomeClasp.position.set(0.068 * S, 0.018 * S, 0);
  tomeGroup.add(tomeClasp);
  tomeClaspGeo.dispose();
  animGroup.add(tomeGroup);

  // Asymmetric right-side brass incense censer
  const censerGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.028 * S, 0.022 * S],
    [0.058 * S, 0.055 * S],
    [0.052 * S, 0.088 * S],
    [0.024 * S, 0.112 * S],
    [0, 0.125 * S]
  ], 12);
  const censerMesh = markNamedPart(makeMesh('altar_brass_censer', censerGeo, matBrass));
  censerMesh.position.set(-L.tableW * 0.37, L.tableTopY - 0.006 * S, -L.tableD * 0.20);
  animGroup.add(censerMesh);
  censerGeo.dispose();

  // 4. Configurable Surrounding Rune Pillars (2, 4, or 6)
  const pillarAngles =
    L.pillarCount === 2
      ? [0, Math.PI]
      : L.pillarCount === 4
        ? [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25]
        : [Math.PI / 6, Math.PI * 0.5, (5 * Math.PI) / 6, -(5 * Math.PI) / 6, -Math.PI * 0.5, -Math.PI / 6];

  const pBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.065 * S, 0.15 * S, 0.012 * S, 1, 2.5, 0.92));
  const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.pillarH, 0.105 * S, 0.014 * S, 2, 2.4, 0.80));
  const pCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.082 * S, 0.036 * S],
    [0.072 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 8));
  const pGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));

  pillarAngles.forEach((ang, idx) => {
    const px = Math.cos(ang) * L.rPillarRing;
    const pz = Math.sin(ang) * L.rPillarRing;
    const pGroup = makeGroup(`rune_pillar_${idx + 1}`);
    pGroup.position.set(px, L.daisTopY - 0.012 * S, pz);
    pGroup.rotation.y = -ang + Math.PI * 0.5;
    pGroup.rotation.z = (rand() - 0.5) * 0.035;

    const pBase = makeMesh(`rune_pillar_base_${idx + 1}`, pBaseGeo, matIron);
    pBase.position.set(0, 0.032 * S, 0);
    pGroup.add(pBase);

    const pShaft = makeMesh(`rune_pillar_shaft_${idx + 1}`, pShaftGeo, matStone);
    pShaft.position.set(0, 0.048 * S + L.pillarH * 0.5, 0);
    pGroup.add(pShaft);

    const pCrown = makeMesh(`rune_pillar_crown_${idx + 1}`, pCrownGeo, matBrass);
    pCrown.position.set(0, 0.042 * S + L.pillarH, 0);
    pGroup.add(pCrown);

    const topY = 0.042 * S + L.pillarH + 0.065 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `rune_pillar_prong_${idx + 1}_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.048 * S, topY - 0.012 * S, 0],
        [sx * 0.064 * S, topY + 0.065 * S, 0],
        [0.011 * S, 0.007 * S],
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: pGroup }
      );
    }

    const pGem = makeMesh(`rune_pillar_gem_${idx + 1}`, pGemGeo, matCrystal, false);
    pGem.position.set(0, topY + 0.042 * S, 0);
    pGem.scale.set(0.85, 1.45, 0.85);
    pGroup.add(pGem);

    animGroup.add(pGroup);

    makeStrutBetween(
      `pillar_floor_conduit_${idx + 1}`,
      [px * 0.92, L.daisTopY + 0.025 * S, pz * 0.92],
      [Math.cos(ang) * L.pedW * 0.45, L.daisTopY + 0.042 * S, Math.sin(ang) * L.pedD * 0.45],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  });

  pBaseGeo.dispose();
  pShaftGeo.dispose();
  pCrownGeo.dispose();
  pGemGeo.dispose();

  // 5. Levitating Starlight Shard Core (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.65 }
  }));

  const heroShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.shardH * 0.46],
    [L.rShardBelly * 0.72, -L.shardH * 0.16],
    [L.rShardBelly, L.shardH * 0.12],
    [L.rShardBelly * 0.56, L.shardH * 0.34],
    [0, L.shardH * 0.54]
  ], 6)));
  const heroShard = markNamedPart(makeMesh('starlight_hero_shard', heroShardGeo, matCrystal));
  heroShard.userData.allowFloat = true;
  corePivot.add(heroShard);

  const haloShard = makeMesh('starlight_hero_halo', heroShardGeo, matCrystalHalo, false);
  haloShard.scale.set(1.16, 1.08, 1.16);
  haloShard.userData.allowFloat = true;
  corePivot.add(haloShard);
  heroShardGeo.dispose();

  const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.shardH * 0.22],
    [L.rShardBelly * 0.42, 0],
    [L.rShardBelly * 0.28, L.shardH * 0.16],
    [0, L.shardH * 0.28]
  ], 6)));
  for (const [sIdx, sx, sy, sz, rx, rz] of [
    [1, L.rShardBelly * 0.55, -L.shardH * 0.10, 0.02 * S, 0.18, -0.42],
    [2, -L.rShardBelly * 0.52, -L.shardH * 0.14, -0.025 * S, -0.22, 0.46]
  ]) {
    const spur = makeMesh(`starlight_crystal_spur_${sIdx}`, spurGeo, matCrystal, false);
    spur.position.set(sx, sy, sz);
    spur.rotation.set(rx, sIdx * 0.8, rz);
    spur.userData.allowFloat = true;
    corePivot.add(spur);
  }
  spurGeo.dispose();

  const collarPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    collarPts.push([Math.cos(a) * L.rShardBelly * 1.18, -L.shardH * 0.06, Math.sin(a) * L.rShardBelly * 1.18]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 6, { closed: true, profile: 'd_trim' });
  const collarMesh = makeMesh('starlight_shard_harness', collarGeo, matBrass);
  collarMesh.userData.allowFloat = true;
  corePivot.add(collarMesh);
  collarGeo.dispose();

  // 6. Optional Interlocking Celestial Astrolabe Rings (`ring_outer_pivot`)
  if (hasOrbitingRings) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.crystalCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.45 }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.34, 0, -0.22] });

    const outerPts = [];
    const innerPts = [];
    const segs = 28;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
      innerPts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner * 0.55, Math.sin(a) * L.rRingInner * 0.84]);
    }
    const outerRingGeo = makeTaperedTube(outerPts, 0.015 * S, 28, 6, { closed: true, profile: 'd_trim', aspect: 0.72 });
    const outerRing = markNamedPart(makeMesh('astrolabe_outer_ring', outerRingGeo, matBrass));
    outerRing.userData.allowFloat = true;
    ringTiltOffset.add(outerRing);
    outerRingGeo.dispose();

    const innerRingGeo = makeTaperedTube(innerPts, 0.011 * S, 24, 6, { closed: true, profile: 'd_trim', aspect: 0.75 });
    const innerRing = makeMesh('astrolabe_inner_ring', innerRingGeo, matIron);
    innerRing.userData.allowFloat = true;
    ringTiltOffset.add(innerRing);
    innerRingGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const node = makeMesh(`astrolabe_star_node_${i + 1}`, nodeGeo, matCrystal, false);
      node.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
      node.userData.allowFloat = true;
      ringTiltOffset.add(node);
    }
    nodeGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.cradleTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rStep1 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([daisGroup, pedShaft, capMesh], {
    name: 'col_altar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_starlight_core',
    type: 'capsule',
    parentNode: corePivot,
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