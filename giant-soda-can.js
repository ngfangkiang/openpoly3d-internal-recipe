// Asset: giant_soda_can | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized oversized aluminum soda can with hinged pull-tab, bendy straw, condensation, and neon accents

export const meta = {
  id: 'giant_soda_can',
  name: 'Giant Soda Can',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'obstacle_prop', 'customizable_colorway'],
  sceneTags: ['soda', 'can', 'giant', 'beverage', 'minigame', 'casual', 'pop_art', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Drink opening recess on top lid deck for fizz, steam, or bubble VFX',
    top_stack: 'Center of top lid rim for stacking mini props, pickups, or toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cola',
      options: ['classic_cola', 'citrus_lime', 'berry_blast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.5,
      max: 2.6,
      step: 0.1
    },
    hasStraw: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Fizz Can',
      values: { colorway: 'classic_cola', accentColor: '', canHeight: 2.0, hasStraw: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stubby Mini Can',
      values: { colorway: 'citrus_lime', accentColor: '', canHeight: 1.5, hasStraw: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Tall Boy',
      values: { colorway: 'berry_blast', accentColor: '', canHeight: 2.6, hasStraw: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Fizz',
      values: { colorway: 'berry_blast', accentColor: '#00E5FF', canHeight: 2.1, hasStraw: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unopened Citrus',
      values: { colorway: 'citrus_lime', accentColor: '#FF9E2C', canHeight: 2.4, hasStraw: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'giant_burger_bounce_pad',
    'oversized_ice_cube_block',
    'arcade_vending_machine',
    'giant_donut_bumper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cola', 'citrus_lime', 'berry_blast'], 'classic_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 1.5, 2.6, 2.0);
  const hasStraw = options.hasStraw !== undefined ? Boolean(options.hasStraw) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canHeight, hasStraw, openAmount, nightMode, scale: scaleVal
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
    classic_cola: { body: '#D92E3A', trim: '#FFF4E0', straw: '#FFF6E5', stripe: '#D92E3A', tab: '#D4A24C', glow: '#FF9E2C' },
    citrus_lime:  { body: '#3EA84C', trim: '#F4F8D3', straw: '#FFF6E5', stripe: '#3EA84C', tab: '#E6C23A', glow: '#B6FF3B' },
    berry_blast:  { body: '#3B5EDB', trim: '#EBF2FF', straw: '#FFF6E5', stripe: '#FF3B6B', tab: '#E04F80', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cola;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const canH = canHeight * S;
  const rCan = 0.54 * S;
  const rNeck = rCan * 0.84;
  const rBot = rCan * 0.86;
  const deckY = canH - 0.036 * S;
  const botShoulderY = 0.16 * S;
  const topShoulderY = canH - 0.19 * S;
  const tabHingeZ = -rNeck * 0.44;
  const tabLen = rNeck * 0.62;
  const tabW = rNeck * 0.34;
  const drinkZ = rNeck * 0.46;
  const rDrink = rNeck * 0.22;
  const rStraw = 0.052 * S;
  const L = strictLayout({
    S, canH, rCan, rNeck, rBot, deckY, botShoulderY, topShoulderY,
    tabHingeZ, tabLen, tabW, drinkZ, rDrink, rStraw
  });

  const matCanBody = makeMat('mat_soda_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.22,
    hdrMetalness: 0.48,
    clearcoat: 0.32,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_soda_aluminum', 'metal_hardware', {
    color: '#C8D2DC',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_soda_chrome', 'metal_hardware', {
    color: '#DDE6EE',
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matTrim = makeMat('mat_soda_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.12
  });
  const matTab = makeMat('mat_soda_tab', 'metal_hardware', {
    color: pal.tab,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_soda_aperture', 'stone_mineral', {
    color: '#1E232B',
    roughness: 0.88,
    metalness: 0.04
  });
  const matStraw = makeMat('mat_soda_straw', 'cloth_accent', {
    color: pal.straw,
    roughness: 0.58,
    metalness: 0.02
  });
  const matStrawStripe = makeMat('mat_soda_straw_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.52,
    metalness: 0.04
  });
  const matDroplet = makeMat('mat_soda_droplet', 'glass_clear', {
    color: '#E6F7FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.74,
    depthWrite: false
  });
  const matGlow = makeMat('mat_soda_neon', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cola;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_soda_body) matByName.mat_soda_body.color.set(p.body);
    if (matByName.mat_soda_trim) matByName.mat_soda_trim.color.set(p.trim);
    if (matByName.mat_soda_tab) matByName.mat_soda_tab.color.set(p.tab);
    if (matByName.mat_soda_straw) matByName.mat_soda_straw.color.set(p.straw);
    if (matByName.mat_soda_straw_stripe) matByName.mat_soda_straw_stripe.color.set(p.stripe);
    if (matByName.mat_soda_neon) {
      matByName.mat_soda_neon.color.set(gHex);
      setDayEmissive(matByName.mat_soda_neon, gHex, 0.16);
      setNightEmissive(matByName.mat_soda_neon, gHex, 1.45);
    }
  });

  // 1. Bottom Aluminum Base (Watertight Lathe touching y = 0)
  const botGeo = makeLatheProfile([
    [0, 0.028 * S],
    [L.rBot * 0.72, 0.026 * S],
    [L.rBot * 0.88, 0.0],
    [L.rBot * 0.96, 0.0],
    [L.rBot * 1.01, 0.026 * S],
    [L.rCan * 0.96, 0.085 * S],
    [L.rCan * 0.985, L.botShoulderY],
    [0, L.botShoulderY]
  ], 32);
  const botMesh = markNamedPart(makeMesh('can_bottom_cap', botGeo, matMetal));
  animGroup.add(botMesh);
  botGeo.dispose();

  const botChimeGeo = new THREE.TorusGeometry(L.rBot * 0.93, 0.014 * S, 8, 28);
  const botChime = makeMesh('can_bottom_chime', botChimeGeo, matChrome);
  botChime.rotation.x = Math.PI * 0.5;
  botChime.position.set(0, 0.014 * S, 0);
  animGroup.add(botChime);
  botChimeGeo.dispose();

  // 2. Main Painted Can Body (Subtle heroic vinyl belly curve, watertight)
  const bodyGeo = makeLatheProfile([
    [0, L.botShoulderY - 0.02 * S],
    [L.rCan * 0.992, L.botShoulderY - 0.01 * S],
    [L.rCan * 1.004, L.botShoulderY + 0.10 * S],
    [L.rCan * 1.016, L.canH * 0.50],
    [L.rCan * 1.004, L.topShoulderY - 0.08 * S],
    [L.rCan * 0.992, L.topShoulderY + 0.01 * S],
    [0, L.topShoulderY + 0.01 * S]
  ], 36);
  const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matCanBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Top Tapered Aluminum Shoulder & Recessed Lid Deck (Watertight)
  const topGeo = makeLatheProfile([
    [0, L.topShoulderY - 0.02 * S],
    [L.rCan * 0.985, L.topShoulderY - 0.01 * S],
    [L.rCan * 0.955, L.topShoulderY + 0.055 * S],
    [L.rNeck * 1.04, L.canH - 0.068 * S],
    [L.rNeck * 0.995, L.canH - 0.028 * S],
    [L.rNeck * 1.018, L.canH - 0.008 * S],
    [L.rNeck * 0.965, L.canH],
    [L.rNeck * 0.925, L.deckY + 0.008 * S],
    [L.rNeck * 0.86, L.deckY],
    [0, L.deckY]
  ], 36);
  const topMesh = markNamedPart(makeMesh('can_top_shoulder', topGeo, matMetal));
  animGroup.add(topMesh);
  topGeo.dispose();

  const topChimeGeo = new THREE.TorusGeometry(L.rNeck * 0.992, 0.019 * S, 10, 36);
  const topChime = markNamedPart(makeMesh('can_top_chime', topChimeGeo, matChrome));
  topChime.rotation.x = Math.PI * 0.5;
  topChime.position.set(0, L.canH - 0.008 * S, 0);
  animGroup.add(topChime);
  topChimeGeo.dispose();

  const deckGrooveGeo = new THREE.TorusGeometry(L.rNeck * 0.81, 0.009 * S, 8, 32);
  const deckGroove = makeMesh('can_deck_groove', deckGrooveGeo, matChrome);
  deckGroove.rotation.x = Math.PI * 0.5;
  deckGroove.position.set(0, L.deckY + 0.004 * S, 0);
  animGroup.add(deckGroove);
  deckGrooveGeo.dispose();

  // 4. Sculpted Label Border Trim Bands & Localized Neon Accent Rings
  const bandH = 0.042 * S;
  const bandGeo = makeLatheProfile([
    [0, -bandH * 0.5],
    [L.rCan * 1.012, -bandH * 0.5],
    [L.rCan * 1.022, -bandH * 0.25],
    [L.rCan * 1.022, bandH * 0.25],
    [L.rCan * 1.012, bandH * 0.5],
    [0, bandH * 0.5]
  ], 32);
  const neonRingGeo = new THREE.TorusGeometry(L.rCan * 1.022, 0.009 * S, 8, 32);

  const bandYs = [L.botShoulderY + 0.075 * S, L.topShoulderY - 0.075 * S];
  for (const [bIdx, by] of bandYs.entries()) {
    const tag = bIdx === 0 ? 'bot' : 'top';
    const band = markNamedPart(makeMesh(`can_band_${tag}`, bandGeo, matTrim));
    band.position.set(0, by, 0);
    animGroup.add(band);

    const neon = makeMesh(`can_neon_ring_${tag}`, neonRingGeo, matGlow, false);
    neon.rotation.x = Math.PI * 0.5;
    neon.position.set(0, by + (bIdx === 0 ? bandH * 0.62 : -bandH * 0.62), 0);
    animGroup.add(neon);
  }
  bandGeo.dispose();
  neonRingGeo.dispose();

  // 5. Side Embossed Fizz Badges (+X / -X for 360-degree silhouette polish)
  const badgePts = [
    [0, 0.085 * S], [0.055 * S, 0.02 * S], [0.02 * S, 0.015 * S],
    [0.045 * S, -0.085 * S], [-0.055 * S, -0.015 * S], [-0.018 * S, -0.01 * S]
  ];
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(badgePts, 0.024 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const badgeDotGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const badge = makeMesh(`can_side_badge_${sideTag}`, badgeGeo, matTrim);
    badge.position.set(sx * (L.rCan * 1.018), L.canH * 0.50, 0);
    animGroup.add(badge);

    const dot = makeMesh(`can_side_dot_${sideTag}`, badgeDotGeo, matGlow, false);
    dot.position.set(sx * (L.rCan * 1.032), L.canH * 0.50, 0);
    animGroup.add(dot);
  }
  badgeGeo.dispose();
  badgeDotGeo.dispose();

  // 6. Top Deck Drink Opening & Rivet Stud
  const drinkGeo = makeLatheProfile([
    [0, 0],
    [L.rDrink, 0],
    [L.rDrink, 0.008 * S],
    [0, 0.008 * S]
  ], 20, [0.92, 1.0, 1.18]);
  const drinkMesh = markNamedPart(makeMesh('can_drink_aperture', drinkGeo, matDark));
  drinkMesh.position.set(0, L.deckY - 0.002 * S, L.drinkZ);
  animGroup.add(drinkMesh);
  drinkGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rDrink * 1.04, 0.009 * S, 8, 22);
  const bezelMesh = makeMesh('can_drink_bezel', bezelGeo, matChrome);
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.scale.set(0.92, 1.18, 1.0);
  bezelMesh.position.set(0, L.deckY + 0.006 * S, L.drinkZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const rivetGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.034 * S, 0.014 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 14);
  const rivetMesh = markNamedPart(makeMesh('can_tab_rivet', rivetGeo, matChrome));
  rivetMesh.position.set(0, L.deckY - 0.004 * S, L.tabHingeZ);
  animGroup.add(rivetMesh);
  rivetGeo.dispose();

  // 7. Hinged Pull-Tab Assembly (Zeroed Rest Pose + makeOffsetGroup preview openAmount)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY + 0.014 * S, L.tabHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hw = L.tabW * 0.5;
  const hl = L.tabLen * 0.5;
  const tabOuter = [
    [-hw, -hl], [hw, -hl], [hw, hl], [-hw, hl]
  ];
  const tabHole = [
    [-hw * 0.54, -hl * 0.44], [-hw * 0.54, hl * 0.44],
    [hw * 0.54, hl * 0.44], [hw * 0.54, -hl * 0.44]
  ];
  const tabRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabOuter, 0.018 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 1, holes: [tabHole]
  }));
  const tabRingMesh = markNamedPart(makeMesh('can_pull_tab', tabRingGeo, matTab));
  tabRingMesh.position.set(0, 0.008 * S, L.tabLen * 0.46);
  lidOffset.add(tabRingMesh);
  tabRingGeo.dispose();

  const tabBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabW * 0.62, 0.016 * S, L.tabLen * 0.34, 0.005 * S, 1, 2.8));
  const tabBridge = makeMesh('can_pull_tab_bridge', tabBridgeGeo, matChrome);
  tabBridge.position.set(0, 0.006 * S, L.tabLen * 0.10);
  lidOffset.add(tabBridge);
  tabBridgeGeo.dispose();

  const tabGripGeo = new THREE.TorusGeometry(L.tabW * 0.24, 0.007 * S, 8, 16);
  const tabGrip = makeMesh('can_pull_tab_accent', tabGripGeo, matGlow, false);
  tabGrip.rotation.x = Math.PI * 0.5;
  tabGrip.position.set(0, 0.018 * S, L.tabLen * 0.72);
  lidOffset.add(tabGrip);
  tabGripGeo.dispose();

  // 8. Optional Giant Bendy Striped Straw (Structure Knob)
  if (hasStraw) {
    const strawPts = [
      [0.01 * S, L.deckY - 0.06 * S, L.drinkZ],
      [0.02 * S, L.canH + 0.14 * S, L.drinkZ + 0.01 * S],
      [0.04 * S, L.canH + 0.32 * S, L.drinkZ + 0.03 * S],
      [0.14 * S, L.canH + 0.42 * S, L.drinkZ + 0.11 * S],
      [0.32 * S, L.canH + 0.47 * S, L.drinkZ + 0.24 * S]
    ];
    const strawGeo = makeTaperedTube(strawPts, L.rStraw, 24, 14, { capEnds: true });
    const strawMesh = markNamedPart(makeMesh('can_giant_straw', strawGeo, matStraw));
    animGroup.add(strawMesh);
    strawGeo.dispose();

    const pleatGeo = new THREE.TorusGeometry(L.rStraw * 1.12, 0.011 * S, 8, 16);
    for (const [pIdx, px, py, pz, rx, rz] of [
      [1, 0.035, L.canH + 0.28 * S, L.drinkZ + 0.025 * S, 0.18, -0.18],
      [2, 0.055, L.canH + 0.34 * S, L.drinkZ + 0.045 * S, 0.48, -0.45],
      [3, 0.095, L.canH + 0.39 * S, L.drinkZ + 0.080 * S, 0.78, -0.72]
    ]) {
      const pleat = makeMesh(`straw_elbow_pleat_${pIdx}`, pleatGeo, matStrawStripe);
      pleat.position.set(px * S, py, pz);
      pleat.rotation.set(Math.PI * 0.5 + rx, 0, rz);
      animGroup.add(pleat);
    }
    pleatGeo.dispose();

    const stripeRingGeo = new THREE.TorusGeometry(L.rStraw * 1.03, 0.008 * S, 6, 16);
    for (const [sIdx, sy] of [[1, L.canH + 0.05 * S], [2, L.canH + 0.13 * S], [3, L.canH + 0.21 * S]]) {
      const stripe = makeMesh(`straw_stripe_vert_${sIdx}`, stripeRingGeo, matStrawStripe);
      stripe.position.set(0.02 * S, sy, L.drinkZ + 0.012 * S);
      stripe.rotation.set(Math.PI * 0.5 + 0.24, 0, 0.16);
      animGroup.add(stripe);
    }
    for (const [sIdx, t] of [[1, 0.35], [2, 0.72]]) {
      const stripe = makeMesh(`straw_stripe_tip_${sIdx}`, stripeRingGeo, matStrawStripe);
      stripe.position.set(
        (0.14 + 0.18 * t) * S,
        L.canH + (0.42 + 0.05 * t) * S,
        L.drinkZ + (0.11 + 0.13 * t) * S
      );
      stripe.rotation.set(0.35, 0.85, Math.PI * 0.5);
      animGroup.add(stripe);
    }
    stripeRingGeo.dispose();

    const strawHoleGeo = new THREE.CylinderGeometry(L.rStraw * 0.72, L.rStraw * 0.72, 0.012 * S, 12);
    const strawHole = makeMesh('straw_tip_opening', strawHoleGeo, matDark);
    strawHole.position.set(0.322 * S, L.canH + 0.471 * S, L.drinkZ + 0.242 * S);
    strawHole.rotation.set(0.95, 0.25, -1.18);
    animGroup.add(strawHole);
    strawHoleGeo.dispose();

    const foamGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, seed: 11 });
    for (const [fIdx, fx, fz, sc] of [
      [1, -0.055, L.drinkZ + 0.04 * S, 0.95],
      [2, 0.062, L.drinkZ - 0.03 * S, 0.85],
      [3, -0.022, L.drinkZ - 0.055 * S, 0.75]
    ]) {
      const foam = makeMesh(`soda_fizz_foam_${fIdx}`, foamGeo, matTrim);
      foam.scale.setScalar(sc);
      foam.position.set(fx * S, L.deckY + 0.026 * S, fz);
      animGroup.add(foam);
    }
    foamGeo.dispose();
  }

  // 9. Stylized 3D Condensation Droplets (Embedded cleanly into can wall)
  const dropGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 8, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.85, scaleY: 1.38, scaleZ: 0.72, seed: 19
  });
  const dropSpecs = [
    [22, 0.74, 1.05], [58, 0.62, 0.82], [-34, 0.68, 0.96], [-68, 0.44, 0.88],
    [118, 0.70, 0.92], [152, 0.38, 0.84], [-132, 0.60, 1.02], [-164, 0.76, 0.78],
    [40, 0.30, 0.90], [-48, 0.26, 0.80]
  ];
  for (const [dIdx, [deg, yFrac, sc]] of dropSpecs.entries()) {
    const rad = (deg * Math.PI) / 180;
    const rSurface = L.rCan * (1.004 + 0.012 * Math.sin(yFrac * Math.PI));
    const drop = makeMesh(`can_condensation_${dIdx + 1}`, dropGeo, matDroplet, false);
    drop.scale.setScalar(sc);
    drop.position.set(
      Math.sin(rad) * (rSurface + 0.004 * S),
      L.botShoulderY + (L.topShoulderY - L.botShoulderY) * yFrac,
      Math.cos(rad) * (rSurface + 0.004 * S)
    );
    drop.rotation.y = rad + (rand() - 0.5) * 0.1;
    animGroup.add(drop);
  }
  dropGeo.dispose();

  // 10. Front Hero Pop-Art Brand Label & Back Nutrition/Barcode Decal
  const matFrontDecal = makeCanvasDecal('mat_soda_front_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.08, w - 28, h * 0.26);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.92, w - 28, h * 0.74);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(20, 24, 34, 0.82)';
    ctx2d.beginPath();
    ctx2d.roundRect(36, h * 0.30, w - 72, h * 0.40, 28);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIZZ', w * 0.5, h * 0.44, w - 110);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('POP!', w * 0.5, h * 0.60, w - 120);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EXTRA SPARKLING  ·  3550 ML', w * 0.5, h * 0.86, w - 90);
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.14 });

  mountSurfaceDecal('can_front_brand_decal', bodyMesh, matFrontDecal, [L.rCan * 1.18, (L.topShoulderY - L.botShoulderY) * 0.66], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_soda_back_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 16);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FIZZ FACTS', 32, 54, w - 64);

    ctx2d.fillRect(30, 68, w - 60, 8);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ENERGY     100%', 32, 102, w - 64);
    ctx2d.fillText('BUBBLES    MAX', 32, 132, w - 64);
    ctx2d.fillText('SUGAR      ZERO', 32, 162, w - 64);
    ctx2d.fillRect(30, 180, w - 60, 4);

    for (let i = 0; i < 18; i++) {
      const bw = i % 3 === 0 ? 6 : 3;
      ctx2d.fillRect(36 + i * 10, 200, bw, 92);
    }
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0 42026 88010 9', w * 0.5, 316, w - 64);
  }, { width: 256, height: 352, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('can_back_nutrition_decal', bodyMesh, matBackDecal, [L.rCan * 0.72, (L.topShoulderY - L.botShoulderY) * 0.52], {
    face: '-z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.01 * S, L.drinkZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.canH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([botMesh, bodyMesh, topMesh], {
    name: 'col_giant_soda_can',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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