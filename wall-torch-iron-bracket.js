// Asset: wall_torch_iron_bracket | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Forged gothic wall backplate + cantilevered iron rings/scrollwork + canted oak torch with leather grip, sconce cage & stylized volumetric flame.
export const meta = {
  id: 'wall_torch_iron_bracket',
  name: 'Wall Torch Iron Bracket',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_wall', 'light_source', 'removable_torch', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'wall_mount', 'bracket', 'iron', 'lighting', 'lamp', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Canted iron bracket collar holding the removable torch shaft',
    vfx_emitter: 'Flame core anchor above the charred fuel cup for fire, smoke, or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_keep', 'crypt_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torchLength: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.95,
      step: 0.05
    },
    hasSconceCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScrollwork: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Forged Keep Torch',
      values: { colorway: 'forged_iron', accentColor: '', torchLength: 0.74, hasSconceCage: true, hasScrollwork: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Simple Guard Sconce',
      values: { colorway: 'forged_iron', accentColor: '', torchLength: 0.58, hasSconceCage: false, hasScrollwork: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Brazier Torch',
      values: { colorway: 'gilded_keep', accentColor: '', torchLength: 0.95, hasSconceCage: true, hasScrollwork: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Crypt Torch',
      values: { colorway: 'crypt_bronze', accentColor: '#00E5FF', torchLength: 0.78, hasSconceCage: true, hasScrollwork: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cageless Scrollwork Torch',
      values: { colorway: 'gilded_keep', accentColor: '#FF3B6B', torchLength: 0.84, hasSconceCage: false, hasScrollwork: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'stylized_treasure_chest',
    'hanging_iron_brazier',
    'stone_dungeon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_keep', 'crypt_bronze'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchLength = clamp(options.torchLength, 0.58, 0.95, 0.74);
  const hasSconceCage = options.hasSconceCage !== undefined ? Boolean(options.hasSconceCage) : true;
  const hasScrollwork = options.hasScrollwork !== undefined ? Boolean(options.hasScrollwork) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torchLength, hasSconceCage, hasScrollwork, nightMode, scale: scaleVal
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
    forged_iron:  { iron: '#3A414A', trim: '#D4A24C', wood: '#8B5A32', leather: '#5A3A22', char: '#282422', flame: '#FF9E2C', halo: '#FF5E1A', crestBg: '#2B3038' },
    gilded_keep:  { iron: '#343A44', trim: '#E6B84C', wood: '#6E4726', leather: '#4C2B18', char: '#24201E', flame: '#FFB340', halo: '#FF6B1A', crestBg: '#3D2618' },
    crypt_bronze: { iron: '#474036', trim: '#9DA9B6', wood: '#584434', leather: '#3B2E26', char: '#232426', flame: '#FF8C24', halo: '#FF4B1F', crestBg: '#262C34' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const tiltRad = 0.42;
  const dirY = Math.cos(tiltRad);
  const dirZ = Math.sin(tiltRad);
  const plateD = 0.026 * S;
  const bossD = 0.012 * S;
  const baseY = -0.10 * S;
  const baseZ = 0.115 * S;
  const upperCollarS = 0.20 * S;
  const upperRingY = baseY + upperCollarS * dirY;
  const upperRingZ = baseZ + upperCollarS * dirZ;
  const torchLen = torchLength * S;
  const shaftTop = torchLen - 0.16 * S;
  const flameBaseS = shaftTop + 0.105 * S;
  const flameY = baseY + flameBaseS * dirY;
  const flameZ = baseZ + flameBaseS * dirZ;
  const rShaftBot = 0.021 * S;
  const rShaftTop = 0.036 * S;
  const rLowerRing = 0.032 * S;
  const rUpperRing = 0.042 * S;
  const rCupRim = 0.070 * S;

  const L = strictLayout({
    S, tiltRad, dirY, dirZ,
    plateD, bossD, baseY, baseZ,
    upperCollarS, upperRingY, upperRingZ,
    torchLen, shaftTop, flameBaseS, flameY, flameZ,
    rShaftBot, rShaftTop, rLowerRing, rUpperRing, rCupRim
  });

  const matIron = makeMat('mat_bracket_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_bracket_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matLeather = makeMat('mat_torch_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matChar = makeMat('mat_torch_char', 'stone_mineral', {
    color: pal.char,
    roughness: 0.90,
    metalness: 0.02
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF3C4',
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.15 : 0.95,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.95,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const flameTex = makeVfxAlphaGradient('stylized_flame', {
    size: 128,
    colorRamp: ['#FFF6D6', flameHex, haloHex, '#8A1C00']
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: haloHex,
    map: flameTex,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    roughness: 0.22,
    metalness: 0.0,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 1.65 : 0.70,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.70,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true,
    transparentLayer: 'outer'
  });
  registerMaterialEffect(matFlameHalo, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_bracket_iron) matByName.mat_bracket_iron.color.set(p.iron);
    if (matByName.mat_bracket_trim) matByName.mat_bracket_trim.color.set(p.trim);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_char) matByName.mat_torch_char.color.set(p.char);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.95);
      setNightEmissive(matByName.mat_flame_core, fHex, 2.15);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.70);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.65);
    }
  });

  // 1. Wall Backplate & Stepped Heraldic Boss (back face flush at z = 0)
  const platePts = [
    [0, 0.285 * S],
    [0.052 * S, 0.245 * S],
    [0.095 * S, 0.205 * S],
    [0.092 * S, 0.085 * S],
    [0.068 * S, -0.025 * S],
    [0.082 * S, -0.145 * S],
    [0.044 * S, -0.215 * S],
    [0, -0.255 * S],
    [-0.044 * S, -0.215 * S],
    [-0.082 * S, -0.145 * S],
    [-0.068 * S, -0.025 * S],
    [-0.092 * S, 0.085 * S],
    [-0.095 * S, 0.205 * S],
    [-0.052 * S, 0.245 * S]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('bracket_backplate', plateGeo, matIron));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  plateGeo.dispose();

  const bossPts = [
    [0, 0.235 * S],
    [0.064 * S, 0.185 * S],
    [0.062 * S, 0.065 * S],
    [0.048 * S, -0.035 * S],
    [0.054 * S, -0.135 * S],
    [0, -0.195 * S],
    [-0.054 * S, -0.135 * S],
    [-0.048 * S, -0.035 * S],
    [-0.062 * S, 0.065 * S],
    [-0.064 * S, 0.185 * S]
  ];
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, L.bossD, 0.004 * S, {
    axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1
  }));
  const innerBossMesh = markNamedPart(makeMesh('bracket_inner_boss', bossGeo, matIron));
  innerBossMesh.position.set(0, 0, L.plateD + L.bossD * 0.5 - 0.002 * S);
  animGroup.add(innerBossMesh);
  bossGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bracket_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.trim,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('bracket_heraldic_crest', innerBossMesh, matCrestDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.140 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4 Corner Wall Bolts & Forged Washers
  const washerGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.007 * S, 8);
  washerGeo.rotateX(Math.PI / 2);
  const boltHeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.008 * S, 0.013 * S, 0.015 * S, 6)));
  boltHeadGeo.rotateX(Math.PI / 2);
  const boltCoords = [
    [-0.068 * S, 0.188 * S],
    [0.068 * S, 0.188 * S],
    [-0.056 * S, -0.150 * S],
    [0.056 * S, -0.150 * S]
  ];
  for (const [idx, [bx, by]] of boltCoords.entries()) {
    const washer = makeMesh(`bracket_washer_${idx + 1}`, washerGeo, matTrim);
    washer.position.set(bx, by, L.plateD + 0.002 * S);
    animGroup.add(washer);

    const bolt = makeMesh(`bracket_bolt_${idx + 1}`, boltHeadGeo, matTrim);
    bolt.position.set(bx, by, L.plateD + 0.010 * S);
    bolt.rotation.z = (idx % 2) * 0.45;
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltHeadGeo.dispose();

  // 2. Cantilevered Forged Iron Rings & Support Arms
  const lowerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rLowerRing, 0.011 * S, lodSeg(8, 6), lodSeg(18, 12)));
  lowerRingGeo.rotateX(Math.PI / 2);
  const lowerRing = markNamedPart(makeMesh('bracket_lower_ring', lowerRingGeo, matIron));
  lowerRing.position.set(0, L.baseY, L.baseZ);
  lowerRing.rotation.x = L.tiltRad;
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  makeStrutBetween(
    'bracket_lower_neck',
    [0, L.baseY, L.plateD * 0.55],
    [0, L.baseY, L.baseZ - L.rLowerRing + 0.004 * S],
    [0.013 * S, 0.011 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'bracket_lower_gusset',
    [0, L.baseY - 0.095 * S, L.plateD * 0.55],
    [0, L.baseY - 0.004 * S, L.baseZ - L.rLowerRing * 0.65],
    [0.011 * S, 0.009 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const upperRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rUpperRing, 0.013 * S, lodSeg(10, 6), lodSeg(20, 12)));
  upperRingGeo.rotateX(Math.PI / 2);
  const upperRing = markNamedPart(makeMesh('bracket_upper_ring', upperRingGeo, matIron));
  upperRing.position.set(0, L.upperRingY, L.upperRingZ);
  upperRing.rotation.x = L.tiltRad;
  animGroup.add(upperRing);
  upperRingGeo.dispose();

  const armStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const frontCollarStud = makeMesh('bracket_collar_stud_front', armStudGeo, matTrim);
  frontCollarStud.position.set(0, L.upperRingY - Math.sin(L.tiltRad) * L.rUpperRing, L.upperRingZ + Math.cos(L.tiltRad) * L.rUpperRing + 0.008 * S);
  animGroup.add(frontCollarStud);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.052 * S, L.upperRingY - 0.022 * S, L.plateD * 0.5],
      [sx * 0.068 * S, L.upperRingY - 0.012 * S, L.upperRingZ * 0.45],
      [sx * (L.rUpperRing + 0.006 * S), L.upperRingY - 0.002 * S, L.upperRingZ * 0.85],
      [sx * (L.rUpperRing - 0.004 * S), L.upperRingY, L.upperRingZ]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.011 * S], lodSeg(14, 8), 8, {
      profile: 'rect', aspect: 0.72, capEnds: true
    }));
    const armMesh = markNamedPart(makeMesh(`bracket_upper_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const rivet = makeMesh(`bracket_arm_rivet_${tag}`, armStudGeo, matTrim);
    rivet.position.set(sx * 0.052 * S, L.upperRingY - 0.022 * S, L.plateD + L.bossD + 0.004 * S);
    animGroup.add(rivet);
  }
  armStudGeo.dispose();

  // 3. Optional Forged Scrollwork Volutes & Bottom Drop Ring
  if (hasScrollwork) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const scrollPts = [
        [sx * 0.056 * S, L.upperRingY - 0.004 * S, L.upperRingZ * 0.52],
        [sx * 0.068 * S, L.upperRingY + 0.055 * S, L.upperRingZ * 0.42],
        [sx * 0.072 * S, L.upperRingY + 0.115 * S, L.plateD + 0.042 * S],
        [sx * 0.058 * S, L.upperRingY + 0.132 * S, L.plateD + 0.014 * S],
        [sx * 0.048 * S, L.upperRingY + 0.110 * S, L.plateD * 0.55]
      ];
      const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.006 * S], lodSeg(16, 10), 8, {
        profile: 'rect', aspect: 0.65, capEnds: true
      }));
      animGroup.add(makeMesh(`bracket_scroll_upper_${tag}`, scrollGeo, matIron));
      scrollGeo.dispose();
    }

    const lowScrollPts = [
      [0, L.baseY - 0.088 * S, L.plateD * 0.55],
      [0, L.baseY - 0.125 * S, L.plateD + 0.055 * S],
      [0, L.baseY - 0.080 * S, L.baseZ * 0.85],
      [0, L.baseY - 0.032 * S, L.baseZ * 0.68]
    ];
    const lowScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowScrollPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], lodSeg(14, 8), 8, {
      profile: 'rect', aspect: 0.7, capEnds: true
    }));
    animGroup.add(makeMesh('bracket_scroll_lower', lowScrollGeo, matIron));
    lowScrollGeo.dispose();

    const eyeLugGeo = new THREE.TorusGeometry(0.014 * S, 0.005 * S, 6, 12);
    const eyeLug = makeMesh('bracket_bottom_eye', eyeLugGeo, matTrim);
    eyeLug.position.set(0, -0.232 * S, L.plateD + 0.004 * S);
    eyeLug.rotation.y = Math.PI / 2;
    animGroup.add(eyeLug);
    eyeLugGeo.dispose();

    const dropRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.030 * S, 0.007 * S, 8, 16));
    const dropRing = markNamedPart(makeMesh('bracket_drop_ring', dropRingGeo, matTrim));
    dropRing.position.set(0, -0.262 * S, L.plateD + 0.008 * S);
    animGroup.add(dropRing);
    dropRingGeo.dispose();
  }

  // 4. Canted Torch Assembly (Local +Y = Torch Shaft Axis)
  const torchAssembly = makeGroup('torch_assembly');
  torchAssembly.position.set(0, L.baseY, L.baseZ);
  torchAssembly.rotation.x = L.tiltRad;
  animGroup.add(torchAssembly);

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.155 * S],
    [0.011 * S, -0.142 * S],
    [0.025 * S, -0.118 * S],
    [0.028 * S, -0.098 * S],
    [0.024 * S, -0.082 * S],
    [0, -0.082 * S]
  ], lodSeg(14, 10)));
  torchAssembly.add(markNamedPart(makeMesh('torch_pommel', pommelGeo, matIron)));
  pommelGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, -0.095 * S],
    [L.rShaftBot, -0.095 * S],
    [L.rShaftBot * 1.04, 0.02 * S],
    [L.rShaftBot * 1.18, 0.16 * S],
    [L.rShaftTop * 0.88, L.shaftTop * 0.72],
    [L.rShaftTop, L.shaftTop],
    [0, L.shaftTop]
  ], lodSeg(14, 10));
  torchAssembly.add(markNamedPart(makeMesh('torch_shaft', shaftGeo, matWood)));
  shaftGeo.dispose();

  const gripGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y + 0.04 * S) / (0.19 * S);
      return L.rShaftBot * (1.03 + 0.14 * Math.max(0, Math.min(1, t)));
    },
    -0.04 * S,
    0.15 * S,
    { turns: 4.5, samples: 40, thickness: 0.006 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap' }
  );
  torchAssembly.add(markNamedPart(makeMesh('torch_leather_grip', gripGeo, matLeather)));
  gripGeo.dispose();

  const ferruleGeoBot = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShaftBot + 0.005 * S, 0.006 * S, 8, 16));
  ferruleGeoBot.rotateX(Math.PI / 2);
  const ferruleBot = makeMesh('torch_ferrule_bot', ferruleGeoBot, matTrim);
  ferruleBot.position.y = -0.045 * S;
  torchAssembly.add(ferruleBot);
  ferruleGeoBot.dispose();

  const ferruleGeoTop = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShaftBot * 1.19 + 0.005 * S, 0.006 * S, 8, 16));
  ferruleGeoTop.rotateX(Math.PI / 2);
  const ferruleTop = makeMesh('torch_ferrule_top', ferruleGeoTop, matTrim);
  ferruleTop.position.y = 0.155 * S;
  torchAssembly.add(ferruleTop);
  ferruleGeoTop.dispose();

  // Fire Cup / Chalice Head
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTop - 0.028 * S],
    [L.rShaftTop * 1.08, L.shaftTop - 0.024 * S],
    [L.rShaftTop * 1.24, L.shaftTop - 0.004 * S],
    [L.rCupRim * 0.82, L.shaftTop + 0.032 * S],
    [L.rCupRim, L.shaftTop + 0.068 * S],
    [L.rCupRim * 0.90, L.shaftTop + 0.074 * S],
    [L.rCupRim * 0.72, L.shaftTop + 0.036 * S],
    [0, L.shaftTop + 0.032 * S]
  ], lodSeg(18, 12)));
  torchAssembly.add(markNamedPart(makeMesh('torch_fire_cup', cupGeo, matIron)));
  cupGeo.dispose();

  const cupRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rv = makeMesh(`torch_cup_rivet_${i + 1}`, cupRivetGeo, matTrim);
    rv.position.set(Math.cos(ang) * (L.rCupRim + 0.002 * S), L.shaftTop + 0.062 * S, Math.sin(ang) * (L.rCupRim + 0.002 * S));
    torchAssembly.add(rv);
  }
  cupRivetGeo.dispose();

  // Charred Pitch Fuel Mound & Glowing Embers
  const fuelGeo = makeFaceted(makeSmoothBlob(L.rCupRim * 0.78, {
    wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.6, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.0, seed: 13
  }));
  const fuelMesh = markNamedPart(makeMesh('torch_fuel_bundle', fuelGeo, matChar));
  fuelMesh.position.y = L.shaftTop + 0.078 * S;
  torchAssembly.add(fuelMesh);
  fuelGeo.dispose();

  const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.35;
    const em = makeMesh(`torch_ember_${i + 1}`, emberGeo, matFlameCore, false);
    em.position.set(
      Math.cos(ang) * L.rCupRim * 0.44,
      L.shaftTop + 0.092 * S + (rand() - 0.5) * 0.012 * S,
      Math.sin(ang) * L.rCupRim * 0.44
    );
    em.rotation.set(rand() * 2.0, rand() * 2.0, rand() * 2.0);
    torchAssembly.add(em);
  }
  emberGeo.dispose();

  // 5. Optional Forged Iron Sconce Cage & Ash Drip Pan
  if (hasSconceCage) {
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.shaftTop - 0.062 * S],
      [L.rShaftTop * 1.15, L.shaftTop - 0.058 * S],
      [L.rCupRim * 1.16, L.shaftTop - 0.042 * S],
      [L.rCupRim * 1.22, L.shaftTop - 0.032 * S],
      [L.rCupRim * 1.06, L.shaftTop - 0.036 * S],
      [L.rShaftTop * 1.02, L.shaftTop - 0.048 * S],
      [0, L.shaftTop - 0.048 * S]
    ], lodSeg(18, 12)));
    torchAssembly.add(markNamedPart(makeMesh('torch_drip_pan', panGeo, matIron)));
    panGeo.dispose();

    const crownY = L.shaftTop + 0.165 * S;
    const rCrown = L.rCupRim * 1.12;
    const crownGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rCrown, 0.008 * S, 8, lodSeg(18, 12)));
    crownGeo.rotateX(Math.PI / 2);
    const crownRing = markNamedPart(makeMesh('torch_cage_crown', crownGeo, matTrim));
    crownRing.position.y = crownY;
    torchAssembly.add(crownRing);
    crownGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.009 * S, 0],
      [0.005 * S, 0.022 * S],
      [0, 0.036 * S]
    ], 6));

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const ribPts = [
        [cx * (L.rCupRim * 0.90), L.shaftTop + 0.052 * S, cz * (L.rCupRim * 0.90)],
        [cx * (L.rCupRim * 1.28), L.shaftTop + 0.105 * S, cz * (L.rCupRim * 1.28)],
        [cx * (rCrown * 1.02), crownY, cz * (rCrown * 1.02)]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.008 * S, 0.007 * S, 0.007 * S], 10, 6, {
        profile: 'rect', aspect: 0.7, capEnds: true
      }));
      torchAssembly.add(makeMesh(`torch_cage_rib_${i + 1}`, ribGeo, matIron));
      ribGeo.dispose();

      const spike = makeMesh(`torch_cage_spike_${i + 1}`, spikeGeo, matTrim);
      spike.position.set(cx * rCrown, crownY + 0.004 * S, cz * rCrown);
      torchAssembly.add(spike);
    }
    spikeGeo.dispose();
  }

  // 6. Upright World-Vertical Stylized Volumetric Flame (Zeroed core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameY, L.flameZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.9 }
  }));

  const flameGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.034 * S, 0.008 * S],
    [0.056 * S, 0.048 * S],
    [0.048 * S, 0.102 * S],
    [0.026 * S, 0.162 * S],
    [0.008 * S, 0.215 * S],
    [0, 0.242 * S]
  ], lodSeg(14, 10));
  const flamePair = makeVolumetricShellPair('torch_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.70,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(flamePair.group);
  flameGeo.dispose();

  for (const [lIdx, sx, sz, hMul] of [[1, 0.022, 0.012, 0.88], [2, -0.020, -0.014, 0.76]]) {
    const lickPts = [
      [sx * S, 0.025 * S, sz * S],
      [sx * 1.45 * S, 0.088 * S * hMul, sz * 1.35 * S],
      [sx * 0.45 * S, 0.165 * S * hMul, -sz * 0.35 * S],
      [0, 0.225 * S * hMul, 0]
    ];
    const lickGeo = makeTaperedTube(lickPts, [0.014 * S, 0.011 * S, 0.006 * S, 0.002 * S], 10, 6, {
      profile: 'round', capEnds: true
    });
    const lick = makeMesh(`torch_flame_lick_${lIdx}`, lickGeo, matFlameCore, false);
    corePivot.add(lick);
    lickGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
  for (const [sIdx, px, py, pz] of [[1, 0.036, 0.235, 0.018], [2, -0.032, 0.268, -0.016]]) {
    const spark = makeMesh(`torch_ember_spark_${sIdx}`, sparkGeo, matFlameCore, false);
    spark.position.set(px * S, py * S, pz * S);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.upperRingY, L.upperRingZ], [L.tiltRad, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });
  addSocket('vfx_emitter', corePivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(backplateMesh, {
    name: 'col_bracket_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torchAssembly, {
    name: 'col_torch_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}