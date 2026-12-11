// Asset: ancient_keyhole_plinth | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ancient_keyhole_plinth',
  name: 'Ancient Keyhole Plinth',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'puzzle_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'temple', 'plinth', 'keyhole', 'puzzle', 'trigger', 'arcane', 'ruins'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed upper altar well for relic pickups or arcane cores',
    top_stack: 'Top center of hinged plinth cover for stacking idols, candles, or small props',
    slot_1: 'Front sculpted keyhole escutcheon anchor for inserting relic keys or lock VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'temple_sandstone',
      options: ['temple_sandstone', 'obsidian_crypt', 'mossy_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasSideBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Temple Sandstone Plinth',
      values: { colorway: 'temple_sandstone', accentColor: '', plinthHeight: 1.05, hasSideBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Pedestal',
      values: { colorway: 'obsidian_crypt', accentColor: '', plinthHeight: 0.85, hasSideBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Mossy Altar Plinth',
      values: { colorway: 'mossy_ruin', accentColor: '', plinthHeight: 1.35, hasSideBraziers: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Obsidian Lock',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', plinthHeight: 1.10, hasSideBraziers: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Relic Pillar',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', plinthHeight: 1.25, hasSideBraziers: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ancient_sun_key',
    'stone_pressure_plate',
    'wall_rune_brazier',
    'sealed_vault_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['temple_sandstone', 'obsidian_crypt', 'mossy_ruin'], 'temple_sandstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.85, 1.35, 1.05);
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasSideBraziers, openAmount, nightMode, scale: scaleVal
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
    temple_sandstone: { stone: '#A9957B', trimStone: '#7E6E5A', recess: '#3C352E', brass: '#D4A24C', iron: '#3A414A', velvet: '#7A2835', rune: '#FF9E2C' },
    obsidian_crypt:   { stone: '#4B525E', trimStone: '#323842', recess: '#1E2229', brass: '#B6955A', iron: '#2A3038', velvet: '#2E2A4A', rune: '#00E5FF' },
    mossy_ruin:       { stone: '#7C867A', trimStone: '#596656', recess: '#2D342C', brass: '#C79B4B', iron: '#38403C', velvet: '#2D5A3D', rune: '#4CE07A' }
  };
  const pal = PALETTES[colorway] || PALETTES.temple_sandstone;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = plinthHeight * S;
  const step1H = 0.09 * S;
  const step2H = 0.08 * S;
  const capH = 0.16 * S;
  const lidH = 0.068 * S;
  const lidCapH = 0.042 * S;
  const shaftH = Math.max(0.42 * S, totalH - step1H - step2H - capH - lidH);
  const step1W = 0.68 * S;
  const step1D = 0.66 * S;
  const step2W = 0.56 * S;
  const step2D = 0.54 * S;
  const shaftW = 0.42 * S;
  const shaftD = 0.40 * S;
  const capW = 0.56 * S;
  const capD = 0.54 * S;
  const capBorder = 0.072 * S;
  const capRecessD = capH * 0.72;
  const step2TopY = step1H + step2H;
  const shaftCenterY = step2TopY + shaftH * 0.5;
  const capBotY = step2TopY + shaftH;
  const capCenterY = capBotY + capH * 0.5;
  const lidHingeY = capBotY + capH;
  const lidHingeZ = -capD * 0.5;
  const keyholeY = step2TopY + shaftH * 0.56;
  const frameD = 0.036 * S;
  const escutcheonD = 0.022 * S;
  const coreBaseY = capBotY + capH - capRecessD + 0.018 * S;
  const coreRiseMax = 0.15 * S;
  const rRivet = 0.011 * S;
  const rKeyTop = 0.024 * S;
  const rBrazier = 0.068 * S;

  const L = strictLayout({
    S, totalH, step1H, step2H, capH, lidH, lidCapH, shaftH,
    step1W, step1D, step2W, step2D, shaftW, shaftD, capW, capD,
    capBorder, capRecessD, step2TopY, shaftCenterY, capBotY, capCenterY,
    lidHingeY, lidHingeZ, keyholeY, frameD, escutcheonD,
    coreBaseY, coreRiseMax, rRivet, rKeyTop, rBrazier,
    hasSideBraziers
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.84, roleProfile.roughnessLadder.primary),
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_plinth_trim_stone', 'primary_surface', {
    color: pal.trimStone,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matRecess = makeMat('mat_plinth_recess', 'stone_mineral', {
    color: pal.recess,
    roughness: 0.90,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_plinth_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_plinth_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_plinth_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.temple_sandstone;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_trim_stone) matByName.mat_plinth_trim_stone.color.set(p.trimStone);
    if (matByName.mat_plinth_recess) matByName.mat_plinth_recess.color.set(p.recess);
    if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
    if (matByName.mat_plinth_iron) matByName.mat_plinth_iron.color.set(p.iron);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_plinth_core) {
      matByName.mat_plinth_core.color.set(gHex);
      setDayEmissive(matByName.mat_plinth_core, gHex, 0.22);
      setNightEmissive(matByName.mat_plinth_core, gHex, 1.45);
    }
  });

  // Primary stepped stone base & tapered carved shaft
  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.94 }));
  const step1Mesh = markNamedPart(makeMesh('plinth_base_step_1', step1Geo, matTrimStone));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.92 }));
  const step2Mesh = markNamedPart(makeMesh('plinth_base_step_2', step2Geo, matStone));
  step2Mesh.position.set(0, L.step1H + L.step2H * 0.5, 0);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.018 * S, { segments: 2, smoothness: 2.30, taper: 0.92 }));
  const shaftMesh = markNamedPart(makeMesh('plinth_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftCenterY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Four corner pilasters, stepped brass collar bands, and domed rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.shaftH - 0.024 * S, 0.064 * S, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.94 }));
  const cornerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.036 * S, 0.082 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.shaftW * 0.5 - 0.016 * S);
      const pz = sz * (L.shaftD * 0.5 - 0.016 * S);

      const pilaster = makeMesh(`plinth_pilaster_${tag}`, pilasterGeo, matTrimStone);
      pilaster.position.set(px, L.shaftCenterY, pz);
      animGroup.add(pilaster);

      const cornerFoot = makeMesh(`plinth_corner_shoe_${tag}`, cornerFootGeo, matIron);
      cornerFoot.position.set(sx * (L.step1W * 0.5 - 0.045 * S), L.step1H + 0.012 * S, sz * (L.step1D * 0.5 - 0.045 * S));
      cornerFoot.rotation.y = (rand() - 0.5) * 0.06;
      animGroup.add(cornerFoot);

      const rivetTop = makeMesh(`plinth_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.capW * 0.5 - 0.026 * S), L.capCenterY + 0.028 * S, sz * (L.capD * 0.5 + 0.004 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`plinth_rivet_bot_${tag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * (L.shaftW * 0.5 - 0.006 * S), L.step2TopY + 0.048 * S, sz * (L.shaftD * 0.5 + 0.014 * S));
      animGroup.add(rivetBot);
    }
  }
  pilasterGeo.dispose();
  cornerFootGeo.dispose();

  const lowerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.048 * S, 0.034 * S, L.shaftD + 0.048 * S, 0.009 * S, { segments: 2, smoothness: 2.5 }));
  const lowerBand = makeMesh('plinth_collar_lower', lowerBandGeo, matBrass);
  lowerBand.position.set(0, L.step2TopY + 0.042 * S, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const upperBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.036 * S, 0.032 * S, L.shaftD + 0.036 * S, 0.009 * S, { segments: 2, smoothness: 2.5 }));
  const upperBand = makeMesh('plinth_collar_upper', upperBandGeo, matBrass);
  upperBand.position.set(0, L.capBotY - 0.026 * S, 0);
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  // Hollow upper altar capital (true upward-opening recessed well)
  const capGeo = makeRecessedPanel(L.capW, L.capH, L.capD, L.capBorder, L.capRecessD, 0.016 * S, { upAxis: '+y' });
  const capMesh = markNamedPart(makeMesh('plinth_capital', capGeo, matStone));
  capMesh.position.set(0, L.capCenterY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const wellFloorGeo = makeRoundedBox(L.capW - L.capBorder * 2.15, 0.018 * S, L.capD - L.capBorder * 2.15, 0.006 * S, { segments: 1, smoothness: 2.4 });
  const wellFloor = makeMesh('plinth_well_lining', wellFloorGeo, matVelvet);
  wellFloor.position.set(0, L.coreBaseY - 0.008 * S, 0);
  animGroup.add(wellFloor);
  wellFloorGeo.dispose();

  // Front sculpted keyhole alcove, beveled escutcheon with true keyhole bore, and glowing tumbler
  const nicheW = 0.24 * S;
  const nicheH = 0.30 * S;
  const nicheGeo = makeRecessedPanel(nicheW, nicheH, L.frameD, 0.028 * S, L.frameD * 0.56, 0.008 * S, { upAxis: '+z' });
  const nicheMesh = markNamedPart(makeMesh('keyhole_niche_frame', nicheGeo, matTrimStone));
  nicheMesh.position.set(0, L.keyholeY, L.shaftD * 0.5 + L.frameD * 0.5 - 0.004 * S);
  animGroup.add(nicheMesh);
  nicheGeo.dispose();

  const escutcheonOuter = [
    [-0.076 * S, 0.105 * S],
    [0.0, 0.122 * S],
    [0.076 * S, 0.105 * S],
    [0.088 * S, 0.022 * S],
    [0.068 * S, -0.095 * S],
    [0.0, -0.120 * S],
    [-0.068 * S, -0.095 * S],
    [-0.088 * S, 0.022 * S]
  ];
  const keyholeHole = [
    [0.0, 0.026 * S + L.rKeyTop],
    [-L.rKeyTop * 0.78, 0.026 * S + L.rKeyTop * 0.62],
    [-L.rKeyTop, 0.026 * S],
    [-L.rKeyTop * 0.58, 0.026 * S - L.rKeyTop * 0.78],
    [-0.011 * S, 0.002 * S],
    [-0.020 * S, -0.068 * S],
    [0.020 * S, -0.068 * S],
    [0.011 * S, 0.002 * S],
    [L.rKeyTop * 0.58, 0.026 * S - L.rKeyTop * 0.78],
    [L.rKeyTop, 0.026 * S],
    [L.rKeyTop * 0.78, 0.026 * S + L.rKeyTop * 0.62]
  ];
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escutcheonOuter, L.escutcheonD, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2,
    holes: [keyholeHole]
  }));
  const escutcheonMesh = markNamedPart(makeMesh('keyhole_escutcheon', escutcheonGeo, matBrass));
  escutcheonMesh.position.set(0, L.keyholeY, L.shaftD * 0.5 + L.frameD * 0.52 + L.escutcheonD * 0.5);
  animGroup.add(escutcheonMesh);
  escutcheonGeo.dispose();

  const keyholeBackGeo = makeRoundedBox(0.082 * S, 0.132 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const keyholeBack = makeMesh('keyhole_cavity_back', keyholeBackGeo, matRecess);
  keyholeBack.position.set(0, L.keyholeY - 0.008 * S, L.shaftD * 0.5 + L.frameD * 0.44);
  animGroup.add(keyholeBack);
  keyholeBackGeo.dispose();

  const keyholeGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const keyholeGlow = markNamedPart(makeMesh('keyhole_rune_tumbler', keyholeGlowGeo, matCore, false));
  keyholeGlow.position.set(0, L.keyholeY + 0.024 * S, L.shaftD * 0.5 + L.frameD * 0.56);
  animGroup.add(keyholeGlow);
  keyholeGlowGeo.dispose();

  for (const [rx, ry] of [[-0.056, 0.082], [0.056, 0.082], [-0.048, -0.078], [0.048, -0.078]]) {
    const kRivet = makeMesh(`keyhole_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
    kRivet.position.set(rx * S, L.keyholeY + ry * S, L.shaftD * 0.5 + L.frameD * 0.52 + L.escutcheonD + 0.004 * S);
    animGroup.add(kRivet);
  }
  rivetGeo.dispose();

  // Rear carved relief plate, iron pull-ring, and twin barrel hinge knuckles (back-3/4 polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.026 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
  const rearPlate = markNamedPart(makeMesh('plinth_rear_relief', rearPlateGeo, matTrimStone));
  rearPlate.position.set(0, L.keyholeY, -(L.shaftD * 0.5 + 0.008 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearRingMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const rearRingMount = makeMesh('plinth_rear_ring_boss', rearRingMountGeo, matBrass);
  rearRingMount.position.set(0, L.step2TopY + L.shaftH * 0.24, -(L.shaftD * 0.5 + 0.012 * S));
  animGroup.add(rearRingMount);
  rearRingMountGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16);
  const rearRing = makeMesh('plinth_rear_ring', rearRingGeo, matIron);
  rearRing.position.set(0, L.step2TopY + L.shaftH * 0.24 - 0.032 * S, -(L.shaftD * 0.5 + 0.028 * S));
  rearRing.rotation.x = 0.22;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.042 * S],
    [0.018 * S, -0.042 * S],
    [0.022 * S, -0.022 * S],
    [0.022 * S, 0.022 * S],
    [0.018 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12);
  for (const [hTag, hx] of [['l', L.capW * 0.26], ['r', -L.capW * 0.26]]) {
    const knuckle = makeMesh(`plinth_hinge_knuckle_${hTag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Rear rune decal
  const matRearRuneDecal = makeCanvasDecal('mat_plinth_rear_rune', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, w * 0.14, 0, Math.PI * 2);
    ctx2d.moveTo(w * 0.5, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.moveTo(w * 0.38, h * 0.66);
    ctx2d.lineTo(w * 0.62, h * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEAL IV', w * 0.5, h * 0.90, w - 40);
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('plinth_rear_rune_decal', rearPlate, matRearRuneDecal, [0.16 * S, 0.18 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional twin forged-iron side rune braziers (structure knob)
  if (L.hasSideBraziers) {
    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.044 * S, 0.022 * S],
      [L.rBrazier, 0.068 * S],
      [L.rBrazier * 1.06, 0.088 * S],
      [L.rBrazier * 0.84, 0.088 * S],
      [L.rBrazier * 0.72, 0.044 * S],
      [0, 0.036 * S]
    ], 14);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const collarGeo = new THREE.TorusGeometry(L.rBrazier * 0.96, 0.008 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const brazierX = sx * (L.capW * 0.5 + L.rBrazier + 0.036 * S);
      const brazierY = L.capBotY - 0.12 * S;
      const shaftWallX = sx * (L.shaftW * 0.5 - 0.005 * S);

      makeStrutBetween(
        `brazier_upper_arm_${side}`,
        [shaftWallX, brazierY + 0.032 * S, 0],
        [brazierX - sx * 0.016 * S, brazierY + 0.024 * S, 0],
        [0.015 * S, 0.012 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `brazier_lower_brace_${side}`,
        [shaftWallX, brazierY - 0.095 * S, 0],
        [brazierX - sx * 0.012 * S, brazierY + 0.008 * S, 0],
        [0.013 * S, 0.011 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const cup = markNamedPart(makeMesh(`plinth_brazier_${side}`, cupGeo, matIron));
      cup.position.set(brazierX, brazierY, 0);
      animGroup.add(cup);

      const collar = makeMesh(`plinth_brazier_ring_${side}`, collarGeo, matBrass);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(brazierX, brazierY + 0.072 * S, 0);
      animGroup.add(collar);

      const ember = makeMesh(`plinth_brazier_ember_${side}`, emberGeo, matCore, false);
      ember.position.set(brazierX, brazierY + 0.088 * S, 0);
      ember.rotation.set(0.25 * sx, 0.6, 0.18);
      animGroup.add(ember);
    }
    cupGeo.dispose();
    emberGeo.dispose();
    collarGeo.dispose();
  }

  // Prismatic rising arcane lock core inside the hollow capital well (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreBaseY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.coreRiseMax] },
    defaultOpenRatio: openAmount
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_rise_offset', { pos: [0, openAmount * L.coreRiseMax, 0] });

  const corePedestalGeo = makeLatheProfile([
    [0, 0],
    [0.082 * S, 0],
    [0.074 * S, 0.024 * S],
    [0.052 * S, 0.044 * S],
    [0.046 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 12);
  const corePedestal = makeMesh('core_brass_cradle', corePedestalGeo, matBrass);
  coreOffset.add(corePedestal);
  corePedestalGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  crystalGeo.scale(0.86, 1.48, 0.86);
  const crystalMesh = markNamedPart(makeMesh('core_arcane_crystal', crystalGeo, matCore, false));
  crystalMesh.position.set(0, 0.118 * S, 0);
  coreOffset.add(crystalMesh);
  crystalGeo.dispose();

  const coreHaloGeo = new THREE.TorusGeometry(0.068 * S, 0.008 * S, 8, 18);
  const coreHalo = makeMesh('core_gimbal_ring', coreHaloGeo, matBrass);
  coreHalo.position.set(0, 0.112 * S, 0);
  coreHalo.rotation.set(0.45, 0.35, 0.25);
  coreOffset.add(coreHalo);
  coreHaloGeo.dispose();

  // Hinged protective altar lid (Zeroed Rest Pose on lid_pivot, preview openAmount sunk into lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW + 0.016 * S, L.lidH, L.capD + 0.016 * S, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.94 }));
  const lidSlab = markNamedPart(makeMesh('plinth_lid_slab', lidSlabGeo, matStone));
  lidSlab.position.set(0, L.lidH * 0.5, L.capD * 0.5);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  const lidCrownW = L.capW * 0.72;
  const lidCrownD = L.capD * 0.72;
  const lidCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidCrownW, L.lidCapH, lidCrownD, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.90 }));
  const lidCrown = markNamedPart(makeMesh('plinth_lid_crown', lidCrownGeo, matTrimStone));
  lidCrown.position.set(0, L.lidH + L.lidCapH * 0.5 - 0.004 * S, L.capD * 0.5);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const lidBezelGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.014 * S],
    [0.128 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 20);
  const lidBezel = markNamedPart(makeMesh('plinth_lid_medallion_bezel', lidBezelGeo, matBrass));
  lidBezel.position.set(0, L.lidH + L.lidCapH - 0.006 * S, L.capD * 0.5);
  lidOffset.add(lidBezel);
  lidBezelGeo.dispose();

  const matTopMedallion = makeCanvasDecal('mat_plinth_top_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - w * 0.08, w * 0.11, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - w * 0.05, cy + w * 0.02);
    ctx2d.lineTo(cx + w * 0.05, cy + w * 0.02);
    ctx2d.lineTo(cx + w * 0.09, cy + w * 0.25);
    ctx2d.lineTo(cx - w * 0.09, cy + w * 0.25);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('plinth_top_medallion_decal', lidBezel, matTopMedallion, [0.22 * S, 0.22 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Four corner brass finials on lid & front locking hasp
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.014 * S, 0.036 * S],
    [0, 0.044 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const finial = makeMesh(`plinth_lid_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
      finial.position.set(sx * (L.capW * 0.5 - 0.048 * S), L.lidH - 0.004 * S, L.capD * 0.5 + sz * (L.capD * 0.5 - 0.048 * S));
      lidOffset.add(finial);
    }
  }
  finialGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.096 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const haspMesh = makeMesh('plinth_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, -0.010 * S, L.capD + 0.016 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.capCenterY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidCapH + 0.018 * S, L.capD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.keyholeY, L.shaftD * 0.5 + L.frameD * 0.52 + L.escutcheonD + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_plinth_body',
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