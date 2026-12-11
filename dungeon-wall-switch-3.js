// Asset: dungeon_wall_switch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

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
  affordances: ['placeable_wall', 'interactive_lever', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'switch', 'lever', 'trigger', 'wall', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Upper status crystal socket for arcane glow or status VFX',
    top_stack: 'Top stone plinth ledge for small candles or wall-mounted dust VFX',
    grip_point: 'Moving lever handle center for hand IK or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crypt',
      options: ['iron_crypt', 'gilded_sanctum', 'mossy_catacomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasGuardCage: {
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
      label: 'Iron Crypt Lever',
      values: { colorway: 'iron_crypt', accentColor: '', plateHeight: 0.62, hasGuardCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cell Switch',
      values: { colorway: 'mossy_catacomb', accentColor: '', plateHeight: 0.48, hasGuardCage: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctum Breaker',
      values: { colorway: 'gilded_sanctum', accentColor: '', plateHeight: 0.78, hasGuardCage: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Triggered Arcane Switch',
      values: { colorway: 'iron_crypt', accentColor: '#00E5FF', plateHeight: 0.66, hasGuardCage: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Uncaged Catacomb Switch',
      values: { colorway: 'mossy_catacomb', accentColor: '#FF9E2C', plateHeight: 0.72, hasGuardCage: false, openAmount: 0.5, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_mounted_torch',
    'iron_dungeon_portcullis',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crypt', 'gilded_sanctum', 'mossy_catacomb'], 'iron_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateHeight = clamp(options.plateHeight, 0.48, 0.80, 0.62);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateHeight, hasGuardCage, openAmount, nightMode, scale: scaleVal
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
    iron_crypt:     { stone: '#68707D', iron: '#38404A', brass: '#D4A24C', grip: '#7A4928', gem: '#FF3B6B' },
    gilded_sanctum: { stone: '#8C8478', iron: '#433B34', brass: '#E5B854', grip: '#8B3A3A', gem: '#00E5FF' },
    mossy_catacomb: { stone: '#5F6E61', iron: '#353D3B', brass: '#BFA054', grip: '#6E4B2E', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crypt;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plateH = plateHeight * S;
  const plateW = 0.42 * S;
  const stoneD = 0.068 * S;
  const housingW = 0.25 * S;
  const housingH = plateH * 0.62;
  const housingD = 0.072 * S;
  const housingY = -0.045 * S;
  const housingZ = stoneD + housingD * 0.5 - 0.008 * S;
  const housingFrontZ = stoneD + housingD - 0.008 * S;
  const axleY = housingY;
  const axleZ = housingFrontZ - 0.014 * S;
  const leverLen = 0.36 * S;
  const handleW = 0.21 * S;
  const rHub = 0.044 * S;
  const rGrip = 0.028 * S;
  const rGuard = 0.013 * S;
  const runeY = housingY + housingH * 0.5 + 0.078 * S;
  const crestH = 0.13 * S;

  const L = strictLayout({
    S, plateH, plateW, stoneD, housingW, housingH, housingD,
    housingY, housingZ, housingFrontZ, axleY, axleZ, leverLen, handleW,
    rHub, rGrip, rGuard, runeY, crestH, hasGuardCage
  });

  const matStone = makeMat('mat_switch_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_switch_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_switch_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_switch_grip', 'wood_natural', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGem = makeMat('mat_switch_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crypt;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_switch_stone) matByName.mat_switch_stone.color.set(p.stone);
    if (matByName.mat_switch_iron) matByName.mat_switch_iron.color.set(p.iron);
    if (matByName.mat_switch_brass) matByName.mat_switch_brass.color.set(p.brass);
    if (matByName.mat_switch_grip) matByName.mat_switch_grip.color.set(p.grip);
    if (matByName.mat_switch_gem) {
      matByName.mat_switch_gem.color.set(gHex);
      setDayEmissive(matByName.mat_switch_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_switch_gem, gHex, 1.45);
    }
  });

  // 1. Primary Stone Mounting Plinth (Octagonal Shield Backplate + Rear Masonry Flange)
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const ch = 0.072 * S;
  const plinthPts = [
    [-hw + ch, hh], [hw - ch, hh],
    [hw, hh - ch], [hw, -hh + ch],
    [hw - ch, -hh], [-hw + ch, -hh],
    [-hw, -hh + ch], [-hw, hh - ch]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.stoneD, 0.014 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('switch_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, 0, L.stoneD * 0.5);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rearFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.88, L.plateH * 0.88, 0.022 * S, 0.008 * S, 2, 2.4));
  const rearFlange = makeMesh('switch_rear_flange', rearFlangeGeo, matIron);
  rearFlange.position.set(0, 0, 0.011 * S);
  animGroup.add(rearFlange);
  rearFlangeGeo.dispose();

  const backLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`switch_back_lug_${sx > 0 ? 'l' : 'r'}`, backLugGeo, matIron);
    lug.position.set(sx * (L.plateW * 0.44), 0, 0.022 * S);
    animGroup.add(lug);
  }
  backLugGeo.dispose();

  // Corner Iron Mounting Bolts
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.013 * S], [0, 0.025 * S], [0.022 * S, 0.013 * S], [0.022 * S, -0.013 * S], [0, -0.025 * S], [-0.022 * S, -0.013 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const boltX = L.plateW * 0.37;
  const boltY = L.plateH * 0.38;
  for (const [bTag, bx, by] of [['tl', -boltX, boltY], ['tr', boltX, boltY], ['bl', -boltX, -boltY], ['br', boltX, -boltY]]) {
    const bolt = makeMesh(`switch_bolt_${bTag}`, boltGeo, matBrass);
    bolt.position.set(bx, by, L.stoneD + 0.008 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Recessed Forged-Iron Escutcheon Housing & Channel
  const housingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.housingW, L.housingH, L.housingD,
    0.044 * S, L.housingD * 0.72, 0.010 * S,
    { upAxis: '+z' }
  ));
  const housingMesh = markNamedPart(makeMesh('switch_iron_housing', housingGeo, matIron));
  housingMesh.position.set(0, L.housingY, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Brass Frame Trim Rails & Rivets around Iron Housing
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.housingH * 0.84, 0.016 * S, 0.005 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`switch_frame_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matBrass);
    trim.position.set(sx * (L.housingW * 0.5 - 0.016 * S), L.housingY, L.housingFrontZ + 0.006 * S);
    animGroup.add(trim);

    for (const sy of [-1, 1]) {
      const riv = makeMesh(`switch_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.housingW * 0.5 - 0.018 * S), L.housingY + sy * (L.housingH * 0.36), L.housingFrontZ + 0.014 * S);
      animGroup.add(riv);
    }
  }
  sideTrimGeo.dispose();
  rivetGeo.dispose();

  // Twin Trunnion Cheek Brackets & Mini Ratchet Cogs flanking the Lever Slot
  const cheekPts = [
    [-0.032 * S, -0.052 * S], [0.042 * S, -0.036 * S],
    [0.056 * S, 0], [0.042 * S, 0.036 * S], [-0.032 * S, 0.052 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.022 * S, 0.005 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.046 * S, 0.033 * S, 0.45),
    0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`switch_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
    cheek.position.set(sx * (L.rHub + 0.022 * S), L.axleY, L.axleZ - 0.008 * S);
    animGroup.add(cheek);

    const cog = makeMesh(`switch_ratchet_cog_${sx > 0 ? 'l' : 'r'}`, cogGeo, matBrass);
    cog.position.set(sx * (L.rHub + 0.039 * S), L.axleY, L.axleZ);
    animGroup.add(cog);
  }
  cheekGeo.dispose();
  cogGeo.dispose();

  // Horizontal Axle Bolt Shaft
  const axlePts = [
    [0, -L.rHub - 0.054 * S], [0.014 * S, -L.rHub - 0.054 * S],
    [0.016 * S, -L.rHub - 0.044 * S], [0.012 * S, -L.rHub - 0.044 * S],
    [0.012 * S, L.rHub + 0.044 * S], [0.016 * S, L.rHub + 0.044 * S],
    [0.014 * S, L.rHub + 0.054 * S], [0, L.rHub + 0.054 * S]
  ];
  const axleGeo = makeLatheProfile(axlePts, 12);
  const axleMesh = markNamedPart(makeMesh('switch_axle_pin', axleGeo, matBrass));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // 3. Upper Runic Status Crest, Dial Decal & Glowing Crystal
  const crestPts = [
    [-0.105 * S, -0.045 * S], [0.105 * S, -0.045 * S],
    [0.088 * S, 0.042 * S], [0, 0.072 * S], [-0.088 * S, 0.042 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.042 * S, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('switch_crest_arch', crestGeo, matIron));
  crestMesh.position.set(0, L.runeY, L.stoneD + 0.016 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const dialDiskGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.014 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]
  ], 18);
  const dialDisk = makeMesh('switch_rune_bezel', dialDiskGeo, matBrass);
  dialDisk.rotation.x = Math.PI * 0.5;
  dialDisk.position.set(0, L.runeY + 0.004 * S, L.stoneD + 0.034 * S);
  animGroup.add(dialDisk);
  dialDiskGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_switch_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * h * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('switch_rune_dial_decal', crestMesh, matRuneDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.020 * S,
    parent: animGroup
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('switch_status_gem', gemGeo, matGem, false));
  gemMesh.scale.set(0.88, 1.18, 0.72);
  gemMesh.position.set(0, L.runeY + 0.004 * S, L.stoneD + 0.056 * S);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  // Lower Brass Nameplate with Engraved Stencil Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('switch_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, -L.plateH * 0.415, L.stoneD + 0.009 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_switch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B854';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE LOCK', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('switch_plaque_label', plaqueMesh, matPlaqueDecal, [0.145 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Forged-Iron Side Guard Cage & Lower Pull Ring
  if (L.hasGuardCage) {
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.5));
    const railX = L.housingW * 0.5 + 0.036 * S;
    const railTopY = L.housingY + L.housingH * 0.42;
    const railBotY = L.housingY - L.housingH * 0.42;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const railPts = [
        [sx * railX, railTopY, L.stoneD - 0.008 * S],
        [sx * (railX + 0.012 * S), railTopY - 0.018 * S, L.housingFrontZ + 0.072 * S],
        [sx * (railX + 0.012 * S), railBotY + 0.018 * S, L.housingFrontZ + 0.072 * S],
        [sx * railX, railBotY, L.stoneD - 0.008 * S]
      ];
      const railGeo = makeTaperedTube(railPts, [L.rGuard, L.rGuard * 1.08, L.rGuard * 1.08, L.rGuard], 16, 8);
      const railMesh = markNamedPart(makeMesh(`switch_guard_rail_${sideTag}`, railGeo, matIron));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const [fTag, fy] of [['top', railTopY], ['bot', railBotY]]) {
        const fl = makeMesh(`switch_guard_flange_${sideTag}_${fTag}`, flangeGeo, matBrass);
        fl.position.set(sx * railX, fy, L.stoneD + 0.006 * S);
        animGroup.add(fl);
      }
    }
    flangeGeo.dispose();

    const ringLoop = makeMesh('switch_bottom_ring', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 16), matIron);
    ringLoop.position.set(0, -L.plateH * 0.5 - 0.016 * S, L.stoneD * 0.55);
    animGroup.add(ringLoop);
  }

  // 5. Articulated Lever Assembly (Zeroed Rest Pose Pivot -> Preview Offset Group)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: openAmount
  }));

  // openAmount 0.0 = Armed UP (-35.5 deg X), 1.0 = Triggered DOWN (+35.5 deg X)
  const leverPreviewRad = -0.62 + openAmount * 1.24;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [leverPreviewRad, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rHub * 0.86, -0.036 * S], [L.rHub, -0.026 * S],
    [L.rHub, 0.026 * S], [L.rHub * 0.86, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('lever_hub_drum', hubGeo, matIron));
  hubMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const armPts = [
    [0, 0, 0.010 * S],
    [0, 0, L.leverLen * 0.45],
    [0, 0, L.leverLen * 0.88],
    [0, 0, L.leverLen]
  ];
  const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.019 * S, 0.016 * S, 0.020 * S], 12, 10, { profile: 'rect', squareness: 0.72 });
  const armMesh = markNamedPart(makeMesh('lever_arm_shaft', armGeo, matIron));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.018 * S], [0.027 * S, -0.018 * S], [0.031 * S, 0], [0.027 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const collarMesh = makeMesh('lever_arm_collar', collarGeo, matBrass);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, 0, L.leverLen * 0.42);
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.046 * S, 0.010 * S, 2, 2.4));
  const yokeMesh = makeMesh('lever_handle_yoke', yokeGeo, matBrass);
  yokeMesh.position.set(0, 0, L.leverLen - 0.008 * S);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Horizontal Turned T-Bar Handle Grip + Brass End Caps
  const halfH = L.handleW * 0.5;
  const gripProfile = [
    [0, -halfH],
    [L.rGrip * 0.78, -halfH],
    [L.rGrip * 1.12, -halfH + 0.018 * S],
    [L.rGrip * 0.96, -halfH * 0.55],
    [L.rGrip * 1.06, 0],
    [L.rGrip * 0.96, halfH * 0.55],
    [L.rGrip * 1.12, halfH - 0.018 * S],
    [L.rGrip * 0.78, halfH],
    [0, halfH]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 16);
  const gripMesh = markNamedPart(makeMesh('lever_handle_grip', gripGeo, matGrip));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, 0, L.leverLen);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 1.08, 0], [L.rGrip * 1.16, 0.012 * S], [L.rGrip * 0.72, 0.026 * S], [0, 0.030 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lever_grip_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfH - 0.006 * S), 0, L.leverLen);
    leverOffset.add(cap);
  }
  capGeo.dispose();

  const gripBandGeo = new THREE.TorusGeometry(L.rGrip * 1.04, 0.005 * S, 8, 16);
  const gripBand = makeMesh('lever_grip_glow_ring', gripBandGeo, matGem, false);
  gripBand.rotation.y = Math.PI * 0.5;
  gripBand.position.set(0, 0, L.leverLen);
  leverOffset.add(gripBand);
  gripBandGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.runeY + 0.004 * S, L.stoneD + 0.072 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.plateH * 0.5, L.stoneD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('grip_point', leverOffset, [0, 0, L.leverLen], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, housingMesh, crestMesh], {
    name: 'col_switch_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([hubMesh, armMesh, gripMesh], {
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