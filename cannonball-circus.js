// Asset: cannonball_circus | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi circus human-cannonball launcher on a 4-wheel marquee carriage
// Rig: hinge_mechanism (zeroed lever_pivot + barrel_pivot with offset elevation sink)

export const meta = {
  id: 'cannonball_circus',
  name: 'Circus Cannonball Launcher',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'launcher_prop', 'customizable_colorway'],
  sceneTags: ['circus', 'carnival', 'cannon', 'cannonball', 'minigame', 'launcher', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside flared cannon muzzle bore for loading cannonballs or stunt characters',
    slot_1: 'Muzzle exit anchor for confetti bursts, smoke plumes, or launch VFX',
    top_stack: 'Rear carriage deck pad for stacking spare props or carnival pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'big_top_red',
      options: ['big_top_red', 'royal_starlight', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.65,
      step: 0.1
    },
    hasAmmoRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    elevationRatio: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Big Top Red Launcher',
      values: { colorway: 'big_top_red', accentColor: '', barrelLength: 1.35, hasAmmoRack: true, elevationRatio: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stunt Cannon',
      values: { colorway: 'vintage_brass', accentColor: '', barrelLength: 1.05, hasAmmoRack: false, elevationRatio: 0.1, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Starlight Finale',
      values: { colorway: 'royal_starlight', accentColor: '', barrelLength: 1.65, hasAmmoRack: true, elevationRatio: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Carnival Marquee',
      values: { colorway: 'big_top_red', accentColor: '#FF9E2C', barrelLength: 1.45, hasAmmoRack: true, elevationRatio: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High-Angle Bare Carriage',
      values: { colorway: 'royal_starlight', accentColor: '#00E5FF', barrelLength: 1.55, hasAmmoRack: false, elevationRatio: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'circus_target_ring',
    'carnival_trampoline_pad',
    'circus_prize_tent',
    'clown_confetti_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['big_top_red', 'royal_starlight', 'vintage_brass'], 'big_top_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 1.05, 1.65, 1.35);
  const hasAmmoRack = options.hasAmmoRack !== undefined ? Boolean(options.hasAmmoRack) : true;
  const elevationRatio = clamp(options.elevationRatio, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasAmmoRack, elevationRatio, nightMode, scale: scaleVal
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
    big_top_red:     { primary: '#C93B4B', cream: '#FFF6E5', wood: '#9C6B3F', brass: '#D4A24C', iron: '#3A414A', rubber: '#2E333B', glow: '#FF9E2C' },
    royal_starlight: { primary: '#2F6FD6', cream: '#FFF6E5', wood: '#6E4726', brass: '#E6B84C', iron: '#2F3540', rubber: '#252932', glow: '#00E5FF' },
    vintage_brass:   { primary: '#3B8C5A', cream: '#F2E4C6', wood: '#8B5A32', brass: '#D4A24C', iron: '#3E4652', rubber: '#2E333B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.big_top_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bLen = barrelLength * S;
  const rWheel = 0.25 * S;
  const tireW = 0.105 * S;
  const deckW = 0.94 * S;
  const deckH = 0.14 * S;
  const deckD = 1.28 * S;
  const axleY = rWheel;
  const deckBotY = axleY + 0.03 * S;
  const deckTopY = deckBotY + deckH;
  const cheekHalfSpanX = 0.275 * S;
  const cheekThick = 0.085 * S;
  const cheekH = 0.44 * S;
  const trunnionY = deckTopY + cheekH - 0.085 * S;
  const trunnionZ = 0.06 * S;
  const rBreech = 0.215 * S;
  const rMuzzle = 0.235 * S;
  const breechLen = bLen * 0.34;
  const muzzleLen = bLen * 0.66;
  const wheelTrackX = deckW * 0.5 + tireW * 0.5 + 0.035 * S;
  const axleFrontZ = deckD * 0.33;
  const axleRearZ = -deckD * 0.33;
  const elevAngleRad = 0.20 + elevationRatio * 0.58;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, bLen, rWheel, tireW, deckW, deckH, deckD, axleY, deckBotY, deckTopY,
    cheekHalfSpanX, cheekThick, cheekH, trunnionY, trunnionZ,
    rBreech, rMuzzle, breechLen, muzzleLen, wheelTrackX, axleFrontZ, axleRearZ,
    elevAngleRad, smooth, hasAmmoRack
  });

  const matPrimary = makeMat('mat_circus_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.38, metalness: 0.08, weathering: 'subtle'
  });
  const matCream = makeMat('mat_circus_cream', 'cloth_accent', {
    color: pal.cream, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_circus_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_circus_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_circus_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_circus_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matWheelRim = makeMat('mat_circus_wheel_rim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matWheelWood = makeMat('mat_circus_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
  });
  const matGlow = makeMat('mat_circus_marquee_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFuseSpark = makeMat('mat_circus_fuse_spark', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.10, metalness: 0.06,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.big_top_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_circus_primary) matByName.mat_circus_primary.color.set(p.primary);
    if (matByName.mat_circus_cream) matByName.mat_circus_cream.color.set(p.cream);
    if (matByName.mat_circus_wood) matByName.mat_circus_wood.color.set(p.wood);
    if (matByName.mat_circus_wheel_wood) matByName.mat_circus_wheel_wood.color.set(p.wood);
    if (matByName.mat_circus_brass) matByName.mat_circus_brass.color.set(p.brass);
    if (matByName.mat_circus_wheel_rim) matByName.mat_circus_wheel_rim.color.set(p.brass);
    if (matByName.mat_circus_iron) matByName.mat_circus_iron.color.set(p.iron);
    if (matByName.mat_circus_rubber) matByName.mat_circus_rubber.color.set(p.rubber);
    if (matByName.mat_circus_marquee_glow) {
      matByName.mat_circus_marquee_glow.color.set(gHex);
      setDayEmissive(matByName.mat_circus_marquee_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_circus_marquee_glow, gHex, 1.55);
    }
    if (matByName.mat_circus_fuse_spark) {
      setDayEmissive(matByName.mat_circus_fuse_spark, '#FF9E2C', 0.45);
      setNightEmissive(matByName.mat_circus_fuse_spark, '#FF9E2C', 1.75);
    }
  });

  // 1. Carriage Deck, Apron, Axles & 4 Chunky Spoked Circus Wheels
  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.028 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('carriage_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const apronH = 0.075 * S;
  const apronFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.028 * S, apronH, 0.042 * S, 0.012 * S, 1, L.smooth));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const apron = makeMesh(`carriage_apron_${tag}`, apronFrontGeo, matPrimary);
    apron.position.set(0, L.deckBotY + L.deckH * 0.48, sz * (L.deckD * 0.5 + 0.014 * S));
    animGroup.add(apron);
  }
  apronFrontGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, apronH, L.deckD - 0.06 * S, 0.010 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const sTrim = makeMesh(`carriage_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matCream);
    sTrim.position.set(sx * (L.deckW * 0.5 + 0.012 * S), L.deckBotY + L.deckH * 0.48, 0);
    animGroup.add(sTrim);
  }
  sideTrimGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.deckH + 0.016 * S, 0.08 * S, 0.014 * S, 1, 2.6));
  const bulbGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const bulbSocketGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.020 * S], [0, 0.020 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`carriage_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      cb.position.set(sx * (L.deckW * 0.5 - 0.018 * S), L.deckBotY + L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.018 * S));
      animGroup.add(cb);
    }
    for (let bi = 0; bi < 3; bi++) {
      const bz = (-0.36 + bi * 0.36) * L.deckD;
      const sock = makeMesh(`marquee_socket_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, bulbSocketGeo, matBrass);
      sock.rotation.z = -sx * Math.PI * 0.5;
      sock.position.set(sx * (L.deckW * 0.5 + 0.028 * S), L.deckBotY + L.deckH * 0.48, bz);
      const bulb = makeMesh(`marquee_bulb_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(sx * (L.deckW * 0.5 + 0.054 * S), L.deckBotY + L.deckH * 0.48, bz);
      animGroup.add(sock, bulb);
    }
  }
  for (const bx of [-0.26 * L.deckW, 0, 0.26 * L.deckW]) {
    const fBulb = makeMesh(`marquee_front_bulb_${Math.round((bx + 1) * 100)}`, bulbGeo, matGlow, false);
    fBulb.position.set(bx, L.deckBotY + L.deckH * 0.48, L.deckD * 0.5 + 0.044 * S);
    animGroup.add(fBulb);
  }
  cornerBracketGeo.dispose();
  bulbGeo.dispose();
  bulbSocketGeo.dispose();

  // Axles & 4 Wheels (closed watertight lathe profiles, bottom tangent strictly at y = 0)
  const tireProfile = [
    [0, -L.tireW * 0.5],
    [L.rWheel * 0.72, -L.tireW * 0.5],
    [L.rWheel * 0.95, -L.tireW * 0.46],
    [L.rWheel, -L.tireW * 0.24],
    [L.rWheel, L.tireW * 0.24],
    [L.rWheel * 0.95, L.tireW * 0.46],
    [L.rWheel * 0.72, L.tireW * 0.5],
    [0, L.tireW * 0.5]
  ];
  const tireGeo = makeLatheProfile(tireProfile, 18);
  const rimProfile = [
    [0, -L.tireW * 0.52],
    [L.rWheel * 0.74, -L.tireW * 0.52],
    [L.rWheel * 0.78, -L.tireW * 0.42],
    [L.rWheel * 0.78, L.tireW * 0.42],
    [L.rWheel * 0.74, L.tireW * 0.52],
    [0, L.tireW * 0.52]
  ];
  const rimGeo = makeLatheProfile(rimProfile, 16);
  const hubProfile = [
    [0, -L.tireW * 0.64],
    [L.rWheel * 0.28, -L.tireW * 0.64],
    [L.rWheel * 0.34, -L.tireW * 0.42],
    [L.rWheel * 0.34, L.tireW * 0.42],
    [L.rWheel * 0.28, L.tireW * 0.64],
    [0, L.tireW * 0.64]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 12);
  const spokeGeo = makeRoundedBox(0.028 * S, L.rWheel * 1.46, 0.036 * S, 0.008 * S, 1, 2.5);

  for (const [zTag, az] of [['front', L.axleFrontZ], ['rear', L.axleRearZ]]) {
    const axleBar = makeStrutBetween(
      `carriage_axle_${zTag}`,
      [-L.wheelTrackX, L.axleY, az],
      [L.wheelTrackX, L.axleY, az],
      0.038 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(axleBar);

    for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
      const wheelPivot = mountPivotAtLocal(`wheel_${zTag}_${xTag}_pivot`, animGroup, [sx * L.wheelTrackX, L.axleY, az], {
        role: 'wheel_roll',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
      });

      const tireMesh = makeMesh(`wheel_tire_${zTag}_${xTag}`, tireGeo, matRubber);
      tireMesh.rotation.z = Math.PI * 0.5;
      const rimMesh = makeMesh(`wheel_rim_${zTag}_${xTag}`, rimGeo, matWheelRim);
      rimMesh.rotation.z = Math.PI * 0.5;
      const hubMesh = makeMesh(`wheel_hub_${zTag}_${xTag}`, hubGeo, matWheelWood);
      hubMesh.rotation.z = Math.PI * 0.5;
      wheelPivot.add(tireMesh, rimMesh, hubMesh);

      for (let sp = 0; sp < 3; sp++) {
        const spoke = makeMesh(`wheel_spoke_${zTag}_${xTag}_${sp + 1}`, spokeGeo, matWheelWood);
        spoke.rotation.x = (sp * Math.PI) / 3;
        wheelPivot.add(spoke);
      }
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();
  spokeGeo.dispose();

  // 2. Twin Sculpted Trunnion Cheeks & Brass Bearing Caps
  const cheekPts = [
    [-0.44 * S, 0],
    [0.36 * S, 0],
    [0.34 * S, L.cheekH * 0.45],
    [0.18 * S, L.cheekH * 0.96],
    [-0.08 * S, L.cheekH * 0.98],
    [-0.20 * S, L.cheekH * 0.68],
    [-0.36 * S, L.cheekH * 0.50],
    [-0.44 * S, L.cheekH * 0.24]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.014 * S, {
    axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const capGeo = makeRoundedBox(L.cheekThick + 0.018 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, 2.5);
  const cheekRivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`carriage_cheek_${xTag}`, cheekGeo, matPrimary));
    cheek.position.set(sx * L.cheekHalfSpanX, L.deckTopY - 0.012 * S, L.trunnionZ);
    animGroup.add(cheek);

    const cap = makeMesh(`trunnion_cap_${xTag}`, capGeo, matBrass);
    cap.position.set(sx * L.cheekHalfSpanX, L.trunnionY + 0.068 * S, L.trunnionZ);
    animGroup.add(cap);

    for (const [ri, rz, ry] of [[1, 0.20, 0.12], [2, -0.05, 0.16], [3, -0.26, 0.10]]) {
      const rv = makeMesh(`cheek_rivet_${xTag}_${ri}`, cheekRivetGeo, matBrass);
      rv.position.set(sx * (L.cheekHalfSpanX + L.cheekThick * 0.5 + 0.008 * S), L.deckTopY + ry * S, L.trunnionZ + rz * S);
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose();
  capGeo.dispose();
  cheekRivetGeo.dispose();

  // Cross-brace & Brass Elevation Handwheel Screw under the Breech (Back-3/4 Polish)
  const crossBrace = makeStrutBetween(
    'carriage_cross_brace',
    [-L.cheekHalfSpanX, L.deckTopY + 0.12 * S, L.trunnionZ - 0.18 * S],
    [L.cheekHalfSpanX, L.deckTopY + 0.12 * S, L.trunnionZ - 0.18 * S],
    0.032 * S,
    matIron,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(crossBrace);

  const screwGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.035 * S], [0.026 * S, 0.04 * S],
    [0.026 * S, 0.22 * S], [0.048 * S, 0.23 * S], [0.048 * S, 0.26 * S], [0, 0.26 * S]
  ], 12);
  const elevScrew = makeMesh('elevation_screw_jack', screwGeo, matBrass);
  elevScrew.position.set(0, L.deckTopY - 0.01 * S, L.trunnionZ - 0.24 * S);
  animGroup.add(elevScrew);
  screwGeo.dispose();

  const matBannerDecal = makeCanvasDecal('mat_circus_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.primary;
    for (let i = 0; i < 6; i += 2) {
      ctx2d.fillRect((w / 6) * i, 0, w / 6, h);
    }
    ctx2d.fillStyle = '#252932';
    ctx2d.fillRect(18, 22, w - 36, h - 44);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIG TOP', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  const matGaugeDecal = makeCanvasDecal('mat_circus_pressure_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.16 * S, 0.34 * S, 0.008 * S, 1, 2.5));
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const plaque = makeMesh(`carriage_banner_plaque_${xTag}`, plaqueGeo, matBrass);
    plaque.position.set(sx * (L.cheekHalfSpanX + L.cheekThick * 0.5 + 0.004 * S), L.deckTopY + 0.14 * S, L.trunnionZ + 0.04 * S);
    animGroup.add(plaque);
    mountSurfaceDecal(`carriage_banner_${xTag}`, plaque, matBannerDecal, [0.30 * S, 0.13 * S], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  const dialHostGeo = makeLatheProfile([[0, 0], [0.092 * S, 0], [0.092 * S, 0.036 * S], [0.080 * S, 0.042 * S], [0, 0.042 * S]], 16);
  const dialHost = makeMesh('rear_pressure_gauge_housing', dialHostGeo, matBrass);
  dialHost.rotation.x = -Math.PI * 0.5;
  dialHost.position.set(-0.20 * S, L.deckTopY + 0.08 * S, -L.deckD * 0.5 + 0.02 * S);
  animGroup.add(dialHost);
  dialHostGeo.dispose();
  mountSurfaceDecal('rear_pressure_gauge_dial', dialHost, matGaugeDecal, [0.145 * S, 0.145 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Firing & Elevation Lever (Mandatory hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.deckW * 0.5 + 0.036 * S), L.deckTopY + 0.04 * S, L.trunnionZ - 0.14 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: elevationRatio
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [(elevationRatio - 0.5) * 0.85, 0, 0] });

  const leverHubGeo = makeLatheProfile([[0, -0.024 * S], [0.052 * S, -0.024 * S], [0.052 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const leverHub = makeMesh('firing_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArm = makeStrutBetween('firing_lever_arm', [0, 0, 0], [-0.04 * S, 0.30 * S, 0], 0.018 * S, matIron, {
    embed: 0.012 * S, radialSeg: 10, parent: leverOffset
  });
  markNamedPart(leverArm);

  const leverKnob = makeMesh('firing_lever_knob', new THREE.SphereGeometry(0.052 * S, 12, 10), matPrimary);
  leverKnob.position.set(-0.04 * S, 0.32 * S, 0);
  leverOffset.add(leverKnob);

  // 4. Articulated Circus Cannon Barrel (Zeroed barrel_pivot -> barrel_elevation_offset)
  const barrelPivot = markNamedPart(mountPivotAtLocal('barrel_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
    role: 'cannon_elevation',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: elevationRatio
  }));
  const barrelOffset = makeOffsetGroup(barrelPivot, 'barrel_elevation_offset', { rot: [-L.elevAngleRad, 0, 0] });

  // Closed watertight circus barrel with recessed interior bore cavity
  const barrelProfile = [
    [0, -L.breechLen - 0.08 * S],
    [0.068 * S, -L.breechLen - 0.06 * S],
    [0.056 * S, -L.breechLen - 0.015 * S],
    [0.14 * S, -L.breechLen],
    [L.rBreech, -L.breechLen * 0.72],
    [L.rBreech * 0.96, 0],
    [L.rBreech * 0.78, L.muzzleLen * 0.68],
    [L.rMuzzle * 0.88, L.muzzleLen * 0.84],
    [L.rMuzzle, L.muzzleLen * 0.95],
    [L.rMuzzle * 0.92, L.muzzleLen],
    [L.rMuzzle * 0.66, L.muzzleLen],
    [L.rMuzzle * 0.56, L.muzzleLen * 0.62],
    [0, L.muzzleLen * 0.60]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 22);
  const barrelMesh = markNamedPart(makeMesh('circus_cannon_barrel', barrelGeo, matPrimary));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Trunnion Shaft bridging barrel into both cheeks
  const trunnionShaft = makeStrutBetween(
    'cannon_trunnion_shaft',
    [-L.cheekHalfSpanX - 0.04 * S, 0, 0],
    [L.cheekHalfSpanX + 0.04 * S, 0, 0],
    0.042 * S,
    matBrass,
    { embed: 0.02 * S, radialSeg: 12, parent: barrelOffset }
  );
  markNamedPart(trunnionShaft);

  // Decorative Circus Brass & Cream Barrel Bands
  const bandSpecs = [
    { name: 'barrel_band_breech', z: -L.breechLen * 0.70, r: L.rBreech * 1.02, tube: 0.024 * S, mat: matBrass },
    { name: 'barrel_band_mid_cream', z: L.muzzleLen * 0.16, r: L.rBreech * 0.93, tube: 0.026 * S, mat: matCream },
    { name: 'barrel_band_fore_brass', z: L.muzzleLen * 0.52, r: L.rBreech * 0.84, tube: 0.022 * S, mat: matBrass },
    { name: 'barrel_band_muzzle', z: L.muzzleLen * 0.94, r: L.rMuzzle * 0.99, tube: 0.028 * S, mat: matBrass }
  ];
  for (const bs of bandSpecs) {
    const bGeo = new THREE.TorusGeometry(bs.r, bs.tube, 10, 22);
    const bMesh = makeMesh(bs.name, bGeo, bs.mat);
    bMesh.position.set(0, 0, bs.z);
    barrelOffset.add(bMesh);
    bGeo.dispose();
  }

  // Top-of-Barrel Glowing Star Sight Emblem (Hero Focal & Top-Down Polish)
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
    const rad = i % 2 === 0 ? 0.095 * S : 0.042 * S;
    starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const starEmblem = markNamedPart(makeMesh('cannon_star_crest', starGeo, matGlow, false));
  starEmblem.rotation.x = -Math.PI * 0.5;
  starEmblem.position.set(0, L.rBreech * 0.92, L.muzzleLen * 0.34);
  barrelOffset.add(starEmblem);
  starGeo.dispose();

  // Sizzling Coiled Fuse & Ember Spark at Rear Breech
  const fusePts = [
    [0, L.rBreech * 0.68, -L.breechLen * 0.78],
    [0.04 * S, L.rBreech * 0.95, -L.breechLen * 0.92],
    [-0.03 * S, L.rBreech * 1.12, -L.breechLen * 1.06],
    [0.02 * S, L.rBreech * 1.24, -L.breechLen * 1.18]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 12, 8);
  const fuseMesh = markNamedPart(makeMesh('cannon_fuse_cord', fuseGeo, matCream));
  barrelOffset.add(fuseMesh);
  fuseGeo.dispose();

  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const sparkMesh = makeMesh('cannon_fuse_spark', sparkGeo, matFuseSpark, false);
  sparkMesh.position.set(0.02 * S, L.rBreech * 1.25, -L.breechLen * 1.20);
  barrelOffset.add(sparkMesh);
  sparkGeo.dispose();

  // 5. Structure Knob: Side Cannonball Pyramid Rack & Asymmetric Circus Pennant Pole
  if (L.hasAmmoRack) {
    const rBall = 0.088 * S;
    const rackX = 0.23 * S;
    const rackZ = -L.deckD * 0.34;
    const rackFrameH = 0.042 * S;
    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, rackFrameH, 0.34 * S, 0.010 * S, 1, 2.5));
    const rackMesh = markNamedPart(makeMesh('cannonball_rack_frame', rackGeo, matBrass));
    rackMesh.position.set(rackX, L.deckTopY + rackFrameH * 0.5 - 0.008 * S, rackZ);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(rBall, 14, 10);
    const triSide = 2.0 * rBall + 0.006 * S;
    const triR = triSide / Math.sqrt(3);
    const yRow1 = L.deckTopY + rackFrameH * 0.55 + rBall;
    for (let bi = 0; bi < 3; bi++) {
      const ang = (bi * Math.PI * 2) / 3 + Math.PI / 6;
      const ball = makeMesh(`cannonball_base_${bi + 1}`, ballGeo, matIron);
      ball.position.set(rackX + Math.cos(ang) * triR, yRow1, rackZ + Math.sin(ang) * triR);
      animGroup.add(ball);
    }
    const apexBall = markNamedPart(makeMesh('cannonball_apex_gold', ballGeo, matBrass));
    apexBall.position.set(rackX, yRow1 + rBall * Math.sqrt(8 / 3), rackZ);
    animGroup.add(apexBall);
    ballGeo.dispose();

    // Asymmetric Rear-Left Circus Pennant Flagstaff (clear of barrel sweep)
    const poleX = L.deckW * 0.42;
    const poleZ = -L.deckD * 0.44;
    const poleTopY = L.deckTopY + 0.92 * S;
    const pole = makeStrutBetween(
      'circus_pennant_pole',
      [poleX, L.deckTopY - 0.02 * S, poleZ],
      [poleX, poleTopY, poleZ],
      [0.022 * S, 0.016 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(pole);

    const finial = makeMesh('circus_pennant_finial', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    finial.position.set(poleX, poleTopY + 0.028 * S, poleZ);
    animGroup.add(finial);

    const flagPts = [
      [0, 0.09 * S],
      [0.34 * S, 0.02 * S],
      [0.24 * S, -0.01 * S],
      [0.32 * S, -0.05 * S],
      [0, -0.09 * S]
    ];
    const flagGeo = makeBeveledExtrude(flagPts, 0.016 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    const flagMesh = markNamedPart(makeMesh('circus_pennant_flag', flagGeo, matPrimary));
    flagMesh.position.set(poleX + 0.012 * S, poleTopY - 0.12 * S, poleZ);
    flagMesh.rotation.y = -0.35;
    animGroup.add(flagMesh);
    flagGeo.dispose();
  }

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', barrelOffset, [0, 0, L.muzzleLen * 0.80], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'vfx_muzzle']
  });
  addSocket('slot_1', barrelOffset, [0, 0, L.muzzleLen + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'projectile']
  });
  addSocket('top_stack', animGroup, [-0.18 * S, L.deckTopY, -L.deckD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([deckMesh], {
    name: 'col_carriage_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider([barrelMesh], {
    name: 'col_cannon_barrel',
    type: 'capsule',
    parentNode: barrelOffset,
    axis: 'z',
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