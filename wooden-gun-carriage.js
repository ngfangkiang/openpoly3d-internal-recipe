// Asset: wooden_gun_carriage | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Naval 4-wheeled stepped oak gun carriage with rolling truck wheels, sliding quoin, iron cap squares, breeching rope & deck lantern.

export const meta = {
  id: 'wooden_gun_carriage',
  name: 'Wooden Gun Carriage',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'artillery_mount', 'rolling_wheels', 'adjustable_quoin', 'night_lantern'],
  sceneTags: ['pirate', 'naval', 'artillery', 'cannon', 'gun_carriage', 'wood', 'historical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pintle_mount: 'Center of the front trunnion notches for mounting a naval cannon barrel',
    top_stack: 'Upper surface of the sliding wooden quoin supporting the cannon breech',
    front_entry: 'Forward deck clearance anchor ahead of the breast transom',
    slot_1: 'Rear deck equipment slot for rammer, sponge, or powder bucket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'weathered_driftwood', 'crimson_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carriageLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 2.00,
      step: 0.05
    },
    hasDeckGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    quoinSlide: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      label: 'Royal Oak Gun Carriage',
      values: { colorway: 'royal_oak', accentColor: '', carriageLength: 1.65, hasDeckGear: true, quoinSlide: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Swivel Carriage',
      values: { colorway: 'weathered_driftwood', accentColor: '', carriageLength: 1.35, hasDeckGear: false, quoinSlide: 0.2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 32-Pounder Carriage',
      values: { colorway: 'crimson_navy', accentColor: '', carriageLength: 2.00, hasDeckGear: true, quoinSlide: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Deck Carriage',
      values: { colorway: 'royal_oak', accentColor: '#FF9E2C', carriageLength: 1.75, hasDeckGear: true, quoinSlide: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Crimson Carriage',
      values: { colorway: 'crimson_navy', accentColor: '#00E5FF', carriageLength: 1.85, hasDeckGear: false, quoinSlide: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_naval_cannon',
    'wooden_powder_keg',
    'stacked_cannonball_pyramid',
    'wooden_rammer_and_sponge_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'weathered_driftwood', 'crimson_navy'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carriageLength = clamp(options.carriageLength, 1.35, 2.00, 1.65);
  const hasDeckGear = options.hasDeckGear !== undefined ? Boolean(options.hasDeckGear) : true;
  const quoinSlide = clamp(options.quoinSlide, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, carriageLength, hasDeckGear, quoinSlide, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', rope: '#C8A878', glow: '#FF9E2C' },
    weathered_driftwood: { wood: '#8B7D6B', woodDark: '#5E5346', iron: '#434A52', brass: '#BFA065', rope: '#BFB094', glow: '#FFB74D' },
    crimson_navy: { wood: '#8E3538', woodDark: '#5A2226', iron: '#323842', brass: '#E2B44F', rope: '#C9AE82', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfL = carriageLength * 0.5 * S;
  const rWheel = 0.21 * S;
  const wheelW = 0.105 * S;
  const axleH = 0.145 * S;
  const axleD = 0.16 * S;
  const axleCenterY = rWheel;
  const axleTopY = axleCenterY + axleH * 0.5;
  const cheekBaseY = axleTopY - 0.015 * S;
  const cheekH = 0.56 * S;
  const cheekThick = 0.11 * S;
  const cheekX = 0.24 * S;
  const wheelX = 0.43 * S;
  const axleFrontZ = halfL * 0.52;
  const axleRearZ = -halfL * 0.54;
  const rTrunnion = 0.085 * S;
  const trunnionZ = halfL * 0.54;
  const trunnionY = cheekBaseY + cheekH - rTrunnion * 0.22;
  const stoolH = 0.055 * S;
  const stoolTopY = axleTopY + 0.095 * S + stoolH;
  const quoinW = (cheekX - cheekThick * 0.5) * 1.64;
  const quoinL = 0.34 * S;
  const quoinH = 0.155 * S;
  const quoinBaseZ = -halfL * 0.16;
  const quoinTravel = 0.12 * S;
  const rAxle = 0.048 * S;
  const rTire = rWheel;
  const rRivet = 0.014 * S;
  const rRope = 0.028 * S;
  const rShot = 0.068 * S;
  const rLantern = 0.072 * S;

  const L = strictLayout({
    S, halfL, rWheel, wheelW, axleH, axleD, axleCenterY, axleTopY,
    cheekBaseY, cheekH, cheekThick, cheekX, wheelX, axleFrontZ, axleRearZ,
    rTrunnion, trunnionZ, trunnionY, stoolH, stoolTopY,
    quoinW, quoinL, quoinH, quoinBaseZ, quoinTravel,
    rAxle, rTire, rRivet, rRope, rShot, rLantern,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_carriage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_carriage_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_carriage_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_carriage_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_carriage_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carriage_wood) matByName.mat_carriage_wood.color.set(p.wood);
    if (matByName.mat_carriage_wood_dark) matByName.mat_carriage_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.woodDark);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_carriage_iron) matByName.mat_carriage_iron.color.set(p.iron);
    if (matByName.mat_carriage_brass) matByName.mat_carriage_brass.color.set(p.brass);
    if (matByName.mat_carriage_rope) matByName.mat_carriage_rope.color.set(p.rope);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Front & Rear Heavy Axletrees + Spindles + Linchpins
  const axleBeamW = (L.cheekX + L.cheekThick * 0.5 + 0.045 * S) * 2;
  const axleBeamGeo = makeRoundedBox(axleBeamW, L.axleH, L.axleD, 0.018 * S, 2, L.smoothness);
  const spindleLen = L.wheelX + L.wheelW * 0.5 + 0.075 * S;
  const spindleGeo = makeLatheProfile([
    [0, -spindleLen],
    [L.rAxle * 0.78, -spindleLen],
    [L.rAxle * 0.88, -(L.wheelX - L.wheelW * 0.6)],
    [L.rAxle * 1.06, -axleBeamW * 0.45],
    [L.rAxle * 1.06, axleBeamW * 0.45],
    [L.rAxle * 0.88, L.wheelX - L.wheelW * 0.6],
    [L.rAxle * 0.78, spindleLen],
    [0, spindleLen]
  ], 14, null, 45);
  const axleBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.axleH + 0.022 * S, L.axleD + 0.022 * S, 0.008 * S, 1, 2.8));
  const linchpinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.105 * S, 0.022 * S, 0.004 * S, 1, 2.8));

  for (const [aTag, az] of [['front', L.axleFrontZ], ['rear', L.axleRearZ]]) {
    const beam = markNamedPart(makeMesh(`axle_${aTag}_beam`, axleBeamGeo, matWoodDark));
    beam.position.set(0, L.axleCenterY, az);
    animGroup.add(beam);

    const spindle = makeMesh(`axle_${aTag}_spindle`, spindleGeo, matWoodDark);
    spindle.position.set(0, L.axleCenterY, az);
    spindle.rotation.z = Math.PI * 0.5;
    animGroup.add(spindle);

    for (const sx of [-1, 1]) {
      const band = makeMesh(`axle_${aTag}_band_${sx > 0 ? 'l' : 'r'}`, axleBandGeo, matIron);
      band.position.set(sx * L.cheekX, L.axleCenterY, az);
      animGroup.add(band);

      const pin = makeMesh(`axle_${aTag}_linchpin_${sx > 0 ? 'l' : 'r'}`, linchpinGeo, matIron);
      pin.position.set(sx * (L.wheelX + L.wheelW * 0.5 + 0.036 * S), L.axleCenterY + 0.006 * S, az);
      pin.rotation.z = sx * -0.10;
      animGroup.add(pin);
    }
  }
  axleBeamGeo.dispose(); spindleGeo.dispose(); axleBandGeo.dispose(); linchpinGeo.dispose();

  // 2. Four Rolling Wooden Truck Wheels (Zeroed *_pivot, radial_y AO)
  const hw = L.wheelW * 0.5;
  const wheelDiscGeo = makeLatheProfile([
    [0, -hw],
    [L.rAxle * 1.55, -hw],
    [L.rAxle * 1.55, -hw * 0.78],
    [L.rTire * 0.72, -hw * 0.78],
    [L.rTire * 0.76, -hw],
    [L.rTire * 0.94, -hw],
    [L.rTire * 0.94, hw],
    [L.rTire * 0.76, hw],
    [L.rTire * 0.72, hw * 0.78],
    [L.rAxle * 1.55, hw * 0.78],
    [L.rAxle * 1.55, hw],
    [0, hw]
  ], 20, null, 38);
  const wheelTireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -hw * 1.04],
    [L.rTire * 0.92, -hw * 1.04],
    [L.rTire * 0.98, -hw * 0.98],
    [L.rTire, -hw * 0.85],
    [L.rTire, hw * 0.85],
    [L.rTire * 0.98, hw * 0.98],
    [L.rTire * 0.92, hw * 1.04],
    [0, hw * 1.04]
  ], 20, null, 35));
  const wheelHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -hw * 1.18],
    [L.rAxle * 1.48, -hw * 1.18],
    [L.rAxle * 1.48, hw * 1.18],
    [0, hw * 1.18]
  ], 14, null, 40));
  const wheelRivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [wName, sx, sz] of [
    ['wheel_fl', 1, L.axleFrontZ],
    ['wheel_fr', -1, L.axleFrontZ],
    ['wheel_rl', 1, L.axleRearZ],
    ['wheel_rr', -1, L.axleRearZ]
  ]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`${wName}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, sz], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const disc = makeMesh(`${wName}_disc`, wheelDiscGeo, matWheelWood);
    disc.rotation.z = Math.PI * 0.5;
    wPivot.add(disc);

    const tire = makeMesh(`${wName}_tire`, wheelTireGeo, matWheelIron);
    tire.rotation.z = Math.PI * 0.5;
    wPivot.add(tire);

    const hub = makeMesh(`${wName}_hub`, wheelHubGeo, matWheelIron);
    hub.rotation.z = Math.PI * 0.5;
    wPivot.add(hub);

    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + 0.35;
      const rv = makeMesh(`${wName}_rivet_${k + 1}`, wheelRivetGeo, matWheelIron);
      rv.position.set(sx * (hw + 0.004 * S), Math.sin(ang) * L.rTire * 0.84, Math.cos(ang) * L.rTire * 0.84);
      wPivot.add(rv);
    }
  }
  wheelDiscGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose(); wheelRivetGeo.dispose();

  // 3. Stepped Oak Side Cheeks (Left & Right) + Iron Bolts + Trunnion Cap Squares
  const cheekPts = [
    [-L.halfL, 0],
    [-L.halfL * 0.42, 0],
    [-L.halfL * 0.28, L.cheekH * 0.14],
    [L.halfL * 0.28, L.cheekH * 0.14],
    [L.halfL * 0.42, 0],
    [L.halfL, 0],
    [L.halfL * 0.96, L.cheekH],
    [L.trunnionZ + L.rTrunnion, L.cheekH],
    [L.trunnionZ + L.rTrunnion * 0.72, L.cheekH - L.rTrunnion * 0.70],
    [L.trunnionZ, L.cheekH - L.rTrunnion * 0.96],
    [L.trunnionZ - L.rTrunnion * 0.72, L.cheekH - L.rTrunnion * 0.70],
    [L.trunnionZ - L.rTrunnion, L.cheekH],
    [L.halfL * 0.18, L.cheekH],
    [L.halfL * 0.15, L.cheekH * 0.80],
    [-L.halfL * 0.22, L.cheekH * 0.80],
    [-L.halfL * 0.25, L.cheekH * 0.60],
    [-L.halfL * 0.62, L.cheekH * 0.60],
    [-L.halfL * 0.65, L.cheekH * 0.40],
    [-L.halfL, L.cheekH * 0.40]
  ];
  const cheekGeo = makeBeveledExtrude(cheekPts, L.cheekThick, 0.014 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });

  const capPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = t * Math.PI;
    const u = L.trunnionZ + Math.cos(ang) * (L.rTrunnion + 0.016 * S);
    const v = L.cheekH + Math.sin(ang) * (L.rTrunnion * 0.88 + 0.016 * S);
    capPts.push([0, v, u]);
  }
  const capArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(capPts, 0.022 * S, 16, 8, {
    profile: 'strap', aspect: 2.1, normalHint: [1, 0, 0]
  }));
  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.016 * S, 0.024 * S, 0.09 * S, 0.006 * S, 1, 2.8));
  const boltHeadGeo = new THREE.SphereGeometry(L.rRivet * 1.35, 8, 6);
  const ringBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.088 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const ringTorusGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`carriage_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * L.cheekX, L.cheekBaseY, 0);
    animGroup.add(cheek);

    const capArch = markNamedPart(makeMesh(`trunnion_cap_${tag}`, capArchGeo, matIron));
    capArch.position.set(sx * L.cheekX, L.cheekBaseY, 0);
    animGroup.add(capArch);

    for (const dz of [L.rTrunnion + 0.042 * S, -(L.rTrunnion + 0.042 * S)]) {
      const capTab = makeMesh(`trunnion_tab_${tag}_${dz > 0 ? 'f' : 'b'}`, capPlateGeo, matIron);
      capTab.position.set(sx * L.cheekX, L.cheekBaseY + L.cheekH + 0.006 * S, L.trunnionZ + dz);
      animGroup.add(capTab);
    }

    for (const [bi, bz, by] of [
      [1, L.halfL * 0.78, L.cheekH * 0.72],
      [2, L.halfL * 0.42, L.cheekH * 0.34],
      [3, -L.halfL * 0.04, L.cheekH * 0.62],
      [4, -L.halfL * 0.46, L.cheekH * 0.44],
      [5, -L.halfL * 0.82, L.cheekH * 0.24]
    ]) {
      const bolt = makeMesh(`cheek_bolt_${tag}_${bi}`, boltHeadGeo, matBrass);
      bolt.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.004 * S), L.cheekBaseY + by, bz);
      animGroup.add(bolt);
    }

    const rBack = makeMesh(`breech_ringplate_${tag}`, ringBackGeo, matIron);
    rBack.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.006 * S), L.cheekBaseY + L.cheekH * 0.44, -L.halfL * 0.14);
    animGroup.add(rBack);

    const rLoop = makeMesh(`breech_ring_${tag}`, ringTorusGeo, matIron);
    rLoop.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.036 * S), L.cheekBaseY + L.cheekH * 0.40, -L.halfL * 0.14);
    rLoop.rotation.y = Math.PI * 0.5;
    rLoop.rotation.x = sx * 0.28;
    animGroup.add(rLoop);
  }
  cheekGeo.dispose(); capArchGeo.dispose(); capPlateGeo.dispose(); boltHeadGeo.dispose(); ringBackGeo.dispose(); ringTorusGeo.dispose();

  // 4. Breast Transom, Stool Bed, Bolster & Brass Ordnance Plaque Decal
  const innerSpanW = (L.cheekX - L.cheekThick * 0.5) * 2 + 0.04 * S;
  const transomH = L.cheekH * 0.62;
  const transomD = 0.13 * S;
  const transomMesh = markNamedPart(makeMesh(
    'breast_transom',
    makeRoundedBox(innerSpanW, transomH, transomD, 0.016 * S, 2, L.smoothness),
    matWoodDark
  ));
  transomMesh.position.set(0, L.cheekBaseY + transomH * 0.5 + 0.02 * S, L.halfL * 0.72);
  animGroup.add(transomMesh);

  const transomBar = makeMesh(
    'transom_tie_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cheekX * 2 + L.cheekThick + 0.04 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.8)),
    matIron
  );
  transomBar.position.set(0, L.cheekBaseY + transomH * 0.82, L.halfL * 0.80);
  animGroup.add(transomBar);

  const matOrdnanceDecal = makeCanvasDecal('mat_ordnance_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#8C6828';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 18 · HMS', w * 0.5, h * 0.38, w - 72);
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('24-PDR CARRIAGE', w * 0.5, h * 0.70, w - 72);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.40 });
  mountSurfaceDecal('transom_ordnance_plaque', transomMesh, matOrdnanceDecal, [innerSpanW * 0.68, transomH * 0.52], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bolsterMesh = makeMesh(
    'stool_bolster',
    makeRoundedBox(innerSpanW, 0.095 * S, 0.14 * S, 0.014 * S, 2, L.smoothness),
    matWoodDark
  );
  bolsterMesh.position.set(0, L.axleTopY + 0.045 * S, L.axleRearZ);
  animGroup.add(bolsterMesh);

  const stoolBedL = L.halfL * 1.18;
  const stoolBed = markNamedPart(makeMesh(
    'stool_bed',
    makeRoundedBox(innerSpanW * 0.92, L.stoolH, stoolBedL, 0.012 * S, 2, L.smoothness),
    matWood
  ));
  stoolBed.position.set(0, L.stoolTopY - L.stoolH * 0.5, -L.halfL * 0.12);
  animGroup.add(stoolBed);

  // 5. Sliding Wooden Quoin (Prismatic Elevation Wedge)
  const quoinPivot = markNamedPart(mountPivotAtLocal('quoin_slide_pivot', animGroup, [0, L.stoolTopY - 0.004 * S, L.quoinBaseZ], {
    role: 'quoin_elevation',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-L.quoinTravel, L.quoinTravel] },
    defaultOpenRatio: quoinSlide
  }));
  const slideZ = (quoinSlide - 0.5) * 2 * L.quoinTravel;
  const quoinOffset = makeOffsetGroup(quoinPivot, 'quoin_slide_offset', { pos: [0, 0, slideZ] });

  const quoinPts = [
    [-L.quoinL * 0.5, 0],
    [L.quoinL * 0.5, 0],
    [L.quoinL * 0.5, 0.028 * S],
    [-L.quoinL * 0.5, L.quoinH]
  ];
  const quoinGeo = makeBeveledExtrude(quoinPts, L.quoinW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const quoinMesh = markNamedPart(makeMesh('elevation_quoin', quoinGeo, matWoodDark));
  quoinOffset.add(quoinMesh);
  quoinGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.045 * S],
    [0.028 * S, 0.068 * S],
    [0.026 * S, 0.095 * S],
    [0, 0.105 * S]
  ], 12, null, 40);
  const quoinHandle = makeMesh('quoin_handle', handleGeo, matBrass);
  quoinHandle.position.set(0, L.quoinH * 0.52, -L.quoinL * 0.5);
  quoinHandle.rotation.x = -Math.PI * 0.5;
  quoinOffset.add(quoinHandle);
  handleGeo.dispose();

  // 6. Braided Hemp Breeching Rope (Rear Loop between Left & Right Ringbolts)
  const ropeAnchorX = L.cheekX + L.cheekThick * 0.5 + 0.045 * S;
  const ropeY = L.cheekBaseY + L.cheekH * 0.36;
  const ropePts = [
    [ropeAnchorX, ropeY, -L.halfL * 0.14],
    [ropeAnchorX + 0.06 * S, ropeY - 0.05 * S, -L.halfL * 0.56],
    [ropeAnchorX * 0.65, ropeY - 0.08 * S, -L.halfL * 0.98],
    [0, ropeY - 0.09 * S, -L.halfL * 1.08],
    [-ropeAnchorX * 0.65, ropeY - 0.08 * S, -L.halfL * 0.98],
    [-(ropeAnchorX + 0.06 * S), ropeY - 0.05 * S, -L.halfL * 0.56],
    [-ropeAnchorX, ropeY, -L.halfL * 0.14]
  ];
  const ropeGeo = makeTaperedTube(ropePts, L.rRope, 24, 10, { profile: 'round' });
  const breechingRope = markNamedPart(makeMesh('breeching_rope', ropeGeo, matRope));
  animGroup.add(breechingRope);
  ropeGeo.dispose();

  // 7. Hero Asymmetric Deck Gear (Handspike, Brass Gun-Deck Lantern & Shot Garland)
  if (hasDeckGear) {
    // Asymmetric Right-Rear Leaning Oak Training Handspike
    const spikeBot = [-(L.cheekX + 0.17 * S), 0.024 * S, -L.halfL * 0.66];
    const spikeTop = [-(L.cheekX + 0.055 * S), L.cheekBaseY + L.cheekH * 0.88, -L.halfL * 0.02];
    const handspike = markNamedPart(makeStrutBetween(
      'training_handspike', spikeBot, spikeTop, [0.026 * S, 0.018 * S], matWood,
      { parent: animGroup, embed: 0.008 * S, radialSeg: 10 }
    ));
    handspike.rotation.z += (rand() - 0.5) * 0.04;

    const spikeShoe = makeStrutBetween(
      'handspike_iron_shoe', spikeBot,
      [spikeBot[0] + (spikeTop[0] - spikeBot[0]) * 0.18, spikeBot[1] + (spikeTop[1] - spikeBot[1]) * 0.18, spikeBot[2] + (spikeTop[2] - spikeBot[2]) * 0.18],
      [0.029 * S, 0.027 * S], matIron, { parent: animGroup, embed: 0.006 * S, radialSeg: 10 }
    );
    spikeShoe.rotation.z = handspike.rotation.z;

    // Asymmetric Left-Front Hanging Brass Ship's Lantern
    const brkX = L.cheekX + L.cheekThick * 0.5;
    const brkY = L.cheekBaseY + L.cheekH * 0.66;
    const brkZ = L.halfL * 0.82;
    const hookTip = [brkX + 0.14 * S, brkY + 0.07 * S, L.halfL * 0.94];
    makeStrutBetween('lantern_bracket_arm', [brkX - 0.015 * S, brkY, brkZ], hookTip, 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('lantern_bracket_brace', [brkX - 0.015 * S, brkY - 0.11 * S, brkZ], [brkX + 0.09 * S, brkY + 0.04 * S, L.halfL * 0.89], 0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S });

    const lanY = hookTip[1] - 0.145 * S;
    makeStrutBetween('lantern_chain', hookTip, [hookTip[0], lanY + 0.095 * S, hookTip[2]], 0.008 * S, matIron, { parent: animGroup, embed: 0.01 * S });

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.02 * S],
      [L.rLantern * 1.12, -0.02 * S],
      [L.rLantern * 0.88, 0.025 * S],
      [L.rLantern * 0.34, 0.055 * S],
      [0, 0.068 * S]
    ], 8, null, 35));
    const lanCap = markNamedPart(makeMesh('deck_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(hookTip[0], lanY + 0.055 * S, hookTip[2]);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.03 * S],
      [L.rLantern * 0.92, -0.03 * S],
      [L.rLantern * 1.05, 0.008 * S],
      [0, 0.008 * S]
    ], 8, null, 35));
    const lanBase = makeMesh('deck_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(hookTip[0], lanY - 0.068 * S, hookTip[2]);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, -0.062 * S],
      [L.rLantern * 0.84, -0.062 * S],
      [L.rLantern * 0.92, 0.046 * S],
      [0, 0.046 * S]
    ], 8, null, 35);
    const lanGlass = makeMesh('deck_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(hookTip[0], lanY, hookTip[2]);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanFlame = makeMesh('deck_lantern_flame', new THREE.OctahedronGeometry(L.rLantern * 0.42, 0), matGlow, false);
    lanFlame.position.set(hookTip[0], lanY - 0.005 * S, hookTip[2]);
    lanFlame.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanFlame);

    // Rear Wooden Shot Garland & Pair of Cast-Iron Round Shot
    const garlandY = L.axleCenterY - L.axleH * 0.22;
    const garlandZ = L.axleRearZ - L.axleD * 0.5 - 0.078 * S;
    const garland = markNamedPart(makeMesh(
      'rear_shot_garland',
      makeRoundedBox(0.38 * S, 0.055 * S, 0.145 * S, 0.012 * S, 2, L.smoothness),
      matWoodDark
    ));
    garland.position.set(0, garlandY, garlandZ);
    animGroup.add(garland);

    const shotGeo = new THREE.SphereGeometry(L.rShot, 12, 10);
    for (const [si, sx] of [[1, -0.092 * S], [2, 0.092 * S]]) {
      const shot = makeMesh(`iron_cannonball_${si}`, shotGeo, matIron);
      shot.position.set(sx, garlandY + 0.022 * S + L.rShot * 0.82, garlandZ);
      animGroup.add(shot);
    }
    shotGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('pintle_mount', animGroup, [0, L.trunnionY, L.trunnionZ], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small']
  });
  addSocket('top_stack', quoinOffset, [0, L.quoinH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.halfL + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0, 0, -L.halfL - 0.16 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_gun_carriage_main',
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