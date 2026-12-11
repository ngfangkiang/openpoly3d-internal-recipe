// Asset: roulette_wheel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center
// Stylized luxury casino roulette wheel with spinning numbered rotor, brass turret, and ball track.

export const meta = {
  id: 'roulette_wheel',
  name: 'Casino Roulette Wheel',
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
  affordances: ['placeable_floor', 'rotary_mechanism', 'interactive_game', 'customizable_colorway'],
  sceneTags: ['casino', 'roulette', 'wheel', 'minigame', 'tabletop', 'prop', 'luxury'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    turret_top: 'Top of the spinning central brass turret finial for trophies or status VFX',
    ball_rest: 'Orbiting ball-track anchor for custom ivory balls or glowing trail VFX',
    table_front: 'Front rim anchor for a chip tray, croupier marker, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'monte_carlo_mahogany',
      options: ['monte_carlo_mahogany', 'emerald_velvet_noir', 'art_deco_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasPedestalStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deflectorStyle: {
      type: 'select',
      group: 'structure',
      default: 'diamond_canoes',
      options: ['diamond_canoes', 'double_pins', 'minimal']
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
      label: 'Monte Carlo Pedestal Wheel',
      values: {
        colorway: 'monte_carlo_mahogany',
        accentColor: '',
        wheelRadius: 0.44,
        hasPedestalStand: true,
        deflectorStyle: 'diamond_canoes',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Tabletop Bowl',
      values: {
        colorway: 'emerald_velvet_noir',
        accentColor: '',
        wheelRadius: 0.36,
        hasPedestalStand: false,
        deflectorStyle: 'minimal',
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Art Deco Showcase',
      values: {
        colorway: 'art_deco_ivory',
        accentColor: '',
        wheelRadius: 0.54,
        hasPedestalStand: true,
        deflectorStyle: 'double_pins',
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight VIP Lounge Wheel',
      values: {
        colorway: 'emerald_velvet_noir',
        accentColor: '#00E5FF',
        wheelRadius: 0.46,
        hasPedestalStand: true,
        deflectorStyle: 'diamond_canoes',
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Tabletop Double-Pin',
      values: {
        colorway: 'art_deco_ivory',
        accentColor: '#FF9E2C',
        wheelRadius: 0.48,
        hasPedestalStand: false,
        deflectorStyle: 'double_pins',
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'casino_chip_stack',
    'blackjack_dealer_shoe',
    'velvet_gaming_stool',
    'brass_croupier_rake'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['monte_carlo_mahogany', 'emerald_velvet_noir', 'art_deco_ivory'], 'monte_carlo_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.36, 0.54, 0.44);
  const hasPedestalStand = options.hasPedestalStand !== undefined ? Boolean(options.hasPedestalStand) : true;
  const deflectorStyle = pick(options.deflectorStyle, ['diamond_canoes', 'double_pins', 'minimal'], 'diamond_canoes');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasPedestalStand, deflectorStyle, nightMode, scale: scaleVal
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
    monte_carlo_mahogany: {
      wood: '#7A3E24',
      woodDark: '#4D2315',
      felt: '#1F6B43',
      brass: '#D8A648',
      trim: '#2B2420',
      ivory: '#FFF6E5',
      glow: '#FF9E2C'
    },
    emerald_velvet_noir: {
      wood: '#2F343D',
      woodDark: '#1E2229',
      felt: '#1A7A58',
      brass: '#C9B27C',
      trim: '#181B20',
      ivory: '#F4F7FA',
      glow: '#00E5FF'
    },
    art_deco_ivory: {
      wood: '#8F5B34',
      woodDark: '#5A361E',
      felt: '#9E2A3B',
      brass: '#E2B44F',
      trim: '#362A22',
      ivory: '#FFF9EC',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.monte_carlo_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuterRim = wheelRadius * S;
  const rTrackOuter = rOuterRim * 0.87;
  const rBallTrack = rOuterRim * 0.82;
  const rRotor = rOuterRim * 0.67;
  const rPocketInner = rRotor * 0.56;
  const rTurretBase = rRotor * 0.25;
  const rBall = 0.015 * S;

  const standH = hasPedestalStand ? 0.64 * S : 0.032 * S;
  const bowlH = 0.165 * S;
  const bowlBotY = standH;
  const bowlRimY = bowlBotY + bowlH;
  const wellFloorY = bowlBotY + 0.042 * S;
  const rotorPivotY = wellFloorY + 0.016 * S;
  const pocketDeckLocalY = 0.042 * S;
  const turretTopLocalY = 0.215 * S;
  const ballTrackY = bowlBotY + bowlH * 0.67;
  const rBasePlinth = rOuterRim * 0.78;
  const rColumnMid = rOuterRim * 0.24;

  const L = strictLayout({
    S, rOuterRim, rTrackOuter, rBallTrack, rRotor, rPocketInner, rTurretBase, rBall,
    standH, bowlH, bowlBotY, bowlRimY, wellFloorY, rotorPivotY,
    pocketDeckLocalY, turretTopLocalY, ballTrackY, rBasePlinth, rColumnMid
  });

  const segLathe = lodSeg(32, 18);
  const segSmall = lodSeg(14, 8);
  const smoothK = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_roulette_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_roulette_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.54,
    metalness: 0.05,
    microTexture: true,
    microKind: 'wood'
  });
  const matFelt = makeMat('mat_roulette_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_roulette_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    hdrClearcoat: 0.25
  });
  const matTrim = makeMat('mat_roulette_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.14
  });
  const matIvory = makeMat('mat_roulette_ivory', 'primary_surface', {
    color: pal.ivory,
    roughness: 0.14,
    metalness: 0.06,
    hdrClearcoat: 0.65
  });
  const matGlow = makeMat('mat_roulette_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.monte_carlo_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roulette_wood) matByName.mat_roulette_wood.color.set(p.wood);
    if (matByName.mat_roulette_wood_dark) matByName.mat_roulette_wood_dark.color.set(p.woodDark);
    if (matByName.mat_roulette_felt) matByName.mat_roulette_felt.color.set(p.felt);
    if (matByName.mat_roulette_brass) matByName.mat_roulette_brass.color.set(p.brass);
    if (matByName.mat_roulette_trim) matByName.mat_roulette_trim.color.set(p.trim);
    if (matByName.mat_roulette_ivory) matByName.mat_roulette_ivory.color.set(p.ivory);
    if (matByName.mat_roulette_glow) {
      matByName.mat_roulette_glow.color.set(gHex);
      setDayEmissive(matByName.mat_roulette_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_roulette_glow, gHex, 1.45);
    }
  });

  // ---- 1. Pedestal Stand OR Compact Tabletop Base ----
  const standGroup = makeGroup('stand_assembly');
  animGroup.add(standGroup);

  if (hasPedestalStand) {
    const plinthPts = [
      [0, 0],
      [L.rBasePlinth, 0],
      [L.rBasePlinth, 0.036 * S],
      [L.rBasePlinth * 0.92, 0.068 * S],
      [L.rBasePlinth * 0.62, 0.092 * S],
      [L.rColumnMid * 1.18, 0.135 * S],
      [L.rColumnMid * 0.88, 0.24 * S],
      [L.rColumnMid * 1.06, 0.36 * S],
      [L.rColumnMid * 0.86, 0.48 * S],
      [L.rOuterRim * 0.64, L.standH - 0.045 * S],
      [L.rOuterRim * 0.94, L.standH - 0.014 * S],
      [L.rOuterRim * 0.94, L.standH + 0.012 * S],
      [0, L.standH + 0.012 * S]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, segLathe, null, 34);
    const plinthMesh = markNamedPart(makeMesh('pedestal_column', plinthGeo, matWoodDark));
    standGroup.add(plinthMesh);
    plinthGeo.dispose();

    const kickRingGeo = new THREE.TorusGeometry(L.rBasePlinth * 0.96, 0.014 * S, 10, segLathe);
    const kickRing = makeMesh('pedestal_brass_foot_ring', kickRingGeo, matBrass);
    kickRing.rotation.x = Math.PI * 0.5;
    kickRing.position.set(0, 0.042 * S, 0);
    standGroup.add(kickRing);
    kickRingGeo.dispose();

    const midCollarGeo = new THREE.TorusGeometry(L.rColumnMid * 1.05, 0.015 * S, 10, segLathe);
    const midCollar = makeMesh('pedestal_mid_brass_ring', midCollarGeo, matBrass);
    midCollar.rotation.x = Math.PI * 0.5;
    midCollar.position.set(0, 0.36 * S, 0);
    standGroup.add(midCollar);
    midCollarGeo.dispose();

    const finProfile = [
      [0, 0.065 * S],
      [L.rBasePlinth * 0.84, 0.065 * S],
      [L.rBasePlinth * 0.72, 0.14 * S],
      [L.rColumnMid * 1.38, 0.34 * S],
      [L.rOuterRim * 0.78, L.standH - 0.032 * S],
      [0, L.standH - 0.032 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.044 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const boltGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const fin = makeMesh(`pedestal_buttress_${i + 1}`, finGeo, matWood);
      fin.rotation.y = ang;
      standGroup.add(fin);

      const bolt = makeMesh(`pedestal_fin_bolt_${i + 1}`, boltGeo, matBrass);
      const rBolt = L.rBasePlinth * 0.76;
      bolt.position.set(Math.cos(ang) * rBolt, 0.115 * S, -Math.sin(ang) * rBolt);
      standGroup.add(bolt);
    }
    finGeo.dispose();
    boltGeo.dispose();

    const apronFeltGeo = makeLatheProfile([
      [0, L.standH - 0.022 * S],
      [L.rOuterRim * 1.06, L.standH - 0.022 * S],
      [L.rOuterRim * 1.08, L.standH + 0.006 * S],
      [L.rOuterRim * 0.94, L.standH + 0.006 * S],
      [0, L.standH + 0.006 * S]
    ], segLathe, null, 30);
    const apronFelt = markNamedPart(makeMesh('table_felt_apron', apronFeltGeo, matFelt));
    standGroup.add(apronFelt);
    apronFeltGeo.dispose();

    const apronTrimGeo = new THREE.TorusGeometry(L.rOuterRim * 1.075, 0.016 * S, 10, segLathe);
    const apronTrim = makeMesh('table_apron_brass_rim', apronTrimGeo, matBrass);
    apronTrim.rotation.x = Math.PI * 0.5;
    apronTrim.position.set(0, L.standH - 0.006 * S, 0);
    standGroup.add(apronTrim);
    apronTrimGeo.dispose();
  } else {
    const padGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rOuterRim * 0.80, 0.008 * S],
      [L.rOuterRim * 0.84, L.standH + 0.012 * S],
      [0, L.standH + 0.012 * S]
    ], segLathe, null, 28);
    const padMesh = markNamedPart(makeMesh('tabletop_base_pad', padGeo, matWoodDark));
    standGroup.add(padMesh);
    padGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.088 * S, 0.010 * S, 1, smoothK));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const rFoot = L.rOuterRim * 0.68;
      const foot = makeMesh(`tabletop_foot_${i + 1}`, footGeo, matBrass);
      foot.position.set(Math.cos(ang) * rFoot, 0.013 * S, Math.sin(ang) * rFoot);
      foot.rotation.y = ang;
      standGroup.add(foot);
    }
    footGeo.dispose();
  }

  // ---- 2. Outer Stationary Roulette Bowl & Ball Track ----
  const bowlPts = [
    [0, L.bowlBotY],
    [L.rOuterRim * 0.84, L.bowlBotY],
    [L.rOuterRim * 0.96, L.bowlBotY + L.bowlH * 0.34],
    [L.rOuterRim * 1.01, L.bowlBotY + L.bowlH * 0.78],
    [L.rOuterRim * 0.985, L.bowlRimY],
    [L.rOuterRim * 0.90, L.bowlRimY + 0.006 * S],
    [L.rTrackOuter, L.bowlRimY - 0.016 * S],
    [L.rBallTrack + 0.016 * S, L.ballTrackY],
    [L.rRotor + 0.026 * S, L.bowlBotY + L.bowlH * 0.36],
    [L.rRotor + 0.010 * S, L.wellFloorY],
    [0, L.wellFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlPts, segLathe, null, 36);
  const bowlMesh = markNamedPart(makeMesh('roulette_outer_bowl', bowlGeo, matWood));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const outerRimBrassGeo = new THREE.TorusGeometry(L.rOuterRim * 0.995, 0.013 * S, 10, segLathe);
  const outerRimBrass = markNamedPart(makeMesh('bowl_outer_brass_band', outerRimBrassGeo, matBrass));
  outerRimBrass.rotation.x = Math.PI * 0.5;
  outerRimBrass.position.set(0, L.bowlRimY - 0.014 * S, 0);
  animGroup.add(outerRimBrass);
  outerRimBrassGeo.dispose();

  const innerTrackRimGeo = new THREE.TorusGeometry(L.rTrackOuter, 0.009 * S, 8, segLathe);
  const innerTrackRim = makeMesh('bowl_track_lip_trim', innerTrackRimGeo, matBrass);
  innerTrackRim.rotation.x = Math.PI * 0.5;
  innerTrackRim.position.set(0, L.bowlRimY - 0.014 * S, 0);
  animGroup.add(innerTrackRim);
  innerTrackRimGeo.dispose();

  const glowStripGeo = new THREE.TorusGeometry(L.rTrackOuter - 0.008 * S, 0.006 * S, 8, segLathe);
  const glowStrip = markNamedPart(makeMesh('bowl_track_accent_strip', glowStripGeo, matGlow, false));
  glowStrip.rotation.x = Math.PI * 0.5;
  glowStrip.position.set(0, L.bowlRimY - 0.032 * S, 0);
  animGroup.add(glowStrip);
  glowStripGeo.dispose();

  // ---- 3. Ball Deflectors (Canoes / Double Pins / Minimal) ----
  const rDeflector = (L.rBallTrack + L.rRotor + 0.026 * S) * 0.5;
  const deflectorY = (L.ballTrackY + L.bowlBotY + L.bowlH * 0.36) * 0.5 + 0.004 * S;

  if (deflectorStyle === 'diamond_canoes') {
    const canoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.026 * S],
      [0.013 * S, 0],
      [0, -0.026 * S],
      [-0.013 * S, 0]
    ], 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8;
      const canoe = makeMesh(`ball_deflector_canoe_${i + 1}`, canoeGeo, matBrass);
      canoe.position.set(Math.cos(ang) * rDeflector, deflectorY, Math.sin(ang) * rDeflector);
      canoe.rotation.y = -ang + (i % 2 === 0 ? Math.PI * 0.5 : 0);
      canoe.rotation.z = (i % 2 === 0 ? 0 : 0.32);
      animGroup.add(canoe);
    }
    canoeGeo.dispose();
  } else if (deflectorStyle === 'double_pins') {
    const pinGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.011 * S, -0.008 * S],
      [0.009 * S, 0.010 * S],
      [0.005 * S, 0.016 * S],
      [0, 0.018 * S]
    ], segSmall, null, 28);
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8;
      for (const [pIdx, off] of [[1, -0.018 * S], [2, 0.018 * S]]) {
        const tx = -Math.sin(ang) * off;
        const tz = Math.cos(ang) * off;
        const pin = makeMesh(`ball_deflector_pin_${i + 1}_${pIdx}`, pinGeo, matBrass);
        pin.position.set(Math.cos(ang) * rDeflector + tx, deflectorY, Math.sin(ang) * rDeflector + tz);
        animGroup.add(pin);
      }
    }
    pinGeo.dispose();
  } else {
    const studGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const stud = makeMesh(`ball_deflector_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(ang) * rDeflector, deflectorY, Math.sin(ang) * rDeflector);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  // ---- 4. Hero Asymmetric Details: Front Plaque & Side Ball-Drop Chute ----
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, smoothK));
  const plaqueMesh = markNamedPart(makeMesh('bowl_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.bowlBotY + L.bowlH * 0.52, L.rOuterRim * 0.99);
  plaqueMesh.rotation.x = -0.18;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_roulette_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D88B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL ROULETTE', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('bowl_plaque_label', plaqueMesh, matPlaqueDecal, [0.155 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const chuteBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.048 * S, 0.095 * S, 0.010 * S, 1, smoothK));
  const chuteBase = markNamedPart(makeMesh('croupier_ball_chute', chuteBaseGeo, matTrim));
  chuteBase.position.set(L.rOuterRim * 0.99, L.bowlRimY - 0.016 * S, 0.06 * S);
  chuteBase.rotation.z = -0.22;
  animGroup.add(chuteBase);
  chuteBaseGeo.dispose();

  const chuteRestGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 16);
  const chuteRest = makeMesh('croupier_ball_cradle', chuteRestGeo, matBrass);
  chuteRest.rotation.x = Math.PI * 0.5;
  chuteRest.position.set(L.rOuterRim * 1.005, L.bowlRimY + 0.008 * S, 0.06 * S);
  animGroup.add(chuteRest);
  chuteRestGeo.dispose();

  // ---- 5. Spinning Rotor Pivot Assembly (rotary_mechanism) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorPivotY, 0], {
    role: 'wheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const rotorConePts = [
    [0, 0],
    [L.rRotor, 0],
    [L.rRotor, L.pocketDeckLocalY],
    [L.rPocketInner, L.pocketDeckLocalY + 0.006 * S],
    [L.rTurretBase * 1.15, L.pocketDeckLocalY + 0.056 * S],
    [0, L.pocketDeckLocalY + 0.056 * S]
  ];
  const rotorConeGeo = makeLatheProfile(rotorConePts, segLathe, null, 32);
  const rotorConeMesh = markNamedPart(makeMesh('rotor_wooden_cone', rotorConeGeo, matWoodDark));
  rotorPivot.add(rotorConeMesh);
  rotorConeGeo.dispose();

  const pocketDiscGeo = makeLatheProfile([
    [0, L.pocketDeckLocalY - 0.004 * S],
    [L.rRotor * 0.985, L.pocketDeckLocalY - 0.004 * S],
    [L.rRotor * 0.985, L.pocketDeckLocalY + 0.006 * S],
    [0, L.pocketDeckLocalY + 0.006 * S]
  ], segLathe, null, 24);
  const pocketDiscMesh = markNamedPart(makeMesh('rotor_pocket_disc', pocketDiscGeo, matTrim));
  rotorPivot.add(pocketDiscMesh);
  pocketDiscGeo.dispose();

  // 512x512 High-Resolution Circular Roulette Number Ring Decal
  const EURO_NUMBERS = [
    0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
    5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
  ];
  const matWheelDial = makeCanvasDecal('mat_roulette_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;
    const count = EURO_NUMBERS.length;
    const step = (Math.PI * 2) / count;

    ctx2d.fillStyle = '#3B1E12';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    for (let i = 0; i < count; i++) {
      const a0 = i * step - Math.PI * 0.5;
      const a1 = a0 + step;
      const num = EURO_NUMBERS[i];
      ctx2d.fillStyle = num === 0 ? '#1C8A4E' : (i % 2 === 1 ? '#C72C3B' : '#1A1C22');
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rMax * 0.98, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = '#E0B250';
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.54, cy + Math.sin(a0) * rMax * 0.54);
      ctx2d.lineTo(cx + Math.cos(a0) * rMax * 0.98, cy + Math.sin(a0) * rMax * 0.98);
      ctx2d.stroke();

      const aMid = (a0 + a1) * 0.5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(aMid) * rMax * 0.85, cy + Math.sin(aMid) * rMax * 0.85);
      ctx2d.rotate(aMid + Math.PI * 0.5);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 17px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(String(num), 0, 0, 22);
      ctx2d.restore();
    }

    ctx2d.strokeStyle = '#E0B250';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.74, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5C2C18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.54, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.54, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.14
  });

  const dialDiam = L.rRotor * 1.80;
  mountSurfaceDecal('rotor_number_ring_decal', pocketDiscMesh, matWheelDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorPivot
  });

  // 12 Sculpted 3D Brass Pocket Frets for Crisp Physical Relief
  const fretLen = L.rRotor * 0.42;
  const fretGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.015 * S, fretLen, 0.0025 * S, 1, 2.6));
  const rFretMid = L.rRotor * 0.76;
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI * 2) / 12;
    const fret = makeMesh(`rotor_brass_fret_${i + 1}`, fretGeo, matBrass);
    fret.position.set(Math.sin(ang) * rFretMid, L.pocketDeckLocalY + 0.011 * S, Math.cos(ang) * rFretMid);
    fret.rotation.y = ang;
    rotorPivot.add(fret);
  }
  fretGeo.dispose();

  const rotorOuterCollarGeo = new THREE.TorusGeometry(L.rRotor * 0.985, 0.009 * S, 8, segLathe);
  const rotorOuterCollar = makeMesh('rotor_outer_brass_ring', rotorOuterCollarGeo, matBrass);
  rotorOuterCollar.rotation.x = Math.PI * 0.5;
  rotorOuterCollar.position.set(0, L.pocketDeckLocalY + 0.010 * S, 0);
  rotorPivot.add(rotorOuterCollar);
  rotorOuterCollarGeo.dispose();

  // Central Brass Turret & 4-Spoke Croupier Cross-Handle
  const turretPts = [
    [0, L.pocketDeckLocalY + 0.044 * S],
    [L.rTurretBase * 1.12, L.pocketDeckLocalY + 0.044 * S],
    [L.rTurretBase * 0.88, L.pocketDeckLocalY + 0.072 * S],
    [L.rTurretBase * 0.52, L.pocketDeckLocalY + 0.105 * S],
    [L.rTurretBase * 0.68, L.pocketDeckLocalY + 0.132 * S],
    [L.rTurretBase * 0.44, L.turretTopLocalY - 0.022 * S],
    [0, L.turretTopLocalY - 0.016 * S]
  ];
  const turretGeo = makeLatheProfile(turretPts, segSmall + 6, null, 28);
  const turretMesh = markNamedPart(makeMesh('rotor_brass_turret', turretGeo, matBrass));
  rotorPivot.add(turretMesh);
  turretGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const finialGem = markNamedPart(makeMesh('rotor_turret_finial_gem', finialGeo, matGlow, false));
  finialGem.position.set(0, L.turretTopLocalY + 0.004 * S, 0);
  rotorPivot.add(finialGem);
  finialGeo.dispose();

  const handleY = L.pocketDeckLocalY + 0.128 * S;
  const spokeLen = L.rRotor * 0.38;
  const knobGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const dx = Math.cos(ang);
    const dz = Math.sin(ang);
    makeStrutBetween(
      `turret_spoke_${i + 1}`,
      [dx * 0.018 * S, handleY, dz * 0.018 * S],
      [dx * spokeLen, handleY + 0.008 * S, dz * spokeLen],
      [0.010 * S, 0.007 * S],
      matBrass,
      { embedA: 0.012 * S, embedB: 0.006 * S, radialSeg: 8, parent: rotorPivot }
    );
    const knob = makeMesh(`turret_handle_knob_${i + 1}`, knobGeo, matIvory);
    knob.position.set(dx * (spokeLen + 0.010 * S), handleY + 0.009 * S, dz * (spokeLen + 0.010 * S));
    rotorPivot.add(knob);
  }
  knobGeo.dispose();

  // ---- 6. Counter-Spinning Ivory Ball Orbit Pivot ----
  const ballOrbitPivot = markNamedPart(mountPivotAtLocal('ball_orbit_pivot', animGroup, [0, L.ballTrackY, 0], {
    role: 'ball_orbit',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -34, spinAxis: 'y' }
  }));

  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 12);
  const ballMesh = markNamedPart(makeMesh('roulette_ivory_ball', ballGeo, matIvory));
  ballMesh.position.set(L.rBallTrack + 0.004 * S, 0, 0);
  ballOrbitPivot.add(ballMesh);
  ballGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('turret_top', rotorPivot, [0, L.turretTopLocalY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('ball_rest', ballOrbitPivot, [L.rBallTrack + 0.004 * S, L.rBall, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_trail']
  });
  addSocket('table_front', animGroup, [0, L.bowlRimY, L.rOuterRim + 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([bowlMesh, rotorConeMesh, turretMesh], {
    name: 'col_roulette_bowl',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasPedestalStand) {
    addAutoCollider(standGroup, {
      name: 'col_roulette_pedestal',
      type: 'capsule',
      axis: 'y',
      parentNode: animGroup,
      layer: 'prop'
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