// Asset: giant_pink_rubber | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized oversized pink school rubber eraser with sliding paper sleeve and stationery accents.

export const meta = {
  id: 'giant_pink_rubber',
  name: 'Giant Pink Rubber',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_slide', 'climbable_prop', 'customizable_colorway'],
  sceneTags: ['eraser', 'rubber', 'pink', 'stationery', 'giant', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat surface of the giant pink rubber for stacking collectibles or mini props',
    slot_1: 'Front-left floor zone for pickups or status markers',
    slot_2: 'Front-right floor zone for companion stationery props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pink',
      options: ['classic_pink', 'pastel_berry', 'neon_bubblegum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rubberLength: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 1.95,
      step: 0.05
    },
    hasStationeryCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sleeveSlide: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Pink Rubber',
      values: { colorway: 'classic_pink', accentColor: '', rubberLength: 1.50, hasStationeryCluster: true, sleeveSlide: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Rubber',
      values: { colorway: 'pastel_berry', accentColor: '', rubberLength: 1.15, hasStationeryCluster: false, sleeveSlide: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo Classroom Rubber',
      values: { colorway: 'classic_pink', accentColor: '', rubberLength: 1.90, hasStationeryCluster: true, sleeveSlide: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Arcade Rubber',
      values: { colorway: 'neon_bubblegum', accentColor: '#00E5FF', rubberLength: 1.55, hasStationeryCluster: true, sleeveSlide: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Clean Studio Rubber',
      values: { colorway: 'pastel_berry', accentColor: '#FF9E2C', rubberLength: 1.70, hasStationeryCluster: false, sleeveSlide: 0.85, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'giant_yellow_pencil',
    'oversized_wooden_ruler',
    'jumbo_pencil_sharpener',
    'giant_spiral_notebook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pink', 'pastel_berry', 'neon_bubblegum'], 'classic_pink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rubberLength = clamp(options.rubberLength, 1.10, 1.95, 1.50);
  const hasStationeryCluster = options.hasStationeryCluster !== undefined ? Boolean(options.hasStationeryCluster) : true;
  const sleeveSlide = clamp(options.sleeveSlide, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rubberLength, hasStationeryCluster, sleeveSlide, nightMode, scale: scaleVal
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
    classic_pink:   { rubber: '#F279A1', worn: '#F8A9C4', sleeve: '#FFF6E5', band: '#2F5FA8', brass: '#D4A24C', chrome: '#B8C4D0', graphite: '#3A414A', wood: '#D99B52', gem: '#FF3B6B' },
    pastel_berry:   { rubber: '#E88CB8', worn: '#F5B8D6', sleeve: '#F4F1FA', band: '#6E4C9E', brass: '#D4A24C', chrome: '#C0CAD4', graphite: '#424854', wood: '#CFA063', gem: '#FF9E2C' },
    neon_bubblegum: { rubber: '#FF5E9C', worn: '#FF97BF', sleeve: '#252B3B', band: '#00C2D1', brass: '#E2B454', chrome: '#C8D4E0', graphite: '#2E3440', wood: '#D49248', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pink;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bodyLen = rubberLength * S;
  const bodyH = 0.36 * S;
  const bodyD = 0.68 * S;
  const bodyBevel = 0.028 * S;
  const slantDx = 0.14 * S;
  const totalH = bodyH + bodyBevel * 2;
  const totalD = bodyD + bodyBevel * 2;
  const sleeveW = bodyLen * 0.44;
  const sleeveGap = 0.014 * S;
  const sleeveThick = 0.022 * S;
  const sleeveOuterH = totalH + (sleeveGap + sleeveThick) * 2;
  const sleeveOuterD = totalD + (sleeveGap + sleeveThick) * 2;
  const sleeveCenterY = totalH * 0.5 + sleeveThick * 0.5;
  const maxSlide = Math.max(0.08 * S, bodyLen * 0.22 - slantDx * 0.35);
  const slideOffsetX = (sleeveSlide - 0.5) * 2 * maxSlide;
  const rGem = 0.032 * S;
  const rClip = 0.014 * S;
  const rPencil = 0.036 * S;

  const L = strictLayout({
    S, bodyLen, bodyH, bodyD, bodyBevel, slantDx, totalH, totalD,
    sleeveW, sleeveGap, sleeveThick, sleeveOuterH, sleeveOuterD, sleeveCenterY,
    maxSlide, slideOffsetX, rGem, rClip, rPencil
  });

  const matRubber = makeMat('mat_rubber_pink', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matRubberWorn = makeMat('mat_rubber_worn', 'secondary_trim', {
    color: pal.worn,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'warm'
  });
  const matSleeve = makeMat('mat_sleeve_card', 'cloth_accent', {
    color: pal.sleeve,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    aoMode: 'warm'
  });
  const matSleeveBand = makeMat('mat_sleeve_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.54,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_chrome_clip', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGraphite = makeMat('mat_graphite_tip', 'stone_mineral', {
    color: pal.graphite,
    roughness: 0.42,
    metalness: 0.28
  });
  const matWood = makeMat('mat_pencil_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matGem = makeMat('mat_rubber_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pink;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_rubber_pink) matByName.mat_rubber_pink.color.set(p.rubber);
    if (matByName.mat_rubber_worn) matByName.mat_rubber_worn.color.set(p.worn);
    if (matByName.mat_sleeve_card) matByName.mat_sleeve_card.color.set(p.sleeve);
    if (matByName.mat_sleeve_band) matByName.mat_sleeve_band.color.set(p.band);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_chrome_clip) matByName.mat_chrome_clip.color.set(p.chrome);
    if (matByName.mat_graphite_tip) matByName.mat_graphite_tip.color.set(p.graphite);
    if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.wood);
    if (matByName.mat_rubber_gem) {
      matByName.mat_rubber_gem.color.set(gHex);
      setDayEmissive(matByName.mat_rubber_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_rubber_gem, gHex, 1.35);
    }
  });

  // Primary Silhouette: Beveled Parallelogram Pink Rubber Block
  const halfLen = L.bodyLen * 0.5;
  const eraserProfile = [
    [-halfLen, 0],
    [halfLen - L.slantDx, 0],
    [halfLen, L.bodyH],
    [-halfLen + L.slantDx, L.bodyH]
  ];
  const bodyGeo = makeBeveledExtrude(eraserProfile, L.bodyD, L.bodyBevel, {
    axis: 'z',
    cornerRadius: 0.042 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    smoothBevel: true
  });
  const bodyMesh = markNamedPart(makeMesh('rubber_body', bodyGeo, matRubber));
  bodyMesh.position.set(0, L.bodyBevel + L.sleeveThick * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Slanted End Wear-Caps (left & right rubbed edges for tactile depth)
  const slantAngle = Math.atan2(L.slantDx, L.bodyH);
  const slantLen = Math.hypot(L.slantDx, L.bodyH) * 0.72;
  const wearCapGeo = makeRoundedBox(0.022 * S, slantLen, L.bodyD * 0.84, 0.008 * S, 2, 2.3);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const cap = markNamedPart(makeMesh(`rubber_wear_tip_${sideTag}`, wearCapGeo, matRubberWorn));
    const midX = sx * (halfLen - L.slantDx * 0.5) + sx * (L.bodyBevel * 0.82);
    cap.position.set(midX, L.bodyBevel + L.sleeveThick * 0.5 + L.bodyH * 0.5, 0);
    cap.rotation.z = -slantAngle;
    animGroup.add(cap);
  }
  wearCapGeo.dispose();

  // Top-Surface Tactile Rib Flutes on Exposed Shoulders (enhances top_down view)
  const fluteGeo = makeRoundedBox(L.bodyLen * 0.16, 0.014 * S, 0.042 * S, 0.006 * S, 1, 2.4);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    for (const [rzIdx, rz] of [[1, -0.18 * S], [2, 0.0], [3, 0.18 * S]]) {
      const flute = makeMesh(`rubber_shoulder_flute_${sideTag}_${rzIdx}`, fluteGeo, matRubberWorn);
      flute.position.set(sx * (halfLen - L.slantDx * 0.65 - L.bodyLen * 0.10), L.totalH + L.sleeveThick * 0.5 - 0.003 * S, rz);
      animGroup.add(flute);
    }
  }
  fluteGeo.dispose();

  // Secondary Articulated Structure: Sliding Paper Sleeve (Prismatic Slide)
  const sleevePivot = markNamedPart(mountPivotAtLocal('drawer_sleeve_pivot', animGroup, [0, L.sleeveCenterY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    limitsMeters: { x: [-L.maxSlide, L.maxSlide] },
    defaultOpenRatio: sleeveSlide
  }));
  const sleeveOffset = makeOffsetGroup(sleevePivot, 'sleeve_slide_offset', { rot: [0, 0, 0], pos: [L.slideOffsetX, 0, 0] });

  const sleeveTopBotGeo = makeRoundedBox(L.sleeveW, L.sleeveThick, L.sleeveOuterD, 0.008 * S, 2, 2.4);
  const sleeveTop = markNamedPart(makeMesh('sleeve_top', sleeveTopBotGeo, matSleeve));
  sleeveTop.position.set(0, L.totalH * 0.5 + L.sleeveGap + L.sleeveThick * 0.5, 0);
  sleeveOffset.add(sleeveTop);

  const sleeveBot = markNamedPart(makeMesh('sleeve_bottom', sleeveTopBotGeo, matSleeve));
  sleeveBot.position.set(0, -(L.totalH * 0.5 + L.sleeveGap + L.sleeveThick * 0.5), 0);
  sleeveOffset.add(sleeveBot);
  sleeveTopBotGeo.dispose();

  const sleeveWallH = L.totalH + L.sleeveGap * 2;
  const sleeveWallGeo = makeRoundedBox(L.sleeveW, sleeveWallH, L.sleeveThick, 0.008 * S, 2, 2.4);
  const sleeveFront = markNamedPart(makeMesh('sleeve_front', sleeveWallGeo, matSleeve));
  sleeveFront.position.set(0, 0, L.totalD * 0.5 + L.sleeveGap + L.sleeveThick * 0.5);
  sleeveOffset.add(sleeveFront);

  const sleeveBack = markNamedPart(makeMesh('sleeve_back', sleeveWallGeo, matSleeve));
  sleeveBack.position.set(0, 0, -(L.totalD * 0.5 + L.sleeveGap + L.sleeveThick * 0.5));
  sleeveOffset.add(sleeveBack);
  sleeveWallGeo.dispose();

  // Accent Edge Trim Bands on Both Ends of the Sleeve (Zero Coplanar Overlap: stepped +0.008*S)
  const trimBandGeo = makeRoundedBox(0.044 * S, L.sleeveOuterH + 0.012 * S, L.sleeveOuterD + 0.012 * S, 0.010 * S, 2, 2.4);
  const trimPanelHGeo = makeRoundedBox(0.046 * S, 0.024 * S, L.sleeveOuterD + 0.016 * S, 0.007 * S, 1, 2.5);
  const trimPanelVGeo = makeRoundedBox(0.046 * S, L.sleeveOuterH + 0.014 * S, 0.024 * S, 0.007 * S, 1, 2.5);
  for (const [eTag, sx] of [['l', -1], ['r', 1]]) {
    const bx = sx * (L.sleeveW * 0.5 - 0.028 * S);
    for (const [syTag, sy] of [['t', 1], ['b', -1]]) {
      const hTrim = makeMesh(`sleeve_trim_h_${eTag}_${syTag}`, trimPanelHGeo, matSleeveBand);
      hTrim.position.set(bx, sy * (L.sleeveOuterH * 0.5 + 0.003 * S), 0);
      sleeveOffset.add(hTrim);
    }
    for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
      const vTrim = makeMesh(`sleeve_trim_v_${eTag}_${szTag}`, trimPanelVGeo, matSleeveBand);
      vTrim.position.set(bx, 0, sz * (L.sleeveOuterD * 0.5 + 0.003 * S));
      sleeveOffset.add(vTrim);
    }
  }
  trimBandGeo.dispose();
  trimPanelHGeo.dispose();
  trimPanelVGeo.dispose();

  // Brass Corner Staples / Rivets + Tactile Grip Bars (Front & Back)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const gripRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.sleeveOuterH * 0.52, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
    const faceZ = sz * (L.sleeveOuterD * 0.5 + 0.006 * S);
    for (const [sxTag, sx] of [['l', -1], ['r', 1]]) {
      for (const [syTag, sy] of [['t', 1], ['b', -1]]) {
        const clasp = makeMesh(`sleeve_clasp_${szTag}_${sxTag}_${syTag}`, claspGeo, matBrass);
        clasp.position.set(sx * (L.sleeveW * 0.5 - 0.026 * S), sy * (L.sleeveOuterH * 0.5 - 0.026 * S), faceZ);
        sleeveOffset.add(clasp);
      }
      const grip = makeMesh(`sleeve_grip_${szTag}_${sxTag}`, gripRibGeo, matChrome);
      grip.position.set(sx * (L.sleeveW * 0.5 - 0.072 * S), 0, faceZ + sz * 0.004 * S);
      sleeveOffset.add(grip);
    }
  }
  claspGeo.dispose();
  gripRibGeo.dispose();

  // Focal Affordance: Brass Emblem Bezel + Glowing Indicator Crystal on Front Sleeve
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.026 * S, 0.014 * S, 1, 2.4));
  const bezel = markNamedPart(makeMesh('sleeve_emblem_bezel', bezelGeo, matBrass));
  bezel.position.set(L.sleeveW * 0.5 - 0.135 * S, 0, L.sleeveOuterD * 0.5 + 0.010 * S);
  sleeveOffset.add(bezel);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('sleeve_indicator_gem', gemGeo, matGem, false));
  gemMesh.position.set(L.sleeveW * 0.5 - 0.135 * S, 0, L.sleeveOuterD * 0.5 + 0.028 * S);
  sleeveOffset.add(gemMesh);
  gemGeo.dispose();

  // 512px Vintage Stationery Canvas Decals (Front, Back, and Top)
  const matDecalFront = makeCanvasDecal('mat_sleeve_decal_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F5FA8';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#F279A1';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#2F5FA8';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT PINK', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = '#D94B7A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SUPER SOFT RUBBER · NO. 100', w * 0.5, h * 0.72, w - 72);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.02 });

  mountSurfaceDecal('sleeve_decal_front', sleeveFront, matDecalFront, [L.sleeveW * 0.54, L.sleeveOuterH * 0.62], {
    face: '+z',
    offsetUV: [-0.045 * S, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: sleeveOffset
  });

  const matDecalBack = makeCanvasDecal('mat_sleeve_decal_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F5FA8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2F5FA8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMUDGE-FREE · EXTRA CHUNKY', w * 0.5, h * 0.32, w - 64);
    for (let i = 0; i < 18; i++) {
      const bx = 76 + i * 20;
      const bw = (i % 3 === 0) ? 10 : 5;
      ctx2d.fillRect(bx, h * 0.52, bw, h * 0.28);
    }
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.02 });

  mountSurfaceDecal('sleeve_decal_back', sleeveBack, matDecalBack, [L.sleeveW * 0.64, L.sleeveOuterH * 0.62], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: sleeveOffset
  });

  const matDecalTop = makeCanvasDecal('mat_sleeve_decal_top', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2F5FA8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PINK RUBBER', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#D94B7A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CLASSROOM HERO EDITION', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 320, roughness: 0.58, metalness: 0.02 });

  mountSurfaceDecal('sleeve_decal_top', sleeveTop, matDecalTop, [L.sleeveW * 0.68, L.sleeveOuterD * 0.66], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: sleeveOffset
  });

  // Tertiary Asymmetric Storytelling Cluster (Rubber Crumbs, Giant Paperclip & Pencil Stub)
  if (hasStationeryCluster) {
    const frontClearZ = L.sleeveOuterD * 0.5 + 0.08 * S;
    const rearClearZ = -(L.sleeveOuterD * 0.5 + 0.08 * S);

    // 1. Curled Rubber Shavings / Crumbs (Sum-of-Radii Spaced, Grounded at y >= 0)
    const crumbSpecs = [
      { id: 1, x: -halfLen * 0.62, z: frontClearZ + 0.06 * S, len: 0.16 * S, r: 0.024 * S, yaw: 0.42 },
      { id: 2, x: -halfLen * 0.34, z: frontClearZ + 0.11 * S, len: 0.12 * S, r: 0.020 * S, yaw: -0.65 },
      { id: 3, x: halfLen * 0.46,  z: frontClearZ + 0.07 * S, len: 0.14 * S, r: 0.022 * S, yaw: 1.15 },
      { id: 4, x: halfLen * 0.68,  z: rearClearZ - 0.05 * S,  len: 0.15 * S, r: 0.023 * S, yaw: 2.30 }
    ];
    for (const c of crumbSpecs) {
      const curlPts = [
        [-c.len * 0.5, c.r, 0],
        [-c.len * 0.15, c.r * 1.15, c.len * 0.22],
        [c.len * 0.22, c.r * 1.05, -c.len * 0.16],
        [c.len * 0.5, c.r, c.len * 0.14]
      ];
      const curlGeo = makeTaperedTube(curlPts, [c.r * 0.65, c.r, c.r * 0.92, c.r * 0.55], 12, 8);
      const curlMesh = makeMesh(`rubber_crumb_curl_${c.id}`, curlGeo, c.id % 2 === 0 ? matRubber : matRubberWorn);
      curlMesh.position.set(c.x, 0, c.z);
      curlMesh.rotation.y = c.yaw + (rand() - 0.5) * 0.14;
      animGroup.add(curlMesh);
      curlGeo.dispose();
    }

    const pelletGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.95, seed: 19 });
    for (const [pIdx, px, pz] of [[1, -halfLen * 0.48, frontClearZ + 0.18 * S], [2, halfLen * 0.28, rearClearZ - 0.08 * S]]) {
      const pellet = makeMesh(`rubber_crumb_pellet_${pIdx}`, pelletGeo, matRubberWorn);
      pellet.position.set(px, 0.022 * S, pz);
      pellet.rotation.y = pIdx * 1.2 + (rand() - 0.5) * 0.2;
      animGroup.add(pellet);
    }
    pelletGeo.dispose();

    // 2. Oversized Chrome Paperclip Resting Flat on Floor (Front-Right Asymmetry)
    const clipPts = [
      [-0.14 * S, L.rClip, -0.042 * S],
      [0.14 * S,  L.rClip, -0.042 * S],
      [0.18 * S,  L.rClip, 0.0],
      [0.14 * S,  L.rClip, 0.052 * S],
      [-0.16 * S, L.rClip, 0.052 * S],
      [-0.20 * S, L.rClip, 0.008 * S],
      [-0.15 * S, L.rClip, -0.022 * S],
      [0.09 * S,  L.rClip, -0.022 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, L.rClip, 28, 8);
    const clipMesh = markNamedPart(makeMesh('giant_paperclip', clipGeo, matChrome));
    clipMesh.position.set(halfLen * 0.52, 0, frontClearZ + 0.19 * S);
    clipMesh.rotation.y = -0.32;
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // 3. Companion Short Sharpened Pencil Stub (Rear-Left Asymmetry, Grounded)
    const pencilShaftGeo = makeLatheProfile([
      [0, 0],
      [L.rPencil, 0],
      [L.rPencil, 0.34 * S],
      [L.rPencil * 0.36, 0.44 * S],
      [0, 0.44 * S]
    ], 6);
    const pencilShaft = markNamedPart(makeMesh('mini_pencil_shaft', pencilShaftGeo, matWood));
    pencilShaft.rotation.z = -Math.PI * 0.5;
    pencilShaft.rotation.y = 0.28;
    pencilShaft.position.set(-halfLen * 0.62, L.rPencil, rearClearZ - 0.14 * S);
    animGroup.add(pencilShaft);
    pencilShaftGeo.dispose();

    const pencilTipGeo = makeLatheProfile([
      [0, 0.43 * S],
      [L.rPencil * 0.38, 0.43 * S],
      [0.004 * S, 0.50 * S],
      [0, 0.50 * S]
    ], 8);
    const pencilTip = makeMesh('mini_pencil_tip', pencilTipGeo, matGraphite);
    pencilTip.rotation.z = -Math.PI * 0.5;
    pencilTip.rotation.y = 0.28;
    pencilTip.position.set(-halfLen * 0.62, L.rPencil, rearClearZ - 0.14 * S);
    animGroup.add(pencilTip);
    pencilTipGeo.dispose();
  }

  // Standard Sockets & Analytical Colliders
  addSocket('top_stack', sleeveOffset, [0, L.sleeveOuterH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-halfLen * 0.72, 0, L.sleeveOuterD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [halfLen * 0.72, 0, L.sleeveOuterD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_rubber_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(sleeveOffset, {
    name: 'col_rubber_sleeve',
    type: 'box',
    parentNode: sleeveOffset,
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