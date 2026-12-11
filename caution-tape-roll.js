// Asset: caution_tape_roll | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized worksite caution tape roll with 3D helical hazard stripes, unfurling ribbon tail & optional dispenser stand.
// Rig: static_diorama (zeroed spool_pivot + cutter_pivot) | Align: bottom-only

export const meta = {
  id: 'caution_tape_roll',
  name: 'Caution Tape Roll',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'customizable_colorway', 'night_reflective'],
  sceneTags: ['caution', 'tape', 'hazard', 'construction', 'safety', 'signage', 'worksite', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of tape roll or dispenser lock cap for stacking small props or cones',
    slot_1: 'Unfurled tape tail anchor point for attaching clips, tags, or barrier posts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_caution',
      options: ['classic_caution', 'danger_red', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasDispenserStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    unrollAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Worksite Dispenser Roll',
      values: { colorway: 'classic_caution', accentColor: '', rollDiameter: 0.32, hasDispenserStand: true, unrollAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Roll',
      values: { colorway: 'classic_caution', accentColor: '', rollDiameter: 0.24, hasDispenserStand: false, unrollAmount: 0.20, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Barrier Reel',
      values: { colorway: 'hazard_orange', accentColor: '', rollDiameter: 0.42, hasDispenserStand: true, unrollAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Patrol Beacon Roll',
      values: { colorway: 'danger_red', accentColor: '#FF9E2C', rollDiameter: 0.34, hasDispenserStand: true, unrollAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose Unfurled Danger Roll',
      values: { colorway: 'danger_red', accentColor: '#00E5FF', rollDiameter: 0.36, hasDispenserStand: false, unrollAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'foldable_hazard_barricade',
    'worksite_warning_beacon',
    'retractable_stanchion_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_caution', 'danger_red', 'hazard_orange'], 'classic_caution');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollDiameter = clamp(options.rollDiameter, 0.24, 0.42, 0.32);
  const hasDispenserStand = options.hasDispenserStand !== undefined ? Boolean(options.hasDispenserStand) : true;
  const unrollAmount = clamp(options.unrollAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollDiameter, hasDispenserStand, unrollAmount, nightMode, scale: scaleVal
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
    classic_caution: {
      tape: '#F5C400',
      stripe: '#22262C',
      cardboard: '#9C6B3F',
      steel: '#4A5360',
      chrome: '#B8C4D0',
      rubber: '#2B3038',
      beacon: '#FF9E2C',
      labelText: 'CAUTION',
      labelBg: '#F5C400',
      labelInk: '#1E2228'
    },
    danger_red: {
      tape: '#D9383A',
      stripe: '#F4EFE6',
      cardboard: '#8B5D36',
      steel: '#3A414A',
      chrome: '#C2CDD8',
      rubber: '#252A30',
      beacon: '#FF3B6B',
      labelText: 'DANGER',
      labelBg: '#D9383A',
      labelInk: '#FFF6E5'
    },
    hazard_orange: {
      tape: '#F06A1A',
      stripe: '#23272E',
      cardboard: '#96663B',
      steel: '#444C57',
      chrome: '#B8C4D0',
      rubber: '#292E36',
      beacon: '#00E5FF',
      labelText: 'WARNING',
      labelBg: '#F06A1A',
      labelInk: '#1D2026'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_caution;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rOuter = rollDiameter * 0.5 * S;
  const rInner = rOuter * 0.46;
  const rCoreOut = rInner + 0.003 * S;
  const rCoreIn = Math.max(0.032 * S, rInner * 0.74);
  const tapeH = 0.115 * S;
  const footH = hasDispenserStand ? 0.018 * S : 0;
  const baseThick = hasDispenserStand ? 0.026 * S : 0;
  const rollBaseY = hasDispenserStand ? (footH + baseThick - 0.002 * S) : 0;
  const baseW = rOuter * 2.38;
  const baseD = rOuter * 2.24;
  const rSpindle = rCoreIn * 0.72;
  const spindleTopY = rollBaseY + tapeH + 0.048 * S;
  const tailLen = (0.14 + unrollAmount * 0.34) * S;

  const L = strictLayout({
    S, rOuter, rInner, rCoreOut, rCoreIn, tapeH,
    footH, baseThick, rollBaseY, baseW, baseD,
    rSpindle, spindleTopY, tailLen, hasDispenserStand, unrollAmount
  });

  const matTape = makeMat('mat_tape_body', 'primary_surface', {
    color: pal.tape,
    roughness: 0.36,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_tape_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.44,
    metalness: 0.05
  });
  const matCardboard = makeMat('mat_core_cardboard', 'wood_natural', {
    color: pal.cardboard,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matSteel = makeMat('mat_dispenser_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_dispenser_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_dispenser_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_caution;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tape_body) matByName.mat_tape_body.color.set(p.tape);
    if (matByName.mat_tape_stripe) matByName.mat_tape_stripe.color.set(p.stripe);
    if (matByName.mat_core_cardboard) matByName.mat_core_cardboard.color.set(p.cardboard);
    if (matByName.mat_dispenser_steel) matByName.mat_dispenser_steel.color.set(p.steel);
    if (matByName.mat_dispenser_chrome) matByName.mat_dispenser_chrome.color.set(p.chrome);
    if (matByName.mat_dispenser_rubber) matByName.mat_dispenser_rubber.color.set(p.rubber);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.45);
    }
  });

  if (L.hasDispenserStand) {
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseThick, L.baseD, 0.012 * S, 2, 2.45));
    const baseMesh = markNamedPart(makeMesh('dispenser_base_plate', baseGeo, matSteel));
    baseMesh.position.set(0, L.footH + L.baseThick * 0.5, -0.01 * S);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.028 * S, 0.005 * S],
      [0.025 * S, L.footH + 0.004 * S],
      [0, L.footH + 0.004 * S]
    ], 14);
    for (const [fxIdx, sx] of [-1, 1].entries()) {
      for (const [fzIdx, sz] of [-1, 1].entries()) {
        const foot = makeMesh(`dispenser_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
        foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.39) - 0.01 * S);
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const spindleGeo = makeLatheProfile([
      [0, 0],
      [L.rSpindle * 1.42, 0],
      [L.rSpindle * 1.38, 0.016 * S],
      [L.rSpindle, 0.024 * S],
      [L.rSpindle, L.tapeH + 0.032 * S],
      [L.rSpindle * 0.78, L.tapeH + 0.044 * S],
      [0, L.tapeH + 0.044 * S]
    ], 20);
    const spindleMesh = markNamedPart(makeMesh('dispenser_spindle', spindleGeo, matChrome));
    spindleMesh.position.set(0, L.rollBaseY - 0.006 * S, 0);
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    const capPts = makeCogPoints(10, L.rCoreIn * 1.18, L.rCoreIn * 0.94, 0.45);
    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.024 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2
    }));
    const capMesh = markNamedPart(makeMesh('dispenser_lock_cap', capGeo, matRubber));
    capMesh.position.set(0, L.spindleTopY - 0.012 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const handleZ = -L.rOuter - 0.026 * S;
    const handlePts = [
      [-L.rOuter * 0.68, L.rollBaseY - 0.004 * S, handleZ],
      [-L.rOuter * 0.72, L.rollBaseY + L.tapeH * 0.92, handleZ - 0.010 * S],
      [-L.rOuter * 0.42, L.rollBaseY + L.tapeH + 0.088 * S, handleZ - 0.016 * S],
      [0, L.rollBaseY + L.tapeH + 0.098 * S, handleZ - 0.016 * S],
      [L.rOuter * 0.42, L.rollBaseY + L.tapeH + 0.088 * S, handleZ - 0.016 * S],
      [L.rOuter * 0.72, L.rollBaseY + L.tapeH * 0.92, handleZ - 0.010 * S],
      [L.rOuter * 0.68, L.rollBaseY - 0.004 * S, handleZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 24, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh('dispenser_handle_arch', handleGeo, matChrome));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(L.rOuter * 0.86, 0.032 * S, 0.034 * S, 0.011 * S, 2, 2.3);
    const gripMesh = markNamedPart(makeMesh('dispenser_handle_grip', gripGeo, matRubber));
    gripMesh.position.set(0, L.rollBaseY + L.tapeH + 0.098 * S, handleZ - 0.016 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const beaconPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4));
    const beaconPod = makeMesh('dispenser_beacon_housing', beaconPodGeo, matSteel);
    beaconPod.position.set(0, L.rollBaseY + L.tapeH + 0.120 * S, handleZ - 0.016 * S);
    animGroup.add(beaconPod);
    beaconPodGeo.dispose();

    const beaconLensGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.026 * S, 0.005 * S, 2, 2.2);
    const beaconLens = markNamedPart(makeMesh('dispenser_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(0, L.rollBaseY + L.tapeH + 0.133 * S, handleZ - 0.016 * S);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const cutterPivot = markNamedPart(mountPivotAtLocal('cutter_pivot', animGroup, [L.rOuter + 0.018 * S, L.rollBaseY + L.tapeH * 0.5, L.rOuter * 0.36], {
      role: 'cutter_guide',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-30, 30] }
    }));
    const cutterBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.tapeH * 1.06, 0.036 * S, 0.005 * S, 1, 2.6));
    const cutterBracket = makeMesh('dispenser_cutter_bracket', cutterBracketGeo, matSteel);
    cutterBracket.position.set(0.008 * S, 0, 0);
    cutterPivot.add(cutterBracket);
    cutterBracketGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.006 * S, -L.tapeH * 0.46],
      [0.012 * S, -L.tapeH * 0.42],
      [0.018 * S, -L.tapeH * 0.20],
      [0.012 * S, 0],
      [0.018 * S, L.tapeH * 0.20],
      [0.012 * S, L.tapeH * 0.42],
      [-0.006 * S, L.tapeH * 0.46]
    ], 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
    const bladeMesh = makeMesh('dispenser_cutter_blade', bladeGeo, matChrome);
    bladeMesh.position.set(0.014 * S, 0, 0.018 * S);
    cutterPivot.add(bladeMesh);
    bladeGeo.dispose();

    const boltGeo = makeBeveledExtrude(makeCogPoints(6, 0.010 * S, 0.0086 * S, 0.5), 0.009 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
    for (const [bIdx, bx, bz] of [[1, -L.baseW * 0.36, L.baseD * 0.36], [2, L.baseW * 0.36, L.baseD * 0.36], [3, -L.baseW * 0.36, -L.baseD * 0.36], [4, L.baseW * 0.36, -L.baseD * 0.36]]) {
      const bolt = makeMesh(`dispenser_bolt_${bIdx}`, boltGeo, matChrome);
      bolt.position.set(bx, L.footH + L.baseThick + 0.002 * S, bz - 0.01 * S);
      animGroup.add(bolt);
    }
    boltGeo.dispose();
  }

  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, L.rollBaseY, 0], {
    role: 'tape_spool',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const spoolOffset = makeOffsetGroup(spoolPivot, 'spool_spin_offset', { rot: [0, -L.unrollAmount * 0.85, 0] });

  const coreBev = 0.003 * S;
  const coreH = L.tapeH + 0.004 * S;
  const coreGeo = makeLatheProfile([
    [L.rCoreIn, 0],
    [L.rCoreOut, 0],
    [L.rCoreOut, coreH - coreBev],
    [L.rCoreOut - coreBev, coreH],
    [L.rCoreIn + coreBev, coreH],
    [L.rCoreIn, coreH - coreBev],
    [L.rCoreIn, 0]
  ], 28);
  const coreMesh = markNamedPart(makeMesh('tape_core_tube', coreGeo, matCardboard));
  spoolOffset.add(coreMesh);
  coreGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rCoreIn + 0.002 * S, 0.003 * S, 8, 24);
  for (const [rIdx, ry] of [[1, coreH * 0.28], [2, coreH * 0.72]]) {
    const ring = makeMesh(`tape_core_ring_${rIdx}`, innerRingGeo, matCardboard);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    spoolOffset.add(ring);
  }
  innerRingGeo.dispose();

  const bev = 0.0055 * S;
  const rollGeo = makeLatheProfile([
    [L.rInner, 0],
    [L.rOuter - bev, 0],
    [L.rOuter, bev],
    [L.rOuter, L.tapeH - bev],
    [L.rOuter - bev, L.tapeH],
    [L.rInner + bev * 0.5, L.tapeH],
    [L.rInner, L.tapeH - bev * 0.5],
    [L.rInner, 0]
  ], 36);
  const rollMesh = markNamedPart(makeMesh('tape_roll_body', rollGeo, matTape));
  spoolOffset.add(rollMesh);
  rollGeo.dispose();

  for (const [gIdx, frac] of [[1, 0.25], [2, 0.55], [3, 0.82]]) {
    const rGroove = L.rInner + (L.rOuter - L.rInner) * frac;
    const grooveGeo = new THREE.TorusGeometry(rGroove, 0.0024 * S, 6, 32);
    const groove = makeMesh(`tape_wind_groove_${gIdx}`, grooveGeo, matStripe);
    groove.rotation.x = Math.PI * 0.5;
    groove.position.set(0, L.tapeH + 0.0005 * S, 0);
    spoolOffset.add(groove);
    grooveGeo.dispose();
  }

  const stripeCount = 8;
  for (let i = 0; i < stripeCount; i++) {
    const startDeg = i * (360 / stripeCount);
    const stripeGeo = wrapRibbonOnSurface(L.rOuter, bev * 1.15, L.tapeH - bev * 1.15, {
      turns: 0.11,
      samples: 14,
      thickness: 0.0048 * S,
      width: (2 * Math.PI * L.rOuter / stripeCount) * 0.36,
      embed: 0.0022 * S,
      startDeg,
      profile: 'strap'
    });
    const stripeMesh = makeMesh(`tape_stripe_${i + 1}`, stripeGeo, matStripe);
    spoolOffset.add(stripeMesh);
    stripeGeo.dispose();
  }

  const matCautionDecal = makeCanvasDecal('mat_caution_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.fillRect(0, 0, w, 12);
    ctx2d.fillRect(0, h - 12, w, 12);
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelText, w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.04 });

  const decalW = Math.min(L.rOuter * 1.12, 0.16 * S);
  const decalH = L.tapeH * 0.52;
  for (const [tag, face] of [['f', '+z'], ['b', '-z'], ['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`tape_label_${tag}`, rollMesh, matCautionDecal, [decalW, decalH], {
      face,
      surfaceOffset: 0.0055 * S,
      conformToSurface: 'auto',
      conformSegX: 10,
      conformSegY: 2,
      parent: spoolOffset
    });
  }

  const tailY = L.rollBaseY + L.tapeH * 0.5;
  const tailStartX = L.rOuter - 0.004 * S;
  const tailPts = [
    [tailStartX, tailY, -0.012 * S],
    [tailStartX + 0.022 * S, tailY, 0.045 * S],
    [tailStartX + 0.012 * S, tailY, 0.045 * S + L.tailLen * 0.36],
    [tailStartX - 0.024 * S, tailY, 0.045 * S + L.tailLen * 0.72],
    [tailStartX + 0.018 * S, tailY, 0.045 * S + L.tailLen]
  ];
  const rRibbonThick = 0.0045 * S;
  const ribbonAspect = (L.tapeH * 0.44) / rRibbonThick;
  const tailGeo = makeTaperedTube(tailPts, rRibbonThick, 22, 8, {
    profile: 'ribbon',
    aspect: ribbonAspect,
    normalHint: [0, 1, 0]
  });
  const tailMesh = markNamedPart(makeMesh('tape_tail_ribbon', tailGeo, matTape));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tailStripeGeo = makeRoundedBox(0.011 * S, L.tapeH * 0.80, 0.022 * S, 0.002 * S, 1, 2.6);
  const stripeFracs = [0.22, 0.44, 0.66, 0.86];
  for (const [sIdx, tFrac] of stripeFracs.entries()) {
    const pIdx = Math.min(tailPts.length - 2, Math.floor(tFrac * (tailPts.length - 1)));
    const localT = (tFrac * (tailPts.length - 1)) - pIdx;
    const pA = tailPts[pIdx];
    const pB = tailPts[pIdx + 1];
    const sx = pA[0] + (pB[0] - pA[0]) * localT;
    const sz = pA[2] + (pB[2] - pA[2]) * localT;
    const yaw = Math.atan2(pB[0] - pA[0], pB[2] - pA[2]);
    const ts = makeMesh(`tape_tail_stripe_${sIdx + 1}`, tailStripeGeo, matStripe);
    ts.position.set(sx, tailY, sz);
    ts.rotation.set(0.32, yaw, 0);
    animGroup.add(ts);
  }
  tailStripeGeo.dispose();

  const tailTip = tailPts[tailPts.length - 1];
  const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.tapeH * 0.94, 0.028 * S, 0.005 * S, 1, 2.5));
  const clipBody = markNamedPart(makeMesh('tape_end_clip', clipBodyGeo, matSteel));
  clipBody.position.set(tailTip[0], tailY, tailTip[2]);
  animGroup.add(clipBody);
  clipBodyGeo.dispose();

  const clipBeaconGeo = makeRoundedBox(0.028 * S, L.tapeH * 0.42, 0.012 * S, 0.003 * S, 1, 2.2);
  const clipBeacon = makeMesh('tape_end_clip_reflector', clipBeaconGeo, matBeacon, false);
  clipBeacon.position.set(tailTip[0], tailY, tailTip[2] + 0.012 * S);
  animGroup.add(clipBeacon);
  clipBeaconGeo.dispose();

  const topSocketY = L.hasDispenserStand ? (L.spindleTopY + 0.004 * S) : (L.rollBaseY + L.tapeH + 0.004 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [tailTip[0], tailY, tailTip[2] + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_caution_tape_roll',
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