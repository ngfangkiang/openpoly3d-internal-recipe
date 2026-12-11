// Asset: dungeon_torch_sconce | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted medieval dungeon torch sconce with pullable secret-door lever hinge,
// removable wrought-iron flame cage & ash drip tray, and day/night volumetric flame.

export const meta = {
  id: 'dungeon_torch_sconce',
  name: 'Dungeon Torch Sconce',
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
  affordances: ['placeable_wall', 'interactive_lever', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'sconce', 'lamp', 'wall_light', 'lever', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the brazier flame for fire, spark, or smoke particle emitters',
    wall_mount: 'Rear wall-contact anchor flush against stone masonry',
    top_stack: 'Crown apex above the flame cage for status or arcane indicator VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_crypt', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torchHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.62,
      max: 1.02,
      step: 0.05
    },
    hasDripTrayAndCage: {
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
      label: 'Forged Iron Sconce',
      values: { colorway: 'forged_iron', accentColor: '', torchHeight: 0.80, hasDripTrayAndCage: true, pullAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Passage Torch',
      values: { colorway: 'forged_iron', accentColor: '', torchHeight: 0.62, hasDripTrayAndCage: false, pullAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Sconce',
      values: { colorway: 'gilded_crypt', accentColor: '', torchHeight: 1.02, hasDripTrayAndCage: true, pullAmount: 0.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Secret Lever (Night)',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', torchHeight: 0.85, hasDripTrayAndCage: true, pullAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Crypt Lever',
      values: { colorway: 'gilded_crypt', accentColor: '#FF3B6B', torchHeight: 0.90, hasDripTrayAndCage: false, pullAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_iron_gate',
    'stone_wall_brazier',
    'hanging_prison_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_crypt', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchHeight = clamp(options.torchHeight, 0.62, 1.02, 0.80);
  const hasDripTrayAndCage = options.hasDripTrayAndCage !== undefined ? Boolean(options.hasDripTrayAndCage) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torchHeight, hasDripTrayAndCage, pullAmount, nightMode, scale: scaleVal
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
    forged_iron:     { iron: '#3A414A', brass: '#D4A24C', stone: '#6E7682', wood: '#7A4E2A', leather: '#52341E', flame: '#FF9E2C', halo: '#FF6A1A', ember: '#D94814' },
    gilded_crypt:    { iron: '#443E3A', brass: '#E8BC52', stone: '#7C7872', wood: '#6A3F22', leather: '#4B2A1A', flame: '#FFB338', halo: '#FF7B24', ember: '#E05218' },
    arcane_obsidian: { iron: '#2C323E', brass: '#9AA8B8', stone: '#4E5666', wood: '#4D3B32', leather: '#332A38', flame: '#38E8FF', halo: '#00A8FF', ember: '#00C8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const stoneD = 0.024 * S;
  const plateD = 0.022 * S;
  const plateW = 0.24 * S;
  const plateH = 0.44 * S;
  const plateFrontZ = stoneD + plateD;
  const pivotY = -0.055 * S;
  const pivotZ = plateFrontZ + 0.042 * S;
  const armReachZ = 0.21 * S;
  const armRiseY = 0.055 * S;
  const shaftTotalH = torchHeight * S;
  const shaftBotLen = shaftTotalH * 0.44;
  const shaftTopY = shaftTotalH * 0.30;
  const rShaftBot = 0.024 * S;
  const rShaftTop = 0.036 * S;
  const brazierH = 0.145 * S;
  const rBrazierBot = 0.046 * S;
  const rBrazierTop = 0.098 * S;
  const flameBaseY = shaftTopY + brazierH * 0.78;
  const flameH = Math.max(0.18 * S, shaftTotalH * 0.28);
  const rFlame = 0.058 * S;
  const rCage = rBrazierTop + 0.022 * S;
  const cageTopY = flameBaseY + flameH * 0.76;
  const dripTrayY = -0.095 * S;
  const rDripTray = 0.105 * S;

  const L = strictLayout({
    S, stoneD, plateD, plateW, plateH, plateFrontZ,
    pivotY, pivotZ, armReachZ, armRiseY,
    shaftTotalH, shaftBotLen, shaftTopY, rShaftBot, rShaftTop,
    brazierH, rBrazierBot, rBrazierTop,
    flameBaseY, flameH, rFlame, rCage, cageTopY, dripTrayY, rDripTray,
    hasDripTrayAndCage
  });

  const matStone = makeMat('mat_sconce_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_sconce_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sconce_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_torch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matCoal = makeMat('mat_torch_coal', 'stone_mineral', {
    color: '#2A2322', roughness: 0.86, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: haloHex, roughness: 0.18, metalness: 0.0,
    transparent: true, opacity: 0.42, depthWrite: false,
    emissive: haloHex, emissiveIntensity: nightMode ? 1.25 : 0.50,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.50,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_sconce_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = flameHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.28);
    ctx2d.lineTo(cx + w * 0.18, cy + h * 0.06);
    ctx2d.lineTo(cx, cy + h * 0.28);
    ctx2d.lineTo(cx - w * 0.18, cy + h * 0.06);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = flameHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.34, metalness: 0.32,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.15,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_sconce_stone) matByName.mat_sconce_stone.color.set(p.stone);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_brass) matByName.mat_sconce_brass.color.set(p.brass);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_coal) {
      setDayEmissive(matByName.mat_torch_coal, eHex, 0.28);
      setNightEmissive(matByName.mat_torch_coal, eHex, 0.95);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.85);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.50);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.25);
    }
    if (matByName.mat_sconce_crest_decal) {
      setDayEmissive(matByName.mat_sconce_crest_decal, fHex, 0.15);
      setNightEmissive(matByName.mat_sconce_crest_decal, fHex, 0.85);
    }
  });

  // ---- Primary: Wall Stone Plinth & Forged Gothic Shield Backplate ----
  const backplateGroup = makeGroup('sconce_backplate_group');
  animGroup.add(backplateGroup);

  const stonePts = [
    [0, L.plateH * 0.56],
    [L.plateW * 0.48, L.plateH * 0.42],
    [L.plateW * 0.58, L.plateH * 0.12],
    [L.plateW * 0.50, -L.plateH * 0.30],
    [0, -L.plateH * 0.56],
    [-L.plateW * 0.50, -L.plateH * 0.30],
    [-L.plateW * 0.58, L.plateH * 0.12],
    [-L.plateW * 0.48, L.plateH * 0.42]
  ];
  const stoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stonePts, L.stoneD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const stonePlinth = markNamedPart(makeMesh('sconce_stone_plinth', stoneGeo, matStone));
  stonePlinth.position.set(0, 0, L.stoneD * 0.5);
  backplateGroup.add(stonePlinth);
  stoneGeo.dispose();

  const shieldPts = [
    [0, L.plateH * 0.50],
    [L.plateW * 0.42, L.plateH * 0.36],
    [L.plateW * 0.50, L.plateH * 0.08],
    [L.plateW * 0.40, -L.plateH * 0.28],
    [0, -L.plateH * 0.48],
    [-L.plateW * 0.40, -L.plateH * 0.28],
    [-L.plateW * 0.50, L.plateH * 0.08],
    [-L.plateW * 0.42, L.plateH * 0.36]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.plateD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('sconce_backplate', shieldGeo, matIron));
  backplateMesh.position.set(0, 0, L.stoneD + L.plateD * 0.5);
  backplateGroup.add(backplateMesh);
  shieldGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.018 * S, 6)));
  boltGeo.rotateX(Math.PI * 0.5);
  const boltCoords = [
    [-L.plateW * 0.32, L.plateH * 0.26],
    [L.plateW * 0.32, L.plateH * 0.26],
    [-L.plateW * 0.28, -L.plateH * 0.24],
    [L.plateW * 0.28, -L.plateH * 0.24]
  ];
  for (const [bIdx, [bx, by]] of boltCoords.entries()) {
    const bolt = makeMesh(`sconce_bolt_${bIdx + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, by, L.plateFrontZ + 0.005 * S);
    backplateGroup.add(bolt);
  }
  boltGeo.dispose();

  const finialTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0.008 * S], [0.016 * S, 0.028 * S], [0.028 * S, 0.056 * S], [0.010 * S, 0.095 * S], [0, 0.125 * S]
  ], 10));
  const finialTop = markNamedPart(makeMesh('sconce_finial_top', finialTopGeo, matBrass));
  finialTop.position.set(0, L.plateH * 0.46, L.stoneD + L.plateD * 0.48);
  backplateGroup.add(finialTop);
  finialTopGeo.dispose();

  const pendantGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.095 * S], [0.018 * S, -0.055 * S], [0.024 * S, -0.025 * S], [0.015 * S, 0], [0, 0.012 * S]
  ], 10));
  const pendantBot = markNamedPart(makeMesh('sconce_pendant_bot', pendantGeo, matBrass));
  pendantBot.position.set(0, -L.plateH * 0.45, L.stoneD + L.plateD * 0.48);
  backplateGroup.add(pendantBot);
  pendantGeo.dispose();

  mountSurfaceDecal('sconce_crest_decal', backplateMesh, matCrestDecal, [0.105 * S, 0.105 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: backplateGroup
  });

  // Trunnion Hinge Cheeks & Transverse Axle Pin
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.072 * S, 0.006 * S, 2, 2.5));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`sconce_trunnion_${sideTag}`, cheekGeo, matIron);
    cheek.position.set(sx * 0.036 * S, L.pivotY, L.plateFrontZ + 0.024 * S);
    backplateGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.108 * S, 10);
  axleGeo.rotateZ(Math.PI * 0.5);
  const axlePin = markNamedPart(makeMesh('sconce_axle_pin', axleGeo, matBrass));
  axlePin.position.set(0, L.pivotY, L.pivotZ);
  backplateGroup.add(axlePin);
  axleGeo.dispose();

  if (L.hasDripTrayAndCage) {
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const scrollPts = [
        [sx * (L.plateW * 0.38), L.plateH * 0.12, L.stoneD + L.plateD * 0.45],
        [sx * (L.plateW * 0.62), L.plateH * 0.22, L.stoneD + L.plateD * 0.65],
        [sx * (L.plateW * 0.66), L.plateH * 0.02, L.stoneD + L.plateD * 0.72],
        [sx * (L.plateW * 0.52), -L.plateH * 0.14, L.stoneD + L.plateD * 0.62],
        [sx * (L.plateW * 0.34), -L.plateH * 0.18, L.stoneD + L.plateD * 0.45]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.009 * S], 16, 8, {
        profile: 'rect', aspect: 0.75, capEnds: true
      });
      const scrollMesh = makeMesh(`sconce_scroll_${sideTag}`, scrollGeo, matIron);
      backplateGroup.add(scrollMesh);
      scrollGeo.dispose();
    }
  }

  // ---- Articulated Lever Assembly (Zeroed Rest Pose + Offset Sink) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullAmount * 0.42, 0, 0] });

  const armPts = [
    [0, 0, -0.010 * S],
    [0, -0.018 * S, L.armReachZ * 0.35],
    [0, L.armRiseY * 0.45, L.armReachZ * 0.72],
    [0, L.armRiseY, L.armReachZ]
  ];
  const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.017 * S, 0.016 * S, 0.018 * S], 16, 8, {
    profile: 'rect', aspect: 1.15, capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('torch_bracket_arm', armGeo, matIron));
  leverOffset.add(armMesh);
  armGeo.dispose();

  makeStrutBetween(
    'torch_arm_brace',
    [0, -0.032 * S, 0.012 * S],
    [0, L.armRiseY * 0.85, L.armReachZ * 0.88],
    [0.011 * S, 0.010 * S],
    matIron,
    { embed: 0.014 * S, radialSeg: 8, parent: leverOffset }
  );

  const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [L.rShaftTop + 0.016 * S, -0.028 * S],
    [L.rShaftTop + 0.020 * S, 0],
    [L.rShaftTop + 0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 14));
  const clampCollar = markNamedPart(makeMesh('torch_clamp_collar', clampGeo, matIron));
  clampCollar.position.set(0, L.armRiseY, L.armReachZ);
  leverOffset.add(clampCollar);
  clampGeo.dispose();

  const clampRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cr = makeMesh(`torch_clamp_rivet_${sideTag}`, clampRivetGeo, matBrass);
    cr.position.set(sx * (L.rShaftTop + 0.018 * S), L.armRiseY, L.armReachZ);
    leverOffset.add(cr);
  }
  clampRivetGeo.dispose();

  // ---- Tilted Torch Sub-Assembly ----
  const torchTiltOffset = makeOffsetGroup(leverOffset, 'torch_tilt_offset', {
    rot: [0.16, 0, 0],
    pos: [0, L.armRiseY, L.armReachZ]
  });

  const shaftGeo = makeLatheProfile([
    [0, -L.shaftBotLen],
    [L.rShaftBot * 0.85, -L.shaftBotLen + 0.015 * S],
    [L.rShaftBot, -L.shaftBotLen * 0.55],
    [L.rShaftBot * 1.18, 0],
    [L.rShaftTop * 0.94, L.shaftTopY * 0.65],
    [L.rShaftTop, L.shaftTopY],
    [0, L.shaftTopY + 0.012 * S]
  ], 14);
  const shaftMesh = markNamedPart(makeMesh('torch_shaft', shaftGeo, matWood));
  torchTiltOffset.add(shaftMesh);
  shaftGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.shaftBotLen - 0.075 * S],
    [0.016 * S, -L.shaftBotLen - 0.042 * S],
    [L.rShaftBot * 1.18, -L.shaftBotLen - 0.008 * S],
    [L.rShaftBot * 1.10, -L.shaftBotLen + 0.028 * S],
    [0, -L.shaftBotLen + 0.028 * S]
  ], 12));
  const pommelCap = markNamedPart(makeMesh('torch_pommel_cap', pommelGeo, matBrass));
  torchTiltOffset.add(pommelCap);
  pommelGeo.dispose();

  const gripGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y + L.shaftBotLen) / (L.shaftBotLen + L.shaftTopY);
      return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * Math.max(0, Math.min(1, t));
    },
    -L.shaftBotLen * 0.65,
    -L.shaftBotLen * 0.10,
    { turns: 4.5, samples: 48, thickness: 0.007 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const leatherGrip = markNamedPart(makeMesh('torch_leather_grip', gripGeo, matLeather));
  torchTiltOffset.add(leatherGrip);
  gripGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTopY - 0.028 * S],
    [L.rBrazierBot * 1.08, L.shaftTopY - 0.022 * S],
    [L.rBrazierBot * 1.24, L.shaftTopY],
    [L.rBrazierBot * 1.05, L.shaftTopY + 0.024 * S],
    [0, L.shaftTopY + 0.024 * S]
  ], 14));
  const brazierCollar = markNamedPart(makeMesh('torch_brazier_collar', collarRingGeo, matBrass));
  torchTiltOffset.add(brazierCollar);
  collarRingGeo.dispose();

  const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTopY + 0.008 * S],
    [L.rBrazierBot, L.shaftTopY + 0.015 * S],
    [L.rBrazierBot * 1.38, L.shaftTopY + L.brazierH * 0.36],
    [L.rBrazierTop * 0.96, L.shaftTopY + L.brazierH * 0.82],
    [L.rBrazierTop * 1.08, L.shaftTopY + L.brazierH * 0.94],
    [L.rBrazierTop * 1.02, L.shaftTopY + L.brazierH],
    [L.rBrazierTop * 0.78, L.shaftTopY + L.brazierH],
    [L.rBrazierTop * 0.68, L.shaftTopY + L.brazierH * 0.56],
    [0, L.shaftTopY + L.brazierH * 0.48]
  ], 16));
  const brazierCup = markNamedPart(makeMesh('torch_brazier_cup', brazierGeo, matIron));
  torchTiltOffset.add(brazierCup);
  brazierGeo.dispose();

  // ---- Ember Bed & Stylized Volumetric Flame ----
  const coalGeo = makeSmoothBlob(L.rBrazierTop * 0.62, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 19
  });
  const coalMesh = markNamedPart(makeMesh('torch_ember_bed', coalGeo, matCoal));
  coalMesh.position.set(0, L.shaftTopY + L.brazierH * 0.82, 0);
  torchTiltOffset.add(coalMesh);
  coalGeo.dispose();

  const emberChunkGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
  const emberCoords = [
    [-0.036, 0.018, 0.022],
    [0.034, 0.020, 0.018],
    [0.012, 0.024, -0.032],
    [-0.022, 0.016, -0.024]
  ];
  for (const [eIdx, [ex, ey, ez]] of emberCoords.entries()) {
    const chunk = makeMesh(`torch_ember_chunk_${eIdx + 1}`, emberChunkGeo, matCoal, false);
    chunk.position.set(ex * S, L.shaftTopY + L.brazierH * 0.84 + ey * S, ez * S);
    chunk.rotation.set(0.4 * eIdx, 0.9 * eIdx, 0.3 * eIdx);
    torchTiltOffset.add(chunk);
  }
  emberChunkGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, L.flameH * 0.12],
    [L.rFlame, L.flameH * 0.34],
    [L.rFlame * 0.76, L.flameH * 0.62],
    [L.rFlame * 0.32, L.flameH * 0.84],
    [0, L.flameH]
  ], 14);
  const flamePair = makeVolumetricShellPair('torch_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.72,
    gltfSafeOpaqueCore: true,
    orderBase: 4
  });
  flamePair.group.position.set(0, L.flameBaseY, 0);
  markNamedPart(flamePair.group);
  torchTiltOffset.add(flamePair.group);
  flameGeo.dispose();

  const lickGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.42, L.flameH * 0.18],
    [L.rFlame * 0.34, L.flameH * 0.45],
    [0, L.flameH * 0.66]
  ], 10);
  for (const [sideTag, sx, sz] of [['l', 1, 0.014], ['r', -1, -0.012]]) {
    const lick = makeMesh(`torch_flame_lick_${sideTag}`, lickGeo, matFlameCore, false);
    lick.position.set(sx * L.rFlame * 0.46, L.flameBaseY + L.flameH * 0.08, sz * S);
    lick.rotation.set((rand() - 0.5) * 0.14, 0, -sx * (0.22 + rand() * 0.08));
    torchTiltOffset.add(lick);
  }
  lickGeo.dispose();

  // ---- Optional Structure: Flame Guard Cage & Suspended Ash Drip Tray ----
  if (L.hasDripTrayAndCage) {
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rBrazierTop * 0.88), L.shaftTopY + L.brazierH * 0.75, sa * (L.rBrazierTop * 0.88)],
        [ca * (L.rCage * 1.06), L.shaftTopY + L.brazierH * 1.15, sa * (L.rCage * 1.06)],
        [ca * L.rCage, L.cageTopY - 0.04 * S, sa * L.rCage],
        [ca * (L.rCage * 0.82), L.cageTopY, sa * (L.rCage * 0.82)]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.008 * S], 12, 8, {
        profile: 'rect', aspect: 0.85, capEnds: true
      });
      const ribMesh = makeMesh(`torch_cage_rib_${i + 1}`, ribGeo, matIron);
      torchTiltOffset.add(ribMesh);
      ribGeo.dispose();
    }

    const crownGeo = new THREE.TorusGeometry(L.rCage * 0.82, 0.009 * S, 8, 20);
    crownGeo.rotateX(Math.PI * 0.5);
    const crownRing = markNamedPart(makeMesh('torch_cage_crown', crownGeo, matBrass));
    crownRing.position.set(0, L.cageTopY, 0);
    torchTiltOffset.add(crownRing);
    crownGeo.dispose();

    const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.dripTrayY - 0.018 * S],
      [L.rDripTray * 0.45, L.dripTrayY - 0.014 * S],
      [L.rDripTray, L.dripTrayY + 0.014 * S],
      [L.rDripTray * 0.92, L.dripTrayY + 0.020 * S],
      [L.rDripTray * 0.40, L.dripTrayY],
      [0, L.dripTrayY - 0.004 * S]
    ], 16));
    const dripTray = markNamedPart(makeMesh('torch_drip_tray', trayGeo, matIron));
    torchTiltOffset.add(dripTray);
    trayGeo.dispose();

    const trayFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.dripTrayY - 0.052 * S],
      [0.014 * S, L.dripTrayY - 0.032 * S],
      [0.018 * S, L.dripTrayY - 0.014 * S],
      [0, L.dripTrayY - 0.010 * S]
    ], 10));
    const trayFinial = makeMesh('torch_tray_finial', trayFinialGeo, matBrass);
    torchTiltOffset.add(trayFinial);
    trayFinialGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `torch_tray_chain_${sideTag}`,
        [sx * (L.rBrazierBot * 0.95), L.shaftTopY + 0.010 * S, 0],
        [sx * (L.rDripTray * 0.82), L.dripTrayY + 0.012 * S, 0],
        [0.007 * S, 0.007 * S],
        matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: torchTiltOffset }
      );
    }
  }

  // ---- Sockets & Colliders ----
  addSocket('vfx_emitter', torchTiltOffset, [0, L.flameBaseY + L.flameH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: []
  });
  addSocket('top_stack', torchTiltOffset, [0, L.flameBaseY + L.flameH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(backplateGroup, {
    name: 'col_sconce_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_torch_lever',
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