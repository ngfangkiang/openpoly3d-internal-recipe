// Asset: venetian_window_blinds | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized Venetian window blinds with articulating slats, lift rail, tilt wand & cove LED.

export const meta = {
  id: 'venetian_window_blinds',
  name: 'Venetian Window Blinds',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_fixture', 'adjustable_slats', 'retractable_blind', 'customizable_colorway'],
  sceneTags: ['blinds', 'venetian', 'window', 'interior', 'furniture', 'architectural', 'curtain'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor centered behind the headrail cassette',
    top_stack: 'Top ledge of the headrail/valance for trailing plants or ambient accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_basswood',
      options: ['warm_basswood', 'nordic_ivory', 'slate_aluminum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blindWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.80,
      step: 0.10
    },
    hasValanceAndTapes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Basswood Blinds',
      values: { colorway: 'warm_basswood', accentColor: '', blindWidth: 1.25, hasValanceAndTapes: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Minimal',
      values: { colorway: 'nordic_ivory', accentColor: '', blindWidth: 0.90, hasValanceAndTapes: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Basswood Raised',
      values: { colorway: 'warm_basswood', accentColor: '', blindWidth: 1.80, hasValanceAndTapes: true, openAmount: 0.70, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Backlit Evening Slate',
      values: { colorway: 'slate_aluminum', accentColor: '#FF9E2C', blindWidth: 1.40, hasValanceAndTapes: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Raised Aluminum',
      values: { colorway: 'slate_aluminum', accentColor: '#2F6FD6', blindWidth: 1.60, hasValanceAndTapes: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'modern_window_frame',
    'curtain_rod_drapes',
    'indoor_potted_fern',
    'floating_wall_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_basswood', 'nordic_ivory', 'slate_aluminum'], 'warm_basswood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blindWidth = clamp(options.blindWidth, 0.90, 1.80, 1.25);
  const hasValanceAndTapes = options.hasValanceAndTapes !== undefined ? Boolean(options.hasValanceAndTapes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, blindWidth, hasValanceAndTapes, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_basswood:  { slat: '#B37A4C', headrail: '#8E5B34', tape: '#5A3A22', hardware: '#D4A24C', cord: '#E8D8BE', glow: '#FF9E2C' },
    nordic_ivory:   { slat: '#EFE7DA', headrail: '#DDD3C2', tape: '#A69580', hardware: '#B8C4D0', cord: '#F5F0E6', glow: '#FFE4A3' },
    slate_aluminum: { slat: '#66707D', headrail: '#3D444E', tape: '#2B3038', hardware: '#B8C4D0', cord: '#9AA5B2', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_basswood;
  const tapeHex = resolveHex(accentColor, pal.tape);
  const glowHex = resolveHex(accentColor, pal.glow);

  const slatCount = 16;
  const blindW = blindWidth * S;
  const blindH = 1.45 * S;
  const headH = 0.068 * S;
  const headD = 0.064 * S;
  const wallGap = 0.012 * S;
  const headCenterZ = wallGap + headD * 0.5;
  const headCenterY = blindH - headH * 0.5;
  const headBotY = blindH - headH;
  const railH = 0.032 * S;
  const railD = 0.056 * S;
  const slatW = blindW - 0.018 * S;
  const slatThick = 0.009 * S;
  const slatD = 0.052 * S;
  const dropSpan = headBotY - railH - 0.032 * S;
  const slatPitch = dropSpan / slatCount;
  const maxLift = dropSpan * 0.58;
  const liftRatio = clamp((openAmount - 0.30) / 0.70, 0, 1, 0);
  const liftOffset = liftRatio * maxLift;
  const tiltProgress = clamp(openAmount / 0.45, 0, 1, 0);
  const slatTiltRad = (1.0 - tiltProgress) * 1.12;
  const valanceH = 0.086 * S;
  const valanceThick = 0.018 * S;
  const wandLen = 0.62 * S;
  const cordLen = 0.76 * S;
  const tapeHalfX = blindW * 0.34;
  const hasCenterTape = blindWidth >= 1.45;
  const hasCenterBracket = blindWidth >= 1.35;

  const L = strictLayout({
    S, slatCount, blindW, blindH, headH, headD, wallGap,
    headCenterZ, headCenterY, headBotY, railH, railD,
    slatW, slatThick, slatD, dropSpan, slatPitch,
    maxLift, liftRatio, liftOffset, slatTiltRad,
    valanceH, valanceThick, wandLen, cordLen, tapeHalfX,
    hasCenterTape, hasCenterBracket,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matSlat = makeMat('mat_blind_slat', 'wood_natural', {
    color: pal.slat, roughness: 0.68, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matHeadrail = makeMat('mat_blind_headrail', 'primary_surface', {
    color: pal.headrail, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.55
  });
  const matTape = makeMat('mat_blind_tape', 'cloth_accent', {
    color: tapeHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_blind_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_blind_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matLed = makeMat('mat_blind_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_basswood;
    const tHex = rHex(applied.accentColor, p.tape);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_blind_slat) matByName.mat_blind_slat.color.set(p.slat);
    if (matByName.mat_blind_headrail) matByName.mat_blind_headrail.color.set(p.headrail);
    if (matByName.mat_blind_tape) matByName.mat_blind_tape.color.set(tHex);
    if (matByName.mat_blind_hardware) matByName.mat_blind_hardware.color.set(p.hardware);
    if (matByName.mat_blind_cord) matByName.mat_blind_cord.color.set(p.cord);
    if (matByName.mat_blind_led) {
      matByName.mat_blind_led.color.set(gHex);
      setDayEmissive(matByName.mat_blind_led, gHex, 0.14);
      setNightEmissive(matByName.mat_blind_led, gHex, 1.45);
    }
  });

  // 1. Headrail cassette (open top channel revealing internal tilt shaft & cord drums)
  const headrailGeo = makeRecessedPanel(L.blindW, L.headH, L.headD, 0.010 * S, L.headH * 0.68, 0.006 * S, { upAxis: '+y' });
  const headrailMesh = markNamedPart(makeMesh('blinds_headrail', headrailGeo, matHeadrail));
  headrailMesh.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(headrailMesh);
  headrailGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.headH + 0.004 * S, L.headD + 0.004 * S, 0.005 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`headrail_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matHardware);
    cap.position.set(sgn * (L.blindW * 0.5 + 0.004 * S), L.headCenterY, L.headCenterZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Internal headrail tilt rod + drums (visible in top_down view)
  makeStrutBetween('headrail_tilt_rod',
    [-L.blindW * 0.46, L.headCenterY + 0.004 * S, L.headCenterZ],
    [L.blindW * 0.46, L.headCenterY + 0.004 * S, L.headCenterZ],
    0.007 * S, matHardware, { parent: animGroup, embed: 0.01 * S }
  );

  const tapeXs = L.hasCenterTape ? [-L.tapeHalfX, 0, L.tapeHalfX] : [-L.tapeHalfX, L.tapeHalfX];
  const rDrum = 0.018 * S;
  const drumGeo = makeLatheProfile([
    [0, -0.022 * S], [rDrum, -0.022 * S], [rDrum, -0.016 * S],
    [rDrum * 0.72, -0.014 * S], [rDrum * 0.72, 0.014 * S],
    [rDrum, 0.016 * S], [rDrum, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const [idx, tx] of tapeXs.entries()) {
    const drum = makeMesh(`headrail_drum_${idx + 1}`, drumGeo, matHardware);
    drum.rotation.z = Math.PI * 0.5;
    drum.position.set(tx, L.headCenterY + 0.004 * S, L.headCenterZ);
    animGroup.add(drum);
  }
  drumGeo.dispose();

  // Rear wall-mount L-brackets (flush at z = 0 for back_34 & top_down realism)
  const bracketXs = L.hasCenterBracket
    ? [-L.blindW * 0.44, 0, L.blindW * 0.44]
    : [-L.blindW * 0.44, L.blindW * 0.44];
  const bracketPts = [
    [0, -L.headH * 0.56],
    [0.012 * S, -L.headH * 0.56],
    [0.012 * S, L.headH * 0.36],
    [L.wallGap + L.headD * 0.62, L.headH * 0.36],
    [L.wallGap + L.headD * 0.62, L.headH * 0.56],
    [0, L.headH * 0.56]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.036 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const screwGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const [bIdx, bx] of bracketXs.entries()) {
    const bracket = markNamedPart(makeMesh(`wall_bracket_${bIdx + 1}`, bracketGeo, matHardware));
    bracket.position.set(bx, L.headCenterY, 0);
    animGroup.add(bracket);
    for (const sy of [-0.016 * S, 0.012 * S]) {
      const screw = makeMesh(`wall_bracket_screw_${bIdx + 1}_${sy > 0 ? 't' : 'b'}`, screwGeo, matHeadrail);
      screw.position.set(bx, L.headCenterY + sy, 0.003 * S);
      animGroup.add(screw);
    }
  }
  bracketGeo.dispose();
  screwGeo.dispose();

  // Rear headrail spec badge decal (back_34 detail)
  const matSpecDecal = makeCanvasDecal('mat_blinds_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5F0E6';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VENETIAN SERIES', w * 0.5, h * 0.40, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('OPENPOLY INTERIOR', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('headrail_rear_spec', headrailMesh, matSpecDecal, [0.18 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Optional decorative crown valance fascia + mitered returns
  if (hasValanceAndTapes) {
    const valFrontZ = L.wallGap + L.headD + L.valanceThick * 0.5 + 0.006 * S;
    const valProfile = [
      [0, -L.valanceH * 0.5],
      [L.valanceThick * 0.72, -L.valanceH * 0.5],
      [L.valanceThick * 0.92, -L.valanceH * 0.28],
      [L.valanceThick * 0.78, L.valanceH * 0.14],
      [L.valanceThick, L.valanceH * 0.34],
      [L.valanceThick * 0.85, L.valanceH * 0.5],
      [0, L.valanceH * 0.5]
    ];
    const valFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(valProfile, L.blindW + 0.044 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const valFront = markNamedPart(makeMesh('blinds_crown_valance', valFrontGeo, matSlat));
    valFront.position.set(0, L.headCenterY + 0.002 * S, L.wallGap + L.headD + 0.006 * S);
    animGroup.add(valFront);
    valFrontGeo.dispose();

    const returnDepth = L.wallGap + L.headD + 0.012 * S;
    const returnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.valanceH, returnDepth, 0.004 * S, 1, 2.5));
    const clipGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.018 * S, 0.003 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const retMesh = makeMesh(`valance_return_${tag}`, returnGeo, matSlat);
      retMesh.position.set(sgn * (L.blindW * 0.5 + 0.022 * S), L.headCenterY + 0.002 * S, returnDepth * 0.5 + 0.004 * S);
      animGroup.add(retMesh);

      const clip = makeMesh(`valance_clip_${tag}`, clipGeo, matHardware);
      clip.position.set(sgn * (L.blindW * 0.30), L.headCenterY, valFrontZ - L.valanceThick * 0.55);
      animGroup.add(clip);
    }
    returnGeo.dispose();
    clipGeo.dispose();
  }

  // Indirect night cove LED diffuser tucked beneath headrail front lip
  const ledBarGeo = makeRoundedBox(L.blindW * 0.90, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const ledBar = markNamedPart(makeMesh('headrail_cove_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.headBotY - 0.004 * S, L.wallGap + L.headD - 0.006 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // 3. Weighted bottom rail on prismatic_slide pivot
  const railBaseY = L.railH * 0.5;
  const railPivot = markNamedPart(mountPivotAtLocal('rail_slide_pivot', animGroup, [0, railBaseY, L.headCenterZ], {
    role: 'blind_lift_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxLift] },
    defaultOpenRatio: openAmount
  }));
  const railOffset = makeOffsetGroup(railPivot, 'rail_slide_offset', { pos: [0, L.liftOffset, 0] });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slatW + 0.006 * S, L.railH, L.railD, 0.008 * S, 2, L.smoothness));
  const railMesh = markNamedPart(makeMesh('blinds_bottom_rail', railGeo, matSlat));
  railOffset.add(railMesh);
  railGeo.dispose();

  const railCapGeo = makeRoundedBox(0.014 * S, L.railH + 0.003 * S, L.railD + 0.003 * S, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rCap = makeMesh(`bottom_rail_cap_${sgn > 0 ? 'l' : 'r'}`, railCapGeo, matHardware);
    rCap.position.set(sgn * (L.slatW * 0.5 + 0.004 * S), 0, 0);
    railOffset.add(rCap);
  }
  railCapGeo.dispose();

  const buttonGeo = makeLatheProfile([
    [0, -0.005 * S], [0.010 * S, -0.005 * S], [0.012 * S, 0], [0.012 * S, 0.004 * S], [0, 0.004 * S]
  ], 10);
  for (const [bIdx, tx] of tapeXs.entries()) {
    const btn = makeMesh(`bottom_rail_button_${bIdx + 1}`, buttonGeo, matHardware);
    btn.position.set(tx, -L.railH * 0.5, 0);
    railOffset.add(btn);
  }
  buttonGeo.dispose();

  // 4. Horizontal Venetian slats (physically stacked on top of raised bottom rail)
  const slatGeo = makeRoundedBox(L.slatW, L.slatThick, L.slatD, 0.003 * S, 1, 2.5);
  const yTopSlat = L.headBotY - L.slatPitch * 0.62;
  const yRailTopCurrent = L.railH + L.liftOffset;
  const stackStep = L.slatThick + 0.0045 * S;

  for (let i = 0; i < L.slatCount; i++) {
    const yNat = yTopSlat - i * L.slatPitch;
    const yStack = yRailTopCurrent + (L.slatCount - i) * stackStep;
    const isStacked = yNat <= yStack;
    const slatY = isStacked ? yStack : yNat;
    const tilt = isStacked ? 0 : L.slatTiltRad;
    const slat = makeMesh(`venetian_slat_${String(i + 1).padStart(2, '0')}`, slatGeo, matSlat);
    slat.position.set(0, slatY, L.headCenterZ);
    slat.rotation.x = tilt;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 5. Vertical fabric ladder tapes (when hasValanceAndTapes) OR sleek lift cords
  const spanBottomY = yRailTopCurrent - 0.006 * S;
  const spanTopY = L.headBotY + 0.004 * S;
  const spanH = Math.max(0.05 * S, spanTopY - spanBottomY);
  const spanMidY = (spanTopY + spanBottomY) * 0.5;

  if (hasValanceAndTapes) {
    const tapeW = 0.032 * S;
    const tapeThick = 0.004 * S;
    const tapeZOffset = L.slatD * 0.5 + 0.007 * S;
    const tapeGeo = makeRoundedBox(tapeW, spanH, tapeThick, 0.0015 * S, 1, 2.4);
    for (const [idx, tx] of tapeXs.entries()) {
      const tFront = makeMesh(`ladder_tape_front_${idx + 1}`, tapeGeo, matTape);
      tFront.position.set(tx, spanMidY, L.headCenterZ + tapeZOffset);
      const tBack = makeMesh(`ladder_tape_back_${idx + 1}`, tapeGeo, matTape);
      tBack.position.set(tx, spanMidY, L.headCenterZ - tapeZOffset);
      animGroup.add(tFront, tBack);
    }
    tapeGeo.dispose();
  } else {
    const rCord = 0.0028 * S;
    for (const [idx, tx] of tapeXs.entries()) {
      makeStrutBetween(`lift_cord_front_${idx + 1}`,
        [tx, spanTopY, L.headCenterZ + L.slatD * 0.42],
        [tx, spanBottomY, L.headCenterZ + L.slatD * 0.42],
        rCord, matCord, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
      makeStrutBetween(`lift_cord_back_${idx + 1}`,
        [tx, spanTopY, L.headCenterZ - L.slatD * 0.42],
        [tx, spanBottomY, L.headCenterZ - L.slatD * 0.42],
        rCord, matCord, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }
  }

  // 6. Articulated tilt wand on left (+X) side (`lever_pivot`)
  const wandX = L.blindW * 0.44;
  const wandZ = L.headCenterZ + L.headD * 0.28;
  const wandKnuckle = makeMesh('tilt_wand_knuckle', makeRoundedBox(0.024 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6), matHardware);
  wandKnuckle.position.set(wandX, L.headBotY - 0.008 * S, wandZ);
  animGroup.add(wandKnuckle);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [wandX, L.headBotY - 0.016 * S, wandZ], {
    role: 'tilt_wand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-22, 22] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0.05, 0, 0.06] });

  const rWand = 0.0075 * S;
  const wandGeo = makeLatheProfile([
    [0, -L.wandLen],
    [rWand * 1.45, -L.wandLen],
    [rWand * 1.55, -L.wandLen + 0.075 * S],
    [rWand * 1.05, -L.wandLen + 0.095 * S],
    [rWand * 0.92, -0.024 * S],
    [rWand * 1.35, -0.016 * S],
    [rWand * 1.35, 0.004 * S],
    [0, 0.004 * S]
  ], 10);
  const wandMesh = markNamedPart(makeMesh('tilt_wand_shaft', wandGeo, matSlat));
  leverOffset.add(wandMesh);
  wandGeo.dispose();

  const wandCollarGeo = makeLatheProfile([
    [0, -0.030 * S], [rWand * 1.55, -0.030 * S], [rWand * 1.55, 0.005 * S], [0, 0.005 * S]
  ], 10);
  const wandCollar = makeMesh('tilt_wand_collar', wandCollarGeo, matHardware);
  leverOffset.add(wandCollar);
  wandCollarGeo.dispose();

  // 7. Pull cord lock + weighted acorn tassels on right (-X) side
  const cordX = -L.blindW * 0.44;
  const cordZ = L.headCenterZ + L.headD * 0.24;
  const cordHousing = makeMesh('cord_lock_housing', makeRoundedBox(0.028 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6), matHardware);
  cordHousing.position.set(cordX, L.headBotY - 0.008 * S, cordZ);
  animGroup.add(cordHousing);

  const tasselPivot = markNamedPart(mountPivotAtLocal('cord_tassel_pivot', animGroup, [cordX, L.headBotY - 0.016 * S, cordZ], {
    role: 'cord_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-15, 15], z: [-15, 15] }
  }));
  const tasselOffset = makeOffsetGroup(tasselPivot, 'cord_tassel_offset', { rot: [0.03, 0, -0.03] });

  const rPull = 0.0032 * S;
  const pullDrop = L.cordLen + L.liftOffset * 0.35;
  const cleatY = -pullDrop * 0.56;
  makeStrutBetween('pull_cord_a', [-0.006 * S, 0.004 * S, 0], [-0.004 * S, cleatY, 0], rPull, matCord, { parent: tasselOffset, embed: 0.006 * S, radialSeg: 6 });
  makeStrutBetween('pull_cord_b', [0.006 * S, 0.004 * S, 0], [0.004 * S, cleatY, 0], rPull, matCord, { parent: tasselOffset, embed: 0.006 * S, radialSeg: 6 });

  const cleatGeo = makeLatheProfile([
    [0, -0.016 * S], [0.010 * S, -0.014 * S], [0.011 * S, 0.014 * S], [0, 0.016 * S]
  ], 10);
  const cleatMesh = makeMesh('pull_cord_condenser', cleatGeo, matHardware);
  cleatMesh.position.set(0, cleatY, 0);
  tasselOffset.add(cleatMesh);
  cleatGeo.dispose();

  const rTassel = 0.014 * S;
  const tasselGeo = makeLatheProfile([
    [0, -0.044 * S], [rTassel * 0.88, -0.040 * S], [rTassel, -0.022 * S],
    [rTassel * 0.65, -0.004 * S], [rTassel * 0.45, 0.004 * S], [0, 0.004 * S]
  ], 10);
  for (const [tIdx, txOff, lenExtra] of [[1, -0.010 * S, 0], [2, 0.010 * S, 0.048 * S]]) {
    const endY = -pullDrop - lenExtra;
    makeStrutBetween(`pull_cord_drop_${tIdx}`, [txOff * 0.4, cleatY, 0], [txOff, endY, 0], rPull, matCord, { parent: tasselOffset, embed: 0.006 * S, radialSeg: 6 });
    const tassel = makeMesh(`pull_cord_tassel_${tIdx}`, tasselGeo, matSlat);
    tassel.position.set(txOff, endY, 0);
    tasselOffset.add(tassel);
  }
  tasselGeo.dispose();

  // 8. Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.headCenterY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.blindH, L.headCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_venetian_blinds',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}