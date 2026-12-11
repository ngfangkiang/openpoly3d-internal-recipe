// Asset: skatepark_grind_rail | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Street-grade adjustable skatepark grind rail with gusseted stanchions, optional sponsor board, and night LEDs.
export const meta = {
  id: 'skatepark_grind_rail',
  name: 'Skatepark Grind Rail',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'grind_obstacle', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['skatepark', 'grind', 'rail', 'urban', 'street', 'obstacle', 'sports', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top center of the grind rail for skate props or mid-rail grind VFX',
    entry_port: 'Left entry end of the grind rail for approach alignment or grind spark trails',
    exit_port: 'Right exit end of the grind rail for dismount alignment or exit VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_red',
      options: ['street_red', 'urban_yellow', 'cyber_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railLength: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.50,
      max: 3.00,
      step: 0.10
    },
    railShape: {
      type: 'select',
      group: 'structure',
      default: 'flat_bar',
      options: ['flat_bar', 'round_tube', 'kinked_down']
    },
    hasSponsorBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Pro Flat Bar Rail',
      values: { colorway: 'street_red', accentColor: '', railLength: 2.20, railShape: 'flat_bar', hasSponsorBoard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Tube',
      values: { colorway: 'urban_yellow', accentColor: '', railLength: 1.50, railShape: 'round_tube', hasSponsorBoard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Long Competition Flat Bar',
      values: { colorway: 'street_red', accentColor: '', railLength: 3.00, railShape: 'flat_bar', hasSponsorBoard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Session Neon Rail',
      values: { colorway: 'cyber_teal', accentColor: '#00E5FF', railLength: 2.30, railShape: 'round_tube', hasSponsorBoard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Street Kinked Down Rail',
      values: { colorway: 'urban_yellow', accentColor: '#FF9E2C', railLength: 2.50, railShape: 'kinked_down', hasSponsorBoard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'skatepark_quarter_pipe',
    'skatepark_funbox_ramp',
    'street_skateboard_deck',
    'urban_traffic_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_red', 'urban_yellow', 'cyber_teal'], 'street_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railLength = clamp(options.railLength, 1.50, 3.00, 2.20);
  const railShape = pick(options.railShape, ['flat_bar', 'round_tube', 'kinked_down'], 'flat_bar');
  const hasSponsorBoard = options.hasSponsorBoard !== undefined ? Boolean(options.hasSponsorBoard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, railLength, railShape, hasSponsorBoard, nightMode, scale: scaleVal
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
    street_red:   { paint: '#C93B4B', iron: '#363D46', steel: '#C8D4E0', hardware: '#D4A24C', rubber: '#23272D', wax: '#F4E6C8', led: '#00E5FF', boardBg: '#222730', boardAccent: '#E84A5F' },
    urban_yellow: { paint: '#E5A922', iron: '#2F343C', steel: '#C2CEDB', hardware: '#C93B4B', rubber: '#20242A', wax: '#FFF4D8', led: '#FF9E2C', boardBg: '#1F242B', boardAccent: '#F2B83B' },
    cyber_teal:   { paint: '#268B9C', iron: '#2C323D', steel: '#C4D2E0', hardware: '#D4A24C', rubber: '#1E2229', wax: '#F0E8D5', led: '#FF3B6B', boardBg: '#1B222C', boardAccent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.street_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalLen = railLength * S;
  const halfL = totalLen * 0.5;
  const padH = 0.018 * S;
  const basePlateW = 0.16 * S;
  const basePlateH = 0.024 * S;
  const basePlateD = 0.52 * S;
  const baseTopY = padH + basePlateH - 0.004 * S;
  const railY = 0.42 * S;
  const railYHigh = 0.54 * S;
  const railYLow = 0.28 * S;
  const kinkX = -halfL * 0.18;
  const legInset = Math.min(0.24 * S, totalLen * 0.14);
  const legSpanX = halfL - legInset;
  const flatBarW = 0.072 * S;
  const flatBarH = 0.044 * S;
  const rTube = 0.028 * S;
  const rLed = 0.009 * S;
  const sleeveW = 0.064 * S;
  const innerPostW = 0.048 * S;
  const boardH = 0.185 * S;
  const boardThick = 0.018 * S;
  const smoothness = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.4) : 2.4;

  const L = strictLayout({
    S, totalLen, halfL, padH, basePlateW, basePlateH, basePlateD, baseTopY,
    railY, railYHigh, railYLow, kinkX, legInset, legSpanX,
    flatBarW, flatBarH, rTube, rLed, sleeveW, innerPostW,
    boardH, boardThick, smoothness
  });

  const evalRailCenterY = (x) => {
    if (railShape !== 'kinked_down') return L.railY;
    if (x <= L.kinkX) return L.railYHigh;
    const t = Math.max(0, Math.min(1, (x - L.kinkX) / (L.halfL - L.kinkX)));
    return L.railYHigh + (L.railYLow - L.railYHigh) * t;
  };

  const matPaint = makeMat('mat_rail_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.40, metalness: 0.34, hdrMetalness: 0.55,
    weathering: 'subtle', microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matIron = makeMat('mat_rail_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.52, metalness: 0.46, hdrMetalness: 0.78,
    weathering: 'subtle', microTexture: true, microKind: 'metal', normalScale: 0.24
  });
  const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.14
  });
  const matHardware = makeMat('mat_rail_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_rail_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matWax = makeMat('mat_skate_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.58, metalness: 0.02
  });
  const matLed = makeMat('mat_rail_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rail_paint) matByName.mat_rail_paint.color.set(p.paint);
    if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
    if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
    if (matByName.mat_rail_hardware) matByName.mat_rail_hardware.color.set(p.hardware);
    if (matByName.mat_rail_rubber) matByName.mat_rail_rubber.color.set(p.rubber);
    if (matByName.mat_skate_wax) matByName.mat_skate_wax.color.set(p.wax);
    if (matByName.mat_rail_led) {
      matByName.mat_rail_led.color.set(lHex);
      setDayEmissive(matByName.mat_rail_led, lHex, 0.14);
      setNightEmissive(matByName.mat_rail_led, lHex, 1.45);
    }
  });

  // 1. Primary Grind Rail Bar (Flat Bar / Round Tube / Kinked Down)
  let mainRailMesh = null;
  if (railShape === 'flat_bar') {
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalLen, L.flatBarH, L.flatBarW, 0.010 * S, 2, L.smoothness));
    mainRailMesh = markNamedPart(makeMesh('grind_rail_bar', barGeo, matPaint));
    mainRailMesh.position.set(0, L.railY, 0);
    animGroup.add(mainRailMesh);
    barGeo.dispose();

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalLen - 0.024 * S, 0.014 * S, L.flatBarW - 0.014 * S, 0.004 * S, 2, L.smoothness));
    const copingMesh = markNamedPart(makeMesh('grind_rail_coping', copingGeo, matSteel));
    copingMesh.position.set(0, L.railY + L.flatBarH * 0.5 + 0.004 * S, 0);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.flatBarH + 0.008 * S, L.flatBarW + 0.008 * S, 0.006 * S, 2, L.smoothness));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`rail_endcap_${sx < 0 ? 'l' : 'r'}`, endCapGeo, matIron);
      cap.position.set(sx * (L.halfL + 0.006 * S), L.railY, 0);
      animGroup.add(cap);
    }
    endCapGeo.dispose();

    const ledGeo = makeRoundedBox(L.totalLen - 0.18 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('rail_under_led', ledGeo, matLed, false));
    ledStrip.position.set(0, L.railY - L.flatBarH * 0.5 - 0.008 * S, 0);
    animGroup.add(ledStrip);
    ledGeo.dispose();
  } else if (railShape === 'round_tube') {
    const tubePts = [
      [-L.halfL - 0.04 * S, L.railY - 0.028 * S, 0],
      [-L.halfL + 0.06 * S, L.railY, 0],
      [0, L.railY, 0],
      [L.halfL - 0.06 * S, L.railY, 0],
      [L.halfL + 0.04 * S, L.railY - 0.028 * S, 0]
    ];
    const tubeGeo = makeTaperedTube(tubePts, L.rTube, 28, 14, { capEnds: true });
    mainRailMesh = markNamedPart(makeMesh('grind_rail_tube', tubeGeo, matSteel));
    animGroup.add(mainRailMesh);
    tubeGeo.dispose();

    const ringGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rTube + 0.007 * S, -0.022 * S],
      [L.rTube + 0.009 * S, -0.014 * S], [L.rTube + 0.009 * S, 0.014 * S],
      [L.rTube + 0.007 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    for (const [idx, rx] of [[1, -L.halfL * 0.62], [2, 0], [3, L.halfL * 0.62]]) {
      const collar = makeMesh(`rail_tube_collar_${idx}`, ringGeo, matPaint);
      collar.rotation.z = -Math.PI * 0.5;
      collar.position.set(rx, L.railY, 0);
      animGroup.add(collar);
    }
    ringGeo.dispose();

    const ledPts = [[-L.legSpanX + 0.06 * S, L.railY - L.rTube - 0.009 * S, 0], [L.legSpanX - 0.06 * S, L.railY - L.rTube - 0.009 * S, 0]];
    const ledGeo = makeTaperedTube(ledPts, L.rLed, 12, 8, { capEnds: true });
    const ledStrip = markNamedPart(makeMesh('rail_under_led', ledGeo, matLed, false));
    animGroup.add(ledStrip);
    ledGeo.dispose();
  } else {
    const kinkPts = [
      [-L.halfL - 0.03 * S, L.railYHigh - 0.022 * S, 0],
      [-L.halfL + 0.05 * S, L.railYHigh, 0],
      [L.kinkX - 0.06 * S, L.railYHigh, 0],
      [L.kinkX + 0.04 * S, L.railYHigh - 0.006 * S, 0],
      [L.halfL - 0.05 * S, L.railYLow, 0],
      [L.halfL + 0.03 * S, L.railYLow - 0.020 * S, 0]
    ];
    const kinkGeo = makeTaperedTube(kinkPts, L.rTube * 1.04, 34, 14, { capEnds: true });
    mainRailMesh = markNamedPart(makeMesh('grind_rail_kinked', kinkGeo, matSteel));
    animGroup.add(mainRailMesh);
    kinkGeo.dispose();

    const weldGeo = makeLatheProfile([
      [0, -0.026 * S], [L.rTube + 0.009 * S, -0.026 * S],
      [L.rTube + 0.011 * S, 0], [L.rTube + 0.009 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const weldCollar = markNamedPart(makeMesh('rail_kink_collar', weldGeo, matPaint));
    weldCollar.rotation.z = -Math.PI * 0.5;
    weldCollar.position.set(L.kinkX, L.railYHigh - 0.002 * S, 0);
    animGroup.add(weldCollar);
    weldGeo.dispose();

    const ledPts = [
      [-L.legSpanX + 0.06 * S, L.railYHigh - L.rTube - 0.010 * S, 0],
      [L.kinkX, L.railYHigh - L.rTube - 0.012 * S, 0],
      [L.legSpanX - 0.06 * S, evalRailCenterY(L.legSpanX - 0.06 * S) - L.rTube - 0.010 * S, 0]
    ];
    const ledGeo = makeTaperedTube(ledPts, L.rLed, 18, 8, { capEnds: true });
    const ledStrip = markNamedPart(makeMesh('rail_under_led', ledGeo, matLed, false));
    animGroup.add(ledStrip);
    ledGeo.dispose();
  }

  // 2. Stanchion Posts, Weighted Baseplates, Rubber Floor Pads, Gussets & Locking Pins
  const legXs = railShape === 'kinked_down'
    ? [-L.legSpanX, L.kinkX, L.legSpanX]
    : (railLength >= 2.60 ? [-L.legSpanX, 0, L.legSpanX] : [-L.legSpanX, L.legSpanX]);

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.006 * S, 2, L.smoothness));
  const rubberPadGeo = makeRoundedBox(L.basePlateW + 0.014 * S, L.padH, 0.115 * S, 0.005 * S, 1, 2.5);
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0, 0.125 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW + 0.020 * S, 0.036 * S, L.sleeveW + 0.020 * S, 0.006 * S, 2, L.smoothness));
  const pinShaftGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.sleeveW + 0.048 * S, 8);
  const pinKnobGeo = makeLatheProfile([
    [0, -0.010 * S], [0.016 * S, -0.010 * S], [0.018 * S, 0], [0.015 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.028 * S, 0.088 * S, 0.006 * S, 2, L.smoothness));

  for (let i = 0; i < legXs.length; i++) {
    const lx = legXs[i];
    const tag = i === 0 ? 'l' : (i === legXs.length - 1 ? 'r' : 'c');
    const railTopAtX = evalRailCenterY(lx);
    const railBotY = railTopAtX - (railShape === 'flat_bar' ? L.flatBarH * 0.5 : L.rTube);
    const postClearH = Math.max(0.14 * S, railBotY - L.baseTopY);
    const sleeveH = postClearH * 0.54;
    const innerH = postClearH - sleeveH + 0.045 * S;

    const basePlate = markNamedPart(makeMesh(`stanchion_base_${tag}`, basePlateGeo, matIron));
    basePlate.position.set(lx, L.padH + L.basePlateH * 0.5 - 0.004 * S, 0);
    animGroup.add(basePlate);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`stanchion_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, rubberPadGeo, matRubber);
      pad.position.set(lx, L.padH * 0.5, sz * (L.basePlateD * 0.5 - 0.062 * S));
      animGroup.add(pad);

      for (const sx of [-1, 1]) {
        const bolt = makeMesh(`stanchion_bolt_${tag}_${sx > 0 ? 'a' : 'b'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
        bolt.position.set(lx + sx * (L.basePlateW * 0.30), L.baseTopY + 0.005 * S, sz * (L.basePlateD * 0.5 - 0.055 * S));
        animGroup.add(bolt);
      }

      const gusset = makeMesh(`stanchion_gusset_${tag}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matPaint);
      gusset.position.set(lx, L.baseTopY - 0.004 * S, sz * (L.sleeveW * 0.5 - 0.006 * S));
      if (sz < 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }

    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW, sleeveH + 0.012 * S, L.sleeveW, 0.008 * S, 2, L.smoothness));
    const sleeve = markNamedPart(makeMesh(`stanchion_sleeve_${tag}`, sleeveGeo, matIron));
    sleeve.position.set(lx, L.baseTopY + sleeveH * 0.5 - 0.004 * S, 0);
    animGroup.add(sleeve);
    sleeveGeo.dispose();

    const collar = makeMesh(`stanchion_collar_${tag}`, collarGeo, matPaint);
    collar.position.set(lx, L.baseTopY + sleeveH, 0);
    animGroup.add(collar);

    const pinShaft = makeMesh(`stanchion_pin_${tag}`, pinShaftGeo, matHardware);
    pinShaft.rotation.x = Math.PI * 0.5;
    pinShaft.position.set(lx, L.baseTopY + sleeveH, 0.008 * S);
    animGroup.add(pinShaft);

    const pinKnob = makeMesh(`stanchion_knob_${tag}`, pinKnobGeo, matHardware);
    pinKnob.rotation.x = Math.PI * 0.5;
    pinKnob.position.set(lx, L.baseTopY + sleeveH, L.sleeveW * 0.5 + 0.032 * S);
    animGroup.add(pinKnob);

    const innerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerPostW, innerH, L.innerPostW, 0.007 * S, 2, L.smoothness));
    const innerPost = makeMesh(`stanchion_post_${tag}`, innerGeo, matSteel);
    innerPost.position.set(lx, L.baseTopY + sleeveH + innerH * 0.5 - 0.028 * S, 0);
    animGroup.add(innerPost);
    innerGeo.dispose();

    const saddle = makeMesh(`stanchion_saddle_${tag}`, saddleGeo, matIron);
    saddle.position.set(lx, railBotY - 0.004 * S, 0);
    animGroup.add(saddle);
  }
  basePlateGeo.dispose(); rubberPadGeo.dispose(); boltGeo.dispose();
  gussetGeo.dispose(); collarGeo.dispose(); pinShaftGeo.dispose();
  pinKnobGeo.dispose(); saddleGeo.dispose();

  // 3. Asymmetric Street Details: LED Battery Pod + Skate Wax Brick
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.044 * S, 0.007 * S, 2, L.smoothness));
  const batteryPod = markNamedPart(makeMesh('led_battery_pod', podGeo, matIron));
  batteryPod.position.set(-L.legSpanX - L.sleeveW * 0.5 - 0.022 * S, L.baseTopY + 0.11 * S, 0);
  animGroup.add(batteryPod);
  podGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.012 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const statusLed = makeMesh('led_pod_indicator', statusLedGeo, matLed, false);
  statusLed.position.set(-L.legSpanX - L.sleeveW * 0.5 - 0.050 * S, L.baseTopY + 0.125 * S, 0);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const waxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.048 * S, 0.006 * S, 2, 2.3));
  const waxBrick = markNamedPart(makeMesh('skate_wax_brick', waxGeo, matWax));
  waxBrick.position.set(-L.legSpanX, L.baseTopY + 0.014 * S, 0.175 * S);
  waxBrick.rotation.y = (rand() - 0.5) * 0.24 + 0.18;
  animGroup.add(waxBrick);
  waxGeo.dispose();

  // 4. Optional Competition Sponsor Board (Dual-Sided Front + Back 512px Decals)
  if (hasSponsorBoard) {
    const spanLeft = legXs[0];
    const spanRight = railShape === 'kinked_down' ? legXs[1] : legXs[legXs.length - 1];
    const boardSpanW = Math.max(0.45 * S, (spanRight - spanLeft) - L.sleeveW - 0.055 * S);
    const boardCenterX = (spanLeft + spanRight) * 0.5;
    const boardCenterY = (railShape === 'kinked_down' ? L.railYHigh : L.railY) - (railShape === 'flat_bar' ? L.flatBarH * 0.5 : L.rTube) - L.boardH * 0.5 - 0.032 * S;

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardSpanW, L.boardH, L.boardThick, 0.006 * S, 2, L.smoothness));
    const boardMesh = markNamedPart(makeMesh('sponsor_board_panel', boardGeo, matIron));
    boardMesh.position.set(boardCenterX, boardCenterY, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, L.boardThick + 0.022 * S, 0.005 * S, 1, 2.4));
    const clampOffsets = [-boardSpanW * 0.36, boardSpanW * 0.36];
    for (let ci = 0; ci < clampOffsets.length; ci++) {
      const cx = boardCenterX + clampOffsets[ci];
      const topClamp = makeMesh(`sponsor_clamp_top_${ci + 1}`, clampGeo, matHardware);
      topClamp.position.set(cx, boardCenterY + L.boardH * 0.5 + 0.016 * S, 0);
      animGroup.add(topClamp);
    }
    clampGeo.dispose();

    const matSponsorDecal = makeCanvasDecal('mat_sponsor_board_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.boardBg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = pal.boardAccent;
      ctx2d.fillRect(0, 0, w, 16);
      ctx2d.fillRect(0, h - 16, w, 16);

      ctx2d.fillStyle = '#F2F5F8';
      for (let sx = 12; sx < w - 12; sx += 36) {
        ctx2d.fillRect(sx, 3, 18, 10);
        ctx2d.fillRect(sx + 18, h - 13, 18, 10);
      }

      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(14, 24, w - 28, h - 48);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SKATE JAM // PRO RAIL', w * 0.5, h * 0.44, w - 56);

      ctx2d.fillStyle = pal.boardAccent;
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('STREET SERIES  •  HEAVY STEEL', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.12 });

    const decalW = boardSpanW - 0.024 * S;
    const decalH = L.boardH - 0.018 * S;
    mountSurfaceDecal('sponsor_decal_front', boardMesh, matSponsorDecal, [decalW, decalH], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sponsor_decal_back', boardMesh, matSponsorDecal, [decalW, decalH], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 5. Sockets & Analytical Colliders
  const centerTopY = evalRailCenterY(0) + (railShape === 'flat_bar' ? L.flatBarH * 0.5 + 0.011 * S : L.rTube);
  addSocket('top_stack', animGroup, [0, centerTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_trail']
  });
  addSocket('entry_port', animGroup, [-L.halfL, evalRailCenterY(-L.halfL), 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });
  addSocket('exit_port', animGroup, [L.halfL, evalRailCenterY(L.halfL), 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });

  if (railShape === 'kinked_down') {
    const upperLen = L.kinkX - (-L.halfL);
    const dx = L.halfL - L.kinkX;
    const dy = L.railYLow - L.railYHigh;
    const slopeLen = Math.hypot(dx, dy);
    const slopeAng = Math.atan2(dy, dx);
    addCollider({
      name: 'col_rail_upper',
      type: 'box',
      parentNode: animGroup,
      center: [-L.halfL + upperLen * 0.5, L.railYHigh, 0],
      halfExtents: [upperLen * 0.5, L.rTube * 1.25, L.rTube * 1.25],
      layer: 'prop'
    });
    addCollider({
      name: 'col_rail_slope',
      type: 'box',
      parentNode: animGroup,
      center: [L.kinkX + dx * 0.5, L.railYHigh + dy * 0.5, 0],
      rot: [0, 0, slopeAng],
      halfExtents: [slopeLen * 0.5, L.rTube * 1.25, L.rTube * 1.25],
      layer: 'prop'
    });
  } else {
    addCollider({
      name: 'col_rail_bar',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.railY, 0],
      halfExtents: [L.halfL, (railShape === 'flat_bar' ? L.flatBarH * 0.65 : L.rTube * 1.25), (railShape === 'flat_bar' ? L.flatBarW * 0.55 : L.rTube * 1.25)],
      layer: 'prop'
    });
  }
  addCollider({
    name: 'col_rail_base_footprint',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseTopY * 0.5, 0],
    halfExtents: [L.legSpanX + L.basePlateW * 0.5, L.baseTopY * 0.55, L.basePlateD * 0.5],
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