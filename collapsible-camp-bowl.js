// Asset: collapsible_camp_bowl | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'collapsible_camp_bowl',
  name: 'Collapsible Camp Bowl',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'collapsible_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bowl', 'collapsible', 'cookware', 'silicone', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the camp bowl cavity for trail rations, stew, or small camp pickups',
    top_stack: 'Top center of the snap-on camp lid for stacking cups, tins, or small gear',
    slot_1: 'Side rim gear loop for clipping a camp spork, carabiner, or pack tether'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_pine',
      options: ['ranger_pine', 'sunset_ochre', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasCampKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    collapseAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Pine Camp Bowl',
      values: { colorway: 'ranger_pine', accentColor: '', bowlDiameter: 0.36, hasCampKit: true, collapseAmount: 0.0, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Flat-Packed Solo Bowl',
      values: { colorway: 'alpine_slate', accentColor: '', bowlDiameter: 0.28, hasCampKit: false, collapseAmount: 0.9, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Family Stew Camp Bowl',
      values: { colorway: 'sunset_ochre', accentColor: '', bowlDiameter: 0.46, hasCampKit: true, collapseAmount: 0.0, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night-Camp Glow Bowl',
      values: { colorway: 'alpine_slate', accentColor: '#00E5FF', bowlDiameter: 0.38, hasCampKit: true, collapseAmount: 0.0, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Half-Collapsed Empty Bowl',
      values: { colorway: 'sunset_ochre', accentColor: '#FF9E2C', bowlDiameter: 0.42, hasCampKit: false, collapseAmount: 0.5, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'enamel_camp_mug',
    'portable_camp_stove',
    'insulated_trail_thermos',
    'folding_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_pine', 'sunset_ochre', 'alpine_slate'], 'ranger_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.28, 0.48, 0.36);
  const hasCampKit = options.hasCampKit !== undefined ? Boolean(options.hasCampKit) : true;
  const collapseAmount = clamp(options.collapseAmount, 0.0, 1.0, 0.0);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasCampKit, collapseAmount, openAmount, nightMode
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
    ranger_pine:  { silicone: '#3B8C5A', siliconeAlt: '#2E6F46', base: '#3A414A', metal: '#C2CDD8', carabiner: '#D4A24C', leather: '#7A4E2A', lidTint: '#CFE9F2', beacon: '#FF9E2C' },
    sunset_ochre: { silicone: '#D96B2B', siliconeAlt: '#B5531F', base: '#463A34', metal: '#C8CFD6', carabiner: '#3B8C5A', leather: '#5E3B22', lidTint: '#F4E2CC', beacon: '#FF9E2C' },
    alpine_slate: { silicone: '#3A6FA6', siliconeAlt: '#2B5582', base: '#2F3640', metal: '#B8C4D0', carabiner: '#C93B4B', leather: '#5A3A22', lidTint: '#C8E6F5', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_pine;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const carabinerHex = resolveHex(accentColor, pal.carabiner);

  const S = bowlDiameter / 0.36;
  const rRim = bowlDiameter * 0.5;
  const rBase = rRim * 0.66;
  const rT1 = rRim * 0.77;
  const rT2 = rRim * 0.885;
  const rLid = rRim * 1.025;
  const wallThick = 0.011 * S;
  const baseH = 0.032 * S;
  const tierH = 0.044 * S;
  const rimH = 0.022 * S;
  const lidRimH = 0.016 * S;
  const lidDomeH = 0.024 * S;
  const hingeOut = 0.012 * S;

  const midRestY = baseH + tierH * 0.86;
  const midSlideMax = tierH * 0.68;
  const midDropY = -collapseAmount * midSlideMax;

  const rimRestY = baseH + tierH * 1.72;
  const rimSlideMax = tierH * 1.36;
  const rimDropY = -collapseAmount * rimSlideMax;

  const activeWallH = (rimRestY + rimDropY) - baseH;
  const latheSeg = lodSeg(32, 18);

  const L = strictLayout({
    S, rRim, rBase, rT1, rT2, rLid, wallThick,
    baseH, tierH, rimH, lidRimH, lidDomeH, hingeOut,
    midRestY, midSlideMax, midDropY,
    rimRestY, rimSlideMax, rimDropY,
    activeWallH, latheSeg
  });

  const matSilicone = makeMat('mat_bowl_silicone', 'primary_surface', {
    color: pal.silicone, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matSiliconeAlt = makeMat('mat_bowl_silicone_alt', 'primary_surface', {
    color: pal.siliconeAlt, roughness: 0.60, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matBase = makeMat('mat_bowl_base', 'secondary_trim', {
    color: pal.base, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.25
  });
  const matSteel = makeMat('mat_rim_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCarabiner = makeMat('mat_carabiner', 'metal_hardware', {
    color: carabinerHex, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_tab', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matLidGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: pal.lidTint, roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matStewBroth = makeMat('mat_stew_broth', 'organic_skin', {
    color: '#B85A26', roughness: 0.18, metalness: 0.04
  });
  const matVegCarrot = makeMat('mat_veg_carrot', 'cloth_accent', {
    color: '#E67A2E', roughness: 0.66, metalness: 0.02
  });
  const matVegHerb = makeMat('mat_veg_herb', 'cloth_accent', {
    color: '#4F9E42', roughness: 0.72, metalness: 0.02
  });
  const matBeacon = makeMat('mat_glow_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_pine;
    const bHex = rHex(applied.accentColor, p.beacon);
    const cHex = rHex(applied.accentColor, p.carabiner);
    if (matByName.mat_bowl_silicone) matByName.mat_bowl_silicone.color.set(p.silicone);
    if (matByName.mat_bowl_silicone_alt) matByName.mat_bowl_silicone_alt.color.set(p.siliconeAlt);
    if (matByName.mat_bowl_base) matByName.mat_bowl_base.color.set(p.base);
    if (matByName.mat_rim_steel) matByName.mat_rim_steel.color.set(p.metal);
    if (matByName.mat_carabiner) matByName.mat_carabiner.color.set(cHex);
    if (matByName.mat_leather_tab) matByName.mat_leather_tab.color.set(p.leather);
    if (matByName.mat_lid_glass) matByName.mat_lid_glass.color.set(p.lidTint);
    if (matByName.mat_glow_beacon) {
      matByName.mat_glow_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_glow_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_glow_beacon, bHex, 1.35);
    }
  });

  const baseProfile = [
    [0, 0.004 * S],
    [L.rBase * 0.78, 0.004 * S],
    [L.rBase * 0.84, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.02, 0.008 * S],
    [L.rBase * 1.04, L.baseH * 0.72],
    [L.rBase * 1.00, L.baseH],
    [L.rBase * 0.91, L.baseH],
    [L.rBase * 0.89, L.baseH * 0.64],
    [0, L.baseH * 0.64]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, L.latheSeg));
  const baseMesh = markNamedPart(makeMesh('bowl_base_disc', baseGeo, matBase));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footRingProfile = [
    [L.rBase * 0.82, 0],
    [L.rBase * 0.97, 0],
    [L.rBase * 0.99, 0.007 * S],
    [L.rBase * 0.84, 0.007 * S],
    [L.rBase * 0.82, 0]
  ];
  const footRingGeo = makeLatheProfile(footRingProfile, L.latheSeg);
  const footRing = makeMesh('bowl_antislip_foot', footRingGeo, matSiliconeAlt);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const innerBoardGeo = makeLatheProfile([
    [0, L.baseH * 0.60],
    [L.rBase * 0.86, L.baseH * 0.60],
    [L.rBase * 0.88, L.baseH * 0.76],
    [0, L.baseH * 0.76]
  ], L.latheSeg);
  const innerBoard = makeMesh('bowl_inner_cutting_plate', innerBoardGeo, matSteel);
  animGroup.add(innerBoard);
  innerBoardGeo.dispose();

  const makeAccordionTierGeo = (rBotOuter, rTopOuter, h, thick) => {
    const rBotIn = rBotOuter - thick;
    const rTopIn = rTopOuter - thick;
    const midY = h * 0.5;
    const rMidOut = (rBotOuter + rTopOuter) * 0.5 + thick * 0.35;
    const rMidIn = (rBotIn + rTopIn) * 0.5 + thick * 0.18;
    const pts = [
      [rBotIn, 0],
      [rBotOuter, 0],
      [rBotOuter + thick * 0.12, h * 0.18],
      [rMidOut, midY],
      [rTopOuter + thick * 0.10, h * 0.84],
      [rTopOuter, h],
      [rTopIn, h],
      [rTopIn + thick * 0.08, h * 0.82],
      [rMidIn, midY],
      [rBotIn + thick * 0.08, h * 0.18],
      [rBotIn, 0]
    ];
    return makeLatheProfile(pts, L.latheSeg);
  };

  const tier1Geo = makeAccordionTierGeo(L.rBase * 1.02, L.rT1, L.tierH, L.wallThick);
  const tier1Mesh = markNamedPart(makeMesh('bowl_silicone_tier_1', tier1Geo, matSilicone));
  tier1Mesh.position.set(0, L.baseH * 0.78, 0);
  animGroup.add(tier1Mesh);
  tier1Geo.dispose();

  const tier1BeadGeo = new THREE.TorusGeometry(L.rT1 - L.wallThick * 0.35, L.wallThick * 0.38, 8, L.latheSeg);
  const tier1Bead = makeMesh('bowl_flex_bead_1', tier1BeadGeo, matSiliconeAlt);
  tier1Bead.rotation.x = Math.PI * 0.5;
  tier1Bead.position.set(0, L.baseH * 0.78 + L.tierH, 0);
  animGroup.add(tier1Bead);
  tier1BeadGeo.dispose();

  const tierMidPivot = markNamedPart(mountPivotAtLocal('tier_mid_pivot', animGroup, [0, L.midRestY, 0], {
    role: 'collapsible_tier_mid',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.midSlideMax, 0] },
    defaultOpenRatio: collapseAmount
  }));
  const tierMidOffset = makeOffsetGroup(tierMidPivot, 'tier_mid_offset', { pos: [0, L.midDropY, 0] });

  const tier2Geo = makeAccordionTierGeo(L.rT1 + 0.004 * S, L.rT2, L.tierH, L.wallThick);
  const tier2Mesh = markNamedPart(makeMesh('bowl_silicone_tier_2', tier2Geo, matSiliconeAlt));
  tierMidOffset.add(tier2Mesh);
  tier2Geo.dispose();

  const tier2BeadGeo = new THREE.TorusGeometry(L.rT2 - L.wallThick * 0.35, L.wallThick * 0.38, 8, L.latheSeg);
  const tier2Bead = makeMesh('bowl_flex_bead_2', tier2BeadGeo, matSilicone);
  tier2Bead.rotation.x = Math.PI * 0.5;
  tier2Bead.position.set(0, L.tierH, 0);
  tierMidOffset.add(tier2Bead);
  tier2BeadGeo.dispose();

  const bowlRimPivot = markNamedPart(mountPivotAtLocal('bowl_rim_pivot', animGroup, [0, L.rimRestY, 0], {
    role: 'collapsible_rim_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.rimSlideMax, 0] },
    defaultOpenRatio: collapseAmount
  }));
  const bowlRimOffset = makeOffsetGroup(bowlRimPivot, 'bowl_rim_offset', { pos: [0, L.rimDropY, 0] });

  const tier3Geo = makeAccordionTierGeo(L.rT2 + 0.004 * S, L.rRim * 0.985, L.tierH * 0.82, L.wallThick);
  const tier3Mesh = markNamedPart(makeMesh('bowl_silicone_tier_3', tier3Geo, matSilicone));
  bowlRimOffset.add(tier3Mesh);
  tier3Geo.dispose();

  const rimY0 = L.tierH * 0.72;
  const rimProfile = [
    [L.rRim - L.wallThick * 1.15, rimY0],
    [L.rRim + 0.008 * S, rimY0],
    [L.rRim + 0.013 * S, rimY0 + L.rimH * 0.45],
    [L.rRim + 0.010 * S, rimY0 + L.rimH],
    [L.rRim - L.wallThick * 0.95, rimY0 + L.rimH],
    [L.rRim - L.wallThick * 1.25, rimY0 + L.rimH * 0.55],
    [L.rRim - L.wallThick * 1.15, rimY0]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, L.latheSeg));
  const rimMesh = markNamedPart(makeMesh('bowl_rigid_rim', rimGeo, matSteel));
  bowlRimOffset.add(rimMesh);
  rimGeo.dispose();

  const rimTopY = rimY0 + L.rimH;

  const frontLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  const frontLatch = markNamedPart(makeMesh('bowl_front_latch', frontLatchGeo, matBase));
  frontLatch.position.set(0, rimY0 + L.rimH * 0.52, L.rRim + 0.012 * S);
  bowlRimOffset.add(frontLatch);
  frontLatchGeo.dispose();

  const beaconGeo = makeRoundedBox(0.030 * S, 0.010 * S, 0.009 * S, 0.003 * S, 1, 2.2);
  const beaconMesh = markNamedPart(makeMesh('bowl_night_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, rimY0 + L.rimH * 0.52, L.rRim + 0.023 * S);
  bowlRimOffset.add(beaconMesh);
  beaconGeo.dispose();

  const rearLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.024 * S, 0.038 * S], [-0.024 * S, 0.038 * S]],
    0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearLug = markNamedPart(makeMesh('bowl_rear_hang_lug', rearLugGeo, matBase));
  rearLug.position.set(0, rimY0 + L.rimH * 0.38, -L.rRim - 0.002 * S);
  rearLug.rotation.y = Math.PI;
  bowlRimOffset.add(rearLug);
  rearLugGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 8, 16);
  const grommet = makeMesh('bowl_rear_grommet', grommetGeo, matSteel);
  grommet.rotation.x = Math.PI * 0.5;
  grommet.position.set(0, rimY0 + L.rimH * 0.45, -L.rRim - 0.022 * S);
  bowlRimOffset.add(grommet);
  grommetGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const kn = makeMesh(`bowl_hinge_knuckle_${sideTag}`, knuckleGeo, matBase);
    kn.position.set(sx * 0.034 * S, rimTopY - 0.002 * S, -L.rRim - L.hingeOut * 0.85);
    bowlRimOffset.add(kn);
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.092 * S, 10);
  const hingePin = makeMesh('bowl_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, rimTopY, -L.rRim - L.hingeOut);
  bowlRimOffset.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', bowlRimOffset, [0, rimTopY, -L.rRim - L.hingeOut], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });
  const lidCenterZ = L.rRim + L.hingeOut;

  const lidSealProfile = [
    [L.rLid - 0.024 * S, 0],
    [L.rLid, 0],
    [L.rLid + 0.004 * S, L.lidRimH * 0.52],
    [L.rLid - 0.004 * S, L.lidRimH],
    [L.rLid - 0.024 * S, L.lidRimH],
    [L.rLid - 0.026 * S, L.lidRimH * 0.5],
    [L.rLid - 0.024 * S, 0]
  ];
  const lidSealGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidSealProfile, L.latheSeg));
  const lidSeal = markNamedPart(makeMesh('bowl_lid_seal_ring', lidSealGeo, matSiliconeAlt));
  lidSeal.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidSeal);
  lidSealGeo.dispose();

  const lidDomeProfile = [
    [0, L.lidDomeH],
    [L.rLid * 0.52, L.lidDomeH],
    [L.rLid * 0.78, L.lidDomeH * 0.88],
    [L.rLid - 0.022 * S, L.lidRimH * 0.78],
    [L.rLid - 0.022 * S, L.lidRimH * 0.44],
    [L.rLid * 0.76, L.lidDomeH * 0.62],
    [L.rLid * 0.50, L.lidDomeH * 0.72],
    [0, L.lidDomeH * 0.72]
  ];
  const lidDomeGeo = makeLatheProfile(lidDomeProfile, L.latheSeg);
  const lidDome = markNamedPart(makeMesh('bowl_lid_dome', lidDomeGeo, matLidGlass, false));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  const lidHingeLeaf = makeMesh('bowl_lid_hinge_leaf', lidStrapGeo, matBase);
  lidHingeLeaf.position.set(0, L.lidRimH * 0.45, 0.006 * S);
  lidOffset.add(lidHingeLeaf);
  lidStrapGeo.dispose();

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const lidClasp = markNamedPart(makeMesh('bowl_lid_front_clasp', lidClaspGeo, matSilicone));
  lidClasp.position.set(0, L.lidRimH * 0.12, lidCenterZ + L.rLid + 0.004 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.009 * S, L.rLid * 0.68, 0.004 * S, 1, 2.4));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rib = makeMesh(`bowl_lid_grip_rib_${sideTag}`, lidRibGeo, matBase);
    rib.position.set(sx * L.rLid * 0.58, L.lidDomeH * 0.88, lidCenterZ);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const ventTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.2));
  const ventTab = markNamedPart(makeMesh('bowl_lid_vent_slider', ventTabGeo, matCarabiner));
  ventTab.position.set(0, L.lidDomeH + 0.003 * S, lidCenterZ + L.rLid * 0.36);
  lidOffset.add(ventTab);
  ventTabGeo.dispose();

  const matTrailDecal = makeCanvasDecal('mat_lid_trail_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E3A36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6ECE8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.60);
    ctx2d.lineTo(w * 0.44, h * 0.28);
    ctx2d.lineTo(w * 0.58, h * 0.48);
    ctx2d.lineTo(w * 0.66, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP 750ML', w * 0.5, h * 0.78, w * 0.66);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

  const badgePlateGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 0.32, 0],
    [L.rLid * 0.33, 0.005 * S],
    [0, 0.005 * S]
  ], 24);
  const badgePlate = makeMesh('bowl_lid_badge_plate', badgePlateGeo, matBase);
  badgePlate.position.set(0, L.lidDomeH - 0.001 * S, lidCenterZ - L.rLid * 0.06);
  lidOffset.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('bowl_lid_emblem_decal', badgePlate, matTrailDecal, [L.rLid * 0.58, L.rLid * 0.58], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  if (hasCampKit) {
    if (collapseAmount < 0.65) {
      const stewY = L.baseH + Math.max(0.018 * S, L.activeWallH * 0.42);
      const rStew = L.rBase * 0.94 + (L.rT2 - L.rBase) * 0.42 * (1 - collapseAmount);
      const stewGeo = makeLatheProfile([
        [0, 0],
        [rStew * 0.96, 0],
        [rStew, 0.010 * S],
        [rStew * 0.88, 0.016 * S],
        [0, 0.018 * S]
      ], L.latheSeg);
      const stewMesh = markNamedPart(makeMesh('bowl_camp_stew', stewGeo, matStewBroth));
      stewMesh.position.set(0, stewY, 0);
      animGroup.add(stewMesh);
      stewGeo.dispose();

      const chunkGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.95, seed: 11 });
      const herbGeo = makeRoundedBox(0.018 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.0);
      const toppings = [
        [-0.042, 0.025, true, 0.4],
        [0.036, -0.022, true, 1.1],
        [-0.012, -0.045, true, 2.0],
        [0.048, 0.034, false, 0.7],
        [-0.046, -0.016, false, 1.8],
        [0.006, 0.040, false, 2.5]
      ];
      for (const [ti, [tx, tz, isCarrot, rotY]] of toppings.entries()) {
        const piece = makeMesh(`bowl_stew_topping_${ti + 1}`, isCarrot ? chunkGeo : herbGeo, isCarrot ? matVegCarrot : matVegHerb);
        piece.position.set(tx * S, stewY + 0.015 * S, tz * S);
        piece.rotation.set(0.15, rotY, 0.1);
        animGroup.add(piece);
      }
      chunkGeo.dispose();
      herbGeo.dispose();
    }

    const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.4));
    const sideLugL = makeMesh('bowl_gear_lug_l', sideLugGeo, matBase);
    sideLugL.position.set(L.rRim + 0.012 * S, rimY0 + L.rimH * 0.5, 0);
    bowlRimOffset.add(sideLugL);
    sideLugGeo.dispose();

    const carabinerPts = [
      [0, 0.020 * S, 0],
      [0.024 * S, 0.016 * S, 0],
      [0.036 * S, 0, 0],
      [0.024 * S, -0.016 * S, 0],
      [0, -0.020 * S, 0],
      [-0.006 * S, 0, 0]
    ];
    const carabinerGeo = makeTaperedTube(carabinerPts, 0.0048 * S, 20, 8, { closed: true, profile: 'round' });
    const carabiner = markNamedPart(makeMesh('bowl_side_carabiner', carabinerGeo, matCarabiner));
    carabiner.position.set(L.rRim + 0.022 * S, rimY0 + L.rimH * 0.5, 0);
    carabiner.rotation.x = 0.28;
    bowlRimOffset.add(carabiner);
    carabinerGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.007 * S, 0.042 * S, 0.003 * S, 1, 2.2));
    const strap = makeMesh('bowl_leather_hang_tag', strapGeo, matLeather);
    strap.position.set(L.rRim + 0.056 * S, rimY0 + L.rimH * 0.42, 0.012 * S);
    strap.rotation.set(0.32, 0.25, -0.45);
    bowlRimOffset.add(strap);
    strapGeo.dispose();

    const keeperGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 16);
    const keeper = makeMesh('bowl_spork_keeper_r', keeperGeo, matSiliconeAlt);
    keeper.rotation.y = Math.PI * 0.5;
    keeper.position.set(-L.rRim - 0.014 * S, rimY0 + L.rimH * 0.5, 0.020 * S);
    bowlRimOffset.add(keeper);
    keeperGeo.dispose();

    const sporkGroup = markNamedPart(K.makeGroup('camp_titanium_spork'));
    sporkGroup.position.set(-L.rRim - 0.022 * S, rimY0 + L.rimH * 0.54, 0.010 * S);
    sporkGroup.rotation.set(0.10, 0.04, 0.06);
    bowlRimOffset.add(sporkGroup);

    const sporkHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.005 * S, 0.145 * S, 0.0022 * S, 1, 2.4));
    const sporkHandle = makeMesh('spork_handle', sporkHandleGeo, matSteel);
    sporkHandle.position.set(0, 0, -0.025 * S);
    sporkGroup.add(sporkHandle);
    sporkHandleGeo.dispose();

    const sporkHeadGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.92, scaleY: 0.28, scaleZ: 1.48, seed: 3 });
    const sporkHead = makeMesh('spork_spoon_head', sporkHeadGeo, matSteel);
    sporkHead.position.set(0, 0.003 * S, 0.068 * S);
    sporkGroup.add(sporkHead);
    sporkHeadGeo.dispose();

    const tineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.004 * S, 0.0035 * S, 0.018 * S, 0.0012 * S, 1, 2.0));
    for (const [ti, tx] of [[-0.008, -0.008], [0, 0], [0.008, 0.008]].entries()) {
      const tine = makeMesh(`spork_tine_${ti + 1}`, tineGeo, matSteel);
      tine.position.set(tx[0] * S, 0.004 * S, 0.098 * S);
      sporkGroup.add(tine);
    }
    tineGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.baseH + Math.max(0.016 * S, L.activeWallH * 0.45), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', bowlRimOffset, [L.rRim + 0.024 * S, rimY0 + L.rimH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_collapsible_camp_bowl',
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