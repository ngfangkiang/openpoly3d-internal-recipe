// Asset: cannon_tube | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron & brass cannon tube with flared bell muzzle, hollow bore, twin dolphin handles, and 360-degree swivel carriage.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot)

export const meta = {
  id: 'cannon_tube',
  name: 'Heavy Cannon Tube',
  pack: 'tower_defense',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_turret', 'aimable_barrel', 'recoil_action', 'customizable_colorway'],
  sceneTags: ['cannon', 'tube', 'artillery', 'turret', 'tower_defense', 'fortress', 'pirate'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Muzzle center at barrel tip for cannon blast and smoke VFX',
    slot_1: 'Plinth side loading pad for cannonball stack or powder keg prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_oak',
      options: ['cast_iron_oak', 'royal_brass', 'fortress_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    hasAmmoStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    elevationDeg: {
      type: 'number',
      group: 'state',
      default: 10,
      min: -8,
      max: 32,
      step: 2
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cast Iron Fortress Cannon',
      values: { colorway: 'cast_iron_oak', accentColor: '', barrelLength: 1.38, hasAmmoStack: true, elevationDeg: 10, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Carronade',
      values: { colorway: 'fortress_steel', accentColor: '', barrelLength: 1.05, hasAmmoStack: false, elevationDeg: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Royal Siege Tube',
      values: { colorway: 'royal_brass', accentColor: '', barrelLength: 1.75, hasAmmoStack: true, elevationDeg: 24, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lit Fuse Cannon',
      values: { colorway: 'cast_iron_oak', accentColor: '#FF9E2C', barrelLength: 1.45, hasAmmoStack: true, elevationDeg: 18, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Brass Culverin',
      values: { colorway: 'royal_brass', accentColor: '#00E5FF', barrelLength: 1.60, hasAmmoStack: false, elevationDeg: -4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'iron_cannonball_rack',
    'gunpowder_keg_cluster',
    'fortress_stone_parapet',
    'artillery_rangefinder_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_oak', 'royal_brass', 'fortress_steel'], 'cast_iron_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 1.05, 1.75, 1.38);
  const hasAmmoStack = options.hasAmmoStack !== undefined ? Boolean(options.hasAmmoStack) : true;
  const elevationDeg = clamp(options.elevationDeg, -8, 32, 10);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasAmmoStack, elevationDeg, nightMode, scale: scaleVal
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
    cast_iron_oak:  { barrel: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', stone: '#7A828E', glow: '#FF9E2C' },
    royal_brass:    { barrel: '#9E7738', brass: '#E8C060', wood: '#6E3F24', stone: '#6D7480', glow: '#FF5A36' },
    fortress_steel: { barrel: '#566270', brass: '#B8C4D0', wood: '#5A4636', stone: '#68707C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelL = barrelLength * S;
  const plinthH = 0.30 * S;
  const rPlinth = 0.86 * S;
  const slewH = 0.14 * S;
  const rSlew = 0.60 * S;
  const yawPivotY = plinthH + slewH - 0.012 * S;
  const deckH = 0.075 * S;
  const rDeck = 0.56 * S;
  const trunnionLocalY = deckH + 0.40 * S;
  const trunnionLocalZ = 0.04 * S;
  const cheekOffsetX = 0.31 * S;
  const cheekThick = 0.092 * S;
  const breechZ = -barrelL * 0.44;
  const muzzleZ = barrelL * 0.56;
  const rBreech = 0.215 * S;
  const rMid = 0.188 * S;
  const rMuzzle = 0.205 * S;
  const rBore = 0.112 * S;
  const recoilStroke = 0.18 * S;
  const rBall = 0.072 * S;
  const rWheel = 0.085 * S;
  const elevRad = (elevationDeg * Math.PI) / 180;

  const L = strictLayout({
    S, barrelL, plinthH, rPlinth, slewH, rSlew, yawPivotY, deckH, rDeck,
    trunnionLocalY, trunnionLocalZ, cheekOffsetX, cheekThick,
    breechZ, muzzleZ, rBreech, rMid, rMuzzle, rBore, recoilStroke, rBall, rWheel, elevRad
  });

  const matBarrel = makeMat('mat_cannon_iron', 'metal_hardware', {
    color: pal.barrel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cannon_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_carriage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matBore = makeMat('mat_bore_dark', 'primary_surface', {
    color: '#1A1D24', roughness: 0.86, metalness: 0.10
  });
  const matWheel = makeMat('mat_truck_wheel', 'metal_hardware', {
    color: '#2E333B', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
  });
  const matFuse = makeMat('mat_fuse_rope', 'cloth_accent', {
    color: '#C8A878', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.barrel);
    if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
    if (matByName.mat_carriage_wood) matByName.mat_carriage_wood.color.set(p.wood);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(g);
      setDayEmissive(matByName.mat_ember_core, g, 0.28);
      setNightEmissive(matByName.mat_ember_core, g, 1.65);
    }
  });

  // 1. Octagonal Reinforced Plinth & Slew Ring (Static Base)
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.024 * S, {
    axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('cannon_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const slewGeo = makeLatheProfile([
    [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, 0.04 * S],
    [L.rSlew, 0.055 * S], [L.rSlew, L.slewH - 0.015 * S],
    [L.rSlew * 0.94, L.slewH], [0, L.slewH]
  ], 24);
  const slewMesh = markNamedPart(makeMesh('cannon_slew_ring', slewGeo, matBarrel));
  slewMesh.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(slewMesh);
  slewGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.065 * S, 0.14 * S, 0.014 * S, 1, 2.6));
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const br = makeMesh(`cannon_plinth_bracket_${i + 1}`, bracketGeo, matBrass);
    br.position.set(Math.sin(ang) * (L.rPlinth * 0.80), L.plinthH + 0.018 * S, Math.cos(ang) * (L.rPlinth * 0.80));
    br.rotation.y = ang;
    animGroup.add(br);
  }
  bracketGeo.dispose();

  const plaqueW = 0.42 * S;
  const plaqueH = 0.16 * S;
  const plaqueD = 0.045 * S;
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('cannon_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH * 0.50, L.rPlinth * Math.cos(Math.PI / 8) + 0.014 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cannon_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE MK-IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('cannon_plaque_stencil', plaqueMesh, matPlaqueDecal, [plaqueW * 0.80, plaqueH * 0.64], {
    face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Low-profile asymmetric signal beacon on left-rear plinth corner (strictly below yawPivotY - 0.05*S)
  const beaconHousingGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.072 * S, 0.045 * S], [0.068 * S, 0.08 * S], [0, 0.08 * S]
  ], 12);
  const beaconX = 0.58 * S;
  const beaconZ = -0.44 * S;
  const beaconHousing = makeMesh('cannon_beacon_housing', beaconHousingGeo, matBarrel);
  beaconHousing.position.set(beaconX, L.plinthH - 0.008 * S, beaconZ);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconLens = makeMesh('cannon_beacon_lens', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 1))), matEmber, false);
  beaconLens.position.set(beaconX, L.plinthH + 0.075 * S, beaconZ);
  animGroup.add(beaconLens);

  // Optional side ammo pyramid stack on right-front plinth step (strictly below yawPivotY - 0.05*S)
  if (hasAmmoStack) {
    const padX = -0.66 * S;
    const padZ = 0.42 * S;
    const padH = 0.065 * S;
    const ammoPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, padH, 0.36 * S, 0.016 * S, 1, 2.5));
    const ammoPad = markNamedPart(makeMesh('cannon_ammo_pad', ammoPadGeo, matWood));
    ammoPad.position.set(padX, padH * 0.5, padZ);
    animGroup.add(ammoPad);
    ammoPadGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    const triR = L.rBall * 1.18;
    const row1Y = padH + L.rBall - 0.006 * S;
    for (let b = 0; b < 3; b++) {
      const a = (b * Math.PI * 2) / 3 + Math.PI / 6;
      const ball = makeMesh(`cannon_ball_${b + 1}`, ballGeo, matBarrel);
      ball.position.set(padX + Math.cos(a) * triR, row1Y, padZ + Math.sin(a) * triR);
      animGroup.add(ball);
    }
    const topBall = makeMesh('cannon_ball_4', ballGeo, matBarrel);
    topBall.position.set(padX, row1Y + L.rBall * 1.62, padZ);
    animGroup.add(topBall);
    ballGeo.dispose();
  }

  // 2. Turret Yaw Pivot & Stepped Naval Oak Carriage
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const deckGeo = makeLatheProfile([
    [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72],
    [L.rDeck * 0.96, L.deckH], [0, L.deckH]
  ], 24);
  const deckMesh = markNamedPart(makeMesh('cannon_turntable_deck', deckGeo, matBarrel));
  turretYawPivot.add(deckMesh);
  deckGeo.dispose();

  const cheekProfile = [
    [-0.46 * S, 0.0],
    [0.42 * S, 0.0],
    [0.40 * S, 0.42 * S],
    [0.14 * S, 0.44 * S],
    [0.10 * S, 0.34 * S],
    [-0.14 * S, 0.34 * S],
    [-0.18 * S, 0.24 * S],
    [-0.36 * S, 0.24 * S],
    [-0.44 * S, 0.14 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekThick, 0.014 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick * 1.12, 0.055 * S, 0.16 * S, 0.014 * S, 1, 2.5));
  const truckWheelGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rWheel, -0.036 * S], [L.rWheel, 0.036 * S], [0, 0.036 * S]
  ], 14);
  truckWheelGeo.rotateZ(-Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cannon_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sgn * L.cheekOffsetX, L.deckH - 0.012 * S, 0);
    turretYawPivot.add(cheek);

    const cap = makeMesh(`cannon_trunnion_cap_${tag}`, capGeo, matBrass);
    cap.position.set(sgn * L.cheekOffsetX, L.trunnionLocalY + 0.055 * S, L.trunnionLocalZ);
    turretYawPivot.add(cap);

    for (const [zTag, wz] of [['f', 0.27 * S], ['r', -0.27 * S]]) {
      const tw = makeMesh(`cannon_truck_wheel_${zTag}${tag}`, truckWheelGeo, matWheel);
      tw.position.set(sgn * (L.cheekOffsetX + L.cheekThick * 0.5 + 0.026 * S), L.deckH + L.rWheel * 0.72, wz);
      turretYawPivot.add(tw);
    }
  }
  cheekGeo.dispose();
  capGeo.dispose();
  truckWheelGeo.dispose();

  const transomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekOffsetX * 2.0, 0.10 * S, 0.12 * S, 0.016 * S, 1, 2.5));
  const transomF = makeMesh('cannon_transom_front', transomGeo, matWood);
  transomF.position.set(0, L.deckH + 0.09 * S, 0.28 * S);
  const transomR = makeMesh('cannon_transom_rear', transomGeo, matWood);
  transomR.position.set(0, L.deckH + 0.09 * S, -0.30 * S);
  turretYawPivot.add(transomF, transomR);
  transomGeo.dispose();

  const elevScrewGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.04 * S], [0.032 * S, 0.045 * S],
    [0.032 * S, 0.18 * S], [0.058 * S, 0.19 * S], [0, 0.19 * S]
  ], 12);
  const elevScrew = makeMesh('cannon_elev_screw', elevScrewGeo, matBrass);
  elevScrew.position.set(0, L.deckH + 0.12 * S, -0.30 * S);
  turretYawPivot.add(elevScrew);
  elevScrewGeo.dispose();

  const elevWheelGeo = new THREE.TorusGeometry(0.085 * S, 0.014 * S, 8, 16);
  elevWheelGeo.rotateX(Math.PI * 0.5);
  const elevWheel = makeMesh('cannon_elev_wheel', elevWheelGeo, matBrass);
  elevWheel.position.set(0, L.deckH + 0.17 * S, -0.30 * S);
  turretYawPivot.add(elevWheel);
  elevWheelGeo.dispose();

  // 3. Barrel Pitch Pivot & Recoil Cradle
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 10] }
  }));
  const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

  const trunnionSpan = L.cheekOffsetX + L.cheekThick * 0.58;
  const trunnionAxleGeo = makeLatheProfile([
    [0, -trunnionSpan], [0.056 * S, -trunnionSpan], [0.056 * S, trunnionSpan], [0, trunnionSpan]
  ], 14);
  trunnionAxleGeo.rotateZ(-Math.PI * 0.5);
  const trunnionAxle = markNamedPart(makeMesh('cannon_trunnion_axle', trunnionAxleGeo, matBarrel));
  barrelPitchOffset.add(trunnionAxle);
  trunnionAxleGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBreech * 2.18, 0.14 * S, 0.24 * S, 0.022 * S, 1, 2.5));
  const yoke = makeMesh('cannon_cradle_yoke', yokeGeo, matBarrel);
  yoke.position.set(0, -L.rMid * 0.65, 0);
  barrelPitchOffset.add(yoke);
  yokeGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, L.barrelL * 0.42, 0.008 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`cannon_slide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matBrass);
    rail.position.set(sgn * (L.rMid * 0.92), -L.rMid * 0.68, 0.02 * S);
    barrelPitchOffset.add(rail);
  }
  railGeo.dispose();

  // 4. Recoil Prismatic Slide Pivot & Hero Cannon Tube
  const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
    role: 'barrel_recoil',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [-L.recoilStroke, 0] }
  }));

  const z0 = L.breechZ;
  const z1 = L.muzzleZ;
  const zLen = z1 - z0;
  const boreFloorZ = z1 - zLen * 0.42;
  const tubeProfile = [
    [0, z0 - 0.135 * S],
    [0.052 * S, z0 - 0.128 * S],
    [0.078 * S, z0 - 0.095 * S],
    [0.068 * S, z0 - 0.055 * S],
    [0.044 * S, z0 - 0.038 * S],
    [0.145 * S, z0 - 0.018 * S],
    [L.rBreech * 0.96, z0],
    [L.rBreech * 1.08, z0 + 0.022 * S],
    [L.rBreech * 1.08, z0 + 0.062 * S],
    [L.rBreech, z0 + 0.082 * S],
    [L.rMid * 1.02, z0 + zLen * 0.36],
    [L.rMid * 1.08, z0 + zLen * 0.38],
    [L.rMid * 1.08, z0 + zLen * 0.42],
    [L.rMid * 0.95, z0 + zLen * 0.44],
    [L.rMuzzle * 0.74, z1 - 0.19 * S],
    [L.rMuzzle * 0.84, z1 - 0.165 * S],
    [L.rMuzzle * 0.84, z1 - 0.135 * S],
    [L.rMuzzle * 0.77, z1 - 0.115 * S],
    [L.rMuzzle * 0.98, z1 - 0.065 * S],
    [L.rMuzzle, z1 - 0.032 * S],
    [L.rMuzzle * 0.92, z1],
    [L.rBore * 1.08, z1],
    [L.rBore, z1 - 0.016 * S],
    [L.rBore * 0.96, boreFloorZ],
    [0, boreFloorZ]
  ];
  const tubeGeo = makeLatheProfile(tubeProfile, 28);
  tubeGeo.rotateX(Math.PI * 0.5);
  const tubeMesh = markNamedPart(makeMesh('cannon_tube_body', tubeGeo, matBarrel));
  recoilPivot.add(tubeMesh);
  tubeGeo.dispose();

  // Dark inner bore liner disk at bore floor + subtle night heat ring
  const boreCapGeo = makeLatheProfile([
    [0, boreFloorZ + 0.008 * S], [L.rBore * 0.95, boreFloorZ + 0.008 * S],
    [L.rBore * 0.95, boreFloorZ + 0.028 * S], [0, boreFloorZ + 0.028 * S]
  ], 18);
  boreCapGeo.rotateX(Math.PI * 0.5);
  recoilPivot.add(makeMesh('cannon_bore_liner', boreCapGeo, matBore, false));
  boreCapGeo.dispose();

  const boreGlowRing = makeMesh('cannon_bore_glow', new THREE.TorusGeometry(L.rBore * 0.86, 0.012 * S, 8, 20), matEmber, false);
  boreGlowRing.position.set(0, 0, boreFloorZ + 0.055 * S);
  recoilPivot.add(boreGlowRing);

  // 3 Sculpted Brass Reinforcing Barrel Hoops (stepped proud >= 0.008*S)
  const hoopSpecs = [
    { name: 'cannon_hoop_breech', z: z0 + 0.042 * S, r: L.rBreech * 1.12, w: 0.052 * S },
    { name: 'cannon_hoop_mid', z: z0 + zLen * 0.40, r: L.rMid * 1.12, w: 0.054 * S },
    { name: 'cannon_hoop_muzzle', z: z1 - 0.150 * S, r: L.rMuzzle * 0.88, w: 0.042 * S }
  ];
  for (const h of hoopSpecs) {
    const hGeo = makeLatheProfile([
      [h.r - 0.025 * S, -h.w * 0.5], [h.r, -h.w * 0.44],
      [h.r, h.w * 0.44], [h.r - 0.025 * S, h.w * 0.5],
      [h.r - 0.025 * S, -h.w * 0.5]
    ], 24);
    hGeo.rotateX(Math.PI * 0.5);
    const hoop = markNamedPart(makeMesh(h.name, hGeo, matBrass));
    hoop.position.set(0, 0, h.z);
    recoilPivot.add(hoop);
    hGeo.dispose();
  }

  // Twin Sculpted Dolphin Lifting Handles on Upper Chase
  for (const sgn of [-1, 1]) {
    const dX = sgn * 0.088 * S;
    const dPts = [
      [dX, L.rMid * 0.82, 0.01 * S],
      [dX * 1.08, L.rMid * 1.38, 0.05 * S],
      [dX * 1.08, L.rMid * 1.44, 0.14 * S],
      [dX, L.rMid * 0.78, 0.19 * S]
    ];
    const dGeo = makeTaperedTube(dPts, [0.022 * S, 0.026 * S, 0.024 * S, 0.020 * S], 14, 10, { profile: 'round' });
    recoilPivot.add(makeMesh(`cannon_dolphin_${sgn > 0 ? 'l' : 'r'}`, dGeo, matBrass));
    dGeo.dispose();
  }

  // Rear Cascabel Breeching Ring (Back-3/4 Polish)
  const cascabelRing = makeMesh('cannon_cascabel_ring', new THREE.TorusGeometry(0.058 * S, 0.014 * S, 8, 16), matBrass);
  cascabelRing.rotation.y = Math.PI * 0.5;
  cascabelRing.position.set(0, -0.022 * S, z0 - 0.155 * S);
  recoilPivot.add(cascabelRing);

  // Front & Rear Brass Sights
  const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0], [0.016 * S, 0], [0.008 * S, 0.052 * S], [-0.008 * S, 0.052 * S]],
    0.036 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const frontSight = makeMesh('cannon_sight_front', frontSightGeo, matBrass);
  frontSight.position.set(0, L.rMuzzle * 0.96, z1 - 0.048 * S);
  recoilPivot.add(frontSight);
  frontSightGeo.dispose();

  const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const rearSight = makeMesh('cannon_sight_rear', rearSightGeo, matBrass);
  rearSight.position.set(0, L.rBreech * 1.06, z0 + 0.042 * S);
  recoilPivot.add(rearSight);
  rearSightGeo.dispose();

  // Royal Artillery Crest Decal on Upper Chase
  const matCrestDecal = makeCanvasDecal('mat_cannon_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B313C', primaryColor: '#D4A24C', accentColor: '#F5E6B8', transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45, clipCircle: true });
  mountSurfaceDecal('cannon_tube_crest', tubeMesh, matCrestDecal, [0.16 * S, 0.16 * S], {
    face: '+y', shape: 'circle', offsetUV: [0, -0.22 * S], surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto', parent: recoilPivot
  });

  // 5. Breech Ignition Touch-Hole Vent & Standard Energy Core Pivot (Glowing Fuse Ember)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilPivot, [0, L.rBreech * 0.98, z0 + 0.145 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const ventGeo = makeLatheProfile([
    [0, -0.02 * S], [0.048 * S, -0.02 * S], [0.044 * S, 0.025 * S],
    [0.032 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  corePivot.add(makeMesh('cannon_vent_collar', ventGeo, matBrass));
  ventGeo.dispose();

  const fusePts = [
    [0, 0.015 * S, 0],
    [0.018 * S, 0.075 * S, -0.022 * S],
    [0.055 * S, 0.105 * S, -0.055 * S],
    [0.088 * S, 0.082 * S, -0.095 * S]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.015 * S, 0.013 * S, 0.012 * S, 0.010 * S], 14, 8, { profile: 'round' });
  corePivot.add(makeMesh('cannon_fuse_cord', fuseGeo, matFuse));
  fuseGeo.dispose();

  const emberMesh = markNamedPart(makeMesh(
    'cannon_fuse_ember',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))),
    matEmber,
    false
  ));
  emberMesh.position.set(0.088 * S, 0.082 * S, -0.095 * S);
  corePivot.add(emberMesh);

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('slot_1', animGroup, [-0.66 * S, L.plinthH, 0.42 * S], [0, 0, 0], {
    accepts: ['projectile', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_cannon_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(tubeMesh, {
    name: 'col_cannon_tube',
    type: 'capsule',
    axis: 'z',
    parentNode: recoilPivot,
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