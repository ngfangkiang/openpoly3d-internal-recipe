// Asset: spinning_sweeper_arm | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arcade obstacle sweeper with anchored motor pedestal, exposed slew gear,
// articulated Y-axis rotor_pivot, configurable 1/2/4 padded sweeper arms, optional duck-under bar, and night beacon.

export const meta = {
  id: 'spinning_sweeper_arm',
  name: 'Spinning Sweeper Arm',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_obstacle', 'knockback_hazard', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'sweeper', 'spinner', 'party_game', 'hazard', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the central rotor dome for stacking trophies, toppers, or status VFX',
    vfx_origin: 'Center of the rotating sweeper hub for attaching spin-ring or speed-trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_candy',
      options: ['arcade_candy', 'hazard_yellow', 'cyber_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.30,
      max: 2.40,
      step: 0.05
    },
    armLayout: {
      type: 'select',
      group: 'structure',
      default: 'double_beam',
      options: ['single_heavy', 'double_beam', 'quad_cross']
    },
    hasUpperJumpBar: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Arcade Dual Sweeper',
      values: { colorway: 'arcade_candy', accentColor: '', armLength: 1.85, armLayout: 'double_beam', hasUpperJumpBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Bar',
      values: { colorway: 'hazard_yellow', accentColor: '', armLength: 1.30, armLayout: 'single_heavy', hasUpperJumpBar: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Quad Gauntlet',
      values: { colorway: 'arcade_candy', accentColor: '', armLength: 2.40, armLayout: 'quad_cross', hasUpperJumpBar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Arena',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', armLength: 1.95, armLayout: 'double_beam', hasUpperJumpBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Hazard Hurdle',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', armLength: 2.10, armLayout: 'single_heavy', hasUpperJumpBar: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bouncing_bumper_pad',
    'tilting_seesaw_plank',
    'pop_up_punch_wall',
    'finish_line_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_candy', 'hazard_yellow', 'cyber_neon'], 'arcade_candy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.30, 2.40, 1.85);
  const armLayout = pick(options.armLayout, ['single_heavy', 'double_beam', 'quad_cross'], 'double_beam');
  const hasUpperJumpBar = options.hasUpperJumpBar !== undefined ? Boolean(options.hasUpperJumpBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, armLayout, hasUpperJumpBar, nightMode, scale: scaleVal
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
    arcade_candy:  { foam: '#FF4F79', trim: '#FFF6E5', base: '#2F6FD6', rubber: '#353C48', metal: '#D4A24C', glow: '#00E5FF', glass: '#B5EEFF' },
    hazard_yellow: { foam: '#F4B626', trim: '#2A2F38', base: '#4A5260', rubber: '#262B33', metal: '#B8C4D0', glow: '#FF9E2C', glass: '#FFE2A8' },
    cyber_neon:    { foam: '#7B42BC', trim: '#E8F0FA', base: '#252B3B', rubber: '#1C202B', metal: '#9EB2C8', glow: '#FF3B6B', glass: '#A8D8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_candy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const armLen = armLength * S;
  const skirtH = 0.075 * S;
  const rSkirt = 0.56 * S;
  const pedestalH = 0.44 * S;
  const pedestalTopY = 0.50 * S;
  const rPedestalBot = 0.40 * S;
  const rPedestalTop = 0.34 * S;
  const rGearOuter = 0.375 * S;
  const rGearInner = 0.32 * S;
  const rotorY = 0.52 * S;
  const hubH = 0.36 * S;
  const rHub = 0.33 * S;
  const armLocalY = 0.18 * S;
  const rPad = (armLayout === 'single_heavy' ? 0.145 : armLayout === 'quad_cross' ? 0.112 : 0.128) * S;
  const rShaft = 0.056 * S;
  const upperBarLocalY = 0.72 * S;
  const rUpperPad = 0.078 * S;
  const upperSpanHalf = Math.max(0.85 * S, armLen * 0.78);
  const beaconBaseLocalY = hasUpperJumpBar ? 0.80 * S : 0.355 * S;
  const beaconTopLocalY = beaconBaseLocalY + 0.19 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, armLen, skirtH, rSkirt, pedestalH, pedestalTopY,
    rPedestalBot, rPedestalTop, rGearOuter, rGearInner,
    rotorY, hubH, rHub, armLocalY, rPad, rShaft,
    upperBarLocalY, rUpperPad, upperSpanHalf,
    beaconBaseLocalY, beaconTopLocalY, smoothness
  });

  const matFoam = makeMat('mat_sweeper_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.22, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_sweeper_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04, aoMode: 'warm'
  });
  const matBase = makeMat('mat_sweeper_base', 'primary_surface', {
    color: pal.base, roughness: 0.72, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_sweeper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.32
  });
  const matMetal = makeMat('mat_sweeper_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_sweeper_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_sweeper_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_candy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sweeper_foam) matByName.mat_sweeper_foam.color.set(p.foam);
    if (matByName.mat_sweeper_trim) matByName.mat_sweeper_trim.color.set(p.trim);
    if (matByName.mat_sweeper_base) matByName.mat_sweeper_base.color.set(p.base);
    if (matByName.mat_sweeper_rubber) matByName.mat_sweeper_rubber.color.set(p.rubber);
    if (matByName.mat_sweeper_metal) matByName.mat_sweeper_metal.color.set(p.metal);
    if (matByName.mat_sweeper_glass) matByName.mat_sweeper_glass.color.set(p.glass);
    if (matByName.mat_sweeper_glow) {
      matByName.mat_sweeper_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sweeper_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_sweeper_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Stationary Floor-Anchored Pedestal
  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rSkirt, 0],
    [L.rSkirt, L.skirtH * 0.42],
    [L.rSkirt * 0.92, L.skirtH * 0.85],
    [L.rSkirt * 0.84, L.skirtH],
    [0, L.skirtH]
  ], radialSeg);
  const skirtMesh = markNamedPart(makeMesh('sweeper_floor_skirt', skirtGeo, matRubber));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.062 * S, 0.14 * S, 0.014 * S, 2, L.smoothness));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.028 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rLug = L.rSkirt * 0.86;
    const lug = makeMesh(`sweeper_anchor_lug_${i + 1}`, lugGeo, matMetal);
    lug.position.set(Math.sin(ang) * rLug, 0.031 * S, Math.cos(ang) * rLug);
    lug.rotation.y = ang;
    animGroup.add(lug);

    const bolt = makeMesh(`sweeper_anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.sin(ang) * (rLug + 0.015 * S), 0.068 * S, Math.cos(ang) * (rLug + 0.015 * S));
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const pedestalGeo = makeLatheProfile([
    [0, 0.06 * S],
    [L.rPedestalBot, 0.06 * S],
    [L.rPedestalBot * 1.03, 0.14 * S],
    [L.rPedestalBot * 0.96, 0.28 * S],
    [L.rPedestalTop * 1.04, 0.41 * S],
    [L.rPedestalTop, L.pedestalTopY],
    [0, L.pedestalTopY]
  ], radialSeg);
  const pedestalMesh = markNamedPart(makeMesh('sweeper_pedestal_drum', pedestalGeo, matBase));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const ventGeo = makeRecessedPanel(0.18 * S, 0.16 * S, 0.048 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const ventSlatGeo = makeRoundedBox(0.125 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [vIdx, vAng] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI]]) {
    const ventGrp = makeGroup(`sweeper_vent_group_${vIdx}`);
    ventGrp.rotation.y = vAng;
    const vent = makeMesh(`sweeper_vent_bay_${vIdx}`, ventGeo, matTrim);
    vent.position.set(0, 0.27 * S, L.rPedestalBot * 0.94);
    ventGrp.add(vent);
    for (const sy of [-0.032 * S, 0, 0.032 * S]) {
      const slat = makeMesh(`sweeper_vent_slat_${vIdx}_${sy > 0 ? 't' : sy < 0 ? 'b' : 'm'}`, ventSlatGeo, matRubber);
      slat.position.set(0, 0.27 * S + sy, L.rPedestalBot * 0.94 + 0.008 * S);
      ventGrp.add(slat);
    }
    animGroup.add(ventGrp);
  }
  ventGeo.dispose();
  ventSlatGeo.dispose();

  // Asymmetric Side Control Box (strictly below the 360-degree sweeper sweep envelope)
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.20 * S, 0.19 * S, 0.018 * S, 2, L.smoothness));
  const ctrlBox = markNamedPart(makeMesh('sweeper_control_box', ctrlBoxGeo, matTrim));
  ctrlBox.position.set(-(L.rPedestalBot + 0.025 * S), 0.23 * S, 0);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const stopBtnGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.022 * S],
    [0.036 * S, 0.028 * S],
    [0.034 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 14);
  const stopBtn = makeMesh('sweeper_estop_button', stopBtnGeo, matFoam);
  stopBtn.position.set(-(L.rPedestalBot + 0.025 * S), 0.325 * S, 0.035 * S);
  animGroup.add(stopBtn);
  stopBtnGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_sweeper_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F4B626';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.32, 34);
      ctx2d.lineTo(x - h * 0.32, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPIN ZONE', w * 0.5, h * 0.56, w - 28);
    ctx2d.fillStyle = '#FF4F79';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('JUMP / DUCK', w * 0.5, h * 0.82, w - 32);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('sweeper_control_decal', ctrlBox, matHazardDecal, [0.145 * S, 0.115 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Exposed Slewing Gear Ring & Central Steel Drive Shaft
  const cogPts = makeCogPoints(20, L.rGearOuter, L.rGearInner, 0.48);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.044 * S, 0.006 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const gearMesh = markNamedPart(makeMesh('sweeper_slew_gear', gearGeo, matMetal));
  gearMesh.position.set(0, L.pedestalTopY, 0);
  animGroup.add(gearMesh);
  gearGeo.dispose();

  const driveShaftGeo = makeLatheProfile([
    [0, 0.42 * S],
    [0.14 * S, 0.42 * S],
    [0.14 * S, 0.62 * S],
    [0, 0.62 * S]
  ], 16);
  const driveShaft = makeMesh('sweeper_drive_shaft', driveShaftGeo, matMetal);
  animGroup.add(driveShaft);
  driveShaftGeo.dispose();

  // 2. Articulated Rotor Assembly (Zeroed Rest Pose)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 0.92, 0],
    [L.rHub, 0.045 * S],
    [L.rHub * 1.02, L.hubH * 0.50],
    [L.rHub * 0.96, L.hubH * 0.86],
    [L.rHub * 0.82, L.hubH],
    [0, L.hubH]
  ], radialSeg);
  const hubMesh = markNamedPart(makeMesh('rotor_hub_drum', hubGeo, matBase));
  rotorOffset.add(hubMesh);
  hubGeo.dispose();

  const hubBandGeo = makeLatheProfile([
    [0, L.hubH * 0.80],
    [L.rHub * 1.00, L.hubH * 0.80],
    [L.rHub * 1.00, L.hubH * 0.90],
    [0, L.hubH * 0.90]
  ], radialSeg);
  const hubBand = makeMesh('rotor_hub_collar', hubBandGeo, matTrim);
  rotorOffset.add(hubBand);
  hubBandGeo.dispose();

  const matTopDial = makeCanvasDecal('mat_rotor_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF4F79';
    ctx2d.lineWidth = 16;
    for (const a0 of [0.25, Math.PI + 0.25]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.27, a0, a0 + 1.85);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F4B626';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('rotor_top_dial', hubMesh, matTopDial, [L.rHub * 1.38, L.rHub * 1.38], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorOffset
  });

  // Sweeper Arm Builder Helper (Inline inside buildAsset)
  const padStart = 0.42 * S;
  const padEnd = L.armLen - 0.07 * S;
  const padLen = Math.max(0.45 * S, padEnd - padStart);
  const foamPadGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.72, 0],
    [L.rPad * 0.96, 0.04 * S],
    [L.rPad, padLen * 0.15],
    [L.rPad * 1.03, padLen * 0.50],
    [L.rPad, padLen * 0.85],
    [L.rPad * 0.96, padLen - 0.04 * S],
    [L.rPad * 0.72, padLen],
    [0, padLen]
  ], lodSeg(20, 12));

  const stripeW = 0.075 * S;
  const stripeGeo = makeLatheProfile([
    [0, 0],
    [L.rPad + 0.008 * S, 0],
    [L.rPad + 0.011 * S, stripeW * 0.5],
    [L.rPad + 0.008 * S, stripeW],
    [0, stripeW]
  ], lodSeg(20, 12));

  const endCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.94, 0],
    [L.rPad * 0.90, 0.035 * S],
    [L.rPad * 0.66, 0.075 * S],
    [0, 0.095 * S]
  ], lodSeg(18, 10));

  const tipLedGeo = new THREE.TorusGeometry(L.rPad * 0.78, 0.014 * S, 8, 18);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.rPad * 1.35, L.rPad * 1.35, 0.018 * S, 2, L.smoothness));
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft, 0],
    [L.rShaft, 0.32 * S],
    [0, 0.32 * S]
  ], 14);

  const armAngles = armLayout === 'single_heavy'
    ? [0]
    : armLayout === 'quad_cross'
      ? [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]
      : [0, Math.PI];

  for (let idx = 0; idx < armAngles.length; idx++) {
    const aGrp = makeGroup(`sweeper_arm_${idx + 1}`);
    aGrp.rotation.y = armAngles[idx];
    rotorOffset.add(aGrp);

    const collar = markNamedPart(makeMesh(`arm_collar_${idx + 1}`, collarGeo, matMetal));
    collar.position.set(L.rHub * 0.92, L.armLocalY, 0);
    aGrp.add(collar);

    const shaft = makeMesh(`arm_shaft_${idx + 1}`, shaftGeo, matMetal);
    shaft.rotation.z = -Math.PI * 0.5;
    shaft.position.set(0.18 * S, L.armLocalY, 0);
    aGrp.add(shaft);

    makeStrutBetween(
      `arm_gusset_bot_${idx + 1}`,
      [L.rHub * 0.78, 0.05 * S, 0],
      [L.rHub + 0.14 * S, L.armLocalY - L.rShaft * 0.5, 0],
      0.022 * S, matMetal, { embed: 0.024 * S, parent: aGrp }
    );
    makeStrutBetween(
      `arm_gusset_top_${idx + 1}`,
      [L.rHub * 0.78, L.hubH - 0.05 * S, 0],
      [L.rHub + 0.14 * S, L.armLocalY + L.rShaft * 0.5, 0],
      0.022 * S, matMetal, { embed: 0.024 * S, parent: aGrp }
    );

    const pad = markNamedPart(makeMesh(`arm_pad_${idx + 1}`, foamPadGeo, matFoam));
    pad.rotation.z = -Math.PI * 0.5;
    pad.position.set(padStart, L.armLocalY, 0);
    aGrp.add(pad);

    for (const [sIdx, frac] of [[1, 0.22], [2, 0.50], [3, 0.78]]) {
      const stripe = makeMesh(`arm_stripe_${idx + 1}_${sIdx}`, stripeGeo, matTrim);
      stripe.rotation.z = -Math.PI * 0.5;
      stripe.position.set(padStart + padLen * frac - stripeW * 0.5, L.armLocalY, 0);
      aGrp.add(stripe);
    }

    const endCap = makeMesh(`arm_endcap_${idx + 1}`, endCapGeo, matRubber);
    endCap.rotation.z = -Math.PI * 0.5;
    endCap.position.set(padEnd - 0.015 * S, L.armLocalY, 0);
    aGrp.add(endCap);

    const tipLed = makeMesh(`arm_tip_led_${idx + 1}`, tipLedGeo, matGlow, false);
    tipLed.rotation.y = Math.PI * 0.5;
    tipLed.position.set(padEnd - 0.01 * S, L.armLocalY, 0);
    aGrp.add(tipLed);
  }
  foamPadGeo.dispose();
  stripeGeo.dispose();
  endCapGeo.dispose();
  tipLedGeo.dispose();
  collarGeo.dispose();
  shaftGeo.dispose();

  // Counterweight Pod when single_heavy is selected
  if (armLayout === 'single_heavy') {
    const cwPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.30 * S, 0.032 * S, 2, L.smoothness));
    const cwPod = markNamedPart(makeMesh('rotor_counterweight_pod', cwPodGeo, matRubber));
    cwPod.position.set(-(L.rHub + 0.14 * S), L.armLocalY, 0);
    rotorOffset.add(cwPod);
    cwPodGeo.dispose();

    const cwCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.20 * S, 0.012 * S, 1, L.smoothness));
    const cwCap = makeMesh('rotor_counterweight_plate', cwCapGeo, matMetal);
    cwCap.position.set(-(L.rHub + 0.28 * S), L.armLocalY, 0);
    rotorOffset.add(cwCap);
    cwCapGeo.dispose();

    makeStrutBetween(
      'rotor_counterweight_strut_l',
      [-L.rHub * 0.72, L.armLocalY, 0.09 * S],
      [-(L.rHub + 0.06 * S), L.armLocalY, 0.09 * S],
      0.026 * S, matMetal, { embed: 0.025 * S, parent: rotorOffset }
    );
    makeStrutBetween(
      'rotor_counterweight_strut_r',
      [-L.rHub * 0.72, L.armLocalY, -0.09 * S],
      [-(L.rHub + 0.06 * S), L.armLocalY, -0.09 * S],
      0.026 * S, matMetal, { embed: 0.025 * S, parent: rotorOffset }
    );
  }

  // Optional Upper Duck-Under Jump Bar
  if (hasUpperJumpBar) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `upper_riser_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.21 * S, L.hubH - 0.02 * S, 0],
        [sx * 0.28 * S, L.upperBarLocalY, 0],
        0.028 * S, matMetal, { embed: 0.028 * S, parent: rotorOffset }
      );
    }

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.16 * S, 0.20 * S, 0.024 * S, 2, L.smoothness));
    const saddle = markNamedPart(makeMesh('upper_bar_saddle', saddleGeo, matBase));
    saddle.position.set(0, L.upperBarLocalY, 0);
    rotorOffset.add(saddle);
    saddleGeo.dispose();

    const upperPadLen = Math.max(0.45 * S, L.upperSpanHalf - 0.30 * S);
    const upperPadGeo = makeLatheProfile([
      [0, 0],
      [L.rUpperPad * 0.78, 0],
      [L.rUpperPad, 0.03 * S],
      [L.rUpperPad * 1.02, upperPadLen * 0.5],
      [L.rUpperPad, upperPadLen - 0.03 * S],
      [L.rUpperPad * 0.72, upperPadLen],
      [0, upperPadLen]
    ], lodSeg(18, 10));
    const upperBandGeo = makeLatheProfile([
      [0, 0],
      [L.rUpperPad + 0.007 * S, 0],
      [L.rUpperPad + 0.007 * S, 0.055 * S],
      [0, 0.055 * S]
    ], lodSeg(18, 10));
    const upperCapGeo = makeLatheProfile([
      [0, 0],
      [L.rUpperPad * 0.92, 0],
      [L.rUpperPad * 0.65, 0.045 * S],
      [0, 0.06 * S]
    ], 14);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const uPad = markNamedPart(makeMesh(`upper_bar_pad_${sideTag}`, upperPadGeo, matFoam));
      uPad.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      uPad.position.set(sx * 0.30 * S, L.upperBarLocalY, 0);
      rotorOffset.add(uPad);

      const uBand = makeMesh(`upper_bar_band_${sideTag}`, upperBandGeo, matTrim);
      uBand.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      uBand.position.set(sx * (0.30 * S + upperPadLen * 0.52), L.upperBarLocalY, 0);
      rotorOffset.add(uBand);

      const uCap = makeMesh(`upper_bar_cap_${sideTag}`, upperCapGeo, matRubber);
      uCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      uCap.position.set(sx * (0.30 * S + upperPadLen - 0.01 * S), L.upperBarLocalY, 0);
      rotorOffset.add(uCap);
    }
    upperPadGeo.dispose();
    upperBandGeo.dispose();
    upperCapGeo.dispose();
  }

  // Top Warning Beacon Crown (Always seated flush on highest center surface)
  const beaconCollarGeo = makeLatheProfile([
    [0, 0],
    [0.115 * S, 0],
    [0.105 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 18);
  const beaconCollar = markNamedPart(makeMesh('rotor_beacon_collar', beaconCollarGeo, matMetal));
  beaconCollar.position.set(0, L.beaconBaseLocalY, 0);
  rotorOffset.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  const beaconCore = makeMesh('rotor_beacon_core', beaconCoreGeo, matGlow, false);
  beaconCore.position.set(0, L.beaconBaseLocalY + 0.095 * S, 0);
  rotorOffset.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = makeLatheProfile([
    [0, 0.032 * S],
    [0.092 * S, 0.032 * S],
    [0.096 * S, 0.115 * S],
    [0.072 * S, 0.165 * S],
    [0, 0.188 * S]
  ], 18);
  const beaconGlass = markNamedPart(makeMesh('rotor_beacon_dome', beaconGlassGeo, matGlass, false));
  beaconGlass.position.set(0, L.beaconBaseLocalY, 0);
  rotorOffset.add(beaconGlass);
  beaconGlassGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', rotorOffset, [0, L.beaconTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_origin', rotorOffset, [0, L.armLocalY, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addCollider({
    name: 'col_pedestal_base',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.rotorY + L.hubH) * 0.5, 0],
    radius: L.rSkirt * 0.85,
    height: L.rotorY + L.hubH,
    axis: 'y',
    layer: 'mechanism'
  });

  const primaryArmCenterX = armLayout === 'single_heavy' ? (L.armLen - L.rHub) * 0.5 : 0;
  const primaryArmHalfX = armLayout === 'single_heavy' ? (L.armLen + L.rHub) * 0.5 : L.armLen;
  addCollider({
    name: 'col_sweeper_arm_primary',
    type: 'box',
    parentNode: rotorPivot,
    center: [primaryArmCenterX, L.armLocalY, 0],
    halfExtents: [primaryArmHalfX, L.rPad, L.rPad],
    layer: 'mechanism'
  });

  if (armLayout === 'quad_cross') {
    addCollider({
      name: 'col_sweeper_arm_cross',
      type: 'box',
      parentNode: rotorPivot,
      center: [0, L.armLocalY, 0],
      halfExtents: [L.rPad, L.rPad, L.armLen],
      layer: 'mechanism'
    });
  }

  if (hasUpperJumpBar) {
    addCollider({
      name: 'col_sweeper_upper_bar',
      type: 'box',
      parentNode: rotorPivot,
      center: [0, L.upperBarLocalY, 0],
      halfExtents: [L.upperSpanHalf, L.rUpperPad, L.rUpperPad],
      layer: 'mechanism'
    });
  }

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