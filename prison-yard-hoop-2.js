// Asset: prison_yard_hoop | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2.0m modular prison yard basketball court bay with gooseneck steel post, selectable fan/rect backboard, chain net & optional security floodlight.
// Zero-overhang x in [-1.0, +1.0] grid lock, shared vertical AO gradient, day/night emissive pairing & full 4-view mechanical detail.

export const meta = {
  id: 'prison_yard_hoop',
  name: 'Prison Yard Hoop',
  pack: 'prison_escape',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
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
  affordances: ['modular_2m_snap', 'sports_fixture', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['prison', 'yard', 'basketball', 'hoop', 'court', 'fence', 'modular', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular prison yard wall and curb mating anchor',
    snap_right: 'Right 2.0m modular prison yard wall and curb mating anchor',
    top_stack: 'Center of the basketball rim for ball pass-through or score VFX',
    wall_mount: 'Front footing deck anchor for yard balls, gym bags, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concrete_yard',
      options: ['concrete_yard', 'rusted_block', 'steel_penitentiary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.65,
      max: 3.45,
      step: 0.20
    },
    backboardStyle: {
      type: 'select',
      group: 'structure',
      default: 'fan_steel',
      options: ['fan_steel', 'rect_plate']
    },
    hasSecurityLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Yard Fan Hoop',
      values: {
        colorway: 'concrete_yard',
        accentColor: '',
        hoopHeight: 3.05,
        backboardStyle: 'fan_steel',
        hasSecurityLight: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Bare Yard Hoop',
      values: {
        colorway: 'rusted_block',
        accentColor: '',
        hoopHeight: 2.65,
        backboardStyle: 'fan_steel',
        hasSecurityLight: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Heavy Plate Hoop',
      values: {
        colorway: 'steel_penitentiary',
        accentColor: '',
        hoopHeight: 3.45,
        backboardStyle: 'rect_plate',
        hasSecurityLight: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Yard Floodlit',
      values: {
        colorway: 'concrete_yard',
        accentColor: '#FF9E2C',
        hoopHeight: 3.25,
        backboardStyle: 'fan_steel',
        hasSecurityLight: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Rusted Block Plate Hoop',
      values: {
        colorway: 'rusted_block',
        accentColor: '#E85D26',
        hoopHeight: 2.85,
        backboardStyle: 'rect_plate',
        hasSecurityLight: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'prison_yard_fence_wall',
    'prison_weight_bench',
    'prison_watchtower_light',
    'prison_concrete_bleacher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concrete_yard', 'rusted_block', 'steel_penitentiary'], 'concrete_yard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.65, 3.45, 3.05);
  const backboardStyle = pick(options.backboardStyle, ['fan_steel', 'rect_plate'], 'fan_steel');
  const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    hoopHeight,
    backboardStyle,
    hasSecurityLight,
    nightMode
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
    concrete_yard: {
      concrete: '#7C828B',
      curbTrim: '#5C626B',
      steel: '#94A0AD',
      iron: '#3B424C',
      board: '#D8DDE2',
      rim: '#E85D26',
      chain: '#BCC6D0',
      pad: '#3B4B5E',
      ball: '#C85A24',
      lamp: '#FF9E2C'
    },
    rusted_block: {
      concrete: '#7D766D',
      curbTrim: '#5C554D',
      steel: '#7B695B',
      iron: '#3D3530',
      board: '#CFC9BE',
      rim: '#D64928',
      chain: '#A89F94',
      pad: '#4A3C32',
      ball: '#B84E20',
      lamp: '#FF8C24'
    },
    steel_penitentiary: {
      concrete: '#69727D',
      curbTrim: '#474F59',
      steel: '#A8B6C4',
      iron: '#2E353E',
      board: '#E4EAF0',
      rim: '#F06529',
      chain: '#C8D3DE',
      pad: '#2F4663',
      ball: '#D4622A',
      lamp: '#FFE0A3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.concrete_yard;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const rimHex = resolveHex(accentColor, pal.rim);

  const wallW = 2.0;
  const curbH = 0.44;
  const curbD = 0.36;
  const curbZ = -0.56;
  const copingH = 0.075;
  const fenceTopY = 2.42;
  const poleZ = -0.14;
  const footW = 0.56;
  const footH = 0.24;
  const footD = 0.54;
  const rimY = hoopHeight;
  const boardW = backboardStyle === 'rect_plate' ? 1.56 : 1.38;
  const boardH = backboardStyle === 'rect_plate' ? 0.98 : 0.90;
  const boardD = 0.056;
  const boardZ = 0.56;
  const boardCenterY = rimY + 0.30;
  const rRim = 0.23;
  const rimZ = boardZ + boardD * 0.5 + 0.065 + rRim;
  const netDrop = 0.36;
  const rNetBot = 0.135;
  const poleBendY = boardCenterY + 0.14;
  const topHeight = hasSecurityLight ? boardCenterY + 0.92 : boardCenterY + boardH * 0.5 + 0.18;
  const rPost = 0.032;
  const rBar = 0.011;
  const rBall = 0.122;

  const L = strictLayout({
    wallW,
    curbH,
    curbD,
    curbZ,
    copingH,
    fenceTopY,
    poleZ,
    footW,
    footH,
    footD,
    rimY,
    boardW,
    boardH,
    boardD,
    boardZ,
    boardCenterY,
    rRim,
    rimZ,
    netDrop,
    rNetBot,
    poleBendY,
    topHeight,
    rPost,
    rBar,
    rBall
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matConcrete = makeMat('mat_yard_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.90,
    metalness: 0.02,
    aoYRange: [0, L.topHeight]
  });
  const matCurbTrim = makeMat('mat_yard_curb_trim', 'stone_mineral', {
    color: pal.curbTrim,
    roughness: 0.86,
    metalness: 0.04,
    aoYRange: [0, L.topHeight]
  });
  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    aoYRange: [0, L.topHeight]
  });
  const matIron = makeMat('mat_hoop_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.82,
    microKind: 'metal'
  });
  const matBoard = makeMat('mat_hoop_board', 'primary_surface', {
    color: pal.board,
    roughness: 0.46,
    metalness: 0.16,
    hdrMetalness: 0.28,
    microKind: 'panel_lines'
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: rimHex,
    roughness: 0.28,
    metalness: 0.48,
    hdrMetalness: 0.72
  });
  const matChain = makeMat('mat_hoop_chain', 'metal_hardware', {
    color: pal.chain,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBall = makeMat('mat_yard_basketball', 'cloth_accent', {
    color: pal.ball,
    roughness: 0.68,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLamp = makeMat('mat_yard_lamp_lens', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concrete_yard;
    const lHex = rHex(applied.accentColor, p.lamp);
    const rCol = rHex(applied.accentColor, p.rim);
    if (matByName.mat_yard_concrete) matByName.mat_yard_concrete.color.set(p.concrete);
    if (matByName.mat_yard_curb_trim) matByName.mat_yard_curb_trim.color.set(p.curbTrim);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_dark_iron) matByName.mat_hoop_dark_iron.color.set(p.iron);
    if (matByName.mat_hoop_board) matByName.mat_hoop_board.color.set(p.board);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(rCol);
    if (matByName.mat_hoop_chain) matByName.mat_hoop_chain.color.set(p.chain);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_yard_basketball) matByName.mat_yard_basketball.color.set(p.ball);
    if (matByName.mat_yard_lamp_lens) {
      matByName.mat_yard_lamp_lens.color.set(lHex);
      setDayEmissive(matByName.mat_yard_lamp_lens, lHex, 0.22);
      setNightEmissive(matByName.mat_yard_lamp_lens, lHex, 1.65);
    }
  });

  // 1. 2.0m Modular Concrete Yard Curb & Security Fence Backdrop (flat x = +-1.0 mating faces)
  const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.014, {
    segments: 1,
    smoothness: smoothVal,
    flatAxes: ['x']
  });
  const curbMesh = markNamedPart(makeMesh('yard_curb_base', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, L.curbZ);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const copingGeo = makeRoundedBox(L.wallW, L.copingH, L.curbD + 0.044, 0.012, {
    segments: 1,
    smoothness: smoothVal,
    flatAxes: ['x']
  });
  const copingMesh = markNamedPart(makeMesh('yard_curb_coping', copingGeo, matCurbTrim));
  copingMesh.position.set(0, L.curbH + L.copingH * 0.5, L.curbZ);
  animGroup.add(copingMesh);
  copingGeo.dispose();

  const fenceBaseY = L.curbH + L.copingH;
  const fenceSpanH = L.fenceTopY - fenceBaseY;
  const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, fenceSpanH + 0.04, 10);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.11, 0.008, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * 0.935;
    const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
    post.position.set(px, fenceBaseY + fenceSpanH * 0.5 - 0.01, L.curbZ);
    animGroup.add(post);

    const collar = makeMesh(`fence_post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, fenceBaseY + 0.014, L.curbZ);
    animGroup.add(collar);

    makeStrutBetween(
      `fence_barb_arm_${tag}`,
      [px, L.fenceTopY - 0.03, L.curbZ],
      [px, L.fenceTopY + 0.30, L.curbZ - 0.24],
      [0.020, 0.016],
      matIron,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  collarGeo.dispose();

  const railGeo = makeRoundedBox(L.wallW, 0.042, 0.042, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  for (const [rIdx, ry] of [[1, fenceBaseY + fenceSpanH * 0.50], [2, L.fenceTopY - 0.025]]) {
    const rail = markNamedPart(makeMesh(`fence_rail_${rIdx}`, railGeo, matSteel));
    rail.position.set(0, ry, L.curbZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const wireGeo = makeRoundedBox(L.wallW, 0.012, 0.012, 0.003, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
  for (const [wIdx, wy, wz] of [
    [1, L.fenceTopY + 0.14, L.curbZ - 0.12],
    [2, L.fenceTopY + 0.27, L.curbZ - 0.22]
  ]) {
    const wire = makeMesh(`fence_barb_wire_${wIdx}`, wireGeo, matIron);
    wire.position.set(0, wy, wz);
    animGroup.add(wire);
  }
  wireGeo.dispose();

  const picketGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, fenceSpanH - 0.02, 6);
  for (let i = 0; i < 9; i++) {
    const px = -0.80 + i * 0.20;
    const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matIron);
    picket.position.set(px, fenceBaseY + fenceSpanH * 0.5, L.curbZ + 0.014);
    animGroup.add(picket);
  }
  picketGeo.dispose();

  const diagPairs = [
    [-0.90, fenceBaseY + 0.04, 0.00, L.fenceTopY - 0.04],
    [0.00, fenceBaseY + 0.04, 0.90, L.fenceTopY - 0.04],
    [0.90, fenceBaseY + 0.04, 0.00, L.fenceTopY - 0.04],
    [0.00, fenceBaseY + 0.04, -0.90, L.fenceTopY - 0.04]
  ];
  for (let d = 0; d < diagPairs.length; d++) {
    const [x0, y0, x1, y1] = diagPairs[d];
    makeStrutBetween(
      `fence_diag_${d + 1}`,
      [x0, y0, L.curbZ - 0.016],
      [x1, y1, L.curbZ - 0.016],
      0.009,
      matSteel,
      { embed: 0.012, radialSeg: 6, parent: animGroup }
    );
  }

  // 2. Heavy Concrete Footing Plinth, Anchor Flange & Gooseneck Hoop Post
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.022, {
    segments: 2,
    smoothness: 2.5,
    taper: 0.92
  }));
  const footMesh = markNamedPart(makeMesh('hoop_concrete_footing', footGeo, matConcrete));
  footMesh.position.set(0, L.footH * 0.5, L.poleZ);
  animGroup.add(footMesh);
  footGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.032, 0.34, 0.008, 1, 2.8));
  const flangeMesh = markNamedPart(makeMesh('hoop_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.footH + 0.012, L.poleZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.026, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hoop_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * 0.12, L.footH + 0.036, L.poleZ + sz * 0.12);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const polePts = [
    [0, L.footH - 0.02, L.poleZ],
    [0, L.footH + 0.90, L.poleZ],
    [0, L.poleBendY - 0.32, L.poleZ],
    [0, L.poleBendY, L.poleZ + 0.14],
    [0, L.boardCenterY + 0.06, L.boardZ - 0.32],
    [0, L.boardCenterY, L.boardZ - 0.06]
  ];
  const poleRadii = [0.074, 0.070, 0.068, 0.064, 0.058, 0.054];
  const poleGeo = makeTaperedTube(polePts, poleRadii, 24, 12, { capEnds: true });
  const poleMesh = markNamedPart(makeMesh('hoop_gooseneck_post', poleGeo, matSteel));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // Rear pole junction box for back_34 mechanical storytelling
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.09, 0.012, 1, 2.8));
  const jboxMesh = makeMesh('hoop_pole_junction_box', jboxGeo, matIron);
  jboxMesh.position.set(0, 1.88, L.poleZ - 0.088);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  // Rear concrete-to-pole brace strut
  makeStrutBetween(
    'hoop_rear_anchor_brace',
    [0, L.curbH + L.copingH - 0.02, L.curbZ + 0.08],
    [0, 1.38, L.poleZ - 0.05],
    [0.028, 0.024],
    matIron,
    { embed: 0.022, radialSeg: 8, parent: animGroup }
  );

  // 3. Backboard (Structural Knob: fan_steel vs rect_plate) + Rear Truss Stiffeners
  let boardMesh;
  if (backboardStyle === 'fan_steel') {
    const hw = L.boardW * 0.5;
    const hh = L.boardH * 0.5;
    const fanPts = [
      [-hw * 0.88, -hh],
      [hw * 0.88, -hh],
      [hw, -hh * 0.18],
      [hw * 0.86, hh * 0.52],
      [hw * 0.44, hh * 0.92],
      [0, hh],
      [-hw * 0.44, hh * 0.92],
      [-hw * 0.86, hh * 0.52],
      [-hw, -hh * 0.18]
    ];
    const fanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fanPts, L.boardD, 0.014, {
      axis: 'z',
      cornerRadius: 0.045,
      bevelSegments: 2
    }));
    boardMesh = markNamedPart(makeMesh('hoop_backboard_fan', fanGeo, matBoard));
    boardMesh.position.set(0, L.boardCenterY, L.boardZ);
    animGroup.add(boardMesh);
    fanGeo.dispose();

    const rearRibPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.36, 0.032, 0.008, 1, 2.8));
    const rearRibPlate = makeMesh('hoop_backboard_hub_plate', rearRibPlateGeo, matIron);
    rearRibPlate.position.set(0, L.boardCenterY - 0.04, L.boardZ - L.boardD * 0.5 - 0.012);
    animGroup.add(rearRibPlate);
    rearRibPlateGeo.dispose();
  } else {
    const rectGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.boardW, L.boardH, L.boardD, 0.055, 0.014, 0.010, { upAxis: '+z' }
    ));
    boardMesh = markNamedPart(makeMesh('hoop_backboard_rect', rectGeo, matBoard));
    boardMesh.position.set(0, L.boardCenterY, L.boardZ);
    animGroup.add(boardMesh);
    rectGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, L.boardD + 0.018, 0.010, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const gusset = makeMesh(`hoop_board_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matIron);
        gusset.position.set(
          sx * (L.boardW * 0.5 - 0.072),
          L.boardCenterY + sy * (L.boardH * 0.5 - 0.072),
          L.boardZ
        );
        animGroup.add(gusset);
      }
    }
    cornerGeo.dispose();
  }

  // Rear diagonal support struts connecting gooseneck neck to backboard outer flanks
  const strutTargetX = L.boardW * 0.34;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hoop_board_strut_upper_${tag}`,
      [0, L.poleBendY - 0.10, L.poleZ + 0.04],
      [sgn * strutTargetX, L.boardCenterY + L.boardH * 0.24, L.boardZ - L.boardD * 0.5],
      [0.020, 0.018],
      matIron,
      { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `hoop_board_strut_lower_${tag}`,
      [0, L.boardCenterY - 0.36, L.poleZ + 0.04],
      [sgn * strutTargetX, L.boardCenterY - L.boardH * 0.26, L.boardZ - L.boardD * 0.5],
      [0.020, 0.018],
      matIron,
      { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
  }

  // Backboard painted court target decal
  const matBoardDecal = makeCanvasDecal('mat_hoop_board_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C84226';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    const sqW = w * 0.42;
    const sqH = h * 0.44;
    ctx2d.lineWidth = 16;
    ctx2d.strokeRect((w - sqW) * 0.5, h * 0.44, sqW, sqH);

    ctx2d.fillStyle = 'rgba(42, 48, 56, 0.72)';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('YARD BLOCK C', w * 0.5, h * 0.26, w - 80);
  }, { width: 512, height: 320, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('hoop_board_target_decal', boardMesh, matBoardDecal, [L.boardW * 0.78, L.boardH * 0.76], {
    face: '+z',
    offsetUV: [0, -0.02],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 4. Heavy Double-Steel Orange Rim & Diamond Chain-Link Net
  const rimPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, 0.036, 0.008, 1, 2.8));
  const rimPlate = markNamedPart(makeMesh('hoop_rim_bracket', rimPlateGeo, matRim));
  rimPlate.position.set(0, L.rimY - 0.035, L.boardZ + L.boardD * 0.5 + 0.012);
  animGroup.add(rimPlate);
  rimPlateGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rRim, 0.018, 10, 24);
  const rimMesh = markNamedPart(makeMesh('hoop_steel_rim', rimGeo, matRim));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.rimY, L.rimZ);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hoop_rim_gusset_${tag}`,
      [sgn * 0.055, L.rimY - 0.085, L.boardZ + L.boardD * 0.5 + 0.018],
      [sgn * 0.11, L.rimY - 0.012, L.rimZ - L.rRim * 0.55],
      [0.014, 0.012],
      matRim,
      { embed: 0.014, radialSeg: 6, parent: animGroup }
    );
  }

  // Stylized steel chain-link net (10 criss-cross diamond links + tapered bottom ring)
  const netCount = 10;
  const netMidY = L.rimY - L.netDrop * 0.52;
  const rNetMid = (L.rRim + L.rNetBot) * 0.5 - 0.012;
  const netBotY = L.rimY - L.netDrop;

  for (let i = 0; i < netCount; i++) {
    const a0 = (i / netCount) * Math.PI * 2;
    const aMidL = ((i + 0.5) / netCount) * Math.PI * 2;
    const aMidR = ((i - 0.5 + netCount) / netCount) * Math.PI * 2;
    const aBot = (i / netCount) * Math.PI * 2;

    const pTop = [Math.cos(a0) * L.rRim, L.rimY - 0.014, L.rimZ + Math.sin(a0) * L.rRim];
    const pMidL = [Math.cos(aMidL) * rNetMid, netMidY, L.rimZ + Math.sin(aMidL) * rNetMid];
    const pMidR = [Math.cos(aMidR) * rNetMid, netMidY, L.rimZ + Math.sin(aMidR) * rNetMid];
    const pBot = [Math.cos(aBot) * L.rNetBot, netBotY, L.rimZ + Math.sin(aBot) * L.rNetBot];

    makeStrutBetween(`net_chain_upper_a_${i + 1}`, pTop, pMidL, 0.0065, matChain, {
      embed: 0.008, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween(`net_chain_upper_b_${i + 1}`, pTop, pMidR, 0.0065, matChain, {
      embed: 0.008, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween(`net_chain_lower_${i + 1}`, pMidL, pBot, 0.0065, matChain, {
      embed: 0.008, radialSeg: 6, parent: animGroup
    });
  }

  const netBotRingGeo = new THREE.TorusGeometry(L.rNetBot, 0.008, 6, 18);
  const netBotRing = markNamedPart(makeMesh('hoop_chain_net_ring', netBotRingGeo, matChain));
  netBotRing.rotation.x = Math.PI * 0.5;
  netBotRing.position.set(0, netBotY, L.rimZ);
  animGroup.add(netBotRing);
  netBotRingGeo.dispose();

  // 5. Optional Overhead Caged Prison Security Floodlight & Protective Pole Pad
  if (hasSecurityLight) {
    const mastPts = [
      [0, L.poleBendY - 0.06, L.poleZ + 0.06],
      [0, L.boardCenterY + 0.62, L.poleZ + 0.04],
      [0, L.boardCenterY + 0.80, L.poleZ + 0.24],
      [0, L.boardCenterY + 0.78, L.poleZ + 0.44]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.028, 0.024, 0.022, 0.020], 16, 8, { capEnds: true });
    const mastMesh = markNamedPart(makeMesh('yard_floodlight_mast', mastGeo, matIron));
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const lampY = L.boardCenterY + 0.76;
    const lampZ = L.poleZ + 0.48;
    const lampBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.36, 0.14, 0.24, 0.032, 0.045, 0.010, { upAxis: '-y' }));
    const lampBox = markNamedPart(makeMesh('yard_floodlight_housing', lampBoxGeo, matIron));
    lampBox.position.set(0, lampY, lampZ);
    lampBox.rotation.x = 0.22;
    animGroup.add(lampBox);
    lampBoxGeo.dispose();

    const lensGeo = makeRoundedBox(0.28, 0.024, 0.16, 0.006, 1, 2.4);
    const lensMesh = markNamedPart(makeMesh('yard_floodlight_lens', lensGeo, matLamp, false));
    lensMesh.position.set(0, lampY - 0.044, lampZ + 0.012);
    lensMesh.rotation.x = 0.22;
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const guardGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.30, 6);
    for (const [gIdx, gzOff] of [[1, -0.05], [2, 0.0], [3, 0.05]]) {
      const guard = makeMesh(`yard_floodlight_guard_${gIdx}`, guardGeo, matSteel);
      guard.rotation.z = Math.PI * 0.5;
      guard.position.set(0, lampY - 0.068 + gzOff * 0.22, lampZ + gzOff + 0.016);
      animGroup.add(guard);
    }
    guardGeo.dispose();

    const padGeo = makeRoundedBox(0.22, 1.12, 0.22, 0.038, 2, 2.3);
    const padMesh = markNamedPart(makeMesh('hoop_pole_safety_pad', padGeo, matPad));
    padMesh.position.set(0, L.footH + 0.78, L.poleZ);
    animGroup.add(padMesh);
    padGeo.dispose();

    const strapGeo = makeRoundedBox(0.236, 0.034, 0.236, 0.008, 1, 2.6);
    for (const [sIdx, sy] of [[1, L.footH + 0.36], [2, L.footH + 0.78], [3, L.footH + 1.20]]) {
      const strap = makeMesh(`hoop_pad_strap_${sIdx}`, strapGeo, matIron);
      strap.position.set(0, sy, L.poleZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const matPadDecal = makeCanvasDecal('mat_hoop_pad_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8A828';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E232A';
      for (let sx = -h; sx < w + h; sx += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 16, 0);
        ctx2d.lineTo(sx - 18, h);
        ctx2d.lineTo(sx - 34, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('YARD 04', w * 0.5, h * 0.62, w * 0.66);
    }, { width: 256, height: 128, roughness: 0.60, metalness: 0.04, transparent: false });

    mountSurfaceDecal('hoop_pad_stencil', padMesh, matPadDecal, [0.16, 0.08], {
      face: '+z',
      offsetUV: [0, 0.18],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 6. Asymmetric Yard Storytelling Detail: Weathered Basketball Resting Near Footing
  const ballX = 0.54;
  const ballZ = 0.08;
  const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 10, amp: 0.003, freq: 2.0, seed: 11 });
  const ballMesh = markNamedPart(makeMesh('yard_basketball', ballGeo, matBall));
  ballMesh.position.set(ballX, L.rBall, ballZ);
  animGroup.add(ballMesh);
  ballGeo.dispose();

  const seamGeo = new THREE.TorusGeometry(L.rBall + 0.002, 0.0045, 6, 18);
  const seamA = makeMesh('yard_basketball_seam_a', seamGeo, matIron);
  seamA.position.set(ballX, L.rBall, ballZ);
  seamA.rotation.set(0.35, 0.40, 0);
  const seamB = makeMesh('yard_basketball_seam_b', seamGeo, matIron);
  seamB.position.set(ballX, L.rBall, ballZ);
  seamB.rotation.set(Math.PI * 0.5 + 0.35, 0.40, 0);
  animGroup.add(seamA, seamB);
  seamGeo.dispose();

  // 7. Modular 2m Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.rimY, L.rimZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('wall_mount', animGroup, [-0.52, 0, 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([curbMesh, copingMesh], {
    name: 'col_yard_curb_fence',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([footMesh, poleMesh], {
    name: 'col_hoop_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardMesh, rimMesh], {
    name: 'col_hoop_backboard_rim',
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
    alignMode: 'locked',
    rigMetrics: {}
  });
}