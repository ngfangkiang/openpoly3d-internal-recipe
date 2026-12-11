// Asset: urban_basketball_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Urban streetball hoop with concrete counterweight plinth, breakaway rim hinge, optional foam pad & rooftop shot-clock
// Rig: hinge_mechanism (rim_pivot) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'urban_basketball_hoop',
  name: 'Urban Street Basketball Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'sports_goal', 'customizable_colorway'],
  sceneTags: ['urban', 'streetball', 'basketball', 'hoop', 'court', 'sports', 'park', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hoop rim center scoring zone for basketball projectiles or swish VFX',
    top_stack: 'Top center of backboard or shot-clock housing for rooftop props or status VFX',
    slot_1: 'Front corner of concrete base plinth for resting a basketball or water bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_orange',
      options: ['street_orange', 'metro_teal', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.60,
      max: 3.60,
      step: 0.10
    },
    hasShotClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPolePadding: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Streetball Pro Hoop',
      values: {
        colorway: 'street_orange',
        accentColor: '',
        poleHeight: 3.05,
        hasShotClock: true,
        hasPolePadding: true,
        rimFlex: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Park Half-Court Hoop',
      values: {
        colorway: 'metro_teal',
        accentColor: '',
        poleHeight: 2.60,
        hasShotClock: false,
        hasPolePadding: false,
        rimFlex: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tournament Arena Hoop',
      values: {
        colorway: 'midnight_gold',
        accentColor: '',
        poleHeight: 3.60,
        hasShotClock: true,
        hasPolePadding: true,
        rimFlex: 0.2,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Neon Court',
      values: {
        colorway: 'midnight_gold',
        accentColor: '#00E5FF',
        poleHeight: 3.05,
        hasShotClock: true,
        hasPolePadding: false,
        rimFlex: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Slam-Dunk Flex Hoop',
      values: {
        colorway: 'street_orange',
        accentColor: '#FF9E2C',
        poleHeight: 2.85,
        hasShotClock: false,
        hasPolePadding: true,
        rimFlex: 0.7,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'street_basketball',
    'court_chainlink_fence',
    'park_bleacher_bench',
    'portable_boombox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_orange', 'metro_teal', 'midnight_gold'], 'street_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.60, 3.60, 3.05);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const hasPolePadding = options.hasPolePadding !== undefined ? Boolean(options.hasPolePadding) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasShotClock, hasPolePadding, rimFlex, nightMode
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
    street_orange: {
      pole: '#363D47',
      pad: '#2F6FD6',
      rim: '#E85A24',
      frame: '#49525E',
      concrete: '#7C848F',
      glow: '#FF9E2C'
    },
    metro_teal: {
      pole: '#2B4C59',
      pad: '#E06D3B',
      rim: '#FF5E36',
      frame: '#3A5F6E',
      concrete: '#828B94',
      glow: '#00E5FF'
    },
    midnight_gold: {
      pole: '#262A34',
      pad: '#3B3F4E',
      rim: '#E6B23C',
      frame: '#343A47',
      concrete: '#6F7680',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.street_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rimY = poleHeight;
  const baseW = 0.88;
  const baseH = 0.24;
  const baseD = 1.08;
  const poleZ = -0.38;
  const baseZ = poleZ + 0.08;
  const poleW = 0.16;
  const poleTopY = rimY + 0.44;
  const boardW = 1.48;
  const boardH = 0.98;
  const boardD = 0.052;
  const boardZ = 0.26;
  const boardCenterY = rimY + 0.34;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const rimPivotZ = boardZ + boardD * 0.5 + 0.014;
  const rRim = 0.235;
  const rRimTube = 0.016;
  const rimCenterLocalZ = rRim + 0.075;
  const netDrop = 0.40;
  const rNetTop = rRim - 0.012;
  const rNetBot = 0.138;
  const clockW = 0.52;
  const clockH = 0.32;
  const clockD = 0.16;
  const clockY = boardTopY + 0.055 + clockH * 0.5;
  const clockTopY = boardTopY + 0.055 + clockH;
  const rWheel = 0.085;

  const L = strictLayout({
    rimY, baseW, baseH, baseD, poleZ, baseZ, poleW, poleTopY,
    boardW, boardH, boardD, boardZ, boardCenterY, boardBotY, boardTopY,
    rimPivotZ, rRim, rRimTube, rimCenterLocalZ, netDrop, rNetTop, rNetBot,
    clockW, clockH, clockD, clockY, clockTopY, rWheel,
    hasShotClock, hasPolePadding
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matConcrete = makeMat('mat_hoop_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_hoop_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPole = makeMat('mat_hoop_pole', 'primary_surface', {
    color: pal.pole,
    roughness: 0.42,
    metalness: 0.36,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hoop_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal'
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad,
    roughness: 0.46,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.30,
    metalness: 0.40,
    hdrMetalness: 0.74
  });
  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: '#EDF2F7',
    roughness: 0.74,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hoop_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matClockDecal = makeCanvasDecal('mat_hoop_clock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E4652';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SHOT CLOCK', w * 0.5, 58, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 148px monospace';
    ctx2d.fillText('24', w * 0.5, 206, w - 64);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.fillRect(42, h - 34, w - 84, 10);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matBoardDecal = makeCanvasDecal('mat_hoop_board_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 16;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    const sqW = w * 0.38;
    const sqH = h * 0.42;
    const sqX = (w - sqW) * 0.5;
    const sqY = h * 0.48;
    ctx2d.strokeStyle = pal.rim;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STREET COURT 01', w * 0.5, 76, w - 96);
  }, {
    width: 512,
    height: 340,
    transparent: true,
    alphaTest: 0.15,
    roughness: 0.28,
    metalness: 0.08
  });

  const matPadDecal = makeCanvasDecal('mat_hoop_pad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(24, 32, w - 48, 12);
    ctx2d.fillRect(24, h - 44, w - 48, 12);
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('URBAN', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.fillText('HOOPS', w * 0.5, h * 0.68, w - 48);
  }, {
    width: 256,
    height: 256,
    transparent: true,
    alphaTest: 0.15,
    roughness: 0.45,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hoop_pole) matByName.mat_hoop_pole.color.set(p.pole);
    if (matByName.mat_hoop_frame) matByName.mat_hoop_frame.color.set(p.frame);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_concrete) matByName.mat_hoop_concrete.color.set(p.concrete);
    if (matByName.mat_hoop_glow) {
      matByName.mat_hoop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hoop_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_hoop_glow, gHex, 1.40);
    }
    if (matByName.mat_hoop_clock_decal) {
      setDayEmissive(matByName.mat_hoop_clock_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_hoop_clock_decal, gHex, 1.25);
    }
  });

  // 1. Concrete Counterweight Base Plinth + Anchor Flange + Rear Transport Wheels
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.042, {
    segments: 2, smoothness: smooth, taper: 0.90, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('hoop_concrete_base', baseGeo, matConcrete));
  baseMesh.position.set(0, L.baseH * 0.5, L.baseZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bumperGeo = makeRoundedBox(L.baseW + 0.032, 0.056, L.baseD + 0.032, 0.022, { segments: 2, smoothness: 2.3 });
  const bumperMesh = makeMesh('hoop_base_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(0, 0.038, L.baseZ);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.042, 0.36, 0.012, { segments: 1, smoothness: 2.6 }));
  const flangeMesh = markNamedPart(makeMesh('hoop_base_flange', flangeGeo, matFrame));
  flangeMesh.position.set(0, L.baseH + 0.012, L.poleZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.024], [0.012, 0.030], [0, 0.030]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hoop_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * 0.125, L.baseH + 0.028, L.poleZ + sz * 0.125);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Rear transport wheels & axle (back_34 detail, sitting flush above ground)
  const wheelGeo = makeLatheProfile([
    [0, -0.028], [L.rWheel * 0.85, -0.028], [L.rWheel, -0.018],
    [L.rWheel, 0.018], [L.rWheel * 0.85, 0.028], [0, 0.028]
  ], 14);
  const hubGeo = makeLatheProfile([[0, -0.032], [L.rWheel * 0.44, -0.032], [L.rWheel * 0.44, 0.032], [0, 0.032]], 10);
  const wheelY = L.rWheel + 0.008;
  const wheelZ = L.baseZ - L.baseD * 0.5 + 0.06;
  const axleMesh = makeStrutBetween('hoop_rear_axle', [-L.baseW * 0.48, wheelY, wheelZ], [L.baseW * 0.48, wheelY, wheelZ], 0.018, matSteel, { parent: animGroup });
  markNamedPart(axleMesh);
  for (const sx of [-1, 1]) {
    const wMesh = makeMesh(`hoop_rear_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
    wMesh.rotation.z = Math.PI * 0.5;
    wMesh.position.set(sx * (L.baseW * 0.46 + 0.022), wheelY, wheelZ);
    animGroup.add(wMesh);

    const hMesh = makeMesh(`hoop_rear_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matSteel);
    hMesh.rotation.z = Math.PI * 0.5;
    hMesh.position.set(sx * (L.baseW * 0.46 + 0.022), wheelY, wheelZ);
    animGroup.add(hMesh);
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  // 2. Main Upright Stanchion Pole + Optional Vinyl Safety Pad + Rear Crank Mechanism
  const poleH = L.poleTopY - L.baseH;
  const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW, poleH + 0.06, L.poleW, 0.024, { segments: 2, smoothness: smooth }));
  const poleMesh = markNamedPart(makeMesh('hoop_main_pole', poleGeo, matPole));
  poleMesh.position.set(0, L.baseH + poleH * 0.5 - 0.01, L.poleZ);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const poleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW + 0.024, 0.044, L.poleW + 0.024, 0.014, { segments: 2, smoothness: 2.4 }));
  const poleCap = makeMesh('hoop_pole_cap', poleCapGeo, matRubber);
  poleCap.position.set(0, L.poleTopY + 0.02, L.poleZ);
  animGroup.add(poleCap);
  poleCapGeo.dispose();

  // Gusset braces from base plinth to lower pole
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_base_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.28, L.baseH - 0.02, L.baseZ + 0.30],
      [sx * 0.075, L.baseH + 0.48, L.poleZ + 0.04],
      0.022,
      matFrame,
      { embed: 0.02, parent: animGroup }
    );
  }

  if (L.hasPolePadding) {
    const padH = Math.min(1.52, poleH * 0.52);
    const padCenterY = L.baseH + 0.06 + padH * 0.5;
    const padGeo = makeRoundedBox(L.poleW + 0.088, padH, L.poleW + 0.088, 0.038, { segments: 2, smoothness: 2.25 });
    const padMesh = markNamedPart(makeMesh('hoop_safety_pad', padGeo, matPad));
    padMesh.position.set(0, padCenterY, L.poleZ);
    animGroup.add(padMesh);
    padGeo.dispose();

    const strapGeo = makeRoundedBox(L.poleW + 0.104, 0.042, L.poleW + 0.104, 0.012, { segments: 1, smoothness: 2.5 });
    for (const [si, syFrac] of [[-0.36, 1], [0.0, 2], [0.36, 3]].map(([f, i]) => [i, f])) {
      const strap = makeMesh(`hoop_pad_strap_${si}`, strapGeo, matRubber);
      strap.position.set(0, padCenterY + padH * syFrac, L.poleZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    mountSurfaceDecal('hoop_pad_logo_decal', padMesh, matPadDecal, [0.19, 0.19], {
      face: '+z',
      offsetUV: [0, padH * 0.16],
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }

  // Rear height-adjustment ratchet track & crank handle (back_34 craftsmanship)
  const trackY = L.baseH + poleH * 0.46;
  const trackGeo = makeRoundedBox(0.068, 0.72, 0.046, 0.010, { segments: 1, smoothness: 2.5 });
  const trackMesh = markNamedPart(makeMesh('hoop_adjust_track', trackGeo, matSteel));
  trackMesh.position.set(0, trackY, L.poleZ - L.poleW * 0.5 - 0.016);
  animGroup.add(trackMesh);
  trackGeo.dispose();

  const crankHubGeo = makeRoundedBox(0.086, 0.11, 0.072, 0.014, { segments: 1, smoothness: 2.4 });
  const crankHub = makeMesh('hoop_crank_housing', crankHubGeo, matFrame);
  crankHub.position.set(0, trackY - 0.14, L.poleZ - L.poleW * 0.5 - 0.046);
  animGroup.add(crankHub);
  crankHubGeo.dispose();

  makeStrutBetween(
    'hoop_crank_arm',
    [0, trackY - 0.14, L.poleZ - L.poleW * 0.5 - 0.07],
    [0.09, trackY - 0.24, L.poleZ - L.poleW * 0.5 - 0.14],
    0.014,
    matSteel,
    { embed: 0.015, parent: animGroup }
  );
  const crankGripGeo = makeLatheProfile([[0, 0], [0.020, 0.004], [0.022, 0.085], [0.016, 0.095], [0, 0.095]], 10);
  const crankGrip = makeMesh('hoop_crank_grip', crankGripGeo, matRim);
  crankGrip.rotation.x = -Math.PI * 0.5;
  crankGrip.position.set(0.09, trackY - 0.24, L.poleZ - L.poleW * 0.5 - 0.14);
  animGroup.add(crankGrip);
  crankGripGeo.dispose();

  // 3. Cantilevered Extension Boom Arms & Backboard H-Frame
  const upperArmY = L.boardCenterY + 0.14;
  const lowerArmY = L.boardCenterY - 0.18;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW + 0.036, 0.12, L.poleW + 0.036, 0.016, { segments: 2, smoothness: 2.5 }));
  for (const [ci, cy] of [[1, upperArmY], [2, lowerArmY - 0.22]]) {
    const collar = makeMesh(`hoop_boom_collar_${ci}`, collarGeo, matFrame);
    collar.position.set(0, cy, L.poleZ);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_boom_upper_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.062, upperArmY, L.poleZ + 0.05],
      [sx * 0.26, L.boardCenterY + 0.18, L.boardZ - 0.055],
      0.028,
      matPole,
      { embed: 0.025, parent: animGroup }
    );
    makeStrutBetween(
      `hoop_boom_lower_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.062, lowerArmY - 0.22, L.poleZ + 0.05],
      [sx * 0.26, L.boardCenterY - 0.18, L.boardZ - 0.055],
      0.030,
      matPole,
      { embed: 0.025, parent: animGroup }
    );
  }

  // Steel H-Frame spider bracket behind backboard
  const hBarVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.boardH * 0.68, 0.044, 0.010, { segments: 1, smoothness: 2.5 }));
  const hBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.056, 0.044, 0.010, { segments: 1, smoothness: 2.5 }));
  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`hoop_hframe_v_${sx > 0 ? 'l' : 'r'}`, hBarVGeo, matFrame);
    vBar.position.set(sx * 0.26, L.boardCenterY, L.boardZ - 0.044);
    animGroup.add(vBar);
  }
  const hBarMid = markNamedPart(makeMesh('hoop_hframe_crossbar', hBarHGeo, matFrame));
  hBarMid.position.set(0, L.rimY, L.boardZ - 0.046);
  animGroup.add(hBarMid);
  hBarVGeo.dispose();
  hBarHGeo.dispose();

  // 4. Open-Frame Tempered Glass Backboard + Rubber Edge Pad + Shooter's Square Decal
  const railThick = 0.064;
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, railThick, L.boardD, 0.014, { segments: 2, smoothness: smooth }));
  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.boardH - railThick * 2 + 0.012, L.boardD, 0.014, { segments: 2, smoothness: smooth }));

  const railTop = markNamedPart(makeMesh('hoop_board_rail_top', railHGeo, matFrame));
  railTop.position.set(0, L.boardTopY - railThick * 0.5, L.boardZ);
  animGroup.add(railTop);

  const railBot = makeMesh('hoop_board_rail_bot', railHGeo, matFrame);
  railBot.position.set(0, L.boardBotY + railThick * 0.5, L.boardZ);
  animGroup.add(railBot);

  for (const sx of [-1, 1]) {
    const railSide = makeMesh(`hoop_board_rail_${sx > 0 ? 'l' : 'r'}`, railVGeo, matFrame);
    railSide.position.set(sx * (L.boardW * 0.5 - railThick * 0.5), L.boardCenterY, L.boardZ);
    animGroup.add(railSide);
  }
  railHGeo.dispose();
  railVGeo.dispose();

  // Bottom arena rubber padding along lower backboard edge
  const botPadGeo = makeRoundedBox(L.boardW + 0.036, 0.076, L.boardD + 0.030, 0.022, { segments: 2, smoothness: 2.3 });
  const botPad = markNamedPart(makeMesh('hoop_board_lower_pad', botPadGeo, matRubber));
  botPad.position.set(0, L.boardBotY + 0.022, L.boardZ);
  animGroup.add(botPad);
  botPadGeo.dispose();

  const cornerPadGeo = makeRoundedBox(0.082, 0.24, L.boardD + 0.030, 0.022, { segments: 2, smoothness: 2.3 });
  for (const sx of [-1, 1]) {
    const cPad = makeMesh(`hoop_board_corner_pad_${sx > 0 ? 'l' : 'r'}`, cornerPadGeo, matRubber);
    cPad.position.set(sx * (L.boardW * 0.5 - 0.018), L.boardBotY + 0.13, L.boardZ);
    animGroup.add(cPad);
  }
  cornerPadGeo.dispose();

  // Subtle top LED accent strip (localized <= 8% emissive budget)
  const ledStripGeo = makeRoundedBox(L.boardW - 0.16, 0.018, 0.018, 0.006, { segments: 1, smoothness: 2.4 });
  const ledStrip = markNamedPart(makeMesh('hoop_board_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.boardTopY - railThick * 0.5, L.boardZ + L.boardD * 0.5 + 0.005);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Clear tempered acrylic backboard pane
  const paneW = L.boardW - railThick * 2 + 0.018;
  const paneH = L.boardH - railThick * 2 + 0.018;
  const paneGeo = makeRoundedBox(paneW, paneH, 0.018, 0.006, { segments: 1, smoothness: 2.6 });
  const paneMesh = markNamedPart(makeMesh('hoop_board_glass', paneGeo, matGlass, false));
  paneMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(paneMesh);
  paneGeo.dispose();

  mountSurfaceDecal('hoop_board_markings', paneMesh, matBoardDecal, [paneW * 0.94, paneH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Breakaway Spring-Loaded Rim Assembly (Zeroed Rest Pose `rim_pivot`)
  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.rimPivotZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: rimFlex
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.36, 0, 0] });

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.13, 0.036, 0.010, { segments: 1, smoothness: 2.6 }));
  const bracketMesh = markNamedPart(makeMesh('hoop_rim_bracket', bracketGeo, matRim));
  bracketMesh.position.set(0, -0.025, 0.012);
  rimOffset.add(bracketMesh);
  bracketGeo.dispose();

  const springBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.068, 0.088, 0.012, { segments: 1, smoothness: 2.5 }));
  const springBox = makeMesh('hoop_rim_spring_box', springBoxGeo, matRim);
  springBox.position.set(0, -0.026, 0.056);
  rimOffset.add(springBox);
  springBoxGeo.dispose();

  // Main circular steel rim
  const rimTorusGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 10, 24);
  const rimRing = markNamedPart(makeMesh('hoop_rim_ring', rimTorusGeo, matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, L.rimCenterLocalZ);
  rimOffset.add(rimRing);
  rimTorusGeo.dispose();

  // Twin side support gussets bridging bracket to rim
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_rim_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.048, -0.046, 0.048],
      [sx * (L.rRim * 0.56), -0.008, L.rimCenterLocalZ - L.rRim * 0.78],
      0.012,
      matRim,
      { embed: 0.012, parent: rimOffset }
    );
  }

  // Stylized Diamond-Mesh Net (12 crisscross tapered cord strands + lower retention ring)
  const strandCount = 6;
  const rCord = 0.0062;
  for (let i = 0; i < strandCount; i++) {
    const a0 = (i / strandCount) * Math.PI * 2;
    for (const dir of [-1, 1]) {
      const pts = [];
      const steps = 6;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const rCur = L.rNetTop * (1 - t) + L.rNetBot * t + Math.sin(t * Math.PI) * 0.016;
        const ang = a0 + dir * t * (Math.PI * 0.58);
        const yCur = -0.010 - t * L.netDrop;
        pts.push([Math.cos(ang) * rCur, yCur, L.rimCenterLocalZ + Math.sin(ang) * rCur]);
      }
      const strandGeo = makeTaperedTube(pts, rCord, 6, 5);
      const strand = makeMesh(`hoop_net_strand_${dir > 0 ? 'a' : 'b'}_${i + 1}`, strandGeo, matNet, false);
      rimOffset.add(strand);
      strandGeo.dispose();
    }
  }

  const netBotRingGeo = new THREE.TorusGeometry(L.rNetBot, 0.0075, 6, 18);
  const netBotRing = markNamedPart(makeMesh('hoop_net_bottom_ring', netBotRingGeo, matNet, false));
  netBotRing.rotation.x = Math.PI * 0.5;
  netBotRing.position.set(0, -0.010 - L.netDrop, L.rimCenterLocalZ);
  rimOffset.add(netBotRing);
  netBotRingGeo.dispose();

  // 6. Optional Rooftop Shot-Clock & Twin Floodlight Pods
  if (L.hasShotClock) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `hoop_clock_riser_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.16, L.boardTopY - 0.025, L.boardZ],
        [sx * 0.16, L.clockY - L.clockH * 0.45, L.boardZ],
        0.018,
        matFrame,
        { embed: 0.015, parent: animGroup }
      );
    }

    const clockGeo = makeRecessedPanel(L.clockW, L.clockH, L.clockD, 0.032, 0.022, 0.012, { face: '+z' });
    const clockMesh = markNamedPart(makeMesh('hoop_shot_clock', clockGeo, matPole));
    clockMesh.position.set(0, L.clockY, L.boardZ);
    animGroup.add(clockMesh);
    clockGeo.dispose();

    mountSurfaceDecal('hoop_clock_face_decal', clockMesh, matClockDecal, [L.clockW - 0.072, L.clockH - 0.072], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.022,
      surfaceOffset: 0.004,
      parent: animGroup
    });

    // Top cooling visor & twin side floodlights (top_down & night hero detail)
    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clockW + 0.04, 0.026, L.clockD + 0.06, 0.008, { segments: 1, smoothness: 2.5 }));
    const visorMesh = makeMesh('hoop_clock_visor', visorGeo, matFrame);
    visorMesh.position.set(0, L.clockTopY + 0.008, L.boardZ + 0.025);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.095, 0.11, 0.016, { segments: 2, smoothness: 2.4 }));
    const lampLensGeo = makeRoundedBox(0.125, 0.062, 0.016, 0.006, { segments: 1, smoothness: 2.4 });
    for (const sx of [-1, 1]) {
      const lampX = sx * (L.clockW * 0.5 + 0.24);
      const lampY = L.clockY + 0.02;
      makeStrutBetween(
        `hoop_flood_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.clockW * 0.45), L.clockY - 0.02, L.boardZ - 0.01],
        [lampX, lampY, L.boardZ + 0.02],
        0.016,
        matSteel,
        { embed: 0.018, parent: animGroup }
      );
      const lamp = markNamedPart(makeMesh(`hoop_floodlight_${sx > 0 ? 'l' : 'r'}`, lampBodyGeo, matFrame));
      lamp.position.set(lampX, lampY, L.boardZ + 0.04);
      lamp.rotation.x = 0.22;
      animGroup.add(lamp);

      const lens = makeMesh(`hoop_flood_lens_${sx > 0 ? 'l' : 'r'}`, lampLensGeo, matGlow, false);
      lens.position.set(lampX, lampY - 0.012, L.boardZ + 0.094);
      lens.rotation.x = 0.22;
      animGroup.add(lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', rimOffset, [0, -0.02, L.rimCenterLocalZ], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.hasShotClock ? L.clockTopY + 0.02 : L.boardTopY, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.28, L.baseH, L.baseZ + L.baseD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseH * 0.5, L.baseZ],
    halfExtents: [L.baseW * 0.52, L.baseH * 0.52, L.baseD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_pole',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseH + poleH * 0.5, L.poleZ],
    halfExtents: [L.hasPolePadding ? 0.14 : 0.10, poleH * 0.5, L.hasPolePadding ? 0.14 : 0.10],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ + 0.16],
    halfExtents: [L.boardW * 0.52, L.boardH * 0.52, 0.36],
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