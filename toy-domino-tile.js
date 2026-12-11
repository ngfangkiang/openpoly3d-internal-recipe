// Asset: toy_domino_tile | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Vinyl Chibi Tabletop Domino Tile

export const meta = {
  id: 'toy_domino_tile',
  name: 'Toy Domino Tile',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_piece', 'customizable_colorway'],
  sceneTags: ['domino', 'toy', 'boardgame', 'tile', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip point for picking up or placing the domino tile',
    top_stack: 'Top edge of the domino tile for stacking small tabletop tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'wooden_toy', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    pipPair: {
      type: 'select',
      group: 'structure',
      default: 'double_six',
      options: ['double_six', 'five_three', 'four_two', 'double_one']
    },
    hasDisplayStand: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Double-Six',
      values: { colorway: 'classic_ivory', accentColor: '', tileHeight: 0.42, pipPair: 'double_six', hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wooden Double-One',
      values: { colorway: 'wooden_toy', accentColor: '', tileHeight: 0.32, pipPair: 'double_one', hasDisplayStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Artisanal Five-Three',
      values: { colorway: 'wooden_toy', accentColor: '#D4A24C', tileHeight: 0.56, pipPair: 'five_three', hasDisplayStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Arcade Four-Two',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', tileHeight: 0.44, pipPair: 'four_two', hasDisplayStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Ruby Five-Three',
      values: { colorway: 'classic_ivory', accentColor: '#FF3B6B', tileHeight: 0.48, pipPair: 'five_three', hasDisplayStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'polyhedral_game_dice',
    'wooden_chess_king',
    'boardgame_token_stack',
    'tabletop_card_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'wooden_toy', 'neon_arcade'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileHeight = clamp(options.tileHeight, 0.32, 0.56, 0.42);
  const pipPair = pick(options.pipPair, ['double_six', 'five_three', 'four_two', 'double_one'], 'double_six');
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tileHeight, pipPair, hasDisplayStand, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_ivory: {
      body: '#F7EFE0',
      face: '#FFF9ED',
      trim: '#D4A24C',
      pip: '#2A313D',
      core: '#C93B4B',
      grip: '#525964',
      stand: '#8B5A32',
      felt: '#2E6F40'
    },
    wooden_toy: {
      body: '#B87D4B',
      face: '#D7A876',
      trim: '#E0AE52',
      pip: '#3A2618',
      core: '#2F6FD6',
      grip: '#5A3A22',
      stand: '#6E4726',
      felt: '#8E2F3B'
    },
    neon_arcade: {
      body: '#2C3444',
      face: '#384256',
      trim: '#B8C4D0',
      pip: '#00E5FF',
      core: '#FF3B6B',
      grip: '#1E232D',
      stand: '#242A36',
      felt: '#3E2C5E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const pipHex = resolveHex(accentColor, pal.pip);
  const coreHex = resolveHex(accentColor, pal.core);

  const PIP_MAPS = {
    double_six: { top: 6, bot: 6, label: 'DOUBLE SIX' },
    five_three: { top: 5, bot: 3, label: 'FIVE • THREE' },
    four_two: { top: 4, bot: 2, label: 'FOUR • TWO' },
    double_one: { top: 1, bot: 1, label: 'DOUBLE ONE' }
  };
  const pipCfg = PIP_MAPS[pipPair] || PIP_MAPS.double_six;

  const PIP_COORDS = {
    1: [[0, 0]],
    2: [[-1, 1], [1, -1]],
    3: [[-1, 1], [0, 0], [1, -1]],
    4: [[-1, 1], [1, 1], [-1, -1], [1, -1]],
    5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]],
    6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]]
  };

  const S = scaleVal;
  const tileH = tileHeight * S;
  const tileW = tileH * 0.54;
  const tileD = tileH * 0.22;
  const footH = hasDisplayStand ? 0.012 * S : 0;
  const standH = hasDisplayStand ? 0.052 * S : 0;
  const standW = tileW + 0.064 * S;
  const standD = tileD + 0.076 * S;
  const tileBaseY = hasDisplayStand ? (footH + standH - 0.014 * S) : 0;
  const tileCenterY = tileBaseY + tileH * 0.5;
  const bezelD = 0.018 * S;
  const bezelRecess = 0.007 * S;
  const bezelCenterZ = tileD * 0.5 + 0.005 * S;
  const frontFaceZ = bezelCenterZ + bezelD * 0.5 - bezelRecess;
  const rPip = tileW * 0.078;
  const rSpinner = tileW * 0.095;
  const rMedallion = tileW * 0.29;
  const halfCenterOffset = tileH * 0.215;
  const pipStepX = tileW * 0.22;
  const pipStepY = tileH * 0.112;

  const L = strictLayout({
    S, tileH, tileW, tileD, footH, standH, standW, standD,
    tileBaseY, tileCenterY, bezelD, bezelRecess, bezelCenterZ, frontFaceZ,
    rPip, rSpinner, rMedallion, halfCenterOffset, pipStepX, pipStepY
  });

  const bodyRough = colorway === 'wooden_toy' ? 0.68 : 0.44;
  const matBody = makeMat('mat_domino_body', 'primary_surface', {
    color: pal.body,
    roughness: bodyRough,
    metalness: 0.03,
    aoMode: 'warm',
    microKind: colorway === 'wooden_toy' ? 'wood' : 'rubber'
  });
  const matFace = makeMat('mat_domino_face', 'secondary_trim', {
    color: pal.face,
    roughness: colorway === 'wooden_toy' ? 0.64 : 0.40,
    metalness: 0.03,
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_domino_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPip = makeMat('mat_domino_pip', 'emissive_core', {
    color: pipHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pipHex,
    emissiveIntensity: nightMode ? 0.95 : 0.0,
    dayEmissive: pipHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pipHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_domino_spinner_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matGrip = makeMat('mat_domino_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matStand = makeMat('mat_domino_stand', 'wood_natural', {
    color: pal.stand,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matFelt = makeMat('mat_domino_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const pHex = rHex(applied.accentColor, p.pip);
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_domino_body) matByName.mat_domino_body.color.set(p.body);
    if (matByName.mat_domino_face) matByName.mat_domino_face.color.set(p.face);
    if (matByName.mat_domino_brass) matByName.mat_domino_brass.color.set(p.trim);
    if (matByName.mat_domino_grip) matByName.mat_domino_grip.color.set(p.grip);
    if (matByName.mat_domino_stand) matByName.mat_domino_stand.color.set(p.stand);
    if (matByName.mat_domino_felt) matByName.mat_domino_felt.color.set(p.felt);
    if (matByName.mat_domino_pip) {
      matByName.mat_domino_pip.color.set(pHex);
      setDayEmissive(matByName.mat_domino_pip, pHex, 0.0);
      setNightEmissive(matByName.mat_domino_pip, pHex, 0.95);
    }
    if (matByName.mat_domino_spinner_core) {
      matByName.mat_domino_spinner_core.color.set(cHex);
      setDayEmissive(matByName.mat_domino_spinner_core, cHex, 0.12);
      setNightEmissive(matByName.mat_domino_spinner_core, cHex, 1.35);
    }
  });

  // Primary domino slab (G2 rounded vinyl silhouette)
  const bodyGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.022 * S, { segments: 3, smoothness: 2.35 });
  const bodyMesh = markNamedPart(makeMesh('domino_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.tileCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Front recessed bezel frame (+Z)
  const frontBezelGeo = makeRecessedPanel(
    L.tileW * 0.88, L.tileH * 0.90, L.bezelD,
    0.015 * S, L.bezelRecess, 0.004 * S,
    { upAxis: '+z' }
  );
  const frontBezel = markNamedPart(makeMesh('domino_front_bezel', frontBezelGeo, matFace));
  frontBezel.position.set(0, L.tileCenterY, L.bezelCenterZ);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  // Center brass divider bar
  const dividerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.tileW * 0.76, 0.017 * S, 0.014 * S, 0.005 * S, 1, 2.5)
  );
  const dividerMesh = markNamedPart(makeMesh('domino_center_divider', dividerGeo, matTrim));
  dividerMesh.position.set(0, L.tileCenterY, L.frontFaceZ + 0.004 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // Central spinner rivet (core_pivot energy core)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tileCenterY, L.frontFaceZ + 0.009 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 12, spinAxis: 'z' }
  }));

  const spinnerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S], [L.rSpinner, -0.004 * S], [L.rSpinner * 1.06, 0.004 * S],
    [L.rSpinner * 0.76, 0.008 * S], [0, 0.008 * S]
  ], 16));
  const spinnerRing = makeMesh('domino_spinner_ring', spinnerRingGeo, matTrim);
  spinnerRing.rotation.x = Math.PI * 0.5;
  corePivot.add(spinnerRing);
  spinnerRingGeo.dispose();

  const spinnerCoreGeo = makeLatheProfile([
    [0, 0.003 * S], [L.rSpinner * 0.64, 0.003 * S], [L.rSpinner * 0.54, 0.012 * S], [0, 0.015 * S]
  ], 14);
  const spinnerCore = markNamedPart(makeMesh('domino_spinner_core', spinnerCoreGeo, matCore, false));
  spinnerCore.rotation.x = Math.PI * 0.5;
  corePivot.add(spinnerCore);
  spinnerCoreGeo.dispose();

  // 3D recessed pip collars + glossy domed beads
  const pipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.003 * S], [L.rPip * 1.18, -0.003 * S], [L.rPip * 1.22, 0.003 * S],
    [L.rPip * 0.92, 0.005 * S], [0, 0.005 * S]
  ], 12));
  const pipBeadGeo = new THREE.SphereGeometry(L.rPip, 10, 8);

  const halves = [
    { tag: 'top', count: pipCfg.top, centerY: L.tileCenterY + L.halfCenterOffset },
    { tag: 'bot', count: pipCfg.bot, centerY: L.tileCenterY - L.halfCenterOffset }
  ];
  for (const half of halves) {
    const coords = PIP_COORDS[half.count] || PIP_COORDS[1];
    for (const [idx, [gx, gy]] of coords.entries()) {
      const px = gx * L.pipStepX;
      const py = half.centerY + gy * L.pipStepY;

      const collar = makeMesh(`domino_pip_collar_${half.tag}_${idx + 1}`, pipCollarGeo, matTrim);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(px, py, L.frontFaceZ + 0.002 * S);
      animGroup.add(collar);

      const bead = makeMesh(`domino_pip_${half.tag}_${idx + 1}`, pipBeadGeo, matPip, false);
      bead.scale.set(1.0, 1.0, 0.56);
      bead.position.set(px, py, L.frontFaceZ + 0.005 * S);
      animGroup.add(bead);
    }
  }
  pipCollarGeo.dispose();
  pipBeadGeo.dispose();

  // Chunky brass corner guards (4 corners)
  const cornerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.032 * S, 0.032 * S, L.tileD * 0.84, 0.007 * S, 1, 2.8)
  );
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`domino_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matTrim);
      cap.position.set(
        sx * (L.tileW * 0.5 - 0.011 * S),
        L.tileCenterY + sy * (L.tileH * 0.5 - 0.011 * S),
        0
      );
      animGroup.add(cap);
    }
  }
  cornerGeo.dispose();

  // Tactile side grip strips (±X) and top inlay bar (+Y) for 4-view polish
  const sideGripGeo = makeRoundedBox(0.012 * S, L.tileH * 0.46, L.tileD * 0.48, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`domino_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matGrip);
    grip.position.set(sx * (L.tileW * 0.5 + 0.002 * S), L.tileCenterY, 0);
    animGroup.add(grip);
  }
  sideGripGeo.dispose();

  const topInlayGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.tileW * 0.52, 0.010 * S, L.tileD * 0.36, 0.003 * S, 1, 2.5)
  );
  const topInlay = makeMesh('domino_top_inlay', topInlayGeo, matTrim);
  topInlay.position.set(0, L.tileBaseY + L.tileH + 0.001 * S, 0);
  animGroup.add(topInlay);
  topInlayGeo.dispose();

  // Back-3/4 decorative medallion plinth + circular crest decal (-Z)
  const backMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S], [L.rMedallion, -0.005 * S], [L.rMedallion * 0.94, 0.006 * S], [0, 0.006 * S]
  ], 20));
  const backMedallion = markNamedPart(makeMesh('domino_back_medallion', backMedallionGeo, matTrim));
  backMedallion.rotation.x = -Math.PI * 0.5;
  backMedallion.position.set(0, L.tileCenterY, -L.tileD * 0.5 - 0.001 * S);
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const matBackCrest = makeCanvasDecal('mat_domino_back_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B3240';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r * 0.56 : r * 0.24;
      const x = cx + Math.cos(ang) * rad;
      const y = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  const backDecalDiam = L.rMedallion * 1.72;
  mountSurfaceDecal('domino_back_crest_decal', backMedallion, matBackCrest, [backDecalDiam, backDecalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backBarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.tileW * 0.62, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5)
  );
  for (const [bTag, by] of [['top', L.tileCenterY + L.tileH * 0.34], ['bot', L.tileCenterY - L.tileH * 0.34]]) {
    const bar = makeMesh(`domino_back_inlay_${bTag}`, backBarGeo, matTrim);
    bar.position.set(0, by, -L.tileD * 0.5 - 0.002 * S);
    animGroup.add(bar);
  }
  backBarGeo.dispose();

  // Optional sculpted tabletop display stand
  let standMesh = null;
  if (hasDisplayStand) {
    const standGeo = makeRecessedPanel(
      L.standW, L.standH, L.standD,
      0.024 * S, 0.020 * S, 0.009 * S,
      { upAxis: '+y' }
    );
    standMesh = markNamedPart(makeMesh('domino_display_stand', standGeo, matStand));
    standMesh.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(standMesh);
    standGeo.dispose();

    const feltGeo = makeRoundedBox(L.standW - 0.056 * S, 0.008 * S, L.standD - 0.056 * S, 0.002 * S, 1, 2.2);
    const feltMesh = makeMesh('stand_felt_liner', feltGeo, matFelt);
    feltMesh.position.set(0, L.footH + L.standH - 0.016 * S, 0);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.004 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
        foot.position.set(
          sx * (L.standW * 0.5 - 0.028 * S),
          L.footH * 0.5,
          sz * (L.standD * 0.5 - 0.028 * S)
        );
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cheekPts = [
      [-L.standD * 0.36, 0],
      [L.standD * 0.36, 0],
      [L.standD * 0.24, 0.052 * S],
      [-L.standD * 0.24, 0.052 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(cheekPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 })
    );
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`stand_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
      cheek.position.set(sx * (L.tileW * 0.5 + 0.012 * S), L.footH + L.standH - 0.006 * S, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.standW * 0.54, L.standH * 0.58, 0.010 * S, 0.003 * S, 1, 2.4)
    );
    const plaque = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matTrim));
    plaque.position.set(0, L.footH + L.standH * 0.48, L.standD * 0.5 + 0.002 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2116';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pipCfg.label, w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });

    mountSurfaceDecal('stand_plaque_decal', plaque, matPlaqueDecal, [L.standW * 0.46, L.standH * 0.44], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Standard sockets & analytical colliders
  addSocket('pickup_center', animGroup, [0, L.tileCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.tileBaseY + L.tileH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_domino_tile',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });
  if (standMesh) {
    addAutoCollider(standMesh, {
      name: 'col_domino_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}