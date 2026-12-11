// Asset: broken_marble_cherub | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted weathered marble cherub statue with snapped right wing/arm, stepped gothic pedestal, and optional fallen fragments + votive lantern.

export const meta = {
  id: 'broken_marble_cherub',
  name: 'Broken Marble Cherub',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'landmark_focal', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['gothic', 'statue', 'cherub', 'marble', 'ruins', 'cemetery', 'garden', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth approach point for candles, flowers, or small ground props',
    roof_mount: 'Crown of cherub statue for perched birds, snow caps, or status VFX',
    top_stack: 'Front cornice ledge of pedestal for votive offerings or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_white',
      options: ['carrara_white', 'weathered_moss', 'obsidian_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.45,
      max: 1.05,
      step: 0.05
    },
    hasFallenFragments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVotiveLantern: {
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
      label: 'Carrara Garden Ruin',
      values: {
        colorway: 'carrara_white',
        accentColor: '',
        pedestalHeight: 0.72,
        hasFallenFragments: true,
        hasVotiveLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Crypt Plinth',
      values: {
        colorway: 'weathered_moss',
        accentColor: '',
        pedestalHeight: 0.45,
        hasFallenFragments: false,
        hasVotiveLantern: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Cathedral Monument',
      values: {
        colorway: 'carrara_white',
        accentColor: '',
        pedestalHeight: 1.05,
        hasFallenFragments: true,
        hasVotiveLantern: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Moonlit Votive Shrine',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '#FF9E2C',
        pedestalHeight: 0.80,
        hasFallenFragments: true,
        hasVotiveLantern: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Bare Weathered Torso',
      values: {
        colorway: 'weathered_moss',
        accentColor: '#00E5FF',
        pedestalHeight: 0.90,
        hasFallenFragments: false,
        hasVotiveLantern: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'gothic_iron_cemetery_fence',
    'weathered_stone_gargoyle',
    'mossy_tombstone_cluster',
    'wrought_iron_garden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, createHumanoidTorsoSpec, makeFeatherGeo,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_white', 'weathered_moss', 'obsidian_basalt'], 'carrara_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.45, 1.05, 0.72);
  const hasFallenFragments = options.hasFallenFragments !== undefined ? Boolean(options.hasFallenFragments) : true;
  const hasVotiveLantern = options.hasVotiveLantern !== undefined ? Boolean(options.hasVotiveLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    pedestalHeight,
    hasFallenFragments,
    hasVotiveLantern,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    carrara_white: {
      marble: '#E9E5DC',
      fracture: '#C7C1B5',
      plinth: '#6E747E',
      bronze: '#8C7448',
      moss: '#4F7A44',
      glow: '#FF9E2C'
    },
    weathered_moss: {
      marble: '#D5D2C5',
      fracture: '#A8A899',
      plinth: '#5B6460',
      bronze: '#6D7A62',
      moss: '#3E6E38',
      glow: '#88E5B8'
    },
    obsidian_basalt: {
      marble: '#5B626E',
      fracture: '#414752',
      plinth: '#2E333C',
      bronze: '#C89B4B',
      moss: '#3D5C48',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.14 * S;
  const plinthD = 1.14 * S;
  const plinthH = 0.14 * S;
  const stepW = 0.84 * S;
  const stepD = 0.84 * S;
  const stepH = 0.09 * S;
  const shaftW = 0.56 * S;
  const shaftD = 0.56 * S;
  const shaftH = pedestalHeight * S;
  const neckW = 0.62 * S;
  const neckD = 0.62 * S;
  const neckH = 0.06 * S;
  const corniceW = 0.72 * S;
  const corniceD = 0.72 * S;
  const corniceH = 0.08 * S;
  const stepBaseY = plinthH - 0.012 * S;
  const shaftBaseY = stepBaseY + stepH - 0.012 * S;
  const neckBaseY = shaftBaseY + shaftH - 0.012 * S;
  const corniceBaseY = neckBaseY + neckH - 0.012 * S;
  const pedestalTopY = corniceBaseY + corniceH;
  const cloudH = 0.12 * S;
  const cherubBaseY = pedestalTopY + cloudH * 0.72;
  const legsH = 0.24 * S;
  const torsoH = 0.34 * S;
  const torsoBaseY = cherubBaseY + legsH * 0.82;
  const headH = 0.28 * S;
  const headCenterY = torsoBaseY + torsoH + headH * 0.42;
  const headCenterZ = 0.028 * S;
  const cherubTopY = headCenterY + headH * 0.56;

  const L = strictLayout({
    S,
    plinthW,
    plinthD,
    plinthH,
    stepW,
    stepD,
    stepH,
    shaftW,
    shaftD,
    shaftH,
    neckW,
    neckD,
    neckH,
    corniceW,
    corniceD,
    corniceH,
    stepBaseY,
    shaftBaseY,
    neckBaseY,
    corniceBaseY,
    pedestalTopY,
    cloudH,
    cherubBaseY,
    legsH,
    torsoH,
    torsoBaseY,
    headH,
    headCenterY,
    headCenterZ,
    cherubTopY,
    hasFallenFragments,
    hasVotiveLantern
  });

  const matMarble = makeMat('mat_cherub_marble', 'primary_surface', {
    color: pal.marble,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFracture = makeMat('mat_cherub_fracture', 'stone_mineral', {
    color: pal.fracture,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone',
    aoMode: 'warm'
  });
  const matPlinth = makeMat('mat_cherub_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.90,
    metalness: 0.03,
    microKind: 'stone',
    aoMode: 'cool'
  });
  const matBronze = makeMat('mat_cherub_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matMoss = makeMat('mat_cherub_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.88,
    metalness: 0.01,
    aoMode: 'warm'
  });
  const matGlass = makeMat('mat_cherub_glass', 'glass_clear', {
    color: '#D8ECFA',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cherub_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cherub_marble) matByName.mat_cherub_marble.color.set(p.marble);
    if (matByName.mat_cherub_fracture) matByName.mat_cherub_fracture.color.set(p.fracture);
    if (matByName.mat_cherub_plinth) matByName.mat_cherub_plinth.color.set(p.plinth);
    if (matByName.mat_cherub_bronze) matByName.mat_cherub_bronze.color.set(p.bronze);
    if (matByName.mat_cherub_moss) matByName.mat_cherub_moss.color.set(p.moss);
    if (matByName.mat_cherub_glow) {
      matByName.mat_cherub_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cherub_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cherub_glow, gHex, 1.50);
    }
  });

  // ---- 1. Stepped Gothic Plinth & Weathered Pedestal ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.4, 0.96);
  const plinthMesh = markNamedPart(makeMesh('cherub_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.022 * S, 2, 2.45, 0.95);
  const stepMesh = markNamedPart(makeMesh('cherub_plinth_step', stepGeo, matPlinth));
  stepMesh.position.set(0, L.stepBaseY + L.stepH * 0.5, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const shaftGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.024 * S, 2, 2.45, 0.94);
  const shaftMesh = markNamedPart(makeMesh('cherub_pedestal_shaft', shaftGeo, matFracture));
  shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.shaftH * 0.92, 0.068 * S, 0.012 * S, 1, 2.6, 0.94));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matPlinth);
      pilaster.position.set(sx * (L.shaftW * 0.45), L.shaftBaseY + L.shaftH * 0.5, sz * (L.shaftD * 0.45));
      animGroup.add(pilaster);
    }
  }
  pilasterGeo.dispose();

  const neckGeo = makeRoundedBox(L.neckW, L.neckH, L.neckD, 0.018 * S, 2, 2.45, 1.04);
  const neckMesh = makeMesh('cherub_pedestal_neck', neckGeo, matPlinth);
  neckMesh.position.set(0, L.neckBaseY + L.neckH * 0.5, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.022 * S, 2, 2.4, 1.05));
  const corniceMesh = markNamedPart(makeMesh('cherub_pedestal_cornice', corniceGeo, matFracture));
  corniceMesh.position.set(0, L.corniceBaseY + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.065 * S, {
    wSeg: 7, hSeg: 5, amp: 0.24, freq: 3.4, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 19
  })));
  const chipMesh = makeMesh('pedestal_corner_chip', chipGeo, matFracture);
  chipMesh.position.set(-L.corniceW * 0.43, L.corniceBaseY + L.corniceH * 0.52, L.corniceD * 0.43);
  chipMesh.rotation.set(0.22, -0.45, 0.18);
  animGroup.add(chipMesh);
  chipGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const repairClamp = makeMesh('pedestal_repair_clamp', clampGeo, matBronze);
  repairClamp.position.set(L.shaftW * 0.48, L.shaftBaseY + L.shaftH * 0.68, L.shaftD * 0.22);
  repairClamp.rotation.y = Math.PI * 0.5;
  animGroup.add(repairClamp);
  clampGeo.dispose();

  // Recessed front epitaph niche mounted proud of tapered shaft face
  const nicheW = Math.min(L.shaftW * 0.66, 0.36 * S);
  const nicheH = Math.min(L.shaftH * 0.56, 0.34 * S);
  const nicheD = 0.056 * S;
  const nicheCenterY = L.shaftBaseY + L.shaftH * 0.52;
  const nicheBotY = nicheCenterY - nicheH * 0.5;
  const taperAtNicheBot = 1 - 0.06 * ((nicheBotY - L.shaftBaseY) / L.shaftH);
  const zWallAtNiche = L.shaftD * 0.5 * taperAtNicheBot;
  const nicheRecessDepth = 0.024 * S;
  const nicheCenterZ = zWallAtNiche + nicheD * 0.5 - (nicheD - nicheRecessDepth) + 0.010 * S;

  const nicheGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.036 * S, nicheRecessDepth, 0.010 * S, { upAxis: '+z' });
  const nicheMesh = markNamedPart(makeMesh('pedestal_epitaph_niche', nicheGeo, matPlinth));
  nicheMesh.position.set(0, nicheCenterY, nicheCenterZ);
  animGroup.add(nicheMesh);
  nicheGeo.dispose();

  const epitaphDecalMat = makeCanvasDecal('mat_cherub_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B5059';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E9788';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#736D62';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    // Winged hourglass crest
    ctx2d.fillStyle = '#C8B998';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.28, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D9CBB0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 110, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.5 - 60, h * 0.16, w * 0.5 - 30, h * 0.28);
    ctx2d.moveTo(w * 0.5 + 110, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.5 + 60, h * 0.16, w * 0.5 + 30, h * 0.28);
    ctx2d.stroke();

    ctx2d.fillStyle = '#DFD7C8';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IN MEMORIAM', w * 0.5, h * 0.56, w - 96);
    ctx2d.font = 'italic 32px Georgia, serif';
    ctx2d.fillStyle = '#B8B0A2';
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.74, w - 110);

    // Crack line across lower right of tablet
    ctx2d.strokeStyle = '#2B2F36';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.72, h - 20);
    ctx2d.lineTo(w * 0.64, h * 0.72);
    ctx2d.lineTo(w * 0.78, h * 0.58);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.04 });

  mountSurfaceDecal('pedestal_epitaph_plaque', nicheMesh, epitaphDecalMat, [nicheW - 0.08 * S, nicheH - 0.08 * S], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back pedestal gothic arch relief for back-3/4 detail
  const backPanelGeo = makeRecessedPanel(nicheW * 0.88, nicheH * 0.92, 0.036 * S, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
  const backPanel = makeMesh('pedestal_back_relief', backPanelGeo, matPlinth);
  backPanel.position.set(0, nicheCenterY, -(zWallAtNiche + 0.008 * S));
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  // ---- 2. Sculpted Cloud Cushion & Marble Cherub Statue ----
  const cloudPuffs = [
    [0, L.pedestalTopY + L.cloudH * 0.42, 0.02 * S, 0.24 * S, 1.22, 0.56, 1.05, 11],
    [-0.17 * S, L.pedestalTopY + L.cloudH * 0.34, 0.05 * S, 0.14 * S, 1.15, 0.58, 1.0, 12],
    [0.18 * S, L.pedestalTopY + L.cloudH * 0.36, -0.03 * S, 0.15 * S, 1.1, 0.60, 1.05, 13]
  ];
  for (const [ci, [cx, cy, cz, rPuff, sx, sy, sz, cSeed]] of cloudPuffs.entries()) {
    const pGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: cSeed });
    const pMesh = makeMesh(`cherub_cloud_puff_${ci + 1}`, pGeo, matMarble);
    pMesh.position.set(cx, cy, cz);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // Draped marble toga lower body (watertight closed lathe)
  const togaGeo = makeLatheProfile([
    [0, 0],
    [0.19 * S, 0.01 * S],
    [0.18 * S, 0.08 * S],
    [0.155 * S, 0.17 * S],
    [0.135 * S, 0.24 * S],
    [0, 0.25 * S]
  ], 16, [1.06, 1.0, 0.94]);
  const togaMesh = markNamedPart(makeMesh('cherub_toga_drape', togaGeo, matMarble));
  togaMesh.position.set(0, L.cherubBaseY - 0.02 * S, 0);
  animGroup.add(togaMesh);
  togaGeo.dispose();

  // Chubby cherub legs & toes emerging from toga front
  for (const [sideTag, sgn, zFwd, tiltX] of [['l', 1, 0.10 * S, -0.22], ['r', -1, 0.07 * S, -0.10]]) {
    const legGeo = makeTaperedTube(
      [[sgn * 0.075 * S, L.cherubBaseY + 0.14 * S, 0.02 * S], [sgn * 0.085 * S, L.cherubBaseY + 0.06 * S, zFwd], [sgn * 0.092 * S, L.cherubBaseY - 0.01 * S, zFwd + 0.03 * S]],
      [0.056 * S, 0.048 * S, 0.038 * S],
      8, 10
    );
    const legMesh = makeMesh(`cherub_leg_${sideTag}`, legGeo, matMarble);
    animGroup.add(legMesh);
    legGeo.dispose();

    const footGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.92, scaleY: 0.62, scaleZ: 1.38, seed: sgn > 0 ? 21 : 22 });
    const footMesh = makeMesh(`cherub_foot_${sideTag}`, footGeo, matMarble);
    footMesh.position.set(sgn * 0.092 * S, L.cherubBaseY - 0.015 * S, zFwd + 0.052 * S);
    footMesh.rotation.x = tiltX;
    animGroup.add(footMesh);
    footGeo.dispose();
  }

  // Sculpted vinyl-chibi cherub torso
  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: 0.145 * S,
    chestRz: 0.125 * S,
    waistTuck: 0.08,
    hipFlare: 0.16,
    lordosisArch: 0.018 * S
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('cherub_torso', torsoGeo, matMarble));
  torsoMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Diagonal draped marble toga sash over left shoulder to right hip
  const sashPts = [
    [0.115 * S, L.torsoBaseY + L.torsoH * 0.94, -0.05 * S],
    [0.105 * S, L.torsoBaseY + L.torsoH * 0.98, 0.06 * S],
    [0.02 * S, L.torsoBaseY + L.torsoH * 0.64, 0.138 * S],
    [-0.12 * S, L.torsoBaseY + L.torsoH * 0.24, 0.105 * S],
    [-0.15 * S, L.torsoBaseY + L.torsoH * 0.16, -0.04 * S],
    [-0.02 * S, L.torsoBaseY + L.torsoH * 0.42, -0.128 * S],
    [0.115 * S, L.torsoBaseY + L.torsoH * 0.94, -0.05 * S]
  ];
  const sashGeo = makeTaperedTube(sashPts, 0.030 * S, 18, 8, { profile: 'strap', aspect: 0.55, closed: true });
  const sashMesh = makeMesh('cherub_toga_sash', sashGeo, matMarble);
  animGroup.add(sashMesh);
  sashGeo.dispose();

  // Intact Left Arm (+X) cradling a carved marble scroll
  const leftArmPts = [
    [0.14 * S, L.torsoBaseY + L.torsoH * 0.84, 0.0],
    [0.21 * S, L.torsoBaseY + L.torsoH * 0.52, 0.04 * S],
    [0.14 * S, L.torsoBaseY + L.torsoH * 0.36, 0.165 * S],
    [0.03 * S, L.torsoBaseY + L.torsoH * 0.44, 0.185 * S]
  ];
  const leftArmGeo = makeTaperedTube(leftArmPts, [0.054 * S, 0.048 * S, 0.042 * S, 0.036 * S], 12, 10);
  const leftArmMesh = markNamedPart(makeMesh('cherub_arm_l', leftArmGeo, matMarble));
  animGroup.add(leftArmMesh);
  leftArmGeo.dispose();

  const leftHandGeo = makeSmoothBlob(0.040 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.08, seed: 31 });
  const leftHandMesh = makeMesh('cherub_hand_l', leftHandGeo, matMarble);
  leftHandMesh.position.set(0.015 * S, L.torsoBaseY + L.torsoH * 0.45, 0.19 * S);
  animGroup.add(leftHandMesh);
  leftHandGeo.dispose();

  const scrollGeo = makeLatheProfile([
    [0, -0.085 * S],
    [0.030 * S, -0.085 * S],
    [0.025 * S, -0.068 * S],
    [0.025 * S, 0.068 * S],
    [0.030 * S, 0.085 * S],
    [0, 0.085 * S]
  ], 12);
  const scrollMesh = markNamedPart(makeMesh('cherub_marble_scroll', scrollGeo, matMarble));
  scrollMesh.position.set(0.01 * S, L.torsoBaseY + L.torsoH * 0.45, 0.215 * S);
  scrollMesh.rotation.set(0.22, 0.18, 0.92);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  // Broken Right Arm Stump (-X) with jagged fracture core & bronze restoration dowel
  const rightStumpPts = [
    [-0.14 * S, L.torsoBaseY + L.torsoH * 0.84, 0.0],
    [-0.195 * S, L.torsoBaseY + L.torsoH * 0.66, 0.025 * S]
  ];
  const rightStumpGeo = makeTaperedTube(rightStumpPts, [0.054 * S, 0.048 * S], 6, 10);
  const rightStumpMesh = markNamedPart(makeMesh('cherub_arm_r_broken', rightStumpGeo, matMarble));
  animGroup.add(rightStumpMesh);
  rightStumpGeo.dispose();

  const armBreakGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.046 * S, {
    wSeg: 7, hSeg: 5, amp: 0.26, freq: 3.6, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 41
  })));
  const armBreakMesh = makeMesh('cherub_arm_r_fracture', armBreakGeo, matFracture);
  armBreakMesh.position.set(-0.202 * S, L.torsoBaseY + L.torsoH * 0.635, 0.028 * S);
  armBreakMesh.rotation.set(0.18, 0.25, -0.45);
  animGroup.add(armBreakMesh);
  armBreakGeo.dispose();

  makeStrutBetween(
    'cherub_arm_r_dowel',
    [-0.192 * S, L.torsoBaseY + L.torsoH * 0.66, 0.025 * S],
    [-0.236 * S, L.torsoBaseY + L.torsoH * 0.58, 0.042 * S],
    0.0085 * S,
    matBronze,
    { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
  );

  // ---- 3. Cherub Head, Serene Face & Baroque Curly Hair ----
  const neckCollarGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.054 * S, 0.075 * S],
    [0, 0.075 * S]
  ], 12);
  const neckCollar = makeMesh('cherub_neck', neckCollarGeo, matMarble);
  neckCollar.position.set(0, L.torsoBaseY + L.torsoH - 0.02 * S, 0.01 * S);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const headGroup = new THREE.Group();
  headGroup.name = 'cherub_head_group';
  headGroup.position.set(0, L.headCenterY, L.headCenterZ);
  headGroup.rotation.set(0.24, -0.12, -0.08);
  animGroup.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('cherub_head', headGeo, matMarble));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Carved marble facial features (serene downward gaze)
  const noseGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.86, scaleY: 1.05, scaleZ: 1.05, seed: 51 });
  const noseMesh = makeMesh('cherub_nose', noseGeo, matMarble);
  noseMesh.position.set(0, -L.headH * 0.06, L.headH * 0.44);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const browLidGeo = makeTaperedTube(
    [[-0.026 * S, 0, 0], [0, -0.009 * S, 0.008 * S], [0.026 * S, 0, 0]],
    [0.006 * S, 0.0085 * S, 0.006 * S],
    8, 6
  );
  for (const [eTag, sgn] of [['l', 1], ['r', -1]]) {
    const lid = makeMesh(`cherub_eyelid_${eTag}`, browLidGeo, matMarble);
    lid.position.set(sgn * L.headH * 0.19, -L.headH * 0.01, L.headH * 0.415);
    lid.rotation.y = sgn * 0.34;
    headGroup.add(lid);
  }
  browLidGeo.dispose();

  const lipsGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.35, scaleY: 0.56, scaleZ: 0.72, seed: 52 });
  const lipsMesh = makeMesh('cherub_lips', lipsGeo, matMarble);
  lipsMesh.position.set(0, -L.headH * 0.18, L.headH * 0.415);
  headGroup.add(lipsMesh);
  lipsGeo.dispose();

  // Chunky Baroque curly hair ringlets around crown, temples, and back nape (clear of face)
  const curlSpecs = [
    [0, 0.44, 0.14, 0.066, 61],
    [0.24, 0.38, 0.18, 0.064, 62],
    [-0.24, 0.38, 0.16, 0.062, 63],
    [0.40, 0.18, 0.10, 0.060, 64],
    [-0.40, 0.16, 0.08, 0.058, 65],
    [0.36, -0.06, -0.06, 0.056, 66],
    [-0.36, -0.06, -0.06, 0.054, 67],
    [0.22, 0.28, -0.26, 0.068, 68],
    [-0.22, 0.28, -0.26, 0.068, 69],
    [0, 0.14, -0.38, 0.072, 70],
    [0.18, -0.08, -0.34, 0.060, 71],
    [-0.18, -0.08, -0.34, 0.060, 72]
  ];
  for (const [hi, [hx, hy, hz, rCurl, hSeed]] of curlSpecs.entries()) {
    const cGeo = makeSmoothBlob(rCurl * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.05, seed: hSeed });
    const cMesh = makeMesh(`cherub_hair_curl_${hi + 1}`, cGeo, matMarble);
    cMesh.position.set(hx * L.headH, hy * L.headH, hz * L.headH);
    headGroup.add(cMesh);
    cGeo.dispose();
  }

  // ---- 4. Intact Left Marble Wing (+X) & Broken Right Wing Stub (-X) ----
  const wingBaseY = L.torsoBaseY + L.torsoH * 0.78;
  const wingBaseZ = -0.105 * S;

  const wingRootGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.25, scaleZ: 1.15, seed: 81 });
  const wingRootL = makeMesh('cherub_wing_root_l', wingRootGeo, matMarble);
  wingRootL.position.set(0.095 * S, wingBaseY, wingBaseZ);
  animGroup.add(wingRootL);

  const wingRootR = makeMesh('cherub_wing_root_r', wingRootGeo, matMarble);
  wingRootR.position.set(-0.095 * S, wingBaseY, wingBaseZ);
  animGroup.add(wingRootR);
  wingRootGeo.dispose();

  // Intact sculpted left wing (2-tier arched plumage facing backward-outward)
  const leftWingGroup = new THREE.Group();
  leftWingGroup.name = 'cherub_wing_l_group';
  leftWingGroup.position.set(0.10 * S, wingBaseY, wingBaseZ - 0.01 * S);
  leftWingGroup.rotation.set(0.16, 0.62, 0.14);
  animGroup.add(leftWingGroup);

  const primaryFeathersL = [
    [0.34, 0.072, 0.022, 0.02, 0.10, -0.02, -0.58, 0.08],
    [0.38, 0.074, 0.022, 0.04, 0.06, -0.02, -0.34, 0.12],
    [0.36, 0.072, 0.021, 0.05, 0.01, -0.02, -0.10, 0.14],
    [0.32, 0.068, 0.020, 0.04, -0.04, -0.02, 0.14, 0.12],
    [0.26, 0.062, 0.019, 0.03, -0.08, -0.01, 0.36, 0.08],
    [0.20, 0.056, 0.018, 0.01, -0.11, -0.01, 0.58, 0.04]
  ];
  for (const [fi, [fLen, fW, fT, fx, fy, fz, pitchX, yawY]] of primaryFeathersL.entries()) {
    const fGeo = makeFeatherGeo(fLen * S, fW * S, fT * S, { segL: 5, ringPts: 6, droop: 0.035 * S, side: 'l', style: 'avian_organic' });
    const fMesh = makeMesh(`cherub_wing_l_primary_${fi + 1}`, fGeo, matMarble);
    fMesh.position.set(fx * S, fy * S, fz * S);
    fMesh.rotation.set(pitchX, Math.PI + yawY, 0.12);
    leftWingGroup.add(fMesh);
    fGeo.dispose();
  }

  for (let ci = 0; ci < 5; ci++) {
    const t = ci / 4;
    const cGeo = makeFeatherGeo((0.20 - t * 0.05) * S, 0.058 * S, 0.018 * S, { segL: 4, ringPts: 6, droop: 0.02 * S, side: 'l', style: 'avian_organic' });
    const cMesh = makeMesh(`cherub_wing_l_covert_${ci + 1}`, cGeo, matMarble);
    cMesh.position.set((0.02 + t * 0.01) * S, (0.08 - t * 0.15) * S, -0.034 * S);
    cMesh.rotation.set(-0.44 + t * 0.88, Math.PI + 0.14, 0.10);
    leftWingGroup.add(cMesh);
    cGeo.dispose();
  }

  // Broken Right Wing Stub (-X) with jagged fracture edge
  const rightWingGroup = new THREE.Group();
  rightWingGroup.name = 'cherub_wing_r_broken_group';
  rightWingGroup.position.set(-0.10 * S, wingBaseY, wingBaseZ - 0.01 * S);
  rightWingGroup.rotation.set(0.18, -0.62, -0.16);
  animGroup.add(rightWingGroup);

  const stubGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.088 * S, {
    wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.4, scaleX: 0.65, scaleY: 1.05, scaleZ: 1.45, seed: 89
  })));
  const stubMesh = markNamedPart(makeMesh('cherub_wing_r_fracture_stub', stubGeo, matFracture));
  stubMesh.position.set(-0.02 * S, 0.02 * S, -0.065 * S);
  rightWingGroup.add(stubMesh);
  stubGeo.dispose();

  for (const [si, [sLen, sy, pitchX]] of [[0.14, 0.05, -0.35], [0.12, -0.03, 0.18]].entries()) {
    const sfGeo = makeFeatherGeo(sLen * S, 0.055 * S, 0.018 * S, { segL: 4, ringPts: 6, droop: 0.015 * S, side: 'r', style: 'avian_organic' });
    const sfMesh = makeMesh(`cherub_wing_r_remnant_${si + 1}`, sfGeo, matMarble);
    sfMesh.position.set(-0.01 * S, sy * S, -0.015 * S);
    sfMesh.rotation.set(pitchX, Math.PI - 0.10, -0.10);
    rightWingGroup.add(sfMesh);
    sfGeo.dispose();
  }

  // ---- 5. Moss Pads (Always Present for Gothic Realism) ----
  const mossSpecs = [
    [L.corniceW * 0.30, L.pedestalTopY + 0.006 * S, -L.corniceD * 0.28, 0.11 * S, 1.3, 0.34, 1.1, 91],
    [-L.stepW * 0.38, L.stepBaseY + L.stepH + 0.005 * S, -L.stepD * 0.32, 0.12 * S, 1.2, 0.32, 1.1, 92],
    [L.plinthW * 0.36, L.plinthH + 0.005 * S, L.plinthD * 0.24, 0.13 * S, 1.35, 0.28, 1.15, 93]
  ];
  for (const [mi, [mx, my, mz, rMoss, sx, sy, sz, mSeed]] of mossSpecs.entries()) {
    const mGeo = makeSmoothBlob(rMoss, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mSeed });
    const mMesh = makeMesh(`cherub_moss_pad_${mi + 1}`, mGeo, matMoss);
    mMesh.position.set(mx, my, mz);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // ---- 6. Optional Fallen Wing, Rubble Chunks & Climbing Ivy (`hasFallenFragments`) ----
  if (hasFallenFragments) {
    // Fallen broken marble wing resting flush on front-right plinth corner (clamped inside plinth)
    const fallenWingGroup = new THREE.Group();
    fallenWingGroup.name = 'cherub_fallen_wing_group';
    fallenWingGroup.position.set(-L.plinthW * 0.26, L.plinthH + 0.022 * S, L.plinthD * 0.28);
    fallenWingGroup.rotation.set(0.08, -0.78, 0.06);
    animGroup.add(fallenWingGroup);

    const fallenRootGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.056 * S, {
      wSeg: 7, hSeg: 5, amp: 0.22, freq: 3.4, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.1, seed: 101
    })));
    const fallenRoot = markNamedPart(makeMesh('cherub_fallen_wing_root', fallenRootGeo, matFracture));
    fallenWingGroup.add(fallenRoot);
    fallenRootGeo.dispose();

    for (let fi = 0; fi < 5; fi++) {
      const t = fi / 4;
      const ffGeo = makeFeatherGeo((0.28 - t * 0.08) * S, 0.064 * S, 0.018 * S, { segL: 4, ringPts: 6, droop: 0.018 * S, side: 'r', style: 'avian_organic' });
      const ffMesh = makeMesh(`cherub_fallen_feather_${fi + 1}`, ffGeo, matMarble);
      ffMesh.position.set((-0.02 + t * 0.04) * S, 0.008 * S, 0.02 * S);
      ffMesh.rotation.set(-0.08, -0.52 + t * 0.72, Math.PI * 0.5 - 0.14);
      fallenWingGroup.add(ffMesh);
      ffGeo.dispose();
    }

    // Chiseled marble rubble chunks clamped cleanly inside plinth footprint
    const rubbleSpecs = [
      [-L.plinthW * 0.36, L.plinthH + 0.030 * S, L.plinthD * 0.04, 0.058 * S, 111],
      [-L.plinthW * 0.12, L.plinthH + 0.022 * S, L.plinthD * 0.38, 0.044 * S, 112],
      [L.plinthW * 0.22, L.plinthH + 0.026 * S, -L.plinthD * 0.34, 0.052 * S, 113],
      [-L.plinthW * 0.32, L.plinthH + 0.024 * S, -L.plinthD * 0.26, 0.048 * S, 114]
    ];
    for (const [ri, [rx, ry, rz, rChunk, rSeed]] of rubbleSpecs.entries()) {
      const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rChunk, {
        wSeg: 7, hSeg: 5, amp: 0.24, freq: 3.4, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: rSeed
      })));
      const rMesh = makeMesh(`cherub_rubble_${ri + 1}`, rGeo, ri % 2 === 0 ? matMarble : matFracture);
      rMesh.position.set(rx, ry, rz);
      rMesh.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
      animGroup.add(rMesh);
      rGeo.dispose();
    }

    // Creeping ivy vine hugging left face of pedestal shaft
    const vinePts = [
      [L.stepW * 0.42, L.plinthH + 0.02 * S, L.stepD * 0.18],
      [L.shaftW * 0.51, L.shaftBaseY + L.shaftH * 0.24, L.shaftD * 0.28],
      [L.shaftW * 0.50, L.shaftBaseY + L.shaftH * 0.56, 0.02 * S],
      [L.shaftW * 0.48, L.shaftBaseY + L.shaftH * 0.86, -L.shaftD * 0.20],
      [L.corniceW * 0.44, L.pedestalTopY + 0.01 * S, -L.corniceD * 0.22]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 16, 6);
    const vineMesh = markNamedPart(makeMesh('pedestal_ivy_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafGeo = makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.12, scaleX: 1.25, scaleY: 0.38, scaleZ: 0.95, seed: 121 });
    for (const [li, [lx, ly, lz]] of vinePts.slice(1).entries()) {
      const leaf = makeMesh(`pedestal_ivy_leaf_${li + 1}`, leafGeo, matMoss);
      leaf.position.set(lx + 0.012 * S, ly + 0.01 * S, lz + 0.015 * S);
      leaf.rotation.set(0.35, 0.5 * li, -0.45);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // ---- 7. Optional Wrought-Iron Votive Lantern & Cracked Bronze Halo (`hasVotiveLantern`) ----
  if (hasVotiveLantern) {
    const lantX = L.plinthW * 0.34;
    const lantZ = L.plinthD * 0.32;
    const lantY = L.plinthH - 0.004 * S;
    const rLantern = 0.068 * S;
    const lantH = 0.20 * S;

    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.05, 0],
      [rLantern * 0.95, 0.032 * S],
      [rLantern * 0.78, 0.042 * S],
      [0, 0.042 * S]
    ], 10);
    const lanternBase = markNamedPart(makeMesh('votive_lantern_base', lanternBaseGeo, matBronze));
    lanternBase.position.set(lantX, lantY, lantZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.12, 0],
      [rLantern * 0.72, 0.048 * S],
      [0.022 * S, 0.072 * S],
      [0, 0.088 * S]
    ], 10);
    const lanternCap = makeMesh('votive_lantern_cap', lanternCapGeo, matBronze);
    lanternCap.position.set(lantX, lantY + lantH - 0.042 * S, lantZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    for (let pi = 0; pi < 4; pi++) {
      const ang = (pi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const px = lantX + Math.cos(ang) * rLantern * 0.86;
      const pz = lantZ + Math.sin(ang) * rLantern * 0.86;
      makeStrutBetween(
        `votive_lantern_post_${pi + 1}`,
        [px, lantY + 0.032 * S, pz],
        [px, lantY + lantH - 0.038 * S, pz],
        0.0075 * S,
        matBronze,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }

    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.72, 0],
      [rLantern * 0.72, lantH - 0.084 * S],
      [0, lantH - 0.084 * S]
    ], 12);
    const lanternGlass = makeMesh('votive_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lantX, lantY + 0.042 * S, lantZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const candleGeo = makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.018 * S, 0.056 * S],
      [0, 0.056 * S]
    ], 8);
    const candleMesh = makeMesh('votive_lantern_candle', candleGeo, matMarble);
    candleMesh.position.set(lantX, lantY + 0.040 * S, lantZ);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const flameGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.72, seed: 131 });
    const flameMesh = markNamedPart(makeMesh('votive_lantern_flame', flameGeo, matGlow, false));
    flameMesh.position.set(lantX, lantY + 0.114 * S, lantZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    // Tilted cracked bronze halo mounted via rear neck strut behind head
    const haloGeo = new THREE.TorusGeometry(0.135 * S, 0.012 * S, 8, 20, Math.PI * 1.62);
    const haloMesh = markNamedPart(makeMesh('cherub_cracked_halo', haloGeo, matBronze));
    haloMesh.position.set(0.01 * S, L.headCenterY + 0.05 * S, L.headCenterZ - 0.145 * S);
    haloMesh.rotation.set(-0.22, 0.10, 0.38);
    animGroup.add(haloMesh);
    haloGeo.dispose();

    makeStrutBetween(
      'cherub_halo_strut',
      [0, L.torsoBaseY + L.torsoH * 0.90, -0.08 * S],
      [0.005 * S, L.headCenterY - 0.06 * S, L.headCenterZ - 0.14 * S],
      0.009 * S,
      matBronze,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 6 }
    );
  }

  // ---- 8. Standard Sockets & Analytical Collider ----
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.cherubTopY, L.headCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.pedestalTopY, L.corniceD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_broken_marble_cherub',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}