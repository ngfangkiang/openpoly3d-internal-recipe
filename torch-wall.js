// Asset: torch_wall | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back (+Z forward)
// Sconced forged-iron wall bracket with hinged tilt arm, hardwood shaft, brass cage & layered flame core

export const meta = {
  id: 'torch_wall',
  name: 'Dungeon Wall Torch Sconce',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'interactable_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'sconce', 'lamp', 'lighting', 'wall', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside brazier basket for custom fire VFX or magical orb attachment',
    slot_1: 'Lower bracket ring hook for hanging keys, lanterns, or small dungeon props',
    top_stack: 'Upper rim of torch cage for status icons or floating spell indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_amber',
      options: ['forged_amber', 'arcane_cyan', 'gilded_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shaftLength: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.46,
      max: 0.86,
      step: 0.04
    },
    hasCageAndChain: {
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
      label: 'Forged Dungeon Sconce',
      values: { colorway: 'forged_amber', accentColor: '', shaftLength: 0.64, hasCageAndChain: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tunnel Torch',
      values: { colorway: 'forged_amber', accentColor: '', shaftLength: 0.46, hasCageAndChain: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Brazier Torch',
      values: { colorway: 'gilded_crimson', accentColor: '', shaftLength: 0.86, hasCageAndChain: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Soulfire Sconce (Lit)',
      values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', shaftLength: 0.68, hasCageAndChain: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Royal Wall Torch',
      values: { colorway: 'gilded_crimson', accentColor: '#FF3B6B', shaftLength: 0.76, hasCageAndChain: false, openAmount: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'iron_chandelier_hanging',
    'dungeon_lever_switch',
    'stone_brazier_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_amber', 'arcane_cyan', 'gilded_crimson'], 'forged_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shaftLength = clamp(options.shaftLength, 0.46, 0.86, 0.64);
  const hasCageAndChain = options.hasCageAndChain !== undefined ? Boolean(options.hasCageAndChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shaftLength, hasCageAndChain, openAmount, nightMode, scale: scaleVal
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
    forged_amber: {
      stone: '#6D7582',
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#8C5832',
      leather: '#5A3A22',
      coal: '#2B2320',
      flameOuter: '#FF9E2C',
      flameInner: '#FFF6E5'
    },
    arcane_cyan: {
      stone: '#525964',
      iron: '#2E3440',
      brass: '#9FB1C4',
      wood: '#5C4433',
      leather: '#3B2D38',
      coal: '#1E2832',
      flameOuter: '#00E5FF',
      flameInner: '#EEF5FB'
    },
    gilded_crimson: {
      stone: '#7A726E',
      iron: '#423632',
      brass: '#E5B54F',
      wood: '#6E3B24',
      leather: '#4E2722',
      coal: '#2D1E1E',
      flameOuter: '#FF3B6B',
      flameInner: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_amber;
  const flameHex = resolveHex(accentColor, pal.flameOuter);

  const S = scaleVal;
  const plateW = 0.24 * S;
  const plateH = 0.46 * S;
  const plateD = 0.044 * S;
  const bossW = 0.14 * S;
  const bossH = 0.22 * S;
  const bossD = 0.036 * S;
  const hingeY = 0.015 * S;
  const hingeZ = plateD + bossD - 0.008 * S;
  const armReachZ = 0.18 * S;
  const armRiseY = 0.045 * S;
  const collarZ = armReachZ;
  const collarY = armRiseY;
  const baseTiltRad = 0.34;
  const pullTiltRad = openAmount * 0.38;
  const shaftH = shaftLength * S;
  const shaftBotOffset = -0.22 * S;
  const shaftTopOffset = shaftH + shaftBotOffset;
  const rShaftBot = 0.022 * S;
  const rShaftMid = 0.032 * S;
  const rShaftTop = 0.046 * S;
  const rCupBot = 0.048 * S;
  const rCupTop = 0.088 * S;
  const cupH = 0.12 * S;
  const rFlameOuter = 0.064 * S;
  const flameH = 0.21 * S;

  const L = strictLayout({
    S,
    plateW,
    plateH,
    plateD,
    bossW,
    bossH,
    bossD,
    hingeY,
    hingeZ,
    armReachZ,
    armRiseY,
    collarZ,
    collarY,
    baseTiltRad,
    pullTiltRad,
    shaftH,
    shaftBotOffset,
    shaftTopOffset,
    rShaftBot,
    rShaftMid,
    rShaftTop,
    rCupBot,
    rCupTop,
    cupH,
    rFlameOuter,
    flameH,
    hasCageAndChain,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_sconce_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_sconce_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sconce_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_torch_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matCoal = makeMat('mat_torch_coal', 'primary_surface', {
    color: pal.coal,
    roughness: 0.86,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.45 : 0.14,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_flame_inner', 'emissive_core', {
    color: pal.flameInner,
    roughness: 0.10,
    metalness: 0.05,
    emissive: pal.flameInner,
    emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: pal.flameInner,
    dayEmissiveIntensity: 0.55,
    nightEmissive: pal.flameInner,
    nightEmissiveIntensity: 1.85
  });

  registerMaterialEffect(matFlameOuter, {
    pulseHz: 2.2,
    pulseAmpRange: [0.88, 1.16]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_amber;
    const fHex = rHex(applied.accentColor, p.flameOuter);
    if (matByName.mat_sconce_stone) matByName.mat_sconce_stone.color.set(p.stone);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_brass) matByName.mat_sconce_brass.color.set(p.brass);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_coal) {
      matByName.mat_torch_coal.color.set(p.coal);
      setDayEmissive(matByName.mat_torch_coal, fHex, 0.14);
      setNightEmissive(matByName.mat_torch_coal, fHex, 0.45);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.42);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.55);
    }
    if (matByName.mat_flame_inner) {
      matByName.mat_flame_inner.color.set(p.flameInner);
      setDayEmissive(matByName.mat_flame_inner, p.flameInner, 0.55);
      setNightEmissive(matByName.mat_flame_inner, p.flameInner, 1.85);
    }
    if (matByName.mat_sconce_rune_decal) {
      setDayEmissive(matByName.mat_sconce_rune_decal, fHex, 0.16);
      setNightEmissive(matByName.mat_sconce_rune_decal, fHex, 1.15);
    }
  });

  // 1. Wall Escutcheon Backplate (front face +Z, back flush at Z = 0)
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const shieldPts = [
    [0, hh],
    [hw * 0.82, hh * 0.78],
    [hw, hh * 0.25],
    [hw * 0.88, -hh * 0.45],
    [hw * 0.52, -hh * 0.84],
    [0, -hh],
    [-hw * 0.52, -hh * 0.84],
    [-hw * 0.88, -hh * 0.45],
    [-hw, hh * 0.25],
    [-hw * 0.82, hh * 0.78]
  ];
  const backplateGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(shieldPts, L.plateD, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    })
  );
  const backplateMesh = markNamedPart(makeMesh('sconce_wall_plate', backplateGeo, matStone));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  // Iron perimeter frame band stepped proud in Z and inset in X/Y to prevent coplanar faces
  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plateW * 0.78, L.plateH * 0.76, 0.022 * S, 0.026 * S, 0.012 * S, 0.005 * S, {
      upAxis: '+z'
    })
  );
  const frameMesh = markNamedPart(makeMesh('sconce_iron_frame', frameGeo, matIron));
  frameMesh.position.set(0, 0, L.plateD + 0.005 * S);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Central Hinge Boss Block anchored on the frame
  const bossGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bossW, L.bossH, L.bossD, 0.010 * S, {
      segments: 2,
      smoothness: L.smoothness,
      taper: 0.92
    })
  );
  const bossMesh = markNamedPart(makeMesh('sconce_hinge_boss', bossGeo, matIron));
  bossMesh.position.set(0, L.hingeY, L.plateD + L.bossD * 0.5 - 0.004 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  // Upper Crest Rune Medallion Decal on the upper backplate face
  const matRuneDecal = makeCanvasDecal('mat_sconce_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = flameHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.68, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.32, h * 0.50);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IGNIS', w * 0.5, h * 0.52, w * 0.52);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.25,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  mountSurfaceDecal('sconce_crest_decal', frameMesh, matRuneDecal, [0.088 * S, 0.088 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.125 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4 Chunky 1.5x Domed Brass Corner Rivets on the wall plate
  const rRivet = 0.014 * S;
  const rivetGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, 0],
        [rRivet, 0],
        [rRivet * 0.92, rRivet * 0.45],
        [rRivet * 0.52, rRivet * 0.82],
        [0, rRivet * 0.95]
      ],
      10
    )
  );
  const rivetCoords = [
    ['tl', -L.plateW * 0.30, L.plateH * 0.31],
    ['tr', L.plateW * 0.30, L.plateH * 0.31],
    ['bl', -L.plateW * 0.28, -L.plateH * 0.29],
    ['br', L.plateW * 0.28, -L.plateH * 0.29]
  ];
  for (const [tag, rx, ry] of rivetCoords) {
    const riv = makeMesh(`sconce_rivet_${tag}`, rivetGeo, matBrass);
    riv.rotation.x = Math.PI * 0.5;
    riv.position.set(rx, ry, L.plateD + 0.008 * S);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  // Horizontal Hinge Pin & Side Trunnion Cheeks on Boss
  const pinLen = L.bossW + 0.032 * S;
  const rPin = 0.014 * S;
  const pinGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, -pinLen * 0.5],
        [rPin, -pinLen * 0.5],
        [rPin, pinLen * 0.5],
        [0, pinLen * 0.5]
      ],
      10
    )
  );
  const hingePin = markNamedPart(makeMesh('sconce_hinge_pin', pinGeo, matBrass));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // Lower Pull-Ring & Anchor Lug under the Boss
  const lugGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.044 * S, 0.048 * S, 0.038 * S, 0.008 * S, { segments: 2, smoothness: L.smoothness })
  );
  const lugMesh = makeMesh('sconce_bottom_lug', lugGeo, matIron);
  lugMesh.position.set(0, -L.plateH * 0.30, L.plateD + 0.012 * S);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const ringPts = [];
  const ringSegs = 12;
  const rTieRing = 0.034 * S;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    ringPts.push([Math.cos(a) * rTieRing, Math.sin(a) * rTieRing, 0]);
  }
  const tieRingGeo = makeTaperedTube(ringPts, 0.0075 * S, 16, 8, { closed: true });
  const tieRingMesh = markNamedPart(makeMesh('sconce_tie_ring', tieRingGeo, matBrass));
  tieRingMesh.position.set(0, -L.plateH * 0.30 - rTieRing * 0.85, L.plateD + 0.024 * S);
  animGroup.add(tieRingMesh);
  tieRingGeo.dispose();

  // 2. Articulated Lever Pivot (Zeroed Rest Pose; secret wall-torch lever action tilts forward +X)
  const leverPivot = markNamedPart(
    mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
      role: 'lever_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 35] },
      defaultOpenRatio: openAmount
    })
  );
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [L.pullTiltRad, 0, 0]
  });

  // Curved Sconce Arm reaching from hinge out to torch collar
  const armCurvePts = [
    [0, -0.012 * S, -0.012 * S],
    [0, 0.005 * S, L.armReachZ * 0.45],
    [0, L.collarY, L.collarZ]
  ];
  const armGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(armCurvePts, [0.022 * S, 0.019 * S, 0.024 * S], 10, 8, {
      profile: 'rect',
      aspect: 1.25,
      normalHint: [0, 1, 0]
    })
  );
  const armMesh = markNamedPart(makeMesh('sconce_support_arm', armGeo, matIron));
  leverOffset.add(armMesh);
  armGeo.dispose();

  // Under-arm diagonal scroll gusset brace
  makeStrutBetween(
    'sconce_arm_gusset',
    [0, -0.068 * S, -0.008 * S],
    [0, L.collarY - 0.018 * S, L.collarZ * 0.82],
    [0.013 * S, 0.011 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 8, parent: leverOffset }
  );

  // Tilted Torch Holder Frame (angled outward at baseTiltRad so flame clears the wall)
  const torchHolder = makeOffsetGroup(leverOffset, 'torch_tilt_holder', {
    rot: [L.baseTiltRad, 0, 0],
    pos: [0, L.collarY, L.collarZ]
  });

  // Iron Clasp Collar gripping the torch mid-shaft
  const rCollarOuter = L.rShaftMid + 0.016 * S;
  const collarH = 0.068 * S;
  const collarGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, -collarH * 0.5],
        [rCollarOuter * 0.92, -collarH * 0.5],
        [rCollarOuter, -collarH * 0.25],
        [rCollarOuter * 1.05, 0],
        [rCollarOuter, collarH * 0.25],
        [rCollarOuter * 0.92, collarH * 0.5],
        [0, collarH * 0.5]
      ],
      12
    )
  );
  const collarMesh = markNamedPart(makeMesh('torch_clasp_collar', collarGeo, matBrass));
  torchHolder.add(collarMesh);
  collarGeo.dispose();

  // 3. Tapered Hardwood Torch Shaft & Iron Pommel Cap
  const shaftGeo = makeLatheProfile(
    [
      [0, L.shaftBotOffset],
      [L.rShaftBot * 0.75, L.shaftBotOffset],
      [L.rShaftBot, L.shaftBotOffset + 0.025 * S],
      [L.rShaftMid * 0.95, 0],
      [L.rShaftMid * 1.08, L.shaftTopOffset * 0.52],
      [L.rShaftTop, L.shaftTopOffset],
      [0, L.shaftTopOffset]
    ],
    12
  );
  const shaftMesh = markNamedPart(makeMesh('torch_wood_shaft', shaftGeo, matWood));
  torchHolder.add(shaftMesh);
  shaftGeo.dispose();

  // Leather Grip Bands wrapped around the shaft
  const gripBandYList = [-0.11 * S, 0.09 * S];
  for (const [bIdx, by] of gripBandYList.entries()) {
    const rBand = (by < 0 ? L.rShaftBot * 1.18 : L.rShaftMid * 1.10) + 0.006 * S;
    const bandH = 0.044 * S;
    const bandGeo = makeLatheProfile(
      [
        [0, -bandH * 0.5],
        [rBand, -bandH * 0.5],
        [rBand * 1.04, 0],
        [rBand, bandH * 0.5],
        [0, bandH * 0.5]
      ],
      12
    );
    const bandMesh = makeMesh(`torch_leather_wrap_${bIdx + 1}`, bandGeo, matLeather);
    bandMesh.position.set(0, by, 0);
    torchHolder.add(bandMesh);
    bandGeo.dispose();
  }

  // Bottom Iron Tail Pommel Spike
  const pommelH = 0.056 * S;
  const rPommel = L.rShaftBot + 0.008 * S;
  const pommelGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, -pommelH],
        [rPommel * 0.42, -pommelH * 0.65],
        [rPommel, -0.008 * S],
        [rPommel * 0.92, 0.014 * S],
        [0, 0.014 * S]
      ],
      10
    )
  );
  const pommelMesh = markNamedPart(makeMesh('torch_bottom_pommel', pommelGeo, matIron));
  pommelMesh.position.set(0, L.shaftBotOffset, 0);
  torchHolder.add(pommelMesh);
  pommelGeo.dispose();

  // 4. Forged Brazier Fuel Cup & Pitch/Ember Bed
  const cupBaseY = L.shaftTopOffset - 0.014 * S;
  const cupGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, 0],
        [L.rCupBot * 0.85, 0],
        [L.rCupBot, L.cupH * 0.22],
        [L.rCupTop * 0.88, L.cupH * 0.68],
        [L.rCupTop, L.cupH * 0.90],
        [L.rCupTop * 1.04, L.cupH],
        [0, L.cupH]
      ],
      12
    )
  );
  const cupMesh = markNamedPart(makeMesh('torch_brazier_cup', cupGeo, matIron));
  cupMesh.position.set(0, cupBaseY, 0);
  torchHolder.add(cupMesh);
  cupGeo.dispose();

  // Upper Brass Rim Ring around the Brazier Cup
  const rimY = cupBaseY + L.cupH;
  const rimBandGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, -0.012 * S],
        [L.rCupTop + 0.009 * S, -0.012 * S],
        [L.rCupTop + 0.012 * S, 0],
        [L.rCupTop + 0.009 * S, 0.012 * S],
        [0, 0.012 * S]
      ],
      12
    )
  );
  const rimBandMesh = markNamedPart(makeMesh('torch_brazier_rim', rimBandGeo, matBrass));
  rimBandMesh.position.set(0, rimY - 0.006 * S, 0);
  torchHolder.add(rimBandMesh);
  rimBandGeo.dispose();

  // Glowing Pitch & Charcoal Fuel Mound inside the Brazier
  const coalGeo = makeSmoothBlob(L.rCupTop * 0.78, {
    wSeg: 10,
    hSeg: 8,
    amp: 0.12,
    freq: 3.2,
    scaleX: 1.0,
    scaleY: 0.52,
    scaleZ: 1.0,
    seed: 19
  });
  const coalMesh = markNamedPart(makeMesh('torch_ember_bed', coalGeo, matCoal));
  coalMesh.position.set(0, rimY + 0.008 * S, 0);
  torchHolder.add(coalMesh);
  coalGeo.dispose();

  // 5. Optional Brazier Cage Bars, Crown Ring & Swinging Chain (Structure Knob)
  const cageTopY = rimY + 0.088 * S;
  if (L.hasCageAndChain) {
    const rCageTop = L.rCupTop * 1.14;
    const cageAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (const [cIdx, ang] of cageAngles.entries()) {
      const bx0 = Math.cos(ang) * (L.rCupBot * 0.92);
      const bz0 = Math.sin(ang) * (L.rCupBot * 0.92);
      const bx1 = Math.cos(ang) * rCageTop;
      const bz1 = Math.sin(ang) * rCageTop;
      const ribPts = [
        [bx0, cupBaseY + 0.012 * S, bz0],
        [bx1 * 1.05, rimY + 0.025 * S, bz1 * 1.05],
        [bx1 * 0.88, cageTopY, bz1 * 0.88]
      ];
      const ribGeo = bakeConvexEdgeHighlight(
        makeTaperedTube(ribPts, [0.0085 * S, 0.010 * S, 0.008 * S], 8, 6)
      );
      const ribMesh = makeMesh(`torch_cage_rib_${cIdx + 1}`, ribGeo, matIron);
      torchHolder.add(ribMesh);
      ribGeo.dispose();
    }

    const crownPts = [];
    const rCrown = rCageTop * 0.88;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      crownPts.push([Math.cos(a) * rCrown, cageTopY, Math.sin(a) * rCrown]);
    }
    const crownGeo = bakeConvexEdgeHighlight(
      makeTaperedTube(crownPts, 0.0085 * S, 16, 6, { closed: true })
    );
    const crownMesh = markNamedPart(makeMesh('torch_cage_crown', crownGeo, matBrass));
    torchHolder.add(crownMesh);
    crownGeo.dispose();

    // Swinging Retention Strut / Chain from Collar to Lower Shaft
    makeStrutBetween(
      'torch_retention_chain',
      [0, -0.018 * S, rCollarOuter * 0.85],
      [0, L.shaftBotOffset + 0.015 * S, L.rShaftBot * 0.90],
      [0.0075 * S, 0.0075 * S],
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: torchHolder }
    );
  }

  // 6. Stylized Sculpted Tear-Drop Flame Core & Outer Plume (under core_pivot)
  const corePivot = markNamedPart(
    mountPivotAtLocal('core_pivot', torchHolder, [0, rimY + 0.012 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.6 }
    })
  );

  const outerFlamePts = [
    [0, 0, 0],
    [0.008 * S, L.flameH * 0.28, -0.006 * S],
    [-0.010 * S, L.flameH * 0.62, 0.008 * S],
    [0.004 * S, L.flameH * 0.88, -0.005 * S],
    [0, L.flameH, 0]
  ];
  const outerFlameGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeTaperedTube(
        outerFlamePts,
        [L.rFlameOuter * 0.55, L.rFlameOuter, L.rFlameOuter * 0.72, L.rFlameOuter * 0.30, 0.004 * S],
        10,
        7,
        { twistDeg: 65 }
      )
    )
  );
  const outerFlameMesh = markNamedPart(makeMesh('torch_flame_plume', outerFlameGeo, matFlameOuter, false));
  corePivot.add(outerFlameMesh);
  outerFlameGeo.dispose();

  const innerFlameGeo = bakeConvexEdgeHighlight(
    makeFaceted(
      makeLatheProfile(
        [
          [0, 0.008 * S],
          [L.rFlameOuter * 0.48, L.flameH * 0.22],
          [L.rFlameOuter * 0.34, L.flameH * 0.52],
          [0, L.flameH * 0.76]
        ],
        7
      )
    )
  );
  const innerFlameMesh = markNamedPart(makeMesh('torch_flame_core', innerFlameGeo, matFlameInner, false));
  corePivot.add(innerFlameMesh);
  innerFlameGeo.dispose();

  // Rising Side Flame Lick Wisp for asymmetric silhouette interest
  const wispPts = [
    [L.rFlameOuter * 0.45, L.flameH * 0.15, 0],
    [L.rFlameOuter * 0.82, L.flameH * 0.46, 0.010 * S],
    [L.rFlameOuter * 0.42, L.flameH * 0.74, -0.006 * S]
  ];
  const wispGeo = bakeConvexEdgeHighlight(
    makeFaceted(makeTaperedTube(wispPts, [0.016 * S, 0.022 * S, 0.004 * S], 6, 6))
  );
  const wispMesh = makeMesh('torch_flame_wisp', wispGeo, matFlameOuter, false);
  corePivot.add(wispMesh);
  wispGeo.dispose();

  // 7. Standard Hardware Contract Sockets & Analytical Colliders
  addSocket('interior_socket', torchHolder, [0, rimY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, -L.plateH * 0.30 - rTieRing * 1.6, L.plateD + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', torchHolder, [0, L.hasCageAndChain ? cageTopY : rimY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([backplateMesh, frameMesh, bossMesh], {
    name: 'col_sconce_wall_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, cupMesh, armMesh], {
    name: 'col_torch_body',
    type: 'box',
    parentNode: leverOffset,
    layer: 'prop'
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