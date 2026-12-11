// Asset: sliding_geometric_pillar | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sliding geometric monolith obstacle on a recessed dual-rail track with prismatic X-slide rig.
// 4-view stylized vinyl geometry with tiered octagonal collars, tactile decals, and day/night core.

export const meta = {
  id: 'sliding_geometric_pillar',
  name: 'Sliding Geometric Pillar',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sliding_obstacle', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'pillar', 'geometric', 'sliding', 'puzzle', 'monolith'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the sliding pillar crown for stacking beacons, pickups, or hazards',
    interior_socket: 'Center of the recessed track channel for trigger runes or pressure plates',
    slot_1: 'Top of the left end-bumper stop for indicator lamps or small props',
    slot_2: 'Top of the right end-bumper stop for indicator lamps or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marble_brass',
      options: ['marble_brass', 'obsidian_cyan', 'terracotta_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.25,
      max: 2.55,
      step: 0.15
    },
    tierBands: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    slideOffset: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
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
      label: 'Marble & Brass Monolith',
      values: { colorway: 'marble_brass', accentColor: '', pillarHeight: 1.85, tierBands: 2, slideOffset: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Blocker',
      values: { colorway: 'terracotta_gold', accentColor: '', pillarHeight: 1.25, tierBands: 1, slideOffset: -0.6, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tri-Tier Obelisk',
      values: { colorway: 'marble_brass', accentColor: '', pillarHeight: 2.55, tierBands: 3, slideOffset: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Obsidian Pulse',
      values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', pillarHeight: 2.00, tierBands: 3, slideOffset: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Shifted Amber Sentinel',
      values: { colorway: 'terracotta_gold', accentColor: '#FF9E2C', pillarHeight: 1.55, tierBands: 1, slideOffset: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rotating_bumper_spinner',
    'pressure_plate_switch',
    'spring_bounce_pad',
    'finish_line_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marble_brass', 'obsidian_cyan', 'terracotta_gold'], 'marble_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 1.25, 2.55, 1.85);
  const tierBands = clampInt(options.tierBands, 1, 3, 2);
  const slideOffset = clamp(options.slideOffset, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, tierBands, slideOffset, nightMode, scale: scaleVal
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
    marble_brass:    { stone: '#E6E1D6', track: '#6E7580', metal: '#D4A24C', iron: '#3A414A', rubber: '#2E333B', core: '#00E5FF' },
    obsidian_cyan:   { stone: '#383F4C', track: '#272C36', metal: '#B8C4D0', iron: '#232830', rubber: '#1C2026', core: '#00E5FF' },
    terracotta_gold: { stone: '#C66B47', track: '#5C5552', metal: '#E2AF4A', iron: '#423935', rubber: '#332C2A', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.marble_brass;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const trackW = 2.24 * S;
  const trackH = 0.18 * S;
  const trackD = 0.88 * S;
  const trackBorder = 0.11 * S;
  const recessD = 0.09 * S;
  const channelFloorY = trackH - recessD;
  const bumperW = 0.17 * S;
  const bumperH = 0.28 * S;
  const bumperX = trackW * 0.5 - bumperW * 0.5;
  const rRail = 0.022 * S;
  const railZ = 0.22 * S;
  const railY = channelFloorY + 0.044 * S;
  const pillarW = 0.62 * S;
  const pillarD = 0.62 * S;
  const sledW = pillarW + 0.06 * S;
  const sledD = pillarD + 0.04 * S;
  const sledBottomY = 0.072 * S;
  const sledH = 0.088 * S;
  const sledTopY = sledBottomY + sledH;
  const slideHalfSpan = (trackW * 0.5 - bumperW - 0.028 * S) - sledW * 0.5 - 0.022 * S;
  const plinthH = 0.14 * S;
  const capitalH = 0.15 * S;
  const shaftH = Math.max(0.56 * S, pillarHeight * S - trackH - sledH - plinthH - capitalH);
  const shaftBotY = sledTopY + plinthH - 0.014 * S;
  const shaftTopY = shaftBotY + shaftH;
  const capitalTopY = shaftTopY + capitalH - 0.014 * S;
  const crownProngH = 0.20 * S;
  const crownCoreY = capitalTopY + 0.115 * S;
  const crownTopY = capitalTopY + crownProngH;

  const L = strictLayout({
    S, trackW, trackH, trackD, trackBorder, recessD, channelFloorY,
    bumperW, bumperH, bumperX, rRail, railZ, railY,
    pillarW, pillarD, sledW, sledD, sledBottomY, sledH, sledTopY,
    slideHalfSpan, plinthH, capitalH, shaftH, shaftBotY, shaftTopY,
    capitalTopY, crownProngH, crownCoreY, crownTopY, tierBands
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.84, metalness: 0.02, weathering: weatherVal
  });
  const matTrack = makeMat('mat_track_stone', 'stone_mineral', {
    color: pal.track, roughness: 0.88, metalness: 0.02, weathering: weatherVal
  });
  const matMetal = makeMat('mat_pillar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_track_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCore = makeMat('mat_pillar_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.16,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marble_brass;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_track_stone) matByName.mat_track_stone.color.set(p.track);
    if (matByName.mat_pillar_metal) matByName.mat_pillar_metal.color.set(p.metal);
    if (matByName.mat_track_iron) matByName.mat_track_iron.color.set(p.iron);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_pillar_core) {
      matByName.mat_pillar_core.color.set(cHex);
      setDayEmissive(matByName.mat_pillar_core, cHex, 0.22);
      setNightEmissive(matByName.mat_pillar_core, cHex, 1.45);
    }
  });

  // --- Track Base & Dual Guide Rails (Stationary on animGroup) ---
  const trackBaseGeo = makeRecessedPanel(L.trackW, L.trackH, L.trackD, L.trackBorder, L.recessD, 0.018 * S, { upAxis: '+y' });
  const trackBaseMesh = markNamedPart(makeMesh('track_base', trackBaseGeo, matTrack));
  trackBaseMesh.position.set(0, L.trackH * 0.5, 0);
  animGroup.add(trackBaseMesh);
  trackBaseGeo.dispose();

  for (const [rIdx, sz] of [[1, -1], [2, 1]]) {
    makeStrutBetween(
      `track_guide_rail_${rIdx}`,
      [-L.bumperX, L.railY, sz * L.railZ],
      [L.bumperX, L.railY, sz * L.railZ],
      L.rRail,
      matIron,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW, L.bumperH, L.trackD - 0.03 * S, 0.022 * S, 2, smoothVal, 0.94));
  const padGeo = makeRoundedBox(0.032 * S, L.bumperH * 0.56, L.trackD * 0.58, 0.008 * S, 1, 2.4);
  const lampGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.024 * S, 8);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const bumper = markNamedPart(makeMesh(`track_bumper_${sideTag}`, bumperGeo, matIron));
    bumper.position.set(sx * L.bumperX, L.bumperH * 0.5, 0);
    animGroup.add(bumper);

    const pad = makeMesh(`track_pad_${sideTag}`, padGeo, matRubber);
    pad.position.set(sx * (L.bumperX - L.bumperW * 0.5 - 0.010 * S), L.bumperH * 0.52, 0);
    animGroup.add(pad);

    const lamp = makeMesh(`track_lamp_${sideTag}`, lampGeo, matCore, false);
    lamp.position.set(sx * L.bumperX, L.bumperH + 0.022 * S, 0);
    animGroup.add(lamp);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`track_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.trackW * 0.5 - 0.048 * S), L.trackH + 0.006 * S, sz * (L.trackD * 0.5 - 0.052 * S));
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose(); padGeo.dispose(); lampGeo.dispose(); boltGeo.dispose();

  // Track Apron Directional Chevron Decals (Front +Z and Back -Z)
  const matTrackDecal = makeCanvasDecal('mat_track_chevron_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6B84C';
    for (const cx of [w * 0.22, w * 0.34]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + 18, h * 0.22);
      ctx2d.lineTo(cx, h * 0.5);
      ctx2d.lineTo(cx + 18, h * 0.78);
      ctx2d.lineTo(cx + 32, h * 0.78);
      ctx2d.lineTo(cx + 14, h * 0.5);
      ctx2d.lineTo(cx + 32, h * 0.22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    for (const cx of [w * 0.66, w * 0.78]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 18, h * 0.22);
      ctx2d.lineTo(cx, h * 0.5);
      ctx2d.lineTo(cx - 18, h * 0.78);
      ctx2d.lineTo(cx - 32, h * 0.78);
      ctx2d.lineTo(cx - 14, h * 0.5);
      ctx2d.lineTo(cx - 32, h * 0.22);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('track_front_chevron', trackBaseMesh, matTrackDecal, [0.88 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('track_back_chevron', trackBaseMesh, matTrackDecal, [0.88 * S, 0.11 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Prismatic Slide Pivot & Zeroed Offset Group ---
  const pillarSlidePivot = markNamedPart(mountPivotAtLocal('pillar_slide_pivot', animGroup, [0, L.channelFloorY, 0], {
    role: 'pillar_slide',
    kind: 'prismatic_slide',
    rotationMode: 'linear',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.slideHalfSpan, L.slideHalfSpan] },
    defaultOpenRatio: (slideOffset + 1.0) * 0.5
  }));
  const slideX = slideOffset * L.slideHalfSpan;
  const pillarSlideOffset = makeOffsetGroup(pillarSlidePivot, 'pillar_slide_offset', { rot: [0, 0, 0], pos: [slideX, 0, 0] });

  // Sled Carriage & Rail Bogie Shoes
  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledD, 0.016 * S, 2, smoothVal));
  const sledMesh = markNamedPart(makeMesh('pillar_sled', sledGeo, matIron));
  sledMesh.position.set(0, L.sledBottomY + L.sledH * 0.5, 0);
  pillarSlideOffset.add(sledMesh);
  sledGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`sled_shoe_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matMetal);
      shoe.position.set(sx * (L.sledW * 0.34), 0.044 * S, sz * L.railZ);
      pillarSlideOffset.add(shoe);
    }
  }
  shoeGeo.dispose();

  // Asymmetric Side Locking Clasp (+X focal accent on sled)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.16 * S, 0.010 * S, 1, 2.8));
  const claspMesh = markNamedPart(makeMesh('sled_lock_clasp', claspGeo, matMetal));
  claspMesh.position.set(L.sledW * 0.5 + 0.012 * S, L.sledBottomY + L.sledH * 0.52, 0.08 * S);
  pillarSlideOffset.add(claspMesh);
  claspGeo.dispose();

  // Lower Plinth Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.96, L.plinthH, L.pillarD * 0.96, 0.022 * S, 2, smoothVal, 0.92));
  const plinthMesh = markNamedPart(makeMesh('pillar_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.sledTopY + L.plinthH * 0.5 - 0.012 * S, 0);
  pillarSlideOffset.add(plinthMesh);
  plinthGeo.dispose();

  // Primary Tapered Geometric Shaft
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.80, L.shaftH, L.pillarD * 0.80, 0.028 * S, 2, smoothVal, 0.88));
  const shaftMesh = markNamedPart(makeMesh('pillar_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  pillarSlideOffset.add(shaftMesh);
  shaftGeo.dispose();

  // Octagonal Geometric Tier Bands & Corner Facet Ribs (Controlled by tierBands structure knob)
  const octPts = [];
  const rOct = L.pillarW * 0.48;
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI / 4);
    octPts.push([Math.cos(a) * rOct, Math.sin(a) * rOct]);
  }
  const tierCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.064 * S, 0.012 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const glowBandPts = octPts.map(([px, py]) => [px * 0.94, py * 0.94]);
  const glowBandGeo = makeBeveledExtrude(glowBandPts, 0.022 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.14 * S, 0.058 * S, 0.010 * S, 1, 2.8));

  for (let t = 0; t < L.tierBands; t++) {
    const frac = (t + 1) / (L.tierBands + 1);
    const bandY = L.shaftBotY + L.shaftH * frac;
    const taperAtY = 1.0 - 0.11 * frac;

    const collar = markNamedPart(makeMesh(`pillar_tier_collar_${t + 1}`, tierCollarGeo, matMetal));
    collar.position.set(0, bandY, 0);
    collar.scale.set(taperAtY, 1, taperAtY);
    pillarSlideOffset.add(collar);

    const glowBand = makeMesh(`pillar_glow_band_${t + 1}`, glowBandGeo, matCore, false);
    glowBand.position.set(0, bandY + 0.044 * S, 0);
    glowBand.scale.set(taperAtY, 1, taperAtY);
    pillarSlideOffset.add(glowBand);

    const cornerOff = L.pillarW * 0.375 * taperAtY;
    for (const [cIdx, [sx, sz]] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].entries()) {
      const rib = makeMesh(`pillar_tier_${t + 1}_rib_${cIdx + 1}`, cornerRibGeo, matIron);
      rib.position.set(sx * cornerOff, bandY, sz * cornerOff);
      rib.rotation.y = Math.PI * 0.25;
      pillarSlideOffset.add(rib);
    }
  }
  tierCollarGeo.dispose(); glowBandGeo.dispose(); cornerRibGeo.dispose();

  // Pillar Geometric Glyph Decals on Front (+Z) and Back (-Z) Faces
  const matGlyphDecal = makeCanvasDecal('mat_pillar_glyph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.10);
    ctx2d.lineTo(w * 0.84, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.90);
    ctx2d.lineTo(w * 0.16, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.26);
    ctx2d.lineTo(w * 0.70, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.74);
    ctx2d.lineTo(w * 0.30, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });

  const glyphSize = Math.min(L.pillarW * 0.44, L.shaftH * 0.34);
  mountSurfaceDecal('pillar_front_glyph', shaftMesh, matGlyphDecal, [glyphSize, glyphSize], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: pillarSlideOffset
  });
  mountSurfaceDecal('pillar_back_glyph', shaftMesh, matGlyphDecal, [glyphSize, glyphSize], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: pillarSlideOffset
  });

  // Flared Capital & Crown Medallion
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.86, L.capitalH, L.pillarD * 0.86, 0.022 * S, 2, smoothVal, 1.12));
  const capitalMesh = markNamedPart(makeMesh('pillar_capital', capitalGeo, matStone));
  capitalMesh.position.set(0, L.shaftTopY + L.capitalH * 0.5 - 0.014 * S, 0);
  pillarSlideOffset.add(capitalMesh);
  capitalGeo.dispose();

  const matTopMedallion = makeCanvasDecal('mat_pillar_top_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6E1D6';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

  mountSurfaceDecal('pillar_top_medallion', capitalMesh, matTopMedallion, [L.pillarW * 0.54, L.pillarW * 0.54], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: pillarSlideOffset
  });

  // 4 Sculpted Crown Cradle Prongs
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.crownProngH, 0.082 * S, 0.014 * S, 2, smoothVal, 0.65));
  const prongOff = L.pillarW * 0.30;
  for (const [pIdx, [sx, sz]] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].entries()) {
    const prong = makeMesh(`pillar_crown_prong_${pIdx + 1}`, prongGeo, matMetal);
    prong.position.set(sx * prongOff, L.capitalTopY + L.crownProngH * 0.5 - 0.016 * S, sz * prongOff);
    prong.rotation.y = Math.PI * 0.25;
    pillarSlideOffset.add(prong);
  }
  prongGeo.dispose();

  // Energy Core Node (Standard core_pivot with idle spin/bob)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pillarSlideOffset, [0, L.crownCoreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.8 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('pillar_energy_core', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(0.85, 1.25, 0.85);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const gimbalRingGeo = new THREE.TorusGeometry(0.155 * S, 0.014 * S, 8, 18);
  const gimbalRing = makeMesh('pillar_core_gimbal', gimbalRingGeo, matMetal);
  gimbalRing.rotation.x = Math.PI * 0.38;
  corePivot.add(gimbalRing);
  gimbalRingGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', pillarSlideOffset, [0, L.crownTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.channelFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bumperX, L.bumperH + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.bumperX, L.bumperH + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(trackBaseMesh, {
    name: 'col_track_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([sledMesh, plinthMesh, shaftMesh, capitalMesh], {
    name: 'col_pillar_body',
    type: 'box',
    parentNode: pillarSlideOffset,
    layer: 'mechanism'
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