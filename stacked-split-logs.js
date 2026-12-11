// Asset: stacked_split_logs | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'stacked_split_logs',
  name: 'Stacked Split Logs',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_resource', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'firewood', 'logs', 'woodpile', 'outdoor', 'cabin', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the log pile for resting small camp gear, canvas bundles, or kindling',
    slot_1: 'Right upper log face for wedging a splitting hatchet or camp tool',
    slot_2: 'Left iron side hook for hanging a camp lantern or small kettle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_oak',
      options: ['seasoned_oak', 'birch_cabin', 'charred_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.80,
      max: 1.45,
      step: 0.05
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasAxeAndLantern: {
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
      label: 'Seasoned Oak Woodpile',
      values: { colorway: 'seasoned_oak', accentColor: '', stackWidth: 1.12, tierCount: 3, hasAxeAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Bundle',
      values: { colorway: 'birch_cabin', accentColor: '', stackWidth: 0.80, tierCount: 2, hasAxeAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cabin Woodpile',
      values: { colorway: 'seasoned_oak', accentColor: '', stackWidth: 1.45, tierCount: 4, hasAxeAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Dusk Woodpile',
      values: { colorway: 'charred_hearth', accentColor: '#FF9E2C', stackWidth: 1.15, tierCount: 3, hasAxeAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Birch Timber Stack',
      values: { colorway: 'birch_cabin', accentColor: '#3B8C5A', stackWidth: 1.35, tierCount: 2, hasAxeAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_splitting_stump',
    'stone_ring_campfire',
    'canvas_camp_tarp_shelter',
    'cast_iron_camp_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_oak', 'birch_cabin', 'charred_hearth'], 'seasoned_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackWidth = clamp(options.stackWidth, 0.80, 1.45, 1.12);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasAxeAndLantern = options.hasAxeAndLantern !== undefined ? Boolean(options.hasAxeAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackWidth, tierCount, hasAxeAndLantern, nightMode, scale: scaleVal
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
    seasoned_oak: {
      bark: '#5B3E28',
      heart: '#C99862',
      rack: '#7C5332',
      leather: '#6A4024',
      iron: '#3A414A',
      brass: '#D4A24C',
      flame: '#FF9E2C',
      tagBg: '#5C3B21',
      tagInk: '#F4DFC0',
      tagLabel: 'DRY OAK'
    },
    birch_cabin: {
      bark: '#DFD8CC',
      heart: '#E3C391',
      rack: '#8B623C',
      leather: '#5E3B22',
      iron: '#424A54',
      brass: '#CCA04A',
      flame: '#FFB347',
      tagBg: '#4E3926',
      tagInk: '#FFF6E5',
      tagLabel: 'BIRCH LOGS'
    },
    charred_hearth: {
      bark: '#3B322D',
      heart: '#A9764A',
      rack: '#543A28',
      leather: '#4E2F1E',
      iron: '#2E343C',
      brass: '#C8923E',
      flame: '#FF7A1F',
      tagBg: '#36261E',
      tagInk: '#FFD7A3',
      tagLabel: 'HEARTHWOOD'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalW = stackWidth * S;
  const logLen = 0.56 * S;
  const footH = 0.032 * S;
  const skidH = 0.068 * S;
  const skidW = 0.072 * S;
  const skidZ = logLen * 0.34;
  const skidTopY = footH + skidH;
  const postW = 0.068 * S;
  const postD = 0.068 * S;
  const rackHalfW = totalW * 0.5 - postW * 0.5;
  const innerHalfW = rackHalfW - postW * 0.5 - 0.018 * S;
  const rLog = 0.088 * S;
  const rowStepY = rLog * 1.46;
  const stackTopY = skidTopY + tierCount * rowStepY + rLog * 0.36;
  const postH = (stackTopY - skidTopY) + 0.14 * S;
  const postTopY = skidTopY + postH;

  const L = strictLayout({
    S, totalW, logLen, footH, skidH, skidW, skidZ, skidTopY,
    postW, postD, rackHalfW, innerHalfW, rLog, rowStepY, stackTopY, postH, postTopY,
    tierCount, hasAxeAndLantern: hasAxeAndLantern ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matBark = makeMat('mat_log_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matHeart = makeMat('mat_log_heartwood', 'wood_natural', {
    color: pal.heart, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRack = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.rack, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.15,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
    if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heart);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.rack);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.15);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.55);
    }
  });

  const skidGeo = makeRoundedBox(L.totalW + 0.04 * S, L.skidH, L.skidW, 0.012 * S, { segments: 2, smoothness: smooth, taper: 0.96 });
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.010 * S, L.skidW + 0.018 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const [szIdx, sz] of [[-1, -L.skidZ], [1, L.skidZ]]) {
    const skidTag = szIdx > 0 ? 'front' : 'back';
    const skid = markNamedPart(makeMesh(`rack_skid_${skidTag}`, skidGeo, matRack));
    skid.position.set(0, L.footH + L.skidH * 0.5, sz);
    animGroup.add(skid);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const shoe = makeMesh(`rack_foot_${sideTag}_${skidTag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.rackHalfW, L.footH * 0.5, sz);
      animGroup.add(shoe);

      const rivet = makeMesh(`rack_foot_rivet_${sideTag}_${skidTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * L.rackHalfW, L.footH + L.skidH * 0.52, sz + szIdx * (L.skidW * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }
  }
  skidGeo.dispose();
  footShoeGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.012 * S, { segments: 2, smoothness: smooth, taper: 0.95 });
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.028 * S, L.postD + 0.018 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const bracketVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.095 * S, L.postD + 0.016 * S, 0.007 * S, { segments: 1, smoothness: 2.6 }));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const szSign of [-1, 1]) {
      const fbTag = szSign > 0 ? 'f' : 'b';
      const pz = szSign * L.skidZ;
      const post = markNamedPart(makeMesh(`rack_post_${sideTag}_${fbTag}`, postGeo, matRack));
      post.position.set(sx * L.rackHalfW, L.skidTopY + L.postH * 0.5 - 0.010 * S, pz);
      animGroup.add(post);

      const cap = makeMesh(`rack_post_cap_${sideTag}_${fbTag}`, postCapGeo, matIron);
      cap.position.set(sx * L.rackHalfW, L.postTopY - 0.004 * S, pz);
      animGroup.add(cap);

      const collar = makeMesh(`rack_collar_${sideTag}_${fbTag}`, bracketVertGeo, matIron);
      collar.position.set(sx * L.rackHalfW, L.skidTopY + 0.036 * S, pz);
      animGroup.add(collar);
    }

    const railMidY = L.skidTopY + L.postH * 0.52;
    makeStrutBetween(
      `rack_side_rail_${sideTag}`,
      [sx * L.rackHalfW, railMidY, -L.skidZ],
      [sx * L.rackHalfW, railMidY, L.skidZ],
      0.019 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `rack_side_top_bar_${sideTag}`,
      [sx * L.rackHalfW, L.postTopY - 0.055 * S, -L.skidZ],
      [sx * L.rackHalfW, L.postTopY - 0.055 * S, L.skidZ],
      0.016 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  postCapGeo.dispose();
  bracketVertGeo.dispose();

  makeStrutBetween(
    'rack_rear_brace_a',
    [-L.rackHalfW, L.skidTopY + 0.06 * S, -L.skidZ - 0.018 * S],
    [L.rackHalfW, L.postTopY - 0.08 * S, -L.skidZ - 0.018 * S],
    0.015 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_brace_b',
    [L.rackHalfW, L.skidTopY + 0.06 * S, -L.skidZ - 0.018 * S],
    [-L.rackHalfW, L.postTopY - 0.08 * S, -L.skidZ - 0.018 * S],
    0.015 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const halfWedgePts = [];
  const halfBarkPts = [];
  const rCore = L.rLog * 0.96;
  const rBarkOuter = L.rLog * 1.045;
  const rBarkInner = L.rLog * 0.90;
  for (let i = 0; i <= 7; i++) {
    const a = (i / 7) * Math.PI;
    halfWedgePts.push([Math.cos(a) * rCore, Math.sin(a) * rCore - rCore * 0.36]);
    halfBarkPts.push([Math.cos(a) * rBarkOuter, Math.sin(a) * rBarkOuter - rCore * 0.36]);
  }
  for (let i = 7; i >= 0; i--) {
    const a = (i / 7) * Math.PI;
    halfBarkPts.push([Math.cos(a) * rBarkInner, Math.sin(a) * rBarkInner - rCore * 0.36]);
  }

  const quarterWedgePts = [[0, -rCore * 0.56]];
  const quarterBarkPts = [];
  const qSpan = Math.PI * 0.62;
  for (let i = 0; i <= 6; i++) {
    const a = (Math.PI - qSpan) * 0.5 + (i / 6) * qSpan;
    quarterWedgePts.push([Math.cos(a) * rCore * 1.12, Math.sin(a) * rCore * 1.12 - rCore * 0.56]);
    quarterBarkPts.push([Math.cos(a) * rBarkOuter * 1.12, Math.sin(a) * rBarkOuter * 1.12 - rCore * 0.56]);
  }
  for (let i = 6; i >= 0; i--) {
    const a = (Math.PI - qSpan) * 0.5 + (i / 6) * qSpan;
    quarterBarkPts.push([Math.cos(a) * rBarkInner * 1.12, Math.sin(a) * rBarkInner * 1.12 - rCore * 0.56]);
  }

  const halfCoreGeo = makeBeveledExtrude(halfWedgePts, L.logLen, 0.011 * S, {
    axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 1, bevelSegments: 1, smoothBevel: true, bevelHighlight: 0.10
  });
  const halfBarkGeo = makeBeveledExtrude(halfBarkPts, L.logLen - 0.016 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.005 * S, cornerSegments: 1, bevelSegments: 1, smoothBevel: true
  });
  const quarterCoreGeo = makeBeveledExtrude(quarterWedgePts, L.logLen * 0.98, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 1, bevelSegments: 1, smoothBevel: true, bevelHighlight: 0.12
  });
  const quarterBarkGeo = makeBeveledExtrude(quarterBarkPts, L.logLen * 0.98 - 0.016 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.005 * S, cornerSegments: 1, bevelSegments: 1, smoothBevel: true
  });

  const innerSpan = L.innerHalfW * 2;
  const maxColsBase = Math.max(3, Math.floor(innerSpan / (L.rLog * 1.98)));
  let topRightLogPos = [L.innerHalfW * 0.52, L.stackTopY - L.rLog * 0.25, 0];
  let logIndex = 0;

  for (let row = 0; row < L.tierCount; row++) {
    const isTop = row === L.tierCount - 1;
    const cols = Math.max(2, maxColsBase - (row === L.tierCount - 1 && L.tierCount >= 3 ? 1 : (row % 2)));
    const stepX = cols > 1 ? (innerSpan - L.rLog * 1.96) / (cols - 1) : 0;
    const rowY = L.skidTopY + L.rLog * 0.42 + row * L.rowStepY;

    for (let c = 0; c < cols; c++) {
      logIndex += 1;
      const baseX = cols > 1 ? -innerSpan * 0.5 + L.rLog * 0.98 + c * stepX : 0;
      const jitterX = (rand() - 0.5) * 0.010 * S;
      const jitterZ = (rand() - 0.5) * 0.042 * S;
      const yawJitter = (rand() - 0.5) * 0.055;
      const isQuarter = (row + c) % 2 === 1;
      const flipRoll = (row + c) % 3 === 0 ? Math.PI : 0;
      const rollJitter = flipRoll + (rand() - 0.5) * 0.18;
      const yAdj = flipRoll > 1.0 ? L.rLog * 0.20 : 0;

      const coreMesh = makeMesh(`split_log_core_${logIndex}`, isQuarter ? quarterCoreGeo : halfCoreGeo, matHeart);
      coreMesh.position.set(baseX + jitterX, rowY + yAdj, jitterZ);
      coreMesh.rotation.set(0, yawJitter, rollJitter);
      animGroup.add(coreMesh);

      const barkMesh = makeMesh(`split_log_bark_${logIndex}`, isQuarter ? quarterBarkGeo : halfBarkGeo, matBark);
      barkMesh.position.copy(coreMesh.position);
      barkMesh.rotation.copy(coreMesh.rotation);
      animGroup.add(barkMesh);

      if (isTop && c === cols - 1) {
        topRightLogPos = [coreMesh.position.x, rowY + L.rLog * 0.55, coreMesh.position.z];
      }
    }
  }
  halfCoreGeo.dispose();
  halfBarkGeo.dispose();
  quarterCoreGeo.dispose();
  quarterBarkGeo.dispose();

  const strapZ = L.skidZ * 0.62;
  const strapXSpan = L.innerHalfW + 0.018 * S;
  const strapBotY = L.skidTopY + 0.015 * S;
  const strapTopY = L.stackTopY + 0.022 * S;
  const strapLoopPts = [
    [-strapXSpan, strapBotY, 0],
    [strapXSpan, strapBotY, 0],
    [strapXSpan + 0.016 * S, (strapBotY + strapTopY) * 0.5, 0],
    [strapXSpan * 0.92, strapTopY, 0],
    [0, strapTopY + 0.026 * S, 0],
    [-strapXSpan * 0.92, strapTopY, 0],
    [-strapXSpan - 0.016 * S, (strapBotY + strapTopY) * 0.5, 0]
  ];
  const strapGeo = makeTaperedTube(strapLoopPts, 0.014 * S, 24, 6, {
    closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));

  for (const [stIdx, sz] of [[1, strapZ], [2, -strapZ]]) {
    const strap = markNamedPart(makeMesh(`log_cinch_strap_${stIdx}`, strapGeo, matLeather));
    strap.position.set(0, 0, sz);
    animGroup.add(strap);

    const buckle = makeMesh(`log_strap_buckle_${stIdx}`, buckleGeo, matBrass);
    buckle.position.set(0, strapTopY + 0.028 * S, sz);
    animGroup.add(buckle);
  }
  strapGeo.dispose();
  buckleGeo.dispose();

  const tagBoardGeo = makeRoundedBox(0.26 * S, 0.11 * S, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.4 });
  const tagBoard = markNamedPart(makeMesh('camp_wood_tag_board', tagBoardGeo, matRack));
  tagBoard.position.set(0, L.footH + L.skidH * 0.52, L.skidZ + L.skidW * 0.5 + 0.008 * S);
  animGroup.add(tagBoard);
  tagBoardGeo.dispose();

  for (const sx of [-1, 1]) {
    const tagRivet = makeMesh(`camp_tag_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    tagRivet.position.set(sx * 0.105 * S, L.footH + L.skidH * 0.52, L.skidZ + L.skidW * 0.5 + 0.022 * S);
    animGroup.add(tagRivet);
  }
  rivetGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_camp_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.tagInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.tagLabel, w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.04 });
  mountSurfaceDecal('camp_tag_label', tagBoard, matTagDecal, [0.22 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasAxeAndLantern) {
    const axeAnchorX = topRightLogPos[0] - 0.02 * S;
    const axeAnchorY = topRightLogPos[1] - 0.025 * S;
    const axeAnchorZ = topRightLogPos[2] + 0.06 * S;

    const axeHeadPts = [
      [-0.032 * S, 0.028 * S],
      [0.036 * S, 0.034 * S],
      [0.095 * S, 0.068 * S],
      [0.108 * S, 0.002 * S],
      [0.092 * S, -0.062 * S],
      [0.034 * S, -0.026 * S],
      [-0.032 * S, -0.026 * S]
    ];
    const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axeHeadPts, 0.034 * S, 0.007 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.18
    }));
    const axeHead = markNamedPart(makeMesh('hatchet_head', axeHeadGeo, matIron));
    axeHead.position.set(axeAnchorX, axeAnchorY + 0.055 * S, axeAnchorZ);
    axeHead.rotation.set(0.08, -0.22, -1.24);
    animGroup.add(axeHead);
    axeHeadGeo.dispose();

    const handlePts = [
      [0, -0.02 * S, 0],
      [0.010 * S, 0.14 * S, 0],
      [-0.008 * S, 0.28 * S, 0],
      [-0.024 * S, 0.40 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.017 * S, 0.015 * S, 0.017 * S, 0.021 * S], 14, 10, {
      profile: 'round', capEnds: true
    });
    const axeHandle = markNamedPart(makeMesh('hatchet_handle', handleGeo, matRack));
    axeHandle.position.set(axeAnchorX + 0.020 * S, axeAnchorY + 0.050 * S, axeAnchorZ);
    axeHandle.rotation.set(0.08, -0.22, -0.42);
    animGroup.add(axeHandle);
    handleGeo.dispose();

    const gripPts = [
      [-0.002 * S, 0.24 * S, 0],
      [-0.018 * S, 0.36 * S, 0]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.020 * S, 0.022 * S], 8, 10, { profile: 'round', capEnds: true });
    const axeGrip = makeMesh('hatchet_leather_grip', gripGeo, matLeather);
    axeGrip.position.copy(axeHandle.position);
    axeGrip.rotation.copy(axeHandle.rotation);
    animGroup.add(axeGrip);
    gripGeo.dispose();

    const hookBaseX = -L.rackHalfW - L.postW * 0.42;
    const hookY = L.postTopY - 0.065 * S;
    const hookPts = [
      [hookBaseX + 0.025 * S, hookY - 0.02 * S, 0],
      [hookBaseX - 0.065 * S, hookY + 0.025 * S, 0],
      [hookBaseX - 0.145 * S, hookY + 0.032 * S, 0],
      [hookBaseX - 0.155 * S, hookY - 0.008 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanX = hookBaseX - 0.150 * S;
    const lanTopY = hookY - 0.028 * S;
    const lanRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matBrass);
    lanRing.position.set(lanX, lanTopY + 0.014 * S, 0);
    animGroup.add(lanRing);

    const rLantern = 0.066 * S;
    const capProfile = [
      [0, 0.048 * S],
      [0.022 * S, 0.044 * S],
      [0.038 * S, 0.024 * S],
      [rLantern * 1.12, 0.004 * S],
      [rLantern * 1.08, -0.008 * S],
      [0, -0.008 * S]
    ];
    const lanCapGeo = makeLatheProfile(capProfile, 14);
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.048 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanGlassH = 0.115 * S;
    const lanGlassCenterY = lanTopY - 0.056 * S - lanGlassH * 0.5;
    const glassProfile = [
      [0, lanGlassH * 0.5],
      [rLantern * 0.80, lanGlassH * 0.5],
      [rLantern * 0.92, 0],
      [rLantern * 0.78, -lanGlassH * 0.5],
      [0, -lanGlassH * 0.5]
    ];
    const lanGlassGeo = makeLatheProfile(glassProfile, 14);
    const lanGlass = makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanGlassCenterY, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const baseProfile = [
      [0, 0.012 * S],
      [rLantern * 1.04, 0.012 * S],
      [rLantern * 1.10, -0.018 * S],
      [rLantern * 0.96, -0.042 * S],
      [0, -0.042 * S]
    ];
    const lanBaseGeo = makeLatheProfile(baseProfile, 14);
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanGlassCenterY - lanGlassH * 0.5 - 0.010 * S, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 1)));
    const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    lanFlame.scale.set(0.78, 1.38, 0.78);
    lanFlame.position.set(lanX, lanGlassCenterY - 0.008 * S, 0);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = lanX + Math.cos(ang) * rLantern * 0.96;
      const cz = Math.sin(ang) * rLantern * 0.96;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, lanGlassCenterY + lanGlassH * 0.52, cz],
        [cx, lanGlassCenterY - lanGlassH * 0.52, cz],
        0.005 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const rTwig = 0.017 * S;
  const twigSpecs = [
    { name: 'kindling_twig_front_l', p0: [-L.rackHalfW * 0.78, rTwig, L.skidZ + 0.11 * S], p1: [-L.rackHalfW * 0.34, rTwig, L.skidZ + 0.16 * S] },
    { name: 'kindling_twig_front_r', p0: [L.rackHalfW * 0.42, rTwig, L.skidZ + 0.13 * S], p1: [L.rackHalfW * 0.84, rTwig, L.skidZ + 0.09 * S] },
    { name: 'kindling_twig_back_r', p0: [L.rackHalfW * 0.28, rTwig, -L.skidZ - 0.12 * S], p1: [L.rackHalfW * 0.74, rTwig, -L.skidZ - 0.15 * S] }
  ];
  for (const tw of twigSpecs) {
    const mid = [
      (tw.p0[0] + tw.p1[0]) * 0.5,
      rTwig + 0.003 * S,
      (tw.p0[2] + tw.p1[2]) * 0.5 + 0.012 * S
    ];
    const twigGeo = makeTaperedTube([tw.p0, mid, tw.p1], [rTwig * 0.92, rTwig, rTwig * 0.78], 8, 7, { capEnds: true });
    const twigMesh = makeMesh(tw.name, twigGeo, matHeart);
    animGroup.add(twigMesh);
    twigGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [topRightLogPos[0], topRightLogPos[1], topRightLogPos[2]], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_2', animGroup, [-L.rackHalfW - 0.15 * S, L.postTopY - 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_log_stack',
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