// Asset: miter_saw_stand | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Folding industrial miter saw stand with telescoping roller outfeed arms, quick-release rails, tray, and LED task lamp.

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
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'workstation_surface', 'extendable_arms', 'customizable_colorway'],
  sceneTags: ['workshop', 'carpentry', 'miter_saw', 'stand', 'crafting', 'tool_bench', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the quick-release mounting rails for a miter saw or lumber workpiece',
    slot_1: 'Left telescoping roller support surface for long board outfeed',
    slot_2: 'Right telescoping roller support surface for long board infeed',
    interior_socket: 'Under-beam slide-out steel tray for spare blades, clamps, and fasteners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dewalt_yellow',
      options: ['dewalt_yellow', 'workshop_teal', 'forge_crimson']
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasTransportWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorkLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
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
      label: 'Jobsite Yellow Stand',
      values: { colorway: 'dewalt_yellow', standWidth: 1.24, hasTransportWheels: true, hasWorkLight: true, extendAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Benchtop Stand',
      values: { colorway: 'workshop_teal', standWidth: 0.95, hasTransportWheels: false, hasWorkLight: false, extendAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Pro Outfeed Rig',
      values: { colorway: 'forge_crimson', standWidth: 1.55, hasTransportWheels: true, hasWorkLight: true, extendAmount: 0.95, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shop Illuminated',
      values: { colorway: 'workshop_teal', standWidth: 1.30, hasTransportWheels: true, hasWorkLight: true, extendAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stationary Wide Outfeed',
      values: { colorway: 'forge_crimson', standWidth: 1.15, hasTransportWheels: false, hasWorkLight: true, extendAmount: 0.80, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'compound_miter_saw',
    'rolling_tool_chest',
    'sawhorse_pair',
    'portable_dust_extractor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dewalt_yellow', 'workshop_teal', 'forge_crimson'], 'dewalt_yellow');
  const standWidth = clamp(options.standWidth, 0.95, 1.55, 1.24);
  const hasTransportWheels = options.hasTransportWheels !== undefined ? Boolean(options.hasTransportWheels) : true;
  const hasWorkLight = options.hasWorkLight !== undefined ? Boolean(options.hasWorkLight) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, standWidth, hasTransportWheels, hasWorkLight, extendAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    dewalt_yellow: { paint: '#E8A825', darkSteel: '#2F3640', chrome: '#C2CDD8', rubber: '#262A30', accent: '#FF6B1A', led: '#FFF4D6' },
    workshop_teal: { paint: '#1F8A8C', darkSteel: '#2B323C', chrome: '#C4CFD9', rubber: '#252930', accent: '#FFB020', led: '#E0F7FF' },
    forge_crimson: { paint: '#C2383A', darkSteel: '#2C313A', chrome: '#BCC7D3', rubber: '#24282E', accent: '#F2B83B', led: '#FFF2CC' }
  };
  const pal = PALETTES[colorway] || PALETTES.dewalt_yellow;

  const S = scaleVal;
  const beamW = standWidth * S;
  const beamH = 0.092 * S;
  const beamD = 0.145 * S;
  const beamCenterY = 0.76 * S;
  const beamTopY = beamCenterY + beamH * 0.5;
  const beamBotY = beamCenterY - beamH * 0.5;
  const footH = 0.032 * S;
  const legTopX = beamW * 0.5 - 0.13 * S;
  const legTopZ = beamD * 0.32;
  const legBotX = beamW * 0.5 + 0.05 * S;
  const legBotZ = 0.31 * S;
  const rLeg = 0.022 * S;
  const rBrace = 0.014 * S;
  const railW = 0.072 * S;
  const railH = 0.044 * S;
  const railD = 0.48 * S;
  const railSpacingX = Math.min(beamW * 0.27, 0.34 * S);
  const extMax = 0.44 * S;
  const extSlide = extendAmount * extMax;
  const extBarLen = 0.56 * S;
  const extBarH = 0.046 * S;
  const extBarD = 0.052 * S;
  const rollerTopY = beamTopY + railH + 0.048 * S;
  const rRoller = 0.024 * S;
  const rWheel = 0.095 * S;
  const wheelThick = 0.044 * S;
  const trayW = Math.min(beamW * 0.42, 0.44 * S);
  const trayH = 0.058 * S;
  const trayD = 0.24 * S;
  const trayY = beamBotY - 0.068 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, beamW, beamH, beamD, beamCenterY, beamTopY, beamBotY, footH,
    legTopX, legTopZ, legBotX, legBotZ, rLeg, rBrace,
    railW, railH, railD, railSpacingX,
    extMax, extSlide, extBarLen, extBarH, extBarD, rollerTopY, rRoller,
    rWheel, wheelThick, trayW, trayH, trayD, trayY, smooth,
    hasTransportWheels, hasWorkLight
  });

  const matPaint = makeMat('mat_stand_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.35,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_stand_steel_dark', 'secondary_trim', {
    color: pal.darkSteel, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_stand_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.34, metalness: 0.22
  });
  const matLed = makeMat('mat_stand_led', 'emissive_core', {
    color: pal.led, roughness: 0.12, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dewalt_yellow;
    if (matByName.mat_stand_paint) matByName.mat_stand_paint.color.set(p.paint);
    if (matByName.mat_stand_steel_dark) matByName.mat_stand_steel_dark.color.set(p.darkSteel);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_stand_accent) matByName.mat_stand_accent.color.set(p.accent);
    if (matByName.mat_stand_led) {
      matByName.mat_stand_led.color.set(p.led);
      setDayEmissive(matByName.mat_stand_led, p.led, 0.16);
      setNightEmissive(matByName.mat_stand_led, p.led, 1.55);
    }
  });

  // 1. Main Horizontal Spine Beam & End Collars
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.014 * S, 2, L.smooth));
  const beamMesh = markNamedPart(makeMesh('stand_main_beam', beamGeo, matPaint));
  beamMesh.position.set(0, L.beamCenterY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.beamH + 0.018 * S, L.beamD + 0.018 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`beam_end_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matDarkSteel);
    collar.position.set(sx * (L.beamW * 0.5 - 0.018 * S), L.beamCenterY, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // Front Measurement Scale & Brand Spec Plate Decal
  const matRulerDecal = makeCanvasDecal('mat_beam_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F0F4F8';
    for (let i = 0; i <= 32; i++) {
      const tx = 20 + (i / 32) * (w - 40);
      const tickH = i % 4 === 0 ? 28 : (i % 2 === 0 ? 18 : 11);
      ctx2d.fillRect(tx - 1.5, 8, 3, tickH);
    }
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillText('PRO MITER STAND · MAX 225 KG', w * 0.5, h - 22, w - 36);
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('beam_front_ruler', beamMesh, matRulerDecal, [Math.min(L.beamW * 0.62, 0.72 * S), L.beamH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front status indicator lamp on beam center bezel
  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const statusBezel = makeMesh('beam_status_bezel', statusBezelGeo, matDarkSteel);
  statusBezel.position.set(L.beamW * 0.36, L.beamCenterY, L.beamD * 0.5 + 0.005 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const statusLed = makeMesh('beam_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(L.beamW * 0.36, L.beamCenterY, L.beamD * 0.5 + 0.011 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Rear cord-wrap hooks (for back_34 detail)
  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.058 * S, 0.036 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`rear_cord_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matDarkSteel);
    hook.position.set(sx * (L.beamW * 0.26), L.beamCenterY - 0.006 * S, -(L.beamD * 0.5 + 0.014 * S));
    animGroup.add(hook);
  }
  hookGeo.dispose();

  // 2. Folding A-Frame Legs, Cast Knuckles, Crossbars & Rubber Leveling Feet
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, L.beamD + 0.014 * S, 0.012 * S, 2, 2.4));
  const footGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.012 * S], [0.028 * S, L.footH], [0, L.footH]
  ], 14);
  const lockPinGeo = makeLatheProfile([
    [0, -0.012 * S], [0.016 * S, -0.012 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const knuckle = markNamedPart(makeMesh(`leg_knuckle_${sideTag}`, knuckleGeo, matDarkSteel));
    knuckle.position.set(sx * L.legTopX, L.beamBotY - 0.016 * S, 0);
    animGroup.add(knuckle);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const pTop = [sx * L.legTopX, L.beamBotY - 0.016 * S, sz * L.legTopZ];
      const pBot = [sx * L.legBotX, L.footH * 0.65, sz * L.legBotZ];
      makeStrutBetween(`stand_leg_${sideTag}_${fbTag}`, pTop, pBot, [L.rLeg, L.rLeg * 0.92], matDarkSteel, {
        embed: 0.018 * S, radialSeg: 12, parent: animGroup
      });

      const foot = makeMesh(`stand_foot_${sideTag}_${fbTag}`, footGeo, matRubber);
      foot.position.set(sx * L.legBotX, 0, sz * L.legBotZ);
      animGroup.add(foot);

      // Diagonal folding strut from mid-leg to underside of beam
      const midX = sx * (L.legTopX * 0.45 + L.legBotX * 0.55);
      const midY = (L.beamBotY + L.footH) * 0.48;
      const midZ = sz * (L.legTopZ * 0.45 + L.legBotZ * 0.55);
      makeStrutBetween(`leg_brace_${sideTag}_${fbTag}`, [midX, midY, midZ], [sx * (L.legTopX - 0.14 * S), L.beamBotY - 0.008 * S, sz * (L.beamD * 0.25)], L.rBrace, matChrome, {
        embed: 0.016 * S, radialSeg: 8, parent: animGroup
      });
    }

    // Side A-frame lower horizontal tie bar
    const tieY = L.footH + 0.21 * S;
    const tieT = (tieY - L.footH) / (L.beamBotY - L.footH);
    const tieX = sx * (L.legBotX * (1 - tieT) + L.legTopX * tieT);
    const tieZ = L.legBotZ * (1 - tieT) + L.legTopZ * tieT;
    makeStrutBetween(`leg_tie_bar_${sideTag}`, [tieX, tieY, -tieZ], [tieX, tieY, tieZ], L.rBrace * 1.1, matDarkSteel, {
      embed: 0.018 * S, radialSeg: 10, parent: animGroup
    });

    // Side spring-release button on knuckle
    const pin = makeMesh(`leg_release_pin_${sideTag}`, lockPinGeo, matAccent);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(sx * L.legTopX, L.beamBotY - 0.016 * S, L.beamD * 0.5 + 0.014 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose(); footGeo.dispose(); lockPinGeo.dispose();

  // 3. Dual Quick-Release Miter Saw Mounting Rails & Articulated Cam Lever
  const railGeo = makeRecessedPanel(L.railW, L.railH, L.railD, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const padGeo = makeRoundedBox(L.railW * 0.78, 0.010 * S, 0.068 * S, 0.003 * S, 1, 2.2);
  const wingBoltGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S], [0.020 * S, 0.028 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const rTag = sx > 0 ? 'l' : 'r';
    const rx = sx * L.railSpacingX;
    const rail = markNamedPart(makeMesh(`mount_rail_${rTag}`, railGeo, matDarkSteel));
    rail.position.set(rx, L.beamTopY + L.railH * 0.5 - 0.006 * S, 0);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`rail_pad_${rTag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(rx, L.beamTopY + L.railH - 0.002 * S, sz * (L.railD * 0.34));
      animGroup.add(pad);

      const bolt = makeMesh(`rail_bolt_${rTag}_${sz > 0 ? 'f' : 'b'}`, wingBoltGeo, matChrome);
      bolt.position.set(rx, L.beamTopY + L.railH - 0.004 * S, sz * (L.railD * 0.16));
      animGroup.add(bolt);
    }
  }
  railGeo.dispose(); padGeo.dispose(); wingBoltGeo.dispose();

  // Articulated Quick-Release Cam Lever on Front-Right Mounting Rail
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.railSpacingX, L.beamTopY + L.railH * 0.38, L.railD * 0.5], {
    role: 'cam_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: 0.2
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_cam_offset', { rot: [-0.22, 0, 0] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.088 * S, 0.006 * S, 1, 2.4));
  const leverArm = makeMesh('rail_cam_lever_arm', leverArmGeo, matAccent);
  leverArm.position.set(0, 0, 0.038 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  // Static twin cam lever on Front-Left rail
  const leverLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.088 * S, 0.006 * S, 1, 2.4));
  const leverL = makeMesh('rail_cam_lever_l', leverLGeo, matAccent);
  leverL.position.set(L.railSpacingX, L.beamTopY + L.railH * 0.38, L.railD * 0.5 + 0.036 * S);
  animGroup.add(leverL);
  leverLGeo.dispose();

  // 4. Telescoping Outfeed Extension Arms (Left +X & Right -X Prismatic Slides)
  const extBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.extBarLen, L.extBarH, L.extBarD, 0.008 * S, 1, 2.5));
  const rollerGeo = makeLatheProfile([
    [0, -0.145 * S], [L.rRoller * 0.85, -0.145 * S], [L.rRoller, -0.132 * S],
    [L.rRoller, 0.132 * S], [L.rRoller * 0.85, 0.145 * S], [0, 0.145 * S]
  ], 16);
  const rollerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.32 * S, 0.006 * S, 1, 2.4));
  const workStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.24 * S, 0.004 * S, 1, 2.4));
  const starKnobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0.024 * S, 0.022 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]
  ], 8);

  const extOffsets = {};
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pivotName = `extension_${tag}_pivot`;
    const basePivotX = sx * (L.beamW * 0.5);
    const extPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [basePivotX, L.beamCenterY, 0], {
      role: 'outfeed_extension_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: sx > 0 ? { x: [0, L.extMax] } : { x: [-L.extMax, 0] },
      defaultOpenRatio: extendAmount
    }));
    const extOffset = makeOffsetGroup(extPivot, `ext_${tag}_offset`, { pos: [sx * L.extSlide, 0, 0] });
    extOffsets[tag] = extOffset;

    // Horizontal telescoping bar (embedded inside main beam even at full extension)
    const bar = markNamedPart(makeMesh(`ext_bar_${tag}`, extBarGeo, matChrome));
    bar.position.set(sx * (0.04 * S - L.extBarLen * 0.5 + 0.08 * S), 0, 0);
    extOffset.add(bar);

    // Outer T-post riser & locking knob
    const postX = sx * 0.105 * S;
    const postTopY = L.rollerTopY - L.beamCenterY - L.rRoller;
    makeStrutBetween(`ext_riser_${tag}`, [postX, -0.015 * S, 0], [postX, postTopY, 0], 0.017 * S, matDarkSteel, {
      embed: 0.015 * S, radialSeg: 10, parent: extOffset
    });

    const knob = makeMesh(`ext_lock_knob_${tag}`, starKnobGeo, matAccent);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(postX, 0.028 * S, 0.022 * S);
    extOffset.add(knob);

    // Roller cradle bracket + chrome outfeed roller + flip-up work stop
    const cradle = makeMesh(`ext_cradle_${tag}`, rollerBracketGeo, matDarkSteel);
    cradle.position.set(postX, postTopY - 0.016 * S, 0);
    extOffset.add(cradle);

    const roller = markNamedPart(makeMesh(`ext_roller_${tag}`, rollerGeo, matChrome));
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(postX, postTopY + L.rRoller * 0.62, 0);
    extOffset.add(roller);

    const stopPlate = makeMesh(`ext_work_stop_${tag}`, workStopGeo, matPaint);
    stopPlate.position.set(postX + sx * 0.028 * S, postTopY + 0.036 * S, 0);
    extOffset.add(stopPlate);
  }
  extBarGeo.dispose(); rollerGeo.dispose(); rollerBracketGeo.dispose(); workStopGeo.dispose(); starKnobGeo.dispose();

  // 5. Under-Beam Slide-Out Hardware Tray (drawer_tray_pivot) + Spare Saw Blade
  const hangerGeo = makeRoundedBox(0.022 * S, 0.072 * S, L.trayD * 0.82, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const hanger = makeMesh(`tray_hanger_${sx > 0 ? 'l' : 'r'}`, hangerGeo, matDarkSteel);
    hanger.position.set(sx * (L.trayW * 0.5 + 0.010 * S), L.beamBotY - 0.030 * S, 0);
    animGroup.add(hanger);
  }
  hangerGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.18 * S] },
    defaultOpenRatio: 0
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, 0] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('hardware_tray_box', trayGeo, matDarkSteel));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const pullGeo = makeRoundedBox(0.095 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const pullHandle = makeMesh('hardware_tray_pull', pullGeo, matAccent);
  pullHandle.position.set(0, 0, L.trayD * 0.5 + 0.010 * S);
  drawerOffset.add(pullHandle);
  pullGeo.dispose();

  // Spare carbide circular saw blade resting flat inside tray
  const bladePts = makeCogPoints(20, 0.076 * S, 0.068 * S, 0.45);
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.005 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 }));
  const bladeMesh = makeMesh('spare_saw_blade', bladeGeo, matChrome);
  bladeMesh.position.set(-L.trayW * 0.18, -L.trayH * 0.14, 0.01 * S);
  drawerOffset.add(bladeMesh);
  bladeGeo.dispose();

  const tapeGeo = makeRoundedBox(0.064 * S, 0.032 * S, 0.064 * S, 0.010 * S, 1, 2.2);
  const tapeMesh = makeMesh('tray_tape_measure', tapeGeo, matPaint);
  tapeMesh.position.set(L.trayW * 0.22, -L.trayH * 0.02, -0.012 * S);
  tapeMesh.rotation.y = 0.28;
  drawerOffset.add(tapeMesh);
  tapeGeo.dispose();

  // 6. Optional Structure: Heavy-Duty Transport Wheels (+X side) & Pull Handle (-X side)
  if (L.hasTransportWheels) {
    const wheelY = L.rWheel + 0.014 * S;
    const wheelX = L.legBotX + 0.048 * S;
    const axleZSpan = L.legBotZ + 0.045 * S;

    makeStrutBetween('transport_axle_shaft', [wheelX, wheelY, -axleZSpan], [wheelX, wheelY, axleZSpan], 0.013 * S, matChrome, {
      embed: 0.010 * S, radialSeg: 10, parent: animGroup
    });

    // Twin brackets tying axle cleanly to the left A-frame legs
    const wheelT = (wheelY - L.footH) / (L.beamBotY - L.footH);
    const legAtWheelX = L.legBotX * (1 - wheelT) + L.legTopX * wheelT;
    const legAtWheelZ = L.legBotZ * (1 - wheelT) + L.legTopZ * wheelT;
    for (const sz of [-1, 1]) {
      makeStrutBetween(`wheel_bracket_${sz > 0 ? 'f' : 'b'}`, [legAtWheelX, wheelY, sz * legAtWheelZ], [wheelX, wheelY, sz * legAtWheelZ], 0.014 * S, matDarkSteel, {
        embed: 0.016 * S, radialSeg: 8, parent: animGroup
      });
    }

    const tireGeo = makeLatheProfile([
      [0, -L.wheelThick * 0.5], [L.rWheel * 0.62, -L.wheelThick * 0.5],
      [L.rWheel, -L.wheelThick * 0.36], [L.rWheel, L.wheelThick * 0.36],
      [L.rWheel * 0.62, L.wheelThick * 0.5], [0, L.wheelThick * 0.5]
    ], 18);
    const hubGeo = makeLatheProfile([
      [0, -L.wheelThick * 0.54], [L.rWheel * 0.54, -L.wheelThick * 0.54],
      [L.rWheel * 0.58, 0], [L.rWheel * 0.54, L.wheelThick * 0.54], [0, L.wheelThick * 0.54]
    ], 14);

    for (const sz of [-1, 1]) {
      const wTag = sz > 0 ? 'f' : 'b';
      const wz = sz * (L.legBotZ + 0.042 * S);
      const tire = markNamedPart(makeMesh(`transport_wheel_tire_${wTag}`, tireGeo, matRubber));
      tire.rotation.x = Math.PI * 0.5;
      tire.position.set(wheelX, wheelY, wz);
      animGroup.add(tire);

      const hub = makeMesh(`transport_wheel_hub_${wTag}`, hubGeo, matPaint);
      hub.rotation.x = Math.PI * 0.5;
      hub.position.set(wheelX, wheelY, wz);
      animGroup.add(hub);
    }
    tireGeo.dispose(); hubGeo.dispose();

    // Padded transport pull-handle on opposite (-X) underside of beam
    const handleX = -(L.beamW * 0.5 - 0.02 * S);
    const handlePts = [
      [handleX, L.beamBotY + 0.01 * S, -0.055 * S],
      [handleX - 0.095 * S, L.beamBotY - 0.045 * S, -0.055 * S],
      [handleX - 0.095 * S, L.beamBotY - 0.045 * S, 0.055 * S],
      [handleX, L.beamBotY + 0.01 * S, 0.055 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 10, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('transport_pull_handle', handleGeo, matRubber));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 7. Optional Structure: Clip-On Gooseneck LED Task Work Light
  if (L.hasWorkLight) {
    const clampX = -L.beamW * 0.34;
    const clampZ = -(L.beamD * 0.5);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.4));
    const clampMesh = makeMesh('worklight_clamp', clampGeo, matDarkSteel);
    clampMesh.position.set(clampX, L.beamTopY + 0.014 * S, clampZ - 0.006 * S);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const neckPts = [
      [clampX, L.beamTopY + 0.032 * S, clampZ - 0.006 * S],
      [clampX - 0.03 * S, L.beamTopY + 0.24 * S, clampZ - 0.06 * S],
      [clampX + 0.02 * S, L.beamTopY + 0.42 * S, clampZ + 0.02 * S],
      [clampX + 0.05 * S, L.beamTopY + 0.44 * S, clampZ + 0.14 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.010 * S], 18, 10, { capEnds: true });
    const neckMesh = makeMesh('worklight_gooseneck', neckGeo, matDarkSteel);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const headPos = [clampX + 0.05 * S, L.beamTopY + 0.43 * S, clampZ + 0.17 * S];
    const lampHeadGeo = makeRecessedPanel(0.11 * S, 0.042 * S, 0.072 * S, 0.012 * S, 0.016 * S, 0.006 * S, { upAxis: '-y' });
    const lampHead = markNamedPart(makeMesh('worklight_head', lampHeadGeo, matPaint));
    lampHead.position.set(headPos[0], headPos[1], headPos[2]);
    lampHead.rotation.x = 0.28;
    animGroup.add(lampHead);
    lampHeadGeo.dispose();

    const lensGeo = makeRoundedBox(0.082 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.2);
    const lensMesh = makeMesh('worklight_led_lens', lensGeo, matLed, false);
    lensMesh.position.set(headPos[0], headPos[1] - 0.014 * S, headPos[2] + 0.004 * S);
    lensMesh.rotation.x = 0.28;
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.beamTopY + L.railH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', extOffsets.l, [0.105 * S, L.rollerTopY - L.beamCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', extOffsets.r, [-0.105 * S, L.rollerTopY - L.beamCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(extOffsets.l, {
    name: 'col_ext_arm_l',
    type: 'box',
    parentNode: extOffsets.l,
    layer: 'mechanism'
  });
  addAutoCollider(extOffsets.r, {
    name: 'col_ext_arm_r',
    type: 'box',
    parentNode: extOffsets.r,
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