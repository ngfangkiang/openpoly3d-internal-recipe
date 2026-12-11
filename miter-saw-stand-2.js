// Asset: miter_saw_stand | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Portable heavy-duty miter saw stand with folding A-frame legs, quick-release brackets,
// telescopic outfeed roller arms, and optional transport wheel kit + under-beam tool tray.

export const meta = {
  id: 'miter_saw_stand',
  name: 'Miter Saw Stand',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'workstation_stand', 'extendable_arms', 'customizable_colorway'],
  sceneTags: ['workshop', 'carpentry', 'woodworking', 'miter_saw', 'stand', 'tool', 'crafting', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the quick-release mounting brackets for attaching a miter saw or tabletop tool',
    interior_socket: 'Under-beam utility tray for storing tape measures, clamps, or spare blades',
    slot_1: 'Left extendable outfeed roller surface for supporting long lumber stock',
    slot_2: 'Right extendable outfeed roller surface for supporting long lumber stock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'jobsite_yellow',
      options: ['jobsite_yellow', 'workshop_teal', 'pro_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.05,
      max: 1.65,
      step: 0.05
    },
    hasWheelKitAndTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extensionAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Jobsite Yellow Pro Stand',
      values: { colorway: 'jobsite_yellow', accentColor: '', beamWidth: 1.32, hasWheelKitAndTray: true, extensionAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Stand',
      values: { colorway: 'workshop_teal', accentColor: '', beamWidth: 1.05, hasWheelKitAndTray: false, extensionAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Shop Bench',
      values: { colorway: 'pro_crimson', accentColor: '', beamWidth: 1.65, hasWheelKitAndTray: true, extensionAmount: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift LED Stand',
      values: { colorway: 'workshop_teal', accentColor: '#00E5FF', beamWidth: 1.38, hasWheelKitAndTray: true, extensionAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lightweight Wide Span',
      values: { colorway: 'pro_crimson', accentColor: '#FF9E2C', beamWidth: 1.20, hasWheelKitAndTray: false, extensionAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'compound_miter_saw',
    'folding_sawhorse_pair',
    'rolling_tool_cabinet',
    'cordless_drill_charger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['jobsite_yellow', 'workshop_teal', 'pro_crimson'], 'jobsite_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamWidth = clamp(options.beamWidth, 1.05, 1.65, 1.32);
  const hasWheelKitAndTray = options.hasWheelKitAndTray !== undefined ? Boolean(options.hasWheelKitAndTray) : true;
  const extensionAmount = clamp(options.extensionAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamWidth, hasWheelKitAndTray, extensionAmount, nightMode, scale: scaleVal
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
    jobsite_yellow: { primary: '#E6A817', frame: '#2E343D', steel: '#B8C4D0', rubber: '#232830', accent: '#FF6B2B', led: '#FF9E2C' },
    workshop_teal:  { primary: '#1F8A8C', frame: '#2A313A', steel: '#C2CDD8', rubber: '#22272E', accent: '#E8A825', led: '#00E5FF' },
    pro_crimson:    { primary: '#C93B4B', frame: '#303640', steel: '#BDC7D2', rubber: '#252930', accent: '#F2B83B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.jobsite_yellow;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const beamW = beamWidth * S;
  const beamH = 0.096 * S;
  const beamD = 0.136 * S;
  const beamTopY = 0.78 * S;
  const beamBotY = beamTopY - beamH;
  const beamY = beamBotY + beamH * 0.5;
  const bracketX = Math.min(0.24 * S, beamW * 0.22);
  const bracketBarD = 0.44 * S;
  const legMountX = beamW * 0.365;
  const legPivotY = beamBotY - 0.022 * S;
  const legSplayX = 0.135 * S;
  const legSplayZ = 0.275 * S;
  const footPadH = 0.032 * S;
  const rLeg = 0.021 * S;
  const rBrace = 0.013 * S;
  const armMaxExt = 0.42 * S;
  const armExtOffset = extensionAmount * armMaxExt;
  const rRoller = 0.022 * S;
  const rollerLen = 0.26 * S;
  const rollerCenterLocalY = 0.118 * S;
  const rollerTopLocalY = rollerCenterLocalY + rRoller;
  const rWheel = 0.090 * S;
  const wheelW = 0.042 * S;
  const rHandle = 0.015 * S;
  const trayW = beamW * 0.48;
  const trayH = 0.056 * S;
  const trayD = 0.22 * S;
  const trayY = beamBotY - 0.155 * S;

  const L = strictLayout({
    S, beamW, beamH, beamD, beamTopY, beamBotY, beamY,
    bracketX, bracketBarD, legMountX, legPivotY, legSplayX, legSplayZ,
    footPadH, rLeg, rBrace, armMaxExt, armExtOffset,
    rRoller, rollerLen, rollerCenterLocalY, rollerTopLocalY,
    rWheel, wheelW, rHandle, trayW, trayH, trayD, trayY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matPrimary = makeMat('mat_stand_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.46,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_stand_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.62,
    microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_stand_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.40, metalness: 0.08
  });
  const matLed = makeMat('mat_stand_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.jobsite_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_stand_primary) matByName.mat_stand_primary.color.set(p.primary);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_accent) matByName.mat_stand_accent.color.set(aHex);
    if (matByName.mat_stand_led) {
      matByName.mat_stand_led.color.set(lHex);
      setDayEmissive(matByName.mat_stand_led, lHex, 0.16);
      setNightEmissive(matByName.mat_stand_led, lHex, 1.45);
    }
  });

  // 1. Main Extruded Aluminum Beam + T-Track Rails + End Collars + Decals
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.015 * S, 2, smoothVal));
  const beamMesh = markNamedPart(makeMesh('stand_main_beam', beamGeo, matPrimary));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const trackRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.08 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  for (const [ti, sz] of [-1, 1].entries()) {
    const rib = makeMesh(`stand_t_track_${ti === 0 ? 'b' : 'f'}`, trackRibGeo, matSteel);
    rib.position.set(0, L.beamTopY + 0.005 * S, sz * 0.036 * S);
    animGroup.add(rib);
  }
  trackRibGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.beamH + 0.018 * S, L.beamD + 0.018 * S, 0.012 * S, 2, 2.6));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S],
    [0.022 * S, 0.018 * S], [0.024 * S, 0.032 * S], [0.018 * S, 0.038 * S], [0, 0.038 * S]
  ], lodSeg(12, 8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`stand_end_collar_${tag}`, endCapGeo, matFrame);
    cap.position.set(sx * (L.beamW * 0.5 - 0.016 * S), L.beamY, 0);
    animGroup.add(cap);

    const lockKnob = makeMesh(`stand_ext_knob_${tag}`, knobGeo, matAccent);
    lockKnob.position.set(sx * (L.beamW * 0.5 - 0.016 * S), L.beamTopY + 0.006 * S, 0);
    animGroup.add(lockKnob);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`stand_collar_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      bolt.position.set(sx * (L.beamW * 0.5 - 0.016 * S), L.beamY, sz * (L.beamD * 0.5 + 0.010 * S));
      animGroup.add(bolt);
    }
  }
  endCapGeo.dispose();
  rivetGeo.dispose();

  // Status indicator housing on center front face (ensures active nightMode even when tray is hidden)
  const indHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.030 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const indHousing = makeMesh('stand_status_housing', indHousingGeo, matFrame);
  indHousing.position.set(0, L.beamY + 0.024 * S, L.beamD * 0.5 + 0.004 * S);
  animGroup.add(indHousing);
  indHousingGeo.dispose();

  const indLedGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const indLed = makeMesh('stand_status_led', indLedGeo, matLed, false);
  indLed.position.set(0, L.beamY + 0.024 * S, L.beamD * 0.5 + 0.014 * S);
  animGroup.add(indLed);
  indLedGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_stand_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A817';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F0F4F8';
    for (let i = 0; i <= 40; i++) {
      const x = 24 + (i / 40) * (w - 48);
      const tickH = i % 5 === 0 ? 34 : 18;
      ctx2d.fillRect(x - 1, h - 8 - tickH, 2.5, tickH);
    }
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO MITER STAND · MAX 225 KG', w * 0.5, 44, w - 48);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('stand_front_ruler_decal', beamMesh, matRulerDecal, [L.beamW * 0.58, L.beamH * 0.52], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_stand_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A817';
    ctx2d.fillRect(8, 8, w - 16, 26);
    ctx2d.fillStyle = '#15181E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOCK LEGS BEFORE OPERATION', w * 0.5, 27, w - 28);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('QUICK-RELEASE RAIL · EXTENDABLE', w * 0.5, 76, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.16 });
  mountSurfaceDecal('stand_rear_spec_decal', beamMesh, matSpecDecal, [L.beamW * 0.32, L.beamH * 0.56], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Quick-Release Universal Miter Saw Mounting Brackets + Front Lock Lever Pivot
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, L.beamD + 0.036 * S, 0.010 * S, 2, 2.6));
  const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.028 * S, L.bracketBarD, 0.008 * S, 2, 2.6));
  const slotPlateGeo = makeRoundedBox(0.022 * S, 0.008 * S, L.bracketBarD - 0.09 * S, 0.003 * S, 1, 2.8);
  const bumperGeo = makeRoundedBox(0.054 * S, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.4);
  const leverPaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.020 * S, 0.014 * S], [0.020 * S, 0.014 * S], [0.024 * S, -0.056 * S], [0.014 * S, -0.072 * S], [-0.014 * S, -0.072 * S], [-0.024 * S, -0.056 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;

    const saddle = makeMesh(`stand_bracket_saddle_${tag}`, saddleGeo, matFrame);
    saddle.position.set(bx, L.beamTopY + 0.016 * S, 0);
    animGroup.add(saddle);

    const railBar = markNamedPart(makeMesh(`stand_bracket_${tag}`, railBarGeo, matFrame));
    railBar.position.set(bx, L.beamTopY + 0.044 * S, 0);
    animGroup.add(railBar);

    const slotPlate = makeMesh(`stand_bracket_slot_${tag}`, slotPlateGeo, matSteel);
    slotPlate.position.set(bx, L.beamTopY + 0.057 * S, 0);
    animGroup.add(slotPlate);

    const rearBumper = makeMesh(`stand_bracket_bumper_${tag}`, bumperGeo, matRubber);
    rearBumper.position.set(bx, L.beamTopY + 0.044 * S, -L.bracketBarD * 0.5 - 0.006 * S);
    animGroup.add(rearBumper);

    for (const sz of [-0.14 * S, 0.14 * S]) {
      const boltHead = makeMesh(`stand_mount_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, knobGeo, matSteel);
      boltHead.scale.set(0.55, 0.42, 0.55);
      boltHead.position.set(bx, L.beamTopY + 0.054 * S, sz);
      animGroup.add(boltHead);
    }

    if (sx > 0) {
      const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [bx, L.beamTopY + 0.036 * S, L.bracketBarD * 0.5 + 0.004 * S], {
        role: 'lock_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-65, 0] },
        defaultOpenRatio: 0
      }));
      const leverPaddle = makeMesh('stand_lock_lever_l', leverPaddleGeo, matAccent);
      leverPaddle.position.set(0, -0.006 * S, 0.008 * S);
      leverPivot.add(leverPaddle);
    } else {
      const latchR = makeMesh('stand_lock_lever_r', leverPaddleGeo, matAccent);
      latchR.position.set(bx, L.beamTopY + 0.030 * S, L.bracketBarD * 0.5 + 0.012 * S);
      animGroup.add(latchR);
    }
  }
  saddleGeo.dispose();
  railBarGeo.dispose();
  slotPlateGeo.dispose();
  bumperGeo.dispose();
  leverPaddleGeo.dispose();

  // 3. Folding A-Frame Steel Legs (leg_l_pivot on +X, leg_r_pivot on -X)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.062 * S, L.beamD + 0.020 * S, 0.012 * S, 2, 2.6));
  const releaseBtnGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.6);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.040 * S, 0.010 * S],
    [0.032 * S, L.footPadH * 0.72], [0.026 * S, L.footPadH], [0, L.footPadH]
  ], lodSeg(14, 8));
  const legPivots = {};

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mx = sx * L.legMountX;

    const knuckle = makeMesh(`stand_leg_knuckle_${tag}`, knuckleGeo, matFrame);
    knuckle.position.set(mx, L.beamBotY - 0.016 * S, 0);
    animGroup.add(knuckle);

    const releaseBtn = makeMesh(`stand_leg_release_${tag}`, releaseBtnGeo, matAccent);
    releaseBtn.position.set(mx + sx * 0.044 * S, L.beamBotY - 0.020 * S, 0);
    animGroup.add(releaseBtn);

    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${tag}_pivot`, animGroup, [mx, L.legPivotY, 0], {
      role: 'folding_leg',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sx > 0 ? { z: [-85, 0] } : { z: [0, 85] },
      defaultOpenRatio: 0
    }));
    legPivots[tag] = legPivot;

    const footYLocal = -L.legPivotY;
    const legBotYLocal = footYLocal + L.footPadH * 0.72;
    const pFootF = [sx * L.legSplayX, legBotYLocal, L.legSplayZ];
    const pFootB = [sx * L.legSplayX, legBotYLocal, -L.legSplayZ];

    makeStrutBetween(`stand_leg_tube_${tag}_f`, [0, 0.006 * S, 0.048 * S], pFootF, [L.rLeg, L.rLeg * 0.94], matFrame, {
      embed: 0.016 * S, radialSeg: lodSeg(12, 8), parent: legPivot
    });
    makeStrutBetween(`stand_leg_tube_${tag}_b`, [0, 0.006 * S, -0.048 * S], pFootB, [L.rLeg, L.rLeg * 0.94], matFrame, {
      embed: 0.016 * S, radialSeg: lodSeg(12, 8), parent: legPivot
    });

    // Horizontal A-frame spreader bar & upper gusset strut
    const tLow = 0.64;
    const xLow = sx * L.legSplayX * tLow;
    const yLow = legBotYLocal * tLow;
    const zLow = 0.048 * S + (L.legSplayZ - 0.048 * S) * tLow;
    makeStrutBetween(`stand_leg_spreader_${tag}`, [xLow, yLow, -zLow], [xLow, yLow, zLow], L.rBrace, matSteel, {
      embed: 0.012 * S, radialSeg: lodSeg(10, 6), parent: legPivot
    });

    const tHigh = 0.28;
    const xHigh = sx * L.legSplayX * tHigh;
    const yHigh = legBotYLocal * tHigh;
    const zHigh = 0.048 * S + (L.legSplayZ - 0.048 * S) * tHigh;
    makeStrutBetween(`stand_leg_brace_${tag}`, [xHigh, yHigh, -zHigh], [xHigh, yHigh, zHigh], L.rBrace * 0.88, matFrame, {
      embed: 0.012 * S, radialSeg: lodSeg(10, 6), parent: legPivot
    });

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      foot.position.set(sx * L.legSplayX, footYLocal, sz * L.legSplayZ);
      legPivot.add(foot);
    }
  }
  knuckleGeo.dispose();
  releaseBtnGeo.dispose();
  footPadGeo.dispose();

  // 4. Telescopic Outfeed Material Support Arms (arm_l_pivot on +X, arm_r_pivot on -X)
  const extTubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const tPostCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.064 * S, 0.064 * S, 0.009 * S, 2, 2.6));
  const rollerGeo = makeLatheProfile([
    [0, -L.rollerLen * 0.5], [L.rRoller * 0.72, -L.rollerLen * 0.5], [L.rRoller, -L.rollerLen * 0.45],
    [L.rRoller, L.rollerLen * 0.45], [L.rRoller * 0.72, L.rollerLen * 0.5], [0, L.rollerLen * 0.5]
  ], lodSeg(16, 10));
  const stopPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.062 * S, 0.072 * S, 0.004 * S, 1, 2.6));
  const armOffsets = {};

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, animGroup, [sx * L.beamW * 0.5, L.beamY, 0], {
      role: 'outfeed_extension',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: sx > 0 ? { x: [0, L.armMaxExt] } : { x: [-L.armMaxExt, 0] },
      defaultOpenRatio: extensionAmount
    }));
    const armOffset = makeOffsetGroup(armPivot, `arm_${tag}_offset`, { pos: [sx * L.armExtOffset, 0, 0] });
    armOffsets[tag] = armOffset;

    const extTube = makeMesh(`stand_ext_tube_${tag}`, extTubeGeo, matSteel);
    extTube.position.set(sx * (-0.16 * S), 0, 0);
    armOffset.add(extTube);

    const collarX = sx * 0.105 * S;
    const tCollar = makeMesh(`stand_roller_collar_${tag}`, tPostCollarGeo, matFrame);
    tCollar.position.set(collarX, 0, 0);
    armOffset.add(tCollar);

    const heightKnob = makeMesh(`stand_height_knob_${tag}`, knobGeo, matAccent);
    heightKnob.rotation.z = -sx * Math.PI * 0.5;
    heightKnob.position.set(collarX + sx * 0.026 * S, 0, 0);
    armOffset.add(heightKnob);

    // Upright height shaft + twin yoke arms supporting the cylindrical outfeed roller
    makeStrutBetween(`stand_roller_post_${tag}`, [collarX, 0.010 * S, 0], [collarX, L.rollerCenterLocalY - 0.036 * S, 0], 0.014 * S, matSteel, {
      embed: 0.012 * S, radialSeg: lodSeg(10, 6), parent: armOffset
    });
    makeStrutBetween(`stand_roller_yoke_${tag}_f`, [collarX, L.rollerCenterLocalY - 0.042 * S, 0], [collarX, L.rollerCenterLocalY, L.rollerLen * 0.5 + 0.008 * S], 0.010 * S, matFrame, {
      embed: 0.010 * S, radialSeg: lodSeg(8, 6), parent: armOffset
    });
    makeStrutBetween(`stand_roller_yoke_${tag}_b`, [collarX, L.rollerCenterLocalY - 0.042 * S, 0], [collarX, L.rollerCenterLocalY, -L.rollerLen * 0.5 - 0.008 * S], 0.010 * S, matFrame, {
      embed: 0.010 * S, radialSeg: lodSeg(8, 6), parent: armOffset
    });

    const roller = markNamedPart(makeMesh(`stand_roller_${tag}`, rollerGeo, matSteel));
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(collarX, L.rollerCenterLocalY, 0);
    armOffset.add(roller);

    const stopPlate = makeMesh(`stand_work_stop_${tag}`, stopPlateGeo, matAccent);
    stopPlate.position.set(collarX + sx * 0.026 * S, L.rollerCenterLocalY + 0.026 * S, 0);
    armOffset.add(stopPlate);
  }
  extTubeGeo.dispose();
  tPostCollarGeo.dispose();
  rollerGeo.dispose();
  stopPlateGeo.dispose();
  knobGeo.dispose();

  // 5. Optional Heavy-Duty Structure Module: Under-Beam Tool Tray + LED Strip + Transport Wheel Kit + Pull Handle
  if (hasWheelKitAndTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, 0.038 * S, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('stand_tool_tray', trayGeo, matFrame));
    trayMesh.position.set(0, L.trayY, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `stand_tray_hanger_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.trayW * 0.44), L.beamBotY + 0.008 * S, sz * (L.beamD * 0.34)],
          [sx * (L.trayW * 0.44), L.trayY + L.trayH * 0.25, sz * (L.trayD * 0.40)],
          0.008 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }

    // Localized LED work-light bar mounted cleanly under the front tray lip
    const ledBarGeo = makeRoundedBox(L.trayW * 0.56, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
    const ledBar = makeMesh('stand_tray_led_bar', ledBarGeo, matLed, false);
    ledBar.position.set(0, L.trayY - 0.006 * S, L.trayD * 0.5 + 0.006 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();

    // Transport Wheel Kit mounted on the outer right (-X) leg assembly (asymmetric jobsite detail)
    const wheelPivotHost = legPivots.r;
    const axleYLocal = -L.legPivotY + L.rWheel + 0.010 * S;
    const axleXLocal = -L.legSplayX - 0.048 * S;
    makeStrutBetween('stand_wheel_axle', [axleXLocal, axleYLocal, -L.legSplayZ - 0.02 * S], [axleXLocal, axleYLocal, L.legSplayZ + 0.02 * S], 0.012 * S, matSteel, {
      embed: 0.010 * S, radialSeg: lodSeg(10, 6), parent: wheelPivotHost
    });
    makeStrutBetween('stand_wheel_bracket_f', [-L.legSplayX * 0.85, axleYLocal, L.legSplayZ * 0.86], [axleXLocal, axleYLocal, L.legSplayZ * 0.86], 0.014 * S, matFrame, {
      embed: 0.014 * S, radialSeg: 8, parent: wheelPivotHost
    });
    makeStrutBetween('stand_wheel_bracket_b', [-L.legSplayX * 0.85, axleYLocal, -L.legSplayZ * 0.86], [axleXLocal, axleYLocal, -L.legSplayZ * 0.86], 0.014 * S, matFrame, {
      embed: 0.014 * S, radialSeg: 8, parent: wheelPivotHost
    });

    const tireGeo = makeLatheProfile([
      [0, -L.wheelW * 0.5], [L.rWheel * 0.58, -L.wheelW * 0.5], [L.rWheel * 0.92, -L.wheelW * 0.44],
      [L.rWheel, -L.wheelW * 0.25], [L.rWheel, L.wheelW * 0.25], [L.rWheel * 0.92, L.wheelW * 0.44],
      [L.rWheel * 0.58, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], lodSeg(18, 10));
    const hubGeo = makeLatheProfile([
      [0, -L.wheelW * 0.55], [L.rWheel * 0.52, -L.wheelW * 0.55], [L.rWheel * 0.56, -L.wheelW * 0.30],
      [L.rWheel * 0.56, L.wheelW * 0.30], [L.rWheel * 0.52, L.wheelW * 0.55], [0, L.wheelW * 0.55]
    ], lodSeg(14, 8));

    for (const sz of [-1, 1]) {
      const wTag = sz > 0 ? 'f' : 'b';
      const wz = sz * (L.legSplayZ + 0.022 * S);
      const tire = markNamedPart(makeMesh(`stand_wheel_${wTag}`, tireGeo, matRubber));
      tire.rotation.x = Math.PI * 0.5;
      tire.position.set(axleXLocal, axleYLocal, wz);
      wheelPivotHost.add(tire);

      const hub = makeMesh(`stand_wheel_hub_${wTag}`, hubGeo, matPrimary);
      hub.rotation.x = Math.PI * 0.5;
      hub.position.set(axleXLocal, axleYLocal, wz);
      wheelPivotHost.add(hub);
    }
    tireGeo.dispose();
    hubGeo.dispose();

    // Rubberized Tubular Pull Handle on Left (+X) Leg Side for tilting & rolling
    const handlePts = [
      [L.beamW * 0.5 - 0.015 * S, L.beamY - 0.015 * S, -0.048 * S],
      [L.beamW * 0.5 + 0.095 * S, L.beamY - 0.022 * S, -0.048 * S],
      [L.beamW * 0.5 + 0.115 * S, L.beamY - 0.022 * S, 0],
      [L.beamW * 0.5 + 0.095 * S, L.beamY - 0.022 * S, 0.048 * S],
      [L.beamW * 0.5 - 0.015 * S, L.beamY - 0.015 * S, 0.048 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 16, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh('stand_pull_handle', handleGeo, matRubber));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.beamTopY + 0.058 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.trayY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('slot_1', armOffsets.l, [0.105 * S, L.rollerTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', armOffsets.r, [-0.105 * S, L.rollerTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(beamMesh, { name: 'col_stand_beam', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(legPivots.l, { name: 'col_stand_leg_l', type: 'box', parentNode: legPivots.l, layer: 'prop' });
  addAutoCollider(legPivots.r, { name: 'col_stand_leg_r', type: 'box', parentNode: legPivots.r, layer: 'prop' });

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