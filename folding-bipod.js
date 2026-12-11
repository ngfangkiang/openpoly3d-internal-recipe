// Asset: folding_bipod | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Articulated tactical folding bipod with twin hinged legs, telescoping extensions, QD rail clamp, and cant level.

export const meta = {
  id: 'folding_bipod',
  name: 'Tactical Folding Bipod',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_stand', 'adjustable_height', 'customizable_colorway'],
  sceneTags: ['bipod', 'folding', 'tactical', 'stand', 'hardware', 'prop', 'precision'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top Picatinny rail clamp saddle for mounting rifles, spotting optics, or field sensors',
    slot_1: 'Side accessory micro-rail for bubble levels, laser rangefinders, or small tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_tactical',
      options: ['matte_tactical', 'flat_dark_earth', 'olive_field']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    legLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.46,
      step: 0.02
    },
    hasSpikedFeet: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    foldAmount: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Matte Bipod',
      values: { colorway: 'matte_tactical', accentColor: '', legLength: 0.34, hasSpikedFeet: false, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Stand',
      values: { colorway: 'olive_field', accentColor: '', legLength: 0.24, hasSpikedFeet: false, foldAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Spiked Long-Range',
      values: { colorway: 'flat_dark_earth', accentColor: '', legLength: 0.46, hasSpikedFeet: true, foldAmount: 0.0, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Ops Tritium Bipod',
      values: { colorway: 'matte_tactical', accentColor: '#00E5FF', legLength: 0.36, hasSpikedFeet: true, foldAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stowed Desert Bipod',
      values: { colorway: 'flat_dark_earth', accentColor: '#FF9E2C', legLength: 0.38, hasSpikedFeet: false, foldAmount: 0.9, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'field_spotting_scope',
    'tactical_rangefinder',
    'hard_shell_rifle_case',
    'portable_tripod_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_tactical', 'flat_dark_earth', 'olive_field'], 'matte_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const legLength = clamp(options.legLength, 0.24, 0.46, 0.34);
  const hasSpikedFeet = Boolean(options.hasSpikedFeet);
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, legLength, hasSpikedFeet, foldAmount, nightMode, scale: scaleVal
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
    matte_tactical:  { chassis: '#363C45', steel: '#AEB8C4', accent: '#D4A24C', rubber: '#22262C', glow: '#00E5FF' },
    flat_dark_earth: { chassis: '#8B7355', steel: '#9CA6B2', accent: '#C88D38', rubber: '#2B2621', glow: '#FF9E2C' },
    olive_field:     { chassis: '#4D5B45', steel: '#A8B2BA', accent: '#D4A24C', rubber: '#242923', glow: '#56E37A' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_tactical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const baseSplayRad = 26 * (Math.PI / 180);
  const activeSplayRad = baseSplayRad * (1 - foldAmount * 0.55);
  const foldRad = foldAmount * (Math.PI * 0.5);

  const totalLegLen = legLength * S;
  const upperLen = totalLegLen * 0.56;
  const lowerLen = totalLegLen * 0.44;
  const yokeW = 0.135 * S;
  const yokeH = 0.048 * S;
  const yokeD = 0.072 * S;
  const yokeHalfW = yokeW * 0.5 + 0.012 * S;
  const yokeY = totalLegLen * Math.cos(baseSplayRad);
  const turretH = 0.026 * S;
  const saddleH = 0.032 * S;
  const saddleW = 0.064 * S;
  const saddleD = 0.088 * S;
  const railTopY = yokeY + yokeH * 0.5 + turretH + saddleH;

  const rUpper = 0.0155 * S;
  const rInner = 0.0105 * S;
  const rFoot = 0.024 * S;
  const rPin = 0.0085 * S;
  const rKnob = 0.021 * S;
  const rSpring = 0.009 * S;

  const L = strictLayout({
    S, smooth, baseSplayRad, activeSplayRad, foldRad,
    totalLegLen, upperLen, lowerLen,
    yokeW, yokeH, yokeD, yokeHalfW, yokeY,
    turretH, saddleH, saddleW, saddleD, railTopY,
    rUpper, rInner, rFoot, rPin, rKnob, rSpring
  });

  const matChassis = makeMat('mat_bipod_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.42,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_bipod_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matAccent = makeMat('mat_bipod_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_bipod_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_bipod_knurl', 'metal_hardware', {
    color: pal.chassis,
    roughness: 0.52,
    metalness: 0.36,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_bipod_glass', 'glass_clear', {
    color: '#B8ECFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_bipod_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_tactical;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bipod_chassis) matByName.mat_bipod_chassis.color.set(p.chassis);
    if (matByName.mat_bipod_knurl) matByName.mat_bipod_knurl.color.set(p.chassis);
    if (matByName.mat_bipod_steel) matByName.mat_bipod_steel.color.set(p.steel);
    if (matByName.mat_bipod_accent) matByName.mat_bipod_accent.color.set(p.accent);
    if (matByName.mat_bipod_rubber) matByName.mat_bipod_rubber.color.set(p.rubber);
    if (matByName.mat_bipod_glow) {
      matByName.mat_bipod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bipod_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bipod_glow, gHex, 1.45);
    }
  });

  const yokeGroup = makeGroup('bipod_yoke_group');
  animGroup.add(yokeGroup);

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.009 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.92
  }));
  const yokeMesh = markNamedPart(makeMesh('bipod_yoke_body', yokeGeo, matChassis));
  yokeMesh.position.set(0, L.yokeY, 0);
  yokeGroup.add(yokeMesh);
  yokeGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_bipod_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D-BP2', w * 0.5, h * 0.38, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CANT +/- 15 DEG', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('bipod_front_badge', yokeMesh, matSpecDecal, [L.yokeW * 0.64, L.yokeH * 0.66], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: yokeGroup
  });

  const turretGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, L.turretH * 0.38],
    [0.022 * S, L.turretH * 0.58],
    [0.025 * S, L.turretH],
    [0, L.turretH]
  ], 18);
  const turretMesh = markNamedPart(makeMesh('bipod_cant_turret', turretGeo, matSteel));
  turretMesh.position.set(0, L.yokeY + L.yokeH * 0.5 - 0.004 * S, 0);
  yokeGroup.add(turretMesh);
  turretGeo.dispose();

  const sw = L.saddleW * 0.5;
  const sh = L.saddleH;
  const saddleProfile = [
    [-sw * 0.85, 0],
    [sw * 0.85, 0],
    [sw, sh * 0.45],
    [sw * 0.92, sh],
    [sw * 0.62, sh],
    [sw * 0.52, sh * 0.62],
    [-sw * 0.52, sh * 0.62],
    [-sw * 0.62, sh],
    [-sw * 0.92, sh],
    [-sw, sh * 0.45]
  ];
  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddleProfile, L.saddleD, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
  }));
  const saddleMesh = markNamedPart(makeMesh('bipod_rail_saddle', saddleGeo, matChassis));
  saddleMesh.position.set(0, L.yokeY + L.yokeH * 0.5 + L.turretH - 0.004 * S, 0);
  yokeGroup.add(saddleMesh);
  saddleGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW * 0.52, 0.008 * S, 0.011 * S, 0.002 * S, 1, 2.4));
  for (const lz of [-0.026 * S, 0, 0.026 * S]) {
    const lug = makeMesh(`bipod_rail_lug_${lz === 0 ? 'm' : (lz > 0 ? 'f' : 'b')}`, lugGeo, matSteel);
    lug.position.set(0, L.railTopY - 0.011 * S, lz);
    yokeGroup.add(lug);
  }
  lugGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.saddleH * 0.86, L.saddleD * 0.88, 0.003 * S, 2, L.smooth));
  const jawMesh = markNamedPart(makeMesh('bipod_clamp_jaw', jawGeo, matSteel));
  jawMesh.position.set(-(L.saddleW * 0.5 + 0.004 * S), L.railTopY - L.saddleH * 0.52, 0);
  yokeGroup.add(jawMesh);
  jawGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.006 * S, -0.008 * S],
    [0.006 * S, 0.006 * S],
    [0.0045 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 8);
  for (const [bIdx, bz] of [[-0.022 * S], [0.022 * S]].map((v, i) => [i + 1, v[0]])) {
    const bolt = makeMesh(`bipod_clamp_bolt_${bIdx}`, boltGeo, matAccent);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(-(L.saddleW * 0.5 + 0.011 * S), L.railTopY - L.saddleH * 0.52, bz);
    yokeGroup.add(bolt);
  }
  boltGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', yokeGroup, [L.saddleW * 0.5 + 0.005 * S, L.railTopY - L.saddleH * 0.52, 0.014 * S], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 90] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0] });
  const leverCamGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.009 * S, -0.010 * S],
    [0.009 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 12);
  const leverCam = makeMesh('bipod_qd_cam', leverCamGeo, matAccent);
  leverOffset.add(leverCam);
  leverCamGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, 0.048 * S, 0.003 * S, 2, L.smooth));
  const leverArm = markNamedPart(makeMesh('bipod_qd_lever_arm', leverArmGeo, matKnurl));
  leverArm.position.set(0.008 * S, 0, -0.020 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.52, 0],
    [L.rKnob * 0.52, 0.014 * S],
    [L.rKnob, 0.018 * S],
    [L.rKnob, 0.036 * S],
    [L.rKnob * 0.84, 0.041 * S],
    [0, 0.041 * S]
  ], 18);
  const cantKnob = markNamedPart(makeMesh('bipod_cant_knob', knobGeo, matKnurl));
  cantKnob.rotation.x = -Math.PI * 0.5;
  cantKnob.position.set(0, L.yokeY - 0.004 * S, -L.yokeD * 0.5 + 0.004 * S);
  yokeGroup.add(cantKnob);
  knobGeo.dispose();

  const levelBayGeo = makeRecessedPanel(0.044 * S, 0.018 * S, 0.018 * S, 0.004 * S, 0.009 * S, 0.002 * S, { upAxis: '-z' });
  const levelBay = markNamedPart(makeMesh('bipod_level_housing', levelBayGeo, matChassis));
  levelBay.position.set(0, L.yokeY + L.yokeH * 0.5 + L.turretH * 0.45, -L.saddleD * 0.5 + 0.002 * S);
  yokeGroup.add(levelBay);
  levelBayGeo.dispose();

  const vialGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.0042 * S, -0.014 * S],
    [0.0042 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  const levelVial = makeMesh('bipod_tritium_vial', vialGeo, matGlow, false);
  levelVial.rotation.z = Math.PI * 0.5;
  levelVial.position.set(0, L.yokeY + L.yokeH * 0.5 + L.turretH * 0.45, -L.saddleD * 0.5 - 0.002 * S);
  yokeGroup.add(levelVial);
  vialGeo.dispose();

  const glassCoverGeo = makeRoundedBox(0.034 * S, 0.010 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const glassCover = makeMesh('bipod_level_glass', glassCoverGeo, matGlass, false);
  glassCover.position.set(0, L.yokeY + L.yokeH * 0.5 + L.turretH * 0.45, -L.saddleD * 0.5 - 0.007 * S);
  yokeGroup.add(glassCover);
  glassCoverGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const lockLed = makeMesh('bipod_lock_led', ledGeo, matGlow, false);
  lockLed.position.set(L.yokeW * 0.36, L.yokeY + L.yokeH * 0.16, L.yokeD * 0.5 + 0.002 * S);
  yokeGroup.add(lockLed);
  ledGeo.dispose();

  const slingPostGeo = makeLatheProfile([
    [0, 0],
    [0.007 * S, 0],
    [0.005 * S, -0.014 * S],
    [0, -0.014 * S]
  ], 10);
  const slingPost = makeMesh('bipod_sling_stud', slingPostGeo, matSteel);
  slingPost.position.set(0, L.yokeY - L.yokeH * 0.5 + 0.003 * S, 0);
  yokeGroup.add(slingPost);
  slingPostGeo.dispose();

  const slingLoop = makeMesh('bipod_sling_loop', new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 14), matSteel);
  slingLoop.position.set(0, L.yokeY - L.yokeH * 0.5 - 0.016 * S, 0);
  yokeGroup.add(slingLoop);

  if (hasSpikedFeet) {
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.056 * S, 0.003 * S, 2, L.smooth));
    const sideRail = markNamedPart(makeMesh('bipod_side_micro_rail', sideRailGeo, matSteel));
    sideRail.position.set(-(L.yokeHalfW + 0.016 * S), L.yokeY + 0.004 * S, 0);
    yokeGroup.add(sideRail);
    sideRailGeo.dispose();
  }

  const quadrantPts = [
    [-0.020 * S, 0.018 * S],
    [0.022 * S, 0.018 * S],
    [0.026 * S, 0.002 * S],
    [0.018 * S, -0.022 * S],
    [-0.014 * S, -0.022 * S],
    [-0.024 * S, -0.004 * S]
  ];
  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadrantPts, 0.014 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const hingePinGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rPin, -0.022 * S],
    [L.rPin, 0.022 * S],
    [0, 0.022 * S]
  ], 12);

  const upperLegGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rUpper * 1.15, 0.012 * S],
    [L.rUpper * 1.15, -0.018 * S],
    [L.rUpper, -0.024 * S],
    [L.rUpper, -L.upperLen + 0.026 * S],
    [L.rUpper * 1.12, -L.upperLen + 0.020 * S],
    [L.rUpper * 1.12, -L.upperLen],
    [0, -L.upperLen]
  ], 16);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rUpper * 1.28, 0],
    [L.rUpper * 1.32, -0.006 * S],
    [L.rUpper * 1.32, -0.026 * S],
    [L.rUpper * 1.24, -0.032 * S],
    [0, -0.032 * S]
  ], 16);

  const springPairs = [[0, 0], [L.rSpring * 0.72, 0]];
  const springLen = L.upperLen * 0.56;
  const coils = 8;
  for (let ci = 0; ci <= coils * 2; ci++) {
    const t = ci / (coils * 2);
    const rr = ci % 2 === 0 ? L.rSpring : L.rSpring * 0.68;
    springPairs.push([rr, -t * springLen]);
  }
  springPairs.push([0, -springLen]);
  const springGeo = makeLatheProfile(springPairs, 12);

  const innerPairs = [[0, 0.020 * S], [L.rInner, 0.020 * S]];
  const notchCount = 4;
  for (let ni = 1; ni <= notchCount; ni++) {
    const ny = -L.lowerLen * (0.14 + ni * 0.16);
    innerPairs.push([L.rInner, ny + 0.004 * S]);
    innerPairs.push([L.rInner * 0.80, ny]);
    innerPairs.push([L.rInner, ny - 0.004 * S]);
  }
  innerPairs.push([L.rInner, -L.lowerLen + 0.016 * S]);
  innerPairs.push([L.rInner * 1.18, -L.lowerLen + 0.012 * S]);
  innerPairs.push([0, -L.lowerLen + 0.012 * S]);
  const innerLegGeo = makeLatheProfile(innerPairs, 14);

  const footGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rInner * 1.35, 0.018 * S],
    [L.rFoot * 0.78, 0.008 * S],
    [L.rFoot * 0.96, 0.002 * S],
    [L.rFoot, -0.008 * S],
    [L.rFoot * 0.92, -0.016 * S],
    [0, -0.016 * S]
  ], 16);

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  const ankleGeo = new THREE.SphereGeometry(L.rInner * 1.32, 10, 8);
  const clawPts = [
    [-0.005 * S, 0.012 * S],
    [0.006 * S, 0.012 * S],
    [0.014 * S, -0.014 * S],
    [0.004 * S, -0.022 * S],
    [-0.004 * S, -0.006 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.005 * S, 0.0012 * S, {
    axis: 'z', cornerRadius: 0.001 * S, bevelSegments: 1
  }));

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const quad = makeMesh(`bipod_detent_quad_${tag}`, quadrantGeo, matSteel);
    quad.position.set(sx * (L.yokeW * 0.5 + 0.005 * S), L.yokeY - 0.002 * S, 0);
    yokeGroup.add(quad);

    const pin = makeMesh(`bipod_hinge_pin_${tag}`, hingePinGeo, matAccent);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.yokeHalfW, L.yokeY, 0);
    yokeGroup.add(pin);

    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${tag}_pivot`, yokeGroup, [sx * L.yokeHalfW, L.yokeY, 0], {
      role: 'leg_fold_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] },
      defaultOpenRatio: foldAmount
    }));

    const legOffset = makeOffsetGroup(legPivot, `leg_${tag}_offset`, {
      rot: [-L.foldRad, 0, sx * L.activeSplayRad]
    });

    const upperMesh = markNamedPart(makeMesh(`bipod_upper_leg_${tag}`, upperLegGeo, matChassis));
    legOffset.add(upperMesh);

    const collarMesh = makeMesh(`bipod_lock_collar_${tag}`, collarGeo, matKnurl);
    collarMesh.position.set(0, -L.upperLen + 0.028 * S, 0);
    legOffset.add(collarMesh);

    const btnMesh = makeMesh(`bipod_release_btn_${tag}`, btnGeo, matAccent);
    btnMesh.position.set(sx * (L.rUpper + 0.005 * S), -L.upperLen + 0.016 * S, 0);
    legOffset.add(btnMesh);

    const springMesh = makeMesh(`bipod_return_spring_${tag}`, springGeo, matSteel);
    springMesh.position.set(-sx * (L.rUpper * 0.65), -0.016 * S, L.rUpper * 1.15);
    legOffset.add(springMesh);

    makeStrutBetween(
      `bipod_spring_lug_${tag}`,
      [0, -0.016 * S - springLen, 0],
      [-sx * (L.rUpper * 0.65), -0.016 * S - springLen, L.rUpper * 1.15],
      0.0045 * S,
      matAccent,
      { embed: 0.004 * S, radialSeg: 8, parent: legOffset }
    );

    const extPivot = markNamedPart(mountPivotAtLocal(`ext_${tag}_pivot`, legOffset, [0, -L.upperLen, 0], {
      role: 'leg_extension',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-0.10 * S, 0] },
      slideAxis: [0, -1, 0],
      defaultOpenRatio: 0
    }));

    const innerMesh = markNamedPart(makeMesh(`bipod_inner_leg_${tag}`, innerLegGeo, matSteel));
    extPivot.add(innerMesh);

    const ankleMesh = makeMesh(`bipod_ankle_${tag}`, ankleGeo, matAccent);
    ankleMesh.position.set(0, -L.lowerLen + 0.016 * S, 0);
    extPivot.add(ankleMesh);

    const footGroup = makeGroup(`bipod_foot_group_${tag}`);
    footGroup.position.set(0, -L.lowerLen + 0.016 * S, 0);
    footGroup.rotation.set(L.foldRad * 0.15, 0, -sx * L.activeSplayRad);
    extPivot.add(footGroup);

    const footPad = markNamedPart(makeMesh(`bipod_foot_pad_${tag}`, footGeo, matRubber));
    footGroup.add(footPad);

    if (hasSpikedFeet) {
      const spikeRing = makeMesh(`bipod_spike_ring_${tag}`, new THREE.TorusGeometry(L.rFoot * 0.92, 0.0042 * S, 8, 16), matSteel);
      spikeRing.rotation.x = Math.PI * 0.5;
      spikeRing.position.set(0, -0.004 * S, 0);
      footGroup.add(spikeRing);

      for (let si = 0; si < 3; si++) {
        const ang = (si * Math.PI * 2) / 3 + (sx > 0 ? 0.3 : -0.3);
        const claw = makeMesh(`bipod_claw_${tag}_${si + 1}`, clawGeo, matSteel);
        claw.position.set(Math.cos(ang) * L.rFoot * 0.78, -0.006 * S, Math.sin(ang) * L.rFoot * 0.78);
        claw.rotation.y = -ang;
        footGroup.add(claw);
      }
    }
  }

  quadrantGeo.dispose();
  hingePinGeo.dispose();
  upperLegGeo.dispose();
  collarGeo.dispose();
  springGeo.dispose();
  innerLegGeo.dispose();
  footGeo.dispose();
  btnGeo.dispose();
  ankleGeo.dispose();
  clawGeo.dispose();

  addSocket('top_stack', yokeGroup, [0, L.railTopY, 0], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small', 'pickup']
  });
  addSocket('slot_1', yokeGroup, [-(L.yokeHalfW + (hasSpikedFeet ? 0.022 : 0.012) * S), L.yokeY + 0.004 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bipod_bounds',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(yokeMesh, {
    name: 'col_bipod_yoke',
    type: 'box',
    parentNode: yokeGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}