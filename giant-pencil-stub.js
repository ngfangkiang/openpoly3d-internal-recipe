// Asset: giant_pencil_stub | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Sculpted vinyl-chibi oversized pencil stub with crimped ferrule, scalloped wood cone, graphite tip, clip & shavings

export const meta = {
  id: 'giant_pencil_stub',
  name: 'Giant Pencil Stub',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'obstacle_cover', 'diorama_prop', 'customizable_colorway'],
  sceneTags: ['pencil', 'stationery', 'giant', 'stub', 'minigame', 'obstacle', 'toy', 'school'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Tip apex perch for small props, birds, or floating status VFX',
    front_entry: 'Front base anchor for ground dust, sparkle, or trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_amber',
      options: ['classic_amber', 'pastel_mint', 'crimson_carpenter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stubHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.05,
      max: 2.20,
      step: 0.05
    },
    hasShavingsCluster: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic No. 2 Stub',
      values: { colorway: 'classic_amber', accentColor: '', stubHeight: 1.55, hasShavingsCluster: true, hasPocketClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Mini Stub',
      values: { colorway: 'pastel_mint', accentColor: '', stubHeight: 1.05, hasShavingsCluster: false, hasPocketClip: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Carpenter Tower',
      values: { colorway: 'crimson_carpenter', accentColor: '', stubHeight: 2.20, hasShavingsCluster: true, hasPocketClip: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Glow Graphite Stub',
      values: { colorway: 'classic_amber', accentColor: '#00E5FF', stubHeight: 1.65, hasShavingsCluster: true, hasPocketClip: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clipped Mint Draft Stub',
      values: { colorway: 'pastel_mint', accentColor: '#FF9E2C', stubHeight: 1.35, hasShavingsCluster: false, hasPocketClip: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'giant_pink_eraser',
    'oversized_pencil_sharpener',
    'giant_wooden_ruler_bridge',
    'jumbo_paperclip_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_amber', 'pastel_mint', 'crimson_carpenter'], 'classic_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stubHeight = clamp(options.stubHeight, 1.05, 2.20, 1.55);
  const hasShavingsCluster = options.hasShavingsCluster !== undefined ? Boolean(options.hasShavingsCluster) : true;
  const hasPocketClip = options.hasPocketClip !== undefined ? Boolean(options.hasPocketClip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stubHeight, hasShavingsCluster, hasPocketClip, nightMode, scale: scaleVal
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
    classic_amber: {
      barrel: '#F2B52E',
      stripe: '#235B3A',
      ferrule: '#D4A24C',
      eraser: '#F48A94',
      wood: '#D9A773',
      graphite: '#363C45',
      glow: '#FF9E2C'
    },
    pastel_mint: {
      barrel: '#5BC2A7',
      stripe: '#2E4C66',
      ferrule: '#C8D1DC',
      eraser: '#FFA6B8',
      wood: '#DEC094',
      graphite: '#3A414E',
      glow: '#00E5FF'
    },
    crimson_carpenter: {
      barrel: '#C93B4B',
      stripe: '#242933',
      ferrule: '#D8A84E',
      eraser: '#E87E82',
      wood: '#C8925C',
      graphite: '#2E333B',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = stubHeight * S;
  const rBarrel = 0.27 * S;
  const rFlat = rBarrel * Math.cos(Math.PI / 6);
  const rEraser = rBarrel * 0.91;
  const rFerrule = rBarrel * 0.97;
  const eraserH = 0.22 * S;
  const ferruleH = 0.24 * S;
  const woodConeH = 0.34 * S;
  const tipH = 0.14 * S;
  const ferruleBotY = eraserH;
  const ferruleTopY = ferruleBotY + ferruleH;
  const barrelH = Math.max(0.26 * S, totalH - eraserH - ferruleH - woodConeH - tipH);
  const barrelTopY = ferruleTopY + barrelH;
  const woodTopY = barrelTopY + woodConeH;
  const tipTopY = woodTopY + tipH;
  const rTipCollar = rBarrel * 0.25;
  const rTipEnd = 0.018 * S;

  const L = strictLayout({
    S, totalH, rBarrel, rFlat, rEraser, rFerrule,
    eraserH, ferruleH, woodConeH, tipH,
    ferruleBotY, ferruleTopY, barrelH, barrelTopY, woodTopY, tipTopY,
    rTipCollar, rTipEnd,
    hasShavingsCluster, hasPocketClip
  });

  const matBarrel = makeMat('mat_pencil_barrel', 'primary_surface', {
    color: pal.barrel,
    roughness: 0.38,
    metalness: 0.06,
    surfaceFinish: 'satin',
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_pencil_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.44,
    metalness: 0.08
  });
  const matFerrule = makeMat('mat_pencil_ferrule', 'metal_hardware', {
    color: pal.ferrule,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matEraser = makeMat('mat_pencil_eraser', 'organic_skin', {
    color: pal.eraser,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_pencil_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matGraphite = makeMat('mat_pencil_graphite', 'stone_mineral', {
    color: pal.graphite,
    roughness: 0.30,
    metalness: 0.42,
    hdrMetalness: 0.68
  });
  const matGlow = makeMat('mat_pencil_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pencil_barrel) matByName.mat_pencil_barrel.color.set(p.barrel);
    if (matByName.mat_pencil_stripe) matByName.mat_pencil_stripe.color.set(p.stripe);
    if (matByName.mat_pencil_ferrule) matByName.mat_pencil_ferrule.color.set(p.ferrule);
    if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
    if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.wood);
    if (matByName.mat_pencil_graphite) matByName.mat_pencil_graphite.color.set(p.graphite);
    if (matByName.mat_pencil_glow) {
      matByName.mat_pencil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pencil_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_pencil_glow, gHex, 1.45);
    }
  });

  const eraserGeo = makeLatheProfile([
    [0, 0],
    [L.rEraser * 0.84, 0],
    [L.rEraser * 0.96, 0.022 * S],
    [L.rEraser, 0.065 * S],
    [L.rEraser * 0.985, L.eraserH * 0.72],
    [L.rEraser * 0.94, L.eraserH + 0.018 * S],
    [0, L.eraserH + 0.018 * S]
  ], 26);
  const eraserMesh = markNamedPart(makeMesh('pencil_eraser_base', eraserGeo, matEraser));
  animGroup.add(eraserMesh);
  eraserGeo.dispose();

  const crumbGeo = makeSmoothBlob(0.028 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.35, scaleY: 0.62, scaleZ: 0.95, seed: 11
  });
  for (const [idx, ang, dist] of [[1, 0.55, L.rEraser * 0.96], [2, -2.35, L.rEraser * 0.95]]) {
    const crumb = makeMesh(`pencil_eraser_crumb_${idx}`, crumbGeo, matEraser);
    crumb.position.set(Math.sin(ang) * dist, 0.016 * S, Math.cos(ang) * dist);
    crumb.rotation.y = ang + 0.4;
    animGroup.add(crumb);
  }
  crumbGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, L.ferruleBotY - 0.012 * S],
    [L.rFerrule * 0.97, L.ferruleBotY - 0.012 * S],
    [L.rFerrule * 1.03, L.ferruleBotY + 0.016 * S],
    [L.rFerrule * 0.98, L.ferruleBotY + 0.042 * S],
    [L.rFerrule * 1.015, L.ferruleBotY + L.ferruleH * 0.30],
    [L.rFerrule * 0.965, L.ferruleBotY + L.ferruleH * 0.44],
    [L.rFerrule * 0.965, L.ferruleBotY + L.ferruleH * 0.56],
    [L.rFerrule * 1.015, L.ferruleBotY + L.ferruleH * 0.70],
    [L.rFerrule * 0.98, L.ferruleTopY - 0.036 * S],
    [L.rFerrule * 1.035, L.ferruleTopY - 0.014 * S],
    [L.rFerrule * 0.97, L.ferruleTopY + 0.012 * S],
    [0, L.ferruleTopY + 0.012 * S]
  ], 28);
  const ferruleMesh = markNamedPart(makeMesh('pencil_ferrule_body', ferruleGeo, matFerrule));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const stripeGeo = new THREE.TorusGeometry(L.rFerrule * 0.995, 0.011 * S, 8, 28);
  for (const [sName, sy] of [
    ['pencil_ferrule_stripe_bot', L.ferruleBotY + L.ferruleH * 0.36],
    ['pencil_ferrule_stripe_top', L.ferruleBotY + L.ferruleH * 0.64]
  ]) {
    const stripe = makeMesh(sName, stripeGeo, matStripe);
    stripe.rotation.x = Math.PI * 0.5;
    stripe.position.set(0, sy, 0);
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const crimp = makeMesh(`pencil_ferrule_crimp_${i + 1}`, crimpGeo, matFerrule);
    crimp.position.set(Math.sin(ang) * (L.rFerrule * 1.005), L.ferruleBotY + L.ferruleH * 0.50, Math.cos(ang) * (L.rFerrule * 1.005));
    crimp.rotation.y = ang;
    animGroup.add(crimp);
  }
  crimpGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    hexPts.push([Math.cos(a) * L.rBarrel, Math.sin(a) * L.rBarrel]);
  }
  const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.barrelH + 0.018 * S, 0.014 * S, {
    axis: 'y',
    cornerRadius: 0.036 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const barrelMesh = markNamedPart(makeMesh('pencil_barrel_hex', barrelGeo, matBarrel));
  barrelMesh.position.set(0, L.ferruleTopY + L.barrelH * 0.5, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.088 * S, -0.028 * S],
    [0.088 * S, -0.028 * S],
    [0.068 * S, 0.044 * S],
    [0, 0.072 * S],
    [-0.068 * S, 0.044 * S]
  ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const petal = makeMesh(`pencil_scallop_petal_${i + 1}`, petalGeo, matBarrel);
    const rPetal = L.rFlat - 0.016 * S;
    petal.position.set(Math.sin(ang) * rPetal, L.barrelTopY + 0.012 * S, Math.cos(ang) * rPetal);
    petal.rotation.set(-0.34, ang, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const woodConeGeo = makeLatheProfile([
    [0, L.barrelTopY - 0.024 * S],
    [L.rBarrel * 0.90, L.barrelTopY - 0.024 * S],
    [L.rBarrel * 0.86, L.barrelTopY + 0.020 * S],
    [L.rBarrel * 0.68, L.barrelTopY + L.woodConeH * 0.34],
    [L.rBarrel * 0.46, L.barrelTopY + L.woodConeH * 0.68],
    [L.rTipCollar, L.woodTopY + 0.010 * S],
    [0, L.woodTopY + 0.010 * S]
  ], 24);
  const woodConeMesh = markNamedPart(makeMesh('pencil_wood_cone', woodConeGeo, matWood));
  animGroup.add(woodConeMesh);
  woodConeGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rTipCollar * 1.01, 0.012 * S, 8, 20);
  const glowRingMesh = markNamedPart(makeMesh('pencil_tip_glow_ring', glowRingGeo, matGlow, false));
  glowRingMesh.rotation.x = Math.PI * 0.5;
  glowRingMesh.position.set(0, L.woodTopY - 0.004 * S, 0);
  animGroup.add(glowRingMesh);
  glowRingGeo.dispose();

  const tipRawGeo = makeLatheProfile([
    [0, L.woodTopY - 0.016 * S],
    [L.rTipCollar * 0.98, L.woodTopY - 0.016 * S],
    [L.rTipCollar * 0.95, L.woodTopY + 0.008 * S],
    [L.rTipCollar * 0.52, L.woodTopY + L.tipH * 0.58],
    [L.rTipEnd, L.tipTopY - 0.008 * S],
    [0, L.tipTopY]
  ], 12);
  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(tipRawGeo));
  const tipMesh = markNamedPart(makeMesh('pencil_graphite_tip', tipGeo, matGraphite));
  animGroup.add(tipMesh);
  tipGeo.dispose();

  const stampW = Math.min(L.rBarrel * 0.78, 0.21 * S);
  const stampH = Math.min(L.barrelH * 0.74, 0.46 * S);

  const matFrontDecal = makeCanvasDecal('mat_pencil_front_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2810';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFF3C4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#2B2012';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HB', w * 0.5, h * 0.30, w - 64);
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('No. 2', w * 0.5, h * 0.54, w - 64);
    ctx2d.fillStyle = '#3B2810';
    ctx2d.fillRect(w * 0.22, h * 0.69, w * 0.56, 6);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EXTRA SOFT', w * 0.5, h * 0.81, w - 64);
  }, { width: 256, height: 512, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('pencil_front_stamp_decal', barrelMesh, matFrontDecal, [stampW, stampH], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_pencil_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2012';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO', w * 0.5, h * 0.20, w - 48);
    for (let b = 0; b < 9; b++) {
      const bw = b % 2 === 0 ? 10 : 5;
      ctx2d.fillRect(48 + b * 18, h * 0.34, bw, h * 0.36);
    }
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('2026-HB', w * 0.5, h * 0.82, w - 48);
  }, { width: 256, height: 512, roughness: 0.40, metalness: 0.12 });

  mountSurfaceDecal('pencil_back_stamp_decal', barrelMesh, matBackDecal, [stampW * 0.88, stampH * 0.78], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasPocketClip) {
    const clipAng = 0.48;
    const clipDirX = Math.cos(clipAng);
    const clipDirZ = Math.sin(clipAng);
    const clipY0 = L.ferruleTopY - 0.035 * S;
    const clipLen = Math.min(L.barrelH * 0.72, 0.44 * S);

    const collarGeo = new THREE.TorusGeometry(L.rFerrule * 1.035, 0.018 * S, 10, 28);
    const collarMesh = markNamedPart(makeMesh('pencil_clip_collar', collarGeo, matFerrule));
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, clipY0, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const clipPts = [
      [clipDirX * (L.rFerrule * 1.01), clipY0, clipDirZ * (L.rFerrule * 1.01)],
      [clipDirX * (L.rBarrel + 0.068 * S), clipY0 + 0.025 * S, clipDirZ * (L.rBarrel + 0.068 * S)],
      [clipDirX * (L.rBarrel + 0.072 * S), clipY0 + clipLen * 0.48, clipDirZ * (L.rBarrel + 0.072 * S)],
      [clipDirX * (L.rBarrel + 0.052 * S), clipY0 + clipLen * 0.86, clipDirZ * (L.rBarrel + 0.052 * S)],
      [clipDirX * (L.rBarrel + 0.030 * S), clipY0 + clipLen, clipDirZ * (L.rBarrel + 0.030 * S)]
    ];
    const clipArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      clipPts,
      [0.034 * S, 0.038 * S, 0.032 * S, 0.026 * S, 0.022 * S],
      18,
      10,
      { profile: 'strap', aspect: 0.34, normalHint: [clipDirX, 0, clipDirZ] }
    ));
    const clipArmMesh = markNamedPart(makeMesh('pencil_clip_arm', clipArmGeo, matFerrule));
    animGroup.add(clipArmMesh);
    clipArmGeo.dispose();

    const clipBeadGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);
    const clipBead = makeMesh('pencil_clip_bead', clipBeadGeo, matFerrule);
    clipBead.position.set(
      clipDirX * (L.rBarrel + 0.032 * S),
      clipY0 + clipLen,
      clipDirZ * (L.rBarrel + 0.032 * S)
    );
    animGroup.add(clipBead);
    clipBeadGeo.dispose();

    const clipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const clipGem = makeMesh('pencil_clip_gem', clipGemGeo, matGlow, false);
    clipGem.position.set(
      clipDirX * (L.rBarrel + 0.088 * S),
      clipY0 + 0.045 * S,
      clipDirZ * (L.rBarrel + 0.088 * S)
    );
    clipGem.rotation.y = -clipAng;
    animGroup.add(clipGem);
    clipGemGeo.dispose();
  }

  if (L.hasShavingsCluster) {
    const shavingSpecs = [
      { idx: 1, baseAng: 2.25, dist: L.rBarrel + 0.16 * S, curlR: 0.095 * S, yaw: 0.5 },
      { idx: 2, baseAng: -1.15, dist: L.rBarrel + 0.19 * S, curlR: 0.110 * S, yaw: 2.1 },
      { idx: 3, baseAng: -2.65, dist: L.rBarrel + 0.14 * S, curlR: 0.082 * S, yaw: 4.0 }
    ];
    for (const sh of shavingSpecs) {
      const cx = Math.cos(sh.baseAng) * sh.dist;
      const cz = Math.sin(sh.baseAng) * sh.dist;
      const pts = [];
      const rads = [];
      for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        const a = sh.yaw + t * Math.PI * 1.65;
        const rSpiral = sh.curlR * (1.0 - t * 0.58);
        pts.push([
          cx + Math.cos(a) * rSpiral,
          0.016 * S + Math.sin(t * Math.PI) * 0.048 * S + t * 0.022 * S,
          cz + Math.sin(a) * rSpiral
        ]);
        rads.push((0.042 - t * 0.018) * S);
      }
      const shGeo = makeTaperedTube(pts, rads, 18, 8, {
        profile: 'ribbon',
        aspect: 0.16,
        normalHint: [0, 1, 0]
      });
      const shMesh = markNamedPart(makeMesh(`pencil_shaving_${sh.idx}`, shGeo, matWood));
      animGroup.add(shMesh);
      shGeo.dispose();
    }

    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (const [ci, ang, dist] of [[1, 0.95, L.rBarrel + 0.14 * S], [2, -0.45, L.rBarrel + 0.17 * S]]) {
      const chip = makeMesh(`pencil_graphite_chip_${ci}`, chipGeo, matGraphite);
      chip.position.set(Math.cos(ang) * dist, 0.024 * S, Math.sin(ang) * dist);
      chip.rotation.set(0.35 + rand() * 0.3, ang + rand() * 0.8, 0.25);
      chip.scale.set(1.25, 0.65, 0.85);
      animGroup.add(chip);
    }
    chipGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.068 * S, 0.012 * S, 1, 2.5));
    const wedge = makeMesh('pencil_eraser_wedge', wedgeGeo, matEraser);
    wedge.position.set(-L.rBarrel - 0.13 * S, 0.026 * S, 0.12 * S);
    wedge.rotation.y = 0.62 + (rand() - 0.5) * 0.12;
    animGroup.add(wedge);
    wedgeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.tipTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0.02 * S, L.rBarrel + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pencil_stub_body',
    type: 'capsule',
    axis: 'y',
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