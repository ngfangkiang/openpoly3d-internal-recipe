// Asset: giant_crushed_soda_can | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sculpted multi-station crushed aluminum can with hinged pull-tab, brand decals & fizz puddle.
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_crushed_soda_can',
  name: 'Giant Crushed Soda Can',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'destructible_cover', 'openable_container', 'customizable_colorway'],
  sceneTags: ['debris', 'soda_can', 'giant', 'crushed', 'aluminum', 'urban', 'prop', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim of the giant can for stacking small debris or props',
    interior_socket: 'Drinking aperture cavity on the lid for fizz VFX or hidden pickups',
    slot_1: 'Side crush pocket for wedging small scrap or collectible props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cola',
      options: ['crimson_cola', 'citrus_fizz', 'cyber_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crushIntensity: {
      type: 'number',
      group: 'proportion',
      default: 0.65,
      min: 0.25,
      max: 0.90,
      step: 0.05
    },
    hasFizzPuddle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Crimson Cola Crush',
      values: { colorway: 'crimson_cola', accentColor: '', crushIntensity: 0.65, hasFizzPuddle: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Flattened Citrus Scrap',
      values: { colorway: 'citrus_fizz', accentColor: '', crushIntensity: 0.85, hasFizzPuddle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Colossal Dented Can',
      values: { colorway: 'crimson_cola', accentColor: '', crushIntensity: 0.35, hasFizzPuddle: true, openAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Berry Spill',
      values: { colorway: 'cyber_berry', accentColor: '#00E5FF', crushIntensity: 0.60, hasFizzPuddle: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Upright Popped Can',
      values: { colorway: 'citrus_fizz', accentColor: '#FF9E2C', crushIntensity: 0.45, hasFizzPuddle: false, openAmount: 0.9, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'crushed_cardboard_box_pile',
    'rusted_oil_drum_cluster',
    'broken_traffic_cone_set',
    'scrap_metal_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLoftSurface, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cola', 'citrus_fizz', 'cyber_berry'], 'crimson_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crushIntensity = clamp(options.crushIntensity, 0.25, 0.90, 0.65);
  const hasFizzPuddle = options.hasFizzPuddle !== undefined ? Boolean(options.hasFizzPuddle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crushIntensity, hasFizzPuddle, openAmount, nightMode, scale: scaleVal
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
    crimson_cola: {
      body: '#C9343E',
      stripe: '#FFF4E0',
      aluminum: '#C4CED8',
      darkInner: '#242830',
      soda: '#4A1E14',
      fizz: '#FF9E2C',
      straw: '#F2EFE6',
      strawAccent: '#D93B48',
      labelTitle: 'FIZZ-MAX',
      labelSub: 'CLASSIC COLA'
    },
    citrus_fizz: {
      body: '#2E9E56',
      stripe: '#FFF275',
      aluminum: '#C8D2DC',
      darkInner: '#212B26',
      soda: '#7FD63E',
      fizz: '#D8FF4A',
      straw: '#FFF7D6',
      strawAccent: '#FF9E2C',
      labelTitle: 'ZAP-LIME',
      labelSub: 'CITRUS SURGE'
    },
    cyber_berry: {
      body: '#2B4EC9',
      stripe: '#E8F4FF',
      aluminum: '#B9C7D6',
      darkInner: '#1C2236',
      soda: '#3D247A',
      fizz: '#00E5FF',
      straw: '#EBF7FF',
      strawAccent: '#FF3B6B',
      labelTitle: 'NEON-POP',
      labelSub: 'HYPER BERRY'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cola;
  const fizzHex = resolveHex(accentColor, pal.fizz);

  const S = scaleVal;
  const rBase = 0.56 * S;
  const rTop = rBase * 0.86;
  const bottomChimeH = 0.08 * S;
  const bodyH = (1.88 - crushIntensity * 0.68) * S;
  const topY = bottomChimeH + bodyH;
  const topX = 0.085 * crushIntensity * S;
  const topZ = 0.045 * crushIntensity * S;
  const topTiltX = 0.13 * crushIntensity;
  const topTiltZ = -0.17 * crushIntensity;
  const lidRimH = 0.055 * S;
  const deckLocalY = 0.024 * S;
  const rStraw = 0.042 * S;
  const rCap = 0.115 * S;

  const L = strictLayout({
    S, rBase, rTop, bottomChimeH, bodyH, topY, topX, topZ,
    topTiltX, topTiltZ, lidRimH, deckLocalY, rStraw, rCap,
    crushIntensity, hasFizzPuddle, openAmount
  });

  const matCanPaint = makeMat('mat_can_paint', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.44,
    hdrMetalness: 0.74,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCanStripe = makeMat('mat_can_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.42,
    metalness: 0.18
  });
  const matAluminum = makeMat('mat_can_aluminum', 'metal_hardware', {
    color: pal.aluminum,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matDarkInner = makeMat('mat_can_interior', 'secondary_trim', {
    color: pal.darkInner,
    roughness: 0.88,
    metalness: 0.04
  });
  const matSoda = makeMat('mat_soda_liquid', 'glass_clear', {
    color: pal.soda,
    roughness: 0.10,
    metalness: 0.08
  });
  const matFizz = makeMat('mat_fizz_glow', 'emissive_core', {
    color: fizzHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: fizzHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: fizzHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: fizzHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matStraw = makeMat('mat_straw_plastic', 'cloth_accent', {
    color: pal.straw,
    roughness: 0.48,
    metalness: 0.02
  });
  const matStrawAccent = makeMat('mat_straw_accent', 'cloth_accent', {
    color: pal.strawAccent,
    roughness: 0.46,
    metalness: 0.04
  });
  const matScrapMatte = makeMat('mat_scrap_matte', 'stone_mineral', {
    color: '#525964',
    roughness: 0.86,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cola;
    const fHex = rHex(applied.accentColor, p.fizz);
    if (matByName.mat_can_paint) matByName.mat_can_paint.color.set(p.body);
    if (matByName.mat_can_stripe) matByName.mat_can_stripe.color.set(p.stripe);
    if (matByName.mat_can_aluminum) matByName.mat_can_aluminum.color.set(p.aluminum);
    if (matByName.mat_can_interior) matByName.mat_can_interior.color.set(p.darkInner);
    if (matByName.mat_soda_liquid) matByName.mat_soda_liquid.color.set(p.soda);
    if (matByName.mat_straw_plastic) matByName.mat_straw_plastic.color.set(p.straw);
    if (matByName.mat_straw_accent) matByName.mat_straw_accent.color.set(p.strawAccent);
    if (matByName.mat_fizz_glow) {
      matByName.mat_fizz_glow.color.set(fHex);
      setDayEmissive(matByName.mat_fizz_glow, fHex, 0.18);
      setNightEmissive(matByName.mat_fizz_glow, fHex, 1.40);
    }
  });

  const ringCount = lodSeg(24, 16);
  const makeCrushedRing = (baseRad, crushFactor, phaseRad, pinchSkew) => {
    const pts = [];
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2;
      const fold2 = Math.cos(2 * (a - phaseRad));
      const fold3 = Math.cos(3 * (a + phaseRad * 0.6));
      const dentFront = Math.exp(-Math.pow(Math.sin((a - 0.35) * 0.5), 2) * 8.0);
      const dentBack = Math.exp(-Math.pow(Math.sin((a - Math.PI + 0.45) * 0.5), 2) * 7.5);
      const mult = 1.0
        + crushFactor * (0.14 * fold2 - 0.06 * fold3)
        - crushFactor * (0.34 * dentFront + 0.24 * dentBack * pinchSkew);
      const rLocal = Math.max(baseRad * 0.42, baseRad * mult);
      pts.push([Math.cos(a) * rLocal, Math.sin(a) * rLocal]);
    }
    return pts;
  };

  const cI = L.crushIntensity;
  const canPath = [
    [0, L.bottomChimeH * 0.72, 0],
    [0.01 * cI * S, L.bottomChimeH + L.bodyH * 0.18, 0.01 * cI * S],
    [-0.035 * cI * S, L.bottomChimeH + L.bodyH * 0.40, 0.03 * cI * S],
    [0.04 * cI * S, L.bottomChimeH + L.bodyH * 0.56, -0.025 * cI * S],
    [0.065 * cI * S, L.bottomChimeH + L.bodyH * 0.78, 0.03 * cI * S],
    [L.topX, L.topY + 0.01 * S, L.topZ]
  ];

  const canStations = [
    { t: 0.00, profile: makeCrushedRing(L.rBase * 0.90, 0.04 * cI, 0.2, 0.6) },
    { t: 0.09, profile: makeCrushedRing(L.rBase * 1.00, 0.14 * cI, 0.25, 0.7) },
    { t: 0.26, profile: makeCrushedRing(L.rBase * 0.99, 0.52 * cI, 0.35, 0.9) },
    { t: 0.46, profile: makeCrushedRing(L.rBase * 0.94, 1.00 * cI, 0.48, 1.0) },
    { t: 0.62, profile: makeCrushedRing(L.rBase * 0.96, 0.82 * cI, -0.35, 0.85) },
    { t: 0.80, profile: makeCrushedRing(L.rBase * 0.99, 0.32 * cI, 0.15, 0.7) },
    { t: 0.93, profile: makeCrushedRing(L.rTop * 1.02, 0.08 * cI, 0.0, 0.5) },
    { t: 1.00, profile: makeCrushedRing(L.rTop * 0.99, 0.02 * cI, 0.0, 0.4) }
  ];

  const bodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(canPath, canStations, {
    tubularSeg: lodSeg(26, 16),
    radialSeg: ringCount,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: false
  }), 0.16, 0.42);
  const bodyMesh = markNamedPart(makeMesh('can_body_crushed', bodyGeo, matCanPaint));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const botChimeGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rBase * 0.68, 0.014 * S],
    [L.rBase * 0.78, 0.0],
    [L.rBase * 0.85, 0.0],
    [L.rBase * 0.93, 0.028 * S],
    [L.rBase * 0.995, L.bottomChimeH * 0.85],
    [L.rBase * 0.96, L.bottomChimeH + 0.02 * S],
    [0, L.bottomChimeH + 0.02 * S]
  ], lodSeg(24, 16), null, 38);
  const botChimeMesh = markNamedPart(makeMesh('can_bottom_chime', botChimeGeo, matAluminum));
  animGroup.add(botChimeMesh);
  botChimeGeo.dispose();

  const botCollarGeo = new THREE.TorusGeometry(L.rBase * 0.965, 0.018 * S, 8, lodSeg(24, 16));
  const botCollarMesh = makeMesh('can_dent_collar_bot', botCollarGeo, matCanStripe);
  botCollarMesh.rotation.x = Math.PI * 0.5;
  botCollarMesh.position.set(0, L.bottomChimeH + 0.022 * S, 0);
  animGroup.add(botCollarMesh);
  botCollarGeo.dispose();

  const creaseConfigs = [
    ['can_crease_rib_1', 0.34, 0.44, 0.36, 0.55],
    ['can_crease_rib_2', -0.42, 0.58, 0.32, -0.48],
    ['can_crease_rib_3', 0.30, 0.50, -0.34, -0.52],
    ['can_crease_rib_4', -0.36, 0.64, -0.30, 0.45]
  ];
  const creaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22 * S, -0.026 * S], [0.22 * S, -0.018 * S], [0.16 * S, 0.028 * S], [-0.18 * S, 0.024 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const [cName, rxFrac, yFrac, rzFrac, yaw] of creaseConfigs) {
    const rib = makeMesh(cName, creaseGeo, matCanStripe);
    rib.position.set(rxFrac * L.rBase * 1.45, L.bottomChimeH + L.bodyH * yFrac, rzFrac * L.rBase * 1.45);
    rib.rotation.set(0.18 * cI, yaw, 0.22 * (rxFrac > 0 ? -1 : 1));
    animGroup.add(rib);
  }
  creaseGeo.dispose();

  const topTiltGroup = makeGroup('can_top_tilt_assembly');
  topTiltGroup.position.set(L.topX, L.topY, L.topZ);
  topTiltGroup.rotation.set(L.topTiltX, 0, L.topTiltZ);
  animGroup.add(topTiltGroup);

  const topShoulderGeo = new THREE.TorusGeometry(L.rTop * 0.995, 0.020 * S, 8, lodSeg(24, 16));
  const topShoulderMesh = makeMesh('can_dent_collar_top', topShoulderGeo, matCanStripe);
  topShoulderMesh.rotation.x = Math.PI * 0.5;
  topShoulderMesh.position.set(0, -0.015 * S, 0);
  topTiltGroup.add(topShoulderMesh);
  topShoulderGeo.dispose();

  const topDeckGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rTop * 0.98, -0.02 * S],
    [L.rTop * 1.03, 0.018 * S],
    [L.rTop * 1.035, L.lidRimH],
    [L.rTop * 0.965, L.lidRimH + 0.012 * S],
    [L.rTop * 0.915, L.deckLocalY + 0.006 * S],
    [L.rTop * 0.84, L.deckLocalY],
    [0, L.deckLocalY]
  ], lodSeg(24, 16), null, 34);
  const topDeckMesh = markNamedPart(makeMesh('can_top_lid_deck', topDeckGeo, matAluminum));
  topTiltGroup.add(topDeckMesh);
  topDeckGeo.dispose();

  const topBeadGeo = new THREE.TorusGeometry(L.rTop * 0.995, 0.022 * S, 10, lodSeg(24, 16));
  const topBeadMesh = markNamedPart(makeMesh('can_top_seam_bead', topBeadGeo, matAluminum));
  topBeadMesh.rotation.x = Math.PI * 0.5;
  topBeadMesh.position.set(0, L.lidRimH + 0.004 * S, 0);
  topTiltGroup.add(topBeadMesh);
  topBeadGeo.dispose();

  const openingPts = [
    [-0.12 * S, -0.04 * S], [0.12 * S, -0.04 * S],
    [0.145 * S, 0.08 * S], [0.095 * S, 0.21 * S],
    [-0.095 * S, 0.21 * S], [-0.145 * S, 0.08 * S]
  ];
  const openingGeo = makeBeveledExtrude(openingPts, 0.028 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 1
  });
  const openingMesh = markNamedPart(makeMesh('can_drink_opening', openingGeo, matDarkInner));
  openingMesh.position.set(0, L.deckLocalY - 0.004 * S, 0.14 * S);
  topTiltGroup.add(openingMesh);
  openingGeo.dispose();

  const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, -0.02 * S], [0.095 * S, -0.02 * S], [0.11 * S, 0.14 * S], [-0.11 * S, 0.14 * S]],
    0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1 }
  ));
  const flapMesh = makeMesh('can_pushed_flap', flapGeo, matAluminum);
  flapMesh.position.set(0, L.deckLocalY + 0.002 * S - L.openAmount * 0.028 * S, 0.12 * S);
  flapMesh.rotation.x = L.openAmount * 0.58;
  topTiltGroup.add(flapMesh);
  flapGeo.dispose();

  const mouthGlowGeo = makeSmoothBlob(0.085 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.38, scaleZ: 1.05, seed: 11
  });
  const mouthGlow = markNamedPart(makeMesh('can_fizz_mouth_glow', mouthGlowGeo, matFizz, false));
  mouthGlow.position.set(0, L.deckLocalY + 0.014 * S, 0.22 * S);
  topTiltGroup.add(mouthGlow);
  mouthGlowGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  for (const [bIdx, bx, by, bz, bScale] of [
    [1, -0.075, 0.028, 0.28, 1.0],
    [2, 0.068, 0.032, 0.24, 0.85],
    [3, 0.012, 0.026, 0.31, 0.72]
  ]) {
    const bub = makeMesh(`can_mouth_bubble_${bIdx}`, bubbleGeo, matFizz, false);
    bub.position.set(bx * S, L.deckLocalY + by * S, bz * S);
    bub.scale.setScalar(bScale);
    topTiltGroup.add(bub);
  }
  bubbleGeo.dispose();

  const rivetZ = -L.topZ - 0.04 * S;
  const rivetGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.032 * S, 0.032 * S],
    [0, 0.036 * S]
  ], 14, null, 35);
  const rivetMesh = markNamedPart(makeMesh('can_tab_rivet', rivetGeo, matAluminum));
  rivetMesh.position.set(0, L.deckLocalY - 0.004 * S, rivetZ);
  topTiltGroup.add(rivetMesh);
  rivetGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', topTiltGroup, [0, L.deckLocalY + 0.020 * S, rivetZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.15, 0, 0] });

  const tabOuter = [
    [-0.105 * S, -0.255 * S], [0.105 * S, -0.255 * S],
    [0.125 * S, -0.055 * S], [0.095 * S, 0.145 * S],
    [-0.095 * S, 0.145 * S], [-0.125 * S, -0.055 * S]
  ];
  const tabHole = [
    [-0.062 * S, -0.205 * S], [0.062 * S, -0.205 * S],
    [0.072 * S, -0.095 * S], [-0.072 * S, -0.095 * S]
  ];
  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabOuter, 0.022 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 1, holes: [tabHole]
  }));
  const tabMesh = markNamedPart(makeMesh('can_pull_tab_body', tabGeo, matAluminum));
  tabMesh.position.set(0, 0.008 * S, 0);
  lidOffset.add(tabMesh);
  tabGeo.dispose();

  const tabRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.055 * S, 0.006 * S, 1, 2.8));
  const tabRib = makeMesh('can_pull_tab_rib', tabRibGeo, matAluminum);
  tabRib.position.set(0, 0.016 * S, -0.035 * S);
  lidOffset.add(tabRib);
  tabRibGeo.dispose();

  const tabTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.065 * S, 0.007 * S, 1, 2.8));
  const tabTip = makeMesh('can_pull_tab_tip', tabTipGeo, matAluminum);
  tabTip.position.set(0, 0.012 * S, 0.125 * S);
  lidOffset.add(tabTip);
  tabTipGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_can_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.08, w, h * 0.28);
    ctx2d.lineTo(w, h * 0.42);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.22, 0, h * 0.38);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = fizzHex;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.88, w, h * 0.68);
    ctx2d.lineTo(w, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.96, 0, h * 0.82);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.50, w - 48);

    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText(pal.labelSub, w * 0.5, h * 0.64, w - 64);
  }, { width: 512, height: 384, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('can_front_brand_decal', bodyMesh, matFrontDecal, [0.76 * S, 0.56 * S], {
    face: '+z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    conformSegY: 8,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_can_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#242830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#242830';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MEGA NUTRITION', 44, 72, w - 88);
    ctx2d.fillRect(44, 88, w - 88, 6);

    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FIZZ LEVEL: 999%', 44, 130, w - 88);
    ctx2d.fillText('CRUSH GRADE: S+', 44, 166, w - 88);

    for (let bi = 0; bi < 22; bi++) {
      const bw = (bi % 3 === 0) ? 10 : 5;
      ctx2d.fillRect(52 + bi * 18, 210, bw, 115);
    }
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0 42088 10034 9', w * 0.5, 352, w - 88);
  }, { width: 512, height: 384, roughness: 0.45, metalness: 0.06 });

  mountSurfaceDecal('can_back_info_decal', bodyMesh, matBackDecal, [0.62 * S, 0.46 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    conformSegY: 8,
    parent: animGroup
  });

  if (L.hasFizzPuddle) {
    const puddlePts = [
      [-0.45 * S, 0.12 * S], [-0.15 * S, 0.34 * S], [0.22 * S, 0.46 * S],
      [0.64 * S, 0.42 * S], [0.88 * S, 0.16 * S], [0.76 * S, -0.18 * S],
      [0.42 * S, -0.36 * S], [-0.08 * S, -0.32 * S], [-0.42 * S, -0.14 * S]
    ];
    const puddleGeo = makeBeveledExtrude(puddlePts, 0.022 * S, 0.008 * S, {
      axis: 'y', cornerRadius: 0.12 * S, bevelSegments: 2
    });
    const puddleMesh = markNamedPart(makeMesh('can_soda_puddle', puddleGeo, matSoda));
    puddleMesh.position.set(0.28 * S, 0.011 * S, 0.54 * S);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const foamGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 1.35, scaleY: 0.35, scaleZ: 1.15, seed: 23
    });
    for (const [fIdx, fx, fz, fScale] of [
      [1, 0.18, 0.66, 1.0],
      [2, 0.54, 0.52, 0.82],
      [3, 0.72, 0.74, 0.68],
      [4, -0.05, 0.62, 0.74]
    ]) {
      const foam = makeMesh(`can_fizz_foam_${fIdx}`, foamGeo, matFizz, false);
      foam.position.set(fx * S, 0.028 * S, fz * S);
      foam.scale.setScalar(fScale);
      foam.rotation.y = rand() * Math.PI;
      animGroup.add(foam);
    }
    foamGeo.dispose();

    const strawPts = [
      [0.01 * S, L.deckLocalY - 0.12 * S, 0.18 * S],
      [0.04 * S, L.deckLocalY + 0.18 * S, 0.22 * S],
      [0.08 * S, L.deckLocalY + 0.42 * S, 0.26 * S],
      [0.24 * S, L.deckLocalY + 0.54 * S, 0.36 * S],
      [0.44 * S, L.deckLocalY + 0.58 * S, 0.48 * S]
    ];
    const strawGeo = makeTaperedTube(strawPts, [L.rStraw, L.rStraw, L.rStraw, L.rStraw * 0.96, L.rStraw * 0.95], {
      tubularSeg: 18, radialSeg: 12, capEnds: true
    });
    const strawMesh = markNamedPart(makeMesh('can_bent_straw', strawGeo, matStraw));
    topTiltGroup.add(strawMesh);
    strawGeo.dispose();

    const bendRingGeo = new THREE.TorusGeometry(L.rStraw * 1.12, 0.012 * S, 8, 14);
    for (const [rIdx, rx, ry, rz, rotZ] of [
      [1, 0.075, 0.38, 0.255, -0.35],
      [2, 0.115, 0.44, 0.285, -0.68],
      [3, 0.165, 0.49, 0.318, -0.95]
    ]) {
      const ring = makeMesh(`can_straw_accordion_${rIdx}`, bendRingGeo, matStrawAccent);
      ring.position.set(rx * S, L.deckLocalY + ry * S, rz * S);
      ring.rotation.set(0.35, 0.45, rotZ);
      topTiltGroup.add(ring);
    }
    bendRingGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0.0],
      [L.rCap * 0.98, 0.0],
      [L.rCap * 1.05, 0.018 * S],
      [L.rCap * 0.88, 0.044 * S],
      [0, 0.044 * S]
    ], 18, null, 28);
    const capMesh = markNamedPart(makeMesh('can_debris_cap', capGeo, matStrawAccent));
    capMesh.position.set(-0.62 * S, 0.0, 0.42 * S);
    animGroup.add(capMesh);
    capGeo.dispose();

    const flakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.12 * S, -0.05 * S], [0.14 * S, -0.07 * S], [0.10 * S, 0.08 * S], [-0.09 * S, 0.06 * S]],
      0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1 }
    ));
    for (const [dIdx, dx, dz, dyaw] of [[1, -0.58, -0.36, 0.55], [2, 0.68, -0.28, -0.82]]) {
      const flake = makeMesh(`can_debris_flake_${dIdx}`, flakeGeo, matScrapMatte);
      flake.position.set(dx * S, 0.009 * S, dz * S);
      flake.rotation.y = dyaw;
      animGroup.add(flake);
    }
    flakeGeo.dispose();
  }

  addSocket('top_stack', topTiltGroup, [0, L.lidRimH + 0.025 * S, -0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', topTiltGroup, [0, L.deckLocalY + 0.012 * S, 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.rBase * 0.92, L.bottomChimeH + L.bodyH * 0.46, 0.12 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_can_body',
    type: 'capsule',
    axis: 'y',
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