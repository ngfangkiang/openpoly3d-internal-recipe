// Asset: ocean_racing_surf_ski | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Ocean racing sit-on-top surf ski with carved cockpit bucket, articulated aft dry hatch,
// over-stern kick-up rudder, steering pedals, 512px racing livery, and detachable carbon wing paddle.

export const meta = {
  id: 'ocean_racing_surf_ski',
  name: 'Ocean Racing Surf Ski',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'watercraft_prop', 'customizable_colorway'],
  sceneTags: ['surf_ski', 'kayak', 'watercraft', 'ocean', 'racing', 'outdoor', 'beach', 'paddle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Contoured sit-on-top cockpit bucket for a paddler or beach gear',
    interior_socket: 'Inside the hinged aft dry-storage hatch for waterproof gear or flares',
    top_stack: 'Top of the aft dry-hatch lid for strapping a dry bag or small prop',
    slot_1: 'Foredeck bungee cargo zone for a spare paddle, dry sack, or action gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_cyan',
      options: ['ocean_cyan', 'rescue_coral', 'carbon_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullLength: {
      type: 'number',
      group: 'proportion',
      default: 4.20,
      min: 3.40,
      max: 5.00,
      step: 0.20
    },
    hasWingPaddle: {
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
      label: 'Ocean Cyan Pro Ski',
      values: { colorway: 'ocean_cyan', accentColor: '', hullLength: 4.20, hasWingPaddle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rescue Sprint',
      values: { colorway: 'rescue_coral', accentColor: '', hullLength: 3.40, hasWingPaddle: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Carbon Downwind',
      values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', hullLength: 5.00, hasWingPaddle: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Patrol Ski',
      values: { colorway: 'ocean_cyan', accentColor: '#00E5FF', hullLength: 4.40, hasWingPaddle: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Hatch Lifesaver',
      values: { colorway: 'rescue_coral', accentColor: '#FFD166', hullLength: 4.60, hasWingPaddle: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carbon_wing_paddle',
    'inflatable_rescue_buoy',
    'beach_kayak_rack',
    'waterproof_dry_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeFuselageCockpitSection,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_cyan', 'rescue_coral', 'carbon_stealth'], 'ocean_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullLength = clamp(options.hullLength, 3.40, 5.00, 4.20);
  const hasWingPaddle = options.hasWingPaddle !== undefined ? Boolean(options.hasWingPaddle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullLength, hasWingPaddle, openAmount, nightMode, scale: scaleVal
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
    ocean_cyan:     { hull: '#F2F6FA', stripe: '#00A8E8', deck: '#24303D', foam: '#2C333B', metal: '#B8C4D0', bungee: '#FF6B35', beacon: '#00E5FF', paddle: '#222831', bladeTip: '#00C2FF' },
    rescue_coral:   { hull: '#FFF6E5', stripe: '#E84855', deck: '#323842', foam: '#2B3038', metal: '#C6CED6', bungee: '#FFD166', beacon: '#FF9E2C', paddle: '#282E36', bladeTip: '#FF5A5F' },
    carbon_stealth: { hull: '#353C47', stripe: '#F4A236', deck: '#1E232B', foam: '#252A32', metal: '#9EAAB8', bungee: '#38D9A9', beacon: '#FF9E2C', paddle: '#1B1F26', bladeTip: '#F4A236' }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_cyan;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const len = hullLength * S;
  const halfL = len * 0.5;
  const maxHalfW = 0.275 * S;
  const cockpitHalfW = 0.205 * S;
  const keelY = 0.022 * S;
  const deckY = 0.255 * S;
  const crownY = 0.315 * S;
  const cockpitFloorY = 0.095 * S;
  const cockpitRearZ = -0.58 * S;
  const seatFrontZ = -0.02 * S;
  const cockpitFrontZ = 0.74 * S;
  const hatchRearZ = -1.34 * S;
  const hatchFrontZ = -0.86 * S;
  const hatchW = 0.26 * S;
  const hatchD = hatchFrontZ - hatchRearZ;
  const hatchH = 0.055 * S;
  const hatchArchH = 0.032 * S;
  const hatchBaseY = deckY - 0.014 * S;
  const hatchRimTopY = hatchBaseY + hatchH;
  const rudderZ = -halfL - 0.018 * S;
  const rudderY = 0.165 * S;
  const pedalZ = 0.44 * S;
  const rShaft = 0.015 * S;
  const rBungee = 0.006 * S;
  const rHandle = 0.011 * S;
  const rBeacon = 0.024 * S;

  const L = strictLayout({
    S, len, halfL, maxHalfW, cockpitHalfW, keelY, deckY, crownY, cockpitFloorY,
    cockpitRearZ, seatFrontZ, cockpitFrontZ, hatchRearZ, hatchFrontZ,
    hatchW, hatchD, hatchH, hatchArchH, hatchBaseY, hatchRimTopY,
    rudderZ, rudderY, pedalZ, rShaft, rBungee, rHandle, rBeacon
  });

  const matHull = makeMat('mat_ski_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.22, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.14,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_ski_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.25, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matCarbon = makeMat('mat_ski_carbon', 'secondary_trim', {
    color: pal.deck, roughness: 0.36, metalness: 0.16,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.55
  });
  const matFoam = makeMat('mat_ski_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.6
  });
  const matMetal = makeMat('mat_ski_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBungee = makeMat('mat_ski_bungee', 'cloth_accent', {
    color: pal.bungee, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matPaddleBlade = makeMat('mat_ski_paddle_blade', 'secondary_trim', {
    color: pal.bladeTip, roughness: 0.28, metalness: 0.08, clearcoat: 0.35
  });
  const matLens = makeMat('mat_ski_lens', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matBeacon = makeMat('mat_ski_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_cyan;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ski_hull) matByName.mat_ski_hull.color.set(p.hull);
    if (matByName.mat_ski_stripe) matByName.mat_ski_stripe.color.set(p.stripe);
    if (matByName.mat_ski_carbon) matByName.mat_ski_carbon.color.set(p.deck);
    if (matByName.mat_ski_foam) matByName.mat_ski_foam.color.set(p.foam);
    if (matByName.mat_ski_metal) matByName.mat_ski_metal.color.set(p.metal);
    if (matByName.mat_ski_bungee) matByName.mat_ski_bungee.color.set(p.bungee);
    if (matByName.mat_ski_paddle_blade) matByName.mat_ski_paddle_blade.color.set(p.bladeTip);
    if (matByName.mat_ski_beacon) {
      matByName.mat_ski_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ski_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_ski_beacon, bHex, 1.55);
    }
    if (matByName.mat_ski_gps_decal) {
      setDayEmissive(matByName.mat_ski_gps_decal, '#00E5FF', 0.12);
      setNightEmissive(matByName.mat_ski_gps_decal, bHex, 0.85);
    }
  });

  // --- PRIMARY MASS: Hydrodynamic Carved-Cockpit Surf Ski Hull ---
  const sSternTip = makeFuselageCockpitSection(0.036 * S, 0.215 * S, 0.215 * S, 0.085 * S, 0.018 * S, { closed: true, crownY: 0.232 * S, chineY: 0.14 * S, bellyWidthRatio: 0.40 });
  const sSternMid = makeFuselageCockpitSection(0.145 * S, 0.242 * S, 0.242 * S, 0.042 * S, 0.090 * S, { closed: true, crownY: 0.278 * S, chineY: 0.13 * S, bellyWidthRatio: 0.45 });
  const sAftDeck = makeFuselageCockpitSection(0.235 * S, L.deckY, L.deckY, L.keelY + 0.008 * S, 0.165 * S, { closed: true, crownY: L.crownY - 0.012 * S, chineY: 0.135 * S, bellyWidthRatio: 0.48 });
  const sRearBulk = makeFuselageCockpitSection(L.maxHalfW * 0.96, L.deckY + 0.010 * S, L.deckY + 0.010 * S, L.keelY, L.cockpitHalfW, { closed: true, crownY: L.crownY, chineY: 0.135 * S, bellyWidthRatio: 0.50 });
  const sSeatRear = makeFuselageCockpitSection(L.maxHalfW, L.deckY + 0.012 * S, L.cockpitFloorY, L.keelY, L.cockpitHalfW, { chineY: 0.135 * S, sillWidth: 0.042 * S, bellyWidthRatio: 0.52 });
  const sSeatMid = makeFuselageCockpitSection(L.maxHalfW, L.deckY + 0.014 * S, L.cockpitFloorY - 0.008 * S, L.keelY, L.cockpitHalfW, { chineY: 0.135 * S, sillWidth: 0.042 * S, bellyWidthRatio: 0.52 });
  const sFootMid = makeFuselageCockpitSection(L.maxHalfW * 0.94, L.deckY + 0.018 * S, L.cockpitFloorY + 0.012 * S, L.keelY + 0.004 * S, L.cockpitHalfW * 0.88, { chineY: 0.14 * S, sillWidth: 0.042 * S, bellyWidthRatio: 0.50 });
  const sFrontBulk = makeFuselageCockpitSection(L.maxHalfW * 0.88, L.deckY + 0.024 * S, L.deckY + 0.024 * S, L.keelY + 0.010 * S, L.cockpitHalfW * 0.78, { closed: true, crownY: L.crownY + 0.018 * S, chineY: 0.145 * S, bellyWidthRatio: 0.46 });
  const sForeMid = makeFuselageCockpitSection(0.185 * S, L.deckY + 0.016 * S, L.deckY + 0.016 * S, 0.046 * S, 0.115 * S, { closed: true, crownY: L.crownY + 0.006 * S, chineY: 0.155 * S, bellyWidthRatio: 0.36 });
  const sBowShoulder = makeFuselageCockpitSection(0.095 * S, 0.258 * S, 0.258 * S, 0.088 * S, 0.052 * S, { closed: true, crownY: 0.286 * S, chineY: 0.175 * S, bellyWidthRatio: 0.28 });
  const sBowTip = makeFuselageCockpitSection(0.018 * S, 0.268 * S, 0.268 * S, 0.185 * S, 0.008 * S, { closed: true, crownY: 0.278 * S, chineY: 0.22 * S, bellyWidthRatio: 0.25 });

  const hullZStops = [
    -L.halfL,
    -L.halfL * 0.76,
    -L.halfL * 0.46,
    L.cockpitRearZ - 0.06 * S,
    L.cockpitRearZ,
    (L.cockpitRearZ + L.seatFrontZ) * 0.5,
    L.cockpitFrontZ - 0.06 * S,
    L.cockpitFrontZ + 0.06 * S,
    L.halfL * 0.54,
    L.halfL * 0.80,
    L.halfL
  ];
  const hullProfiles = [
    sSternTip, sSternMid, sAftDeck, sRearBulk, sSeatRear, sSeatMid,
    sFootMid, sFrontBulk, sForeMid, sBowShoulder, sBowTip
  ];
  const hullPath = hullZStops.map((z) => [0, 0, z]);
  const hullStations = hullZStops.map((z, idx) => ({
    t: (z + L.halfL) / L.len,
    profile: hullProfiles[idx],
    scaleX: 1,
    scaleY: 1
  }));

  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 40,
    radialSeg: 10,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('surf_ski_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Sacrificial rubber keel guard along bottom so the ski rests level and protected on y = 0
  const keelPts = [
    [0, 0.072 * S, -L.halfL * 0.82],
    [0, 0.022 * S, -L.halfL * 0.44],
    [0, 0.012 * S, 0],
    [0, 0.024 * S, L.halfL * 0.44],
    [0, 0.082 * S, L.halfL * 0.80]
  ];
  const keelGeo = makeTaperedTube(keelPts, [0.014 * S, 0.024 * S, 0.026 * S, 0.022 * S, 0.014 * S], 20, 8, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, -1, 0]
  });
  const keelGuard = markNamedPart(makeMesh('hull_keel_guard', keelGeo, matFoam));
  animGroup.add(keelGuard);
  keelGeo.dispose();

  // Bow nose bumper cap & stern transom reinforcement plate
  const bowCapGeo = makeLatheProfile([
    [0, -0.02 * S], [0.036 * S, -0.02 * S], [0.026 * S, 0.04 * S], [0.012 * S, 0.08 * S], [0, 0.095 * S]
  ], 12, [0.75, 1.0, 1.45]);
  const bowCap = markNamedPart(makeMesh('bow_bumper_cap', bowCapGeo, matFoam));
  bowCap.rotation.x = Math.PI * 0.5;
  bowCap.position.set(0, 0.232 * S, L.halfL - 0.015 * S);
  animGroup.add(bowCap);
  bowCapGeo.dispose();

  // Side racing trim stripes hugging port & starboard hull chines
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const stripePts = [
      [sx * 0.042 * S, 0.175 * S, -L.halfL * 0.94],
      [sx * 0.165 * S, 0.185 * S, -L.halfL * 0.62],
      [sx * (L.maxHalfW + 0.002 * S), 0.195 * S, -0.25 * S],
      [sx * (L.maxHalfW * 0.94 + 0.002 * S), 0.205 * S, 0.55 * S],
      [sx * 0.155 * S, 0.215 * S, L.halfL * 0.62],
      [sx * 0.038 * S, 0.232 * S, L.halfL * 0.92]
    ];
    const stripeGeo = makeTaperedTube(stripePts, [0.010 * S, 0.020 * S, 0.024 * S, 0.022 * S, 0.016 * S, 0.008 * S], 24, 6, {
      profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0]
    });
    const stripeMesh = makeMesh(`hull_racing_stripe_${sideTag}`, stripeGeo, matStripe);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();
  }

  // --- SECONDARY MASS: Ergonomic Cockpit, Footwell, Pedals & Wave Deflector ---
  const seatPadGeo = makeRoundedBox(L.cockpitHalfW * 1.72, 0.032 * S, 0.44 * S, 0.012 * S, 2, 2.4);
  const seatPad = markNamedPart(makeMesh('cockpit_seat_pad', seatPadGeo, matFoam));
  seatPad.position.set(0, L.cockpitFloorY + 0.012 * S, (L.cockpitRearZ + L.seatFrontZ) * 0.5);
  animGroup.add(seatPad);
  seatPadGeo.dispose();

  const backrestGeo = makeCurvedPatch(L.cockpitHalfW * 1.65, 0.165 * S, 0.026 * S, 1.35, 0.25, { segX: 12, segY: 6, oval: 0.25 });
  const backrest = markNamedPart(makeMesh('cockpit_lumbar_backrest', backrestGeo, matFoam));
  backrest.position.set(0, L.cockpitFloorY + 0.115 * S, L.cockpitRearZ + 0.024 * S);
  backrest.rotation.x = -0.22;
  animGroup.add(backrest);
  backrestGeo.dispose();

  // Contoured thigh hump & center footbrace track rail
  const thighHumpGeo = makeRoundedBox(L.cockpitHalfW * 1.66, 0.048 * S, 0.16 * S, 0.018 * S, 2, 2.2);
  const thighHump = makeMesh('cockpit_thigh_hump', thighHumpGeo, matCarbon);
  thighHump.position.set(0, L.cockpitFloorY + 0.026 * S, L.seatFrontZ + 0.05 * S);
  animGroup.add(thighHump);
  thighHumpGeo.dispose();

  const footRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.56 * S, 0.008 * S, 1, 2.8));
  const footRail = markNamedPart(makeMesh('footwell_adjust_rail', footRailGeo, matMetal));
  footRail.position.set(0, L.cockpitFloorY + 0.024 * S, L.pedalZ - 0.04 * S);
  animGroup.add(footRail);
  footRailGeo.dispose();

  // Self-bailing Venturi drain grate in footwell floor
  const bailerGeo = makeRecessedPanel(0.088 * S, 0.020 * S, 0.105 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const bailer = makeMesh('venturi_bailer_grate', bailerGeo, matCarbon);
  bailer.position.set(0, L.cockpitFloorY + 0.012 * S, L.seatFrontZ + 0.20 * S);
  animGroup.add(bailer);
  bailerGeo.dispose();

  // Articulated Rudder Pedal Crossbar (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.cockpitFloorY + 0.055 * S, L.pedalZ], {
    role: 'rudder_pedal_bar',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-24, 24] }
  }));
  const pedalOffset = makeOffsetGroup(leverPivot, 'pedal_steer_offset', { rot: [0, openAmount * 0.28, 0] });

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.56, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const crossbar = makeMesh('rudder_pedal_crossbar', crossbarGeo, matMetal);
  pedalOffset.add(crossbar);
  crossbarGeo.dispose();

  const pedalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.135 * S, 0.020 * S, 0.008 * S, 1, 2.6));
  const strapGeo = makeTaperedTube([
    [-0.048 * S, 0.02 * S, 0.0],
    [-0.032 * S, 0.05 * S, -0.046 * S],
    [0.032 * S, 0.05 * S, -0.046 * S],
    [0.048 * S, 0.02 * S, 0.0]
  ], 0.010 * S, 10, 6, { profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0] });
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const plate = makeMesh(`rudder_pedal_${tag}`, pedalPlateGeo, matCarbon);
    plate.position.set(sx * 0.092 * S, 0.048 * S, 0);
    plate.rotation.x = 0.24;
    pedalOffset.add(plate);

    const strap = makeMesh(`foot_strap_${tag}`, strapGeo, matBungee);
    strap.position.set(sx * 0.092 * S, 0.035 * S, 0);
    pedalOffset.add(strap);
  }
  pedalPlateGeo.dispose();
  strapGeo.dispose();

  // Asymmetric cockpit hydration bottle holder on port side
  const bottleCageGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.09 * S], [0.034 * S, 0.11 * S], [0.028 * S, 0.11 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const bottleCage = makeMesh('cockpit_hydration_cage', bottleCageGeo, matCarbon);
  bottleCage.position.set(0.115 * S, L.cockpitFloorY + 0.012 * S, L.seatFrontZ + 0.17 * S);
  bottleCage.rotation.x = 0.35;
  animGroup.add(bottleCage);
  bottleCageGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.027 * S, 0], [0.031 * S, 0.03 * S], [0.031 * S, 0.125 * S], [0.022 * S, 0.155 * S], [0.016 * S, 0.175 * S], [0, 0.175 * S]
  ], 14);
  const bottle = makeMesh('hydration_bottle', bottleGeo, matStripe);
  bottle.position.set(0.115 * S, L.cockpitFloorY + 0.022 * S, L.seatFrontZ + 0.176 * S);
  bottle.rotation.x = 0.35;
  animGroup.add(bottle);
  bottleGeo.dispose();

  // Forward wave-deflector cowling & recessed GPS/speedometer pod
  const deflectorGeo = makeCurvedPatch(0.32 * S, 0.11 * S, 0.018 * S, 1.65, 0.35, { segX: 12, segY: 5, oval: 0.3 });
  const deflector = markNamedPart(makeMesh('bow_wave_deflector', deflectorGeo, matCarbon));
  deflector.position.set(0, L.crownY + 0.018 * S, L.cockpitFrontZ + 0.10 * S);
  deflector.rotation.x = -0.58;
  animGroup.add(deflector);
  deflectorGeo.dispose();

  const gpsHousingGeo = makeRecessedPanel(0.115 * S, 0.072 * S, 0.036 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const gpsHousing = markNamedPart(makeMesh('cockpit_gps_pod', gpsHousingGeo, matCarbon));
  gpsHousing.position.set(0, L.crownY + 0.018 * S, L.cockpitFrontZ + 0.045 * S);
  gpsHousing.rotation.x = 0.42;
  animGroup.add(gpsHousing);
  gpsHousingGeo.dispose();

  const matGpsDecal = makeCanvasDecal('mat_ski_gps_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('11.4 KT', w * 0.5, h * 0.56, w - 28);
    ctx2d.fillStyle = '#9FE8FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HDG 042  08:14', w * 0.5, h * 0.84, w - 28);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.10,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
    nightEmissive: beaconHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('cockpit_gps_screen', gpsHousing, matGpsDecal, [0.086 * S, 0.044 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.002 * S, parent: gpsHousing
  });

  // Side gunwale carry handles + bow/stern toggle handles
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const handlePts = [
      [sx * (L.maxHalfW - 0.016 * S), L.deckY + 0.008 * S, -0.22 * S],
      [sx * (L.maxHalfW + 0.022 * S), L.deckY + 0.016 * S, -0.14 * S],
      [sx * (L.maxHalfW + 0.022 * S), L.deckY + 0.016 * S, -0.02 * S],
      [sx * (L.maxHalfW - 0.016 * S), L.deckY + 0.008 * S, 0.06 * S]
    ];
    const hGeo = makeTaperedTube(handlePts, L.rHandle, 12, 8, { profile: 'round' });
    animGroup.add(makeMesh(`gunwale_handle_${tag}`, hGeo, matFoam));
    hGeo.dispose();

    for (const [cIdx, cz] of [[1, -0.22 * S], [2, 0.06 * S]]) {
      const cleat = makeMesh(`handle_cleat_${tag}_${cIdx}`, cleatGeo, matMetal);
      cleat.position.set(sx * (L.maxHalfW - 0.012 * S), L.deckY + 0.010 * S, cz);
      animGroup.add(cleat);
    }
  }
  cleatGeo.dispose();

  const toggleGripGeo = makeLatheProfile([
    [0, -0.045 * S], [0.013 * S, -0.045 * S], [0.015 * S, 0], [0.013 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  const bowToggle = makeMesh('bow_carry_toggle', toggleGripGeo, matFoam);
  bowToggle.rotation.z = Math.PI * 0.5;
  bowToggle.position.set(0, 0.285 * S, L.halfL * 0.84);
  animGroup.add(bowToggle);
  const sternToggle = makeMesh('stern_carry_toggle', toggleGripGeo, matFoam);
  sternToggle.rotation.z = Math.PI * 0.5;
  sternToggle.position.set(0, 0.252 * S, -L.halfL * 0.84);
  animGroup.add(sternToggle);
  toggleGripGeo.dispose();

  // --- MANDATORY HINGE MECHANISM: Aft Dry-Storage Hatch (lid_pivot) ---
  const hatchCoamingGeo = makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.028 * S, L.hatchH * 0.78, 0.008 * S, { upAxis: '+y' });
  const hatchCoaming = markNamedPart(makeMesh('aft_hatch_coaming', hatchCoamingGeo, matCarbon));
  hatchCoaming.position.set(0, L.hatchBaseY + L.hatchH * 0.5, (L.hatchRearZ + L.hatchFrontZ) * 0.5);
  animGroup.add(hatchCoaming);
  hatchCoamingGeo.dispose();

  // Waterproof emergency dry-pack & flare canister tucked cleanly inside hatch bay
  const dryPackGeo = makeRoundedBox(L.hatchW * 0.62, 0.034 * S, L.hatchD * 0.54, 0.012 * S, 2, 2.2);
  const dryPack = markNamedPart(makeMesh('hatch_dry_pack', dryPackGeo, matBungee));
  dryPack.position.set(0, L.hatchBaseY + 0.026 * S, (L.hatchRearZ + L.hatchFrontZ) * 0.5);
  animGroup.add(dryPack);
  dryPackGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchRimTopY, L.hatchRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.hatchW, L.hatchW * 0.96, 0.024 * S, L.hatchD, L.hatchD * 0.96, L.hatchArchH, {
    hollow: true, wallThickness: 0.014 * S
  });
  const lidMesh = markNamedPart(makeMesh('aft_hatch_lid', lidGeo, matCarbon));
  lidMesh.position.set(0, 0.012 * S, L.hatchD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.034 * S, 0.004 * S, 1, 2.8));
  for (const [lTag, lx] of [['l', 0.065 * S], ['r', -0.065 * S]]) {
    const latch = makeMesh(`hatch_cam_latch_${lTag}`, latchGeo, matMetal);
    latch.position.set(lx, 0.010 * S, L.hatchD + 0.006 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // --- AUTONOMOUS JOINT: Over-Stern Kick-Up Racing Rudder (rudder_pivot) ---
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.025 * S, 0.055 * S], [0.065 * S, 0.055 * S], [0.075 * S, 0.020 * S],
    [0.055 * S, -0.050 * S], [-0.025 * S, -0.045 * S]
  ], 0.034 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const rudderBracket = markNamedPart(makeMesh('stern_rudder_bracket', bracketGeo, matMetal));
  rudderBracket.position.set(0, L.rudderY, -L.halfL + 0.016 * S);
  animGroup.add(rudderBracket);
  bracketGeo.dispose();

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.rudderY, L.rudderZ - 0.038 * S], {
    role: 'rudder_steer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_steer_offset', { rot: [0, openAmount * 0.42, 0] });

  const rudderShaftGeo = makeLatheProfile([
    [0, -0.055 * S], [0.012 * S, -0.055 * S], [0.012 * S, 0.065 * S], [0, 0.065 * S]
  ], 10);
  const rudderShaft = makeMesh('rudder_pintle_shaft', rudderShaftGeo, matMetal);
  rudderOffset.add(rudderShaft);
  rudderShaftGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const rudderYoke = makeMesh('rudder_tiller_yoke', yokeGeo, matMetal);
  rudderYoke.position.set(0, 0.055 * S, 0);
  rudderOffset.add(rudderYoke);
  yokeGeo.dispose();

  // Airfoil racing rudder blade staying safely above y = 0.012 * S
  const bladeGeo = makeLoftSurface(
    [[0, 0.022 * S, -0.035 * S], [0, -0.065 * S, -0.075 * S], [0, -0.145 * S, -0.105 * S]],
    [
      { t: 0.0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.115 * S },
      { t: 0.55, profile: 'airfoil', thickness: 0.014 * S, chord: 0.105 * S },
      { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.062 * S }
    ],
    { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const rudderBlade = markNamedPart(makeMesh('rudder_airfoil_blade', bladeGeo, matStripe));
  rudderOffset.add(rudderBlade);
  bladeGeo.dispose();

  // --- TERTIARY DETAILS: Foredeck Bungee Web, Safety Beacon Mast, Wing Paddle & 512px Livery ---
  const padeyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.6));
  const bungeeAnchors = [
    [0.145 * S, L.crownY - 0.014 * S, L.cockpitFrontZ + 0.24 * S],
    [-0.145 * S, L.crownY - 0.014 * S, L.cockpitFrontZ + 0.24 * S],
    [0.115 * S, L.crownY - 0.018 * S, L.cockpitFrontZ + 0.56 * S],
    [-0.115 * S, L.crownY - 0.018 * S, L.cockpitFrontZ + 0.56 * S]
  ];
  for (const [idx, pt] of bungeeAnchors.entries()) {
    const eye = makeMesh(`foredeck_padeye_${idx + 1}`, padeyeGeo, matMetal);
    eye.position.set(pt[0], pt[1], pt[2]);
    animGroup.add(eye);
  }
  padeyeGeo.dispose();

  const bungeeLoopGeo = makeTaperedTube([
    bungeeAnchors[0], bungeeAnchors[1], bungeeAnchors[2], bungeeAnchors[3], bungeeAnchors[0]
  ], L.rBungee, 20, 6, { profile: 'round' });
  const foredeckBungee = markNamedPart(makeMesh('foredeck_bungee_rig', bungeeLoopGeo, matBungee));
  animGroup.add(foredeckBungee);
  bungeeLoopGeo.dispose();

  // Asymmetric port-aft waterproof LED safety strobe mast + bow navigation accents
  const mastBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.026 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const mastBase = makeMesh('beacon_mast_base', mastBaseGeo, matCarbon);
  mastBase.position.set(0.115 * S, L.deckY + 0.012 * S, -L.halfL * 0.72);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastPoleGeo = makeTaperedTube([
    [0.115 * S, L.deckY + 0.032 * S, -L.halfL * 0.72],
    [0.118 * S, L.deckY + 0.245 * S, -L.halfL * 0.74]
  ], [0.008 * S, 0.006 * S], 8, 8);
  const mastPole = makeMesh('beacon_mast_pole', mastPoleGeo, matMetal);
  animGroup.add(mastPole);
  mastPoleGeo.dispose();

  const beaconCore = markNamedPart(makeMesh(
    'stern_safety_beacon',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.72, 0))),
    matBeacon,
    false
  ));
  beaconCore.position.set(0.118 * S, L.deckY + 0.268 * S, -L.halfL * 0.74);
  animGroup.add(beaconCore);

  const beaconDomeGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rBeacon, -0.012 * S], [L.rBeacon * 1.05, 0.018 * S], [L.rBeacon * 0.72, 0.042 * S], [0, 0.048 * S]
  ], 14);
  const beaconDome = makeMesh('stern_beacon_lens', beaconDomeGeo, matLens, false);
  beaconDome.position.set(0.118 * S, L.deckY + 0.254 * S, -L.halfL * 0.74);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // Compact bow side navigation accent strips (<= 10% emissive budget)
  const navStripGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.14 * S, 0.004 * S, 1, 2.4);
  for (const [nTag, sx] of [['l', 1], ['r', -1]]) {
    const navStrip = makeMesh(`bow_nav_strip_${nTag}`, navStripGeo, matBeacon, false);
    navStrip.position.set(sx * 0.115 * S, 0.238 * S, L.halfL * 0.72);
    navStrip.rotation.y = -sx * 0.20;
    animGroup.add(navStrip);
  }
  navStripGeo.dispose();

  // 512px Foredeck Racing Livery Decal
  const matLiveryDecal = makeCanvasDecal('mat_ski_livery_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.10);
    ctx2d.lineTo(w * 0.86, h * 0.10);
    ctx2d.lineTo(w * 0.70, h * 0.90);
    ctx2d.lineTo(w * 0.30, h * 0.90);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('07', w * 0.5, h * 0.56, w * 0.52);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SURFSKI PRO', w * 0.5, h * 0.78, w * 0.48);
  }, { width: 512, height: 512, roughness: 0.24, metalness: 0.06 });
  mountSurfaceDecal('foredeck_racing_livery', hullMesh, matLiveryDecal, [0.22 * S, 0.44 * S], {
    face: '+y',
    offsetUV: [0, -(L.cockpitFrontZ + 0.68 * S)],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // --- STRUCTURAL KNOB: Detachable Carbon-Fiber Wing Paddle on Starboard Foredeck ---
  if (hasWingPaddle) {
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.048 * S, 0.008 * S, 1, 2.4));
    const clipZ1 = L.cockpitFrontZ + 0.22 * S;
    const clipZ2 = L.cockpitFrontZ + 0.72 * S;
    for (const [cIdx, cz, cx] of [[1, clipZ1, -0.155 * S], [2, clipZ2, -0.118 * S]]) {
      const clip = makeMesh(`paddle_deck_clip_${cIdx}`, clipGeo, matFoam);
      clip.position.set(cx, L.crownY - 0.006 * S, cz);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const paddleGroup = markNamedPart(K.makeGroup('carbon_wing_paddle'));
    paddleGroup.position.set(-0.145 * S, L.crownY + 0.026 * S, L.cockpitFrontZ + 0.34 * S);
    paddleGroup.rotation.set(-0.02, -0.075, 0.06);
    animGroup.add(paddleGroup);

    const pLen = 1.42 * S;
    const shaftGeo = makeTaperedTube([[0, 0, -pLen * 0.5], [0, 0, pLen * 0.5]], L.rShaft, 14, 10);
    paddleGroup.add(makeMesh('paddle_carbon_shaft', shaftGeo, matCarbon));
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.055 * S], [L.rShaft * 1.32, -0.055 * S], [L.rShaft * 1.32, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const ferrule = makeMesh('paddle_center_ferrule', ferruleGeo, matMetal);
    ferrule.rotation.x = Math.PI * 0.5;
    paddleGroup.add(ferrule);
    ferruleGeo.dispose();

    const bladeProfile = [
      [0.0, -0.02 * S], [0.036 * S, 0.08 * S], [0.074 * S, 0.24 * S],
      [0.068 * S, 0.39 * S], [0.024 * S, 0.46 * S], [-0.024 * S, 0.46 * S],
      [-0.068 * S, 0.39 * S], [-0.074 * S, 0.24 * S], [-0.036 * S, 0.08 * S]
    ];
    const wingBladeGeo = makeBeveledExtrude(bladeProfile, 0.012 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
    });
    for (const [bTag, sz, twist] of [['fwd', 1, 0.32], ['aft', -1, -0.32]]) {
      const blade = makeMesh(`paddle_wing_blade_${bTag}`, wingBladeGeo, matPaddleBlade);
      blade.position.set(0, 0, sz * pLen * 0.5);
      blade.rotation.set(0, sz > 0 ? 0 : Math.PI, twist);
      paddleGroup.add(blade);
    }
    wingBladeGeo.dispose();
  }

  // --- SOCKETS & ANALYTICAL COLLIDERS ---
  addSocket('seat_point', animGroup, [0, L.cockpitFloorY + 0.032 * S, (L.cockpitRearZ + L.seatFrontZ) * 0.5], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.hatchBaseY + 0.028 * S, (L.hatchRearZ + L.hatchFrontZ) * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.024 * S + L.hatchArchH, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.crownY + 0.010 * S, L.cockpitFrontZ + 0.40 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_surf_ski_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rudderOffset, {
    name: 'col_surf_ski_rudder',
    type: 'box',
    parentNode: rudderPivot,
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