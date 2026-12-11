// Asset: wooden_cheese_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional alpine screw cheese press with slatted oak hoop mold, descending follower platen, rotary T-bar handle, whey bucket & cellar lantern

export const meta = {
  id: 'wooden_cheese_press',
  name: 'Wooden Cheese Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['dairy', 'cheese', 'press', 'farmhouse', 'crafting', 'wood', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the slatted cheese hoop mold for cheese wheels or curd blocks',
    top_stack: 'Top center of the arched crossbeam for resting small dairy tools or weights',
    slot_1: 'Front drip-spout floor pad for placing whey buckets or stoneware jugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_oak',
      options: ['alpine_oak', 'walnut_cellar', 'farmhouse_birch']
    },
    pressWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasWheyBucket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCheeseWheel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Alpine Oak Dairy Press',
      values: { colorway: 'alpine_oak', pressWidth: 0.68, hasWheyBucket: true, hasCheeseWheel: true, pressAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unloaded Press',
      values: { colorway: 'farmhouse_birch', pressWidth: 0.56, hasWheyBucket: false, hasCheeseWheel: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cellar Cheddar Press',
      values: { colorway: 'walnut_cellar', pressWidth: 0.88, hasWheyBucket: true, hasCheeseWheel: true, pressAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern-Lit Aging Press',
      values: { colorway: 'walnut_cellar', pressWidth: 0.72, hasWheyBucket: true, hasCheeseWheel: true, pressAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Birch Wheel Press',
      values: { colorway: 'farmhouse_birch', pressWidth: 0.80, hasWheyBucket: false, hasCheeseWheel: true, pressAmount: 0.1, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'aged_cheese_rack',
    'wooden_butter_churn',
    'copper_milk_can',
    'farmhouse_cutting_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_oak', 'walnut_cellar', 'farmhouse_birch'], 'alpine_oak');
  const pressWidth = clamp(options.pressWidth, 0.56, 0.88, 0.68);
  const hasWheyBucket = options.hasWheyBucket !== undefined ? Boolean(options.hasWheyBucket) : true;
  const hasCheeseWheel = options.hasCheeseWheel !== undefined ? Boolean(options.hasCheeseWheel) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, pressWidth, hasWheyBucket, hasCheeseWheel, pressAmount, nightMode, scale: scaleVal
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
    alpine_oak:      { wood: '#9C6B3F', woodDark: '#6E4726', cheese: '#F2B83B', cloth: '#F4ECDC', brass: '#D4A24C', iron: '#3A414A', crock: '#B86A42', whey: '#F5E6B8', glow: '#FF9E2C' },
    walnut_cellar:   { wood: '#6F4A2D', woodDark: '#4B2F1B', cheese: '#E89D2C', cloth: '#E8DEC8', brass: '#C8923E', iron: '#2F353E', crock: '#7C5846', whey: '#EDD8A0', glow: '#FF8C24' },
    farmhouse_birch: { wood: '#C49A6C', woodDark: '#8E6740', cheese: '#F7C948', cloth: '#FFF8EB', brass: '#DEB159', iron: '#48505A', crock: '#5B7D8C', whey: '#FAF0CA', glow: '#FFB03B' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_oak;

  const S = scaleVal;
  const smoothVal = roleProfile.smoothness || 2.35;
  const baseW = pressWidth * S;
  const baseD = 0.44 * S;
  const footH = 0.115 * S;
  const footW = 0.072 * S;
  const footD = baseD + 0.08 * S;
  const bedH = 0.088 * S;
  const bedY = footH + bedH * 0.5;
  const bedTopY = footH + bedH;
  const bedRecessD = 0.024 * S;
  const bedFloorY = bedTopY - bedRecessD;
  const postW = 0.072 * S;
  const postD = 0.078 * S;
  const postX = baseW * 0.5 - postW * 0.5 - 0.025 * S;
  const postH = 0.66 * S;
  const postBaseY = footH * 0.45;
  const beamY = postBaseY + postH - 0.055 * S;
  const beamH = 0.115 * S;
  const beamD = 0.096 * S;
  const beamW = baseW + 0.11 * S;
  const rMold = Math.min(postX - postW * 0.5 - 0.042 * S, baseD * 0.36);
  const moldH = 0.23 * S;
  const rCheese = rMold - 0.018 * S;
  const cheeseH = moldH * 0.84;
  const rPlaten = rCheese - 0.004 * S;
  const platenThick = 0.036 * S;
  const maxTravel = 0.115 * S;
  const platenRestY = bedFloorY + moldH + 0.055 * S;
  const rScrew = 0.032 * S;
  const screwLen = (beamY + beamH * 0.5 + 0.22 * S) - platenRestY;
  const handleLocalY = screwLen + 0.028 * S;
  const rBucketTop = 0.118 * S;
  const rBucketBot = 0.092 * S;
  const bucketH = 0.215 * S;
  const bucketZ = footD * 0.5 + rBucketTop + 0.026 * S;
  const rCrock = 0.084 * S;
  const crockH = 0.20 * S;
  const crockX = -(baseW * 0.5 + rCrock + 0.035 * S);
  const crockZ = 0.04 * S;

  const L = strictLayout({
    S, smoothVal, baseW, baseD, footH, footW, footD, bedH, bedY, bedTopY, bedRecessD, bedFloorY,
    postW, postD, postX, postH, postBaseY, beamY, beamH, beamD, beamW,
    rMold, moldH, rCheese, cheeseH, rPlaten, platenThick, maxTravel, platenRestY,
    rScrew, screwLen, handleLocalY, rBucketTop, rBucketBot, bucketH, bucketZ,
    rCrock, crockH, crockX, crockZ
  });

  const matWood = makeMat('mat_press_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_press_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matCheese = makeMat('mat_press_cheese', 'organic_skin', {
    color: pal.cheese, roughness: 0.46, metalness: 0.02, microKind: 'cork', normalScale: 0.22
  });
  const matCloth = makeMat('mat_press_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_press_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCrock = makeMat('mat_press_crock', 'stone_mineral', {
    color: pal.crock, roughness: 0.38, metalness: 0.04
  });
  const matWhey = makeMat('mat_press_whey', 'primary_surface', {
    color: pal.whey, roughness: 0.12, metalness: 0.08
  });
  const matGlass = makeMat('mat_press_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_press_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.05,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_oak;
    if (matByName.mat_press_wood) matByName.mat_press_wood.color.set(p.wood);
    if (matByName.mat_press_wood_dark) matByName.mat_press_wood_dark.color.set(p.woodDark);
    if (matByName.mat_press_cheese) matByName.mat_press_cheese.color.set(p.cheese);
    if (matByName.mat_press_cloth) matByName.mat_press_cloth.color.set(p.cloth);
    if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_press_crock) matByName.mat_press_crock.color.set(p.crock);
    if (matByName.mat_press_whey) matByName.mat_press_whey.color.set(p.whey);
    if (matByName.mat_press_glow) {
      matByName.mat_press_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_press_glow, p.glow, 0.20);
      setNightEmissive(matByName.mat_press_glow, p.glow, 1.45);
    }
  });

  // 1. Sled Feet & Lower Cross-Stretchers
  const sledPts = [
    [-L.footD * 0.5, 0],
    [-L.footD * 0.5 + 0.045 * S, L.footH],
    [L.footD * 0.5 - 0.045 * S, L.footH],
    [L.footD * 0.5, 0],
    [L.footD * 0.26, 0],
    [L.footD * 0.20, L.footH * 0.34],
    [-L.footD * 0.20, L.footH * 0.34],
    [-L.footD * 0.26, 0]
  ];
  const sledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledPts, L.footW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const foot = markNamedPart(makeMesh(`press_sled_foot_${idx === 0 ? 'r' : 'l'}`, sledGeo, matWoodDark));
    foot.position.set(sx * L.postX, 0, 0);
    animGroup.add(foot);
  }
  sledGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.postX * 2 + L.footW + 0.048 * S, 0.044 * S, 0.048 * S, 0.008 * S, 2, L.smoothVal);
  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const [zIdx, sz] of [-1, 1].entries()) {
    const zPos = sz * (L.footD * 0.32);
    const bar = makeMesh(`press_stretcher_${zIdx === 0 ? 'b' : 'f'}`, stretcherGeo, matWoodDark);
    bar.position.set(0, L.footH * 0.62, zPos);
    animGroup.add(bar);
    for (const sx of [-1, 1]) {
      const wedge = makeMesh(`press_tenon_wedge_${zIdx}_${sx > 0 ? 'l' : 'r'}`, wedgeGeo, matWood);
      wedge.position.set(sx * (L.postX + L.footW * 0.5 + 0.012 * S), L.footH * 0.62, zPos);
      wedge.rotation.z = sx * 0.14;
      animGroup.add(wedge);
    }
  }
  stretcherGeo.dispose();
  wedgeGeo.dispose();

  // 2. Recessed Drip Press Bed & Front Drainage Spout
  const bedGeo = makeRecessedPanel(L.baseW, L.bedH, L.baseD, 0.044 * S, L.bedRecessD, 0.012 * S, { upAxis: '+y' });
  const bedMesh = markNamedPart(makeMesh('press_drip_bed', bedGeo, matWood));
  bedMesh.position.set(0, L.bedY, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const wheyPoolGeo = makeLatheProfile([
    [0, 0], [L.rMold + 0.035 * S, 0], [L.rMold + 0.032 * S, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(18, 12));
  const wheyPool = makeMesh('press_bed_whey_film', wheyPoolGeo, matWhey, false);
  wheyPool.position.set(0, L.bedFloorY + 0.001 * S, 0);
  animGroup.add(wheyPool);
  wheyPoolGeo.dispose();

  const spoutPts = [
    [-0.044 * S, 0.022 * S],
    [-0.032 * S, 0.022 * S],
    [-0.024 * S, 0.004 * S],
    [0.024 * S, 0.004 * S],
    [0.032 * S, 0.022 * S],
    [0.044 * S, 0.022 * S],
    [0.034 * S, -0.016 * S],
    [-0.034 * S, -0.016 * S]
  ];
  const spoutLen = 0.115 * S;
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, spoutLen, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const spoutMesh = markNamedPart(makeMesh('press_drip_spout', spoutGeo, matWoodDark));
  spoutMesh.position.set(0, L.bedFloorY - 0.004 * S, L.baseD * 0.5 + spoutLen * 0.34);
  spoutMesh.rotation.x = 0.14;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const trickleGeo = makeTaperedTube(
    [[0, L.bedFloorY + 0.005 * S, L.baseD * 0.5 - 0.018 * S], [0, L.bedFloorY - 0.014 * S, L.baseD * 0.5 + spoutLen * 0.78]],
    [0.011 * S, 0.006 * S], 6, 8
  );
  const trickle = makeMesh('press_spout_trickle', trickleGeo, matWhey, false);
  animGroup.add(trickle);
  trickleGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bedH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`bed_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.bedY, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(brk);

      const riv = makeMesh(`bed_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.bedY, sz * (L.baseD * 0.5 + 0.011 * S));
      animGroup.add(riv);
    }
  }
  cornerBracketGeo.dispose();

  // 3. Twin Upright Guide Posts, Arched Top Crossbeam, Knee Braces & Brass Plaque
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.012 * S, 2, L.smoothVal);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.026 * S, L.postD + 0.018 * S, 0.006 * S, 1, 2.8));
  for (const [idx, sx] of [-1, 1].entries()) {
    const sideTag = idx === 0 ? 'r' : 'l';
    const post = markNamedPart(makeMesh(`press_upright_post_${sideTag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);

    const cap = makeMesh(`press_post_cap_${sideTag}`, postCapGeo, matWoodDark);
    cap.position.set(sx * L.postX, L.postBaseY + L.postH + 0.010 * S, 0);
    animGroup.add(cap);

    makeStrutBetween(
      `press_knee_brace_${sideTag}`,
      [sx * (L.postX - L.postW * 0.35), L.beamY - 0.16 * S, 0],
      [sx * (L.postX - 0.15 * S), L.beamY - L.beamH * 0.36, 0],
      [0.019 * S, 0.019 * S],
      matWoodDark,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  postCapGeo.dispose();

  const beamPts = [
    [-L.beamW * 0.5, -L.beamH * 0.45],
    [-L.beamW * 0.5, L.beamH * 0.22],
    [-L.beamW * 0.32, L.beamH * 0.52],
    [L.beamW * 0.32, L.beamH * 0.52],
    [L.beamW * 0.5, L.beamH * 0.22],
    [L.beamW * 0.5, -L.beamH * 0.45],
    [L.beamW * 0.24, -L.beamH * 0.45],
    [0, -L.beamH * 0.55],
    [-L.beamW * 0.24, -L.beamH * 0.45]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, L.beamD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const beamMesh = markNamedPart(makeMesh('press_top_crossbeam', beamGeo, matWoodDark));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW * 0.8, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const rearStrap = makeMesh('press_beam_rear_strap', rearStrapGeo, matIron);
  rearStrap.position.set(0, L.beamY, -(L.beamD * 0.5 + 0.006 * S));
  animGroup.add(rearStrap);
  rearStrapGeo.dispose();

  for (const sx of [-1, 1]) {
    const rearRiv = makeMesh(`beam_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rearRiv.position.set(sx * L.postX, L.beamY, -(L.beamD * 0.5 + 0.013 * S));
    animGroup.add(rearRiv);
  }

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rScrew * 2.05, 0], [L.rScrew * 2.15, 0.016 * S], [L.rScrew * 1.65, 0.022 * S],
    [L.rScrew * 1.55, 0.048 * S], [L.rScrew * 1.38, 0.054 * S], [0, 0.054 * S]
  ], lodSeg(18, 12));
  const topCollar = markNamedPart(makeMesh('press_screw_collar_top', collarGeo, matBrass));
  topCollar.position.set(0, L.beamY + L.beamH * 0.48, 0);
  animGroup.add(topCollar);

  const botCollar = makeMesh('press_screw_collar_bot', collarGeo, matIron);
  botCollar.position.set(0, L.beamY - L.beamH * 0.46, 0);
  botCollar.rotation.x = Math.PI;
  animGroup.add(botCollar);
  collarGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_press_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F7D98C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALPINE DAIRY', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NO. 14 · EST. 1894', w * 0.5, h * 0.68, w - 48);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('press_beam_plaque', beamMesh, matPlaqueDecal, [0.21 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Slatted Oak Cheese Mold Hoop & Optional Golden Cheese Wheel
  const staveCount = 12;
  const staveW = (2 * Math.PI * L.rMold / staveCount) * 0.80;
  const staveGeo = makeRoundedBox(staveW, L.moldH, 0.022 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const stave = makeMesh(`cheese_mold_stave_${i + 1}`, staveGeo, matWood);
    stave.position.set(Math.sin(ang) * L.rMold, L.bedFloorY + L.moldH * 0.5, Math.cos(ang) * L.rMold);
    stave.rotation.y = ang + (rand() - 0.5) * 0.03;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rMold + 0.011 * S, 0.010 * S, 8, lodSeg(24, 14));
  for (const [hIdx, hFrac] of [0.24, 0.76].entries()) {
    const hoop = markNamedPart(makeMesh(`cheese_mold_hoop_${hIdx + 1}`, hoopGeo, matBrass));
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, L.bedFloorY + L.moldH * hFrac, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  if (hasCheeseWheel) {
    const wheelH = L.cheeseH * (1.0 - pressAmount * 0.16);
    const cheeseGeo = makeLatheProfile([
      [0, 0],
      [L.rCheese * 0.96, 0],
      [L.rCheese, 0.016 * S],
      [L.rCheese * 1.015, wheelH * 0.5],
      [L.rCheese, wheelH - 0.016 * S],
      [L.rCheese * 0.95, wheelH],
      [0, wheelH]
    ], lodSeg(22, 14));
    const cheeseMesh = markNamedPart(makeMesh('pressed_cheese_wheel', cheeseGeo, matCheese));
    cheeseMesh.position.set(0, L.bedFloorY + 0.006 * S, 0);
    animGroup.add(cheeseMesh);
    cheeseGeo.dispose();

    const clothPts = [];
    const clothSegs = 16;
    for (let i = 0; i < clothSegs; i++) {
      const a = (i / clothSegs) * Math.PI * 2;
      const waveY = Math.sin(a * 4) * 0.008 * S;
      const rC = L.rMold + 0.014 * S + Math.cos(a * 3) * 0.005 * S;
      clothPts.push([Math.sin(a) * rC, L.bedFloorY + L.moldH - 0.004 * S + waveY, Math.cos(a) * rC]);
    }
    const clothGeo = makeTaperedTube(clothPts, 0.012 * S, 24, 8, { closed: true, profile: 'ribbon', aspect: 1.4 });
    const clothMesh = makeMesh('cheesecloth_rim_fold', clothGeo, matCloth);
    animGroup.add(clothMesh);
    clothGeo.dispose();
  }

  // 5. Articulated Prismatic Press Platen & Rotary Screw Handle
  const platenPivot = markNamedPart(mountPivotAtLocal('drawer_platen_pivot', animGroup, [0, L.platenRestY, 0], {
    role: 'press_platen_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.maxTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const platenOffset = makeOffsetGroup(platenPivot, 'platen_press_offset', {
    pos: [0, -pressAmount * L.maxTravel, 0]
  });

  const followerGeo = makeLatheProfile([
    [0, -L.platenThick * 0.5],
    [L.rPlaten, -L.platenThick * 0.5],
    [L.rPlaten, L.platenThick * 0.35],
    [L.rPlaten * 0.92, L.platenThick * 0.5],
    [0, L.platenThick * 0.5]
  ], lodSeg(20, 12));
  const followerMesh = markNamedPart(makeMesh('press_follower_board', followerGeo, matWood));
  platenOffset.add(followerMesh);
  followerGeo.dispose();

  const guideBarGeo = makeRoundedBox(L.postX * 2 - L.postW * 0.72, 0.044 * S, 0.068 * S, 0.009 * S, 2, L.smoothVal);
  const guideBar = markNamedPart(makeMesh('press_guide_crossbar', guideBarGeo, matWoodDark));
  guideBar.position.set(0, L.platenThick * 0.5 + 0.020 * S, 0);
  platenOffset.add(guideBar);
  guideBarGeo.dispose();

  const guideStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, L.postD + 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`press_guide_strap_${sx > 0 ? 'l' : 'r'}`, guideStrapGeo, matIron);
    strap.position.set(sx * (L.postX - L.postW * 0.34), L.platenThick * 0.5 + 0.020 * S, 0);
    platenOffset.add(strap);
  }
  guideStrapGeo.dispose();

  const screwPts = [[0, 0], [L.rScrew * 1.45, 0], [L.rScrew * 1.45, 0.028 * S], [L.rScrew, 0.034 * S]];
  const threadRings = 11;
  const threadStart = 0.042 * S;
  const threadEnd = L.screwLen - 0.025 * S;
  for (let i = 0; i < threadRings; i++) {
    const t0 = threadStart + (i / threadRings) * (threadEnd - threadStart);
    const tMid = t0 + 0.5 * ((threadEnd - threadStart) / threadRings);
    const t1 = t0 + 0.92 * ((threadEnd - threadStart) / threadRings);
    screwPts.push([L.rScrew * 0.86, t0], [L.rScrew * 1.16, tMid], [L.rScrew * 0.86, t1]);
  }
  screwPts.push([L.rScrew, L.screwLen], [0, L.screwLen]);
  const screwGeo = makeLatheProfile(screwPts, lodSeg(16, 10));
  const screwMesh = markNamedPart(makeMesh('press_threaded_screw', screwGeo, matWood));
  screwMesh.position.set(0, L.platenThick * 0.5 + 0.036 * S, 0);
  platenOffset.add(screwMesh);
  screwGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', platenOffset, [0, L.handleLocalY, 0], {
    role: 'press_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', {
    rot: [0, pressAmount * Math.PI * 1.5, 0]
  });

  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rScrew * 1.42, -0.026 * S], [L.rScrew * 1.62, 0.008 * S],
    [L.rScrew * 1.55, 0.048 * S], [L.rScrew * 1.05, 0.064 * S], [0, 0.068 * S]
  ], lodSeg(16, 10));
  const hubMesh = markNamedPart(makeMesh('press_handle_hub', hubGeo, matBrass));
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const handleHalfLen = L.baseW * 0.34;
  const handleGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.018 * S, handleHalfLen * 0.45],
    [0.026 * S, handleHalfLen * 0.78], [0.024 * S, handleHalfLen * 0.94],
    [0.014 * S, handleHalfLen], [0, handleHalfLen]
  ], lodSeg(14, 10));
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.027 * S, 0.018 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(12, 8));
  for (const [hIdx, sx] of [-1, 1].entries()) {
    const arm = makeMesh(`press_handle_arm_${hIdx === 0 ? 'r' : 'l'}`, handleGeo, matWoodDark);
    arm.position.set(sx * L.rScrew * 1.15, 0.022 * S, 0);
    arm.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    leverOffset.add(arm);

    const ferr = makeMesh(`press_handle_ferrule_${hIdx === 0 ? 'r' : 'l'}`, ferruleGeo, matBrass);
    ferr.position.set(sx * (L.rScrew * 1.15 + handleHalfLen * 0.88), 0.022 * S, 0);
    ferr.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    leverOffset.add(ferr);
  }
  handleGeo.dispose();
  ferruleGeo.dispose();

  // 6. Asymmetric Hero Accents: Right-Post Cellar Lantern & Rear-Left Turning Paddle
  const hookX = L.postX + L.postW * 0.5;
  const hookY = L.beamY - 0.14 * S;
  const hookGeo = makeTaperedTube([
    [hookX - 0.018 * S, hookY, 0],
    [hookX + 0.055 * S, hookY + 0.018 * S, 0],
    [hookX + 0.105 * S, hookY + 0.005 * S, 0],
    [hookX + 0.112 * S, hookY - 0.022 * S, 0]
  ], [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 10, 8);
  const lanternHook = makeMesh('press_lantern_hook', hookGeo, matIron);
  animGroup.add(lanternHook);
  hookGeo.dispose();

  const lantX = hookX + 0.110 * S;
  const lantTopY = hookY - 0.026 * S;
  const lantBaseGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.016 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const lantBase = makeMesh('cellar_lantern_base', lantBaseGeo, matBrass);
  lantBase.position.set(lantX, lantTopY - 0.145 * S, 0);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantCapGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.036 * S, 0.026 * S], [0.014 * S, 0.042 * S], [0, 0.046 * S]
  ], 14);
  const lantCap = makeMesh('cellar_lantern_cap', lantCapGeo, matBrass);
  lantCap.position.set(lantX, lantTopY - 0.042 * S, 0);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantGlassGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.042 * S], [0.034 * S, 0.084 * S], [0, 0.084 * S]
  ], 14);
  const lantGlass = makeMesh('cellar_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantTopY - 0.122 * S, 0);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0.008 * S], [0.015 * S, 0.022 * S], [0.006 * S, 0.042 * S], [0, 0.048 * S]
  ], 10);
  const flameMesh = markNamedPart(makeMesh('cellar_lantern_flame', flameGeo, matGlow, false));
  flameMesh.position.set(lantX, lantTopY - 0.112 * S, 0);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    makeStrutBetween(
      `cellar_lantern_cage_${i + 1}`,
      [lantX + Math.cos(a) * 0.042 * S, lantTopY - 0.128 * S, Math.sin(a) * 0.042 * S],
      [lantX + Math.cos(a) * 0.042 * S, lantTopY - 0.038 * S, Math.sin(a) * 0.042 * S],
      0.0038 * S,
      matIron,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Rear-left hanging wooden dairy paddle (back_34 storytelling)
  const pegGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.012 * S, 0.032 * S], [0, 0.034 * S]], 8);
  const rearPeg = makeMesh('press_rear_peg', pegGeo, matWoodDark);
  rearPeg.position.set(-L.postX, L.beamY - 0.17 * S, -(L.postD * 0.5 - 0.004 * S));
  rearPeg.rotation.x = -Math.PI / 2;
  animGroup.add(rearPeg);
  pegGeo.dispose();

  const paddlePts = [
    [-0.012 * S, 0.02 * S], [0.012 * S, 0.02 * S], [0.014 * S, -0.09 * S],
    [0.038 * S, -0.14 * S], [0.034 * S, -0.24 * S], [-0.034 * S, -0.24 * S],
    [-0.038 * S, -0.14 * S], [-0.014 * S, -0.09 * S]
  ];
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, 0.014 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const paddleMesh = makeMesh('dairy_curd_paddle', paddleGeo, matWood);
  paddleMesh.position.set(-L.postX, L.beamY - 0.17 * S, -(L.postD * 0.5 + 0.020 * S));
  paddleMesh.rotation.z = 0.05 + (rand() - 0.5) * 0.04;
  animGroup.add(paddleMesh);
  paddleGeo.dispose();

  // 7. Optional Whey Collection Bucket & Side Stoneware Crock
  if (hasWheyBucket) {
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketBot, 0],
      [L.rBucketTop, L.bucketH],
      [L.rBucketTop - 0.014 * S, L.bucketH],
      [L.rBucketBot - 0.012 * S, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(18, 12));
    const bucketMesh = markNamedPart(makeMesh('whey_collection_bucket', bucketGeo, matWood));
    bucketMesh.position.set(0, 0, L.bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    for (const [bIdx, frac] of [0.28, 0.78].entries()) {
      const rBand = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.005 * S;
      const bHoopGeo = new THREE.TorusGeometry(rBand, 0.007 * S, 8, lodSeg(20, 12));
      const bHoop = makeMesh(`whey_bucket_hoop_${bIdx + 1}`, bHoopGeo, matBrass);
      bHoop.rotation.x = Math.PI / 2;
      bHoop.position.set(0, L.bucketH * frac, L.bucketZ);
      animGroup.add(bHoop);
      bHoopGeo.dispose();
    }

    const wheyLevel = L.bucketH * (0.45 + pressAmount * 0.32);
    const rFill = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * (wheyLevel / L.bucketH) - 0.014 * S;
    const fillGeo = makeLatheProfile([[0, 0], [rFill, 0], [rFill, 0.008 * S], [0, 0.008 * S]], 16);
    const fillMesh = makeMesh('whey_bucket_liquid', fillGeo, matWhey, false);
    fillMesh.position.set(0, wheyLevel, L.bucketZ);
    animGroup.add(fillMesh);
    fillGeo.dispose();

    const bailGeo = makeTaperedTube([
      [-L.rBucketTop - 0.004 * S, L.bucketH * 0.88, L.bucketZ],
      [-L.rBucketTop * 0.85, L.bucketH * 0.78, L.bucketZ + L.rBucketTop * 0.92],
      [0, L.bucketH * 0.72, L.bucketZ + L.rBucketTop * 1.18],
      [L.rBucketTop * 0.85, L.bucketH * 0.78, L.bucketZ + L.rBucketTop * 0.92],
      [L.rBucketTop + 0.004 * S, L.bucketH * 0.88, L.bucketZ]
    ], 0.006 * S, 14, 6);
    const bailMesh = makeMesh('whey_bucket_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const crockGeo = makeLatheProfile([
      [0, 0],
      [L.rCrock * 0.78, 0],
      [L.rCrock, L.crockH * 0.42],
      [L.rCrock * 0.82, L.crockH * 0.78],
      [L.rCrock * 0.62, L.crockH * 0.88],
      [L.rCrock * 0.72, L.crockH],
      [L.rCrock * 0.52, L.crockH],
      [0, L.crockH * 0.94]
    ], lodSeg(16, 10));
    const crockMesh = markNamedPart(makeMesh('dairy_brine_crock', crockGeo, matCrock));
    crockMesh.position.set(L.crockX, 0, L.crockZ);
    animGroup.add(crockMesh);
    crockGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [L.rCrock * 0.48, 0], [L.rCrock * 0.56, 0.032 * S], [0, 0.034 * S]
    ], 12);
    const corkMesh = makeMesh('dairy_crock_stopper', corkGeo, matWoodDark);
    corkMesh.position.set(L.crockX, L.crockH - 0.008 * S, L.crockZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.bedFloorY + L.moldH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.52, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.005 * S, L.bucketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_press_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(platenOffset, {
    name: 'col_press_platen',
    type: 'box',
    parentNode: platenPivot,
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