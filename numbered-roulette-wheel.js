// Asset: numbered_roulette_wheel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center
export const meta = {
  id: 'numbered_roulette_wheel',
  name: 'Numbered Roulette Wheel',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_spinner', 'minigame_prop', 'customizable_colorway'],
  sceneTags: ['roulette', 'wheel', 'casino', 'minigame', 'numbered', 'spinner', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Top of central brass turret finial for spin sparkles or win celebration VFX',
    slot_1: 'Side croupier tray or rim slot for betting chips, dice, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'monte_carlo',
      options: ['monte_carlo', 'emerald_vip', 'cyber_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasPedestalBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBallDeflectors: {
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
      label: 'Monte Carlo Pedestal',
      values: { colorway: 'monte_carlo', accentColor: '', wheelDiameter: 0.86, hasPedestalBase: true, hasBallDeflectors: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Bowl',
      values: { colorway: 'emerald_vip', accentColor: '', wheelDiameter: 0.68, hasPedestalBase: false, hasBallDeflectors: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand VIP Roulette',
      values: { colorway: 'monte_carlo', accentColor: '#FFCA3A', wheelDiameter: 1.08, hasPedestalBase: true, hasBallDeflectors: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Lounge Night',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', wheelDiameter: 0.90, hasPedestalBase: true, hasBallDeflectors: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Emerald Tabletop Pro',
      values: { colorway: 'emerald_vip', accentColor: '#FF3B6B', wheelDiameter: 0.96, hasPedestalBase: false, hasBallDeflectors: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'casino_poker_chip_stack',
    'velvet_betting_table',
    'brass_croupier_rake',
    'neon_jackpot_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['monte_carlo', 'emerald_vip', 'cyber_neon'], 'monte_carlo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 0.68, 1.08, 0.86);
  const hasPedestalBase = options.hasPedestalBase !== undefined ? Boolean(options.hasPedestalBase) : true;
  const hasBallDeflectors = options.hasBallDeflectors !== undefined ? Boolean(options.hasBallDeflectors) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, hasPedestalBase, hasBallDeflectors, nightMode, scale: scaleVal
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
      wood: '#7A3E24',
      woodDark: '#4D2516',
      felt: '#1F6B43',
      brass: '#D8A648',
      darkMetal: '#323842',
      ivory: '#FFF7E8',
      chipA: '#C93B4B',
      chipB: '#2F6FD6',
      glow: '#FF9E2C'
    },
    emerald_vip: {
      wood: '#5A3A28',
      woodDark: '#362218',
      felt: '#185A3A',
      brass: '#E0B85A',
      darkMetal: '#2A333A',
      ivory: '#F8F4EC',
      chipA: '#D94350',
      chipB: '#3B8C5A',
      glow: '#3FB950'
    },
    cyber_neon: {
      wood: '#2A2F3D',
      woodDark: '#1A1E28',
      felt: '#23284A',
      brass: '#B8C4D4',
      darkMetal: '#232830',
      ivory: '#EEF5FB',
      chipA: '#FF3B6B',
      chipB: '#00B8D4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.monte_carlo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = wheelDiameter * 0.5 * S;
  const rTrack = rOuter * 0.84;
  const rRotor = rOuter * 0.67;
  const rCone = rRotor * 0.52;
  const rTurret = rRotor * 0.19;
  const rBall = 0.0165 * S;
  const rChip = 0.024 * S;
  const bowlH = 0.165 * S;
  const pedestalH = hasPedestalBase ? 0.52 * S : 0.036 * S;
  const bowlBotY = pedestalH;
  const bowlTopY = bowlBotY + bowlH;
  const rotorBaseY = bowlBotY + bowlH * 0.42;
  const rotorDiscH = bowlH * 0.34;
  const turretH = 0.145 * S;
  const trayX = rOuter + 0.075 * S;
  const trayY = bowlBotY + bowlH * 0.44;

  const L = strictLayout({
    S, rOuter, rTrack, rRotor, rCone, rTurret, rBall, rChip,
    bowlH, pedestalH, bowlBotY, bowlTopY, rotorBaseY, rotorDiscH, turretH, trayX, trayY,
    hasPedestalBase, hasBallDeflectors
  });

  const matWood = makeMat('mat_roulette_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.46, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_roulette_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.56, metalness: 0.04, microKind: 'wood'
  });
  const matFelt = makeMat('mat_roulette_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_roulette_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_roulette_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matIvory = makeMat('mat_roulette_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.14, metalness: 0.04
  });
  const matChipA = makeMat('mat_roulette_chip_a', 'secondary_trim', {
    color: pal.chipA, roughness: 0.44, metalness: 0.06
  });
  const matChipB = makeMat('mat_roulette_chip_b', 'secondary_trim', {
    color: pal.chipB, roughness: 0.44, metalness: 0.06
  });
  const matGlow = makeMat('mat_roulette_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.monte_carlo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roulette_wood) matByName.mat_roulette_wood.color.set(p.wood);
    if (matByName.mat_roulette_wood_dark) matByName.mat_roulette_wood_dark.color.set(p.woodDark);
    if (matByName.mat_roulette_felt) matByName.mat_roulette_felt.color.set(p.felt);
    if (matByName.mat_roulette_brass) matByName.mat_roulette_brass.color.set(p.brass);
    if (matByName.mat_roulette_dark_metal) matByName.mat_roulette_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_roulette_ivory) matByName.mat_roulette_ivory.color.set(p.ivory);
    if (matByName.mat_roulette_chip_a) matByName.mat_roulette_chip_a.color.set(p.chipA);
    if (matByName.mat_roulette_chip_b) matByName.mat_roulette_chip_b.color.set(p.chipB);
    if (matByName.mat_roulette_glow) {
      matByName.mat_roulette_glow.color.set(gHex);
      setDayEmissive(matByName.mat_roulette_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_roulette_glow, gHex, 1.35);
    }
  });

  // 1. Pedestal Stand OR Compact Tabletop Base
  if (L.hasPedestalBase) {
    const pedGeo = makeLatheProfile([
      [0, 0],
      [L.rOuter * 0.62, 0],
      [L.rOuter * 0.64, 0.042 * S],
      [L.rOuter * 0.50, 0.088 * S],
      [L.rOuter * 0.30, 0.16 * S],
      [L.rOuter * 0.24, L.pedestalH * 0.56],
      [L.rOuter * 0.34, L.pedestalH * 0.82],
      [L.rOuter * 0.58, L.pedestalH + 0.018 * S],
      [0, L.pedestalH + 0.018 * S]
    ], 28);
    const pedMesh = markNamedPart(makeMesh('roulette_pedestal', pedGeo, matWoodDark));
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const pedCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rOuter * 0.32, 0],
      [L.rOuter * 0.34, 0.026 * S],
      [L.rOuter * 0.30, 0.052 * S],
      [0, 0.052 * S]
    ], 24);
    const pedCollar = makeMesh('pedestal_brass_collar', pedCollarGeo, matBrass);
    pedCollar.position.set(0, L.pedestalH * 0.52, 0);
    animGroup.add(pedCollar);
    pedCollarGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.13 * S, 0.014 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const foot = makeMesh(`pedestal_foot_${i + 1}`, footGeo, matBrass);
      foot.position.set(Math.cos(ang) * L.rOuter * 0.58, 0.022 * S, Math.sin(ang) * L.rOuter * 0.58);
      foot.rotation.y = -ang + Math.PI / 2;
      animGroup.add(foot);
    }
    footGeo.dispose();

    // Asymmetric side croupier chip tray (+X focal accent)
    const trayBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.16 * S, 0.008 * S, 2, 2.3));
    const trayBracket = markNamedPart(makeMesh('croupier_chip_tray', trayBracketGeo, matWoodDark));
    trayBracket.position.set(L.trayX - 0.02 * S, L.trayY, 0);
    animGroup.add(trayBracket);
    trayBracketGeo.dispose();

    const trayFeltGeo = makeRoundedBox(0.105 * S, 0.012 * S, 0.132 * S, 0.004 * S, 1, 2.5);
    const trayFelt = makeMesh('croupier_tray_felt', trayFeltGeo, matFelt);
    trayFelt.position.set(L.trayX - 0.01 * S, L.trayY + 0.018 * S, 0);
    animGroup.add(trayFelt);
    trayFeltGeo.dispose();

    const chipGeo = makeLatheProfile([
      [0, 0], [L.rChip, 0], [L.rChip, 0.009 * S], [L.rChip * 0.88, 0.011 * S], [0, 0.011 * S]
    ], 16);
    for (let c = 0; c < 4; c++) {
      const chA = makeMesh(`tray_chip_a_${c + 1}`, chipGeo, c % 2 === 0 ? matChipA : matIvory);
      chA.position.set(L.trayX - 0.008 * S, L.trayY + 0.022 * S + c * 0.0105 * S, -0.028 * S);
      animGroup.add(chA);
    }
    for (let c = 0; c < 3; c++) {
      const chB = makeMesh(`tray_chip_b_${c + 1}`, chipGeo, c % 2 === 0 ? matChipB : matBrass);
      chB.position.set(L.trayX + 0.004 * S, L.trayY + 0.022 * S + c * 0.0105 * S, 0.028 * S);
      animGroup.add(chB);
    }
    chipGeo.dispose();
  } else {
    const basePlinthGeo = makeLatheProfile([
      [0, 0],
      [L.rOuter * 0.78, 0],
      [L.rOuter * 0.81, L.pedestalH * 0.65],
      [L.rOuter * 0.75, L.pedestalH + 0.014 * S],
      [0, L.pedestalH + 0.014 * S]
    ], 28);
    const basePlinth = markNamedPart(makeMesh('tabletop_base_plinth', basePlinthGeo, matDarkMetal));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const padGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const pad = makeMesh(`tabletop_foot_${i + 1}`, padGeo, matBrass);
      pad.position.set(Math.cos(ang) * L.rOuter * 0.72, 0.009 * S, Math.sin(ang) * L.rOuter * 0.72);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  // 2. Sculpted Hardwood Roulette Bowl (Watertight Lathe)
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.72, 0],
    [L.rOuter * 0.90, L.bowlH * 0.24],
    [L.rOuter * 0.99, L.bowlH * 0.64],
    [L.rOuter * 1.00, L.bowlH * 0.88],
    [L.rOuter * 0.95, L.bowlH * 1.00],
    [L.rOuter * 0.87, L.bowlH * 0.96],
    [L.rTrack * 1.01, L.bowlH * 0.82],
    [L.rTrack * 0.96, L.bowlH * 0.68],
    [L.rRotor * 1.04, L.bowlH * 0.48],
    [L.rRotor * 1.01, L.bowlH * 0.34],
    [0, L.bowlH * 0.34]
  ], 36);
  const bowlMesh = markNamedPart(makeMesh('roulette_bowl', bowlGeo, matWood));
  bowlMesh.position.set(0, L.bowlBotY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Outer Brass Trim Collar & Localized Rim LED Ring
  const brassBandGeo = new THREE.TorusGeometry(L.rOuter * 0.975, 0.013 * S, 10, 36);
  const brassBand = makeMesh('bowl_brass_band', brassBandGeo, matBrass);
  brassBand.rotation.x = Math.PI / 2;
  brassBand.position.set(0, L.bowlBotY + L.bowlH * 0.56, 0);
  animGroup.add(brassBand);
  brassBandGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rOuter * 0.925, 0.0075 * S, 8, 36);
  const ledRing = markNamedPart(makeMesh('bowl_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.set(0, L.bowlBotY + L.bowlH * 0.36, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // Inner Felt Bearing Cushion Liner
  const feltLinerGeo = makeLatheProfile([
    [0, 0],
    [L.rRotor * 1.02, 0],
    [L.rRotor * 1.02, 0.012 * S],
    [0, 0.012 * S]
  ], 28);
  const feltLiner = makeMesh('bowl_felt_liner', feltLinerGeo, matFelt);
  feltLiner.position.set(0, L.bowlBotY + L.bowlH * 0.342, 0);
  animGroup.add(feltLiner);
  feltLinerGeo.dispose();

  // Front Brass Index Pointer (+Z Hero Marker)
  const ptrGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.022 * S], [0.032 * S, 0.022 * S], [0.018 * S, -0.028 * S], [0, -0.044 * S], [-0.018 * S, -0.028 * S]],
    0.026 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const ptrMesh = markNamedPart(makeMesh('wheel_index_pointer', ptrGeo, matBrass));
  ptrMesh.position.set(0, L.bowlTopY + 0.006 * S, L.rOuter * 0.91);
  animGroup.add(ptrMesh);
  ptrGeo.dispose();

  const ptrGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const ptrGem = makeMesh('wheel_pointer_gem', ptrGemGeo, matGlow, false);
  ptrGem.position.set(0, L.bowlTopY + 0.024 * S, L.rOuter * 0.92);
  animGroup.add(ptrGem);
  ptrGemGeo.dispose();

  // Back (-Z) Brass Maker Plaque & Leveling Knobs (Back-3/4 Polish)
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const backPlaque = makeMesh('bowl_back_plaque', backPlaqueGeo, matBrass);
  backPlaque.position.set(0, L.bowlBotY + L.bowlH * 0.56, -L.rOuter * 0.96);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`bowl_back_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matDarkMetal);
    screw.position.set(sx * 0.048 * S, L.bowlBotY + L.bowlH * 0.56, -L.rOuter * 0.972);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Optional Ball Deflectors, Launch Chute & Ivory Roulette Ball
  if (L.hasBallDeflectors) {
    const deflGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 + Math.PI / 8;
      const rDefl = (L.rTrack + L.rRotor) * 0.51;
      const defl = makeMesh(`ball_deflector_${i + 1}`, deflGeo, matBrass);
      defl.position.set(Math.cos(ang) * rDefl, L.bowlBotY + L.bowlH * 0.66, Math.sin(ang) * rDefl);
      defl.scale.set(i % 2 === 0 ? 1.55 : 0.78, 0.62, i % 2 === 0 ? 0.78 : 1.55);
      defl.rotation.y = -ang;
      animGroup.add(defl);
    }
    deflGeo.dispose();

    const chuteGeo = makeTaperedTube([
      [-L.rOuter * 0.93, L.bowlTopY + 0.008 * S, -0.09 * S],
      [-L.rOuter * 0.95, L.bowlTopY + 0.012 * S, 0],
      [-L.rOuter * 0.93, L.bowlTopY + 0.008 * S, 0.09 * S]
    ], [0.012 * S, 0.014 * S, 0.012 * S], 12, 8, { profile: 'd_trim' });
    const chute = makeMesh('ball_launch_rail', chuteGeo, matBrass);
    animGroup.add(chute);
    chuteGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 12);
    const ballMesh = markNamedPart(makeMesh('roulette_ivory_ball', ballGeo, matIvory));
    const ballAng = Math.PI * 0.34;
    ballMesh.position.set(Math.cos(ballAng) * L.rTrack * 0.97, L.bowlBotY + L.bowlH * 0.74, Math.sin(ballAng) * L.rTrack * 0.97);
    animGroup.add(ballMesh);
    ballGeo.dispose();
  }

  // 3. Articulated Spinning Rotor (Zeroed Rest Pose)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorBaseY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [0, 0, 0] });

  // Main Wheelhead Disc (Flat-Topped Number Band + Inner Pocket Dish)
  const rotorDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rRotor * 0.98, 0],
    [L.rRotor * 1.00, L.rotorDiscH * 0.72],
    [L.rRotor * 0.97, L.rotorDiscH],
    [0, L.rotorDiscH]
  ], 36);
  const rotorDisc = markNamedPart(makeMesh('rotor_wheel_disc', rotorDiscGeo, matWoodDark));
  rotorOffset.add(rotorDisc);
  rotorDiscGeo.dispose();

  // Authentic 37-Pocket European Single-Zero Roulette Numbered Ring Decal (512x512)
  const ROULETTE_NUMS = [
    0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
    5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
  ];
  const matDialDecal = makeCanvasDecal('mat_roulette_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;
    const rOuterNum = rMax * 0.97;
    const rInnerNum = rMax * 0.70;
    const rInnerPocket = rMax * 0.48;
    const step = (Math.PI * 2) / ROULETTE_NUMS.length;

    ctx2d.fillStyle = '#3B1E12';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    for (let i = 0; i < ROULETTE_NUMS.length; i++) {
      const num = ROULETTE_NUMS[i];
      const a0 = i * step - Math.PI / 2 - step * 0.5;
      const a1 = a0 + step;
      const mid = (a0 + a1) * 0.5;
      const fillCol = num === 0 ? '#1E8E4E' : (i % 2 === 1 ? '#C62828' : '#181C24');

      ctx2d.fillStyle = fillCol;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rInnerPocket, cy + Math.sin(a0) * rInnerPocket);
      ctx2d.arc(cx, cy, rOuterNum, a0, a1);
      ctx2d.arc(cx, cy, rInnerPocket, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = '#E0B85A';
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rInnerPocket, cy + Math.sin(a0) * rInnerPocket);
      ctx2d.lineTo(cx + Math.cos(a0) * rOuterNum, cy + Math.sin(a0) * rOuterNum);
      ctx2d.stroke();

      ctx2d.save();
      ctx2d.translate(cx + Math.cos(mid) * ((rOuterNum + rInnerNum) * 0.5), cy + Math.sin(mid) * ((rOuterNum + rInnerNum) * 0.5));
      ctx2d.rotate(mid + Math.PI / 2);
      ctx2d.fillStyle = '#FFF8E7';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(String(num), 0, 0, 22);
      ctx2d.restore();
    }

    for (const ringR of [rOuterNum, rInnerNum, rInnerPocket]) {
      ctx2d.strokeStyle = '#E6BE62';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#5E2E1A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rInnerPocket - 2, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.12 });

  const dialDiameter = L.rRotor * 1.84;
  mountSurfaceDecal('rotor_numbered_ring', rotorDisc, matDialDecal, [dialDiameter, dialDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorOffset
  });

  // 3D Brass Pocket Retaining Rings & 18 Radial Pocket Frets (Strictly Inside Number Ring)
  const outerPocketRingGeo = new THREE.TorusGeometry(L.rRotor * 0.65, 0.006 * S, 8, 36);
  const outerPocketRing = makeMesh('rotor_pocket_ring_outer', outerPocketRingGeo, matBrass);
  outerPocketRing.rotation.x = Math.PI / 2;
  outerPocketRing.position.set(0, L.rotorDiscH + 0.005 * S, 0);
  rotorOffset.add(outerPocketRing);
  outerPocketRingGeo.dispose();

  const innerPocketRingGeo = new THREE.TorusGeometry(L.rRotor * 0.45, 0.0065 * S, 8, 32);
  const innerPocketRing = makeMesh('rotor_pocket_ring_inner', innerPocketRingGeo, matBrass);
  innerPocketRing.rotation.x = Math.PI / 2;
  innerPocketRing.position.set(0, L.rotorDiscH + 0.007 * S, 0);
  rotorOffset.add(innerPocketRing);
  innerPocketRingGeo.dispose();

  const fretLen = L.rRotor * 0.19;
  const fretGeo = makeRoundedBox(fretLen, 0.011 * S, 0.0045 * S, 0.0015 * S, 1, 2.5);
  for (let f = 0; f < 18; f++) {
    const ang = (f * Math.PI * 2) / 18;
    const rMid = L.rRotor * 0.55;
    const fret = makeMesh(`rotor_pocket_fret_${f + 1}`, fretGeo, matBrass);
    fret.position.set(Math.cos(ang) * rMid, L.rotorDiscH + 0.0055 * S, Math.sin(ang) * rMid);
    fret.rotation.y = -ang;
    rotorOffset.add(fret);
  }
  fretGeo.dispose();

  // Sloped Inner Mahogany Cone
  const coneGeo = makeLatheProfile([
    [0, 0],
    [L.rRotor * 0.445, 0],
    [L.rRotor * 0.445, 0.012 * S],
    [L.rTurret * 1.15, 0.048 * S],
    [0, 0.048 * S]
  ], 28);
  const coneMesh = markNamedPart(makeMesh('rotor_inner_cone', coneGeo, matWood));
  coneMesh.position.set(0, L.rotorDiscH - 0.004 * S, 0);
  rotorOffset.add(coneMesh);
  coneGeo.dispose();

  // Central Brass Turret Spire + Finial Gem + 4-Arm Spinner Cross
  const turretGeo = makeLatheProfile([
    [0, 0],
    [L.rTurret * 1.12, 0],
    [L.rTurret * 1.05, L.turretH * 0.16],
    [L.rTurret * 0.62, L.turretH * 0.34],
    [L.rTurret * 0.88, L.turretH * 0.54],
    [L.rTurret * 0.54, L.turretH * 0.72],
    [L.rTurret * 0.70, L.turretH * 0.86],
    [L.rTurret * 0.28, L.turretH],
    [0, L.turretH]
  ], 24);
  const turretMesh = markNamedPart(makeMesh('rotor_brass_turret', turretGeo, matBrass));
  turretMesh.position.set(0, L.rotorDiscH + 0.036 * S, 0);
  rotorOffset.add(turretMesh);
  turretGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const finialGem = markNamedPart(makeMesh('turret_finial_gem', finialGemGeo, matGlow, false));
  finialGem.position.set(0, L.rotorDiscH + 0.036 * S + L.turretH + 0.014 * S, 0);
  rotorOffset.add(finialGem);
  finialGemGeo.dispose();

  const armLen = L.rRotor * 0.36;
  const armGeo = makeRoundedBox(armLen, 0.015 * S, 0.015 * S, 0.005 * S, 1, 2.4);
  const knobGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const handleY = L.rotorDiscH + 0.036 * S + L.turretH * 0.56;
  for (let a = 0; a < 4; a++) {
    const ang = (a * Math.PI) / 2;
    const arm = makeMesh(`turret_handle_arm_${a + 1}`, armGeo, matBrass);
    arm.position.set(Math.cos(ang) * (armLen * 0.5 + L.rTurret * 0.45), handleY, Math.sin(ang) * (armLen * 0.5 + L.rTurret * 0.45));
    arm.rotation.y = -ang;
    rotorOffset.add(arm);

    const knob = makeMesh(`turret_handle_knob_${a + 1}`, knobGeo, matBrass);
    knob.position.set(Math.cos(ang) * (armLen + L.rTurret * 0.48), handleY, Math.sin(ang) * (armLen + L.rTurret * 0.48));
    rotorOffset.add(knob);
  }
  armGeo.dispose();
  knobGeo.dispose();

  // 4. Sockets & Colliders
  addSocket('vfx_origin', rotorOffset, [0, L.rotorDiscH + 0.036 * S + L.turretH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasPedestalBase ? [L.trayX, L.trayY + 0.032 * S, 0] : [L.rOuter * 0.92, L.bowlTopY + 0.01 * S, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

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