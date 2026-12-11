// Asset: dungeon_floor_lever | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (kinetic_trap_trigger) | Rig: hinge_mechanism
// Stepped chiseled stone plinth, recessed track housing, articulated iron lever, T-bar grip, optional ratchet gear guards & arcane rune core.

export const meta = {
  id: 'dungeon_floor_lever',
  name: 'Dungeon Floor Lever',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.60,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'state_toggle', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lever', 'trigger', 'mechanism', 'trap', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    handle_grip: 'Center of the T-bar lever handle for character interaction or status VFX',
    slot_1: 'Front rune plaque mount for trigger status indicators or arcane VFX',
    top_stack: 'Rear plinth ledge for stacking small dungeon props or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crypt',
      options: ['iron_crypt', 'gilded_sanctum', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasGearGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullState: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Iron Crypt Lever',
      values: { colorway: 'iron_crypt', accentColor: '', leverHeight: 0.95, hasGearGuard: true, pullState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Switch',
      values: { colorway: 'obsidian_forge', accentColor: '', leverHeight: 0.72, hasGearGuard: false, pullState: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sanctum Lever',
      values: { colorway: 'gilded_sanctum', accentColor: '', leverHeight: 1.22, hasGearGuard: true, pullState: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Triggered Lever',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', leverHeight: 1.02, hasGearGuard: true, pullState: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Tall Dungeon Lever',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', leverHeight: 1.15, hasGearGuard: false, pullState: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'iron_portcullis_gate',
    'wall_mounted_torch',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crypt', 'gilded_sanctum', 'obsidian_forge'], 'iron_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverHeight = clamp(options.leverHeight, 0.72, 1.22, 0.95);
  const hasGearGuard = options.hasGearGuard !== undefined ? Boolean(options.hasGearGuard) : true;
  const pullState = clamp(options.pullState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, leverHeight, hasGearGuard, pullState, nightMode, scale: scaleVal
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
    iron_crypt:     { stone: '#727A86', iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', rune: '#FF9E2C' },
    gilded_sanctum: { stone: '#8E887E', iron: '#443E3A', brass: '#E2B44B', wood: '#6E4726', rune: '#3FB950' },
    obsidian_forge: { stone: '#4B515C', iron: '#2B3038', brass: '#B88940', wood: '#5A3A22', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = 0.64 * S;
  const baseH = 0.095 * S;
  const baseD = 0.74 * S;
  const housingW = 0.36 * S;
  const housingH = 0.24 * S;
  const housingD = 0.56 * S;
  const slotW = 0.12 * S;
  const cheekW = 0.044 * S;
  const axleY = baseH + housingH * 0.58;
  const shaftLen = Math.max(0.46 * S, leverHeight * S - axleY);
  const gripLen = 0.32 * S;
  const rGrip = 0.036 * S;
  const rAxle = 0.034 * S;
  const rGear = 0.112 * S;
  const rBolt = 0.013 * S;
  const rGem = 0.034 * S;
  const leverAngleRad = (-0.60 + pullState * 1.20);

  const L = strictLayout({
    S, baseW, baseH, baseD, housingW, housingH, housingD,
    slotW, cheekW, axleY, shaftLen, gripLen,
    rGrip, rAxle, rGear, rBolt, rGem, leverAngleRad,
    hasGearGuard
  });

  const matStone = makeMat('mat_lever_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_lever_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lever_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_lever_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matRune = makeMat('mat_lever_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_lever_stone) matByName.mat_lever_stone.color.set(p.stone);
    if (matByName.mat_lever_iron) matByName.mat_lever_iron.color.set(p.iron);
    if (matByName.mat_lever_brass) matByName.mat_lever_brass.color.set(p.brass);
    if (matByName.mat_lever_wood) matByName.mat_lever_wood.color.set(p.wood);
    if (matByName.mat_lever_rune) {
      matByName.mat_lever_rune.color.set(rCol);
      setDayEmissive(matByName.mat_lever_rune, rCol, 0.24);
      setNightEmissive(matByName.mat_lever_rune, rCol, 1.45);
    }
  });

  // 1. Stepped Chiseled Stone Plinth & Floor Anchor Clamps
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 1, 2.6, 0.94)
  ));
  const plinthMesh = markNamedPart(makeMesh('stone_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH * 0.72, 0.088 * S, 0.010 * S, 1, 3.0));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.baseH * 0.38, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(clampMesh);

      const boltMesh = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      boltMesh.position.set(sx * (L.baseW * 0.5 - 0.046 * S), L.baseH * 0.74, sz * (L.baseD * 0.5 - 0.046 * S));
      animGroup.add(boltMesh);
    }
  }
  clampGeo.dispose();
  boltGeo.dispose();

  // 2. Recessed Mechanism Housing, Arched Cheek Plates & Axle Bearings
  const housingGeo = makeRecessedPanel(
    L.housingW, L.housingH, L.housingD,
    (L.housingW - L.slotW) * 0.5, L.housingH * 0.78, 0.014 * S,
    { upAxis: '+y' }
  );
  const housingMesh = markNamedPart(makeMesh('lever_housing', housingGeo, matStone));
  housingMesh.position.set(0, L.baseH + L.housingH * 0.5 - 0.008 * S, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const cheekPts = [
    [-L.housingD * 0.34, 0],
    [L.housingD * 0.34, 0],
    [L.housingD * 0.24, L.housingH * 0.76],
    [0, L.housingH * 0.94],
    [-L.housingD * 0.24, L.housingH * 0.76]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const hubBearingGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rAxle * 1.55, -0.022 * S],
    [L.rAxle * 1.65, -0.008 * S], [L.rAxle * 1.45, 0.014 * S],
    [L.rAxle * 1.15, 0.024 * S], [0, 0.024 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`mechanism_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron));
    cheek.position.set(sx * (L.slotW * 0.5 + L.cheekW * 0.5 + 0.008 * S), L.baseH + L.housingH * 0.42, 0);
    animGroup.add(cheek);

    const bearing = makeMesh(`axle_bearing_${sx > 0 ? 'l' : 'r'}`, hubBearingGeo, matBrass);
    bearing.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bearing.position.set(sx * (L.housingW * 0.5 + 0.006 * S), L.axleY, 0);
    animGroup.add(bearing);
  }
  cheekGeo.dispose();
  hubBearingGeo.dispose();

  const axleSpan = L.housingW + (L.hasGearGuard ? 0.13 * S : 0.06 * S);
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5], [L.rAxle * 0.85, -axleSpan * 0.5],
    [L.rAxle, -axleSpan * 0.46], [L.rAxle, axleSpan * 0.46],
    [L.rAxle * 0.85, axleSpan * 0.5], [0, axleSpan * 0.5]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('lever_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // 3. Front Rune Indicator Plaque & Back Inspection Plate / Chain Anchor
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('front_rune_plaque', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, L.baseH + L.housingH * 0.46, L.housingD * 0.5 + 0.008 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_lever_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 24, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.5 - 24, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE', w * 0.5, h * 0.5, w - 40);
  }, {
    width: 256, height: 128, roughness: 0.36, metalness: 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });
  mountSurfaceDecal('front_rune_decal', frontPlaque, matRuneDecal, [0.185 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const frontStatusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const frontStatusGem = makeMesh('front_status_rune', frontStatusGemGeo, matRune, false);
  frontStatusGem.position.set(0, L.baseH + L.housingH * 0.80, L.housingD * 0.5 + 0.012 * S);
  animGroup.add(frontStatusGem);
  frontStatusGemGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('rear_service_plate', rearPlateGeo, matIron));
  rearPlate.position.set(0, L.baseH + L.housingH * 0.48, -L.housingD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearAnchorRing = makeMesh('rear_chain_ring', new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14), matBrass);
  rearAnchorRing.position.set(0, L.baseH + L.housingH * 0.44, -L.housingD * 0.5 - 0.032 * S);
  rearAnchorRing.rotation.x = 0.25;
  animGroup.add(rearAnchorRing);

  // 4. Articulated Lever Pivot (Zeroed Rest Pose) & Pull Offset Group
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: pullState
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [L.leverAngleRad, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -L.slotW * 0.42], [L.rAxle * 1.85, -L.slotW * 0.42],
    [L.rAxle * 1.95, -L.slotW * 0.22], [L.rAxle * 1.95, L.slotW * 0.22],
    [L.rAxle * 1.85, L.slotW * 0.42], [0, L.slotW * 0.42]
  ], 14);
  const leverHub = markNamedPart(makeMesh('lever_hub_collar', leverHubGeo, matIron));
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.shaftLen, 0.056 * S, 0.012 * S, 1, 2.8, 0.76));
  const shaftMesh = markNamedPart(makeMesh('lever_arm_shaft', shaftGeo, matIron));
  shaftMesh.position.set(0, L.shaftLen * 0.5, 0);
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.055 * S, 0], [0.055 * S, 0], [0.024 * S, 0.16 * S], [-0.024 * S, 0.16 * S]
  ], 0.068 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const gussetMesh = makeMesh('lever_base_gusset', gussetGeo, matBrass);
  gussetMesh.position.set(0, 0.03 * S, 0);
  leverOffset.add(gussetMesh);
  gussetGeo.dispose();

  const neckCollarGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.052 * S, 0.024 * S],
    [0.044 * S, 0.052 * S], [0.036 * S, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const neckCollar = makeMesh('lever_grip_collar', neckCollarGeo, matBrass);
  neckCollar.position.set(0, L.shaftLen - 0.052 * S, 0);
  leverOffset.add(neckCollar);
  neckCollarGeo.dispose();

  // T-Bar Sculpted Wood Grip & Brass End-Caps
  const gripGeo = makeLatheProfile([
    [0, -L.gripLen * 0.5], [L.rGrip * 0.85, -L.gripLen * 0.5],
    [L.rGrip * 1.12, -L.gripLen * 0.36], [L.rGrip * 0.94, -L.gripLen * 0.16],
    [L.rGrip * 1.04, 0], [L.rGrip * 0.94, L.gripLen * 0.16],
    [L.rGrip * 1.12, L.gripLen * 0.36], [L.rGrip * 0.85, L.gripLen * 0.5],
    [0, L.gripLen * 0.5]
  ], 16);
  const gripMesh = markNamedPart(makeMesh('lever_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, L.shaftLen + L.rGrip * 0.45, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 1.05, 0], [L.rGrip * 1.12, 0.018 * S],
    [L.rGrip * 0.86, 0.038 * S], [0, 0.044 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`grip_end_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.gripLen * 0.5 - 0.008 * S), L.shaftLen + L.rGrip * 0.45, 0);
    leverOffset.add(cap);
  }
  capGeo.dispose();

  // Trigger Energy Core Socketed on Top of Handle
  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rGem * 1.25, 0], [L.rGem * 1.35, 0.016 * S],
    [L.rGem * 1.08, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const bezelMesh = makeMesh('handle_gem_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.shaftLen + L.rGrip * 1.15, 0);
  leverOffset.add(bezelMesh);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', leverOffset, [0, L.shaftLen + L.rGrip * 1.82, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreGemMesh = markNamedPart(makeMesh('lever_trigger_core', coreGemGeo, matRune, false));
  corePivot.add(coreGemMesh);
  coreGemGeo.dispose();

  // 5. Optional Ratchet Gear Guards & Rear Counterweight Brackets (Structure Knob)
  if (L.hasGearGuard) {
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
      0.026 * S, 0.005 * S,
      { axis: 'x', bevelSegments: 1 }
    ));
    const guardArchGeo = makeTaperedTube([
      [0, L.baseH * 0.72, -L.housingD * 0.42],
      [0, L.axleY + L.rGear * 0.85, -L.housingD * 0.28],
      [0, L.axleY + L.rGear * 1.26, 0],
      [0, L.axleY + L.rGear * 0.85, L.housingD * 0.28],
      [0, L.baseH * 0.72, L.housingD * 0.42]
    ], 0.016 * S, 16, 8, { profile: 'round' });

    for (const sx of [-1, 1]) {
      const cog = markNamedPart(makeMesh(`ratchet_cog_${sx > 0 ? 'l' : 'r'}`, cogGeo, matBrass));
      cog.position.set(sx * (L.housingW * 0.5 + 0.036 * S), 0, 0);
      leverOffset.add(cog);

      const guardArch = markNamedPart(makeMesh(`gear_guard_arch_${sx > 0 ? 'l' : 'r'}`, guardArchGeo, matIron));
      guardArch.position.set(sx * (L.housingW * 0.5 + 0.072 * S), 0, 0);
      animGroup.add(guardArch);

      makeStrutBetween(
        `guard_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.housingW * 0.5 - 0.01 * S), L.baseH + L.housingH * 0.72, -L.housingD * 0.30],
        [sx * (L.housingW * 0.5 + 0.072 * S), L.axleY + L.rGear * 0.72, -L.housingD * 0.28],
        0.012 * S, matIron, { embed: 0.012 * S, parent: animGroup }
      );
    }
    cogGeo.dispose();
    guardArchGeo.dispose();
  }

  // 6. Standard Hardware Sockets & Analytical Colliders
  addSocket('handle_grip', leverOffset, [0, L.shaftLen + L.rGrip * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseH + L.housingH * 0.46, L.housingD * 0.5 + 0.026 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.baseH, -L.baseD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, housingMesh], {
    name: 'col_lever_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([shaftMesh, gripMesh], {
    name: 'col_lever_arm',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}