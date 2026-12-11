// Asset: stone_patio_firepit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Multi-course dry-stacked stone patio hearth with recessed iron fire bowl, glowing embers, hinged cooking grate, and optional side firewood rack.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, -X upward swing) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'stone_patio_firepit',
  name: 'Stone Patio Firepit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.96,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'heat_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['patio', 'firepit', 'stone', 'hearth', 'camping', 'outdoor', 'grill', 'backyard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed fire bowl above glowing embers for fire VFX, kettles, or roasting spits',
    top_stack: 'Center of the hinged forged-iron cooking grate for cast-iron skillets, pots, or utensils',
    slot_1: 'Front-right flagstone hearth apron for a camp lantern, mug, or small outdoor prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobble_hearth',
      options: ['cobble_hearth', 'sandstone_villa', 'basalt_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    stoneCourses: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasFirewoodStack: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Cobble Hearth Firepit',
      values: { colorway: 'cobble_hearth', accentColor: '', pitRadius: 0.58, stoneCourses: 3, hasFirewoodStack: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Basalt Ring',
      values: { colorway: 'basalt_modern', accentColor: '', pitRadius: 0.48, stoneCourses: 2, hasFirewoodStack: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sandstone Villa Hearth',
      values: { colorway: 'sandstone_villa', accentColor: '', pitRadius: 0.72, stoneCourses: 4, hasFirewoodStack: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Evening Hearth',
      values: { colorway: 'cobble_hearth', accentColor: '#FF9E2C', pitRadius: 0.62, stoneCourses: 3, hasFirewoodStack: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Modern Grate Pit',
      values: { colorway: 'basalt_modern', accentColor: '#00E5FF', pitRadius: 0.66, stoneCourses: 2, hasFirewoodStack: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'adirondack_patio_chair',
    'cast_iron_camp_kettle',
    'stacked_firewood_shelter',
    'patio_string_light_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobble_hearth', 'sandstone_villa', 'basalt_modern'], 'cobble_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.48, 0.72, 0.58);
  const stoneCourses = clampInt(options.stoneCourses, 2, 4, 3);
  const hasFirewoodStack = options.hasFirewoodStack !== undefined ? Boolean(options.hasFirewoodStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pitRadius, stoneCourses, hasFirewoodStack, openAmount, nightMode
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
    cobble_hearth: {
      stoneMain: '#8A847A',
      stoneAlt: '#726C63',
      coping: '#9E9689',
      pad: '#67645E',
      iron: '#363C44',
      brass: '#D4A24C',
      bark: '#6E4A2E',
      woodCut: '#C49A6C',
      ember: '#FF7A1F'
    },
    sandstone_villa: {
      stoneMain: '#C7A97E',
      stoneAlt: '#B08F63',
      coping: '#D9BE96',
      pad: '#8E7B64',
      iron: '#3E3835',
      brass: '#DDA94B',
      bark: '#754C29',
      woodCut: '#D4AF7A',
      ember: '#FF8C24'
    },
    basalt_modern: {
      stoneMain: '#525862',
      stoneAlt: '#434852',
      coping: '#68707C',
      pad: '#3B4048',
      iron: '#2C3138',
      brass: '#C9A45C',
      bark: '#5C3D28',
      woodCut: '#B8926A',
      ember: '#FF6B1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobble_hearth;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = pitRadius / 0.58;
  const padH = 0.062;
  const courseH = 0.108;
  const wallH = stoneCourses * courseH;
  const copingH = 0.064;
  const rWallOut = pitRadius;
  const wallThick = 0.165;
  const rWallIn = rWallOut - wallThick;
  const rBowlOut = rWallIn + 0.012;
  const rBowlIn = rWallIn - 0.022;
  const rCapOut = rWallOut + 0.052;
  const rCapIn = rBowlIn + 0.008;
  const rPad = rCapOut + 0.24;
  const wallTopY = padH + wallH;
  const copingTopY = wallTopY + copingH;
  const hingeY = copingTopY + 0.016;
  const hingeZ = -(rBowlOut + 0.024);
  const rGrate = rBowlOut + 0.008;
  const rLog = 0.044 * clamp(S, 0.85, 1.18, 1.0);
  const rackCenterX = -(rCapOut + 0.21);
  const rackCenterZ = -0.04;
  const rackW = 0.30;
  const rackD = 0.34;
  const rackH = 0.36;

  const L = strictLayout({
    S, padH, courseH, wallH, copingH,
    rWallOut, wallThick, rWallIn, rBowlOut, rBowlIn,
    rCapOut, rCapIn, rPad, wallTopY, copingTopY,
    hingeY, hingeZ, rGrate, rLog,
    rackCenterX, rackCenterZ, rackW, rackD, rackH,
    stoneCourses, hasFirewoodStack
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStoneMain = makeMat('mat_firepit_stone_main', 'stone_mineral', {
    color: pal.stoneMain, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matStoneAlt = makeMat('mat_firepit_stone_alt', 'stone_mineral', {
    color: pal.stoneAlt, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matCoping = makeMat('mat_firepit_coping', 'stone_mineral', {
    color: pal.coping, roughness: 0.84, metalness: 0.03, microKind: 'stone'
  });
  const matPad = makeMat('mat_firepit_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matAsh = makeMat('mat_firepit_ash', 'stone_mineral', {
    color: '#3B3938', roughness: 0.92, metalness: 0.0
  });
  const matIron = makeMat('mat_firepit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_firepit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBark = makeMat('mat_firepit_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matWoodCut = makeMat('mat_firepit_wood_cut', 'wood_natural', {
    color: pal.woodCut, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matEmber = makeMat('mat_firepit_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobble_hearth;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_firepit_stone_main) matByName.mat_firepit_stone_main.color.set(p.stoneMain);
    if (matByName.mat_firepit_stone_alt) matByName.mat_firepit_stone_alt.color.set(p.stoneAlt);
    if (matByName.mat_firepit_coping) matByName.mat_firepit_coping.color.set(p.coping);
    if (matByName.mat_firepit_pad) matByName.mat_firepit_pad.color.set(p.pad);
    if (matByName.mat_firepit_iron) matByName.mat_firepit_iron.color.set(p.iron);
    if (matByName.mat_firepit_brass) matByName.mat_firepit_brass.color.set(p.brass);
    if (matByName.mat_firepit_bark) matByName.mat_firepit_bark.color.set(p.bark);
    if (matByName.mat_firepit_wood_cut) matByName.mat_firepit_wood_cut.color.set(p.woodCut);
    if (matByName.mat_firepit_ember) {
      matByName.mat_firepit_ember.color.set(eHex);
      setDayEmissive(matByName.mat_firepit_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_firepit_ember, eHex, 1.65);
    }
  });

  // 1. Flagstone Patio Hearth Pad (12-sided beveled stone apron)
  const padSides = 12;
  const padPts = [];
  for (let i = 0; i < padSides; i++) {
    const a = (i / padSides) * Math.PI * 2 + Math.PI / padSides;
    padPts.push([Math.cos(a) * L.rPad, Math.sin(a) * L.rPad]);
  }
  const padGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(padPts, L.padH - 0.012, 0.010, {
    axis: 'y', cornerRadius: 0.036, cornerSegments: 2, bevelSegments: 2
  }));
  const padMesh = markNamedPart(makeMesh('patio_hearth_pad', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  // Radial perimeter paver accents stepped cleanly above the mortar bed
  const paverCount = 12;
  const paverW = (2 * Math.PI * (L.rCapOut + 0.12)) / paverCount * 0.84;
  const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(paverW, 0.016, 0.16, 0.006, 1, 2.5));
  for (let i = 0; i < paverCount; i++) {
    const a = (i / paverCount) * Math.PI * 2;
    const rMid = L.rCapOut + 0.115;
    const pv = makeMesh(`patio_paver_${i + 1}`, paverGeo, i % 2 === 0 ? matStoneAlt : matStoneMain);
    pv.position.set(Math.sin(a) * rMid, L.padH + 0.005 + (rand() - 0.5) * 0.002, Math.cos(a) * rMid);
    pv.rotation.set((rand() - 0.5) * 0.025, a, (rand() - 0.5) * 0.025);
    animGroup.add(pv);
  }
  paverGeo.dispose();

  // 2. Hollow Forged-Iron Fire Bowl Liner (watertight lathe cavity)
  const bowlBotY = L.padH + 0.02;
  const bowlTopY = L.wallTopY + 0.012;
  const bowlPairs = [
    [0, bowlBotY],
    [L.rBowlOut * 0.88, bowlBotY],
    [L.rBowlOut, bowlBotY + 0.04],
    [L.rBowlOut, bowlTopY - 0.014],
    [L.rBowlOut + 0.014, bowlTopY],
    [L.rBowlIn - 0.006, bowlTopY],
    [L.rBowlIn, bowlTopY - 0.016],
    [L.rBowlIn * 0.92, bowlBotY + 0.052],
    [L.rBowlIn * 0.72, bowlBotY + 0.032],
    [0, bowlBotY + 0.028]
  ];
  const bowlGeo = makeLatheProfile(bowlPairs, 24);
  const bowlMesh = markNamedPart(makeMesh('fire_bowl_liner', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 3. Multi-Course Dry-Stacked Stone Masonry Ring (staggered running bond)
  const masonryGroup = markNamedPart(makeGroup('stone_masonry_ring'));
  animGroup.add(masonryGroup);

  const blocksPerCourse = 12;
  const rBlockMid = (L.rWallOut + L.rWallIn) * 0.5;
  const blockArcW = (2 * Math.PI * rBlockMid) / blocksPerCourse * 0.93;
  const blockGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(blockArcW, L.courseH * 0.93, L.wallThick * 0.96, 0.016, 1, smoothVal, 0.97)
  );

  for (let c = 0; c < L.stoneCourses; c++) {
    const yC = L.padH + (c + 0.5) * L.courseH;
    const angOffset = (c % 2) * (Math.PI / blocksPerCourse);
    for (let i = 0; i < blocksPerCourse; i++) {
      const a = (i / blocksPerCourse) * Math.PI * 2 + angOffset;
      const rJit = rBlockMid + (rand() - 0.5) * 0.008;
      const matB = (i + c) % 3 === 0 ? matStoneAlt : matStoneMain;
      const blk = makeMesh(`stone_block_c${c + 1}_${i + 1}`, blockGeo, matB);
      blk.position.set(Math.sin(a) * rJit, yC + (rand() - 0.5) * 0.004, Math.cos(a) * rJit);
      blk.rotation.set((rand() - 0.5) * 0.038, a, (rand() - 0.5) * 0.038);
      masonryGroup.add(blk);
    }
  }
  blockGeo.dispose();

  // 4. Stepped Overhanging Flagstone Coping Cap Ring
  const copingGroup = markNamedPart(makeGroup('stone_coping_ring'));
  animGroup.add(copingGroup);

  const capCount = 12;
  const rCapMid = (L.rCapOut + L.rCapIn) * 0.5;
  const capW = (2 * Math.PI * rCapMid) / capCount * 0.95;
  const capD = L.rCapOut - L.rCapIn;
  const capGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(capW, L.copingH, capD, 0.015, 2, 2.35, 0.96)
  );
  let frontCapMesh = null;
  for (let i = 0; i < capCount; i++) {
    const a = (i / capCount) * Math.PI * 2;
    const cap = makeMesh(`coping_slab_${i + 1}`, capGeo, i % 4 === 0 ? matStoneMain : matCoping);
    cap.position.set(Math.sin(a) * rCapMid, L.wallTopY + L.copingH * 0.5, Math.cos(a) * rCapMid);
    cap.rotation.set((rand() - 0.5) * 0.018, a, (rand() - 0.5) * 0.018);
    if (i === 0) {
      cap.rotation.set(0, 0, 0);
      frontCapMesh = cap;
    }
    copingGroup.add(cap);
  }
  capGeo.dispose();

  // Front & Rear Forged-Iron Draft Intake Vents (4-view detail)
  const ventGeo = makeRecessedPanel(0.15, 0.095, 0.044, 0.018, 0.022, 0.006, { face: '+z' });
  const ventBarGeo = new THREE.BoxGeometry(0.010, 0.064, 0.012);
  const rivetGeo = new THREE.SphereGeometry(0.0075, 8, 6);
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const ventGroup = makeGroup(`draft_vent_${tag}`);
    ventGroup.position.set(0, L.padH + L.courseH * 0.62, sz * (L.rWallOut + 0.008));
    if (sz < 0) ventGroup.rotation.y = Math.PI;
    animGroup.add(ventGroup);

    const frame = makeMesh(`draft_vent_frame_${tag}`, ventGeo, matIron);
    ventGroup.add(frame);
    for (const bx of [-0.036, -0.012, 0.012, 0.036]) {
      const bar = makeMesh(`draft_vent_bar_${tag}_${Math.round((bx + 0.1) * 100)}`, ventBarGeo, matIron);
      bar.position.set(bx, 0, 0.006);
      ventGroup.add(bar);
    }
    for (const rx of [-0.062, 0.062]) {
      for (const ry of [-0.034, 0.034]) {
        const rv = makeMesh(`draft_vent_rivet_${tag}_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(rx, ry, 0.022);
        ventGroup.add(rv);
      }
    }
  }
  ventGeo.dispose();
  ventBarGeo.dispose();

  // Front Brass Hearth Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.048, 0.016, 0.005, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('hearth_brass_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.wallTopY + L.copingH * 0.5, L.rCapOut + 0.005);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_firepit_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2A12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFE3A3';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH · 1928', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('hearth_plaque_decal', plaqueMesh, matPlaqueDecal, [0.136, 0.036], {
    face: '+z',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  // 5. Interior Ash Bed, Glowing Ember Coals & Crossed Firewood Logs
  const ashY = bowlBotY + 0.058;
  const ashGeo = makeSmoothBlob(L.rBowlIn * 0.78, {
    wSeg: 14, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('firepit_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, ashY, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * L.S, 0)));
  const emberGroup = markNamedPart(makeGroup('glowing_ember_cluster'));
  animGroup.add(emberGroup);
  const coalCount = 11;
  for (let i = 0; i < coalCount; i++) {
    const ringFrac = i < 4 ? 0.22 : 0.52;
    const a = (i / (i < 4 ? 4 : 7)) * Math.PI * 2 + (i >= 4 ? 0.45 : 0.1);
    const rC = L.rBowlIn * ringFrac * (0.85 + rand() * 0.25);
    const coal = makeMesh(`ember_coal_${i + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.cos(a) * rC, ashY + 0.032 + (i < 4 ? 0.018 : 0.002), Math.sin(a) * rC);
    coal.rotation.set(rand() * 2.4, rand() * 2.4, rand() * 2.4);
    coal.scale.set(0.8 + rand() * 0.5, 0.55 + rand() * 0.35, 0.8 + rand() * 0.45);
    emberGroup.add(coal);
  }
  coalGeo.dispose();

  // Sculpted split campfire logs resting securely below the closed grate
  const logLen = L.rBowlIn * 1.28;
  const logHalf = logLen * 0.5;
  const logGeo = makeLatheProfile([
    [0, -logHalf],
    [L.rLog * 0.86, -logHalf],
    [L.rLog, -logHalf + 0.018],
    [L.rLog * 0.94, 0],
    [L.rLog * 0.98, logHalf - 0.018],
    [L.rLog * 0.84, logHalf],
    [0, logHalf]
  ], 10);
  const logEndGeo = new THREE.CylinderGeometry(L.rLog * 0.74, L.rLog * 0.74, 0.006, 10);
  const logBaseY = ashY + 0.068;
  const logSpecs = [
    { pos: [-0.04, logBaseY, 0.03], rot: [Math.PI * 0.46, 0.35, Math.PI * 0.44] },
    { pos: [0.05, logBaseY + 0.012, -0.02], rot: [Math.PI * 0.44, -0.85, Math.PI * 0.48] },
    { pos: [0.0, logBaseY + 0.034, 0.01], rot: [Math.PI * 0.42, 1.42, Math.PI * 0.45] },
    { pos: [-0.02, logBaseY + 0.048, -0.04], rot: [Math.PI * 0.40, -2.15, Math.PI * 0.43] }
  ];
  for (let i = 0; i < logSpecs.length; i++) {
    const sp = logSpecs[i];
    const lg = makeGroup(`campfire_log_${i + 1}`);
    lg.position.set(sp.pos[0] * L.S, sp.pos[1], sp.pos[2] * L.S);
    lg.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
    animGroup.add(lg);
    lg.add(makeMesh(`campfire_log_bark_${i + 1}`, logGeo, matBark));
    for (const sEnd of [-1, 1]) {
      const cap = makeMesh(`campfire_log_end_${i + 1}_${sEnd > 0 ? 'a' : 'b'}`, logEndGeo, matWoodCut);
      cap.position.set(0, sEnd * (logHalf + 0.001), 0);
      lg.add(cap);
    }
  }
  logGeo.dispose();
  logEndGeo.dispose();

  // 6. Rear Hinge Bracket + Zeroed Hinged Iron Cooking Grate (lid_pivot -> lid_open_offset)
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.032, 0.088, 0.007, 1, 2.8));
  const hingeBracket = markNamedPart(makeMesh('grate_hinge_bracket', hingeBracketGeo, matIron));
  hingeBracket.position.set(0, L.copingTopY + 0.008, L.hingeZ - 0.018);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.145, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeKnuckle = makeMesh('grate_hinge_knuckle', knuckleGeo, matBrass);
  hingeKnuckle.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingeKnuckle);
  knuckleGeo.dispose();

  for (const sx of [-0.056, 0.056]) {
    const rv = makeMesh(`hinge_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx, L.copingTopY + 0.025, L.hingeZ - 0.034);
    animGroup.add(rv);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const grateCenterZ = -L.hingeZ;
  const grateRingGeo = new THREE.TorusGeometry(L.rGrate, 0.013, 8, 28);
  grateRingGeo.rotateX(Math.PI * 0.5);
  const grateRing = markNamedPart(makeMesh('cooking_grate_ring', grateRingGeo, matIron));
  grateRing.position.set(0, 0, grateCenterZ);
  lidOffset.add(grateRing);
  grateRingGeo.dispose();

  // Rear hinge straps bridging knuckle -> grate ring (embedded >= 0.015 m)
  for (const sx of [-0.044, 0.044]) {
    makeStrutBetween(`grate_hinge_strap_${sx > 0 ? 'l' : 'r'}`, [sx, 0, 0], [sx, 0, grateCenterZ - L.rGrate + 0.02], 0.011, matIron, {
      embed: 0.016, radialSeg: 8, parent: lidOffset
    });
  }

  // Parallel iron grill bars + vertically offset cross-braces (zero Z-fighting)
  const barCount = 7;
  const barStep = (L.rGrate * 1.66) / (barCount - 1);
  for (let i = 0; i < barCount; i++) {
    const bx = -L.rGrate * 0.83 + i * barStep;
    const chordHalf = Math.sqrt(Math.max(0.01, L.rGrate * L.rGrate - bx * bx));
    const barGeo = new THREE.CylinderGeometry(0.0068, 0.0068, chordHalf * 2.0, 8);
    barGeo.rotateX(Math.PI * 0.5);
    const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(bx, 0, grateCenterZ);
    lidOffset.add(bar);
    barGeo.dispose();
  }
  for (const [ci, czFrac] of [[1, -0.38], [2, 0.38]]) {
    const czLocal = L.rGrate * czFrac;
    const crossHalf = Math.sqrt(Math.max(0.01, L.rGrate * L.rGrate - czLocal * czLocal));
    const crossGeo = new THREE.CylinderGeometry(0.0062, 0.0062, crossHalf * 2.0, 8);
    crossGeo.rotateZ(Math.PI * 0.5);
    const crossBar = makeMesh(`grate_cross_${ci}`, crossGeo, matIron);
    crossBar.position.set(0, -0.012, grateCenterZ + czLocal);
    lidOffset.add(crossBar);
    crossGeo.dispose();
  }

  // Front Cool-Touch Wooden Lift Handle + Brass Ferrules (Focal Affordance)
  const handleZ = grateCenterZ + L.rGrate + 0.068;
  for (const sx of [-0.062, 0.062]) {
    makeStrutBetween(`grate_handle_tang_${sx > 0 ? 'l' : 'r'}`,
      [sx, 0, grateCenterZ + L.rGrate - 0.006],
      [sx, 0.018, handleZ],
      0.0085, matIron, { embed: 0.014, radialSeg: 8, parent: lidOffset }
    );
  }
  const gripGeo = makeLatheProfile([
    [0, -0.068],
    [0.015, -0.068],
    [0.019, -0.046],
    [0.021, 0],
    [0.019, 0.046],
    [0.015, 0.068],
    [0, 0.068]
  ], 12);
  gripGeo.rotateZ(Math.PI * 0.5);
  const handleGrip = markNamedPart(makeMesh('grate_lift_handle', gripGeo, matBark));
  handleGrip.position.set(0, 0.018, handleZ);
  lidOffset.add(handleGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.014, 10);
  ferruleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-0.062, 0.062]) {
    const fer = makeMesh(`grate_handle_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    fer.position.set(sx, 0.018, handleZ);
    lidOffset.add(fer);
  }
  ferruleGeo.dispose();

  // 7. Optional Side Firewood Rack + Pyramid-Stacked Logs + Rear-Left Fire Poker Stand (Hero Asymmetry)
  let rackGroup = null;
  if (L.hasFirewoodStack) {
    rackGroup = markNamedPart(makeGroup('side_firewood_rack'));
    rackGroup.position.set(L.rackCenterX, 0, L.rackCenterZ);
    animGroup.add(rackGroup);

    // Forged-iron U-cradle frames seated flat at y = 0
    const halfRW = L.rackW * 0.5;
    const halfRD = L.rackD * 0.5;
    for (const sz of [-halfRD + 0.025, halfRD - 0.025]) {
      const uPts = [
        [-halfRW, L.rackH, sz],
        [-halfRW, 0.045, sz],
        [-halfRW + 0.035, 0.018, sz],
        [halfRW - 0.035, 0.018, sz],
        [halfRW, 0.045, sz],
        [halfRW, L.rackH, sz]
      ];
      const uGeo = makeTaperedTube(uPts, 0.013, 18, 8, { capEnds: true });
      rackGroup.add(makeMesh(`rack_frame_${sz > 0 ? 'f' : 'b'}`, uGeo, matIron));
      uGeo.dispose();
    }
    for (const sx of [-halfRW + 0.035, halfRW - 0.035]) {
      makeStrutBetween(`rack_rail_${sx > 0 ? 'l' : 'r'}`, [sx, 0.022, -halfRD + 0.025], [sx, 0.022, halfRD - 0.025], 0.011, matIron, {
        embed: 0.014, radialSeg: 8, parent: rackGroup
      });
    }

    // Analytically stacked 3-2-1 firewood log pyramid (zero overlap)
    const rStackLog = 0.041;
    const stackLen = L.rackD + 0.06;
    const stackHalf = stackLen * 0.5;
    const sLogGeo = makeLatheProfile([
      [0, -stackHalf],
      [rStackLog * 0.88, -stackHalf],
      [rStackLog, -stackHalf + 0.016],
      [rStackLog * 0.96, 0],
      [rStackLog, stackHalf - 0.016],
      [rStackLog * 0.88, stackHalf],
      [0, stackHalf]
    ], 10);
    sLogGeo.rotateX(Math.PI * 0.5);
    const sEndGeo = new THREE.CylinderGeometry(rStackLog * 0.76, rStackLog * 0.76, 0.005, 10);
    sEndGeo.rotateX(Math.PI * 0.5);

    const yRow1 = 0.033 + rStackLog;
    const yRow2 = yRow1 + rStackLog * Math.sqrt(3);
    const yRow3 = yRow1 + 2 * rStackLog * Math.sqrt(3);
    const pitchX = rStackLog * 2.08;
    const pyramidCoords = [
      [-pitchX, yRow1], [0, yRow1], [pitchX, yRow1],
      [-pitchX * 0.5, yRow2], [pitchX * 0.5, yRow2],
      [0, yRow3]
    ];
    for (let i = 0; i < pyramidCoords.length; i++) {
      const [lx, ly] = pyramidCoords[i];
      const lg = makeGroup(`stacked_log_${i + 1}`);
      lg.position.set(lx, ly, (rand() - 0.5) * 0.016);
      lg.rotation.z = (rand() - 0.5) * 0.35;
      rackGroup.add(lg);
      lg.add(makeMesh(`stacked_log_bark_${i + 1}`, sLogGeo, matBark));
      for (const sEnd of [-1, 1]) {
        const ec = makeMesh(`stacked_log_end_${i + 1}_${sEnd > 0 ? 'f' : 'b'}`, sEndGeo, matWoodCut);
        ec.position.set(0, 0, sEnd * (stackHalf + 0.001));
        lg.add(ec);
      }
    }
    sLogGeo.dispose();
    sEndGeo.dispose();

    // Rear-Left Forged-Iron Fire Poker Stand (balances silhouette in back_34 view)
    const pokerStandX = L.rCapOut + 0.11;
    const pokerStandZ = -(L.rCapOut * 0.58);
    const standBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.072, 0], [0.066, 0.022], [0.028, 0.044], [0.024, 0.072], [0, 0.072]
    ], 12));
    const standBase = markNamedPart(makeMesh('fire_poker_stand', standBaseGeo, matIron));
    standBase.position.set(pokerStandX, L.padH - 0.006, pokerStandZ);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const pokerShaft = makeStrutBetween('fire_poker_shaft',
      [pokerStandX, L.padH + 0.04, pokerStandZ],
      [pokerStandX + 0.02, L.padH + 0.62, pokerStandZ - 0.02],
      0.0085, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
    void pokerShaft;
    const pokerHookGeo = makeTaperedTube([
      [pokerStandX + 0.02, L.padH + 0.56, pokerStandZ - 0.02],
      [pokerStandX + 0.055, L.padH + 0.54, pokerStandZ - 0.01],
      [pokerStandX + 0.072, L.padH + 0.50, pokerStandZ + 0.01]
    ], [0.008, 0.007, 0.004], 10, 6, { capEnds: true });
    animGroup.add(makeMesh('fire_poker_hook', pokerHookGeo, matIron));
    pokerHookGeo.dispose();

    const pokerHandleGeo = makeLatheProfile([
      [0, 0], [0.014, 0], [0.018, 0.045], [0.016, 0.11], [0.011, 0.125], [0, 0.125]
    ], 10);
    const pokerHandle = makeMesh('fire_poker_handle', pokerHandleGeo, matBark);
    pokerHandle.position.set(pokerStandX + 0.02, L.padH + 0.60, pokerStandZ - 0.02);
    animGroup.add(pokerHandle);
    pokerHandleGeo.dispose();

    const pokerCollar = makeMesh('fire_poker_collar', new THREE.CylinderGeometry(0.015, 0.015, 0.014, 10), matBrass);
    pokerCollar.position.set(pokerStandX + 0.02, L.padH + 0.605, pokerStandZ - 0.02);
    animGroup.add(pokerCollar);
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, ashY + 0.14, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, 0.014, grateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rCapOut * 0.72, L.padH + 0.016, L.rCapOut * 0.78], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([padMesh, masonryGroup, copingGroup, bowlMesh], {
    name: 'col_firepit_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_firewood_rack',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  void frontCapMesh;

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