// Asset: nautical_iron_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted Admiralty iron anchor with timber cross-stock, brass bands, swinging shackle ring, optional deck hawser/chain & stock-hung harbor lantern.

export const meta = {
  id: 'nautical_iron_anchor',
  name: 'Nautical Iron Anchor',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['anchor', 'nautical', 'harbor', 'fishing', 'maritime', 'iron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    mooring_ring: 'Top swinging shackle ring for attaching chains, ropes, or hoist hooks',
    stock_hang: 'Front cross-stock hook for hanging lanterns, buoys, or small tackle',
    base_scatter: 'Deck-level spot beside crown for coiled rope or small harbor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_iron',
      options: ['harbor_iron', 'gilded_admiral', 'weathered_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasRopeAndChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHarborLantern: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Iron Anchor',
      values: { colorway: 'harbor_iron', accentColor: '', armSpan: 1.05, hasRopeAndChain: true, hasHarborLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Anchor',
      values: { colorway: 'weathered_bronze', accentColor: '', armSpan: 0.80, hasRopeAndChain: false, hasHarborLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Admiral Anchor',
      values: { colorway: 'gilded_admiral', accentColor: '', armSpan: 1.35, hasRopeAndChain: true, hasHarborLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Beacon Anchor',
      values: { colorway: 'harbor_iron', accentColor: '#00E5FF', armSpan: 1.10, hasRopeAndChain: true, hasHarborLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Rope-Bound Anchor',
      values: { colorway: 'weathered_bronze', accentColor: '#FF9E2C', armSpan: 1.25, hasRopeAndChain: true, hasHarborLantern: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_pier_lantern_post',
    'coiled_hemp_dock_rope',
    'brass_ship_bell_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_iron', 'gilded_admiral', 'weathered_bronze'], 'harbor_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpan = clamp(options.armSpan, 0.80, 1.35, 1.05);
  const hasRopeAndChain = options.hasRopeAndChain !== undefined ? Boolean(options.hasRopeAndChain) : true;
  const hasHarborLantern = options.hasHarborLantern !== undefined ? Boolean(options.hasHarborLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, armSpan, hasRopeAndChain, hasHarborLantern, nightMode, scale: scaleVal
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
    harbor_iron:      { iron: '#3A414A', ironDark: '#2A3038', wood: '#8F5E34', brass: '#D4A24C', rope: '#C8A878', glow: '#FF9E2C' },
    gilded_admiral:   { iron: '#2F3846', ironDark: '#232A35', wood: '#6B4223', brass: '#E6B84C', rope: '#D8C294', glow: '#FFD166' },
    weathered_bronze: { iron: '#4B453C', ironDark: '#36312A', wood: '#7C5D43', brass: '#B68959', rope: '#B89D74', glow: '#4DD0E1' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const shoeH = 0.055 * S;
  const crownW = 0.25 * S;
  const crownH = 0.165 * S;
  const crownD = 0.195 * S;
  const crownMidY = shoeH + crownH * 0.48;
  const crownTopY = shoeH + crownH - 0.012 * S;
  const shankH = 0.96 * S;
  const shankW = 0.145 * S;
  const shankD = 0.145 * S;
  const shankTopY = crownTopY + shankH - 0.025 * S;
  const halfSpan = armSpan * 0.5 * S;
  const flukeY = crownMidY + 0.34 * S;
  const stockY = shankTopY - 0.14 * S;
  const stockLen = 0.88 * S;
  const stockHalfL = stockLen * 0.5;
  const stockW = 0.135 * S;
  const stockH = 0.145 * S;
  const shackleY = shankTopY + 0.075 * S;
  const rRing = 0.125 * S;
  const rRingTube = 0.024 * S;
  const rRope = 0.024 * S;
  const rLink = 0.044 * S;
  const rLinkTube = 0.013 * S;
  const rRivet = 0.012 * S;
  const rLantern = 0.068 * S;

  const L = strictLayout({
    S, shoeH, crownW, crownH, crownD, crownMidY, crownTopY,
    shankH, shankW, shankD, shankTopY, halfSpan, flukeY,
    stockY, stockLen, stockHalfL, stockW, stockH, shackleY,
    rRing, rRingTube, rRope, rLink, rLinkTube, rRivet, rLantern
  });

  const matIron = makeMat('mat_anchor_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIronDark = makeMat('mat_anchor_iron_dark', 'secondary_trim', {
    color: pal.ironDark,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_anchor_stock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_anchor_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A8DCF0',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_iron_dark) matByName.mat_anchor_iron_dark.color.set(p.ironDark);
    if (matByName.mat_anchor_stock_wood) matByName.mat_anchor_stock_wood.color.set(p.wood);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_anchor_rope) matByName.mat_anchor_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Primary Crown Shoe & Sculpted Forged Crown Hub
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 1.18, L.shoeH, L.crownD * 1.16, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.92, taperAnchor: 'bottom'
  }));
  const shoeMesh = markNamedPart(makeMesh('anchor_crown_shoe', shoeGeo, matIronDark));
  shoeMesh.position.set(0, L.shoeH * 0.5, 0);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.028 * S, {
    segments: 2, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom'
  }));
  const crownMesh = markNamedPart(makeMesh('anchor_crown_hub', crownGeo, matIron));
  crownMesh.position.set(0, L.crownMidY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Front & Back Crown Maritime Brass Medallions
  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.008 * S], [0.054 * S, 0.018 * S], [0, 0.018 * S]
  ], 16));
  const badgeFront = markNamedPart(makeMesh('anchor_crown_badge_f', badgeGeo, matBrass));
  badgeFront.rotation.x = Math.PI * 0.5;
  badgeFront.position.set(0, L.crownMidY + 0.006 * S, L.crownD * 0.5 - 0.004 * S);
  animGroup.add(badgeFront);

  const badgeBack = makeMesh('anchor_crown_badge_b', badgeGeo, matBrass);
  badgeBack.rotation.x = -Math.PI * 0.5;
  badgeBack.position.set(0, L.crownMidY + 0.006 * S, -L.crownD * 0.5 + 0.004 * S);
  animGroup.add(badgeBack);
  badgeGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_anchor_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#25313E',
      primaryColor: '#E6B84C',
      accentColor: '#FFF6E5'
    });
  }, { size: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('anchor_crown_compass_decal', badgeFront, matCompassDecal, [0.092 * S, 0.092 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Tapered Central Shank + Lower & Upper Forged Collars + Head Cap
  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW, L.shankH, L.shankD, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.72, taperAnchor: 'bottom'
  }));
  const shankMesh = markNamedPart(makeMesh('anchor_shank_shaft', shankGeo, matIron));
  shankMesh.position.set(0, L.crownTopY + L.shankH * 0.5 - 0.025 * S, 0);
  animGroup.add(shankMesh);
  shankGeo.dispose();

  const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW * 1.24, 0.068 * S, L.shankD * 1.24, 0.016 * S, {
    segments: 2, smoothness: 2.35
  }));
  const collarBot = markNamedPart(makeMesh('anchor_shank_collar_bot', collarBotGeo, matBrass));
  collarBot.position.set(0, L.crownTopY + 0.022 * S, 0);
  animGroup.add(collarBot);
  collarBotGeo.dispose();

  const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW * 1.18, L.stockH * 1.18, L.shankD * 1.22, 0.018 * S, {
    segments: 2, smoothness: 2.35
  }));
  const collarTop = markNamedPart(makeMesh('anchor_shank_collar_top', collarTopGeo, matIronDark));
  collarTop.position.set(0, L.stockY, 0);
  animGroup.add(collarTop);
  collarTopGeo.dispose();

  const headCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW * 0.96, 0.088 * S, L.shankD * 0.96, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.84, taperAnchor: 'bottom'
  }));
  const headCap = markNamedPart(makeMesh('anchor_shank_head', headCapGeo, matIron));
  headCap.position.set(0, L.shankTopY + 0.018 * S, 0);
  animGroup.add(headCap);
  headCapGeo.dispose();

  // 3. Twin Sweeping Forged Arms + Beveled Spade Flukes & Spine Ribs
  const flukePts = [
    [-0.032 * S, -0.025 * S],
    [-0.125 * S, 0.025 * S],
    [-0.092 * S, 0.145 * S],
    [0, 0.245 * S],
    [0.092 * S, 0.145 * S],
    [0.125 * S, 0.025 * S],
    [0.032 * S, -0.025 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.036 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.195 * S, 0.056 * S, 0.008 * S, {
    segments: 1, smoothness: 2.5, taper: 0.55, taperAnchor: 'bottom'
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const p0 = [sx * 0.055 * S, L.crownMidY, 0];
    const p1 = [sx * L.halfSpan * 0.36, L.crownMidY - 0.018 * S, 0];
    const p2 = [sx * L.halfSpan * 0.72, L.crownMidY + 0.095 * S, 0];
    const p3 = [sx * L.halfSpan * 0.94, L.flukeY - 0.065 * S, 0];
    const p4 = [sx * L.halfSpan, L.flukeY, 0];

    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [p0, p1, p2, p3, p4],
      [0.068 * S, 0.062 * S, 0.052 * S, 0.042 * S, 0.036 * S],
      18, 10,
      { profile: 'rect', aspect: 1.15, squareness: 0.65, normalHint: [0, 0, 1] }
    ));
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const dx = p4[0] - p3[0];
    const dy = p4[1] - p3[1];
    const dLen = Math.hypot(dx, dy) || 1;
    const tx = dx / dLen;
    const ty = dy / dLen;
    const rotZ = Math.atan2(ty, tx) - Math.PI * 0.5;
    const embedDist = 0.032 * S;
    const fx = p4[0] - tx * embedDist;
    const fy = p4[1] - ty * embedDist;

    const flukeMesh = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matIronDark));
    flukeMesh.position.set(fx, fy, 0);
    flukeMesh.rotation.z = rotZ;
    animGroup.add(flukeMesh);

    const ribMesh = makeMesh(`anchor_fluke_rib_${tag}`, ribGeo, matBrass);
    ribMesh.position.set(fx + tx * 0.092 * S, fy + ty * 0.092 * S, 0);
    ribMesh.rotation.z = rotZ;
    animGroup.add(ribMesh);

    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`anchor_fluke_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rMesh.position.set(fx + tx * 0.055 * S, fy + ty * 0.055 * S, sz * 0.026 * S);
      animGroup.add(rMesh);
    }
  }
  flukeGeo.dispose();
  ribGeo.dispose();

  // 4. Admiralty Tapered Timber Cross-Stock (along Z) + 4 Brass Hoops + End Caps
  const stockPath = [
    [0, L.stockY, -L.stockHalfL],
    [0, L.stockY, -L.stockHalfL * 0.45],
    [0, L.stockY, 0],
    [0, L.stockY, L.stockHalfL * 0.45],
    [0, L.stockY, L.stockHalfL]
  ];
  const stockStations = [
    { t: 0.0, profile: 'rect', scaleX: L.stockW * 0.38, scaleY: L.stockH * 0.40 },
    { t: 0.25, profile: 'rect', scaleX: L.stockW * 0.46, scaleY: L.stockH * 0.48 },
    { t: 0.5, profile: 'rect', scaleX: L.stockW * 0.52, scaleY: L.stockH * 0.52 },
    { t: 0.75, profile: 'rect', scaleX: L.stockW * 0.46, scaleY: L.stockH * 0.48 },
    { t: 1.0, profile: 'rect', scaleX: L.stockW * 0.38, scaleY: L.stockH * 0.40 }
  ];
  const stockGeo = makeLoftSurface(stockPath, stockStations, {
    tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
  });
  const stockMesh = markNamedPart(makeMesh('anchor_stock_beam', stockGeo, matWood));
  animGroup.add(stockMesh);
  stockGeo.dispose();

  const bandSpecs = [
    { id: '1', z: -L.stockHalfL * 0.80, s: 0.84 },
    { id: '2', z: -L.stockHalfL * 0.34, s: 0.96 },
    { id: '3', z: L.stockHalfL * 0.34, s: 0.96 },
    { id: '4', z: L.stockHalfL * 0.80, s: 0.84 }
  ];
  for (const b of bandSpecs) {
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.stockW * b.s + 0.022 * S, L.stockH * b.s + 0.022 * S, 0.044 * S, 0.008 * S,
      { segments: 1, smoothness: 2.5 }
    ));
    const bMesh = makeMesh(`anchor_stock_band_${b.id}`, bGeo, matBrass);
    bMesh.position.set(0, L.stockY, b.z);
    animGroup.add(bMesh);
    bGeo.dispose();

    for (const sx of [-1, 1]) {
      const rv = makeMesh(`anchor_stock_rivet_${b.id}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIronDark);
      rv.position.set(sx * (L.stockW * b.s * 0.5 + 0.012 * S), L.stockY, b.z);
      animGroup.add(rv);
    }
  }

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 0.84, L.stockH * 0.86, 0.036 * S, 0.009 * S, {
    segments: 1, smoothness: 2.4
  }));
  for (const sz of [-1, 1]) {
    const cap = makeMesh(`anchor_stock_cap_${sz > 0 ? 'f' : 'b'}`, endCapGeo, matIronDark);
    cap.position.set(0, L.stockY, sz * (L.stockHalfL + 0.006 * S));
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // 5. Shackle Clevis & Articulated Swinging Mooring Ring (Zeroed Rest Pose)
  const shackleUGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [-0.048 * S, -0.028 * S, 0],
    [-0.056 * S, 0.028 * S, 0],
    [0, 0.068 * S, 0],
    [0.056 * S, 0.028 * S, 0],
    [0.048 * S, -0.028 * S, 0]
  ], 0.018 * S, 14, 8));
  const shackleU = markNamedPart(makeMesh('anchor_shackle_clevis', shackleUGeo, matIronDark));
  shackleU.position.set(0, L.shackleY, 0);
  animGroup.add(shackleU);
  shackleUGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.145 * S, 10);
  const pinMesh = makeMesh('anchor_shackle_pin', pinGeo, matBrass);
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, L.shackleY - 0.008 * S, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.shackleY + 0.052 * S, 0], {
    role: 'mooring_shackle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-30, 30], z: [-45, 45] }
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_rest_offset', { rot: [0, 0, 0.12] });

  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 22);
  const ringMesh = markNamedPart(makeMesh('anchor_mooring_ring', ringGeo, matIron));
  ringMesh.position.set(0, L.rRing * 0.86, 0);
  shackleOffset.add(ringMesh);
  ringGeo.dispose();

  // 6. Optional Harbor Lantern Hung from Front (+Z) Stock End
  if (hasHarborLantern) {
    const hookZ = L.stockHalfL - 0.045 * S;
    const hookTopY = L.stockY - L.stockH * 0.42;
    const hookGeo = makeTaperedTube([
      [0, hookTopY + 0.018 * S, hookZ],
      [0, hookTopY - 0.025 * S, hookZ],
      [0, hookTopY - 0.048 * S, hookZ + 0.016 * S],
      [0, hookTopY - 0.032 * S, hookZ + 0.026 * S]
    ], 0.009 * S, 10, 8);
    const hookMesh = makeMesh('lantern_stock_hook', hookGeo, matBrass);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanTopY = hookTopY - 0.048 * S;
    const lanMidY = lanTopY - 0.135 * S;
    const lanBotY = lanMidY - 0.095 * S;

    const bailGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14);
    const bailMesh = makeMesh('lantern_bail_ring', bailGeo, matBrass);
    bailMesh.position.set(0, lanTopY - 0.014 * S, hookZ);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.24, 0], [L.rLantern * 1.05, 0.026 * S],
      [L.rLantern * 0.56, 0.056 * S], [L.rLantern * 0.32, 0.078 * S], [0, 0.084 * S]
    ], 14));
    const capMesh = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    capMesh.position.set(0, lanMidY + 0.068 * S, hookZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const baseLanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 0.92, 0], [L.rLantern * 1.12, 0.022 * S],
      [L.rLantern * 1.04, 0.048 * S], [0, 0.048 * S]
    ], 14));
    const baseLanMesh = makeMesh('lantern_brass_base', baseLanGeo, matBrass);
    baseLanMesh.position.set(0, lanBotY, hookZ);
    animGroup.add(baseLanMesh);
    baseLanGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.78, 0.125 * S, 14);
    const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    glassMesh.position.set(0, lanMidY + 0.010 * S, hookZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0.014 * S], [0.026 * S, 0.036 * S],
      [0.016 * S, 0.064 * S], [0, 0.082 * S]
    ], 10);
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    coreMesh.position.set(0, lanBotY + 0.044 * S, hookZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rLantern * 0.94;
      const cz = hookZ + Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, lanBotY + 0.038 * S, cz],
        [cx, lanMidY + 0.074 * S, cz],
        0.0055 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 7. Optional Braided Hemp Hawser, Deck Rope Coil & Forged Chain Links
  if (hasRopeAndChain) {
    const knotGeo = new THREE.TorusGeometry(0.044 * S, L.rRope * 1.15, 8, 14);
    const knotMesh = markNamedPart(makeMesh('anchor_hawser_knot', knotGeo, matRope));
    knotMesh.position.set(0.095 * S, L.shackleY + L.rRing * 0.72, 0.012 * S);
    knotMesh.rotation.set(0.35, 0.45, 0.25);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const coilCenterX = 0.32 * S;
    const coilCenterZ = 0.22 * S;
    const drapeGeo = makeTaperedTube([
      [0.105 * S, L.shackleY + L.rRing * 0.65, 0.018 * S],
      [0.165 * S, L.stockY - 0.06 * S, 0.075 * S],
      [0.095 * S, L.crownTopY + L.shankH * 0.42, 0.115 * S],
      [0.185 * S, L.crownTopY + 0.12 * S, 0.165 * S],
      [coilCenterX - 0.06 * S, L.rRope * 2.2, coilCenterZ - 0.05 * S],
      [coilCenterX + 0.04 * S, L.rRope * 1.1, coilCenterZ + 0.02 * S]
    ], L.rRope, 22, 8);
    const drapeMesh = markNamedPart(makeMesh('anchor_hawser_drape', drapeGeo, matRope));
    animGroup.add(drapeMesh);
    drapeGeo.dispose();

    for (let turn = 0; turn < 3; turn++) {
      const rTurn = (0.075 + turn * 0.042) * S;
      const tGeo = new THREE.TorusGeometry(rTurn, L.rRope * 0.96, 8, 20);
      const tMesh = makeMesh(`anchor_rope_coil_${turn + 1}`, tGeo, matRope);
      tMesh.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.04;
      tMesh.position.set(coilCenterX, L.rRope * (1.0 + (turn === 0 ? 0.65 : 0.0)), coilCenterZ);
      animGroup.add(tMesh);
      tGeo.dispose();
    }

    const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 8, 14);
    for (let li = 0; li < 5; li++) {
      const lx = (-0.23 - li * 0.064) * S;
      const lz = (0.17 + Math.sin(li * 0.85) * 0.048) * S;
      const lMesh = makeMesh(`anchor_chain_link_${li + 1}`, linkGeo, matIronDark);
      lMesh.position.set(lx, li % 2 === 0 ? L.rLinkTube * 1.15 : L.rLink * 0.72, lz);
      lMesh.rotation.set(
        li % 2 === 0 ? Math.PI * 0.5 : 0.25,
        0.35 + li * 0.18,
        li % 2 === 0 ? 0 : 0.15
      );
      animGroup.add(lMesh);
    }
    linkGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('mooring_ring', shackleOffset, [0, L.rRing * 1.85, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('stock_hang', animGroup, [0, L.stockY - L.stockH * 0.52, L.stockHalfL - 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('base_scatter', animGroup, [0.32 * S, 0.02 * S, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([shoeMesh, crownMesh, shankMesh, collarTop], {
    name: 'col_anchor_core',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stockMesh, {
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