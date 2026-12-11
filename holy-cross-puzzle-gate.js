// Asset: holy_cross_puzzle_gate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized carved stone sanctuary archway with twin hinged oak-and-iron gate leaves,
// rotating cruciform puzzle lock (core_pivot), rune frieze decals, and optional side lanterns.

export const meta = {
  id: 'holy_cross_puzzle_gate',
  name: 'Holy Cross Puzzle Gate',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'puzzle_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gate', 'puzzle', 'sanctuary', 'cross', 'door', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center threshold floor inside the gate passage for trigger runes or floor pickups',
    slot_1: 'Front face of the rotating cruciform lock for inserting a relic key or glowing seal',
    top_stack: 'Apex crest above the sanctuary arch cross finial for aura VFX or beacon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_gold',
      options: ['cathedral_gold', 'obsidian_crypt', 'alabaster_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.80,
      max: 2.60,
      step: 0.10
    },
    hasSideLanterns: {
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
      step: 0.1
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
      label: 'Cathedral Gold Gate',
      values: { colorway: 'cathedral_gold', accentColor: '', gateWidth: 2.10, hasSideLanterns: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Seal',
      values: { colorway: 'obsidian_crypt', accentColor: '', gateWidth: 1.80, hasSideLanterns: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Alabaster Portal',
      values: { colorway: 'alabaster_sanctum', accentColor: '', gateWidth: 2.60, hasSideLanterns: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Sanctum Gate',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', gateWidth: 2.20, hasSideLanterns: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Reliquary Gate',
      values: { colorway: 'alabaster_sanctum', accentColor: '#FF9E2C', gateWidth: 2.40, hasSideLanterns: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sanctuary_cross_key',
    'dungeon_stone_pedestal',
    'iron_wall_brazier',
    'gothic_rune_tablet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_gold', 'obsidian_crypt', 'alabaster_sanctum'], 'cathedral_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 1.80, 2.60, 2.10);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gateWidth, hasSideLanterns, openAmount, nightMode, scale: scaleVal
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
    cathedral_gold:    { stone: '#7C828C', stoneTrim: '#9DA4AE', wood: '#7D4E2B', brass: '#D9A744', iron: '#3A414C', core: '#FFAE34' },
    obsidian_crypt:    { stone: '#4B505C', stoneTrim: '#68707E', wood: '#4D382B', brass: '#98A4B3', iron: '#2A2F38', core: '#00E5FF' },
    alabaster_sanctum: { stone: '#C9C4B8', stoneTrim: '#E2DDD0', wood: '#8E623D', brass: '#E2B652', iron: '#484E57', core: '#FF5C8A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalW = gateWidth * S;
  const pillarW = 0.34 * S;
  const pillarD = 0.44 * S;
  const openingW = totalW - pillarW * 2;
  const plinthH = 0.14 * S;
  const plinthW = totalW + 0.24 * S;
  const plinthD = pillarD + 0.26 * S;
  const sillH = 0.045 * S;
  const openingH = 2.02 * S;
  const pillarH = openingH + 0.14 * S;
  const pillarX = openingW * 0.5 + pillarW * 0.5;
  const lintelY = plinthH + openingH;
  const archRise = 0.54 * S;
  const archD = pillarD + 0.04 * S;
  const doorGap = 0.012 * S;
  const leafW = openingW * 0.5 - doorGap;
  const leafH = openingH - 0.032 * S;
  const leafD = 0.105 * S;
  const hingeX = openingW * 0.5;
  const hingeZ = 0.04 * S;
  const lockCenterY = leafH * 0.54;
  const rDial = Math.min(leafW * 0.52, 0.30 * S);
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalW, pillarW, pillarD, openingW, plinthH, plinthW, plinthD, sillH,
    openingH, pillarH, pillarX, lintelY, archRise, archD, doorGap,
    leafW, leafH, leafD, hingeX, hingeZ, lockCenterY, rDial, smoothness
  });

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#A9DEF9', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matCore = makeMat('mat_gate_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_core) {
      matByName.mat_gate_core.color.set(cHex);
      setDayEmissive(matByName.mat_gate_core, cHex, 0.24);
      setNightEmissive(matByName.mat_gate_core, cHex, 1.45);
    }
  });

  // ---- 1. Stepped Plinth & Threshold Sill ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('gate_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW + 0.06 * S, L.sillH, L.pillarD - 0.05 * S, 0.012 * S, 1, 2.5));
  const sillMesh = makeMesh('gate_threshold_sill', sillGeo, matStoneTrim);
  sillMesh.position.set(0, L.plinthH + L.sillH * 0.5 - 0.012 * S, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const runeInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.014 * S, 0.14 * S, 0.004 * S, 1, 2.8));
  const runeInlay = makeMesh('gate_threshold_inlay', runeInlayGeo, matBrass);
  runeInlay.position.set(0, L.plinthH + L.sillH - 0.010 * S, 0.09 * S);
  animGroup.add(runeInlay);
  runeInlayGeo.dispose();

  // ---- 2. Twin Stone Pillars, Bases, Capitals & Recessed Niches ----
  const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.09 * S, 0.20 * S, L.pillarD + 0.09 * S, 0.020 * S, 2, L.smoothness, 0.94));
  const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.022 * S, 2, L.smoothness, 0.96));
  const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.11 * S, 0.16 * S, L.pillarD + 0.11 * S, 0.022 * S, 2, L.smoothness, 1.06));
  const pillarCapTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.04 * S, 0.08 * S, L.pillarD + 0.04 * S, 0.016 * S, 2, L.smoothness));
  const pillarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.036 * S, 0.065 * S, L.pillarD + 0.036 * S, 0.012 * S, 1, 2.8));
  const pillarFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0], [0.065 * S, 0], [0.045 * S, 0.14 * S], [0, 0.24 * S], [-0.045 * S, 0.14 * S]],
    0.11 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));

  const pillarLNodes = [];
  const pillarRNodes = [];

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;
    const bucket = sx > 0 ? pillarLNodes : pillarRNodes;

    const pBase = makeMesh(`pillar_base_${tag}`, pillarBaseGeo, matStoneTrim);
    pBase.position.set(px, L.plinthH + 0.09 * S, 0);
    animGroup.add(pBase);
    bucket.push(pBase);

    const pShaft = markNamedPart(makeMesh(`gate_pillar_${tag}`, pillarShaftGeo, matStone));
    pShaft.position.set(px, L.plinthH + L.pillarH * 0.5 - 0.015 * S, 0);
    animGroup.add(pShaft);
    bucket.push(pShaft);

    for (const [bIdx, by] of [[1, 0.68], [2, 1.48]]) {
      const band = makeMesh(`pillar_band_${tag}_${bIdx}`, pillarBandGeo, matStoneTrim);
      band.position.set(px, L.plinthH + by * S, 0);
      band.rotation.z = (rand() - 0.5) * 0.02;
      animGroup.add(band);
    }

    const pCap = makeMesh(`pillar_cap_${tag}`, pillarCapGeo, matStoneTrim);
    pCap.position.set(px, L.plinthH + L.pillarH - 0.02 * S, 0);
    animGroup.add(pCap);
    bucket.push(pCap);

    const pCapTop = makeMesh(`pillar_cap_top_${tag}`, pillarCapTopGeo, matStone);
    pCapTop.position.set(px, L.plinthH + L.pillarH + 0.09 * S, 0);
    animGroup.add(pCapTop);

    const pFinial = makeMesh(`pillar_finial_${tag}`, pillarFinialGeo, matStoneTrim);
    pFinial.position.set(px, L.plinthH + L.pillarH + 0.12 * S, 0);
    animGroup.add(pFinial);

    // Front & rear recessed stone relief panels on each pillar
    for (const [fTag, fz, faceDir] of [['f', L.pillarD * 0.5 + 0.008 * S, '+z'], ['b', -(L.pillarD * 0.5 + 0.008 * S), '-z']]) {
      const nicheGeo = makeRecessedPanel(L.pillarW * 0.62, 0.58 * S, 0.036 * S, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: faceDir });
      const niche = makeMesh(`pillar_niche_${tag}_${fTag}`, nicheGeo, matStoneTrim);
      niche.position.set(px, L.plinthH + 1.08 * S, fz);
      animGroup.add(niche);
      nicheGeo.dispose();
    }
  }
  pillarBaseGeo.dispose(); pillarShaftGeo.dispose(); pillarCapGeo.dispose();
  pillarCapTopGeo.dispose(); pillarBandGeo.dispose(); pillarFinialGeo.dispose();

  // Subtle Hero Asymmetry: Chained Sanctuary Bell Plaque on Right Pillar Outer Side (-X)
  const bellMountX = -(L.pillarX + L.pillarW * 0.5);
  const bellMountY = L.plinthH + 1.24 * S;
  const bellHook = makeStrutBetween(
    'pillar_bell_hook',
    [bellMountX + 0.03 * S, bellMountY, 0],
    [bellMountX - 0.12 * S, bellMountY, 0],
    [0.016 * S, 0.013 * S], matIron, { parent: animGroup }
  );
  const bellPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.09 * S], [0.055 * S, 0.09 * S], [0.072 * S, -0.07 * S], [0, -0.11 * S], [-0.072 * S, -0.07 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const bellPlaque = makeMesh('pillar_relic_plaque', bellPlaqueGeo, matBrass);
  bellPlaque.position.set(bellMountX - 0.095 * S, bellMountY - 0.12 * S, 0);
  bellPlaque.rotation.z = 0.06;
  animGroup.add(bellPlaque);
  bellPlaqueGeo.dispose();

  // ---- 3. Gothic Arch Lintel, Keystone, Apex Holy Cross Finial & Rune Frieze ----
  const archSpanHalf = L.openingW * 0.5 + L.pillarW * 0.62;
  const archPts = [
    [-archSpanHalf, 0],
    [archSpanHalf, 0],
    [archSpanHalf - 0.06 * S, L.archRise * 0.55],
    [0.24 * S, L.archRise * 0.94],
    [0, L.archRise],
    [-0.24 * S, L.archRise * 0.94],
    [-(archSpanHalf - 0.06 * S), L.archRise * 0.55]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    archPts, L.archD, 0.024 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const archMesh = markNamedPart(makeMesh('gate_arch_lintel', archGeo, matStone));
  archMesh.position.set(0, L.lintelY - 0.02 * S, 0);
  animGroup.add(archMesh);
  archGeo.dispose();

  const archCorniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW + L.pillarW * 1.15, 0.085 * S, L.archD + 0.06 * S, 0.016 * S, 2, L.smoothness));
  const archCornice = makeMesh('gate_arch_cornice', archCorniceGeo, matStoneTrim);
  archCornice.position.set(0, L.lintelY + 0.015 * S, 0);
  animGroup.add(archCornice);
  archCorniceGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12 * S, 0.16 * S], [0.12 * S, 0.16 * S], [0.085 * S, -0.14 * S], [-0.085 * S, -0.14 * S]],
    L.archD + 0.09 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const keystoneMesh = markNamedPart(makeMesh('gate_keystone', keystoneGeo, matStoneTrim));
  keystoneMesh.position.set(0, L.lintelY + L.archRise * 0.68, 0);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  // Sculpted Apex Holy Cross Finial (Gilded Brass + Stone Pedestal)
  const apexPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.018 * S, 2, L.smoothness, 0.85));
  const apexPed = makeMesh('gate_apex_pedestal', apexPedGeo, matStoneTrim);
  apexPed.position.set(0, L.lintelY + L.archRise + 0.03 * S, 0);
  animGroup.add(apexPed);
  apexPedGeo.dispose();

  const crossPts = [
    [-0.038 * S, 0], [0.038 * S, 0],
    [0.038 * S, 0.19 * S], [0.145 * S, 0.19 * S],
    [0.145 * S, 0.265 * S], [0.038 * S, 0.265 * S],
    [0.038 * S, 0.37 * S], [-0.038 * S, 0.37 * S],
    [-0.038 * S, 0.265 * S], [-0.145 * S, 0.265 * S],
    [-0.145 * S, 0.19 * S], [-0.038 * S, 0.19 * S]
  ];
  const apexCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    crossPts, 0.064 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const apexCross = markNamedPart(makeMesh('gate_apex_cross', apexCrossGeo, matBrass));
  apexCross.position.set(0, L.lintelY + L.archRise + 0.075 * S, 0);
  animGroup.add(apexCross);
  apexCrossGeo.dispose();

  const apexGem = makeMesh('gate_apex_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matCore, false);
  apexGem.position.set(0, L.lintelY + L.archRise + 0.302 * S, 0.038 * S);
  animGroup.add(apexGem);

  // Carved Sanctuary Rune Frieze Decals (Front +Z and Back -Z of Arch Lintel)
  const matFriezeDecal = makeCanvasDecal('mat_gate_frieze_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B3F47';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A744';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C46A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUX · SANCTUM · CLAVIS', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 112, roughness: 0.42, metalness: 0.22 });

  const friezeW = Math.min(L.openingW * 0.78, 1.24 * S);
  mountSurfaceDecal('gate_frieze_front', archMesh, matFriezeDecal, [friezeW, 0.16 * S], {
    face: '+z', offsetUV: [0, -0.10 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('gate_frieze_back', archMesh, matFriezeDecal, [friezeW, 0.16 * S], {
    face: '-z', offsetUV: [0, -0.10 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // ---- 4. Conditional Side Sanctuary Lanterns (hasSideLanterns) ----
  if (hasSideLanterns) {
    const lanternCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085 * S, 0], [0.085 * S, 0], [0.045 * S, 0.075 * S], [0, 0.11 * S], [-0.045 * S, 0.075 * S]],
      0.16 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.042 * S, 0.15 * S, 0.010 * S, 1, 2.8));
    const lanternGlassGeo = makeRoundedBox(0.115 * S, 0.17 * S, 0.115 * S, 0.012 * S, 1, 2.6);
    const lanternFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.pillarX;
      const ly = L.plinthH + 1.66 * S;
      const lz = L.pillarD * 0.5 + 0.16 * S;

      makeStrutBetween(
        `lantern_arm_top_${tag}`,
        [lx, ly + 0.12 * S, L.pillarD * 0.5 - 0.03 * S],
        [lx, ly + 0.12 * S, lz + 0.01 * S],
        [0.018 * S, 0.014 * S], matIron, { parent: animGroup }
      );
      makeStrutBetween(
        `lantern_brace_${tag}`,
        [lx, ly - 0.05 * S, L.pillarD * 0.5 - 0.03 * S],
        [lx, ly + 0.11 * S, lz - 0.02 * S],
        [0.014 * S, 0.012 * S], matIron, { parent: animGroup }
      );
      makeStrutBetween(
        `lantern_chain_${tag}`,
        [lx, ly + 0.12 * S, lz],
        [lx, ly + 0.02 * S, lz],
        0.010 * S, matBrass, { parent: animGroup }
      );

      const lCap = markNamedPart(makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron));
      lCap.position.set(lx, ly - 0.05 * S, lz);
      animGroup.add(lCap);

      const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(lx, ly - 0.135 * S, lz);
      animGroup.add(lGlass);

      const lFlame = makeMesh(`lantern_core_${tag}`, lanternFlameGeo, matCore, false);
      lFlame.position.set(lx, ly - 0.135 * S, lz);
      animGroup.add(lFlame);

      const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
      lBase.position.set(lx, ly - 0.23 * S, lz);
      animGroup.add(lBase);
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternFlameGeo.dispose();
  }

  // ---- 5. Twin Hinged Gate Leaves (Zeroed Rest Pose + Full-Arc Clearance) ----
  const openRad = openAmount * 1.48;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.plinthH + 0.016 * S, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openRad, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, L.plinthH + 0.016 * S, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openRad, 0] });

  // Reusable leaf geometries
  const leafSlabGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.014 * S, 2, L.smoothness);
  const frameRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW + 0.012 * S, 0.095 * S, L.leafD + 0.022 * S, 0.012 * S, 1, 2.8));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.72, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const tumblerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const ringHandleGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);

  // Build semi-circular dial half for each leaf
  const dialSegs = 12;
  const dialPtsL = [];
  const dialPtsR = [];
  for (let i = 0; i <= dialSegs; i++) {
    const a = -Math.PI * 0.5 + (i / dialSegs) * Math.PI;
    dialPtsL.push([Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
    dialPtsR.push([-Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
  }
  const dialGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(dialPtsL, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const dialGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(dialPtsR, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

  const leafConfigs = [
    { tag: 'l', dir: -1, host: doorLOffset, dialGeo: dialGeoL },
    { tag: 'r', dir: 1, host: doorROffset, dialGeo: dialGeoR }
  ];

  for (const cfg of leafConfigs) {
    const cx = cfg.dir * L.leafW * 0.5;
    const cz = -L.leafD * 0.5;

    const slab = markNamedPart(makeMesh(`gate_leaf_${cfg.tag}`, leafSlabGeo, matWood));
    slab.position.set(cx, L.leafH * 0.5, cz);
    cfg.host.add(slab);

    // Top, middle-lower, and bottom iron rails
    for (const [rIdx, ry] of [[1, 0.06], [2, 0.94]]) {
      const rail = makeMesh(`leaf_rail_${cfg.tag}_${rIdx}`, frameRailGeo, matIron);
      rail.position.set(cx, L.leafH * ry, cz);
      cfg.host.add(rail);
    }

    // Recessed Gothic Wood Panels (Front +Z above and below dial)
    const upperPanelGeo = makeRecessedPanel(L.leafW * 0.64, L.leafH * 0.24, 0.026 * S, 0.028 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' });
    const upperPanel = makeMesh(`leaf_panel_top_${cfg.tag}`, upperPanelGeo, matWood);
    upperPanel.position.set(cx, L.leafH * 0.80, 0.004 * S);
    cfg.host.add(upperPanel);
    upperPanelGeo.dispose();

    const lowerPanelGeo = makeRecessedPanel(L.leafW * 0.64, L.leafH * 0.26, 0.026 * S, 0.028 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' });
    const lowerPanel = makeMesh(`leaf_panel_bot_${cfg.tag}`, lowerPanelGeo, matWood);
    lowerPanel.position.set(cx, L.leafH * 0.24, 0.004 * S);
    cfg.host.add(lowerPanel);
    lowerPanelGeo.dispose();

    // Front & Back Wrought-Iron Hinge Straps + Domed Brass Rivets
    for (const [sIdx, sy] of [[1, 0.22], [2, 0.78]]) {
      const strapF = makeMesh(`leaf_strap_f_${cfg.tag}_${sIdx}`, hingeStrapGeo, matIron);
      strapF.position.set(cfg.dir * L.leafW * 0.36, L.leafH * sy, 0.008 * S);
      cfg.host.add(strapF);

      const strapB = makeMesh(`leaf_strap_b_${cfg.tag}_${sIdx}`, hingeStrapGeo, matIron);
      strapB.position.set(cfg.dir * L.leafW * 0.36, L.leafH * sy, -L.leafD - 0.008 * S);
      cfg.host.add(strapB);

      for (const [rvIdx, rxFrac] of [[1, 0.14], [2, 0.56]]) {
        const rvF = makeMesh(`leaf_rivet_f_${cfg.tag}_${sIdx}_${rvIdx}`, rivetGeo, matBrass);
        rvF.position.set(cfg.dir * L.leafW * rxFrac, L.leafH * sy, 0.022 * S);
        cfg.host.add(rvF);

        const rvB = makeMesh(`leaf_rivet_b_${cfg.tag}_${sIdx}_${rvIdx}`, rivetGeo, matBrass);
        rvB.position.set(cfg.dir * L.leafW * rxFrac, L.leafH * sy, -L.leafD - 0.022 * S);
        cfg.host.add(rvB);
      }
    }

    // Rear Diagonal Timber/Iron Brace (Back-3/4 Polish)
    makeStrutBetween(
      `leaf_back_brace_${cfg.tag}`,
      [cfg.dir * 0.06 * S, L.leafH * 0.14, -L.leafD - 0.016 * S],
      [cfg.dir * (L.leafW - 0.07 * S), L.leafH * 0.86, -L.leafD - 0.016 * S],
      [0.024 * S, 0.024 * S], matIron, { parent: cfg.host }
    );

    // Semi-Circular Brass Puzzle Medallion Half at Meeting Seam
    const seamX = cfg.dir * (L.leafW - 0.004 * S);
    const dialHalf = markNamedPart(makeMesh(`puzzle_dial_${cfg.tag}`, cfg.dialGeo, matBrass));
    dialHalf.position.set(seamX, L.lockCenterY, 0.012 * S);
    cfg.host.add(dialHalf);

    // Twin Diagonal Tumbler Rune Gems on Each Dial Half
    for (const [tIdx, sySign] of [[1, 1], [2, -1]]) {
      const gem = makeMesh(`puzzle_tumbler_${cfg.tag}_${tIdx}`, tumblerGeo, matCore, false);
      gem.position.set(seamX - cfg.dir * L.rDial * 0.58, L.lockCenterY + sySign * L.rDial * 0.54, 0.032 * S);
      gem.rotation.z = sySign * 0.45;
      cfg.host.add(gem);
    }

    // Chunky Iron Pull Ring Handle
    const pullRing = makeMesh(`leaf_pull_ring_${cfg.tag}`, ringHandleGeo, matBrass);
    pullRing.position.set(cfg.dir * (L.leafW - 0.14 * S), L.leafH * 0.36, 0.022 * S);
    cfg.host.add(pullRing);
  }
  leafSlabGeo.dispose(); frameRailGeo.dispose(); hingeStrapGeo.dispose();
  rivetGeo.dispose(); tumblerGeo.dispose(); ringHandleGeo.dispose();
  dialGeoL.dispose(); dialGeoR.dispose();

  // ---- 6. Central Rotating Holy Cross Puzzle Lock (core_pivot on Master Left Leaf) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', doorLOffset, [-(L.leafW - 0.004 * S), L.lockCenterY, 0.024 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] },
    defaultOpenRatio: openAmount
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, 0, openAmount * Math.PI * 0.5] });

  const cArmH = L.rDial * 0.84;
  const cArmW = L.rDial * 0.64;
  const cBar = L.rDial * 0.22;
  const lockCrossPts = [
    [-cBar, -cArmH], [cBar, -cArmH],
    [cBar, -cBar + cArmH * 0.14], [cArmW, -cBar + cArmH * 0.14],
    [cArmW, cBar + cArmH * 0.14], [cBar, cBar + cArmH * 0.14],
    [cBar, cArmH * 0.92], [-cBar, cArmH * 0.92],
    [-cBar, cBar + cArmH * 0.14], [-cArmW, cBar + cArmH * 0.14],
    [-cArmW, -cBar + cArmH * 0.14], [-cBar, -cBar + cArmH * 0.14]
  ];
  const lockCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    lockCrossPts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const lockCrossMesh = markNamedPart(makeMesh('puzzle_cross_frame', lockCrossGeo, matIron));
  lockCrossMesh.position.set(0, 0, 0.016 * S);
  coreOffset.add(lockCrossMesh);
  lockCrossGeo.dispose();

  const innerCrossPts = lockCrossPts.map(([x, y]) => [x * 0.66, y * 0.66]);
  const innerCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    innerCrossPts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const innerCrossMesh = markNamedPart(makeMesh('puzzle_cross_core', innerCrossGeo, matCore, false));
  innerCrossMesh.position.set(0, 0, 0.030 * S);
  coreOffset.add(innerCrossMesh);
  innerCrossGeo.dispose();

  const centerBoss = makeMesh('puzzle_cross_boss', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matBrass);
  centerBoss.position.set(0, cArmH * 0.14, 0.044 * S);
  coreOffset.add(centerBoss);

  // ---- 7. Sockets & Analytical Colliders (Walk-Through Passage Safe) ----
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.sillH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', coreOffset, [0, cArmH * 0.14, 0.056 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.lintelY + L.archRise + 0.45 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(pillarLNodes, { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pillarRNodes, { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([archMesh, keystoneMesh, apexCross], { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorLOffset, { name: 'col_door_l', type: 'box', parentNode: doorLOffset, layer: 'mechanism' });
  addAutoCollider(doorROffset, { name: 'col_door_r', type: 'box', parentNode: doorROffset, layer: 'mechanism' });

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