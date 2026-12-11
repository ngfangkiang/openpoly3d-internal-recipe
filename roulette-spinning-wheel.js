// Asset: roulette_spinning_wheel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted mahogany bowl, 37-pocket numbered rotor_pivot, brass turret, deflectors, orbiting ball ring_outer_pivot, optional pedestal stand.

export const meta = {
  id: 'roulette_spinning_wheel',
  name: 'Roulette Spinning Wheel',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_spinner', 'minigame_prop', 'customizable_colorway'],
  sceneTags: ['casino', 'roulette', 'wheel', 'minigame', 'spinner', 'tabletop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 34, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial of the central brass turret for trophy toppers or floating status VFX',
    slot_1: 'Front-right chip caddy tray slot for casino chip stacks or small props',
    slot_2: 'Front-left bowl apron slot for dealer markers or small tabletop accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'monte_carlo',
      options: ['monte_carlo', 'vegas_gold', 'cyber_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasPedestalStand: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    spinAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Monte Carlo Tabletop',
      values: { colorway: 'monte_carlo', accentColor: '', wheelRadius: 0.42, hasPedestalStand: false, spinAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Wheel',
      values: { colorway: 'monte_carlo', accentColor: '', wheelRadius: 0.32, hasPedestalStand: false, spinAngle: 0.15, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Vegas Pedestal',
      values: { colorway: 'vegas_gold', accentColor: '', wheelRadius: 0.54, hasPedestalStand: true, spinAngle: 0.35, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon VIP Lounge',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', wheelRadius: 0.46, hasPedestalStand: true, spinAngle: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Standing Wheel',
      values: { colorway: 'vegas_gold', accentColor: '#FF9E2C', wheelRadius: 0.40, hasPedestalStand: true, spinAngle: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'casino_chip_stack_tray',
    'roulette_betting_table',
    'stylized_slot_machine',
    'lucky_dice_cup_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['monte_carlo', 'vegas_gold', 'cyber_neon'], 'monte_carlo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.32, 0.54, 0.42);
  const hasPedestalStand = options.hasPedestalStand !== undefined ? Boolean(options.hasPedestalStand) : false;
  const spinAngle = clamp(options.spinAngle, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasPedestalStand, spinAngle, nightMode, scale: scaleVal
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
    monte_carlo: {
      wood: '#6E3524',
      darkWood: '#3F1F16',
      felt: '#1F6B43',
      brass: '#D9A84E',
      darkMetal: '#363C46',
      ball: '#F7F2E7',
      chipA: '#C82E3A',
      chipB: '#2F6FD6',
      glow: '#FFB347'
    },
    vegas_gold: {
      wood: '#7B4A28',
      darkWood: '#472915',
      felt: '#7A1E2C',
      brass: '#E6BE5A',
      darkMetal: '#2D323B',
      ball: '#FFF9EE',
      chipA: '#D93848',
      chipB: '#2A9D6F',
      glow: '#FF9E2C'
    },
    cyber_neon: {
      wood: '#252A36',
      darkWood: '#161A24',
      felt: '#1C2647',
      brass: '#B8C4D4',
      darkMetal: '#38404E',
      ball: '#EAF6FF',
      chipA: '#E03572',
      chipB: '#00B8D4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.monte_carlo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = wheelRadius * S;
  const rBelly = rOuter * 1.05;
  const rTrack = rOuter * 0.87;
  const rApronIn = rOuter * 0.67;
  const rRotor = rApronIn - 0.008 * S;
  const rTurretBase = rRotor * 0.28;
  const standH = hasPedestalStand ? 0.62 * S : 0.044 * S;
  const bowlH = 0.21 * S;
  const bowlBotY = standH;
  const bowlRimY = bowlBotY + bowlH;
  const trackY = bowlRimY - 0.042 * S;
  const rotorY = bowlBotY + 0.056 * S;
  const rotorDeckH = 0.048 * S;
  const turretH = 0.165 * S;
  const rBall = 0.0155 * S;
  const rBallOrbit = rTrack - rBall * 0.55;
  const rPedestalBase = rOuter * 0.72;
  const rColumn = rOuter * 0.22;

  const L = strictLayout({
    S, rOuter, rBelly, rTrack, rApronIn, rRotor, rTurretBase,
    standH, bowlH, bowlBotY, bowlRimY, trackY, rotorY, rotorDeckH, turretH,
    rBall, rBallOrbit, rPedestalBase, rColumn, hasPedestalStand
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_roulette_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.56, metalness: 0.04, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_roulette_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matFelt = makeMat('mat_roulette_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_roulette_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_roulette_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBall = makeMat('mat_roulette_ball', 'primary_surface', {
    color: pal.ball, roughness: 0.14, metalness: 0.08
  });
  const matChipA = makeMat('mat_roulette_chip_a', 'primary_surface', {
    color: pal.chipA, roughness: 0.36, metalness: 0.06
  });
  const matChipB = makeMat('mat_roulette_chip_b', 'secondary_trim', {
    color: pal.chipB, roughness: 0.36, metalness: 0.06
  });
  const matGlow = makeMat('mat_roulette_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.monte_carlo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roulette_wood) matByName.mat_roulette_wood.color.set(p.wood);
    if (matByName.mat_roulette_dark_wood) matByName.mat_roulette_dark_wood.color.set(p.darkWood);
    if (matByName.mat_roulette_felt) matByName.mat_roulette_felt.color.set(p.felt);
    if (matByName.mat_roulette_brass) matByName.mat_roulette_brass.color.set(p.brass);
    if (matByName.mat_roulette_dark_metal) matByName.mat_roulette_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_roulette_ball) matByName.mat_roulette_ball.color.set(p.ball);
    if (matByName.mat_roulette_chip_a) matByName.mat_roulette_chip_a.color.set(p.chipA);
    if (matByName.mat_roulette_chip_b) matByName.mat_roulette_chip_b.color.set(p.chipB);
    if (matByName.mat_roulette_glow) {
      matByName.mat_roulette_glow.color.set(gHex);
      setDayEmissive(matByName.mat_roulette_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_roulette_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(32, 18);

  // 1. Base Structure: Tabletop Feet vs. Full Pedestal Stand
  if (L.hasPedestalStand) {
    const pedBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rPedestalBase, 0],
      [L.rPedestalBase, 0.028 * S],
      [L.rPedestalBase * 0.92, 0.056 * S],
      [L.rPedestalBase * 0.72, 0.088 * S],
      [L.rColumn * 1.45, 0.118 * S],
      [0, 0.118 * S]
    ], radialSeg, null, 28);
    const pedBase = markNamedPart(makeMesh('roulette_pedestal_base', pedBaseGeo, matDarkWood));
    animGroup.add(pedBase);
    pedBaseGeo.dispose();

    const baseRingGeo = new THREE.TorusGeometry(L.rPedestalBase * 0.94, 0.014 * S, 8, radialSeg);
    baseRingGeo.rotateX(Math.PI / 2);
    const baseRing = makeMesh('roulette_pedestal_base_ring', baseRingGeo, matBrass);
    baseRing.position.y = 0.036 * S;
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const colGeo = makeLatheProfile([
      [0, 0.105 * S],
      [L.rColumn * 1.32, 0.105 * S],
      [L.rColumn * 1.05, 0.18 * S],
      [L.rColumn * 0.88, 0.34 * S],
      [L.rColumn * 1.12, 0.42 * S],
      [L.rColumn * 0.94, 0.48 * S],
      [L.rColumn * 1.48, L.bowlBotY + 0.025 * S],
      [0, L.bowlBotY + 0.025 * S]
    ], lodSeg(24, 14), null, 30);
    const colMesh = markNamedPart(makeMesh('roulette_pedestal_column', colGeo, matWood));
    animGroup.add(colMesh);
    colGeo.dispose();

    const footRailR = L.rPedestalBase * 0.84;
    const footRailY = 0.19 * S;
    const footRailGeo = new THREE.TorusGeometry(footRailR, 0.015 * S, 8, radialSeg);
    footRailGeo.rotateX(Math.PI / 2);
    const footRail = markNamedPart(makeMesh('roulette_foot_rail', footRailGeo, matBrass));
    footRail.position.y = footRailY;
    animGroup.add(footRail);
    footRailGeo.dispose();

    const buttressPts = [
      [0, 0],
      [L.rOuter * 0.48, 0],
      [L.rOuter * 0.52, -0.028 * S],
      [L.rOuter * 0.24, -0.11 * S],
      [0, -0.175 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.032 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);

      makeStrutBetween(
        `roulette_rail_spoke_${i + 1}`,
        [cosA * L.rColumn * 0.72, footRailY, sinA * L.rColumn * 0.72],
        [cosA * footRailR, footRailY, sinA * footRailR],
        0.011 * S, matBrass, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );

      const bHolder = new THREE.Group();
      bHolder.position.set(0, L.bowlBotY + 0.018 * S, 0);
      bHolder.rotation.y = -ang;
      const buttress = makeMesh(`roulette_column_buttress_${i + 1}`, buttressGeo, matBrass);
      buttress.position.set(L.rColumn * 0.78, 0, 0);
      bHolder.add(buttress);
      animGroup.add(bHolder);
    }
    buttressGeo.dispose();
  } else {
    const plinthGeo = makeLatheProfile([
      [0, 0.022 * S],
      [L.rOuter * 0.84, 0.022 * S],
      [L.rOuter * 0.88, L.bowlBotY + 0.016 * S],
      [0, L.bowlBotY + 0.016 * S]
    ], radialSeg, null, 28);
    const plinth = markNamedPart(makeMesh('roulette_tabletop_plinth', plinthGeo, matDarkWood));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.044 * S, 0.016 * S],
      [0.038 * S, 0.036 * S],
      [0.030 * S, 0.052 * S],
      [0, 0.052 * S]
    ], lodSeg(14, 10), null, 25);
    const rFoot = L.rOuter * 0.74;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const foot = makeMesh(`roulette_bun_foot_${i + 1}`, footGeo, matBrass);
      foot.position.set(Math.cos(ang) * rFoot, 0, Math.sin(ang) * rFoot);
      animGroup.add(foot);
    }
    footGeo.dispose();
  }

  // 2. Stationary Sculpted Mahogany Bowl & Ball Track
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rOuter * 0.84, L.bowlBotY],
    [L.rBelly * 0.96, L.bowlBotY + L.bowlH * 0.28],
    [L.rBelly, L.bowlBotY + L.bowlH * 0.62],
    [L.rOuter * 1.01, L.bowlRimY - 0.018 * S],
    [L.rOuter * 0.96, L.bowlRimY],
    [L.rTrack * 1.02, L.bowlRimY],
    [L.rTrack, L.trackY + 0.012 * S],
    [L.rTrack * 0.965, L.trackY],
    [L.rApronIn * 1.06, L.trackY - 0.022 * S],
    [L.rApronIn, L.rotorY + L.rotorDeckH - 0.008 * S],
    [L.rApronIn, L.rotorY - 0.012 * S],
    [0, L.rotorY - 0.012 * S]
  ], radialSeg, null, 24);
  const bowlMesh = markNamedPart(makeMesh('roulette_outer_bowl', bowlGeo, matWood));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Inner Emerald Felt Well Lining (stepped slightly inside apron to prevent Z-fighting)
  const feltLinerGeo = makeLatheProfile([
    [0, L.rotorY - 0.004 * S],
    [L.rApronIn - 0.004 * S, L.rotorY - 0.004 * S],
    [L.rApronIn - 0.004 * S, L.rotorY + 0.010 * S],
    [0, L.rotorY + 0.010 * S]
  ], radialSeg, null, 25);
  const feltLiner = makeMesh('roulette_well_felt', feltLinerGeo, matFelt);
  animGroup.add(feltLiner);
  feltLinerGeo.dispose();

  // Chunky Brass Upper Rim Crown & Lower Belly Band
  const rimCrownGeo = new THREE.TorusGeometry(L.rOuter * 0.975, 0.018 * S, 10, radialSeg);
  rimCrownGeo.rotateX(Math.PI / 2);
  const rimCrown = markNamedPart(makeMesh('roulette_brass_rim', rimCrownGeo, matBrass));
  rimCrown.position.y = L.bowlRimY + 0.004 * S;
  animGroup.add(rimCrown);
  rimCrownGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rBelly + 0.004 * S, 0.011 * S, 8, radialSeg);
  bellyBandGeo.rotateX(Math.PI / 2);
  const bellyBand = makeMesh('roulette_belly_band', bellyBandGeo, matBrass);
  bellyBand.position.y = L.bowlBotY + L.bowlH * 0.56;
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  // 8 Alternating Diamond & Canoe Brass Ball Deflectors on Apron Cone
  const rDeflector = (L.rTrack * 0.96 + L.rApronIn * 1.06) * 0.5;
  const yDeflector = (L.trackY + (L.trackY - 0.022 * S)) * 0.5 + 0.004 * S;
  const apronTilt = Math.atan2(0.022 * S, L.rTrack * 0.965 - L.rApronIn * 1.06);
  const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.024 * S], [0.015 * S, 0], [0, -0.024 * S], [-0.015 * S, 0]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const canoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.8));

  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const defGroup = new THREE.Group();
    defGroup.position.set(Math.cos(ang) * rDeflector, yDeflector, Math.sin(ang) * rDeflector);
    defGroup.rotation.y = -ang + Math.PI / 2;
    defGroup.rotation.x = apronTilt;
    const isDiamond = i % 2 === 0;
    const defMesh = makeMesh(`roulette_deflector_${i + 1}`, isDiamond ? diamondGeo : canoeGeo, matBrass);
    defGroup.add(defMesh);
    animGroup.add(defGroup);
  }
  diamondGeo.dispose();
  canoeGeo.dispose();

  // 8 Rim Accent Jewels (Night Mode <= 10% Emissive) & 4 Outer Belly Plaques (Front/Back/Side 360 Polish)
  const bezelGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.010 * S, 8);
  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.052 * S, 0.016 * S, 0.006 * S, 1, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const rPip = L.rOuter * 0.99;
    const px = Math.cos(ang) * rPip;
    const pz = Math.sin(ang) * rPip;
    const bezel = makeMesh(`roulette_rim_bezel_${i + 1}`, bezelGeo, matDarkMetal);
    bezel.position.set(px, L.bowlRimY + 0.014 * S, pz);
    animGroup.add(bezel);

    const pip = makeMesh(`roulette_rim_pip_${i + 1}`, pipGeo, matGlow, false);
    pip.position.set(px, L.bowlRimY + 0.022 * S, pz);
    animGroup.add(pip);
  }

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const holder = new THREE.Group();
    holder.position.set(Math.cos(ang) * (L.rBelly - 0.002 * S), L.bowlBotY + L.bowlH * 0.56, Math.sin(ang) * (L.rBelly - 0.002 * S));
    holder.rotation.y = -ang + Math.PI / 2;
    const plaque = makeMesh(`roulette_belly_plaque_${i + 1}`, plaqueGeo, matDarkMetal);
    holder.add(plaque);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`roulette_plaque_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * 0.034 * S, 0, 0.009 * S);
      holder.add(rv);
    }
    animGroup.add(holder);
  }
  bezelGeo.dispose();
  pipGeo.dispose();
  plaqueGeo.dispose();
  rivetGeo.dispose();

  // Asymmetric Hero Detail: Front-Right Brass Chip-Caddy Apron & Chip Stacks (+X, +Z)
  const caddyAng = Math.PI * 0.25;
  const caddyGroup = new THREE.Group();
  caddyGroup.position.set(Math.cos(caddyAng) * (L.rBelly + 0.026 * S), L.bowlBotY + L.bowlH * 0.34, Math.sin(caddyAng) * (L.rBelly + 0.026 * S));
  caddyGroup.rotation.y = -caddyAng + Math.PI / 2;
  animGroup.add(caddyGroup);

  const caddyTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, smoothVal));
  const caddyTray = markNamedPart(makeMesh('roulette_chip_caddy', caddyTrayGeo, matDarkWood));
  caddyGroup.add(caddyTray);
  caddyTrayGeo.dispose();

  const caddyTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.152 * S, 0.010 * S, 0.078 * S, 0.004 * S, 1, 2.8));
  const caddyTrim = makeMesh('roulette_chip_caddy_trim', caddyTrimGeo, matBrass);
  caddyTrim.position.y = -0.006 * S;
  caddyGroup.add(caddyTrim);
  caddyTrimGeo.dispose();

  const chipStackGeo = makeLatheProfile([
    [0, 0],
    [0.021 * S, 0],
    [0.021 * S, 0.036 * S],
    [0.019 * S, 0.038 * S],
    [0, 0.038 * S]
  ], lodSeg(14, 10), null, 28);
  const stackA = makeMesh('roulette_chip_stack_a', chipStackGeo, matChipA);
  stackA.position.set(-0.032 * S, 0.010 * S, 0.004 * S);
  caddyGroup.add(stackA);

  const stackB = makeMesh('roulette_chip_stack_b', chipStackGeo, matChipB);
  stackB.position.set(0.024 * S, 0.010 * S, -0.002 * S);
  stackB.scale.set(1, 0.72, 1);
  caddyGroup.add(stackB);
  chipStackGeo.dispose();

  // 3. Spinning Rotor Wheel Hierarchy (Zeroed Rest Pose + Idle Spin Contract)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'wheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', {
    rot: [0, spinAngle * Math.PI * 2, 0]
  });

  // Flat-Topped Conical Rotor Deck (clean flat plateau for 37-pocket circular decal)
  const rotorDeckGeo = makeLatheProfile([
    [0, 0],
    [L.rRotor * 0.92, 0],
    [L.rRotor, L.rotorDeckH * 0.45],
    [L.rRotor, L.rotorDeckH],
    [0, L.rotorDeckH]
  ], radialSeg, null, 28);
  const rotorDeck = markNamedPart(makeMesh('roulette_rotor_deck', rotorDeckGeo, matDarkWood));
  rotorOffset.add(rotorDeck);
  rotorDeckGeo.dispose();

  // High-Resolution 512px European 37-Pocket Numbered Wheel Decal
  const WHEEL_NUMS = [
    0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
    5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
  ];
  const matWheelDecal = makeCanvasDecal('mat_roulette_wheel_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;
    const count = WHEEL_NUMS.length;
    const step = (Math.PI * 2) / count;

    ctx2d.fillStyle = '#3B2014';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    for (let i = 0; i < count; i++) {
      const a0 = i * step - Math.PI / 2;
      const a1 = a0 + step;
      const num = WHEEL_NUMS[i];
      const fillHex = num === 0 ? '#1E824C' : (i % 2 === 1 ? '#C82E3A' : '#1A1E26');

      // Outer number ring + inner pocket ring
      ctx2d.fillStyle = fillHex;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rMax * 0.96, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      // Gold radial fret line
      ctx2d.strokeStyle = '#E6BE5A';
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.34, cy + Math.sin(a0) * rMax * 0.34);
      ctx2d.lineTo(cx + Math.cos(a0) * rMax * 0.96, cy + Math.sin(a0) * rMax * 0.96);
      ctx2d.stroke();

      // Crisp rotated pocket number
      const midA = (a0 + a1) * 0.5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(midA) * rMax * 0.84, cy + Math.sin(midA) * rMax * 0.84);
      ctx2d.rotate(midA + Math.PI / 2);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 17px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(String(num), 0, 0, 22);
      ctx2d.restore();
    }

    // Concentric brass separator rings & inlaid mahogany center sunburst
    ctx2d.strokeStyle = '#E6BE5A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5A2B1C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.50, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D9A84E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.50, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.38, metalness: 0.12 });

  const decalDiam = L.rRotor * 1.82;
  mountSurfaceDecal('roulette_wheel_numbers', rotorDeck, matWheelDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: rotorOffset
  });

  // 18 Sculpted 3D Brass Pocket Frets & Outer Brass Rotor Ring
  const rotorRimGeo = new THREE.TorusGeometry(L.rRotor - 0.006 * S, 0.009 * S, 8, radialSeg);
  rotorRimGeo.rotateX(Math.PI / 2);
  const rotorRim = makeMesh('roulette_rotor_rim', rotorRimGeo, matBrass);
  rotorRim.position.y = L.rotorDeckH + 0.006 * S;
  rotorOffset.add(rotorRim);
  rotorRimGeo.dispose();

  const fretLen = L.rRotor * 0.24;
  const fretR = L.rRotor * 0.59;
  const fretGeo = bakeConvexEdgeHighlight(makeRoundedBox(fretLen, 0.011 * S, 0.005 * S, 0.0018 * S, 1, 2.6));
  for (let i = 0; i < 18; i++) {
    const ang = (i * Math.PI * 2) / 18;
    const fret = makeMesh(`roulette_pocket_fret_${i + 1}`, fretGeo, matBrass);
    fret.position.set(Math.cos(ang) * fretR, L.rotorDeckH + 0.006 * S, Math.sin(ang) * fretR);
    fret.rotation.y = -ang;
    rotorOffset.add(fret);
  }
  fretGeo.dispose();

  // Central Turned Brass Turret, 4-Spoke Spinner Handle & Emissive Finial Gem
  const turretBaseY = L.rotorDeckH - 0.008 * S;
  const turretGeo = makeLatheProfile([
    [0, turretBaseY],
    [L.rTurretBase * 1.15, turretBaseY],
    [L.rTurretBase, turretBaseY + L.turretH * 0.16],
    [L.rTurretBase * 0.56, turretBaseY + L.turretH * 0.36],
    [L.rTurretBase * 0.72, turretBaseY + L.turretH * 0.54],
    [L.rTurretBase * 0.42, turretBaseY + L.turretH * 0.74],
    [L.rTurretBase * 0.62, turretBaseY + L.turretH * 0.88],
    [L.rTurretBase * 0.34, turretBaseY + L.turretH],
    [0, turretBaseY + L.turretH]
  ], lodSeg(22, 14), null, 24);
  const turretMesh = markNamedPart(makeMesh('roulette_brass_turret', turretGeo, matBrass));
  rotorOffset.add(turretMesh);
  turretGeo.dispose();

  const handleY = turretBaseY + L.turretH * 0.78;
  const handleReach = L.rTurretBase * 1.48;
  const knobGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const hx = Math.cos(ang) * handleReach;
    const hz = Math.sin(ang) * handleReach;
    makeStrutBetween(
      `roulette_turret_spoke_${i + 1}`,
      [0, handleY, 0],
      [hx, handleY + 0.006 * S, hz],
      [0.009 * S, 0.007 * S], matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: rotorOffset }
    );
    const knob = makeMesh(`roulette_turret_knob_${i + 1}`, knobGeo, matBrass);
    knob.position.set(hx, handleY + 0.006 * S, hz);
    rotorOffset.add(knob);
  }
  knobGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const finialGem = markNamedPart(makeMesh('roulette_turret_finial_gem', finialGemGeo, matGlow, false));
  finialGem.position.set(0, turretBaseY + L.turretH + 0.014 * S, 0);
  rotorOffset.add(finialGem);
  finialGemGeo.dispose();

  // 4. Counter-Rotating Ivory Ball Track Hierarchy (Zeroed Rest Pose)
  const ballPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.trackY, 0], {
    role: 'ball_orbit',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -44, spinAxis: 'y' }
  }));
  const ballOffset = makeOffsetGroup(ballPivot, 'ball_orbit_offset', {
    rot: [0, -spinAngle * Math.PI * 3.5, 0]
  });

  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
  const ballMesh = markNamedPart(makeMesh('roulette_ivory_ball', ballGeo, matBall));
  ballMesh.position.set(L.rBallOrbit, L.rBall * 0.85, 0);
  ballOffset.add(ballMesh);
  ballGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', rotorOffset, [0, turretBaseY + L.turretH + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', caddyGroup, [0, 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-Math.cos(caddyAng) * (L.rOuter * 0.96), L.bowlRimY + 0.018 * S, Math.sin(caddyAng) * (L.rOuter * 0.96)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_roulette_wheel',
    type: 'box',
    parentNode: animGroup,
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