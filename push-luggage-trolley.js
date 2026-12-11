// Asset: push_luggage_trolley | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Airport / terminal push luggage trolley with articulated brake bar, wire basket, caster wheels & optional luggage load.
export const meta = {
  id: 'push_luggage_trolley',
  name: 'Airport Push Luggage Trolley',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'pushable_cart', 'cargo_platform', 'customizable_colorway'],
  sceneTags: ['airport', 'trolley', 'luggage', 'cart', 'terminal', 'retail', 'hotel', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Main anti-slip cargo deck center for stacking suitcases or parcels',
    interior_socket: 'Upper wire basket cavity for carry-on bags, backpacks, or small items',
    slot_1: 'Rear upright bag hook beneath the push bar for hanging totes or duty-free bags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airport_silver',
      options: ['airport_silver', 'hotel_brass', 'transit_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trolleyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.86,
      max: 1.14,
      step: 0.04
    },
    hasLuggageLoad: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Loaded Terminal Trolley',
      values: { colorway: 'airport_silver', accentColor: '', trolleyLength: 0.98, hasLuggageLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Compact Cart',
      values: { colorway: 'transit_cobalt', accentColor: '', trolleyLength: 0.86, hasLuggageLoad: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Hotel Bell Cart',
      values: { colorway: 'hotel_brass', accentColor: '', trolleyLength: 1.14, hasLuggageLoad: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Terminal Bay',
      values: { colorway: 'airport_silver', accentColor: '#00E5FF', trolleyLength: 1.02, hasLuggageLoad: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Ready-to-Push Cart',
      values: { colorway: 'hotel_brass', accentColor: '#FF9E2C', trolleyLength: 0.94, hasLuggageLoad: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'airport_hardshell_suitcase',
    'terminal_check_in_kiosk',
    'retractable_stanchion_barrier',
    'airport_gate_seating_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airport_silver', 'hotel_brass', 'transit_cobalt'], 'airport_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trolleyLength = clamp(options.trolleyLength, 0.86, 1.14, 0.98);
  const hasLuggageLoad = options.hasLuggageLoad !== undefined ? Boolean(options.hasLuggageLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, trolleyLength, hasLuggageLoad, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    airport_silver: {
      frame: '#C4CDD6', darkMetal: '#3A424D', accent: '#2F6FD6', rubber: '#262A30',
      deck: '#4A525E', luggage: '#C93B4B', bag: '#3B5978', glow: '#00E5FF',
      signBg: '#1D3557', signText: '#F4F8FC', signAccent: '#FFB703'
    },
    hotel_brass: {
      frame: '#D4A24C', darkMetal: '#3E3328', accent: '#8E2A38', rubber: '#282522',
      deck: '#6E2330', luggage: '#2B5B4C', bag: '#8C6239', glow: '#FF9E2C',
      signBg: '#2B1E16', signText: '#FFF4DC', signAccent: '#E6B84C'
    },
    transit_cobalt: {
      frame: '#B2BECB', darkMetal: '#2B323C', accent: '#E07A22', rubber: '#23272D',
      deck: '#363E4A', luggage: '#2A7B88', bag: '#5A4A6A', glow: '#38E8A0',
      signBg: '#162436', signText: '#F0F6FC', signAccent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.airport_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deckLen = trolleyLength * S;
  const deckRearW = 0.60 * S;
  const deckFrontW = 0.44 * S;
  const rWheel = 0.082 * S;
  const wheelW = 0.044 * S;
  const deckY = 0.215 * S;
  const deckThick = 0.032 * S;
  const deckTopY = deckY + deckThick * 0.5 + 0.009 * S;
  const rTube = 0.017 * S;
  const frontZ = deckLen * 0.5;
  const rearZ = -deckLen * 0.5;
  const handleH = 1.02 * S;
  const rearTopZ = rearZ - 0.13 * S;
  const basketY = 0.72 * S;
  const basketZ = rearZ + 0.065 * S;
  const basketW = deckRearW - 0.075 * S;
  const basketH = 0.145 * S;
  const basketD = 0.21 * S;
  const basketFloorY = basketY - basketH * 0.34;
  const wheelFrontZ = frontZ - 0.145 * S;
  const wheelRearZ = rearZ + 0.115 * S;
  const wheelFrontX = deckFrontW * 0.5 - 0.045 * S;
  const wheelRearX = deckRearW * 0.5 - 0.042 * S;

  const L = strictLayout({
    S, deckLen, deckRearW, deckFrontW, rWheel, wheelW, deckY, deckThick, deckTopY,
    rTube, frontZ, rearZ, handleH, rearTopZ, basketY, basketZ, basketW, basketH,
    basketD, basketFloorY, wheelFrontZ, wheelRearZ, wheelFrontX, wheelRearX
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_trolley_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_trolley_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matAccent = makeMat('mat_trolley_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matRubber = makeMat('mat_trolley_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matRubberFlat = makeMat('mat_trolley_rubber_flat', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_trolley_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines'
  });
  const matLuggage = makeMat('mat_trolley_luggage', 'primary_surface', {
    color: pal.luggage, roughness: 0.32, metalness: 0.12
  });
  const matBag = makeMat('mat_trolley_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_trolley_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airport_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trolley_frame) matByName.mat_trolley_frame.color.set(p.frame);
    if (matByName.mat_trolley_dark_metal) matByName.mat_trolley_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_trolley_accent) matByName.mat_trolley_accent.color.set(p.accent);
    if (matByName.mat_trolley_deck) matByName.mat_trolley_deck.color.set(p.deck);
    if (matByName.mat_trolley_luggage) matByName.mat_trolley_luggage.color.set(p.luggage);
    if (matByName.mat_trolley_bag) matByName.mat_trolley_bag.color.set(p.bag);
    if (matByName.mat_trolley_glow) {
      matByName.mat_trolley_glow.color.set(gHex);
      setDayEmissive(matByName.mat_trolley_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_trolley_glow, gHex, 1.45);
    }
  });

  // 1. Primary Tapered Cargo Deck & Anti-Slip Rubber Ribs
  const deckPts = [
    [-L.deckFrontW * 0.48, L.frontZ - 0.02 * S],
    [L.deckFrontW * 0.48, L.frontZ - 0.02 * S],
    [L.deckRearW * 0.48, L.rearZ + 0.02 * S],
    [-L.deckRearW * 0.48, L.rearZ + 0.02 * S]
  ];
  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.deckThick, 0.008 * S, {
    axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2
  }));
  const deckMesh = markNamedPart(makeMesh('trolley_cargo_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ribGeo = makeRoundedBox(0.032 * S, 0.011 * S, L.deckLen * 0.76, 0.004 * S, 1, 2.6);
  for (const [ri, rx] of [-0.155, -0.052, 0.052, 0.155].entries()) {
    const rib = makeMesh(`trolley_deck_rib_${ri + 1}`, ribGeo, matRubberFlat);
    rib.position.set(rx * S, L.deckY + L.deckThick * 0.5 + 0.005 * S, 0.02 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Continuous Tubular Side Frame Rails & Crossbeams
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xFront = sgn * (L.deckFrontW * 0.5);
    const xRear = sgn * (L.deckRearW * 0.5);
    const railPts = [
      [xFront * 0.82, L.deckY + 0.015 * S, L.frontZ + 0.015 * S],
      [xFront, L.deckY + 0.012 * S, L.frontZ - 0.06 * S],
      [xRear * 0.96, L.deckY + 0.012 * S, 0],
      [xRear, L.deckY + 0.035 * S, L.rearZ + 0.02 * S],
      [xRear, L.deckY + 0.24 * S, L.rearZ - 0.025 * S],
      [xRear, L.basketY, L.rearZ - 0.085 * S],
      [xRear, L.handleH, L.rearTopZ]
    ];
    const railGeo = makeTaperedTube(railPts, L.rTube, 22, 10, { capEnds: true });
    const railMesh = markNamedPart(makeMesh(`trolley_side_rail_${tag}`, railGeo, matFrame));
    animGroup.add(railMesh);
    railGeo.dispose();

    const sideGuardGeo = makeRoundedBox(0.024 * S, 0.034 * S, 0.18 * S, 0.008 * S, 2, smooth);
    const sideGuard = makeMesh(`trolley_side_bumper_${tag}`, sideGuardGeo, matRubberFlat);
    sideGuard.position.set(xFront + sgn * 0.012 * S, L.deckY + 0.012 * S, L.frontZ - 0.13 * S);
    animGroup.add(sideGuard);
    sideGuardGeo.dispose();
  }

  // Front wrap-around bumper & LED terminal safety strip
  const bumperPts = [
    [-L.deckFrontW * 0.52, L.deckY + 0.014 * S, L.frontZ - 0.035 * S],
    [-L.deckFrontW * 0.36, L.deckY + 0.014 * S, L.frontZ + 0.032 * S],
    [0, L.deckY + 0.014 * S, L.frontZ + 0.048 * S],
    [L.deckFrontW * 0.36, L.deckY + 0.014 * S, L.frontZ + 0.032 * S],
    [L.deckFrontW * 0.52, L.deckY + 0.014 * S, L.frontZ - 0.035 * S]
  ];
  const bumperGeo = makeTaperedTube(bumperPts, 0.024 * S, 16, 10, { profile: 'd_trim', capEnds: true });
  const bumperMesh = markNamedPart(makeMesh('trolley_front_bumper', bumperGeo, matRubberFlat));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const frontLedGeo = makeRoundedBox(L.deckFrontW * 0.46, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const frontLed = makeMesh('trolley_front_led_strip', frontLedGeo, matGlow, false);
  frontLed.position.set(0, L.deckY + 0.016 * S, L.frontZ + 0.052 * S);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  // Rear structural crossbeams & push handle bar
  makeStrutBetween('trolley_rear_axle_bar',
    [-L.deckRearW * 0.5, L.deckY + 0.015 * S, L.wheelRearZ],
    [L.deckRearW * 0.5, L.deckY + 0.015 * S, L.wheelRearZ],
    0.016 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S }
  );
  makeStrutBetween('trolley_rear_mid_bar',
    [-L.deckRearW * 0.5, L.deckY + 0.28 * S, L.rearZ - 0.03 * S],
    [L.deckRearW * 0.5, L.deckY + 0.28 * S, L.rearZ - 0.03 * S],
    0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
  );

  const handleBarGeo = makeRoundedBox(L.deckRearW + 0.04 * S, 0.038 * S, 0.042 * S, 0.016 * S, 2, smooth);
  const handleBar = markNamedPart(makeMesh('trolley_push_handle', handleBarGeo, matAccent));
  handleBar.position.set(0, L.handleH, L.rearTopZ);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const gripGeo = makeRoundedBox(0.145 * S, 0.042 * S, 0.046 * S, 0.016 * S, 2, smooth);
  for (const sgn of [-1, 1]) {
    const grip = makeMesh(`trolley_handle_grip_${sgn > 0 ? 'l' : 'r'}`, gripGeo, matRubberFlat);
    grip.position.set(sgn * (L.deckRearW * 0.34), L.handleH, L.rearTopZ);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  // 3. Articulated Push-Bar Brake Lever (hinge_mechanism primary pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.handleH - 0.058 * S, L.rearTopZ + 0.008 * S], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_release_offset', { rot: [-openAmount * 0.52, 0, 0] });

  const brakeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckRearW - 0.07 * S, 0.024 * S, 0.026 * S, 0.010 * S, 2, smooth));
  const brakeBar = markNamedPart(makeMesh('trolley_brake_bar', brakeBarGeo, matFrame));
  brakeBar.position.set(0, -0.028 * S, -0.038 * S);
  leverOffset.add(brakeBar);
  brakeBarGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(`trolley_brake_arm_${tag}`,
      [sgn * (L.deckRearW * 0.5 - 0.042 * S), 0, 0],
      [sgn * (L.deckRearW * 0.5 - 0.042 * S), -0.028 * S, -0.038 * S],
      0.009 * S, matDarkMetal, { parent: leverOffset, embed: 0.008 * S }
    );
  }

  // Front cargo retainer flap (secondary hinged stop bar at nose)
  const retainerPivot = markNamedPart(mountPivotAtLocal('retainer_pivot', animGroup, [0, L.deckY + 0.032 * S, L.frontZ - 0.032 * S], {
    role: 'cargo_retainer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const retainerOffset = makeOffsetGroup(retainerPivot, 'retainer_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const retBarGeo = makeRoundedBox(L.deckFrontW * 0.72, 0.022 * S, 0.022 * S, 0.008 * S, 1, 2.6);
  const retBar = makeMesh('trolley_front_retainer', retBarGeo, matAccent);
  retBar.position.set(0, 0.055 * S, 0);
  retainerOffset.add(retBar);
  retBarGeo.dispose();
  for (const sgn of [-1, 1]) {
    makeStrutBetween(`trolley_retainer_post_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.deckFrontW * 0.34), 0, 0],
      [sgn * (L.deckFrontW * 0.34), 0.055 * S, 0],
      0.008 * S, matDarkMetal, { parent: retainerOffset, embed: 0.008 * S }
    );
  }

  // 4. Four Heavy-Duty Caster Wheels (Exact y = 0 Floor Grounding)
  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.62, -L.wheelW * 0.5],
    [L.rWheel * 0.94, -L.wheelW * 0.44],
    [L.rWheel, -L.wheelW * 0.24],
    [L.rWheel, L.wheelW * 0.24],
    [L.rWheel * 0.94, L.wheelW * 0.44],
    [L.rWheel * 0.62, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.55],
    [L.rWheel * 0.54, -L.wheelW * 0.55],
    [L.rWheel * 0.58, -L.wheelW * 0.40],
    [L.rWheel * 0.58, L.wheelW * 0.40],
    [L.rWheel * 0.54, L.wheelW * 0.55],
    [0, L.wheelW * 0.55]
  ], 12);
  const plateGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.078 * S, 0.005 * S, 1, 2.6);
  const forkGeo = makeRoundedBox(0.012 * S, L.deckY - L.rWheel + 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.6);

  const wheelCoords = [
    ['fl', L.wheelFrontX, L.wheelFrontZ],
    ['fr', -L.wheelFrontX, L.wheelFrontZ],
    ['rl', L.wheelRearX, L.wheelRearZ],
    ['rr', -L.wheelRearX, L.wheelRearZ]
  ];
  for (const [wTag, wx, wz] of wheelCoords) {
    const tire = markNamedPart(makeMesh(`trolley_wheel_tire_${wTag}`, tireGeo, matRubber));
    tire.rotation.z = Math.PI * 0.5;
    tire.position.set(wx, L.rWheel, wz);
    const hub = makeMesh(`trolley_wheel_hub_${wTag}`, hubGeo, matFrame);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wx, L.rWheel, wz);
    const plate = makeMesh(`trolley_caster_plate_${wTag}`, plateGeo, matDarkMetal);
    plate.position.set(wx, L.deckY - L.deckThick * 0.5 - 0.006 * S, wz);
    animGroup.add(tire, hub, plate);

    const forkCenterY = (L.rWheel + (L.deckY - L.deckThick * 0.5)) * 0.5;
    for (const fs of [-1, 1]) {
      const fork = makeMesh(`trolley_caster_fork_${wTag}_${fs > 0 ? 'l' : 'r'}`, forkGeo, matDarkMetal);
      fork.position.set(wx + fs * (L.wheelW * 0.5 + 0.009 * S), forkCenterY, wz);
      animGroup.add(fork);
    }
  }
  tireGeo.dispose(); hubGeo.dispose(); plateGeo.dispose(); forkGeo.dispose();

  // 5. Upper Carry-On Wire Basket, Terminal Ad Placard & Smart-Lock Box
  const basketBaseGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.018 * S, L.basketH * 0.78, 0.006 * S, { upAxis: '+y' });
  const basketBase = markNamedPart(makeMesh('trolley_carry_basket', basketBaseGeo, matFrame));
  basketBase.position.set(0, L.basketY, L.basketZ);
  animGroup.add(basketBase);
  basketBaseGeo.dispose();

  const basketRimPts = [
    [-L.basketW * 0.5, L.basketY + L.basketH * 0.5, L.basketZ - L.basketD * 0.5],
    [L.basketW * 0.5, L.basketY + L.basketH * 0.5, L.basketZ - L.basketD * 0.5],
    [L.basketW * 0.5, L.basketY + L.basketH * 0.5, L.basketZ + L.basketD * 0.5],
    [-L.basketW * 0.5, L.basketY + L.basketH * 0.5, L.basketZ + L.basketD * 0.5]
  ];
  const basketRimGeo = makeTaperedTube(basketRimPts, 0.010 * S, 16, 8, { closed: true });
  const basketRim = makeMesh('trolley_basket_rim', basketRimGeo, matAccent);
  animGroup.add(basketRim);
  basketRimGeo.dispose();

  for (const [bi, bxFrac] of [-0.36, -0.18, 0, 0.18, 0.36].entries()) {
    const bx = bxFrac * L.basketW;
    makeStrutBetween(`trolley_basket_rib_${bi + 1}`,
      [bx, L.basketY - L.basketH * 0.46, L.basketZ + L.basketD * 0.5],
      [bx, L.basketY + L.basketH * 0.48, L.basketZ + L.basketD * 0.5],
      0.005 * S, matDarkMetal, { parent: animGroup, embed: 0.005 * S }
    );
  }

  // Front & Rear Advertising / Instruction Signboard Panel
  const signW = L.deckRearW - 0.08 * S;
  const signH = 0.20 * S;
  const signY = L.basketY - L.basketH * 0.5 - signH * 0.5 - 0.025 * S;
  const signZ = L.rearZ - 0.052 * S;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022 * S, 0.008 * S, 2, smooth));
  const signFrame = markNamedPart(makeMesh('trolley_ad_placard', signFrameGeo, matDarkMetal));
  signFrame.position.set(0, signY, signZ);
  animGroup.add(signFrame);
  signFrameGeo.dispose();

  const matFrontSign = makeCanvasDecal('mat_trolley_front_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.signAccent;
    ctx2d.fillRect(22, 24, w - 44, 14);
    ctx2d.fillStyle = pal.signText;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERMINAL 1', w * 0.5, h * 0.46, w - 64);
    ctx2d.fillStyle = pal.signAccent;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('BAGGAGE · GATE A12', w * 0.5, h * 0.74, w - 64);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05, transparent: false });

  mountSurfaceDecal('trolley_placard_front_decal', signFrame, matFrontSign, [signW * 0.90, signH * 0.86], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matRearSign = makeCanvasDecal('mat_trolley_rear_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.signText;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH BAR TO MOVE', w * 0.5, h * 0.38, w - 60);
    ctx2d.fillStyle = pal.signAccent;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('AUTO-BRAKE ENGAGED', w * 0.5, h * 0.68, w - 60);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05, transparent: false });

  mountSurfaceDecal('trolley_placard_rear_decal', signFrame, matRearSign, [signW * 0.90, signH * 0.86], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric Smart-Lock Coin Box on right upright + Rear Bag Hook
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.056 * S, 0.010 * S, 2, smooth));
  const lockBox = markNamedPart(makeMesh('trolley_coin_lock_box', lockBoxGeo, matDarkMetal));
  lockBox.position.set(-L.deckRearW * 0.5 + 0.042 * S, L.handleH - 0.068 * S, L.rearTopZ + 0.022 * S);
  animGroup.add(lockBox);
  lockBoxGeo.dispose();

  const lockLedGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const lockLed = makeMesh('trolley_lock_status_led', lockLedGeo, matGlow, false);
  lockLed.position.set(-L.deckRearW * 0.5 + 0.042 * S, L.handleH - 0.042 * S, L.rearTopZ - 0.008 * S);
  animGroup.add(lockLed);
  lockLedGeo.dispose();

  const hookPts = [
    [0, L.handleH - 0.08 * S, L.rearTopZ - 0.01 * S],
    [0, L.handleH - 0.135 * S, L.rearTopZ - 0.015 * S],
    [0, L.handleH - 0.152 * S, L.rearTopZ - 0.048 * S],
    [0, L.handleH - 0.125 * S, L.rearTopZ - 0.056 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.008 * S, 10, 8, { capEnds: true });
  const bagHook = makeMesh('trolley_rear_bag_hook', hookGeo, matFrame);
  animGroup.add(bagHook);
  hookGeo.dispose();

  // 6. Optional Stylized Luggage Load (Structure Knob)
  if (hasLuggageLoad) {
    const suitW = 0.42 * S;
    const suitH = 0.24 * S;
    const suitD = 0.58 * S;
    const suitZ = 0.06 * S;
    const suitY = L.deckTopY + suitH * 0.5 - 0.004 * S;

    const suitGeo = bakeConvexEdgeHighlight(makeRoundedBox(suitW, suitH, suitD, 0.036 * S, 2, 2.35));
    const suitcase = markNamedPart(makeMesh('trolley_hardshell_suitcase', suitGeo, matLuggage));
    suitcase.position.set(0, suitY, suitZ);
    animGroup.add(suitcase);
    suitGeo.dispose();

    const suitBandGeo = makeRoundedBox(suitW + 0.012 * S, 0.022 * S, suitD + 0.012 * S, 0.008 * S, 1, 2.6);
    const suitBand = makeMesh('trolley_suitcase_zipper_trim', suitBandGeo, matDarkMetal);
    suitBand.position.set(0, suitY, suitZ);
    animGroup.add(suitBand);
    suitBandGeo.dispose();

    const bumperCornerGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.016 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cb = makeMesh(`trolley_suit_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperCornerGeo, matRubberFlat);
        cb.position.set(sx * (suitW * 0.5 - 0.024 * S), suitY + suitH * 0.5 - 0.024 * S, suitZ + sz * (suitD * 0.5 - 0.024 * S));
        animGroup.add(cb);
      }
    }
    bumperCornerGeo.dispose();

    // Telescoping handle retracted on front face of suitcase
    for (const sx of [-1, 1]) {
      makeStrutBetween(`trolley_suit_tele_rod_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.075 * S, suitY + 0.02 * S, suitZ + suitD * 0.5 - 0.01 * S],
        [sx * 0.075 * S, suitY + 0.02 * S, suitZ + suitD * 0.5 + 0.032 * S],
        0.008 * S, matFrame, { parent: animGroup, embed: 0.006 * S }
      );
    }
    const suitGripGeo = makeRoundedBox(0.175 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.6);
    const suitGrip = makeMesh('trolley_suit_handle', suitGripGeo, matRubberFlat);
    suitGrip.position.set(0, suitY + 0.02 * S, suitZ + suitD * 0.5 + 0.034 * S);
    animGroup.add(suitGrip);
    suitGripGeo.dispose();

    // Soft carry-on duffle bag stacked atop suitcase with slight natural rotation
    const duffleW = 0.34 * S;
    const duffleH = 0.19 * S;
    const duffleD = 0.24 * S;
    const duffleY = suitY + suitH * 0.5 + duffleH * 0.5 - 0.006 * S;
    const duffleGeo = makeRoundedBox(duffleW, duffleH, duffleD, 0.055 * S, 2, 2.2);
    const duffle = markNamedPart(makeMesh('trolley_carryon_duffle', duffleGeo, matBag));
    duffle.position.set(-0.015 * S, duffleY, suitZ + 0.04 * S);
    duffle.rotation.y = 0.06;
    animGroup.add(duffle);
    duffleGeo.dispose();

    const duffleStrapGeo = makeRoundedBox(0.028 * S, duffleH + 0.012 * S, duffleD + 0.012 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const ds = makeMesh(`trolley_duffle_strap_${sx > 0 ? 'l' : 'r'}`, duffleStrapGeo, matAccent);
      ds.position.set(-0.015 * S + sx * 0.085 * S, duffleY, suitZ + 0.04 * S);
      ds.rotation.y = 0.06;
      animGroup.add(ds);
    }
    duffleStrapGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.basketFloorY, L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.handleH - 0.145 * S, L.rearTopZ - 0.045 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trolley_body',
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