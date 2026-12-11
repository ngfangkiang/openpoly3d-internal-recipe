// Asset: christmas_bell | Pack: holiday | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'christmas_bell',
  name: 'Festive Christmas Bell',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'interactive_ring', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'bell', 'festive', 'ornament', 'winter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bell cavity for chime VFX or hidden festive pickup',
    top_stack: 'Top crown of the bell arch for miniature star toppers or status VFX',
    slot_1: 'Front plinth deck beneath the bell for tiny gift boxes or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gold',
      options: ['classic_gold', 'frost_silver', 'copper_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.20,
      step: 0.05
    },
    decorTier: {
      type: 'select',
      group: 'structure',
      default: 'holly_and_lights',
      options: ['holly_and_lights', 'holly_only', 'classic_bare']
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Golden Bell',
      values: { colorway: 'classic_gold', accentColor: '', bellWidth: 1.0, decorTier: 'holly_and_lights', swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Frost Bell',
      values: { colorway: 'frost_silver', accentColor: '', bellWidth: 0.80, decorTier: 'classic_bare', swingAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hearth Chime',
      values: { colorway: 'copper_hearth', accentColor: '', bellWidth: 1.20, decorTier: 'holly_and_lights', swingAngle: 0.4, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Carol Glow',
      values: { colorway: 'classic_gold', accentColor: '#FF9E2C', bellWidth: 1.05, decorTier: 'holly_and_lights', swingAngle: -0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Silver Holly Bell',
      values: { colorway: 'frost_silver', accentColor: '#00E5FF', bellWidth: 1.15, decorTier: 'holly_only', swingAngle: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'holiday_gift_box',
    'festive_wreath_door',
    'christmas_lantern_post',
    'winter_snow_globe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gold', 'frost_silver', 'copper_hearth'], 'classic_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellWidth = clamp(options.bellWidth, 0.80, 1.20, 1.0);
  const decorTier = pick(options.decorTier, ['holly_and_lights', 'holly_only', 'classic_bare'], 'holly_and_lights');
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellWidth, decorTier, swingAngle, nightMode, scale: scaleVal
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
    classic_gold:  { bell: '#E2B148', trim: '#5B4028', wood: '#7C4D2B', velvet: '#C93B4B', holly: '#2E6F40', berry: '#D92B3A', glow: '#FF9E2C' },
    frost_silver:  { bell: '#C8D6E5', trim: '#4A586B', wood: '#5A6778', velvet: '#2F6FD6', holly: '#2D7D6E', berry: '#FF5E7E', glow: '#00E5FF' },
    copper_hearth: { bell: '#C97B4B', trim: '#3E332C', wood: '#6A3D22', velvet: '#9E2A3B', holly: '#356B3D', berry: '#E63946', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hasHolly = decorTier === 'holly_and_lights' || decorTier === 'holly_only';
  const hasLights = decorTier === 'holly_and_lights';
  const footH = 0.024 * S;
  const plinthH = 0.064 * S;
  const stepH = 0.026 * S;
  const plinthTopY = footH + plinthH + stepH;
  const archHalfW = (0.16 * bellWidth + 0.155) * S;
  const plinthW = archHalfW * 2.26;
  const plinthD = 0.32 * S;
  const yokeY = plinthTopY + 0.43 * S;
  const bellPivotY = yokeY - 0.036 * S;
  const bellH = 0.275 * S;
  const rBellMouth = 0.132 * bellWidth * S;
  const rArch = 0.019 * S;
  const swingRad = swingAngle * 0.46;

  const L = strictLayout({
    S, bellWidth, footH, plinthH, stepH, plinthTopY,
    archHalfW, plinthW, plinthD, yokeY, bellPivotY,
    bellH, rBellMouth, rArch, swingRad
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matBell = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.bell, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92, weathering: 'none'
  });
  const matTrim = makeMat('mat_bell_frame', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_bell_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matHolly = makeMat('mat_bell_holly', 'primary_surface', {
    color: pal.holly, roughness: 0.46, metalness: 0.03
  });
  const matBerry = makeMat('mat_bell_berry', 'primary_surface', {
    color: pal.berry, roughness: 0.14, metalness: 0.08
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.bell);
    if (matByName.mat_bell_frame) matByName.mat_bell_frame.color.set(p.trim);
    if (matByName.mat_bell_velvet) matByName.mat_bell_velvet.color.set(p.velvet);
    if (matByName.mat_bell_holly) matByName.mat_bell_holly.color.set(p.holly);
    if (matByName.mat_bell_berry) matByName.mat_bell_berry.color.set(p.berry);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.96);
  const plinthMesh = markNamedPart(makeMesh('bell_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.056 * S, L.stepH, L.plinthD - 0.056 * S, 0.012 * S, 2, smoothVal, 0.95));
  const stepMesh = markNamedPart(makeMesh('bell_plinth_tier', stepGeo, matTrim));
  stepMesh.position.set(0, L.footH + L.plinthH + L.stepH * 0.5 - 0.004 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, L.footH * 0.45],
    [0.024 * S, L.footH],
    [0.020 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matBell);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), 0, sz * (L.plinthD * 0.5 - 0.046 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBell);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.044 * S), L.footH + L.plinthH * 0.52, sz * (L.plinthD * 0.5 - 0.002 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_bell_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A3116';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B148';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaque, [0.16 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045 * S, 0.022 * S], [0.045 * S, 0.022 * S], [0.036 * S, -0.022 * S], [-0.036 * S, -0.022 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const backMedallion = makeMesh('plinth_back_medallion', backMedallionGeo, matBell);
  backMedallion.position.set(0, L.footH + L.plinthH * 0.5, -(L.plinthD * 0.5 + 0.002 * S));
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.036 * S, 0.014 * S],
    [0.026 * S, 0.028 * S],
    [0.022 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const pts = [
      [sx * L.archHalfW, L.plinthTopY - 0.016 * S, 0],
      [sx * (L.archHalfW + 0.018 * S), L.plinthTopY + 0.14 * S, 0],
      [sx * (L.archHalfW + 0.004 * S), L.plinthTopY + 0.29 * S, 0],
      [sx * (L.archHalfW * 0.82), L.yokeY - 0.015 * S, 0],
      [sx * (L.archHalfW * 0.42), L.yokeY + 0.008 * S, 0],
      [0, L.yokeY + 0.008 * S, 0]
    ];
    const archGeo = makeTaperedTube(pts, [L.rArch * 1.15, L.rArch, L.rArch * 0.96, L.rArch * 0.94, L.rArch * 1.0, L.rArch * 1.05], 16, 10, { capEnds: true });
    const archMesh = markNamedPart(makeMesh(`arch_stanchion_${side}`, archGeo, matTrim));
    animGroup.add(archMesh);
    archGeo.dispose();

    const baseCollar = makeMesh(`arch_base_collar_${side}`, collarGeo, matBell);
    baseCollar.position.set(sx * L.archHalfW, L.plinthTopY - 0.006 * S, 0);
    animGroup.add(baseCollar);

    const scrollGeo = makeTaperedTube([
      [sx * (L.archHalfW - 0.006 * S), L.plinthTopY + 0.06 * S, 0],
      [sx * (L.archHalfW + 0.038 * S), L.plinthTopY + 0.032 * S, 0],
      [sx * (L.archHalfW + 0.028 * S), L.plinthTopY - 0.004 * S, 0]
    ], 0.009 * S, 10, 8, { capEnds: true });
    const scrollMesh = makeMesh(`arch_scroll_${side}`, scrollGeo, matBell);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  collarGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archHalfW * 1.56, 0.034 * S, 0.044 * S, 0.009 * S, 2, 2.4));
  const yokeBar = markNamedPart(makeMesh('bell_yoke_bar', yokeBarGeo, matWood));
  yokeBar.position.set(0, L.yokeY, 0);
  animGroup.add(yokeBar);
  yokeBarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.004 * S],
    [0.016 * S, 0.018 * S],
    [0.028 * S, 0.036 * S],
    [0.014 * S, 0.056 * S],
    [0, 0.066 * S]
  ], 12);
  const topFinial = markNamedPart(makeMesh('yoke_top_finial', finialGeo, matBell));
  topFinial.position.set(0, L.yokeY + 0.012 * S, 0);
  animGroup.add(topFinial);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`yoke_cap_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBell);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * (L.archHalfW * 0.76), L.yokeY, 0);
    animGroup.add(cap);
  }
  finialGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const clevis = markNamedPart(makeMesh('bell_suspension_clevis', clevisGeo, matBell));
  clevis.position.set(0, L.yokeY - 0.020 * S, 0);
  animGroup.add(clevis);
  clevisGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.archHalfW * 0.80, L.yokeY - 0.006 * S, 0], {
    role: 'ring_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    defaultOpenRatio: swingAngle
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [0, 0, L.swingRad * 0.72] });
  const leverArmGeo = makeTaperedTube([
    [0.006 * S, 0, 0],
    [-0.048 * S, -0.018 * S, 0],
    [-0.072 * S, -0.078 * S, 0]
  ], [0.009 * S, 0.0075 * S, 0.0065 * S], 10, 8, { capEnds: true });
  const leverArm = makeMesh('ring_lever_arm', leverArmGeo, matBell);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnob = makeMesh('ring_lever_knob', new THREE.SphereGeometry(0.018 * S, 10, 8), matVelvet);
  leverKnob.position.set(-0.072 * S, -0.084 * S, 0);
  leverOffset.add(leverKnob);

  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.bellPivotY, 0], {
    role: 'bell_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 28] },
    defaultOpenRatio: swingAngle,
    idleMotion: { swayAmpDeg: 6, swayHz: 0.65 }
  }));
  const bellOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [0, 0, L.swingRad] });

  const hangLoop = makeMesh('bell_crown_loop', new THREE.TorusGeometry(0.022 * S, 0.0075 * S, 8, 16), matBell);
  hangLoop.position.set(0, -0.006 * S, 0);
  bellOffset.add(hangLoop);

  const rM = L.rBellMouth;
  const hB = L.bellH;
  const wallT = 0.013 * S;
  const bellProfile = [
    [0, -0.020 * S],
    [rM * 0.24, -0.022 * S],
    [rM * 0.44, -0.044 * S],
    [rM * 0.56, -0.088 * S],
    [rM * 0.64, -0.155 * S],
    [rM * 0.78, -0.222 * S],
    [rM * 0.96, -0.260 * S],
    [rM * 1.00, -hB + 0.010 * S],
    [rM * 0.96, -hB],
    [rM * 0.87, -hB + 0.004 * S],
    [rM * 0.82, -hB + 0.018 * S],
    [Math.max(0.02 * S, rM * 0.78 - wallT), -0.220 * S],
    [Math.max(0.02 * S, rM * 0.62 - wallT), -0.152 * S],
    [Math.max(0.02 * S, rM * 0.52 - wallT), -0.088 * S],
    [Math.max(0.015 * S, rM * 0.34 - wallT), -0.048 * S],
    [0, -0.042 * S]
  ];
  const bellShellGeo = makeLatheProfile(bellProfile, 26);
  const bellShell = markNamedPart(makeMesh('christmas_bell_shell', bellShellGeo, matBell));
  bellOffset.add(bellShell);
  bellShellGeo.dispose();

  const bandSpecs = [
    ['upper', -0.082 * S, rM * 0.565, 0.0075 * S],
    ['waist', -0.195 * S, rM * 0.728, 0.0085 * S],
    ['lip',   -0.252 * S, rM * 0.935, 0.0090 * S]
  ];
  for (const [bName, by, rBand, rTube] of bandSpecs) {
    const ringGeo = new THREE.TorusGeometry(rBand, rTube, 8, 24);
    const ringMesh = makeMesh(`bell_band_${bName}`, ringGeo, matTrim);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, by, 0);
    bellOffset.add(ringMesh);
    ringGeo.dispose();
  }

  const bellStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  for (const sz of [1, -1]) {
    const emblem = makeMesh(`bell_emblem_${sz > 0 ? 'front' : 'back'}`, bellStarGeo, matGlow, false);
    emblem.scale.set(1.0, 1.15, 0.45);
    emblem.position.set(0, -0.145 * S, sz * (rM * 0.64 + 0.006 * S));
    bellOffset.add(emblem);
  }
  bellStarGeo.dispose();

  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellOffset, [0, -0.046 * S, 0], {
    role: 'clapper_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-24, 24] },
    defaultOpenRatio: swingAngle
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', { rot: [0, 0, L.swingRad * 0.45] });
  const clapperLen = hB - 0.036 * S;
  const clapperStemGeo = makeLatheProfile([
    [0, 0.008 * S],
    [0.011 * S, 0.004 * S],
    [0.008 * S, -clapperLen * 0.65],
    [0.012 * S, -clapperLen],
    [0, -clapperLen]
  ], 10);
  const clapperStem = makeMesh('bell_clapper_stem', clapperStemGeo, matTrim);
  clapperOffset.add(clapperStem);
  clapperStemGeo.dispose();

  const clapperBall = markNamedPart(makeMesh('bell_clapper_ball', new THREE.SphereGeometry(0.031 * S, 14, 12), matBell));
  clapperBall.position.set(0, -clapperLen - 0.012 * S, 0);
  clapperOffset.add(clapperBall);

  if (hasHolly) {
    const bowY = L.yokeY + 0.006 * S;
    const bowZ = 0.030 * S;

    const bowKnotGeo = makeRoundedBox(0.044 * S, 0.040 * S, 0.032 * S, 0.012 * S, 2, 2.2);
    const bowKnot = markNamedPart(makeMesh('festive_bow_knot', bowKnotGeo, matVelvet));
    bowKnot.position.set(0, bowY, bowZ);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    const bowGem = makeMesh('festive_bow_star', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
    bowGem.position.set(0, bowY, bowZ + 0.018 * S);
    animGroup.add(bowGem);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const loopPts = [
        [sx * 0.012 * S, bowY, bowZ - 0.004 * S],
        [sx * 0.068 * S, bowY + 0.044 * S, bowZ + 0.012 * S],
        [sx * 0.098 * S, bowY + 0.012 * S, bowZ + 0.004 * S],
        [sx * 0.064 * S, bowY - 0.030 * S, bowZ + 0.010 * S],
        [sx * 0.012 * S, bowY - 0.006 * S, bowZ - 0.004 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.010 * S, 0.016 * S, 0.018 * S, 0.015 * S, 0.010 * S], 14, 8, {
        profile: 'ribbon', aspect: 1.55, capEnds: true
      });
      const loopMesh = makeMesh(`festive_bow_loop_${side}`, loopGeo, matVelvet);
      animGroup.add(loopMesh);
      loopGeo.dispose();

      const tailPts = [
        [sx * 0.018 * S, bowY - 0.012 * S, bowZ - 0.002 * S],
        [sx * (0.056 + (sx > 0 ? 0.012 : 0)) * S, bowY - 0.068 * S, bowZ + 0.014 * S],
        [sx * (0.072 + (sx > 0 ? 0.018 : 0)) * S, bowY - (sx > 0 ? 0.132 : 0.112) * S, bowZ + 0.004 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.013 * S, 0.016 * S, 0.018 * S], 10, 8, {
        profile: 'ribbon', aspect: 0.45, capEnds: true
      });
      const tailMesh = makeMesh(`festive_bow_tail_${side}`, tailGeo, matVelvet);
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }

    const leafPts2D = [
      [0, 0],
      [0.018 * S, 0.016 * S],
      [0.012 * S, 0.032 * S],
      [0.024 * S, 0.052 * S],
      [0.012 * S, 0.070 * S],
      [0, 0.094 * S],
      [-0.012 * S, 0.070 * S],
      [-0.024 * S, 0.052 * S],
      [-0.012 * S, 0.032 * S],
      [-0.018 * S, 0.016 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts2D, 0.009 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const hollyPlacements = [
      ['crown_l1', -0.040 * S, bowY + 0.014 * S, bowZ - 0.010 * S, 0.18, -0.22, 0.92],
      ['crown_l2', -0.052 * S, bowY - 0.014 * S, bowZ - 0.008 * S, 0.12, -0.18, 1.48],
      ['crown_r1',  0.040 * S, bowY + 0.014 * S, bowZ - 0.010 * S, 0.18,  0.22, -0.92],
      ['crown_r2',  0.052 * S, bowY - 0.014 * S, bowZ - 0.008 * S, 0.12,  0.18, -1.48],
      ['back_l',   -0.026 * S, bowY + 0.004 * S, -0.024 * S, -0.22, Math.PI + 0.2, 0.85],
      ['back_r',    0.026 * S, bowY + 0.004 * S, -0.024 * S, -0.22, Math.PI - 0.2, -0.85]
    ];
    for (const [hTag, hx, hy, hz, rx, ry, rz] of hollyPlacements) {
      const leaf = makeMesh(`holly_leaf_${hTag}`, leafGeo, matHolly);
      leaf.position.set(hx, hy, hz);
      leaf.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.0135 * S, 10, 8);
    const berryCoords = [
      ['f1', -0.024 * S, bowY + 0.024 * S, bowZ + 0.008 * S],
      ['f2',  0.024 * S, bowY + 0.024 * S, bowZ + 0.008 * S],
      ['f3',  0.000 * S, bowY + 0.032 * S, bowZ + 0.010 * S],
      ['b1', -0.014 * S, bowY + 0.008 * S, -0.026 * S],
      ['b2',  0.014 * S, bowY + 0.008 * S, -0.026 * S],
      ['b3',  0.000 * S, bowY + 0.020 * S, -0.028 * S]
    ];
    for (const [bTag, bx, by, bz] of berryCoords) {
      const berry = makeMesh(`holly_berry_${bTag}`, berryGeo, matBerry);
      berry.position.set(bx, by, bz);
      animGroup.add(berry);
    }
    berryGeo.dispose();
  }

  if (hasLights) {
    const bulbSocketGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.014 * S, 8);
    const bulbGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    const lightAnchors = [
      ['l1', -L.archHalfW - 0.010 * S, L.plinthTopY + 0.14 * S, 0.018 * S,  0.35],
      ['l2', -L.archHalfW - 0.002 * S, L.plinthTopY + 0.28 * S, 0.018 * S,  0.22],
      ['l3', -L.archHalfW * 0.56,      L.yokeY + 0.016 * S,     0.014 * S,  0.10],
      ['r1',  L.archHalfW + 0.010 * S, L.plinthTopY + 0.14 * S, 0.018 * S, -0.35],
      ['r2',  L.archHalfW + 0.002 * S, L.plinthTopY + 0.28 * S, 0.018 * S, -0.22],
      ['r3',  L.archHalfW * 0.56,      L.yokeY + 0.016 * S,     0.014 * S, -0.10]
    ];
    for (const [lTag, lx, ly, lz, rz] of lightAnchors) {
      const sock = makeMesh(`fairy_socket_${lTag}`, bulbSocketGeo, matBell);
      sock.position.set(lx, ly, lz);
      sock.rotation.set(0.32, 0, rz);
      animGroup.add(sock);

      const bulb = makeMesh(`fairy_bulb_${lTag}`, bulbGeo, matGlow, false);
      bulb.position.set(lx, ly + 0.013 * S, lz + 0.005 * S);
      animGroup.add(bulb);
    }
    bulbSocketGeo.dispose();
    bulbGeo.dispose();
  }

  addSocket('interior_socket', bellOffset, [0, -0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.yokeY + 0.078 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.002 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bell_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellOffset, {
    name: 'col_bell_body',
    type: 'sphere',
    parentNode: bellOffset,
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