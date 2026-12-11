// Asset: bakery_rolling_pin | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan turned-wood rolling pin with rotary barrel pivot, brass ferrules, optional measuring rings & flour-dusted pastry board.

export const meta = {
  id: 'bakery_rolling_pin',
  name: 'Bakery Rolling Pin',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'rotary_barrel', 'customizable_colorway'],
  sceneTags: ['bakery', 'rolling_pin', 'culinary', 'food', 'kitchen', 'pastry', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for collectible placement or inventory preview',
    grip: 'Primary barrel/handle grasp anchor for culinary tool equipping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_maple',
      options: ['artisan_maple', 'french_walnut', 'pastel_patisserie']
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
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    hasPastryBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMeasuringRings: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Maple Rolling Pin',
      values: {
        colorway: 'artisan_maple',
        accentColor: '',
        barrelLength: 0.34,
        hasPastryBoard: true,
        hasMeasuringRings: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Pocket Pastry Roller',
      values: {
        colorway: 'french_walnut',
        accentColor: '',
        barrelLength: 0.24,
        hasPastryBoard: false,
        hasMeasuringRings: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Master Baker Board Set',
      values: {
        colorway: 'french_walnut',
        accentColor: '',
        barrelLength: 0.44,
        hasPastryBoard: true,
        hasMeasuringRings: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Hearth Bakery Set',
      values: {
        colorway: 'pastel_patisserie',
        accentColor: '#FF9E2C',
        barrelLength: 0.36,
        hasPastryBoard: true,
        hasMeasuringRings: false,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Solo Patisserie Pin',
      values: {
        colorway: 'pastel_patisserie',
        accentColor: '#FF6B8B',
        barrelLength: 0.38,
        hasPastryBoard: false,
        hasMeasuringRings: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'artisan_sourdough_loaf',
    'wooden_pastry_brush',
    'ceramic_flour_jar',
    'butter_croissant_platter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_maple', 'french_walnut', 'pastel_patisserie'], 'artisan_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.24, 0.44, 0.34);
  const hasPastryBoard = options.hasPastryBoard !== undefined ? Boolean(options.hasPastryBoard) : true;
  const hasMeasuringRings = options.hasMeasuringRings !== undefined ? Boolean(options.hasMeasuringRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasPastryBoard, hasMeasuringRings, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_maple: {
      barrel: '#D8A66E',
      handle: '#9C6234',
      board: '#B88350',
      foot: '#5B3A21',
      brass: '#D4A24C',
      enamel: '#C93B4B',
      dough: '#F3D69B',
      flour: '#FBF7EE',
      linen: '#EFE4D0',
      glow: '#FF9E2C'
    },
    french_walnut: {
      barrel: '#7C5132',
      handle: '#4E301C',
      board: '#6A4429',
      foot: '#382214',
      brass: '#E2B454',
      enamel: '#3B7A57',
      dough: '#EED092',
      flour: '#F8F4EA',
      linen: '#E6D8C0',
      glow: '#FFB74D'
    },
    pastel_patisserie: {
      barrel: '#E6C296',
      handle: '#6BB8A8',
      board: '#D4A878',
      foot: '#785A42',
      brass: '#E0B860',
      enamel: '#F0718D',
      dough: '#F7DFA8',
      flour: '#FFFDF8',
      linen: '#FFF0F3',
      glow: '#FF6B8B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_maple;
  const enamelHex = resolveHex(accentColor, pal.enamel);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelL = barrelLength * S;
  const halfB = barrelL * 0.5;
  const rBarrel = 0.042 * S;
  const ferruleL = 0.018 * S;
  const rFerrule = 0.023 * S;
  const handleL = 0.105 * S;
  const rHandleNeck = 0.014 * S;
  const rHandleMax = 0.025 * S;
  const rAxle = 0.009 * S;
  const rRing = rBarrel + 0.007 * S;

  const footH = 0.014 * S;
  const boardH = 0.030 * S;
  const boardW = Math.max(barrelL + 0.14 * S, 0.44 * S);
  const boardD = 0.34 * S;
  const boardTopY = footH + boardH;
  const doughThick = 0.014 * S;

  const pinRestR = hasMeasuringRings ? rRing : rBarrel;
  const pinCenterY = hasPastryBoard
    ? boardTopY + doughThick * 0.68 + pinRestR - 0.004 * S
    : pinRestR;
  const pinZ = hasPastryBoard ? 0.028 * S : 0;

  const L = strictLayout({
    S, barrelL, halfB, rBarrel, ferruleL, rFerrule, handleL,
    rHandleNeck, rHandleMax, rAxle, rRing,
    footH, boardH, boardW, boardD, boardTopY, doughThick,
    pinRestR, pinCenterY, pinZ, hasPastryBoard, hasMeasuringRings
  });

  const matBarrel = makeMat('mat_roller_wood', 'wood_natural', {
    color: pal.barrel, roughness: 0.60, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matHandle = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.46, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
  });
  const matBoard = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.board, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matFoot = makeMat('mat_board_foot', 'wood_natural', {
    color: pal.foot, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEnamel = makeMat('mat_accent_enamel', 'secondary_trim', {
    color: enamelHex, roughness: 0.16, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.18
  });
  const matDough = makeMat('mat_pastry_dough', 'organic_skin', {
    color: pal.dough, roughness: 0.70, metalness: 0.0, aoMode: 'warm', microKind: 'cloth_fold'
  });
  const matFlour = makeMat('mat_flour_dust', 'stone_mineral', {
    color: pal.flour, roughness: 0.92, metalness: 0.0, aoMode: 'warm'
  });
  const matLinen = makeMat('mat_linen_ribbon', 'cloth_accent', {
    color: pal.linen, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_emissive_pip', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_maple;
    const eHex = rHex(applied.accentColor, p.enamel);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roller_wood) matByName.mat_roller_wood.color.set(p.barrel);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.board);
    if (matByName.mat_board_foot) matByName.mat_board_foot.color.set(p.foot);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_accent_enamel) matByName.mat_accent_enamel.color.set(eHex);
    if (matByName.mat_pastry_dough) matByName.mat_pastry_dough.color.set(p.dough);
    if (matByName.mat_flour_dust) matByName.mat_flour_dust.color.set(p.flour);
    if (matByName.mat_linen_ribbon) matByName.mat_linen_ribbon.color.set(p.linen);
    if (matByName.mat_emissive_pip) {
      matByName.mat_emissive_pip.color.set(gHex);
      setDayEmissive(matByName.mat_emissive_pip, gHex, 0.15);
      setNightEmissive(matByName.mat_emissive_pip, gHex, 1.35);
    }
  });

  // ---- Optional Artisan Pastry Board, Dough Sheet & Flour Dusting ----
  if (L.hasPastryBoard) {
    const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.013 * S, 2, 2.35);
    const boardMesh = markNamedPart(makeMesh('pastry_board', boardGeo, matBoard));
    boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.024 * S, L.footH * 0.65], [0.022 * S, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`board_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFoot);
        foot.position.set(sx * (L.boardW * 0.5 - 0.048 * S), 0, sz * (L.boardD * 0.5 - 0.046 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const backRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.036 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5));
    const backRail = markNamedPart(makeMesh('board_back_rail', backRailGeo, matHandle));
    backRail.position.set(0, L.boardTopY + 0.004 * S, -L.boardD * 0.5 + 0.016 * S);
    animGroup.add(backRail);
    backRailGeo.dispose();

    const sideHandleGeo = makeTaperedTube([
      [0, 0, -0.052 * S], [0.022 * S, 0, -0.044 * S], [0.026 * S, 0, 0], [0.022 * S, 0, 0.044 * S], [0, 0, 0.052 * S]
    ], 0.007 * S, 12, 8, { profile: 'round' });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const sh = makeMesh(`board_side_handle_${side}`, sideHandleGeo, matBrass);
      sh.position.set(sx * (L.boardW * 0.5 - 0.006 * S), L.footH + L.boardH * 0.5, 0);
      if (sx < 0) sh.rotation.y = Math.PI;
      animGroup.add(sh);
    }
    sideHandleGeo.dispose();

    const doughGeo = makeSmoothBlob(L.barrelL * 0.44, {
      wSeg: 16, hSeg: 10, amp: 0.075, freq: 2.6, scaleX: 1.02, scaleY: 0.11, scaleZ: 0.72, seed: 19
    });
    const doughMesh = markNamedPart(makeMesh('pastry_dough_sheet', doughGeo, matDough));
    doughMesh.position.set(-0.012 * S, L.boardTopY + L.doughThick * 0.42, -0.014 * S);
    animGroup.add(doughMesh);
    doughGeo.dispose();

    const curlPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8 - 0.5;
      curlPts.push([
        -0.012 * S + u * L.barrelL * 0.74,
        L.boardTopY + L.doughThick * 0.72 + Math.sin(u * Math.PI) * 0.002 * S,
        -0.095 * S + Math.cos(u * Math.PI) * 0.012 * S
      ]);
    }
    const curlGeo = makeTaperedTube(curlPts, [0.007 * S, 0.012 * S, 0.011 * S, 0.007 * S], 14, 8, { profile: 'round' });
    const curlMesh = makeMesh('pastry_dough_curl', curlGeo, matDough);
    animGroup.add(curlMesh);
    curlGeo.dispose();

    const flourData = [
      [1, L.boardW * 0.34, -L.boardD * 0.28, 0.044 * S, 0.18, 11],
      [2, -L.boardW * 0.35, L.boardD * 0.24, 0.032 * S, 0.14, 23],
      [3, 0.06 * S, -0.045 * S, 0.036 * S, 0.09, 37]
    ];
    for (const [fi, fx, fz, fr, fsy, fseed] of flourData) {
      const fGeo = makeSmoothBlob(fr, { wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.15, scaleY: fsy, scaleZ: 0.92, seed: fseed });
      const fMesh = makeMesh(`board_flour_patch_${fi}`, fGeo, matFlour, false);
      const baseY = fi === 3 ? L.boardTopY + L.doughThick * 0.85 : L.boardTopY + 0.002 * S;
      fMesh.position.set(fx, baseY, fz);
      fMesh.rotation.y = (rand() - 0.5) * 0.6;
      animGroup.add(fMesh);
      fGeo.dispose();
    }

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.030 * S, 0.005 * S, 1, 2.4));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const chock = makeMesh(`board_pin_stop_${side}`, chockGeo, matFoot);
      chock.position.set(sx * (L.halfB * 0.62), L.boardTopY + 0.005 * S, L.pinZ + L.pinRestR + 0.016 * S);
      animGroup.add(chock);
    }
    chockGeo.dispose();

    const matFrontPlaque = makeCanvasDecal('mat_bakery_front_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4A2C16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B454';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F7DFA8';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.48, w - 40);
    }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('board_front_plaque', boardMesh, matFrontPlaque, [0.16 * S, 0.022 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const matStampDecal = makeCanvasDecal('mat_bakery_brand_stamp', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
      ctx2d.strokeStyle = '#6E4222';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#6E4222';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('EST. 24', cx, cy, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('board_top_stamp', boardMesh, matStampDecal, [0.068 * S, 0.068 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [-L.boardW * 0.34, L.boardD * 0.26],
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  // ---- Stationary Through-Axle & Turned Handles ----
  const axleHalfL = L.halfB + L.ferruleL + L.handleL * 0.55;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfL], [L.rAxle, -axleHalfL], [L.rAxle, axleHalfL], [0, axleHalfL]
  ], 10);
  const axleMesh = markNamedPart(makeMesh('pin_axle_shaft', axleGeo, matBrass));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.pinCenterY, L.pinZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFerrule * 0.92, 0], [L.rFerrule, 0.004 * S],
    [L.rFerrule * 0.96, L.ferruleL * 0.65], [L.rHandleNeck * 1.12, L.ferruleL],
    [0, L.ferruleL]
  ], 14));

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandleNeck * 1.05, 0],
    [L.rHandleNeck * 0.96, L.handleL * 0.16],
    [L.rHandleMax * 0.92, L.handleL * 0.42],
    [L.rHandleMax, L.handleL * 0.62],
    [L.rHandleMax * 0.86, L.handleL * 0.84],
    [L.rHandleMax * 0.56, L.handleL * 0.96],
    [0, L.handleL]
  ], 16);

  const stripeGeo = makeLatheProfile([
    [L.rHandleMax * 0.90, L.handleL * 0.52],
    [L.rHandleMax * 1.06, L.handleL * 0.54],
    [L.rHandleMax * 1.06, L.handleL * 0.68],
    [L.rHandleMax * 0.90, L.handleL * 0.70]
  ], 16);

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S], [L.rHandleMax * 0.54, -0.004 * S],
    [L.rHandleMax * 0.52, 0.006 * S], [L.rHandleMax * 0.34, 0.012 * S], [0, 0.014 * S]
  ], 12));

  const gemGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const ferruleStart = sx * (L.halfB - 0.002 * S);
    const handleStart = sx * (L.halfB + L.ferruleL - 0.004 * S);
    const capStart = sx * (L.halfB + L.ferruleL + L.handleL - 0.006 * S);

    const ferrule = markNamedPart(makeMesh(`pin_ferrule_${side}`, ferruleGeo, matBrass));
    ferrule.rotation.z = rotZ;
    ferrule.position.set(ferruleStart, L.pinCenterY, L.pinZ);
    animGroup.add(ferrule);

    const handle = markNamedPart(makeMesh(`pin_handle_${side}`, handleGeo, matHandle));
    handle.rotation.z = rotZ;
    handle.position.set(handleStart, L.pinCenterY, L.pinZ);
    animGroup.add(handle);

    const stripe = makeMesh(`pin_handle_stripe_${side}`, stripeGeo, matEnamel);
    stripe.rotation.z = rotZ;
    stripe.position.set(handleStart, L.pinCenterY, L.pinZ);
    animGroup.add(stripe);

    const endCap = makeMesh(`pin_endcap_${side}`, endCapGeo, matBrass);
    endCap.rotation.z = rotZ;
    endCap.position.set(capStart, L.pinCenterY, L.pinZ);
    animGroup.add(endCap);

    const endGem = makeMesh(`pin_endcap_gem_${side}`, gemGeo, matGem, false);
    endGem.position.set(capStart + sx * 0.012 * S, L.pinCenterY, L.pinZ);
    animGroup.add(endGem);
  }
  ferruleGeo.dispose();
  handleGeo.dispose();
  stripeGeo.dispose();
  endCapGeo.dispose();
  gemGeo.dispose();

  // ---- Rotary Barrel Pivot & Sculpted Roller Assembly ----
  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.pinCenterY, L.pinZ], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const barrelGeo = makeLatheProfile([
    [0, -L.halfB],
    [L.rBarrel * 0.56, -L.halfB],
    [L.rBarrel * 0.88, -L.halfB + 0.008 * S],
    [L.rBarrel * 0.99, -L.halfB + 0.022 * S],
    [L.rBarrel * 1.02, 0],
    [L.rBarrel * 0.99, L.halfB - 0.022 * S],
    [L.rBarrel * 0.88, L.halfB - 0.008 * S],
    [L.rBarrel * 0.56, L.halfB],
    [0, L.halfB]
  ], 22);
  const barrelMesh = markNamedPart(makeMesh('pin_barrel', barrelGeo, matBarrel));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(barrelMesh);
  barrelGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [L.rBarrel * 0.62, -0.006 * S],
    [L.rBarrel * 0.64, 0.004 * S], [L.rBarrel * 0.52, 0.007 * S], [0, 0.007 * S]
  ], 16));
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBarrel * 0.96, -0.006 * S], [L.rBarrel + 0.003 * S, -0.004 * S],
    [L.rBarrel + 0.003 * S, 0.004 * S], [L.rBarrel * 0.96, 0.006 * S]
  ], 20));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const collar = makeMesh(`pin_barrel_collar_${side}`, collarGeo, matBrass);
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(sx * (L.halfB - 0.003 * S), 0, 0);
    rollerPivot.add(collar);

    const band = makeMesh(`pin_barrel_band_${side}`, bandGeo, matBrass);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(sx * (L.halfB * 0.64), 0, 0);
    rollerPivot.add(band);
  }
  collarGeo.dispose();
  bandGeo.dispose();

  const smudgeGeo = makeSmoothBlob(0.028 * S, {
    wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.65, scaleY: 0.16, scaleZ: 0.85, seed: 41
  });
  for (const [si, sx, sy, sz, rx] of [
    [1, -L.halfB * 0.26, L.rBarrel * 0.98, 0.012 * S, 0.28],
    [2, L.halfB * 0.22, L.rBarrel * 0.96, -0.015 * S, -0.35]
  ]) {
    const smudge = makeMesh(`pin_flour_patch_${si}`, smudgeGeo, matFlour, false);
    smudge.position.set(sx, sy, sz);
    smudge.rotation.x = rx;
    rollerPivot.add(smudge);
  }
  smudgeGeo.dispose();

  // ---- Optional Dough-Thickness Measuring Rings & Bakery Linen Tie ----
  if (L.hasMeasuringRings) {
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBarrel * 0.88, -0.008 * S],
      [L.rRing, -0.007 * S],
      [L.rRing + 0.001 * S, 0],
      [L.rRing, 0.007 * S],
      [L.rBarrel * 0.88, 0.008 * S]
    ], 22));
    const studGeo = new THREE.SphereGeometry(0.0035 * S, 8, 6);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const rxPos = sx * (L.halfB - 0.018 * S);
      const ring = markNamedPart(makeMesh(`pin_measure_ring_${side}`, ringGeo, matEnamel));
      ring.rotation.z = -Math.PI * 0.5;
      ring.position.set(rxPos, 0, 0);
      rollerPivot.add(ring);

      for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`pin_ring_stud_${side}_${k + 1}`, studGeo, matBrass);
        stud.position.set(rxPos, Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing);
        rollerPivot.add(stud);
      }
    }
    ringGeo.dispose();
    studGeo.dispose();

    const tieX = L.halfB + L.ferruleL + L.handleL * 0.16;
    const tiePts = [];
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      tiePts.push([tieX, L.pinCenterY + Math.cos(a) * (L.rHandleNeck + 0.003 * S), L.pinZ + Math.sin(a) * (L.rHandleNeck + 0.003 * S)]);
    }
    const tieGeo = makeTaperedTube(tiePts, 0.004 * S, 14, 6, { closed: true, profile: 'strap' });
    const tieMesh = makeMesh('pin_linen_wrap', tieGeo, matLinen);
    animGroup.add(tieMesh);
    tieGeo.dispose();

    const bowPts = [
      [tieX, L.pinCenterY + L.rHandleNeck + 0.002 * S, L.pinZ],
      [tieX + 0.014 * S, L.pinCenterY + L.rHandleNeck + 0.018 * S, L.pinZ + 0.010 * S],
      [tieX + 0.024 * S, L.pinCenterY + L.rHandleNeck + 0.008 * S, L.pinZ + 0.016 * S]
    ];
    const bowGeo = makeTaperedTube(bowPts, [0.0035 * S, 0.0055 * S, 0.0025 * S], 8, 6, { profile: 'ribbon' });
    const bowMesh = makeMesh('pin_linen_tail', bowGeo, matLinen);
    animGroup.add(bowMesh);
    bowGeo.dispose();
  }

  // ---- Hardware Sockets & Analytical Colliders ----
  addSocket('pickup_center', animGroup, [0, L.pinCenterY, L.pinZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.pinCenterY, L.pinZ], [0, 0, Math.PI * 0.5], {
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