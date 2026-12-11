// Asset: retro_printing_calculator | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted desktop printing calculator with hinged ribbon cover, VFD display, mechanical keypad, and paper roll cradle.
// Rig: hinge_mechanism (lid_pivot) | Sockets: interior_socket, top_stack | Budget: ~6.5k tris

export const meta = {
  id: 'retro_printing_calculator',
  name: 'Retro Printing Calculator',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'calculator', 'printing', 'accounting', 'office', 'desktop', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the printer ribbon bay cavity for ink spools or small repair props',
    top_stack: 'Top surface of the hinged printer cover for stacking small desk items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_beige',
      options: ['classic_beige', 'graphite_ledger', 'mint_accounting']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasPaperRoll: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Beige Ledger',
      values: { colorway: 'classic_beige', accentColor: '', bodyWidth: 0.36, hasPaperRoll: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Graphite Desk',
      values: { colorway: 'graphite_ledger', accentColor: '', bodyWidth: 0.30, hasPaperRoll: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mint Auditor',
      values: { colorway: 'mint_accounting', accentColor: '', bodyWidth: 0.44, hasPaperRoll: true, openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Late-Night Tax Crunch',
      values: { colorway: 'graphite_ledger', accentColor: '#00E5FF', bodyWidth: 0.38, hasPaperRoll: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Bay Beige',
      values: { colorway: 'classic_beige', accentColor: '#FF9E2C', bodyWidth: 0.40, hasPaperRoll: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'retro_rotary_desk_phone',
    'retro_mechanical_typewriter',
    'retro_crt_desktop_monitor',
    'retro_cassette_tape_recorder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_beige', 'graphite_ledger', 'mint_accounting'], 'classic_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.30, 0.44, 0.36);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPaperRoll, openAmount, nightMode, scale: scaleVal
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
    classic_beige: {
      chassis: '#DDD3BE',
      deck: '#3A3E45',
      keyNum: '#F5EFE2',
      keyOp: '#556270',
      keyFn: '#C9483B',
      keyTotal: '#2F6FD6',
      metal: '#B8C4D0',
      rubber: '#2A2E34',
      paper: '#FBF8F1',
      vfd: '#39FF9C'
    },
    graphite_ledger: {
      chassis: '#3E444E',
      deck: '#252930',
      keyNum: '#D9DFE6',
      keyOp: '#4C5666',
      keyFn: '#E06C3A',
      keyTotal: '#2D8A70',
      metal: '#A6B3C0',
      rubber: '#1F2329',
      paper: '#F7F5EE',
      vfd: '#00E5FF'
    },
    mint_accounting: {
      chassis: '#9BC4B4',
      deck: '#2E3A38',
      keyNum: '#F4F2E8',
      keyOp: '#4B635E',
      keyFn: '#D95D39',
      keyTotal: '#D4A24C',
      metal: '#C2CDD6',
      rubber: '#272E2C',
      paper: '#FDFBF4',
      vfd: '#5BFFB0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_beige;
  const vfdHex = resolveHex(accentColor, pal.vfd);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseD = 0.42 * S;
  const halfW = baseW * 0.5;
  const halfD = baseD * 0.5;
  const footH = 0.012 * S;
  const rFoot = 0.020 * S;
  const frontH = 0.044 * S;
  const midH = 0.086 * S;
  const rearDeckH = 0.082 * S;
  const bayW = baseW * 0.84;
  const bayH = 0.048 * S;
  const bayD = 0.132 * S;
  const bayCenterZ = -halfD + bayD * 0.5 + 0.024 * S;
  const bayCenterY = footH + rearDeckH + bayH * 0.5 - 0.008 * S;
  const lidH = 0.022 * S;
  const lidHingeY = footH + rearDeckH + bayH - 0.010 * S;
  const lidHingeZ = bayCenterZ - bayD * 0.5 + 0.004 * S;
  const dispW = baseW * 0.82;
  const dispH = 0.048 * S;
  const dispD = 0.046 * S;
  const dispZ = bayCenterZ + bayD * 0.5 + dispD * 0.5 + 0.006 * S;
  const dispY = footH + midH + 0.016 * S;
  const deckFrontZ = halfD - 0.014 * S;
  const deckRearZ = dispZ + dispD * 0.5 + 0.010 * S;
  const deckLen = deckFrontZ - deckRearZ;
  const deckCenterZ = (deckFrontZ + deckRearZ) * 0.5;
  const deckFrontY = footH + frontH + 0.002 * S;
  const deckRearY = footH + midH - 0.004 * S;
  const deckCenterY = (deckFrontY + deckRearY) * 0.5;
  const deckSlopeRad = Math.atan2(deckRearY - deckFrontY, deckLen);
  const rPlaten = 0.013 * S;
  const rSpool = 0.020 * S;
  const rKnob = 0.018 * S;
  const rRoll = 0.042 * S;
  const rollW = bayW * 0.44;
  const rollY = lidHingeY + 0.056 * S;
  const rollZ = lidHingeZ - lidH - rRoll - 0.022 * S;

  const L = strictLayout({
    S, baseW, baseD, halfW, halfD, footH, rFoot, frontH, midH, rearDeckH,
    bayW, bayH, bayD, bayCenterZ, bayCenterY, lidH, lidHingeY, lidHingeZ,
    dispW, dispH, dispD, dispZ, dispY,
    deckFrontZ, deckRearZ, deckLen, deckCenterZ, deckFrontY, deckRearY, deckCenterY, deckSlopeRad,
    rPlaten, rSpool, rKnob, rRoll, rollW, rollY, rollZ, hasPaperRoll
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matChassis = makeMat('mat_calc_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_calc_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matKeyNum = makeMat('mat_calc_key_num', 'secondary_trim', {
    color: pal.keyNum, roughness: 0.42, metalness: 0.03
  });
  const matKeyOp = makeMat('mat_calc_key_op', 'secondary_trim', {
    color: pal.keyOp, roughness: 0.44, metalness: 0.04
  });
  const matKeyFn = makeMat('mat_calc_key_fn', 'cloth_accent', {
    color: pal.keyFn, roughness: 0.38, metalness: 0.04
  });
  const matKeyTotal = makeMat('mat_calc_key_total', 'cloth_accent', {
    color: pal.keyTotal, roughness: 0.38, metalness: 0.04
  });
  const matMetal = makeMat('mat_calc_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_calc_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_calc_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth'
  });
  const matRibbonRed = makeMat('mat_calc_ribbon_red', 'cloth_accent', {
    color: '#A82828', roughness: 0.78, metalness: 0.02
  });
  const matGlass = makeMat('mat_calc_glass', 'glass_clear', {
    color: '#102420', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_calc_emissive', 'emissive_core', {
    color: vfdHex, roughness: 0.14, metalness: 0.10,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.35,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVfdDecal = makeCanvasDecal('mat_calc_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#081412';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#16362F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#39FF9C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('GT   PRINT   TAX+   ITEM 04', 22, 28, w - 44);
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('12,485.50', w - 24, 98, w - 48);
    ctx2d.textAlign = 'left';
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.05,
    transparent: false,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.22,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_calc_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DIGI-PRINT 1200', 18, 42, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.28, transparent: false });

  const matReceiptDecal = makeCanvasDecal('mat_calc_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF8F1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#252930';
    ctx2d.font = 'bold 20px monospace';
    const lines = [
      '001  2,450.00 +',
      '002  4,120.50 +',
      '003  5,915.00 +',
      '---------------',
      'SUB 12,485.50 S'
    ];
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillText(lines[i], 16, 48 + i * 44, w - 32);
    }
    ctx2d.fillStyle = '#C93B3B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('*12,485.50 *', 16, 286, w - 32);
  }, { width: 256, height: 320, roughness: 0.84, metalness: 0.01, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_calc_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EAAB8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MODEL DP-1200  AC 230V', 14, 30, w - 28);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('SERIAL: OP3D-1984-07', 14, 54, w - 28);
  }, { width: 256, height: 72, roughness: 0.36, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_beige;
    const glowHex = rHex(applied.accentColor, p.vfd);
    if (matByName.mat_calc_chassis) matByName.mat_calc_chassis.color.set(p.chassis);
    if (matByName.mat_calc_deck) matByName.mat_calc_deck.color.set(p.deck);
    if (matByName.mat_calc_key_num) matByName.mat_calc_key_num.color.set(p.keyNum);
    if (matByName.mat_calc_key_op) matByName.mat_calc_key_op.color.set(p.keyOp);
    if (matByName.mat_calc_key_fn) matByName.mat_calc_key_fn.color.set(p.keyFn);
    if (matByName.mat_calc_key_total) matByName.mat_calc_key_total.color.set(p.keyTotal);
    if (matByName.mat_calc_metal) matByName.mat_calc_metal.color.set(p.metal);
    if (matByName.mat_calc_rubber) matByName.mat_calc_rubber.color.set(p.rubber);
    if (matByName.mat_calc_paper) matByName.mat_calc_paper.color.set(p.paper);
    if (matByName.mat_calc_emissive) {
      matByName.mat_calc_emissive.color.set(glowHex);
      setDayEmissive(matByName.mat_calc_emissive, glowHex, 0.35);
      setNightEmissive(matByName.mat_calc_emissive, glowHex, 1.45);
    }
    if (matByName.mat_calc_vfd_decal) {
      setDayEmissive(matByName.mat_calc_vfd_decal, glowHex, 0.22);
      setNightEmissive(matByName.mat_calc_vfd_decal, glowHex, 1.15);
    }
  });

  // 1. Rubber Feet (4 corners grounded at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.90, 0], [L.rFoot, L.footH * 0.55], [L.rFoot * 0.88, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`calc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.036 * S), 0, sz * (L.halfD - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Wedge Chassis Base (makeBeveledExtrude along axis: 'x' -> u maps to +Z, v maps to +Y)
  const chassisPts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [L.deckRearZ, L.midH],
    [-L.halfD, L.rearDeckH]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.baseW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('calc_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Side accent trim rails along left/right flanks
  const flankTrimGeo = makeRoundedBox(0.010 * S, 0.016 * S, L.baseD * 0.86, 0.004 * S, 1, smoothVal);
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`calc_side_trim_${sx > 0 ? 'l' : 'r'}`, flankTrimGeo, matDeck);
    trim.position.set(sx * (L.halfW + 0.002 * S), L.footH + 0.022 * S, 0);
    animGroup.add(trim);
  }
  flankTrimGeo.dispose();

  // 3. Recessed Printer Bay (true hollow cavity on rear upper deck)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.018 * S, L.bayH * 0.74, 0.006 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('calc_printer_bay', bayGeo, matChassis));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Interior printer mechanism (platen roller, dual ink ribbon spools, carriage rail, print head)
  const platenGeo = makeLatheProfile([
    [0, -L.bayW * 0.42], [L.rPlaten, -L.bayW * 0.42], [L.rPlaten, L.bayW * 0.42], [0, L.bayW * 0.42]
  ], 14);
  const platenMesh = markNamedPart(makeMesh('calc_platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = Math.PI * 0.5;
  platenMesh.position.set(0, L.bayCenterY + 0.004 * S, L.bayCenterZ - L.bayD * 0.16);
  animGroup.add(platenMesh);
  platenGeo.dispose();

  // Asymmetric manual paper-advance knob protruding on the right flank (-X)
  const knobShaft = makeStrutBetween(
    'calc_platen_axle',
    [0, L.bayCenterY + 0.004 * S, L.bayCenterZ - L.bayD * 0.16],
    [-(L.halfW + 0.024 * S), L.bayCenterY + 0.004 * S, L.bayCenterZ - L.bayD * 0.16],
    0.005 * S, matMetal, { embed: 0.008 * S, parent: animGroup }
  );
  markNamedPart(knobShaft);

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.75, 0], [L.rKnob, 0.004 * S], [L.rKnob, 0.022 * S], [L.rKnob * 0.78, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const feedKnob = markNamedPart(makeMesh('calc_feed_knob', knobGeo, matDeck));
  feedKnob.rotation.z = Math.PI * 0.5;
  feedKnob.position.set(-(L.halfW + 0.006 * S), L.bayCenterY + 0.004 * S, L.bayCenterZ - L.bayD * 0.16);
  animGroup.add(feedKnob);
  knobGeo.dispose();

  // Twin ink ribbon spools + red/black ink ribbon band inside bay
  const spoolGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.004 * S], [L.rSpool * 0.72, 0.005 * S],
    [L.rSpool * 0.72, 0.015 * S], [L.rSpool, 0.016 * S], [L.rSpool, 0.020 * S], [0, 0.020 * S]
  ], 14);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const spool = makeMesh(`calc_ribbon_spool_${tag}`, spoolGeo, matRubber);
    spool.position.set(sx * L.bayW * 0.28, L.bayCenterY - L.bayH * 0.24, L.bayCenterZ + L.bayD * 0.18);
    animGroup.add(spool);
  }
  spoolGeo.dispose();

  makeStrutBetween(
    'calc_ink_ribbon_strip',
    [L.bayW * 0.26, L.bayCenterY - 0.002 * S, L.bayCenterZ + L.bayD * 0.18],
    [-L.bayW * 0.26, L.bayCenterY - 0.002 * S, L.bayCenterZ + L.bayD * 0.18],
    0.004 * S, matRibbonRed, { embed: 0.006 * S, parent: animGroup }
  );

  makeStrutBetween(
    'calc_carriage_rail',
    [L.bayW * 0.41, L.bayCenterY + 0.002 * S, L.bayCenterZ + L.bayD * 0.04],
    [-L.bayW * 0.41, L.bayCenterY + 0.002 * S, L.bayCenterZ + L.bayD * 0.04],
    0.004 * S, matMetal, { embed: 0.006 * S, parent: animGroup }
  );

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  const printHead = markNamedPart(makeMesh('calc_print_head', headGeo, matMetal));
  printHead.position.set(L.bayW * 0.12, L.bayCenterY + 0.003 * S, L.bayCenterZ + L.bayD * 0.04);
  animGroup.add(printHead);
  headGeo.dispose();

  // 4. Angled VFD Display Hood + Full-Bleed Screen Decal + Glass Lens
  const dispGroup = makeGroup('calc_display_group');
  dispGroup.position.set(0, L.dispY, L.dispZ);
  dispGroup.rotation.x = -0.34;
  animGroup.add(dispGroup);

  const dispHoodGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.009 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const dispHoodMesh = markNamedPart(makeMesh('calc_display_hood', dispHoodGeo, matDeck));
  dispGroup.add(dispHoodMesh);
  dispHoodGeo.dispose();

  mountSurfaceDecal('calc_vfd_screen', dispHoodMesh, matVfdDecal, [L.dispW - 0.024 * S, L.dispH - 0.018 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.003 * S,
    parent: dispGroup
  });

  const lensGeo = makeRoundedBox(L.dispW - 0.020 * S, L.dispH - 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.4);
  const lensMesh = makeMesh('calc_display_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, 0, L.dispD * 0.5 - 0.004 * S);
  dispGroup.add(lensMesh);
  lensGeo.dispose();

  // 5. Sloped Keypad Deck, Sculpted Mechanical Key Matrix, Switches & Power LED
  const keypadGroup = makeGroup('calc_keypad_deck_group');
  keypadGroup.position.set(0, L.deckCenterY, L.deckCenterZ);
  keypadGroup.rotation.x = L.deckSlopeRad;
  animGroup.add(keypadGroup);

  const deckPlateGeo = makeRoundedBox(L.baseW * 0.88, 0.012 * S, L.deckLen * 0.94, 0.004 * S, 1, smoothVal);
  const deckPlate = markNamedPart(makeMesh('calc_keypad_bezel', deckPlateGeo, matDeck));
  deckPlate.position.set(0, -0.002 * S, 0);
  keypadGroup.add(deckPlate);
  deckPlateGeo.dispose();

  // Brand badge decal on front-left upper bezel
  mountSurfaceDecal('calc_brand_badge', deckPlate, matBadgeDecal, [L.baseW * 0.34, 0.020 * S], {
    face: '+y',
    offsetUV: [-L.baseW * 0.22, L.deckLen * 0.39],
    surfaceOffset: 0.0045 * S,
    parent: keypadGroup
  });

  // Glowing power indicator LED on upper-right bezel
  const ledBezelGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.006 * S, 10);
  const ledBezel = makeMesh('calc_power_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(L.baseW * 0.34, 0.005 * S, -L.deckLen * 0.39);
  keypadGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
  const powerLed = markNamedPart(makeMesh('calc_power_led', ledGeo, matEmissive, false));
  powerLed.position.set(L.baseW * 0.34, 0.008 * S, -L.deckLen * 0.39);
  keypadGroup.add(powerLed);
  ledGeo.dispose();

  // 3 Retro Slide Switches (ON/OFF, PRINT, DEC) along top control bar
  const swTrackGeo = makeRoundedBox(0.028 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const swKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.011 * S, 0.009 * S, 0.002 * S, 1, 2.4));
  const swXs = [-L.baseW * 0.02, L.baseW * 0.10, L.baseW * 0.22];
  for (let i = 0; i < swXs.length; i++) {
    const swTrack = makeMesh(`calc_switch_track_${i + 1}`, swTrackGeo, matRubber);
    swTrack.position.set(swXs[i], 0.005 * S, -L.deckLen * 0.38);
    keypadGroup.add(swTrack);

    const swKnob = makeMesh(`calc_switch_slider_${i + 1}`, swKnobGeo, matMetal);
    swKnob.position.set(swXs[i] + (i === 1 ? 0.005 * S : -0.004 * S), 0.009 * S, -L.deckLen * 0.38);
    keypadGroup.add(swKnob);
  }
  swTrackGeo.dispose(); swKnobGeo.dispose();

  // Sculpted tapered mechanical keycaps (5 cols x 4 rows + double-wide 0 + tall + key)
  const keyW = (L.baseW * 0.78) / 5.4;
  const keyD = (L.deckLen * 0.68) / 4.5;
  const keyH = 0.016 * S;
  const pitchX = keyW * 1.14;
  const pitchZ = keyD * 1.16;
  const gridOriginX = -pitchX * 2.0;
  const gridOriginZ = -L.deckLen * 0.19;

  const stdKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.003 * S, { segments: 1, smoothness: 2.3, taper: 0.84 }));
  const tallKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD + pitchZ, 0.003 * S, { segments: 1, smoothness: 2.3, taper: 0.88 }));
  const wideKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW + pitchX, keyH, keyD, 0.003 * S, { segments: 1, smoothness: 2.3, taper: 0.88 }));

  let keyIdx = 0;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      // Skip cells occupied by tall '+' (row 2-3, col 3) and wide '0' (row 3, col 0-1)
      if ((row === 2 || row === 3) && col === 3) continue;
      if (row === 3 && (col === 0 || col === 1)) continue;

      let matK = matKeyNum;
      if (row === 0 && col === 0) matK = matKeyFn;
      else if (row === 0 && col === 4) matK = matKeyTotal;
      else if (col >= 3 || row === 0) matK = matKeyOp;

      keyIdx++;
      const kMesh = makeMesh(`calc_key_${keyIdx}`, stdKeyGeo, matK);
      kMesh.position.set(gridOriginX + col * pitchX, 0.009 * S, gridOriginZ + row * pitchZ);
      keypadGroup.add(kMesh);
    }
  }

  const plusKey = markNamedPart(makeMesh('calc_key_plus', tallKeyGeo, matKeyTotal));
  plusKey.position.set(gridOriginX + 3 * pitchX, 0.010 * S, gridOriginZ + 2.5 * pitchZ);
  keypadGroup.add(plusKey);

  const zeroKey = markNamedPart(makeMesh('calc_key_zero', wideKeyGeo, matKeyNum));
  zeroKey.position.set(gridOriginX + 0.5 * pitchX, 0.009 * S, gridOriginZ + 3 * pitchZ);
  keypadGroup.add(zeroKey);

  stdKeyGeo.dispose(); tallKeyGeo.dispose(); wideKeyGeo.dispose();

  // 6. Hinged Printer Cover Lid (lid_pivot at upper-rear rim, Zeroed Rest Pose, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.008 * S, L.lidH, L.bayD + 0.006 * S, 0.006 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const lidShell = markNamedPart(makeMesh('calc_printer_lid', lidShellGeo, matChassis));
  lidShell.position.set(0, L.lidH * 0.5, L.bayD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Paper exit slot bezel & brushed steel serrated tear bar on top of lid
  const slotTrimGeo = makeRoundedBox(L.rollW + 0.022 * S, 0.007 * S, 0.022 * S, 0.002 * S, 1, 2.4);
  const slotTrim = makeMesh('calc_paper_slot_trim', slotTrimGeo, matDeck);
  slotTrim.position.set(0, L.lidH + 0.002 * S, L.bayD * 0.42);
  lidOffset.add(slotTrim);
  slotTrimGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rollW + 0.016 * S, 0.005 * S, 0.012 * S, 0.001 * S, 1, 2.2));
  const tearBar = markNamedPart(makeMesh('calc_tear_bar', tearBarGeo, matMetal));
  tearBar.position.set(0, L.lidH + 0.006 * S, L.bayD * 0.48);
  tearBar.rotation.x = 0.22;
  lidOffset.add(tearBar);
  tearBarGeo.dispose();

  // Twin rear lid hinge knuckles
  const knuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.024 * S, 8);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`calc_lid_hinge_${tag}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bayW * 0.34, 0, 0);
    lidPivot.add(knuckle);
  }
  knuckleGeo.dispose();

  // 7. Structure Knob: Rear Paper Roll Cradle, Paper Roll & Printed Receipt Strip
  if (L.hasPaperRoll) {
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const armPts = [
        [sx * (L.rollW * 0.5 + 0.010 * S), L.footH + L.rearDeckH * 0.85, -L.halfD + 0.014 * S],
        [sx * (L.rollW * 0.5 + 0.014 * S), L.lidHingeY + 0.018 * S, L.rollZ + 0.016 * S],
        [sx * (L.rollW * 0.5 + 0.014 * S), L.rollY, L.rollZ]
      ];
      const armGeo = makeTaperedTube(armPts, 0.0045 * S, 12, 8);
      const armMesh = makeMesh(`calc_roll_arm_${tag}`, armGeo, matMetal);
      animGroup.add(armMesh);
      armGeo.dispose();
    }

    makeStrutBetween(
      'calc_roll_axle',
      [L.rollW * 0.5 + 0.014 * S, L.rollY, L.rollZ],
      [-(L.rollW * 0.5 + 0.014 * S), L.rollY, L.rollZ],
      0.0045 * S, matMetal, { embed: 0.006 * S, parent: animGroup }
    );

    const rollGeo = makeLatheProfile([
      [0, -L.rollW * 0.5], [L.rRoll, -L.rollW * 0.5], [L.rRoll, L.rollW * 0.5], [0, L.rollW * 0.5]
    ], 20);
    const rollMesh = markNamedPart(makeMesh('calc_paper_roll', rollGeo, matPaper));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.position.set(0, L.rollY, L.rollZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.rollW + 0.004 * S, 12);
    const coreMesh = makeMesh('calc_paper_core', coreGeo, matDeck);
    coreMesh.rotation.z = Math.PI * 0.5;
    coreMesh.position.set(0, L.rollY, L.rollZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Printed receipt strip curling up out of the lid paper slot (moves cleanly with lidOffset)
    const receiptH = 0.088 * S;
    const receiptGeo = makeSubdividedSheet(L.rollW * 0.94, receiptH, 0.002 * S, {
      segX: 6, segY: 10, curveZ: -0.022 * S, slopeZ: -0.014 * S, centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('calc_receipt_strip', receiptGeo, matPaper));
    receiptMesh.position.set(0, L.lidH + 0.002 * S, L.bayD * 0.42);
    lidOffset.add(receiptMesh);
    receiptGeo.dispose();

    mountSurfaceDecal('calc_receipt_print', receiptMesh, matReceiptDecal, [L.rollW * 0.84, receiptH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      conformToSurface: 'auto',
      parent: lidOffset
    });
  }

  // 8. Back-3/4 Details: Recessed AC Power Inlet, Cooling Vents & Rating Plate Decal
  const acPanelGeo = makeRecessedPanel(0.048 * S, 0.032 * S, 0.018 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const acPanel = markNamedPart(makeMesh('calc_ac_inlet', acPanelGeo, matDeck));
  acPanel.position.set(-L.halfW * 0.56, L.footH + L.rearDeckH * 0.48, -L.halfD - 0.002 * S);
  animGroup.add(acPanel);
  acPanelGeo.dispose();

  const prongGeo = new THREE.CylinderGeometry(0.0025 * S, 0.0025 * S, 0.012 * S, 6);
  for (const [tag, px] of [['l', 0.008 * S], ['r', -0.008 * S]]) {
    const prong = makeMesh(`calc_ac_prong_${tag}`, prongGeo, matMetal);
    prong.rotation.x = Math.PI * 0.5;
    prong.position.set(-L.halfW * 0.56 + px, L.footH + L.rearDeckH * 0.48, -L.halfD - 0.004 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const ventRibGeo = makeRoundedBox(L.baseW * 0.28, 0.005 * S, 0.008 * S, 0.0015 * S, 1, 2.2);
  for (let v = 0; v < 3; v++) {
    const rib = makeMesh(`calc_rear_vent_${v + 1}`, ventRibGeo, matDeck);
    rib.position.set(L.halfW * 0.48, L.footH + L.rearDeckH * (0.34 + v * 0.16), -L.halfD - 0.003 * S);
    animGroup.add(rib);
  }
  ventRibGeo.dispose();

  mountSurfaceDecal('calc_rear_rating_plate', chassisMesh, matRearPlateDecal, [L.baseW * 0.34, 0.026 * S], {
    face: '-z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bayCenterY + 0.006 * S, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_printing_calculator',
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