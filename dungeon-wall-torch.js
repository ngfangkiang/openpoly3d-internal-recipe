// Asset: dungeon_wall_torch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted forged iron dungeon sconce with pullable secret-lever hinge, riveted gothic backplate,
// spiral leather-wrapped timber shaft, iron brazier cage, glowing coal bed, and stylized volumetric flame.

export const meta = {
  id: 'dungeon_wall_torch',
  name: 'Dungeon Wall Torch',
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
  affordances: ['placeable_wall', 'light_source', 'pull_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'sconce', 'wall', 'fire', 'medieval', 'lever', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear masonry mounting anchor flush with wall surface',
    vfx_emitter: 'Brazier crown emitter anchor for fire, ember, and smoke particle systems'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_keep', 'crypt_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torchHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.84,
      step: 0.04
    },
    cageBars: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasBackplateCrest: {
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
      label: 'Forged Iron Sconce',
      values: { colorway: 'forged_iron', accentColor: '', torchHeight: 0.64, cageBars: 4, hasBackplateCrest: true, pullAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cell Torch',
      values: { colorway: 'forged_iron', accentColor: '', torchHeight: 0.48, cageBars: 3, hasBackplateCrest: false, pullAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Keep Brazier',
      values: { colorway: 'gilded_keep', accentColor: '', torchHeight: 0.84, cageBars: 6, hasBackplateCrest: true, pullAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Crypt Flame',
      values: { colorway: 'crypt_verdigris', accentColor: '#00E5FF', torchHeight: 0.68, cageBars: 4, hasBackplateCrest: true, pullAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pulled Secret Lever',
      values: { colorway: 'gilded_keep', accentColor: '#FF3B6B', torchHeight: 0.72, cageBars: 5, hasBackplateCrest: false, pullAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_gate',
    'stylized_treasure_chest',
    'stone_dungeon_pillar',
    'iron_floor_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    makeVolumetricShellPair, wrapRibbonOnSurface, inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_keep', 'crypt_verdigris'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchHeight = clamp(options.torchHeight, 0.48, 0.84, 0.64);
  const cageBars = clampInt(options.cageBars, 3, 6, 4);
  const hasBackplateCrest = options.hasBackplateCrest !== undefined ? Boolean(options.hasBackplateCrest) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, torchHeight, cageBars, hasBackplateCrest, pullAmount, nightMode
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
    forged_iron: {
      iron: '#3A414A',
      trim: '#D4A24C',
      wood: '#7C4E2B',
      wrap: '#5A3A22',
      coal: '#2A2524',
      flameOuter: '#FF6B1A',
      flameCore: '#FFD25A'
    },
    gilded_keep: {
      iron: '#49423B',
      trim: '#E6B84C',
      wood: '#8C5A32',
      wrap: '#8B2E3A',
      coal: '#2E2623',
      flameOuter: '#FF7B24',
      flameCore: '#FFE27A'
    },
    crypt_verdigris: {
      iron: '#344648',
      trim: '#7BA89A',
      wood: '#524338',
      wrap: '#3D3744',
      coal: '#22282B',
      flameOuter: '#00B8D4',
      flameCore: '#A6F7FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameCoreHex = accentColor ? '#FFF3D1' : pal.flameCore;

  const S = torchHeight / 0.64;
  const plateW = 0.175 * S;
  const plateH = 0.39 * S;
  const plateD = 0.032 * S;
  const pivotY = -0.055 * S;
  const pivotZ = plateD + 0.052 * S;
  const restTiltRad = 0.34;
  const shaftLen = torchHeight * 0.74;
  const shaftBotY = -0.14 * S;
  const shaftTopY = shaftBotY + shaftLen;
  const rShaftBot = 0.022 * S;
  const rShaftTop = 0.040 * S;
  const rDripPan = 0.088 * S;
  const rBrazierBot = 0.052 * S;
  const rBrazierTop = 0.096 * S;
  const brazierH = 0.145 * S;
  const flameBaseY = shaftTopY + brazierH * 0.72;
  const flameH = 0.21 * S;
  const rFlame = 0.058 * S;
  const armReachZ = 0.092 * S;

  const L = strictLayout({
    S, plateW, plateH, plateD, pivotY, pivotZ, restTiltRad,
    shaftLen, shaftBotY, shaftTopY, rShaftBot, rShaftTop,
    rDripPan, rBrazierBot, rBrazierTop, brazierH,
    flameBaseY, flameH, rFlame, armReachZ, cageBars, hasBackplateCrest
  });

  const matIron = makeMat('mat_torch_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_torch_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWrap = makeMat('mat_torch_wrap', 'cloth_accent', {
    color: pal.wrap,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matCoal = makeMat('mat_torch_coal', 'stone_mineral', {
    color: pal.coal,
    roughness: 0.88,
    metalness: 0.04,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 0.95 : 0.32,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_torch_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? 1.85 : 0.95,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: 0.95,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_torch_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 3.1, pulseAmpRange: [0.92, 1.16] });
  registerMaterialEffect(matFlameOuter, { pulseHz: 2.3, pulseAmpRange: [0.88, 1.14] });
  registerMaterialEffect(matCoal, { pulseHz: 1.6, pulseAmpRange: [0.85, 1.10] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const fCore = applied.accentColor ? '#FFF3D1' : p.flameCore;
    if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
    if (matByName.mat_torch_trim) matByName.mat_torch_trim.color.set(p.trim);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_wrap) matByName.mat_torch_wrap.color.set(p.wrap);
    if (matByName.mat_torch_coal) {
      matByName.mat_torch_coal.color.set(p.coal);
      setDayEmissive(matByName.mat_torch_coal, fOuter, 0.32);
      setNightEmissive(matByName.mat_torch_coal, fOuter, 0.95);
    }
    if (matByName.mat_torch_flame_core) {
      matByName.mat_torch_flame_core.color.set(fCore);
      setDayEmissive(matByName.mat_torch_flame_core, fCore, 0.95);
      setNightEmissive(matByName.mat_torch_flame_core, fCore, 1.85);
    }
    if (matByName.mat_torch_flame_outer) {
      matByName.mat_torch_flame_outer.color.set(fOuter);
      setDayEmissive(matByName.mat_torch_flame_outer, fOuter, 0.65);
      setNightEmissive(matByName.mat_torch_flame_outer, fOuter, 1.55);
    }
  });

  // ---- 1. Wall-Mounted Gothic Backplate & Clevis Bracket (animGroup) ----
  const pw = L.plateW * 0.5;
  const ph = L.plateH * 0.5;
  const platePts = [
    [0, ph],
    [pw * 0.72, ph * 0.76],
    [pw, ph * 0.28],
    [pw * 0.86, -ph * 0.54],
    [pw * 0.44, -ph * 0.84],
    [0, -ph],
    [-pw * 0.44, -ph * 0.84],
    [-pw * 0.86, -ph * 0.54],
    [-pw, ph * 0.28],
    [-pw * 0.72, ph * 0.76]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('torch_backplate', plateGeo, matIron));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  plateGeo.dispose();

  const innerPts = platePts.map(([px, py]) => [px * 0.78, py * 0.80]);
  const innerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, 0.012 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  const innerPlateMesh = makeMesh('torch_backplate_plinth', innerPlateGeo, matTrim);
  innerPlateMesh.position.set(0, 0, L.plateD + 0.003 * S);
  animGroup.add(innerPlateMesh);
  innerPlateGeo.dispose();

  const rearMountGeo = makeRoundedBox(L.plateW * 0.68, L.plateH * 0.72, 0.010 * S, 0.004 * S, 1, 2.6);
  const rearMountMesh = makeMesh('torch_rear_anchor_plate', rearMountGeo, matIron);
  rearMountMesh.position.set(0, 0, 0.005 * S);
  animGroup.add(rearMountMesh);
  rearMountGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const rivetCoords = [
    [-pw * 0.56, ph * 0.52],
    [pw * 0.56, ph * 0.52],
    [-pw * 0.56, -ph * 0.52],
    [pw * 0.56, -ph * 0.52]
  ];
  for (const [idx, [rx, ry]] of rivetCoords.entries()) {
    const rivet = makeMesh(`torch_plate_rivet_${idx + 1}`, rivetGeo, matTrim);
    rivet.position.set(rx, ry, L.plateD + 0.007 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  if (L.hasBackplateCrest) {
    const crestBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.016 * S, 0.010 * S, 2, 2.4));
    const crestBoss = markNamedPart(makeMesh('torch_crest_boss', crestBossGeo, matIron));
    crestBoss.position.set(0, ph * 0.42, L.plateD + 0.012 * S);
    animGroup.add(crestBoss);
    crestBossGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_torch_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: '#2B241E',
        primaryColor: pal.trim,
        accentColor: flameOuterHex,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('torch_crest_emblem', crestBoss, matCrestDecal, [0.068 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const earPts = [
        [sgn * (pw * 0.72), ph * 0.22, L.plateD * 0.55],
        [sgn * (pw * 1.18), ph * 0.14, L.plateD * 0.72],
        [sgn * (pw * 1.24), -ph * 0.06, L.plateD * 0.68],
        [sgn * (pw * 0.84), -ph * 0.18, L.plateD * 0.55]
      ];
      const earGeo = bakeConvexEdgeHighlight(makeTaperedTube(earPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.013 * S], lodSeg(12, 8), 8));
      const earMesh = makeMesh(`torch_scroll_ear_${tag}`, earGeo, matIron);
      animGroup.add(earMesh);
      earGeo.dispose();
    }

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.040 * S, 0.034 * S, 0.008 * S, 1, 2.6));
    const lugMesh = makeMesh('torch_bottom_lug', lugGeo, matIron);
    lugMesh.position.set(0, -ph * 0.74, L.plateD + 0.014 * S);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const dropRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 8, lodSeg(16, 10));
    const dropRing = markNamedPart(makeMesh('torch_pull_ring', dropRingGeo, matTrim));
    dropRing.position.set(0, -ph * 0.94, L.plateD + 0.022 * S);
    dropRing.rotation.x = 0.14;
    animGroup.add(dropRing);
    dropRingGeo.dispose();
  }

  // Twin Forged Clevis Hinge Cheeks & Brass Hinge Pin
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.088 * S, 0.006 * S, 2, 2.6));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`torch_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matIron);
    cheek.position.set(sgn * 0.032 * S, L.pivotY, L.plateD + 0.032 * S);
    animGroup.add(cheek);
  }
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.098 * S, 10);
  pinGeo.rotateZ(Math.PI / 2);
  const hingePin = markNamedPart(makeMesh('torch_hinge_pin', pinGeo, matTrim));
  hingePin.position.set(0, L.pivotY, L.pivotZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // ---- 2. Articulated Secret-Lever Sconce Assembly (Zeroed Rest Pose) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 36] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullAmount * 0.58, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.050 * S, 0.056 * S, 0.010 * S, 2, 2.4));
  const knuckleMesh = makeMesh('torch_lever_knuckle', knuckleGeo, matIron);
  knuckleMesh.position.set(0, 0, 0.012 * S);
  leverOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const armPts = [
    [0, 0, 0.010 * S],
    [0, 0.016 * S, L.armReachZ * 0.58],
    [0, 0.068 * S, L.armReachZ]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.019 * S, 0.016 * S, 0.018 * S], lodSeg(12, 8), 10));
  const armMesh = markNamedPart(makeMesh('torch_sconce_arm', armGeo, matIron));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const torchTiltGroup = makeGroup('torch_tilt_group');
  torchTiltGroup.position.set(0, 0.068 * S, L.armReachZ);
  torchTiltGroup.rotation.x = L.restTiltRad;
  leverOffset.add(torchTiltGroup);

  const upperBrace = makeStrutBetween(
    'torch_upper_brace',
    [0, 0.020 * S, 0.018 * S],
    [0, 0.068 * S + 0.145 * S * Math.cos(L.restTiltRad), L.armReachZ + 0.145 * S * Math.sin(L.restTiltRad)],
    [0.011 * S, 0.009 * S],
    matIron,
    { embed: 0.014 * S, radialSeg: 8, parent: leverOffset }
  );
  markNamedPart(upperBrace);

  // ---- 3. Tapered Timber Torch Shaft, Leather Grip & Forged Collars ----
  const shaftProfile = [
    [0, L.shaftBotY],
    [L.rShaftBot * 0.85, L.shaftBotY + 0.012 * S],
    [L.rShaftBot, L.shaftBotY + 0.045 * S],
    [L.rShaftBot * 1.18, L.shaftBotY + L.shaftLen * 0.45],
    [L.rShaftTop * 0.92, L.shaftTopY - 0.045 * S],
    [L.rShaftTop, L.shaftTopY],
    [0, L.shaftTopY + 0.006 * S]
  ];
  const shaftGeo = makeFaceted(makeLatheProfile(shaftProfile, 10));
  const shaftMesh = markNamedPart(makeMesh('torch_wood_shaft', shaftGeo, matWood));
  torchTiltGroup.add(shaftMesh);
  shaftGeo.dispose();

  const pommelProfile = [
    [0, L.shaftBotY - 0.056 * S],
    [0.011 * S, L.shaftBotY - 0.022 * S],
    [L.rShaftBot * 1.24, L.shaftBotY + 0.008 * S],
    [L.rShaftBot * 1.12, L.shaftBotY + 0.036 * S],
    [0, L.shaftBotY + 0.038 * S]
  ];
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile(pommelProfile, lodSeg(12, 8)));
  const pommelMesh = makeMesh('torch_pommel_cap', pommelGeo, matTrim);
  torchTiltGroup.add(pommelMesh);
  pommelGeo.dispose();

  const wrapY0 = L.shaftBotY + L.shaftLen * 0.16;
  const wrapY1 = L.shaftBotY + L.shaftLen * 0.48;
  const wrapGeo = wrapRibbonOnSurface((y) => {
    const t = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftLen));
    return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;
  }, wrapY0, wrapY1, {
    turns: 4.5,
    samples: lodSeg(48, 28),
    thickness: 0.006 * S,
    width: 0.018 * S,
    embed: 0.002 * S,
    profile: 'strap'
  });
  const wrapMesh = markNamedPart(makeMesh('torch_leather_wrap', wrapGeo, matWrap));
  torchTiltGroup.add(wrapMesh);
  wrapGeo.dispose();

  for (const [cIdx, cy, cr] of [[1, 0.0, L.rShaftBot * 1.38], [2, 0.145 * S, L.rShaftBot * 1.56]]) {
    const collarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(cr, 0.012 * S, 8, lodSeg(14, 10)));
    collarGeo.rotateX(Math.PI / 2);
    const collar = makeMesh(`torch_clamp_collar_${cIdx}`, collarGeo, matIron);
    collar.position.set(0, cy, 0);
    torchTiltGroup.add(collar);
    collarGeo.dispose();
  }

  // ---- 4. Drip Pan, Forged Brazier Basket & Sculpted Cage Bars ----
  const dripProfile = [
    [0, L.shaftTopY - 0.032 * S],
    [L.rShaftTop * 1.15, L.shaftTopY - 0.022 * S],
    [L.rDripPan * 0.92, L.shaftTopY - 0.004 * S],
    [L.rDripPan, L.shaftTopY + 0.014 * S],
    [L.rDripPan * 0.86, L.shaftTopY + 0.020 * S],
    [L.rBrazierBot * 0.96, L.shaftTopY + 0.008 * S],
    [0, L.shaftTopY + 0.008 * S]
  ];
  const dripGeo = bakeConvexEdgeHighlight(makeLatheProfile(dripProfile, lodSeg(16, 10)));
  const dripMesh = markNamedPart(makeMesh('torch_drip_pan', dripGeo, matIron));
  torchTiltGroup.add(dripMesh);
  dripGeo.dispose();

  const bowlProfile = [
    [0, L.shaftTopY + 0.004 * S],
    [L.rBrazierBot, L.shaftTopY + 0.010 * S],
    [L.rBrazierBot * 1.24, L.shaftTopY + 0.056 * S],
    [L.rBrazierBot * 1.06, L.shaftTopY + 0.064 * S],
    [0, L.shaftTopY + 0.050 * S]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, lodSeg(14, 10)));
  const bowlMesh = makeMesh('torch_brazier_bowl', bowlGeo, matIron);
  torchTiltGroup.add(bowlMesh);
  bowlGeo.dispose();

  const lowerRingY = L.shaftTopY + L.brazierH * 0.44;
  const upperRingY = L.shaftTopY + L.brazierH * 0.92;
  const lowerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBrazierTop * 0.84, 0.0095 * S, 8, lodSeg(18, 12)));
  lowerRingGeo.rotateX(Math.PI / 2);
  const lowerRing = makeMesh('torch_brazier_mid_ring', lowerRingGeo, matTrim);
  lowerRing.position.set(0, lowerRingY, 0);
  torchTiltGroup.add(lowerRing);
  lowerRingGeo.dispose();

  const upperRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBrazierTop, 0.012 * S, 8, lodSeg(18, 12)));
  upperRingGeo.rotateX(Math.PI / 2);
  const upperRing = markNamedPart(makeMesh('torch_brazier_crown_ring', upperRingGeo, matIron));
  upperRing.position.set(0, upperRingY, 0);
  torchTiltGroup.add(upperRing);
  upperRingGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < L.cageBars; i++) {
    const ang = (i / L.cageBars) * Math.PI * 2 + Math.PI / L.cageBars;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const barPts = [
      [ca * L.rBrazierBot * 0.85, L.shaftTopY + 0.014 * S, sa * L.rBrazierBot * 0.85],
      [ca * L.rBrazierTop * 0.88, lowerRingY, sa * L.rBrazierTop * 0.88],
      [ca * L.rBrazierTop * 1.04, upperRingY, sa * L.rBrazierTop * 1.04],
      [ca * L.rBrazierTop * 1.18, upperRingY + 0.036 * S, sa * L.rBrazierTop * 1.18]
    ];
    const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPts, [0.010 * S, 0.009 * S, 0.0095 * S, 0.006 * S], lodSeg(10, 6), 6));
    const barMesh = makeMesh(`torch_cage_bar_${i + 1}`, barGeo, matIron);
    torchTiltGroup.add(barMesh);
    barGeo.dispose();

    const finial = makeMesh(`torch_cage_finial_${i + 1}`, finialGeo, matTrim);
    finial.position.set(ca * L.rBrazierTop * 1.18, upperRingY + 0.038 * S, sa * L.rBrazierTop * 1.18);
    torchTiltGroup.add(finial);
  }
  finialGeo.dispose();

  // ---- 5. Glowing Coal Bed & Stylized Volumetric Flame ----
  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazierTop * 0.68, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 19
  })));
  const coalMesh = markNamedPart(makeMesh('torch_coal_bed', coalGeo, matCoal));
  coalMesh.position.set(0, L.shaftTopY + L.brazierH * 0.56, 0);
  torchTiltGroup.add(coalMesh);
  coalGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const emberOffsets = [
    [-0.028 * S, 0.024 * S, 0.020 * S],
    [0.026 * S, 0.028 * S, -0.016 * S],
    [0.004 * S, 0.034 * S, 0.028 * S]
  ];
  for (const [ei, [ex, ey, ez]] of emberOffsets.entries()) {
    const chunk = makeMesh(`torch_ember_chunk_${ei + 1}`, emberChunkGeo, matCoal, false);
    chunk.position.set(ex, L.shaftTopY + L.brazierH * 0.62 + ey, ez);
    chunk.rotation.set(rand() * 0.9, rand() * 1.4, rand() * 0.8);
    torchTiltGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  // Flame sits upright in world-ish vertical orientation inside torchTiltGroup
  const flameHost = makeGroup('torch_flame_host');
  flameHost.position.set(0, L.flameBaseY, 0);
  flameHost.rotation.x = -L.restTiltRad * 0.82;
  torchTiltGroup.add(flameHost);

  const mainFlamePts = [
    [0, -0.014 * S, 0],
    [0.005 * S, L.flameH * 0.24, 0.004 * S],
    [-0.008 * S, L.flameH * 0.58, -0.006 * S],
    [0.006 * S, L.flameH * 0.86, -0.004 * S],
    [0.014 * S, L.flameH, -0.008 * S]
  ];
  const mainFlameGeo = makeTaperedTube(
    mainFlamePts,
    [L.rFlame * 0.42, L.rFlame, L.rFlame * 0.72, L.rFlame * 0.28, 0.004 * S],
    lodSeg(14, 10),
    lodSeg(12, 8),
    { capEnds: true }
  );
  const flamePair = makeVolumetricShellPair('torch_flame_main', mainFlameGeo, matFlameCore, matFlameOuter, {
    coreScale: 0.66,
    gltfSafeOpaqueCore: true
  });
  markNamedPart(flamePair.coreMesh);
  flameHost.add(flamePair.group);
  mainFlameGeo.dispose();

  for (const [lIdx, sx, sz, hMul, rMul] of [[1, -0.028 * S, 0.016 * S, 0.62, 0.46], [2, 0.030 * S, -0.012 * S, 0.54, 0.42]]) {
    const lickPts = [
      [sx * 0.55, -0.006 * S, sz * 0.55],
      [sx * 1.15, L.flameH * hMul * 0.45, sz * 1.05],
      [sx * 0.85, L.flameH * hMul, sz * 0.65]
    ];
    const lickGeo = makeTaperedTube(lickPts, [L.rFlame * rMul * 0.75, L.rFlame * rMul, 0.003 * S], 8, 8, { capEnds: true });
    const lickMesh = makeMesh(`torch_flame_lick_${lIdx}`, lickGeo, matFlameCore, false);
    flameHost.add(lickMesh);
    lickGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
  for (const [si, sx, sy, sz] of [[1, -0.032 * S, L.flameH * 1.04, 0.014 * S], [2, 0.026 * S, L.flameH * 1.18, -0.018 * S]]) {
    const spark = makeMesh(`torch_flame_spark_${si}`, sparkGeo, matFlameCore, false);
    spark.position.set(sx, sy, sz);
    spark.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
    spark.userData.allowFloat = true;
    flameHost.add(spark);
  }
  sparkGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('vfx_emitter', flameHost, [0, L.flameH * 0.42, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_breath']
  });

  addAutoCollider(backplateMesh, {
    name: 'col_torch_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torchTiltGroup, {
    name: 'col_torch_sconce',
    type: 'box',
    parentNode: leverPivot,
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