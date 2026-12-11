// Asset: timber_garden_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m timber garden gate with hinged arched picket leaf, optional vine arbor trellis, and warm cottage lantern.

export const meta = {
  id: 'timber_garden_gate',
  name: 'Timber Garden Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'garden_boundary', 'customizable_colorway'],
  sceneTags: ['garden', 'timber', 'gate', 'fence', 'modular', 'boundary', 'cottage', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence mating seam at x = -1.0m',
    snap_right: 'Right 2.0m modular fence mating seam at x = +1.0m',
    wall_mount: 'Front face of right gate post for garden plaques, mailboxes, or small lamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'weathered_oak', 'cottage_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    picketCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 2
    },
    hasArborTrellis: {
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
      label: 'Cedar Arbor Gate',
      values: { colorway: 'warm_cedar', accentColor: '', gateHeight: 1.35, picketCount: 7, hasArborTrellis: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Oak Picket Gate',
      values: { colorway: 'weathered_oak', accentColor: '', gateHeight: 1.10, picketCount: 5, hasArborTrellis: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Garden Arbor',
      values: { colorway: 'warm_cedar', accentColor: '', gateHeight: 1.65, picketCount: 9, hasArborTrellis: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Sage Arbor',
      values: { colorway: 'cottage_sage', accentColor: '#FF9E2C', gateHeight: 1.40, picketCount: 7, hasArborTrellis: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Sage Cottage Gate',
      values: { colorway: 'cottage_sage', accentColor: '#3FB950', gateHeight: 1.50, picketCount: 9, hasArborTrellis: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'timber_picket_fence_2m',
    'stone_garden_wall_2m',
    'wooden_garden_bench',
    'cottage_post_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'weathered_oak', 'cottage_sage'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.10, 1.65, 1.35);
  const rawPickets = clampInt(options.picketCount, 5, 9, 7);
  const picketCount = rawPickets % 2 === 0 ? Math.min(9, rawPickets + 1) : rawPickets;
  const hasArborTrellis = options.hasArborTrellis !== undefined ? Boolean(options.hasArborTrellis) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketCount, hasArborTrellis, openAmount, nightMode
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
    warm_cedar:    { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', foliage: '#4F9A44', blossom: '#FF8A80', flame: '#FF9E2C' },
    weathered_oak: { wood: '#87725B', woodDark: '#5A4A3A', stone: '#737A84', iron: '#343A42', brass: '#C79B4E', foliage: '#3B8C5A', blossom: '#FFF6E5', flame: '#FF9E2C' },
    cottage_sage:  { wood: '#6F8F78', woodDark: '#4D6655', stone: '#8B8F94', iron: '#323842', brass: '#D9AE5B', foliage: '#56A846', blossom: '#F4A6B8', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const totalW = 2.0;
  const gateClearHalfW = 0.56;
  const gateClearW = gateClearHalfW * 2;
  const postW = 0.16;
  const postD = 0.16;
  const postX = gateClearHalfW + postW * 0.5;
  const wingOuterX = 1.0;
  const wingInnerX = gateClearHalfW + postW;
  const wingLen = wingOuterX - wingInnerX;
  const curbH = 0.12;
  const curbD = 0.18;
  const threshH = 0.045;
  const postH = hasArborTrellis ? gateHeight + 0.88 : gateHeight + 0.16;
  const arborY = gateHeight + 0.84;
  const maxH = hasArborTrellis ? arborY + 0.36 : postH + 0.14;
  const leafBotY = threshH + 0.045;
  const leafW = gateClearW - 0.04;
  const leafH = gateHeight - leafBotY;
  const railD = 0.044;

  const L = strictLayout({
    totalW, gateClearHalfW, gateClearW, postW, postD, postX,
    wingOuterX, wingInnerX, wingLen, curbH, curbD, threshH,
    postH, arborY, maxH, leafBotY, leafW, leafH, railD,
    picketCount, hasArborTrellis: hasArborTrellis ? 1 : 0
  });

  const matWood = makeMat('mat_gate_timber', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    aoYRange: [0, L.maxH], weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_gate_timber_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03,
    aoYRange: [0, L.maxH], weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    aoYRange: [0, L.maxH], weathering: 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoliage = makeMat('mat_gate_foliage', 'cloth_accent', {
    color: pal.foliage, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBlossom = makeMat('mat_gate_blossom', 'secondary_trim', {
    color: pal.blossom, roughness: 0.54, metalness: 0.02
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.wood);
    if (matByName.mat_gate_timber_dark) matByName.mat_gate_timber_dark.color.set(p.woodDark);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_foliage) matByName.mat_gate_foliage.color.set(p.foliage);
    if (matByName.mat_gate_blossom) matByName.mat_gate_blossom.color.set(p.blossom);
    if (matByName.mat_gate_flame) {
      matByName.mat_gate_flame.color.set(fHex);
      setDayEmissive(matByName.mat_gate_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_gate_flame, fHex, 1.55);
    }
  });

  const leftWingGroup = [];
  const rightWingGroup = [];

  // 1. Seamless 2.000m Stone Curbs, Post Footings, Gate Posts & Flanking Fence Wings
  const wingCurbW = L.wingOuterX - L.gateClearHalfW;
  const wingCurbGeo = makeRoundedBox(wingCurbW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06, L.curbH + 0.06, L.postD + 0.06, 0.014, 1, smooth));
  const postGeo = makeRoundedBox(L.postW, L.postH - L.curbH * 0.5, L.postD, 0.014, 2, smooth);
  const wingRailGeo = makeRoundedBox(L.wingLen, 0.075, L.railD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const wingPicketH = Math.max(0.78, gateHeight - 0.18);
  const wingPicketGeo = makeBeveledExtrude(
    [[-0.048, 0], [0.048, 0], [0.048, wingPicketH - 0.07], [0, wingPicketH], [-0.048, wingPicketH - 0.07]],
    0.024, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  );

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const bucket = sgn < 0 ? leftWingGroup : rightWingGroup;

    const curb = markNamedPart(makeMesh(`garden_curb_${tag}`, wingCurbGeo, matStone));
    curb.position.set(sgn * (L.gateClearHalfW + wingCurbW * 0.5), L.curbH * 0.5, 0);
    animGroup.add(curb);
    bucket.push(curb);

    const footing = makeMesh(`post_footing_${tag}`, footingGeo, matStone);
    footing.position.set(sgn * L.postX, (L.curbH + 0.06) * 0.5, 0);
    animGroup.add(footing);
    bucket.push(footing);

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matWoodDark));
    post.position.set(sgn * L.postX, L.curbH * 0.5 + (L.postH - L.curbH * 0.5) * 0.5, 0);
    animGroup.add(post);
    bucket.push(post);

    const wingCenterX = sgn * (L.wingInnerX + L.wingLen * 0.5);
    const lowRailY = L.curbH + 0.22;
    const highRailY = Math.min(wingPicketH - 0.14, gateHeight - 0.34);
    for (const [ri, ry] of [[1, lowRailY], [2, highRailY]]) {
      const wRail = makeMesh(`wing_rail_${tag}_${ri}`, wingRailGeo, matWoodDark);
      wRail.position.set(wingCenterX, ry, -0.012);
      animGroup.add(wRail);
      bucket.push(wRail);
    }

    const wPicket = makeMesh(`wing_picket_${tag}`, wingPicketGeo, matWood);
    wPicket.position.set(wingCenterX, L.curbH - 0.01, 0.016);
    wPicket.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(wPicket);
    bucket.push(wPicket);

    if (!hasArborTrellis) {
      const capBase = makeMesh(`post_cap_base_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048, 0.042, L.postD + 0.048, 0.008, 1, smooth)), matWood);
      capBase.position.set(sgn * L.postX, L.postH + 0.016, 0);
      animGroup.add(capBase);

      const capFinialGeo = makeLatheProfile([
        [0, 0], [0.064, 0], [0.064, 0.022], [0.042, 0.056], [0.026, 0.072], [0.034, 0.092], [0.018, 0.112], [0, 0.118]
      ], 10);
      const capFinial = makeMesh(`post_finial_${tag}`, capFinialGeo, matWoodDark);
      capFinial.position.set(sgn * L.postX, L.postH + 0.032, 0);
      animGroup.add(capFinial);
      capFinialGeo.dispose();
    }
  }
  wingCurbGeo.dispose();
  footingGeo.dispose();
  postGeo.dispose();
  wingRailGeo.dispose();
  wingPicketGeo.dispose();

  // Threshold stepping stone slab (inset 0.01m from flanking curbs for zero Z-fighting)
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateClearW - 0.02, L.threshH, 0.34, 0.012, 1, smooth));
  const threshMesh = markNamedPart(makeMesh('gate_threshold_stone', threshGeo, matStone));
  threshMesh.position.set(0, L.threshH * 0.5, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  // Right-post striker catch bracket
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.095, 0.052, 0.006, 1, 2.8));
  const strikeCatch = makeMesh('gate_strike_catch', catchGeo, matIron);
  strikeCatch.position.set(L.gateClearHalfW - 0.008, L.leafBotY + L.leafH * 0.52, 0.048);
  animGroup.add(strikeCatch);
  catchGeo.dispose();

  // 2. Articulated Hinged Gate Leaf (Zeroed Rest Pose on door_l_pivot)
  const hingePivotX = -L.gateClearHalfW + 0.02;
  const hingePivotZ = 0.032;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingePivotX, 0, hingePivotZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.52, 0] });

  const stileW = 0.072;
  const stileD = 0.052;
  const stileH = L.leafH - 0.08;
  const stileGeo = makeRoundedBox(stileW, stileH, stileD, 0.008, 1, smooth);
  const leftStile = markNamedPart(makeMesh('gate_stile_l', stileGeo, matWoodDark));
  leftStile.position.set(stileW * 0.5, L.leafBotY + stileH * 0.5, -0.014);
  doorOff.add(leftStile);

  const rightStile = markNamedPart(makeMesh('gate_stile_r', stileGeo, matWoodDark));
  rightStile.position.set(L.leafW - stileW * 0.5, L.leafBotY + stileH * 0.5, -0.014);
  doorOff.add(rightStile);
  stileGeo.dispose();

  const innerRailW = L.leafW - stileW * 2 + 0.016;
  const gateRailGeo = makeRoundedBox(innerRailW, 0.076, 0.040, 0.007, 1, smooth);
  const botRailY = L.leafBotY + 0.16;
  const topRailY = L.leafBotY + stileH - 0.14;
  const botRail = markNamedPart(makeMesh('gate_rail_bot', gateRailGeo, matWoodDark));
  botRail.position.set(L.leafW * 0.5, botRailY, -0.014);
  doorOff.add(botRail);

  const topRail = markNamedPart(makeMesh('gate_rail_top', gateRailGeo, matWoodDark));
  topRail.position.set(L.leafW * 0.5, topRailY, -0.014);
  doorOff.add(topRail);
  gateRailGeo.dispose();

  // Rear diagonal Z-brace for authentic back-3/4 joinery
  makeStrutBetween(
    'gate_diag_brace',
    [stileW * 0.85, botRailY + 0.02, -0.032],
    [L.leafW - stileW * 0.85, topRailY - 0.02, -0.032],
    0.022,
    matWoodDark,
    { embed: 0.018, radialSeg: 6, parent: doorOff }
  );

  // Arched vertical timber pickets on front face of rails
  const picketSpan = L.leafW - 0.10;
  const picketStep = picketSpan / Math.max(1, L.picketCount - 1);
  const picketW = Math.min(0.092, picketStep * 0.66);
  const picketArchBoost = 0.11;
  for (let i = 0; i < L.picketCount; i++) {
    const u = L.picketCount > 1 ? (i / (L.picketCount - 1)) * 2 - 1 : 0;
    const archFactor = Math.cos(u * Math.PI * 0.5);
    const pH = stileH + 0.04 + archFactor * picketArchBoost;
    const hw = picketW * 0.5;
    const pGeo = makeBeveledExtrude(
      [[-hw, 0], [hw, 0], [hw, pH - 0.062], [0, pH], [-hw, pH - 0.062]],
      0.024, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
    );
    const picket = makeMesh(`gate_picket_${i + 1}`, pGeo, matWood);
    picket.position.set(0.05 + i * picketStep, L.leafBotY + 0.012, 0.014);
    picket.rotation.z = (rand() - 0.5) * 0.026;
    doorOff.add(picket);
    pGeo.dispose();
  }

  // Wrought-iron strap hinges, knuckles & domed brass rivets
  const strapLen = L.leafW * 0.42;
  const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.026], [strapLen - 0.05, -0.020], [strapLen, 0], [strapLen - 0.05, 0.020], [0, 0.026]],
    0.014, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const knuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.074, 8);
  const rRivet = 0.009;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [hi, hy] of [[1, botRailY], [2, topRailY]]) {
    const strap = makeMesh(`gate_hinge_strap_${hi}`, strapGeo, matIron);
    strap.position.set(0.005, hy, 0.032);
    doorOff.add(strap);

    const knuckle = makeMesh(`gate_hinge_knuckle_${hi}`, knuckleGeo, matIron);
    knuckle.position.set(0, hy, 0);
    doorOff.add(knuckle);

    const postPlate = makeMesh(`post_hinge_plate_${hi}`, makeRoundedBox(0.042, 0.088, 0.052, 0.006, 1, 2.8), matIron);
    postPlate.position.set(-L.gateClearHalfW - 0.014, hy, hingePivotZ - 0.006);
    animGroup.add(postPlate);

    for (const [ri, rx] of [[1, 0.08], [2, strapLen * 0.62]]) {
      const riv = makeMesh(`gate_rivet_${hi}_${ri}`, rivetGeo, matBrass);
      riv.position.set(rx, hy, 0.042);
      doorOff.add(riv);
    }
  }
  strapGeo.dispose();
  knuckleGeo.dispose();
  rivetGeo.dispose();

  // Iron latch backplate, brass thumb-latch & twisted ring pull
  const latchY = L.leafBotY + L.leafH * 0.52;
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034, 0.075], [0.034, 0.075], [0.026, -0.075], [-0.026, -0.075]],
    0.014, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('gate_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(L.leafW - 0.075, latchY, 0.032);
  doorOff.add(latchPlate);
  latchPlateGeo.dispose();

  const rRing = 0.044;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.009, 8, 14);
  const latchRing = markNamedPart(makeMesh('gate_latch_ring', ringGeo, matBrass));
  latchRing.position.set(L.leafW - 0.075, latchY - 0.022, 0.052);
  doorOff.add(latchRing);
  ringGeo.dispose();

  // Painted garden nameplate mounted on front of top rail
  const matPlaqueDecal = makeCanvasDecal('mat_gate_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GARDEN', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });
  const plaqueBoard = makeMesh('gate_nameplate_board', makeRoundedBox(0.32, 0.11, 0.016, 0.004, 1, 2.5), matWoodDark);
  plaqueBoard.position.set(L.leafW * 0.5, topRailY, 0.034);
  doorOff.add(plaqueBoard);
  mountSurfaceDecal('gate_nameplate_decal', plaqueBoard, matPlaqueDecal, [0.29, 0.092], {
    face: '+z', surfaceOffset: 0.0045, parent: doorOff
  });

  // 3. Optional Timber Arbor Trellis + Asymmetric Climbing Ivy + Garden Lantern
  let lanternAnchor = [L.postX - 0.02, L.postH - 0.18, L.postD * 0.5 + 0.16];
  if (hasArborTrellis) {
    // Curved arch header spanning between posts (strictly inside |x| <= 0.86)
    const archPts = [];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
      const t = i / archSegs;
      const x = -0.82 + t * 1.64;
      const y = L.arborY + Math.sin(t * Math.PI) * 0.22;
      archPts.push([x, y, 0]);
    }
    const archBeamGeo = makeTaperedTube(archPts, 0.056, 16, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0] });
    const archBeamF = markNamedPart(makeMesh('arbor_arch_front', archBeamGeo, matWoodDark));
    archBeamF.position.z = 0.095;
    animGroup.add(archBeamF);

    const archBeamB = markNamedPart(makeMesh('arbor_arch_back', archBeamGeo, matWoodDark));
    archBeamB.position.z = -0.095;
    animGroup.add(archBeamB);
    archBeamGeo.dispose();

    // 5 transverse pergola rafters resting cleanly above the arch beams
    const rafterGeo = makeRoundedBox(0.052, 0.048, 0.44, 0.008, 1, smooth);
    for (let i = 0; i < 5; i++) {
      const t = 0.12 + (i / 4) * 0.76;
      const rx = -0.82 + t * 1.64;
      const ry = L.arborY + Math.sin(t * Math.PI) * 0.22 + 0.088;
      const rafter = makeMesh(`arbor_rafter_${i + 1}`, rafterGeo, matWood);
      rafter.position.set(rx, ry, 0);
      animGroup.add(rafter);
    }
    rafterGeo.dispose();

    // Twin diagonal timber knee braces into posts
    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      makeStrutBetween(
        `arbor_knee_brace_${tag}`,
        [sgn * (L.postX - 0.04), L.arborY - 0.34, 0],
        [sgn * (L.postX - 0.34), L.arborY + 0.04, 0],
        0.028,
        matWood,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
    }

    // Asymmetric climbing ivy vine & garden blossoms draping left post & top-left arch
    const vinePts = [
      [-L.postX - 0.05, L.curbH + 0.04, 0.085],
      [-L.postX - 0.08, L.curbH + 0.52, 0.04],
      [-L.postX + 0.04, L.curbH + 1.05, 0.092],
      [-L.postX - 0.04, L.arborY - 0.18, 0.088],
      [-0.42, L.arborY + 0.16, 0.125],
      [-0.08, L.arborY + 0.26, 0.115]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.024, 0.020, 0.018, 0.016, 0.014, 0.010], 18, 6);
    const vineMesh = markNamedPart(makeMesh('arbor_ivy_vine', vineGeo, matWoodDark));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const clusterSpots = [
      [-L.postX - 0.06, L.curbH + 0.65, 0.09, 0.11],
      [-L.postX + 0.02, L.curbH + 1.24, 0.10, 0.12],
      [-L.postX - 0.02, L.arborY - 0.08, 0.11, 0.14],
      [-0.46, L.arborY + 0.18, 0.13, 0.15],
      [-0.22, L.arborY + 0.25, 0.12, 0.13],
      [-0.64, L.arborY + 0.06, -0.10, 0.12]
    ];
    const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));
    for (let i = 0; i < clusterSpots.length; i++) {
      const [cx, cy, cz, rC] = clusterSpots[i];
      const fGeo = makeSmoothBlob(rC, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 11 + i * 7 });
      const clump = makeMesh(`arbor_foliage_${i + 1}`, fGeo, matFoliage);
      clump.position.set(cx, cy, cz);
      animGroup.add(clump);
      fGeo.dispose();

      if (i % 2 === 0) {
        const bud = makeMesh(`arbor_blossom_${i + 1}`, blossomGeo, matBlossom, false);
        bud.position.set(cx + 0.04, cy + 0.03, cz + (cz > 0 ? 0.07 : -0.07));
        animGroup.add(bud);
      }
    }
    blossomGeo.dispose();

    // Hanging chain anchor on right side of arbor arch
    lanternAnchor = [0.42, L.arborY + 0.14, 0.0];
    makeStrutBetween('lantern_hang_rod', [0.42, L.arborY + 0.18, 0.0], [0.42, L.arborY - 0.06, 0.0], 0.008, matIron, {
      embed: 0.015, radialSeg: 6, parent: animGroup
    });
    lanternAnchor = [0.42, L.arborY - 0.06, 0.0];
  } else {
    // Wall-mounted iron crook bracket on right post when arbor is off
    const bx = L.postX;
    const by = L.postH - 0.16;
    const bz = L.postD * 0.5;
    const wallPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.056, 0.14, 0.022, 0.006, 1, 2.8), matIron);
    wallPlate.position.set(bx, by, bz + 0.006);
    animGroup.add(wallPlate);
    makeStrutBetween('lantern_wall_arm', [bx, by + 0.03, bz], [bx, by + 0.03, bz + 0.18], 0.011, matIron, {
      embed: 0.015, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween('lantern_wall_brace', [bx, by - 0.045, bz], [bx, by + 0.03, bz + 0.12], 0.009, matIron, {
      embed: 0.015, radialSeg: 6, parent: animGroup
    });
    lanternAnchor = [bx, by + 0.02, bz + 0.17];
  }

  // Warm Cottage Garden Lantern (Day/Night decoupled emissive core)
  const [lx, ly, lz] = lanternAnchor;
  const rLantern = 0.078;
  const roofGeo = makeLatheProfile([
    [0, 0], [rLantern + 0.022, 0], [rLantern + 0.018, 0.014], [rLantern * 0.52, 0.058], [0.018, 0.076], [0.022, 0.092], [0, 0.098]
  ], 8);
  const lanternRoof = markNamedPart(makeMesh('garden_lantern_roof', roofGeo, matIron));
  lanternRoof.position.set(lx, ly - 0.092, lz);
  animGroup.add(lanternRoof);
  roofGeo.dispose();

  const lanternGlass = makeMesh('garden_lantern_glass', new THREE.CylinderGeometry(rLantern * 0.78, rLantern * 0.64, 0.145, 6), matGlass, false);
  lanternGlass.position.set(lx, ly - 0.164, lz);
  animGroup.add(lanternGlass);

  const lanternBase = makeMesh('garden_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(rLantern * 1.55, 0.028, rLantern * 1.55, 0.006, 1, 2.8)), matBrass);
  lanternBase.position.set(lx, ly - 0.244, lz);
  animGroup.add(lanternBase);

  const lanternFlame = markNamedPart(makeMesh('garden_lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.032, 0)), matFlame, false));
  lanternFlame.position.set(lx, ly - 0.168, lz);
  animGroup.add(lanternFlame);

  // 4. Standard Modular Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [L.postX, L.leafBotY + L.leafH * 0.62, L.postD * 0.5 + 0.006], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(leftWingGroup, { name: 'col_gate_wing_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(rightWingGroup, { name: 'col_gate_wing_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOff, { name: 'col_gate_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}