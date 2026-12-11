// Asset: chess_rook | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Royal tabletop chess rook with turned pedestal, fluted shaft, hollow battlement crown, and glowing parapet gem.

export const meta = {
  id: 'chess_rook',
  name: 'Royal Chess Rook',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['chess', 'rook', 'boardgame', 'tabletop', 'castle', 'tower', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or placing the chess rook on a board tile'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_marble',
      options: ['ivory_marble', 'obsidian_gold', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    merlonCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasRoyalCrest: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Royal Rook',
      values: { colorway: 'ivory_marble', accentColor: '', towerHeight: 0.46, merlonCount: 6, hasRoyalCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Walnut Rook',
      values: { colorway: 'walnut_brass', accentColor: '', towerHeight: 0.36, merlonCount: 4, hasRoyalCrest: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Citadel',
      values: { colorway: 'obsidian_gold', accentColor: '', towerHeight: 0.58, merlonCount: 8, hasRoyalCrest: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Night Rook',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', towerHeight: 0.48, merlonCount: 6, hasRoyalCrest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Five-Merlon Rook',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', towerHeight: 0.42, merlonCount: 5, hasRoyalCrest: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chess_king',
    'chess_knight',
    'chess_queen',
    'chess_board_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_marble', 'obsidian_gold', 'walnut_brass'], 'ivory_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.36, 0.58, 0.46);
  const merlonCount = clampInt(options.merlonCount, 4, 8, 6);
  const hasRoyalCrest = options.hasRoyalCrest !== undefined ? Boolean(options.hasRoyalCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, merlonCount, hasRoyalCrest, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: hasRoyalCrest ? 'epic' : 'rare'
  });

  const PALETTES = {
    ivory_marble:  { body: '#F2EBD9', trim: '#D9CEB8', metal: '#D4A24C', felt: '#2E6F40', slit: '#3A414A', gem: '#2F6FD6' },
    obsidian_gold: { body: '#2D323B', trim: '#464E5C', metal: '#E6B84C', felt: '#8C2836', slit: '#1A1E24', gem: '#00E5FF' },
    walnut_brass:  { body: '#7C4F2C', trim: '#5B371D', metal: '#C9973E', felt: '#264E3B', slit: '#2B1F16', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_marble;
  const gemHex = resolveHex(accentColor, pal.gem);

  const feltH = 0.012 * S;
  const baseH = 0.095 * S;
  const baseTopY = feltH + baseH;
  const neckH = 0.056 * S;
  const crownH = 0.072 * S;
  const merlonH = 0.052 * S;
  const totalH = towerHeight * S;
  const shaftH = Math.max(0.11 * S, totalH - baseTopY - neckH - crownH - merlonH + 0.010 * S);
  const shaftTopY = baseTopY + shaftH;
  const shaftMidY = baseTopY + shaftH * 0.50;
  const crownBotY = shaftTopY + neckH;
  const crownTopY = crownBotY + crownH;
  const wellFloorY = crownTopY - 0.030 * S;

  const rFelt = 0.118 * S;
  const rBase = 0.132 * S;
  const rShaftBot = 0.088 * S;
  const rShaftTop = 0.068 * S;
  const rShaftMid = (rShaftBot + rShaftTop) * 0.50;
  const rNeck = 0.064 * S;
  const rCrown = 0.098 * S;
  const rWell = rCrown * 0.64;
  const rMerlonRing = rCrown * 0.82;
  const rGem = 0.026 * S;

  const L = strictLayout({
    S, feltH, baseH, baseTopY, shaftH, shaftTopY, shaftMidY,
    neckH, crownBotY, crownH, crownTopY, wellFloorY, merlonH, totalH,
    rFelt, rBase, rShaftBot, rShaftTop, rShaftMid, rNeck, rCrown, rWell, rMerlonRing, rGem
  });

  const bodyMicro = colorway === 'walnut_brass' ? 'wood' : 'stone';
  const matBody = makeMat('mat_rook_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: bodyMicro, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rook_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06, microKind: 'stone'
  });
  const matMetal = makeMat('mat_rook_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_rook_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSlit = makeMat('mat_rook_slit', 'stone_mineral', {
    color: pal.slit, roughness: 0.84, metalness: 0.04, microKind: 'stone'
  });
  const matGem = makeMat('mat_rook_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_marble;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_rook_body) matByName.mat_rook_body.color.set(p.body);
    if (matByName.mat_rook_trim) matByName.mat_rook_trim.color.set(p.trim);
    if (matByName.mat_rook_metal) matByName.mat_rook_metal.color.set(p.metal);
    if (matByName.mat_rook_felt) matByName.mat_rook_felt.color.set(p.felt);
    if (matByName.mat_rook_slit) matByName.mat_rook_slit.color.set(p.slit);
    if (matByName.mat_rook_gem) {
      matByName.mat_rook_gem.color.set(gHex);
      setDayEmissive(matByName.mat_rook_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_rook_gem, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(24, 16);

  // 1. Weighted Felt Cushion Base
  const feltGeo = makeLatheProfile([
    [0, 0], [L.rFelt, 0], [L.rFelt * 1.02, L.feltH * 0.55], [L.rFelt * 0.96, L.feltH], [0, L.feltH]
  ], segLathe);
  animGroup.add(markNamedPart(makeMesh('rook_felt_base', feltGeo, matFelt)));
  feltGeo.dispose();

  // 2. Stepped Staunton Pedestal Base
  const baseGeo = makeLatheProfile([
    [0, L.feltH - 0.002 * S],
    [L.rBase * 0.94, L.feltH - 0.002 * S],
    [L.rBase, L.feltH + L.baseH * 0.16],
    [L.rBase * 0.97, L.feltH + L.baseH * 0.34],
    [L.rBase * 0.84, L.feltH + L.baseH * 0.48],
    [L.rBase * 0.88, L.feltH + L.baseH * 0.64],
    [L.rBase * 0.74, L.feltH + L.baseH * 0.84],
    [L.rShaftBot * 1.04, L.baseTopY],
    [0, L.baseTopY]
  ], segLathe);
  animGroup.add(markNamedPart(makeMesh('rook_pedestal_base', baseGeo, matBody)));
  baseGeo.dispose();

  // 3. Gilded Brass Pedestal Collar Ring
  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.78, L.feltH + L.baseH * 0.42],
    [L.rBase * 0.93, L.feltH + L.baseH * 0.47],
    [L.rBase * 0.93, L.feltH + L.baseH * 0.62],
    [L.rBase * 0.78, L.feltH + L.baseH * 0.67]
  ], segLathe));
  animGroup.add(markNamedPart(makeMesh('rook_base_trim_ring', baseRingGeo, matMetal)));
  baseRingGeo.dispose();

  // 4. Tapered Tower Shaft
  const shaftGeo = makeLatheProfile([
    [0, L.baseTopY - 0.006 * S],
    [L.rShaftBot, L.baseTopY - 0.006 * S],
    [L.rShaftBot * 0.95, L.baseTopY + L.shaftH * 0.28],
    [L.rShaftMid, L.shaftMidY],
    [L.rShaftTop * 1.04, L.baseTopY + L.shaftH * 0.78],
    [L.rShaftTop, L.shaftTopY + 0.004 * S],
    [0, L.shaftTopY + 0.004 * S]
  ], segLathe);
  animGroup.add(markNamedPart(makeMesh('rook_tower_shaft', shaftGeo, matBody)));
  shaftGeo.dispose();

  // 5. Four Chamfered Masonry Buttress Ribs (Diagonal 45/135/225/315 deg)
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const cx = Math.sin(ang);
    const cz = Math.cos(ang);
    const ribPts = [
      [cx * (L.rShaftBot - 0.003 * S), L.baseTopY - 0.004 * S, cz * (L.rShaftBot - 0.003 * S)],
      [cx * (L.rShaftMid - 0.002 * S), L.shaftMidY, cz * (L.rShaftMid - 0.002 * S)],
      [cx * (L.rShaftTop - 0.003 * S), L.shaftTopY + 0.003 * S, cz * (L.rShaftTop - 0.003 * S)]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.015 * S, 0.012 * S, 0.010 * S], 8, 6, { profile: 'd_trim' }));
    animGroup.add(makeMesh(`rook_buttress_${i + 1}`, ribGeo, matTrim));
    ribGeo.dispose();
  }

  // 6. Recessed Castle Arrow-Slit Embrasures
  const slitFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.shaftH * 0.34, 0.016 * S, 0.004 * S, 1, 2.5));
  const slitCoreGeo = makeRoundedBox(0.012 * S, L.shaftH * 0.24, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    if (i === 0 && hasRoyalCrest) continue;
    const ang = i * Math.PI * 0.5;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const frame = makeMesh(`rook_arrow_frame_${i + 1}`, slitFrameGeo, matTrim);
    frame.position.set(sx * (L.rShaftMid - 0.002 * S), L.shaftMidY, sz * (L.rShaftMid - 0.002 * S));
    frame.rotation.y = ang;
    animGroup.add(frame);

    const core = makeMesh(`rook_arrow_slit_${i + 1}`, slitCoreGeo, matSlit);
    core.position.set(sx * (L.rShaftMid + 0.005 * S), L.shaftMidY, sz * (L.rShaftMid + 0.005 * S));
    core.rotation.y = ang;
    animGroup.add(core);
  }
  slitFrameGeo.dispose();
  slitCoreGeo.dispose();

  // 7. Flared Neck Corbel Collar & Metallic Neck Band
  const neckGeo = makeLatheProfile([
    [0, L.shaftTopY - 0.004 * S],
    [L.rNeck * 1.05, L.shaftTopY - 0.004 * S],
    [L.rNeck * 1.18, L.shaftTopY + L.neckH * 0.26],
    [L.rNeck * 1.08, L.shaftTopY + L.neckH * 0.48],
    [L.rCrown * 0.88, L.shaftTopY + L.neckH * 0.78],
    [L.rCrown * 0.98, L.crownBotY + 0.004 * S],
    [0, L.crownBotY + 0.004 * S]
  ], segLathe);
  animGroup.add(markNamedPart(makeMesh('rook_neck_collar', neckGeo, matBody)));
  neckGeo.dispose();

  const neckBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 1.04, L.shaftTopY + L.neckH * 0.14],
    [L.rNeck * 1.24, L.shaftTopY + L.neckH * 0.20],
    [L.rNeck * 1.24, L.shaftTopY + L.neckH * 0.36],
    [L.rNeck * 1.04, L.shaftTopY + L.neckH * 0.42]
  ], segLathe));
  animGroup.add(markNamedPart(makeMesh('rook_neck_band', neckBandGeo, matMetal)));
  neckBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`rook_collar_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(Math.sin(ang) * L.rNeck * 1.24, L.shaftTopY + L.neckH * 0.28, Math.cos(ang) * L.rNeck * 1.24);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 8. Hollow Recessed Battlement Crown Drum
  const crownGeo = makeLatheProfile([
    [0, L.crownBotY - 0.004 * S],
    [L.rCrown * 0.96, L.crownBotY - 0.004 * S],
    [L.rCrown, L.crownBotY + L.crownH * 0.18],
    [L.rCrown, L.crownTopY - 0.008 * S],
    [L.rCrown * 0.95, L.crownTopY],
    [L.rWell * 1.06, L.crownTopY],
    [L.rWell, L.crownTopY - 0.008 * S],
    [L.rWell, L.wellFloorY],
    [0, L.wellFloorY]
  ], segLathe);
  animGroup.add(markNamedPart(makeMesh('rook_crown_drum', crownGeo, matBody)));
  crownGeo.dispose();

  // 9. Recessed Parapet Core Bezel & Faceted Beacon Gem (core_pivot)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.wellFloorY - 0.003 * S],
    [L.rGem * 1.48, L.wellFloorY - 0.003 * S],
    [L.rGem * 1.56, L.wellFloorY + 0.012 * S],
    [L.rGem * 1.05, L.wellFloorY + 0.014 * S],
    [L.rGem * 0.95, L.wellFloorY + 0.004 * S],
    [0, L.wellFloorY + 0.004 * S]
  ], 16));
  animGroup.add(markNamedPart(makeMesh('rook_crown_bezel', bezelGeo, matMetal)));
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wellFloorY + L.rGem * 0.85, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('rook_crown_gem', gemGeo, matGem, false));
  corePivot.add(gemMesh);
  gemGeo.dispose();

  // 10. Sculpted Crenellation Merlons & Chamfered Capstones
  const merlonW = Math.min(0.056 * S, (2 * Math.PI * L.rMerlonRing / merlonCount) * 0.54);
  const merlonD = 0.032 * S;
  const capH = 0.012 * S;
  const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH, merlonD, 0.005 * S, { segments: 1, smoothness: 2.3, taper: 0.94 }));
  const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.008 * S, capH, merlonD + 0.008 * S, 0.003 * S, 1, 2.5));

  for (let i = 0; i < merlonCount; i++) {
    const ang = (i / merlonCount) * Math.PI * 2;
    const mx = Math.sin(ang) * L.rMerlonRing;
    const mz = Math.cos(ang) * L.rMerlonRing;
    const merlon = makeMesh(`rook_merlon_${i + 1}`, merlonGeo, matBody);
    merlon.position.set(mx, L.crownTopY + L.merlonH * 0.5 - 0.010 * S, mz);
    merlon.rotation.y = ang;
    animGroup.add(merlon);

    const cap = makeMesh(`rook_merlon_cap_${i + 1}`, merlonCapGeo, matMetal);
    cap.position.set(mx, L.crownTopY + L.merlonH - 0.010 * S + capH * 0.42, mz);
    cap.rotation.y = ang;
    animGroup.add(cap);
  }
  merlonGeo.dispose();
  merlonCapGeo.dispose();

  // 11. Optional Royal Heraldic Crest, Waist Band & Decal
  if (hasRoyalCrest) {
    const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rShaftMid * 0.96, L.shaftMidY - 0.014 * S],
      [L.rShaftMid * 1.07, L.shaftMidY - 0.009 * S],
      [L.rShaftMid * 1.07, L.shaftMidY + 0.009 * S],
      [L.rShaftMid * 0.96, L.shaftMidY + 0.014 * S]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('rook_waist_band', waistGeo, matMetal)));
    waistGeo.dispose();

    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.036 * S, 0.044 * S], [0.036 * S, 0.044 * S],
      [0.034 * S, -0.014 * S], [0, -0.048 * S], [-0.034 * S, -0.014 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const shieldMesh = markNamedPart(makeMesh('rook_royal_shield', shieldGeo, matMetal));
    shieldMesh.position.set(0, L.shaftMidY, L.rShaftMid + 0.004 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_rook_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E2A3A';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.14, h * 0.10);
      ctx2d.lineTo(w * 0.86, h * 0.10);
      ctx2d.lineTo(w * 0.82, h * 0.62);
      ctx2d.lineTo(w * 0.50, h * 0.90);
      ctx2d.lineTo(w * 0.18, h * 0.62);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5D06B';
      ctx2d.fillRect(w * 0.34, h * 0.36, w * 0.32, h * 0.32);
      ctx2d.fillRect(w * 0.31, h * 0.24, w * 0.10, h * 0.14);
      ctx2d.fillRect(w * 0.45, h * 0.24, w * 0.10, h * 0.14);
      ctx2d.fillRect(w * 0.59, h * 0.24, w * 0.10, h * 0.14);
      ctx2d.fillStyle = '#1E2A3A';
      ctx2d.fillRect(w * 0.46, h * 0.48, w * 0.08, h * 0.16);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });

    mountSurfaceDecal('rook_crest_decal', shieldMesh, matCrestDecal, [0.056 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const rearBadge = makeMesh('rook_rear_badge', rearBadgeGeo, matMetal);
    rearBadge.position.set(0, L.shaftMidY + L.shaftH * 0.28, -(L.rShaftTop + 0.006 * S));
    rearBadge.rotation.z = Math.PI * 0.25;
    animGroup.add(rearBadge);
    rearBadgeGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_chess_rook',
    type: 'capsule',
    axis: 'y',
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