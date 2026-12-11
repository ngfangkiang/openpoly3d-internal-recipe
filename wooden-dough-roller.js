// Asset: wooden_dough_roller | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan turned-hardwood dough roller with spinning barrel pivot, brass ferrules, and optional butcher-block pastry board.

export const meta = {
  id: 'wooden_dough_roller',
  name: 'Wooden Dough Roller',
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
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['bakery', 'kitchen', 'cooking', 'dough', 'rolling_pin', 'wood', 'food', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for equipping or picking up the wooden dough roller'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_maple',
      options: ['warm_maple', 'dark_walnut', 'cherry_artisan']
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
      min: 0.22,
      max: 0.40,
      step: 0.02
    },
    hasPastryBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassFerrules: {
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
      label: 'Artisan Maple Bakery Set',
      values: { colorway: 'warm_maple', accentColor: '', barrelLength: 0.30, hasPastryBoard: true, hasBrassFerrules: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Roller',
      values: { colorway: 'cherry_artisan', accentColor: '', barrelLength: 0.22, hasPastryBoard: false, hasBrassFerrules: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Pastry Station',
      values: { colorway: 'dark_walnut', accentColor: '', barrelLength: 0.40, hasPastryBoard: true, hasBrassFerrules: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearthlight Night Bakery',
      values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', barrelLength: 0.32, hasPastryBoard: true, hasBrassFerrules: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Cherry Standalone Pin',
      values: { colorway: 'cherry_artisan', accentColor: '#D4A24C', barrelLength: 0.36, hasPastryBoard: false, hasBrassFerrules: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_sourdough_loaf',
    'wooden_cutting_board',
    'ceramic_flour_jar',
    'brass_bakery_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_maple', 'dark_walnut', 'cherry_artisan'], 'warm_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.22, 0.40, 0.30);
  const hasPastryBoard = options.hasPastryBoard !== undefined ? Boolean(options.hasPastryBoard) : true;
  const hasBrassFerrules = options.hasBrassFerrules !== undefined ? Boolean(options.hasBrassFerrules) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasPastryBoard, hasBrassFerrules, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: hasBrassFerrules ? 'rare' : 'common'
  });

  const PALETTES = {
    warm_maple:     { wood: '#C5925A', darkWood: '#8B5A32', board: '#B6844E', brass: '#D4A24C', steel: '#6E7785', dough: '#F4E1BC', glow: '#FF9E2C' },
    dark_walnut:    { wood: '#7A4E2D', darkWood: '#4E301B', board: '#8F6039', brass: '#E2B456', steel: '#5B6472', dough: '#F2DCAC', glow: '#FFAA33' },
    cherry_artisan: { wood: '#A95C3A', darkWood: '#6E3822', board: '#B9784E', brass: '#D9A84E', steel: '#7A8392', dough: '#F6E5C4', glow: '#FF7F50' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const barrelLen = barrelLength * S;
  const halfBarrel = barrelLen * 0.5;
  const rBarrel = 0.038 * S;
  const rHandle = 0.017 * S;
  const rAxle = 0.0085 * S;
  const handleLen = 0.105 * S;
  const washerThick = 0.008 * S;
  const handleStartX = halfBarrel + washerThick;
  const totalHalfW = handleStartX + handleLen;

  const footH = 0.014 * S;
  const boardH = 0.026 * S;
  const boardW = barrelLen + 0.18 * S;
  const boardD = 0.34 * S;
  const boardTopY = footH + boardH;
  const doughH = 0.014 * S;
  const axleY = hasPastryBoard ? (boardTopY + doughH + rBarrel - 0.004 * S) : rBarrel;

  const L = strictLayout({
    S, barrelLen, halfBarrel, rBarrel, rHandle, rAxle, handleLen,
    washerThick, handleStartX, totalHalfW,
    footH, boardH, boardW, boardD, boardTopY, doughH, axleY
  });

  const matWoodMain = makeMat('mat_roller_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_roller_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02
  });
  const matBoardWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.board, roughness: 0.75, metalness: 0.02
  });
  const matBrass = makeMat('mat_roller_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_roller_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matDough = makeMat('mat_pastry_dough', 'organic_skin', {
    color: pal.dough, roughness: 0.62, metalness: 0.0, aoMode: 'warm'
  });
  const matFlour = makeMat('mat_flour_dust', 'stone_mineral', {
    color: '#FAF5EC', roughness: 0.90, metalness: 0.0
  });
  const matEmblemGlow = makeMat('mat_hearth_emblem', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roller_wood) matByName.mat_roller_wood.color.set(p.wood);
    if (matByName.mat_roller_wood_dark) matByName.mat_roller_wood_dark.color.set(p.darkWood);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.board);
    if (matByName.mat_roller_brass) matByName.mat_roller_brass.color.set(p.brass);
    if (matByName.mat_roller_steel) matByName.mat_roller_steel.color.set(p.steel);
    if (matByName.mat_pastry_dough) matByName.mat_pastry_dough.color.set(p.dough);
    if (matByName.mat_hearth_emblem) {
      matByName.mat_hearth_emblem.color.set(gHex);
      setDayEmissive(matByName.mat_hearth_emblem, gHex, 0.12);
      setNightEmissive(matByName.mat_hearth_emblem, gHex, 1.25);
    }
  });

  const radialSeg = lodSeg(20, 12);

  // Rotating barrel pivot centered strictly on the roller's horizontal X-axis
  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.axleY, 0], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  // Turned hardwood barrel with subtle crown and chamfered shoulders
  const barrelProfile = [
    [0, -L.halfBarrel],
    [L.rBarrel * 0.72, -L.halfBarrel],
    [L.rBarrel * 0.92, -L.halfBarrel + 0.008 * S],
    [L.rBarrel * 0.98, -L.halfBarrel + 0.022 * S],
    [L.rBarrel * 1.02, 0],
    [L.rBarrel * 0.98, L.halfBarrel - 0.022 * S],
    [L.rBarrel * 0.92, L.halfBarrel - 0.008 * S],
    [L.rBarrel * 0.72, L.halfBarrel],
    [0, L.halfBarrel]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, radialSeg);
  const barrelMesh = markNamedPart(makeMesh('roller_barrel', barrelGeo, matWoodMain));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(barrelMesh);
  barrelGeo.dispose();

  // Carved dark-wood accent rings proud of the barrel ends
  const ringProfile = [
    [L.rBarrel * 0.95, -0.007 * S],
    [L.rBarrel + 0.0045 * S, -0.005 * S],
    [L.rBarrel + 0.0045 * S, 0.005 * S],
    [L.rBarrel * 0.95, 0.007 * S]
  ];
  const grooveRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, radialSeg));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const ring = makeMesh(`roller_inlay_ring_${sideTag}`, grooveRingGeo, matWoodDark);
    ring.rotation.z = -Math.PI * 0.5;
    ring.position.set(sx * (L.halfBarrel - 0.026 * S), 0, 0);
    rollerPivot.add(ring);
  }
  grooveRingGeo.dispose();

  // Optional brass ferrules and decorative rivets on barrel shoulders
  if (hasBrassFerrules) {
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBarrel * 0.70, 0],
      [L.rBarrel * 0.96, 0.002 * S],
      [L.rBarrel + 0.005 * S, 0.006 * S],
      [L.rBarrel + 0.005 * S, 0.017 * S],
      [L.rBarrel * 0.96, 0.020 * S],
      [L.rBarrel * 0.70, 0.020 * S]
    ], radialSeg));
    const rivetGeo = new THREE.SphereGeometry(0.0038 * S, 6, 5);
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const ferrule = markNamedPart(makeMesh(`roller_brass_ferrule_${sideTag}`, ferruleGeo, matBrass));
      ferrule.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      ferrule.position.set(sx * (L.halfBarrel + 0.001 * S), 0, 0);
      rollerPivot.add(ferrule);

      for (let ri = 0; ri < 4; ri++) {
        const ang = (ri * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`roller_ferrule_rivet_${sideTag}_${ri + 1}`, rivetGeo, matBrass);
        riv.position.set(
          sx * (L.halfBarrel - 0.011 * S),
          Math.cos(ang) * (L.rBarrel + 0.005 * S),
          Math.sin(ang) * (L.rBarrel + 0.005 * S)
        );
        rollerPivot.add(riv);
      }
    }
    ferruleGeo.dispose();
    rivetGeo.dispose();
  }

  // Burned-in artisan bakery crest decal on the front of the roller barrel
  const matBrandDecal = makeCanvasDecal('mat_roller_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B2B14';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4B2B14';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BAKERY', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.0 });
  mountSurfaceDecal('roller_brand_stamp', barrelMesh, matBrandDecal, [0.095 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: rollerPivot
  });

  // Central continuous steel through-axle bridging barrel and both handles
  const axleHalfL = L.totalHalfW - 0.025 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfL],
    [L.rAxle, -axleHalfL],
    [L.rAxle, axleHalfL],
    [0, axleHalfL]
  ], 10);
  const axleMesh = markNamedPart(makeMesh('roller_axle_rod', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Thrust washers, ergonomic turned handles, neck collars, grip bands, and pommel caps
  const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rAxle * 0.9, 0],
    [L.rHandle * 1.18, 0],
    [L.rHandle * 1.18, L.washerThick],
    [L.rAxle * 0.9, L.washerThick]
  ], 14));

  const handleProfile = [
    [0, 0],
    [L.rHandle * 0.92, 0],
    [L.rHandle * 0.78, L.handleLen * 0.16],
    [L.rHandle * 1.06, L.handleLen * 0.48],
    [L.rHandle * 1.16, L.handleLen * 0.76],
    [L.rHandle * 0.96, L.handleLen * 0.92],
    [L.rHandle * 0.58, L.handleLen],
    [0, L.handleLen]
  ];
  const handleGeo = makeLatheProfile(handleProfile, 16);

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandle * 0.85, 0],
    [L.rHandle * 1.16, 0.002 * S],
    [L.rHandle * 1.16, 0.012 * S],
    [L.rHandle * 0.85, 0.014 * S]
  ], 14));

  const gripBandGeo = makeLatheProfile([
    [L.rHandle * 1.02, -0.005 * S],
    [L.rHandle * 1.24, -0.003 * S],
    [L.rHandle * 1.24, 0.003 * S],
    [L.rHandle * 1.02, 0.005 * S]
  ], 14);

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.64, 0],
    [L.rHandle * 0.52, 0.008 * S],
    [0, 0.011 * S]
  ], 12));

  const hardwareMat = hasBrassFerrules ? matBrass : matWoodDark;
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

    const washer = makeMesh(`roller_washer_${sideTag}`, washerGeo, matSteel);
    washer.rotation.z = rotZ;
    washer.position.set(sx * L.halfBarrel, L.axleY, 0);
    animGroup.add(washer);

    const handle = markNamedPart(makeMesh(`handle_grip_${sideTag}`, handleGeo, matWoodDark));
    handle.rotation.z = rotZ;
    handle.position.set(sx * L.handleStartX, L.axleY, 0);
    animGroup.add(handle);

    const collar = makeMesh(`handle_neck_collar_${sideTag}`, collarGeo, hardwareMat);
    collar.rotation.z = rotZ;
    collar.position.set(sx * (L.handleStartX + 0.002 * S), L.axleY, 0);
    animGroup.add(collar);

    const gripBand = makeMesh(`handle_grip_band_${sideTag}`, gripBandGeo, hardwareMat);
    gripBand.rotation.z = rotZ;
    gripBand.position.set(sx * (L.handleStartX + L.handleLen * 0.52), L.axleY, 0);
    animGroup.add(gripBand);

    const pommel = makeMesh(`handle_pommel_cap_${sideTag}`, pommelCapGeo, hardwareMat);
    pommel.rotation.z = rotZ;
    pommel.position.set(sx * (L.totalHalfW - 0.002 * S), L.axleY, 0);
    animGroup.add(pommel);
  }
  washerGeo.dispose();
  handleGeo.dispose();
  collarGeo.dispose();
  gripBandGeo.dispose();
  pommelCapGeo.dispose();

  // Asymmetric focal accent on right handle: hanging eyelet + glowing hearth maker stud
  const eyeletStemGeo = makeLatheProfile([
    [0, 0],
    [0.0045 * S, 0],
    [0.0045 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 8);
  const eyeletStem = makeMesh('handle_hang_stem', eyeletStemGeo, hardwareMat);
  eyeletStem.rotation.z = -Math.PI * 0.5;
  eyeletStem.position.set(L.totalHalfW + 0.004 * S, L.axleY, 0);
  animGroup.add(eyeletStem);
  eyeletStemGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('handle_hang_ring', hangRingGeo, hasBrassFerrules ? matBrass : matSteel));
  hangRing.position.set(L.totalHalfW + 0.022 * S, L.axleY, 0);
  hangRing.rotation.x = 0.25;
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  const emblemStudGeo = new THREE.SphereGeometry(0.0068 * S, 10, 8);
  const emblemStud = markNamedPart(makeMesh('roller_hearth_stud', emblemStudGeo, matEmblemGlow, false));
  emblemStud.position.set(-L.totalHalfW - 0.007 * S, L.axleY, 0);
  animGroup.add(emblemStud);
  emblemStudGeo.dispose();

  // Optional butcher-block pastry board, rolled dough sheet, flour mound, and wooden bench scraper
  let boardMesh = null;
  if (hasPastryBoard) {
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, 2, 2.35));
    boardMesh = markNamedPart(makeMesh('pastry_board_slab', boardGeo, matBoardWood));
    boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    // End-grain side cleats stepped proud in Y and inset in Z (zero coplanar overlap)
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.boardH + 0.006 * S, L.boardD - 0.016 * S, 0.006 * S, 2, 2.4));
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const cleat = makeMesh(`pastry_board_cleat_${sideTag}`, cleatGeo, matWoodDark);
      cleat.position.set(sx * (L.boardW * 0.5 + 0.008 * S), L.footH + L.boardH * 0.5, 0);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Four chunky corner feet resting strictly on y = 0
    const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.005 * S, 0.044 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`pastry_board_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
        foot.position.set(
          sx * (L.boardW * 0.5 - 0.036 * S),
          (L.footH + 0.005 * S) * 0.5,
          sz * (L.boardD * 0.5 - 0.036 * S)
        );
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Rolled-out organic pastry dough sheet nestled directly under the roller
    const doughGeo = makeSmoothBlob(L.barrelLen * 0.34, {
      wSeg: 18, hSeg: 10, amp: 0.10, freq: 2.6, scaleX: 1.28, scaleY: 0.14, scaleZ: 0.96, seed: 19
    });
    const doughMesh = markNamedPart(makeMesh('rolled_dough_sheet', doughGeo, matDough));
    doughMesh.position.set(-0.01 * S, L.boardTopY + L.doughH * 0.36, 0.006 * S);
    animGroup.add(doughMesh);
    doughGeo.dispose();

    // Soft flour pinch mound in the rear-left corner (clear of roller and dough)
    const flourGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.05, seed: 41
    });
    const flourMesh = markNamedPart(makeMesh('flour_dust_mound', flourGeo, matFlour));
    flourMesh.position.set(-L.boardW * 0.34, L.boardTopY + 0.008 * S, -L.boardD * 0.33);
    animGroup.add(flourMesh);
    flourGeo.dispose();

    // Wooden bench dough scraper resting cleanly in front-right corner
    const scraperGroup = new THREE.Group();
    scraperGroup.name = 'bench_scraper_group';
    scraperGroup.position.set(L.boardW * 0.27, L.boardTopY, L.boardD * 0.34);
    scraperGroup.rotation.y = -0.28 + (rand() - 0.5) * 0.08;
    animGroup.add(scraperGroup);

    const scraperBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.048 * S, 0], [0.048 * S, 0], [0.042 * S, 0.012 * S], [-0.042 * S, 0.012 * S]
    ], 0.036 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const scraperBlade = markNamedPart(makeMesh('bench_scraper_blade', scraperBladeGeo, matSteel));
    scraperBlade.position.set(0, 0.002 * S, 0);
    scraperGroup.add(scraperBlade);
    scraperBladeGeo.dispose();

    const scraperGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.3));
    const scraperGrip = makeMesh('bench_scraper_grip', scraperGripGeo, matWoodDark);
    scraperGrip.position.set(0, 0.010 * S, -0.014 * S);
    scraperGroup.add(scraperGrip);
    scraperGripGeo.dispose();

    // Soft flour-dusting & baker's emblem decal in rear-right corner of the pastry board
    const matFlourDecal = makeCanvasDecal('mat_board_flour_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.05, w * 0.5, h * 0.5, w * 0.46);
      grad.addColorStop(0, 'rgba(250, 245, 236, 0.82)');
      grad.addColorStop(0.55, 'rgba(250, 245, 236, 0.42)');
      grad.addColorStop(1, 'rgba(250, 245, 236, 0.0)');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(110, 68, 34, 0.55)';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(110, 68, 34, 0.65)';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('1892', w * 0.5, h * 0.5, w * 0.45);
    }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, clipCircle: true });
    mountSurfaceDecal('pastry_board_flour_patch', boardMesh, matFlourDecal, [0.10 * S, 0.10 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [L.boardW * 0.33, L.boardD * 0.28],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.axleY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(rollerPivot, {
    name: 'col_dough_roller',
    type: 'capsule',
    axis: 'x',
    parentNode: rollerPivot,
    layer: 'pickup'
  });

  if (boardMesh) {
    addAutoCollider(boardMesh, {
      name: 'col_pastry_board',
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