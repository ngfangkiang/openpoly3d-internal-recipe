// Asset: volcanic_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: static_diorama
// Sculpted basalt plinth, obsidian-iron anvil, glowing magma core, rear tool rack & quench pot.

export const meta = {
  id: 'volcanic_anvil',
  name: 'Volcanic Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['volcanic', 'anvil', 'forge', 'blacksmith', 'crafting', 'lava', 'obsidian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat striking face of the anvil for weapons, ingots, or forging tools',
    slot_1: 'Anvil horn work zone for spark bursts or forging impact VFX',
    slot_2: 'Rear basalt forge shelf for spare hammers, tongs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'dwarven_basalt', 'runic_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasToolRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    obsidianShards: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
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
      label: 'Obsidian Magma Forge',
      values: { colorway: 'obsidian_magma', accentColor: '', anvilWidth: 1.05, hasToolRack: true, obsidianShards: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: { colorway: 'runic_iron', accentColor: '', anvilWidth: 0.85, hasToolRack: false, obsidianShards: 0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Dwarven Caldera Anvil',
      values: { colorway: 'dwarven_basalt', accentColor: '', anvilWidth: 1.30, hasToolRack: true, obsidianShards: 6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Molten Night Forge',
      values: { colorway: 'obsidian_magma', accentColor: '#FF5E1A', anvilWidth: 1.10, hasToolRack: true, obsidianShards: 5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Runic Arc-Iron Anvil',
      values: { colorway: 'runic_iron', accentColor: '#00E5FF', anvilWidth: 1.20, hasToolRack: false, obsidianShards: 4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'volcanic_forging_hammer',
    'obsidian_ingot_stack',
    'magma_quench_trough',
    'stone_blacksmith_bellows'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'dwarven_basalt', 'runic_iron'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilWidth = clamp(options.anvilWidth, 0.85, 1.30, 1.05);
  const hasToolRack = options.hasToolRack !== undefined ? Boolean(options.hasToolRack) : true;
  const obsidianShards = clampInt(options.obsidianShards, 0, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilWidth, hasToolRack, obsidianShards, nightMode, scale: scaleVal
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
    obsidian_magma: { basalt: '#3B3A40', iron: '#454C56', brass: '#D49A42', obsidian: '#23202A', wood: '#6E4726', leather: '#5A3A22', magma: '#FF6B1A' },
    dwarven_basalt: { basalt: '#4A4642', iron: '#5B6470', brass: '#DFAA4E', obsidian: '#2D2930', wood: '#8A5A34', leather: '#6B4228', magma: '#FF9E2C' },
    runic_iron:     { basalt: '#363E49', iron: '#4F5C6E', brass: '#98A8BC', obsidian: '#1E242E', wood: '#5A412C', leather: '#3E322B', magma: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const magmaHex = resolveHex(accentColor, pal.magma);

  const S = scaleVal;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const plinthW = (anvilWidth * 1.08 + 0.16) * S;
  const plinthD = 0.88 * S;
  const plinthH = 0.24 * S;
  const collarH = 0.055 * S;
  const plinthTopY = plinthH + collarH;

  const footW = anvilWidth * 0.62 * S;
  const footD = 0.44 * S;
  const footH = 0.11 * S;
  const footTopY = plinthTopY + footH - 0.012 * S;

  const waistH = 0.26 * S;
  const waistW = anvilWidth * 0.40 * S;
  const waistD = 0.27 * S;
  const waistCenterY = footTopY + waistH * 0.5 - 0.012 * S;
  const waistTopY = footTopY + waistH - 0.024 * S;

  const faceW = anvilWidth * 0.66 * S;
  const faceD = 0.36 * S;
  const faceH = 0.17 * S;
  const faceCenterY = waistTopY + faceH * 0.5 - 0.014 * S;
  const faceTopY = faceCenterY + faceH * 0.5;

  const hornLen = anvilWidth * 0.38 * S;
  const rHornBase = faceH * 0.44;
  const rHornTip = 0.028 * S;
  const hornStartX = faceW * 0.5 - 0.025 * S;
  const hornTipX = hornStartX + hornLen;

  const heelLen = anvilWidth * 0.24 * S;
  const heelH = faceH * 0.72;
  const heelD = faceD * 0.86;
  const heelCenterX = -faceW * 0.5 - heelLen * 0.5 + 0.024 * S;
  const heelCenterY = faceTopY - heelH * 0.5;

  const L = strictLayout({
    S, sm, plinthW, plinthD, plinthH, collarH, plinthTopY,
    footW, footD, footH, footTopY,
    waistH, waistW, waistD, waistCenterY, waistTopY,
    faceW, faceD, faceH, faceCenterY, faceTopY,
    hornLen, rHornBase, rHornTip, hornStartX, hornTipX,
    heelLen, heelH, heelD, heelCenterX, heelCenterY,
    hasToolRack, obsidianShards
  });

  const matBasalt = makeMat('mat_anvil_basalt', 'stone_mineral', {
    color: pal.basalt, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_anvil_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matObsidian = makeMat('mat_anvil_obsidian', 'secondary_trim', {
    color: pal.obsidian, roughness: 0.16, metalness: 0.18, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
  });
  const matWood = makeMat('mat_anvil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_anvil_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matMagma = makeMat('mat_anvil_magma', 'emissive_core', {
    color: magmaHex, roughness: 0.14, metalness: 0.08,
    emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: magmaHex, dayEmissiveIntensity: 0.28,
    nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const mHex = rHex(applied.accentColor, p.magma);
    if (matByName.mat_anvil_basalt) matByName.mat_anvil_basalt.color.set(p.basalt);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_brass) matByName.mat_anvil_brass.color.set(p.brass);
    if (matByName.mat_anvil_obsidian) matByName.mat_anvil_obsidian.color.set(p.obsidian);
    if (matByName.mat_anvil_wood) matByName.mat_anvil_wood.color.set(p.wood);
    if (matByName.mat_anvil_leather) matByName.mat_anvil_leather.color.set(p.leather);
    if (matByName.mat_anvil_magma) {
      matByName.mat_anvil_magma.color.set(mHex);
      setDayEmissive(matByName.mat_anvil_magma, mHex, 0.28);
      setNightEmissive(matByName.mat_anvil_magma, mHex, 1.55);
    }
  });

  // 1. Stepped Volcanic Basalt Plinth & Glowing Magma Seam
  const plinthPts = [
    [-L.plinthW * 0.46, -L.plinthD * 0.42],
    [-L.plinthW * 0.50, -L.plinthD * 0.18],
    [-L.plinthW * 0.50,  L.plinthD * 0.22],
    [-L.plinthW * 0.36,  L.plinthD * 0.48],
    [ L.plinthW * 0.38,  L.plinthD * 0.48],
    [ L.plinthW * 0.50,  L.plinthD * 0.20],
    [ L.plinthW * 0.50, -L.plinthD * 0.22],
    [ L.plinthW * 0.38, -L.plinthD * 0.46]
  ];
  const plinthRaw = makeBeveledExtrude(plinthPts, L.plinthH, 0.028 * S, {
    axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2
  });
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(plinthRaw));
  const plinthMesh = markNamedPart(makeMesh('anvil_basalt_plinth', plinthGeo, matBasalt));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const magmaRingGeo = makeRoundedBox(L.plinthW * 0.78, 0.026 * S, L.plinthD * 0.68, 0.012 * S, 1, 2.6);
  const magmaRing = markNamedPart(makeMesh('anvil_magma_seam', magmaRingGeo, matMagma, false));
  magmaRing.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(magmaRing);
  magmaRingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.74, L.collarH, L.plinthD * 0.62, 0.018 * S, 2, L.sm, 0.94));
  const collarMesh = markNamedPart(makeMesh('anvil_basalt_collar', collarGeo, matBasalt));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 + 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Sculpted Anvil Foot, Anchor Clamps & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.022 * S, 2, L.sm, 0.88));
  const footMesh = markNamedPart(makeMesh('anvil_foot_base', footGeo, matIron));
  footMesh.position.set(0, L.plinthTopY + L.footH * 0.5 - 0.012 * S, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH * 0.92, 0.078 * S, 0.012 * S, 1, 2.8));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, lodSeg(8, 6), lodSeg(6, 5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.footW * 0.44);
      const cz = sz * (L.footD * 0.44);
      const clampMesh = makeMesh(`anvil_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBrass);
      clampMesh.position.set(cx, L.plinthTopY + L.footH * 0.34, cz);
      animGroup.add(clampMesh);

      const rivet = makeMesh(`anvil_clamp_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rivet.position.set(cx, L.plinthTopY + L.footH * 0.82, cz);
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // 3. Pinched Hourglass Waist Loft & Side Magma Veins
  const waistPath = [
    [0, 0, 0],
    [0, L.waistH * 0.35, 0],
    [0, L.waistH * 0.68, 0],
    [0, L.waistH, 0]
  ];
  const waistStations = [
    { t: 0.0,  profile: 'rect', scaleX: L.footW * 0.42, scaleY: L.footD * 0.42 },
    { t: 0.36, profile: 'rect', scaleX: L.waistW * 0.46, scaleY: L.waistD * 0.46 },
    { t: 0.68, profile: 'rect', scaleX: L.waistW * 0.50, scaleY: L.waistD * 0.48 },
    { t: 1.0,  profile: 'rect', scaleX: L.faceW * 0.44, scaleY: L.faceD * 0.45 }
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeLoftSurface(waistPath, waistStations, {
    tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(16, 10),
    normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothStep: true
  }));
  const waistMesh = markNamedPart(makeMesh('anvil_waist', waistGeo, matIron));
  waistMesh.position.set(0, L.footTopY - 0.012 * S, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const veinGeo = makeRoundedBox(0.022 * S, L.waistH * 0.72, 0.032 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const vein = makeMesh(`anvil_magma_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matMagma, false);
    vein.position.set(sx * (L.waistW * 0.46), L.waistCenterY, 0);
    vein.rotation.z = sx * 0.08;
    animGroup.add(vein);
  }
  veinGeo.dispose();

  // 4. Energy Core Pivot (Front Recessed Magma Heart Crystal)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.waistCenterY, L.waistD * 0.48], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.072 * S], [0.068 * S, 0.072 * S], [0.082 * S, 0], [0.056 * S, -0.078 * S], [-0.056 * S, -0.078 * S], [-0.082 * S, 0]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const coreBezel = markNamedPart(makeMesh('anvil_core_bezel', coreBezelGeo, matBrass));
  coreBezel.position.set(0, L.waistCenterY, L.waistD * 0.45);
  animGroup.add(coreBezel);
  coreBezelGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('anvil_magma_core', coreCrystalGeo, matMagma, false));
  coreCrystal.scale.set(0.88, 1.25, 0.65);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // 5. Massive Forged Striking Face, Horn (+X) & Stepped Heel (-X)
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.022 * S, 2, L.sm));
  const faceMesh = markNamedPart(makeMesh('anvil_face_top', faceGeo, matIron));
  faceMesh.position.set(0, L.faceCenterY, 0);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW + 0.022 * S, 0.032 * S, L.faceD + 0.022 * S, 0.010 * S, 1, 2.8));
  const trimBand = markNamedPart(makeMesh('anvil_face_collar', trimBandGeo, matBrass));
  trimBand.position.set(0, L.faceCenterY - L.faceH * 0.36, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  // Watertight conical horn along +X (Lathe +Y rotated -PI/2 around Z -> +X)
  const hornPairs = [
    [0, 0],
    [L.rHornBase * 1.05, 0.005 * S],
    [L.rHornBase * 0.96, L.hornLen * 0.16],
    [L.rHornBase * 0.72, L.hornLen * 0.48],
    [L.rHornBase * 0.42, L.hornLen * 0.78],
    [L.rHornTip, L.hornLen * 0.96],
    [0, L.hornLen]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile(hornPairs, lodSeg(16, 10), [1.0, 1.0, 1.12], 32));
  const hornMesh = markNamedPart(makeMesh('anvil_horn', hornGeo, matIron));
  hornMesh.rotation.z = -Math.PI * 0.5;
  hornMesh.position.set(L.hornStartX, L.faceCenterY + L.faceH * 0.06, 0);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const hornCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rHornBase * 1.12, -0.022 * S],
    [L.rHornBase * 1.14, 0],
    [L.rHornBase * 1.12, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10), [1.0, 1.0, 1.12], 30));
  const hornCollar = makeMesh('anvil_horn_collar', hornCollarGeo, matBrass);
  hornCollar.rotation.z = -Math.PI * 0.5;
  hornCollar.position.set(L.hornStartX + 0.032 * S, L.faceCenterY + L.faceH * 0.06, 0);
  animGroup.add(hornCollar);
  hornCollarGeo.dispose();

  // Stepped Heel (-X) with Hardy & Pritchel Forging Holes
  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heelLen, L.heelH, L.heelD, 0.018 * S, 2, L.sm, 0.92));
  const heelMesh = markNamedPart(makeMesh('anvil_heel', heelGeo, matIron));
  heelMesh.position.set(L.heelCenterX, L.heelCenterY, 0);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  const hardyGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.052 * S, 0.004 * S, 1, 2.2);
  const hardySocket = makeMesh('anvil_hardy_hole', hardyGeo, matObsidian);
  hardySocket.position.set(L.heelCenterX + 0.02 * S, L.faceTopY - 0.002 * S, 0);
  animGroup.add(hardySocket);
  hardyGeo.dispose();

  const pritchelGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.017 * S, -0.010 * S],
    [0.017 * S, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(10, 8));
  const pritchelSocket = makeMesh('anvil_pritchel_hole', pritchelGeo, matObsidian);
  pritchelSocket.position.set(L.heelCenterX - 0.048 * S, L.faceTopY - 0.002 * S, 0);
  animGroup.add(pritchelSocket);
  pritchelGeo.dispose();

  // 6. Forged Rune Plaque Decal on Front & Rear Face Side
  const matRuneDecal = makeCanvasDecal('mat_anvil_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D49A42';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = magmaHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.5);
    ctx2d.lineTo(w * 0.5, 24);
    ctx2d.lineTo(w - 42, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VULCAN', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 256, height: 128, roughness: 0.34, metalness: 0.25,
    dayEmissive: magmaHex, dayEmissiveIntensity: 0.14,
    nightEmissive: magmaHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });
  mountSurfaceDecal('anvil_front_rune_plaque', faceMesh, matRuneDecal, [L.faceW * 0.44, L.faceH * 0.52], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('anvil_rear_rune_plaque', faceMesh, matRuneDecal, [L.faceW * 0.44, L.faceH * 0.52], {
    face: '-z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Obsidian Volcanic Shards (Structure Count Knob)
  if (L.obsidianShards > 0) {
    const shardSlots = [
      [-L.plinthW * 0.40,  L.plinthD * 0.36, 0.16, 0.18, -0.14],
      [ L.plinthW * 0.42,  L.plinthD * 0.34, 0.14, -0.22, 0.12],
      [-L.plinthW * 0.42, -L.plinthD * 0.36, 0.19, 0.15, 0.16],
      [ L.plinthW * 0.40, -L.plinthD * 0.35, 0.15, -0.16, -0.15],
      [ L.plinthW * 0.45,  0.02 * S,         0.13, 0.08, -0.20],
      [-L.plinthW * 0.45, -0.02 * S,         0.17, -0.10, 0.18]
    ];
    for (let i = 0; i < L.obsidianShards; i++) {
      const [sx, sz, hScale, rx, rz] = shardSlots[i];
      const shH = (hScale + rand() * 0.05) * S;
      const rShard = (0.045 + rand() * 0.018) * S;
      const shardPairs = [
        [0, 0],
        [rShard * 1.15, 0.01 * S],
        [rShard * 0.92, shH * 0.55],
        [rShard * 0.36, shH * 0.88],
        [0, shH]
      ];
      const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shardPairs, 5)));
      const shard = makeMesh(`anvil_obsidian_shard_${i + 1}`, shardGeo, matObsidian);
      shard.position.set(sx, L.plinthH - 0.02 * S, sz);
      shard.rotation.set(rx + (rand() - 0.5) * 0.08, rand() * Math.PI * 2, rz + (rand() - 0.5) * 0.08);
      animGroup.add(shard);
      shardGeo.dispose();
    }
  }

  // 8. Rear Forge Tool Rack, Resting Hammer & Lava Quench Crucible (Structure Toggle Knob)
  if (L.hasToolRack) {
    // Forging Hammer resting obliquely on top of the anvil face
    const hammerGroup = markNamedPart(mountPivotAtLocal('anvil_hammer_group', animGroup, [0.06 * S, L.faceTopY + 0.036 * S, 0.02 * S]));
    hammerGroup.rotation.set(0, 0.36, 0);

    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.072 * S, 0.074 * S, 0.014 * S, 2, 2.5));
    const hHead = makeMesh('anvil_hammer_head', hHeadGeo, matIron);
    hHead.position.set(0.08 * S, 0, 0);
    hammerGroup.add(hHead);
    hHeadGeo.dispose();

    const hBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.078 * S, 0.080 * S, 0.008 * S, 1, 2.6));
    const hBand = makeMesh('anvil_hammer_band', hBandGeo, matBrass);
    hBand.position.set(0.08 * S, 0, 0);
    hammerGroup.add(hBand);
    hBandGeo.dispose();

    const hHandleGeo = makeTaperedTube(
      [[0.08 * S, 0, -0.02 * S], [0.08 * S, 0, 0.14 * S], [0.08 * S, 0, 0.30 * S]],
      [0.017 * S, 0.015 * S, 0.021 * S], lodSeg(10, 6), lodSeg(10, 8), { capEnds: true }
    );
    const hHandle = makeMesh('anvil_hammer_handle', hHandleGeo, matWood);
    hammerGroup.add(hHandle);
    hHandleGeo.dispose();

    const hWrapGeo = makeTaperedTube(
      [[0.08 * S, 0, 0.18 * S], [0.08 * S, 0, 0.27 * S]],
      [0.019 * S, 0.023 * S], 6, lodSeg(10, 8), { capEnds: true }
    );
    const hWrap = makeMesh('anvil_hammer_wrap', hWrapGeo, matLeather);
    hammerGroup.add(hWrap);
    hWrapGeo.dispose();

    // Rear Forged Iron Tool Rack & Hanging Tongs (-Z Back-3/4 Polish)
    const rackZ = -L.footD * 0.5 - 0.12 * S;
    const rackTopY = L.waistCenterY + 0.04 * S;
    const rackSpanX = L.footW * 0.42;
    makeStrutBetween('anvil_rack_post_l', [-rackSpanX, L.plinthH - 0.01 * S, rackZ], [-rackSpanX, rackTopY, rackZ], 0.018 * S, matIron, { parent: animGroup });
    makeStrutBetween('anvil_rack_post_r', [ rackSpanX, L.plinthH - 0.01 * S, rackZ], [ rackSpanX, rackTopY, rackZ], 0.018 * S, matIron, { parent: animGroup });
    makeStrutBetween('anvil_rack_bar', [-rackSpanX - 0.02 * S, rackTopY - 0.01 * S, rackZ], [rackSpanX + 0.02 * S, rackTopY - 0.01 * S, rackZ], 0.015 * S, matBrass, { parent: animGroup });

    // Blacksmith Tongs hanging on the rear rack
    const tongX = -rackSpanX * 0.38;
    const tongZ = rackZ - 0.026 * S;
    makeStrutBetween('anvil_tongs_arm_l', [tongX - 0.018 * S, rackTopY + 0.04 * S, tongZ], [tongX + 0.022 * S, L.plinthH + 0.06 * S, tongZ], 0.010 * S, matIron, { parent: animGroup });
    makeStrutBetween('anvil_tongs_arm_r', [tongX + 0.018 * S, rackTopY + 0.04 * S, tongZ], [tongX - 0.022 * S, L.plinthH + 0.06 * S, tongZ], 0.010 * S, matIron, { parent: animGroup });
    const tongPin = makeMesh('anvil_tongs_pin', new THREE.SphereGeometry(0.015 * S, 8, 6), matBrass);
    tongPin.position.set(tongX, rackTopY - 0.04 * S, tongZ);
    animGroup.add(tongPin);

    // Side Lava/Quench Crucible spaced safely from anvil foot (Sum-of-Radii Clearance)
    const rQuench = 0.105 * S;
    const quenchH = 0.18 * S;
    const quenchX = L.footW * 0.5 + rQuench + 0.035 * S;
    const quenchZ = -L.plinthD * 0.14;
    const potPairs = [
      [0, 0],
      [rQuench * 0.78, 0.006 * S],
      [rQuench * 1.02, quenchH * 0.45],
      [rQuench * 0.92, quenchH * 0.85],
      [rQuench * 1.04, quenchH],
      [0, quenchH]
    ];
    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile(potPairs, lodSeg(14, 10), null, 34));
    const potMesh = markNamedPart(makeMesh('anvil_quench_pot', potGeo, matIron));
    potMesh.position.set(quenchX, L.plinthH - 0.012 * S, quenchZ);
    animGroup.add(potMesh);
    potGeo.dispose();

    const potBandGeo = makeLatheProfile([
      [0, 0],
      [rQuench * 1.08, 0],
      [rQuench * 1.08, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(14, 10));
    const potBand = makeMesh('anvil_quench_band', potBandGeo, matBrass);
    potBand.position.set(quenchX, L.plinthH + quenchH * 0.42, quenchZ);
    animGroup.add(potBand);
    potBandGeo.dispose();

    const lavaPoolGeo = makeLatheProfile([
      [0, 0],
      [rQuench * 0.86, 0],
      [rQuench * 0.86, 0.014 * S],
      [0, 0.014 * S]
    ], lodSeg(12, 8));
    const lavaPool = makeMesh('anvil_quench_magma', lavaPoolGeo, matMagma, false);
    lavaPool.position.set(quenchX, L.plinthH + quenchH - 0.014 * S, quenchZ);
    animGroup.add(lavaPool);
    lavaPoolGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.hornTipX * 0.72, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.plinthW * 0.34, L.plinthTopY, -L.plinthD * 0.30], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_anvil_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([footMesh, waistMesh, faceMesh, hornMesh, heelMesh], {
    name: 'col_anvil_body',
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