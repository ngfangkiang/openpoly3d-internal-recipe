// Asset: pinball_flipper_table | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Classic arcade pinball table with hollow recessed playfield, articulated flippers, prismatic plunger, hinged coin door, and lit backbox.
// Hierarchy: animGroup -> cabinet_body, backbox_body, door_l_pivot, plunger_pivot, flipper_l_pivot, flipper_r_pivot.

export const meta = {
  id: 'pinball_flipper_table',
  name: 'Pinball Flipper Table',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_arcade', 'articulated_flippers', 'customizable_colorway'],
  sceneTags: ['arcade', 'pinball', 'retro', 'game', 'neon', 'table', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of playfield deck for bonus tokens, extra pinballs, or status VFX',
    top_stack: 'Top center of backbox cabinet for trophies, arcade signage, or collectibles',
    slot_1: 'Front lockdown bar ledge for coins, tokens, or small arcade props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cosmic',
      options: ['neon_cosmic', 'classic_crimson', 'cyber_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableLength: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.00,
      max: 1.45,
      step: 0.05
    },
    hasUpperRamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flipperState: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Cosmic Pinball',
      values: { colorway: 'neon_cosmic', accentColor: '', tableLength: 1.22, hasUpperRamp: true, flipperState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Table',
      values: { colorway: 'classic_crimson', accentColor: '', tableLength: 1.00, hasUpperRamp: false, flipperState: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cyber Championship',
      values: { colorway: 'cyber_gold', accentColor: '', tableLength: 1.45, hasUpperRamp: true, flipperState: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Arcade Glow',
      values: { colorway: 'neon_cosmic', accentColor: '#00E5FF', tableLength: 1.25, hasUpperRamp: true, flipperState: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Flat-Top Edition',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', tableLength: 1.35, hasUpperRamp: false, flipperState: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'arcade_token_dispenser',
    'neon_bowling_alley_sign',
    'vinyl_arcade_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cosmic', 'classic_crimson', 'cyber_gold'], 'neon_cosmic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableLength = clamp(options.tableLength, 1.00, 1.45, 1.22);
  const hasUpperRamp = options.hasUpperRamp !== undefined ? Boolean(options.hasUpperRamp) : true;
  const flipperState = clamp(options.flipperState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableLength, hasUpperRamp, flipperState, nightMode, scale: scaleVal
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
    neon_cosmic: {
      body: '#2A3568',
      dark: '#1E2333',
      chrome: '#C4D0DC',
      brass: '#E0AE48',
      rubber: '#FF3B6B',
      neon: '#00E5FF',
      warm: '#FF9E2C'
    },
    classic_crimson: {
      body: '#A82E3A',
      dark: '#26242A',
      chrome: '#CDD6E0',
      brass: '#E2B44F',
      rubber: '#F4C430',
      neon: '#FF9E2C',
      warm: '#FF3B6B'
    },
    cyber_gold: {
      body: '#2C3240',
      dark: '#1A1E26',
      chrome: '#BAC7D4',
      brass: '#F0BA42',
      rubber: '#00D4B4',
      neon: '#FF3B6B',
      warm: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cosmic;
  const neonHex = resolveHex(accentColor, pal.neon);
  const warmHex = pal.warm;

  const S = scaleVal;
  const cabW = 0.68 * S;
  const cabD = tableLength * S;
  const cabH = 0.28 * S;
  const legH = 0.72 * S;
  const wallT = 0.042 * S;
  const recessD = cabH * 0.56;
  const cabCenterY = legH + cabH * 0.5;
  const cabTopY = legH + cabH;
  const playfieldY = cabTopY - recessD;
  const laneW = 0.058 * S;
  const pfInnerW = cabW - wallT * 2;
  const pfInnerD = cabD - wallT * 2;
  const pfCenterX = -laneW * 0.5;
  const pfUsableW = pfInnerW - laneW;
  const bbW = cabW + 0.075 * S;
  const bbH = 0.68 * S;
  const bbD = 0.23 * S;
  const bbY = cabTopY + bbH * 0.5 - 0.014 * S;
  const bbZ = -cabD * 0.5 + bbD * 0.5 - 0.006 * S;
  const backboxTopY = cabTopY + bbH - 0.014 * S;
  const flipperZ = cabD * 0.5 - wallT - 0.175 * S;
  const flipperSpanX = 0.132 * S;
  const plungerX = cabW * 0.5 - wallT - laneW * 0.5;
  const plungerY = legH + cabH * 0.54;
  const rFoot = 0.028 * S;
  const rBall = 0.016 * S;
  const rBumper = 0.046 * S;
  const rBtn = 0.022 * S;
  const rSpeaker = 0.044 * S;
  const rKnob = 0.024 * S;

  const L = strictLayout({
    S, cabW, cabD, cabH, legH, wallT, recessD, cabCenterY, cabTopY, playfieldY,
    laneW, pfInnerW, pfInnerD, pfCenterX, pfUsableW,
    bbW, bbH, bbD, bbY, bbZ, backboxTopY,
    flipperZ, flipperSpanX, plungerX, plungerY,
    rFoot, rBall, rBumper, rBtn, rSpeaker, rKnob,
    hasUpperRamp
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_pinball_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_pinball_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_pinball_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_pinball_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_pinball_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pinball_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_pinball_neon', 'emissive_core', {
    color: neonHex, roughness: 0.14, metalness: 0.12,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWarmLed = makeMat('mat_pinball_warm_led', 'emissive_core', {
    color: warmHex, roughness: 0.16, metalness: 0.10,
    emissive: warmHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: warmHex, dayEmissiveIntensity: 0.22,
    nightEmissive: warmHex, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cosmic;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_pinball_body) matByName.mat_pinball_body.color.set(p.body);
    if (matByName.mat_pinball_dark) matByName.mat_pinball_dark.color.set(p.dark);
    if (matByName.mat_pinball_chrome) matByName.mat_pinball_chrome.color.set(p.chrome);
    if (matByName.mat_pinball_brass) matByName.mat_pinball_brass.color.set(p.brass);
    if (matByName.mat_pinball_rubber) matByName.mat_pinball_rubber.color.set(p.rubber);
    if (matByName.mat_pinball_neon) {
      matByName.mat_pinball_neon.color.set(nHex);
      setDayEmissive(matByName.mat_pinball_neon, nHex, 0.28);
      setNightEmissive(matByName.mat_pinball_neon, nHex, 1.45);
    }
    if (matByName.mat_pinball_warm_led) {
      matByName.mat_pinball_warm_led.color.set(p.warm);
      setDayEmissive(matByName.mat_pinball_warm_led, p.warm, 0.22);
      setNightEmissive(matByName.mat_pinball_warm_led, p.warm, 1.25);
    }
  });

  // 1. Main Cabinet Body (hollow upward-opening cavity)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+y' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // 2. Four Tapered Arcade Legs + Leveling Feet + Corner Brackets + Bolts
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.05, 0.014 * S], [L.rFoot * 0.72, 0.028 * S],
    [0.012 * S, 0.032 * S], [0.012 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const legShaftH = L.legH + 0.025 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, legShaftH, 0.044 * S, 0.008 * S, 2, smoothVal, 1.28));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * (L.cabW * 0.5 - 0.038 * S);
      const lz = sz * (L.cabD * 0.5 - 0.056 * S);

      const foot = makeMesh(`leg_foot_${tag}`, footGeo, matDark);
      foot.position.set(lx, 0, lz);
      animGroup.add(foot);

      const leg = markNamedPart(makeMesh(`cabinet_leg_${tag}`, legGeo, matChrome));
      leg.position.set(lx, 0.032 * S + legShaftH * 0.5, lz);
      animGroup.add(leg);

      const bracket = makeMesh(`leg_bracket_${tag}`, bracketGeo, matChrome);
      bracket.position.set(sx * (L.cabW * 0.5 - 0.024 * S), L.legH + 0.075 * S, sz * (L.cabD * 0.5 - 0.034 * S));
      animGroup.add(bracket);

      for (const [bi, by] of [[1, L.legH + 0.048 * S], [2, L.legH + 0.102 * S]]) {
        const bolt = makeMesh(`leg_bolt_${tag}_${bi}`, boltGeo, matBrass);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(sx * (L.cabW * 0.5 + 0.012 * S), by, sz * (L.cabD * 0.5 - 0.034 * S));
        animGroup.add(bolt);
      }
    }
  }
  footGeo.dispose(); legGeo.dispose(); bracketGeo.dispose(); boltGeo.dispose();

  // 3. Chrome Side Rails, Front Lockdown Bar & Side Flipper Buttons
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, L.cabD - 0.02 * S, 0.006 * S, 2, 2.6));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const rail = makeMesh(`side_rail_${sideTag}`, sideRailGeo, matChrome);
    rail.position.set(sx * (L.cabW * 0.5 - 0.012 * S), L.cabTopY + 0.008 * S, -0.01 * S);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const lockdownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, 0.034 * S, 0.068 * S, 0.010 * S, 2, smoothVal));
  const lockdownBar = markNamedPart(makeMesh('lockdown_bar', lockdownGeo, matChrome));
  lockdownBar.position.set(0, L.cabTopY + 0.010 * S, L.cabD * 0.5 - 0.026 * S);
  animGroup.add(lockdownBar);
  lockdownGeo.dispose();

  const btnBezelGeo = makeLatheProfile([
    [0, 0], [L.rBtn * 1.35, 0], [L.rBtn * 1.35, 0.010 * S], [L.rBtn * 1.05, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const btnCapGeo = makeLatheProfile([
    [0, 0], [L.rBtn, 0], [L.rBtn * 0.96, 0.016 * S], [L.rBtn * 0.65, 0.022 * S], [0, 0.022 * S]
  ], 14);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const bezel = makeMesh(`flipper_btn_bezel_${sideTag}`, btnBezelGeo, matDark);
    bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bezel.position.set(sx * (L.cabW * 0.5 - 0.004 * S), L.cabCenterY + 0.025 * S, L.cabD * 0.5 - 0.14 * S);
    animGroup.add(bezel);

    const cap = makeMesh(`flipper_btn_cap_${sideTag}`, btnCapGeo, matNeon, false);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.cabCenterY + 0.025 * S, L.cabD * 0.5 - 0.14 * S);
    animGroup.add(cap);
  }
  btnBezelGeo.dispose(); btnCapGeo.dispose();

  // 4. Recessed Front Coin Door Frame + Articulated Hinged Coin Door (door_l_pivot)
  const coinW = 0.25 * S;
  const coinH = 0.21 * S;
  const coinD = 0.036 * S;
  const coinFrameGeo = makeRecessedPanel(coinW, coinH, coinD, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' });
  const coinFrame = markNamedPart(makeMesh('coin_door_frame', coinFrameGeo, matDark));
  coinFrame.position.set(-0.04 * S, L.cabCenterY - 0.006 * S, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(coinFrame);
  coinFrameGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -0.04 * S - coinW * 0.5 + 0.018 * S,
    L.cabCenterY - 0.006 * S,
    L.cabD * 0.5 + 0.024 * S
  ], {
    role: 'coin_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: 0
  }));
  const doorPanelW = coinW - 0.038 * S;
  const doorPanelH = coinH - 0.038 * S;
  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorPanelW, doorPanelH, 0.016 * S, 0.004 * S, 1, 2.8));
  const doorLeaf = makeMesh('coin_door_leaf', doorLeafGeo, matDark);
  doorLeaf.position.set(doorPanelW * 0.5, 0, 0);
  doorLPivot.add(doorLeaf);
  doorLeafGeo.dispose();

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  for (const [ci, cx] of [[1, doorPanelW * 0.34], [2, doorPanelW * 0.66]]) {
    const slotBtn = makeMesh(`coin_reject_btn_${ci}`, coinSlotGeo, matWarmLed, false);
    slotBtn.position.set(cx, 0.028 * S, 0.009 * S);
    doorLPivot.add(slotBtn);
  }
  coinSlotGeo.dispose();

  const coinReturnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const coinReturn = makeMesh('coin_return_cup', coinReturnGeo, matChrome);
  coinReturn.position.set(doorPanelW * 0.5, -0.042 * S, 0.009 * S);
  doorLPivot.add(coinReturn);
  coinReturnGeo.dispose();

  // 5. Spring Plunger Shooter Assembly (prismatic_slide on +X right side)
  const plungerBaseGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.014 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const plungerHousing = makeMesh('plunger_housing', plungerBaseGeo, matChrome);
  plungerHousing.rotation.x = Math.PI * 0.5;
  plungerHousing.position.set(L.plungerX, L.plungerY, L.cabD * 0.5 - 0.004 * S);
  animGroup.add(plungerHousing);
  plungerBaseGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [L.plungerX, L.plungerY, L.cabD * 0.5 + 0.022 * S], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.10 * S] },
    defaultOpenRatio: flipperState
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', { pos: [0, 0, flipperState * 0.085 * S] });

  const rodGeo = makeLatheProfile([
    [0, -0.04 * S], [0.008 * S, -0.04 * S], [0.008 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const plungerRod = makeMesh('plunger_rod', rodGeo, matChrome);
  plungerRod.rotation.x = Math.PI * 0.5;
  plungerOffset.add(plungerRod);
  rodGeo.dispose();

  const springRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0032 * S, 6, 12);
  for (let si = 0; si < 4; si++) {
    const ring = makeMesh(`plunger_spring_${si + 1}`, springRingGeo, matBrass);
    ring.position.set(0, 0, 0.014 * S + si * 0.014 * S);
    plungerOffset.add(ring);
  }
  springRingGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.65, 0], [L.rKnob, 0.016 * S], [L.rKnob * 0.92, 0.036 * S],
    [L.rKnob * 0.48, 0.046 * S], [0, 0.048 * S]
  ], 16);
  const plungerKnob = makeMesh('plunger_knob', knobGeo, matRubber);
  plungerKnob.rotation.x = Math.PI * 0.5;
  plungerKnob.position.set(0, 0, 0.082 * S);
  plungerOffset.add(plungerKnob);
  knobGeo.dispose();

  // 6. Playfield Artwork Deck + Shooter Lane Divider + Rear Arch Guide
  const deckGeo = makeRoundedBox(L.pfInnerW - 0.006 * S, 0.014 * S, L.pfInnerD - 0.006 * S, 0.004 * S, 1, 2.4);
  const deckMesh = markNamedPart(makeMesh('playfield_deck', deckGeo, matDark));
  deckMesh.position.set(0, L.playfieldY + 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const matPlayfieldDecal = makeCanvasDecal('mat_playfield_art', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#141B3D');
    grad.addColorStop(0.5, '#261C4E');
    grad.addColorStop(1, '#12162B');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.46, h * 0.34, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 3; i++) {
      const ay = h * 0.56 + i * 38;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.46, ay - 16);
      ctx2d.lineTo(w * 0.46 - 24, ay + 12);
      ctx2d.lineTo(w * 0.46 + 24, ay + 12);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('JACKPOT 5X', w * 0.46, h * 0.78, w * 0.72);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EXTRA BALL', w * 0.46, h * 0.87, w * 0.65);
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.06, transparent: false });

  mountSurfaceDecal('playfield_art_decal', deckMesh, matPlayfieldDecal, [L.pfInnerW - 0.024 * S, L.pfInnerD - 0.024 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const dividerLen = L.pfInnerD * 0.76;
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, dividerLen, 0.004 * S, 1, 2.6));
  const dividerMesh = makeMesh('shooter_lane_divider', dividerGeo, matChrome);
  dividerMesh.position.set(L.cabW * 0.5 - L.wallT - L.laneW, L.playfieldY + 0.028 * S, L.pfInnerD * 0.5 - dividerLen * 0.5 - 0.01 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const rearArchPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = t * Math.PI;
    rearArchPts.push([
      Math.cos(ang) * (L.pfInnerW * 0.46),
      L.playfieldY + 0.030 * S,
      -L.pfInnerD * 0.5 + 0.04 * S + (1 - Math.sin(ang)) * 0.16 * S
    ]);
  }
  const rearArchGeo = makeTaperedTube(rearArchPts, 0.010 * S, 18, 8, { capEnds: true });
  const rearArch = makeMesh('playfield_rear_arch', rearArchGeo, matChrome);
  animGroup.add(rearArch);
  rearArchGeo.dispose();

  // 7. Articulated Left & Right Flippers (flipper_l_pivot & flipper_r_pivot)
  const batPts = [
    [-0.022 * S, -0.022 * S],
    [0.108 * S, -0.010 * S],
    [0.114 * S, 0.0],
    [0.108 * S, 0.010 * S],
    [-0.022 * S, 0.022 * S],
    [-0.030 * S, 0.0]
  ];
  const batGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(batPts, 0.026 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const batPtsR = batPts.map(([px, pz]) => [-px, pz]);
  const batGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(batPtsR, 0.026 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const batTrimGeoL = makeBeveledExtrude(
    batPts.map(([px, pz]) => [px * 1.04, pz * 1.12]),
    0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const batTrimGeoR = makeBeveledExtrude(
    batPtsR.map(([px, pz]) => [px * 1.04, pz * 1.12]),
    0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const flipCapGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.032 * S, 10);

  const flipBaseY = L.playfieldY + 0.026 * S;
  const flipLPivot = markNamedPart(mountPivotAtLocal('flipper_l_pivot', animGroup, [
    L.pfCenterX - L.flipperSpanX, flipBaseY, L.flipperZ
  ], {
    role: 'flipper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 48] },
    defaultOpenRatio: flipperState
  }));
  const flipLOffset = makeOffsetGroup(flipLPivot, 'flipper_l_offset', { rot: [0, -0.34 + flipperState * 0.76, 0] });
  flipLOffset.add(makeMesh('flipper_bat_l', batGeoL, matChrome));
  flipLOffset.add(makeMesh('flipper_rubber_l', batTrimGeoL, matRubber));
  flipLOffset.add(makeMesh('flipper_cap_l', flipCapGeo, matBrass));

  const flipRPivot = markNamedPart(mountPivotAtLocal('flipper_r_pivot', animGroup, [
    L.pfCenterX + L.flipperSpanX, flipBaseY, L.flipperZ
  ], {
    role: 'flipper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-48, 0] },
    defaultOpenRatio: flipperState
  }));
  const flipROffset = makeOffsetGroup(flipRPivot, 'flipper_r_offset', { rot: [0, 0.34 - flipperState * 0.76, 0] });
  flipROffset.add(makeMesh('flipper_bat_r', batGeoR, matChrome));
  flipROffset.add(makeMesh('flipper_rubber_r', batTrimGeoR, matRubber));
  flipROffset.add(makeMesh('flipper_cap_r', flipCapGeo, matBrass));

  batGeoL.dispose(); batGeoR.dispose(); batTrimGeoL.dispose(); batTrimGeoR.dispose(); flipCapGeo.dispose();

  // 8. Illuminated Pop Bumpers, Slingshots, Drop Targets & Chrome Pinball
  const bumperBaseGeo = makeLatheProfile([
    [0, 0], [L.rBumper * 1.05, 0], [L.rBumper * 0.92, 0.014 * S], [L.rBumper * 0.62, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const bumperDomeGeo = makeLatheProfile([
    [0, 0], [L.rBumper * 1.12, 0], [L.rBumper * 1.16, 0.016 * S], [L.rBumper * 0.88, 0.032 * S],
    [L.rBumper * 0.35, 0.038 * S], [0, 0.039 * S]
  ], 16);
  const bumperCoords = [
    [L.pfCenterX - 0.11 * S, -L.pfInnerD * 0.20, matNeon],
    [L.pfCenterX + 0.11 * S, -L.pfInnerD * 0.20, matWarmLed],
    [L.pfCenterX, -L.pfInnerD * 0.04, matNeon]
  ];
  for (const [bi, [bx, bz, bMat]] of bumperCoords.entries()) {
    const bBase = makeMesh(`pop_bumper_base_${bi + 1}`, bumperBaseGeo, matChrome);
    bBase.position.set(bx, L.playfieldY + 0.010 * S, bz);
    animGroup.add(bBase);

    const bDome = markNamedPart(makeMesh(`pop_bumper_cap_${bi + 1}`, bumperDomeGeo, bMat, false));
    bDome.position.set(bx, L.playfieldY + 0.040 * S, bz);
    animGroup.add(bDome);
  }
  bumperBaseGeo.dispose(); bumperDomeGeo.dispose();

  const slingPtsL = [[-0.04 * S, -0.08 * S], [0.045 * S, 0.065 * S], [-0.04 * S, 0.045 * S]];
  const slingPtsR = slingPtsL.map(([px, pz]) => [-px, pz]);
  const slingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(slingPtsL, 0.034 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.010 * S }));
  const slingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(slingPtsR, 0.034 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.010 * S }));
  const slingL = makeMesh('slingshot_l', slingGeoL, matRubber);
  slingL.position.set(L.pfCenterX - 0.175 * S, L.playfieldY + 0.028 * S, L.flipperZ - 0.14 * S);
  animGroup.add(slingL);
  const slingR = makeMesh('slingshot_r', slingGeoR, matRubber);
  slingR.position.set(L.pfCenterX + 0.175 * S, L.playfieldY + 0.028 * S, L.flipperZ - 0.14 * S);
  animGroup.add(slingR);
  slingGeoL.dispose(); slingGeoR.dispose();

  const targetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.042 * S, 0.036 * S, 0.003 * S, 1, 2.6));
  for (let ti = 0; ti < 3; ti++) {
    const tgt = makeMesh(`drop_target_${ti + 1}`, targetGeo, ti === 1 ? matWarmLed : matNeon, false);
    tgt.position.set(-L.cabW * 0.5 + L.wallT + 0.028 * S, L.playfieldY + 0.030 * S, -0.02 * S + ti * 0.052 * S);
    animGroup.add(tgt);
  }
  targetGeo.dispose();

  const pinball = markNamedPart(makeMesh('steel_pinball', new THREE.SphereGeometry(L.rBall, 14, 12), matChrome));
  pinball.position.set(L.pfCenterX + 0.055 * S, L.playfieldY + 0.011 * S + L.rBall, L.flipperZ - 0.06 * S);
  animGroup.add(pinball);

  // 9. Optional Upper Wireform Ramp & Backbox Crown Topper (structure knob: hasUpperRamp)
  if (L.hasUpperRamp) {
    const rampPtsL = [
      [L.pfCenterX - 0.16 * S, L.playfieldY + 0.022 * S, 0.02 * S],
      [L.pfCenterX - 0.18 * S, L.playfieldY + 0.072 * S, -L.pfInnerD * 0.28],
      [L.pfCenterX - 0.02 * S, L.playfieldY + 0.088 * S, -L.pfInnerD * 0.36],
      [L.pfCenterX + 0.16 * S, L.playfieldY + 0.064 * S, -L.pfInnerD * 0.14],
      [L.pfCenterX + 0.18 * S, L.playfieldY + 0.034 * S, L.flipperZ - 0.16 * S]
    ];
    const rampPtsR = rampPtsL.map(([rx, ry, rz]) => [rx + 0.026 * S, ry, rz + 0.016 * S]);
    const railLGeo = makeTaperedTube(rampPtsL, 0.0055 * S, 22, 6, { capEnds: true });
    const railRGeo = makeTaperedTube(rampPtsR, 0.0055 * S, 22, 6, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('upper_wire_ramp_l', railLGeo, matBrass)));
    animGroup.add(makeMesh('upper_wire_ramp_r', railRGeo, matBrass));
    railLGeo.dispose(); railRGeo.dispose();

    for (const [pi, pt] of [[1, rampPtsL[1]], [2, rampPtsL[2]], [3, rampPtsL[3]]]) {
      animGroup.add(makeStrutBetween(
        `ramp_support_${pi}`,
        [pt[0], L.playfieldY + 0.008 * S, pt[2]],
        [pt[0], pt[1], pt[2]],
        0.005 * S, matChrome, { embed: 0.006 * S, radialSeg: 6 }
      ));
    }
  }

  // 10. Playfield Glass Sheet (seated cleanly beneath side rails)
  const glassGeo = makeRoundedBox(L.pfInnerW + 0.004 * S, 0.008 * S, L.pfInnerD + 0.004 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('playfield_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.cabTopY - 0.010 * S, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 11. Backbox Head Cabinet + Backglass Art + DMD Display + Twin Speakers + Rear Service Panel
  const bbGeo = makeRecessedPanel(L.bbW, L.bbH, L.bbD, 0.044 * S, 0.042 * S, 0.016 * S, { upAxis: '+z' });
  const bbMesh = markNamedPart(makeMesh('backbox_body', bbGeo, matBody));
  bbMesh.position.set(0, L.bbY, L.bbZ);
  animGroup.add(bbMesh);
  bbGeo.dispose();

  const matBackglass = makeCanvasDecal('mat_backglass_art', (ctx2d, w, h) => {
    const bg = ctx2d.createRadialGradient(w * 0.5, h * 0.45, 24, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, '#FF3B6B');
    bg.addColorStop(0.45, '#3A1F6E');
    bg.addColorStop(1, '#101630');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 66px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYPER FLIP', w * 0.5, h * 0.42, w * 0.84);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('GALAXY PINBALL', w * 0.5, h * 0.58, w * 0.78);

    ctx2d.fillStyle = '#141824';
    ctx2d.fillRect(w * 0.16, h * 0.68, w * 0.68, h * 0.18);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('842,950', w * 0.5, h * 0.81, w * 0.62);
  }, {
    width: 512, height: 384, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.78
  });

  mountSurfaceDecal('backglass_decal', bbMesh, matBackglass, [L.bbW - 0.10 * S, L.bbH * 0.68], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.042 * S,
    offsetUV: [0, L.bbH * 0.10],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const dmdPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bbW - 0.06 * S, 0.125 * S, 0.030 * S, 0.006 * S, 1, 2.6));
  const dmdPanel = markNamedPart(makeMesh('speaker_dmd_panel', dmdPanelGeo, matDark));
  dmdPanel.position.set(0, L.cabTopY + 0.072 * S, L.bbZ + L.bbD * 0.5 - 0.012 * S);
  animGroup.add(dmdPanel);
  dmdPanelGeo.dispose();

  const dmdScreenGeo = makeRoundedBox(0.28 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const dmdScreen = makeMesh('dmd_led_bar', dmdScreenGeo, matWarmLed, false);
  dmdScreen.position.set(0, L.cabTopY + 0.072 * S, L.bbZ + L.bbD * 0.5 + 0.004 * S);
  animGroup.add(dmdScreen);
  dmdScreenGeo.dispose();

  const speakerRingGeo = new THREE.TorusGeometry(L.rSpeaker, 0.007 * S, 8, 16);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const spk = makeMesh(`backbox_speaker_${sideTag}`, speakerRingGeo, matChrome);
    spk.position.set(sx * (L.bbW * 0.34), L.cabTopY + 0.072 * S, L.bbZ + L.bbD * 0.5 + 0.006 * S);
    animGroup.add(spk);
  }
  speakerRingGeo.dispose();

  if (L.hasUpperRamp) {
    const topperPts = [
      [-0.22 * S, 0], [-0.17 * S, 0.12 * S], [0, 0.16 * S], [0.17 * S, 0.12 * S], [0.22 * S, 0]
    ];
    const topperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topperPts, 0.048 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const topper = markNamedPart(makeMesh('backbox_crown_topper', topperGeo, matDark));
    topper.position.set(0, L.backboxTopY - 0.008 * S, L.bbZ);
    animGroup.add(topper);
    topperGeo.dispose();

    const topperGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    const topperGem = makeMesh('topper_neon_emblem', topperGemGeo, matNeon, false);
    topperGem.scale.set(1.6, 0.9, 0.55);
    topperGem.position.set(0, L.backboxTopY + 0.076 * S, L.bbZ + 0.022 * S);
    animGroup.add(topperGem);
    topperGemGeo.dispose();
  }

  // 12. Side Cabinet Decals & Back-View Service Details (4-view polish)
  const matSideArt = makeCanvasDecal('mat_cabinet_side_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.lineTo(w * 0.65, h * 0.18);
    ctx2d.lineTo(w, h * 0.18);
    ctx2d.lineTo(w, h * 0.44);
    ctx2d.lineTo(w * 0.45, h * 0.92);
    ctx2d.lineTo(0, h * 0.92);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYPER FLIP', w * 0.52, h * 0.62, w * 0.80);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.06 });

  for (const [sideTag, face] of [['l', '-x'], ['r', '+x']]) {
    mountSurfaceDecal(`cabinet_side_art_${sideTag}`, cabMesh, matSideArt, [L.cabD * 0.72, L.cabH * 0.62], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const rearServiceGeo = makeRecessedPanel(L.bbW * 0.68, L.bbH * 0.56, 0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearService = makeMesh('backbox_rear_panel', rearServiceGeo, matDark);
  rearService.position.set(0, L.bbY, L.bbZ - L.bbD * 0.5 - 0.004 * S);
  animGroup.add(rearService);
  rearServiceGeo.dispose();

  const rearVentGeo = makeRoundedBox(L.cabW * 0.46, 0.095 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  const rearVent = makeMesh('cabinet_rear_vent', rearVentGeo, matDark);
  rearVent.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // 13. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.pfCenterX, L.playfieldY + 0.018 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.backboxTopY + (L.hasUpperRamp ? 0.16 * S : 0.0), L.bbZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.cabTopY + 0.028 * S, L.cabD * 0.5 - 0.026 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_pinball_cabinet',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabTopY * 0.5, 0],
    halfExtents: [L.cabW * 0.52, L.cabTopY * 0.5, L.cabD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pinball_backbox',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bbY, L.bbZ],
    halfExtents: [L.bbW * 0.52, L.bbH * 0.52, L.bbD * 0.55],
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