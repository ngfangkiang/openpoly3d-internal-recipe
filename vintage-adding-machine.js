// Asset: vintage_adding_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century mechanical adding machine with sloped cast-enamel chassis, 16-key tactile keypad,
// backlit register window, articulated right-side pull-crank lever, and optional paper tape roll.

export const meta = {
  id: 'vintage_adding_machine',
  name: 'Vintage Adding Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'pull_crank_lever', 'desk_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'adding_machine', 'calculator', 'vintage', 'desk', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper cowl for resting a notepad, inkwell, or small desk prop',
    interior_socket: 'Print carriage output slot for status VFX or receipt pickup',
    slot_1: 'Left desk-side anchor for a fountain pen or ledger clip'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'espresso_brass', 'ivory_office']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasPaperRoll: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankPull: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Enamel Classic',
      values: { colorway: 'mint_enamel', accentColor: '', bodyWidth: 0.34, hasPaperRoll: true, crankPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Ledger',
      values: { colorway: 'ivory_office', accentColor: '', bodyWidth: 0.28, hasPaperRoll: false, crankPull: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Bank Accountant',
      values: { colorway: 'espresso_brass', accentColor: '', bodyWidth: 0.44, hasPaperRoll: true, crankPull: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Late-Night Audit',
      values: { colorway: 'mint_enamel', accentColor: '#FF9E2C', bodyWidth: 0.36, hasPaperRoll: true, crankPull: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Brass Tapeless Tally',
      values: { colorway: 'espresso_brass', accentColor: '#00E5FF', bodyWidth: 0.40, hasPaperRoll: false, crankPull: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_rotary_telephone',
    'bankers_green_desk_lamp',
    'mechanical_typewriter',
    'wooden_in_out_desk_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'espresso_brass', 'ivory_office'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.44, 0.34);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const crankPull = clamp(options.crankPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPaperRoll, crankPull, nightMode, scale: scaleVal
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
    mint_enamel:    { body: '#6EA89E', plinth: '#2F373C', keybed: '#343D44', key: '#FFF6E5', keyClear: '#C93B4B', keyTotal: '#2E6F40', chrome: '#C4CED8', brass: '#D4A24C', grip: '#C93B4B', glow: '#FF9E2C' },
    espresso_brass: { body: '#5C4033', plinth: '#2B2420', keybed: '#332A26', key: '#F5E8D0', keyClear: '#B8333D', keyTotal: '#D4A24C', chrome: '#D4A24C', brass: '#E2B45A', grip: '#2B2420', glow: '#FF9E2C' },
    ivory_office:   { body: '#DDD5C5', plinth: '#3E454D', keybed: '#434A54', key: '#2F3640', keyClear: '#C93B4B', keyTotal: '#2F6FD6', chrome: '#B8C4D0', brass: '#C69749', grip: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.42 * S;
  const footH = 0.018 * S;
  const plinthH = 0.022 * S;
  const shellBaseY = footH + plinthH * 0.75;
  const frontH = 0.068 * S;
  const midH = 0.145 * S;
  const rearH = 0.215 * S;
  const midZ = 0.02 * S;
  const upperFrontZ = -0.025 * S;
  const deckFrontZ = bodyD * 0.5 - 0.018 * S;
  const deckRearZ = midZ;
  const deckDz = deckFrontZ - deckRearZ;
  const deckDy = midH - frontH;
  const deckSlopeRad = Math.atan2(deckDy, deckDz);
  const deckLen = Math.hypot(deckDz, deckDy);
  const deckMidY = shellBaseY + (frontH + midH) * 0.5;
  const deckMidZ = (deckFrontZ + deckRearZ) * 0.5;
  const cowlTopY = shellBaseY + rearH;
  const cowlTopZ = -0.105 * S;
  const printSlotZ = -0.115 * S;
  const leverPivotY = shellBaseY + rearH * 0.54;
  const leverPivotZ = -0.055 * S;
  const rRoll = 0.044 * S;
  const rPlaten = 0.019 * S;
  const rHandle = 0.017 * S;
  const rFoot = 0.022 * S;
  const rKnob = 0.024 * S;
  const rPilot = 0.011 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, shellBaseY,
    frontH, midH, rearH, midZ, upperFrontZ,
    deckFrontZ, deckRearZ, deckDz, deckDy, deckSlopeRad, deckLen, deckMidY, deckMidZ,
    cowlTopY, cowlTopZ, printSlotZ, leverPivotY, leverPivotZ,
    rRoll, rPlaten, rHandle, rFoot, rKnob, rPilot, smoothness
  });

  const matBody = makeMat('mat_machine_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_machine_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.66, metalness: 0.14, microKind: 'panel_lines'
  });
  const matKeybed = makeMat('mat_machine_keybed', 'secondary_trim', {
    color: pal.keybed, roughness: 0.72, metalness: 0.06, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_machine_rubber', 'secondary_trim', {
    color: '#23272C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matKey = makeMat('mat_key_digit', 'cloth_accent', {
    color: pal.key, roughness: 0.36, metalness: 0.04
  });
  const matKeyClear = makeMat('mat_key_clear', 'cloth_accent', {
    color: pal.keyClear, roughness: 0.34, metalness: 0.05
  });
  const matKeyTotal = makeMat('mat_key_total', 'cloth_accent', {
    color: pal.keyTotal, roughness: 0.34, metalness: 0.05
  });
  const matGrip = makeMat('mat_crank_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.38, metalness: 0.04
  });
  const matChrome = makeMat('mat_chrome_trim', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_detail', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_paper_tape', 'cloth_accent', {
    color: '#F7F2E4', roughness: 0.84, metalness: 0.0
  });
  const matCardboard = makeMat('mat_spool_core', 'wood_natural', {
    color: '#7A5B3E', roughness: 0.82, metalness: 0.02
  });
  const matGlass = makeMat('mat_register_glass', 'glass_clear', {
    color: '#CFEAF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matPilot = makeMat('mat_pilot_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRegisterDecal = makeCanvasDecal('mat_register_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E24';
    ctx2d.fillRect(0, 0, w, h);
    const digits = ['0', '0', '4', '2', '8', '5', '0'];
    const padX = 18;
    const cellW = (w - padX * 2) / digits.length;
    for (let i = 0; i < digits.length; i++) {
      const x = padX + i * cellW;
      ctx2d.fillStyle = i >= 5 ? '#352222' : '#222830';
      ctx2d.fillRect(x + 4, 14, cellW - 8, h - 28);
      ctx2d.strokeStyle = '#5B6773';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(x + 4, 14, cellW - 8, h - 28);
      ctx2d.fillStyle = i >= 5 ? '#FF9E6B' : '#FFF6E5';
      ctx2d.font = 'bold 62px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(digits[i], x + cellW * 0.5, h * 0.53, cellW - 14);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(padX + 5 * cellW, h - 24, 5, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5E8D0';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUM-MASTER', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35, transparent: false });

  const matSerialDecal = makeCanvasDecal('mat_serial_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 500-A', w * 0.5, h * 0.34, w - 34);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('NO. 1958-0428', w * 0.5, h * 0.68, w - 34);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.42, transparent: false });

  const matReceiptDecal = makeCanvasDecal('mat_receipt_lines', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F2E4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E3440';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    const rows = ['124.50 +', ' 89.00 +', '215.00 +', '--------', '428.50 *'];
    for (let i = 0; i < rows.length; i++) {
      ctx2d.fillStyle = i === 4 ? '#B8333D' : '#2E3440';
      ctx2d.fillText(rows[i], w - 20, 44 + i * 50, w - 36);
    }
  }, { width: 256, height: 288, roughness: 0.84, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_machine_body) matByName.mat_machine_body.color.set(p.body);
    if (matByName.mat_machine_plinth) matByName.mat_machine_plinth.color.set(p.plinth);
    if (matByName.mat_machine_keybed) matByName.mat_machine_keybed.color.set(p.keybed);
    if (matByName.mat_key_digit) matByName.mat_key_digit.color.set(p.key);
    if (matByName.mat_key_clear) matByName.mat_key_clear.color.set(p.keyClear);
    if (matByName.mat_key_total) matByName.mat_key_total.color.set(p.keyTotal);
    if (matByName.mat_crank_grip) matByName.mat_crank_grip.color.set(p.grip);
    if (matByName.mat_chrome_trim) matByName.mat_chrome_trim.color.set(p.chrome);
    if (matByName.mat_brass_detail) matByName.mat_brass_detail.color.set(p.brass);
    if (matByName.mat_pilot_lamp) {
      matByName.mat_pilot_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_pilot_lamp, gHex, 0.18);
      setNightEmissive(matByName.mat_pilot_lamp, gHex, 1.45);
    }
    if (matByName.mat_register_decal) {
      setDayEmissive(matByName.mat_register_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_register_decal, gHex, 0.65);
    }
  });

  // 1. Rubber Feet & Lower Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.92, L.footH * 0.65],
    [L.rFoot * 0.72, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.012 * S, L.plinthH, L.bodyD - 0.012 * S, 0.009 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Primary Sculpted Cast-Enamel Chassis (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u = +Z)
  const chassisPts = [
    [-L.bodyD * 0.5, 0],
    [L.bodyD * 0.5, 0],
    [L.bodyD * 0.5, L.frontH],
    [L.deckFrontZ, L.frontH + 0.004 * S],
    [L.deckRearZ, L.midH],
    [L.upperFrontZ, L.rearH - 0.012 * S],
    [L.upperFrontZ - 0.018 * S, L.rearH],
    [-L.bodyD * 0.5 + 0.022 * S, L.rearH],
    [-L.bodyD * 0.5, L.rearH - 0.028 * S]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.bodyW - 0.024 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('enamel_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.shellBaseY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Decorative side chrome speed-stripes & corner screws
  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, L.bodyD * 0.72, 0.004 * S, 1, 2.4));
  const screwGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const stripe = makeMesh(`side_chrome_stripe_${tag}`, stripeGeo, matChrome);
    stripe.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.shellBaseY + L.frontH * 0.72, -0.012 * S);
    animGroup.add(stripe);

    for (const [si, sz] of [[-L.bodyD * 0.36], [L.bodyD * 0.36]].map((arr, idx) => [idx + 1, arr[0]])) {
      const screw = makeMesh(`side_screw_${tag}_${si}`, screwGeo, matBrass);
      screw.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.shellBaseY + 0.022 * S, sz);
      animGroup.add(screw);
    }
  }
  stripeGeo.dispose();
  screwGeo.dispose();

  // Front chrome lip & brand nameplate
  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const frontTrim = makeMesh('front_brand_bezel', frontTrimGeo, matChrome);
  frontTrim.position.set(0, L.shellBaseY + L.frontH * 0.48, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(frontTrim);
  frontTrimGeo.dispose();

  mountSurfaceDecal('front_brand_plate', frontTrim, matBrandDecal, [L.bodyW * 0.44, 0.019 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 3. Recessed Sloped Keyboard Bed & 16 Sculpted Keycaps
  const keybedW = L.bodyW - 0.064 * S;
  const keybedGroup = markNamedPart(mountPivotAtLocal('keybed_anchor', animGroup, [0, L.deckMidY + 0.006 * S, L.deckMidZ], null));
  const keybedOffset = makeOffsetGroup(keybedGroup, 'keybed_slope_offset', { rot: [L.deckSlopeRad, 0, 0] });

  const keybedPlateGeo = makeRecessedPanel(keybedW, 0.018 * S, L.deckLen * 0.88, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const keybedPlate = makeMesh('keyboard_bed', keybedPlateGeo, matKeybed);
  keybedPlate.position.set(0, 0, 0);
  keybedOffset.add(keybedPlate);
  keybedPlateGeo.dispose();

  const keyW = Math.min(0.036 * S, (keybedW - 0.056 * S) / 4.4);
  const keyD = Math.min(0.030 * S, (L.deckLen * 0.78) / 4.8);
  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, 0.015 * S, keyD, 0.0045 * S, 1, 2.2, 0.86));
  const keyStemGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0048 * S, 0.016 * S, 8);
  const colStepX = (keybedW - 0.044 * S) / 4;
  const rowStepZ = (L.deckLen * 0.74) / 4;

  // 3x3 numeric keypad (1-9) + bottom row (0 wide bar) + right-column function keys (C, -, +)
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const kx = -colStepX * 1.45 + col * colStepX;
      const kz = -rowStepZ * 1.42 + row * rowStepZ;
      const stem = makeMesh(`key_stem_${row}_${col}`, keyStemGeo, matChrome, false);
      stem.position.set(kx, 0.008 * S, kz);
      keybedOffset.add(stem);

      const cap = makeMesh(`key_digit_${row}_${col}`, keyCapGeo, matKey);
      cap.position.set(kx, 0.019 * S, kz);
      keybedOffset.add(cap);
    }
  }

  // Wide zero bar
  const zeroBarW = colStepX * 2.45;
  const zeroBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(zeroBarW, 0.015 * S, keyD, 0.0045 * S, 1, 2.2, 0.88));
  const zeroBar = markNamedPart(makeMesh('key_zero_bar', zeroBarGeo, matKey));
  zeroBar.position.set(-colStepX * 0.45, 0.019 * S, rowStepZ * 1.55);
  keybedOffset.add(zeroBar);
  zeroBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const zStem = makeMesh(`key_zero_stem_${sx > 0 ? 'r' : 'l'}`, keyStemGeo, matChrome, false);
    zStem.position.set(-colStepX * 0.45 + sx * zeroBarW * 0.32, 0.008 * S, rowStepZ * 1.55);
    keybedOffset.add(zStem);
  }

  // Right function column: Clear (red), Subtract (brass/cream), Total/Add (tall green/gold)
  const fnX = colStepX * 1.55;
  const clearStem = makeMesh('key_clear_stem', keyStemGeo, matChrome, false);
  clearStem.position.set(fnX, 0.008 * S, -rowStepZ * 1.42);
  keybedOffset.add(clearStem);
  const clearCap = makeMesh('key_clear_cap', keyCapGeo, matKeyClear);
  clearCap.position.set(fnX, 0.019 * S, -rowStepZ * 1.42);
  keybedOffset.add(clearCap);

  const subStem = makeMesh('key_sub_stem', keyStemGeo, matChrome, false);
  subStem.position.set(fnX, 0.008 * S, -rowStepZ * 0.42);
  keybedOffset.add(subStem);
  const subCap = makeMesh('key_sub_cap', keyCapGeo, matKey);
  subCap.position.set(fnX, 0.019 * S, -rowStepZ * 0.42);
  keybedOffset.add(subCap);

  const totalBarD = rowStepZ * 1.65;
  const totalCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW * 1.05, 0.017 * S, totalBarD, 0.005 * S, 1, 2.2, 0.88));
  const totalCap = markNamedPart(makeMesh('key_total_bar', totalCapGeo, matKeyTotal));
  totalCap.position.set(fnX, 0.020 * S, rowStepZ * 1.02);
  keybedOffset.add(totalCap);
  totalCapGeo.dispose();

  const totalStem = makeMesh('key_total_stem', keyStemGeo, matChrome, false);
  totalStem.position.set(fnX, 0.008 * S, rowStepZ * 1.02);
  keybedOffset.add(totalStem);

  keyCapGeo.dispose();
  keyStemGeo.dispose();

  // 4. Upper Register Display Bay & Pilot Indicator Jewel
  const regW = L.bodyW * 0.68;
  const regH = 0.044 * S;
  const regD = 0.022 * S;
  const regY = L.shellBaseY + L.midH + (L.rearH - L.midH) * 0.56;
  const regZ = L.upperFrontZ + 0.014 * S;

  const regBezelGeo = makeRecessedPanel(regW, regH, regD, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const regBezel = markNamedPart(makeMesh('register_window_bezel', regBezelGeo, matChrome));
  regBezel.position.set(0, regY, regZ);
  regBezel.rotation.x = -0.34;
  animGroup.add(regBezel);
  regBezelGeo.dispose();

  mountSurfaceDecal('register_digit_display', regBezel, matRegisterDecal, [regW - 0.018 * S, regH - 0.016 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.002 * S, parent: regBezel
  });

  const glassGeo = makeRoundedBox(regW - 0.016 * S, regH - 0.014 * S, 0.004 * S, 0.0015 * S, 1, 2.0);
  const glassMesh = makeMesh('register_glass_lens', glassGeo, matGlass, false);
  glassMesh.position.set(0, 0, regD * 0.5 - 0.002 * S);
  regBezel.add(glassMesh);
  glassGeo.dispose();

  // Pilot Indicator Lamp (upper-left cowl, high-contrast focal affordance)
  const pilotX = -L.bodyW * 0.36;
  const pilotRingGeo = makeLatheProfile([
    [0, 0],
    [L.rPilot * 1.45, 0],
    [L.rPilot * 1.35, 0.010 * S],
    [L.rPilot * 0.95, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  const pilotRing = makeMesh('pilot_lamp_bezel', pilotRingGeo, matBrass);
  pilotRing.position.set(pilotX, L.cowlTopY - 0.002 * S, L.upperFrontZ - 0.022 * S);
  animGroup.add(pilotRing);
  pilotRingGeo.dispose();

  const pilotJewel = markNamedPart(makeMesh('pilot_lamp_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPilot, 1))), matPilot, false));
  pilotJewel.scale.set(1.0, 0.65, 1.0);
  pilotJewel.position.set(pilotX, L.cowlTopY + 0.011 * S, L.upperFrontZ - 0.022 * S);
  animGroup.add(pilotJewel);

  // 5. Top Print Carriage, Platen Roller (roller_pivot) & Serrated Tear-Bar
  const slotW = L.bodyW * 0.58;
  const printBayGeo = makeRecessedPanel(slotW + 0.036 * S, 0.026 * S, 0.095 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' });
  const printBay = markNamedPart(makeMesh('print_carriage_bay', printBayGeo, matPlinth));
  printBay.position.set(0, L.cowlTopY - 0.004 * S, L.printSlotZ);
  animGroup.add(printBay);
  printBayGeo.dispose();

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.cowlTopY + 0.012 * S, L.printSlotZ], {
    role: 'paper_platen',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const platenGeo = makeLatheProfile([
    [0, -slotW * 0.5],
    [L.rPlaten, -slotW * 0.5],
    [L.rPlaten, slotW * 0.5],
    [0, slotW * 0.5]
  ], 14);
  const platenMesh = makeMesh('platen_roller', platenGeo, matRubber);
  platenMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(platenMesh);
  platenGeo.dispose();

  // Left-side platen advance shaft & knurled knob (strong left/right asymmetry)
  const knobX = -L.bodyW * 0.5 - 0.034 * S;
  const platenShaft = makeStrutBetween('platen_knob_shaft', [-slotW * 0.5 + 0.01 * S, 0, 0], [knobX, 0, 0], 0.0065 * S, matChrome, { parent: rollerPivot });
  const knobGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rKnob * 0.82, -0.012 * S],
    [L.rKnob, -0.006 * S],
    [L.rKnob, 0.008 * S],
    [L.rKnob * 0.78, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const knobMesh = markNamedPart(makeMesh('platen_advance_knob', knobGeo, matPlinth));
  knobMesh.rotation.z = Math.PI * 0.5;
  knobMesh.position.set(knobX - 0.004 * S, 0, 0);
  rollerPivot.add(knobMesh);
  knobGeo.dispose();

  const knobCap = makeMesh('platen_knob_cap', new THREE.CylinderGeometry(L.rKnob * 0.45, L.rKnob * 0.45, 0.006 * S, 10), matBrass);
  knobCap.rotation.z = Math.PI * 0.5;
  knobCap.position.set(knobX - 0.018 * S, 0, 0);
  rollerPivot.add(knobCap);

  // Chrome paper bail & tear-bar bridge over the platen
  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(slotW + 0.014 * S, 0.008 * S, 0.014 * S, 0.0025 * S, 1, 2.2));
  const tearBar = markNamedPart(makeMesh('paper_tear_bar', tearBarGeo, matChrome));
  tearBar.position.set(0, L.cowlTopY + 0.030 * S, L.printSlotZ + 0.022 * S);
  tearBar.rotation.x = 0.25;
  animGroup.add(tearBar);
  tearBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tear_bar_post_${sx > 0 ? 'r' : 'l'}`,
      [sx * (slotW * 0.5 + 0.004 * S), L.cowlTopY - 0.004 * S, L.printSlotZ + 0.022 * S],
      [sx * (slotW * 0.5 + 0.004 * S), L.cowlTopY + 0.030 * S, L.printSlotZ + 0.022 * S],
      0.0055 * S, matChrome, { parent: animGroup }
    );
  }

  // 6. Optional Rear Paper Tape Roll & Printed Receipt Strip (hasPaperRoll)
  if (hasPaperRoll) {
    const rollW = slotW * 0.62;
    const rollCenterY = L.cowlTopY + L.rRoll + 0.026 * S;
    const rollCenterZ = -L.bodyD * 0.5 + 0.012 * S;

    const armPts = [
      [-0.016 * S, -0.012 * S],
      [0.018 * S, -0.012 * S],
      [0.012 * S, L.rRoll + 0.036 * S],
      [-0.014 * S, L.rRoll + 0.036 * S]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.010 * S, 0.0025 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const arm = makeMesh(`spool_bracket_${sx > 0 ? 'r' : 'l'}`, armGeo, matChrome);
      arm.position.set(sx * (rollW * 0.5 + 0.012 * S), L.cowlTopY - 0.004 * S, rollCenterZ);
      arm.rotation.x = -0.22;
      animGroup.add(arm);
    }
    armGeo.dispose();

    makeStrutBetween(
      'spool_spindle_rod',
      [-(rollW * 0.5 + 0.020 * S), rollCenterY, rollCenterZ - 0.012 * S],
      [rollW * 0.5 + 0.020 * S, rollCenterY, rollCenterZ - 0.012 * S],
      0.006 * S, matBrass, { parent: animGroup }
    );

    const rollGeo = makeLatheProfile([
      [0, -rollW * 0.5],
      [L.rRoll, -rollW * 0.5],
      [L.rRoll, rollW * 0.5],
      [0, rollW * 0.5]
    ], 18);
    const rollMesh = markNamedPart(makeMesh('paper_tape_roll', rollGeo, matPaper));
    rollMesh.rotation.z = -Math.PI * 0.5;
    rollMesh.position.set(0, rollCenterY, rollCenterZ - 0.012 * S);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const coreCapGeo = new THREE.CylinderGeometry(L.rRoll * 0.34, L.rRoll * 0.34, rollW + 0.006 * S, 12);
    const coreCap = makeMesh('paper_spool_core', coreCapGeo, matCardboard);
    coreCap.rotation.z = -Math.PI * 0.5;
    coreCap.position.set(0, rollCenterY, rollCenterZ - 0.012 * S);
    animGroup.add(coreCap);
    coreCapGeo.dispose();

    // Feed ribbon from roll into print slot
    const feedGeo = makeTaperedTube([
      [0, rollCenterY - L.rRoll * 0.55, rollCenterZ + L.rRoll * 0.65],
      [0, L.cowlTopY + 0.022 * S, L.printSlotZ - 0.026 * S],
      [0, L.cowlTopY + 0.016 * S, L.printSlotZ - 0.004 * S]
    ], rollW * 0.46, 10, 6, { profile: 'ribbon', aspect: 0.04, normalHint: [0, 1, 0] });
    const feedMesh = makeMesh('paper_feed_strip', feedGeo, matPaper);
    animGroup.add(feedMesh);
    feedGeo.dispose();

    // Printed receipt curling gracefully up from the platen
    const receiptGeo = makeSubdividedSheet(rollW * 0.94, 0.115 * S, 0.003 * S, {
      segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
      curveZ: -0.032 * S, slopeZ: -0.014 * S, centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('printed_receipt_strip', receiptGeo, matPaper));
    receiptMesh.position.set(0, L.cowlTopY + 0.020 * S, L.printSlotZ + 0.012 * S);
    animGroup.add(receiptMesh);
    receiptGeo.dispose();

    mountSurfaceDecal('receipt_printed_ledger', receiptMesh, matReceiptDecal, [rollW * 0.86, 0.095 * S], {
      face: '+z', offsetUV: [0, 0.005 * S], surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: animGroup
    });
  }

  // 7. Articulated Right-Side Pull-Crank Lever (lever_pivot -> lever_pull_offset)
  const hubX = L.bodyW * 0.5;
  const hubGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.034 * S, -0.010 * S],
    [0.030 * S, 0.014 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('crank_housing_hub', hubGeo, matBrass));
  hubMesh.rotation.z = -Math.PI * 0.5;
  hubMesh.position.set(hubX, L.leverPivotY, L.leverPivotZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [hubX + 0.016 * S, L.leverPivotY, L.leverPivotZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: crankPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [crankPull * 1.18, 0, 0] });

  const crankCollar = makeMesh('crank_pivot_collar', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.018 * S, 12), matChrome);
  crankCollar.rotation.z = -Math.PI * 0.5;
  crankCollar.position.set(0.004 * S, 0, 0);
  leverOffset.add(crankCollar);

  const armLen = 0.145 * S;
  const armEndPos = [0.026 * S, armLen, 0.038 * S];
  const crankArmGeo = makeTaperedTube([
    [0.008 * S, 0, 0],
    [0.022 * S, armLen * 0.35, -0.012 * S],
    [0.028 * S, armLen * 0.72, 0.016 * S],
    armEndPos
  ], [0.011 * S, 0.009 * S, 0.0085 * S, 0.009 * S], 14, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [1, 0, 0] });
  const crankArm = markNamedPart(makeMesh('crank_lever_arm', crankArmGeo, matChrome));
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const gripLen = 0.068 * S;
  makeStrutBetween('crank_grip_pin', [armEndPos[0] - 0.006 * S, armEndPos[1], armEndPos[2]], [armEndPos[0] + gripLen * 0.85, armEndPos[1], armEndPos[2]], 0.006 * S, matBrass, { parent: leverOffset });

  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.72, 0],
    [L.rHandle * 0.92, gripLen * 0.22],
    [L.rHandle * 1.05, gripLen * 0.58],
    [L.rHandle * 0.96, gripLen * 0.86],
    [L.rHandle * 0.58, gripLen],
    [0, gripLen]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('crank_handle_grip', gripGeo, matGrip));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(armEndPos[0] + 0.004 * S, armEndPos[1], armEndPos[2]);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 8. Back-3/4 Polish: Rear Louver Vent Panel, Serial Plate & Cord Grommet
  const rearZ = -L.bodyD * 0.5;
  const ventW = L.bodyW * 0.56;
  const ventH = 0.068 * S;
  const ventPanelGeo = makeRecessedPanel(ventW, ventH, 0.016 * S, 0.009 * S, 0.009 * S, 0.0035 * S, { upAxis: '-z' });
  const ventPanel = markNamedPart(makeMesh('rear_vent_panel', ventPanelGeo, matPlinth));
  ventPanel.position.set(0, L.shellBaseY + L.rearH * 0.44, rearZ - 0.004 * S);
  animGroup.add(ventPanel);
  ventPanelGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.022 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_vent_slat_${i + 1}`, slatGeo, matChrome, false);
    slat.position.set(0, L.shellBaseY + L.rearH * 0.44 - 0.018 * S + i * 0.012 * S, rearZ - 0.006 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const serialPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.34, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.2));
  const serialPlate = makeMesh('rear_serial_plate', serialPlateGeo, matBrass);
  serialPlate.position.set(L.bodyW * 0.16, L.shellBaseY + L.rearH * 0.78, rearZ - 0.004 * S);
  animGroup.add(serialPlate);
  serialPlateGeo.dispose();

  mountSurfaceDecal('rear_serial_decal', serialPlate, matSerialDecal, [L.bodyW * 0.30, 0.030 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.012 * S],
    [0.008 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  const grommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(-L.bodyW * 0.28, L.shellBaseY + 0.032 * S, rearZ - 0.002 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 9. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.cowlTopY + 0.002 * S, L.upperFrontZ - 0.035 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cowlTopY + 0.032 * S, L.printSlotZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.035 * S, L.footH + 0.018 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_machine_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_crank_lever',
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