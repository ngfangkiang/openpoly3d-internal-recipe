// Asset: dungeon_wall_switch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted forged dungeon lever switch with recessed ratchet housing, zeroed lever_pivot, core_pivot rune indicator, and 3 structural mount styles.

export const meta = {
  id: 'dungeon_wall_switch',
  name: 'Dungeon Wall Switch',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_lever', 'trap_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'switch', 'lever', 'wall', 'trigger', 'trap', 'mechanism', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Lever grip tip anchor for arcane trigger sparks or status VFX',
    top_stack: 'Top crown of stone wall plinth for small indicator props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'gilded_sanctum', 'obsidian_rune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    mountStyle: {
      type: 'select',
      group: 'structure',
      default: 'rune_arch',
      options: ['rune_arch', 'iron_minimal', 'chain_rig']
    },
    triggered: {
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
      label: 'Crypt Rune Switch',
      values: { colorway: 'crypt_iron', accentColor: '', leverLength: 0.34, mountStyle: 'rune_arch', triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Iron Lever',
      values: { colorway: 'crypt_iron', accentColor: '', leverLength: 0.26, mountStyle: 'iron_minimal', triggered: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Chain Counterweight',
      values: { colorway: 'gilded_sanctum', accentColor: '', leverLength: 0.44, mountStyle: 'chain_rig', triggered: 1.0, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Triggered Arcane Switch',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', leverLength: 0.36, mountStyle: 'rune_arch', triggered: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Gilded Counterweight Rig',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', leverLength: 0.38, mountStyle: 'chain_rig', triggered: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_portcullis_gate',
    'wall_mounted_torch',
    'stone_pressure_plate',
    'dungeon_iron_chain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'gilded_sanctum', 'obsidian_rune'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverLength = clamp(options.leverLength, 0.26, 0.44, 0.34);
  const mountStyle = pick(options.mountStyle, ['rune_arch', 'iron_minimal', 'chain_rig'], 'rune_arch');
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, leverLength, mountStyle, triggered, nightMode, scale: scaleVal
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
    crypt_iron:     { stone: '#6E7580', iron: '#3A414A', brass: '#C99742', wood: '#7E5230', rune: '#FF9E2C' },
    gilded_sanctum: { stone: '#8B877E', iron: '#434852', brass: '#E0B24C', wood: '#6B3D22', rune: '#3FB950' },
    obsidian_rune:  { stone: '#424752', iron: '#2A2F38', brass: '#8D98A8', wood: '#5A3A28', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthW = 0.42 * S;
  const plinthH = 0.64 * S;
  const plinthD = 0.068 * S;
  const houseW = 0.22 * S;
  const houseH = 0.36 * S;
  const houseD = 0.072 * S;
  const houseY = plinthH * 0.50;
  const houseZ = plinthD + houseD * 0.5 - 0.012 * S;
  const pivotY = houseY;
  const pivotZ = plinthD + houseD + 0.016 * S;
  const armLen = leverLength * S;
  const coreY = plinthH * 0.84;
  const coreZ = plinthD + 0.022 * S;
  const leverAngleRad = (-0.68 + triggered * 1.36);

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    houseW, houseH, houseD, houseY, houseZ,
    pivotY, pivotZ, armLen, coreY, coreZ, leverAngleRad
  });

  const dayGlow = triggered > 0.5 ? 0.55 : 0.16;
  const nightGlow = triggered > 0.5 ? 1.55 : 1.10;

  const matStone = makeMat('mat_switch_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_switch_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_switch_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_switch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matRune = makeMat('mat_switch_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayGlow,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const rCol = rHex(applied.accentColor, p.rune);
    const trig = Number(applied.triggered) > 0.5;
    if (matByName.mat_switch_stone) matByName.mat_switch_stone.color.set(p.stone);
    if (matByName.mat_switch_iron) matByName.mat_switch_iron.color.set(p.iron);
    if (matByName.mat_switch_brass) matByName.mat_switch_brass.color.set(p.brass);
    if (matByName.mat_switch_wood) matByName.mat_switch_wood.color.set(p.wood);
    if (matByName.mat_switch_rune) {
      matByName.mat_switch_rune.color.set(rCol);
      setDayEmissive(matByName.mat_switch_rune, rCol, trig ? 0.55 : 0.16);
      setNightEmissive(matByName.mat_switch_rune, rCol, trig ? 1.55 : 1.10);
    }
  });

  // 1. Primary Chiseled Stone Wall Plinth & Rear Mounting Hardware
  const pw = L.plinthW * 0.5;
  const ph = L.plinthH * 0.5;
  const chamfer = 0.055 * S;
  const plinthPts = [
    [-pw + chamfer, ph],
    [pw - chamfer, ph],
    [pw, ph - chamfer],
    [pw, -ph + chamfer],
    [pw - chamfer, -ph],
    [-pw + chamfer, -ph],
    [-pw, -ph + chamfer],
    [-pw, ph - chamfer]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthD, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('switch_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const backPlateGeo = makeRoundedBox(L.plinthW * 0.72, L.plinthH * 0.76, 0.014 * S, 0.006 * S, 1, 2.5);
  const backPlate = makeMesh('switch_back_plate', backPlateGeo, matIron);
  backPlate.position.set(0, L.plinthH * 0.5, 0.007 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const backBoltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 8);
  for (const [bi, by] of [[1, L.plinthH * 0.24], [2, L.plinthH * 0.76]]) {
    const bolt = makeMesh(`switch_back_bolt_${bi}`, backBoltGeo, matBrass);
    bolt.rotation.x = -Math.PI * 0.5;
    bolt.position.set(0, by, 0.012 * S);
    animGroup.add(bolt);
  }
  backBoltGeo.dispose();

  // 2. Corner Brackets & Oversized Domed Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  let cornerIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.plinthW * 0.5 - 0.048 * S);
      const by = L.plinthH * 0.5 + sy * (L.plinthH * 0.5 - 0.056 * S);
      const bracket = makeMesh(`switch_corner_bracket_${cornerIdx}`, bracketGeo, matIron);
      bracket.position.set(bx, by, L.plinthD + 0.004 * S);
      bracket.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(bracket);

      const rivet = makeMesh(`switch_plinth_rivet_${cornerIdx}`, rivetGeo, matBrass);
      rivet.position.set(bx, by, L.plinthD + 0.018 * S);
      animGroup.add(rivet);
      cornerIdx += 1;
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Recessed Forged Iron Mechanism Housing, Guide Rails & Ratchet Drum
  const houseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.houseW, L.houseH, L.houseD,
    0.030 * S, L.houseD * 0.52, 0.009 * S,
    { upAxis: '+z' }
  ));
  const houseMesh = markNamedPart(makeMesh('switch_housing', houseGeo, matIron));
  houseMesh.position.set(0, L.houseY, L.houseZ);
  animGroup.add(houseMesh);
  houseGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.houseH * 0.76, 0.026 * S, 0.005 * S, 1, 2.5));
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, -0.042 * S], [0.036 * S, -0.042 * S], [0.026 * S, 0.042 * S], [-0.026 * S, 0.042 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`switch_slot_rail_${tag}`, railGeo, matBrass);
    rail.position.set(sx * 0.042 * S, L.houseY, L.plinthD + L.houseD * 0.62);
    animGroup.add(rail);

    const trunnion = makeMesh(`switch_trunnion_${tag}`, trunnionGeo, matIron);
    trunnion.position.set(sx * 0.056 * S, L.pivotY, L.pivotZ - 0.012 * S);
    animGroup.add(trunnion);
  }
  railGeo.dispose();
  trunnionGeo.dispose();

  const rGear = 0.044 * S;
  const cogPts = makeCogPoints(10, rGear, rGear * 0.76, 0.45);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.026 * S, 0.004 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const gearMesh = markNamedPart(makeMesh('switch_ratchet_gear', gearGeo, matBrass));
  gearMesh.position.set(0, L.pivotY, L.pivotZ - 0.006 * S);
  animGroup.add(gearMesh);
  gearGeo.dispose();

  const rPin = 0.016 * S;
  const pinGeo = makeLatheProfile([
    [0, -0.082 * S], [rPin, -0.082 * S], [rPin, 0.082 * S], [0, 0.082 * S]
  ], 10);
  const pinMesh = makeMesh('switch_axle_pin', pinGeo, matBrass);
  pinMesh.rotation.z = -Math.PI * 0.5;
  pinMesh.position.set(0, L.pivotY, L.pivotZ);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // 4. Lower Engraved Brass Indicator Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_switch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    for (const [rx, ry] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE LOCK', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28, transparent: false });
  mountSurfaceDecal('switch_plaque_decal', plinthMesh, matPlaqueDecal, [0.22 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.215 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Core Energy Indicator Pivot (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.046 * S], [0.038 * S, 0], [0, -0.046 * S], [-0.038 * S, 0]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const bezelMesh = makeMesh('switch_core_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.coreY, L.plinthD + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const coreGem = markNamedPart(makeMesh('switch_core_gem', coreGemGeo, matRune, false));
  coreGem.scale.set(0.85, 1.18, 0.72);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 6. Articulated Zeroed Lever Pivot & Handle Sub-Assembly
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [L.leverAngleRad, 0, 0] });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.4));
  const yokeMesh = markNamedPart(makeMesh('lever_yoke_hub', yokeGeo, matIron));
  yokeMesh.position.set(0, 0, 0.012 * S);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  const armShaftGeo = makeTaperedTube(
    [[0, 0, 0.015 * S], [0, 0, L.armLen * 0.52], [0, 0, L.armLen]],
    [0.020 * S, 0.016 * S, 0.018 * S],
    10, 10,
    { profile: 'rect', squareness: 0.72, capEnds: true }
  );
  const armShaft = markNamedPart(makeMesh('lever_arm_shaft', armShaftGeo, matIron));
  leverOffset.add(armShaft);
  armShaftGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.018 * S], [0.025 * S, -0.018 * S], [0.029 * S, 0], [0.025 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const midCollar = makeMesh('lever_mid_collar', collarGeo, matBrass);
  midCollar.rotation.x = Math.PI * 0.5;
  midCollar.position.set(0, 0, L.armLen * 0.48);
  leverOffset.add(midCollar);
  collarGeo.dispose();

  const handleHalfW = 0.095 * S;
  const rHandle = 0.026 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleHalfW],
    [rHandle * 0.78, -handleHalfW],
    [rHandle, -handleHalfW * 0.65],
    [rHandle * 1.12, 0],
    [rHandle, handleHalfW * 0.65],
    [rHandle * 0.78, handleHalfW],
    [0, handleHalfW]
  ], 14);
  const handleMesh = markNamedPart(makeMesh('lever_grip_handle', handleGeo, matWood));
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(0, 0, L.armLen);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [rHandle * 0.92, 0], [rHandle * 0.96, 0.014 * S], [rHandle * 0.55, 0.026 * S], [0, 0.028 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lever_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (handleHalfW - 0.004 * S), 0, L.armLen);
    leverOffset.add(cap);
  }
  capGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const pommelGem = makeMesh('lever_pommel_gem', pommelGemGeo, matRune, false);
  pommelGem.position.set(0, 0, L.armLen + rHandle * 0.92);
  leverOffset.add(pommelGem);
  pommelGemGeo.dispose();

  // 7. Structure Knob Variants (mountStyle: 'rune_arch' | 'iron_minimal' | 'chain_rig')
  if (mountStyle === 'rune_arch') {
    const archGeo = makeTaperedTube(
      [
        [-0.14 * S, L.plinthH * 0.76, L.plinthD + 0.006 * S],
        [-0.10 * S, L.plinthH * 0.94, L.plinthD + 0.010 * S],
        [0, L.plinthH * 1.01, L.plinthD + 0.012 * S],
        [0.10 * S, L.plinthH * 0.94, L.plinthD + 0.010 * S],
        [0.14 * S, L.plinthH * 0.76, L.plinthD + 0.006 * S]
      ],
      [0.016 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.016 * S],
      14, 8, { profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true }
    );
    const archMesh = markNamedPart(makeMesh('switch_rune_arch', archGeo, matBrass));
    animGroup.add(archMesh);
    archGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026 * S, -0.095 * S], [0.026 * S, -0.075 * S], [0.026 * S, 0.075 * S], [-0.026 * S, 0.095 * S]],
      0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const matRuneStrip = makeCanvasDecal('mat_switch_rune_strip', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242932';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = runeHex;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 16);
      ctx2d.lineTo(w * 0.5, h - 16);
      ctx2d.moveTo(w * 0.25, h * 0.32);
      ctx2d.lineTo(w * 0.75, h * 0.50);
      ctx2d.lineTo(w * 0.25, h * 0.68);
      ctx2d.stroke();
    }, {
      width: 64, height: 192, roughness: 0.22, metalness: 0.15, transparent: false,
      emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
      dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
      nightEmissive: runeHex, nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wing = makeMesh(`switch_rune_wing_${tag}`, wingGeo, matIron);
      wing.position.set(sx * (L.plinthW * 0.5 + 0.012 * S), L.houseY, L.plinthD * 0.65);
      animGroup.add(wing);

      mountSurfaceDecal(`switch_rune_decal_${tag}`, wing, matRuneStrip, [0.036 * S, 0.125 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
    wingGeo.dispose();
  } else if (mountStyle === 'chain_rig') {
    const sideX = L.plinthW * 0.5 + 0.052 * S;
    const pulleyY = L.plinthH * 0.78;
    const pulleyZ = L.plinthD * 0.72;

    makeStrutBetween('switch_pulley_arm', [L.plinthW * 0.42, pulleyY, pulleyZ], [sideX, pulleyY, pulleyZ], [0.016 * S, 0.014 * S], matIron, { embed: 0.016 * S, parent: animGroup });

    const rPulley = 0.034 * S;
    const pulleyGeo = makeLatheProfile([
      [0, -0.014 * S], [rPulley, -0.014 * S], [rPulley * 0.80, 0], [rPulley, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const pulleyMesh = markNamedPart(makeMesh('switch_pulley_wheel', pulleyGeo, matBrass));
    pulleyMesh.rotation.x = Math.PI * 0.5;
    pulleyMesh.position.set(sideX, pulleyY, pulleyZ);
    animGroup.add(pulleyMesh);
    pulleyGeo.dispose();

    const rChain = 0.014 * S;
    const linkGeo = new THREE.TorusGeometry(rChain, 0.0045 * S, 6, 12);
    const chainTopY = pulleyY - rPulley * 0.85;
    const chainDrop = 0.048 * S * triggered;
    for (let i = 0; i < 6; i++) {
      const link = makeMesh(`switch_chain_link_${i + 1}`, linkGeo, matIron);
      link.position.set(sideX, chainTopY - i * 0.024 * S - chainDrop, pulleyZ);
      link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    linkGeo.dispose();

    const rWeight = 0.032 * S;
    const weightGeo = makeLatheProfile([
      [0, 0],
      [rWeight * 0.55, 0.006 * S],
      [rWeight, 0.032 * S],
      [rWeight * 0.88, 0.082 * S],
      [rWeight * 0.42, 0.105 * S],
      [0, 0.112 * S]
    ], 12);
    const weightY = chainTopY - 6 * 0.024 * S - chainDrop - 0.098 * S;
    const weightMesh = markNamedPart(makeMesh('switch_counterweight', weightGeo, matIron));
    weightMesh.position.set(sideX, weightY, pulleyZ);
    animGroup.add(weightMesh);
    weightGeo.dispose();

    const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.046 * S, 0.008 * S, 1, 2.5));
    for (const [ci, cy] of [[1, L.plinthH + 0.008 * S], [2, -0.008 * S]]) {
      const conduit = makeMesh(`switch_conduit_collar_${ci}`, conduitGeo, matIron);
      conduit.position.set(0, cy, L.plinthD * 0.52);
      animGroup.add(conduit);
    }
    conduitGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', leverOffset, [0, 0, L.armLen], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_switch_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_switch_lever',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}