// Asset: marine_anchor_fluke | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Articulated stockless marine anchor with twin pivoting spade flukes, bow shackle,
// fluke-lock trip lever, harbor oak deck chock cradle, and optional mooring chain & hawser.

export const meta = {
  id: 'marine_anchor_fluke',
  name: 'Marine Anchor Fluke',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'nautical_prop', 'customizable_colorway'],
  sceneTags: ['marine', 'anchor', 'fluke', 'harbor', 'nautical', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the forged mooring shackle bow for hanging lanterns or tow lines',
    slot_1: 'Front timber cradle deck pad for small harbor tools or rope pickups',
    slot_2: 'Crown center tripping ring for buoy line or status indicator effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'brass_admiral', 'weathered_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flukeSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hasMooringChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flukeAngle: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Harbor Anchor',
      values: { colorway: 'forged_iron', accentColor: '', flukeSpan: 0.88, hasMooringChain: true, flukeAngle: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Skiff Anchor',
      values: { colorway: 'weathered_harbor', accentColor: '', flukeSpan: 0.65, hasMooringChain: false, flukeAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Admiral Heavy Fluke',
      values: { colorway: 'brass_admiral', accentColor: '', flukeSpan: 1.15, hasMooringChain: true, flukeAngle: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Mooring',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', flukeSpan: 0.95, hasMooringChain: true, flukeAngle: -0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Brass Display Fluke',
      values: { colorway: 'brass_admiral', accentColor: '#FF9E2C', flukeSpan: 1.05, hasMooringChain: false, flukeAngle: -0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'brass_ship_compass_stand',
    'coiled_hemp_hawser_drum',
    'coastal_storm_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'brass_admiral', 'weathered_harbor'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flukeSpan = clamp(options.flukeSpan, 0.65, 1.15, 0.88);
  const hasMooringChain = options.hasMooringChain !== undefined ? Boolean(options.hasMooringChain) : true;
  const flukeAngle = clamp(options.flukeAngle, -1.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, flukeSpan, hasMooringChain, flukeAngle, nightMode, scale: scaleVal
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
    forged_iron:      { iron: '#3A414A', brass: '#D4A24C', wood: '#8E5E35', rope: '#C9AE7A', paint: '#C93B4B', glow: '#FF9E2C' },
    brass_admiral:    { iron: '#4B5563', brass: '#E2B352', wood: '#6E4726', rope: '#DFC798', paint: '#2F6FD6', glow: '#00E5FF' },
    weathered_harbor: { iron: '#4A5559', brass: '#B68A4C', wood: '#7D6044', rope: '#B89E6F', paint: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = flukeSpan * S;
  const cradleW = Math.max(0.76 * S, spanW * 0.96);
  const cradleH = 0.14 * S;
  const cradleD = 0.56 * S;
  const railH = 0.08 * S;
  const crownPinY = cradleH + 0.15 * S;
  const shankW = 0.125 * S;
  const shankD = 0.105 * S;
  const shankH = 0.86 * S;
  const shankTopY = crownPinY + shankH;
  const shacklePinY = shankTopY + 0.065 * S;
  const flukeOffsetX = Math.max(shankW * 0.5 + 0.115 * S, spanW * 0.36);
  const flukeLen = 0.64 * S;
  const flukeThick = 0.052 * S;
  const rDrum = 0.062 * S;
  const rShackle = 0.024 * S;
  const rRivet = 0.011 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, spanW, cradleW, cradleH, cradleD, railH, crownPinY,
    shankW, shankD, shankH, shankTopY, shacklePinY,
    flukeOffsetX, flukeLen, flukeThick, rDrum, rShackle, rRivet, smoothness
  });

  const matIron = makeMat('mat_anchor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_anchor_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_hawser_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matPaint = makeMat('mat_hazard_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.06
  });
  const matBeacon = makeMat('mat_beacon_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_hawser_rope) matByName.mat_hawser_rope.color.set(p.rope);
    if (matByName.mat_hazard_paint) matByName.mat_hazard_paint.color.set(p.paint);
    if (matByName.mat_beacon_gem) {
      matByName.mat_beacon_gem.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_beacon_gem, gHex, 1.45);
    }
  });

  // 1. Harbor Timber Deck Chock Cradle (Primary Base)
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cradleW, L.cradleH, L.cradleD, 0.020 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.94 }
  ));
  const cradleMesh = markNamedPart(makeMesh('anchor_cradle_base', cradleGeo, matWood));
  cradleMesh.position.set(0, L.cradleH * 0.5, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.13 * S, L.railH, L.cradleD * 0.68, 0.014 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.88 }
  ));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.cradleH + 0.012 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const chock = makeMesh(`cradle_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matWood);
    chock.position.set(sx * (L.shankW * 0.5 + 0.062 * S), L.cradleH + L.railH * 0.5 - 0.012 * S, 0);
    chock.rotation.y = (rand() - 0.5) * 0.03;
    animGroup.add(chock);

    for (const sz of [-1, 1]) {
      const brk = makeMesh(`cradle_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.cradleW * 0.5 - 0.022 * S), L.cradleH * 0.5, sz * (L.cradleD * 0.5 - 0.022 * S));
      animGroup.add(brk);

      const rv = makeMesh(`cradle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cradleW * 0.5 - 0.020 * S), L.cradleH + 0.008 * S, sz * (L.cradleD * 0.5 - 0.020 * S));
      animGroup.add(rv);
    }
  }
  chockGeo.dispose();
  bracketGeo.dispose();

  // Recessed Front Nameplate & Maritime Specification Decal
  const plaqueW = 0.28 * S;
  const plaqueH = 0.088 * S;
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, 0.026 * S, 0.014 * S, 0.010 * S, 0.004 * S, { face: '+z' });
  const plaqueFrame = markNamedPart(makeMesh('cradle_plaque_frame', plaqueGeo, matBrass));
  plaqueFrame.position.set(0, L.cradleH * 0.52, L.cradleD * 0.5 + 0.004 * S);
  animGroup.add(plaqueFrame);
  plaqueGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    drawCivilizationMotif(ctx2d, h - 24, h - 24, 'maritime_anchor', {
      bgColor: '#242A32', primaryColor: '#D4A24C', accentColor: '#FFF6E5', transparentBg: true
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-IV FLUKE', h + 8, h * 0.38, w - h - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SWL 450 KG · PORT', h + 8, h * 0.72, w - h - 36);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.22, transparent: false });

  mountSurfaceDecal('anchor_spec_plate', plaqueFrame, matSpecDecal, [plaqueW * 0.86, plaqueH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.008 * S,
    parent: animGroup
  });

  // Asymmetric Harbor Marker Beacon on Front-Left Cradle Corner (with standard core_pivot)
  const beaconX = -L.cradleW * 0.34;
  const beaconZ = L.cradleD * 0.26;
  const beaconBaseGeo = makeLatheProfile(
    [[0, 0], [0.056 * S, 0], [0.052 * S, 0.022 * S], [0.042 * S, 0.045 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]],
    14
  );
  const beaconBase = markNamedPart(makeMesh('harbor_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(beaconX, L.cradleH - 0.010 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [beaconX, L.cradleH + 0.072 * S, beaconZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));
  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const beaconCore = makeMesh('harbor_beacon_core', beaconCoreGeo, matBeacon, false);
  corePivot.add(beaconCore);
  beaconCoreGeo.dispose();

  const glassDomeGeo = makeLatheProfile(
    [[0, 0], [0.040 * S, 0], [0.042 * S, 0.052 * S], [0.032 * S, 0.078 * S], [0.014 * S, 0.092 * S], [0, 0.095 * S]],
    14
  );
  const glassDome = makeMesh('harbor_beacon_glass', glassDomeGeo, matGlass, false);
  glassDome.position.set(beaconX, L.cradleH + 0.042 * S, beaconZ);
  animGroup.add(glassDome);
  glassDomeGeo.dispose();

  const beaconCapGeo = makeLatheProfile(
    [[0, 0], [0.048 * S, 0], [0.044 * S, 0.016 * S], [0.018 * S, 0.030 * S], [0, 0.032 * S]],
    12
  );
  const beaconCap = makeMesh('harbor_beacon_cap', beaconCapGeo, matBrass);
  beaconCap.position.set(beaconX, L.cradleH + 0.130 * S, beaconZ);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  // 2. Central Crown Pedestal & Forged Tapered Anchor Shank
  const crownSeatGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankW * 1.48, L.crownPinY - L.cradleH + 0.045 * S, L.shankD * 1.62, 0.018 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.88 }
  ));
  const crownSeat = markNamedPart(makeMesh('anchor_crown_seat', crownSeatGeo, matIron));
  crownSeat.position.set(0, L.cradleH + (L.crownPinY - L.cradleH) * 0.5, 0);
  animGroup.add(crownSeat);
  crownSeatGeo.dispose();

  const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, L.crownPinY - 0.02 * S, 0],
      [0, L.crownPinY + L.shankH * 0.45, 0],
      [0, L.shankTopY - 0.04 * S, 0],
      [0, L.shankTopY + 0.02 * S, 0]
    ],
    [
      { t: 0.0, profile: 'rect', scaleX: L.shankW * 0.62, scaleY: L.shankD * 0.64 },
      { t: 0.45, profile: 'rect', scaleX: L.shankW * 0.48, scaleY: L.shankD * 0.50 },
      { t: 0.90, profile: 'rect', scaleX: L.shankW * 0.40, scaleY: L.shankD * 0.44 },
      { t: 1.0, profile: 'rect', scaleX: L.shankW * 0.56, scaleY: L.shankD * 0.56 }
    ],
    { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  ));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  animGroup.add(shankMesh);
  shankGeo.dispose();

  // Painted High-Vis Marine Collar & Dual Front/Back Foundry Medallions
  const collarGeo = makeLatheProfile(
    [[0, 0], [L.shankW * 0.64, 0], [L.shankW * 0.68, 0.018 * S], [L.shankW * 0.68, 0.088 * S], [L.shankW * 0.64, 0.106 * S], [0, 0.106 * S]],
    14
  );
  const shankCollar = markNamedPart(makeMesh('shank_enamel_collar', collarGeo, matPaint));
  shankCollar.position.set(0, L.crownPinY + L.shankH * 0.62, 0);
  animGroup.add(shankCollar);
  collarGeo.dispose();

  const badgeGeo = makeLatheProfile(
    [[0, 0], [0.036 * S, 0], [0.034 * S, 0.012 * S], [0.026 * S, 0.018 * S], [0, 0.018 * S]],
    12
  );
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const badge = makeMesh(`shank_foundry_badge_${tag}`, badgeGeo, matBrass);
    badge.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    badge.position.set(0, L.crownPinY + L.shankH * 0.67, sz * (L.shankD * 0.48 + 0.022 * S));
    animGroup.add(badge);
  }
  badgeGeo.dispose();

  // Top Shank Eye Boss & Shackle Clevis Pin
  const eyeRingGeo = makeBeveledExtrude(
    [
      [-0.068 * S, -0.040 * S], [0.068 * S, -0.040 * S],
      [0.072 * S, 0.042 * S], [0.042 * S, 0.095 * S],
      [-0.042 * S, 0.095 * S], [-0.072 * S, 0.042 * S]
    ],
    0.056 * S, 0.008 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  );
  const eyeBoss = markNamedPart(makeMesh('shank_eye_boss', eyeRingGeo, matIron));
  eyeBoss.position.set(0, L.shankTopY + 0.020 * S, 0);
  animGroup.add(eyeBoss);
  eyeRingGeo.dispose();

  const shacklePinGeo = makeLatheProfile(
    [[0, -0.095 * S], [0.024 * S, -0.095 * S], [0.024 * S, -0.072 * S], [0.018 * S, -0.070 * S], [0.018 * S, 0.070 * S], [0.024 * S, 0.072 * S], [0.024 * S, 0.095 * S], [0, 0.095 * S]],
    12
  );
  const shacklePin = makeMesh('shackle_clevis_pin', shacklePinGeo, matBrass);
  shacklePin.rotation.z = -Math.PI * 0.5;
  shacklePin.position.set(0, L.shacklePinY, 0);
  animGroup.add(shacklePin);
  shacklePinGeo.dispose();

  // 3. Articulated Top Bow Shackle (Zeroed Rest Pose)
  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.shacklePinY, 0], {
    role: 'shackle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: flukeAngle * 0.35
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_tilt_offset', { rot: [flukeAngle * 0.35, 0, 0] });

  const shacklePts = [
    [-0.068 * S, 0, 0],
    [-0.088 * S, 0.075 * S, 0],
    [-0.074 * S, 0.165 * S, 0],
    [0, 0.215 * S, 0],
    [0.074 * S, 0.165 * S, 0],
    [0.088 * S, 0.075 * S, 0],
    [0.068 * S, 0, 0]
  ];
  const shackleBowGeo = makeTaperedTube(shacklePts, L.rShackle, 20, 10, { profile: 'round', capEnds: true });
  const shackleBow = markNamedPart(makeMesh('anchor_shackle_bow', shackleBowGeo, matIron));
  shackleOffset.add(shackleBow);
  shackleBowGeo.dispose();

  const earGeo = makeLatheProfile(
    [[0, -0.018 * S], [0.036 * S, -0.018 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]],
    12
  );
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`shackle_ear_${tag}`, earGeo, matIron);
    ear.rotation.z = -Math.PI * 0.5;
    ear.position.set(sx * 0.064 * S, 0, 0);
    shackleOffset.add(ear);
  }
  earGeo.dispose();

  // 4. Hero Articulated Twin Marine Flukes (Zeroed Rest Pose)
  const flukePivot = markNamedPart(mountPivotAtLocal('fluke_pivot', animGroup, [0, L.crownPinY, 0], {
    role: 'fluke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: flukeAngle
  }));
  const flukeOffset = makeOffsetGroup(flukePivot, 'fluke_tilt_offset', { rot: [flukeAngle * 0.62, 0, 0] });

  const halfDrum = L.flukeOffsetX + 0.065 * S;
  const drumGeo = makeLatheProfile(
    [
      [0, -halfDrum], [L.rDrum * 0.88, -halfDrum],
      [L.rDrum, -halfDrum + 0.018 * S], [L.rDrum, halfDrum - 0.018 * S],
      [L.rDrum * 0.88, halfDrum], [0, halfDrum]
    ],
    14
  );
  const crownDrum = markNamedPart(makeMesh('crown_hinge_drum', drumGeo, matIron));
  crownDrum.rotation.z = -Math.PI * 0.5;
  flukeOffset.add(crownDrum);
  drumGeo.dispose();

  const capGeo = makeLatheProfile(
    [[0, 0], [L.rDrum * 0.82, 0], [L.rDrum * 0.78, 0.024 * S], [L.rDrum * 0.45, 0.036 * S], [0, 0.036 * S]],
    8
  );
  const flukePts = [
    [-0.088 * S, -0.055 * S],
    [0.088 * S, -0.055 * S],
    [0.128 * S, 0.24 * S],
    [0.082 * S, 0.46 * S],
    [0.018 * S, L.flukeLen],
    [-0.018 * S, L.flukeLen],
    [-0.082 * S, 0.46 * S],
    [-0.128 * S, 0.24 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, L.flukeThick, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.02 * S], [0.024 * S, 0.02 * S], [0.012 * S, L.flukeLen * 0.82], [-0.012 * S, L.flukeLen * 0.82]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tipBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.048 * S, L.flukeThick + 0.016 * S, 0.008 * S, 1, 2.5));
  const palmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.042 * S, 0.145 * S, 0.010 * S, 1, 2.6));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.085 * S, 0.082 * S, 0.010 * S, 1, 2.6));

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`crown_cap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * halfDrum, 0, 0);
    flukeOffset.add(cap);

    const fluke = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matIron));
    fluke.position.set(sx * L.flukeOffsetX, 0.01 * S, 0);
    fluke.rotation.z = -sx * 0.08;
    flukeOffset.add(fluke);

    for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
      const rib = makeMesh(`fluke_spine_${tag}_${fTag}`, ribGeo, matBrass);
      rib.position.set(sx * L.flukeOffsetX, 0.01 * S, sz * (L.flukeThick * 0.5 + 0.006 * S));
      rib.rotation.z = -sx * 0.08;
      flukeOffset.add(rib);
    }

    const tipBand = makeMesh(`fluke_tip_band_${tag}`, tipBandGeo, matPaint);
    tipBand.position.set(sx * (L.flukeOffsetX - 0.035 * S), L.flukeLen * 0.72, 0);
    tipBand.rotation.z = -sx * 0.08;
    flukeOffset.add(tipBand);

    const palm = makeMesh(`crown_tripping_palm_${tag}`, palmGeo, matIron);
    palm.position.set(sx * (L.flukeOffsetX * 0.72), -L.rDrum * 0.92, 0);
    flukeOffset.add(palm);

    const gusset = makeMesh(`crown_gusset_${tag}`, gussetGeo, matBrass);
    gusset.position.set(sx * (L.flukeOffsetX - 0.045 * S), 0.015 * S, 0);
    flukeOffset.add(gusset);

    const fRivet = makeMesh(`fluke_heel_rivet_${tag}`, rivetGeo, matBrass);
    fRivet.position.set(sx * L.flukeOffsetX, 0.06 * S, L.flukeThick * 0.5 + 0.012 * S);
    flukeOffset.add(fRivet);
  }
  capGeo.dispose();
  flukeGeo.dispose();
  ribGeo.dispose();
  tipBandGeo.dispose();
  palmGeo.dispose();
  gussetGeo.dispose();
  rivetGeo.dispose();

  // 5. Articulated Fluke-Lock Pawl Lever (Satisfies hinge_mechanism lever_pivot contract)
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.shankW * 0.62, L.crownPinY + 0.095 * S, L.shankD * 0.58],
    {
      role: 'lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 35] },
      defaultOpenRatio: Math.abs(flukeAngle) * 0.5
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_trip_offset', { rot: [-Math.abs(flukeAngle) * 0.45, 0, 0] });

  const leverHubGeo = makeLatheProfile(
    [[0, -0.018 * S], [0.026 * S, -0.018 * S], [0.026 * S, 0.018 * S], [0, 0.018 * S]],
    10
  );
  const leverHub = makeMesh('lock_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('lock_lever_arm', [0, 0, 0], [0.015 * S, 0.145 * S, 0.068 * S], [0.012 * S, 0.010 * S], matBrass, {
    embed: 0.010 * S, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const leverKnob = markNamedPart(makeMesh('lock_lever_knob', knobGeo, matPaint));
  leverKnob.position.set(0.015 * S, 0.148 * S, 0.070 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Optional Structure: Forged Mooring Chain, Coiled Hemp Hawser & Deck Cleat
  if (hasMooringChain) {
    const linkPts = [
      [-0.032 * S, -0.048 * S, 0],
      [0.032 * S, -0.048 * S, 0],
      [0.042 * S, 0, 0],
      [0.032 * S, 0.048 * S, 0],
      [-0.032 * S, 0.048 * S, 0],
      [-0.042 * S, 0, 0]
    ];
    const linkGeo = makeTaperedTube(linkPts, 0.013 * S, 14, 8, { closed: true, profile: 'round' });
    const chainPositions = [
      [-0.14 * S, L.cradleH + 0.022 * S, L.cradleD * 0.30, 0.35, 0.25, 0.85],
      [-0.17 * S, L.cradleH + 0.078 * S, L.cradleD * 0.24, 0.15, 1.45, 0.45],
      [-0.14 * S, L.cradleH + 0.148 * S, L.cradleD * 0.19, 0.25, 0.30, 0.22],
      [-0.11 * S, L.cradleH + 0.222 * S, L.cradleD * 0.16, 0.10, 1.65, 0.18],
      [-0.08 * S, L.cradleH + 0.296 * S, L.cradleD * 0.14, 0.15, 0.45, 0.12],
      [-0.05 * S, L.cradleH + 0.368 * S, L.cradleD * 0.11, 0.20, 1.55, -0.15]
    ];
    for (const [ci, [cx, cy, cz, rx, ry, rz]] of chainPositions.entries()) {
      const link = makeMesh(`mooring_chain_link_${ci + 1}`, linkGeo, matIron);
      link.position.set(cx, cy, cz);
      link.rotation.set(rx, ry, rz);
      animGroup.add(link);
    }
    linkGeo.dispose();

    // Coiled Hemp Hawser & Deck Cleat on Rear-Right Corner (Back-3/4 & Top-Down Polish)
    const coilX = L.cradleW * 0.28;
    const coilZ = -L.cradleD * 0.22;
    const rRope = 0.019 * S;
    for (const [layerIdx, rCoil] of [[0, 0.095 * S], [1, 0.082 * S], [2, 0.068 * S]]) {
      const coilPts = [];
      for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * Math.PI * 2;
        coilPts.push([Math.cos(ang) * rCoil, 0, Math.sin(ang) * rCoil]);
      }
      const coilGeo = makeTaperedTube(coilPts, rRope, 18, 8, { closed: true, profile: 'round' });
      const coil = makeMesh(`hawser_coil_${layerIdx + 1}`, coilGeo, matRope);
      coil.position.set(coilX, L.cradleH + rRope * (0.85 + layerIdx * 1.45), coilZ);
      coil.rotation.y = layerIdx * 0.55;
      animGroup.add(coil);
      coilGeo.dispose();
    }

    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const cleatBase = markNamedPart(makeMesh('deck_cleat_base', cleatBaseGeo, matIron));
    cleatBase.position.set(coilX, L.cradleH + 0.018 * S, coilZ);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatHornGeo = makeLatheProfile(
      [[0, -0.078 * S], [0.014 * S, -0.072 * S], [0.020 * S, -0.030 * S], [0.020 * S, 0.030 * S], [0.014 * S, 0.072 * S], [0, 0.078 * S]],
      10
    );
    const cleatHorn = makeMesh('deck_cleat_horn', cleatHornGeo, matBrass);
    cleatHorn.rotation.z = -Math.PI * 0.5;
    cleatHorn.position.set(coilX, L.cradleH + 0.052 * S, coilZ);
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('top_stack', shackleOffset, [0, 0.215 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cradleW * 0.26, L.cradleH, L.cradleD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', flukeOffset, [0, -L.rDrum * 1.15, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_anchor_cradle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flukePivot, {
    name: 'col_anchor_flukes',
    type: 'box',
    parentNode: flukePivot,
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