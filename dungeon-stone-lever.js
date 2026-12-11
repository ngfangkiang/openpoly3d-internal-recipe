// Asset: dungeon_stone_lever | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_stone_lever',
  name: 'Dungeon Stone Lever',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinge_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lever', 'stone', 'switch', 'trap', 'trigger', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Tip of the articulated lever handle for status VFX or marker props',
    slot_1: 'Front stone step ledge for small offerings, keys, or status runes',
    interior_socket: 'Recessed stone mechanism bay for arcane sparks or dust VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_forge', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.54,
      max: 0.94,
      step: 0.04
    },
    handleStyle: {
      type: 'select',
      group: 'structure',
      default: 'arcane_orb',
      options: ['arcane_orb', 'iron_tbar', 'hammer_grip']
    },
    hasGearGuard: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Crypt Lever',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '',
        leverHeight: 0.74,
        handleStyle: 'arcane_orb',
        hasGearGuard: true,
        pullAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Forge Switch',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '',
        leverHeight: 0.54,
        handleStyle: 'iron_tbar',
        hasGearGuard: false,
        pullAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Sanctum Lever',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '',
        leverHeight: 0.94,
        handleStyle: 'arcane_orb',
        hasGearGuard: true,
        pullAmount: 1.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Activated Arcane Lever',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '#00E5FF',
        leverHeight: 0.78,
        handleStyle: 'arcane_orb',
        hasGearGuard: true,
        pullAmount: 1.0,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Heavy Hammer Toggle',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '#FF9E2C',
        leverHeight: 0.68,
        handleStyle: 'hammer_grip',
        hasGearGuard: false,
        pullAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'iron_portcullis_gate',
    'wall_mounted_torch',
    'runic_stone_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_forge', 'gilded_sanctum'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverHeight = clamp(options.leverHeight, 0.54, 0.94, 0.74);
  const handleStyle = pick(options.handleStyle, ['arcane_orb', 'iron_tbar', 'hammer_grip'], 'arcane_orb');
  const hasGearGuard = options.hasGearGuard !== undefined ? Boolean(options.hasGearGuard) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, leverHeight, handleStyle, hasGearGuard, pullAmount, nightMode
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
    mossy_crypt: {
      stone: '#7A828E',
      stoneDark: '#525964',
      iron: '#3A414A',
      brass: '#C99B49',
      leather: '#5A3A22',
      moss: '#487A44',
      rune: '#00E5FF'
    },
    obsidian_forge: {
      stone: '#484D59',
      stoneDark: '#2E323C',
      iron: '#2A2F38',
      brass: '#B87B3B',
      leather: '#4B2E1E',
      moss: '#5C3D2E',
      rune: '#FF6B2B'
    },
    gilded_sanctum: {
      stone: '#9C968B',
      stoneDark: '#736D63',
      iron: '#454C56',
      brass: '#DFB154',
      leather: '#6D352B',
      moss: '#5C7B52',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const plinthW = 0.64;
  const plinthH = 0.12;
  const plinthD = 0.74;
  const pedestalW = 0.44;
  const pedestalH = 0.36;
  const pedestalD = 0.56;
  const slotWallT = 0.085;
  const slotDepth = pedestalH * 0.72;
  const pivotY = plinthH + pedestalH * 0.62;
  const shaftLen = leverHeight;
  const rShaft = 0.026;
  const rAxle = 0.058;
  const rGrip = 0.035;
  const rRivet = 0.011;
  const rGearOuter = 0.135;
  const rGearInner = 0.108;
  const rOrb = 0.072;
  const leverAngleRad = -0.60 + pullAmount * 1.20;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    plinthW, plinthH, plinthD,
    pedestalW, pedestalH, pedestalD,
    slotWallT, slotDepth, pivotY,
    shaftLen, rShaft, rAxle, rGrip, rRivet,
    rGearOuter, rGearInner, rOrb,
    leverAngleRad, smoothness
  });

  const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.85,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_aged_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_grip_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matMoss = makeMat('mat_stone_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0
  });
  const matRune = makeMat('mat_rune_crystal', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : (0.28 + pullAmount * 0.45),
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28 + pullAmount * 0.45,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_lever_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B49';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PULL', w * 0.5, h * 0.5, w - 44);
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    const pull = clamp(applied.pullAmount, 0.0, 1.0, 0.0);
    if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
    if (matByName.mat_stone_dark) matByName.mat_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.brass);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_stone_moss) matByName.mat_stone_moss.color.set(p.moss);
    if (matByName.mat_rune_crystal) {
      matByName.mat_rune_crystal.color.set(rCol);
      setDayEmissive(matByName.mat_rune_crystal, rCol, 0.28 + pull * 0.45);
      setNightEmissive(matByName.mat_rune_crystal, rCol, 1.45);
    }
    if (matByName.mat_lever_rune_decal) {
      setDayEmissive(matByName.mat_lever_rune_decal, rCol, 0.12);
      setNightEmissive(matByName.mat_lever_rune_decal, rCol, 0.72);
    }
  });

  // 1. Primary Stepped Stone Plinth & Hollow Slotted Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, 2, L.smoothness, 0.92)
  );
  const plinthMesh = markNamedPart(makeMesh('lever_base_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedestalGeo = makeRecessedPanel(
    L.pedestalW, L.pedestalH, L.pedestalD,
    L.slotWallT, L.slotDepth, 0.018,
    { upAxis: '+y' }
  );
  const pedestalMesh = markNamedPart(makeMesh('lever_pedestal', pedestalGeo, matStone));
  pedestalMesh.position.set(0, L.plinthH + L.pedestalH * 0.5 - 0.010, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  // 2. Corner Stone Buttresses, Forged Iron Clamps & Chunky Rivets
  const buttressGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.115, L.pedestalH * 0.62, 0.115, 0.014, 1, 2.4, 0.78)
  );
  const clampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.068, 0.044, 0.068, 0.008, 1, 2.6)
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const buttress = makeMesh(`lever_buttress_${tag}`, buttressGeo, matStoneDark);
      buttress.position.set(
        sx * (L.pedestalW * 0.5 + 0.018),
        L.plinthH + L.pedestalH * 0.28,
        sz * (L.pedestalD * 0.5 + 0.012)
      );
      buttress.rotation.y = (rand() - 0.5) * 0.05;
      animGroup.add(buttress);

      const clampBracket = makeMesh(`lever_clamp_${tag}`, clampGeo, matIron);
      clampBracket.position.set(
        sx * (L.pedestalW * 0.5 - 0.006),
        L.plinthH + L.pedestalH * 0.82,
        sz * (L.pedestalD * 0.5 - 0.006)
      );
      animGroup.add(clampBracket);

      const rivet = makeMesh(`lever_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.pedestalW * 0.5 + 0.022),
        L.plinthH + L.pedestalH * 0.82,
        sz * (L.pedestalD * 0.5 + 0.014)
      );
      animGroup.add(rivet);
    }
  }
  buttressGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();

  // 3. Asymmetric Moss/Stone Accent & Side Trunnion Bearings
  const mossGeo = makeFaceted(makeRoundedBox(0.14, 0.036, 0.12, 0.014, 1, 2.2, 0.85));
  const mossPatch = makeMesh('lever_moss_accent', mossGeo, matMoss);
  mossPatch.position.set(-L.plinthW * 0.34, L.plinthH + 0.008, L.plinthD * 0.34);
  mossPatch.rotation.set(0.03, 0.28, -0.04);
  animGroup.add(mossPatch);
  mossGeo.dispose();

  const bearingGeo = makeLatheProfile([
    [0, -0.024], [0.068, -0.024], [0.074, -0.012],
    [0.074, 0.016], [0.052, 0.028], [0, 0.028]
  ], 14);
  for (const sx of [-1, 1]) {
    const bearing = markNamedPart(makeMesh(`lever_bearing_${sx > 0 ? 'l' : 'r'}`, bearingGeo, matIron));
    bearing.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bearing.position.set(sx * (L.pedestalW * 0.5 + 0.008), L.pivotY, 0);
    animGroup.add(bearing);
  }
  bearingGeo.dispose();

  // 4. Front Escutcheon Plaque, Decal & Status Crystal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12, 0.078], [0.12, 0.078], [0.105, -0.072], [0, -0.098], [-0.105, -0.072]],
    0.026, 0.006, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('lever_front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.plinthH + L.pedestalH * 0.48, L.pedestalD * 0.5 + 0.008);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('lever_front_rune_decal', pedestalMesh, matRuneDecal, [0.19, 0.095], {
    face: '+z',
    offsetUV: [0, -0.005],
    surfaceOffset: 0.024,
    parent: animGroup
  });

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.068, 0.028, 0.010, 1, 2.5));
  const frontBezel = makeMesh('lever_status_bezel', bezelGeo, matBrass);
  frontBezel.position.set(0, L.plinthH + L.pedestalH * 0.84, L.pedestalD * 0.5 + 0.010);
  animGroup.add(frontBezel);
  bezelGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
  const statusGem = markNamedPart(makeMesh('lever_status_gem', statusGemGeo, matRune, false));
  statusGem.position.set(0, L.plinthH + L.pedestalH * 0.84, L.pedestalD * 0.5 + 0.024);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  // 5. Rear Mechanical Conduit & Tension Linkage (Back-3/4 Polish)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.16, 0.075, 0.012, 1, 2.5));
  const rearConduit = markNamedPart(makeMesh('lever_rear_conduit', rearBoxGeo, matIron));
  rearConduit.position.set(0, L.plinthH + L.pedestalH * 0.42, -L.pedestalD * 0.5 - 0.026);
  animGroup.add(rearConduit);
  rearBoxGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.095, 0.024, 0.006, 1, 2.6));
  const rearPlate = makeMesh('lever_rear_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.plinthH + L.pedestalH * 0.42, -L.pedestalD * 0.5 - 0.062);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  makeStrutBetween(
    'lever_rear_anchor_rod',
    [0, L.plinthH + L.pedestalH * 0.34, -L.pedestalD * 0.5 - 0.036],
    [0, L.plinthH * 0.55, -L.plinthD * 0.44],
    0.018, matIron, { embed: 0.014, parent: animGroup }
  );

  // 6. Optional Structure: Forged Ratchet Quadrant Guards & Side Counterweight Gear
  if (hasGearGuard) {
    const archPts = [
      [-0.21, 0.0], [-0.19, 0.10], [-0.12, 0.165],
      [0.0, 0.185], [0.12, 0.165], [0.19, 0.10], [0.21, 0.0]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      archPts, 0.028, 0.005, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const guard = markNamedPart(makeMesh(`lever_quadrant_${sx > 0 ? 'l' : 'r'}`, guardGeo, matIron));
      guard.position.set(sx * (L.pedestalW * 0.5 - L.slotWallT * 0.42), L.plinthH + L.pedestalH - 0.018, 0);
      animGroup.add(guard);
    }
    guardGeo.dispose();

    const gearPts = makeCogPoints(10, L.rGearOuter, L.rGearInner, 0.48);
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      gearPts, 0.034, 0.005, { axis: 'x', bevelSegments: 1 }
    ));
    const sideGear = markNamedPart(makeMesh('lever_side_gear', gearGeo, matBrass));
    sideGear.position.set(L.pedestalW * 0.5 + 0.044, L.pivotY, 0);
    animGroup.add(sideGear);
    gearGeo.dispose();

    for (const [sTag, sz] of [['f', 0.195], ['b', -0.195]]) {
      makeStrutBetween(
        `lever_stop_bar_${sTag}`,
        [-(L.pedestalW * 0.5 - L.slotWallT * 0.42), L.plinthH + L.pedestalH + 0.025, sz],
        [(L.pedestalW * 0.5 - L.slotWallT * 0.42), L.plinthH + L.pedestalH + 0.025, sz],
        0.012, matBrass, { embed: 0.012, parent: animGroup }
      );
    }
  }

  // 7. Zeroed Hinge Pivot & Articulated Lever Assembly
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [L.leverAngleRad, 0, 0] });

  const axleHalfW = L.pedestalW * 0.5 + (hasGearGuard ? 0.072 : 0.042);
  const axleGeo = makeLatheProfile([
    [0, -axleHalfW], [L.rAxle * 0.62, -axleHalfW], [L.rAxle * 0.62, -L.pedestalW * 0.34],
    [L.rAxle, -L.pedestalW * 0.28], [L.rAxle, L.pedestalW * 0.28],
    [L.rAxle * 0.62, L.pedestalW * 0.34], [L.rAxle * 0.62, axleHalfW], [0, axleHalfW]
  ], 16);
  const axleHub = markNamedPart(makeMesh('lever_axle_hub', axleGeo, matIron));
  axleHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(axleHub);
  axleGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.48, 0.01], [L.rShaft * 1.32, 0.09],
    [L.rShaft * 0.96, L.shaftLen * 0.42], [L.rShaft * 1.28, L.shaftLen * 0.46],
    [L.rShaft * 1.28, L.shaftLen * 0.51], [L.rShaft * 1.02, L.shaftLen * 0.54],
    [L.rShaft * 1.15, L.shaftLen * 0.96], [0, L.shaftLen]
  ], 14);
  const shaftMesh = markNamedPart(makeMesh('lever_shaft', shaftGeo, matIron));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, L.shaftLen * 0.54], [L.rGrip, L.shaftLen * 0.56],
    [L.rGrip * 1.06, L.shaftLen * 0.72], [L.rGrip, L.shaftLen * 0.88],
    [0, L.shaftLen * 0.90]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('lever_grip_wrap', gripGeo, matLeather));
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 1.36, 0], [L.rGrip * 1.44, 0.018],
    [L.rGrip * 1.36, 0.036], [0, 0.036]
  ], 14);
  const shaftCollar = makeMesh('lever_shaft_collar', collarGeo, matBrass);
  shaftCollar.position.set(0, L.shaftLen * 0.89, 0);
  leverOffset.add(shaftCollar);
  collarGeo.dispose();

  let topTipY = L.shaftLen + 0.08;

  if (handleStyle === 'arcane_orb') {
    const orbY = L.shaftLen + L.rOrb * 0.92;
    topTipY = orbY + L.rOrb;
    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
    const orbMesh = markNamedPart(makeMesh('lever_arcane_orb', orbGeo, matRune, false));
    orbMesh.position.set(0, orbY, 0);
    leverOffset.add(orbMesh);
    orbGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      makeStrutBetween(
        `lever_orb_prong_${i + 1}`,
        [cx * 0.032, L.shaftLen - 0.008, cz * 0.032],
        [cx * (L.rOrb * 0.96), orbY + 0.018, cz * (L.rOrb * 0.96)],
        [0.012, 0.008], matBrass, { embed: 0.008, parent: leverOffset }
      );
    }
  } else if (handleStyle === 'iron_tbar') {
    const barY = L.shaftLen + 0.022;
    topTipY = barY + 0.042;
    const tbarGeo = makeLatheProfile([
      [0, -0.175], [0.038, -0.175], [0.044, -0.155], [0.028, -0.132],
      [0.026, -0.045], [0.036, 0.0], [0.026, 0.045],
      [0.028, 0.132], [0.044, 0.155], [0.038, 0.175], [0, 0.175]
    ], 14);
    const tbarMesh = markNamedPart(makeMesh('lever_iron_tbar', tbarGeo, matBrass));
    tbarMesh.rotation.z = -Math.PI * 0.5;
    tbarMesh.position.set(0, barY, 0);
    leverOffset.add(tbarMesh);
    tbarGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
    const studMesh = markNamedPart(makeMesh('lever_tbar_stud', studGeo, matRune, false));
    studMesh.position.set(0, barY + 0.032, 0);
    leverOffset.add(studMesh);
    studGeo.dispose();
  } else {
    const headY = L.shaftLen + 0.048;
    topTipY = headY + 0.056;
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.105, 0.115, 0.018, 2, 2.5));
    const headMesh = markNamedPart(makeMesh('lever_hammer_head', headGeo, matIron));
    headMesh.position.set(0, headY, 0);
    leverOffset.add(headMesh);
    headGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.116, 0.126, 0.008, 1, 2.6));
    for (const sx of [-1, 1]) {
      const band = makeMesh(`lever_hammer_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matBrass);
      band.position.set(sx * 0.068, headY, 0);
      leverOffset.add(band);
    }
    bandGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
    for (const sz of [-1, 1]) {
      const core = makeMesh(`lever_hammer_rune_${sz > 0 ? 'f' : 'b'}`, coreGeo, matRune, false);
      core.position.set(0, headY, sz * 0.060);
      leverOffset.add(core);
    }
    coreGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, topTipY + 0.01, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.004, L.plinthD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.pedestalH * 0.52, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([plinthMesh, pedestalMesh], {
    name: 'col_lever_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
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