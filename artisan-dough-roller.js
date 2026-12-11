// Asset: artisan_dough_roller | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan culinary dough roller with spinning barrel, brass ferrules, thickness guide rings, and optional pastry board.

export const meta = {
  id: 'artisan_dough_roller',
  name: 'Artisan Dough Roller',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['bakery', 'kitchen', 'dough', 'roller', 'rolling_pin', 'pastry', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor of the dough roller barrel for pickup or kitchen counter placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maple_bakery',
      options: ['maple_bakery', 'walnut_artisan', 'pastel_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasPastryBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasThicknessRings: {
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
      label: 'Maple Bakery Roller',
      values: { colorway: 'maple_bakery', accentColor: '', barrelLength: 0.34, hasPastryBoard: true, hasThicknessRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hand Pin',
      values: { colorway: 'maple_bakery', accentColor: '', barrelLength: 0.26, hasPastryBoard: false, hasThicknessRings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Patisserie',
      values: { colorway: 'walnut_artisan', accentColor: '', barrelLength: 0.44, hasPastryBoard: true, hasThicknessRings: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Hearth Bakery',
      values: { colorway: 'walnut_artisan', accentColor: '#FF9E2C', barrelLength: 0.36, hasPastryBoard: true, hasThicknessRings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Patisserie Guide Roller',
      values: { colorway: 'pastel_patisserie', accentColor: '#FF3B6B', barrelLength: 0.38, hasPastryBoard: false, hasThicknessRings: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sourdough_bread_loaf',
    'ceramic_flour_jar',
    'brass_pastry_cutter',
    'bakery_croissant_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maple_bakery', 'walnut_artisan', 'pastel_patisserie'], 'maple_bakery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.26, 0.44, 0.34);
  const hasPastryBoard = options.hasPastryBoard !== undefined ? Boolean(options.hasPastryBoard) : true;
  const hasThicknessRings = options.hasThicknessRings !== undefined ? Boolean(options.hasThicknessRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasPastryBoard, hasThicknessRings, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    maple_bakery: {
      barrel: '#C9965B',
      handle: '#8B5A32',
      board: '#B07D48',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      dough: '#F4DFB6',
      ceramic: '#FFF6E5',
      accent: '#C93B4B'
    },
    walnut_artisan: {
      barrel: '#7A4E2D',
      handle: '#4E301B',
      board: '#6B4224',
      brass: '#E0AE4E',
      steel: '#A6B4C2',
      dough: '#EFE0BE',
      ceramic: '#3B6E8C',
      accent: '#FF9E2C'
    },
    pastel_patisserie: {
      barrel: '#DFB686',
      handle: '#E88DA4',
      board: '#D8B185',
      brass: '#E2B86B',
      steel: '#C8D3DE',
      dough: '#F8E6C4',
      ceramic: '#A8DDD6',
      accent: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.maple_bakery;
  const ringHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const barrelLen = barrelLength * S;
  const handleLen = 0.108 * S;
  const rBarrel = 0.038 * S;
  const rRing = rBarrel + 0.008 * S;
  const rHandle = 0.019 * S;
  const rAxle = 0.009 * S;
  const footH = 0.012 * S;
  const boardH = 0.028 * S;
  const boardTopY = footH + boardH;
  const doughH = 0.014 * S;
  const totalHalfW = barrelLen * 0.5 + handleLen + 0.018 * S;
  const boardW = totalHalfW * 2 + 0.10 * S;
  const boardD = 0.36 * S;
  const rollerZ = hasPastryBoard ? 0.028 * S : 0;
  const axleY = hasPastryBoard
    ? (boardTopY + (hasThicknessRings ? rRing - 0.002 * S : doughH * 0.72 + rBarrel - 0.004 * S))
    : (hasThicknessRings ? rRing : rBarrel);
  const rCup = 0.044 * S;
  const cupH = 0.056 * S;
  const cupX = -boardW * 0.5 + 0.068 * S;
  const cupZ = -boardD * 0.5 + 0.064 * S;

  const L = strictLayout({
    S, barrelLen, handleLen, rBarrel, rRing, rHandle, rAxle,
    footH, boardH, boardTopY, doughH, totalHalfW, boardW, boardD,
    rollerZ, axleY, rCup, cupH, cupX, cupZ
  });

  const matBarrel = makeMat('mat_roller_wood', 'wood_natural', {
    color: pal.barrel, roughness: 0.72, metalness: 0.02, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matHandle = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.66, metalness: 0.03, microKind: 'wood'
  });
  const matBoard = makeMat('mat_pastry_board', 'wood_natural', {
    color: pal.board, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_axle', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDough = makeMat('mat_dough_sheet', 'organic_skin', {
    color: pal.dough, roughness: 0.58, metalness: 0.0, aoMode: 'warm'
  });
  const matFlour = makeMat('mat_flour_matte', 'stone_mineral', {
    color: '#FAF6EE', roughness: 0.90, metalness: 0.0
  });
  const matCeramic = makeMat('mat_ceramic_glaze', 'primary_surface', {
    color: pal.ceramic, roughness: 0.14, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matRing = makeMat('mat_ring_accent', 'emissive_core', {
    color: ringHex, roughness: 0.34, metalness: 0.06,
    emissive: ringHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
    dayEmissive: ringHex, dayEmissiveIntensity: 0.0,
    nightEmissive: ringHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maple_bakery;
    const rColor = rHex(applied.accentColor, p.accent);
    if (matByName.mat_roller_wood) matByName.mat_roller_wood.color.set(p.barrel);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
    if (matByName.mat_pastry_board) matByName.mat_pastry_board.color.set(p.board);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_axle) matByName.mat_steel_axle.color.set(p.steel);
    if (matByName.mat_dough_sheet) matByName.mat_dough_sheet.color.set(p.dough);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.ceramic);
    if (matByName.mat_ring_accent) {
      matByName.mat_ring_accent.color.set(rColor);
      setDayEmissive(matByName.mat_ring_accent, rColor, 0.0);
      setNightEmissive(matByName.mat_ring_accent, rColor, 1.15);
    }
  });

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.axleY, L.rollerZ], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const halfBL = L.barrelLen * 0.5;
  const barrelGeo = makeLatheProfile([
    [0, -halfBL],
    [L.rBarrel * 0.72, -halfBL],
    [L.rBarrel * 0.96, -halfBL + 0.012 * S],
    [L.rBarrel * 1.02, -halfBL * 0.35],
    [L.rBarrel * 1.03, 0],
    [L.rBarrel * 1.02, halfBL * 0.35],
    [L.rBarrel * 0.96, halfBL - 0.012 * S],
    [L.rBarrel * 0.72, halfBL],
    [0, halfBL]
  ], 20);
  const barrelMesh = markNamedPart(makeMesh('roller_barrel', barrelGeo, matBarrel));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(barrelMesh);
  barrelGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBarrel * 0.99, -0.010 * S],
    [L.rBarrel * 1.055, -0.008 * S],
    [L.rBarrel * 1.055, 0.008 * S],
    [L.rBarrel * 0.99, 0.010 * S]
  ], 18));
  const centerBand = makeMesh('roller_center_band', centerBandGeo, matBrass);
  centerBand.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(centerBand);
  centerBandGeo.dispose();

  const grooveRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBarrel * 0.97, -0.004 * S],
    [L.rBarrel * 1.045, -0.003 * S],
    [L.rBarrel * 1.045, 0.003 * S],
    [L.rBarrel * 0.97, 0.004 * S]
  ], 18));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gr = makeMesh(`roller_groove_ring_${sideTag}`, grooveRingGeo, matBrass);
    gr.rotation.z = -Math.PI * 0.5;
    gr.position.x = sx * (halfBL - 0.036 * S);
    rollerPivot.add(gr);
  }
  grooveRingGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_roller_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3418';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#4A2810';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.42, w - 32);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });
  mountSurfaceDecal('roller_brand_decal', barrelMesh, matStampDecal, [0.068 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: rollerPivot
  });

  const axleGeo = makeLatheProfile([
    [0, -L.totalHalfW],
    [L.rAxle, -L.totalHalfW],
    [L.rAxle, L.totalHalfW],
    [0, L.totalHalfW]
  ], 12);
  const axleMesh = makeMesh('roller_axle_shaft', axleGeo, matSteel);
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, L.rollerZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBarrel * 0.78, 0],
    [L.rBarrel * 0.80, 0.012 * S],
    [L.rHandle * 1.15, 0.022 * S],
    [0, 0.022 * S]
  ], 16));
  const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandle * 1.08, 0],
    [L.rHandle * 1.08, 0.008 * S],
    [0, 0.008 * S]
  ], 14));
  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.88, 0],
    [L.rHandle * 0.74, L.handleLen * 0.16],
    [L.rHandle * 1.06, L.handleLen * 0.45],
    [L.rHandle * 1.18, L.handleLen * 0.72],
    [L.rHandle * 0.95, L.handleLen * 0.92],
    [L.rHandle * 0.55, L.handleLen],
    [0, L.handleLen]
  ], 16);
  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.68, 0],
    [L.rHandle * 0.62, 0.011 * S],
    [L.rHandle * 0.34, 0.018 * S],
    [0, 0.020 * S]
  ], 14));
  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const xShoulder = sx * (halfBL - 0.004 * S);

    const ferrule = makeMesh(`roller_ferrule_${sideTag}`, ferruleGeo, matBrass);
    ferrule.rotation.z = rotZ;
    ferrule.position.set(xShoulder, L.axleY, L.rollerZ);
    animGroup.add(ferrule);

    const washer = makeMesh(`roller_washer_${sideTag}`, washerGeo, matSteel);
    washer.rotation.z = rotZ;
    washer.position.set(xShoulder + sx * 0.018 * S, L.axleY, L.rollerZ);
    animGroup.add(washer);

    const handle = markNamedPart(makeMesh(`roller_handle_${sideTag}`, handleGeo, matHandle));
    handle.rotation.z = rotZ;
    handle.position.set(xShoulder + sx * 0.022 * S, L.axleY, L.rollerZ);
    animGroup.add(handle);

    const endCap = makeMesh(`roller_endcap_${sideTag}`, endCapGeo, matBrass);
    endCap.rotation.z = rotZ;
    endCap.position.set(xShoulder + sx * (0.020 * S + L.handleLen), L.axleY, L.rollerZ);
    animGroup.add(endCap);

    for (const [rIdx, rAng] of [[1, 0.45], [2, Math.PI + 0.45]]) {
      const riv = makeMesh(`roller_rivet_${sideTag}_${rIdx}`, rivetGeo, matBrass);
      riv.position.set(
        xShoulder + sx * 0.008 * S,
        L.axleY + Math.sin(rAng) * (L.rBarrel * 0.78),
        L.rollerZ + Math.cos(rAng) * (L.rBarrel * 0.78)
      );
      animGroup.add(riv);
    }
  }
  ferruleGeo.dispose(); washerGeo.dispose(); handleGeo.dispose(); endCapGeo.dispose(); rivetGeo.dispose();

  if (hasThicknessRings) {
    const guideRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBarrel * 0.90, -0.007 * S],
      [L.rRing, -0.006 * S],
      [L.rRing, 0.006 * S],
      [L.rBarrel * 0.90, 0.007 * S]
    ], 20));
    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBarrel * 0.76, -0.005 * S],
      [L.rBarrel * 0.94, -0.004 * S],
      [L.rBarrel * 0.94, 0.004 * S],
      [L.rBarrel * 0.76, 0.005 * S]
    ], 14));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const ring = markNamedPart(makeMesh(`roller_thickness_ring_${sideTag}`, guideRingGeo, matRing));
      ring.rotation.z = -Math.PI * 0.5;
      ring.position.x = sx * (halfBL - 0.015 * S);
      rollerPivot.add(ring);

      const nut = makeMesh(`roller_ring_collar_${sideTag}`, nutGeo, matSteel);
      nut.rotation.z = -Math.PI * 0.5;
      nut.position.x = sx * (halfBL - 0.006 * S);
      rollerPivot.add(nut);
    }
    guideRingGeo.dispose(); nutGeo.dispose();
  }

  if (hasPastryBoard) {
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.009 * S, 2, 2.35));
    const boardMesh = markNamedPart(makeMesh('pastry_board_base', boardGeo, matBoard));
    boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const boardFootGeo = makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.006 * S, 1, 2.4);
    for (const [fxIdx, sx] of [[1, -1], [2, 1]]) {
      for (const [fzIdx, sz] of [[1, -1], [2, 1]]) {
        const bf = makeMesh(`pastry_board_foot_${fxIdx}_${fzIdx}`, boardFootGeo, matHandle);
        bf.position.set(
          sx * (L.boardW * 0.5 - 0.048 * S),
          L.footH * 0.5,
          sz * (L.boardD * 0.5 - 0.048 * S)
        );
        animGroup.add(bf);
      }
    }
    boardFootGeo.dispose();

    const hangBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.020 * S, 0.004 * S, 1, 2.6));
    const hangBracket = makeMesh('pastry_board_hang_bracket', hangBracketGeo, matBrass);
    hangBracket.position.set(L.boardW * 0.5 - 0.068 * S, L.footH + L.boardH * 0.52, -L.boardD * 0.5 - 0.004 * S);
    animGroup.add(hangBracket);
    hangBracketGeo.dispose();

    const hangRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, 16);
    const hangRing = makeMesh('pastry_board_hang_ring', hangRingGeo, matBrass);
    hangRing.rotation.x = Math.PI * 0.5;
    hangRing.position.set(L.boardW * 0.5 - 0.068 * S, L.footH + L.boardH * 0.52, -L.boardD * 0.5 - 0.024 * S);
    animGroup.add(hangRing);
    hangRingGeo.dispose();

    const matBoardCrest = makeCanvasDecal('mat_board_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5C3A1E';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#5C3A1E';
      ctx2d.font = 'bold 24px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARTISAN', w * 0.5, h * 0.42, w * 0.68);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('PASTRY', w * 0.5, h * 0.64, w * 0.62);
    }, { width: 160, height: 160, clipCircle: true, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('pastry_board_crest_decal', boardMesh, matBoardCrest, [0.064 * S, 0.064 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [L.boardW * 0.34, -L.boardD * 0.32],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const doughGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 16, hSeg: 10, amp: 0.09, freq: 2.6,
      scaleX: (L.barrelLen * 0.92) / (0.23 * S),
      scaleY: L.doughH / (0.23 * S),
      scaleZ: 0.92,
      seed: 19
    });
    const doughMesh = markNamedPart(makeMesh('pastry_dough_sheet', doughGeo, matDough));
    doughMesh.position.set(0.012 * S, L.boardTopY + L.doughH * 0.32, 0.032 * S);
    animGroup.add(doughMesh);
    doughGeo.dispose();

    const doughCurlGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.1, scaleX: 2.4, scaleY: 0.52, scaleZ: 0.85, seed: 31
    });
    for (const [cIdx, cx, cz] of [[1, -0.055 * S, 0.095 * S], [2, 0.072 * S, 0.088 * S]]) {
      const curl = makeMesh(`pastry_dough_curl_${cIdx}`, doughCurlGeo, matDough);
      curl.position.set(cx, L.boardTopY + L.doughH * 0.55, cz);
      curl.rotation.y = (rand() - 0.5) * 0.25;
      animGroup.add(curl);
    }
    doughCurlGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCup * 0.74, 0],
      [L.rCup * 0.98, L.cupH * 0.42],
      [L.rCup * 1.04, L.cupH * 0.88],
      [L.rCup * 0.96, L.cupH],
      [L.rCup * 0.84, L.cupH],
      [L.rCup * 0.80, L.cupH * 0.32],
      [0, L.cupH * 0.24]
    ], 18);
    const cupMesh = markNamedPart(makeMesh('flour_cup_body', cupGeo, matCeramic));
    cupMesh.position.set(L.cupX, L.boardTopY - 0.003 * S, L.cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const moundGeo = makeSmoothBlob(L.rCup * 0.78, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.46, scaleZ: 1.0, seed: 42
    });
    const moundMesh = makeMesh('flour_cup_mound', moundGeo, matFlour);
    moundMesh.position.set(L.cupX, L.boardTopY + L.cupH * 0.76, L.cupZ);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const scoopHeadGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.004 * S],
      [0.013 * S, 0.022 * S],
      [0.010 * S, 0.032 * S],
      [0, 0.034 * S]
    ], 10);
    const scoopHead = makeMesh('flour_scoop_head', scoopHeadGeo, matBarrel);
    scoopHead.position.set(L.cupX + 0.010 * S, L.boardTopY + L.cupH * 0.84, L.cupZ + 0.006 * S);
    scoopHead.rotation.set(0.55, 0.35, -0.45);
    animGroup.add(scoopHead);
    scoopHeadGeo.dispose();

    const scoopHandleGeo = makeRoundedBox(0.008 * S, 0.048 * S, 0.008 * S, 0.0025 * S, 1, 2.4);
    const scoopHandle = makeMesh('flour_scoop_handle', scoopHandleGeo, matHandle);
    scoopHandle.position.set(L.cupX + 0.026 * S, L.boardTopY + L.cupH + 0.012 * S, L.cupZ + 0.018 * S);
    scoopHandle.rotation.set(0.55, 0.35, -0.45);
    animGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const dustGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.12, scaleZ: 1.15, seed: 53
    });
    for (const [dIdx, dx, dz, ds] of [
      [1, L.cupX + 0.072 * S, L.cupZ + 0.018 * S, 1.0],
      [2, -0.024 * S, -0.078 * S, 0.85],
      [3, 0.105 * S, -0.056 * S, 0.72]
    ]) {
      const dust = makeMesh(`flour_dust_patch_${dIdx}`, dustGeo, matFlour, false);
      dust.position.set(dx, L.boardTopY + 0.0015 * S, dz);
      dust.scale.setScalar(ds);
      dust.rotation.y = rand() * Math.PI;
      animGroup.add(dust);
    }
    dustGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.axleY, L.rollerZ], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_dough_roller_main',
    type: hasPastryBoard ? 'box' : 'capsule',
    axis: 'x',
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