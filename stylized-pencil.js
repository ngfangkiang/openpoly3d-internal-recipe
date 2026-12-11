// Asset: stylized_pencil | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Shading: hybrid

export const meta = {
  id: 'stylized_pencil',
  name: 'Stylized Drafting Pencil',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'customizable_colorway'],
  sceneTags: ['pencil', 'stationery', 'drafting', 'art', 'product', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the pencil showcase for floating price tags, callout badges, or UI labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'studio_teal', 'graphite_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pencilLength: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPencilClip: {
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
      label: 'Classic Studio Yellow',
      values: { colorway: 'classic_yellow', accentColor: '', pencilLength: 1.15, hasPedestal: true, hasPencilClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Desk Pencil',
      values: { colorway: 'studio_teal', accentColor: '', pencilLength: 0.85, hasPedestal: false, hasPencilClip: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Noir Edition',
      values: { colorway: 'graphite_noir', accentColor: '', pencilLength: 1.45, hasPedestal: true, hasPencilClip: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Studio Display',
      values: { colorway: 'studio_teal', accentColor: '#00E5FF', pencilLength: 1.20, hasPedestal: true, hasPencilClip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clipped Pocket Pencil',
      values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', pencilLength: 1.30, hasPedestal: false, hasPencilClip: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stylized_desk_sharpener',
    'stylized_sketchbook_open',
    'stylized_block_eraser',
    'stylized_drafting_ruler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'studio_teal', 'graphite_noir'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pencilLength = clamp(options.pencilLength, 0.85, 1.45, 1.15);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasPencilClip = options.hasPencilClip !== undefined ? Boolean(options.hasPencilClip) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pencilLength, hasPedestal, hasPencilClip, nightMode, scale: S
  });

  const PALETTES = {
    classic_yellow: {
      barrel: '#F4B93B', wood: '#E2B483', graphite: '#2B3038',
      ferrule: '#D4A24C', band: '#2B6E4A', eraser: '#F28E94',
      plinth: '#262B34', deck: '#8C5B34', glow: '#FF9E2C'
    },
    studio_teal: {
      barrel: '#2D8A8A', wood: '#E5BD91', graphite: '#252A32',
      ferrule: '#C5CFD9', band: '#1D425A', eraser: '#F5E6D3',
      plinth: '#212832', deck: '#6E4A2E', glow: '#00E5FF'
    },
    graphite_noir: {
      barrel: '#353C46', wood: '#D6A474', graphite: '#1B1F26',
      ferrule: '#D8AD5C', band: '#C93B4B', eraser: '#3E4450',
      plinth: '#1D2129', deck: '#543A28', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rBarrel = 0.086 * S;
  const rFlat = rBarrel * Math.cos(Math.PI / 6);
  const barrelLen = pencilLength * 0.64 * S;
  const coneLen = pencilLength * 0.21 * S;
  const tipLen = pencilLength * 0.075 * S;
  const ferruleLen = 0.145 * S;
  const eraserLen = 0.095 * S;
  const rFerrule = rBarrel * 0.96;
  const rEraser = rBarrel * 0.84;
  const plinthW = Math.max(0.86 * S, barrelLen * 1.05);
  const plinthH = 0.14 * S;
  const plinthD = 0.44 * S;
  const deckH = 0.026 * S;
  const tiltRad = hasPedestal ? 0.19 : 0;
  const pencilCenterY = hasPedestal ? (plinthH + deckH + 0.27 * S) : (rBarrel + 0.012 * S);

  const L = strictLayout({
    S, rBarrel, rFlat, barrelLen, coneLen, tipLen, ferruleLen, eraserLen,
    rFerrule, rEraser, plinthW, plinthH, plinthD, deckH, tiltRad, pencilCenterY,
    hasPedestal, hasPencilClip
  });

  const matBarrel = makeMat('mat_pencil_barrel', 'primary_surface', {
    color: pal.barrel, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.65
  });
  const matWood = makeMat('mat_pencil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matGraphite = makeMat('mat_pencil_graphite', 'secondary_trim', {
    color: pal.graphite, roughness: 0.32, metalness: 0.40
  });
  const matFerrule = makeMat('mat_pencil_ferrule', 'metal_hardware', {
    color: pal.ferrule, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_pencil_band', 'cloth_accent', {
    color: pal.band, roughness: 0.20, metalness: 0.12
  });
  const matEraser = makeMat('mat_pencil_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.86, metalness: 0.0, microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_pencil_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_pencil_deck', 'wood_natural', {
    color: pal.deck, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_pencil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pencil_barrel) matByName.mat_pencil_barrel.color.set(p.barrel);
    if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.wood);
    if (matByName.mat_pencil_graphite) matByName.mat_pencil_graphite.color.set(p.graphite);
    if (matByName.mat_pencil_ferrule) matByName.mat_pencil_ferrule.color.set(p.ferrule);
    if (matByName.mat_pencil_band) matByName.mat_pencil_band.color.set(p.band);
    if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
    if (matByName.mat_pencil_plinth) matByName.mat_pencil_plinth.color.set(p.plinth);
    if (matByName.mat_pencil_deck) matByName.mat_pencil_deck.color.set(p.deck);
    if (matByName.mat_pencil_glow) {
      matByName.mat_pencil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pencil_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_pencil_glow, gHex, 1.45);
    }
  });

  const pencilGroup = markNamedPart(makeGroup('pencil_assembly'));
  animGroup.add(pencilGroup);

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    hexPts.push([Math.cos(ang) * L.rBarrel, Math.sin(ang) * L.rBarrel]);
  }
  const barrelGeo = makeBeveledExtrude(hexPts, L.barrelLen, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
  });
  const barrelMesh = markNamedPart(makeMesh('pencil_barrel', barrelGeo, matBarrel));
  pencilGroup.add(barrelMesh);
  barrelGeo.dispose();

  const matStampFront = makeCanvasDecal('mat_pencil_stamp_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F7DF94';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO HB · NO. 2', w * 0.5, h * 0.52, w - 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(28, h * 0.20, 44, 8);
    ctx2d.fillRect(w - 72, h * 0.20, 44, 8);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('pencil_front_imprint', barrelMesh, matStampFront, [L.barrelLen * 0.68, L.rBarrel * 0.62], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: pencilGroup
  });

  const matStampRear = makeCanvasDecal('mat_pencil_stamp_rear', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F7DF94';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CEDAR DRAFTING · 2.0MM', w * 0.5, h * 0.36, w - 48);
    for (let i = 0; i < 16; i++) {
      const tx = 48 + i * ((w - 96) / 15);
      const th = i % 5 === 0 ? 28 : 16;
      ctx2d.fillRect(tx, h - 18 - th, 4, th);
    }
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('pencil_rear_scale', barrelMesh, matStampRear, [L.barrelLen * 0.66, L.rBarrel * 0.60], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: pencilGroup
  });

  const woodStartX = L.barrelLen * 0.5 - 0.014 * S;
  const coneGeo = makeLatheProfile([
    [0, 0],
    [L.rFlat * 0.99, 0],
    [L.rFlat * 0.94, L.coneLen * 0.14],
    [L.rBarrel * 0.56, L.coneLen * 0.58],
    [L.rBarrel * 0.30, L.coneLen],
    [0, L.coneLen]
  ], 18);
  const coneMesh = markNamedPart(makeMesh('pencil_wood_cone', coneGeo, matWood));
  coneMesh.rotation.z = -Math.PI * 0.5;
  coneMesh.position.set(woodStartX, 0, 0);
  pencilGroup.add(coneMesh);
  coneGeo.dispose();

  const fluteGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.044 * S, 0.008 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const flute = makeMesh(`pencil_scallop_flute_${i + 1}`, fluteGeo, matBarrel);
    flute.position.set(woodStartX + 0.018 * S, Math.sin(ang) * (L.rFlat - 0.006 * S), Math.cos(ang) * (L.rFlat - 0.006 * S));
    flute.rotation.x = -ang;
    pencilGroup.add(flute);
  }
  fluteGeo.dispose();

  const tipStartX = woodStartX + L.coneLen - 0.012 * S;
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 0.31, 0],
    [L.rBarrel * 0.22, L.tipLen * 0.42],
    [0.010 * S, L.tipLen * 0.90],
    [0.004 * S, L.tipLen],
    [0, L.tipLen]
  ], 16);
  const tipMesh = markNamedPart(makeMesh('pencil_graphite_tip', tipGeo, matGraphite));
  tipMesh.rotation.z = -Math.PI * 0.5;
  tipMesh.position.set(tipStartX, 0, 0);
  pencilGroup.add(tipMesh);
  tipGeo.dispose();

  const ferruleStartX = -L.barrelLen * 0.5 + 0.014 * S;
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFerrule * 1.03, 0],
    [L.rFerrule * 1.05, L.ferruleLen * 0.08],
    [L.rFerrule * 0.98, L.ferruleLen * 0.16],
    [L.rFerrule * 1.04, L.ferruleLen * 0.26],
    [L.rFerrule * 0.97, L.ferruleLen * 0.34],
    [L.rFerrule * 0.97, L.ferruleLen * 0.66],
    [L.rFerrule * 1.04, L.ferruleLen * 0.74],
    [L.rFerrule * 0.98, L.ferruleLen * 0.84],
    [L.rFerrule * 1.05, L.ferruleLen * 0.94],
    [L.rFerrule * 0.96, L.ferruleLen],
    [0, L.ferruleLen]
  ], 20));
  const ferruleMesh = markNamedPart(makeMesh('pencil_ferrule', ferruleGeo, matFerrule));
  ferruleMesh.rotation.z = Math.PI * 0.5;
  ferruleMesh.position.set(ferruleStartX, 0, 0);
  pencilGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rFerrule * 0.98, 0.011 * S, 8, 20);
  const bandMesh = markNamedPart(makeMesh('pencil_ferrule_band', bandGeo, matBand));
  bandMesh.rotation.y = Math.PI * 0.5;
  bandMesh.position.set(ferruleStartX - L.ferruleLen * 0.50, 0, 0);
  pencilGroup.add(bandMesh);
  bandGeo.dispose();

  const collarGlowGeo = new THREE.TorusGeometry(L.rFerrule * 0.99, 0.008 * S, 8, 20);
  const collarGlow = makeMesh('pencil_accent_ring', collarGlowGeo, matGlow, false);
  collarGlow.rotation.y = Math.PI * 0.5;
  collarGlow.position.set(ferruleStartX - 0.008 * S, 0, 0);
  pencilGroup.add(collarGlow);
  collarGlowGeo.dispose();

  const dimpleGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const dimple = makeMesh(`pencil_crimp_stud_${i + 1}`, dimpleGeo, matFerrule);
    dimple.position.set(
      ferruleStartX - L.ferruleLen * 0.24,
      Math.sin(ang) * (L.rFerrule * 1.01),
      Math.cos(ang) * (L.rFerrule * 1.01)
    );
    pencilGroup.add(dimple);
  }
  dimpleGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rFlat * 1.01, 0.007 * S, 8, 18);
  for (const [rIdx, rx] of [[1, woodStartX - 0.022 * S], [2, ferruleStartX + 0.028 * S]]) {
    const tRing = makeMesh(`pencil_trim_ring_${rIdx}`, trimRingGeo, matFerrule);
    tRing.rotation.y = Math.PI * 0.5;
    tRing.position.set(rx, 0, 0);
    pencilGroup.add(tRing);
  }
  trimRingGeo.dispose();

  const eraserStartX = ferruleStartX - L.ferruleLen + 0.016 * S;
  const eraserGeo = makeLatheProfile([
    [0, 0],
    [L.rEraser, 0],
    [L.rEraser * 1.01, L.eraserLen * 0.62],
    [L.rEraser * 0.88, L.eraserLen * 0.86],
    [L.rEraser * 0.52, L.eraserLen * 0.97],
    [0, L.eraserLen]
  ], 18);
  const eraserMesh = markNamedPart(makeMesh('pencil_eraser', eraserGeo, matEraser));
  eraserMesh.rotation.z = Math.PI * 0.5;
  eraserMesh.position.set(eraserStartX, 0, 0);
  pencilGroup.add(eraserMesh);
  eraserGeo.dispose();

  const eraserLipGeo = new THREE.TorusGeometry(L.rEraser * 1.01, 0.007 * S, 8, 18);
  const eraserLip = makeMesh('pencil_eraser_lip', eraserLipGeo, matFerrule);
  eraserLip.rotation.y = Math.PI * 0.5;
  eraserLip.position.set(eraserStartX - 0.014 * S, 0, 0);
  pencilGroup.add(eraserLip);
  eraserLipGeo.dispose();

  if (hasPencilClip) {
    const clipX0 = ferruleStartX + 0.065 * S;
    const clipCollarGeo = new THREE.TorusGeometry(L.rBarrel * 0.96, 0.013 * S, 8, 20);
    const clipCollar = markNamedPart(makeMesh('pencil_clip_collar', clipCollarGeo, matFerrule));
    clipCollar.rotation.y = Math.PI * 0.5;
    clipCollar.position.set(clipX0, 0, 0);
    pencilGroup.add(clipCollar);
    clipCollarGeo.dispose();

    const clipArmGeo = makeTaperedTube([
      [clipX0, L.rBarrel * 0.92, 0],
      [clipX0 + 0.035 * S, L.rBarrel + 0.038 * S, 0],
      [clipX0 + 0.19 * S, L.rBarrel + 0.044 * S, 0],
      [clipX0 + 0.34 * S, L.rBarrel + 0.024 * S, 0]
    ], [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 14, 8, {
      profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
    });
    const clipArm = markNamedPart(makeMesh('pencil_clip_arm', clipArmGeo, matFerrule));
    pencilGroup.add(clipArm);
    clipArmGeo.dispose();

    const clipTipGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.034 * S, 0.010 * S, 2, roleProfile.smoothness);
    const clipTip = makeMesh('pencil_clip_tip', clipTipGeo, matFerrule);
    clipTip.position.set(clipX0 + 0.345 * S, L.rBarrel + 0.016 * S, 0);
    pencilGroup.add(clipTip);
    clipTipGeo.dispose();

    const clipJewel = makeMesh('pencil_clip_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matGlow, false);
    clipJewel.position.set(clipX0 + 0.345 * S, L.rBarrel + 0.032 * S, 0);
    pencilGroup.add(clipJewel);
  }

  pencilGroup.position.set(0, L.pencilCenterY, 0);
  pencilGroup.rotation.set(0, 0, L.tiltRad);

  if (hasPedestal) {
    const plinth = markNamedPart(makeMesh(
      'showcase_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
      matPlinth
    ));
    plinth.position.set(0, 0.022 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFerrule);
        foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const deckGeo = makeRecessedPanel(L.plinthW * 0.88, L.deckH, L.plinthD * 0.80, 0.032 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
    const deckMesh = markNamedPart(makeMesh('showcase_top_deck', deckGeo, matDeck));
    deckMesh.position.set(0, 0.022 * S + L.plinthH + L.deckH * 0.5 - 0.006 * S, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const deckTopY = 0.022 * S + L.plinthH + L.deckH - 0.014 * S;
    const saddlePts = [
      [-0.085 * S, 0.072 * S],
      [-0.056 * S, 0.072 * S],
      [-0.046 * S, 0.016 * S],
      [0.046 * S, 0.016 * S],
      [0.056 * S, 0.072 * S],
      [0.085 * S, 0.072 * S],
      [0.072 * S, -0.024 * S],
      [-0.072 * S, -0.024 * S]
    ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.042 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }));

    for (const [cIdx, cx] of [[1, -L.barrelLen * 0.28], [2, L.barrelLen * 0.24]]) {
      const barrelBottomY = L.pencilCenterY + cx * Math.sin(L.tiltRad) - L.rBarrel * Math.cos(L.tiltRad);
      const postH = Math.max(0.06 * S, barrelBottomY - deckTopY + 0.024 * S);
      const postGeo = makeRoundedBox(0.046 * S, postH, 0.046 * S, 0.010 * S, 2, roleProfile.smoothness);
      const post = markNamedPart(makeMesh(`cradle_post_${cIdx}`, postGeo, matFerrule));
      post.position.set(cx, deckTopY + postH * 0.5 - 0.010 * S, 0);
      animGroup.add(post);
      postGeo.dispose();

      const collarGeo = makeRoundedBox(0.084 * S, 0.022 * S, 0.084 * S, 0.008 * S, 2, roleProfile.smoothness);
      const collar = makeMesh(`cradle_base_collar_${cIdx}`, collarGeo, matFerrule);
      collar.position.set(cx, deckTopY + 0.006 * S, 0);
      animGroup.add(collar);
      collarGeo.dispose();

      const saddle = makeMesh(`cradle_saddle_${cIdx}`, saddleGeo, matFerrule);
      saddle.position.set(cx, barrelBottomY + 0.006 * S, 0);
      animGroup.add(saddle);
    }
    saddleGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'showcase_plaque_bezel',
      makeRoundedBox(0.36 * S, 0.086 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
      matFerrule
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_pencil_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DRAFTING HB #2', w * 0.5, h * 0.38, w - 48);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('CEDAR GRAPHITE SERIES', w * 0.5, h * 0.72, w - 48);
    }, {
      width: 512, height: 160, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.062 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBayGeo = makeRecessedPanel(L.plinthW * 0.42, L.plinthH * 0.56, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S);
    const rearBay = makeMesh('showcase_rear_bay', rearBayGeo, matFerrule);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0.022 * S + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const rearStudGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const stud = makeMesh(`showcase_rear_stud_${sx > 0 ? 'l' : 'r'}`, rearStudGeo, matFerrule);
      stud.position.set(sx * (L.plinthW * 0.28), 0.022 * S + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.002 * S);
      animGroup.add(stud);
    }
    rearStudGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, deckTopY + 0.022 * S, 0], {
      role: 'energy_core', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
    }));
    corePivot.add(makeMesh('showcase_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false));
  } else {
    const bumperGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.072 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (const [bIdx, bx] of [[1, -L.barrelLen * 0.30], [2, L.barrelLen * 0.26]]) {
      const bumper = makeMesh(`pencil_desk_bumper_${bIdx}`, bumperGeo, matPlinth);
      bumper.position.set(bx, 0.009 * S, 0);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }

  if (hasPencilClip && hasPedestal) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.pencilCenterY, 0], {
      role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.38, 0, -0.22] });
    const rOrbit = L.barrelLen * 0.54;
    const orbitGeo = new THREE.TorusGeometry(rOrbit, 0.012 * S, 8, 28);
    const orbitMesh = makeMesh('showcase_orbit_ring', orbitGeo, matFerrule);
    ringOffset.add(orbitMesh);
    orbitGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.pencilCenterY + L.rBarrel + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_pencil_showcase',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}