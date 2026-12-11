// Asset: ship_porthole_window | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Nautical brass ship porthole with articulated hinged glass sash, dog clamps, and storm grille.
// Aligns wall-back (+Z outward) with zeroed hinge_mechanism rig and day/night cabin glow.

export const meta = {
  id: 'ship_porthole_window',
  name: 'Ship Porthole Window',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_window', 'nautical_prop', 'customizable_colorway'],
  sceneTags: ['ship', 'window', 'porthole', 'nautical', 'maritime', 'brass', 'cabin', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed porthole tunnel for ambient cabin VFX or small relics',
    window_sill: 'Lower outer flange apron for hanging lanterns, rope coils, or nautical props',
    wall_mount: 'Rear bulkhead mounting plane facing into the ship hull'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'naval_iron', 'copper_patina']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portholeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    boltCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasStormGrille: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Brass Porthole',
      values: { colorway: 'aged_brass', accentColor: '', portholeRadius: 0.36, boltCount: 8, hasStormGrille: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cabin Porthole',
      values: { colorway: 'naval_iron', accentColor: '', portholeRadius: 0.26, boltCount: 6, hasStormGrille: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Captain Porthole',
      values: { colorway: 'copper_patina', accentColor: '', portholeRadius: 0.48, boltCount: 12, hasStormGrille: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Porthole',
      values: { colorway: 'aged_brass', accentColor: '#FF9E2C', portholeRadius: 0.38, boltCount: 8, hasStormGrille: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Unbarred Galley Window',
      values: { colorway: 'naval_iron', accentColor: '#00E5FF', portholeRadius: 0.42, boltCount: 10, hasStormGrille: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_ship_lantern',
    'wooden_ship_wheel',
    'coiled_deck_rope',
    'nautical_life_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'naval_iron', 'copper_patina'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portholeRadius = clamp(options.portholeRadius, 0.26, 0.48, 0.36);
  const boltCount = clampInt(options.boltCount, 6, 12, 8);
  const hasStormGrille = options.hasStormGrille !== undefined ? Boolean(options.hasStormGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, portholeRadius, boltCount, hasStormGrille, openAmount, nightMode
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
    aged_brass:    { metal: '#D4A24C', hardware: '#464C56', wood: '#8B5A32', gasket: '#2E333B', glass: '#8FD3F4', glow: '#FF9E2C' },
    naval_iron:    { metal: '#6E7A88', hardware: '#333942', wood: '#5E4634', gasket: '#252930', glass: '#7CC6EB', glow: '#00E5FF' },
    copper_patina: { metal: '#B86E4B', hardware: '#3E5A58', wood: '#6E4726', gasket: '#2B3332', glass: '#8CE0D4', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = portholeRadius / 0.36;
  const rGlass = portholeRadius * 0.72;
  const rSashOuter = portholeRadius * 0.90;
  const rFlangeOuter = portholeRadius * 1.16;
  const rBoltRing = portholeRadius * 1.03;
  const rHullPlinth = portholeRadius * 1.24;
  const rHinge = rSashOuter + 0.028 * S;
  const zHinge = 0.088 * S;
  const zRear = -0.075 * S;
  const zFlangeFront = 0.048 * S;
  const zSeatFront = 0.068 * S;
  const segRadial = lodSeg(32, 18);
  const segSmall = lodSeg(12, 8);

  const L = strictLayout({
    S, portholeRadius, boltCount, hasStormGrille,
    rGlass, rSashOuter, rFlangeOuter, rBoltRing, rHullPlinth,
    rHinge, zHinge, zRear, zFlangeFront, zSeatFront,
    segRadial, segSmall
  });

  const matBrass = makeMat('mat_porthole_brass', 'primary_surface', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_porthole_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_porthole_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matGasket = makeMat('mat_porthole_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_porthole_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_porthole_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_porthole_brass) matByName.mat_porthole_brass.color.set(p.metal);
    if (matByName.mat_porthole_hardware) matByName.mat_porthole_hardware.color.set(p.hardware);
    if (matByName.mat_porthole_wood) matByName.mat_porthole_wood.color.set(p.wood);
    if (matByName.mat_porthole_gasket) matByName.mat_porthole_gasket.color.set(p.gasket);
    if (matByName.mat_porthole_glass) matByName.mat_porthole_glass.color.set(p.glass);
    if (matByName.mat_porthole_glow) {
      matByName.mat_porthole_glow.color.set(gHex);
      setDayEmissive(matByName.mat_porthole_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_porthole_glow, gHex, 1.45);
    }
  });

  // 1. Rear bulkhead gasket & wooden hull mounting plinth (detailed back_34)
  const rearGasketGeo = makeLatheProfile([
    [L.rGlass - 0.012 * S, L.zRear],
    [L.rHullPlinth - 0.016 * S, L.zRear],
    [L.rHullPlinth - 0.010 * S, L.zRear + 0.008 * S],
    [L.rHullPlinth - 0.010 * S, L.zRear + 0.024 * S],
    [L.rGlass - 0.012 * S, L.zRear + 0.024 * S],
    [L.rGlass - 0.012 * S, L.zRear]
  ], L.segRadial);
  const rearGasket = markNamedPart(makeMesh('porthole_rear_gasket', rearGasketGeo, matGasket));
  rearGasket.rotation.x = Math.PI * 0.5;
  animGroup.add(rearGasket);
  rearGasketGeo.dispose();

  const hullPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rGlass - 0.014 * S, -0.056 * S],
    [L.rHullPlinth - 0.014 * S, -0.056 * S],
    [L.rHullPlinth, -0.044 * S],
    [L.rHullPlinth, 0.002 * S],
    [L.rHullPlinth - 0.016 * S, 0.014 * S],
    [L.rGlass - 0.014 * S, 0.014 * S],
    [L.rGlass - 0.014 * S, -0.056 * S]
  ], L.segRadial));
  const hullPlinth = markNamedPart(makeMesh('porthole_hull_plinth', hullPlinthGeo, matWood));
  hullPlinth.rotation.x = Math.PI * 0.5;
  animGroup.add(hullPlinth);
  hullPlinthGeo.dispose();

  // 2. Main stepped brass outer flange & hollow inner tunnel sleeve
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rGlass, -0.064 * S],
    [L.rGlass + 0.028 * S, -0.064 * S],
    [L.rGlass + 0.028 * S, 0.008 * S],
    [L.rFlangeOuter - 0.012 * S, 0.008 * S],
    [L.rFlangeOuter, 0.018 * S],
    [L.rFlangeOuter, L.zFlangeFront - 0.010 * S],
    [L.rFlangeOuter - 0.014 * S, L.zFlangeFront],
    [L.rSashOuter + 0.018 * S, L.zFlangeFront],
    [L.rSashOuter + 0.014 * S, L.zSeatFront - 0.006 * S],
    [L.rSashOuter + 0.006 * S, L.zSeatFront],
    [L.rGlass + 0.006 * S, L.zSeatFront],
    [L.rGlass, L.zSeatFront - 0.006 * S],
    [L.rGlass, -0.064 * S]
  ], L.segRadial));
  const outerFlange = markNamedPart(makeMesh('porthole_outer_flange', flangeGeo, matBrass));
  outerFlange.rotation.x = Math.PI * 0.5;
  animGroup.add(outerFlange);
  flangeGeo.dispose();

  // 3. Recessed interior cabin backing & localized night glow ring
  const cabinBackGeo = makeLatheProfile([
    [0, -0.052 * S],
    [L.rGlass + 0.010 * S, -0.052 * S],
    [L.rGlass + 0.010 * S, -0.028 * S],
    [0, -0.028 * S]
  ], L.segRadial);
  const cabinBacking = markNamedPart(makeMesh('porthole_cabin_backing', cabinBackGeo, matWood));
  cabinBacking.rotation.x = Math.PI * 0.5;
  animGroup.add(cabinBacking);
  cabinBackGeo.dispose();

  const cabinGlowGeo = makeLatheProfile([
    [L.rGlass - 0.022 * S, -0.025 * S],
    [L.rGlass + 0.003 * S, -0.025 * S],
    [L.rGlass + 0.003 * S, -0.011 * S],
    [L.rGlass - 0.022 * S, -0.011 * S],
    [L.rGlass - 0.022 * S, -0.025 * S]
  ], L.segRadial);
  const cabinGlowRing = markNamedPart(makeMesh('porthole_cabin_glow_ring', cabinGlowGeo, matGlow, false));
  cabinGlowRing.rotation.x = Math.PI * 0.5;
  animGroup.add(cabinGlowRing);
  cabinGlowGeo.dispose();

  // 4. Front rubber weatherseal gasket on flange seat
  const innerGasketGeo = makeLatheProfile([
    [L.rGlass + 0.005 * S, L.zSeatFront - 0.004 * S],
    [L.rSashOuter - 0.008 * S, L.zSeatFront - 0.004 * S],
    [L.rSashOuter - 0.012 * S, L.zSeatFront + 0.010 * S],
    [L.rGlass + 0.009 * S, L.zSeatFront + 0.010 * S],
    [L.rGlass + 0.005 * S, L.zSeatFront - 0.004 * S]
  ], L.segRadial);
  const innerGasket = markNamedPart(makeMesh('porthole_inner_gasket', innerGasketGeo, matGasket));
  innerGasket.rotation.x = Math.PI * 0.5;
  animGroup.add(innerGasket);
  innerGasketGeo.dispose();

  // 5. Flange perimeter hex bolts (front) & clamping locknuts (rear)
  const hexPts = [];
  const rBolt = 0.019 * S;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * rBolt, Math.sin(a) * rBolt]);
  }
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const rearNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const washerGeo = makeLatheProfile([
    [0, 0],
    [0.025 * S, 0],
    [0.025 * S, 0.006 * S],
    [0, 0.006 * S]
  ], L.segSmall);

  for (let i = 0; i < L.boltCount; i++) {
    const ang = (i / L.boltCount) * Math.PI * 2 + Math.PI / L.boltCount;
    const bx = Math.cos(ang) * L.rBoltRing;
    const by = Math.sin(ang) * L.rBoltRing;

    const bolt = makeMesh(`porthole_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, by, L.zFlangeFront + 0.006 * S);
    bolt.rotation.z = ang;
    animGroup.add(bolt);

    const washer = makeMesh(`porthole_washer_${i + 1}`, washerGeo, matBrass);
    washer.position.set(bx, by, L.zFlangeFront - 0.001 * S);
    washer.rotation.x = Math.PI * 0.5;
    animGroup.add(washer);

    const rearNut = makeMesh(`porthole_rear_nut_${i + 1}`, rearNutGeo, matHardware);
    rearNut.position.set(bx, by, L.zRear - 0.003 * S);
    rearNut.rotation.z = ang;
    animGroup.add(rearNut);
  }
  boltGeo.dispose();
  rearNutGeo.dispose();
  washerGeo.dispose();

  // 6. Overhead bulkhead pilot lamp (mounted strictly above y > rSashOuter + 0.032*S for zero hinge sweep clip)
  const lampY = L.rFlangeOuter - 0.012 * S;
  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.062 * S, 0.072 * S, 0.018 * S, 2, 2.5));
  const lampHood = markNamedPart(makeMesh('porthole_pilot_lamp_hood', lampHoodGeo, matBrass));
  lampHood.position.set(0, lampY, L.zFlangeFront + 0.018 * S);
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampLensGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.020 * S, 0.014 * S],
    [0.010 * S, 0.022 * S],
    [0, 0.024 * S]
  ], L.segSmall);
  const lampLens = markNamedPart(makeMesh('porthole_pilot_lamp_lens', lampLensGeo, matGlow, false));
  lampLens.rotation.x = Math.PI * 0.5;
  lampLens.position.set(0, lampY - 0.004 * S, L.zFlangeFront + 0.046 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 7. Bottom builder's nameplate + unobstructed maritime canvas decal (strictly below -rSashOuter)
  const plateY = -(L.rFlangeOuter - 0.020 * S);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.058 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const nameplate = markNamedPart(makeMesh('porthole_nameplate', plateGeo, matBrass));
  nameplate.position.set(0, plateY, L.zFlangeFront + 0.006 * S);
  animGroup.add(nameplate);
  plateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_porthole_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332515';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F5D47A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S.S. MARINER', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('porthole_nameplate_decal', nameplate, matNameplateDecal, [0.165 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Flange-side hinge knuckles & vertical brass hinge pin on -X
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.058 * S, 0.010 * S, 2, 2.4));
  for (const [kTag, ky] of [['top', 0.054 * S], ['bot', -0.054 * S]]) {
    const knuckle = makeMesh(`porthole_hinge_knuckle_${kTag}`, knuckleGeo, matBrass);
    knuckle.position.set(-L.rHinge + 0.006 * S, ky, L.zHinge - 0.016 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.092 * S],
    [0.018 * S, -0.088 * S],
    [0.012 * S, -0.076 * S],
    [0.012 * S, 0.076 * S],
    [0.018 * S, 0.088 * S],
    [0, 0.092 * S]
  ], L.segSmall));
  const hingePin = markNamedPart(makeMesh('porthole_hinge_pin', pinGeo, matHardware));
  hingePin.position.set(-L.rHinge, 0, L.zHinge);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 9. Twin right-side (+X) dog-clamp locking assemblies mounted on outer flange
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.034 * S, 0.056 * S, 0.008 * S, 2, 2.5));
  const stemGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.011 * S, -0.032 * S],
    [0.011 * S, 0.034 * S],
    [0.016 * S, 0.042 * S],
    [0, 0.046 * S]
  ], L.segSmall);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.115 * S, 0.022 * S, 0.008 * S, 2, 2.4));

  for (const [cTag, cDeg] of [['top', 28], ['bot', -28]]) {
    const cRad = (cDeg * Math.PI) / 180;
    const cx = Math.cos(cRad) * (L.rSashOuter + 0.034 * S);
    const cy = Math.sin(cRad) * (L.rSashOuter + 0.034 * S);

    const lug = makeMesh(`porthole_clamp_lug_${cTag}`, lugGeo, matBrass);
    lug.position.set(cx, cy, L.zFlangeFront + 0.020 * S);
    lug.rotation.z = cRad;
    animGroup.add(lug);

    const stem = makeMesh(`porthole_clamp_stem_${cTag}`, stemGeo, matHardware);
    stem.position.set(cx + Math.cos(cRad) * 0.006 * S, cy + Math.sin(cRad) * 0.006 * S, L.zFlangeFront + 0.054 * S);
    stem.rotation.x = Math.PI * 0.5;
    animGroup.add(stem);

    const handleBar = makeMesh(`porthole_clamp_handle_${cTag}`, handleBarGeo, matBrass);
    handleBar.position.set(cx + Math.cos(cRad) * 0.006 * S, cy + Math.sin(cRad) * 0.006 * S, L.zFlangeFront + 0.088 * S);
    handleBar.rotation.z = cRad + 0.35;
    animGroup.add(handleBar);
  }
  lugGeo.dispose();
  stemGeo.dispose();
  handleBarGeo.dispose();

  // 10. Articulated Hinged Sash (Zeroed Rest Pose on door_l_pivot at -X)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.rHinge, 0, L.zHinge], {
    role: 'window_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', {
    rot: [0, -openAmount * 1.65, 0]
  });

  // Sash-side hinge bridge leaf
  const sashLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.038 * S, 0.010 * S, 2, 2.4));
  const sashLeaf = markNamedPart(makeMesh('porthole_sash_hinge_leaf', sashLeafGeo, matBrass));
  sashLeaf.position.set(0.018 * S, 0, 0.004 * S);
  doorLOffset.add(sashLeaf);
  sashLeafGeo.dispose();

  // Chunky beveled brass swinging sash ring
  const sashRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rGlass - 0.004 * S, -0.014 * S],
    [L.rSashOuter - 0.008 * S, -0.014 * S],
    [L.rSashOuter, -0.004 * S],
    [L.rSashOuter, 0.032 * S],
    [L.rSashOuter - 0.014 * S, 0.044 * S],
    [L.rGlass + 0.010 * S, 0.044 * S],
    [L.rGlass - 0.004 * S, 0.032 * S],
    [L.rGlass - 0.004 * S, -0.014 * S]
  ], L.segRadial));
  const sashRing = markNamedPart(makeMesh('porthole_sash_ring', sashRingGeo, matBrass));
  sashRing.rotation.x = Math.PI * 0.5;
  sashRing.position.set(L.rHinge, 0, 0);
  doorLOffset.add(sashRing);
  sashRingGeo.dispose();

  // Inner sash rubber glass seal
  const sashGasketGeo = makeLatheProfile([
    [L.rGlass - 0.018 * S, -0.002 * S],
    [L.rGlass + 0.002 * S, -0.002 * S],
    [L.rGlass + 0.002 * S, 0.024 * S],
    [L.rGlass - 0.018 * S, 0.024 * S],
    [L.rGlass - 0.018 * S, -0.002 * S]
  ], L.segRadial);
  const sashGasket = makeMesh('porthole_sash_gasket', sashGasketGeo, matGasket);
  sashGasket.rotation.x = Math.PI * 0.5;
  sashGasket.position.set(L.rHinge, 0, 0);
  doorLOffset.add(sashGasket);
  sashGasketGeo.dispose();

  // Convex marine glass pane (watertight solid lathe cap)
  const glassGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rGlass - 0.008 * S, 0.004 * S],
    [L.rGlass - 0.008 * S, 0.022 * S],
    [L.rGlass * 0.55, 0.031 * S],
    [0, 0.035 * S]
  ], L.segRadial);
  const glassPane = markNamedPart(makeMesh('porthole_glass_pane', glassGeo, matGlass, false));
  glassPane.rotation.x = Math.PI * 0.5;
  glassPane.position.set(L.rHinge, 0, 0);
  doorLOffset.add(glassPane);
  glassGeo.dispose();

  // Sash-side latch ears engaging the +X dog clamps
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  for (const [eTag, eDeg] of [['top', 28], ['bot', -28]]) {
    const eRad = (eDeg * Math.PI) / 180;
    const ear = makeMesh(`porthole_sash_ear_${eTag}`, earGeo, matBrass);
    ear.position.set(
      L.rHinge + Math.cos(eRad) * (L.rSashOuter + 0.008 * S),
      Math.sin(eRad) * (L.rSashOuter + 0.008 * S),
      0.016 * S
    );
    ear.rotation.z = eRad;
    doorLOffset.add(ear);
  }
  earGeo.dispose();

  // Optional protective crossed brass storm grille (structure knob)
  if (L.hasStormGrille) {
    const barSpan = (L.rGlass + 0.016 * S) * 2;
    const barHGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4));
    const barH = markNamedPart(makeMesh('porthole_grille_bar_h', barHGeo, matBrass));
    barH.position.set(L.rHinge, 0, 0.038 * S);
    doorLOffset.add(barH);
    barHGeo.dispose();

    const barVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, barSpan, 0.016 * S, 0.006 * S, 2, 2.4));
    const barV = markNamedPart(makeMesh('porthole_grille_bar_v', barVGeo, matBrass));
    barV.position.set(L.rHinge, 0, 0.044 * S);
    doorLOffset.add(barV);
    barVGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.036 * S, 0.014 * S],
      [0.020 * S, 0.024 * S],
      [0, 0.026 * S]
    ], L.segSmall));
    const boss = markNamedPart(makeMesh('porthole_grille_boss', bossGeo, matHardware));
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(L.rHinge, 0, 0.036 * S);
    doorLOffset.add(boss);
    bossGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, 0, -0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('window_sill', animGroup, [0, -(L.rFlangeOuter + 0.012 * S), L.zFlangeFront], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, 0, L.zRear], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_porthole_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_porthole_sash',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}