// Asset: yard_rim_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Portable backyard streetball hoop with ballast base, breakaway rim hinge, braided net & optional floodlight.

export const meta = {
  id: 'yard_rim_hoop',
  name: 'Yard Rim Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'sports_target', 'customizable_colorway'],
  sceneTags: ['basketball', 'hoop', 'rim', 'yard', 'streetball', 'sports', 'minigame', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the breakaway rim target ring for basketball shots or swish VFX',
    top_stack: 'Top ballast deck of the weighted base for resting gear or bottles',
    slot_1: 'Top center of the backboard frame for scoreboards, banners, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'streetball_classic',
      options: ['streetball_classic', 'park_vintage', 'neon_nightcourt']
    },
    hoopHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.05,
      max: 3.05,
      step: 0.10
    },
    hasPolePad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCourtLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rimFlex: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Driveway Hoop',
      values: {
        colorway: 'streetball_classic',
        hoopHeight: 2.55,
        hasPolePad: true,
        hasCourtLight: true,
        rimFlex: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Junior Yard Rim',
      values: {
        colorway: 'park_vintage',
        hoopHeight: 2.05,
        hasPolePad: false,
        hasCourtLight: false,
        rimFlex: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Pro Regulation Dunk',
      values: {
        colorway: 'streetball_classic',
        hoopHeight: 3.05,
        hasPolePad: true,
        hasCourtLight: true,
        rimFlex: 0.7,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Midnight Neon Court',
      values: {
        colorway: 'neon_nightcourt',
        hoopHeight: 2.65,
        hasPolePad: true,
        hasCourtLight: true,
        rimFlex: 0.3,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Blacktop Rim',
      values: {
        colorway: 'park_vintage',
        hoopHeight: 2.75,
        hasPolePad: false,
        hasCourtLight: true,
        rimFlex: 0.2,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'streetball_leather_basketball',
    'court_ball_rack',
    'portable_score_flipboard',
    'yard_court_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['streetball_classic', 'park_vintage', 'neon_nightcourt'], 'streetball_classic');
  const hoopHeight = clamp(options.hoopHeight, 2.05, 3.05, 2.55);
  const hasPolePad = options.hasPolePad !== undefined ? Boolean(options.hasPolePad) : true;
  const hasCourtLight = options.hasCourtLight !== undefined ? Boolean(options.hasCourtLight) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, hoopHeight, hasPolePad, hasCourtLight, rimFlex, nightMode, scale: scaleVal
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
    streetball_classic: {
      base: '#2E3440',
      pole: '#3B4252',
      steel: '#B8C4D0',
      rim: '#E85D24',
      pad: '#2F6FD6',
      strap: '#1E242E',
      net: '#F4EFE6',
      glass: '#CBE8F6',
      ball: '#D96B27',
      glow: '#FF9E2C',
      decalStripe: '#E85D24'
    },
    park_vintage: {
      base: '#3D444C',
      pole: '#4B5560',
      steel: '#9DA8B4',
      rim: '#C93B4B',
      pad: '#3B8C5A',
      strap: '#2B3036',
      net: '#E5DCCB',
      glass: '#D6E4E8',
      ball: '#C45B24',
      glow: '#FFB84D',
      decalStripe: '#C93B4B'
    },
    neon_nightcourt: {
      base: '#232836',
      pole: '#2D3446',
      steel: '#A6B6CC',
      rim: '#FF3B6B',
      pad: '#2E3F8F',
      strap: '#181C26',
      net: '#EEF5FB',
      glass: '#9CDCF8',
      ball: '#E86A2C',
      glow: '#00E5FF',
      decalStripe: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.streetball_classic;

  const S = scaleVal;
  const baseW = 0.84 * S;
  const baseH = 0.24 * S;
  const baseD = 1.18 * S;
  const baseCenterZ = -0.14 * S;
  const baseFrontZ = baseCenterZ + baseD * 0.5;
  const baseRearZ = baseCenterZ - baseD * 0.5;
  const rWheel = 0.072 * S;
  const wheelW = 0.048 * S;

  const rimY = hoopHeight * S;
  const boardW = 1.18 * S;
  const boardH = 0.78 * S;
  const boardD = 0.048 * S;
  const boardCenterY = rimY + 0.23 * S;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const boardZ = baseFrontZ + 0.14 * S;
  const boardFrontZ = boardZ + boardD * 0.5;
  const boardBackZ = boardZ - boardD * 0.5;

  const poleBaseZ = baseRearZ + 0.26 * S;
  const poleTopY = boardCenterY + 0.14 * S;
  const poleTopZ = poleBaseZ + 0.22 * S;
  const poleMidT = 0.48;
  const poleMidY = baseH + (poleTopY - baseH) * poleMidT;
  const poleMidZ = poleBaseZ + (poleTopZ - poleBaseZ) * poleMidT;
  const rPoleBot = 0.056 * S;
  const rPoleTop = 0.044 * S;

  const rRim = 0.23 * S;
  const rimHingeZ = boardFrontZ + 0.068 * S;
  const rimCenterZLocal = rRim + 0.048 * S;
  const netH = 0.42 * S;
  const rBall = 0.122 * S;

  const L = strictLayout({
    S,
    baseW, baseH, baseD, baseCenterZ, baseFrontZ, baseRearZ, rWheel, wheelW,
    rimY, boardW, boardH, boardD, boardCenterY, boardBotY, boardTopY, boardZ, boardFrontZ, boardBackZ,
    poleBaseZ, poleTopY, poleTopZ, poleMidT, poleMidY, poleMidZ, rPoleBot, rPoleTop,
    rRim, rimHingeZ, rimCenterZLocal, netH, rBall
  });

  const smoothG2 = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBase = makeMat('mat_hoop_base', 'primary_surface', {
    color: pal.base, roughness: 0.72, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matPole = makeMat('mat_hoop_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.68
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.62, metalness: 0.03, microKind: 'leather'
  });
  const matStrap = makeMat('mat_hoop_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: pal.net, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matBall = makeMat('mat_hoop_ball', 'secondary_trim', {
    color: pal.ball, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_hoop_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.15,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.streetball_classic;
    if (matByName.mat_hoop_base) matByName.mat_hoop_base.color.set(p.base);
    if (matByName.mat_hoop_pole) matByName.mat_hoop_pole.color.set(p.pole);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_strap) matByName.mat_hoop_strap.color.set(p.strap);
    if (matByName.mat_hoop_net) matByName.mat_hoop_net.color.set(p.net);
    if (matByName.mat_hoop_glass) matByName.mat_hoop_glass.color.set(p.glass);
    if (matByName.mat_hoop_ball) matByName.mat_hoop_ball.color.set(p.ball);
    if (matByName.mat_hoop_glow) {
      matByName.mat_hoop_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_hoop_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_hoop_glow, p.glow, 1.55);
    }
  });

  // 1. Weighted Blow-Molded Ballast Base + Front Transport Wheels + Filler Cap
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.048 * S, {
    segments: 2, smoothness: smoothG2, taper: 0.90, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('hoop_ballast_base', baseGeo, matBase));
  baseMesh.position.set(0, L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.baseD * 0.10, 0],
      [L.baseD * 0.14, 0],
      [L.baseD * 0.14, L.baseH * 0.22],
      [-L.baseD * 0.10, L.baseH * 0.68]
    ],
    L.baseW * 0.72, 0.012 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const apronMesh = makeMesh('hoop_front_rebound_apron', apronGeo, matStrap);
  apronMesh.position.set(0, 0.008 * S, L.baseFrontZ - 0.03 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const ribGeo = makeRoundedBox(0.052 * S, 0.024 * S, L.baseD * 0.62, 0.008 * S, 1, 2.4);
  for (const [ri, rx] of [-0.26, 0.0, 0.26].entries()) {
    const rib = makeMesh(`hoop_base_rib_${ri + 1}`, ribGeo, matStrap);
    rib.position.set(rx * L.baseW, L.baseH - 0.002 * S, L.baseCenterZ - 0.04 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.022 * S], [0.046 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const fillCap = markNamedPart(makeMesh('hoop_ballast_cap', capGeo, matRim));
  fillCap.position.set(-L.baseW * 0.26, L.baseH - 0.008 * S, L.baseRearZ + 0.20 * S);
  animGroup.add(fillCap);
  capGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.88, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.88, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.44, -L.wheelW * 0.56],
    [L.rWheel * 0.44, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 12);
  const wheelZ = L.baseFrontZ - 0.14 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelX = sx * (L.baseW * 0.5 + 0.012 * S);
    const wheel = markNamedPart(makeMesh(`hoop_wheel_${tag}`, wheelGeo, matStrap));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wheelX, L.rWheel, wheelZ);
    animGroup.add(wheel);

    const hub = makeMesh(`hoop_wheel_hub_${tag}`, hubGeo, matSteel);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wheelX, L.rWheel, wheelZ);
    animGroup.add(hub);
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  makeStrutBetween('hoop_wheel_axle', [-(L.baseW * 0.5 + 0.015 * S), L.rWheel, wheelZ], [L.baseW * 0.5 + 0.015 * S, L.rWheel, wheelZ], 0.014 * S, matSteel, {
    embed: 0.01 * S, radialSeg: 8, parent: animGroup
  });

  // 2. Main Cantilevered Telescoping Pole + Stabilizer Struts + Collar
  const poleSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.11 * S, 0.22 * S, 0.018 * S, 2, 2.5));
  const poleSocket = markNamedPart(makeMesh('hoop_pole_socket', poleSocketGeo, matSteel));
  poleSocket.position.set(0, L.baseH + 0.025 * S, L.poleBaseZ);
  animGroup.add(poleSocket);
  poleSocketGeo.dispose();

  const poleLowerGeo = makeTaperedTube(
    [[0, L.baseH * 0.45, L.poleBaseZ], [0, L.poleMidY + 0.03 * S, L.poleMidZ]],
    [L.rPoleBot, L.rPoleBot * 0.96],
    8, 12, { profile: 'rect', squareness: 0.55 }
  );
  const poleLower = markNamedPart(makeMesh('hoop_pole_lower', poleLowerGeo, matPole));
  animGroup.add(poleLower);
  poleLowerGeo.dispose();

  const poleUpperGeo = makeTaperedTube(
    [[0, L.poleMidY - 0.03 * S, L.poleMidZ], [0, L.poleTopY, L.poleTopZ]],
    [L.rPoleTop, L.rPoleTop * 0.96],
    8, 12, { profile: 'rect', squareness: 0.55 }
  );
  const poleUpper = markNamedPart(makeMesh('hoop_pole_upper', poleUpperGeo, matPole));
  animGroup.add(poleUpper);
  poleUpperGeo.dispose();

  const poleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPoleTop * 2.15, 0.032 * S, L.rPoleTop * 2.15, 0.008 * S, 1, 2.5));
  const poleCap = makeMesh('hoop_pole_top_cap', poleCapGeo, matStrap);
  poleCap.position.set(0, L.poleTopY + 0.008 * S, L.poleTopZ);
  animGroup.add(poleCap);
  poleCapGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPoleBot * 2.55, 0.12 * S, L.rPoleBot * 2.65, 0.014 * S, 2, 2.6));
  const collar = markNamedPart(makeMesh('hoop_pole_collar', collarGeo, matSteel));
  collar.position.set(0, L.poleMidY, L.poleMidZ);
  animGroup.add(collar);
  collarGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.055 * S, 0.088 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lugX = sx * (L.baseW * 0.34);
    const lugZ = L.baseFrontZ - 0.24 * S;
    const lug = makeMesh(`hoop_strut_lug_${tag}`, lugGeo, matSteel);
    lug.position.set(lugX, L.baseH + 0.008 * S, lugZ);
    animGroup.add(lug);

    makeStrutBetween(
      `hoop_base_strut_${tag}`,
      [lugX, L.baseH + 0.016 * S, lugZ],
      [sx * 0.044 * S, L.poleMidY + 0.02 * S, L.poleMidZ + 0.02 * S],
      0.017 * S, matPole, { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
  }
  lugGeo.dispose();

  // 3. Rear Height-Adjustment Trigger Lever (hinge_mechanism contract: lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.poleMidY, L.poleMidZ - L.rPoleBot * 1.32], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: rimFlex
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-rimFlex * 0.48, 0, 0] });

  const leverBarGeo = makeTaperedTube(
    [[0, 0, 0.015 * S], [0, -0.05 * S, -0.10 * S], [0, -0.22 * S, -0.15 * S]],
    [0.015 * S, 0.014 * S, 0.013 * S], 10, 8
  );
  const leverBar = makeMesh('hoop_adjust_lever_bar', leverBarGeo, matSteel);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.4));
  const leverGrip = markNamedPart(makeMesh('hoop_adjust_lever_grip', leverGripGeo, matRim));
  leverGrip.position.set(0, -0.23 * S, -0.15 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 4. Optional Protective Vinyl Pole Pad + Straps + Resting Basketball on Base Cradle
  if (hasPolePad) {
    const padBotT = 0.05;
    const padTopT = L.poleMidT - 0.07;
    const padBotY = L.baseH + (L.poleTopY - L.baseH) * padBotT;
    const padBotZ = L.poleBaseZ + (L.poleTopZ - L.poleBaseZ) * padBotT;
    const padTopY = L.baseH + (L.poleTopY - L.baseH) * padTopT;
    const padTopZ = L.poleBaseZ + (L.poleTopZ - L.poleBaseZ) * padTopT;

    const padGeo = makeTaperedTube(
      [[0, padBotY, padBotZ], [0, padTopY, padTopZ]],
      [0.088 * S, 0.086 * S], 8, 12, { profile: 'rect', squareness: 0.45 }
    );
    const padMesh = markNamedPart(makeMesh('hoop_pole_pad', padGeo, matPad));
    animGroup.add(padMesh);
    padGeo.dispose();

    const strapGeo = makeRoundedBox(0.184 * S, 0.032 * S, 0.184 * S, 0.010 * S, 1, 2.4);
    for (const [si, frac] of [0.16, 0.50, 0.84].entries()) {
      const sy = padBotY + (padTopY - padBotY) * frac;
      const sz = padBotZ + (padTopZ - padBotZ) * frac;
      const strap = makeMesh(`hoop_pad_strap_${si + 1}`, strapGeo, matStrap);
      strap.position.set(0, sy, sz);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Asymmetric resting basketball in a molded ring cradle on right side of base
    const ballX = L.baseW * 0.24;
    const ballZ = L.baseCenterZ + 0.12 * S;
    const cradleRingGeo = new THREE.TorusGeometry(L.rBall * 0.72, 0.016 * S, 8, 18);
    const cradleRing = makeMesh('hoop_ball_cradle', cradleRingGeo, matStrap);
    cradleRing.rotation.x = Math.PI * 0.5;
    cradleRing.position.set(ballX, L.baseH + 0.006 * S, ballZ);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, 18, 14);
    const ballMesh = markNamedPart(makeMesh('hoop_resting_basketball', ballGeo, matBall));
    ballMesh.position.set(ballX, L.baseH + L.rBall - 0.012 * S, ballZ);
    ballMesh.rotation.set(0.25, 0.65, 0.18);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const seamGeo = new THREE.TorusGeometry(L.rBall + 0.002 * S, 0.004 * S, 6, 20);
    for (const [bi, rot] of [[1, [0, 0, 0]], [2, [Math.PI * 0.5, 0, 0]], [3, [0, Math.PI * 0.5, 0]]]) {
      const seam = makeMesh(`hoop_ball_seam_${bi}`, seamGeo, matStrap, false);
      seam.position.copy(ballMesh.position);
      seam.rotation.set(rot[0] + 0.25, rot[1] + 0.65, rot[2] + 0.18);
      animGroup.add(seam);
    }
    seamGeo.dispose();
  }

  // 5. Cantilever Extension Linkage Arms & Rear Backboard H-Frame
  const hFrameZ = L.boardBackZ - 0.022 * S;
  const hRailX = L.boardW * 0.28;
  const hTopY = L.boardCenterY + L.boardH * 0.26;
  const hBotY = L.boardCenterY - L.boardH * 0.28;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hoop_arm_upper_${tag}`,
      [sx * 0.034 * S, L.poleTopY - 0.05 * S, L.poleTopZ],
      [sx * hRailX * 0.68, hTopY, hFrameZ],
      0.018 * S, matPole, { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      `hoop_arm_lower_${tag}`,
      [sx * 0.034 * S, L.poleTopY - 0.34 * S, L.poleTopZ - 0.02 * S],
      [sx * hRailX * 0.68, hBotY, hFrameZ],
      0.018 * S, matPole, { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boardH * 0.72, 0.028 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const vRail = makeMesh(`hoop_hframe_v_${sx > 0 ? 'l' : 'r'}`, vRailGeo, matSteel);
    vRail.position.set(sx * hRailX, L.boardCenterY - 0.02 * S, hFrameZ);
    animGroup.add(vRail);
  }
  vRailGeo.dispose();

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.64, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  for (const [hi, hy] of [hTopY, hBotY].entries()) {
    const hBar = makeMesh(`hoop_hframe_h_${hi + 1}`, hBarGeo, matSteel);
    hBar.position.set(0, hy, hFrameZ - 0.016 * S);
    animGroup.add(hBar);
  }
  hBarGeo.dispose();

  // 6. Framed Clear Polycarbonate Backboard + Lower Safety Bumper + 512px Shooter's Square Decal
  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, 0.054 * S, L.boardD * 0.75, 0.012 * S,
    { upAxis: '+z', omitBack: true }
  ));
  const boardFrame = markNamedPart(makeMesh('hoop_backboard_frame', frameGeo, matPole));
  boardFrame.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardFrame);
  frameGeo.dispose();

  const paneGeo = makeRoundedBox(L.boardW - 0.092 * S, L.boardH - 0.092 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const boardPane = markNamedPart(makeMesh('hoop_backboard_pane', paneGeo, matGlass, false));
  boardPane.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardPane);
  paneGeo.dispose();

  const botPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.024 * S, 0.054 * S, L.boardD + 0.022 * S, 0.014 * S, 2, 2.4));
  const botPad = markNamedPart(makeMesh('hoop_backboard_bumper_bot', botPadGeo, matPad));
  botPad.position.set(0, L.boardBotY - 0.006 * S, L.boardZ);
  animGroup.add(botPad);
  botPadGeo.dispose();

  const sidePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.20 * S, L.boardD + 0.022 * S, 0.014 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const sidePad = makeMesh(`hoop_backboard_bumper_${sx > 0 ? 'l' : 'r'}`, sidePadGeo, matPad);
    sidePad.position.set(sx * (L.boardW * 0.5 + 0.006 * S), L.boardBotY + 0.085 * S, L.boardZ);
    animGroup.add(sidePad);
  }
  sidePadGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_hoop_board_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalStripe;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    // Official shooter's target rectangle centered above rim
    const sqW = w * 0.34;
    const sqH = h * 0.36;
    const sqX = (w - sqW) * 0.5;
    const sqY = h - sqH - 52;
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
    ctx2d.strokeStyle = pal.decalStripe;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);

    // Top-center subtle court badge
    ctx2d.fillStyle = pal.decalStripe;
    ctx2d.fillRect(w * 0.5 - 78, 34, 156, 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YARD PRO', w * 0.5, 51, 140);
  }, { width: 512, height: 340, roughness: 0.28, metalness: 0.1, transparent: true, alphaTest: 0.35 });

  mountSurfaceDecal('hoop_board_target_decal', boardPane, matBoardDecal, [L.boardW - 0.12 * S, L.boardH - 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 7. Breakaway Rim Spring Housing + Hinged rim_pivot + Braided Cord Net
  const rimHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.115 * S, 0.072 * S, 0.012 * S, 2, 2.5));
  const rimHousing = markNamedPart(makeMesh('hoop_rim_spring_housing', rimHousingGeo, matRim));
  rimHousing.position.set(0, L.rimY - 0.022 * S, L.boardFrontZ + 0.028 * S);
  animGroup.add(rimHousing);
  rimHousingGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`hoop_rim_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * 0.048 * S, L.rimY - 0.022 * S + sy * 0.034 * S, L.boardFrontZ + 0.064 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.rimHingeZ], {
    role: 'rim_breakaway_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: rimFlex
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.44, 0, 0] });

  const rimNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.075 * S, 0.006 * S, 1, 2.5));
  const rimNeck = makeMesh('hoop_rim_neck', rimNeckGeo, matRim);
  rimNeck.position.set(0, 0, 0.026 * S);
  rimOffset.add(rimNeck);
  rimNeckGeo.dispose();

  const rimRingGeo = new THREE.TorusGeometry(L.rRim, 0.014 * S, 10, 28);
  const rimRing = markNamedPart(makeMesh('hoop_rim_ring', rimRingGeo, matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, L.rimCenterZLocal);
  rimOffset.add(rimRing);
  rimRingGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_rim_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.036 * S, -0.028 * S, -0.004 * S],
      [sx * L.rRim * 0.58, -0.004 * S, L.rimCenterZLocal - L.rRim * 0.72],
      0.009 * S, matRim, { embed: 0.010 * S, radialSeg: 8, parent: rimOffset }
    );
  }

  // Sculpted Braided Cord Net (10 pairs of diagonal braided cords + 2 horizontal knot rings)
  const netHookCount = 10;
  const hookGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 6, 8);
  for (let i = 0; i < netHookCount; i++) {
    const a0 = (i / netHookCount) * Math.PI * 2;
    const aCW = a0 + (Math.PI * 2 / netHookCount) * 1.15;
    const aCCW = a0 - (Math.PI * 2 / netHookCount) * 1.15;

    const hx = Math.sin(a0) * (L.rRim - 0.008 * S);
    const hz = L.rimCenterZLocal + Math.cos(a0) * (L.rRim - 0.008 * S);
    const hook = makeMesh(`hoop_net_hook_${i + 1}`, hookGeo, matRim, false);
    hook.position.set(hx, -0.016 * S, hz);
    hook.rotation.y = a0;
    rimOffset.add(hook);

    const wobble = (rand() - 0.5) * 0.008 * S;
    const buildCord = (name, aEnd) => {
      const aMid1 = a0 + (aEnd - a0) * 0.35;
      const aMid2 = a0 + (aEnd - a0) * 0.72;
      const r0 = L.rRim * 0.94;
      const r1 = L.rRim * 0.78;
      const r2 = L.rRim * 0.64;
      const r3 = L.rRim * 0.58;
      const pts = [
        [Math.sin(a0) * r0, -0.018 * S, L.rimCenterZLocal + Math.cos(a0) * r0],
        [Math.sin(aMid1) * r1 + wobble, -L.netH * 0.36, L.rimCenterZLocal + Math.cos(aMid1) * r1],
        [Math.sin(aMid2) * r2 - wobble, -L.netH * 0.72, L.rimCenterZLocal + Math.cos(aMid2) * r2],
        [Math.sin(aEnd) * r3, -L.netH, L.rimCenterZLocal + Math.cos(aEnd) * r3]
      ];
      const cordGeo = makeTaperedTube(pts, [0.0046 * S, 0.0042 * S, 0.0040 * S, 0.0046 * S], 6, 5);
      const cord = makeMesh(name, cordGeo, matNet, false);
      rimOffset.add(cord);
      cordGeo.dispose();
    };
    buildCord(`hoop_net_cw_${i + 1}`, aCW);
    buildCord(`hoop_net_ccw_${i + 1}`, aCCW);
  }
  hookGeo.dispose();

  for (const [ki, frac, rFrac] of [[1, 0.38, 0.77], [2, 0.74, 0.63]]) {
    const knotRingGeo = new THREE.TorusGeometry(L.rRim * rFrac, 0.0052 * S, 6, 20);
    const knotRing = makeMesh(`hoop_net_ring_${ki}`, knotRingGeo, matNet, false);
    knotRing.rotation.x = Math.PI * 0.5;
    knotRing.position.set(0, -L.netH * frac, L.rimCenterZLocal);
    rimOffset.add(knotRing);
    knotRingGeo.dispose();
  }

  // 8. Optional Overhead Stadium Gooseneck Floodlight & Top-Frame LED Accent Bar
  if (hasCourtLight) {
    const lampArmGeo = makeTaperedTube(
      [
        [0, hTopY, hFrameZ],
        [0, L.boardTopY + 0.16 * S, hFrameZ - 0.04 * S],
        [0, L.boardTopY + 0.28 * S, L.boardZ + 0.04 * S],
        [0, L.boardTopY + 0.24 * S, L.boardFrontZ + 0.16 * S]
      ],
      [0.019 * S, 0.017 * S, 0.016 * S, 0.015 * S], 12, 8
    );
    const lampArm = markNamedPart(makeMesh('hoop_court_light_arm', lampArmGeo, matPole));
    animGroup.add(lampArm);
    lampArmGeo.dispose();

    const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.16 * S, 0.014 * S, 2, 2.5));
    const lampHousing = markNamedPart(makeMesh('hoop_court_light_hood', lampHousingGeo, matPole));
    lampHousing.position.set(0, L.boardTopY + 0.22 * S, L.boardFrontZ + 0.18 * S);
    lampHousing.rotation.x = 0.52;
    animGroup.add(lampHousing);
    lampHousingGeo.dispose();

    const finGeo = makeRoundedBox(0.24 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4);
    for (const [fi, fz] of [-0.036, 0.0, 0.036].entries()) {
      const fin = makeMesh(`hoop_light_fin_${fi + 1}`, finGeo, matSteel);
      fin.position.set(0, L.boardTopY + 0.256 * S - fz * 0.5, L.boardFrontZ + 0.18 * S + fz * S);
      fin.rotation.x = 0.52;
      animGroup.add(fin);
    }
    finGeo.dispose();

    const lensGeo = makeRoundedBox(0.26 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, 2.2);
    const lampLens = markNamedPart(makeMesh('hoop_court_light_lens', lensGeo, matGlow, false));
    lampLens.position.set(0, L.boardTopY + 0.188 * S, L.boardFrontZ + 0.198 * S);
    lampLens.rotation.x = 0.52;
    animGroup.add(lampLens);
    lensGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.boardW * 0.72, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const ledStrip = makeMesh('hoop_board_led_strip', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.boardTopY - 0.024 * S, L.boardFrontZ + 0.006 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', rimOffset, [0, -0.02 * S, L.rimCenterZLocal], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.baseH, L.baseCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.boardTopY + 0.02 * S, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_pole',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.baseH + L.poleTopY) * 0.5, (L.poleBaseZ + L.poleTopZ) * 0.5],
    halfExtents: [0.095 * S, (L.poleTopY - L.baseH) * 0.5, 0.11 * S],
    layer: 'prop'
  });
  addAutoCollider(boardFrame, {
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_rim',
    type: 'box',
    parentNode: rimOffset,
    center: [0, -0.02 * S, L.rimCenterZLocal],
    halfExtents: [L.rRim + 0.02 * S, 0.04 * S, L.rRim + 0.02 * S],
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