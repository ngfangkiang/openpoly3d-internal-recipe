// Asset: grotesque_stone_corbel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted carved gothic grotesque stone corbel with stepped abacus, roaring gargoyle head,
// optional swept horns/wing-scrolls, and forged iron mounting straps & hanging lantern ring.

export const meta = {
  id: 'grotesque_stone_corbel',
  name: 'Grotesque Stone Corbel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'load_bearing_bracket', 'surface_shelf', 'customizable_colorway'],
  sceneTags: ['dungeon', 'corbel', 'gargoyle', 'grotesque', 'stone', 'gothic', 'architecture', 'wall_bracket'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top abacus shelf for supporting timber beams, candles, lanterns, or reliquaries',
    mouth_fx: 'Open grotesque stone maw for eerie mist, arcane flame, or rainwater spout VFX',
    wall_mount: 'Rear mortise anchor plane flush against dungeon masonry wall'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_limestone',
      options: ['cathedral_limestone', 'mossy_crypt_granite', 'obsidian_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    projectionDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.76,
      step: 0.02
    },
    hasHornsAndWingScrolls: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronBracketAndChain: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Limestone Corbel',
      values: {
        colorway: 'cathedral_limestone',
        accentColor: '',
        projectionDepth: 0.56,
        hasHornsAndWingScrolls: true,
        hasIronBracketAndChain: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Crypt Bracket',
      values: {
        colorway: 'mossy_crypt_granite',
        accentColor: '',
        projectionDepth: 0.42,
        hasHornsAndWingScrolls: false,
        hasIronBracketAndChain: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Obsidian Gargoyle',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '#FF9E2C',
        projectionDepth: 0.74,
        hasHornsAndWingScrolls: true,
        hasIronBracketAndChain: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Awakened Crypt Sentinel',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '#00E5FF',
        projectionDepth: 0.60,
        hasHornsAndWingScrolls: true,
        hasIronBracketAndChain: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Mossy Winged Masonry',
      values: {
        colorway: 'mossy_crypt_granite',
        accentColor: '#3FB950',
        projectionDepth: 0.66,
        hasHornsAndWingScrolls: true,
        hasIronBracketAndChain: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'gothic_stone_archway',
    'iron_dungeon_brazier',
    'carved_gargoyle_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCreatureHeadLoft, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_limestone', 'mossy_crypt_granite', 'obsidian_basalt'], 'cathedral_limestone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const projectionDepth = clamp(options.projectionDepth, 0.42, 0.76, 0.56);
  const hasHornsAndWingScrolls = options.hasHornsAndWingScrolls !== undefined ? Boolean(options.hasHornsAndWingScrolls) : true;
  const hasIronBracketAndChain = options.hasIronBracketAndChain !== undefined ? Boolean(options.hasIronBracketAndChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    projectionDepth,
    hasHornsAndWingScrolls,
    hasIronBracketAndChain,
    nightMode,
    scale: scaleVal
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
    cathedral_limestone: {
      stone: '#8D8980',
      trim: '#A6A094',
      darkStone: '#53504B',
      iron: '#3A414A',
      brass: '#C99B49',
      moss: '#4F6E42',
      eye: '#FF9E2C'
    },
    mossy_crypt_granite: {
      stone: '#6E757B',
      trim: '#879096',
      darkStone: '#3E454C',
      iron: '#343B42',
      brass: '#B89552',
      moss: '#3E7A47',
      eye: '#3FB950'
    },
    obsidian_basalt: {
      stone: '#484D59',
      trim: '#62697A',
      darkStone: '#262A33',
      iron: '#2F343D',
      brass: '#D4A24C',
      moss: '#3C594B',
      eye: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
  const eyeHex = resolveHex(accentColor, pal.eye);

  const S = scaleVal;
  const projD = projectionDepth * S;
  const backW = 0.46 * S;
  const backH = 0.76 * S;
  const backD = 0.095 * S;
  const abacusW = 0.56 * S;
  const abacusD = projD + 0.06 * S;
  const abacusTopY = 0.42 * S;
  const abacusUpperH = 0.092 * S;
  const abacusLowerH = 0.064 * S;
  const bracketW = 0.30 * S;
  const headY = 0.05 * S;
  const headZ = projD * 0.42;
  const headLen = projD * 0.56;
  const pendantY = -0.34 * S;
  const pendantZ = backD + 0.045 * S;
  const rEye = 0.028 * S;
  const rBolt = 0.015 * S;
  const rRing = 0.052 * S;

  const L = strictLayout({
    S, projD, backW, backH, backD,
    abacusW, abacusD, abacusTopY, abacusUpperH, abacusLowerH,
    bracketW, headY, headZ, headLen, pendantY, pendantZ,
    rEye, rBolt, rRing,
    hasHornsAndWingScrolls, hasIronBracketAndChain
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_corbel_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_corbel_stone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matDarkStone = makeMat('mat_corbel_dark_stone', 'primary_surface', {
    color: pal.darkStone,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    aoMode: 'cool'
  });
  const matIron = makeMat('mat_corbel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_corbel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_corbel_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.91,
    metalness: 0.0
  });
  const matEyeCore = makeMat('mat_corbel_eye_core', 'emissive_core', {
    color: eyeHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: eyeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: eyeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: eyeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
    const eHex = rHex(applied.accentColor, p.eye);
    if (matByName.mat_corbel_stone) matByName.mat_corbel_stone.color.set(p.stone);
    if (matByName.mat_corbel_stone_trim) matByName.mat_corbel_stone_trim.color.set(p.trim);
    if (matByName.mat_corbel_dark_stone) matByName.mat_corbel_dark_stone.color.set(p.darkStone);
    if (matByName.mat_corbel_iron) matByName.mat_corbel_iron.color.set(p.iron);
    if (matByName.mat_corbel_brass) matByName.mat_corbel_brass.color.set(p.brass);
    if (matByName.mat_corbel_moss) matByName.mat_corbel_moss.color.set(p.moss);
    if (matByName.mat_corbel_eye_core) {
      matByName.mat_corbel_eye_core.color.set(eHex);
      setDayEmissive(matByName.mat_corbel_eye_core, eHex, 0.16);
      setNightEmissive(matByName.mat_corbel_eye_core, eHex, 1.45);
    }
  });

  // 1. PRIMARY ARCHITECTURE: Wall Backplate, Stepped Abacus Shelf & Sweeping Bracket Console
  const backPts = [
    [-L.backW * 0.5, L.abacusTopY - L.abacusUpperH],
    [-L.backW * 0.5, -0.14 * S],
    [-L.backW * 0.34, -0.34 * S],
    [0, -0.40 * S],
    [L.backW * 0.34, -0.34 * S],
    [L.backW * 0.5, -0.14 * S],
    [L.backW * 0.5, L.abacusTopY - L.abacusUpperH]
  ];
  const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, L.backD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const backPlate = markNamedPart(makeMesh('corbel_wall_backplate', backGeo, matStone));
  backPlate.position.set(0, 0, L.backD * 0.5);
  animGroup.add(backPlate);
  backGeo.dispose();

  const mortiseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.52, L.backH * 0.58, 0.026 * S, 0.008 * S, 2, smoothVal));
  const rearMortise = markNamedPart(makeMesh('corbel_back_mortise', mortiseGeo, matDarkStone));
  rearMortise.position.set(0, 0.02 * S, 0.008 * S);
  animGroup.add(rearMortise);
  mortiseGeo.dispose();

  const abacusUpperGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.abacusW, L.abacusUpperH, L.abacusD, 0.062 * S, 0.022 * S, 0.014 * S, { upAxis: '+y' }
  ));
  const abacusUpper = markNamedPart(makeMesh('corbel_abacus_upper', abacusUpperGeo, matTrim));
  abacusUpper.position.set(0, L.abacusTopY - L.abacusUpperH * 0.5, L.abacusD * 0.5);
  animGroup.add(abacusUpper);
  abacusUpperGeo.dispose();

  const abacusLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.abacusW - 0.064 * S, L.abacusLowerH, L.abacusD - 0.052 * S, 0.016 * S, 2, smoothVal, 1.06
  ));
  const abacusLower = markNamedPart(makeMesh('corbel_abacus_lower', abacusLowerGeo, matStone));
  abacusLower.position.set(0, L.abacusTopY - L.abacusUpperH - L.abacusLowerH * 0.5 + 0.012 * S, (L.abacusD - 0.052 * S) * 0.5);
  animGroup.add(abacusLower);
  abacusLowerGeo.dispose();

  const neckMoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.abacusW - 0.13 * S, 0.036 * S, L.abacusD - 0.11 * S, 0.010 * S, 2, smoothVal, 1.05
  ));
  const neckMold = makeMesh('corbel_neck_molding', neckMoldGeo, matDarkStone);
  neckMold.position.set(0, L.abacusTopY - L.abacusUpperH - L.abacusLowerH - 0.008 * S, (L.abacusD - 0.11 * S) * 0.5);
  animGroup.add(neckMold);
  neckMoldGeo.dispose();

  // Sweeping structural bracket spine (axis: 'x' maps 2D [z, y] -> world [+Z, +Y])
  const spinePts = [
    [L.backD * 0.45, L.abacusTopY - L.abacusUpperH - L.abacusLowerH + 0.02 * S],
    [L.backD * 0.45, L.pendantY],
    [L.backD + 0.09 * S, L.pendantY],
    [L.backD + 0.18 * S, -0.20 * S],
    [L.projD * 0.68, -0.05 * S],
    [L.projD * 0.84, 0.14 * S],
    [L.projD * 0.86, L.abacusTopY - L.abacusUpperH - L.abacusLowerH + 0.02 * S]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.bracketW, 0.020 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const bracketSpine = markNamedPart(makeMesh('corbel_bracket_spine', spineGeo, matStone));
  bracketSpine.position.set(0, 0, 0);
  animGroup.add(bracketSpine);
  spineGeo.dispose();

  // Carved gothic pendant finial at bottom of console (watertight lathe)
  const pendantGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.145 * S],
    [0.024 * S, -0.115 * S],
    [0.058 * S, -0.068 * S],
    [0.072 * S, -0.028 * S],
    [0.054 * S, 0.004 * S],
    [0.082 * S, 0.022 * S],
    [0.088 * S, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(12, 8)));
  const pendantDrop = markNamedPart(makeMesh('corbel_pendant_drop', pendantGeo, matTrim));
  pendantDrop.position.set(0, L.pendantY - 0.02 * S, L.pendantZ);
  animGroup.add(pendantDrop);
  pendantGeo.dispose();

  // 2. HERO SCULPTED GROTESQUE HEAD & GARGOYLE ANATOMY
  const headSpec = {
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: 0.27 * S,
    craniumH: 0.25 * S,
    snoutW: 0.18 * S,
    snoutH: 0.13 * S,
    snoutDrop: 0.032 * S,
    browRidge: 0.036 * S,
    orbitIndent: 0.022 * S,
    cheekboneFlare: 0.032 * S,
    tubularSeg: lodSeg(12, 8),
    radialSeg: lodSeg(12, 8)
  };
  const craniumGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
  const cranium = markNamedPart(makeMesh('grotesque_cranium', craniumGeo, matStone));
  cranium.position.set(0, L.headY, L.headZ);
  animGroup.add(cranium);
  craniumGeo.dispose();

  // Heavy furrowed gothic brow ridge
  const browGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [-0.125 * S, L.headY + 0.078 * S, L.headZ + L.headLen * 0.26],
    [-0.062 * S, L.headY + 0.092 * S, L.headZ + L.headLen * 0.44],
    [0, L.headY + 0.066 * S, L.headZ + L.headLen * 0.50],
    [0.062 * S, L.headY + 0.092 * S, L.headZ + L.headLen * 0.44],
    [0.125 * S, L.headY + 0.078 * S, L.headZ + L.headLen * 0.26]
  ], [0.018 * S, 0.028 * S, 0.024 * S, 0.028 * S, 0.018 * S], lodSeg(12, 8), lodSeg(8, 6)));
  const browMesh = markNamedPart(makeMesh('grotesque_brow_ridge', browGeo, matTrim));
  animGroup.add(browMesh);
  browGeo.dispose();

  // Deep-set eye sockets + glowing arcane eye orbs
  const socketRingGeo = new THREE.TorusGeometry(L.rEye * 1.15, 0.010 * S, 8, 12);
  const eyeOrbGeo = new THREE.SphereGeometry(L.rEye, lodSeg(10, 8), lodSeg(8, 6));
  const nostrilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.038 * S, 0.009 * S, 1, 2.5));
  const earPts = [
    [0, -0.022 * S],
    [0.088 * S, 0.048 * S],
    [0.125 * S, 0.095 * S],
    [0.048 * S, 0.062 * S],
    [-0.012 * S, 0.022 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeX = sx * 0.068 * S;
    const eyeY = L.headY + 0.048 * S;
    const eyeZ = L.headZ + L.headLen * 0.40;

    const eyeSocket = makeMesh(`grotesque_eye_socket_${tag}`, socketRingGeo, matDarkStone);
    eyeSocket.position.set(eyeX, eyeY, eyeZ);
    eyeSocket.rotation.set(0.12, sx * 0.34, 0);
    animGroup.add(eyeSocket);

    const eyeOrb = markNamedPart(makeMesh(`grotesque_eye_orb_${tag}`, eyeOrbGeo, matEyeCore, false));
    eyeOrb.position.set(eyeX, eyeY, eyeZ + 0.004 * S);
    animGroup.add(eyeOrb);

    const nostril = makeMesh(`grotesque_nostril_${tag}`, nostrilGeo, matDarkStone);
    nostril.position.set(sx * 0.036 * S, L.headY + 0.002 * S, L.headZ + L.headLen * 0.72);
    nostril.rotation.set(0.15, sx * 0.25, 0);
    animGroup.add(nostril);

    const ear = markNamedPart(makeMesh(`grotesque_ear_${tag}`, earGeo, matStone));
    ear.position.set(sx * 0.115 * S, L.headY + 0.045 * S, L.headZ + L.headLen * 0.10);
    ear.rotation.set(-0.18 + (rand() - 0.5) * 0.05, sx > 0 ? -0.45 : Math.PI + 0.45, sx * 0.10);
    animGroup.add(ear);
  }
  socketRingGeo.dispose();
  eyeOrbGeo.dispose();
  nostrilGeo.dispose();
  earGeo.dispose();

  // Snarling nasal crest bridge
  const snoutBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.034 * S, L.headLen * 0.38, 0.012 * S, 2, 2.4, 0.85));
  const snoutBridge = makeMesh('grotesque_snout_bridge', snoutBridgeGeo, matTrim);
  snoutBridge.position.set(0, L.headY + 0.038 * S, L.headZ + L.headLen * 0.58);
  snoutBridge.rotation.x = 0.22;
  animGroup.add(snoutBridge);
  snoutBridgeGeo.dispose();

  // Open snarling maw, lower jaw, carved stone fangs & protruding gothic tongue
  const mawCavityGeo = makeRoundedBox(0.135 * S, 0.088 * S, 0.14 * S, 0.018 * S, 1, 2.4);
  const mawCavity = makeMesh('grotesque_maw_cavity', mawCavityGeo, matDarkStone);
  mawCavity.position.set(0, L.headY - 0.052 * S, L.headZ + L.headLen * 0.48);
  animGroup.add(mawCavity);
  mawCavityGeo.dispose();

  const lowerJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.058 * S, L.headLen * 0.54, 0.018 * S, 2, smoothVal, 0.84));
  const lowerJaw = markNamedPart(makeMesh('grotesque_lower_jaw', lowerJawGeo, matStone));
  lowerJaw.position.set(0, L.headY - 0.098 * S, L.headZ + L.headLen * 0.46);
  lowerJaw.rotation.x = 0.26;
  animGroup.add(lowerJaw);
  lowerJawGeo.dispose();

  const tongueGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [0, L.headY - 0.068 * S, L.headZ + L.headLen * 0.44],
    [0, L.headY - 0.072 * S, L.headZ + L.headLen * 0.62],
    [0, L.headY - 0.098 * S, L.headZ + L.headLen * 0.78]
  ], [0.026 * S, 0.024 * S, 0.014 * S], 8, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] }));
  const tongueMesh = markNamedPart(makeMesh('grotesque_tongue', tongueGeo, matTrim));
  animGroup.add(tongueMesh);
  tongueGeo.dispose();

  const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (const [sx, sy, rotX] of [[-1, 1, 0.15], [1, 1, 0.15], [-1, -1, -0.25], [1, -1, -0.25]]) {
    const tag = `${sy > 0 ? 'u' : 'l'}_${sx > 0 ? 'l' : 'r'}`;
    const fang = makeMesh(`grotesque_fang_${tag}`, fangGeo, matTrim);
    fang.scale.set(0.65, 1.45, 0.65);
    fang.position.set(
      sx * (sy > 0 ? 0.052 : 0.044) * S,
      L.headY + (sy > 0 ? -0.024 : -0.074) * S,
      L.headZ + L.headLen * (sy > 0 ? 0.68 : 0.64)
    );
    fang.rotation.x = rotX;
    animGroup.add(fang);
  }
  fangGeo.dispose();

  // Carved stone gargoyle forepaws gripping the console rim
  const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.115 * S, 0.020 * S, 2, 2.3));
  const talonGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const paw = markNamedPart(makeMesh(`grotesque_claw_paw_${tag}`, pawGeo, matStone));
    paw.position.set(sx * 0.128 * S, -0.125 * S, L.backD + L.projD * 0.34);
    paw.rotation.set(0.28, -sx * 0.32, sx * 0.18);
    animGroup.add(paw);

    for (const [ti, tzOff, txOff] of [[1, 0.048, -0.024], [2, 0.056, 0], [3, 0.048, 0.024]]) {
      const talon = makeMesh(`grotesque_talon_${tag}_${ti}`, talonGeo, matTrim);
      talon.scale.set(0.62, 1.35, 0.85);
      talon.position.set(
        sx * 0.128 * S + txOff * S,
        -0.148 * S,
        L.backD + L.projD * 0.34 + tzOff * S
      );
      talon.rotation.x = 0.52;
      animGroup.add(talon);
    }
  }
  pawGeo.dispose();
  talonGeo.dispose();

  // 3. CONDITIONAL STRUCTURE 1: Curved Stone Horns & Flanking Gothic Wing-Scroll Volutes
  if (L.hasHornsAndWingScrolls) {
    const collarGeo = new THREE.TorusGeometry(0.036 * S, 0.012 * S, 8, 12);
    const wingScrollPts = [
      [L.backD * 0.55, 0.24 * S],
      [L.backD * 0.55, -0.24 * S],
      [L.backD + 0.10 * S, -0.22 * S],
      [L.backD + 0.16 * S, -0.08 * S],
      [L.projD * 0.54, 0.08 * S],
      [L.projD * 0.62, 0.22 * S],
      [L.projD * 0.52, 0.26 * S]
    ];
    const wingScrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingScrollPts, 0.056 * S, 0.012 * S, {
      axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [sx * 0.082 * S, L.headY + 0.095 * S, L.headZ + L.headLen * 0.16],
        [sx * 0.165 * S, L.headY + 0.165 * S, L.headZ + L.headLen * 0.06],
        [sx * 0.225 * S, L.headY + 0.195 * S, L.headZ - L.headLen * 0.08],
        [sx * 0.205 * S, L.headY + 0.140 * S, L.headZ + L.headLen * 0.12]
      ], [0.036 * S, 0.030 * S, 0.020 * S, 0.008 * S], lodSeg(14, 8), lodSeg(8, 6)));
      const horn = markNamedPart(makeMesh(`grotesque_horn_${tag}`, hornGeo, matTrim));
      animGroup.add(horn);
      hornGeo.dispose();

      const collar = makeMesh(`grotesque_horn_collar_${tag}`, collarGeo, matDarkStone);
      collar.position.set(sx * 0.088 * S, L.headY + 0.100 * S, L.headZ + L.headLen * 0.15);
      collar.rotation.set(0.42, -sx * 0.55, sx * 0.38);
      animGroup.add(collar);

      const wingScroll = markNamedPart(makeMesh(`corbel_wing_scroll_${tag}`, wingScrollGeo, matTrim));
      wingScroll.position.set(sx * (L.bracketW * 0.5 + 0.018 * S), 0, 0);
      animGroup.add(wingScroll);
    }
    collarGeo.dispose();
    wingScrollGeo.dispose();
  }

  // 4. CONDITIONAL STRUCTURE 2: Forged Iron Mounting Straps, Bolts & Hanging Lantern Ring
  if (L.hasIronBracketAndChain) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, L.backD + 0.038 * S, 0.007 * S, 1, 2.8));
    const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBolt, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const strapX = sx * (L.backW * 0.5 + 0.006 * S);
      const strap = markNamedPart(makeMesh(`corbel_iron_strap_${tag}`, strapGeo, matIron));
      strap.position.set(strapX, 0.14 * S, (L.backD + 0.038 * S) * 0.5 - 0.006 * S);
      animGroup.add(strap);

      for (const [bi, by] of [[1, 0.21 * S], [2, 0.07 * S]]) {
        const bolt = makeMesh(`corbel_iron_bolt_${tag}_${bi}`, boltGeo, matBrass);
        bolt.position.set(strapX + sx * 0.016 * S, by, L.backD * 0.58);
        animGroup.add(bolt);
      }
    }
    strapGeo.dispose();
    boltGeo.dispose();

    const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.044 * S, 0.009 * S, 1, 2.6));
    const ringMount = makeMesh('corbel_iron_ring_mount', ringMountGeo, matIron);
    ringMount.position.set(0, L.pendantY - 0.145 * S, L.pendantZ);
    animGroup.add(ringMount);
    ringMountGeo.dispose();

    const mainRingGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 16);
    const mainRing = markNamedPart(makeMesh('corbel_iron_ring', mainRingGeo, matIron));
    mainRing.position.set(0, L.pendantY - 0.195 * S, L.pendantZ);
    mainRing.rotation.set(0.08, 0.14, 0.06);
    animGroup.add(mainRing);
    mainRingGeo.dispose();

    const chainGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 8, 12);
    const link1 = makeMesh('corbel_chain_link_1', chainGeo, matIron);
    link1.position.set(0, L.pendantY - 0.258 * S, L.pendantZ + 0.004 * S);
    link1.rotation.set(0, Math.PI * 0.5 + 0.12, 0.05);
    animGroup.add(link1);

    const link2 = makeMesh('corbel_chain_link_2', chainGeo, matIron);
    link2.position.set(0, L.pendantY - 0.296 * S, L.pendantZ + 0.006 * S);
    link2.rotation.set(0.06, 0.18, -0.04);
    animGroup.add(link2);
    chainGeo.dispose();
  }

  // 5. TERTIARY DETAIL: Asymmetric Moss Tufts, Carved Abacus Relief & Front Frieze Decal
  for (const [mi, mx, my, mz, mr, sxScale] of [
    [1, -L.abacusW * 0.34, L.abacusTopY - L.abacusUpperH + 0.006 * S, L.abacusD * 0.72, 0.032 * S, 1.35],
    [2, L.abacusW * 0.28, L.abacusTopY - 0.010 * S, L.abacusD * 0.32, 0.026 * S, 1.25],
    [3, -0.12 * S, L.headY + 0.11 * S, L.headZ + L.headLen * 0.05, 0.024 * S, 1.15]
  ]) {
    const mossGeo = makeSmoothBlob(mr, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: sxScale, scaleY: 0.55, scaleZ: 1.0, seed: 19 + mi * 7
    });
    const moss = makeMesh(`corbel_moss_tuft_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(moss);
    mossGeo.dispose();
  }

  const matFriezeDecal = makeCanvasDecal('mat_corbel_frieze_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(28, 26, 24, 0.85)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B49';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E0D6C3';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 5; i++) {
      const cx = 36 + i * ((w - 72) / 4);
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 14, h * 0.72);
      ctx2d.quadraticCurveTo(cx, h * 0.18, cx + 14, h * 0.72);
      ctx2d.stroke();
    }
  }, { width: 256, height: 64, roughness: 0.76, metalness: 0.12 });
  mountSurfaceDecal('corbel_front_frieze_decal', abacusUpper, matFriezeDecal, [L.abacusW * 0.78, L.abacusUpperH * 0.64], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopRuneDecal = makeCanvasDecal('mat_corbel_top_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 38, 34, 0.82)';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.82, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.18, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.84, metalness: 0.04 });
  mountSurfaceDecal('corbel_abacus_mason_mark', abacusUpper, matTopRuneDecal, [Math.min(L.abacusW, L.abacusD) * 0.58, Math.min(L.abacusW, L.abacusD) * 0.58], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. SOCKETS & ANALYTICAL COLLIDERS
  addSocket('top_stack', animGroup, [0, L.abacusTopY, L.abacusD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('mouth_fx', animGroup, [0, L.headY - 0.055 * S, L.headZ + L.headLen * 0.74], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider([abacusUpper, abacusLower], {
    name: 'col_corbel_abacus',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([backPlate, bracketSpine, cranium, lowerJaw, pendantDrop], {
    name: 'col_corbel_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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