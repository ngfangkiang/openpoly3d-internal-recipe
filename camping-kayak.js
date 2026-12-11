// Asset: camping_kayak | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Touring expedition kayak with open cockpit, hinged aft dry-hatch, foredeck drybag, camp lantern, and feathered paddle.
export const meta = {
  id: 'camping_kayak',
  name: 'Camping Kayak',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sittable', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kayak', 'boat', 'watercraft', 'expedition', 'lake', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center cockpit seat anchor for a seated paddler or character',
    interior_socket: 'Inside aft watertight dry-hatch cavity for small supplies or relics',
    top_stack: 'Top center of the aft dry-hatch lid for stacking small camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_expedition',
      options: ['sunset_expedition', 'pine_expedition', 'alpine_azure']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullLength: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.35,
      max: 3.35,
      step: 0.1
    },
    hasCampingGear: {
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
      label: 'Sunset Expedition Kayak',
      values: { colorway: 'sunset_expedition', accentColor: '', hullLength: 2.85, hasCampingGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Creek Kayak',
      values: { colorway: 'pine_expedition', accentColor: '', hullLength: 2.35, hasCampingGear: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Touring Kayak',
      values: { colorway: 'alpine_azure', accentColor: '', hullLength: 3.35, hasCampingGear: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lake Expedition',
      values: { colorway: 'pine_expedition', accentColor: '#FF9E2C', hullLength: 2.95, hasCampingGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Alpine Hull',
      values: { colorway: 'alpine_azure', accentColor: '#00E5FF', hullLength: 2.65, hasCampingGear: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'camping_tent',
    'camping_backpack',
    'camp_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFuselageCockpitSection,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_expedition', 'pine_expedition', 'alpine_azure'], 'sunset_expedition');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullLength = clamp(options.hullLength, 2.35, 3.35, 2.85);
  const hasCampingGear = options.hasCampingGear !== undefined ? Boolean(options.hasCampingGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullLength, hasCampingGear, openAmount, nightMode, scale: scaleVal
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
    sunset_expedition: { hull: '#E66E2E', trim: '#323942', cloth: '#3B6E52', drybag: '#C93B4B', wood: '#9C6B3F', leather: '#5A3A22', metal: '#D4A24C', blade: '#FFF2DC', glow: '#FF9E2C' },
    pine_expedition:   { hull: '#3B8C5A', trim: '#2E343D', cloth: '#6E5A3E', drybag: '#D9822B', wood: '#8C5B32', leather: '#4F321D', metal: '#C8A054', blade: '#F2E5C6', glow: '#FF9E2C' },
    alpine_azure:      { hull: '#2F6FD6', trim: '#2D3440', cloth: '#455A75', drybag: '#E6A82E', wood: '#A37449', leather: '#523622', metal: '#B8C4D0', blade: '#EEF5FB', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_expedition;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfL = hullLength * 0.5 * S;
  const beamHalf = 0.38 * S;
  const deckY = 0.31 * S;
  const cockpitFloorY = 0.055 * S;
  const cockpitRearZ = -0.24 * halfL;
  const cockpitFrontZ = 0.30 * halfL;
  const cockpitHalfW = 0.245 * S;
  const hatchCenterZ = -0.57 * halfL;
  const hatchW = 0.33 * S;
  const hatchD = 0.31 * S;
  const hatchWellH = 0.16 * S;
  const hatchRimY = deckY + 0.034 * S;
  const hatchHingeZ = hatchCenterZ - hatchD * 0.5;
  const drybagZ = 0.55 * halfL;
  const lanternZ = 0.80 * halfL;
  const beaconZ = -0.82 * halfL;
  const rLantern = 0.052 * S;
  const rPaddleShaft = 0.015 * S;

  const L = strictLayout({
    S, halfL, beamHalf, deckY, cockpitFloorY,
    cockpitRearZ, cockpitFrontZ, cockpitHalfW,
    hatchCenterZ, hatchW, hatchD, hatchWellH, hatchRimY, hatchHingeZ,
    drybagZ, lanternZ, beaconZ, rLantern, rPaddleShaft
  });

  const matHull = makeMat('mat_kayak_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.24,
    clearcoatRoughness: 0.34,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_kayak_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.05,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_kayak_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCloth = makeMat('mat_kayak_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matDrybag = makeMat('mat_kayak_drybag', 'cloth_accent', {
    color: pal.drybag,
    roughness: 0.66,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_kayak_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matMetal = makeMat('mat_kayak_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_kayak_blade', 'primary_surface', {
    color: pal.blade,
    roughness: 0.36,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_kayak_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_kayak_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_expedition;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kayak_hull) matByName.mat_kayak_hull.color.set(p.hull);
    if (matByName.mat_kayak_trim) matByName.mat_kayak_trim.color.set(p.trim);
    if (matByName.mat_kayak_wood) matByName.mat_kayak_wood.color.set(p.wood);
    if (matByName.mat_kayak_cloth) matByName.mat_kayak_cloth.color.set(p.cloth);
    if (matByName.mat_kayak_drybag) matByName.mat_kayak_drybag.color.set(p.drybag);
    if (matByName.mat_kayak_leather) matByName.mat_kayak_leather.color.set(p.leather);
    if (matByName.mat_kayak_metal) matByName.mat_kayak_metal.color.set(p.metal);
    if (matByName.mat_kayak_blade) matByName.mat_kayak_blade.color.set(p.blade);
    if (matByName.mat_kayak_glow) {
      matByName.mat_kayak_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kayak_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_kayak_glow, gHex, 1.45);
    }
  });

  const tFromZ = (z) => clamp((z + L.halfL) / (2 * L.halfL), 0, 1, 0.5);
  const hullStations = [
    { t: 0.00, profile: makeFuselageCockpitSection(0.024 * S, 0.34 * S, null, 0.16 * S, 0.01 * S, { closed: true, crownY: 0.36 * S, chineY: 0.24 * S, bellyWidthRatio: 0.35 }) },
    { t: 0.08, profile: makeFuselageCockpitSection(0.165 * S, 0.305 * S, null, 0.048 * S, 0.08 * S, { closed: true, crownY: 0.335 * S, chineY: 0.17 * S, bellyWidthRatio: 0.45 }) },
    { t: 0.22, profile: makeFuselageCockpitSection(0.315 * S, 0.305 * S, null, 0.012 * S, 0.18 * S, { closed: true, crownY: 0.345 * S, chineY: 0.14 * S, bellyWidthRatio: 0.56 }) },
    { t: tFromZ(L.cockpitRearZ - 0.055 * S), profile: makeFuselageCockpitSection(0.365 * S, L.deckY, null, 0.002 * S, L.cockpitHalfW, { closed: true, crownY: L.deckY + 0.036 * S, chineY: 0.13 * S, bellyWidthRatio: 0.62 }) },
    { t: tFromZ(L.cockpitRearZ), profile: makeFuselageCockpitSection(0.375 * S, L.deckY, L.cockpitFloorY, 0.002 * S, L.cockpitHalfW * 0.94, { chineY: 0.13 * S, bellyWidthRatio: 0.64 }) },
    { t: 0.50, profile: makeFuselageCockpitSection(L.beamHalf, L.deckY + 0.008 * S, L.cockpitFloorY, 0.002 * S, L.cockpitHalfW, { chineY: 0.13 * S, bellyWidthRatio: 0.66 }) },
    { t: tFromZ(L.cockpitFrontZ), profile: makeFuselageCockpitSection(0.365 * S, L.deckY + 0.01 * S, L.cockpitFloorY, 0.002 * S, L.cockpitHalfW * 0.90, { chineY: 0.13 * S, bellyWidthRatio: 0.62 }) },
    { t: tFromZ(L.cockpitFrontZ + 0.055 * S), profile: makeFuselageCockpitSection(0.355 * S, L.deckY + 0.01 * S, null, 0.004 * S, L.cockpitHalfW * 0.88, { closed: true, crownY: L.deckY + 0.044 * S, chineY: 0.13 * S, bellyWidthRatio: 0.60 }) },
    { t: 0.78, profile: makeFuselageCockpitSection(0.285 * S, 0.315 * S, null, 0.018 * S, 0.16 * S, { closed: true, crownY: 0.35 * S, chineY: 0.15 * S, bellyWidthRatio: 0.52 }) },
    { t: 0.92, profile: makeFuselageCockpitSection(0.145 * S, 0.325 * S, null, 0.058 * S, 0.07 * S, { closed: true, crownY: 0.358 * S, chineY: 0.18 * S, bellyWidthRatio: 0.42 }) },
    { t: 1.00, profile: makeFuselageCockpitSection(0.022 * S, 0.375 * S, null, 0.18 * S, 0.01 * S, { closed: true, crownY: 0.395 * S, chineY: 0.27 * S, bellyWidthRatio: 0.32 }) }
  ];

  const hullGeo = makeLoftSurface([[0, 0, -L.halfL], [0, 0, L.halfL]], hullStations, {
    tubularSeg: 40,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('kayak_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const keelPts = [
    [0, 0.155 * S, -L.halfL + 0.02 * S],
    [0, 0.042 * S, -0.82 * L.halfL],
    [0, 0.010 * S, -0.45 * L.halfL],
    [0, 0.008 * S, 0],
    [0, 0.012 * S, 0.45 * L.halfL],
    [0, 0.052 * S, 0.82 * L.halfL],
    [0, 0.175 * S, L.halfL - 0.02 * S]
  ];
  const keelGeo = makeTaperedTube(keelPts, [0.012 * S, 0.018 * S, 0.020 * S, 0.020 * S, 0.020 * S, 0.018 * S, 0.012 * S], 28, 8, {
    profile: 'd_trim', aspect: 0.55, normalHint: [0, -1, 0]
  });
  const keelMesh = markNamedPart(makeMesh('kayak_keel_strip', keelGeo, matTrim));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const skegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.055 * S], [0.14 * S, 0.055 * S], [0.08 * S, -0.048 * S], [-0.11 * S, -0.048 * S]],
    0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const skegMesh = markNamedPart(makeMesh('kayak_skeg_fin', skegGeo, matTrim));
  skegMesh.position.set(0, 0.068 * S, -0.76 * L.halfL);
  animGroup.add(skegMesh);
  skegGeo.dispose();

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const railPts = [
      [sx * 0.026 * S, 0.345 * S, -L.halfL + 0.02 * S],
      [sx * 0.165 * S, 0.305 * S, -0.84 * L.halfL],
      [sx * 0.315 * S, 0.305 * S, -0.56 * L.halfL],
      [sx * 0.375 * S, L.deckY + 0.004 * S, 0],
      [sx * 0.285 * S, 0.315 * S, 0.56 * L.halfL],
      [sx * 0.145 * S, 0.325 * S, 0.84 * L.halfL],
      [sx * 0.024 * S, 0.375 * S, L.halfL - 0.02 * S]
    ];
    const railGeo = makeTaperedTube(railPts, 0.015 * S, 28, 8, {
      profile: 'd_trim', aspect: 0.85, normalHint: [sx, 0.2, 0]
    });
    const railMesh = makeMesh(`kayak_rub_rail_${tag}`, railGeo, matTrim);
    animGroup.add(railMesh);
    railGeo.dispose();
  }

  const coamingPts = [];
  const coamingCenterZ = (L.cockpitRearZ + L.cockpitFrontZ) * 0.5;
  const coamingHalfZ = (L.cockpitFrontZ - L.cockpitRearZ) * 0.5 + 0.018 * S;
  const coamingRx = L.cockpitHalfW + 0.018 * S;
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * Math.PI * 2;
    const x = Math.cos(ang) * coamingRx;
    const z = coamingCenterZ + Math.sin(ang) * coamingHalfZ;
    const y = L.deckY + 0.026 * S + Math.sin(ang) * 0.008 * S;
    coamingPts.push([x, y, z]);
  }
  const coamingGeo = makeTaperedTube(coamingPts, 0.028 * S, 32, 10, {
    closed: true, profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
  });
  const coamingMesh = markNamedPart(makeMesh('kayak_coaming_rim', coamingGeo, matTrim));
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  const bowCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.12 * S, 0.11 * S, 0.024 * S, 2, 2.4));
  const bowCap = makeMesh('kayak_bow_bumper', bowCapGeo, matTrim);
  bowCap.position.set(0, 0.30 * S, L.halfL - 0.03 * S);
  bowCap.rotation.x = -0.35;
  animGroup.add(bowCap);

  const sternCap = makeMesh('kayak_stern_bumper', bowCapGeo, matTrim);
  sternCap.position.set(0, 0.275 * S, -L.halfL + 0.03 * S);
  sternCap.rotation.x = 0.32;
  animGroup.add(sternCap);
  bowCapGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.024 * S, 0.009 * S, 1, 2.8));
  const padEyeGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
  for (const [hTag, hz, hy, dirZ] of [['bow', L.halfL - 0.12 * S, 0.352 * S, 1], ['stern', -L.halfL + 0.12 * S, 0.325 * S, -1]]) {
    const eye = makeMesh(`kayak_eye_${hTag}`, padEyeGeo, matMetal);
    eye.position.set(0, hy, hz);
    eye.rotation.x = Math.PI * 0.5;
    animGroup.add(eye);

    const cord = makeStrutBetween(`kayak_handle_cord_${hTag}`, [0, hy, hz], [0, hy + 0.018 * S, hz + dirZ * 0.065 * S], 0.005 * S, matLeather, { embed: 0.008 * S, parent: animGroup });
    const bar = makeMesh(`kayak_handle_${hTag}`, handleBarGeo, matTrim);
    bar.position.set(0, hy + 0.020 * S, hz + dirZ * 0.072 * S);
    animGroup.add(bar);
    void cord;
  }
  handleBarGeo.dispose();

  const slatGeo = makeRoundedBox(0.055 * S, 0.014 * S, (L.cockpitFrontZ - L.cockpitRearZ) * 0.72, 0.005 * S, 1, 2.6);
  for (const [sIdx, sx] of [-0.085 * S, 0, 0.085 * S].entries()) {
    const slat = makeMesh(`kayak_floor_slat_${sIdx + 1}`, slatGeo, matWood);
    slat.position.set(sx, L.cockpitFloorY + 0.012 * S, coamingCenterZ + 0.03 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const seatZ = L.cockpitRearZ + 0.24 * S;
  const seatPanGeo = makeRoundedBox(0.36 * S, 0.052 * S, 0.32 * S, 0.022 * S, 2, 2.3);
  const seatPan = markNamedPart(makeMesh('kayak_seat_cushion', seatPanGeo, matCloth));
  seatPan.position.set(0, L.cockpitFloorY + 0.036 * S, seatZ);
  animGroup.add(seatPan);
  seatPanGeo.dispose();

  const backrestGeo = makeCurvedPatch(0.34 * S, 0.22 * S, 0.036 * S, 1.45, 0.2, { segX: 12, segY: 6, oval: 0.25 });
  const backrest = markNamedPart(makeMesh('kayak_seat_backrest', backrestGeo, matCloth));
  backrest.position.set(0, L.cockpitFloorY + 0.165 * S, seatZ - 0.155 * S);
  backrest.rotation.x = -0.22;
  animGroup.add(backrest);
  backrestGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `kayak_backrest_strap_${tag}`,
      [sx * 0.155 * S, L.cockpitFloorY + 0.18 * S, seatZ - 0.12 * S],
      [sx * (L.cockpitHalfW + 0.006 * S), L.deckY - 0.04 * S, seatZ + 0.04 * S],
      0.010 * S,
      matLeather,
      { embed: 0.012 * S, parent: animGroup }
    );

    const footPegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.075 * S, 0.068 * S, 0.008 * S, 1, 2.8));
    const footPeg = makeMesh(`kayak_foot_brace_${tag}`, footPegGeo, matTrim);
    footPeg.position.set(sx * (L.cockpitHalfW - 0.038 * S), L.cockpitFloorY + 0.085 * S, L.cockpitFrontZ - 0.12 * S);
    animGroup.add(footPeg);
    footPegGeo.dispose();

    const thighPadGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.18 * S, 0.014 * S, 1, 2.5);
    const thighPad = makeMesh(`kayak_thigh_brace_${tag}`, thighPadGeo, matTrim);
    thighPad.position.set(sx * (L.cockpitHalfW - 0.012 * S), L.deckY - 0.012 * S, coamingCenterZ + 0.06 * S);
    animGroup.add(thighPad);
    thighPadGeo.dispose();
  }

  const hatchWellGeo = makeRecessedPanel(L.hatchW, L.hatchWellH, L.hatchD, 0.034 * S, L.hatchWellH * 0.72, 0.012 * S, { upAxis: '+y' });
  const hatchWell = markNamedPart(makeMesh('kayak_aft_hatch_well', hatchWellGeo, matTrim));
  hatchWell.position.set(0, L.hatchRimY - L.hatchWellH * 0.5, L.hatchCenterZ);
  animGroup.add(hatchWell);
  hatchWellGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchRimY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hatchLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.022 * S, 0.036 * S, L.hatchD + 0.022 * S, 0.014 * S, 2, 2.4, 0.94));
  const hatchLid = markNamedPart(makeMesh('kayak_hatch_lid', hatchLidGeo, matTrim));
  hatchLid.position.set(0, 0.018 * S, L.hatchD * 0.5);
  lidOffset.add(hatchLid);
  hatchLidGeo.dispose();

  const hatchLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.038 * S, 0.006 * S, 1, 2.8));
  const hatchLatch = makeMesh('kayak_hatch_latch', hatchLatchGeo, matMetal);
  hatchLatch.position.set(0, 0.006 * S, L.hatchD + 0.014 * S);
  lidOffset.add(hatchLatch);
  hatchLatchGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_kayak_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#232A32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E66E2E';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.68);
    ctx2d.lineTo(cx + r * 0.16, cy);
    ctx2d.lineTo(cx - r * 0.16, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.68);
    ctx2d.lineTo(cx + r * 0.16, cy);
    ctx2d.lineTo(cx - r * 0.16, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N', cx, cy - r * 0.72, w * 0.4);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('kayak_hatch_compass', hatchLid, matCompassDecal, [0.16 * S, 0.16 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const matBadgeDecal = makeCanvasDecal('mat_kayak_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252D36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.68);
    ctx2d.lineTo(66, h * 0.24);
    ctx2d.lineTo(104, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TRAILCRAFT', 114, h * 0.48, w - 130);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EXPEDITION', 114, h * 0.72, w - 130);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  for (const [bTag, bFace] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`kayak_flank_badge_${bTag}`, hullMesh, matBadgeDecal, [0.32 * S, 0.105 * S], {
      face: bFace,
      offsetUV: [bFace === '+x' ? -0.34 * L.halfL : 0.34 * L.halfL, 0.04 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.040 * S, 0.022 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const beaconBase = makeMesh('kayak_stern_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(0, L.deckY + 0.024 * S, L.beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(0.024 * S, 12, 8);
  const beaconLens = markNamedPart(makeMesh('kayak_stern_beacon_lens', beaconLensGeo, matGlow, false));
  beaconLens.position.set(0, L.deckY + 0.056 * S, L.beaconZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  if (hasCampingGear) {
    const hatchFloorY = L.hatchRimY - L.hatchWellH * 0.72;
    const thermosGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.034 * S, 0.015 * S], [0.034 * S, 0.115 * S],
      [0.024 * S, 0.132 * S], [0.026 * S, 0.155 * S], [0, 0.155 * S]
    ], 14);
    const thermos = markNamedPart(makeMesh('kayak_hatch_thermos', thermosGeo, matMetal));
    thermos.rotation.z = Math.PI * 0.5;
    thermos.rotation.y = 0.25;
    thermos.position.set(0.06 * S, hatchFloorY + 0.036 * S, L.hatchCenterZ - 0.03 * S);
    animGroup.add(thermos);
    thermosGeo.dispose();

    const mapRollGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.17 * S], [0, 0.17 * S]
    ], 12);
    const mapRoll = makeMesh('kayak_hatch_map_roll', mapRollGeo, matBlade);
    mapRoll.rotation.z = Math.PI * 0.5;
    mapRoll.rotation.y = -0.18;
    mapRoll.position.set(0.08 * S, hatchFloorY + 0.024 * S, L.hatchCenterZ + 0.055 * S);
    animGroup.add(mapRoll);
    mapRollGeo.dispose();

    const drybagGroup = makeGroup('kayak_foredeck_drybag');
    drybagGroup.position.set(0, L.deckY + 0.088 * S, L.drybagZ);
    drybagGroup.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(drybagGroup);

    const bagBodyGeo = makeRoundedBox(0.28 * S, 0.145 * S, 0.34 * S, 0.052 * S, 2, 2.3);
    const bagBody = markNamedPart(makeMesh('kayak_drybag_body', bagBodyGeo, matDrybag));
    drybagGroup.add(bagBody);
    bagBodyGeo.dispose();

    const bagCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.29 * S, 0.036 * S, 0.055 * S, 0.012 * S, 1, 2.6));
    const bagCollar = makeMesh('kayak_drybag_rolltop', bagCollarGeo, matTrim);
    bagCollar.position.set(0, 0.022 * S, 0.165 * S);
    drybagGroup.add(bagCollar);
    bagCollarGeo.dispose();

    const strapGeo = makeRoundedBox(0.298 * S, 0.156 * S, 0.028 * S, 0.008 * S, 1, 2.8);
    for (const [stIdx, sz] of [-0.075 * S, 0.065 * S].entries()) {
      const strap = makeMesh(`kayak_drybag_strap_${stIdx + 1}`, strapGeo, matLeather);
      strap.position.set(0, 0, sz);
      drybagGroup.add(strap);
    }
    strapGeo.dispose();

    const deckEyeOffsets = [
      [-0.22 * S, L.drybagZ - 0.16 * S],
      [0.22 * S, L.drybagZ - 0.16 * S],
      [-0.19 * S, L.drybagZ + 0.16 * S],
      [0.19 * S, L.drybagZ + 0.16 * S]
    ];
    for (const [eIdx, [ex, ez]] of deckEyeOffsets.entries()) {
      const dEye = makeMesh(`kayak_deck_eye_${eIdx + 1}`, padEyeGeo, matMetal);
      dEye.position.set(ex, L.deckY + 0.028 * S, ez);
      dEye.rotation.x = Math.PI * 0.5;
      animGroup.add(dEye);
    }

    const bungeeA = makeTaperedTube([
      [-0.22 * S, L.deckY + 0.030 * S, L.drybagZ - 0.16 * S],
      [0, L.deckY + 0.168 * S, L.drybagZ],
      [0.19 * S, L.deckY + 0.030 * S, L.drybagZ + 0.16 * S]
    ], 0.007 * S, 14, 6);
    animGroup.add(makeMesh('kayak_bungee_cord_1', bungeeA, matTrim));
    bungeeA.dispose();

    const bungeeB = makeTaperedTube([
      [0.22 * S, L.deckY + 0.030 * S, L.drybagZ - 0.16 * S],
      [0, L.deckY + 0.174 * S, L.drybagZ],
      [-0.19 * S, L.deckY + 0.030 * S, L.drybagZ + 0.16 * S]
    ], 0.007 * S, 14, 6);
    animGroup.add(makeMesh('kayak_bungee_cord_2', bungeeB, matTrim));
    bungeeB.dispose();

    const lanternGroup = makeGroup('kayak_bow_lantern');
    lanternGroup.position.set(0, L.deckY + 0.030 * S, L.lanternZ);
    animGroup.add(lanternGroup);

    const lBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern, 0.032 * S], [L.rLantern * 0.85, 0.042 * S], [0, 0.042 * S]
    ], 16);
    lanternGroup.add(markNamedPart(makeMesh('kayak_lantern_base', lBaseGeo, matMetal)));
    lBaseGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0.118 * S], [L.rLantern * 1.12, 0.118 * S], [L.rLantern * 0.72, 0.145 * S], [0.018 * S, 0.156 * S], [0, 0.156 * S]
    ], 16);
    lanternGroup.add(makeMesh('kayak_lantern_cap', lCapGeo, matMetal));
    lCapGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0.040 * S], [L.rLantern * 0.78, 0.040 * S], [L.rLantern * 0.86, 0.080 * S], [L.rLantern * 0.78, 0.120 * S], [0, 0.120 * S]
    ], 16);
    lanternGroup.add(makeMesh('kayak_lantern_globe', lGlassGeo, matGlass, false));
    lGlassGeo.dispose();

    const lCoreGeo = new THREE.SphereGeometry(L.rLantern * 0.42, 12, 8);
    const lCore = markNamedPart(makeMesh('kayak_lantern_core', lCoreGeo, matGlow, false));
    lCore.position.set(0, 0.080 * S, 0);
    lanternGroup.add(lCore);
    lCoreGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci / 3) * Math.PI * 2 + 0.3;
      const cx = Math.cos(ang) * L.rLantern * 0.94;
      const cz = Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(`kayak_lantern_bar_${ci + 1}`, [cx, 0.032 * S, cz], [cx, 0.122 * S, cz], 0.005 * S, matMetal, { embed: 0.008 * S, parent: lanternGroup });
    }

    const paddleX = -(L.beamHalf + 0.048 * S);
    const paddleY = L.deckY - 0.025 * S;
    const paddleHalfLen = Math.min(0.66 * L.halfL, 0.96 * S);
    const paddleGroup = makeGroup('kayak_paddle_assembly');
    paddleGroup.position.set(paddleX, paddleY, 0.02 * S);
    animGroup.add(paddleGroup);

    const shaftGeo = makeTaperedTube([[0, 0, -paddleHalfLen], [0, 0, paddleHalfLen]], L.rPaddleShaft, 14, 10);
    paddleGroup.add(markNamedPart(makeMesh('kayak_paddle_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const bladeShape = [
      [-0.026 * S, 0], [0.026 * S, 0], [0.072 * S, 0.14 * S],
      [0.068 * S, 0.34 * S], [0.028 * S, 0.40 * S], [-0.028 * S, 0.40 * S],
      [-0.068 * S, 0.34 * S], [-0.072 * S, 0.14 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeShape, 0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
    }));
    const bladeFwd = markNamedPart(makeMesh('kayak_paddle_blade_fwd', bladeGeo, matBlade));
    bladeFwd.rotation.x = Math.PI * 0.5;
    bladeFwd.rotation.y = 0.28;
    bladeFwd.position.set(0, 0, paddleHalfLen - 0.02 * S);
    paddleGroup.add(bladeFwd);

    const bladeAft = markNamedPart(makeMesh('kayak_paddle_blade_aft', bladeGeo, matBlade));
    bladeAft.rotation.x = -Math.PI * 0.5;
    bladeAft.rotation.y = -0.24;
    bladeAft.position.set(0, 0, -paddleHalfLen + 0.02 * S);
    paddleGroup.add(bladeAft);
    bladeGeo.dispose();

    const dripGeo = new THREE.TorusGeometry(L.rPaddleShaft * 1.45, 0.007 * S, 6, 12);
    for (const [dTag, dz] of [['fwd', paddleHalfLen - 0.09 * S], ['aft', -paddleHalfLen + 0.09 * S]]) {
      const drip = makeMesh(`kayak_paddle_drip_${dTag}`, dripGeo, matTrim);
      drip.position.set(0, 0, dz);
      paddleGroup.add(drip);
    }
    dripGeo.dispose();

    for (const [cIdx, cz] of [-0.32 * S, 0.36 * S].entries()) {
      makeStrutBetween(
        `kayak_paddle_clip_${cIdx + 1}`,
        [-(L.beamHalf - 0.025 * S), paddleY - 0.008 * S, cz],
        [paddleX, paddleY, cz],
        0.014 * S,
        matTrim,
        { embed: 0.018 * S, parent: animGroup }
      );
    }
  }
  padEyeGeo.dispose();

  addSocket('seat_point', animGroup, [0, L.cockpitFloorY + 0.068 * S, seatZ], [0, 0, 0], {
    accepts: ['character_rider', 'character_driver', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hatchRimY - L.hatchWellH * 0.45, L.hatchCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.036 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_kayak_hull',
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