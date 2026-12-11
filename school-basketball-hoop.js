// Asset: school_basketball_hoop | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Portable school campus basketball hoop with weighted ballast base, telescopic rear crank, tempered backboard, breakaway rim, and optional shot clock.
// Rig: hinge_mechanism (rim_pivot breakaway + lever_pivot height crank) | Align: bottom-only

export const meta = {
  id: 'school_basketball_hoop',
  name: 'School Basketball Hoop',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'campus_sports_fixture', 'breakaway_rim', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'basketball', 'hoop', 'sports', 'court', 'gym', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rear deck of weighted ballast base for resting basketballs, water bottles, or gym bags',
    slot_1: 'Center of breakaway hoop rim opening for basketball scoring VFX or ball placement',
    slot_2: 'Side stanchion utility hook for hanging whistles, towels, or practice bibs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'varsity_navy',
      options: ['varsity_navy', 'crimson_tigers', 'playground_classic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.45,
      max: 3.25,
      step: 0.10
    },
    hasShotClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPolePadding: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rimFlex: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Varsity Gym Hoop',
      values: { colorway: 'varsity_navy', accentColor: '', hoopHeight: 3.05, hasShotClock: true, hasPolePadding: true, rimFlex: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Junior Yard Hoop',
      values: { colorway: 'playground_classic', accentColor: '', hoopHeight: 2.45, hasShotClock: false, hasPolePadding: false, rimFlex: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Varsity Dunk Flex',
      values: { colorway: 'crimson_tigers', accentColor: '', hoopHeight: 3.25, hasShotClock: true, hasPolePadding: true, rimFlex: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Tournament Court',
      values: { colorway: 'varsity_navy', accentColor: '#FF4500', hoopHeight: 2.95, hasShotClock: true, hasPolePadding: true, rimFlex: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Padded Rec Court Hoop',
      values: { colorway: 'playground_classic', accentColor: '#FFD166', hoopHeight: 2.75, hasShotClock: false, hasPolePadding: true, rimFlex: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'school_basketball_rack',
    'campus_bleacher_bench',
    'gym_scoreboard_console',
    'school_court_water_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['varsity_navy', 'crimson_tigers', 'playground_classic'], 'varsity_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.45, 3.25, 3.05);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const hasPolePadding = options.hasPolePadding !== undefined ? Boolean(options.hasPolePadding) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, hoopHeight, hasShotClock, hasPolePadding, rimFlex, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    varsity_navy:       { base: '#253142', post: '#2D3748', pad: '#1E4A8A', rim: '#EA580C', frame: '#B8C4D0', glow: '#FF5E1A', stripe: '#F4C430' },
    crimson_tigers:     { base: '#2B262C', post: '#32363F', pad: '#B82535', rim: '#F26419', frame: '#C8D0D8', glow: '#FF3B4E', stripe: '#F8FAFC' },
    playground_classic: { base: '#3B424D', post: '#4A5568', pad: '#2B7A4B', rim: '#E85D04', frame: '#D6DDE6', glow: '#FF9E2C', stripe: '#FFE066' }
  };
  const pal = PALETTES[colorway] || PALETTES.varsity_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rimY = hoopHeight;
  const baseW = 0.94;
  const baseH = 0.30;
  const baseD = 1.24;
  const baseZ = -0.56;
  const postW = 0.145;
  const postZ = -0.26;
  const postTopY = rimY + 0.34;
  const boardW = 1.56;
  const boardH = 0.98;
  const boardThick = 0.048;
  const boardCenterY = rimY + 0.33;
  const boardZ = 0.44;
  const boardFrontZ = boardZ + boardThick * 0.5;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const rRim = 0.235;
  const rimTube = 0.015;
  const rimBracketD = 0.115;
  const rimCenterOffsetZ = rimBracketD + rRim;
  const netDrop = 0.41;
  const rWheel = 0.068;

  const L = strictLayout({
    rimY, baseW, baseH, baseD, baseZ, postW, postZ, postTopY,
    boardW, boardH, boardThick, boardCenterY, boardZ, boardFrontZ, boardBotY, boardTopY,
    rRim, rimTube, rimBracketD, rimCenterOffsetZ, netDrop, rWheel,
    hasShotClock, hasPolePadding
  });

  const matBase = makeMat('mat_hoop_base', 'primary_surface', {
    color: pal.base, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matPost = makeMat('mat_hoop_post', 'metal_hardware', {
    color: pal.post, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_hoop_hardware', 'metal_hardware', {
    color: pal.frame, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.64, metalness: 0.03, microKind: 'leather'
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: '#F3F5F8', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_hoop_rubber', 'secondary_trim', {
    color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#DCEEFB', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_hoop_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.varsity_navy;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hoop_base) matByName.mat_hoop_base.color.set(p.base);
    if (matByName.mat_hoop_post) matByName.mat_hoop_post.color.set(p.post);
    if (matByName.mat_hoop_hardware) matByName.mat_hoop_hardware.color.set(p.frame);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_glow) {
      matByName.mat_hoop_glow.color.set(g);
      setDayEmissive(matByName.mat_hoop_glow, g, 0.22);
      setNightEmissive(matByName.mat_hoop_glow, g, 1.55);
    }
    if (matByName.mat_shot_clock_led) {
      setDayEmissive(matByName.mat_shot_clock_led, g, 0.35);
      setNightEmissive(matByName.mat_shot_clock_led, g, 1.45);
    }
  });

  // 1. Weighted Blow-Molded Ballast Base + Molded Ribs + Wheels + Ball Rest
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.042, { segments: 2, smoothness: roleProfile.smoothness || 2.35, taper: 0.90 });
  const baseTank = markNamedPart(makeMesh('hoop_ballast_base', baseGeo, matBase));
  baseTank.position.set(0, L.baseH * 0.5 + 0.012, L.baseZ);
  animGroup.add(baseTank);
  baseGeo.dispose();

  const skidGeo = makeRoundedBox(0.11, 0.024, L.baseD * 0.86, 0.006, 1, 2.6);
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`base_floor_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
    skid.position.set(sx * (L.baseW * 0.36), 0.012, L.baseZ);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const ribGeo = makeRoundedBox(0.068, 0.028, L.baseD * 0.44, 0.010, 1, 2.4);
  for (const [idx, rx] of [-0.26, 0, 0.26].entries()) {
    const rib = makeMesh(`base_top_rib_${idx + 1}`, ribGeo, matBase);
    rib.position.set(rx, L.baseH + 0.018, L.baseZ - 0.24);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const capGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.058, 0.026], [0.048, 0.036], [0, 0.036]], 12);
  const fillCap = markNamedPart(makeMesh('base_ballast_cap', capGeo, matHardware));
  fillCap.position.set(0.28, L.baseH + 0.008, L.baseZ - 0.42);
  animGroup.add(fillCap);
  capGeo.dispose();

  const cradleGeo = makeRecessedPanel(0.32, 0.065, 0.32, 0.038, 0.048, 0.012, { upAxis: '+y' });
  const ballCradle = markNamedPart(makeMesh('base_ball_cradle', cradleGeo, matBase));
  ballCradle.position.set(-0.20, L.baseH + 0.026, L.baseZ - 0.34);
  animGroup.add(ballCradle);
  cradleGeo.dispose();

  const wheelGeo = makeLatheProfile([[0, -0.026], [L.rWheel, -0.026], [L.rWheel, 0.026], [0, 0.026]], 14);
  const hubGeo = makeLatheProfile([[0, -0.030], [L.rWheel * 0.48, -0.030], [L.rWheel * 0.48, 0.030], [0, 0.030]], 10);
  const frontWheelZ = L.baseZ + L.baseD * 0.5 - 0.06;
  for (const sx of [-1, 1]) {
    const wx = sx * (L.baseW * 0.44);
    const wheel = makeMesh(`base_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wx, L.rWheel + 0.008, frontWheelZ);
    const hub = makeMesh(`base_wheel_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matHardware);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wx, L.rWheel + 0.008, frontWheelZ);
    animGroup.add(wheel, hub);
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  makeStrutBetween('base_wheel_axle', [-L.baseW * 0.46, L.rWheel + 0.008, frontWheelZ], [L.baseW * 0.46, L.rWheel + 0.008, frontWheelZ], 0.016, matHardware, { parent: animGroup, embed: 0.01 });

  // Front Base Safety Cushion Bumper
  const frontPadGeo = makeRoundedBox(L.baseW * 0.78, 0.22, 0.11, 0.032, 2, 2.2);
  const frontPad = markNamedPart(makeMesh('base_front_cushion', frontPadGeo, matPad));
  frontPad.position.set(0, 0.16, L.baseZ + L.baseD * 0.5 + 0.035);
  frontPad.rotation.x = -0.18;
  animGroup.add(frontPad);
  frontPadGeo.dispose();

  // 2. Main Steel Stanchion Post, Gusset Footplate & Twin Base Struts
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.036, 0.34, 0.010, 1, 2.6));
  const footPlate = makeMesh('stanchion_footplate', footPlateGeo, matHardware);
  footPlate.position.set(0, L.baseH + 0.020, L.postZ);
  animGroup.add(footPlate);
  footPlateGeo.dispose();

  const lowerPostH = L.postTopY * 0.58;
  const upperPostH = L.postTopY - lowerPostH + 0.12;
  const lowerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, lowerPostH, L.postW, 0.018, 2, 2.5));
  const lowerPost = markNamedPart(makeMesh('stanchion_lower_post', lowerPostGeo, matPost));
  lowerPost.position.set(0, L.baseH + lowerPostH * 0.5 - 0.04, L.postZ);
  animGroup.add(lowerPost);
  lowerPostGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.075, L.postW + 0.036, 0.012, 1, 2.6));
  const postCollar = makeMesh('stanchion_telescopic_collar', collarGeo, matHardware);
  postCollar.position.set(0, L.baseH + lowerPostH - 0.04, L.postZ);
  animGroup.add(postCollar);
  collarGeo.dispose();

  const upperPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.86, upperPostH, L.postW * 0.86, 0.015, 2, 2.5));
  const upperPost = markNamedPart(makeMesh('stanchion_upper_post', upperPostGeo, matPost));
  upperPost.position.set(0, L.baseH + lowerPostH + upperPostH * 0.5 - 0.12, L.postZ);
  animGroup.add(upperPost);
  upperPostGeo.dispose();

  const postCapGeo = makeRoundedBox(L.postW * 0.94, 0.036, L.postW * 0.94, 0.010, 1, 2.4);
  const postCap = makeMesh('stanchion_top_cap', postCapGeo, matRubber);
  postCap.position.set(0, L.postTopY + 0.01, L.postZ);
  animGroup.add(postCap);
  postCapGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `base_brace_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.34, L.baseH - 0.01, L.baseZ - 0.28],
      [sx * (L.postW * 0.44), 1.24, L.postZ - 0.03],
      0.022, matPost, { parent: animGroup, embed: 0.025 }
    );
  }

  // Asymmetric Side Whistle / Towel Utility Hook on Stanchion (+X side)
  const hookMount = makeMesh('stanchion_side_hook_plate', makeRoundedBox(0.022, 0.10, 0.06, 0.005, 1, 2.5), matHardware);
  hookMount.position.set(L.postW * 0.5 + 0.008, 1.48, L.postZ);
  const hookPeg = makeMesh('stanchion_side_hook_peg', makeRoundedBox(0.055, 0.016, 0.016, 0.005, 1, 2.5), matHardware);
  hookPeg.position.set(L.postW * 0.5 + 0.038, 1.46, L.postZ);
  animGroup.add(hookMount, hookPeg);

  // 3. Rear Telescopic Height-Adjustment Jack & Articulated Crank Lever (lever_pivot)
  const jackZ = L.postZ - L.postW * 0.5 - 0.058;
  const jackHousing = markNamedPart(makeMesh('rear_jack_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.64, 0.068, 0.012, 1, 2.6)), matHardware));
  jackHousing.position.set(0, 1.38, jackZ);
  animGroup.add(jackHousing);

  makeStrutBetween('rear_jack_screw_rod', [0, 1.66, jackZ], [0, L.postTopY - 0.36, jackZ + 0.01], 0.015, matHardware, { parent: animGroup, embed: 0.025 });
  makeStrutBetween('rear_jack_bracket_top', [0, L.postTopY - 0.36, L.postZ], [0, L.postTopY - 0.36, jackZ - 0.01], 0.018, matPost, { parent: animGroup, embed: 0.02 });
  makeStrutBetween('rear_jack_bracket_bot', [0, 1.12, L.postZ], [0, 1.12, jackZ - 0.01], 0.018, matPost, { parent: animGroup, embed: 0.02 });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, 1.24, jackZ - 0.042], {
    role: 'crank_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-180, 180] }, defaultOpenRatio: rimFlex
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', { rot: [0, 0, rimFlex * 1.25] });
  const crankHub = makeMesh('crank_hub', makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.035], [0, 0.035]], 10), matHardware);
  crankHub.rotation.x = -Math.PI * 0.5;
  const crankArm = makeMesh('crank_arm', makeRoundedBox(0.022, 0.145, 0.016, 0.005, 1, 2.6), matHardware);
  crankArm.position.set(0, -0.062, -0.024);
  const crankGrip = makeMesh('crank_rubber_grip', makeLatheProfile([[0, 0], [0.015, 0], [0.018, 0.088], [0, 0.088]], 10), matRubber);
  crankGrip.rotation.x = -Math.PI * 0.5;
  crankGrip.position.set(0, -0.124, -0.028);
  leverOffset.add(crankHub, crankArm, crankGrip);

  // 4. Optional Stitched Pole Safety Padding + Varsity Graphic Decal
  if (L.hasPolePadding) {
    const padH = 1.48;
    const padY = L.baseH + padH * 0.5 + 0.04;
    const polePadGeo = makeRoundedBox(L.postW + 0.085, padH, L.postW + 0.085, 0.032, 2, 2.2);
    const polePad = markNamedPart(makeMesh('stanchion_pole_pad', polePadGeo, matPad));
    polePad.position.set(0, padY, L.postZ + 0.008);
    animGroup.add(polePad);
    polePadGeo.dispose();

    const strapGeo = makeRoundedBox(L.postW + 0.102, 0.042, L.postW + 0.102, 0.010, 1, 2.5);
    for (const [si, sy] of [padY - 0.52, padY, padY + 0.52].entries()) {
      const strap = makeMesh(`pole_pad_strap_${si + 1}`, strapGeo, matRubber);
      strap.position.set(0, sy, L.postZ + 0.008);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const matPadDecal = makeCanvasDecal('mat_pole_pad_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = pal.stripe;
      ctx2d.fillRect(28, 20, w - 56, 18);
      ctx2d.fillRect(28, h - 38, w - 56, 18);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('VARSITY', w * 0.5, h * 0.34, w - 40);
      ctx2d.fillStyle = pal.stripe;
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.fillText('COURT', w * 0.5, h * 0.52, w - 40);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('NO. 01', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 512, roughness: 0.58, metalness: 0.02 });
    mountSurfaceDecal('pole_pad_varsity_decal', polePad, matPadDecal, [0.18, 0.54], {
      face: '+z', surfaceOffset: 0.005, parent: animGroup
    });
  }

  // 5. Cantilevered Extension Boom Arm & Backboard H-Frame Braces
  const boomY = L.boardCenterY - 0.12;
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.115, L.boardZ - L.postZ + 0.02, 0.016, 2, 2.5));
  const boomArm = markNamedPart(makeMesh('cantilever_boom_arm', boomGeo, matPost));
  boomArm.position.set(0, boomY, (L.postZ + L.boardZ) * 0.5);
  animGroup.add(boomArm);
  boomGeo.dispose();

  const hBarTopY = L.boardTopY - 0.14;
  const hBarBotY = L.boardBotY + 0.14;
  const hFrameZ = L.boardZ - L.boardThick * 0.5 - 0.022;
  for (const sx of [-1, 1]) {
    makeStrutBetween(`boom_upper_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.04, L.postTopY - 0.05, L.postZ + 0.02], [sx * 0.38, hBarTopY, hFrameZ], 0.020, matHardware, { parent: animGroup, embed: 0.022 });
    makeStrutBetween(`boom_lower_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.04, boomY - 0.24, L.postZ + 0.03], [sx * 0.38, hBarBotY, hFrameZ], 0.020, matHardware, { parent: animGroup, embed: 0.022 });
    makeStrutBetween(`board_rear_vert_bar_${sx > 0 ? 'l' : 'r'}`, [sx * 0.38, hBarBotY, hFrameZ], [sx * 0.38, hBarTopY, hFrameZ], 0.022, matPost, { parent: animGroup, embed: 0.02 });
  }
  makeStrutBetween('board_rear_cross_top', [-0.42, hBarTopY, hFrameZ], [0.42, hBarTopY, hFrameZ], 0.020, matPost, { parent: animGroup, embed: 0.02 });
  makeStrutBetween('board_rear_cross_bot', [-0.42, hBarBotY, hFrameZ], [0.42, hBarBotY, hFrameZ], 0.020, matPost, { parent: animGroup, embed: 0.02 });

  // 6. Steel-Framed Tempered Acrylic Backboard + Bottom Safety Bumper + Shooter's Square Decal
  const frameThick = 0.046;
  const frameDepth = L.boardThick + 0.012;
  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, frameThick, frameDepth, 0.010, 1, 2.6));
  const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.boardH - frameThick * 2 - 0.004, frameDepth - 0.006, 0.010, 1, 2.6));

  const frameTop = markNamedPart(makeMesh('backboard_frame_top', topBarGeo, matHardware));
  frameTop.position.set(0, L.boardTopY - frameThick * 0.5, L.boardZ);
  const frameBot = makeMesh('backboard_frame_bot', topBarGeo, matHardware);
  frameBot.position.set(0, L.boardBotY + frameThick * 0.5, L.boardZ);
  const frameL = makeMesh('backboard_frame_l', sideBarGeo, matHardware);
  frameL.position.set(L.boardW * 0.5 - frameThick * 0.5, L.boardCenterY, L.boardZ);
  const frameR = makeMesh('backboard_frame_r', sideBarGeo, matHardware);
  frameR.position.set(-L.boardW * 0.5 + frameThick * 0.5, L.boardCenterY, L.boardZ);
  animGroup.add(frameTop, frameBot, frameL, frameR);
  topBarGeo.dispose();
  sideBarGeo.dispose();

  const paneW = L.boardW - frameThick * 2 + 0.01;
  const paneH = L.boardH - frameThick * 2 + 0.01;
  const paneGeo = makeRoundedBox(paneW, paneH, 0.024, 0.004, 1, 2.8);
  const boardPane = markNamedPart(makeMesh('backboard_glass_pane', paneGeo, matGlass, false));
  boardPane.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardPane);
  paneGeo.dispose();

  // Localized Backboard Top LED Buzzer Strip (<= 4% accent area)
  const ledStripGeo = makeRoundedBox(L.boardW - 0.14, 0.014, 0.014, 0.004, 1, 2.6);
  const boardLedStrip = makeMesh('backboard_buzzer_led', ledStripGeo, matGlow, false);
  boardLedStrip.position.set(0, L.boardTopY - frameThick - 0.010, L.boardFrontZ + 0.004);
  animGroup.add(boardLedStrip);
  ledStripGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_backboard_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    // Regulation inner shooter's square centered behind the rim
    const sqW = w * 0.34;
    const sqH = h * 0.44;
    const sqX = (w - sqW) * 0.5;
    const sqY = h - 30 - sqH;
    ctx2d.strokeStyle = pal.rim;
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(sqX + 8, sqY + 8, sqW - 16, sqH - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CAMPUS PRO', 44, 62, 200);
  }, { width: 512, height: 320, roughness: 0.25, metalness: 0.05 });
  mountSurfaceDecal('backboard_shooter_square', boardPane, matBoardDecal, [paneW * 0.96, paneH * 0.94], {
    face: '+z', surfaceOffset: 0.005, parent: animGroup
  });

  // Lower Foam Backboard Edge Bumper Pad
  const bumperBot = makeMesh('backboard_bottom_bumper', makeRoundedBox(L.boardW + 0.02, 0.062, L.boardThick + 0.028, 0.018, 2, 2.2), matPad);
  bumperBot.position.set(0, L.boardBotY - 0.016, L.boardZ);
  animGroup.add(bumperBot);
  for (const sx of [-1, 1]) {
    const cornerBumper = makeMesh(`backboard_corner_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.062, 0.16, L.boardThick + 0.028, 0.018, 2, 2.2), matPad);
    cornerBumper.position.set(sx * (L.boardW * 0.5 + 0.006), L.boardBotY + 0.06, L.boardZ);
    animGroup.add(cornerBumper);
  }

  // 7. Breakaway Spring-Loaded Rim Assembly (rim_pivot) + Woven Cord Net
  const springBox = markNamedPart(makeMesh('rim_spring_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.13, 0.068, 0.012, 1, 2.6)), matRim));
  springBox.position.set(0, L.rimY - 0.035, L.boardFrontZ + 0.026);
  animGroup.add(springBox);

  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.boardFrontZ + 0.048], {
    role: 'rim_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [0, 28] }, defaultOpenRatio: rimFlex
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.42, 0, 0] });

  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075, 0.022], [0.075, 0.022], [0.052, -0.058], [-0.052, -0.058]],
    L.rimBracketD, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const rimFlange = makeMesh('rim_mounting_flange', flangeGeo, matRim);
  rimFlange.position.set(0, -0.015, L.rimBracketD * 0.42);
  rimOffset.add(rimFlange);
  flangeGeo.dispose();

  const rimRingGeo = new THREE.TorusGeometry(L.rRim, L.rimTube, 10, 28);
  const rimRing = markNamedPart(makeMesh('hoop_breakaway_rim', rimRingGeo, matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, L.rimCenterOffsetZ);
  rimOffset.add(rimRing);
  rimRingGeo.dispose();

  // Sculpted Woven Basketball Net (8 CW + 8 CCW crisscrossed cords + mid/bottom tie rings)
  const netCount = 8;
  const rNetTop = L.rRim * 0.94;
  const rNetMid = L.rRim * 0.68;
  const rNetBot = L.rRim * 0.56;
  const midY = -L.netDrop * 0.52;
  const botY = -L.netDrop;

  for (let i = 0; i < netCount; i++) {
    const a0 = (i / netCount) * Math.PI * 2;
    const a1 = ((i + 0.5) / netCount) * Math.PI * 2;
    const a2 = ((i + 1.0) / netCount) * Math.PI * 2;
    const pTop = [Math.cos(a0) * rNetTop, -0.008, L.rimCenterOffsetZ + Math.sin(a0) * rNetTop];
    const pMidR = [Math.cos(a1) * rNetMid, midY, L.rimCenterOffsetZ + Math.sin(a1) * rNetMid];
    const pMidL = [Math.cos(a0 - Math.PI / netCount) * rNetMid, midY, L.rimCenterOffsetZ + Math.sin(a0 - Math.PI / netCount) * rNetMid];
    const pBot = [Math.cos(a2) * rNetBot, botY, L.rimCenterOffsetZ + Math.sin(a2) * rNetBot];

    makeStrutBetween(`net_cord_up_cw_${i + 1}`, pTop, pMidR, 0.0045, matNet, { parent: rimOffset, radialSeg: 5, embed: 0.006, shadow: false });
    makeStrutBetween(`net_cord_up_ccw_${i + 1}`, pTop, pMidL, 0.0045, matNet, { parent: rimOffset, radialSeg: 5, embed: 0.006, shadow: false });
    makeStrutBetween(`net_cord_lo_${i + 1}`, pMidR, pBot, 0.0042, matNet, { parent: rimOffset, radialSeg: 5, embed: 0.006, shadow: false });
  }
  const netCollarGeo = new THREE.TorusGeometry(rNetBot, 0.0055, 6, 18);
  const netCollar = makeMesh('net_bottom_collar', netCollarGeo, matNet, false);
  netCollar.rotation.x = Math.PI * 0.5;
  netCollar.position.set(0, botY, L.rimCenterOffsetZ);
  rimOffset.add(netCollar);
  netCollarGeo.dispose();

  // 8. Optional Top-Mounted Digital 24-Second Shot Clock
  if (L.hasShotClock) {
    const scW = 0.54;
    const scH = 0.34;
    const scD = 0.14;
    const scY = L.boardTopY + 0.14 + scH * 0.5;
    for (const sx of [-1, 1]) {
      makeStrutBetween(`shot_clock_riser_${sx > 0 ? 'l' : 'r'}`, [sx * 0.16, L.boardTopY - 0.01, L.boardZ], [sx * 0.16, scY - scH * 0.44, L.boardZ], 0.018, matPost, { parent: animGroup, embed: 0.02 });
    }
    const scBoxGeo = makeRecessedPanel(scW, scH, scD, 0.036, 0.032, 0.010, { upAxis: '+z' });
    const scBox = markNamedPart(makeMesh('shot_clock_housing', scBoxGeo, matPost));
    scBox.position.set(0, scY, L.boardZ);
    animGroup.add(scBox);
    scBoxGeo.dispose();

    // Rear cooling fins on shot clock (-Z back_34 detail)
    const finGeo = makeRoundedBox(scW * 0.72, 0.016, 0.014, 0.004, 1, 2.5);
    for (const [fi, fy] of [-0.07, 0, 0.07].entries()) {
      const fin = makeMesh(`shot_clock_rear_fin_${fi + 1}`, finGeo, matHardware);
      fin.position.set(0, scY + fy, L.boardZ - scD * 0.5 - 0.006);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const matClockLed = makeCanvasDecal('mat_shot_clock_led', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1016';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B3442';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#94A3B8';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SHOT CLOCK', w * 0.5, 46, w - 40);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 148px monospace';
      ctx2d.fillText('24', w * 0.5, 198, w - 48);
    }, {
      width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
      emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
      nightUseAccent: true
    });
    mountSurfaceDecal('shot_clock_display', scBox, matClockLed, [scW - 0.082, scH - 0.082], {
      face: '+z', insideRecess: true, recessDepth: 0.030, surfaceOffset: 0.003, parent: animGroup
    });

    const beaconGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.034, 0.032], [0.018, 0.052], [0, 0.056]], 12);
    const beacon = makeMesh('shot_clock_buzzer_beacon', beaconGeo, matGlow, false);
    beacon.position.set(0, scY + scH * 0.5 - 0.004, L.boardZ);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.baseH + 0.032, L.baseZ - 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rimOffset, [0, 0, L.rimCenterOffsetZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'vfx_impact']
  });
  addSocket('slot_2', animGroup, [L.postW * 0.5 + 0.055, 1.46, L.postZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addCollider({
    name: 'col_hoop_base', type: 'box', parentNode: animGroup,
    center: [0, L.baseH * 0.5 + 0.02, L.baseZ],
    halfExtents: [L.baseW * 0.5, L.baseH * 0.5 + 0.02, L.baseD * 0.5 + 0.04],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_stanchion', type: 'box', parentNode: animGroup,
    center: [0, L.postTopY * 0.5, L.postZ],
    halfExtents: [L.postW * 0.85, L.postTopY * 0.5, L.postW * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard', type: 'box', parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ + 0.14],
    halfExtents: [L.boardW * 0.5, L.boardH * 0.5 + (L.hasShotClock ? 0.24 : 0.02), 0.28],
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