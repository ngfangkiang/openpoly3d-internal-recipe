// Asset: mop | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mop',
  name: 'Stylized Cleaning Mop',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['cleaning', 'mop', 'janitor', 'utility', 'tool', 'prop', 'household'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Mop head center for suds, sparkle, or water-drip VFX',
    top_stack: 'Top hanging loop anchor for hooks or status markers',
    grip_main: 'Upper handle grip center for character tool attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_oak',
      options: ['classic_oak', 'janitor_blue', 'studio_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasWringerSleeve: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Oak Wringer Mop',
      values: { colorway: 'classic_oak', accentColor: '', handleHeight: 1.38, hasWringerSleeve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classic String Mop',
      values: { colorway: 'studio_mint', accentColor: '', handleHeight: 1.10, hasWringerSleeve: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy-Duty Janitor Mop',
      values: { colorway: 'janitor_blue', accentColor: '', handleHeight: 1.65, hasWringerSleeve: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV-Sanitize Active Mop',
      values: { colorway: 'janitor_blue', accentColor: '#00E5FF', handleHeight: 1.42, hasWringerSleeve: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Traditional Clamp Mop',
      values: { colorway: 'classic_oak', accentColor: '#FF9E2C', handleHeight: 1.30, hasWringerSleeve: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mop_wringer_bucket',
    'wooden_push_broom',
    'wet_floor_caution_sign',
    'cleaning_spray_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_oak', 'janitor_blue', 'studio_mint'], 'classic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 1.10, 1.65, 1.38);
  const hasWringerSleeve = options.hasWringerSleeve !== undefined ? Boolean(options.hasWringerSleeve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasWringerSleeve, openAmount, nightMode, scale: scaleVal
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
    classic_oak:  { handle: '#9C6B3F', trim: '#C93B4B', metal: '#B8C4D0', darkMetal: '#3A414A', yarn: '#F5EFE2', yarnShade: '#DFD4BE', grip: '#3A414A', led: '#FF9E2C' },
    janitor_blue: { handle: '#2F6FD6', trim: '#E6B84C', metal: '#C4CFD9', darkMetal: '#2E343E', yarn: '#EEF5FB', yarnShade: '#C8DCEB', grip: '#2B313B', led: '#00E5FF' },
    studio_mint:  { handle: '#4AA88C', trim: '#F2A65A', metal: '#D4A24C', darkMetal: '#3E4652', yarn: '#FFF6E5', yarnShade: '#E6D8C3', grip: '#44505C', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_oak;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const headH = 0.21 * S;
  const rHeadBase = 0.165 * S;
  const rHeadTop = 0.056 * S;
  const clampY = headH - 0.012 * S;
  const clampH = 0.072 * S;
  const clampTopY = clampY + clampH;
  const rShaft = 0.020 * S;
  const totalH = handleHeight * S;
  const handleTopY = totalH - 0.048 * S;
  const collarY = clampTopY + (handleTopY - clampTopY) * 0.42;
  const gripStartY = handleTopY - 0.24 * S;
  const gripMidY = (gripStartY + handleTopY) * 0.5;
  const leverY = clampTopY + (hasWringerSleeve ? 0.155 * S : 0.018 * S);
  const leverZ = rShaft + 0.026 * S;
  const wringerY = clampTopY + 0.028 * S;

  const L = strictLayout({
    S, headH, rHeadBase, rHeadTop, clampY, clampH, clampTopY,
    rShaft, totalH, handleTopY, collarY, gripStartY, gripMidY,
    leverY, leverZ, wringerY, hasWringerSleeve
  });

  const isWoodHandle = colorway === 'classic_oak';
  const matHandle = makeMat('mat_mop_handle', isWoodHandle ? 'wood_natural' : 'primary_surface', {
    color: pal.handle,
    roughness: isWoodHandle ? 0.72 : 0.44,
    metalness: isWoodHandle ? 0.02 : 0.12,
    microTexture: isWoodHandle,
    microKind: isWoodHandle ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_mop_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.08,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_mop_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_mop_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matYarn = makeMat('mat_mop_yarn', 'cloth_accent', {
    color: pal.yarn,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matYarnShade = makeMat('mat_mop_yarn_shade', 'cloth_accent', {
    color: pal.yarnShade,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGrip = makeMat('mat_mop_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_mop_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mop_handle) matByName.mat_mop_handle.color.set(p.handle);
    if (matByName.mat_mop_trim) matByName.mat_mop_trim.color.set(p.trim);
    if (matByName.mat_mop_metal) matByName.mat_mop_metal.color.set(p.metal);
    if (matByName.mat_mop_dark_metal) matByName.mat_mop_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_mop_yarn) matByName.mat_mop_yarn.color.set(p.yarn);
    if (matByName.mat_mop_yarn_shade) matByName.mat_mop_yarn_shade.color.set(p.yarnShade);
    if (matByName.mat_mop_grip) matByName.mat_mop_grip.color.set(p.grip);
    if (matByName.mat_mop_led) {
      matByName.mat_mop_led.color.set(lHex);
      setDayEmissive(matByName.mat_mop_led, lHex, 0.18);
      setNightEmissive(matByName.mat_mop_led, lHex, 1.4);
    }
  });

  // 1. Primary: Sculpted Mop Yarn Head (watertight inner core + floor cushion + chunky radial yarn locks)
  const coreGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rHeadBase * 0.72, 0.008 * S],
    [L.rHeadBase * 0.76, 0.045 * S],
    [L.rHeadBase * 0.56, L.headH * 0.58],
    [L.rHeadTop * 0.92, L.headH + 0.010 * S],
    [0, L.headH + 0.010 * S]
  ], lodSeg(14, 10));
  const coreMesh = markNamedPart(makeMesh('mop_head_core', coreGeo, matYarnShade));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const floorRingGeo = makeLatheProfile([
    [0, 0],
    [L.rHeadBase * 0.88, 0],
    [L.rHeadBase * 0.96, 0.018 * S],
    [L.rHeadBase * 0.86, 0.042 * S],
    [L.rHeadBase * 0.62, 0.042 * S],
    [0, 0.036 * S]
  ], lodSeg(16, 10));
  const floorRing = makeMesh('mop_yarn_base_cushion', floorRingGeo, matYarnShade);
  animGroup.add(floorRing);
  floorRingGeo.dispose();

  const outerLockCount = 12;
  for (let i = 0; i < outerLockCount; i++) {
    const ang = (i / outerLockCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const flare = L.rHeadBase * (0.88 + rand() * 0.14);
    const midR = L.rHeadBase * (0.58 + rand() * 0.08);
    const topR = L.rHeadTop * 0.74;
    const lockPts = [
      [ca * topR, L.headH + 0.008 * S, sa * topR],
      [ca * midR, L.headH * 0.58, sa * midR],
      [ca * (flare * 0.92), L.headH * 0.22, sa * (flare * 0.92)],
      [ca * flare, 0.022 * S, sa * flare]
    ];
    const lockGeo = makeTaperedTube(lockPts, [0.016 * S, 0.025 * S, 0.027 * S, 0.020 * S], {
      tubularSeg: lodSeg(8, 6),
      radialSeg: lodSeg(7, 5),
      profile: 'round',
      capEnds: true
    });
    const lockMat = i % 3 === 0 ? matYarnShade : matYarn;
    const lockMesh = makeMesh(`mop_yarn_outer_${i + 1}`, lockGeo, lockMat);
    animGroup.add(lockMesh);
    lockGeo.dispose();
  }

  const innerLockCount = 6;
  for (let i = 0; i < innerLockCount; i++) {
    const ang = ((i + 0.5) / innerLockCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const flare = L.rHeadBase * (1.02 + rand() * 0.08);
    const tuftPts = [
      [ca * L.rHeadTop * 0.85, L.headH - 0.005 * S, sa * L.rHeadTop * 0.85],
      [ca * (L.rHeadBase * 0.74), L.headH * 0.45, sa * (L.rHeadBase * 0.74)],
      [ca * flare, 0.020 * S, sa * flare]
    ];
    const tuftGeo = makeTaperedTube(tuftPts, [0.015 * S, 0.023 * S, 0.018 * S], {
      tubularSeg: lodSeg(7, 5),
      radialSeg: lodSeg(6, 5),
      profile: 'round',
      capEnds: true
    });
    const tuftMesh = makeMesh(`mop_yarn_tuft_${i + 1}`, tuftGeo, matYarn);
    animGroup.add(tuftMesh);
    tuftGeo.dispose();
  }

  // 2. Secondary: Clamp Crown, Metal Stirrup Yoke, Bolts & Status LED
  const crownGeo = makeLatheProfile([
    [0, L.clampY],
    [L.rHeadTop * 1.18, L.clampY],
    [L.rHeadTop * 1.24, L.clampY + 0.016 * S],
    [L.rHeadTop * 1.04, L.clampY + L.clampH * 0.62],
    [L.rShaft * 1.65, L.clampTopY],
    [0, L.clampTopY]
  ], lodSeg(16, 10));
  const crownMesh = markNamedPart(makeMesh('mop_clamp_crown', crownGeo, matTrim));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const stirrupPts = [
    [-0.022 * S, -0.044 * S],
    [0.022 * S, -0.044 * S],
    [0.026 * S, 0.036 * S],
    [0.014 * S, 0.046 * S],
    [-0.014 * S, 0.046 * S],
    [-0.026 * S, 0.036 * S]
  ];
  const stirrupGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stirrupPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const boltGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.012 * S],
    [0.009 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`mop_clamp_stirrup_${tag}`, stirrupGeo, matMetal));
    arm.position.set(sx * (L.rHeadTop * 1.12), L.clampY + L.clampH * 0.42, 0);
    arm.rotation.z = sx * 0.16;
    animGroup.add(arm);

    const bolt = makeMesh(`mop_clamp_bolt_${tag}`, boltGeo, matDarkMetal);
    bolt.rotation.z = -sx * Math.PI * 0.5;
    bolt.position.set(sx * (L.rHeadTop * 1.18), L.clampY + L.clampH * 0.42, 0);
    animGroup.add(bolt);
  }
  stirrupGeo.dispose();
  boltGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.046 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'front' : 'back';
    const clasp = makeMesh(`mop_clamp_plate_${sideTag}`, claspGeo, matMetal);
    clasp.position.set(0, L.clampY + L.clampH * 0.34, sz * (L.rHeadTop * 1.06));
    animGroup.add(clasp);

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`mop_clamp_rivet_${sideTag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matDarkMetal);
      riv.position.set(sx * 0.020 * S, L.clampY + L.clampH * 0.34, sz * (L.rHeadTop * 1.06 + 0.011 * S));
      animGroup.add(riv);
    }
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const ledBezel = makeMesh('mop_led_bezel', ledBezelGeo, matDarkMetal);
  ledBezel.position.set(0, L.clampY + L.clampH * 0.78, L.rShaft * 1.60);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.024 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('mop_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(0, L.clampY + L.clampH * 0.78, L.rShaft * 1.60 + 0.005 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 3. Optional Structure: Wringer Cone Sleeve & Linkage Struts
  if (L.hasWringerSleeve) {
    const sleeveGeo = makeLatheProfile([
      [0, L.wringerY],
      [L.rHeadTop * 1.10, L.wringerY],
      [L.rHeadTop * 1.15, L.wringerY + 0.020 * S],
      [L.rShaft * 2.05, L.wringerY + 0.115 * S],
      [L.rShaft * 1.72, L.wringerY + 0.135 * S],
      [0, L.wringerY + 0.135 * S]
    ], lodSeg(16, 10));
    const sleeveMesh = markNamedPart(makeMesh('mop_wringer_sleeve', sleeveGeo, matTrim));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.105 * S, 0.018 * S, 0.004 * S, 1, 2.6));
    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rAng = (rIdx * Math.PI * 0.5) + Math.PI * 0.25;
      const rib = makeMesh(`mop_wringer_rib_${rIdx + 1}`, ribGeo, matDarkMetal);
      const rDist = L.rShaft * 2.15;
      rib.position.set(Math.cos(rAng) * rDist, L.wringerY + 0.062 * S, Math.sin(rAng) * rDist);
      rib.rotation.y = -rAng + Math.PI * 0.5;
      rib.rotation.x = -0.22;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const slideCollarGeo = makeLatheProfile([
      [0, L.wringerY + 0.125 * S],
      [L.rShaft * 1.85, L.wringerY + 0.125 * S],
      [L.rShaft * 1.92, L.wringerY + 0.155 * S],
      [L.rShaft * 1.75, L.wringerY + 0.175 * S],
      [0, L.wringerY + 0.175 * S]
    ], lodSeg(14, 10));
    const slideCollar = markNamedPart(makeMesh('mop_wringer_slide_collar', slideCollarGeo, matDarkMetal));
    animGroup.add(slideCollar);
    slideCollarGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `mop_wringer_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.rHeadTop * 0.92), L.clampY + L.clampH * 0.65, 0],
        [sx * (L.rShaft * 1.65), L.wringerY + 0.145 * S, 0],
        [0.007 * S, 0.006 * S],
        matMetal,
        { embed: 0.016 * S, radialSeg: 7, parent: animGroup }
      );
    }
  }

  // 4. Articulated Hinge Mechanism: Wringer / Clamp Release Lever (`lever_pivot`)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  const leverBracket = markNamedPart(makeMesh('mop_lever_bracket', bracketGeo, matDarkMetal));
  leverBracket.position.set(0, L.leverY, L.rShaft * 1.15);
  animGroup.add(leverBracket);
  bracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ], {
    role: 'wringer_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.12, 0, 0] });

  const pinGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.008 * S, -0.026 * S],
    [0.008 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  const hingePin = makeMesh('mop_lever_pin', pinGeo, matMetal);
  hingePin.rotation.z = Math.PI * 0.5;
  leverOffset.add(hingePin);
  pinGeo.dispose();

  const leverArmPts = [
    [0, -0.006 * S, -0.008 * S],
    [0, 0.048 * S, 0.034 * S],
    [0, 0.135 * S, 0.046 * S],
    [0, 0.210 * S, 0.036 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverArmPts, [0.012 * S, 0.013 * S, 0.011 * S, 0.010 * S], {
    tubularSeg: lodSeg(10, 6),
    radialSeg: lodSeg(8, 6),
    profile: 'd_trim',
    capEnds: true
  });
  const leverArm = markNamedPart(makeMesh('mop_lever_arm', leverArmGeo, matMetal));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.034 * S, 0.095 * S, 0.028 * S, 0.010 * S, 2, 2.35);
  const leverGrip = markNamedPart(makeMesh('mop_lever_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0, 0.195 * S, 0.038 * S);
  leverGrip.rotation.x = -0.10;
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 5. Handle Shaft, Ferrule, Mid-Collar Badge Decal, Upper Grip & Top Hanging Loop
  const ferruleGeo = makeLatheProfile([
    [0, L.clampTopY - 0.014 * S],
    [L.rShaft * 1.48, L.clampTopY - 0.014 * S],
    [L.rShaft * 1.42, L.clampTopY + 0.040 * S],
    [L.rShaft * 1.18, L.clampTopY + 0.068 * S],
    [0, L.clampTopY + 0.068 * S]
  ], lodSeg(14, 10));
  const ferruleMesh = markNamedPart(makeMesh('mop_lower_ferrule', ferruleGeo, matMetal));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, L.clampTopY - 0.012 * S],
    [L.rShaft * 1.04, L.clampTopY - 0.012 * S],
    [L.rShaft * 1.00, L.collarY],
    [L.rShaft * 0.94, L.handleTopY + 0.010 * S],
    [0, L.handleTopY + 0.010 * S]
  ], lodSeg(14, 10));
  const shaftMesh = markNamedPart(makeMesh('mop_handle_shaft', shaftGeo, matHandle));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const midCollarGeo = makeLatheProfile([
    [0, L.collarY - 0.048 * S],
    [L.rShaft * 1.38, L.collarY - 0.048 * S],
    [L.rShaft * 1.48, L.collarY - 0.028 * S],
    [L.rShaft * 1.48, L.collarY + 0.028 * S],
    [L.rShaft * 1.38, L.collarY + 0.048 * S],
    [0, L.collarY + 0.048 * S]
  ], lodSeg(14, 10));
  const midCollar = markNamedPart(makeMesh('mop_mid_collar', midCollarGeo, matTrim));
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.064 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const badgePlate = makeMesh('mop_collar_badge_plate', badgePlateGeo, matDarkMetal);
  badgePlate.position.set(0, L.collarY, L.rShaft * 1.42);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_mop_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLEAN', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PRO-1', w * 0.5, h * 0.70, w - 28);
  }, { width: 128, height: 192, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('mop_brand_decal', badgePlate, matBadgeDecal, [0.032 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gripGeo = makeLatheProfile([
    [0, L.gripStartY],
    [L.rShaft * 1.24, L.gripStartY],
    [L.rShaft * 1.42, L.gripStartY + 0.035 * S],
    [L.rShaft * 1.32, L.gripMidY],
    [L.rShaft * 1.46, L.handleTopY - 0.032 * S],
    [L.rShaft * 1.34, L.handleTopY],
    [0, L.handleTopY]
  ], lodSeg(16, 10));
  const gripMesh = markNamedPart(makeMesh('mop_upper_grip', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripRingGeo = makeLatheProfile([
    [0, L.gripStartY - 0.012 * S],
    [L.rShaft * 1.36, L.gripStartY - 0.012 * S],
    [L.rShaft * 1.42, L.gripStartY + 0.004 * S],
    [L.rShaft * 1.32, L.gripStartY + 0.014 * S],
    [0, L.gripStartY + 0.014 * S]
  ], lodSeg(14, 10));
  const gripRing = makeMesh('mop_grip_trim_ring', gripRingGeo, matMetal);
  animGroup.add(gripRing);
  gripRingGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, L.handleTopY - 0.006 * S],
    [L.rShaft * 1.44, L.handleTopY - 0.006 * S],
    [L.rShaft * 1.50, L.handleTopY + 0.014 * S],
    [L.rShaft * 1.20, L.handleTopY + 0.036 * S],
    [0, L.handleTopY + 0.042 * S]
  ], lodSeg(14, 10));
  const topCap = markNamedPart(makeMesh('mop_top_cap', topCapGeo, matTrim));
  animGroup.add(topCap);
  topCapGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 16);
  const hangLoop = markNamedPart(makeMesh('mop_hanging_loop', hangLoopGeo, matMetal));
  hangLoop.position.set(0, L.handleTopY + 0.050 * S, 0);
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // 6. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.headH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.handleTopY + 0.072 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('grip_main', animGroup, [0, L.gripMidY, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_mop_body',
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