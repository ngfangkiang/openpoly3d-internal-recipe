// Asset: harbor_fishing_net | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy harbor timber drying rack with skinned woven fishing net, cork floats,
// coiled dock line, optional wicker catch basket, and cantilevered brass harbor lantern.

export const meta = {
  id: 'harbor_fishing_net',
  name: 'Harbor Fishing Net',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harbor_prop', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['harbor', 'fishing', 'net', 'dock', 'cozy', 'maritime', 'prop', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front dockside approach point for coastal villagers or harbor props',
    top_stack: 'Top center of crossbar for perched seabirds or small hanging trinkets',
    slot_1: 'Dock plank deck space for placing extra buckets, crates, or tackle boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_oak',
      options: ['cozy_oak', 'weathered_driftwood', 'red_boathouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.90,
      step: 0.05
    },
    hasCatchBasket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHarborLantern: {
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
      label: 'Cozy Oak Harbor Net',
      values: { colorway: 'cozy_oak', accentColor: '', rackWidth: 1.45, hasCatchBasket: true, hasHarborLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Driftwood Rack',
      values: { colorway: 'weathered_driftwood', accentColor: '', rackWidth: 1.10, hasCatchBasket: false, hasHarborLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boathouse Drying Rig',
      values: { colorway: 'red_boathouse', accentColor: '', rackWidth: 1.90, hasCatchBasket: true, hasHarborLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Harbor Net',
      values: { colorway: 'cozy_oak', accentColor: '#FF9E2C', rackWidth: 1.50, hasCatchBasket: true, hasHarborLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Lantern Pier Rack',
      values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', rackWidth: 1.70, hasCatchBasket: false, hasHarborLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'wicker_fish_creel',
    'harbor_wooden_rowboat',
    'brass_pier_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_oak', 'weathered_driftwood', 'red_boathouse'], 'cozy_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.10, 1.90, 1.45);
  const hasCatchBasket = options.hasCatchBasket !== undefined ? Boolean(options.hasCatchBasket) : true;
  const hasHarborLantern = options.hasHarborLantern !== undefined ? Boolean(options.hasHarborLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasCatchBasket, hasHarborLantern, nightMode, scale: scaleVal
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
    cozy_oak:            { wood: '#9C6B3F', woodDark: '#6E4726', rope: '#D9C29C', cork: '#C89B65', iron: '#3A414A', brass: '#D4A24C', glass: '#7FD0D8', fish: '#68A4C4', flame: '#FF9E2C' },
    weathered_driftwood: { wood: '#8B8378', woodDark: '#5E574F', rope: '#CFC4B0', cork: '#B88F5E', iron: '#343B44', brass: '#C79B4B', glass: '#68BFA8', fish: '#7BA0B8', flame: '#FFB44C' },
    red_boathouse:       { wood: '#A8423B', woodDark: '#6B3429', rope: '#E2CEAA', cork: '#D2A164', iron: '#363C45', brass: '#E0B14E', glass: '#8FD3F4', fish: '#5A96C8', flame: '#FF9428' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plinthW = (rackWidth + 0.36) * S;
  const plinthD = 0.88 * S;
  const bearerH = 0.045 * S;
  const plankH = 0.052 * S;
  const deckY = bearerH + plankH;
  const rackSpan = rackWidth * S;
  const postHalfX = rackSpan * 0.44;
  const postW = 0.105 * S;
  const postH = 1.62 * S;
  const postZ = -0.10 * S;
  const barY = deckY + postH - 0.14 * S;
  const rBar = 0.042 * S;
  const netW = rackSpan * 0.78;
  const netH = barY - deckY - 0.06 * S;
  const rRope = 0.016 * S;
  const rFloat = 0.036 * S;
  const rBasket = 0.19 * S;
  const basketH = 0.28 * S;
  const rPile = 0.24 * S;
  const rBuoy = 0.088 * S;
  const armLen = 0.42 * S;
  const lanternDrop = 0.44 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plinthW, plinthD, bearerH, plankH, deckY, rackSpan, postHalfX, postW, postH, postZ,
    barY, rBar, netW, netH, rRope, rFloat, rBasket, basketH, rPile, rBuoy, armLen, lanternDrop, smooth
  });

  const matWood = makeMat('mat_harbor_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_harbor_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matRope = makeMat('mat_harbor_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_harbor_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matIron = makeMat('mat_harbor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_harbor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_harbor_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
  });
  const matFish = makeMat('mat_harbor_fish', 'organic_skin', {
    color: pal.fish, roughness: 0.36, metalness: 0.18, microTexture: true, microKind: 'scales'
  });
  const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.06,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matNetMesh = makeCanvasDecal('mat_fishing_net_mesh', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.rope;
    ctx2d.lineWidth = 7;
    const step = 36;
    for (let i = -h; i < w + h; i += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(i + h, 0);
      ctx2d.lineTo(i, h);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#B89F7A';
    for (let y = 0; y <= h; y += step * 0.5) {
      for (let x = 0; x <= w; x += step * 0.5) {
        if ((Math.round(x / (step * 0.5)) + Math.round(y / (step * 0.5))) % 2 === 0) {
          ctx2d.beginPath();
          ctx2d.arc(x, y, 4.2, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    }
    ctx2d.strokeStyle = '#A88E68';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, {
    width: 512, height: 512, roughness: 0.88, metalness: 0.01, alphaTest: 0.38, transparent: false, doubleSide: true
  });

  const matBerthSign = makeCanvasDecal('mat_harbor_berth_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04 · NETS', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 80, roughness: 0.62, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_harbor_wood) matByName.mat_harbor_wood.color.set(p.wood);
    if (matByName.mat_harbor_wood_dark) matByName.mat_harbor_wood_dark.color.set(p.woodDark);
    if (matByName.mat_harbor_rope) matByName.mat_harbor_rope.color.set(p.rope);
    if (matByName.mat_harbor_cork) matByName.mat_harbor_cork.color.set(p.cork);
    if (matByName.mat_harbor_iron) matByName.mat_harbor_iron.color.set(p.iron);
    if (matByName.mat_harbor_brass) matByName.mat_harbor_brass.color.set(p.brass);
    if (matByName.mat_harbor_glass) matByName.mat_harbor_glass.color.set(p.glass);
    if (matByName.mat_harbor_fish) matByName.mat_harbor_fish.color.set(p.fish);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_core, fHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, fHex, 1.45);
    }
  });

  // 1. Primary Dock Plinth (Bearers + 3 Beveled Planks)
  const dockGroup = new THREE.Group();
  dockGroup.name = 'dock_plinth_group';
  animGroup.add(dockGroup);

  const bearerGeo = makeRoundedBox(0.11 * S, L.bearerH, L.plinthD * 0.88, 0.012 * S, 2, L.smooth);
  for (const [bi, bx] of [-L.plinthW * 0.38, 0, L.plinthW * 0.38].entries()) {
    const bearer = makeMesh(`dock_bearer_${bi + 1}`, bearerGeo, matWoodDark);
    bearer.position.set(bx, L.bearerH * 0.5, 0);
    dockGroup.add(bearer);
  }
  bearerGeo.dispose();

  const plankCount = 3;
  const plankGap = 0.016 * S;
  const plankD = (L.plinthD - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = makeRoundedBox(L.plinthW, L.plankH, plankD, 0.014 * S, 2, L.smooth);
  for (let i = 0; i < plankCount; i++) {
    const pz = -L.plinthD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
    const plank = markNamedPart(makeMesh(`dock_plank_${i + 1}`, plankGeo, i === 1 ? matWoodDark : matWood));
    plank.position.set((rand() - 0.5) * 0.012 * S, L.bearerH + L.plankH * 0.5, pz);
    dockGroup.add(plank);
  }
  plankGeo.dispose();

  // 2. Twin Timber Posts, Diagonal Braces, Iron Brackets & Turned Crossbar
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.018 * S, 2, L.smooth, 0.92));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.095 * S, L.postW * 1.24, 0.014 * S, 2, 2.5));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, lodSeg(8, 6), lodSeg(6, 5));

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const px = sgn * L.postHalfX;
    const post = markNamedPart(makeMesh(`rack_post_${side}`, postGeo, matWood));
    post.position.set(px, L.deckY + L.postH * 0.5 - 0.012 * S, L.postZ);
    post.rotation.z = sgn * 0.018;
    animGroup.add(post);

    const collar = makeMesh(`post_base_collar_${side}`, collarGeo, matIron);
    collar.position.set(px, L.deckY + 0.042 * S, L.postZ);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`post_bolt_${side}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(px, L.deckY + 0.048 * S, L.postZ + sz * (L.postW * 0.62));
      animGroup.add(bolt);
    }

    // Front & rear diagonal timber braces
    makeStrutBetween(
      `post_brace_front_${side}`,
      [px, L.deckY + 0.01 * S, L.postZ + 0.30 * S],
      [px, L.deckY + 0.44 * S, L.postZ],
      [0.032 * S, 0.028 * S], matWoodDark, { embed: 0.018 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    makeStrutBetween(
      `post_brace_rear_${side}`,
      [px, L.deckY + 0.01 * S, L.postZ - 0.24 * S],
      [px, L.deckY + 0.38 * S, L.postZ],
      [0.030 * S, 0.026 * S], matWoodDark, { embed: 0.018 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    // Upper inward knee brace
    makeStrutBetween(
      `post_knee_brace_${side}`,
      [px, L.barY - 0.28 * S, L.postZ],
      [px - sgn * 0.24 * S, L.barY, L.postZ],
      [0.026 * S, 0.024 * S], matWoodDark, { embed: 0.018 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
  }
  postGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  // Turned wooden crossbar with decorative end finials (capped watertight LatheProfile)
  const halfBarLen = L.postHalfX + 0.22 * S;
  const barProfile = [
    [0, -halfBarLen],
    [L.rBar * 0.55, -halfBarLen + 0.012 * S],
    [L.rBar * 1.18, -halfBarLen + 0.045 * S],
    [L.rBar * 0.82, -halfBarLen + 0.085 * S],
    [L.rBar, -halfBarLen + 0.11 * S],
    [L.rBar, halfBarLen - 0.11 * S],
    [L.rBar * 0.82, halfBarLen - 0.085 * S],
    [L.rBar * 1.18, halfBarLen - 0.045 * S],
    [L.rBar * 0.55, halfBarLen - 0.012 * S],
    [0, halfBarLen]
  ];
  const barGeo = makeLatheProfile(barProfile, lodSeg(14, 10));
  const crossbar = markNamedPart(makeMesh('rack_crossbar', barGeo, matWoodDark));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(0, L.barY, L.postZ);
  animGroup.add(crossbar);
  barGeo.dispose();

  // Header sign plaque mounted above crossbar
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.15 * S, 0.036 * S, 0.010 * S, 2, 2.4));
  const signBoard = markNamedPart(makeMesh('harbor_sign_board', signBoardGeo, matWood));
  signBoard.position.set(0, L.barY + 0.135 * S, L.postZ + 0.048 * S);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `sign_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.19 * S, L.barY, L.postZ],
      [sx * 0.19 * S, L.barY + 0.135 * S, L.postZ + 0.036 * S],
      0.012 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );
  }
  mountSurfaceDecal('harbor_berth_decal', signBoard, matBerthSign, [0.49 * S, 0.125 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Skinned Draped Fishing Net + Headline Cork Floats + Leadline Sinkers
  const netSheetGeo = makeSubdividedSheet(L.netW, L.netH, 0.008 * S, {
    segX: lodSeg(12, 8),
    segY: lodSeg(10, 6),
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.92,
    curveZ: 0.11 * S,
    slopeZ: 0.16 * S,
    wrapCurvX: 0.24,
    pleatAmp: 0.028 * S,
    pleatCount: 4,
    centered: false
  });
  const netRig = bindAutoSkinByAxis('fishing_net_curtain', netSheetGeo, matNetMesh, {
    boneCount: 3,
    bonePrefix: 'net',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: animGroup,
    shadow: true
  });
  netRig.group.position.set(0, L.barY - 0.01 * S, L.postZ + L.rBar * 0.85);
  netRig.mesh.receiveShadow = false;
  markNamedPart(netRig.mesh);
  netSheetGeo.dispose();

  // Braided headline rope draped over crossbar with cork floats
  const headlinePts = [];
  const headSegs = 9;
  for (let i = 0; i <= headSegs; i++) {
    const u = i / headSegs;
    const x = -L.netW * 0.52 + u * L.netW * 1.04;
    const sag = Math.sin(u * Math.PI) * 0.024 * S;
    headlinePts.push([x, L.barY + L.rBar * 0.72 - sag, L.postZ + L.rBar * 0.92]);
  }
  const headlineGeo = makeTaperedTube(headlinePts, L.rRope, lodSeg(18, 12), lodSeg(8, 6));
  const headlineMesh = markNamedPart(makeMesh('net_headline_rope', headlineGeo, matRope));
  animGroup.add(headlineMesh);
  headlineGeo.dispose();

  const floatProfile = [
    [0, -0.044 * S],
    [L.rFloat * 0.68, -0.042 * S],
    [L.rFloat, -0.022 * S],
    [L.rFloat, 0.022 * S],
    [L.rFloat * 0.68, 0.042 * S],
    [0, 0.044 * S]
  ];
  const floatGeo = makeLatheProfile(floatProfile, lodSeg(12, 8));
  const floatCount = 5;
  for (let i = 0; i < floatCount; i++) {
    const u = (i + 0.5) / floatCount;
    const fx = -L.netW * 0.44 + u * L.netW * 0.88;
    const sag = Math.sin(u * Math.PI) * 0.022 * S;
    const cork = makeMesh(`net_cork_float_${i + 1}`, floatGeo, matCork);
    cork.rotation.z = -Math.PI * 0.5 + (rand() - 0.5) * 0.14;
    cork.position.set(fx, L.barY + L.rBar * 0.72 - sag, L.postZ + L.rBar * 0.94);
    animGroup.add(cork);
  }
  floatGeo.dispose();

  // Side border ropes & bottom catenary leadline with iron sinkers
  for (const [si, sx] of [-1, 1].entries()) {
    const sidePts = [
      [sx * L.netW * 0.50, L.barY + L.rBar * 0.55, L.postZ + L.rBar * 0.90],
      [sx * L.netW * 0.49, L.barY - L.netH * 0.35, L.postZ + L.rBar + 0.09 * S],
      [sx * L.netW * 0.47, L.barY - L.netH * 0.70, L.postZ + L.rBar + 0.15 * S],
      [sx * L.netW * 0.46, L.deckY + 0.07 * S, L.postZ + L.rBar + 0.21 * S]
    ];
    const sideGeo = makeTaperedTube(sidePts, L.rRope * 0.88, lodSeg(12, 8), lodSeg(8, 6));
    animGroup.add(makeMesh(`net_side_rope_${si === 0 ? 'r' : 'l'}`, sideGeo, matRope));
    sideGeo.dispose();
  }

  const leadPts = [];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const x = -L.netW * 0.46 + u * L.netW * 0.92;
    const sag = Math.sin(u * Math.PI) * 0.045 * S;
    leadPts.push([x, L.deckY + 0.07 * S - sag * 0.4, L.postZ + L.rBar + 0.21 * S + sag * 0.9]);
  }
  const leadGeo = makeTaperedTube(leadPts, L.rRope * 0.85, lodSeg(14, 10), lodSeg(8, 6));
  animGroup.add(makeMesh('net_leadline_rope', leadGeo, matRope));
  leadGeo.dispose();

  const sinkerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const u = (i + 0.5) / 6;
    const sx = -L.netW * 0.42 + u * L.netW * 0.84;
    const sag = Math.sin(u * Math.PI) * 0.045 * S;
    const sinker = makeMesh(`net_lead_sinker_${i + 1}`, sinkerGeo, matIron);
    sinker.position.set(sx, L.deckY + 0.055 * S - sag * 0.35, L.postZ + L.rBar + 0.215 * S + sag * 0.9);
    animGroup.add(sinker);
  }
  sinkerGeo.dispose();

  // Coiled rope loops draped on the -X crossbar end + folded net bundle on dock deck
  const coilGeo = new THREE.TorusGeometry(0.11 * S, 0.017 * S, lodSeg(8, 6), lodSeg(16, 12));
  for (let i = 0; i < 3; i++) {
    const coil = makeMesh(`crossbar_rope_coil_${i + 1}`, coilGeo, matRope);
    coil.rotation.y = Math.PI * 0.5 + (i - 1) * 0.10;
    coil.position.set(-L.postHalfX - 0.095 * S - i * 0.022 * S, L.barY - 0.08 * S, L.postZ + 0.01 * S);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  const pileX = 0.08 * S;
  const pileZ = 0.18 * S;
  const pileGeo = makeSmoothBlob(L.rPile, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.14, freq: 3.4, scaleX: 1.45, scaleY: 0.44, scaleZ: 0.95, seed: 19
  });
  const netPile = markNamedPart(makeMesh('coiled_net_pile', pileGeo, matRope));
  netPile.position.set(pileX, L.deckY + L.rPile * 0.34, pileZ);
  animGroup.add(netPile);
  pileGeo.dispose();

  // Rear mooring cleat + coiled line on back of dock for back_34 richness
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  const cleatHornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.034 * S, 0.044 * S, 0.010 * S, 1, 2.5));
  const cleatBase = makeMesh('rear_mooring_cleat_base', cleatBaseGeo, matIron);
  cleatBase.position.set(-L.postHalfX * 0.45, L.deckY + 0.016 * S, -L.plinthD * 0.34);
  animGroup.add(cleatBase);
  const cleatHorn = makeMesh('rear_mooring_cleat_horn', cleatHornGeo, matIron);
  cleatHorn.position.set(-L.postHalfX * 0.45, L.deckY + 0.052 * S, -L.plinthD * 0.34);
  animGroup.add(cleatHorn);
  cleatBaseGeo.dispose(); cleatHornGeo.dispose();

  // 4. Optional Wicker Catch Basket with Glistening Fish (structure knob: hasCatchBasket)
  if (hasCatchBasket) {
    const basketX = Math.min(-L.postHalfX + 0.12 * S, pileX - (L.rPile * 1.42 + L.rBasket + 0.025 * S));
    const basketZ = 0.21 * S;
    const basketProfile = [
      [0, 0],
      [L.rBasket * 0.78, 0],
      [L.rBasket * 0.88, L.basketH * 0.35],
      [L.rBasket * 1.0, L.basketH * 0.85],
      [L.rBasket * 1.04, L.basketH],
      [L.rBasket * 0.88, L.basketH],
      [L.rBasket * 0.84, L.basketH * 0.62],
      [0, L.basketH * 0.58]
    ];
    const basketGeo = makeLatheProfile(basketProfile, lodSeg(16, 12));
    const basketMesh = markNamedPart(makeMesh('catch_wicker_basket', basketGeo, matCork));
    basketMesh.position.set(basketX, L.deckY - 0.004 * S, basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rBasket * 0.98, 0.018 * S, lodSeg(8, 6), lodSeg(18, 12));
    const basketRim = makeMesh('catch_basket_rim', rimGeo, matRope);
    basketRim.rotation.x = Math.PI * 0.5;
    basketRim.position.set(basketX, L.deckY + L.basketH - 0.008 * S, basketZ);
    animGroup.add(basketRim);
    rimGeo.dispose();

    const fishGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.45, scaleY: 0.68, scaleZ: 1.85, seed: 41
    });
    for (const [fi, fx, fz, ry, rx] of [
      [1, -0.045 * S, 0.02 * S, 0.38, -0.45],
      [2, 0.052 * S, -0.02 * S, -0.52, -0.36]
    ]) {
      const fish = makeMesh(`basket_catch_fish_${fi}`, fishGeo, matFish);
      fish.position.set(basketX + fx, L.deckY + L.basketH * 0.84, basketZ + fz);
      fish.rotation.set(rx, ry, 0.15 * (fi === 1 ? 1 : -1));
      animGroup.add(fish);
    }
    fishGeo.dispose();
  }

  // 5. Optional Cantilevered Harbor Lantern, Brass Pulley & Glass Floats (structure knob: hasHarborLantern)
  if (hasHarborLantern) {
    const armStartX = L.postHalfX;
    const armTipX = L.postHalfX + L.armLen;
    const armY = L.barY + 0.02 * S;
    const armZ = L.postZ + 0.12 * S;

    makeStrutBetween(
      'lantern_cantilever_arm',
      [armStartX, armY, L.postZ],
      [armTipX, armY + 0.04 * S, armZ],
      [0.036 * S, 0.028 * S], matWoodDark, { embed: 0.022 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    makeStrutBetween(
      'lantern_arm_strut',
      [armStartX, armY - 0.34 * S, L.postZ],
      [armStartX + L.armLen * 0.72, armY + 0.01 * S, armZ * 0.7],
      0.022 * S, matIron, { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
    );

    const pulleyGeo = new THREE.TorusGeometry(0.052 * S, 0.016 * S, lodSeg(8, 6), lodSeg(14, 10));
    const pulley = markNamedPart(makeMesh('harbor_brass_pulley', pulleyGeo, matBrass));
    pulley.position.set(armTipX - 0.04 * S, armY - 0.035 * S, armZ);
    animGroup.add(pulley);
    pulleyGeo.dispose();

    const lanternTopY = armY + 0.02 * S - L.lanternDrop;
    makeStrutBetween(
      'lantern_hanging_chain',
      [armTipX - 0.04 * S, armY - 0.04 * S, armZ],
      [armTipX - 0.04 * S, lanternTopY + 0.06 * S, armZ],
      0.009 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    const lx = armTipX - 0.04 * S;
    const capProfile = [
      [0, 0.095 * S],
      [0.042 * S, 0.072 * S],
      [0.105 * S, 0.022 * S],
      [0.112 * S, 0],
      [0, 0]
    ];
    const capGeo = makeLatheProfile(capProfile, lodSeg(12, 8));
    const lanternCap = markNamedPart(makeMesh('harbor_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(lx, lanternTopY, armZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseProfile = [
      [0, -0.045 * S],
      [0.088 * S, -0.042 * S],
      [0.098 * S, 0],
      [0, 0]
    ];
    const lanternBaseGeo = makeLatheProfile(baseProfile, lodSeg(12, 8));
    const lanternBase = makeMesh('harbor_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lx, lanternTopY - 0.175 * S, armZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const globeGeo = new THREE.SphereGeometry(0.082 * S, lodSeg(14, 10), lodSeg(10, 8));
    globeGeo.scale(1.0, 1.12, 1.0);
    const lanternGlobe = markNamedPart(makeMesh('harbor_lantern_globe', globeGeo, matGlass, false));
    lanternGlobe.position.set(lx, lanternTopY - 0.088 * S, armZ);
    animGroup.add(lanternGlobe);
    globeGeo.dispose();

    const flameGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.82, scaleY: 1.42, scaleZ: 0.82, seed: 11 });
    const lanternCore = markNamedPart(makeMesh('harbor_lantern_core', flameGeo, matFlame, false));
    lanternCore.position.set(lx, lanternTopY - 0.094 * S, armZ);
    animGroup.add(lanternCore);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = lx + Math.cos(ang) * 0.094 * S;
      const gz = armZ + Math.sin(ang) * 0.094 * S;
      makeStrutBetween(
        `lantern_cage_rib_${ci + 1}`,
        [gx, lanternTopY + 0.008 * S, gz],
        [gx, lanternTopY - 0.178 * S, gz],
        0.007 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Blown-glass harbor float with rope harness resting on right dock corner
    const buoyX = Math.max(L.postHalfX - 0.04 * S, pileX + L.rPile * 1.45 + L.rBuoy + 0.03 * S);
    const buoyZ = 0.24 * S;
    const buoyGeo = new THREE.SphereGeometry(L.rBuoy, lodSeg(14, 10), lodSeg(10, 8));
    const glassBuoy = markNamedPart(makeMesh('harbor_glass_buoy', buoyGeo, matGlass));
    glassBuoy.position.set(buoyX, L.deckY + L.rBuoy - 0.008 * S, buoyZ);
    animGroup.add(glassBuoy);
    buoyGeo.dispose();

    const harnessGeo = new THREE.TorusGeometry(L.rBuoy + 0.006 * S, 0.011 * S, 6, lodSeg(14, 10));
    for (let hi = 0; hi < 2; hi++) {
      const ring = makeMesh(`buoy_rope_harness_${hi + 1}`, harnessGeo, matRope);
      ring.position.set(buoyX, L.deckY + L.rBuoy - 0.008 * S, buoyZ);
      ring.rotation.set(hi === 0 ? Math.PI * 0.5 : 0.15, hi * Math.PI * 0.5, 0);
      animGroup.add(ring);
    }
    harnessGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barY + L.rBar + 0.01 * S, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.30, L.deckY, L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(dockGroup, {
    name: 'col_dock_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_harbor_net_rack',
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