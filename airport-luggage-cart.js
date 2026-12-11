// Asset: airport_luggage_cart | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Tree
// Stylized Airport Terminal Luggage Cart with Swivel Casters, Brake Bar, Ad Board & Luggage Stack

export const meta = {
  id: 'airport_luggage_cart',
  name: 'Airport Luggage Cart',
  pack: 'airport_port',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16A_wheeled_aircraft',
  rigClass: 'wheeled_vehicle',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['pushable_cart', 'cargo_carrier', 'braking_handle', 'customizable_colorway'],
  sceneTags: ['airport', 'luggage', 'cart', 'trolley', 'terminal', 'baggage', 'travel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.73 },
  socketDescriptions: {
    driver_seat: 'Rear push-handle operator stance behind the ergonomic brake bar',
    cargo_slot_1: 'Primary front luggage deck slot for large hard-shell suitcases',
    cargo_slot_2: 'Rear luggage deck slot for secondary bags or boxes',
    top_stack: 'Upper carry-on wire basket for personal bags or backpacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terminal_blue',
      options: ['terminal_blue', 'aviation_amber', 'executive_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.94,
      max: 1.24,
      step: 0.05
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
      label: 'Terminal Blue Loaded',
      values: { colorway: 'terminal_blue', accentColor: '', cartLength: 1.08, hasLuggageLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Trolley',
      values: { colorway: 'executive_silver', accentColor: '', cartLength: 0.94, hasLuggageLoad: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Amber Heavy Load',
      values: { colorway: 'aviation_amber', accentColor: '', cartLength: 1.24, hasLuggageLoad: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Terminal Bay',
      values: { colorway: 'terminal_blue', accentColor: '#00E5FF', cartLength: 1.12, hasLuggageLoad: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Extended Empty Express',
      values: { colorway: 'aviation_amber', accentColor: '#FF9E2C', cartLength: 1.16, hasLuggageLoad: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_baggage_tug',
    'airport_checkin_kiosk',
    'airport_security_scanner',
    'airport_boarding_gate_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, buildVehicleWheel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terminal_blue', 'aviation_amber', 'executive_silver'], 'terminal_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 0.94, 1.24, 1.08);
  const hasLuggageLoad = options.hasLuggageLoad !== undefined ? Boolean(options.hasLuggageLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasLuggageLoad, openAmount, nightMode, scale: S
  });

  inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    terminal_blue: {
      frame: '#C2CDD8', trim: '#244A86', rubber: '#222730', brake: '#D93848',
      casePrimary: '#2F6FD6', caseSecondary: '#E07A3B', duffel: '#3B5E54',
      brass: '#D4A24C', led: '#00E5FF', adBg: '#162C52'
    },
    aviation_amber: {
      frame: '#B8C2CC', trim: '#D68924', rubber: '#20242B', brake: '#C93B4B',
      casePrimary: '#364559', caseSecondary: '#C93B4B', duffel: '#6E4B32',
      brass: '#E2B24E', led: '#FF9E2C', adBg: '#2B2318'
    },
    executive_silver: {
      frame: '#D0D8E0', trim: '#343C48', rubber: '#1E2229', brake: '#E04848',
      casePrimary: '#2E3440', caseSecondary: '#3B7A6C', duffel: '#4B5563',
      brass: '#C9A45C', led: '#38BDF8', adBg: '#1E2530'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terminal_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const length = cartLength * S;
  const rearW = 0.64 * S;
  const frontW = 0.50 * S;
  const rWheel = 0.088 * S;
  const tireW = 0.044 * S;
  const deckY = 0.242 * S;
  const deckThick = 0.024 * S;
  const deckTopY = deckY + deckThick * 0.5;
  const handleH = 1.03 * S;
  const handleZ = -length * 0.49;
  const frontAxleZ = length * 0.34;
  const rearAxleZ = -length * 0.36;
  const frontTrackHalfW = frontW * 0.40;
  const rearTrackHalfW = rearW * 0.43;
  const basketY = 0.72 * S;
  const basketD = 0.26 * S;
  const basketRearZ = -length * 0.455;
  const basketFrontZ = basketRearZ + basketD;
  const rTube = 0.017 * S;

  const L = strictLayout({
    S, length, rearW, frontW, rearHalfW: rearW * 0.5, frontHalfW: frontW * 0.5,
    rWheel, tireW, deckY, deckThick, deckTopY, handleH, handleZ,
    frontAxleZ, rearAxleZ, frontTrackHalfW, rearTrackHalfW,
    basketY, basketD, basketRearZ, basketFrontZ, rTube, hasLuggageLoad
  });

  const matFrame = makeMat('mat_cart_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_cart_trim', 'primary_surface', {
    color: pal.trim, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.45
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_cart_grip', 'secondary_trim', {
    color: '#1D2128', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matBrake = makeMat('mat_cart_brake', 'cloth_accent', {
    color: pal.brake, roughness: 0.42, metalness: 0.06
  });
  const matTire = makeMat('mat_cart_tire', 'secondary_trim', {
    color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matRim = makeMat('mat_cart_rim', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });
  const matHub = makeMat('mat_cart_hub', 'metal_hardware', {
    color: '#464E59', roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x'
  });
  const matCaliper = makeMat('mat_cart_caliper', 'primary_surface', {
    color: pal.trim, roughness: 0.34, metalness: 0.16, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCaseA = makeMat('mat_luggage_primary', 'primary_surface', {
    color: pal.casePrimary, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matCaseB = makeMat('mat_luggage_secondary', 'cloth_accent', {
    color: pal.caseSecondary, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.40
  });
  const matDuffel = makeMat('mat_luggage_duffel', 'cloth_accent', {
    color: pal.duffel, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_luggage_leather', 'wood_natural', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matLed = makeMat('mat_cart_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matAdDecal = makeCanvasDecal('mat_cart_ad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.adBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERMINAL 1', w * 0.5, h * 0.34, w - 64);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('BAGGAGE EXPRESS · GATE A12', w * 0.5, h * 0.64, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.22, h * 0.78, w * 0.56, 10);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.52
  });

  const matTagDecal = makeCanvasDecal('mat_luggage_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#244A86';
    ctx2d.fillRect(0, 0, w, h * 0.32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRIORITY · KUL', w * 0.5, h * 0.16, w - 24);
    ctx2d.fillStyle = '#1E2229';
    for (let i = 0; i < 14; i++) {
      const bw = i % 3 === 0 ? 9 : 4;
      ctx2d.fillRect(24 + i * 16, h * 0.44, bw, h * 0.40);
    }
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terminal_blue;
    const lx = rHex(applied.accentColor, p.led);
    if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_brake) matByName.mat_cart_brake.color.set(p.brake);
    if (matByName.mat_cart_rim) matByName.mat_cart_rim.color.set(p.frame);
    if (matByName.mat_cart_caliper) matByName.mat_cart_caliper.color.set(p.trim);
    if (matByName.mat_luggage_primary) matByName.mat_luggage_primary.color.set(p.casePrimary);
    if (matByName.mat_luggage_secondary) matByName.mat_luggage_secondary.color.set(p.caseSecondary);
    if (matByName.mat_luggage_duffel) matByName.mat_luggage_duffel.color.set(p.duffel);
    if (matByName.mat_cart_led) {
      matByName.mat_cart_led.color.set(lx);
      setDayEmissive(matByName.mat_cart_led, lx, 0.28);
      setNightEmissive(matByName.mat_cart_led, lx, 1.45);
    }
    if (matByName.mat_cart_ad_decal) {
      setDayEmissive(matByName.mat_cart_ad_decal, '#FFFFFF', 0.06);
      setNightEmissive(matByName.mat_cart_ad_decal, '#FFFFFF', 0.52);
    }
  });

  // 1. Single-Root Kinematic Hierarchy
  const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
    role: 'vehicle_chassis',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-4, 4], z: [-4, 4] }
  }));

  // 2. Trapezoidal Tubular Lower Chassis Frame + Protective Corner Bumpers
  const frontZ = L.length * 0.46;
  const rearZ = -L.length * 0.44;
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const railPts = [
      [sgn * L.rearHalfW, L.deckY, rearZ],
      [sgn * (L.rearHalfW * 0.96), L.deckY, -L.length * 0.05],
      [sgn * L.frontHalfW, L.deckY, frontZ - 0.06 * S],
      [sgn * (L.frontHalfW * 0.72), L.deckY, frontZ]
    ];
    const railGeo = makeTaperedTube(railPts, L.rTube, 14, 8);
    chassisPivot.add(markNamedPart(makeMesh(`chassis_rail_${side}`, railGeo, matFrame)));
    railGeo.dispose();

    const fBumper = makeMesh(
      `bumper_f_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.088 * S, 0.016 * S, 2, 2.5)),
      matRubber
    );
    fBumper.position.set(sgn * (L.frontHalfW * 0.92), L.deckY, frontZ - 0.02 * S);
    const rBumper = makeMesh(
      `bumper_r_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.072 * S, 0.014 * S, 2, 2.5)),
      matRubber
    );
    rBumper.position.set(sgn * (L.rearHalfW + 0.008 * S), L.deckY, rearZ - 0.008 * S);
    chassisPivot.add(fBumper, rBumper);
  }

  const noseBarGeo = makeTaperedTube([
    [-L.frontHalfW * 0.74, L.deckY, frontZ],
    [0, L.deckY, frontZ + 0.024 * S],
    [L.frontHalfW * 0.74, L.deckY, frontZ]
  ], L.rTube, 10, 8);
  chassisPivot.add(makeMesh('chassis_nose_bar', noseBarGeo, matFrame));
  noseBarGeo.dispose();

  const noseGuard = makeMesh(
    'front_nose_bumper',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.76, 0.052 * S, 0.044 * S, 0.014 * S, 2, 2.5)),
    matRubber
  );
  noseGuard.position.set(0, L.deckY, frontZ + 0.028 * S);
  chassisPivot.add(noseGuard);

  makeStrutBetween('chassis_rear_bar', [-L.rearHalfW, L.deckY, rearZ], [L.rearHalfW, L.deckY, rearZ], L.rTube * 0.95, matFrame, { parent: chassisPivot });
  makeStrutBetween('chassis_mid_crossbar', [-L.rearHalfW * 0.92, L.deckY - 0.012 * S, 0.02 * S], [L.rearHalfW * 0.92, L.deckY - 0.012 * S, 0.02 * S], L.rTube * 0.85, matFrame, { parent: chassisPivot });

  // 3. Slatted Anti-Slip Luggage Deck + Front Luggage Stop Rail
  const deckLen = L.length * 0.78;
  const deckCenterZ = 0.03 * S;
  const deckBase = markNamedPart(makeMesh(
    'deck_frame_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.94, L.deckThick, deckLen, 0.008 * S, 2, 2.8)),
    matTrim
  ));
  deckBase.position.set(0, L.deckY, deckCenterZ);
  chassisPivot.add(deckBase);

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.012 * S, deckLen - 0.04 * S, 0.004 * S, 1, 3.0));
  for (let i = 0; i < 5; i++) {
    const sx = (-2 + i) * 0.095 * S;
    const slat = makeMesh(`deck_slat_${i + 1}`, slatGeo, matFrame);
    slat.position.set(sx, L.deckTopY + 0.006 * S, deckCenterZ);
    chassisPivot.add(slat);
  }
  slatGeo.dispose();

  const gripStripGeo = makeRoundedBox(0.032 * S, 0.009 * S, deckLen - 0.08 * S, 0.003 * S, 1, 2.8);
  for (const sgn of [-1, 1]) {
    const strip = makeMesh(`deck_grip_${sgn > 0 ? 'l' : 'r'}`, gripStripGeo, matRubber);
    strip.position.set(sgn * 0.142 * S, L.deckTopY + 0.0045 * S, deckCenterZ);
    chassisPivot.add(strip);
  }
  gripStripGeo.dispose();

  const stopRailPts = [
    [-L.frontHalfW * 0.82, L.deckY, frontZ - 0.03 * S],
    [-L.frontHalfW * 0.78, L.deckY + 0.145 * S, frontZ - 0.01 * S],
    [0, L.deckY + 0.16 * S, frontZ + 0.005 * S],
    [L.frontHalfW * 0.78, L.deckY + 0.145 * S, frontZ - 0.01 * S],
    [L.frontHalfW * 0.82, L.deckY, frontZ - 0.03 * S]
  ];
  const stopRailGeo = makeTaperedTube(stopRailPts, 0.013 * S, 14, 8);
  chassisPivot.add(markNamedPart(makeMesh('front_stop_rail', stopRailGeo, matFrame)));
  stopRailGeo.dispose();

  // 4. Swept Rear A-Frame Uprights, Push Handle, Coin Lock & Articulated Brake Bar
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const upPts = [
      [sgn * L.rearHalfW, L.deckY, rearZ],
      [sgn * L.rearHalfW, L.deckY + 0.34 * S, rearZ - 0.025 * S],
      [sgn * L.rearHalfW, L.basketY + 0.10 * S, L.handleZ + 0.02 * S],
      [sgn * (L.rearHalfW * 0.96), L.handleH, L.handleZ]
    ];
    const upGeo = makeTaperedTube(upPts, L.rTube, 14, 8);
    chassisPivot.add(markNamedPart(makeMesh(`upright_tube_${side}`, upGeo, matFrame)));
    upGeo.dispose();

    makeStrutBetween(
      `upright_brace_${side}`,
      [sgn * (L.rearHalfW * 0.94), L.deckY, -L.length * 0.15],
      [sgn * L.rearHalfW, L.basketY - 0.04 * S, L.handleZ + 0.03 * S],
      0.013 * S,
      matFrame,
      { parent: chassisPivot }
    );
  }

  makeStrutBetween('upright_crossbar_low', [-L.rearHalfW, L.deckY + 0.18 * S, rearZ - 0.012 * S], [L.rearHalfW, L.deckY + 0.18 * S, rearZ - 0.012 * S], 0.012 * S, matFrame, { parent: chassisPivot });
  makeStrutBetween('upright_crossbar_mid', [-L.rearHalfW, L.basketY - 0.15 * S, L.handleZ + 0.035 * S], [L.rearHalfW, L.basketY - 0.15 * S, L.handleZ + 0.035 * S], 0.012 * S, matFrame, { parent: chassisPivot });

  makeStrutBetween('push_handle_bar', [-L.rearHalfW * 0.96, L.handleH, L.handleZ], [L.rearHalfW * 0.96, L.handleH, L.handleZ], 0.016 * S, matFrame, { parent: chassisPivot });
  const gripSleeve = markNamedPart(makeMesh(
    'push_handle_grip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rearW * 0.72, 0.040 * S, 0.040 * S, 0.016 * S, 2, 2.4)),
    matGrip
  ));
  gripSleeve.position.set(0, L.handleH, L.handleZ);
  chassisPivot.add(gripSleeve);

  const capGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 10);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`handle_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTrim);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (L.rearHalfW * 0.96), L.handleH, L.handleZ);
    chassisPivot.add(cap);
  }
  capGeo.dispose();

  // Asymmetric focal accent: right-hand coin/card dock housing + LED status strip
  const lockBox = markNamedPart(makeMesh(
    'coin_lock_box',
    makeRecessedPanel(0.088 * S, 0.095 * S, 0.068 * S, 0.014 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
    matTrim
  ));
  lockBox.position.set(-L.rearHalfW * 0.72, L.handleH - 0.055 * S, L.handleZ - 0.012 * S);
  const lockLed = makeMesh(
    'coin_lock_led',
    makeRoundedBox(0.048 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.8),
    matLed,
    false
  );
  lockLed.position.set(-L.rearHalfW * 0.72, L.handleH - 0.022 * S, L.handleZ - 0.042 * S);
  const lockSlot = makeMesh(
    'coin_lock_slot',
    makeRoundedBox(0.036 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 3.0),
    matBrass
  );
  lockSlot.position.set(-L.rearHalfW * 0.72, L.handleH - 0.062 * S, L.handleZ - 0.038 * S);
  chassisPivot.add(lockBox, lockLed, lockSlot);

  // Articulated Push-to-Release Brake Handle Bar
  const brakePivot = markNamedPart(mountPivotAtLocal('brake_handle_pivot', chassisPivot, [0, L.handleH + 0.010 * S, L.handleZ + 0.038 * S], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 26] },
    defaultOpenRatio: openAmount
  }));
  const brakeOffset = makeOffsetGroup(brakePivot, 'brake_handle_offset', { rot: [openAmount * 0.42, 0, 0] });
  const brakeBarGeo = makeTaperedTube([
    [-L.rearHalfW * 0.68, 0, 0],
    [-L.rearHalfW * 0.64, 0.044 * S, -0.042 * S],
    [L.rearHalfW * 0.64, 0.044 * S, -0.042 * S],
    [L.rearHalfW * 0.68, 0, 0]
  ], 0.013 * S, 14, 8);
  brakeOffset.add(markNamedPart(makeMesh('brake_bar_tube', brakeBarGeo, matBrake)));
  brakeBarGeo.dispose();

  for (const sgn of [-1, 1]) {
    const bBrk = makeMesh(`brake_pivot_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.056 * S, 0.006 * S, 1, 2.8), matTrim);
    bBrk.position.set(sgn * (L.rearHalfW * 0.68), L.handleH + 0.004 * S, L.handleZ + 0.018 * S);
    chassisPivot.add(bBrk);
  }
  makeStrutBetween(
    'brake_linkage_rod_r',
    [-L.rearHalfW * 0.90, L.handleH - 0.02 * S, L.handleZ + 0.02 * S],
    [-L.rearTrackHalfW, L.rWheel + 0.04 * S, L.rearAxleZ],
    0.007 * S,
    matHub,
    { parent: chassisPivot }
  );

  // 5. Upper Carry-On Basket + Articulated Front Gate Flap + Terminal Wayfinding Board
  const basketW = L.rearW * 0.92;
  const basketCenterZ = (L.basketRearZ + L.basketFrontZ) * 0.5;
  const basketTray = markNamedPart(makeMesh(
    'basket_tray',
    bakeConvexEdgeHighlight(makeRoundedBox(basketW, 0.020 * S, L.basketD, 0.006 * S, 2, 2.8)),
    matTrim
  ));
  basketTray.position.set(0, L.basketY, basketCenterZ);
  chassisPivot.add(basketTray);

  const basketRimH = L.basketY + 0.155 * S;
  const basketRimPts = [
    [-basketW * 0.5, basketRimH, L.basketRearZ],
    [-basketW * 0.5, basketRimH, L.basketFrontZ],
    [basketW * 0.5, basketRimH, L.basketFrontZ],
    [basketW * 0.5, basketRimH, L.basketRearZ]
  ];
  const basketRimGeo = makeTaperedTube(basketRimPts, 0.011 * S, 14, 8);
  chassisPivot.add(makeMesh('basket_rim_tube', basketRimGeo, matFrame));
  basketRimGeo.dispose();

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(`basket_post_f_${side}`, [sgn * basketW * 0.5, L.basketY, L.basketFrontZ], [sgn * basketW * 0.5, basketRimH, L.basketFrontZ], 0.010 * S, matFrame, { parent: chassisPivot });
    makeStrutBetween(`basket_side_mid_${side}`, [sgn * basketW * 0.5, L.basketY + 0.078 * S, L.basketRearZ], [sgn * basketW * 0.5, L.basketY + 0.078 * S, L.basketFrontZ], 0.008 * S, matFrame, { parent: chassisPivot });
  }
  makeStrutBetween('basket_back_rail', [-basketW * 0.5, basketRimH, L.basketRearZ], [basketW * 0.5, basketRimH, L.basketRearZ], 0.010 * S, matFrame, { parent: chassisPivot });

  const basketFlapPivot = markNamedPart(mountPivotAtLocal('basket_flap_pivot', chassisPivot, [0, basketRimH, L.basketFrontZ], {
    role: 'basket_gate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const basketFlapOffset = makeOffsetGroup(basketFlapPivot, 'basket_flap_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const flapPanel = markNamedPart(makeMesh(
    'basket_flap_panel',
    bakeConvexEdgeHighlight(makeRoundedBox(basketW * 0.88, 0.125 * S, 0.014 * S, 0.005 * S, 1, 2.8)),
    matFrame
  ));
  flapPanel.position.set(0, -0.072 * S, 0);
  basketFlapOffset.add(flapPanel);
  for (const sgn of [-1, 1]) {
    const hLoop = makeMesh(`basket_flap_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6), matTrim);
    hLoop.position.set(sgn * basketW * 0.34, 0, 0);
    basketFlapOffset.add(hLoop);
  }

  // Rear-Facing Terminal Wayfinding / Ad Display Board
  const adBoardW = basketW * 0.94;
  const adBoardH = 0.25 * S;
  const adBoardY = L.basketY - 0.035 * S;
  const adBoard = markNamedPart(makeMesh(
    'ad_board_frame',
    makeRecessedPanel(adBoardW, adBoardH, 0.032 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
    matTrim
  ));
  adBoard.position.set(0, adBoardY, L.basketRearZ - 0.022 * S);
  chassisPivot.add(adBoard);

  mountSurfaceDecal('ad_board_decal_back', adBoard, matAdDecal, [adBoardW - 0.044 * S, adBoardH - 0.044 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.0045 * S,
    parent: chassisPivot
  });
  mountSurfaceDecal('ad_board_decal_front', adBoard, matAdDecal, [adBoardW - 0.056 * S, adBoardH - 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: chassisPivot
  });

  const adLedStrip = makeMesh(
    'ad_board_led_strip',
    makeRoundedBox(adBoardW * 0.82, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.8),
    matLed,
    false
  );
  adLedStrip.position.set(0, adBoardY + adBoardH * 0.5 + 0.008 * S, L.basketRearZ - 0.024 * S);
  chassisPivot.add(adLedStrip);

  // 6. Four Heavy-Duty Caster Wheel Assemblies (Front Swivel + Rear Fixed with Brake Axle)
  makeStrutBetween(
    'rear_axle_bar',
    [-L.rearTrackHalfW, L.rWheel, L.rearAxleZ],
    [L.rearTrackHalfW, L.rWheel, L.rearAxleZ],
    0.016 * S,
    matHub,
    { parent: chassisPivot }
  );

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const drumGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0, 0.024 * S]], 10);
  drumGeo.rotateZ(Math.PI * 0.5);

  const plateLocalY = L.rWheel + 0.032 * S;
  const forkSpanX = L.tireW * 0.5 + 0.014 * S;

  for (const [axleTag, zPos, trackHalfW, canSteer] of [
    ['f', L.frontAxleZ, L.frontTrackHalfW, true],
    ['r', L.rearAxleZ, L.rearTrackHalfW, false]
  ]) {
    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const wx = sgn * trackHalfW;

      makeStrutBetween(
        `caster_kingpin_${axleTag}${side}`,
        [wx, L.rWheel + plateLocalY - 0.004 * S, zPos],
        [wx, L.deckY + 0.005 * S, zPos],
        0.020 * S,
        matHub,
        { parent: chassisPivot }
      );

      let wheelParent = chassisPivot;
      let wheelLocalPos = [wx, L.rWheel, zPos];

      if (canSteer) {
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [wx, L.rWheel, zPos], {
          role: 'wheel_steer',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['y'],
          limitsDeg: { y: [-35, 35] }
        }));
        const plate = makeMesh(`caster_plate_${axleTag}${side}`, plateGeo, matHub);
        plate.position.set(0, plateLocalY, 0);
        steerPivot.add(plate);
        for (const fSgn of [-1, 1]) {
          makeStrutBetween(
            `caster_fork_${axleTag}${side}_${fSgn > 0 ? 'l' : 'r'}`,
            [fSgn * forkSpanX, plateLocalY, 0.010 * S],
            [fSgn * forkSpanX, 0, 0],
            0.010 * S,
            matFrame,
            { parent: steerPivot }
          );
        }
        wheelParent = steerPivot;
        wheelLocalPos = [0, 0, 0];
      } else {
        const plate = makeMesh(`caster_plate_${axleTag}${side}`, plateGeo, matHub);
        plate.position.set(wx, L.rWheel + plateLocalY, zPos);
        chassisPivot.add(plate);
        for (const fSgn of [-1, 1]) {
          makeStrutBetween(
            `caster_fork_${axleTag}${side}_${fSgn > 0 ? 'l' : 'r'}`,
            [wx + fSgn * forkSpanX, L.rWheel + plateLocalY, zPos],
            [wx + fSgn * forkSpanX, L.rWheel, zPos],
            0.011 * S,
            matFrame,
            { parent: chassisPivot }
          );
        }
        const drum = makeMesh(`rear_brake_drum_${side}`, drumGeo, matBrake);
        drum.position.set(wx - sgn * (forkSpanX + 0.016 * S), L.rWheel, zPos);
        chassisPivot.add(drum);
      }

      const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, wheelParent, wheelLocalPos, {
        role: 'wheel_roll',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
      }));
      buildVehicleWheel(`wheel_${axleTag}${side}`, wheelPivot, {
        scale: S,
        wheelR: L.rWheel,
        tireW: L.tireW,
        side,
        spokeCount: 5
      }, {
        tire: matTire,
        rim: matRim,
        rotor: matHub,
        caliper: matCaliper
      });
    }
  }
  plateGeo.dispose();
  drumGeo.dispose();

  // 7. Optional Stylized Stacked Luggage Load (Structure Knob)
  if (hasLuggageLoad) {
    const deckRestY = L.deckTopY + 0.012 * S;

    // Large hard-shell spinner suitcase lying flat on the deck
    const caseAW = 0.44 * S;
    const caseAH = 0.22 * S;
    const caseAD = 0.60 * S;
    const caseAZ = 0.11 * S;
    const caseAY = deckRestY + caseAH * 0.5;
    const caseAMesh = markNamedPart(makeMesh(
      'luggage_large_case',
      bakeConvexEdgeHighlight(makeRoundedBox(caseAW, caseAH, caseAD, 0.032 * S, 2, 2.35)),
      matCaseA
    ));
    caseAMesh.position.set(-0.012 * S, caseAY, caseAZ);
    caseAMesh.rotation.y = (rand() - 0.5) * 0.05;
    chassisPivot.add(caseAMesh);

    const ridgeGeo = makeRoundedBox(caseAW + 0.010 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.8);
    for (const [ri, rzOff] of [[1, -0.16], [2, 0.0], [3, 0.16]]) {
      const ridge = makeMesh(`luggage_large_ridge_${ri}`, ridgeGeo, matCaseA);
      ridge.position.set(0, 0, rzOff * S);
      caseAMesh.add(ridge);
    }
    ridgeGeo.dispose();

    const caseAHandle = makeMesh('luggage_large_handle', makeRoundedBox(0.032 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.6), matRubber);
    caseAHandle.position.set(caseAW * 0.5 + 0.012 * S, 0, 0);
    const caseAPull = makeMesh('luggage_large_pull_grip', makeRoundedBox(0.14 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.6), matRubber);
    caseAPull.position.set(0, 0, caseAD * 0.5 + 0.014 * S);
    caseAMesh.add(caseAHandle, caseAPull);

    mountSurfaceDecal('luggage_large_tag', caseAMesh, matTagDecal, [0.14 * S, 0.072 * S], {
      face: '+y',
      offsetUV: [0.09 * S, -0.14 * S],
      surfaceOffset: 0.0045 * S,
      parent: caseAMesh
    });

    // Medium carry-on suitcase stacked asymmetrically on top (clear of upper basket)
    const caseBW = 0.34 * S;
    const caseBH = 0.18 * S;
    const caseBD = 0.44 * S;
    const caseBY = deckRestY + caseAH + caseBH * 0.5 - 0.004 * S;
    const caseBZ = 0.16 * S;
    const caseBMesh = markNamedPart(makeMesh(
      'luggage_carryon_case',
      bakeConvexEdgeHighlight(makeRoundedBox(caseBW, caseBH, caseBD, 0.026 * S, 2, 2.35)),
      matCaseB
    ));
    caseBMesh.position.set(0.022 * S, caseBY, caseBZ);
    caseBMesh.rotation.y = 0.09;
    chassisPivot.add(caseBMesh);

    const strapGeo = makeRoundedBox(caseBW + 0.014 * S, caseBH + 0.012 * S, 0.032 * S, 0.006 * S, 1, 2.8);
    for (const [si, szOff] of [[1, -0.11], [2, 0.11]]) {
      const strap = makeMesh(`luggage_carryon_strap_${si}`, strapGeo, matLeather);
      strap.position.set(0, 0, szOff * S);
      caseBMesh.add(strap);

      const buckle = makeMesh(`luggage_carryon_buckle_${si}`, makeRoundedBox(0.038 * S, 0.014 * S, 0.040 * S, 0.004 * S, 1, 2.8), matBrass);
      buckle.position.set(0, caseBH * 0.5 + 0.008 * S, szOff * S);
      caseBMesh.add(buckle);
    }
    strapGeo.dispose();

    const caseBHandle = makeMesh('luggage_carryon_handle', makeRoundedBox(0.12 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.6), matLeather);
    caseBHandle.position.set(0, caseBH * 0.5 + 0.012 * S, 0);
    caseBMesh.add(caseBHandle);

    // Structured travel duffel tucked cleanly inside the upper carry-on basket
    const duffelW = basketW * 0.68;
    const duffelH = 0.17 * S;
    const duffelD = L.basketD * 0.72;
    const duffelMesh = markNamedPart(makeMesh(
      'luggage_basket_duffel',
      bakeConvexEdgeHighlight(makeRoundedBox(duffelW, duffelH, duffelD, 0.036 * S, 2, 2.25)),
      matDuffel
    ));
    duffelMesh.position.set(-0.02 * S, L.basketY + 0.010 * S + duffelH * 0.5, basketCenterZ);
    duffelMesh.rotation.y = -0.06;
    chassisPivot.add(duffelMesh);

    const duffelPocket = makeMesh('luggage_duffel_pocket', makeRoundedBox(duffelW * 0.52, duffelH * 0.58, 0.028 * S, 0.008 * S, 1, 2.6), matLeather);
    duffelPocket.position.set(0, -0.01 * S, duffelD * 0.5 + 0.008 * S);
    const duffelZip = makeMesh('luggage_duffel_clasp', makeRoundedBox(0.044 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.8), matBrass);
    duffelZip.position.set(0, duffelH * 0.14, duffelD * 0.5 + 0.020 * S);
    duffelMesh.add(duffelPocket, duffelZip);
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('driver_seat', chassisPivot, [0, 0.0, L.handleZ - 0.36 * S], [0, 0, 0], {
    accepts: ['character_driver']
  });
  addSocket('cargo_slot_1', chassisPivot, [0, L.deckTopY + 0.012 * S, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cargo_slot_2', chassisPivot, [0, L.deckTopY + 0.012 * S, -0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', chassisPivot, [0, L.basketY + 0.012 * S, basketCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisPivot, {
    name: 'col_cart_body',
    type: 'box',
    parentNode: chassisPivot,
    layer: 'vehicle'
  });
  addCollider({
    name: 'col_cart_upright_handle',
    type: 'box',
    parentNode: chassisPivot,
    center: [0, (L.deckY + L.handleH) * 0.5, L.handleZ + 0.04 * S],
    halfExtents: [L.rearHalfW, (L.handleH - L.deckY) * 0.5, 0.14 * S],
    layer: 'vehicle'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {
      wheelRadius: Number(L.rWheel.toFixed(4)),
      wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
    }
  });
}