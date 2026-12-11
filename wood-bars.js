// Asset: wood_bars | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular stylized timber bar barrier with hinged wood-bar gate, forged iron collars, and optional lantern & spikes.
export const meta = {
  id: 'wood_bars',
  name: 'Wood Bars',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'customizable_colorway'],
  sceneTags: ['wood', 'bars', 'fence', 'gate', 'barrier', 'modular', 'medieval', 'prison', 'timber'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular mating face at x = -1.0m',
    snap_right: 'Right 2m modular mating face at x = +1.0m',
    wall_mount: 'Front header beam mount point for shields, torches, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_pine', 'charred_fortress']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.8,
      max: 2.8,
      step: 0.2
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 2
    },
    hasLanternAndSpikes: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Timber Bars',
      values: { colorway: 'warm_oak', accentColor: '', barHeight: 2.2, barCount: 7, hasLanternAndSpikes: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Pine Corral',
      values: { colorway: 'weathered_pine', accentColor: '', barHeight: 1.8, barCount: 5, hasLanternAndSpikes: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Fortress Stockade Gate',
      values: { colorway: 'charred_fortress', accentColor: '', barHeight: 2.8, barCount: 9, hasLanternAndSpikes: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Bars',
      values: { colorway: 'warm_oak', accentColor: '#FF9E2C', barHeight: 2.4, barCount: 7, hasLanternAndSpikes: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Open Pine Bars',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', barHeight: 2.6, barCount: 9, hasLanternAndSpikes: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_palisade_wall',
    'iron_bound_stockade_post',
    'hanging_guard_lantern',
    'timber_barricade_corner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'charred_fortress'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barHeight = clamp(options.barHeight, 1.8, 2.8, 2.2);
  const rawBarCount = clampInt(options.barCount, 5, 9, 7);
  const barCount = rawBarCount % 2 === 0 ? rawBarCount + 1 : rawBarCount;
  const hasLanternAndSpikes = options.hasLanternAndSpikes !== undefined ? Boolean(options.hasLanternAndSpikes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barHeight, barCount, hasLanternAndSpikes, openAmount, nightMode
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
    warm_oak:         { wood: '#9C6B3F', darkWood: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C' },
    weathered_pine:   { wood: '#B69168', darkWood: '#7F6346', stone: '#8B9096', iron: '#4B525C', brass: '#C9A45A', flame: '#FF9E2C' },
    charred_fortress: { wood: '#574233', darkWood: '#3A2B22', stone: '#565D68', iron: '#2B3038', brass: '#B88942', flame: '#FF5E3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const flameHex = resolveHex(accentColor, pal.flame);
  const sm = roleProfile.smoothness || 2.4;

  const wallW = 2.0;
  const postW = 0.20;
  const postD = 0.22;
  const plinthH = 0.26;
  const capH = 0.095;
  const topRailH = 0.15;
  const topRailD = 0.14;
  const topRailY = barHeight - capH - topRailH * 0.5 - 0.06;
  const botRailH = 0.14;
  const botRailD = 0.14;
  const botRailY = 0.16;
  const gateW = 0.86;
  const jambW = 0.11;
  const jambD = 0.17;
  const jambX = gateW * 0.5 + jambW * 0.5;
  const bayInnerMinX = jambX + jambW * 0.5;
  const bayInnerMaxX = wallW * 0.5 - postW;
  const sideBayW = bayInnerMaxX - bayInnerMinX;
  const gateTopY = topRailY - topRailH * 0.5 - 0.03;
  const gateBotY = 0.06;
  const gateH = gateTopY - gateBotY;
  const rBar = 0.032;
  const sideBarCount = barCount >= 7 ? 2 : 1;
  const gateBarCount = barCount - sideBarCount * 2;

  const L = strictLayout({
    wallW,
    barHeight,
    postW,
    postD,
    plinthH,
    capH,
    topRailH,
    topRailD,
    topRailY,
    botRailH,
    botRailD,
    botRailY,
    gateW,
    jambW,
    jambD,
    jambX,
    bayInnerMinX,
    bayInnerMaxX,
    sideBayW,
    gateTopY,
    gateBotY,
    gateH,
    rBar,
    sideBarCount,
    gateBarCount
  });

  const matWood = makeMat('mat_bars_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.barHeight]
  });
  const matDarkWood = makeMat('mat_bars_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.barHeight]
  });
  const matStone = makeMat('mat_bars_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.barHeight]
  });
  const matIron = makeMat('mat_bars_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_bars_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_bars_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_bars_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_bars_wood) matByName.mat_bars_wood.color.set(p.wood);
    if (matByName.mat_bars_dark_wood) matByName.mat_bars_dark_wood.color.set(p.darkWood);
    if (matByName.mat_bars_stone) matByName.mat_bars_stone.color.set(p.stone);
    if (matByName.mat_bars_iron) matByName.mat_bars_iron.color.set(p.iron);
    if (matByName.mat_bars_brass) matByName.mat_bars_brass.color.set(p.brass);
    if (matByName.mat_bars_flame) {
      matByName.mat_bars_flame.color.set(fHex);
      setDayEmissive(matByName.mat_bars_flame, fHex, 0.25);
      setNightEmissive(matByName.mat_bars_flame, fHex, 1.55);
    }
  });

  const makeWoodBarGeo = (len, radius) => makeLatheProfile([
    [0, 0],
    [radius * 0.86, 0],
    [radius, 0.025],
    [radius * 0.96, len * 0.25],
    [radius * 1.02, len * 0.50],
    [radius * 0.96, len * 0.75],
    [radius, len - 0.025],
    [radius * 0.86, len],
    [0, len]
  ], 10, null, 38);

  const postBodyH = L.barHeight - L.capH;
  const endPostGeo = makeRoundedBox(L.postW, postBodyH, L.postD, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] });
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.012, L.plinthH, L.postD + 0.056, 0.014, 1, 2.6, 0.94));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.012, L.capH, L.postD + 0.044, 0.014, 1, 2.5, 0.78));
  const postBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.010, 0.056, L.postD + 0.024, 0.008, 1, 2.8));
  const jambGeo = makeRoundedBox(L.jambW, L.topRailY + L.topRailH * 0.35, L.jambD, 0.012, 1, sm);
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const postX = sgn * (L.wallW * 0.5 - L.postW * 0.5);

    const post = markNamedPart(makeMesh(`end_post_${tag}`, endPostGeo, matDarkWood));
    post.position.set(postX, postBodyH * 0.5, 0);
    animGroup.add(post);

    const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(postX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matIron));
    cap.position.set(postX, postBodyH + L.capH * 0.5 - 0.008, 0);
    animGroup.add(cap);

    for (const [bi, by] of [[1, L.plinthH + 0.14], [2, L.topRailY]]) {
      const band = makeMesh(`post_band_${tag}_${bi}`, postBandGeo, matIron);
      band.position.set(postX, by, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`post_rivet_${tag}_${bi}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(postX, by, sz * (L.postD * 0.5 + 0.014));
        animGroup.add(rivet);
      }
    }

    const jamb = markNamedPart(makeMesh(`gate_jamb_${tag}`, jambGeo, matDarkWood));
    jamb.position.set(sgn * L.jambX, (L.topRailY + L.topRailH * 0.35) * 0.5, 0);
    animGroup.add(jamb);
  }
  endPostGeo.dispose(); plinthGeo.dispose(); capGeo.dispose(); postBandGeo.dispose(); jambGeo.dispose();

  const headerSpan = L.wallW - L.postW * 2 + 0.04;
  const topRailGeo = makeRoundedBox(headerSpan, L.topRailH, L.topRailD, 0.014, 1, sm);
  const topRail = markNamedPart(makeMesh('top_header_rail', topRailGeo, matDarkWood));
  topRail.position.set(0, L.topRailY, 0);
  animGroup.add(topRail);
  topRailGeo.dispose();

  const headerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.topRailH + 0.022, L.topRailD + 0.024, 0.008, 1, 2.8));
  for (const [bi, bx] of [[1, -0.74], [2, -L.jambX], [3, L.jambX], [4, 0.74]]) {
    const br = makeMesh(`header_bracket_${bi}`, headerBracketGeo, matIron);
    br.position.set(bx, L.topRailY, 0);
    animGroup.add(br);
  }
  headerBracketGeo.dispose();

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.04, 0.048, L.jambD + 0.03, 0.010, 1, 2.6));
  const threshold = markNamedPart(makeMesh('gate_threshold', thresholdGeo, matStone));
  threshold.position.set(0, 0.024, 0);
  animGroup.add(threshold);
  thresholdGeo.dispose();

  const sideRailGeo = makeRoundedBox(L.sideBayW + 0.03, L.botRailH, L.botRailD, 0.012, 1, sm);
  const sideBarLen = L.topRailY - L.botRailY + 0.04;
  const sideBarGeo = makeWoodBarGeo(sideBarLen, L.rBar);
  const barCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022], [L.rBar + 0.010, -0.022], [L.rBar + 0.012, 0], [L.rBar + 0.010, 0.022], [0, 0.022]
  ], 10, null, 35));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bayCenterX = sgn * ((L.bayInnerMinX + L.bayInnerMaxX) * 0.5);

    const sideBot = makeMesh(`side_bot_rail_${tag}`, sideRailGeo, matDarkWood);
    sideBot.position.set(bayCenterX, L.botRailY, 0);
    animGroup.add(sideBot);

    const sideMid = makeMesh(`side_mid_rail_${tag}`, makeRoundedBox(L.sideBayW + 0.03, 0.095, L.botRailD - 0.024, 0.010, 1, sm), matDarkWood);
    sideMid.position.set(bayCenterX, L.botRailY + sideBarLen * 0.46, 0);
    animGroup.add(sideMid);

    for (let i = 0; i < L.sideBarCount; i++) {
      const frac = (i + 1) / (L.sideBarCount + 1);
      const bx = sgn * (L.bayInnerMinX + L.sideBayW * frac);
      const bar = makeMesh(`side_wood_bar_${tag}_${i + 1}`, sideBarGeo, matWood);
      bar.position.set(bx, L.botRailY - 0.01, 0);
      bar.rotation.y = (rand() - 0.5) * 0.5;
      bar.rotation.z = (rand() - 0.5) * 0.024;
      animGroup.add(bar);

      const collar = makeMesh(`side_bar_collar_${tag}_${i + 1}`, barCollarGeo, matIron);
      collar.position.set(bx, L.botRailY + sideBarLen * 0.46, 0);
      animGroup.add(collar);
    }
  }
  sideRailGeo.dispose(); sideBarGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bars_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D6A2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD GATE', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('header_ward_plaque', topRail, matPlaqueDecal, [0.46, 0.11], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.gateW * 0.5 + 0.022, 0, 0], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const leafW = L.gateW - 0.044;
  const stileW = 0.072;
  const gateRailD = 0.088;
  const gateStileGeo = makeRoundedBox(stileW, L.gateH, gateRailD, 0.010, 1, sm);
  const gateHoriGeo = makeRoundedBox(leafW - stileW * 1.4, 0.095, gateRailD - 0.012, 0.010, 1, sm);
  const gateBarLen = L.gateH - 0.11;
  const gateBarGeo = makeWoodBarGeo(gateBarLen, L.rBar * 0.94);

  const stileL = markNamedPart(makeMesh('gate_stile_l', gateStileGeo, matDarkWood));
  stileL.position.set(stileW * 0.5, L.gateBotY + L.gateH * 0.5, 0);
  const stileR = markNamedPart(makeMesh('gate_stile_r', gateStileGeo, matDarkWood));
  stileR.position.set(leafW - stileW * 0.5, L.gateBotY + L.gateH * 0.5, 0);
  doorOff.add(stileL, stileR);

  const railBotY = L.gateBotY + 0.065;
  const railMidY = L.gateBotY + L.gateH * 0.48;
  const railTopY = L.gateTopY - 0.065;
  for (const [ri, ry] of [[1, railBotY], [2, railMidY], [3, railTopY]]) {
    const gr = makeMesh(`gate_rail_${ri}`, gateHoriGeo, matDarkWood);
    gr.position.set(leafW * 0.5, ry, 0);
    doorOff.add(gr);
  }

  const innerGateSpan = leafW - stileW * 2;
  for (let i = 0; i < L.gateBarCount; i++) {
    const frac = (i + 1) / (L.gateBarCount + 1);
    const gx = stileW + innerGateSpan * frac;
    const gBar = makeMesh(`gate_wood_bar_${i + 1}`, gateBarGeo, matWood);
    gBar.position.set(gx, L.gateBotY + 0.055, 0);
    gBar.rotation.y = (rand() - 0.5) * 0.45;
    doorOff.add(gBar);

    const gCollar = makeMesh(`gate_bar_collar_${i + 1}`, barCollarGeo, matIron);
    gCollar.position.set(gx, railMidY, 0);
    doorOff.add(gCollar);
  }
  gateStileGeo.dispose(); gateHoriGeo.dispose(); gateBarGeo.dispose(); barCollarGeo.dispose();

  const diagBrace = makeStrutBetween(
    'gate_diag_brace',
    [stileW * 0.8, railBotY + 0.03, -0.024],
    [leafW - stileW * 0.8, railMidY - 0.03, -0.024],
    0.022, matDarkWood, { embed: 0.02, radialSeg: 8, parent: doorOff }
  );
  markNamedPart(diagBrace);

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.056, gateRailD + 0.020, 0.006, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.09, 8);
  for (const [hi, hy] of [[1, L.gateBotY + 0.24], [2, L.gateTopY - 0.24]]) {
    const strap = makeMesh(`gate_hinge_strap_${hi}`, strapGeo, matIron);
    strap.position.set(0.12, hy, 0);
    doorOff.add(strap);

    const knuckle = makeMesh(`gate_hinge_knuckle_${hi}`, knuckleGeo, matIron);
    knuckle.position.set(0, hy, 0);
    doorOff.add(knuckle);

    const hRivet = makeMesh(`gate_hinge_rivet_${hi}`, rivetGeo, matBrass);
    hRivet.position.set(0.20, hy, gateRailD * 0.5 + 0.012);
    doorOff.add(hRivet);
  }
  strapGeo.dispose(); knuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045, 0.075], [0.045, 0.075], [0.038, -0.065], [0, -0.090], [-0.038, -0.065]],
    0.018, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('gate_latch_plate', lockPlateGeo, matIron));
  lockPlate.position.set(leafW - stileW * 0.5, railMidY, gateRailD * 0.5 + 0.008);
  doorOff.add(lockPlate);
  lockPlateGeo.dispose();

  const handleRingGeo = new THREE.TorusGeometry(0.048, 0.010, 6, 12);
  const handleRing = markNamedPart(makeMesh('gate_handle_ring', handleRingGeo, matBrass));
  handleRing.position.set(leafW - stileW * 0.5, railMidY - 0.018, gateRailD * 0.5 + 0.028);
  doorOff.add(handleRing);
  handleRingGeo.dispose();

  if (hasLanternAndSpikes) {
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.026, 0], [0.022, 0.028], [0.012, 0.055], [0.026, 0.095], [0, 0.165]
    ], 8, null, 35));
    for (let s = 0; s < 7; s++) {
      const sx = -0.66 + (1.32 / 6) * s;
      const spike = makeMesh(`header_iron_spike_${s + 1}`, spikeGeo, matIron);
      spike.position.set(sx, L.topRailY + L.topRailH * 0.5 - 0.012, 0);
      animGroup.add(spike);
    }
    spikeGeo.dispose();

    const lanX = 0.84;
    const lanY = L.topRailY - 0.06;
    const lanZ = L.postD * 0.5 + 0.18;
    makeStrutBetween('lantern_arm_top', [0.88, lanY + 0.10, L.postD * 0.5 - 0.02], [lanX, lanY + 0.10, lanZ], 0.014, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
    makeStrutBetween('lantern_arm_brace', [0.88, lanY - 0.04, L.postD * 0.5 - 0.02], [lanX, lanY + 0.10, lanZ - 0.04], 0.012, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
    makeStrutBetween('lantern_chain', [lanX, lanY + 0.10, lanZ], [lanX, lanY + 0.01, lanZ], 0.008, matIron, { embed: 0.01, radialSeg: 6, parent: animGroup });

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.082, 0], [0.066, 0.036], [0.022, 0.062], [0, 0.072]
    ], 8, null, 35));
    const lanCap = markNamedPart(makeMesh('guard_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanY - 0.04, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.032, 0.115, 0.008, 1, 2.6));
    const lanBase = makeMesh('guard_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY - 0.18, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeRoundedBox(0.095, 0.135, 0.095, 0.010, 1, 2.4);
    const lanGlass = makeMesh('guard_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY - 0.105, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
    const lanFlame = markNamedPart(makeMesh('guard_lantern_flame', lanFlameGeo, matFlame, false));
    lanFlame.position.set(lanX, lanY - 0.105, lanZ);
    animGroup.add(lanFlame);
    lanFlameGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [0, L.topRailY, L.topRailD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, { name: 'col_wood_bars_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOff, { name: 'col_wood_bars_gate', type: 'box', parentNode: doorOff, layer: 'architecture' });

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