// Asset: giant_pencil | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized vinyl_chibi giant pencil prop

export const meta = {
  id: 'giant_pencil',
  name: 'Giant Stylized Pencil',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'obstacle_prop', 'customizable_colorway'],
  sceneTags: ['pencil', 'giant', 'stationery', 'school', 'minigame', 'prop', 'toy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Tip apex of the giant pencil for floating VFX status markers or badges',
    side_mount: 'Mid-barrel flat side face for attaching notes, stickers, or small props',
    slot_1: 'Front-right plinth deck area for placing small stationery props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'royal_cobalt', 'crimson_sketch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pencilHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 1.80,
      max: 3.40,
      step: 0.10
    },
    hasDeskStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPocketClip: {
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
      label: 'Classic No.2 Hero',
      values: { colorway: 'classic_yellow', accentColor: '', pencilHeight: 2.60, hasDeskStand: true, hasPocketClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Pencil',
      values: { colorway: 'royal_cobalt', accentColor: '', pencilHeight: 1.80, hasDeskStand: false, hasPocketClip: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Drafting Monument',
      values: { colorway: 'crimson_sketch', accentColor: '', pencilHeight: 3.40, hasDeskStand: true, hasPocketClip: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Desk Pencil',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', pencilHeight: 2.70, hasDeskStand: true, hasPocketClip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Clipped Sketcher',
      values: { colorway: 'crimson_sketch', accentColor: '#FF9E2C', pencilHeight: 2.20, hasDeskStand: false, hasPocketClip: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_rubber_eraser',
    'giant_wooden_ruler',
    'giant_desk_sharpener',
    'oversized_crayon_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'royal_cobalt', 'crimson_sketch'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pencilHeight = clamp(options.pencilHeight, 1.80, 3.40, 2.60);
  const hasDeskStand = options.hasDeskStand !== undefined ? Boolean(options.hasDeskStand) : true;
  const hasPocketClip = options.hasPocketClip !== undefined ? Boolean(options.hasPocketClip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pencilHeight, hasDeskStand, hasPocketClip, nightMode, scale: scaleVal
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
    classic_yellow: {
      barrel: '#F2B83B',
      wood: '#D8A878',
      plinth: '#6E4726',
      ferrule: '#D4A24C',
      clip: '#B8C4D0',
      eraser: '#FF7A8A',
      graphite: '#343A44',
      stampBg: '#C88D22',
      stampInk: '#3A260E',
      glow: '#00E5FF'
    },
    royal_cobalt: {
      barrel: '#2F6FD6',
      wood: '#E2C285',
      plinth: '#3E4652',
      ferrule: '#B8C4D0',
      clip: '#D4A24C',
      eraser: '#56C596',
      graphite: '#2B303A',
      stampBg: '#1F4E9E',
      stampInk: '#FFF6E5',
      glow: '#FF9E2C'
    },
    crimson_sketch: {
      barrel: '#C93B4B',
      wood: '#C89262',
      plinth: '#5A3A22',
      ferrule: '#D4A24C',
      clip: '#E6B84C',
      eraser: '#FFF6E5',
      graphite: '#2E333B',
      stampBg: '#8F2432',
      stampInk: '#FFE4A3',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pencilHeight * S;
  const plinthH = hasDeskStand ? 0.14 * S : 0;
  const rPlinth = 0.48 * S;
  const rBarrel = 0.155 * S;
  const rBarrelFlat = rBarrel * Math.cos(Math.PI / 6);
  const rEraser = rBarrel * 0.93;
  const rFerrule = rBarrel * 1.04;
  const rConeBase = rBarrel * 0.95;
  const rLeadBase = rBarrel * 0.28;
  const eraserH = 0.22 * S;
  const ferruleH = 0.24 * S;
  const coneH = 0.42 * S;
  const leadH = 0.16 * S;
  const barrelH = Math.max(0.68 * S, totalH - plinthH - eraserH - ferruleH - coneH - leadH);

  const yEraserBot = hasDeskStand ? plinthH - 0.015 * S : 0;
  const yEraserTop = yEraserBot + eraserH;
  const yFerruleBot = yEraserTop - 0.015 * S;
  const yFerruleTop = yFerruleBot + ferruleH;
  const yBarrelBot = yFerruleTop - 0.018 * S;
  const yBarrelTop = yBarrelBot + barrelH;
  const yConeBot = yBarrelTop - 0.018 * S;
  const yConeTop = yConeBot + coneH;
  const yLeadBot = yConeTop - 0.018 * S;
  const yLeadTop = yLeadBot + leadH;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rBarrel, rBarrelFlat, rEraser, rFerrule, rConeBase, rLeadBase,
    eraserH, ferruleH, coneH, leadH, barrelH,
    yEraserBot, yEraserTop, yFerruleBot, yFerruleTop,
    yBarrelBot, yBarrelTop, yConeBot, yConeTop, yLeadBot, yLeadTop,
    hasDeskStand: hasDeskStand ? 1 : 0,
    hasPocketClip: hasPocketClip ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBarrel = makeMat('mat_pencil_barrel', 'primary_surface', {
    color: pal.barrel, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matWood = makeMat('mat_pencil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_pencil_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
  });
  const matFerrule = makeMat('mat_pencil_ferrule', 'metal_hardware', {
    color: pal.ferrule, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matClip = makeMat('mat_pencil_clip', 'metal_hardware', {
    color: pal.clip, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEraser = makeMat('mat_pencil_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'rubber'
  });
  const matGraphite = makeMat('mat_pencil_graphite', 'stone_mineral', {
    color: pal.graphite, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.55
  });
  const matGlow = makeMat('mat_pencil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pencil_barrel) matByName.mat_pencil_barrel.color.set(p.barrel);
    if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.wood);
    if (matByName.mat_pencil_plinth) matByName.mat_pencil_plinth.color.set(p.plinth);
    if (matByName.mat_pencil_ferrule) matByName.mat_pencil_ferrule.color.set(p.ferrule);
    if (matByName.mat_pencil_clip) matByName.mat_pencil_clip.color.set(p.clip);
    if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
    if (matByName.mat_pencil_graphite) matByName.mat_pencil_graphite.color.set(p.graphite);
    if (matByName.mat_pencil_glow) {
      matByName.mat_pencil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pencil_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pencil_glow, gHex, 1.35);
    }
  });

  const shaftGroup = makeGroup('pencil_shaft_group');
  animGroup.add(shaftGroup);

  const eraserGeo = makeLatheProfile([
    [0, 0],
    [L.rEraser * 0.84, 0],
    [L.rEraser * 0.96, L.eraserH * 0.12],
    [L.rEraser, L.eraserH * 0.30],
    [L.rEraser * 0.98, L.eraserH * 0.88],
    [L.rEraser * 0.90, L.eraserH],
    [0, L.eraserH]
  ], 24);
  const eraserMesh = markNamedPart(makeMesh('pencil_eraser', eraserGeo, matEraser));
  eraserMesh.position.set(0, L.yEraserBot, 0);
  shaftGroup.add(eraserMesh);
  eraserGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerrule * 0.95, 0],
    [L.rFerrule * 1.03, L.ferruleH * 0.08],
    [L.rFerrule * 0.99, L.ferruleH * 0.18],
    [L.rFerrule * 1.05, L.ferruleH * 0.28],
    [L.rFerrule * 0.98, L.ferruleH * 0.38],
    [L.rFerrule * 0.94, L.ferruleH * 0.44],
    [L.rFerrule * 0.94, L.ferruleH * 0.56],
    [L.rFerrule * 0.98, L.ferruleH * 0.62],
    [L.rFerrule * 1.05, L.ferruleH * 0.72],
    [L.rFerrule * 0.99, L.ferruleH * 0.82],
    [L.rFerrule * 1.04, L.ferruleH * 0.92],
    [L.rFerrule * 0.95, L.ferruleH],
    [0, L.ferruleH]
  ], 24);
  const ferruleMesh = markNamedPart(makeMesh('pencil_ferrule', ferruleGeo, matFerrule));
  ferruleMesh.position.set(0, L.yFerruleBot, 0);
  shaftGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const ferruleGlowGeo = new THREE.TorusGeometry(L.rFerrule * 0.975, 0.011 * S, 10, 24);
  const ferruleGlow = markNamedPart(makeMesh('pencil_ferrule_glow', ferruleGlowGeo, matGlow, false));
  ferruleGlow.rotation.x = Math.PI / 2;
  ferruleGlow.position.set(0, L.yFerruleBot + L.ferruleH * 0.50, 0);
  shaftGroup.add(ferruleGlow);
  ferruleGlowGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const rx = Math.cos(ang) * (L.rFerrule * 1.01);
    const rz = Math.sin(ang) * (L.rFerrule * 1.01);
    const rBot = makeMesh(`ferrule_crimp_bot_${i + 1}`, rivetGeo, matFerrule);
    rBot.position.set(rx, L.yFerruleBot + L.ferruleH * 0.22, rz);
    shaftGroup.add(rBot);
    const rTop = makeMesh(`ferrule_crimp_top_${i + 1}`, rivetGeo, matFerrule);
    rTop.position.set(rx, L.yFerruleBot + L.ferruleH * 0.78, rz);
    shaftGroup.add(rTop);
  }
  rivetGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    hexPts.push([Math.cos(ang) * L.rBarrel, Math.sin(ang) * L.rBarrel]);
  }
  const barrelGeo = makeBeveledExtrude(hexPts, L.barrelH, 0.014 * S, {
    axis: 'y',
    cornerRadius: 0.024 * S,
    cornerSegments: 2,
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.12
  });
  const barrelMesh = markNamedPart(makeMesh('pencil_barrel', barrelGeo, matBarrel));
  barrelMesh.position.set(0, L.yBarrelBot + L.barrelH * 0.5, 0);
  shaftGroup.add(barrelMesh);
  barrelGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_pencil_stamp_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stampBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stampInk;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.rotate(-Math.PI / 2);
    ctx2d.fillText('NO.2  HB', 0, 0, h - 48);
    ctx2d.restore();
  }, { width: 128, height: 512, roughness: 0.34, metalness: 0.32 });

  const stampH = Math.min(L.barrelH * 0.52, 0.78 * S);
  const stampW = L.rBarrel * 0.72;
  mountSurfaceDecal('pencil_front_stamp', barrelMesh, matFrontDecal, [stampW, stampH], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: shaftGroup
  });

  const matBackDecal = makeCanvasDecal('mat_pencil_scale_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stampBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.stampInk;
    for (let t = 0; t <= 12; t++) {
      const ty = 32 + (t / 12) * (h - 64);
      const tickLen = t % 2 === 0 ? w * 0.44 : w * 0.24;
      ctx2d.fillRect(14, ty - 2, tickLen, 4);
    }
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.save();
    ctx2d.translate(w * 0.74, h * 0.5);
    ctx2d.rotate(Math.PI / 2);
    ctx2d.fillText('STUDIO DRAFT', 0, 0, h - 64);
    ctx2d.restore();
  }, { width: 128, height: 512, roughness: 0.36, metalness: 0.26 });

  mountSurfaceDecal('pencil_back_scale', barrelMesh, matBackDecal, [stampW, stampH], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: shaftGroup
  });

  const coneGeo = makeLatheProfile([
    [0, 0],
    [L.rConeBase, 0],
    [L.rConeBase * 0.94, L.coneH * 0.08],
    [L.rConeBase * 0.62, L.coneH * 0.54],
    [L.rLeadBase * 1.04, L.coneH],
    [0, L.coneH]
  ], 24);
  const coneMesh = markNamedPart(makeMesh('pencil_wood_cone', coneGeo, matWood));
  coneMesh.position.set(0, L.yConeBot, 0);
  shaftGroup.add(coneMesh);
  coneGeo.dispose();

  const scallopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 0.56, 0.075 * S, 0.028 * S, 0.011 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.62, taperAnchor: 'bottom'
  }));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const scallop = makeMesh(`pencil_scallop_${i + 1}`, scallopGeo, matBarrel);
    scallop.position.set(
      Math.cos(ang) * (L.rBarrelFlat - 0.006 * S),
      L.yBarrelTop - 0.008 * S,
      Math.sin(ang) * (L.rBarrelFlat - 0.006 * S)
    );
    scallop.rotation.y = -ang + Math.PI / 2;
    scallop.rotation.x = 0.22;
    shaftGroup.add(scallop);
  }
  scallopGeo.dispose();

  const leadGeo = makeLatheProfile([
    [0, 0],
    [L.rLeadBase, 0],
    [L.rLeadBase * 0.62, L.leadH * 0.45],
    [L.rLeadBase * 0.22, L.leadH * 0.88],
    [0.007 * S, L.leadH * 0.97],
    [0, L.leadH]
  ], 20);
  const leadMesh = markNamedPart(makeMesh('pencil_graphite_tip', leadGeo, matGraphite));
  leadMesh.position.set(0, L.yLeadBot, 0);
  shaftGroup.add(leadMesh);
  leadGeo.dispose();

  const tipCollarGeo = new THREE.TorusGeometry(L.rLeadBase * 0.98, 0.009 * S, 8, 20);
  const tipCollar = markNamedPart(makeMesh('pencil_tip_glow_ring', tipCollarGeo, matGlow, false));
  tipCollar.rotation.x = Math.PI / 2;
  tipCollar.position.set(0, L.yLeadBot + 0.012 * S, 0);
  shaftGroup.add(tipCollar);
  tipCollarGeo.dispose();

  if (hasPocketClip) {
    const clipY = L.yBarrelBot + L.barrelH * 0.72;
    const collarBandGeo = makeLatheProfile([
      [0, 0],
      [L.rBarrel * 1.07, 0],
      [L.rBarrel * 1.09, 0.025 * S],
      [L.rBarrel * 1.09, 0.065 * S],
      [L.rBarrel * 1.07, 0.090 * S],
      [0, 0.090 * S]
    ], 24);
    const clipCollar = markNamedPart(makeMesh('pencil_clip_collar', collarBandGeo, matClip));
    clipCollar.position.set(0, clipY - 0.045 * S, 0);
    shaftGroup.add(clipCollar);
    collarBandGeo.dispose();

    const clipLen = Math.min(L.barrelH * 0.42, 0.62 * S);
    const clipPts = [
      [L.rBarrel * 1.02, clipY + 0.010 * S, 0],
      [L.rBarrel * 1.42, clipY + 0.008 * S, 0],
      [L.rBarrel * 1.46, clipY - clipLen * 0.25, 0],
      [L.rBarrel * 1.38, clipY - clipLen * 0.72, 0],
      [L.rBarrel * 1.24, clipY - clipLen * 0.94, 0],
      [L.rBarrel * 1.34, clipY - clipLen, 0]
    ];
    const clipArmGeo = makeTaperedTube(
      clipPts,
      [0.028 * S, 0.032 * S, 0.030 * S, 0.026 * S, 0.022 * S, 0.024 * S],
      16, 10,
      { profile: 'strap', aspect: 0.36, normalHint: [1, 0, 0] }
    );
    const clipArm = markNamedPart(makeMesh('pencil_pocket_clip', clipArmGeo, matClip));
    shaftGroup.add(clipArm);
    clipArmGeo.dispose();

    const clipBallGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);
    const clipBall = makeMesh('pencil_clip_ball', clipBallGeo, matFerrule);
    clipBall.position.set(L.rBarrel * 1.32, clipY - clipLen, 0);
    shaftGroup.add(clipBall);
    clipBallGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.042 * S, 0.055 * S], [0.042 * S, 0.055 * S], [0.048 * S, -0.055 * S], [0, -0.082 * S], [-0.048 * S, -0.055 * S]],
      0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const charm = markNamedPart(makeMesh('pencil_clip_charm', charmGeo, matFerrule));
    charm.position.set(L.rBarrel * 1.44, clipY - 0.095 * S, 0.052 * S);
    charm.rotation.set(0.08, 0.42, -0.10);
    shaftGroup.add(charm);
    charmGeo.dispose();
  }

  let plinthGroup = null;
  if (hasDeskStand) {
    plinthGroup = makeGroup('pencil_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth * 1.02, L.plinthH * 0.22],
      [L.rPlinth * 0.96, L.plinthH * 0.82],
      [L.rPlinth * 0.90, L.plinthH],
      [0, L.plinthH]
    ], 28);
    const plinthMesh = markNamedPart(makeMesh('pencil_desk_plinth', plinthGeo, matPlinth));
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rEraser * 1.36, 0],
      [L.rEraser * 1.28, 0.035 * S],
      [L.rEraser * 1.18, 0.075 * S],
      [L.rEraser * 1.06, 0.085 * S],
      [0, 0.085 * S]
    ], 24);
    const cradleMesh = markNamedPart(makeMesh('pencil_brass_cradle', cradleGeo, matFerrule));
    cradleMesh.position.set(0, L.plinthH - 0.010 * S, 0);
    plinthGroup.add(cradleMesh);
    cradleGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.058 * S, 0.010 * S, {
      segments: 2, smoothness: smoothVal
    }));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const lug = makeMesh(`plinth_clamp_lug_${i + 1}`, lugGeo, matClip);
      lug.position.set(
        Math.cos(ang) * (L.rEraser * 1.34),
        L.plinthH + 0.014 * S,
        Math.sin(ang) * (L.rEraser * 1.34)
      );
      lug.rotation.y = -ang;
      plinthGroup.add(lug);
    }
    lugGeo.dispose();

    const shavingAngles = [0.65, 2.55, 4.45];
    for (let si = 0; si < shavingAngles.length; si++) {
      const baseAng = shavingAngles[si];
      const rMid = L.rPlinth * 0.64;
      const cx = Math.cos(baseAng) * rMid;
      const cz = Math.sin(baseAng) * rMid;
      const curlPts = [];
      for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const a = baseAng + t * 2.55;
        const rCurl = (0.042 + t * 0.036) * S;
        curlPts.push([
          cx + Math.cos(a) * rCurl,
          L.plinthH + (0.008 + Math.sin(t * Math.PI) * 0.034) * S,
          cz + Math.sin(a) * rCurl
        ]);
      }
      const shavingGeo = makeTaperedTube(
        curlPts,
        [0.018 * S, 0.032 * S, 0.038 * S, 0.034 * S, 0.026 * S, 0.016 * S, 0.010 * S],
        14, 8,
        { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0] }
      );
      const shaving = makeMesh(`pencil_wood_shaving_${si + 1}`, shavingGeo, matWood);
      plinthGroup.add(shaving);
      shavingGeo.dispose();
    }

    const sharpW = 0.145 * S;
    const sharpH = 0.088 * S;
    const sharpD = 0.185 * S;
    const sharpGroup = makeGroup('mini_sharpener_group');
    sharpGroup.position.set(-L.rPlinth * 0.50, L.plinthH - 0.006 * S, L.rPlinth * 0.42);
    sharpGroup.rotation.y = 0.42 + (rand() - 0.5) * 0.08;
    plinthGroup.add(sharpGroup);

    const sharpBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(sharpW, sharpH, sharpD, 0.016 * S, {
      segments: 2, smoothness: smoothVal, taper: 0.84, taperAnchor: 'bottom'
    }));
    const sharpBody = markNamedPart(makeMesh('mini_sharpener_body', sharpBodyGeo, matFerrule));
    sharpBody.position.set(0, sharpH * 0.5, 0);
    sharpGroup.add(sharpBody);
    sharpBodyGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(sharpW * 0.52, 0.014 * S, sharpD * 0.68, 0.004 * S, 1, 2.6));
    const bladeMesh = makeMesh('mini_sharpener_blade', bladeGeo, matClip);
    bladeMesh.position.set(0.012 * S, sharpH + 0.003 * S, 0);
    bladeMesh.rotation.z = -0.14;
    sharpGroup.add(bladeMesh);
    bladeGeo.dispose();

    const sharpJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const sharpJewel = makeMesh('mini_sharpener_jewel', sharpJewelGeo, matGlow, false);
    sharpJewel.position.set(-0.022 * S, sharpH + 0.012 * S, 0.025 * S);
    sharpGroup.add(sharpJewel);
    sharpJewelGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.yLeadTop, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('side_mount', animGroup, [-L.rBarrelFlat, L.yBarrelBot + L.barrelH * 0.55, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rPlinth * 0.52, L.plinthH, L.rPlinth * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(shaftGroup, {
    name: 'col_pencil_shaft',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (plinthGroup) {
    addAutoCollider(plinthGroup, {
      name: 'col_pencil_plinth',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}