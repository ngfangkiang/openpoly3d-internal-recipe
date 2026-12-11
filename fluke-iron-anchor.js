// Asset: fluke_iron_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Traditional Admiralty-style fluke iron anchor with bolted oak cross-stock,
// articulated shackle ring, stud-link chain drape, hemp hawser coil, and coastal barnacles.

export const meta = {
  id: 'fluke_iron_anchor',
  name: 'Fluke Iron Anchor',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_prop', 'rigging_anchor', 'customizable_colorway'],
  sceneTags: ['maritime', 'anchor', 'iron', 'nautical', 'harbor', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    shackle_hook: 'Top iron shackle ring eye for attaching anchor chains, mooring lines, or crane hooks',
    top_stack: 'Upper timber cross-stock beam for perching harbor lanterns, seagulls, or small props',
    base_socket: 'Ground-level mooring spot beside the crown for buoys or dock scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'patina_bronze', 'weathered_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anchorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.15,
      step: 0.05
    },
    hasChainAndRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSeaBarnacles: {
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
      label: 'Harbor Forged Anchor',
      values: { colorway: 'forged_iron', accentColor: '', anchorHeight: 1.65, hasChainAndRope: true, hasSeaBarnacles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Skiff Iron Anchor',
      values: { colorway: 'weathered_navy', accentColor: '', anchorHeight: 1.25, hasChainAndRope: false, hasSeaBarnacles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Galleon Heavy Anchor',
      values: { colorway: 'patina_bronze', accentColor: '', anchorHeight: 2.10, hasChainAndRope: true, hasSeaBarnacles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Tide-Glow Sea Anchor',
      values: { colorway: 'weathered_navy', accentColor: '#00E5FF', anchorHeight: 1.70, hasChainAndRope: true, hasSeaBarnacles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Foundry Anchor',
      values: { colorway: 'patina_bronze', accentColor: '#FF9E2C', anchorHeight: 1.55, hasChainAndRope: false, hasSeaBarnacles: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_harbor_bollard',
    'coiled_mooring_hawser',
    'brass_ship_lantern',
    'weathered_dock_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'patina_bronze', 'weathered_navy'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anchorHeight = clamp(options.anchorHeight, 1.20, 2.15, 1.65);
  const hasChainAndRope = options.hasChainAndRope !== undefined ? Boolean(options.hasChainAndRope) : true;
  const hasSeaBarnacles = options.hasSeaBarnacles !== undefined ? Boolean(options.hasSeaBarnacles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, anchorHeight, hasChainAndRope, hasSeaBarnacles, nightMode, scale: scaleVal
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
    forged_iron:    { iron: '#3A414A', darkIron: '#2A3038', wood: '#8B5E34', brass: '#D4A24C', rope: '#C8A97E', barnacle: '#D6D0C4', rune: '#FF9E2C' },
    patina_bronze:  { iron: '#4B5F58', darkIron: '#32423D', wood: '#6E4726', brass: '#E2B454', rope: '#BFA176', barnacle: '#CFC8BA', rune: '#4CE0B3' },
    weathered_navy: { iron: '#2F3D4C', darkIron: '#212B36', wood: '#7A5436', brass: '#C99A49', rope: '#D1B892', barnacle: '#DCE2E6', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = anchorHeight * S;
  const soleH = 0.048 * S;
  const crownW = 0.24 * S;
  const crownH = 0.19 * S;
  const crownD = 0.21 * S;
  const crownCenterY = soleH + crownH * 0.48;
  const shankBaseY = soleH + crownH * 0.72;
  const shankTopY = totalH * 0.80;
  const shankH = shankTopY - shankBaseY;
  const shankBaseW = 0.145 * S;
  const shankTopW = 0.098 * S;
  const stockY = shankBaseY + shankH * 0.82;
  const stockLen = totalH * 0.62;
  const stockH = 0.125 * S;
  const stockHalfW = 0.072 * S;
  const armSpan = totalH * 0.36;
  const armTipY = totalH * 0.36;
  const rArmBase = 0.068 * S;
  const rArmTip = 0.042 * S;
  const flukeLen = 0.34 * S;
  const flukeW = 0.24 * S;
  const flukeThick = 0.036 * S;
  const shackleY = shankTopY + 0.085 * S;
  const rRing = 0.115 * S;
  const rRingTube = 0.025 * S;
  const rMedallion = 0.056 * S;
  const rRivet = 0.011 * S;
  const rRope = 0.018 * S;
  const rLinkTube = 0.015 * S;

  const L = strictLayout({
    S, totalH, soleH, crownW, crownH, crownD, crownCenterY,
    shankBaseY, shankTopY, shankH, shankBaseW, shankTopW,
    stockY, stockLen, stockH, stockHalfW,
    armSpan, armTipY, rArmBase, rArmTip,
    flukeLen, flukeW, flukeThick,
    shackleY, rRing, rRingTube, rMedallion, rRivet, rRope, rLinkTube,
    hasChainAndRope, hasSeaBarnacles
  });

  const matIron = makeMat('mat_anchor_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkIron = makeMat('mat_anchor_dark_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.38,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_anchor_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matRope = makeMat('mat_anchor_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBarnacle = makeMat('mat_anchor_barnacle', 'stone_mineral', {
    color: pal.barnacle,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matRune = makeMat('mat_anchor_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_dark_iron) matByName.mat_anchor_dark_iron.color.set(p.darkIron);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_anchor_wood) matByName.mat_anchor_wood.color.set(p.wood);
    if (matByName.mat_anchor_rope) matByName.mat_anchor_rope.color.set(p.rope);
    if (matByName.mat_anchor_barnacle) matByName.mat_anchor_barnacle.color.set(p.barnacle);
    if (matByName.mat_anchor_rune) {
      matByName.mat_anchor_rune.color.set(gHex);
      setDayEmissive(matByName.mat_anchor_rune, gHex, 0.16);
      setNightEmissive(matByName.mat_anchor_rune, gHex, 1.45);
    }
  });

  // 1. Primary Mass: Crown Sole Pad, Crown Boss & Tapered Forged Shank
  const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 1.18, L.soleH, L.crownD * 1.15, 0.014 * S, 2, 2.4, 0.90));
  const soleMesh = markNamedPart(makeMesh('anchor_crown_sole', soleGeo, matDarkIron));
  soleMesh.position.set(0, L.soleH * 0.5, 0);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.026 * S, 2, 2.35, 0.88));
  const crownMesh = markNamedPart(makeMesh('anchor_crown_boss', crownGeo, matIron));
  crownMesh.position.set(0, L.crownCenterY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankBaseW, L.shankH + 0.04 * S, L.shankBaseW * 0.94, 0.022 * S, 2, 2.45, L.shankTopW / L.shankBaseW));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  shankMesh.position.set(0, L.shankBaseY + L.shankH * 0.5 - 0.01 * S, 0);
  animGroup.add(shankMesh);
  shankGeo.dispose();

  // Forged shank weld collars
  const collarFracs = [0.18, 0.52, 0.96];
  for (const [ci, frac] of collarFracs.entries()) {
    const cy = L.shankBaseY + L.shankH * frac;
    const wAtY = L.shankBaseW + (L.shankTopW - L.shankBaseW) * frac;
    const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(wAtY + 0.032 * S, 0.042 * S, wAtY * 0.94 + 0.032 * S, 0.012 * S, 2, 2.5));
    const collar = makeMesh(`anchor_shank_collar_${ci + 1}`, cGeo, ci === 1 ? matBrass : matDarkIron);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
    cGeo.dispose();
  }

  // 2. Twin Curved Anchor Arms & Broad Arrowhead Flukes (±X)
  const flukePts = [
    [0, L.flukeLen * 0.56],
    [L.flukeW * 0.42, L.flukeLen * 0.04],
    [L.flukeW * 0.50, -L.flukeLen * 0.24],
    [L.flukeW * 0.20, -L.flukeLen * 0.44],
    [0, -L.flukeLen * 0.34],
    [-L.flukeW * 0.20, -L.flukeLen * 0.44],
    [-L.flukeW * 0.50, -L.flukeLen * 0.24],
    [-L.flukeW * 0.42, L.flukeLen * 0.04]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, L.flukeThick, 0.009 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const flukeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.flukeLen * 0.72, L.flukeThick + 0.022 * S, 0.008 * S, 2, 2.4, 0.62));

  const armGroupParts = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.04 * S, L.crownCenterY - 0.01 * S, 0],
      [sx * (L.armSpan * 0.44), L.crownCenterY - 0.025 * S, 0],
      [sx * (L.armSpan * 0.80), L.crownCenterY + (L.armTipY - L.crownCenterY) * 0.36, 0],
      [sx * (L.armSpan * 0.98), L.armTipY, 0],
      [sx * (L.armSpan * 0.90), L.armTipY + 0.14 * S, 0]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      armPts,
      [L.rArmBase, L.rArmBase * 0.92, L.rArmBase * 0.78, L.rArmTip * 1.06, L.rArmTip * 0.62],
      lodSeg(18, 12),
      lodSeg(10, 8),
      { profile: 'rect', squareness: 0.72, normalHint: [0, 0, 1] }
    ));
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGroupParts.push(armMesh);
    armGeo.dispose();

    const flukeMesh = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matDarkIron));
    const flukePos = [sx * (L.armSpan * 0.95), L.armTipY + 0.05 * S, 0];
    flukeMesh.position.set(flukePos[0], flukePos[1], flukePos[2]);
    flukeMesh.rotation.set(0, sx * Math.PI * 0.5, sx * 0.34);
    animGroup.add(flukeMesh);
    armGroupParts.push(flukeMesh);

    const ribMesh = makeMesh(`anchor_fluke_rib_${tag}`, flukeRibGeo, matIron);
    ribMesh.position.set(flukePos[0] - sx * 0.004 * S, flukePos[1], flukePos[2]);
    ribMesh.rotation.set(0, sx * Math.PI * 0.5, sx * 0.34);
    animGroup.add(ribMesh);
  }
  flukeGeo.dispose();
  flukeRibGeo.dispose();

  // 3. Bolted Hardwood Oak Cross-Stock (Perpendicular along ±Z)
  const stockParts = [];
  const stockHalfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockHalfW, L.stockH, L.stockLen, 0.014 * S, 2, 2.35, 0.92));
  for (const sx of [-1, 1]) {
    const beam = markNamedPart(makeMesh(`anchor_stock_beam_${sx > 0 ? 'l' : 'r'}`, stockHalfGeo, matWood));
    beam.position.set(sx * (L.shankTopW * 0.44 + L.stockHalfW * 0.32), L.stockY, 0);
    animGroup.add(beam);
    stockParts.push(beam);
  }
  stockHalfGeo.dispose();

  // Iron clamping bands + brass through-bolts along the cross-stock
  const stockTotalW = L.shankTopW * 0.88 + L.stockHalfW * 1.64;
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(stockTotalW + 0.022 * S, L.stockH + 0.022 * S, 0.036 * S, 0.008 * S, 2, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rRivet * 1.35, L.rRivet * 1.35, stockTotalW + 0.046 * S, 8);
  boltGeo.rotateZ(Math.PI * 0.5);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(stockTotalW * 0.94, L.stockH * 0.94, 0.032 * S, 0.008 * S, 2, 2.6));

  for (const [bi, zFrac] of [-0.42, -0.18, 0.18, 0.42].entries()) {
    const bz = zFrac * L.stockLen;
    const band = makeMesh(`anchor_stock_band_${bi + 1}`, bandGeo, matDarkIron);
    band.position.set(0, L.stockY, bz);
    animGroup.add(band);
    stockParts.push(band);

    const bolt = makeMesh(`anchor_stock_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(0, L.stockY, bz);
    animGroup.add(bolt);
  }
  for (const sz of [-1, 1]) {
    const cap = makeMesh(`anchor_stock_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matDarkIron);
    cap.position.set(0, L.stockY, sz * (L.stockLen * 0.5 + 0.004 * S));
    animGroup.add(cap);
  }
  bandGeo.dispose();
  boltGeo.dispose();
  capGeo.dispose();

  // 4. Shackle Eye Boss, Clevis Pin & Articulated Shackle Ring Pivot
  const lugPts = [
    [-0.058 * S, -0.055 * S],
    [0.058 * S, -0.055 * S],
    [0.048 * S, 0.055 * S],
    [0, 0.088 * S],
    [-0.048 * S, 0.055 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.078 * S, 0.011 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const lugMesh = markNamedPart(makeMesh('anchor_shackle_lug', lugGeo, matIron));
  lugMesh.position.set(0, L.shankTopY + 0.042 * S, 0);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.135 * S, 10);
  pinGeo.rotateX(Math.PI * 0.5);
  const pinMesh = markNamedPart(makeMesh('anchor_clevis_pin', pinGeo, matBrass));
  pinMesh.position.set(0, L.shackleY, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.shackleY, 0], {
    role: 'shackle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-55, 55], z: [-30, 30] }
  }));

  const bowPts = [
    [0, -0.01 * S, -0.052 * S],
    [0, 0.065 * S, -0.056 * S],
    [0, 0.115 * S, 0],
    [0, 0.065 * S, 0.056 * S],
    [0, -0.01 * S, 0.052 * S]
  ];
  const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, 0.020 * S, lodSeg(14, 10), lodSeg(10, 8), { profile: 'round' }));
  const bowMesh = makeMesh('anchor_shackle_bow', bowGeo, matDarkIron);
  shacklePivot.add(bowMesh);
  bowGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, lodSeg(12, 8), lodSeg(24, 16));
  const ringMesh = markNamedPart(makeMesh('anchor_mooring_ring', ringGeo, matIron));
  ringMesh.position.set(0, 0.115 * S + L.rRing * 0.86, 0);
  shacklePivot.add(ringMesh);
  ringGeo.dispose();

  const ringCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  const ringCollar = makeMesh('anchor_ring_collar', ringCollarGeo, matBrass);
  ringCollar.position.set(0, 0.115 * S + L.rRing * 1.72, 0);
  shacklePivot.add(ringCollar);
  ringCollarGeo.dispose();

  // 5. Front & Back Forged Brass Compass Medallions + Localized Night Rune Cabochons
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion * 1.12, 0],
    [L.rMedallion * 1.12, 0.012 * S],
    [L.rMedallion, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));
  medallionGeo.rotateX(Math.PI * 0.5);

  const matCompassDecal = makeCanvasDecal('mat_anchor_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2E261A',
      primaryColor: '#D4A24C',
      accentColor: '#FFF6E5'
    });
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

  const cabochonGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    const med = markNamedPart(makeMesh(`anchor_medallion_${faceTag}`, medallionGeo, matBrass));
    med.position.set(0, L.crownCenterY, sz * (L.crownD * 0.5 - 0.002 * S));
    if (sz < 0) med.rotation.y = Math.PI;
    animGroup.add(med);

    mountSurfaceDecal(`anchor_compass_decal_${faceTag}`, med, matCompassDecal, [L.rMedallion * 1.78, L.rMedallion * 1.78], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const gem = makeMesh(`anchor_tide_rune_${faceTag}`, cabochonGeo, matRune, false);
    gem.position.set(0, L.shankBaseY + L.shankH * 0.52, sz * (L.shankBaseW * 0.5 + 0.018 * S));
    animGroup.add(gem);
  }
  medallionGeo.dispose();
  cabochonGeo.dispose();

  // 6. Optional Structure A: Draped Forged Stud-Link Chain & Coiled Hemp Hawser Rope
  if (L.hasChainAndRope) {
    // Tight hemp rope whipping around upper shank throat
    const wrapGeo = wrapRibbonOnSurface(L.shankTopW * 0.62, L.stockY - 0.22 * S, L.stockY - 0.08 * S, {
      turns: 4.5, samples: 44, thickness: L.rRope * 0.9, width: L.rRope * 1.45, embed: 0.006 * S, profile: 'round'
    });
    const wrapMesh = markNamedPart(makeMesh('anchor_throat_rope_wrap', wrapGeo, matRope));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Grounded asymmetric hemp rope coil tucked on -X / +Z side of crown
    const coilPts = [];
    const coilCenterX = -L.crownW * 1.05;
    const coilCenterZ = L.crownD * 0.72;
    const coilSamples = 36;
    for (let i = 0; i <= coilSamples; i++) {
      const t = i / coilSamples;
      const ang = t * Math.PI * 5.2;
      const rad = (0.065 + t * 0.085) * S;
      const yLift = L.rRope + (t < 0.35 ? L.rRope * 0.85 : 0);
      coilPts.push([coilCenterX + Math.cos(ang) * rad, yLift, coilCenterZ + Math.sin(ang) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope, lodSeg(36, 24), lodSeg(8, 6), { profile: 'round' });
    const coilMesh = markNamedPart(makeMesh('anchor_floor_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Draped heavy iron chain links descending on +X / +Z side from shackle ring to ground
    const linkGeo = new THREE.TorusGeometry(0.044 * S, L.rLinkTube, 8, 14);
    linkGeo.scale(0.68, 1.18, 1.0);
    const studGeo = new THREE.CylinderGeometry(L.rLinkTube * 0.55, L.rLinkTube * 0.55, 0.056 * S, 6);
    studGeo.rotateZ(Math.PI * 0.5);

    const chainCount = 8;
    for (let i = 0; i < chainCount; i++) {
      const t = i / (chainCount - 1);
      const lx = (0.11 + t * 0.24 + Math.sin(t * Math.PI) * 0.05) * S;
      const ly = Math.max(0.036 * S, (L.shackleY + 0.06 * S) * (1 - t * 0.94));
      const lz = (0.04 + Math.sin(t * Math.PI * 0.85) * 0.14 + t * 0.08) * S;
      const link = makeMesh(`anchor_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matDarkIron : matIron);
      link.position.set(lx, ly, lz);
      if (i === chainCount - 1) {
        link.rotation.set(Math.PI * 0.5, 0.4, 0.2);
      } else {
        link.rotation.set(0.18 * (1 - t), i % 2 === 0 ? 0.25 : Math.PI * 0.5 + 0.25, -0.22);
      }
      animGroup.add(link);

      const stud = makeMesh(`anchor_chain_stud_${i + 1}`, studGeo, matDarkIron);
      stud.position.copy(link.position);
      stud.rotation.copy(link.rotation);
      animGroup.add(stud);
    }
    linkGeo.dispose();
    studGeo.dispose();
  }

  // 7. Optional Structure B: Sculpted Limestone Coastal Barnacle Clusters
  if (L.hasSeaBarnacles) {
    const barnacleGeo = makeFaceted(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.028 * S, 0.014 * S],
      [0.016 * S, 0.034 * S],
      [0.010 * S, 0.034 * S],
      [0.008 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 7));

    const barnacleSpots = [
      [-L.crownW * 0.46, L.crownCenterY - 0.02 * S, L.crownD * 0.36, 0.65, -0.45, 0.35, 1.10],
      [-L.crownW * 0.34, L.crownCenterY + 0.04 * S, L.crownD * 0.44, 0.85, -0.20, 0.18, 0.82],
      [L.crownW * 0.44, L.crownCenterY - 0.03 * S, -L.crownD * 0.36, -0.68, 0.42, -0.30, 1.05],
      [L.armSpan * 0.58, L.crownCenterY + 0.03 * S, 0.042 * S, 0.92, 0.15, -0.25, 0.90],
      [-L.armSpan * 0.72, L.armTipY - 0.08 * S, -0.038 * S, -0.88, -0.22, 0.30, 0.95],
      [-L.armSpan * 0.82, L.armTipY - 0.02 * S, 0.036 * S, 0.78, -0.35, 0.22, 0.75]
    ];
    for (const [bi, spot] of barnacleSpots.entries()) {
      const bMesh = makeMesh(`anchor_barnacle_${bi + 1}`, barnacleGeo, matBarnacle);
      bMesh.position.set(spot[0], spot[1], spot[2]);
      bMesh.rotation.set(
        spot[3] + (rand() - 0.5) * 0.12,
        spot[4] + (rand() - 0.5) * 0.12,
        spot[5] + (rand() - 0.5) * 0.12
      );
      bMesh.scale.setScalar(spot[6]);
      animGroup.add(bMesh);
    }
    barnacleGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Colliders
  addSocket('shackle_hook', shacklePivot, [0, 0.115 * S + L.rRing * 1.72, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.stockY + L.stockH * 0.5 + 0.01 * S, L.stockLen * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('base_socket', animGroup, [L.crownW * 1.15, 0, L.crownD * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([soleMesh, crownMesh, shankMesh, lugMesh], {
    name: 'col_anchor_shank',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armGroupParts, {
    name: 'col_anchor_arms',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stockParts, {
    name: 'col_anchor_stock',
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