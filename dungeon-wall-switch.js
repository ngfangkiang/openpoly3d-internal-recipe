// Asset: dungeon_wall_switch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back (+Z front)
// Features: Chiseled stone plinth, recessed iron slot housing, articulated T-lever, arcane status gem & optional guard cage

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
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_lever', 'trap_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'wall', 'switch', 'lever', 'trigger', 'trap', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper housing crystal socket for arcane status VFX or rune glow overlays',
    top_stack: 'Top ledge of the stone wall plinth for small candles, dust accents, or markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_crypt',
      options: ['forged_crypt', 'gilded_sanctum', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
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
      label: 'Forged Crypt Switch',
      values: { colorway: 'forged_crypt', accentColor: '', plateHeight: 0.56, hasGuardCage: true, pullAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Lever',
      values: { colorway: 'forged_crypt', accentColor: '', plateHeight: 0.44, hasGuardCage: false, pullAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sanctum Breaker',
      values: { colorway: 'gilded_sanctum', accentColor: '', plateHeight: 0.72, hasGuardCage: true, pullAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Triggered Arcane Switch',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', plateHeight: 0.60, hasGuardCage: true, pullAmount: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Exposed Pull-Lever',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', plateHeight: 0.68, hasGuardCage: false, pullAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_portcullis_gate',
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'floor_pressure_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_crypt', 'gilded_sanctum', 'obsidian_arcane'], 'forged_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateHeight = clamp(options.plateHeight, 0.44, 0.72, 0.56);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateHeight, hasGuardCage, pullAmount, nightMode, scale: scaleVal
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
    forged_crypt:    { stone: '#6E7580', iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', leather: '#5A3A22', gem: '#FF9E2C' },
    gilded_sanctum:  { stone: '#8B8578', iron: '#444852', brass: '#E6B84C', wood: '#7A4624', leather: '#6B2F2F', gem: '#FF3B6B' },
    obsidian_arcane: { stone: '#3F4450', iron: '#2A303B', brass: '#9AA8BA', wood: '#4D3B32', leather: '#332C3D', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_crypt;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plinthH = plateHeight * S;
  const plinthW = 0.36 * S;
  const plinthD = 0.068 * S;
  const housingW = 0.25 * S;
  const housingH = plinthH * 0.72;
  const housingD = 0.088 * S;
  const housingZ = plinthD + housingD * 0.5 - 0.012 * S;
  const housingFrontZ = housingZ + housingD * 0.5;
  const recessDepth = housingD * 0.62;
  const slotW = housingW * 0.44;
  const slotH = housingH * 0.58;
  const leverPivotY = 0.0;
  const leverPivotZ = housingFrontZ - recessDepth * 0.42;
  const leverLen = 0.34 * S;
  const gripW = 0.22 * S;
  const runeY = housingH * 0.39;
  const decalY = -housingH * 0.39;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, housingW, housingH, housingD,
    housingZ, housingFrontZ, recessDepth, slotW, slotH,
    leverPivotY, leverPivotZ, leverLen, gripW, runeY, decalY, hasGuardCage
  });

  const matStone = makeMat('mat_switch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_switch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_switch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_switch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_switch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGem = makeMat('mat_switch_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_crypt;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_switch_stone) matByName.mat_switch_stone.color.set(p.stone);
    if (matByName.mat_switch_iron) matByName.mat_switch_iron.color.set(p.iron);
    if (matByName.mat_switch_brass) matByName.mat_switch_brass.color.set(p.brass);
    if (matByName.mat_switch_wood) matByName.mat_switch_wood.color.set(p.wood);
    if (matByName.mat_switch_leather) matByName.mat_switch_leather.color.set(p.leather);
    if (matByName.mat_switch_gem) {
      matByName.mat_switch_gem.color.set(gHex);
      setDayEmissive(matByName.mat_switch_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_switch_gem, gHex, 1.45);
    }
  });

  // 1. Primary Chiseled Stone Wall Plinth (back flush at z = 0)
  const hw = L.plinthW * 0.5;
  const hh = L.plinthH * 0.5;
  const ch = 0.052 * S;
  const plinthPts = [
    [-hw + ch, hh], [hw - ch, hh], [hw, hh - ch], [hw, -hh + ch],
    [hw - ch, -hh], [-hw + ch, -hh], [-hw, -hh + ch], [-hw, hh - ch]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('switch_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, 0, L.plinthD * 0.5);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Rear masonry anchor plate & bolts for clean back_34 detailing
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.76, L.plinthH * 0.78, 0.014 * S, 0.005 * S, 2, 2.5));
  const backPlate = makeMesh('switch_rear_anchor_plate', backPlateGeo, matIron);
  backPlate.position.set(0, 0, 0.007 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // 2. Stepped Forged Iron Frame Collar & Recessed Lever Slot Housing
  const frameBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.036 * S, L.housingH + 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const frameBack = makeMesh('switch_iron_frame_collar', frameBackGeo, matIron);
  frameBack.position.set(0, 0, L.plinthD + 0.006 * S);
  animGroup.add(frameBack);
  frameBackGeo.dispose();

  const housingGeo = makeRecessedPanel(L.housingW, L.housingH, L.housingD, (L.housingW - L.slotW) * 0.5, L.recessDepth, 0.012 * S, {
    upAxis: '+z'
  });
  const housingMesh = markNamedPart(makeMesh('switch_iron_housing', housingGeo, matIron));
  housingMesh.position.set(0, 0, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Inner brass detent rails inside recessed cavity
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.slotH * 0.92, 0.020 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`switch_detent_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass);
    rail.position.set(sx * (L.slotW * 0.5 - 0.014 * S), 0, L.housingFrontZ - L.recessDepth + 0.016 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 3. Corner Mounting Brackets & 1.5x Chunky Brass Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.plinthW * 0.5 - 0.056 * S);
      const by = sy * (L.plinthH * 0.5 - 0.058 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const brk = makeMesh(`switch_corner_bracket_${tag}`, bracketGeo, matIron);
      brk.position.set(bx, by, L.plinthD + 0.008 * S);
      animGroup.add(brk);

      const riv = makeMesh(`switch_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(bx, by, L.plinthD + 0.022 * S);
      animGroup.add(riv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 4. Upper Arcane Status Bezel & Faceted Emissive Gem
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.022 * S], [0, 0.042 * S], [0.044 * S, 0.022 * S], [0.044 * S, -0.022 * S], [0, -0.042 * S], [-0.044 * S, -0.022 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const runeBezel = markNamedPart(makeMesh('switch_rune_bezel', bezelGeo, matBrass));
  runeBezel.position.set(0, L.runeY, L.housingFrontZ + 0.006 * S);
  animGroup.add(runeBezel);
  bezelGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const statusGem = markNamedPart(makeMesh('switch_status_gem', statusGemGeo, matGem, false));
  statusGem.position.set(0, L.runeY, L.housingFrontZ + 0.024 * S);
  statusGem.scale.set(1.0, 1.15, 0.72);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  // 5. Lower Status Plaque & 256x128 Engraved Rune Decal
  const plaqueW = L.housingW * 0.72;
  const plaqueH = 0.064 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.005 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('switch_status_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.decalY, L.housingFrontZ + 0.005 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_switch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE · I/O', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('switch_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Trunnion Side Bosses & Axle Pin
  const bossProfile = [
    [0, -0.018 * S], [0.036 * S, -0.018 * S], [0.036 * S, 0.004 * S],
    [0.024 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ];
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 12));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`switch_trunnion_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.housingW * 0.5 + 0.004 * S), L.leverPivotY, L.leverPivotZ);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const axleProfile = [[0, -L.housingW * 0.56], [0.013 * S, -L.housingW * 0.56], [0.013 * S, L.housingW * 0.56], [0, L.housingW * 0.56]];
  const axleGeo = makeLatheProfile(axleProfile, 10);
  const axlePin = makeMesh('switch_axle_pin', axleGeo, matIron);
  axlePin.rotation.z = -Math.PI * 0.5;
  axlePin.position.set(0, L.leverPivotY, L.leverPivotZ);
  animGroup.add(axlePin);
  axleGeo.dispose();

  // 7. Optional Forged Guard Cage, Upper Hood & Lower Conduit Gear Assembly (Structure Knob)
  if (L.hasGuardCage) {
    const rGuard = 0.013 * S;
    const guardX = L.housingW * 0.5 + 0.034 * S;
    const guardHalfH = L.housingH * 0.34;
    const guardOutZ = L.housingFrontZ + 0.092 * S;
    for (const sx of [-1, 1]) {
      const pts = [
        [sx * guardX, guardHalfH, L.plinthD * 0.55],
        [sx * guardX, guardHalfH * 0.96, guardOutZ],
        [sx * (guardX + 0.008 * S), 0, guardOutZ + 0.018 * S],
        [sx * guardX, -guardHalfH * 0.96, guardOutZ],
        [sx * guardX, -guardHalfH, L.plinthD * 0.55]
      ];
      const railTubeGeo = makeTaperedTube(pts, rGuard, 16, 8, { profile: 'round', capEnds: true });
      const guardRail = markNamedPart(makeMesh(`switch_guard_rail_${sx > 0 ? 'l' : 'r'}`, railTubeGeo, matIron));
      animGroup.add(guardRail);
      railTubeGeo.dispose();
    }

    // Top iron protective bumper hood above housing
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.06 * S, 0.034 * S, L.housingD + 0.042 * S, 0.009 * S, 2, 2.4));
    const hoodMesh = markNamedPart(makeMesh('switch_top_hood', hoodGeo, matIron));
    hoodMesh.position.set(0, L.housingH * 0.5 + 0.026 * S, L.housingZ + 0.014 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Lower mechanical gear & conduit chain stub (asymmetric focal accent)
    const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.064 * S, 0.009 * S, 2, 2.4));
    const conduitBox = markNamedPart(makeMesh('switch_conduit_box', conduitGeo, matIron));
    conduitBox.position.set(0.035 * S, -L.plinthH * 0.5 - 0.016 * S, L.plinthD * 0.72);
    animGroup.add(conduitBox);
    conduitGeo.dispose();

    const rGearOuter = 0.048 * S;
    const rGearInner = 0.036 * S;
    const cogPts = makeCogPoints(10, rGearOuter, rGearInner, 0.48);
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.022 * S, 0.004 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const gearMesh = markNamedPart(makeMesh('switch_conduit_gear', gearGeo, matBrass));
    gearMesh.position.set(-0.048 * S, -L.plinthH * 0.5 - 0.012 * S, L.plinthD + 0.012 * S);
    animGroup.add(gearMesh);
    gearGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 12);
    const link1 = makeMesh('switch_chain_link_1', linkGeo, matIron);
    link1.position.set(0.035 * S, -L.plinthH * 0.5 - 0.062 * S, L.plinthD * 0.72);
    animGroup.add(link1);

    const link2 = makeMesh('switch_chain_link_2', linkGeo, matIron);
    link2.rotation.y = Math.PI * 0.5;
    link2.position.set(0.035 * S, -L.plinthH * 0.5 - 0.094 * S, L.plinthD * 0.72);
    animGroup.add(link2);
    linkGeo.dispose();
  }

  // 8. Articulated Lever Pivot (Zeroed Rest Pose) + Preview Pull Offset
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-44, 44] },
    defaultOpenRatio: pullAmount
  }));
  // +X pitch pulls the +Z lever downward; pullAmount 0 = UP (-0.64 rad), 1 = DOWN (+0.64 rad)
  const pullRad = (-0.64 + pullAmount * 1.28);
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullRad, 0, 0] });

  // Sculpted lever drum hub at [0, 0, 0]
  const hubHalfW = L.slotW * 0.36;
  const rHub = 0.036 * S;
  const hubProfile = [
    [0, -hubHalfW], [rHub * 0.85, -hubHalfW], [rHub, -hubHalfW * 0.78],
    [rHub, hubHalfW * 0.78], [rHub * 0.85, hubHalfW], [0, hubHalfW]
  ];
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubProfile, 14));
  const hubMesh = markNamedPart(makeMesh('lever_hub_drum', hubGeo, matIron));
  hubMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  // Tapered forged iron lever arm extending along +Z
  const rShaftBase = 0.020 * S;
  const rShaftTip = 0.015 * S;
  const armPts = [
    [0, 0, 0],
    [0, 0.006 * S, L.leverLen * 0.38],
    [0, 0.008 * S, L.leverLen * 0.74],
    [0, 0, L.leverLen]
  ];
  const armGeo = makeTaperedTube(armPts, [rShaftBase, rShaftBase * 0.92, rShaftTip * 1.08, rShaftTip], 14, 10, {
    profile: 'round', capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('lever_arm_shaft', armGeo, matIron));
  leverOffset.add(armMesh);
  armGeo.dispose();

  // Brass decorative collar & T-junction yoke
  const collarProfile = [
    [0, 0], [0.026 * S, 0], [0.030 * S, 0.014 * S],
    [0.028 * S, 0.034 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 12));
  const collarMesh = makeMesh('lever_brass_collar', collarGeo, matBrass);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, 0, L.leverLen - 0.056 * S);
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.050 * S, 0.048 * S, 0.010 * S, 2, 2.3));
  const yokeMesh = makeMesh('lever_t_yoke', yokeGeo, matBrass);
  yokeMesh.position.set(0, 0, L.leverLen);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Chunky wooden/leather T-grip handle along X
  const halfGrip = L.gripW * 0.5;
  const rGripMid = 0.026 * S;
  const rGripEnd = 0.021 * S;
  const gripProfile = [
    [0, -halfGrip], [rGripEnd, -halfGrip], [rGripMid, -halfGrip * 0.65],
    [rGripMid * 1.06, 0], [rGripMid, halfGrip * 0.65], [rGripEnd, halfGrip], [0, halfGrip]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 14);
  const gripMesh = markNamedPart(makeMesh('lever_grip_handle', gripGeo, matWood));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, 0, L.leverLen);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // Twin leather grip wraps & brass end-caps with focal tip crystal
  const wrapGeo = makeLatheProfile([[0, -0.026 * S], [rGripMid + 0.005 * S, -0.026 * S], [rGripMid + 0.005 * S, 0.026 * S], [0, 0.026 * S]], 12);
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [rGripEnd + 0.005 * S, 0], [rGripEnd + 0.004 * S, 0.016 * S], [rGripEnd * 0.65, 0.026 * S], [0, 0.028 * S]], 12));
  for (const sx of [-1, 1]) {
    const wrap = makeMesh(`lever_grip_wrap_${sx > 0 ? 'l' : 'r'}`, wrapGeo, matLeather);
    wrap.rotation.z = -Math.PI * 0.5;
    wrap.position.set(sx * (halfGrip * 0.54), 0, L.leverLen);
    leverOffset.add(wrap);

    const cap = makeMesh(`lever_grip_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfGrip - 0.004 * S), 0, L.leverLen);
    leverOffset.add(cap);
  }
  wrapGeo.dispose();
  capGeo.dispose();

  const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const tipGem = makeMesh('lever_tip_gem', tipGemGeo, matGem, false);
  tipGem.position.set(0, 0, L.leverLen + 0.024 * S);
  tipGem.scale.set(1.0, 1.0, 0.68);
  leverOffset.add(tipGem);
  tipGemGeo.dispose();

  // 9. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.runeY, L.housingFrontZ + 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH * 0.5, L.plinthD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_switch_housing',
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