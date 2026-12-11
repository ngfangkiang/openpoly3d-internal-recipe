// Asset: gunsmithing_vise_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Bench-mounted gunsmithing vise block with prismatic sliding jaw, rotating lead-screw T-handle,
// optional side magnetic parts tray, and optional articulated LED inspection bar.

export const meta = {
  id: 'gunsmithing_vise_block',
  name: 'Gunsmithing Vise Block',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'workstation_clamp', 'prismatic_jaw', 'customizable_colorway'],
  sceneTags: ['workshop', 'crafting', 'vise', 'bench', 'armorer', 'tool', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Between the polymer clamping jaws for securing a workpiece or tool fixture',
    top_stack: 'Flat steel anvil deck at rear of vise casting for resting small tools or gauges',
    slot_1: 'Side magnetic parts tray recess for holding pins, springs, or small fasteners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'armorer_blue',
      options: ['armorer_blue', 'workshop_crimson', 'tactical_slate']
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasMagneticTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorklightBar: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Armorer Blue Bench Vise',
      values: {
        colorway: 'armorer_blue',
        blockWidth: 0.48,
        hasMagneticTray: true,
        hasWorklightBar: true,
        openAmount: 0.25,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Slate Bench Block',
      values: {
        colorway: 'tactical_slate',
        blockWidth: 0.38,
        hasMagneticTray: false,
        hasWorklightBar: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.78
      }
    },
    grand_max: {
      label: 'Heavy Crimson Master Vise',
      values: {
        colorway: 'workshop_crimson',
        blockWidth: 0.62,
        hasMagneticTray: true,
        hasWorklightBar: true,
        openAmount: 0.75,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Bench Worklight Active',
      values: {
        colorway: 'armorer_blue',
        blockWidth: 0.50,
        hasMagneticTray: true,
        hasWorklightBar: true,
        openAmount: 0.45,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Open Tactical Fixture',
      values: {
        colorway: 'tactical_slate',
        blockWidth: 0.56,
        hasMagneticTray: true,
        hasWorklightBar: false,
        openAmount: 0.60,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'armorer_punch_set',
    'bench_torque_wrench',
    'gunsmithing_cleaning_mat',
    'workshop_parts_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['armorer_blue', 'workshop_crimson', 'tactical_slate'], 'armorer_blue');
  const blockWidth = clamp(options.blockWidth, 0.38, 0.62, 0.48);
  const hasMagneticTray = options.hasMagneticTray !== undefined ? Boolean(options.hasMagneticTray) : true;
  const hasWorklightBar = options.hasWorklightBar !== undefined ? Boolean(options.hasWorklightBar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, blockWidth, hasMagneticTray, hasWorklightBar, openAmount, nightMode, scale: scaleVal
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
    armorer_blue:     { cast: '#2C5E8A', polymer: '#2E343E', rubber: '#22262D', steel: '#B8C4D0', brass: '#D4A24C', led: '#00E5FF' },
    workshop_crimson: { cast: '#B83A3A', polymer: '#465842', rubber: '#23272E', steel: '#C2CDD8', brass: '#DCAA4E', led: '#FF9E2C' },
    tactical_slate:   { cast: '#3D444E', polymer: '#D96B27', rubber: '#20242A', steel: '#AEB9C6', brass: '#DFB24D', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.armorer_blue;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);
  const rubberPadH = 0.016 * S;
  const plinthH = 0.048 * S;
  const plinthTopY = rubberPadH + plinthH - 0.004 * S;
  const rPlinth = (blockWidth * 0.48 + 0.04) * S;

  const bodyW = blockWidth * S;
  const bodyH = 0.22 * S;
  const bodyD = 0.24 * S;
  const bodyCenterY = plinthTopY + bodyH * 0.5 - 0.010 * S;
  const fixedCenterZ = -0.13 * S;
  const fixedFrontZ = fixedCenterZ + bodyD * 0.5;
  const fixedBackZ = fixedCenterZ - bodyD * 0.5;

  const jawW = bodyW * 0.96;
  const jawH = 0.20 * S;
  const jawThick = 0.070 * S;
  const jawCenterY = bodyCenterY + 0.022 * S;
  const fixedJawFrontZ = fixedFrontZ + jawThick - 0.012 * S;

  const minJawGap = 0.020 * S;
  const carriageD = 0.105 * S;
  const maxSlide = 0.14 * S;
  const slideRestZ = fixedJawFrontZ + minJawGap + jawThick + carriageD * 0.5 - 0.012 * S;

  const rRod = 0.019 * S;
  const rScrew = 0.022 * S;
  const rodOffsetX = bodyW * 0.30;
  const rodY = bodyCenterY - 0.028 * S;
  const screwY = bodyCenterY - 0.016 * S;
  const tommyHalfLen = 0.112 * S;

  const L = strictLayout({
    S, smooth, rubberPadH, plinthH, plinthTopY, rPlinth,
    bodyW, bodyH, bodyD, bodyCenterY, fixedCenterZ, fixedFrontZ, fixedBackZ,
    jawW, jawH, jawThick, jawCenterY, fixedJawFrontZ,
    minJawGap, carriageD, maxSlide, slideRestZ,
    rRod, rScrew, rodOffsetX, rodY, screwY, tommyHalfLen,
    hasMagneticTray, hasWorklightBar
  });

  const matCast = makeMat('mat_vise_cast', 'primary_surface', {
    color: pal.cast, roughness: 0.44, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPolymer = makeMat('mat_vise_polymer', 'secondary_trim', {
    color: pal.polymer, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_vise_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_vise_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_vise_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_vise_led', 'emissive_core', {
    color: pal.led, roughness: 0.12, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.armorer_blue;
    if (matByName.mat_vise_cast) matByName.mat_vise_cast.color.set(p.cast);
    if (matByName.mat_vise_polymer) matByName.mat_vise_polymer.color.set(p.polymer);
    if (matByName.mat_vise_rubber) matByName.mat_vise_rubber.color.set(p.rubber);
    if (matByName.mat_vise_steel) matByName.mat_vise_steel.color.set(p.steel);
    if (matByName.mat_vise_brass) matByName.mat_vise_brass.color.set(p.brass);
    if (matByName.mat_vise_led) {
      matByName.mat_vise_led.color.set(p.led);
      setDayEmissive(matByName.mat_vise_led, p.led, 0.16);
      setNightEmissive(matByName.mat_vise_led, p.led, 1.45);
    }
  });

  // 1. Anti-slip bench pad + heavy swivel base plinth
  const padGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 1.03, 0], [L.rPlinth * 1.04, L.rubberPadH * 0.5],
    [L.rPlinth * 1.01, L.rubberPadH], [0, L.rubberPadH]
  ], 24);
  const padMesh = markNamedPart(makeMesh('vise_rubber_pad', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.42],
    [L.rPlinth * 0.90, L.plinthH * 0.72], [L.rPlinth * 0.84, L.plinthH], [0, L.plinthH]
  ], 24));
  const plinthMesh = markNamedPart(makeMesh('vise_swivel_plinth', plinthGeo, matCast));
  plinthMesh.position.set(0, L.rubberPadH - 0.004 * S, -0.02 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 bench mounting lugs + hex bolts + 2 brass swivel lock knobs
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.plinthH * 0.62, 0.072 * S, 0.010 * S, 2, L.smooth));
  const boltGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
  ], 6);
  for (const [idx, angDeg] of [42, 138, 222, 318].entries()) {
    const rad = (angDeg * Math.PI) / 180;
    const lx = Math.cos(rad) * (L.rPlinth * 0.96);
    const lz = -0.02 * S + Math.sin(rad) * (L.rPlinth * 0.96);
    const lug = makeMesh(`vise_mount_lug_${idx + 1}`, lugGeo, matCast);
    lug.position.set(lx, L.rubberPadH + L.plinthH * 0.28, lz);
    lug.rotation.y = -rad;
    animGroup.add(lug);

    const bolt = makeMesh(`vise_mount_bolt_${idx + 1}`, boltGeo, matSteel);
    bolt.position.set(lx, L.rubberPadH + L.plinthH * 0.56, lz);
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const lockKnobGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.032 * S],
    [0.020 * S, 0.036 * S], [0.020 * S, 0.056 * S], [0.014 * S, 0.060 * S], [0, 0.060 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`vise_swivel_lock_${sx > 0 ? 'l' : 'r'}`, lockKnobGeo, matBrass);
    knob.rotation.z = -sx * Math.PI * 0.5;
    knob.position.set(sx * (L.rPlinth * 0.84), L.rubberPadH + L.plinthH * 0.62, -0.02 * S);
    animGroup.add(knob);
  }
  lockKnobGeo.dispose();

  // 2. Fixed rear cast-iron housing + rear striking anvil horn
  const fixedBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, 2, L.smooth, 0.94));
  const fixedBody = markNamedPart(makeMesh('vise_fixed_body', fixedBodyGeo, matCast));
  fixedBody.position.set(0, L.bodyCenterY, L.fixedCenterZ);
  animGroup.add(fixedBody);
  fixedBodyGeo.dispose();

  // Integrated rear anvil horn for back-3/4 silhouette interest
  const anvilPts = [
    [-L.bodyW * 0.34, 0], [L.bodyW * 0.34, 0],
    [L.bodyW * 0.24, -0.085 * S], [-L.bodyW * 0.24, -0.085 * S]
  ];
  const anvilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(anvilPts, 0.056 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const anvilMesh = markNamedPart(makeMesh('vise_anvil_horn', anvilGeo, matSteel));
  anvilMesh.position.set(0, L.bodyCenterY + L.bodyH * 0.32, L.fixedBackZ + 0.012 * S);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  // Rear bubble-level indicator housing on anvil deck
  const levelBaseGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.3);
  const levelBase = makeMesh('vise_level_bezel', levelBaseGeo, matBrass);
  levelBase.position.set(0, L.bodyCenterY + L.bodyH * 0.49, L.fixedBackZ - 0.022 * S);
  animGroup.add(levelBase);
  levelBaseGeo.dispose();

  const vialGeo = makeLatheProfile([
    [0, -0.030 * S], [0.007 * S, -0.030 * S], [0.007 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const vialMesh = makeMesh('vise_level_vial', vialGeo, matLed, false);
  vialMesh.rotation.z = Math.PI * 0.5;
  vialMesh.position.set(0, L.bodyCenterY + L.bodyH * 0.54, L.fixedBackZ - 0.022 * S);
  animGroup.add(vialMesh);
  vialGeo.dispose();

  // 3. Fixed polymer vise-block jaw with stepped V-cradle & brass alignment pins
  const jawBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW, L.jawH, L.jawThick, 0.016 * S, 2, L.smooth));
  const fixedJaw = markNamedPart(makeMesh('vise_fixed_jaw_block', jawBlockGeo, matPolymer));
  fixedJaw.position.set(0, L.jawCenterY, L.fixedFrontZ + L.jawThick * 0.5 - 0.012 * S);
  animGroup.add(fixedJaw);

  const cheekPadGeo = makeRoundedBox(L.jawW * 0.28, 0.034 * S, L.jawThick * 0.86, 0.008 * S, 2, 2.3);
  const pinGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.024 * S], [0.006 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const capScrewGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const fCheek = makeMesh(`vise_fixed_cheek_${sx > 0 ? 'l' : 'r'}`, cheekPadGeo, matRubber);
    fCheek.position.set(sx * L.jawW * 0.32, L.jawCenterY + L.jawH * 0.5 + 0.011 * S, L.fixedFrontZ + L.jawThick * 0.5 - 0.012 * S);
    animGroup.add(fCheek);

    const fPin = makeMesh(`vise_fixed_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    fPin.position.set(sx * L.jawW * 0.14, L.jawCenterY + L.jawH * 0.5 - 0.004 * S, L.fixedFrontZ + L.jawThick * 0.5 - 0.012 * S);
    animGroup.add(fPin);

    const fScrew = makeMesh(`vise_fixed_screw_${sx > 0 ? 'l' : 'r'}`, capScrewGeo, matSteel);
    fScrew.rotation.x = -Math.PI * 0.5;
    fScrew.position.set(sx * L.jawW * 0.34, L.jawCenterY, L.fixedBackZ - 0.004 * S);
    animGroup.add(fScrew);
  }

  // 4. Articulated Sliding Front Jaw (prismatic_slide on drawer_jaw_pivot)
  const jawSlidePivot = markNamedPart(mountPivotAtLocal('drawer_jaw_pivot', animGroup, [0, L.bodyCenterY, L.slideRestZ], {
    role: 'jaw_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlide] },
    defaultOpenRatio: openAmount
  }));
  const jawSlideOffset = makeOffsetGroup(jawSlidePivot, 'drawer_jaw_offset', {
    pos: [0, 0, openAmount * L.maxSlide]
  });

  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.98, L.bodyH * 0.94, L.carriageD, 0.020 * S, 2, L.smooth, 0.95));
  const carriageMesh = markNamedPart(makeMesh('vise_sliding_carriage', carriageGeo, matCast));
  jawSlideOffset.add(carriageMesh);
  carriageGeo.dispose();

  const slideJaw = markNamedPart(makeMesh('vise_sliding_jaw_block', jawBlockGeo, matPolymer));
  slideJaw.position.set(0, 0.022 * S, -(L.carriageD * 0.5 + L.jawThick * 0.5 - 0.012 * S));
  jawSlideOffset.add(slideJaw);
  jawBlockGeo.dispose();

  for (const sx of [-1, 1]) {
    const sCheek = makeMesh(`vise_slide_cheek_${sx > 0 ? 'l' : 'r'}`, cheekPadGeo, matRubber);
    sCheek.position.set(sx * L.jawW * 0.32, 0.022 * S + L.jawH * 0.5 + 0.011 * S, -(L.carriageD * 0.5 + L.jawThick * 0.5 - 0.012 * S));
    jawSlideOffset.add(sCheek);

    const sPin = makeMesh(`vise_slide_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    sPin.position.set(sx * L.jawW * 0.14, 0.022 * S + L.jawH * 0.5 - 0.004 * S, -(L.carriageD * 0.5 + L.jawThick * 0.5 - 0.012 * S));
    jawSlideOffset.add(sPin);
  }
  cheekPadGeo.dispose();
  pinGeo.dispose();
  capScrewGeo.dispose();

  // Twin telescoping steel guide rods + brass wiper collars (anchored in sliding carriage, extending into fixed casting)
  const rodLen = L.carriageD * 0.5 + L.jawThick + L.maxSlide + 0.12 * S;
  const rodGeo = makeLatheProfile([
    [0, 0], [L.rRod, 0], [L.rRod, rodLen], [0, rodLen]
  ], 14);
  const wiperGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.48, 0], [L.rRod * 1.48, 0.018 * S], [L.rRod * 1.24, 0.026 * S], [0, 0.026 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const rod = markNamedPart(makeMesh(`vise_guide_rod_${sx > 0 ? 'l' : 'r'}`, rodGeo, matSteel));
    rod.rotation.x = -Math.PI * 0.5;
    rod.position.set(sx * L.rodOffsetX, L.rodY - L.bodyCenterY, 0);
    jawSlideOffset.add(rod);

    const wiper = makeMesh(`vise_guide_wiper_${sx > 0 ? 'l' : 'r'}`, wiperGeo, matBrass);
    wiper.rotation.x = Math.PI * 0.5;
    wiper.position.set(sx * L.rodOffsetX, L.rodY - L.bodyCenterY, L.carriageD * 0.5 - 0.004 * S);
    jawSlideOffset.add(wiper);
  }
  rodGeo.dispose();
  wiperGeo.dispose();

  // Center Acme lead screw + front machined brass thrust collar
  const screwLen = rodLen + 0.04 * S;
  const screwPairs = [[0, 0], [L.rScrew, 0]];
  const threadRings = 9;
  for (let i = 0; i < threadRings; i++) {
    const y0 = (i + 0.2) * (screwLen / threadRings);
    const y1 = (i + 0.55) * (screwLen / threadRings);
    screwPairs.push([L.rScrew * 0.82, y0], [L.rScrew, y1]);
  }
  screwPairs.push([L.rScrew, screwLen], [0, screwLen]);
  const screwGeo = makeLatheProfile(screwPairs, 14);
  const screwMesh = markNamedPart(makeMesh('vise_lead_screw', screwGeo, matSteel));
  screwMesh.rotation.x = -Math.PI * 0.5;
  screwMesh.position.set(0, L.screwY - L.bodyCenterY, L.carriageD * 0.5 + 0.024 * S);
  jawSlideOffset.add(screwMesh);
  screwGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.020 * S],
    [0.036 * S, 0.034 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]
  ], 18));
  const collarMesh = markNamedPart(makeMesh('vise_thrust_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.screwY - L.bodyCenterY, L.carriageD * 0.5 - 0.004 * S);
  jawSlideOffset.add(collarMesh);
  collarGeo.dispose();

  // 5. Rotating Lead-Screw T-Handle (lever_pivot parented to jawSlideOffset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', jawSlideOffset, [0, L.screwY - L.bodyCenterY, L.carriageD * 0.5 + 0.056 * S], {
    role: 'screw_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const leverSpinOffset = makeOffsetGroup(leverPivot, 'lever_spin_offset', {
    rot: [0, 0, -openAmount * Math.PI * 2.5]
  });

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.026 * S, -0.022 * S], [0.029 * S, 0],
    [0.024 * S, 0.024 * S], [0.015 * S, 0.030 * S], [0, 0.030 * S]
  ], 16);
  const hubMesh = makeMesh('vise_handle_hub', hubGeo, matSteel);
  hubMesh.rotation.x = Math.PI * 0.5;
  leverSpinOffset.add(hubMesh);
  hubGeo.dispose();

  const barGeo = makeLatheProfile([
    [0, -L.tommyHalfLen], [0.011 * S, -L.tommyHalfLen],
    [0.011 * S, L.tommyHalfLen], [0, L.tommyHalfLen]
  ], 12);
  const barMesh = markNamedPart(makeMesh('vise_tommy_bar', barGeo, matSteel));
  barMesh.rotation.z = Math.PI * 0.5;
  leverSpinOffset.add(barMesh);
  barGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.021 * S, 0.014 * S], [0.017 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`vise_handle_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * (L.tommyHalfLen - 0.008 * S), 0, 0);
    leverSpinOffset.add(cap);
  }
  endCapGeo.dispose();

  // 6. High-contrast Decals (Front Spec Plate, Top Scale, Rear Serial Plate)
  const matSpecDecal = makeCanvasDecal('mat_vise_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARMORER VISE', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('BLOCK · 45 N·m', w * 0.5, 86, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('vise_side_plate', fixedBody, matSpecDecal, [0.16 * S, 0.072 * S], {
    face: '-x',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matScaleDecal = makeCanvasDecal('mat_vise_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF3F7';
    for (let i = 0; i <= 16; i++) {
      const x = 18 + i * ((w - 36) / 16);
      const tickH = i % 4 === 0 ? 28 : 16;
      ctx2d.fillRect(x - 1.5, h - 8 - tickH, 3, tickH);
    }
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0    25    50    75 mm', w * 0.5, 28, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.22 });

  mountSurfaceDecal('vise_top_scale', fixedBody, matScaleDecal, [L.bodyW * 0.68, 0.056 * S], {
    face: '+y',
    offsetUV: [0, 0.020 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Structure 1: Side Magnetic Parts Tray + Brass Punches
  const trayW = 0.145 * S;
  const trayH = 0.044 * S;
  const trayD = 0.21 * S;
  const trayX = L.bodyW * 0.5 + trayW * 0.5 + 0.016 * S;
  const trayY = L.bodyCenterY - 0.028 * S;

  if (L.hasMagneticTray) {
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, trayH * 0.68, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('vise_magnetic_tray', trayGeo, matCast));
    trayMesh.position.set(trayX, trayY, L.fixedCenterZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const linerGeo = makeRoundedBox(trayW - 0.042 * S, 0.008 * S, trayD - 0.042 * S, 0.003 * S, 1, 2.2);
    const liner = makeMesh('vise_tray_liner', linerGeo, matRubber);
    liner.position.set(trayX, trayY - trayH * 0.14, L.fixedCenterZ);
    animGroup.add(liner);
    linerGeo.dispose();

    for (const sz of [-0.055 * S, 0.055 * S]) {
      makeStrutBetween(
        `vise_tray_bracket_${sz > 0 ? 'f' : 'b'}`,
        [L.bodyW * 0.5 - 0.014 * S, trayY - 0.012 * S, L.fixedCenterZ + sz],
        [trayX - trayW * 0.5 + 0.014 * S, trayY - 0.006 * S, L.fixedCenterZ + sz],
        0.012 * S,
        matSteel,
        { embed: 0.010 * S, parent: animGroup }
      );
    }

    // Brass drift punches resting inside magnetic tray
    const punchGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.009 * S, 0.068 * S],
      [0.005 * S, 0.088 * S], [0.004 * S, 0.130 * S], [0, 0.130 * S]
    ], 10);
    for (const [pIdx, pxOff, rotY] of [[1, -0.022 * S, 0.06], [2, 0.018 * S, -0.08]]) {
      const punch = makeMesh(`vise_brass_punch_${pIdx}`, punchGeo, matBrass);
      punch.rotation.set(Math.PI * 0.5, rotY, 0);
      punch.position.set(trayX + pxOff, trayY - trayH * 0.02, L.fixedCenterZ - 0.062 * S);
      animGroup.add(punch);
    }
    punchGeo.dispose();
  }

  // 8. Optional Structure 2: Overhead Articulated LED Inspection Bar
  if (L.hasWorklightBar) {
    const postX = -L.bodyW * 0.38;
    const postZ = L.fixedBackZ + 0.032 * S;
    const postBaseY = L.bodyCenterY + L.bodyH * 0.44;

    const mountCollarGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const mountCollar = makeMesh('vise_lamp_base_collar', mountCollarGeo, matBrass);
    mountCollar.position.set(postX, postBaseY - 0.006 * S, postZ);
    animGroup.add(mountCollar);
    mountCollarGeo.dispose();

    const armPts = [
      [postX, postBaseY + 0.010 * S, postZ],
      [postX, postBaseY + 0.16 * S, postZ - 0.02 * S],
      [postX * 0.65, postBaseY + 0.25 * S, L.fixedFrontZ + 0.01 * S],
      [0, postBaseY + 0.27 * S, L.fixedJawFrontZ + 0.025 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.010 * S], 18, 10);
    const armMesh = markNamedPart(makeMesh('vise_lamp_gooseneck', armGeo, matSteel));
    animGroup.add(armMesh);
    armGeo.dispose();

    const headW = 0.18 * S;
    const headH = 0.030 * S;
    const headD = 0.056 * S;
    const lampHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(headW, headH, headD, 0.009 * S, 2, L.smooth));
    const lampHead = markNamedPart(makeMesh('vise_lamp_head', lampHeadGeo, matCast));
    lampHead.position.set(0, postBaseY + 0.268 * S, L.fixedJawFrontZ + 0.034 * S);
    lampHead.rotation.x = 0.14;
    animGroup.add(lampHead);
    lampHeadGeo.dispose();

    const ledStripGeo = makeRoundedBox(headW * 0.82, 0.008 * S, headD * 0.56, 0.003 * S, 1, 2.2);
    const ledStrip = makeMesh('vise_lamp_led_strip', ledStripGeo, matLed, false);
    ledStrip.position.set(0, postBaseY + 0.253 * S, L.fixedJawFrontZ + 0.036 * S);
    ledStrip.rotation.x = 0.14;
    animGroup.add(ledStrip);
    ledStripGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  const clampGapCenterZ = L.fixedJawFrontZ + (L.minJawGap + openAmount * L.maxSlide) * 0.5;
  addSocket('interior_socket', animGroup, [0, L.jawCenterY + 0.02 * S, clampGapCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyCenterY + L.bodyH * 0.5, L.fixedCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [trayX, trayY + 0.008 * S, L.fixedCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_vise_block_body',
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