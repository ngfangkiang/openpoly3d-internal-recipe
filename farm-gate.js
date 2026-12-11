// Asset: farm_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2m double-leaf timber farm gate with stone plinths, forged iron strap hinges, latch, and optional post lantern + farm sign.

export const meta = {
  id: 'farm_gate',
  name: 'Stylized Farm Gate',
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
  sceneTags: ['farm', 'gate', 'fence', 'modular', 'rural', 'wood', 'ranch'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m grid mating face (-X) for seamless adjacent fence segments',
    snap_right: 'Right 2.0m grid mating face (+X) for seamless adjacent fence segments',
    top_stack: 'Flat top of right timber gate post for perched props or rural signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'whitewash_ranch', 'weathered_barn']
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
    railCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLanternAndSign: {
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
      label: 'Warm Cedar Farm Gate',
      values: { colorway: 'warm_cedar', accentColor: '', gateHeight: 1.35, railCount: 4, hasLanternAndSign: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Paddock Gate',
      values: { colorway: 'weathered_barn', accentColor: '', gateHeight: 1.10, railCount: 3, hasLanternAndSign: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Whitewash Ranch Gate',
      values: { colorway: 'whitewash_ranch', accentColor: '', gateHeight: 1.65, railCount: 5, hasLanternAndSign: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Gate',
      values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', gateHeight: 1.40, railCount: 4, hasLanternAndSign: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Meadow Ranch Gate',
      values: { colorway: 'whitewash_ranch', accentColor: '#3FB950', gateHeight: 1.50, railCount: 5, hasLanternAndSign: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_farm_fence',
    'farm_fence_corner_post',
    'rustic_hay_wagon',
    'country_mailbox_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'whitewash_ranch', 'weathered_barn'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.10, 1.65, 1.35);
  const railCount = clampInt(options.railCount, 3, 5, 4);
  const hasLanternAndSign = options.hasLanternAndSign !== undefined ? Boolean(options.hasLanternAndSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, railCount, hasLanternAndSign, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_cedar:      { wood: '#9C6B3F', trim: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', signBg: '#5A3A22', signInk: '#FFF6E5' },
    whitewash_ranch: { wood: '#EAE3D5', trim: '#B8AD9B', stone: '#868D96', iron: '#363C45', brass: '#D8A94E', glow: '#FFAE42', signBg: '#3B6E4C', signInk: '#FFF6E5' },
    weathered_barn:  { wood: '#7D4E3B', trim: '#543528', stone: '#6D727A', iron: '#2F343C', brass: '#C49244', glow: '#FF8C24', signBg: '#463024', signInk: '#E8D5B7' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const postX = 0.84;
  const postW = 0.16;
  const postD = 0.16;
  const plinthH = 0.17;
  const postH = gateHeight + 0.24;
  const capH = 0.045;
  const gateBotY = 0.11;
  const gateTopY = gateHeight;
  const leafH = gateTopY - gateBotY;
  const hingeX = postX - postW * 0.5 - 0.014;
  const leafW = hingeX - 0.020;
  const stileW = 0.074;
  const stileD = 0.062;
  const railH = 0.086;
  const railD = 0.042;
  const braceD = 0.052;

  const L = strictLayout({
    wallW: 2.0,
    postX, postW, postD, plinthH, postH, capH,
    gateBotY, gateTopY, leafH, hingeX, leafW,
    stileW, stileD, railH, railD, braceD,
    railCount, hasLanternAndSign
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, aoYRange: [0, L.postH + L.capH]
  });
  const matWoodTrim = makeMat('mat_gate_wood_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoYRange: [0, L.postH + L.capH]
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.plinthH + 0.08]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_wood_trim) matByName.mat_gate_wood_trim.color.set(p.trim);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const postColGroups = {};
  const postGeo = makeRoundedBox(L.postW, L.postH - L.plinthH * 0.65, L.postD, 0.016, 2, smooth);
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.068, L.plinthH, L.postD + 0.068, 0.016, 2, 2.5, 0.90));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.036, L.postD + 0.028, 0.008, 1, 2.6));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044, L.capH, L.postD + 0.044, 0.012, 2, 2.4, 0.86));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.056, 0.012], [0.032, 0.024], [0.046, 0.054], [0.026, 0.082], [0, 0.094]
  ], 10);
  const stubW = 1.0 - (L.postX + L.postW * 0.5) + 0.015;
  const stubGeo = makeRoundedBox(stubW, 0.082, 0.044, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pg = makeGroup(`post_assembly_${tag}`);
    animGroup.add(pg);
    postColGroups[tag] = pg;

    const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(sgn * L.postX, L.plinthH * 0.5, 0);
    pg.add(plinth);

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matWood));
    post.position.set(sgn * L.postX, L.plinthH * 0.65 + (L.postH - L.plinthH * 0.65) * 0.5, 0);
    pg.add(post);

    const collar = makeMesh(`post_iron_collar_${tag}`, collarGeo, matIron);
    collar.position.set(sgn * L.postX, L.plinthH + 0.018, 0);
    pg.add(collar);

    const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWoodTrim));
    cap.position.set(sgn * L.postX, L.postH + L.capH * 0.5, 0);
    pg.add(cap);

    const finial = makeMesh(`post_finial_${tag}`, finialGeo, matWoodTrim);
    finial.position.set(sgn * L.postX, L.postH + L.capH - 0.004, 0);
    pg.add(finial);

    const stubCenterX = sgn * (1.0 - stubW * 0.5);
    for (const [si, sy] of [[1, L.gateBotY + 0.22], [2, L.gateTopY - 0.24]]) {
      const stub = makeMesh(`fence_stub_${tag}_${si}`, stubGeo, matWood);
      stub.position.set(stubCenterX, sy, 0);
      pg.add(stub);
    }
  }
  postGeo.dispose(); plinthGeo.dispose(); collarGeo.dispose(); capGeo.dispose(); finialGeo.dispose(); stubGeo.dispose();

  const cobbleData = [
    [-0.48, 0.26, 0.22, 0.028, 0.03],
    [-0.16, 0.30, 0.25, 0.030, -0.04],
    [0.18, 0.28, 0.24, 0.028, 0.05],
    [0.50, 0.25, 0.21, 0.026, -0.02]
  ];
  for (let i = 0; i < cobbleData.length; i++) {
    const [cx, cw, cd, ch, rz] = cobbleData[i];
    const cGeo = makeRoundedBox(cw, ch, cd, 0.010, 2, 2.2, 0.92);
    const cobble = makeMesh(`threshold_cobble_${i + 1}`, cGeo, matStone);
    cobble.position.set(cx, ch * 0.5, (rand() - 0.5) * 0.04);
    cobble.rotation.y = rz * 2.2;
    animGroup.add(cobble);
    cGeo.dispose();
  }

  const stileGeo = makeRoundedBox(L.stileW, L.leafH, L.stileD, 0.010, 2, smooth);
  const centerStileGeo = makeRoundedBox(L.stileW * 0.92, L.leafH - 0.04, L.stileD, 0.010, 2, smooth);
  const railSpanW = L.leafW - L.stileW * 1.45;
  const railGeo = makeRoundedBox(railSpanW, L.railH, L.railD, 0.008, 2, smooth);
  const strapLen = L.leafW * 0.44;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.056, L.stileD + 0.016, 0.006, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.084, 8);
  const boltGeo = new THREE.SphereGeometry(0.010, 8, 6);

  const doorOffsets = {};
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dirIn = -sgn;
    const limitsY = sgn > 0 ? [0, 105] : [-105, 0];
    const openRad = sgn > 0 ? openAmount * 1.45 : -openAmount * 1.45;

    const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.hingeX, 0, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const offset = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });
    doorOffsets[tag] = offset;

    const outerStile = markNamedPart(makeMesh(`gate_stile_outer_${tag}`, stileGeo, matWoodTrim));
    outerStile.position.set(dirIn * (L.stileW * 0.5 + 0.006), L.gateBotY + L.leafH * 0.5, 0);
    offset.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_stile_inner_${tag}`, centerStileGeo, matWoodTrim));
    innerStile.position.set(dirIn * (L.leafW - L.stileW * 0.46), L.gateBotY + (L.leafH - 0.04) * 0.5, 0);
    offset.add(innerStile);

    const railBotY = L.gateBotY + 0.11;
    const railTopY = L.gateTopY - 0.13;
    for (let r = 0; r < L.railCount; r++) {
      const frac = L.railCount === 1 ? 0.5 : r / (L.railCount - 1);
      const ry = railBotY + frac * (railTopY - railBotY);
      const rail = makeMesh(`gate_rail_${tag}_${r + 1}`, railGeo, matWood);
      rail.position.set(dirIn * (L.leafW * 0.5), ry, 0);
      rail.rotation.z = (rand() - 0.5) * 0.012;
      offset.add(rail);
    }

    const braceStartX = dirIn * (L.stileW * 0.85);
    const braceEndX = dirIn * (L.leafW - L.stileW * 0.82);
    const braceStartY = railBotY + 0.02;
    const braceEndY = railTopY - 0.02;
    const dxB = braceEndX - braceStartX;
    const dyB = braceEndY - braceStartY;
    const braceLen = Math.hypot(dxB, dyB);
    const braceGeo = makeRoundedBox(braceLen, 0.068, L.braceD, 0.008, 2, smooth);
    const brace = markNamedPart(makeMesh(`gate_brace_${tag}`, braceGeo, matWoodTrim));
    brace.position.set((braceStartX + braceEndX) * 0.5, (braceStartY + braceEndY) * 0.5, 0);
    brace.rotation.z = Math.atan2(dyB, dxB);
    offset.add(brace);
    braceGeo.dispose();

    const hingeYs = [L.gateBotY + 0.22, L.gateTopY - 0.24];
    for (let hi = 0; hi < hingeYs.length; hi++) {
      const hy = hingeYs[hi];
      const strap = makeMesh(`gate_hinge_strap_${tag}_${hi + 1}`, strapGeo, matIron);
      strap.position.set(dirIn * (strapLen * 0.5 + 0.004), hy, 0);
      offset.add(strap);

      const knuckle = makeMesh(`gate_hinge_knuckle_${tag}_${hi + 1}`, knuckleGeo, matIron);
      knuckle.position.set(0, hy, 0);
      offset.add(knuckle);

      const pintle = makeStrutBetween(
        `gate_hinge_pintle_${tag}_${hi + 1}`,
        [sgn * L.postX, hy, 0],
        [sgn * L.hingeX, hy, 0],
        0.013, matIron, { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
      pintle.castShadow = true;

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`gate_strap_bolt_${tag}_${hi + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(dirIn * (strapLen * 0.78), hy, sz * (L.stileD * 0.5 + 0.010));
        offset.add(bolt);
      }
    }
  }
  stileGeo.dispose(); centerStileGeo.dispose(); railGeo.dispose(); strapGeo.dispose(); knuckleGeo.dispose(); boltGeo.dispose();

  const latchY = L.gateBotY + L.leafH * 0.56;
  const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, 0.022, 0.005, 1, 2.8));
  const latchBar = markNamedPart(makeMesh('gate_latch_bar', latchBarGeo, matIron));
  latchBar.position.set(L.leafW - 0.012, latchY, L.stileD * 0.5 + 0.014);
  doorOffsets.r.add(latchBar);
  latchBarGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.088, 0.030, 0.006, 1, 2.8));
  const catchPlate = makeMesh('gate_latch_catch', catchGeo, matIron);
  catchPlate.position.set(-(L.leafW - 0.034), latchY, L.stileD * 0.5 + 0.014);
  doorOffsets.l.add(catchPlate);
  catchGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.042, 0.009, 8, 14);
  for (const sz of [-1, 1]) {
    const ring = makeMesh(`gate_handle_ring_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
    ring.position.set(L.leafW - 0.068, latchY - 0.068, sz * (L.stileD * 0.5 + 0.016));
    doorOffsets.r.add(ring);
  }
  ringGeo.dispose();

  if (L.hasLanternAndSign) {
    const lx = L.postX;
    const ly = L.postH - 0.06;
    const lz = L.postD * 0.5;

    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.16, 0.024, 0.006, 1, 2.6));
    const backplate = makeMesh('lantern_bracket_plate', backplateGeo, matIron);
    backplate.position.set(lx, ly, lz + 0.006);
    animGroup.add(backplate);
    backplateGeo.dispose();

    const armGeo = makeTaperedTube([
      [lx, ly + 0.04, lz],
      [lx, ly + 0.10, lz + 0.09],
      [lx, ly + 0.11, lz + 0.19],
      [lx, ly + 0.06, lz + 0.22]
    ], [0.011, 0.010, 0.009, 0.008], 12, 8);
    const arm = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    animGroup.add(arm);
    armGeo.dispose();

    const lCenterZ = lz + 0.22;
    const lTopY = ly + 0.05;
    const lRoofGeo = makeLatheProfile([
      [0, 0.10], [0.014, 0.095], [0.024, 0.072], [0.088, 0.012], [0.092, 0], [0, 0]
    ], 10);
    const lRoof = markNamedPart(makeMesh('lantern_roof', lRoofGeo, matBrass));
    lRoof.position.set(lx, lTopY - 0.095, lCenterZ);
    animGroup.add(lRoof);
    lRoofGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, 0], [0.056, 0], [0.074, 0.026], [0.068, 0.036], [0, 0.036]
    ], 10);
    const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
    lBase.position.set(lx, lTopY - 0.255, lCenterZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = new THREE.CylinderGeometry(0.062, 0.050, 0.128, 8);
    const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lx, lTopY - 0.158, lCenterZ);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.030, 0));
    const lCore = markNamedPart(makeMesh('lantern_glow_core', lCoreGeo, matLanternCore, false));
    lCore.position.set(lx, lTopY - 0.162, lCenterZ);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    const rCage = 0.068;
    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) / 2 + Math.PI / 4;
      const sx = lx + Math.cos(ang) * rCage;
      const sz = lCenterZ + Math.sin(ang) * rCage;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [sx, lTopY - 0.094, sz],
        [lx + Math.cos(ang) * 0.058, lTopY - 0.222, lCenterZ + Math.sin(ang) * 0.058],
        0.0055, matIron, { embed: 0.006, radialSeg: 6, parent: animGroup }
      );
    }

    const signW = 0.34;
    const signH = 0.16;
    const signBoardGeo = makeRoundedBox(signW, signH, 0.024, 0.008, 2, 2.4);
    const signBoard = markNamedPart(makeMesh('gate_farm_sign', signBoardGeo, matWoodTrim));
    signBoard.position.set(L.leafW * 0.48, L.gateTopY - 0.24, L.railD * 0.5 + 0.014);
    doorOffsets.r.add(signBoard);
    signBoardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_farm_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.signInk;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MEADOW FARM', w * 0.5, h * 0.54, w - 44);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.08 });
    mountSurfaceDecal('gate_farm_sign_decal', signBoard, matSignDecal, [signW * 0.88, signH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: doorOffsets.r
    });
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [-L.postX, L.postH + L.capH + 0.090, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(postColGroups.l, { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(postColGroups.r, { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOffsets.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorOffsets.l, layer: 'mechanism' });
  addAutoCollider(doorOffsets.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorOffsets.r, layer: 'mechanism' });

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