// Asset: rolling_pin | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'rolling_pin',
  name: 'Artisan Rolling Pin',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['rolling_pin', 'bakery', 'kitchen', 'culinary', 'food', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for culinary hand carry or display shelf placement',
    grip_l: 'Left handle ergonomic grip point',
    grip_r: 'Right handle ergonomic grip point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_beech',
      options: ['artisan_beech', 'walnut_copper', 'patisserie_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasDoughBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassBands: {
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
      label: 'Artisan Beech Bakery Set',
      values: { colorway: 'artisan_beech', accentColor: '', barrelLength: 0.30, hasDoughBoard: true, hasBrassBands: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Walnut Pin',
      values: { colorway: 'walnut_copper', accentColor: '', barrelLength: 0.24, hasDoughBoard: false, hasBrassBands: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Patisserie Board',
      values: { colorway: 'patisserie_cream', accentColor: '', barrelLength: 0.38, hasDoughBoard: true, hasBrassBands: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Hearthside Night Bakery',
      values: { colorway: 'walnut_copper', accentColor: '#FF9E2C', barrelLength: 0.32, hasDoughBoard: true, hasBrassBands: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Banded French Pin Only',
      values: { colorway: 'patisserie_cream', accentColor: '#FF3B6B', barrelLength: 0.34, hasDoughBoard: false, hasBrassBands: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'artisan_sourdough_loaf',
    'ceramic_mixing_bowl',
    'brass_pastry_whisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_beech', 'walnut_copper', 'patisserie_cream'], 'artisan_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.24, 0.38, 0.30);
  const hasDoughBoard = options.hasDoughBoard !== undefined ? Boolean(options.hasDoughBoard) : true;
  const hasBrassBands = options.hasBrassBands !== undefined ? Boolean(options.hasBrassBands) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasDoughBoard, hasBrassBands, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_beech:    { barrel: '#C68F54', handle: '#7A4926', metal: '#D4A24C', board: '#A47141', dough: '#F6E6C4', leather: '#5A3A22', emblem: '#FF9E2C' },
    walnut_copper:    { barrel: '#6E4726', handle: '#4A2D18', metal: '#C87848', board: '#8B5A32', dough: '#F2DFBA', leather: '#3F2716', emblem: '#FF9E2C' },
    patisserie_cream: { barrel: '#DFB686', handle: '#C93B4B', metal: '#B8C4D0', board: '#C99B6B', dough: '#FFF3DC', leather: '#7A4B2E', emblem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_beech;
  const emblemHex = resolveHex(accentColor, pal.emblem);

  const S = scaleVal;
  const barrelHalfL = barrelLength * 0.5 * S;
  const rBarrel = 0.042 * S;
  const rGuideRing = rBarrel + 0.0055 * S;
  const rAxle = 0.010 * S;
  const washerThick = 0.010 * S;
  const handleLen = 0.105 * S;
  const rHandle = 0.021 * S;
  const handleStartX = barrelHalfL + washerThick - 0.003 * S;
  const handleMidX = handleStartX + handleLen * 0.52;
  const boardW = Math.max(0.46 * S, (barrelHalfL + handleLen) * 2.05);
  const boardH = 0.032 * S;
  const boardD = 0.34 * S;
  const doughThick = 0.014 * S;
  const pinCenterY = hasDoughBoard ? (boardH + doughThick * 0.72 + rBarrel) : rGuideRing;
  const pinCenterZ = hasDoughBoard ? -0.022 * S : 0;

  const L = strictLayout({
    S, barrelHalfL, rBarrel, rGuideRing, rAxle, washerThick,
    handleLen, rHandle, handleStartX, handleMidX,
    boardW, boardH, boardD, doughThick, pinCenterY, pinCenterZ
  });

  const matBarrel = makeMat('mat_pin_barrel', 'wood_natural', {
    color: pal.barrel, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matHandle = makeMat('mat_pin_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.64, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matMetal = makeMat('mat_pin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAxle = makeMat('mat_pin_axle', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matLeather = makeMat('mat_pin_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
  });
  const matBoard = makeMat('mat_pin_board', 'wood_natural', {
    color: pal.board, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matDough = makeMat('mat_pin_dough', 'organic_skin', {
    color: pal.dough, roughness: 0.84, metalness: 0.0, aoMode: 'warm'
  });
  const matButter = makeMat('mat_pin_butter', 'organic_skin', {
    color: '#F7DC79', roughness: 0.32, metalness: 0.0, aoMode: 'warm'
  });
  const matEmblem = makeMat('mat_pin_emblem', 'emissive_core', {
    color: emblemHex, roughness: 0.14, metalness: 0.12,
    emissive: emblemHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: emblemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: emblemHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_beech;
    const eHex = rHex(applied.accentColor, p.emblem);
    if (matByName.mat_pin_barrel) matByName.mat_pin_barrel.color.set(p.barrel);
    if (matByName.mat_pin_handle) matByName.mat_pin_handle.color.set(p.handle);
    if (matByName.mat_pin_metal) matByName.mat_pin_metal.color.set(p.metal);
    if (matByName.mat_pin_leather) matByName.mat_pin_leather.color.set(p.leather);
    if (matByName.mat_pin_board) matByName.mat_pin_board.color.set(p.board);
    if (matByName.mat_pin_dough) matByName.mat_pin_dough.color.set(p.dough);
    if (matByName.mat_pin_emblem) {
      matByName.mat_pin_emblem.color.set(eHex);
      setDayEmissive(matByName.mat_pin_emblem, eHex, 0.14);
      setNightEmissive(matByName.mat_pin_emblem, eHex, 1.25);
    }
  });

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.pinCenterY, L.pinCenterZ], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const barrelGeo = makeLatheProfile([
    [0, -L.barrelHalfL],
    [L.rBarrel * 0.78, -L.barrelHalfL],
    [L.rBarrel * 0.96, -L.barrelHalfL + 0.010 * S],
    [L.rBarrel, -L.barrelHalfL * 0.62],
    [L.rBarrel * 1.03, 0],
    [L.rBarrel, L.barrelHalfL * 0.62],
    [L.rBarrel * 0.96, L.barrelHalfL - 0.010 * S],
    [L.rBarrel * 0.78, L.barrelHalfL],
    [0, L.barrelHalfL]
  ], 20);
  const barrelMesh = markNamedPart(makeMesh('roller_barrel', barrelGeo, matBarrel));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(barrelMesh);
  barrelGeo.dispose();

  const grooveRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBarrel * 0.96, -0.006 * S],
    [L.rBarrel * 1.045, -0.004 * S],
    [L.rBarrel * 1.045, 0.004 * S],
    [L.rBarrel * 0.96, 0.006 * S]
  ], 18));
  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [L.rBarrel * 0.84, -0.005 * S],
    [L.rBarrel * 0.88, 0.004 * S],
    [0, 0.006 * S]
  ], 16));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const groove = makeMesh(`roller_trim_groove_${tag}`, grooveRingGeo, matHandle);
    groove.rotation.z = -Math.PI * 0.5;
    groove.position.set(sx * (L.barrelHalfL - 0.024 * S), 0, 0);
    rollerPivot.add(groove);

    const endCap = makeMesh(`roller_endcap_${tag}`, endCapGeo, matMetal);
    endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endCap.position.set(sx * (L.barrelHalfL - 0.002 * S), 0, 0);
    rollerPivot.add(endCap);
  }
  grooveRingGeo.dispose();
  endCapGeo.dispose();

  if (hasBrassBands) {
    const guideGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBarrel * 0.95, -0.009 * S],
      [L.rGuideRing, -0.006 * S],
      [L.rGuideRing, 0.006 * S],
      [L.rBarrel * 0.95, 0.009 * S]
    ], 20));
    const bandRivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const bandX = sx * (L.barrelHalfL - 0.011 * S);
      const guide = markNamedPart(makeMesh(`roller_guide_ring_${tag}`, guideGeo, matMetal));
      guide.rotation.z = -Math.PI * 0.5;
      guide.position.set(bandX, 0, 0);
      rollerPivot.add(guide);

      for (let ri = 0; ri < 4; ri++) {
        const ang = (ri * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`roller_rivet_${tag}_${ri + 1}`, bandRivetGeo, matMetal);
        riv.position.set(bandX, Math.cos(ang) * (L.rGuideRing - 0.001 * S), Math.sin(ang) * (L.rGuideRing - 0.001 * S));
        rollerPivot.add(riv);
      }
    }
    guideGeo.dispose();
    bandRivetGeo.dispose();
  }

  const axleHalfL = L.handleStartX + 0.045 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfL], [L.rAxle, -axleHalfL], [L.rAxle, axleHalfL], [0, axleHalfL]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('axle_shaft', axleGeo, matAxle));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.pinCenterY, L.pinCenterZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rAxle * 0.85, 0],
    [L.rHandle * 1.02, 0],
    [L.rHandle * 1.02, L.washerThick],
    [L.rAxle * 0.85, L.washerThick]
  ], 14));

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.74, 0],
    [L.rHandle * 0.68, L.handleLen * 0.16],
    [L.rHandle * 0.96, L.handleLen * 0.42],
    [L.rHandle * 1.08, L.handleLen * 0.66],
    [L.rHandle * 0.92, L.handleLen * 0.88],
    [L.rHandle * 0.56, L.handleLen],
    [0, L.handleLen]
  ], 16);

  const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandle * 0.66, 0],
    [L.rHandle * 0.90, 0.003 * S],
    [L.rHandle * 0.90, 0.015 * S],
    [L.rHandle * 0.66, 0.018 * S]
  ], 14));

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.64, 0],
    [L.rHandle * 0.58, 0.007 * S],
    [0, 0.010 * S]
  ], 14));

  const emblemGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0072 * S, 0)));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

    const washer = makeMesh(`axle_washer_${tag}`, washerGeo, matAxle);
    washer.rotation.z = rotZ;
    washer.position.set(sx * (L.barrelHalfL - 0.002 * S), L.pinCenterY, L.pinCenterZ);
    animGroup.add(washer);

    const handleMesh = markNamedPart(makeMesh(`handle_grip_${tag}`, handleGeo, matHandle));
    handleMesh.rotation.z = rotZ;
    handleMesh.position.set(sx * L.handleStartX, L.pinCenterY, L.pinCenterZ);
    animGroup.add(handleMesh);

    const neckRing = makeMesh(`handle_neck_ring_${tag}`, neckRingGeo, matMetal);
    neckRing.rotation.z = rotZ;
    neckRing.position.set(sx * (L.handleStartX + 0.002 * S), L.pinCenterY, L.pinCenterZ);
    animGroup.add(neckRing);

    const pommelCap = makeMesh(`handle_pommel_cap_${tag}`, pommelCapGeo, matMetal);
    pommelCap.rotation.z = rotZ;
    pommelCap.position.set(sx * (L.handleStartX + L.handleLen - 0.002 * S), L.pinCenterY, L.pinCenterZ);
    animGroup.add(pommelCap);

    const emblemGem = makeMesh(`handle_emblem_gem_${tag}`, emblemGemGeo, matEmblem, false);
    emblemGem.position.set(sx * (L.handleStartX + L.handleLen + 0.007 * S), L.pinCenterY, L.pinCenterZ);
    animGroup.add(emblemGem);
  }
  washerGeo.dispose();
  handleGeo.dispose();
  neckRingGeo.dispose();
  pommelCapGeo.dispose();
  emblemGemGeo.dispose();

  const eyeletX = L.handleStartX + L.handleLen * 0.86;
  const eyeletY = L.pinCenterY + L.rHandle * 0.88;
  const eyeletMesh = makeMesh('handle_eyelet_r', new THREE.TorusGeometry(0.0085 * S, 0.0026 * S, 8, 12), matMetal);
  eyeletMesh.position.set(eyeletX, eyeletY, L.pinCenterZ);
  animGroup.add(eyeletMesh);

  const strapPts = [
    [eyeletX, eyeletY, L.pinCenterZ + 0.004 * S],
    [eyeletX + 0.022 * S, eyeletY + 0.014 * S, L.pinCenterZ + 0.018 * S],
    [eyeletX + 0.042 * S, eyeletY + 0.004 * S, L.pinCenterZ + 0.006 * S],
    [eyeletX + 0.038 * S, eyeletY - 0.014 * S, L.pinCenterZ - 0.012 * S],
    [eyeletX + 0.016 * S, eyeletY - 0.010 * S, L.pinCenterZ - 0.014 * S],
    [eyeletX, eyeletY, L.pinCenterZ - 0.004 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.0042 * S, 16, 6, { profile: 'strap' });
  animGroup.add(markNamedPart(makeMesh('handle_hang_loop', strapGeo, matLeather)));
  strapGeo.dispose();

  if (hasDoughBoard) {
    const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.014 * S, 2, 2.35);
    const boardMesh = markNamedPart(makeMesh('pastry_board', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const boardFootGeo = makeRoundedBox(0.065 * S, 0.010 * S, L.boardD * 0.82, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const cleat = makeMesh(`pastry_board_cleat_${sx < 0 ? 'l' : 'r'}`, boardFootGeo, matHandle);
      cleat.position.set(sx * (L.boardW * 0.5 - 0.055 * S), 0.005 * S, 0);
      animGroup.add(cleat);
    }
    boardFootGeo.dispose();

    const doughGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 16, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.48, scaleY: 0.095, scaleZ: 0.92, seed: 11
    });
    const doughMesh = markNamedPart(makeMesh('rolled_pastry_dough', doughGeo, matDough));
    doughMesh.position.set(-0.012 * S, L.boardH + L.doughThick * 0.42, 0.012 * S);
    animGroup.add(doughMesh);
    doughGeo.dispose();

    const puffGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.1, scaleX: 1.12, scaleY: 0.72, scaleZ: 0.95, seed: 23
    });
    for (const [pi, px, pz, ps] of [
      [1, -L.boardW * 0.34, L.boardD * 0.30, 1.0],
      [2, -L.boardW * 0.26, L.boardD * 0.34, 0.76]
    ]) {
      const puff = makeMesh(`dough_puff_${pi}`, puffGeo, matDough);
      puff.position.set(px, L.boardH + 0.011 * S * ps, pz);
      puff.scale.setScalar(ps);
      puff.rotation.y = (rand() - 0.5) * 1.4;
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const butterGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.25);
    const butterMesh = markNamedPart(makeMesh('pastry_butter_pat', butterGeo, matButter));
    butterMesh.position.set(L.boardW * 0.31, L.boardH + 0.009 * S, -L.boardD * 0.28);
    butterMesh.rotation.y = 0.28 + (rand() - 0.5) * 0.14;
    animGroup.add(butterMesh);
    butterGeo.dispose();

    const matStampDecal = makeCanvasDecal('mat_board_stamp_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A3A22';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAKERY', w * 0.5, h * 0.44, w * 0.62);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('EST. 1924', w * 0.5, h * 0.62, w * 0.54);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, clipCircle: true });

    mountSurfaceDecal('pastry_board_brand_stamp', boardMesh, matStampDecal, [0.072 * S, 0.072 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [L.boardW * 0.32, -L.boardD * 0.28],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.pinCenterY, L.pinCenterZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip_l', animGroup, [-L.handleMidX, L.pinCenterY, L.pinCenterZ], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('grip_r', animGroup, [L.handleMidX, L.pinCenterY, L.pinCenterZ], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_rolling_pin_main',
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