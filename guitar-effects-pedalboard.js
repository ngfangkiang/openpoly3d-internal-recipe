// Asset: guitar_effects_pedalboard | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'guitar_effects_pedalboard',
  name: 'Guitar Effects Pedalboard',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_stage_gear', 'articulated_rocker_pedal', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'pedalboard', 'stompbox', 'audio', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center deck mount for an additional boutique stompbox or wireless receiver',
    top_stack: 'Top treadle surface of the articulated wah/expression pedal',
    interior_socket: 'Under-deck power bay slot for isolated power bricks or DI boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_tour',
      options: ['stage_tour', 'boutique_walnut', 'synth_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.64,
      max: 0.98,
      step: 0.06
    },
    pedalCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasUpperRiser: {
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
      label: 'Stage Tour Rig',
      values: { colorway: 'stage_tour', accentColor: '', boardWidth: 0.82, pedalCount: 5, hasUpperRiser: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Club Board',
      values: { colorway: 'boutique_walnut', accentColor: '', boardWidth: 0.64, pedalCount: 3, hasUpperRiser: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full Festival Rig',
      values: { colorway: 'stage_tour', accentColor: '', boardWidth: 0.98, pedalCount: 6, hasUpperRiser: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Live Dark Stage',
      values: { colorway: 'synth_midnight', accentColor: '#00E5FF', boardWidth: 0.88, pedalCount: 5, hasUpperRiser: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Flat Boutique Walnut',
      values: { colorway: 'boutique_walnut', accentColor: '#FF9E2C', boardWidth: 0.76, pedalCount: 4, hasUpperRiser: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_tube_amplifier',
    'studio_electric_guitar',
    'stage_wedge_monitor',
    'studio_boom_mic_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_tour', 'boutique_walnut', 'synth_midnight'], 'stage_tour');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.64, 0.98, 0.82);
  const pedalCount = clampInt(options.pedalCount, 3, 6, 5);
  const hasUpperRiser = options.hasUpperRiser !== undefined ? Boolean(options.hasUpperRiser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, pedalCount, hasUpperRiser, openAmount, nightMode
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
    stage_tour: {
      frame: '#2B3038', cheek: '#3A414A', rail: '#5A6370', velcro: '#22262C',
      chrome: '#C8D2DC', brass: '#D4A24C', rubber: '#1F2329', cable: '#2C333D',
      glow: '#00E5FF', ledAlt: '#FF3B6B',
      pedals: ['#3B8C5A', '#2F6FD6', '#C93B4B', '#D4A24C', '#7B4DB8', '#E2D6C0']
    },
    boutique_walnut: {
      frame: '#3B2F28', cheek: '#7E502C', rail: '#4B433C', velcro: '#24211E',
      chrome: '#D6CFC4', brass: '#DFAD52', rubber: '#221E1B', cable: '#5A3A22',
      glow: '#FF9E2C', ledAlt: '#43D97B',
      pedals: ['#4B7F52', '#C86D3B', '#B83A44', '#D9A74A', '#3D6D8E', '#EFE4CE']
    },
    synth_midnight: {
      frame: '#1F2430', cheek: '#2A3142', rail: '#49546E', velcro: '#171B24',
      chrome: '#B8C4D0', brass: '#00C2D1', rubber: '#151820', cable: '#2A2F42',
      glow: '#00E5FF', ledAlt: '#FF3B6B',
      pedals: ['#2962FF', '#8E38C9', '#00A896', '#E53967', '#F29F05', '#42526E']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_tour;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const boardW = boardWidth * S;
  const boardD = 0.44 * S;
  const footH = 0.022 * S;
  const frontH = 0.048 * S;
  const rearH = 0.122 * S;
  const cheekThick = 0.024 * S;
  const innerW = boardW - cheekThick * 2;
  const slantRad = Math.atan2(rearH - frontH, boardD - 0.04 * S);
  const deckMidY = footH + (frontH + rearH) * 0.5;
  const deckLen = Math.hypot(boardD - 0.03 * S, rearH - frontH);
  const railThick = 0.016 * S;
  const wahW = 0.115 * S;
  const wahD = 0.255 * S;
  const wahX = -(innerW * 0.5 - wahW * 0.5 - 0.022 * S);
  const wahZ = 0.015 * S;
  const pedalZoneLeft = innerW * 0.5 - 0.024 * S;
  const pedalZoneRight = wahX + wahW * 0.5 + 0.024 * S;
  const pedalZoneW = Math.max(0.28 * S, pedalZoneLeft - pedalZoneRight);

  const L = strictLayout({
    S, boardW, boardD, footH, frontH, rearH, cheekThick, innerW,
    slantRad, deckMidY, deckLen, railThick, wahW, wahD, wahX, wahZ,
    pedalZoneLeft, pedalZoneRight, pedalZoneW, pedalCount, hasUpperRiser
  });

  const isWalnut = colorway === 'boutique_walnut';
  const smoothMain = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_pb_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.65,
    microKind: 'panel_lines'
  });
  const matCheek = makeMat('mat_pb_cheek', isWalnut ? 'wood_natural' : 'secondary_trim', {
    color: pal.cheek, roughness: isWalnut ? 0.72 : 0.40, metalness: isWalnut ? 0.02 : 0.38,
    hdrMetalness: isWalnut ? 0.04 : 0.72
  });
  const matRail = makeMat('mat_pb_rail', 'metal_hardware', {
    color: pal.rail, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelcro = makeMat('mat_pb_velcro', 'cloth_accent', {
    color: pal.velcro, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matChrome = makeMat('mat_pb_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_pb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCable = makeMat('mat_pb_cable', 'secondary_trim', {
    color: pal.cable, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matKnobBody = makeMat('mat_pb_knob', 'secondary_trim', {
    color: '#1E2228', roughness: 0.38, metalness: 0.08, microKind: 'knurled_grip'
  });
  const matKnobCap = makeMat('mat_pb_knob_cap', 'secondary_trim', {
    color: '#F4F1E8', roughness: 0.34, metalness: 0.04
  });
  const matLedMain = makeMat('mat_pb_led_main', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedAlt = makeMat('mat_pb_led_alt', 'emissive_core', {
    color: pal.ledAlt, roughness: 0.12, metalness: 0.10,
    emissive: pal.ledAlt, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: pal.ledAlt, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.ledAlt, nightEmissiveIntensity: 1.45
  });
  const matLedPower = makeMat('mat_pb_led_power', 'emissive_core', {
    color: '#43D97B', roughness: 0.14, metalness: 0.10,
    emissive: '#43D97B', emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: '#43D97B', dayEmissiveIntensity: 0.25,
    nightEmissive: '#43D97B', nightEmissiveIntensity: 1.35
  });

  const pedalMats = pal.pedals.map((hex, i) =>
    makeMat(`mat_pb_stomp_${i + 1}`, 'primary_surface', {
      color: hex, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.35
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_tour;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pb_frame) matByName.mat_pb_frame.color.set(p.frame);
    if (matByName.mat_pb_cheek) matByName.mat_pb_cheek.color.set(p.cheek);
    if (matByName.mat_pb_rail) matByName.mat_pb_rail.color.set(p.rail);
    if (matByName.mat_pb_velcro) matByName.mat_pb_velcro.color.set(p.velcro);
    if (matByName.mat_pb_chrome) matByName.mat_pb_chrome.color.set(p.chrome);
    if (matByName.mat_pb_brass) matByName.mat_pb_brass.color.set(p.brass);
    if (matByName.mat_pb_cable) matByName.mat_pb_cable.color.set(p.cable);
    p.pedals.forEach((hex, idx) => {
      const m = matByName[`mat_pb_stomp_${idx + 1}`];
      if (m) m.color.set(hex);
    });
    if (matByName.mat_pb_led_main) {
      matByName.mat_pb_led_main.color.set(gHex);
      setDayEmissive(matByName.mat_pb_led_main, gHex, 0.28);
      setNightEmissive(matByName.mat_pb_led_main, gHex, 1.55);
    }
    if (matByName.mat_pb_led_alt) {
      matByName.mat_pb_led_alt.color.set(p.ledAlt);
      setDayEmissive(matByName.mat_pb_led_alt, p.ledAlt, 0.24);
      setNightEmissive(matByName.mat_pb_led_alt, p.ledAlt, 1.45);
    }
    if (matByName.mat_pb_led_power) {
      setDayEmissive(matByName.mat_pb_led_power, '#43D97B', 0.25);
      setNightEmissive(matByName.mat_pb_led_power, '#43D97B', 1.35);
    }
  });

  // 1. Primary Slanted Chassis & Rubber Feet
  const cheekPts = [
    [-L.boardD * 0.5, L.footH],
    [L.boardD * 0.5, L.footH],
    [L.boardD * 0.5, L.footH + L.frontH],
    [-L.boardD * 0.5, L.footH + L.rearH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.025 * S, 0.008 * S], [0.021 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * (L.boardW * 0.5 - L.cheekThick * 0.5);
    const cheek = markNamedPart(makeMesh(`pb_side_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(cx, 0, 0);
    animGroup.add(cheek);

    const handlePts = [
      [cx + sgn * 0.006 * S, L.footH + 0.044 * S, -0.075 * S],
      [cx + sgn * 0.032 * S, L.footH + 0.048 * S, -0.062 * S],
      [cx + sgn * 0.032 * S, L.footH + 0.040 * S, 0.062 * S],
      [cx + sgn * 0.006 * S, L.footH + 0.036 * S, 0.075 * S]
    ];
    const handle = makeMesh(`pb_side_handle_${tag}`, makeTaperedTube(handlePts, 0.0075 * S, 12, 8), matChrome);
    animGroup.add(handle);

    for (const sz of [-1, 1]) {
      const fz = sz * (L.boardD * 0.5 - 0.055 * S);
      const foot = makeMesh(`pb_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sgn * (L.boardW * 0.5 - 0.042 * S), 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`pb_cheek_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(cx + sgn * (L.cheekThick * 0.5 + 0.003 * S), L.footH + (sz > 0 ? L.frontH * 0.55 : L.rearH * 0.65), sz * (L.boardD * 0.5 - 0.048 * S));
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose(); footGeo.dispose(); rivetGeo.dispose();

  // Rear Panel (-Z), Power Supply Brick & I/O Junction
  const rearPanelH = L.rearH - 0.012 * S;
  const rearPanelGeo = makeRecessedPanel(L.innerW + 0.012 * S, rearPanelH, 0.024 * S, 0.014 * S, 0.012 * S, 0.005 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('pb_rear_panel', rearPanelGeo, matFrame));
  rearPanel.position.set(0, L.footH + rearPanelH * 0.5 + 0.004 * S, -L.boardD * 0.5 + 0.014 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const frontTrim = makeMesh('pb_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, L.frontH * 0.72, 0.022 * S, 0.006 * S, 2, smoothMain)), matFrame);
  frontTrim.position.set(0, L.footH + L.frontH * 0.42, L.boardD * 0.5 - 0.012 * S);
  animGroup.add(frontTrim);

  // Under-deck isolated power supply brick + rear IEC inlet + I/O jacks
  const psuW = Math.min(0.24 * S, L.innerW * 0.34);
  const psuH = 0.042 * S;
  const psuD = 0.115 * S;
  const psuMesh = markNamedPart(makeMesh('pb_power_brick', bakeConvexEdgeHighlight(makeRoundedBox(psuW, psuH, psuD, 0.008 * S, 2, 2.5)), matFrame));
  psuMesh.position.set(-L.innerW * 0.14, L.footH + psuH * 0.5 + 0.016 * S, -L.boardD * 0.5 + psuD * 0.5 + 0.024 * S);
  animGroup.add(psuMesh);

  const iecBox = makeMesh('pb_rear_iec_inlet', makeRecessedPanel(0.052 * S, 0.034 * S, 0.016 * S, 0.007 * S, 0.010 * S, 0.003 * S, { face: '-z' }), matRubber);
  iecBox.position.set(-L.innerW * 0.24, L.footH + rearPanelH * 0.48, -L.boardD * 0.5 + 0.003 * S);
  animGroup.add(iecBox);

  const rJack = 0.009 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack * 1.25, 0], [rJack * 1.25, 0.007 * S], [rJack, 0.008 * S], [rJack, 0.015 * S], [0, 0.015 * S]
  ], 10);
  for (let ji = 0; ji < 4; ji++) {
    const jx = L.innerW * 0.06 + ji * 0.046 * S;
    const jack = makeMesh(`pb_rear_io_jack_${ji + 1}`, jackGeo, matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.footH + rearPanelH * 0.46, -L.boardD * 0.5 + 0.006 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  for (let pi = 0; pi < 3; pi++) {
    const pLed = makeMesh(`pb_rear_psu_led_${pi + 1}`, new THREE.SphereGeometry(0.0055 * S, 8, 6), matLedPower, false);
    pLed.position.set(-L.innerW * 0.08 + pi * 0.022 * S, L.footH + rearPanelH * 0.72, -L.boardD * 0.5 - 0.001 * S);
    animGroup.add(pLed);
  }

  const matRearIoDecal = makeCanvasDecal('mat_pb_rear_io_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['IN', 'SEND', 'RTN', 'OUT'];
    labels.forEach((lbl, idx) => {
      ctx2d.fillText(lbl, (idx + 0.5) * (w / 4), h * 0.52, w / 4 - 12);
    });
  }, { width: 256, height: 64, roughness: 0.40, metalness: 0.15 });
  mountSurfaceDecal('pb_rear_io_strip', rearPanel, matRearIoDecal, [0.22 * S, 0.028 * S], {
    face: '-z',
    offsetUV: [-L.innerW * 0.13, rearPanelH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Under-board ambient stage LED bar (localized night accent)
  const underLedBar = makeMesh('pb_under_led_strip', makeRoundedBox(L.innerW * 0.62, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4), matLedMain, false);
  underLedBar.position.set(0, L.footH + 0.016 * S, L.boardD * 0.5 - 0.026 * S);
  animGroup.add(underLedBar);

  // 2. Slanted Deck Group (Rails, Velcro, Stompboxes, Patch Cables, Wah, Optional Riser)
  const deckGroup = makeGroup('pb_slanted_deck');
  deckGroup.position.set(0, L.deckMidY, 0);
  deckGroup.rotation.x = L.slantRad;
  animGroup.add(deckGroup);

  const railCount = 4;
  const railW = L.innerW + 0.012 * S;
  const railD = 0.068 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.railThick, railD, 0.005 * S, 1, 2.6));
  const velcroGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.005 * S, railD * 0.72, 0.002 * S, 1, 2.4);
  for (let ri = 0; ri < railCount; ri++) {
    const t = ri / (railCount - 1);
    const rz = -L.deckLen * 0.40 + t * (L.deckLen * 0.80);
    const rail = makeMesh(`pb_deck_rail_${ri + 1}`, railGeo, matRail);
    rail.position.set(0, -L.railThick * 0.5, rz);
    const vel = makeMesh(`pb_deck_velcro_${ri + 1}`, velcroGeo, matVelcro);
    vel.position.set(0, 0.0025 * S, rz);
    deckGroup.add(rail, vel);
  }
  railGeo.dispose(); velcroGeo.dispose();

  // Center structural under-brace bridging all 4 rails
  makeStrutBetween('pb_deck_spine_l', [L.innerW * 0.18, -L.railThick, -L.deckLen * 0.40], [L.innerW * 0.18, -L.railThick, L.deckLen * 0.40], 0.010 * S, matFrame, { parent: deckGroup, embed: 0.012 * S });
  makeStrutBetween('pb_deck_spine_r', [-L.innerW * 0.18, -L.railThick, -L.deckLen * 0.40], [-L.innerW * 0.18, -L.railThick, L.deckLen * 0.40], 0.010 * S, matFrame, { parent: deckGroup, embed: 0.012 * S });

  // 3. Articulated Wah / Expression Rocker Pedal (lever_pivot - mandatory hinge_mechanism)
  const wahBaseH = 0.024 * S;
  const wahBase = markNamedPart(makeMesh('pb_wah_base', bakeConvexEdgeHighlight(makeRoundedBox(L.wahW, wahBaseH, L.wahD, 0.008 * S, 2, 2.5)), matFrame));
  wahBase.position.set(L.wahX, wahBaseH * 0.5 - 0.002 * S, L.wahZ);
  deckGroup.add(wahBase);

  const wahCradleH = 0.030 * S;
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`pb_wah_ear_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, wahCradleH, 0.044 * S, 0.004 * S, 1, 2.5)), matRail);
    ear.position.set(L.wahX + sgn * (L.wahW * 0.5 - 0.010 * S), wahBaseH + wahCradleH * 0.35, L.wahZ);
    deckGroup.add(ear);
  }

  const wahHingeY = wahBaseH + wahCradleH * 0.65;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', deckGroup, [L.wahX, wahHingeY, L.wahZ], {
    role: 'wah_rocker',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] },
    defaultOpenRatio: openAmount
  }));
  const wahTiltRad = (openAmount - 0.5) * 0.46;
  const wahOffset = makeOffsetGroup(leverPivot, 'wah_rocker_offset', { rot: [wahTiltRad, 0, 0] });

  const treadleThick = 0.020 * S;
  const treadleMesh = markNamedPart(makeMesh('pb_wah_treadle', bakeConvexEdgeHighlight(makeRoundedBox(L.wahW * 0.94, treadleThick, L.wahD * 1.04, 0.008 * S, 2, 2.3)), matRail));
  treadleMesh.position.set(0, treadleThick * 0.5 + 0.004 * S, 0);
  wahOffset.add(treadleMesh);

  const gripPad = makeMesh('pb_wah_grip_pad', makeRoundedBox(L.wahW * 0.78, 0.007 * S, L.wahD * 0.88, 0.003 * S, 1, 2.4), matRubber);
  gripPad.position.set(0, treadleThick + 0.006 * S, 0);
  wahOffset.add(gripPad);

  const toeBadge = makeMesh('pb_wah_toe_badge', bakeConvexEdgeHighlight(makeRoundedBox(L.wahW * 0.56, 0.006 * S, 0.032 * S, 0.002 * S, 1, 2.5)), matChrome);
  toeBadge.position.set(0, treadleThick + 0.010 * S, -L.wahD * 0.36);
  wahOffset.add(toeBadge);

  const axlePinGeo = makeLatheProfile([[0, -L.wahW * 0.56], [0.007 * S, -L.wahW * 0.56], [0.007 * S, L.wahW * 0.56], [0, L.wahW * 0.56]], 10);
  const axlePin = makeMesh('pb_wah_axle', axlePinGeo, matChrome);
  axlePin.rotation.z = Math.PI * 0.5;
  wahOffset.add(axlePin);
  axlePinGeo.dispose();

  const wahLed = makeMesh('pb_wah_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matLedMain, false);
  wahLed.position.set(L.wahX - L.wahW * 0.34, wahBaseH + 0.004 * S, L.wahZ - L.wahD * 0.44);
  deckGroup.add(wahLed);

  // 4. Stompbox Array (Front Row + Optional Rear Row / Riser)
  const rKnob = 0.011 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.05, 0.014 * S], [rKnob * 0.88, 0.017 * S], [0, 0.017 * S]
  ], 10);
  const knobCapGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.72, 0], [rKnob * 0.72, 0.003 * S], [0, 0.003 * S]
  ], 8);
  const rSwitch = 0.0085 * S;
  const switchGeo = makeLatheProfile([
    [0, 0], [rSwitch * 1.45, 0], [rSwitch * 1.45, 0.006 * S], [rSwitch * 0.95, 0.007 * S],
    [rSwitch * 0.95, 0.016 * S], [rSwitch * 0.80, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.005 * S], [0, 0.005 * S]
  ], 8);
  const ledLensGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  const stompSpecs = [
    { name: 'DRIVE', knobs: 3, ledMat: matLedAlt },
    { name: 'DELAY', knobs: 4, ledMat: matLedMain },
    { name: 'CHORUS', knobs: 3, ledMat: matLedMain },
    { name: 'FUZZ', knobs: 2, ledMat: matLedAlt },
    { name: 'VERB', knobs: 4, ledMat: matLedMain },
    { name: 'COMP', knobs: 3, ledMat: matLedPower }
  ];

  const frontRowCount = L.hasUpperRiser ? Math.min(L.pedalCount, 3) : Math.ceil(L.pedalCount * 0.6);
  const rearRowCount = L.pedalCount - frontRowCount;
  const stompH = 0.044 * S;
  const stompD = 0.128 * S;
  const frontRowZ = 0.095 * S;
  const rearRowZ = -0.095 * S;

  // Optional Upper Aluminum Riser + Stage Chromatic Tuner
  const riserH = L.hasUpperRiser ? 0.032 * S : 0.0;
  if (L.hasUpperRiser) {
    const riserW = L.pedalZoneW;
    const riserD = 0.165 * S;
    const riserX = (L.pedalZoneLeft + L.pedalZoneRight) * 0.5;
    const riserTop = markNamedPart(makeMesh('pb_upper_riser', bakeConvexEdgeHighlight(makeRoundedBox(riserW, 0.012 * S, riserD, 0.004 * S, 1, 2.5)), matRail));
    riserTop.position.set(riserX, riserH - 0.006 * S, rearRowZ);
    deckGroup.add(riserTop);

    for (const sgn of [-1, 1]) {
      const leg = makeMesh(`pb_riser_leg_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, riserH, riserD * 0.86, 0.004 * S, 1, 2.5), matFrame);
      leg.position.set(riserX + sgn * (riserW * 0.5 - 0.018 * S), riserH * 0.5 - 0.002 * S, rearRowZ);
      deckGroup.add(leg);
    }

    // Wide Stage Chromatic Tuner on the upper-left corner of the riser
    const tunerW = Math.min(0.115 * S, riserW * 0.28);
    const tunerD = 0.124 * S;
    const tunerH = 0.042 * S;
    const tunerX = L.pedalZoneLeft - tunerW * 0.5 - 0.008 * S;
    const tunerBody = markNamedPart(makeMesh('pb_stage_tuner', bakeConvexEdgeHighlight(makeRoundedBox(tunerW, tunerH, tunerD, 0.008 * S, 2, 2.4)), matFrame));
    tunerBody.position.set(tunerX, riserH + tunerH * 0.5 - 0.002 * S, rearRowZ);
    deckGroup.add(tunerBody);

    const tunerSw = makeMesh('pb_tuner_footswitch', switchGeo, matChrome);
    tunerSw.position.set(tunerX, riserH + tunerH - 0.002 * S, rearRowZ + tunerD * 0.30);
    deckGroup.add(tunerSw);

    const matTunerScreen = makeCanvasDecal('mat_pb_tuner_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1118';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B3548';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      for (let bi = 0; bi < 9; bi++) {
        ctx2d.fillStyle = bi === 4 ? '#43D97B' : (bi === 3 || bi === 5 ? '#FF9E2C' : '#3A455A');
        ctx2d.fillRect(16 + bi * 25, 22, 18, 22);
      }
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('E', w * 0.5, h * 0.64, w - 32);
      ctx2d.fillStyle = '#A0B0C8';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('440Hz', w * 0.5, h * 0.88, w - 32);
    }, {
      width: 256, height: 192, roughness: 0.14, metalness: 0.08, transparent: false,
      emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.32,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.32,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('pb_tuner_oled_display', tunerBody, matTunerScreen, [tunerW * 0.78, tunerD * 0.48], {
      face: '+y',
      offsetUV: [0, 0.018 * S],
      surfaceOffset: 0.0045 * S,
      parent: deckGroup
    });
  }

  const placedPedals = [];
  const placeRow = (count, startIdx, rowZ, baseY, xMin, xMax) => {
    if (count <= 0) return;
    const span = Math.max(0.12 * S, xMax - xMin);
    const slotW = span / count;
    const stompW = Math.min(0.096 * S, slotW - 0.024 * S);
    for (let i = 0; i < count; i++) {
      const idx = startIdx + i;
      const spec = stompSpecs[idx % stompSpecs.length];
      const matBody = pedalMats[idx % pedalMats.length];
      const px = xMax - (i + 0.5) * slotW;
      const py = baseY + stompH * 0.5 - 0.002 * S;
      const body = markNamedPart(makeMesh(`pb_stomp_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(stompW, stompH, stompD, 0.008 * S, 2, 2.4)), matBody));
      body.position.set(px, py, rowZ);
      deckGroup.add(body);

      const topY = baseY + stompH - 0.002 * S;
      const sw = makeMesh(`pb_stomp_${idx + 1}_switch`, switchGeo, matChrome);
      sw.position.set(px, topY, rowZ + stompD * 0.28);
      deckGroup.add(sw);

      const bezel = makeMesh(`pb_stomp_${idx + 1}_led_bezel`, ledBezelGeo, matChrome);
      bezel.position.set(px, topY, rowZ + stompD * 0.06);
      const led = makeMesh(`pb_stomp_${idx + 1}_led`, ledLensGeo, spec.ledMat, false);
      led.position.set(px, topY + 0.005 * S, rowZ + stompD * 0.06);
      deckGroup.add(bezel, led);

      const kCount = spec.knobs;
      for (let ki = 0; ki < kCount; ki++) {
        const col = kCount === 4 ? (ki % 2) : ki;
        const row = kCount === 4 ? Math.floor(ki / 2) : 0;
        const colsInRow = kCount === 4 ? 2 : kCount;
        const kxOff = colsInRow === 1 ? 0 : ((col / (colsInRow - 1)) - 0.5) * (stompW * 0.58);
        const kzOff = kCount === 4 ? (-stompD * 0.34 + row * 0.032 * S) : (-stompD * 0.28 + (kCount === 3 && ki === 1 ? 0.014 * S : 0));
        const knob = makeMesh(`pb_stomp_${idx + 1}_knob_${ki + 1}`, knobGeo, matKnobBody);
        knob.position.set(px + kxOff, topY, rowZ + kzOff);
        const cap = makeMesh(`pb_stomp_${idx + 1}_kcap_${ki + 1}`, knobCapGeo, matKnobCap);
        cap.position.set(px + kxOff, topY + 0.017 * S, rowZ + kzOff);
        deckGroup.add(knob, cap);
      }

      const matFaceDecal = makeCanvasDecal(`mat_pb_stomp_lbl_${idx + 1}`, (ctx2d, w, h) => {
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.82)';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2F5F8';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(spec.name, w * 0.5, h * 0.52, w - 18);
      }, { width: 128, height: 48, roughness: 0.38, metalness: 0.12 });
      mountSurfaceDecal(`pb_stomp_${idx + 1}_label`, body, matFaceDecal, [stompW * 0.72, 0.022 * S], {
        face: '+y',
        offsetUV: [0, -stompD * 0.40],
        surfaceOffset: 0.0045 * S,
        parent: deckGroup
      });

      placedPedals.push({ px, py, rowZ, stompW, baseY });
    }
  };

  placeRow(frontRowCount, 0, frontRowZ, 0, L.pedalZoneRight, L.pedalZoneLeft);
  const rearXMax = L.hasUpperRiser ? (L.pedalZoneLeft - Math.min(0.115 * S, L.pedalZoneW * 0.28) - 0.020 * S) : L.pedalZoneLeft;
  placeRow(rearRowCount, frontRowCount, rearRowZ, riserH, L.pedalZoneRight, rearXMax);

  knobGeo.dispose(); knobCapGeo.dispose(); switchGeo.dispose(); ledBezelGeo.dispose(); ledLensGeo.dispose();

  // 5. Braided Patch Cables Connecting Adjacent Stompboxes & Wah
  const plugGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (let ci = 0; ci < placedPedals.length - 1; ci++) {
    const a = placedPedals[ci];
    const b = placedPedals[ci + 1];
    if (Math.abs(a.rowZ - b.rowZ) < 0.04 * S) {
      const ax = a.px - a.stompW * 0.5;
      const bx = b.px + b.stompW * 0.5;
      const midX = (ax + bx) * 0.5;
      const yMid = Math.max(a.baseY, b.baseY) + 0.022 * S;
      const plugA = makeMesh(`pb_patch_plug_${ci + 1}_a`, plugGeo, matChrome);
      plugA.position.set(ax - 0.004 * S, yMid, a.rowZ - 0.018 * S);
      const plugB = makeMesh(`pb_patch_plug_${ci + 1}_b`, plugGeo, matChrome);
      plugB.position.set(bx + 0.004 * S, yMid, b.rowZ - 0.018 * S);
      deckGroup.add(plugA, plugB);

      const pts = [
        [ax - 0.004 * S, yMid, a.rowZ - 0.024 * S],
        [midX + 0.006 * S, yMid + 0.006 * S, a.rowZ - 0.056 * S],
        [midX - 0.006 * S, yMid + 0.006 * S, b.rowZ - 0.056 * S],
        [bx + 0.004 * S, yMid, b.rowZ - 0.024 * S]
      ];
      const cable = makeMesh(`pb_patch_cable_${ci + 1}`, makeTaperedTube(pts, 0.0042 * S, 12, 6), matCable);
      deckGroup.add(cable);
    }
  }
  // Lead patch cable from right-most front pedal into the Wah input
  if (placedPedals.length > 0) {
    const lastFront = placedPedals[frontRowCount - 1] || placedPedals[0];
    const ax = lastFront.px - lastFront.stompW * 0.5;
    const bx = L.wahX + L.wahW * 0.5;
    const pts = [
      [ax - 0.003 * S, 0.022 * S, lastFront.rowZ - 0.020 * S],
      [(ax + bx) * 0.5, 0.026 * S, (lastFront.rowZ + L.wahZ) * 0.5 - 0.036 * S],
      [bx + 0.003 * S, 0.018 * S, L.wahZ - 0.022 * S]
    ];
    const wahCable = makeMesh('pb_wah_patch_cable', makeTaperedTube(pts, 0.0045 * S, 12, 6), matCable);
    deckGroup.add(wahCable);
  }
  plugGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('tabletop_center', deckGroup, [(L.pedalZoneLeft + L.pedalZoneRight) * 0.5, riserH + stompH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', wahOffset, [0, treadleThick + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + 0.035 * S, -L.boardD * 0.20], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_pedalboard_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(wahOffset, { name: 'col_wah_treadle', type: 'box', parentNode: wahOffset, layer: 'mechanism' });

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