// Asset: ouija_spirit_board | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Mystic wooden spirit board with recessed inlaid playfield, 512px arcane alphabet decal,
// articulated teardrop viewing planchette, brass corner hardware, and optional ritual candles.

export const meta = {
  id: 'ouija_spirit_board',
  name: 'Mystic Ouija Spirit Board',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_prop', 'mystic_oracle', 'customizable_colorway'],
  sceneTags: ['ouija', 'boardgame', 'spirit_board', 'planchette', 'mystic', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup grip anchor for carrying or inspecting the spirit board',
    top_stack: 'Upper center of the gliding planchette for small mystic tokens or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_mahogany',
      options: ['antique_mahogany', 'ebony_silver', 'ivory_celestial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.64,
      step: 0.02
    },
    hasRitualCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    planchetteShift: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Mahogany Board',
      values: { colorway: 'antique_mahogany', accentColor: '', boardWidth: 0.56, hasRitualCandles: true, planchetteShift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Ivory Spirit Board',
      values: { colorway: 'ivory_celestial', accentColor: '', boardWidth: 0.44, hasRitualCandles: false, planchetteShift: -0.6, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Seance Board',
      values: { colorway: 'ebony_silver', accentColor: '', boardWidth: 0.64, hasRitualCandles: true, planchetteShift: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Seance Glow',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', boardWidth: 0.58, hasRitualCandles: true, planchetteShift: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Mahogany Oracle',
      values: { colorway: 'antique_mahogany', accentColor: '#FF3B6B', boardWidth: 0.52, hasRitualCandles: false, planchetteShift: -0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tarot_card_deck',
    'crystal_scrying_orb',
    'brass_seance_candelabra',
    'antique_wooden_chess_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_mahogany', 'ebony_silver', 'ivory_celestial'], 'antique_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.44, 0.64, 0.56);
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const planchetteShift = clamp(options.planchetteShift, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasRitualCandles, planchetteShift, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags,
    rarity: 'epic'
  });

  const PALETTES = {
    antique_mahogany: {
      wood: '#6E3B26',
      inlay: '#DFC59B',
      velvet: '#5C1E2E',
      metal: '#D4A24C',
      wax: '#F5E8CE',
      glow: '#FF9E2C',
      ink: '#3A2112',
      decalBg: '#E6CFA8'
    },
    ebony_silver: {
      wood: '#2B2D36',
      inlay: '#474C5C',
      velvet: '#2A2246',
      metal: '#B8C4D0',
      wax: '#D9D4E8',
      glow: '#00E5FF',
      ink: '#EAE6F8',
      decalBg: '#3A3E4E'
    },
    ivory_celestial: {
      wood: '#9C7853',
      inlay: '#F2E7D0',
      velvet: '#2F4D75',
      metal: '#E2B659',
      wax: '#FFF6E5',
      glow: '#FF3B6B',
      ink: '#3D2E1E',
      decalBg: '#F6ECD8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = boardW * 0.68;
  const boardH = 0.032 * S;
  const footH = 0.018 * S;
  const frameBorder = 0.028 * S;
  const recessDepth = 0.007 * S;
  const innerW = boardW - frameBorder * 2.08;
  const innerD = boardD - frameBorder * 2.08;
  const boardTopY = footH + boardH;
  const inlayH = 0.006 * S;
  const playfieldTopY = boardTopY - recessDepth + inlayH - 0.001 * S;
  const rFoot = 0.022 * S;
  const planchetteW = 0.112 * S;
  const planchetteD = 0.142 * S;
  const planchetteH = 0.016 * S;
  const planchetteLegH = 0.013 * S;
  const rLens = 0.024 * S;
  const planchetteSlideMax = Math.max(0.036 * S, innerW * 0.28 - planchetteW * 0.5);
  const rSaucer = 0.025 * S;
  const rCandle = 0.015 * S;
  const candleH = 0.056 * S;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, frameBorder, recessDepth,
    innerW, innerD, boardTopY, inlayH, playfieldTopY, rFoot,
    planchetteW, planchetteD, planchetteH, planchetteLegH, rLens,
    planchetteSlideMax, rSaucer, rCandle, candleH
  });

  const matWood = makeMat('mat_ouija_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matInlay = makeMat('mat_ouija_inlay', 'primary_surface', {
    color: pal.inlay, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_ouija_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_ouija_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_ouija_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matWick = makeMat('mat_ouija_wick', 'secondary_trim', {
    color: '#2A2624', roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_ouija_lens', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_ouija_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBoardDecal = makeCanvasDecal('mat_ouija_board_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    for (const [cx, cy] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    // Top-left Sun emblem
    const sunX = 76;
    const sunY = 66;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.lineWidth = 2;
    for (let r = 0; r < 12; r++) {
      const a = (r / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(sunX + Math.cos(a) * 14, sunY + Math.sin(a) * 14);
      ctx2d.lineTo(sunX + Math.cos(a) * 24, sunY + Math.sin(a) * 24);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(sunX, sunY, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    // Top-right Crescent Moon emblem
    const moonX = w - 76;
    const moonY = 66;
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(moonX, moonY, 16, 0.35 * Math.PI, 1.65 * Math.PI);
    ctx2d.arc(moonX + 7, moonY, 12, 1.55 * Math.PI, 0.45 * Math.PI, true);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    // YES / NO headers
    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('YES', 152, 68, 86);
    ctx2d.fillText('NO', w - 152, 68, 86);

    // Upper arc A-M
    const row1 = 'ABCDEFGHIJKLM';
    ctx2d.font = 'bold 24px Georgia, serif';
    for (let i = 0; i < row1.length; i++) {
      const u = i / (row1.length - 1);
      const ang = -0.62 + u * 1.24;
      const lx = w * 0.5 + Math.sin(ang) * 290;
      const ly = 360 - Math.cos(ang) * 212;
      ctx2d.save();
      ctx2d.translate(lx, ly);
      ctx2d.rotate(ang * 0.72);
      ctx2d.fillText(row1[i], 0, 0, 26);
      ctx2d.restore();
    }

    // Lower arc N-Z
    const row2 = 'NOPQRSTUVWXYZ';
    for (let i = 0; i < row2.length; i++) {
      const u = i / (row2.length - 1);
      const ang = -0.58 + u * 1.16;
      const lx = w * 0.5 + Math.sin(ang) * 265;
      const ly = 408 - Math.cos(ang) * 195;
      ctx2d.save();
      ctx2d.translate(lx, ly);
      ctx2d.rotate(ang * 0.68);
      ctx2d.fillText(row2[i], 0, 0, 26);
      ctx2d.restore();
    }

    // Numbers row
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.fillText('1  2  3  4  5  6  7  8  9  0', w * 0.5, 278, w - 100);

    // GOOD BYE banner
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.5 - 106, 312, 212, 34);
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('GOOD BYE', w * 0.5, 329, 190);
  }, {
    width: 512,
    height: 384,
    roughness: 0.58,
    metalness: 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ouija_wood) matByName.mat_ouija_wood.color.set(p.wood);
    if (matByName.mat_ouija_inlay) matByName.mat_ouija_inlay.color.set(p.inlay);
    if (matByName.mat_ouija_velvet) matByName.mat_ouija_velvet.color.set(p.velvet);
    if (matByName.mat_ouija_metal) matByName.mat_ouija_metal.color.set(p.metal);
    if (matByName.mat_ouija_wax) matByName.mat_ouija_wax.color.set(p.wax);
    if (matByName.mat_ouija_glow) {
      matByName.mat_ouija_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ouija_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_ouija_glow, gHex, 1.45);
    }
    if (matByName.mat_ouija_board_decal) {
      setDayEmissive(matByName.mat_ouija_board_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_ouija_board_decal, gHex, 0.65);
    }
  });

  // 1. Primary Recessed Spirit Board Frame
  const frameGeo = makeRecessedPanel(
    L.boardW, L.boardH, L.boardD,
    L.frameBorder, L.recessDepth, 0.007 * S,
    { upAxis: '+y' }
  );
  const frameMesh = markNamedPart(makeMesh('ouija_board_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // 2. Recessed Playfield Inlay Slab + 512px Alphabet Decal
  const inlayGeo = makeRoundedBox(L.innerW, L.inlayH, L.innerD, 0.002 * S, 1, 2.5);
  const inlayMesh = markNamedPart(makeMesh('ouija_playfield_inlay', inlayGeo, matInlay));
  inlayMesh.position.set(0, L.playfieldTopY - L.inlayH * 0.5, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  mountSurfaceDecal('ouija_board_decal', inlayMesh, matBoardDecal, [L.innerW * 0.96, L.innerD * 0.96], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 3. Secondary Hardware: 4 Turned Brass Bun Feet, 4 Corner Brackets & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.82, L.footH],
    [L.rFoot * 0.68, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 14));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0], [0.056 * S, 0], [0.056 * S, 0.016 * S],
      [0.018 * S, 0.018 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
    ],
    L.boardH + 0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  const corners = [
    ['fl', 1, 1, Math.PI],
    ['fr', -1, 1, Math.PI * 0.5],
    ['bl', 1, -1, -Math.PI * 0.5],
    ['br', -1, -1, 0]
  ];
  for (const [tag, sx, sz, rotY] of corners) {
    const foot = makeMesh(`board_foot_${tag}`, footGeo, matMetal);
    foot.position.set(sx * (L.boardW * 0.5 - 0.048 * S), 0, sz * (L.boardD * 0.5 - 0.048 * S));
    animGroup.add(foot);

    const bracket = makeMesh(`board_corner_${tag}`, cornerBracketGeo, matMetal);
    bracket.position.set(sx * (L.boardW * 0.5 + 0.002 * S), L.footH - 0.004 * S, sz * (L.boardD * 0.5 + 0.002 * S));
    bracket.rotation.y = rotY;
    animGroup.add(bracket);

    for (const [ri, rxOff, rzOff] of [[1, 0.016 * S, 0.042 * S], [2, 0.042 * S, 0.016 * S]]) {
      const riv = makeMesh(`board_rivet_${tag}_${ri}`, rivetGeo, matMetal);
      riv.position.set(
        sx * (L.boardW * 0.5 - rxOff),
        L.boardTopY + 0.0035 * S,
        sz * (L.boardD * 0.5 - rzOff)
      );
      animGroup.add(riv);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // Side velvet grip inlays & rear brass maker's clasp (back-3/4 polish)
  const gripGeo = makeRoundedBox(0.010 * S, L.boardH * 0.52, L.boardD * 0.36, 0.003 * S, 1, 2.4);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const grip = makeMesh(`board_side_grip_${sideTag}`, gripGeo, matVelvet);
    grip.position.set(sx * (L.boardW * 0.5 + 0.002 * S), L.footH + L.boardH * 0.5, 0);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.boardH * 0.62, 0.009 * S, 0.003 * S, 1, 2.6));
  const rearPlaque = markNamedPart(makeMesh('board_rear_plaque', rearPlaqueGeo, matMetal));
  rearPlaque.position.set(0, L.footH + L.boardH * 0.5, -(L.boardD * 0.5 + 0.002 * S));
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const claspRing = makeMesh('board_rear_clasp', new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 8, 14), matMetal);
  claspRing.position.set(0, L.footH + L.boardH * 0.5, -(L.boardD * 0.5 + 0.008 * S));
  animGroup.add(claspRing);

  // 4. Articulated Gliding Teardrop Planchette (Zeroed Rest Pose + Offset Sink)
  const planchettePivot = markNamedPart(mountPivotAtLocal('planchette_pivot', animGroup, [0, L.playfieldTopY, 0.018 * S], {
    role: 'planchette_glide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    limitsMeters: { x: [-L.planchetteSlideMax, L.planchetteSlideMax] },
    slideAxis: [1, 0, 0],
    defaultOpenRatio: (planchetteShift + 1) * 0.5
  }));
  const planchetteOffset = makeOffsetGroup(planchettePivot, 'planchette_offset', {
    rot: [0, planchetteShift * 0.30, 0],
    pos: [planchetteShift * L.planchetteSlideMax, 0, -Math.abs(planchetteShift) * 0.022 * S]
  });

  // Teardrop / heart planchette silhouette with true hollow circular lens aperture
  const teardropPts = [];
  const tdSegs = 20;
  for (let i = 0; i < tdSegs; i++) {
    const t = (i / tdSegs) * Math.PI * 2;
    const px = Math.sin(t) * (L.planchetteW * 0.5) * (1 - 0.34 * Math.max(0, Math.cos(t)));
    const pz = Math.cos(t) * (L.planchetteD * 0.5) + 0.008 * S * Math.cos(2 * t);
    teardropPts.push([px, pz]);
  }
  const holePts = [];
  const holeSegs = 16;
  const lensCenterZ = 0.012 * S;
  for (let i = holeSegs - 1; i >= 0; i--) {
    const t = (i / holeSegs) * Math.PI * 2;
    holePts.push([Math.cos(t) * L.rLens, lensCenterZ + Math.sin(t) * L.rLens]);
  }

  const planchetteGeo = makeBeveledExtrude(teardropPts, L.planchetteH, 0.004 * S, {
    axis: 'y',
    bevelSegments: 2,
    holes: [holePts]
  });
  const planchetteMesh = markNamedPart(makeMesh('planchette_body', planchetteGeo, matWood));
  planchetteMesh.position.set(0, L.planchetteLegH, 0);
  planchetteOffset.add(planchetteMesh);
  planchetteGeo.dispose();

  // Planchette Brass Viewing Bezel
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLens * 0.94, L.planchetteLegH + L.planchetteH * 0.3],
    [L.rLens * 1.24, L.planchetteLegH + L.planchetteH * 0.3],
    [L.rLens * 1.24, L.planchetteLegH + L.planchetteH + 0.004 * S],
    [L.rLens * 0.94, L.planchetteLegH + L.planchetteH + 0.004 * S],
    [L.rLens * 0.94, L.planchetteLegH + L.planchetteH * 0.3]
  ], 18));
  const bezelMesh = markNamedPart(makeMesh('planchette_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(0, 0, lensCenterZ);
  planchetteOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Planchette Crystal Lens Disc
  const lensGeo = makeLatheProfile([
    [0, L.planchetteLegH + L.planchetteH * 0.45],
    [L.rLens * 0.96, L.planchetteLegH + L.planchetteH * 0.45],
    [L.rLens * 0.96, L.planchetteLegH + L.planchetteH * 0.78],
    [0, L.planchetteLegH + L.planchetteH * 0.95]
  ], 16);
  const lensMesh = markNamedPart(makeMesh('planchette_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, 0, lensCenterZ);
  planchetteOffset.add(lensMesh);
  lensGeo.dispose();

  // Planchette Brass Pointer Tip (+Z) & Glowing Mystic Gem (-Z lobe)
  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0], [0.012 * S, 0], [0, 0.026 * S]],
    0.007 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const pointerMesh = makeMesh('planchette_pointer', pointerGeo, matMetal);
  pointerMesh.position.set(0, L.planchetteLegH + L.planchetteH * 0.45, L.planchetteD * 0.44);
  planchetteOffset.add(pointerMesh);
  pointerGeo.dispose();

  const pGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const pGem = makeMesh('planchette_mystic_gem', pGemGeo, matGlow, false);
  pGem.position.set(0, L.planchetteLegH + L.planchetteH + 0.005 * S, -L.planchetteD * 0.28);
  pGem.scale.set(1.0, 0.65, 1.0);
  planchetteOffset.add(pGem);
  pGemGeo.dispose();

  // 3 Turned Brass Glide Legs resting flush at local y = 0
  const legGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.0065 * S, 0],
    [0.0075 * S, L.planchetteLegH * 0.4],
    [0.0050 * S, L.planchetteLegH + 0.004 * S],
    [0, L.planchetteLegH + 0.004 * S]
  ], 10));
  const legCoords = [
    [1, 0, L.planchetteD * 0.34],
    [2, -L.planchetteW * 0.30, -L.planchetteD * 0.28],
    [3, L.planchetteW * 0.30, -L.planchetteD * 0.28]
  ];
  for (const [li, lx, lz] of legCoords) {
    const leg = makeMesh(`planchette_leg_${li}`, legGeo, matMetal);
    leg.position.set(lx, 0, lz);
    planchetteOffset.add(leg);
  }
  legGeo.dispose();

  // 5. Optional Ritual Candles & Asymmetric Scrying Crystal (structure knob)
  if (hasRitualCandles) {
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.78, 0],
      [L.rSaucer, 0.007 * S],
      [L.rSaucer * 0.88, 0.009 * S],
      [L.rCandle * 1.08, 0.004 * S],
      [0, 0.004 * S]
    ], 14));
    const candleGeo = makeLatheProfile([
      [0, 0.003 * S],
      [L.rCandle, 0.003 * S],
      [L.rCandle * 0.96, L.candleH * 0.82],
      [L.rCandle * 1.06, L.candleH * 0.94],
      [L.rCandle * 0.72, L.candleH],
      [0, L.candleH * 0.94]
    ], 12);
    const wickGeo = new THREE.CylinderGeometry(0.0018 * S, 0.0022 * S, 0.009 * S, 6);
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.0065 * S, 0.006 * S],
      [0.0048 * S, 0.014 * S],
      [0, 0.024 * S]
    ], 10);

    const candlePositions = [
      ['l', L.boardW * 0.5 - 0.036 * S, -(L.boardD * 0.5 - 0.036 * S), 1.0],
      ['r', -(L.boardW * 0.5 - 0.036 * S), -(L.boardD * 0.5 - 0.036 * S), 0.84]
    ];
    for (const [cTag, cx, cz, hScale] of candlePositions) {
      const tilt = (rand() - 0.5) * 0.05;
      const saucer = markNamedPart(makeMesh(`ritual_saucer_${cTag}`, saucerGeo, matMetal));
      saucer.position.set(cx, L.boardTopY - 0.001 * S, cz);
      animGroup.add(saucer);

      const pillar = makeMesh(`ritual_candle_${cTag}`, candleGeo, matWax);
      pillar.position.set(cx, L.boardTopY + 0.002 * S, cz);
      pillar.scale.set(1.0, hScale, 1.0);
      pillar.rotation.z = tilt;
      animGroup.add(pillar);

      const topY = L.boardTopY + 0.002 * S + L.candleH * hScale;
      const wick = makeMesh(`ritual_wick_${cTag}`, wickGeo, matWick);
      wick.position.set(cx - Math.sin(tilt) * L.candleH * hScale, topY + 0.003 * S, cz);
      animGroup.add(wick);

      const flame = makeMesh(`ritual_flame_${cTag}`, flameGeo, matGlow, false);
      flame.position.set(cx - Math.sin(tilt) * L.candleH * hScale, topY + 0.005 * S, cz);
      animGroup.add(flame);
    }
    saucerGeo.dispose();
    candleGeo.dispose();
    wickGeo.dispose();
    flameGeo.dispose();

    // Asymmetric front-left mystic crystal cluster in brass cradle
    const cryX = L.boardW * 0.5 - 0.036 * S;
    const cryZ = L.boardD * 0.5 - 0.036 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.020 * S, 0.008 * S],
      [0.014 * S, 0.010 * S],
      [0, 0.005 * S]
    ], 10));
    const cradle = makeMesh('ritual_crystal_cradle', cradleGeo, matMetal);
    cradle.position.set(cryX, L.boardTopY - 0.001 * S, cryZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const shardMain = markNamedPart(makeMesh('ritual_crystal_main', shardGeo, matGlow, false));
    shardMain.position.set(cryX, L.boardTopY + 0.019 * S, cryZ);
    shardMain.scale.set(0.75, 1.55, 0.75);
    shardMain.rotation.set(0.12, 0.4, -0.15);
    animGroup.add(shardMain);

    const shardSide = makeMesh('ritual_crystal_side', shardGeo, matGlow, false);
    shardSide.position.set(cryX - 0.009 * S, L.boardTopY + 0.013 * S, cryZ + 0.006 * S);
    shardSide.scale.set(0.55, 1.05, 0.55);
    shardSide.rotation.set(-0.22, 1.1, 0.32);
    animGroup.add(shardSide);
    shardGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.boardH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', planchetteOffset, [0, L.planchetteLegH + L.planchetteH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_ouija_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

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