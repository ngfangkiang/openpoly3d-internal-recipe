// Asset: dungeon_warp_pad | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped octagonal dungeon teleportation dais with counter-rotating rune rings, optional obelisk pylons, and levitating arcane crystal core.

export const meta = {
  id: 'dungeon_warp_pad',
  name: 'Dungeon Warp Pad',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'teleport_pad', 'rotary_rune_ring', 'customizable_colorway'],
  sceneTags: ['dungeon', 'warp', 'teleport', 'portal', 'rune', 'magic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center dais platform anchor for teleporting characters or standing relics',
    vfx_origin: 'Center arcane emitter origin for vertical warp beams and rune bursts',
    interior_socket: 'Elevated core focal point for floating artifacts or status orbs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'mossy_ruin', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    pylonCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasPortalCore: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    chargeState: {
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
      label: 'Obsidian Arcane Pad',
      values: { colorway: 'obsidian_arcane', accentColor: '', padRadius: 1.05, pylonCount: 4, hasPortalCore: true, chargeState: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Dormant Floor Sigil',
      values: { colorway: 'mossy_ruin', accentColor: '', padRadius: 0.80, pylonCount: 0, hasPortalCore: false, chargeState: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sanctum Nexus',
      values: { colorway: 'gilded_sanctum', accentColor: '', padRadius: 1.35, pylonCount: 6, hasPortalCore: true, chargeState: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Active Night Warp',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', padRadius: 1.10, pylonCount: 4, hasPortalCore: true, chargeState: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Twin-Pylon Waystone',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', padRadius: 0.95, pylonCount: 2, hasPortalCore: false, chargeState: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_portal_arch',
    'arcane_rune_pillar',
    'wall_mounted_torch',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeShockwaveRingGeo, makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'mossy_ruin', 'gilded_sanctum'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padRadius = clamp(options.padRadius, 0.80, 1.35, 1.05);
  const rawPylons = clampInt(options.pylonCount, 0, 6, 4);
  const pylonCount = rawPylons - (rawPylons % 2);
  const hasPortalCore = options.hasPortalCore !== undefined ? Boolean(options.hasPortalCore) : true;
  const chargeState = clamp(options.chargeState, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padRadius, pylonCount, hasPortalCore, chargeState, nightMode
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
    obsidian_arcane: { stone: '#4E5563', slate: '#353B47', iron: '#2D333D', brass: '#D4A24C', rune: '#00E5FF', halo: '#7AEFFF' },
    mossy_ruin:      { stone: '#6E776B', slate: '#4B564A', iron: '#3A413D', brass: '#B89552', rune: '#3FB950', halo: '#88F29A' },
    gilded_sanctum:  { stone: '#7C7A84', slate: '#55515E', iron: '#3D3747', brass: '#E6B84C', rune: '#FF3B6B', halo: '#FF8AA8' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = padRadius / 1.05;
  const rOuter = padRadius;
  const lowerH = 0.115 * S;
  const rDeck = rOuter * 0.80;
  const upperH = 0.095 * S;
  const deckBaseY = lowerH - 0.010 * S;
  const deckTopY = deckBaseY + upperH;
  const basinDepth = 0.026 * S;
  const basinFloorY = deckTopY - basinDepth;
  const rBasin = rDeck * 0.78;
  const rPlate = rBasin * 0.88;
  const plateThick = 0.018 * S;
  const rOuterRing = rDeck * 0.89;
  const rInnerRing = rBasin * 0.62;
  const ringOuterY = deckTopY + 0.014 * S;
  const ringInnerY = basinFloorY + plateThick + 0.014 * S;
  const rPylonOrbit = rOuter * 0.83;
  const pylonH = 0.68 * S;
  const coreBaseY = basinFloorY + 0.66 * S;

  const L = strictLayout({
    S, rOuter, lowerH, rDeck, upperH, deckBaseY, deckTopY,
    basinDepth, basinFloorY, rBasin, rPlate, plateThick,
    rOuterRing, rInnerRing, ringOuterY, ringInnerY,
    rPylonOrbit, pylonH, coreBaseY
  });

  const matStone = makeMat('mat_warp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_warp_slate', 'secondary_trim', {
    color: pal.slate,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_warp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_warp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.57,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matGem = makeMat('mat_warp_gem', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRuneGlow = makeMat('mat_warp_rune_glow', 'emissive_core', {
    color: runeHex,
    roughness: 0.18,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matRuneGlow, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.25] });

  const matHalo = makeMat('mat_warp_halo', 'glass_clear', {
    color: haloHex,
    roughness: 0.10,
    metalness: 0.05,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const rippleTex = makeVfxAlphaGradient('rune_ring', {
    size: 128,
    wrap: 'repeat',
    steps: 4,
    seed: 19,
    colorRamp: ['#142030', runeHex, haloHex, '#FFFFFF']
  });
  const matRipple = makeMat('mat_warp_ripple', 'emissive_core', {
    color: '#FFFFFF',
    map: rippleTex,
    alphaTest: 0.35,
    transparent: false,
    side: THREE.DoubleSide,
    roughness: 0.20,
    metalness: 0.05,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.20 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  registerMaterialEffect(matRipple, { scrollUV: [0.18, 0], pulseHz: 0.65, pulseAmpRange: [0.80, 1.20] });

  const matSigilDecal = makeCanvasDecal('mat_warp_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    ctx2d.fillStyle = pal.slate;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const px = cx + Math.cos(a) * rMax * 0.72;
      const py = cy + Math.sin(a) * rMax * 0.72;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.28, cy + Math.sin(a) * rMax * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.88, cy + Math.sin(a) * rMax * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.20, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.slate;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rCol = rHex(applied.accentColor, p.rune);
    const hCol = rHex(applied.accentColor, p.halo);
    if (matByName.mat_warp_stone) matByName.mat_warp_stone.color.set(p.stone);
    if (matByName.mat_warp_slate) matByName.mat_warp_slate.color.set(p.slate);
    if (matByName.mat_warp_iron) matByName.mat_warp_iron.color.set(p.iron);
    if (matByName.mat_warp_brass) matByName.mat_warp_brass.color.set(p.brass);
    if (matByName.mat_warp_gem) {
      matByName.mat_warp_gem.color.set(rCol);
      setDayEmissive(matByName.mat_warp_gem, rCol, 0.28);
      setNightEmissive(matByName.mat_warp_gem, rCol, 1.55);
    }
    if (matByName.mat_warp_rune_glow) {
      matByName.mat_warp_rune_glow.color.set(rCol);
      setDayEmissive(matByName.mat_warp_rune_glow, rCol, 0.22);
      setNightEmissive(matByName.mat_warp_rune_glow, rCol, 1.35);
    }
    if (matByName.mat_warp_halo) {
      matByName.mat_warp_halo.color.set(hCol);
      setDayEmissive(matByName.mat_warp_halo, hCol, 0.16);
      setNightEmissive(matByName.mat_warp_halo, hCol, 0.95);
    }
    if (matByName.mat_warp_ripple) {
      setDayEmissive(matByName.mat_warp_ripple, rCol, 0.24);
      setNightEmissive(matByName.mat_warp_ripple, rCol, 1.20);
    }
    if (matByName.mat_warp_sigil_decal) {
      setDayEmissive(matByName.mat_warp_sigil_decal, rCol, 0.20);
      setNightEmissive(matByName.mat_warp_sigil_decal, rCol, 1.15);
    }
  });

  // 1. Primary Mass: Stepped Octagonal Stone Dais + Cardinal Entry Steps
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
  }
  const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.lowerH, 0.018 * S, {
    axis: 'y',
    cornerRadius: 0.045 * S,
    cornerSegments: 2,
    bevelSegments: 2
  }));
  const lowerPlinth = markNamedPart(makeMesh('warp_plinth_lower', lowerGeo, matStone));
  lowerPlinth.position.set(0, L.lowerH * 0.5, 0);
  animGroup.add(lowerPlinth);
  lowerGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.lowerH * 0.64, 0.22 * S, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.90
  }));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const step = makeMesh(`warp_entry_step_${i + 1}`, stepGeo, matSlate);
    const rStep = L.rOuter * 0.92 + 0.06 * S;
    step.position.set(Math.sin(a) * rStep, L.lowerH * 0.32, Math.cos(a) * rStep);
    step.rotation.y = a;
    animGroup.add(step);
  }
  stepGeo.dispose();

  const deckProfile = [
    [0, 0],
    [L.rDeck * 1.03, 0],
    [L.rDeck, L.upperH * 0.65],
    [L.rDeck * 0.96, L.upperH],
    [L.rBasin + 0.024 * S, L.upperH],
    [L.rBasin, L.upperH - L.basinDepth],
    [0, L.upperH - L.basinDepth]
  ];
  const upperGeo = bakeConvexEdgeHighlight(makeLatheProfile(deckProfile, 24, null, 36));
  const upperDeck = markNamedPart(makeMesh('warp_plinth_upper', upperGeo, matStone));
  upperDeck.position.set(0, L.deckBaseY, 0);
  animGroup.add(upperDeck);
  upperGeo.dispose();

  const plateProfile = [
    [0, 0],
    [L.rPlate, 0],
    [L.rPlate * 0.97, L.plateThick],
    [0, L.plateThick]
  ];
  const plateGeo = makeLatheProfile(plateProfile, 24, null, 32);
  const centerPlate = markNamedPart(makeMesh('warp_center_plate', plateGeo, matSlate));
  centerPlate.position.set(0, L.basinFloorY - 0.004 * S, 0);
  animGroup.add(centerPlate);
  plateGeo.dispose();

  const decalDiam = L.rPlate * 2 * 0.88;
  mountSurfaceDecal('warp_center_sigil', centerPlate, matSigilDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Secondary Mass: Forged Iron Corner Clamps, Rivets & Rear Mana Junction
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.075 * S, 0.16 * S, 0.012 * S, {
    segments: 2, smoothness: 2.35, taper: 0.92
  }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const clampMesh = makeMesh(`warp_clamp_${i + 1}`, clampGeo, matIron);
    const rClamp = L.rOuter * 0.93;
    clampMesh.position.set(Math.sin(a) * rClamp, L.lowerH * 0.72, Math.cos(a) * rClamp);
    clampMesh.rotation.y = a;
    animGroup.add(clampMesh);

    const rivet = makeMesh(`warp_clamp_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(a) * (rClamp + 0.025 * S), L.lowerH * 0.72 + 0.036 * S, Math.cos(a) * (rClamp + 0.025 * S));
    animGroup.add(rivet);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.092 * S, 0.11 * S, 0.014 * S, {
    segments: 2, smoothness: 2.4
  }));
  const rearJunction = markNamedPart(makeMesh('warp_rear_junction', rearBoxGeo, matIron));
  rearJunction.position.set(0, L.lowerH * 0.56, -(L.rOuter * 0.91));
  animGroup.add(rearJunction);
  rearBoxGeo.dispose();

  const rearNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const rearNode = makeMesh('warp_rear_mana_node', rearNodeGeo, matGem, false);
  rearNode.position.set(0, L.lowerH * 0.56, -(L.rOuter * 0.91 + 0.056 * S));
  animGroup.add(rearNode);
  rearNodeGeo.dispose();

  // Asymmetric Diorama Waystone Marker on Front-Right Edge
  const markerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.058 * S, 0.014 * S, {
    segments: 2, smoothness: 2.3, taper: 0.78
  }));
  const marker = markNamedPart(makeMesh('warp_waystone_marker', markerGeo, matSlate));
  marker.position.set(L.rOuter * 0.66, L.lowerH + 0.082 * S, L.rOuter * 0.66);
  marker.rotation.set(0.05 + (rand() - 0.5) * 0.04, Math.PI * 0.24, -0.06 + (rand() - 0.5) * 0.04);
  animGroup.add(marker);
  markerGeo.dispose();

  const markerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.122 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.6));
  const markerBand = makeMesh('warp_waystone_band', markerBandGeo, matBrass);
  markerBand.position.set(L.rOuter * 0.66, L.lowerH + 0.072 * S, L.rOuter * 0.66);
  markerBand.rotation.copy(marker.rotation);
  animGroup.add(markerBand);
  markerBandGeo.dispose();

  // 3. Outer Rotary Rune Ring (ring_outer_pivot)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringOuterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));
  const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', {
    rot: [0, chargeState * Math.PI * 0.5, 0]
  });

  const outerRingPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    outerRingPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
  }
  const outerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerRingPts, 0.026 * S, 32, 8, {
    closed: true, profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
  }));
  const outerRingMesh = markNamedPart(makeMesh('warp_outer_ring', outerRingGeo, matBrass));
  ringOuterOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.072 * S, 0.010 * S, 1, 2.5));
  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const gx = Math.cos(a) * L.rOuterRing;
    const gz = Math.sin(a) * L.rOuterRing;
    const cradle = makeMesh(`warp_outer_cradle_${i + 1}`, cradleGeo, matIron);
    cradle.position.set(gx, 0.008 * S, gz);
    cradle.rotation.y = -a;
    ringOuterOffset.add(cradle);

    const gem = makeMesh(`warp_outer_gem_${i + 1}`, claspGemGeo, matGem, false);
    gem.position.set(gx, 0.032 * S, gz);
    gem.rotation.y = -a;
    ringOuterOffset.add(gem);
  }
  cradleGeo.dispose();
  claspGemGeo.dispose();

  // 4. Inner Counter-Rotating Rune Ring (ring_inner_pivot)
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringInnerY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -16, spinAxis: 'y' }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', {
    rot: [0, -chargeState * Math.PI * 0.75, 0]
  });

  const innerRingPts = [];
  const innerManaPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    innerRingPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
    innerManaPts.push([Math.cos(a) * (L.rInnerRing - 0.020 * S), 0.010 * S, Math.sin(a) * (L.rInnerRing - 0.020 * S)]);
  }
  const innerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(innerRingPts, 0.020 * S, 28, 8, {
    closed: true, profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0]
  }));
  const innerRingMesh = markNamedPart(makeMesh('warp_inner_ring', innerRingGeo, matBrass));
  ringInnerOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  const innerManaGeo = makeTaperedTube(innerManaPts, 0.009 * S, 28, 6, {
    closed: true, profile: 'round'
  });
  const innerManaMesh = makeMesh('warp_inner_mana_ring', innerManaGeo, matRuneGlow, false);
  ringInnerOffset.add(innerManaMesh);
  innerManaGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0], [0.028 * S, 0], [0, 0.095 * S]],
    0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const vane = makeMesh(`warp_inner_vane_${i + 1}`, vaneGeo, matBrass);
    vane.position.set(Math.sin(a) * (L.rInnerRing - 0.012 * S), 0.012 * S, Math.cos(a) * (L.rInnerRing - 0.012 * S));
    vane.rotation.y = a + Math.PI;
    ringInnerOffset.add(vane);
  }
  vaneGeo.dispose();

  // 5. Structure Knob 1: Perimeter Arcane Obelisk Pylons (pylonCount: 0, 2, 4, 6)
  const pylonRoots = [];
  if (pylonCount > 0) {
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.20 * S, 0.018 * S, {
      segments: 2, smoothness: 2.35, taper: 0.84
    }));
    const obeliskProfile = [
      [0, 0],
      [0.082 * S, 0],
      [0.070 * S, L.pylonH * 0.72],
      [0.048 * S, L.pylonH * 0.88],
      [0, L.pylonH]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(obeliskProfile, 4)));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.048 * S, 0.148 * S, 0.010 * S, 1, 2.6));
    const apexCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    apexCrystalGeo.scale(0.75, 1.55, 0.75);

    const pylonAngles = [];
    if (pylonCount === 2) {
      pylonAngles.push(Math.PI * 0.5, -Math.PI * 0.5);
    } else if (pylonCount === 4) {
      for (let i = 0; i < 4; i++) pylonAngles.push((i / 4) * Math.PI * 2 + Math.PI / 4);
    } else {
      for (let i = 0; i < 6; i++) pylonAngles.push((i / 6) * Math.PI * 2 + Math.PI / 6);
    }

    for (const [idx, ang] of pylonAngles.entries()) {
      const px = Math.sin(ang) * L.rPylonOrbit;
      const pz = Math.cos(ang) * L.rPylonOrbit;

      const pBase = markNamedPart(makeMesh(`warp_pylon_base_${idx + 1}`, pylonBaseGeo, matSlate));
      pBase.position.set(px, L.lowerH + 0.055 * S, pz);
      pBase.rotation.y = ang;
      animGroup.add(pBase);

      const pShaft = makeMesh(`warp_pylon_shaft_${idx + 1}`, shaftGeo, matStone);
      pShaft.position.set(px, L.lowerH + 0.105 * S, pz);
      pShaft.rotation.y = ang + Math.PI * 0.25;
      animGroup.add(pShaft);

      const pCollar = makeMesh(`warp_pylon_collar_${idx + 1}`, collarGeo, matIron);
      pCollar.position.set(px, L.lowerH + 0.105 * S + L.pylonH * 0.44, pz);
      pCollar.rotation.y = ang;
      animGroup.add(pCollar);

      const pCrystal = makeMesh(`warp_pylon_crystal_${idx + 1}`, apexCrystalGeo, matGem, false);
      pCrystal.position.set(px, L.lowerH + 0.105 * S + L.pylonH + 0.036 * S, pz);
      pCrystal.rotation.y = ang;
      animGroup.add(pCrystal);

      const innerX = Math.sin(ang) * (L.rDeck * 0.94);
      const innerZ = Math.cos(ang) * (L.rDeck * 0.94);
      makeStrutBetween(
        `warp_pylon_conduit_${idx + 1}`,
        [px, L.lowerH + 0.08 * S, pz],
        [innerX, L.deckTopY - 0.025 * S, innerZ],
        0.018 * S,
        matBrass,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );

      pylonRoots.push([pBase, pShaft, pCrystal]);
    }
    pylonBaseGeo.dispose();
    shaftGeo.dispose();
    collarGeo.dispose();
    apexCrystalGeo.dispose();
  }

  // 6. Structure Knob 2: Levitating Arcane Warp Core (core_pivot)
  let coreOffset = null;
  if (hasPortalCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreBaseY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.85 }
    }));
    coreOffset = makeOffsetGroup(corePivot, 'core_charge_offset', {
      rot: [0, chargeState * Math.PI * 0.4, 0],
      pos: [0, chargeState * 0.08 * S, 0]
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 0)));
    coreGeo.scale(0.76, 1.65, 0.76);
    const coreShell = makeVolumetricShellPair('warp_core_crystal', coreGeo, matGem, matHalo, {
      coreScale: 0.76,
      gltfSafeOpaqueCore: true
    });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    coreOffset.add(coreShell.group);
    coreGeo.dispose();

    const gyroPts = [];
    const rGyro = 0.25 * S;
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      gyroPts.push([Math.cos(a) * rGyro, 0, Math.sin(a) * rGyro]);
    }
    const gyroGeo = bakeConvexEdgeHighlight(makeTaperedTube(gyroPts, 0.013 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 0.7, normalHint: [0, 1, 0]
    }));
    const gyroRing = markNamedPart(makeMesh('warp_core_gyro_ring', gyroGeo, matBrass));
    gyroRing.rotation.set(0.46, 0, 0.28);
    gyroRing.userData.allowFloat = true;
    coreOffset.add(gyroRing);
    gyroGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    shardGeo.scale(0.65, 1.5, 0.65);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const shard = makeMesh(`warp_orbit_shard_${i + 1}`, shardGeo, matGem, false);
      shard.position.set(Math.cos(a) * 0.30 * S, (i - 1) * 0.05 * S, Math.sin(a) * 0.30 * S);
      shard.rotation.set(0.25 * i, a, 0.18 * i);
      shard.userData.allowFloat = true;
      coreOffset.add(shard);
    }
    shardGeo.dispose();

    const rippleGeo = makeShockwaveRingGeo(L.rInnerRing * 0.36, L.rInnerRing * 0.88, 0.032 * S, {
      radialSeg: 24, ringSeg: 3, waveCount: 6, waveAmp: 0.008 * S
    });
    const rippleMesh = makeMesh('warp_portal_ripple', rippleGeo, matRipple, false);
    rippleMesh.position.set(0, L.basinFloorY + 0.068 * S, 0);
    rippleMesh.userData.allowFloat = true;
    animGroup.add(rippleMesh);
    rippleGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders (1..5 total)
  addSocket('top_stack', animGroup, [0, L.basinFloorY + L.plateThick + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_origin', animGroup, [0, L.basinFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  if (coreOffset) {
    addSocket('interior_socket', coreOffset, [0, 0, 0], [0, 0, 0], {
      accepts: ['pickup', 'vfx_status']
    });
  } else {
    addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.36 * S, 0], [0, 0, 0], {
      accepts: ['pickup', 'vfx_status']
    });
  }

  addAutoCollider([lowerPlinth, upperDeck], {
    name: 'col_warp_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (pylonRoots.length > 0 && pylonRoots.length <= 4) {
    for (const [idx, parts] of pylonRoots.entries()) {
      addAutoCollider(parts, {
        name: `col_warp_pylon_${idx + 1}`,
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
      });
    }
  } else if (pylonRoots.length === 6) {
    addAutoCollider([...pylonRoots[0], ...pylonRoots[1], ...pylonRoots[2]], {
      name: 'col_warp_pylons_l',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
    addAutoCollider([...pylonRoots[3], ...pylonRoots[4], ...pylonRoots[5]], {
      name: 'col_warp_pylons_r',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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