// Asset: headless_stone_knight_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized weathered stone knight monument with fractured neck hollow, grounded greatsword, and stepped plinth.

export const meta = {
  id: 'headless_stone_knight_statue',
  name: 'Headless Stone Knight Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_marker', 'lore_inspectable', 'customizable_colorway'],
  sceneTags: ['dungeon', 'statue', 'knight', 'headless', 'stone', 'ruin', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    neck_socket: 'Fractured stone collar recess for placing a severed helm, cursed skull, or arcane flame',
    plinth_offering_slot: 'Front-right plinth ledge for candles, offerings, or dungeon quest relics',
    top_stack: 'Top of the greatsword pommel for floating status runes or quest signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'mossy_crypt', 'obsidian_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.36,
      max: 0.72,
      step: 0.04
    },
    hasFallenHelm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStoneCape: {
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
      label: 'Weathered Granite Vigil',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        plinthHeight: 0.52,
        hasFallenHelm: true,
        hasStoneCape: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Ruined Effigy',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        plinthHeight: 0.36,
        hasFallenHelm: false,
        hasStoneCape: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Obsidian Monument',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '#FF9E2C',
        plinthHeight: 0.72,
        hasFallenHelm: true,
        hasStoneCape: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Haunted Crypt Vigil',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '#00E5FF',
        plinthHeight: 0.56,
        hasFallenHelm: true,
        hasStoneCape: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Cloakless Mossy Sentinel',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '#FF3B6B',
        plinthHeight: 0.48,
        hasFallenHelm: true,
        hasStoneCape: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'dungeon_stone_brazier',
    'cracked_knight_shield_rack',
    'mossy_crypt_sarcophagus',
    'rune_carved_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeDiamondBlade,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_crypt', 'obsidian_basalt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.36, 0.72, 0.52);
  const hasFallenHelm = options.hasFallenHelm !== undefined ? Boolean(options.hasFallenHelm) : true;
  const hasStoneCape = options.hasStoneCape !== undefined ? Boolean(options.hasStoneCape) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasFallenHelm, hasStoneCape, nightMode, scale: scaleVal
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
    weathered_granite: {
      stone: '#848C96',
      stoneDark: '#59616C',
      bronze: '#B89452',
      moss: '#486E42',
      rune: '#00E5FF'
    },
    mossy_crypt: {
      stone: '#737D76',
      stoneDark: '#4B544F',
      bronze: '#8FA382',
      moss: '#3B6E3C',
      rune: '#3FB950'
    },
    obsidian_basalt: {
      stone: '#484E59',
      stoneDark: '#2E333B',
      bronze: '#D4A24C',
      moss: '#4E5B48',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const pTotalH = plinthHeight * S;
  const pStepH = pTotalH * 0.24;
  const pCapH = pTotalH * 0.18;
  const pMidH = pTotalH - pStepH - pCapH;
  const pStepW = 1.08 * S;
  const pStepD = 1.04 * S;
  const pMidW = 0.84 * S;
  const pMidD = 0.80 * S;
  const pCapW = 0.98 * S;
  const pCapD = 0.94 * S;
  const plinthTopY = pTotalH;

  const stanceX = 0.165 * S;
  const footH = 0.105 * S;
  const greaveH = 0.44 * S;
  const thighH = 0.34 * S;
  const hipY = plinthTopY + footH + greaveH + thighH - 0.04 * S;
  const torsoH = 0.56 * S;
  const shoulderY = hipY + torsoH - 0.04 * S;
  const gorgetY = hipY + torsoH + 0.03 * S;
  const neckBreakY = gorgetY + 0.085 * S;
  const swordZ = 0.275 * S;
  const swordGuardY = hipY + 0.08 * S;
  const swordPommelY = swordGuardY + 0.26 * S;

  const L = strictLayout({
    S,
    pTotalH,
    pStepH,
    pMidH,
    pCapH,
    pStepW,
    pStepD,
    pMidW,
    pMidD,
    pCapW,
    pCapD,
    plinthTopY,
    stanceX,
    footH,
    greaveH,
    thighH,
    hipY,
    torsoH,
    shoulderY,
    gorgetY,
    neckBreakY,
    swordZ,
    swordGuardY,
    swordPommelY,
    hasFallenHelm,
    hasStoneCape
  });

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matMoss = makeMat('mat_statue_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark'
  });
  const matRune = makeMat('mat_statue_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
    if (matByName.mat_statue_moss) matByName.mat_statue_moss.color.set(p.moss);
    if (matByName.mat_statue_rune) {
      matByName.mat_statue_rune.color.set(rColor);
      setDayEmissive(matByName.mat_statue_rune, rColor, 0.16);
      setNightEmissive(matByName.mat_statue_rune, rColor, 1.45);
    }
  });

  // ---- 1. Stepped Stone Plinth & Heraldic Plaque ----
  const plinthNodes = [];

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pStepW, L.pStepH, L.pStepD, 0.024 * S, {
    segments: 2, smoothness: 2.45, taper: 0.96
  }));
  const stepMesh = markNamedPart(makeMesh('plinth_base_step', stepGeo, matStoneDark));
  stepMesh.position.set(0, L.pStepH * 0.5, 0);
  animGroup.add(stepMesh);
  plinthNodes.push(stepMesh);
  stepGeo.dispose();

  const midGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pMidW, L.pMidH + 0.016 * S, L.pMidD, 0.020 * S, {
    segments: 2, smoothness: 2.5, taper: 0.97
  }));
  const midMesh = markNamedPart(makeMesh('plinth_pedestal_core', midGeo, matStone));
  midMesh.position.set(0, L.pStepH + L.pMidH * 0.5, 0);
  animGroup.add(midMesh);
  plinthNodes.push(midMesh);
  midGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pCapW, L.pCapH + 0.012 * S, L.pCapD, 0.022 * S, {
    segments: 2, smoothness: 2.4, taper: 1.03
  }));
  const capMesh = markNamedPart(makeMesh('plinth_top_cornice', capGeo, matStone));
  capMesh.position.set(0, L.pStepH + L.pMidH + L.pCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(capMesh);
  plinthNodes.push(capMesh);
  capGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.pMidH + 0.024 * S, 0.11 * S, 0.014 * S, 2, 2.5));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.032 * S, 0.128 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.pMidW * 0.5 - 0.018 * S);
      const pz = sz * (L.pMidD * 0.5 - 0.018 * S);
      const pillar = makeMesh(`plinth_corner_buttress_${tag}`, pillarGeo, matStoneDark);
      pillar.position.set(px, L.pStepH + L.pMidH * 0.5, pz);
      animGroup.add(pillar);

      const band = makeMesh(`plinth_corner_band_${tag}`, bandGeo, matBronze);
      band.position.set(px, L.pStepH + L.pMidH * 0.78, pz);
      animGroup.add(band);
    }
  }
  pillarGeo.dispose();
  bandGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, Math.min(0.19 * S, L.pMidH * 0.72), 0.028 * S, 0.008 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('plinth_front_plaque_frame', plaqueFrameGeo, matBronze));
  plaqueFrame.position.set(0, L.pStepH + L.pMidH * 0.52, L.pMidD * 0.5 + 0.006 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_statue_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333942';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A258';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5D3A8';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIR VANE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#B89452';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('WARDEN OF ASH', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.22 });
  mountSurfaceDecal('plinth_front_inscription', plaqueFrame, matPlaqueDecal, [0.40 * S, Math.min(0.145 * S, L.pMidH * 0.56)], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backSealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.11 * S], [0.14 * S, 0.11 * S], [0.11 * S, -0.04 * S], [0, -0.14 * S], [-0.11 * S, -0.04 * S]],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const backSeal = markNamedPart(makeMesh('plinth_back_heraldic_seal', backSealGeo, matBronze));
  backSeal.position.set(0, L.pStepH + L.pMidH * 0.52, -(L.pMidD * 0.5 + 0.006 * S));
  animGroup.add(backSeal);
  backSealGeo.dispose();

  const plinthRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const plinthRune = makeMesh('plinth_front_rune_gem', plinthRuneGeo, matRune, false);
  plinthRune.scale.set(1.2, 0.7, 0.6);
  plinthRune.position.set(0, L.plinthTopY - L.pCapH * 0.5, L.pCapD * 0.5 + 0.004 * S);
  animGroup.add(plinthRune);
  plinthRuneGeo.dispose();

  // ---- 2. Knight Armored Legs, Greaves & Layered Tassets ----
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.footH, 0.25 * S, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.86
  }));
  const toeCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.072 * S, {
    wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.2, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.15, seed: 3
  })));
  const greaveGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.082 * S, 0.04 * S],
    [0.074 * S, L.greaveH * 0.48],
    [0.092 * S, L.greaveH * 0.88],
    [0.085 * S, L.greaveH],
    [0, L.greaveH]
  ], 12, [1.0, 1.0, 1.08]);
  const poleynGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.072 * S], [0.068 * S, 0.015 * S], [0.048 * S, -0.065 * S], [0, -0.082 * S], [-0.048 * S, -0.065 * S], [-0.068 * S, 0.015 * S]],
    0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const thighGeo = makeLatheProfile([
    [0, 0],
    [0.086 * S, 0],
    [0.096 * S, L.thighH * 0.45],
    [0.112 * S, L.thighH],
    [0, L.thighH]
  ], 12, [1.0, 1.0, 1.06]);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const footX = sx * L.stanceX;
    const footYaw = sx * 0.14;

    const sabaton = markNamedPart(makeMesh(`knight_sabaton_${tag}`, sabatonGeo, matStoneDark));
    sabaton.position.set(footX, L.plinthTopY + L.footH * 0.5 - 0.014 * S, 0.03 * S);
    sabaton.rotation.y = footYaw;
    animGroup.add(sabaton);

    const toeCap = makeMesh(`knight_toecap_${tag}`, toeCapGeo, matStone);
    toeCap.position.set(footX + sx * 0.015 * S, L.plinthTopY + L.footH * 0.38 - 0.010 * S, 0.145 * S);
    toeCap.rotation.y = footYaw;
    animGroup.add(toeCap);

    const greave = markNamedPart(makeMesh(`knight_greave_${tag}`, greaveGeo, matStone));
    greave.position.set(footX, L.plinthTopY + L.footH - 0.032 * S, -0.01 * S);
    greave.rotation.z = -sx * 0.04;
    animGroup.add(greave);

    const poleyn = makeMesh(`knight_poleyn_${tag}`, poleynGeo, matBronze);
    poleyn.position.set(footX * 0.96, L.plinthTopY + L.footH + L.greaveH - 0.04 * S, 0.082 * S);
    poleyn.rotation.y = footYaw * 0.6;
    animGroup.add(poleyn);

    const thigh = makeMesh(`knight_cuisse_${tag}`, thighGeo, matStoneDark);
    thigh.position.set(footX * 0.88, L.plinthTopY + L.footH + L.greaveH - 0.06 * S, -0.015 * S);
    thigh.rotation.z = sx * 0.06;
    animGroup.add(thigh);
  }
  sabatonGeo.dispose();
  toeCapGeo.dispose();
  greaveGeo.dispose();
  poleynGeo.dispose();
  thighGeo.dispose();

  const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.27 * S, 0.032 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94
  }));
  const pelvisMesh = makeMesh('knight_pelvis_fauld', pelvisGeo, matStoneDark);
  pelvisMesh.position.set(0, L.hipY + 0.02 * S, -0.01 * S);
  animGroup.add(pelvisMesh);
  pelvisGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.45 * S, 0.072 * S, 0.30 * S, 0.016 * S, 2, 2.5));
  const beltMesh = markNamedPart(makeMesh('knight_waist_belt', beltGeo, matBronze));
  beltMesh.position.set(0, L.hipY + 0.08 * S, -0.01 * S);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.092 * S, 0.038 * S, 0.010 * S, 1, 2.6));
  const buckle = makeMesh('knight_belt_buckle', buckleGeo, matBronze);
  buckle.position.set(0, L.hipY + 0.08 * S, 0.152 * S);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const tassetSideGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.24 * S, 0.032 * S, 1.6, 0.5, { segX: 6, segY: 6, oval: 0.35 }));
  for (const sx of [-1, 1]) {
    const tasset = makeMesh(`knight_tasset_${sx > 0 ? 'l' : 'r'}`, tassetSideGeo, matStone);
    tasset.position.set(sx * 0.22 * S, L.hipY - 0.06 * S, -0.01 * S);
    tasset.rotation.set(0, sx * Math.PI * 0.5, sx * 0.14);
    animGroup.add(tasset);
  }
  tassetSideGeo.dispose();

  const tassetFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0.12 * S], [0.095 * S, 0.12 * S], [0.075 * S, -0.08 * S], [0, -0.14 * S], [-0.075 * S, -0.08 * S]],
    0.030 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const tassetFront = makeMesh('knight_tasset_front', tassetFrontGeo, matStone);
  tassetFront.position.set(0, L.hipY - 0.07 * S, 0.135 * S);
  tassetFront.rotation.x = -0.08;
  animGroup.add(tassetFront);
  const tassetBack = makeMesh('knight_tasset_back', tassetFrontGeo, matStone);
  tassetBack.position.set(0, L.hipY - 0.07 * S, -0.155 * S);
  tassetBack.rotation.x = 0.08;
  animGroup.add(tassetBack);
  tassetFrontGeo.dispose();

  // ---- 3. Heroic Gothic Cuirass, Back Spine & Fractured Headless Neck ----
  const cuirassGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.torsoH, 0.30 * S, 0.048 * S, {
    segments: 2, smoothness: 2.3, taper: 1.24
  }));
  const cuirassMesh = markNamedPart(makeMesh('knight_cuirass', cuirassGeo, matStone));
  cuirassMesh.position.set(0, L.hipY + L.torsoH * 0.5 + 0.02 * S, -0.01 * S);
  animGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.22 * S], [0.095 * S, 0.14 * S], [0.062 * S, -0.18 * S], [0, -0.23 * S], [-0.062 * S, -0.18 * S], [-0.095 * S, 0.14 * S]],
    0.044 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const chestKeel = makeMesh('knight_chest_keel', keelGeo, matStone);
  chestKeel.position.set(0, L.hipY + L.torsoH * 0.56, 0.152 * S);
  chestKeel.rotation.x = -0.10;
  animGroup.add(chestKeel);
  keelGeo.dispose();

  const chestEmblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.085 * S], [0.065 * S, 0.03 * S], [0.045 * S, -0.07 * S], [0, -0.095 * S], [-0.045 * S, -0.07 * S], [-0.065 * S, 0.03 * S]],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const chestEmblem = makeMesh('knight_chest_crest', chestEmblemGeo, matBronze);
  chestEmblem.position.set(0, L.hipY + L.torsoH * 0.64, 0.182 * S);
  chestEmblem.rotation.x = -0.10;
  animGroup.add(chestEmblem);
  chestEmblemGeo.dispose();

  const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.055 * S, 0.014 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const sp = makeMesh(`knight_back_spine_${i + 1}`, spinePlateGeo, matStoneDark);
    sp.position.set(0, L.hipY + 0.18 * S + i * 0.135 * S, -(0.165 * S + i * 0.010 * S));
    animGroup.add(sp);
  }
  spinePlateGeo.dispose();

  const gorgetGeo = makeLatheProfile([
    [0, 0],
    [0.19 * S, 0],
    [0.21 * S, 0.035 * S],
    [0.17 * S, 0.095 * S],
    [0.135 * S, 0.115 * S],
    [0.095 * S, 0.075 * S],
    [0, 0.065 * S]
  ], 16, [1.08, 1.0, 0.94]);
  const gorgetMesh = markNamedPart(makeMesh('knight_gorget_collar', gorgetGeo, matStoneDark));
  gorgetMesh.position.set(0, L.gorgetY - 0.025 * S, -0.01 * S);
  animGroup.add(gorgetMesh);
  gorgetGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const rv = makeMesh(`knight_gorget_rivet_${i + 1}`, rivetGeo, matBronze);
    rv.position.set(Math.cos(ang) * 0.185 * S, L.gorgetY + 0.022 * S, -0.01 * S + Math.sin(ang) * 0.162 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const neckStumpGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 7, amp: 0.18, freq: 3.4, scaleX: 1.08, scaleY: 0.72, scaleZ: 0.98, seed: 19
  })));
  const neckStump = markNamedPart(makeMesh('knight_fractured_neck_stump', neckStumpGeo, matStone));
  neckStump.position.set(0, L.neckBreakY - 0.022 * S, -0.01 * S);
  neckStump.rotation.set(0.08, 0.35, -0.14);
  animGroup.add(neckStump);
  neckStumpGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.036 * S, 0.088 * S, 5)));
  const shardPlacements = [
    [0.055 * S, 0.018 * S, 0.028 * S, 0.22, 0.4, -0.28],
    [-0.062 * S, 0.024 * S, -0.024 * S, -0.18, 1.6, 0.32],
    [0.012 * S, 0.012 * S, -0.056 * S, -0.34, 2.7, 0.12]
  ];
  for (const [idx, [sx, sy, sz, rx, ry, rz]] of shardPlacements.entries()) {
    const sh = makeMesh(`knight_neck_shard_${idx + 1}`, shardGeo, matStoneDark);
    sh.position.set(sx, L.neckBreakY + sy, -0.01 * S + sz);
    sh.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
    animGroup.add(sh);
  }
  shardGeo.dispose();

  const neckRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
  const neckRune = markNamedPart(makeMesh('knight_neck_rune_core', neckRuneGeo, matRune, false));
  neckRune.position.set(0, L.neckBreakY + 0.018 * S, -0.006 * S);
  neckRune.rotation.set(0.2, 0.5, 0.15);
  animGroup.add(neckRune);
  neckRuneGeo.dispose();

  // ---- 4. Asymmetric Pauldrons, Arms & Grounded Stone Greatsword ----
  const pauldronOuterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.25 * S, 0.24 * S, 0.036 * S, 2.3, 1.8, { segX: 8, segY: 6, oval: 0.45 }));
  const pauldronLowerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.16 * S, 0.028 * S, 2.2, 1.4, { segX: 8, segY: 5, oval: 0.35 }));
  const pauldronChippedGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(0.23 * S, 0.21 * S, 0.034 * S, 2.1, 1.6, { segX: 6, segY: 5, oval: 0.4 })));

  const pauldronL1 = markNamedPart(makeMesh('knight_pauldron_l_upper', pauldronOuterGeo, matStone));
  pauldronL1.position.set(0.305 * S, L.shoulderY + 0.035 * S, -0.01 * S);
  pauldronL1.rotation.set(0.04, Math.PI * 0.5, 0.42);
  animGroup.add(pauldronL1);

  const pauldronL2 = makeMesh('knight_pauldron_l_lower', pauldronLowerGeo, matBronze);
  pauldronL2.position.set(0.328 * S, L.shoulderY - 0.068 * S, -0.01 * S);
  pauldronL2.rotation.set(0.04, Math.PI * 0.5, 0.24);
  animGroup.add(pauldronL2);

  const pauldronR = markNamedPart(makeMesh('knight_pauldron_r_chipped', pauldronChippedGeo, matStoneDark));
  pauldronR.position.set(-0.295 * S, L.shoulderY + 0.018 * S, -0.01 * S);
  pauldronR.rotation.set(-0.06, -Math.PI * 0.5, -0.36);
  animGroup.add(pauldronR);

  pauldronOuterGeo.dispose();
  pauldronLowerGeo.dispose();
  pauldronChippedGeo.dispose();

  const mossPauldronGeo = makeSmoothBlob(0.075 * S, {
    wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.2, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: 11
  });
  const mossPauldron = makeMesh('moss_pauldron_l', mossPauldronGeo, matMoss);
  mossPauldron.position.set(0.285 * S, L.shoulderY + 0.105 * S, -0.01 * S);
  mossPauldron.rotation.z = -0.35;
  animGroup.add(mossPauldron);
  mossPauldronGeo.dispose();

  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.115 * S, 0.125 * S, 0.022 * S, 2, 2.35));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const shoulderPt = [sx * 0.275 * S, L.shoulderY - 0.01 * S, -0.01 * S];
    const elbowPt = [sx * 0.285 * S, L.shoulderY - 0.24 * S, 0.11 * S];
    const wristPt = [sx * 0.078 * S, L.swordPommelY - 0.08 * S, L.swordZ - 0.01 * S];

    const armGeo = makeTaperedTube([shoulderPt, elbowPt, wristPt], [0.078 * S, 0.066 * S, 0.056 * S], 14, 10, {
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`knight_arm_${tag}`, armGeo, matStone));
    animGroup.add(armMesh);
    armGeo.dispose();

    const gauntlet = markNamedPart(makeMesh(`knight_gauntlet_${tag}`, gauntletGeo, matStoneDark));
    gauntlet.position.set(sx * 0.052 * S, L.swordPommelY - 0.075 * S - (sx > 0 ? 0.0 : 0.055 * S), L.swordZ);
    gauntlet.rotation.set(0.18, sx * 0.25, 0);
    animGroup.add(gauntlet);
  }
  gauntletGeo.dispose();

  // Grounded Stone Greatsword planted vertically into the plinth
  const bladeLen = (L.swordGuardY - L.plinthTopY) + 0.03 * S;
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.128 * S, 0.095 * S, 0.038 * S, 0.16));
  const swordBlade = markNamedPart(makeMesh('knight_greatsword_blade', bladeGeo, matStone));
  swordBlade.position.set(0, L.swordGuardY, L.swordZ);
  swordBlade.rotation.x = Math.PI;
  animGroup.add(swordBlade);
  bladeGeo.dispose();

  const crossguardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.26 * S, 0.022 * S], [-0.09 * S, 0.044 * S], [0.09 * S, 0.044 * S], [0.26 * S, 0.022 * S],
      [0.24 * S, -0.028 * S], [0.075 * S, -0.040 * S], [-0.075 * S, -0.040 * S], [-0.24 * S, -0.028 * S]
    ],
    0.054 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const swordGuard = markNamedPart(makeMesh('knight_greatsword_crossguard', crossguardGeo, matBronze));
  swordGuard.position.set(0, L.swordGuardY, L.swordZ);
  animGroup.add(swordGuard);
  crossguardGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.026 * S, 0.11 * S],
    [0.030 * S, 0.22 * S],
    [0, 0.22 * S]
  ], 10);
  const swordGrip = makeMesh('knight_greatsword_grip', gripGeo, matStoneDark);
  swordGrip.position.set(0, L.swordGuardY + 0.02 * S, L.swordZ);
  animGroup.add(swordGrip);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const swordPommel = markNamedPart(makeMesh('knight_greatsword_pommel', pommelGeo, matBronze));
  swordPommel.position.set(0, L.swordPommelY, L.swordZ);
  animGroup.add(swordPommel);
  pommelGeo.dispose();

  const swordRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const swordRune = makeMesh('knight_greatsword_rune', swordRuneGeo, matRune, false);
  swordRune.scale.set(0.85, 1.4, 0.55);
  swordRune.position.set(0, L.swordGuardY, L.swordZ + 0.032 * S);
  animGroup.add(swordRune);
  swordRuneGeo.dispose();

  // ---- 5. Optional Sculpted Stone Cape (hasStoneCape) ----
  if (L.hasStoneCape) {
    const capeLen = (L.shoulderY - L.plinthTopY) * 0.88;
    const capeGeo = makeSubdividedSheet(0.54 * S, capeLen, 0.042 * S, {
      segX: 10,
      segY: 12,
      topWidthRatio: 0.92,
      bottomWidthRatio: 1.38,
      curveZ: -0.05 * S,
      slopeZ: -0.17 * S,
      wrapCurvX: 1.1,
      pleatAmp: 0.026 * S,
      pleatCount: 4,
      centered: false
    });
    const capeMesh = markNamedPart(makeMesh('knight_stone_cape', capeGeo, matStoneDark));
    capeMesh.position.set(0, L.shoulderY + 0.02 * S, -0.17 * S);
    animGroup.add(capeMesh);
    capeGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.054 * S, 0.036 * S, 0.010 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`knight_cape_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBronze);
      clasp.position.set(sx * 0.21 * S, L.shoulderY + 0.04 * S, 0.095 * S);
      clasp.rotation.y = sx * 0.35;
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const mossBackGeo = makeSmoothBlob(0.085 * S, {
      wSeg: 8, hSeg: 6, amp: 0.20, freq: 3.0, scaleX: 1.6, scaleY: 0.45, scaleZ: 1.1, seed: 23
    });
    const mossBack = makeMesh('moss_cape_hem', mossBackGeo, matMoss);
    mossBack.position.set(-0.14 * S, L.plinthTopY + 0.03 * S, -0.34 * S);
    animGroup.add(mossBack);
    mossBackGeo.dispose();
  }

  // ---- 6. Optional Fallen Stone Greathelm & Rubble (hasFallenHelm) ----
  if (L.hasFallenHelm) {
    const helmGeo = makeLatheProfile([
      [0, 0],
      [0.112 * S, 0],
      [0.118 * S, 0.14 * S],
      [0.108 * S, 0.21 * S],
      [0.068 * S, 0.255 * S],
      [0, 0.268 * S]
    ], 14, [0.96, 1.0, 1.05]);
    const fallenHelm = markNamedPart(makeMesh('plinth_fallen_greathelm', helmGeo, matStone));
    fallenHelm.position.set(0.325 * S, L.plinthTopY + 0.088 * S, 0.295 * S);
    fallenHelm.rotation.set(0.42, -0.68, 0.56);
    animGroup.add(fallenHelm);
    helmGeo.dispose();

    const visorBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.034 * S, 0.042 * S, 0.008 * S, 1, 2.6));
    const visorBand = makeMesh('fallen_helm_visor_cross', visorBandGeo, matBronze);
    visorBand.position.set(0.365 * S, L.plinthTopY + 0.148 * S, 0.355 * S);
    visorBand.rotation.set(0.42, -0.68, 0.56);
    animGroup.add(visorBand);
    visorBandGeo.dispose();

    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, {
      wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.8, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.1, seed: 31
    })));
    const rubbleSpecs = [
      [0.21 * S, 0.014 * S, 0.37 * S, 0.9],
      [0.40 * S, 0.012 * S, 0.15 * S, 0.72],
      [-0.36 * S, 0.014 * S, 0.33 * S, 0.85]
    ];
    for (const [idx, [rx, ry, rz, sc]] of rubbleSpecs.entries()) {
      const rb = makeMesh(`plinth_rubble_chunk_${idx + 1}`, rubbleGeo, matStoneDark);
      rb.position.set(rx, L.plinthTopY + ry, rz);
      rb.scale.setScalar(sc);
      rb.rotation.set(0.2 * idx, 1.1 * idx, -0.15 * idx);
      animGroup.add(rb);
    }
    rubbleGeo.dispose();

    const mossCornerGeo = makeSmoothBlob(0.072 * S, {
      wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.1, scaleX: 1.4, scaleY: 0.45, scaleZ: 1.2, seed: 41
    });
    const mossCorner = makeMesh('moss_plinth_front_l', mossCornerGeo, matMoss);
    mossCorner.position.set(0.38 * S, L.pStepH + 0.014 * S, 0.41 * S);
    animGroup.add(mossCorner);
    mossCornerGeo.dispose();
  }

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('neck_socket', animGroup, [0, L.neckBreakY + 0.045 * S, -0.01 * S], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'vfx_status']
  });
  addSocket('plinth_offering_slot', animGroup, [-0.28 * S, L.plinthTopY, 0.32 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.swordPommelY + 0.055 * S, L.swordZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthNodes, {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_statue_knight_body',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.neckBreakY - L.plinthTopY) * 0.5, 0.04 * S],
    radius: 0.34 * S,
    height: (L.neckBreakY - L.plinthTopY),
    axis: 'y',
    layer: 'prop'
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