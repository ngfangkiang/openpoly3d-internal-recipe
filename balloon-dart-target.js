// Asset: balloon_dart_target | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Freestanding carnival balloon dart target with recessed cork bullseye, glossy latex balloons,
// lower dart tray, rear A-frame easel struts, stuck darts, and optional glowing marquee header.

export const meta = {
  id: 'balloon_dart_target',
  name: 'Balloon Dart Target',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'minigame_target', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['carnival', 'minigame', 'balloon', 'dart', 'target', 'fairground', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    target_center: 'Center bullseye face of the cork target board for dart impacts or VFX bursts',
    top_stack: 'Top crown of the marquee or frame for festival flags, pennants, or prize toppers',
    slot_1: 'Front dart tray recess for placing extra darts, tokens, or ticket pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'neon_arcade', 'pastel_fair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    balloonRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasMarquee: {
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
      label: 'Classic Carnival Target',
      values: { colorway: 'classic_carnival', accentColor: '', boardWidth: 1.28, balloonRows: 3, hasMarquee: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Board',
      values: { colorway: 'pastel_fair', accentColor: '', boardWidth: 1.05, balloonRows: 2, hasMarquee: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Midway Wall',
      values: { colorway: 'classic_carnival', accentColor: '', boardWidth: 1.55, balloonRows: 4, hasMarquee: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Midway',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', boardWidth: 1.30, balloonRows: 3, hasMarquee: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Top Stand',
      values: { colorway: 'pastel_fair', accentColor: '#FF3B6B', boardWidth: 1.45, balloonRows: 3, hasMarquee: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carnival_dart_set',
    'ring_toss_bottle_booth',
    'midway_prize_plush_shelf',
    'festive_ticket_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'neon_arcade', 'pastel_fair'], 'classic_carnival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.05, 1.55, 1.28);
  const balloonRows = clampInt(options.balloonRows, 2, 4, 3);
  const hasMarquee = options.hasMarquee !== undefined ? Boolean(options.hasMarquee) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, balloonRows, hasMarquee, nightMode, scale: scaleVal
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
    classic_carnival: {
      frame: '#B8333E',
      trim: '#FFF5E1',
      wood: '#946239',
      cork: '#C99B66',
      brass: '#D9A74A',
      iron: '#39404A',
      bulb: '#FF9E2C',
      bA: '#E53946',
      bB: '#2F80ED',
      bC: '#FFCA3A',
      bD: '#38B06B'
    },
    neon_arcade: {
      frame: '#2C2A5A',
      trim: '#E8F1FF',
      wood: '#3E3A68',
      cork: '#544E78',
      brass: '#B8C4D0',
      iron: '#242736',
      bulb: '#00E5FF',
      bA: '#FF3B7F',
      bB: '#00D4FF',
      bC: '#FFE03D',
      bD: '#8D5BFF'
    },
    pastel_fair: {
      frame: '#4F9DA6',
      trim: '#FFF7EA',
      wood: '#B07F52',
      cork: '#D4B082',
      brass: '#E2B85E',
      iron: '#4C5563',
      bulb: '#FFB74D',
      bA: '#FF6F7D',
      bB: '#66C5F0',
      bC: '#FFD66B',
      bD: '#7BD89E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.18 * S;
  const boardD = 0.11 * S;
  const frameBorder = 0.082 * S;
  const recessD = 0.042 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const footH = 0.052 * S;
  const legH = 0.56 * S;
  const boardBottomY = footH + legH;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardTopY = boardBottomY + boardH;
  const postW = 0.078 * S;
  const postD = 0.090 * S;
  const postX = boardW * 0.5 + postW * 0.34;
  const footD = 0.42 * S;
  const rearLegZ = -0.52 * S;
  const corkThick = 0.016 * S;
  const corkCenterZ = boardD * 0.5 - recessD + corkThick * 0.45;
  const corkFrontZ = corkCenterZ + corkThick * 0.5;
  const cols = balloonRows + (boardWidth >= 1.35 ? 1 : 0);
  const cellW = (innerW - 0.08 * S) / cols;
  const cellH = (innerH - 0.08 * S) / balloonRows;
  const rBalloon = Math.min(cellW * 0.36, cellH * 0.32, 0.105 * S);
  const balloonH = rBalloon * 2.18;
  const shelfW = boardW * 0.84;
  const shelfH = 0.064 * S;
  const shelfD = 0.175 * S;
  const shelfCenterY = boardBottomY - 0.055 * S;
  const shelfCenterZ = boardD * 0.5 + shelfD * 0.5 - 0.016 * S;
  const shelfFloorY = shelfCenterY + shelfH * 0.5 - 0.028 * S;
  const marqueeW = boardW * 0.82;
  const marqueeH = 0.28 * S;
  const marqueeD = 0.068 * S;
  const marqueeCenterY = boardTopY + 0.042 * S + marqueeH * 0.5;
  const marqueeTopY = marqueeCenterY + marqueeH * 0.5 + 0.045 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessD, innerW, innerH,
    footH, legH, boardBottomY, boardCenterY, boardTopY,
    postW, postD, postX, footD, rearLegZ,
    corkThick, corkCenterZ, corkFrontZ,
    cols, rows: balloonRows, cellW, cellH, rBalloon, balloonH,
    shelfW, shelfH, shelfD, shelfCenterY, shelfCenterZ, shelfFloorY,
    marqueeW, marqueeH, marqueeD, marqueeCenterY, marqueeTopY,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
  });

  const matFrame = makeMat('mat_target_frame', 'primary_surface', { color: pal.frame, roughness: 0.58, metalness: 0.04, microTexture: true, microKind: 'wood' });
  const matTrim = makeMat('mat_target_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.04 });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matCork = makeMat('mat_cork_board', 'stone_mineral', { color: pal.cork, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cork' });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const balloonMatOpts = { roughness: 0.16, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.88 };
  const matBalloonA = makeMat('mat_balloon_a', 'cloth_accent', { color: pal.bA, ...balloonMatOpts });
  const matBalloonB = makeMat('mat_balloon_b', 'cloth_accent', { color: pal.bB, ...balloonMatOpts });
  const matBalloonC = makeMat('mat_balloon_c', 'cloth_accent', { color: pal.bC, ...balloonMatOpts });
  const matBalloonD = makeMat('mat_balloon_d', 'cloth_accent', { color: pal.bD, ...balloonMatOpts });
  const balloonMats = [matBalloonA, matBalloonB, matBalloonC, matBalloonD];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_target_frame) matByName.mat_target_frame.color.set(p.frame);
    if (matByName.mat_target_trim) matByName.mat_target_trim.color.set(p.trim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_cork_board) matByName.mat_cork_board.color.set(p.cork);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_balloon_a) matByName.mat_balloon_a.color.set(p.bA);
    if (matByName.mat_balloon_b) matByName.mat_balloon_b.color.set(p.bB);
    if (matByName.mat_balloon_c) matByName.mat_balloon_c.color.set(p.bC);
    if (matByName.mat_balloon_d) matByName.mat_balloon_d.color.set(p.bD);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.45);
    }
  });

  // 1. Primary Recessed Target Board & Cork Backing
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessD, 0.014 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('target_board_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const corkGeo = makeRoundedBox(L.innerW - 0.010 * S, L.innerH - 0.010 * S, L.corkThick, 0.004 * S, 1, 2.4);
  const corkMesh = markNamedPart(makeMesh('target_cork_backing', corkGeo, matCork));
  corkMesh.position.set(0, L.boardCenterY, L.corkCenterZ);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const matBullseyeDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rings = [
      [0.48, '#FFF5E1'],
      [0.40, '#D93B48'],
      [0.31, '#FFF5E1'],
      [0.22, '#2F6FD6'],
      [0.13, '#FFF5E1'],
      [0.06, '#FFCA3A']
    ];
    for (const [ratio, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * ratio, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(42, 30, 22, 0.35)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.04);
    ctx2d.lineTo(cx, h * 0.96);
    ctx2d.moveTo(w * 0.04, cy);
    ctx2d.lineTo(w * 0.96, cy);
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.78, metalness: 0.02 });

  const bullseyeDiam = Math.min(L.innerW, L.innerH) * 0.86;
  mountSurfaceDecal('target_bullseye_decal', corkMesh, matBullseyeDecal, [bullseyeDiam, bullseyeDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back bracing planks on rear of board for back_34 polish
  const backPlankGeo = makeRoundedBox(L.boardW * 0.88, 0.085 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  for (const [pi, py] of [[1, L.boardBottomY + L.boardH * 0.26], [2, L.boardBottomY + L.boardH * 0.74]]) {
    const plank = makeMesh(`target_back_brace_${pi}`, backPlankGeo, matWood);
    plank.position.set(0, py, -L.boardD * 0.5 - 0.006 * S);
    animGroup.add(plank);
  }
  backPlankGeo.dispose();

  // 2. Side Uprights, Sled Feet, Finials & Rear A-Frame Easel Struts
  const postH = L.legH + L.boardH + 0.06 * S;
  const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.014 * S, 2, L.smooth);
  const footGeo = makeRoundedBox(L.postW * 1.48, L.footH, L.footD, 0.014 * S, 2, L.smooth);
  const finialGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0.005 * S], [0.026 * S, 0.028 * S],
    [0.042 * S, 0.062 * S], [0.032 * S, 0.095 * S], [0.010 * S, 0.115 * S], [0, 0.122 * S]
  ], 12);
  const rearPadGeo = makeRoundedBox(0.092 * S, 0.042 * S, 0.125 * S, 0.010 * S, 1, 2.4);

  for (const [si, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.postX;
    const post = markNamedPart(makeMesh(`stand_post_${si}`, postGeo, matWood));
    post.position.set(px, L.footH + postH * 0.5 - 0.008 * S, 0);
    animGroup.add(post);

    const foot = markNamedPart(makeMesh(`stand_foot_${si}`, footGeo, matIron));
    foot.position.set(px, L.footH * 0.5, -0.02 * S);
    animGroup.add(foot);

    const finial = makeMesh(`stand_finial_${si}`, finialGeo, matBrass);
    finial.position.set(px, L.footH + postH - 0.014 * S, 0);
    animGroup.add(finial);

    const rearPad = makeMesh(`rear_easel_pad_${si}`, rearPadGeo, matIron);
    rearPad.position.set(px, 0.021 * S, L.rearLegZ);
    animGroup.add(rearPad);

    makeStrutBetween(
      `rear_easel_strut_${si}`,
      [px, L.boardCenterY + L.boardH * 0.22, -L.postD * 0.32],
      [px, 0.026 * S, L.rearLegZ],
      [0.024 * S, 0.028 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `rear_easel_tie_${si}`,
      [px, L.footH + L.legH * 0.34, -L.postD * 0.30],
      [px, L.footH + L.legH * 0.34, L.rearLegZ * 0.68],
      0.014 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); footGeo.dispose(); finialGeo.dispose(); rearPadGeo.dispose();

  const lowerRailGeo = makeRoundedBox(L.postX * 2 - 0.02 * S, 0.064 * S, 0.056 * S, 0.010 * S, 1, 2.4);
  const lowerRail = markNamedPart(makeMesh('stand_lower_rail', lowerRailGeo, matTrim));
  lowerRail.position.set(0, L.footH + L.legH * 0.34, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  makeStrutBetween(
    'rear_easel_crossbar',
    [-L.postX, L.boardBottomY + 0.10 * S, L.rearLegZ * 0.56],
    [L.postX, L.boardBottomY + 0.10 * S, L.rearLegZ * 0.56],
    0.018 * S,
    matWood,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Corner Brass Hardware Brackets & Chunky 1.5x Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.016 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.boardW * 0.5 - 0.036 * S);
      const by = L.boardCenterY + sy * (L.boardH * 0.5 - 0.036 * S);
      const brk = makeMesh(`frame_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(bx, by, 0);
      animGroup.add(brk);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`frame_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        rv.position.set(bx, by, sz * (L.boardD * 0.5 + 0.010 * S));
        animGroup.add(rv);
      }
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose();

  // 4. Glossy Vinyl Balloon Grid + Brass Push-Pins
  const rB = L.rBalloon;
  const balloonGeo = makeLatheProfile([
    [0, -L.balloonH * 0.56],
    [rB * 0.22, -L.balloonH * 0.54],
    [rB * 0.11, -L.balloonH * 0.45],
    [rB * 0.52, -L.balloonH * 0.30],
    [rB * 0.88, -L.balloonH * 0.10],
    [rB * 1.00, L.balloonH * 0.10],
    [rB * 0.90, L.balloonH * 0.32],
    [rB * 0.56, L.balloonH * 0.46],
    [0, L.balloonH * 0.52]
  ], 14, [1.0, 1.0, 0.86]);
  const pinGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  const balloonGroup = markNamedPart(makeGroup('balloon_cluster'));
  animGroup.add(balloonGroup);

  const startX = -((L.cols - 1) * L.cellW) * 0.5;
  const startY = L.boardCenterY - ((L.rows - 1) * L.cellH) * 0.5;
  let bIndex = 0;

  for (let row = 0; row < L.rows; row++) {
    for (let col = 0; col < L.cols; col++) {
      bIndex++;
      const bx = startX + col * L.cellW + (rand() - 0.5) * 0.014 * S;
      const by = startY + row * L.cellH + (rand() - 0.5) * 0.014 * S;
      const bz = L.corkFrontZ + rB * 0.86 - 0.012 * S;
      const bMat = balloonMats[(row * 2 + col) % balloonMats.length];

      const balloon = makeMesh(`target_balloon_${bIndex}`, balloonGeo, bMat);
      balloon.position.set(bx, by, bz);
      balloon.rotation.set(
        (rand() - 0.5) * 0.10,
        (rand() - 0.5) * 0.12,
        (rand() - 0.5) * 0.14
      );
      balloonGroup.add(balloon);

      const pin = makeMesh(`balloon_pin_${bIndex}`, pinGeo, matBrass);
      pin.position.set(bx, by + L.balloonH * 0.48, L.corkFrontZ + 0.005 * S);
      balloonGroup.add(pin);
    }
  }
  balloonGeo.dispose(); pinGeo.dispose();

  // 5. Recessed Front Dart Tray, Corbels & Spare + Stuck Carnival Darts
  const shelfGeo = makeRecessedPanel(L.shelfW, L.shelfH, L.shelfD, 0.020 * S, 0.030 * S, 0.008 * S, { upAxis: '+y' });
  const shelfMesh = markNamedPart(makeMesh('dart_shelf_tray', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.shelfCenterY, L.shelfCenterZ);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const corbelGeo = makeBeveledExtrude([
    [0, 0], [0.13 * S, 0], [0.11 * S, -0.045 * S], [0.045 * S, -0.11 * S], [0, -0.13 * S]
  ], 0.036 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
  for (const [ci, sx] of [['l', 1], ['r', -1]]) {
    const corbel = makeMesh(`shelf_corbel_${ci}`, corbelGeo, matWood);
    corbel.position.set(sx * (L.shelfW * 0.36), L.shelfCenterY - L.shelfH * 0.42, L.boardD * 0.5 - 0.008 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  const dartBarrelGeo = makeLatheProfile([
    [0, -0.055 * S], [0.003 * S, -0.020 * S], [0.009 * S, 0.0],
    [0.011 * S, 0.036 * S], [0.007 * S, 0.075 * S], [0.005 * S, 0.115 * S], [0, 0.120 * S]
  ], 10);
  const dartFlightGeo = makeBeveledExtrude([
    [-0.026 * S, 0.078 * S], [0.026 * S, 0.078 * S],
    [0.030 * S, 0.124 * S], [0, 0.138 * S], [-0.030 * S, 0.124 * S]
  ], 0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });

  const makeDartAssembly = (prefix, flightMat, parentNode) => {
    const dg = makeGroup(prefix);
    const barrel = makeMesh(`${prefix}_barrel`, dartBarrelGeo, matBrass);
    dg.add(barrel);
    const finA = makeMesh(`${prefix}_flight_a`, dartFlightGeo, flightMat);
    dg.add(finA);
    const finB = makeMesh(`${prefix}_flight_b`, dartFlightGeo, flightMat);
    finB.rotation.y = Math.PI * 0.5;
    dg.add(finB);
    parentNode.add(dg);
    return dg;
  };

  // 3 spare darts lying inside front tray
  for (const [di, dx, yaw] of [[1, -0.22 * S, 0.08], [2, 0.0, -0.05], [3, 0.22 * S, 0.12]]) {
    const spareDart = makeDartAssembly(`spare_dart_${di}`, balloonMats[di % balloonMats.length], animGroup);
    spareDart.position.set(dx, L.shelfFloorY + 0.012 * S, L.shelfCenterZ);
    spareDart.rotation.set(0, yaw, Math.PI * 0.5);
  }

  // 2 stuck darts embedded in the target board (hero asymmetry)
  const stuckSpecs = [
    [1, L.innerW * 0.24, L.boardCenterY + L.innerH * 0.14, 0.06, -0.08, matBalloonA],
    [2, -L.innerW * 0.30, L.boardCenterY - L.innerH * 0.22, -0.05, 0.07, matBalloonB]
  ];
  for (const [si, sx, sy, rx, ry, fMat] of stuckSpecs) {
    const stuck = makeDartAssembly(`stuck_dart_${si}`, fMat, animGroup);
    stuck.position.set(sx, sy, L.corkFrontZ + 0.032 * S);
    stuck.rotation.set(Math.PI * 0.5 + rx, ry, 0);
  }
  dartBarrelGeo.dispose(); dartFlightGeo.dispose();

  // 6. Optional Carnival Marquee Header & Glowing Bulbs
  if (hasMarquee) {
    const marqueeGroup = markNamedPart(makeGroup('carnival_marquee'));
    animGroup.add(marqueeGroup);

    const hw = L.marqueeW * 0.5;
    const hh = L.marqueeH * 0.5;
    const marqueeGeo = makeBeveledExtrude([
      [-hw, -hh], [hw, -hh], [hw * 0.94, hh * 0.68],
      [hw * 0.45, hh * 1.05], [0, hh * 1.18], [-hw * 0.45, hh * 1.05], [-hw * 0.94, hh * 0.68]
    ], L.marqueeD, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const marqueeMesh = markNamedPart(makeMesh('marquee_sign_body', marqueeGeo, matFrame));
    marqueeMesh.position.set(0, L.marqueeCenterY, 0);
    marqueeGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D9A74A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#B8333E';
      ctx2d.font = '900 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('POP & WIN!', w * 0.5, h * 0.53, w - 56);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('marquee_front_sign', marqueeMesh, matMarqueeDecal, [L.marqueeW * 0.80, L.marqueeH * 0.66], {
      face: '+z',
      offsetUV: [0, -0.010 * S],
      surfaceOffset: 0.0045 * S,
      parent: marqueeGroup
    });

    for (const [mi, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `marquee_support_${mi}`,
        [sx * (L.marqueeW * 0.34), L.boardTopY - 0.018 * S, 0],
        [sx * (L.marqueeW * 0.34), L.marqueeCenterY - hh + 0.018 * S, 0],
        0.020 * S,
        matBrass,
        { embed: 0.016 * S, radialSeg: 8, parent: marqueeGroup }
      );
    }

    const bulbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const bulbSocketGeo = new THREE.CylinderGeometry(0.016 * S, 0.020 * S, 0.016 * S, 8);
    const bulbCount = 7;
    for (let bi = 0; bi < bulbCount; bi++) {
      const u = (bi / (bulbCount - 1)) * 2 - 1;
      const bx = u * hw * 0.82;
      const archLift = (1 - u * u) * hh * 0.28;
      const by = L.marqueeCenterY + hh * 0.82 + archLift;
      const bz = L.marqueeD * 0.5 + 0.014 * S;

      const bSocket = makeMesh(`marquee_bulb_socket_${bi + 1}`, bulbSocketGeo, matBrass);
      bSocket.rotation.x = Math.PI * 0.5;
      bSocket.position.set(bx, by, L.marqueeD * 0.5 + 0.004 * S);
      marqueeGroup.add(bSocket);

      const bulb = makeMesh(`marquee_bulb_${bi + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by, bz);
      marqueeGroup.add(bulb);
    }
    bulbGeo.dispose(); bulbSocketGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('target_center', animGroup, [0, L.boardCenterY, L.corkFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, hasMarquee ? L.marqueeTopY : L.boardTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfFloorY + 0.012 * S, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_balloon_target_stand',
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