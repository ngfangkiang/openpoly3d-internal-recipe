// Asset: giant_eraser | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Dual-tone beveled giant vinyl eraser with prismatic sliding cardboard sleeve, 512px stationery decals, giant paperclip, and floor shavings.

export const meta = {
  id: 'giant_eraser',
  name: 'Giant Eraser',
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
  affordances: ['placeable_floor', 'slidable_sleeve', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['eraser', 'stationery', 'giant', 'school', 'minigame', 'obstacle', 'desk_world', 'vinyl'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the sliding cardboard sleeve for stacking miniature props or pickups',
    slot_1: 'Front beveled pink rubber deck for small desk props or bounce VFX',
    slot_2: 'Rear blue ink-eraser deck for small props or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pink_blue',
      options: ['classic_pink_blue', 'pastel_mint_peach', 'studio_monochrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eraserLength: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.15,
      max: 2.10,
      step: 0.05
    },
    hasShavingsAndClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sleeveSlide: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Pink & Blue Eraser',
      values: { colorway: 'classic_pink_blue', accentColor: '', eraserLength: 1.60, hasShavingsAndClip: true, sleeveSlide: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Eraser',
      values: { colorway: 'pastel_mint_peach', accentColor: '', eraserLength: 1.15, hasShavingsAndClip: false, sleeveSlide: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Obstacle Block',
      values: { colorway: 'classic_pink_blue', accentColor: '', eraserLength: 2.10, hasShavingsAndClip: true, sleeveSlide: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glow-Sticker Night Studio',
      values: { colorway: 'studio_monochrome', accentColor: '#00E5FF', eraserLength: 1.65, hasShavingsAndClip: true, sleeveSlide: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Clean Mint Block',
      values: { colorway: 'pastel_mint_peach', accentColor: '#FF9E2C', eraserLength: 1.90, hasShavingsAndClip: false, sleeveSlide: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_yellow_pencil',
    'wooden_desk_ruler_bridge',
    'jumbo_metal_sharpener',
    'spring_binder_clip_catapult'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pink_blue', 'pastel_mint_peach', 'studio_monochrome'], 'classic_pink_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eraserLength = clamp(options.eraserLength, 1.15, 2.10, 1.60);
  const hasShavingsAndClip = options.hasShavingsAndClip !== undefined ? Boolean(options.hasShavingsAndClip) : true;
  const sleeveSlide = clamp(options.sleeveSlide, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, eraserLength, hasShavingsAndClip, sleeveSlide, nightMode, scale: scaleVal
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
    classic_pink_blue: {
      pink: '#F28A9E',
      blue: '#5B84B1',
      seam: '#EDE4D8',
      sleeve: '#FFF6E5',
      band: '#2F6FD6',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      inkText: '#1F3B66'
    },
    pastel_mint_peach: {
      pink: '#F7B099',
      blue: '#6BBFA8',
      seam: '#FFF9F0',
      sleeve: '#F2F7F4',
      band: '#3B8C5A',
      metal: '#C4CFD9',
      brass: '#E2B45A',
      glow: '#FF3B6B',
      inkText: '#235940'
    },
    studio_monochrome: {
      pink: '#ECEEF2',
      blue: '#434B57',
      seam: '#C9CFD9',
      sleeve: '#2E333B',
      band: '#525964',
      metal: '#C8D2DC',
      brass: '#D4A24C',
      glow: '#00E5FF',
      inkText: '#E6EEF8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pink_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalL = eraserLength * S;
  const halfL = totalL * 0.5;
  const bodyW = 0.78 * S;
  const bodyH = 0.38 * S;
  const halfH = bodyH * 0.5;
  const splitZ = -totalL * 0.16;
  const sleeveWall = 0.024 * S;
  const sleeveGap = 0.012 * S;
  const sleeveL = totalL * 0.48;
  const sleeveInnerW = bodyW + sleeveGap * 2;
  const sleeveInnerH = bodyH + sleeveGap * 2;
  const sleeveOuterW = sleeveInnerW + sleeveWall * 2;
  const sleeveOuterH = sleeveInnerH + sleeveWall * 2;
  const sleeveCenterY = sleeveOuterH * 0.5;
  const rubberCenterY = sleeveCenterY;
  const maxSlide = Math.max(0.08 * S, halfL - sleeveL * 0.5 - 0.18 * S);
  const bevelRubber = 0.036 * S;
  const rBead = 0.014 * S;
  const rWire = 0.013 * S;

  const L = strictLayout({
    S, totalL, halfL, bodyW, bodyH, halfH, splitZ,
    sleeveWall, sleeveGap, sleeveL, sleeveInnerW, sleeveInnerH,
    sleeveOuterW, sleeveOuterH, sleeveCenterY, rubberCenterY,
    maxSlide, bevelRubber, rBead, rWire,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35)
  });

  const matPinkRubber = makeMat('mat_eraser_pink', 'primary_surface', {
    color: pal.pink, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matBlueRubber = makeMat('mat_eraser_blue', 'secondary_trim', {
    color: pal.blue, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.65,
    aoMode: 'cool', weathering: 'subtle'
  });
  const matSeam = makeMat('mat_eraser_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.80, metalness: 0.02
  });
  const matSleeve = makeMat('mat_sleeve_paper', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.30,
    aoMode: 'warm'
  });
  const matBand = makeMat('mat_sleeve_band', 'secondary_trim', {
    color: pal.band, roughness: 0.54, metalness: 0.04
  });
  const matMetal = makeMat('mat_paperclip_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_sleeve_staple', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_eraser_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pink_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_eraser_pink) matByName.mat_eraser_pink.color.set(p.pink);
    if (matByName.mat_eraser_blue) matByName.mat_eraser_blue.color.set(p.blue);
    if (matByName.mat_eraser_seam) matByName.mat_eraser_seam.color.set(p.seam);
    if (matByName.mat_sleeve_paper) matByName.mat_sleeve_paper.color.set(p.sleeve);
    if (matByName.mat_sleeve_band) matByName.mat_sleeve_band.color.set(p.band);
    if (matByName.mat_paperclip_steel) matByName.mat_paperclip_steel.color.set(p.metal);
    if (matByName.mat_sleeve_staple) matByName.mat_sleeve_staple.color.set(p.brass);
    if (matByName.mat_eraser_glow) {
      matByName.mat_eraser_glow.color.set(gHex);
      setDayEmissive(matByName.mat_eraser_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_eraser_glow, gHex, 1.35);
    }
  });

  // --- Primary: Dual-Tone Beveled Rubber Block ---
  const pinkPts = [
    [L.splitZ + 0.008 * S, -L.halfH],
    [L.halfL - 0.14 * S, -L.halfH],
    [L.halfL, -L.halfH * 0.24],
    [L.halfL, L.halfH * 0.36],
    [L.halfL - 0.10 * S, L.halfH],
    [L.splitZ + 0.008 * S, L.halfH]
  ];
  const pinkGeo = makeBeveledExtrude(pinkPts, L.bodyW - L.bevelRubber * 2, L.bevelRubber, {
    axis: 'x', cornerRadius: 0.045 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const pinkMesh = markNamedPart(makeMesh('eraser_pink_body', pinkGeo, matPinkRubber));
  pinkMesh.position.set(0, L.rubberCenterY, 0);
  animGroup.add(pinkMesh);
  pinkGeo.dispose();

  const bluePts = [
    [-L.halfL + 0.10 * S, -L.halfH],
    [L.splitZ - 0.008 * S, -L.halfH],
    [L.splitZ - 0.008 * S, L.halfH],
    [-L.halfL + 0.15 * S, L.halfH],
    [-L.halfL, L.halfH * 0.26],
    [-L.halfL, -L.halfH * 0.34]
  ];
  const blueGeo = makeBeveledExtrude(bluePts, L.bodyW - L.bevelRubber * 2, L.bevelRubber, {
    axis: 'x', cornerRadius: 0.042 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const blueMesh = markNamedPart(makeMesh('eraser_blue_body', blueGeo, matBlueRubber));
  blueMesh.position.set(0, L.rubberCenterY, 0);
  animGroup.add(blueMesh);
  blueGeo.dispose();

  const seamGeo = makeRoundedBox(L.bodyW - 0.016 * S, L.bodyH - 0.016 * S, 0.044 * S, 0.010 * S, 2, L.smoothness);
  const seamMesh = markNamedPart(makeMesh('eraser_seam_band', seamGeo, matSeam));
  seamMesh.position.set(0, L.rubberCenterY, L.splitZ);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const wearPadGeo = makeRoundedBox(L.bodyW * 0.68, 0.018 * S, 0.052 * S, 0.007 * S, 1, 2.3);
  for (const [tag, wz] of [['front', L.halfL - 0.22 * S], ['rear', -L.halfL + 0.20 * S]]) {
    const pad = makeMesh(`eraser_grip_ridge_${tag}`, wearPadGeo, tag === 'front' ? matPinkRubber : matBlueRubber);
    pad.position.set(0, L.rubberCenterY + L.halfH + 0.004 * S, wz);
    animGroup.add(pad);
  }
  wearPadGeo.dispose();

  const matInkBadgeDecal = makeCanvasDecal('mat_eraser_ink_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = 'rgba(255,255,255,0.88)';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INK · PEN', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('eraser_ink_badge', blueMesh, matInkBadgeDecal, [L.bodyW * 0.42, 0.13 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary: Prismatic Sliding Cardboard Sleeve ---
  const sleevePivot = markNamedPart(mountPivotAtLocal('drawer_sleeve_pivot', animGroup, [0, L.sleeveCenterY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [-L.maxSlide, L.maxSlide] },
    defaultOpenRatio: sleeveSlide
  }));
  const sleeveOffset = makeOffsetGroup(sleevePivot, 'drawer_sleeve_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, sleeveSlide * L.maxSlide]
  });

  const topBotGeo = makeRoundedBox(L.sleeveOuterW, L.sleeveWall, L.sleeveL, 0.009 * S, 2, L.smoothness);
  const sleeveTop = markNamedPart(makeMesh('sleeve_top', topBotGeo, matSleeve));
  sleeveTop.position.set(0, L.sleeveOuterH * 0.5 - L.sleeveWall * 0.5, 0);
  sleeveOffset.add(sleeveTop);

  const sleeveBot = markNamedPart(makeMesh('sleeve_bottom', topBotGeo, matSleeve));
  sleeveBot.position.set(0, -L.sleeveOuterH * 0.5 + L.sleeveWall * 0.5, 0);
  sleeveOffset.add(sleeveBot);
  topBotGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.sleeveWall, L.sleeveInnerH + 0.004 * S, L.sleeveL - 0.010 * S, 0.007 * S, 2, L.smoothness);
  const sleeveLeft = markNamedPart(makeMesh('sleeve_left', sideWallGeo, matSleeve));
  sleeveLeft.position.set(L.sleeveOuterW * 0.5 - L.sleeveWall * 0.5, 0, 0);
  sleeveOffset.add(sleeveLeft);

  const sleeveRight = markNamedPart(makeMesh('sleeve_right', sideWallGeo, matSleeve));
  sleeveRight.position.set(-L.sleeveOuterW * 0.5 + L.sleeveWall * 0.5, 0, 0);
  sleeveOffset.add(sleeveRight);
  sideWallGeo.dispose();

  const beadPts = [[0, 0, -L.sleeveL * 0.48], [0, 0, L.sleeveL * 0.48]];
  const cornerBeadGeo = makeTaperedTube(beadPts, L.rBead, 6, 8, { profile: 'round', capEnds: true });
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bead = makeMesh(`sleeve_corner_bead_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerBeadGeo, matSleeve);
      bead.position.set(sx * (L.sleeveOuterW * 0.5 - L.rBead * 0.4), sy * (L.sleeveOuterH * 0.5 - L.rBead * 0.4), 0);
      sleeveOffset.add(bead);
    }
  }
  cornerBeadGeo.dispose();

  const bandTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveOuterW + 0.016 * S, 0.012 * S, 0.052 * S, 0.004 * S, 1, 2.4));
  for (const [tag, bz] of [['front', L.sleeveL * 0.5 - 0.044 * S], ['rear', -L.sleeveL * 0.5 + 0.044 * S]]) {
    const band = makeMesh(`sleeve_collar_band_${tag}`, bandTopGeo, matBand);
    band.position.set(0, L.sleeveOuterH * 0.5 + 0.003 * S, bz);
    sleeveOffset.add(band);
  }
  bandTopGeo.dispose();

  const seamFlapGeo = makeRoundedBox(0.012 * S, L.sleeveInnerH * 0.56, L.sleeveL - 0.04 * S, 0.004 * S, 1, 2.3);
  const seamFlap = markNamedPart(makeMesh('sleeve_seam_flap', seamFlapGeo, matBand));
  seamFlap.position.set(-L.sleeveOuterW * 0.5 - 0.003 * S, 0, 0);
  sleeveOffset.add(seamFlap);
  seamFlapGeo.dispose();

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.056 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  for (const [idx, sz] of [[1, -L.sleeveL * 0.28], [2, 0], [3, L.sleeveL * 0.28]]) {
    const staple = makeMesh(`sleeve_staple_${idx}`, stapleGeo, matBrass);
    staple.position.set(-L.sleeveOuterW * 0.5 - 0.010 * S, 0, sz);
    sleeveOffset.add(staple);
  }
  stapleGeo.dispose();

  // --- Tertiary: Glow-in-the-Dark Star Sticker & Night Rim Indicator ---
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.068 : 0.032) * S;
    starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.012 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const starBadge = markNamedPart(makeMesh('sleeve_glow_star', starGeo, matGlow, false));
  starBadge.position.set(L.sleeveOuterW * 0.34, L.sleeveOuterH * 0.5 + 0.008 * S, L.sleeveL * 0.24);
  sleeveOffset.add(starBadge);
  starGeo.dispose();

  const glowStripGeo = makeRoundedBox(L.sleeveOuterW * 0.36, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const glowStrip = makeMesh('sleeve_glow_strip', glowStripGeo, matGlow, false);
  glowStrip.position.set(0, L.sleeveOuterH * 0.5 + 0.009 * S, L.sleeveL * 0.5 - 0.044 * S);
  sleeveOffset.add(glowStrip);
  glowStripGeo.dispose();

  // --- Crisp 512px Printed Stationery Decals ---
  const matTopLabel = makeCanvasDecal('mat_sleeve_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.band;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.pink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(36, 38, w - 72, 42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPER SOFT · VINYL', w * 0.5, 59, w - 96);
    ctx2d.fillStyle = pal.inkText;
    ctx2d.font = '900 56px sans-serif';
    ctx2d.fillText('GIANT ERASER', w * 0.5, h * 0.56, w - 88);
    ctx2d.fillStyle = pal.band;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('DUAL-TIP · PENCIL & INK · NO. 2000', w * 0.5, h * 0.80, w - 88);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.02 });
  mountSurfaceDecal('sleeve_top_label', sleeveTop, matTopLabel, [L.sleeveOuterW * 0.78, L.sleeveL * 0.62], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  const matSideLabel = makeCanvasDecal('mat_sleeve_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.fillRect(16, 18, w - 32, h - 36);
    ctx2d.fillStyle = pal.inkText;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY · NO. 2000', w * 0.5, h * 0.5, w - 56);
  }, { width: 512, height: 128, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('sleeve_side_label_l', sleeveLeft, matSideLabel, [L.sleeveL * 0.68, L.sleeveInnerH * 0.46], {
    face: '+x',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  // --- Structure Knob: Giant Paperclip + Curly Rubber Shavings & Crumbs ---
  if (hasShavingsAndClip) {
    const clipX = -L.sleeveOuterW * 0.24;
    const clipYTop = L.sleeveOuterH * 0.5 + L.rWire * 0.85;
    const clipYBot = L.sleeveOuterH * 0.5 - L.sleeveWall - L.rWire * 0.55;
    const clipFrontZ = L.sleeveL * 0.5 + L.rWire * 1.4;
    const clipPts = [
      [clipX - 0.055 * S, clipYTop, L.sleeveL * 0.14],
      [clipX - 0.055 * S, clipYTop, L.sleeveL * 0.46],
      [clipX - 0.055 * S, (clipYTop + clipYBot) * 0.5, clipFrontZ],
      [clipX - 0.045 * S, clipYBot, L.sleeveL * 0.44],
      [clipX + 0.045 * S, clipYBot, L.sleeveL * 0.44],
      [clipX + 0.055 * S, (clipYTop + clipYBot) * 0.5, clipFrontZ],
      [clipX + 0.055 * S, clipYTop, L.sleeveL * 0.44],
      [clipX + 0.055 * S, clipYTop, L.sleeveL * 0.08],
      [clipX + 0.015 * S, clipYTop, L.sleeveL * 0.02],
      [clipX - 0.025 * S, clipYTop, L.sleeveL * 0.08],
      [clipX - 0.025 * S, clipYTop, L.sleeveL * 0.34]
    ];
    const clipGeo = makeTaperedTube(clipPts, L.rWire, 24, 8, { profile: 'round', capEnds: true });
    const clipMesh = markNamedPart(makeMesh('giant_paperclip_wire', clipGeo, matMetal));
    sleeveOffset.add(clipMesh);
    clipGeo.dispose();

    const shavingSpecs = [
      { id: 1, x: 0.28 * S, z: L.halfL + 0.12 * S, yaw: 0.4, mat: matPinkRubber },
      { id: 2, x: -0.24 * S, z: L.halfL + 0.16 * S, yaw: -0.9, mat: matPinkRubber },
      { id: 3, x: 0.46 * S, z: L.halfL * 0.58, yaw: 1.5, mat: matPinkRubber },
      { id: 4, x: -0.32 * S, z: -L.halfL - 0.11 * S, yaw: 2.3, mat: matBlueRubber }
    ];
    const rShave = 0.020 * S;
    const shavePts = [
      [-0.08 * S, rShave, 0],
      [-0.03 * S, rShave * 1.4, 0.045 * S],
      [0.03 * S, rShave * 1.2, -0.025 * S],
      [0.075 * S, rShave * 1.6, 0.035 * S],
      [0.095 * S, rShave, 0.07 * S]
    ];
    const shaveGeo = makeTaperedTube(shavePts, [rShave * 0.6, rShave, rShave * 0.9, rShave * 0.85, rShave * 0.5], 12, 6, {
      profile: 'ribbon', aspect: 0.65, capEnds: true
    });
    for (const sh of shavingSpecs) {
      const mesh = makeMesh(`eraser_shaving_${sh.id}`, shaveGeo, sh.mat);
      mesh.position.set(sh.x, 0, sh.z);
      mesh.rotation.y = sh.yaw;
      animGroup.add(mesh);
    }
    shaveGeo.dispose();

    const rCrumb = 0.028 * S;
    const crumbGeo = makeSmoothBlob(rCrumb, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.95, seed: 19
    });
    const crumbSpecs = [
      [1, 0.06 * S, L.halfL + 0.11 * S, matPinkRubber],
      [2, -0.44 * S, L.halfL * 0.66, matPinkRubber],
      [3, 0.38 * S, L.halfL + 0.04 * S, matPinkRubber],
      [4, 0.22 * S, -L.halfL - 0.09 * S, matBlueRubber],
      [5, -0.14 * S, -L.halfL - 0.14 * S, matBlueRubber]
    ];
    for (const [ci, cx, cz, cMat] of crumbSpecs) {
      const crumb = makeMesh(`eraser_crumb_${ci}`, crumbGeo, cMat);
      crumb.position.set(cx, rCrumb * 0.68, cz);
      crumb.rotation.y = ci * 1.1;
      animGroup.add(crumb);
    }
    crumbGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', sleeveOffset, [0, L.sleeveOuterH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.rubberCenterY + L.halfH, L.halfL * 0.64], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.rubberCenterY + L.halfH, -L.halfL * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([pinkMesh, blueMesh], {
    name: 'col_eraser_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(sleeveOffset, {
    name: 'col_eraser_sleeve',
    type: 'box',
    parentNode: sleevePivot,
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