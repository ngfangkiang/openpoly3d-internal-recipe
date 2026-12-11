// Asset: desktop_hole_puncher | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mechanical 2-hole / 3-hole desktop puncher with articulated lever hinge, confetti tray slide, and optional paper guide.
// Rig: hinge_mechanism (lever_pivot + confetti_tray_pivot) | Alignment: bottom-only (+Z paper-feed front).

export const meta = {
  id: 'desktop_hole_puncher',
  name: 'Desktop Hole Puncher',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_lever', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['office', 'stationery', 'desk', 'mechanical', 'retro_tech', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Paper-feed throat slot between the lower die bed and upper punch bridge',
    top_stack: 'Top palm pad of the hinged lever handle for small stickers or desk charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_cobalt',
      options: ['studio_cobalt', 'retro_cream', 'industrial_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    punchSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    holeCount: {
      type: 'select',
      group: 'structure',
      default: 'two_hole',
      options: ['two_hole', 'three_hole']
    },
    hasPaperGuide: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Studio Cobalt 2-Hole',
      values: { colorway: 'studio_cobalt', accentColor: '', punchSpan: 0.30, holeCount: 'two_hole', hasPaperGuide: true, pressAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cream 2-Hole',
      values: { colorway: 'retro_cream', accentColor: '', punchSpan: 0.24, holeCount: 'two_hole', hasPaperGuide: false, pressAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy-Duty Crimson 3-Hole',
      values: { colorway: 'industrial_crimson', accentColor: '', punchSpan: 0.38, holeCount: 'three_hole', hasPaperGuide: true, pressAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Laser-Guided Night Press',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', punchSpan: 0.32, holeCount: 'two_hole', hasPaperGuide: true, pressAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Vintage Cream 3-Hole',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', punchSpan: 0.34, holeCount: 'three_hole', hasPaperGuide: false, pressAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'heavy_duty_stapler',
    'desktop_tape_dispenser',
    'mechanical_pencil_sharpener',
    'desk_organizer_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_cobalt', 'retro_cream', 'industrial_crimson'], 'studio_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const punchSpan = clamp(options.punchSpan, 0.24, 0.38, 0.30);
  const holeCount = pick(options.holeCount, ['two_hole', 'three_hole'], 'two_hole');
  const hasPaperGuide = options.hasPaperGuide !== undefined ? Boolean(options.hasPaperGuide) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, punchSpan, holeCount, hasPaperGuide, pressAmount, nightMode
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
    studio_cobalt:      { body: '#2F6FD6', grip: '#3A414A', trim: '#D4A24C', steel: '#B8C4D0', deck: '#525964', led: '#00E5FF', decalBg: '#1E2A3A' },
    retro_cream:        { body: '#EAE0CC', grip: '#5A3A22', trim: '#D4A24C', steel: '#C2CCD6', deck: '#4A4640', led: '#FF9E2C', decalBg: '#3D3124' },
    industrial_crimson: { body: '#C93B4B', grip: '#2E333B', trim: '#C8D0D8', steel: '#B8C4D0', deck: '#3A414A', led: '#FF3B6B', decalBg: '#2B1F24' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const bodyW = punchSpan * S;
  const bodyD = 0.185 * S;
  const footH = 0.009 * S;
  const trayH = 0.022 * S;
  const trayW = bodyW * 0.94;
  const trayD = bodyD * 0.92;
  const trayBotY = footH - 0.002 * S;
  const trayTopY = trayBotY + trayH;
  const baseH = 0.024 * S;
  const baseCenterY = trayTopY - 0.004 * S + baseH * 0.5;
  const deckTopY = trayTopY - 0.004 * S + baseH;
  const throatGap = 0.014 * S;
  const bridgeBotY = deckTopY + throatGap;
  const bridgeH = 0.026 * S;
  const bridgeTopY = bridgeBotY + bridgeH;
  const bridgeD = 0.072 * S;
  const punchZ = bodyD * 0.17;
  const spineD = 0.044 * S;
  const spineZ = -bodyD * 0.34;
  const cheekX = bodyW * 0.42;
  const cheekW = 0.018 * S;
  const hingeY = bridgeTopY + 0.014 * S;
  const hingeZ = -bodyD * 0.27;
  const rAxle = 0.0075 * S;
  const rPin = 0.0085 * S;
  const rRivet = 0.0115 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, bodyW, bodyD, footH, trayH, trayW, trayD, trayBotY, trayTopY,
    baseH, baseCenterY, deckTopY, throatGap, bridgeBotY, bridgeH, bridgeTopY,
    bridgeD, punchZ, spineD, spineZ, cheekX, cheekW, hingeY, hingeZ,
    rAxle, rPin, rRivet, smoothVal
  });

  const matBody = makeMat('mat_punch_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.16,
    clearcoat: 0.24, clearcoatRoughness: 0.28, weathering: 'subtle'
  });
  const matGrip = makeMat('mat_punch_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matDeck = makeMat('mat_punch_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.65,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matSteel = makeMat('mat_punch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_punch_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matConfetti = makeMat('mat_punch_confetti', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.82, metalness: 0.0
  });
  const matLed = makeMat('mat_punch_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_punch_body) matByName.mat_punch_body.color.set(p.body);
    if (matByName.mat_punch_grip) matByName.mat_punch_grip.color.set(p.grip);
    if (matByName.mat_punch_deck) matByName.mat_punch_deck.color.set(p.deck);
    if (matByName.mat_punch_steel) matByName.mat_punch_steel.color.set(p.steel);
    if (matByName.mat_punch_trim) matByName.mat_punch_trim.color.set(p.trim);
    if (matByName.mat_punch_led) {
      matByName.mat_punch_led.color.set(lHex);
      setDayEmissive(matByName.mat_punch_led, lHex, 0.16);
      setNightEmissive(matByName.mat_punch_led, lHex, 1.45);
    }
  });

  const trayPivot = markNamedPart(mountPivotAtLocal('confetti_tray_pivot', animGroup, [0, L.trayBotY + L.trayH * 0.5, 0], {
    role: 'tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.048 * S] },
    defaultOpenRatio: 0
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'confetti_tray_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.65, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('confetti_tray_box', trayGeo, matGrip));
  trayOffset.add(trayMesh);
  trayGeo.dispose();

  const trayTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.014 * S, 0.004 * S, 2, L.smoothVal));
  const trayTab = makeMesh('confetti_tray_tab', trayTabGeo, matGrip);
  trayTab.position.set(0, -0.002 * S, L.trayD * 0.5 + 0.004 * S);
  trayOffset.add(trayTab);
  trayTabGeo.dispose();

  const footGeo = makeRoundedBox(0.032 * S, L.footH, 0.032 * S, 0.004 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.trayW * 0.5 - 0.024 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rConfetti = 0.0055 * S;
  const confettiGeo = new THREE.CylinderGeometry(rConfetti, rConfetti, 0.002 * S, 8);
  for (const [ci, cx, cz] of [[1, -0.05, 0.02], [2, -0.02, -0.01], [3, 0.01, 0.03], [4, 0.04, 0.0], [5, 0.06, 0.025], [6, -0.04, -0.02]]) {
    const chip = makeMesh(`confetti_chip_${ci}`, confettiGeo, matConfetti, false);
    chip.position.set(cx * S, -L.trayH * 0.14, cz * S);
    chip.rotation.y = ci * 0.6;
    trayOffset.add(chip);
  }
  confettiGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.baseH, L.bodyD, 0.008 * S, 2, L.smoothVal, 0.97));
  const baseMesh = markNamedPart(makeMesh('puncher_base_deck', baseGeo, matDeck));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const centerNotchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0], [0.014 * S, 0], [0, 0.012 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const centerNotch = makeMesh('center_align_notch', centerNotchGeo, matTrim);
  centerNotch.position.set(0, L.deckTopY + 0.002 * S, L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(centerNotch);
  centerNotchGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.042 * S, 0.005 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('align_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.baseCenterY + 0.003 * S, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const matDeckScaleDecal = makeCanvasDecal('mat_deck_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 26, 34, 0.85)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EE';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(16, h * 0.25);
    ctx2d.lineTo(w - 16, h * 0.25);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= 8; i++) {
      const tx = 24 + ((w - 48) * i) / 8;
      const tickH = i === 4 ? 22 : (i % 2 === 0 ? 14 : 8);
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.25);
      ctx2d.lineTo(tx, h * 0.25 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillText('A4   |   CENTER   |   A5', w * 0.5, h * 0.82, w - 32);
  }, { width: 512, height: 96, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('deck_ruler_decal', baseMesh, matDeckScaleDecal, [L.bodyW * 0.68, 0.032 * S], {
    face: '+y',
    offsetUV: [0, -L.bodyD * 0.30],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const spineH = L.bridgeTopY - L.deckTopY + 0.010 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, spineH, L.spineD, 0.008 * S, 2, L.smoothVal));
  const spineMesh = markNamedPart(makeMesh('rear_spine_block', spineGeo, matBody));
  spineMesh.position.set(0, L.deckTopY - 0.004 * S + spineH * 0.5, L.spineZ);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.bridgeH, L.bridgeD, 0.007 * S, 2, L.smoothVal));
  const bridgeMesh = markNamedPart(makeMesh('punch_head_bridge', bridgeGeo, matBody));
  bridgeMesh.position.set(0, L.bridgeBotY + L.bridgeH * 0.5, L.punchZ - 0.012 * S);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const cheekProfile = [
    [-0.032 * S, 0],
    [0.056 * S, 0],
    [0.044 * S, 0.050 * S],
    [0.014 * S, 0.072 * S],
    [-0.022 * S, 0.070 * S],
    [-0.034 * S, 0.038 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekW, 0.004 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`hinge_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody));
    cheek.position.set(sx * L.cheekX, L.deckTopY - 0.004 * S, L.hingeZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleLen = L.cheekX * 2 + L.cheekW + 0.018 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5],
    [L.rAxle, -axleLen * 0.5],
    [L.rAxle, axleLen * 0.5],
    [0, axleLen * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('hinge_axle_rod', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const rivetCapGeo = makeLatheProfile([
    [0, 0],
    [L.rRivet, 0],
    [L.rRivet, 0.005 * S],
    [L.rRivet * 0.72, 0.009 * S],
    [0, 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetCapGeo, matTrim);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (axleLen * 0.5 - 0.002 * S), L.hingeY, L.hingeZ);
    animGroup.add(cap);
  }
  rivetCapGeo.dispose();

  const holeXs = holeCount === 'three_hole'
    ? [-L.bodyW * 0.29, 0, L.bodyW * 0.29]
    : [-L.bodyW * 0.26, L.bodyW * 0.26];

  const pinDrop = pressAmount * 0.015 * S;
  const dieCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPin * 1.48, 0],
    [L.rPin * 1.48, 0.005 * S],
    [L.rPin * 1.15, 0.007 * S],
    [0, 0.007 * S]
  ], 14);
  const bushGeo = makeLatheProfile([
    [0, 0],
    [L.rPin * 1.55, 0],
    [L.rPin * 1.55, 0.008 * S],
    [L.rPin * 1.25, 0.011 * S],
    [0, 0.011 * S]
  ], 14);
  const pinLen = 0.044 * S;
  const pinGeo = makeLatheProfile([
    [0, 0],
    [L.rPin, 0],
    [L.rPin, pinLen * 0.78],
    [L.rPin * 1.65, pinLen * 0.84],
    [L.rPin * 1.65, pinLen * 0.96],
    [L.rPin * 1.2, pinLen],
    [0, pinLen]
  ], 14);

  const springTopY = L.bridgeTopY + 0.022 * S - pinDrop;
  const springBotY = L.bridgeTopY + 0.004 * S;
  const rSpring = L.rPin * 1.38;
  const springGeo = wrapRibbonOnSurface(rSpring, springBotY, springTopY, {
    turns: 4.5, samples: 44, thickness: 0.0024 * S, width: 0.0024 * S, profile: 'round'
  });

  for (const [hi, hx] of holeXs.entries()) {
    const idx = hi + 1;
    const dieCollar = makeMesh(`punch_die_collar_${idx}`, dieCollarGeo, matSteel);
    dieCollar.position.set(hx, L.deckTopY - 0.002 * S, L.punchZ);
    animGroup.add(dieCollar);

    const bushing = makeMesh(`punch_guide_bushing_${idx}`, bushGeo, matTrim);
    bushing.position.set(hx, L.bridgeTopY - 0.003 * S, L.punchZ);
    animGroup.add(bushing);

    const pinMesh = markNamedPart(makeMesh(`punch_steel_pin_${idx}`, pinGeo, matSteel));
    pinMesh.position.set(hx, L.bridgeBotY + 0.004 * S - pinDrop, L.punchZ);
    animGroup.add(pinMesh);

    const springMesh = makeMesh(`punch_return_spring_${idx}`, springGeo, matSteel, false);
    springMesh.position.set(hx, 0, L.punchZ);
    animGroup.add(springMesh);
  }
  dieCollarGeo.dispose();
  bushGeo.dispose();
  pinGeo.dispose();
  springGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [pressAmount * 0.32, 0, 0] });

  const armProfile = [
    [-0.016 * S, -0.012 * S],
    [0.016 * S, -0.012 * S],
    [0.088 * S, 0.018 * S],
    [0.128 * S, 0.036 * S],
    [0.122 * S, 0.056 * S],
    [0.068 * S, 0.044 * S],
    [-0.012 * S, 0.016 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.016 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const arm = markNamedPart(makeMesh(`lever_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBody));
    arm.position.set(sx * (L.cheekX - L.cheekW - 0.004 * S), 0, 0);
    leverOffset.add(arm);
  }
  armGeo.dispose();

  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 2, L.smoothVal));
  const strikerMesh = makeMesh('lever_cam_striker', strikerGeo, matSteel);
  strikerMesh.position.set(0, 0.014 * S, L.punchZ - L.hingeZ);
  leverOffset.add(strikerMesh);
  strikerGeo.dispose();

  const handleW = L.bodyW * 0.90;
  const handleH = 0.026 * S;
  const handleD = 0.064 * S;
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, handleH, handleD, 0.010 * S, 3, L.smoothVal, 0.94));
  const handleMesh = markNamedPart(makeMesh('lever_palm_handle', handleGeo, matBody));
  handleMesh.position.set(0, 0.046 * S, 0.106 * S);
  handleMesh.rotation.x = -0.14;
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  const padGeo = makeRoundedBox(handleW * 0.78, 0.008 * S, handleD * 0.68, 0.003 * S, 2, 2.2);
  const padMesh = markNamedPart(makeMesh('lever_rubber_pad', padGeo, matGrip));
  padMesh.position.set(0, 0.046 * S + handleH * 0.5 + 0.002 * S, 0.106 * S);
  padMesh.rotation.x = -0.14;
  leverOffset.add(padMesh);
  padGeo.dispose();

  const ribGeo = makeRoundedBox(handleW * 0.64, 0.003 * S, 0.0035 * S, 0.0012 * S, 1, 2.0);
  for (let ri = -2; ri <= 2; ri++) {
    const rib = makeMesh(`lever_grip_rib_${ri + 3}`, ribGeo, matTrim, false);
    rib.position.set(0, 0.046 * S + handleH * 0.5 + 0.006 * S, 0.106 * S + ri * 0.0075 * S);
    rib.rotation.x = -0.14;
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_handle_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('P-200 PRO', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('handle_front_badge', handleMesh, matBrandDecal, [handleW * 0.36, 0.015 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: leverOffset
  });

  const lockBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, L.smoothVal));
  const lockBracket = markNamedPart(makeMesh('rear_lock_bracket', lockBracketGeo, matDeck));
  lockBracket.position.set(-L.bodyW * 0.26, L.deckTopY + spineH * 0.52, L.spineZ - L.spineD * 0.5 - 0.005 * S);
  animGroup.add(lockBracket);
  lockBracketGeo.dispose();

  const lockSliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.003 * S, 2, 2.3));
  const lockSlider = makeMesh('rear_lock_slider', lockSliderGeo, matTrim);
  lockSlider.position.set(-L.bodyW * 0.26 + 0.005 * S, L.deckTopY + spineH * 0.52, L.spineZ - L.spineD * 0.5 - 0.014 * S);
  animGroup.add(lockSlider);
  lockSliderGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const statusLed = makeMesh('rear_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(L.bodyW * 0.28, L.deckTopY + spineH * 0.62, L.spineZ - L.spineD * 0.5 - 0.003 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY OFFICE', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAP: 25 SHEETS · 80MM', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('rear_spec_plate', spineMesh, matSpecDecal, [L.bodyW * 0.42, 0.024 * S], {
    face: '-z',
    offsetUV: [0.02 * S, 0],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  if (hasPaperGuide) {
    const guideLen = 0.115 * S;
    const guideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(guideLen, 0.006 * S, 0.024 * S, 0.002 * S, 1, 2.4));
    const guideBar = markNamedPart(makeMesh('paper_guide_bar', guideBarGeo, matSteel));
    guideBar.position.set(L.bodyW * 0.5 + guideLen * 0.5 - 0.022 * S, L.deckTopY - 0.006 * S, L.punchZ);
    animGroup.add(guideBar);
    guideBarGeo.dispose();

    const stopTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.012 * S, 0], [0.012 * S, 0.028 * S], [0.003 * S, 0.032 * S], [0, 0.022 * S]],
      0.032 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const stopTab = markNamedPart(makeMesh('paper_guide_stop', stopTabGeo, matBody));
    stopTab.position.set(L.bodyW * 0.5 + guideLen - 0.032 * S, L.deckTopY - 0.008 * S, L.punchZ);
    animGroup.add(stopTab);
    stopTabGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.007 * S, 0],
      [0.007 * S, 0.007 * S],
      [0.009 * S, 0.009 * S],
      [0.009 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 12);
    const knobMesh = makeMesh('paper_guide_screw', knobGeo, matTrim);
    knobMesh.position.set(L.bodyW * 0.5 - 0.016 * S, L.deckTopY - 0.003 * S, L.punchZ);
    animGroup.add(knobMesh);
    knobGeo.dispose();

    const matGuideDecal = makeCanvasDecal('mat_paper_guide_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E242D';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('A4   B5   A5', w * 0.5, h * 0.66, w - 20);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('paper_guide_scale', guideBar, matGuideDecal, [guideLen * 0.72, 0.018 * S], {
      face: '+y',
      offsetUV: [0.004 * S, 0],
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.deckTopY + L.throatGap * 0.45, L.punchZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', leverOffset, [0, 0.046 * S + handleH * 0.5 + 0.010 * S, 0.106 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, spineMesh, bridgeMesh], {
    name: 'col_puncher_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([handleMesh, padMesh], {
    name: 'col_puncher_lever',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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