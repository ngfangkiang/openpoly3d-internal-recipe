// Asset: temple_purification_ladle | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi Japanese temple hishaku purification ladle with hollow coopered hinoki cup,
// sculpted bamboo handle, brass hardware, sacred spring water meniscus, and optional granite plinth + bamboo rest.

export const meta = {
  id: 'temple_purification_ladle',
  name: 'Temple Purification Ladle',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shrine_ritual_prop', 'water_purification', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'temple', 'shrine', 'ladle', 'hishaku', 'bamboo', 'purification', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-handle bamboo grip anchor for ritual scooping or handheld prop attachment',
    interior_socket: 'Inside the hollow wooden ladle cup for sacred water VFX or floating petals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_bamboo',
      options: ['hinoki_bamboo', 'vermilion_lacquer', 'aged_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasBambooRestAndCharm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    waterFill: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      label: 'Hinoki Shrine Hishaku',
      values: { colorway: 'hinoki_bamboo', accentColor: '', handleLength: 0.62, hasBambooRestAndCharm: true, waterFill: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hand Ladle',
      values: { colorway: 'aged_cedar', accentColor: '', handleLength: 0.48, hasBambooRestAndCharm: false, waterFill: 0.5, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ceremonial Ladle',
      values: { colorway: 'vermilion_lacquer', accentColor: '', handleLength: 0.78, hasBambooRestAndCharm: true, waterFill: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Spirit-Water Ladle',
      values: { colorway: 'hinoki_bamboo', accentColor: '#00E5FF', handleLength: 0.68, hasBambooRestAndCharm: true, waterFill: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Vermilion Bare Ladle',
      values: { colorway: 'vermilion_lacquer', accentColor: '#FF9E2C', handleLength: 0.58, hasBambooRestAndCharm: false, waterFill: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'shrine_chozuya_basin',
    'bamboo_water_spout',
    'stone_toro_lantern',
    'wooden_ema_plaque'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeCurvedPatch, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_bamboo', 'vermilion_lacquer', 'aged_cedar'], 'hinoki_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.48, 0.78, 0.62);
  const hasBambooRestAndCharm = options.hasBambooRestAndCharm !== undefined ? Boolean(options.hasBambooRestAndCharm) : true;
  const waterFill = clamp(options.waterFill, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasBambooRestAndCharm, waterFill, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hinoki_bamboo: {
      cupWood: '#D7B37A',
      bamboo: '#C9A959',
      bambooDark: '#8A7138',
      brass: '#D4A24C',
      cord: '#C93B4B',
      stone: '#7A828E',
      moss: '#4E8C44',
      water: '#4CC3D9',
      glow: '#00E5FF',
      cupRough: 0.64
    },
    vermilion_lacquer: {
      cupWood: '#B8332A',
      bamboo: '#C8A35A',
      bambooDark: '#7C5E2D',
      brass: '#E2B44B',
      cord: '#F2C14E',
      stone: '#666E78',
      moss: '#3E7A3C',
      water: '#48BFE3',
      glow: '#FF9E2C',
      cupRough: 0.34
    },
    aged_cedar: {
      cupWood: '#8C6239',
      bamboo: '#A98A4F',
      bambooDark: '#69522B',
      brass: '#B88D44',
      cord: '#A63A3A',
      stone: '#6E757E',
      moss: '#568B46',
      water: '#4AA8B8',
      glow: '#7CE8FF',
      cupRough: 0.74
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const handleLen = handleLength * S;
  const rCup = 0.094 * S;
  const cupH = 0.132 * S;
  const rHandle = 0.0155 * S;
  const plinthH = hasBambooRestAndCharm ? 0.044 * S : 0;
  const coasterH = hasBambooRestAndCharm ? 0.018 * S : 0;
  const cupBaseY = plinthH + coasterH;
  const handleY = cupBaseY + cupH * 0.65;
  const cupX = -handleLen * 0.36;
  const handleStartX = cupX + rCup * 0.88;
  const handleEndX = handleStartX + handleLen;
  const restX = handleStartX + handleLen * 0.54;
  const plinthW = handleLen + rCup * 2.55;
  const plinthD = 0.29 * S;
  const plinthCenterX = (cupX - rCup + handleEndX) * 0.5;

  const L = strictLayout({
    S,
    handleLen,
    rCup,
    cupH,
    rHandle,
    plinthH,
    coasterH,
    cupBaseY,
    handleY,
    cupX,
    handleStartX,
    handleEndX,
    restX,
    plinthW,
    plinthD,
    plinthCenterX,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matCupWood = makeMat('mat_ladle_cup_wood', 'wood_natural', {
    color: pal.cupWood, roughness: pal.cupRough, metalness: 0.03,
    clearcoat: colorway === 'vermilion_lacquer' ? 0.45 : 0.08,
    clearcoatRoughness: 0.24
  });
  const matBamboo = makeMat('mat_ladle_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.54, metalness: 0.03
  });
  const matBambooNode = makeMat('mat_ladle_bamboo_node', 'secondary_trim', {
    color: pal.bambooDark, roughness: 0.68, metalness: 0.03
  });
  const matBrass = makeMat('mat_ladle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTwine = makeMat('mat_ladle_twine', 'cloth_accent', {
    color: '#B89B6E', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCord = makeMat('mat_ladle_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_ladle_shide', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.82, metalness: 0.01
  });
  const matStone = makeMat('mat_ladle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matMoss = makeMat('mat_ladle_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matPetal = makeMat('mat_ladle_petal', 'organic_skin', {
    color: '#F7B7C8', roughness: 0.48, metalness: 0.02
  });
  const matWater = makeMat('mat_ladle_water', 'emissive_core', {
    color: pal.water, roughness: 0.10, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.06,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matSpiritGem = makeMat('mat_ladle_spirit_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladle_cup_wood) {
      matByName.mat_ladle_cup_wood.color.set(p.cupWood);
      setBasePbr(matByName.mat_ladle_cup_wood, { roughness: p.cupRough });
    }
    if (matByName.mat_ladle_bamboo) matByName.mat_ladle_bamboo.color.set(p.bamboo);
    if (matByName.mat_ladle_bamboo_node) matByName.mat_ladle_bamboo_node.color.set(p.bambooDark);
    if (matByName.mat_ladle_brass) matByName.mat_ladle_brass.color.set(p.brass);
    if (matByName.mat_ladle_cord) matByName.mat_ladle_cord.color.set(p.cord);
    if (matByName.mat_ladle_stone) matByName.mat_ladle_stone.color.set(p.stone);
    if (matByName.mat_ladle_moss) matByName.mat_ladle_moss.color.set(p.moss);
    if (matByName.mat_ladle_water) {
      matByName.mat_ladle_water.color.set(p.water);
      setDayEmissive(matByName.mat_ladle_water, p.water, 0.06);
      setNightEmissive(matByName.mat_ladle_water, gHex, 0.85);
    }
    if (matByName.mat_ladle_spirit_gem) {
      matByName.mat_ladle_spirit_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ladle_spirit_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_ladle_spirit_gem, gHex, 1.45);
    }
  });

  // 1. Hollow Watertight Coopered Hinoki Ladle Cup
  const cupProfile = [
    [0, 0],
    [L.rCup * 0.82, 0],
    [L.rCup * 0.89, 0.008 * S],
    [L.rCup * 0.95, L.cupH * 0.30],
    [L.rCup * 1.00, L.cupH * 0.72],
    [L.rCup * 1.02, L.cupH * 0.94],
    [L.rCup * 0.97, L.cupH],
    [L.rCup * 0.89, L.cupH],
    [L.rCup * 0.85, L.cupH * 0.92],
    [L.rCup * 0.80, L.cupH * 0.24],
    [L.rCup * 0.72, 0.022 * S],
    [0, 0.020 * S]
  ];
  const cupGeo = makeLatheProfile(cupProfile, lodSeg(28, 16), null, 34);
  const cupMesh = markNamedPart(makeMesh('ladle_cup_body', cupGeo, matCupWood));
  cupMesh.position.set(L.cupX, L.cupBaseY, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // Cooperage brass hoops hugging the outer cup
  const hoopTiers = [
    { name: 'ladle_hoop_lower', yFrac: 0.24, rOuter: L.rCup * 0.955 },
    { name: 'ladle_hoop_upper', yFrac: 0.82, rOuter: L.rCup * 1.015 }
  ];
  for (const h of hoopTiers) {
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [h.rOuter - 0.004 * S, -0.007 * S],
      [h.rOuter + 0.0045 * S, -0.006 * S],
      [h.rOuter + 0.0055 * S, 0],
      [h.rOuter + 0.0045 * S, 0.006 * S],
      [h.rOuter - 0.004 * S, 0.007 * S],
      [h.rOuter - 0.004 * S, -0.007 * S]
    ], lodSeg(26, 16), null, 30));
    const hoopMesh = markNamedPart(makeMesh(h.name, hoopGeo, matBrass));
    hoopMesh.position.set(L.cupX, L.cupBaseY + L.cupH * h.yFrac, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();
  }

  // Front & back shrine crest decals mounted conformally onto the cup
  const matCrestDecal = makeCanvasDecal('mat_ladle_shrine_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.cupWood,
      primaryColor: pal.brass,
      accentColor: pal.cord
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24, clipCircle: true });
  mountSurfaceDecal('ladle_crest_front', cupMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('ladle_crest_back', cupMesh, matCrestDecal, [0.052 * S, 0.052 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Sacred Spring Water & Floating Sakura Petal inside the cup
  if (waterFill > 0.01) {
    const waterH = (L.cupH - 0.036 * S) * waterFill;
    const waterBotY = L.cupBaseY + 0.022 * S;
    const waterTopR = L.rCup * (0.76 + 0.075 * waterFill);
    const waterProfile = [
      [0, 0],
      [L.rCup * 0.74, 0],
      [waterTopR, waterH],
      [waterTopR * 0.62, waterH + 0.0025 * S],
      [waterTopR * 0.34, waterH - 0.0012 * S],
      [waterTopR * 0.16, waterH + 0.0018 * S],
      [0, waterH]
    ];
    const waterGeo = makeLatheProfile(waterProfile, lodSeg(24, 14), null, 45);
    const waterMesh = markNamedPart(makeMesh('ladle_sacred_water', waterGeo, matWater, false));
    waterMesh.position.set(L.cupX, waterBotY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const petalGeo = makeCurvedPatch(0.026 * S, 0.032 * S, 0.003 * S, 0.004 * S, 0.005 * S, { segX: 5, segY: 5, oval: 0.85 });
    const petal = markNamedPart(makeMesh('ladle_sakura_petal', petalGeo, matPetal, false));
    petal.rotation.set(-Math.PI * 0.48, 0.55, 0.12);
    petal.position.set(L.cupX - 0.022 * S, waterBotY + waterH + 0.0025 * S, 0.018 * S);
    animGroup.add(petal);
    petalGeo.dispose();

    const petalB = makeMesh('ladle_sakura_petal_b', makeCurvedPatch(0.019 * S, 0.024 * S, 0.0025 * S, 0.003 * S, 0.004 * S, { segX: 4, segY: 4, oval: 0.85 }), matPetal, false);
    petalB.rotation.set(-Math.PI * 0.46, -1.1, -0.08);
    petalB.position.set(L.cupX + 0.020 * S, waterBotY + waterH + 0.002 * S, -0.015 * S);
    animGroup.add(petalB);
  }

  // 3. Mortise Collar, Brass Rivets & Sculpted Bamboo Handle
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.054 * S, 0.010 * S, 2, 2.5));
  const collarMesh = markNamedPart(makeMesh('ladle_mortise_collar', collarGeo, matBrass));
  collarMesh.position.set(L.cupX + L.rCup * 0.96, L.handleY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sz of [-1, 1]) {
    const rivet = makeMesh(`ladle_collar_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
    rivet.position.set(L.cupX + L.rCup * 0.98, L.handleY, sz * 0.027 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const handlePts = [
    [L.handleStartX, L.handleY, 0],
    [L.handleStartX + L.handleLen * 0.25, L.handleY + 0.004 * S, 0],
    [L.handleStartX + L.handleLen * 0.54, L.handleY + 0.002 * S, 0],
    [L.handleStartX + L.handleLen * 0.80, L.handleY + 0.005 * S, 0],
    [L.handleEndX, L.handleY + 0.008 * S, 0]
  ];
  const handleRadii = [
    L.rHandle * 1.08,
    L.rHandle * 0.98,
    L.rHandle * 0.94,
    L.rHandle * 0.98,
    L.rHandle * 1.06
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(24, 14), lodSeg(14, 10), {
    profile: 'round', capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('ladle_bamboo_handle', handleGeo, matBamboo));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Sculpted bamboo internode rings along the handle
  const nodeGeo = makeLatheProfile([
    [L.rHandle * 0.88, -0.009 * S],
    [L.rHandle * 1.24, -0.004 * S],
    [L.rHandle * 1.28, 0],
    [L.rHandle * 1.24, 0.004 * S],
    [L.rHandle * 0.88, 0.009 * S],
    [L.rHandle * 0.88, -0.009 * S]
  ], lodSeg(16, 10), null, 30);
  const nodeFracs = [0.22, 0.50, 0.78];
  for (const [ni, nf] of nodeFracs.entries()) {
    const nx = L.handleStartX + L.handleLen * nf;
    const ny = L.handleY + (nf < 0.5 ? 0.003 * S : 0.004 * S);
    const nodeMesh = makeMesh(`ladle_bamboo_node_${ni + 1}`, nodeGeo, matBambooNode);
    nodeMesh.rotation.z = -Math.PI * 0.5;
    nodeMesh.position.set(nx, ny, 0);
    animGroup.add(nodeMesh);
  }
  nodeGeo.dispose();

  // Tactile hemp twine grip wrap
  const wrapGeo = new THREE.TorusGeometry(L.rHandle * 1.06, 0.0042 * S, 8, 16);
  for (let wi = 0; wi < 5; wi++) {
    const wx = L.handleStartX + L.handleLen * 0.64 + (wi - 2) * 0.0095 * S;
    const wrap = makeMesh(`ladle_grip_wrap_${wi + 1}`, wrapGeo, matTwine);
    wrap.rotation.y = Math.PI * 0.5;
    wrap.position.set(wx, L.handleY + 0.0035 * S, 0);
    animGroup.add(wrap);
  }
  wrapGeo.dispose();

  // Brass pommel ferrule, crimson loop & carved wooden shrine tag
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [L.rHandle * 1.15, -0.004 * S],
    [L.rHandle * 1.20, 0.028 * S],
    [L.rHandle * 0.92, 0.040 * S],
    [0, 0.042 * S]
  ], lodSeg(16, 10), null, 28));
  const ferruleMesh = markNamedPart(makeMesh('ladle_brass_ferrule', ferruleGeo, matBrass));
  ferruleMesh.rotation.z = -Math.PI * 0.5;
  ferruleMesh.position.set(L.handleEndX - 0.012 * S, L.handleY + 0.008 * S, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const tailLoop = makeMesh('ladle_tail_cord_loop', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 8, 14), matCord);
  tailLoop.position.set(L.handleEndX + 0.036 * S, L.handleY + 0.006 * S, 0);
  tailLoop.rotation.x = 0.25;
  animGroup.add(tailLoop);

  const tagPts = [
    [-0.014 * S, 0.024 * S], [0.014 * S, 0.024 * S],
    [0.017 * S, -0.020 * S], [0, -0.030 * S], [-0.017 * S, -0.020 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const tailTag = markNamedPart(makeMesh('ladle_tail_wood_tag', tagGeo, matCupWood));
  tailTag.position.set(L.handleEndX + 0.050 * S, L.handleY - 0.024 * S, 0.006 * S);
  tailTag.rotation.set(0.14, 0.22, -0.18 + (rand() - 0.5) * 0.06);
  animGroup.add(tailTag);
  tagGeo.dispose();

  // 4. Optional Granite Shrine Plinth, Crossed Bamboo Rest & Paper Shide Charm
  if (hasBambooRestAndCharm) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothness);
    const plinthMesh = markNamedPart(makeMesh('shrine_granite_plinth', plinthGeo, matStone));
    plinthMesh.position.set(L.plinthCenterX, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Raised carved stone coaster pad under the cup
    const coasterGeo = makeRoundedBox(L.rCup * 2.15, L.coasterH + 0.008 * S, L.rCup * 2.15, 0.012 * S, 2, 2.5);
    const coasterMesh = markNamedPart(makeMesh('shrine_cup_coaster', coasterGeo, matStone));
    coasterMesh.position.set(L.cupX, L.plinthH + L.coasterH * 0.5 - 0.004 * S, 0);
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    // Crossed bamboo hishaku-oki rest legs + saddle cradle
    const restTopY = L.handleY - L.rHandle * 0.85;
    const legFootZ = 0.088 * S;
    const legFootX = 0.022 * S;
    const rLeg = 0.0115 * S;
    makeStrutBetween('rest_leg_front_a', [L.restX - legFootX, L.plinthH - 0.008 * S, legFootZ], [L.restX + legFootX * 0.6, restTopY + 0.014 * S, -0.026 * S], rLeg, matBamboo, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('rest_leg_front_b', [L.restX + legFootX, L.plinthH - 0.008 * S, -legFootZ], [L.restX - legFootX * 0.6, restTopY + 0.014 * S, 0.026 * S], rLeg, matBamboo, { parent: animGroup, embed: 0.012 * S });

    // Horizontal saddle crossbar under the handle
    const saddleBar = markNamedPart(makeMesh('rest_bamboo_saddle', makeTaperedTube(
      [[L.restX, restTopY - 0.006 * S, -0.056 * S], [L.restX, restTopY - 0.006 * S, 0.056 * S]],
      [0.011 * S, 0.011 * S], 10, 12, { capEnds: true }
    ), matBambooNode));
    animGroup.add(saddleBar);

    // Hemp lashing knot at the crossed bamboo rest intersection
    const lashGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const lashMesh = markNamedPart(makeMesh('rest_hemp_lashing', lashGeo, matTwine));
    lashMesh.position.set(L.restX, restTopY - 0.014 * S, 0);
    animGroup.add(lashMesh);
    lashGeo.dispose();

    // Zig-zag shide paper purification streamer hanging from front of bamboo rest
    const shidePts = [
      [-0.012 * S, 0.004 * S], [0.012 * S, 0.004 * S],
      [0.016 * S, -0.020 * S], [0.002 * S, -0.024 * S],
      [0.014 * S, -0.046 * S], [-0.002 * S, -0.052 * S],
      [0.008 * S, -0.072 * S], [-0.012 * S, -0.068 * S],
      [-0.018 * S, -0.046 * S], [-0.004 * S, -0.040 * S],
      [-0.016 * S, -0.018 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.0045 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1 });
    const shideMesh = markNamedPart(makeMesh('shrine_shide_streamer', shideGeo, matPaper));
    shideMesh.position.set(L.restX, restTopY - 0.008 * S, 0.050 * S);
    shideMesh.rotation.set(0.18, 0.12, 0.08);
    animGroup.add(shideMesh);
    shideGeo.dispose();

    const shideTie = makeMesh('shrine_shide_tie', new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 12), matCord);
    shideTie.position.set(L.restX, restTopY - 0.006 * S, 0.048 * S);
    animGroup.add(shideTie);

    // Asymmetric hero accents clamped inside plinth bounds: river moss + spirit pebble cairn
    const maxAbsX = L.plinthW * 0.5 - 0.055 * S;
    const maxAbsZ = L.plinthD * 0.5 - 0.055 * S;
    const mossX = L.plinthCenterX + Math.min(maxAbsX, L.plinthW * 0.34);
    const mossZ = Math.min(maxAbsZ, 0.082 * S);

    const mossGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 11 });
    const mossMesh = markNamedPart(makeMesh('shrine_plinth_moss', mossGeo, matMoss));
    mossMesh.position.set(mossX, L.plinthH + 0.008 * S, mossZ);
    animGroup.add(mossMesh);
    mossGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 19 });
    const pebbleA = makeMesh('shrine_river_pebble_a', pebbleGeo, matStone);
    pebbleA.position.set(mossX - 0.042 * S, L.plinthH + 0.009 * S, mossZ - 0.012 * S);
    pebbleA.rotation.y = 0.6;
    animGroup.add(pebbleA);
    pebbleGeo.dispose();

    // Rear-left miniature spirit cairn with localized night-glow crystal bead
    const cairnX = L.plinthCenterX - Math.min(maxAbsX, L.plinthW * 0.36);
    const cairnZ = -Math.min(maxAbsZ, 0.086 * S);
    const cairnBot = makeMesh('shrine_cairn_stone_1', makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.2, scaleY: 0.62, scaleZ: 1.15, seed: 23 }), matStone);
    cairnBot.position.set(cairnX, L.plinthH + 0.011 * S, cairnZ);
    const cairnMid = makeMesh('shrine_cairn_stone_2', makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.15, scaleY: 0.60, scaleZ: 1.10, seed: 29 }), matStone);
    cairnMid.position.set(cairnX + 0.003 * S, L.plinthH + 0.032 * S, cairnZ - 0.002 * S);
    const spiritGem = markNamedPart(makeMesh('shrine_spirit_bead', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matSpiritGem, false));
    spiritGem.position.set(cairnX + 0.003 * S, L.plinthH + 0.052 * S, cairnZ - 0.002 * S);
    spiritGem.rotation.set(0.2, 0.7, 0.15);
    animGroup.add(cairnBot, cairnMid, spiritGem);
  }

  // Sockets & Analytical Physics Collider
  addSocket('grip', animGroup, [L.handleStartX + L.handleLen * 0.64, L.handleY + 0.004 * S, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('interior_socket', animGroup, [L.cupX, L.cupBaseY + L.cupH * 0.78, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_temple_ladle_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}