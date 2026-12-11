// Asset: brush_water_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized atelier glass brush-rinse water jar with tinted liquid, pigment swirls, brass bail collar, and angled paintbrushes.

export const meta = {
  id: 'brush_water_jar',
  name: 'Artist Brush Water Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station_prop', 'liquid_container', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'painting', 'brush', 'jar', 'water', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Water surface center inside the jar for resting extra brushes or rinse VFX',
    top_stack: 'Jar rim top center for placing a lid or small studio tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_cobalt',
      options: ['atelier_cobalt', 'studio_terracotta', 'botanical_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    brushCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
    },
    hasCoasterAndRag: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Cobalt Jar',
      values: { colorway: 'atelier_cobalt', accentColor: '', jarHeight: 0.24, brushCount: 3, hasCoasterAndRag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Rinse Jar',
      values: { colorway: 'botanical_sage', accentColor: '', jarHeight: 0.18, brushCount: 0, hasCoasterAndRag: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Full Studio Caddy',
      values: { colorway: 'studio_terracotta', accentColor: '', jarHeight: 0.32, brushCount: 5, hasCoasterAndRag: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Luminous Pigment Jar',
      values: { colorway: 'atelier_cobalt', accentColor: '#00E5FF', jarHeight: 0.26, brushCount: 4, hasCoasterAndRag: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Duo Jar',
      values: { colorway: 'studio_terracotta', accentColor: '#FF9E2C', jarHeight: 0.22, brushCount: 2, hasCoasterAndRag: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_paint_palette',
    'tabletop_artist_easel',
    'acrylic_paint_tube_set',
    'ceramic_pencil_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_cobalt', 'studio_terracotta', 'botanical_sage'], 'atelier_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.18, 0.32, 0.24);
  const brushCount = clampInt(options.brushCount, 0, 5, 3);
  const hasCoasterAndRag = options.hasCoasterAndRag !== undefined ? Boolean(options.hasCoasterAndRag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, brushCount, hasCoasterAndRag, nightMode, scale: scaleVal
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
    atelier_cobalt: {
      water: '#3E8EC8',
      pigment: '#00C8FF',
      wood: '#9C6B3F',
      cork: '#B88A56',
      brass: '#D4A24C',
      rag: '#EFE6D5',
      labelBg: '#FFF6E5',
      labelInk: '#2B4263',
      handles: ['#2F6FD6', '#C93B4B', '#E6A63C', '#3B8C5A', '#7B52AB']
    },
    studio_terracotta: {
      water: '#C97B56',
      pigment: '#FF8A3D',
      wood: '#7A4D2B',
      cork: '#A87948',
      brass: '#CFA052',
      rag: '#E8DDD0',
      labelBg: '#FBF2E3',
      labelInk: '#5C311E',
      handles: ['#C93B4B', '#D98A32', '#2F6FD6', '#6E4726', '#3B8C5A']
    },
    botanical_sage: {
      water: '#4E9A7A',
      pigment: '#52E5A8',
      wood: '#8C643C',
      cork: '#B58D5B',
      brass: '#C99E4E',
      rag: '#EDF0E4',
      labelBg: '#F6F8EE',
      labelInk: '#2D4F3E',
      handles: ['#3B8C5A', '#D99B38', '#C95B4B', '#4A79A8', '#8C5E3C']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_cobalt;
  const pigmentHex = resolveHex(accentColor, pal.pigment);

  const S = scaleVal;
  const jarH = jarHeight * S;
  const rJarBelly = 0.088 * S;
  const rJarBase = 0.074 * S;
  const rJarNeck = 0.068 * S;
  const rJarLip = 0.074 * S;
  const wallThick = 0.0085 * S;
  const floorThick = 0.015 * S;
  const rJarInner = rJarBelly - wallThick;
  const corkH = 0.010 * S;
  const coasterH = hasCoasterAndRag ? 0.018 * S : 0;
  const rCoaster = 0.118 * S;
  const jarBaseY = hasCoasterAndRag ? coasterH - 0.003 * S : 0;
  const waterBotY = floorThick + 0.002 * S;
  const waterTopY = jarH * 0.66;
  const neckY = jarH * 0.85;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, jarH, rJarBelly, rJarBase, rJarNeck, rJarLip, wallThick, floorThick, rJarInner,
    corkH, coasterH, rCoaster, jarBaseY, waterBotY, waterTopY, neckY, smoothness
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#D8F1FC',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6,
    transparentLayer: 'outer',
    clearcoat: 0.85,
    clearcoatRoughness: 0.08
  });
  const matWater = makeMat('mat_jar_water', 'secondary_trim', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.14,
    aoBottom: 0.72,
    aoTop: 1.0,
    surfaceFinish: 'glossy'
  });
  const matPigment = makeMat('mat_jar_pigment', 'emissive_core', {
    color: pigmentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pigmentHex,
    emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: pigmentHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pigmentHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_studio_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matRag = makeMat('mat_studio_rag', 'cloth_accent', {
    color: pal.rag,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#46372C',
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matLabelPaper = makeMat('mat_label_paper', 'cloth_accent', {
    color: pal.labelBg,
    roughness: 0.80,
    metalness: 0.0
  });

  const handleMats = pal.handles.map((hex, idx) =>
    makeMat(`mat_brush_handle_${idx + 1}`, 'primary_surface', {
      color: hex,
      roughness: 0.44,
      metalness: 0.04,
      surfaceFinish: 'satin'
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_cobalt;
    const pHex = rHex(applied.accentColor, p.pigment);
    if (matByName.mat_jar_water) matByName.mat_jar_water.color.set(p.water);
    if (matByName.mat_studio_wood) matByName.mat_studio_wood.color.set(p.wood);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_studio_rag) matByName.mat_studio_rag.color.set(p.rag);
    if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(p.labelBg);
    p.handles.forEach((hHex, idx) => {
      const m = matByName[`mat_brush_handle_${idx + 1}`];
      if (m) m.color.set(hHex);
    });
    if (matByName.mat_jar_pigment) {
      matByName.mat_jar_pigment.color.set(pHex);
      setDayEmissive(matByName.mat_jar_pigment, pHex, 0.14);
      setNightEmissive(matByName.mat_jar_pigment, pHex, 1.25);
    }
  });

  // 1. Optional Coaster Plinth & Draped Studio Rag
  const coasterParts = [];
  if (hasCoasterAndRag) {
    const coasterProfile = [
      [0, 0],
      [L.rCoaster * 0.94, 0],
      [L.rCoaster, 0.005 * S],
      [L.rCoaster, L.coasterH - 0.004 * S],
      [L.rCoaster * 0.95, L.coasterH],
      [L.rJarBase + 0.010 * S, L.coasterH],
      [L.rJarBase + 0.006 * S, L.coasterH - 0.004 * S],
      [0, L.coasterH - 0.004 * S]
    ];
    const coasterGeo = makeLatheProfile(coasterProfile, 24);
    const coasterMesh = markNamedPart(makeMesh('studio_coaster_plinth', coasterGeo, matWood));
    animGroup.add(coasterMesh);
    coasterParts.push(coasterMesh);
    coasterGeo.dispose();

    const inlayGeo = new THREE.TorusGeometry(L.rCoaster * 0.96, 0.0032 * S, 8, 28);
    const inlayMesh = makeMesh('studio_coaster_inlay', inlayGeo, matBrass);
    inlayMesh.rotation.x = Math.PI / 2;
    inlayMesh.position.set(0, L.coasterH - 0.002 * S, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const ragGeo = makeSubdividedSheet(0.115 * S, 0.095 * S, 0.008 * S, {
      segX: 10, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.04,
      curveZ: 0.005 * S, pleatAmp: 0.0045 * S, pleatCount: 2, centered: true
    });
    const ragMesh = markNamedPart(makeMesh('studio_wipe_rag', ragGeo, matRag));
    ragMesh.rotation.set(-Math.PI / 2, 0.36, 0);
    ragMesh.position.set(L.rCoaster + 0.056 * S, 0.008 * S, 0.032 * S);
    animGroup.add(ragMesh);
    coasterParts.push(ragMesh);
    ragGeo.dispose();

    const smudgeGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.3, scaleY: 0.16, scaleZ: 0.95, seed: 19 });
    const smudgeMesh = makeMesh('studio_rag_smudge', smudgeGeo, matPigment, false);
    smudgeMesh.position.set(L.rCoaster + 0.052 * S, 0.013 * S, 0.044 * S);
    animGroup.add(smudgeMesh);
    smudgeGeo.dispose();

    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2, L.smoothness));
    const restMesh = markNamedPart(makeMesh('spare_brush_rest', restGeo, matWood));
    restMesh.position.set(-(L.rCoaster + 0.042 * S), 0.008 * S, 0.048 * S);
    restMesh.rotation.y = -0.28;
    animGroup.add(restMesh);
    coasterParts.push(restMesh);
    restGeo.dispose();
  }

  // 2. Protective Cork Foot Pad under Jar
  const corkGeo = makeLatheProfile([
    [0, 0],
    [L.rJarBase * 0.92, 0],
    [L.rJarBase * 0.96, L.corkH * 0.5],
    [L.rJarBase * 0.90, L.corkH],
    [0, L.corkH]
  ], 20);
  const corkMesh = markNamedPart(makeMesh('jar_base_cork_pad', corkGeo, matCork));
  corkMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const jarOriginY = L.jarBaseY + L.corkH - 0.002 * S;

  // 3. Opaque Glossy Inner Painted Water + Meniscus + Pigment Swirls + Bubbles
  const rWater = L.rJarInner - 0.0035 * S;
  const waterGeo = makeLatheProfile([
    [0, L.waterBotY],
    [rWater * 0.90, L.waterBotY],
    [rWater, L.waterBotY + 0.014 * S],
    [rWater, L.waterTopY - 0.006 * S],
    [rWater * 0.985, L.waterTopY],
    [0, L.waterTopY - 0.002 * S]
  ], 24);
  const waterMesh = markNamedPart(makeMesh('jar_water_body', waterGeo, matWater));
  waterMesh.position.set(0, jarOriginY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(rWater * 0.93, 0.0042 * S, 8, 24);
  const meniscusMesh = makeMesh('jar_water_meniscus', meniscusGeo, matWater, false);
  meniscusMesh.rotation.x = Math.PI / 2;
  meniscusMesh.position.set(0, jarOriginY + L.waterTopY + 0.001 * S, 0);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  for (const [sIdx, yFrac, angOff, rFrac] of [[1, 0.56, 0.3, 0.64], [2, 0.34, 2.5, 0.58]]) {
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const a = angOff + t * Math.PI * 1.45;
      const rr = rWater * rFrac * (0.68 + 0.32 * Math.sin(t * Math.PI));
      const yy = L.waterBotY + (L.waterTopY - L.waterBotY) * (yFrac + (t - 0.5) * 0.24);
      pts.push([Math.cos(a) * rr, yy, Math.sin(a) * rr]);
    }
    const swirlGeo = makeTaperedTube(pts, [0.002 * S, 0.0075 * S, 0.002 * S], 14, 6, {
      profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0]
    });
    const swirlMesh = makeMesh(`jar_pigment_swirl_${sIdx}`, swirlGeo, matPigment, false);
    swirlMesh.position.set(0, jarOriginY, 0);
    animGroup.add(swirlMesh);
    swirlGeo.dispose();
  }

  const bubbleGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [bIdx, bx, by, bz, sc] of [
    [1, 0.032, 0.42, 0.028, 1.0],
    [2, -0.026, 0.58, 0.034, 0.85],
    [3, 0.012, 0.28, -0.038, 1.15]
  ]) {
    const bMesh = makeMesh(`jar_water_bubble_${bIdx}`, bubbleGeo, matPigment, false);
    bMesh.scale.setScalar(sc);
    bMesh.position.set(bx * S, jarOriginY + L.waterBotY + (L.waterTopY - L.waterBotY) * by, bz * S);
    animGroup.add(bMesh);
  }
  bubbleGeo.dispose();

  // 4. Watertight Thick-Walled Glass Jar Shell
  const jarProfile = [
    [0, 0],
    [L.rJarBase * 0.92, 0],
    [L.rJarBase, 0.010 * S],
    [L.rJarBelly, L.jarH * 0.14],
    [L.rJarBelly, L.jarH * 0.68],
    [L.rJarBelly * 0.93, L.jarH * 0.78],
    [L.rJarNeck, L.neckY],
    [L.rJarNeck, L.jarH * 0.92],
    [L.rJarLip, L.jarH * 0.955],
    [L.rJarLip, L.jarH * 0.99],
    [L.rJarNeck - L.wallThick * 0.45, L.jarH],
    [L.rJarNeck - L.wallThick, L.jarH * 0.96],
    [L.rJarNeck - L.wallThick, L.neckY],
    [L.rJarInner, L.jarH * 0.72],
    [L.rJarInner, L.jarH * 0.14],
    [L.rJarBase - L.wallThick, L.floorThick + 0.006 * S],
    [0, L.floorThick]
  ];
  const jarGeo = makeLatheProfile(jarProfile, 28);
  const jarMesh = markNamedPart(makeMesh('jar_glass_shell', jarGeo, matGlass, false));
  jarMesh.position.set(0, jarOriginY, 0);
  animGroup.add(jarMesh);
  jarGeo.dispose();

  // 5. Brass Neck Collar, Hinge Lugs, Rear Resting Bail Wire & Notched Brush-Rest Clip
  const neckBandGeo = new THREE.TorusGeometry(L.rJarNeck + 0.003 * S, 0.0052 * S, 8, 28);
  const neckBand = markNamedPart(makeMesh('jar_neck_band', neckBandGeo, matBrass));
  neckBand.rotation.x = Math.PI / 2;
  neckBand.position.set(0, jarOriginY + L.neckY + 0.006 * S, 0);
  animGroup.add(neckBand);
  neckBandGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`jar_neck_clasp_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.position.set(sx * (L.rJarNeck + 0.007 * S), jarOriginY + L.neckY + 0.006 * S, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const bailPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = Math.PI * t;
    const bx = Math.cos(ang) * (L.rJarNeck + 0.014 * S);
    const bz = -Math.sin(ang) * (L.rJarBelly + 0.020 * S);
    const by = L.neckY + 0.006 * S - Math.sin(ang) * (L.jarH * 0.28);
    bailPts.push([bx, by, bz]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0038 * S, 16, 8);
  const bailMesh = markNamedPart(makeMesh('jar_bail_handle', bailGeo, matBrass));
  bailMesh.position.set(0, jarOriginY, 0);
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const restClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.6));
  const restClip = markNamedPart(makeMesh('jar_rim_brush_clip', restClipGeo, matBrass));
  restClip.position.set(-L.rJarLip * 0.72, jarOriginY + L.jarH - 0.002 * S, -L.rJarLip * 0.68);
  restClip.rotation.y = Math.PI * 0.25;
  animGroup.add(restClip);
  restClipGeo.dispose();

  // 6. Front Curved Studio Label + High-Contrast Decal & Rear Measurement Ticks
  const labelW = L.rJarBelly * 1.18;
  const labelH = L.jarH * 0.34;
  const labelGeo = makeCurvedPatch(labelW, labelH, 0.003 * S, 1.0 / (L.rJarBelly + 0.003 * S), 0, { segX: 12, segY: 4 });
  const labelMesh = markNamedPart(makeMesh('jar_front_label_plate', labelGeo, matLabelPaper));
  labelMesh.position.set(0, jarOriginY + L.jarH * 0.44, L.rJarBelly + 0.0025 * S);
  animGroup.add(labelMesh);
  labelGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.water;
    ctx2d.fillRect(24, h - 46, w - 48, 20);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATELIER H2O', w * 0.5, 92, w - 56);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BRUSH RINSE', w * 0.5, 146, w - 64);
  }, { width: 384, height: 224, roughness: 0.76, metalness: 0.0 });
  mountSurfaceDecal('jar_front_label_decal', labelMesh, matLabelDecal, [labelW * 0.92, labelH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.4));
  for (const [tIdx, yFrac] of [[1, 0.28], [2, 0.46], [3, 0.64]]) {
    const tick = makeMesh(`jar_back_tick_${tIdx}`, tickGeo, matBrass);
    tick.position.set(0, jarOriginY + L.jarH * yFrac, -(L.rJarBelly + 0.002 * S));
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // 7. Glossy Paint Drips on Outer Rim
  for (const [dIdx, ang, dripLen] of [[1, 0.55, 0.032 * S], [2, -0.78, 0.022 * S]]) {
    const rx = Math.sin(ang) * (L.rJarLip + 0.002 * S);
    const rz = Math.cos(ang) * (L.rJarLip + 0.002 * S);
    const dripGeo = makeTaperedTube([
      [rx, jarOriginY + L.jarH * 0.97, rz],
      [rx * 1.03, jarOriginY + L.jarH * 0.97 - dripLen * 0.55, rz * 1.03],
      [rx * 1.01, jarOriginY + L.jarH * 0.97 - dripLen, rz * 1.01]
    ], [0.0045 * S, 0.0032 * S, 0.0058 * S], 8, 8);
    const dripMesh = makeMesh(`jar_rim_paint_drip_${dIdx}`, dripGeo, matPigment, false);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // 8. Sculpted Paintbrushes Resting Inside Jar (Structure Knob: brushCount 0..5)
  const brushConfigs = [
    { az: -0.45, lean: 0.22, len: 0.31, rShaft: 0.0072, up: false },
    { az: 0.95, lean: 0.25, len: 0.29, rShaft: 0.0064, up: false },
    { az: 2.35, lean: 0.20, len: 0.33, rShaft: 0.0078, up: true },
    { az: -2.05, lean: 0.24, len: 0.27, rShaft: 0.0058, up: false },
    { az: 0.18, lean: 0.18, len: 0.30, rShaft: 0.0068, up: true }
  ];

  for (let bi = 0; bi < brushCount; bi++) {
    const cfg = brushConfigs[bi];
    const bLen = cfg.len * S;
    const rS = cfg.rShaft * S;
    const handleLen = bLen * 0.72;
    const ferruleLen = bLen * 0.14;
    const bristleLen = bLen * 0.14;

    const brushGroup = new THREE.Group();
    brushGroup.name = `paintbrush_assembly_${bi + 1}`;

    const handleGeo = makeLatheProfile([
      [0, 0],
      [rS * 0.42, 0.006 * S],
      [rS * 0.62, handleLen * 0.22],
      [rS * 1.08, handleLen * 0.76],
      [rS * 0.96, handleLen],
      [0, handleLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [rS * 1.04, 0],
      [rS * 1.06, ferruleLen * 0.45],
      [rS * 0.92, ferruleLen],
      [0, ferruleLen]
    ], 12);
    const bristleGeo = makeLatheProfile([
      [0, 0],
      [rS * 0.92, 0.002 * S],
      [rS * 1.24, bristleLen * 0.34],
      [rS * 0.85, bristleLen * 0.74],
      [0, bristleLen]
    ], 12);
    const tipGeo = makeLatheProfile([
      [0, bristleLen * 0.58],
      [rS * 1.02, bristleLen * 0.64],
      [rS * 0.68, bristleLen * 0.84],
      [0, bristleLen + 0.002 * S]
    ], 10);

    const hMesh = markNamedPart(makeMesh(`brush_handle_${bi + 1}`, handleGeo, handleMats[bi % handleMats.length]));
    const fMesh = makeMesh(`brush_ferrule_${bi + 1}`, ferruleGeo, matBrass);
    const brMesh = makeMesh(`brush_bristle_${bi + 1}`, bristleGeo, matBristle);
    const tpMesh = makeMesh(`brush_paint_tip_${bi + 1}`, tipGeo, matPigment, false);

    if (cfg.up) {
      fMesh.position.y = handleLen - 0.002 * S;
      brMesh.position.y = handleLen + ferruleLen - 0.004 * S;
      tpMesh.position.y = handleLen + ferruleLen - 0.004 * S;
    } else {
      hMesh.rotation.x = Math.PI;
      hMesh.position.y = bLen;
      fMesh.rotation.x = Math.PI;
      fMesh.position.y = ferruleLen + bristleLen;
      brMesh.rotation.x = Math.PI;
      brMesh.position.y = bristleLen + 0.002 * S;
      tpMesh.rotation.x = Math.PI;
      tpMesh.position.y = bristleLen + 0.002 * S;
    }

    brushGroup.add(hMesh, fMesh, brMesh, tpMesh);
    handleGeo.dispose(); ferruleGeo.dispose(); bristleGeo.dispose(); tipGeo.dispose();

    const footR = L.rJarInner * 0.36;
    const microTilt = (rand() - 0.5) * 0.04;
    const az = cfg.az + microTilt;
    brushGroup.position.set(
      -Math.sin(az) * footR,
      jarOriginY + L.waterBotY + 0.003 * S,
      -Math.cos(az) * footR
    );
    brushGroup.rotation.order = 'YXZ';
    brushGroup.rotation.y = az;
    brushGroup.rotation.x = cfg.lean;
    animGroup.add(brushGroup);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, jarOriginY + L.waterTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, jarOriginY + L.jarH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([corkMesh, jarMesh, neckBand], {
    name: 'col_jar_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (coasterParts.length > 0) {
    addAutoCollider(coasterParts, {
      name: 'col_coaster_base',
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