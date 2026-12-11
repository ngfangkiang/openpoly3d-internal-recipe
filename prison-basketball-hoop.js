// Asset: prison_basketball_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Standalone prison yard basketball hoop with gooseneck steel post, chain-link net,
// bolted steel backboard with yard stencil, optional post padding, and caged night floodlight.

export const meta = {
  id: 'prison_basketball_hoop',
  name: 'Prison Basketball Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'minigame_goal', 'yard_landmark', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['prison', 'yard', 'basketball', 'hoop', 'sports', 'industrial', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    hoop_center: 'Center of the steel rim opening for ball scoring triggers and swish VFX',
    ball_rest: 'Front concrete plinth ledge for resting a basketball or yard pickup',
    top_stack: 'Top edge of the backboard frame for mounting yard cameras or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rust_yard',
      options: ['rust_yard', 'cellblock_steel', 'hazard_block']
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
      min: 2.6,
      max: 3.6,
      step: 0.1
    },
    hasFloodlight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPostPadding: {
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
      label: 'Cellblock Yard Hoop',
      values: { colorway: 'rust_yard', accentColor: '', hoopHeight: 3.05, hasFloodlight: true, hasPostPadding: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Practice Rim',
      values: { colorway: 'cellblock_steel', accentColor: '', hoopHeight: 2.6, hasFloodlight: false, hasPostPadding: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Max Security Tower Hoop',
      values: { colorway: 'hazard_block', accentColor: '', hoopHeight: 3.5, hasFloodlight: true, hasPostPadding: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Yard Floodlight',
      values: { colorway: 'rust_yard', accentColor: '#FF9E2C', hoopHeight: 3.05, hasFloodlight: true, hasPostPadding: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Cage Hoop',
      values: { colorway: 'cellblock_steel', accentColor: '#00E5FF', hoopHeight: 3.2, hasFloodlight: false, hasPostPadding: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_yard_bench',
    'weathered_street_basketball',
    'chainlink_yard_fence',
    'prison_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rust_yard', 'cellblock_steel', 'hazard_block'], 'rust_yard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.6, 3.6, 3.05);
  const hasFloodlight = options.hasFloodlight !== undefined ? Boolean(options.hasFloodlight) : true;
  const hasPostPadding = options.hasPostPadding !== undefined ? Boolean(options.hasPostPadding) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopHeight, hasFloodlight, hasPostPadding, nightMode, scale: scaleVal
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
    rust_yard: {
      concrete: '#7D848E', steel: '#4A525E', board: '#D6D9DE',
      rim: '#E05324', pad: '#38485A', trim: '#D4A24C', chain: '#B8C4D0', lamp: '#FF9E2C'
    },
    cellblock_steel: {
      concrete: '#6E7580', steel: '#373E49', board: '#CBD2DC',
      rim: '#D93829', pad: '#2D3542', trim: '#9AA6B4', chain: '#C4CFD9', lamp: '#00E5FF'
    },
    hazard_block: {
      concrete: '#767B82', steel: '#3A3F47', board: '#DCE0E5',
      rim: '#F08A1D', pad: '#C93B4B', trim: '#E6B83E', chain: '#B4C0CC', lamp: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rust_yard;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const rimY = hoopHeight * S;
  const poleZ = -0.56 * S;
  const plinthW = 0.88 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.88 * S;
  const collarW = 0.54 * S;
  const collarH = 0.14 * S;
  const plateW = 0.38 * S;
  const plateH = 0.042 * S;
  const rPost = 0.072 * S;
  const boardW = 1.52 * S;
  const boardH = 0.98 * S;
  const boardD = 0.056 * S;
  const boardBackZ = 0.04 * S;
  const boardCenterZ = boardBackZ + boardD * 0.5;
  const boardFrontZ = boardBackZ + boardD;
  const boardCenterY = rimY + 0.34 * S;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const rRim = 0.23 * S;
  const rRimTube = 0.015 * S;
  const rimCenterZ = boardFrontZ + 0.14 * S + rRim;
  const netDrop = 0.44 * S;
  const rChain = 0.0055 * S;
  const rBolt = 0.014 * S;
  const rConduit = 0.014 * S;
  const padBotY = plinthH + collarH + 0.08 * S;
  const padTopY = Math.min(rimY - 0.85 * S, 1.92 * S);

  const L = strictLayout({
    S, rimY, poleZ,
    plinthW, plinthH, plinthD, collarW, collarH, plateW, plateH, rPost,
    boardW, boardH, boardD, boardBackZ, boardCenterZ, boardFrontZ,
    boardCenterY, boardBotY, boardTopY,
    rRim, rRimTube, rimCenterZ, netDrop, rChain, rBolt, rConduit,
    padBotY, padTopY
  });

  const matConcrete = makeMat('mat_hoop_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matChain = makeMat('mat_hoop_chain', 'metal_hardware', {
    color: pal.chain, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBoard = makeMat('mat_hoop_board', 'primary_surface', {
    color: pal.board, roughness: 0.52, metalness: 0.14, microKind: 'panel_lines'
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.72
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matTrim = makeMat('mat_hoop_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matLamp = makeMat('mat_hoop_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rust_yard;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_hoop_concrete) matByName.mat_hoop_concrete.color.set(p.concrete);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_chain) matByName.mat_hoop_chain.color.set(p.chain);
    if (matByName.mat_hoop_board) matByName.mat_hoop_board.color.set(p.board);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_trim) matByName.mat_hoop_trim.color.set(p.trim);
    if (matByName.mat_hoop_lamp) {
      matByName.mat_hoop_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_hoop_lamp, lHex, 0.18);
      setNightEmissive(matByName.mat_hoop_lamp, lHex, 1.65);
    }
  });

  // --- Primary Concrete Plinth & Steel Baseplate ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, { segments: 2, smoothness: 2.5, taper: 0.94 }));
  const plinthMesh = markNamedPart(makeMesh('concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.poleZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.018 * S, { segments: 2, smoothness: 2.5, taper: 0.88 }));
  const collarMesh = markNamedPart(makeMesh('concrete_collar', collarGeo, matConcrete));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.012 * S, L.poleZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const plateY = L.plinthH + L.collarH - 0.012 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateW, 0.010 * S, 1, 2.8));
  const plateMesh = markNamedPart(makeMesh('steel_anchor_plate', plateGeo, matSteel));
  plateMesh.position.set(0, plateY + L.plateH * 0.5 - 0.008 * S, L.poleZ);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036 * S, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0, 0.16 * S]],
    0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChain);
      bolt.position.set(sx * (L.plateW * 0.36), plateY + L.plateH + 0.006 * S, L.poleZ + sz * (L.plateW * 0.36));
      animGroup.add(bolt);
    }
  }
  const gussetAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  for (let gi = 0; gi < gussetAngles.length; gi++) {
    const ang = gussetAngles[gi];
    const gusset = makeMesh(`base_gusset_${gi + 1}`, gussetGeo, matSteel);
    gusset.rotation.y = ang;
    gusset.position.set(
      Math.cos(ang) * (L.rPost - 0.012 * S),
      plateY + L.plateH - 0.010 * S,
      L.poleZ - Math.sin(ang) * (L.rPost - 0.012 * S)
    );
    animGroup.add(gusset);
  }
  boltGeo.dispose();
  gussetGeo.dispose();

  // --- Gooseneck Cantilever Steel Post ---
  const elbowStartY = L.boardCenterY - 0.32 * S;
  const elbowPeakY = L.boardCenterY + 0.08 * S;
  const postPts = [
    [0, plateY, L.poleZ],
    [0, elbowStartY * 0.55, L.poleZ],
    [0, elbowStartY, L.poleZ],
    [0, elbowPeakY, L.poleZ + 0.10 * S],
    [0, L.boardCenterY + 0.04 * S, L.poleZ + 0.34 * S],
    [0, L.boardCenterY, L.boardBackZ + 0.015 * S]
  ];
  const postRadii = [L.rPost * 1.06, L.rPost, L.rPost, L.rPost * 0.94, L.rPost * 0.90, L.rPost * 0.86];
  const postGeo = makeTaperedTube(postPts, postRadii, 28, 12, { capEnds: true });
  const postMesh = markNamedPart(makeMesh('gooseneck_post', postGeo, matSteel));
  animGroup.add(postMesh);
  postGeo.dispose();

  const weldCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.45, 0.08 * S, L.rPost * 2.45, 0.014 * S, 1, 2.8));
  const weldCollar = makeMesh('post_mid_collar', weldCollarGeo, matTrim);
  weldCollar.position.set(0, L.rimY - 0.58 * S, L.poleZ);
  animGroup.add(weldCollar);
  weldCollarGeo.dispose();

  // --- Asymmetric Electrical Conduit & Junction Box (Back-3/4 & Side Detail) ---
  const conduitX = L.rPost + 0.022 * S;
  const conduitTopY = hasFloodlight ? L.boardTopY + 0.18 * S : L.boardCenterY - 0.10 * S;
  const conduitMesh = markNamedPart(makeStrutBetween(
    'post_conduit_pipe',
    [conduitX, plateY + 0.02 * S, L.poleZ - 0.01 * S],
    [conduitX, conduitTopY, L.poleZ - 0.01 * S],
    L.rConduit, matChain, { embed: 0.015 * S, radialSeg: 8 }
  ));
  animGroup.add(conduitMesh);

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  const jBox = markNamedPart(makeMesh('yard_junction_box', jBoxGeo, matSteel));
  jBox.position.set(conduitX + 0.02 * S, 1.32 * S, L.poleZ - 0.01 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.032 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  for (let ci = 0; ci < 3; ci++) {
    const cy = plateY + 0.42 * S + ci * ((conduitTopY - plateY - 0.65 * S) / 2);
    const clampMesh = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matTrim);
    clampMesh.position.set(conduitX - 0.012 * S, cy, L.poleZ - 0.01 * S);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // --- Optional Chunky Post Safety Padding ---
  if (hasPostPadding) {
    const padSegs = 4;
    const totalPadH = Math.max(0.65 * S, L.padTopY - L.padBotY);
    const segH = totalPadH / padSegs;
    const padW = L.rPost * 3.15;
    const padGeo = makeRoundedBox(padW, segH - 0.010 * S, padW, 0.028 * S, 2, 2.35);
    let heroPadMesh = null;
    for (let pi = 0; pi < padSegs; pi++) {
      const py = L.padBotY + segH * (pi + 0.5);
      const seg = makeMesh(`post_pad_seg_${pi + 1}`, padGeo, matPad);
      seg.position.set(0, py, L.poleZ);
      animGroup.add(seg);
      if (pi === 2) heroPadMesh = seg;
    }
    padGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW + 0.020 * S, 0.034 * S, padW + 0.020 * S, 0.008 * S, 1, 2.8));
    for (const [si, frac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
      const strap = makeMesh(`post_pad_strap_${si}`, strapGeo, matTrim);
      strap.position.set(0, L.padBotY + totalPadH * frac, L.poleZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    if (heroPadMesh) {
      const matPadDecal = makeCanvasDecal('mat_pad_stencil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B83E';
        ctx2d.fillRect(16, 16, w - 32, 16);
        ctx2d.fillRect(16, h - 32, w - 32, 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('YARD 04', w * 0.5, h * 0.52, w - 44);
      }, { width: 256, height: 128, roughness: 0.65, metalness: 0.04 });
      mountSurfaceDecal('post_pad_stencil', heroPadMesh, matPadDecal, [padW * 0.78, segH * 0.62], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
  }

  // --- Heavy Bolted Steel Backboard & Perimeter Angle Frame ---
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.016 * S, { segments: 2, smoothness: 2.5 });
  const boardMesh = markNamedPart(makeMesh('steel_backboard', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardCenterY, L.boardCenterZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const frameThick = 0.052 * S;
  const frameDepth = L.boardD + 0.022 * S;
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.04 * S, frameThick, frameDepth, 0.010 * S, 1, 2.8));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.boardH - frameThick * 1.4, frameDepth, 0.010 * S, 1, 2.8));
  for (const [tag, fy] of [['top', L.boardTopY], ['bot', L.boardBotY]]) {
    const rail = makeMesh(`board_frame_${tag}`, hRailGeo, matSteel);
    rail.position.set(0, fy, L.boardCenterZ);
    animGroup.add(rail);
  }
  for (const [tag, fx] of [['l', L.boardW * 0.5], ['r', -L.boardW * 0.5]]) {
    const rail = makeMesh(`board_frame_${tag}`, vRailGeo, matSteel);
    rail.position.set(fx, L.boardCenterY, L.boardCenterZ);
    animGroup.add(rail);
  }
  hRailGeo.dispose();
  vRailGeo.dispose();

  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, frameDepth + 0.016 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cPlate = makeMesh(`board_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerPlateGeo, matTrim);
      cPlate.position.set(sx * (L.boardW * 0.5 - 0.01 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.01 * S), L.boardCenterZ);
      animGroup.add(cPlate);

      const rivet = makeMesh(`board_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matChain);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.012 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.012 * S), L.boardCenterZ + (frameDepth * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  cornerPlateGeo.dispose();
  rivetGeo.dispose();

  // Front Backboard Painted Target Square & Yard Stencil Decal
  const matBoardDecal = makeCanvasDecal('mat_board_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    const sqW = w * 0.36;
    const sqH = h * 0.42;
    const sqX = (w - sqW) * 0.5;
    const sqY = h * 0.48;
    ctx2d.strokeStyle = '#E05324';
    ctx2d.lineWidth = 16;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
    ctx2d.fillStyle = '#373E49';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLOCK B · REC YARD', w * 0.5, h * 0.22, w - 96);
    ctx2d.fillStyle = 'rgba(74, 82, 94, 0.22)';
    for (let i = 0; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * (0.28 + i * 0.09), h * (0.38 + (i % 3) * 0.14), 10 + (i % 2) * 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 340, roughness: 0.56, metalness: 0.08 });
  mountSurfaceDecal('board_front_graphics', boardMesh, matBoardDecal, [L.boardW * 0.88, L.boardH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Rear Structural H-Frame & V-Braces (Back-3/4 Polish) ---
  const rearHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.075 * S, 0.012 * S, 1, 2.8));
  const rearHub = markNamedPart(makeMesh('board_rear_hub', rearHubGeo, matSteel));
  rearHub.position.set(0, L.boardCenterY, L.boardBackZ - 0.028 * S);
  animGroup.add(rearHub);
  rearHubGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.78, 0.055 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  for (const [tag, ry] of [['upper', L.boardCenterY + 0.26 * S], ['lower', L.boardCenterY - 0.26 * S]]) {
    const bar = makeMesh(`board_rear_bar_${tag}`, rearBarGeo, matSteel);
    bar.position.set(0, ry, L.boardBackZ - 0.018 * S);
    animGroup.add(bar);
  }
  rearBarGeo.dispose();

  const braceStartY = L.rimY - 0.56 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const vBrace = makeStrutBetween(
      `diagonal_brace_${tag}`,
      [sx * 0.03 * S, braceStartY, L.poleZ + 0.02 * S],
      [sx * (L.boardW * 0.34), L.boardCenterY - 0.26 * S, L.boardBackZ - 0.02 * S],
      0.022 * S, matSteel, { embed: 0.022 * S, radialSeg: 8 }
    );
    animGroup.add(vBrace);

    const upperTie = makeStrutBetween(
      `upper_tie_${tag}`,
      [0, elbowPeakY - 0.02 * S, L.poleZ + 0.14 * S],
      [sx * (L.boardW * 0.32), L.boardCenterY + 0.26 * S, L.boardBackZ - 0.02 * S],
      0.018 * S, matSteel, { embed: 0.020 * S, radialSeg: 8 }
    );
    animGroup.add(upperTie);
  }

  // --- Breakaway Rim Flange, Spring Box & Steel Rim ---
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const flangeMesh = markNamedPart(makeMesh('rim_mount_flange', flangeGeo, matRim));
  flangeMesh.position.set(0, L.rimY - 0.02 * S, L.boardFrontZ + 0.008 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const springBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.145 * S, 0.012 * S, 1, 2.8));
  const springBox = markNamedPart(makeMesh('rim_spring_housing', springBoxGeo, matRim));
  springBox.position.set(0, L.rimY - 0.028 * S, L.boardFrontZ + 0.078 * S);
  animGroup.add(springBox);
  springBoxGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 10, 28);
  const rimMesh = markNamedPart(makeMesh('basketball_rim', rimGeo, matRim));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.rimY, L.rimCenterZ);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const rimGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.12 * S, 0], [0, -0.09 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const rGus = makeMesh(`rim_gusset_${sx > 0 ? 'l' : 'r'}`, rimGussetGeo, matRim);
    rGus.position.set(sx * 0.068 * S, L.rimY - 0.006 * S, L.boardFrontZ + 0.018 * S);
    animGroup.add(rGus);
  }
  rimGussetGeo.dispose();

  // --- Galvanized Chain-Link Metal Net ---
  const netHooks = 10;
  const rTopNet = L.rRim * 0.95;
  const rMidNet = L.rRim * 0.68;
  const rBotNet = L.rRim * 0.58;
  const hookGeo = new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 5, 8);
  for (let i = 0; i < netHooks; i++) {
    const a0 = (i / netHooks) * Math.PI * 2;
    const hx = Math.cos(a0) * rTopNet;
    const hz = L.rimCenterZ + Math.sin(a0) * rTopNet;
    const hook = makeMesh(`rim_net_hook_${i + 1}`, hookGeo, matRim);
    hook.position.set(hx, L.rimY - L.rRimTube - 0.004 * S, hz);
    hook.rotation.y = -a0;
    animGroup.add(hook);

    for (const dir of [-1, 1]) {
      const a1 = a0 + dir * ((Math.PI * 2) / netHooks) * 0.65;
      const a2 = a0 + dir * ((Math.PI * 2) / netHooks) * 1.35;
      const a3 = a0 + dir * ((Math.PI * 2) / netHooks) * 1.95;
      const strandPts = [
        [Math.cos(a0) * rTopNet, L.rimY - 0.014 * S, L.rimCenterZ + Math.sin(a0) * rTopNet],
        [Math.cos(a1) * (rTopNet * 0.84), L.rimY - L.netDrop * 0.34, L.rimCenterZ + Math.sin(a1) * (rTopNet * 0.84)],
        [Math.cos(a2) * rMidNet, L.rimY - L.netDrop * 0.68, L.rimCenterZ + Math.sin(a2) * rMidNet],
        [Math.cos(a3) * rBotNet, L.rimY - L.netDrop, L.rimCenterZ + Math.sin(a3) * rBotNet]
      ];
      const strandGeo = makeTaperedTube(strandPts, L.rChain, 6, 4, { capEnds: false });
      const strand = makeMesh(`chain_net_${dir > 0 ? 'cw' : 'ccw'}_${i + 1}`, strandGeo, matChain, false);
      animGroup.add(strand);
      strandGeo.dispose();
    }
  }
  hookGeo.dispose();

  const botRingGeo = new THREE.TorusGeometry(rBotNet, L.rChain * 1.15, 6, 20);
  const botRing = markNamedPart(makeMesh('chain_net_bottom_ring', botRingGeo, matChain, false));
  botRing.rotation.x = Math.PI * 0.5;
  botRing.position.set(0, L.rimY - L.netDrop, L.rimCenterZ);
  animGroup.add(botRing);
  botRingGeo.dispose();

  // --- Optional Caged Prison Yard Floodlight ---
  if (hasFloodlight) {
    const mastTopY = L.boardTopY + 0.44 * S;
    const lampZ = L.boardCenterZ + 0.14 * S;
    const mastPts = [
      [0, elbowPeakY - 0.04 * S, L.poleZ + 0.10 * S],
      [0, L.boardTopY + 0.18 * S, L.poleZ + 0.12 * S],
      [0, mastTopY, L.boardBackZ - 0.08 * S],
      [0, mastTopY - 0.04 * S, lampZ - 0.04 * S]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.032 * S, 0.028 * S, 0.026 * S, 0.024 * S], 16, 8, { capEnds: true });
    const mastMesh = markNamedPart(makeMesh('floodlight_mast', mastGeo, matSteel));
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.26 * S, 0.022 * S, { segments: 2, smoothness: 2.5, taper: 0.78 }));
    const hoodMesh = markNamedPart(makeMesh('floodlight_hood', hoodGeo, matSteel));
    hoodMesh.position.set(0, mastTopY - 0.07 * S, lampZ);
    hoodMesh.rotation.x = 0.48;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const bulbGeo = makeRoundedBox(0.32 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.6);
    const bulbMesh = markNamedPart(makeMesh('floodlight_bulb', bulbGeo, matLamp, false));
    bulbMesh.position.set(0, mastTopY - 0.125 * S, lampZ + 0.028 * S);
    bulbMesh.rotation.x = 0.48;
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    const lensGeo = makeRoundedBox(0.36 * S, 0.018 * S, 0.20 * S, 0.006 * S, 1, 2.6);
    const lensMesh = makeMesh('floodlight_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, mastTopY - 0.148 * S, lampZ + 0.040 * S);
    lensMesh.rotation.x = 0.48;
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const guardBarGeo = makeRoundedBox(0.39 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.6);
    for (const [gi, dz] of [[1, -0.055 * S], [2, 0], [3, 0.055 * S]]) {
      const bar = makeMesh(`floodlight_cage_bar_${gi}`, guardBarGeo, matTrim);
      bar.position.set(0, mastTopY - 0.162 * S - Math.sin(0.48) * dz, lampZ + 0.048 * S + Math.cos(0.48) * dz);
      bar.rotation.x = 0.48;
      animGroup.add(bar);
    }
    guardBarGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('hoop_center', animGroup, [0, L.rimY, L.rimCenterZ], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('ball_rest', animGroup, [0, L.plinthH, L.poleZ + L.plinthD * 0.30], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY + frameThick * 0.5, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.collarH) * 0.5, L.poleZ],
    halfExtents: [L.plinthW * 0.5, (L.plinthH + L.collarH) * 0.5, L.plinthD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_post',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.boardCenterY) * 0.5, L.poleZ],
    radius: hasPostPadding ? L.rPost * 1.65 : L.rPost * 1.25,
    height: Math.max(0.4 * S, L.boardCenterY - L.plinthH),
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_board',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardCenterZ + 0.12 * S],
    halfExtents: [L.boardW * 0.52, L.boardH * 0.54, 0.28 * S],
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