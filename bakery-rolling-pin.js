// Asset: bakery_rolling_pin | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6 culinary_food) | Rig: handheld_showcase + roller_pivot
// Vinyl-Chibi Artisan Turned Hardwood Rolling Pin with Optional Pastry Board & Thickness Rings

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
  sceneTags: ['bakery', 'rolling_pin', 'cooking', 'pastry', 'dough', 'food', 'kitchen', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center mass pickup anchor for inventory or tabletop placement',
    grip_l: 'Left ergonomic wooden handle grip anchor',
    grip_r: 'Right ergonomic wooden handle grip anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_maple',
      options: ['warm_maple', 'walnut_artisan', 'pastel_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Maple Baker Set',
      values: {
        colorway: 'warm_maple',
        accentColor: '',
        barrelLength: 0.32,
        hasPastryBoard: true,
        hasThicknessRings: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Patisserie Pin',
      values: {
        colorway: 'pastel_patisserie',
        accentColor: '',
        barrelLength: 0.24,
        hasPastryBoard: false,
        hasThicknessRings: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Walnut Artisan Set',
      values: {
        colorway: 'walnut_artisan',
        accentColor: '',
        barrelLength: 0.42,
        hasPastryBoard: true,
        hasThicknessRings: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Hearth Bakery',
      values: {
        colorway: 'walnut_artisan',
        accentColor: '#FF9E2C',
        barrelLength: 0.34,
        hasPastryBoard: true,
        hasThicknessRings: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Standalone Ringed Pin',
      values: {
        colorway: 'pastel_patisserie',
        accentColor: '#FF6B8B',
        barrelLength: 0.30,
        hasPastryBoard: false,
        hasThicknessRings: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'artisan_sourdough_loaf',
    'pastry_whisk_and_bowl',
    'butter_croissant_basket',
    'baker_flour_sack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_maple', 'walnut_artisan', 'pastel_patisserie'], 'warm_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.24, 0.42, 0.32);
  const hasPastryBoard = options.hasPastryBoard !== undefined ? Boolean(options.hasPastryBoard) : true;
  const hasThicknessRings = options.hasThicknessRings !== undefined ? Boolean(options.hasThicknessRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasPastryBoard, hasThicknessRings, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_maple: {
      woodMain: '#C89258',
      woodDark: '#86542D',
      boardWood: '#D7A872',
      brass: '#D4A24C',
      ring: '#E86A58',
      leather: '#6E4226',
      dough: '#F4DFB4',
      flour: '#FBF7EE',
      inlay: '#FF9E2C'
    },
    walnut_artisan: {
      woodMain: '#7E5032',
      woodDark: '#4E301E',
      boardWood: '#A87449',
      brass: '#E0AE52',
      ring: '#3B8C5A',
      leather: '#4B2E1B',
      dough: '#EED6A5',
      flour: '#FAF4E8',
      inlay: '#FFB347'
    },
    pastel_patisserie: {
      woodMain: '#DFB684',
      woodDark: '#B57B52',
      boardWood: '#EAD0A8',
      brass: '#E2BA6C',
      ring: '#FF85A1',
      leather: '#965A42',
      dough: '#F9E7C2',
      flour: '#FFFDF8',
      inlay: '#FF6B8B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_maple;
  const ringHex = resolveHex(accentColor, pal.ring);
  const inlayHex = resolveHex(accentColor, pal.inlay);

  const S = scaleVal;
  const barrelLen = barrelLength * S;
  const halfBarrel = barrelLen * 0.5;
  const rBarrel = 0.036 * S;
  const ringThick = 0.010 * S;
  const rRingOuter = hasThicknessRings ? rBarrel + ringThick : rBarrel;
  const rAxle = 0.0085 * S;
  const rFerrule = 0.0185 * S;
  const handleLen = 0.098 * S;
  const rHandleNeck = 0.0145 * S;
  const rHandleBelly = 0.0225 * S;
  const boardFootH = 0.008 * S;
  const boardH = 0.024 * S;
  const boardTopY = boardFootH + boardH;
  const boardW = barrelLen + 0.25 * S;
  const boardD = 0.34 * S;
  const endCapW = 0.028 * S;
  const innerBoardW = boardW - endCapW * 2;
  const pinZ = hasPastryBoard ? -0.024 * S : 0;
  const pinCenterY = hasPastryBoard
    ? (hasThicknessRings ? boardTopY + rRingOuter - 0.001 * S : boardTopY + rBarrel + 0.006 * S)
    : rRingOuter;
  const doughTopY = hasThicknessRings ? boardTopY + ringThick + 0.002 * S : boardTopY + 0.009 * S;
  const doughRx = Math.min(halfBarrel - 0.030 * S, 0.135 * S);
  const doughRz = 0.092 * S;
  const rCutter = 0.032 * S;
  const rFlour = 0.035 * S;

  const L = strictLayout({
    S, barrelLen, halfBarrel, rBarrel, ringThick, rRingOuter, rAxle, rFerrule,
    handleLen, rHandleNeck, rHandleBelly, boardFootH, boardH, boardTopY,
    boardW, boardD, endCapW, innerBoardW, pinZ, pinCenterY, doughTopY,
    doughRx, doughRz, rCutter, rFlour
  });

  const matWoodMain = makeMat('mat_pin_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.68, metalness: 0.02, aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_pin_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.64, metalness: 0.03, aoMode: 'warm'
  });
  const matBoard = makeMat('mat_pastry_board', 'wood_natural', {
    color: pal.boardWood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRing = makeMat('mat_thickness_ring', 'secondary_trim', {
    color: ringHex, roughness: 0.42, metalness: 0.04, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_hang_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matDough = makeMat('mat_pastry_dough', 'organic_skin', {
    color: pal.dough, roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matFlour = makeMat('mat_flour_dust', 'stone_mineral', {
    color: pal.flour, roughness: 0.92, metalness: 0.0, aoMode: 'warm'
  });
  const matInlay = makeMat('mat_handle_inlay', 'emissive_core', {
    color: inlayHex, roughness: 0.14, metalness: 0.18,
    emissive: inlayHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: inlayHex, dayEmissiveIntensity: 0.12,
    nightEmissive: inlayHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_maple;
    const rCol = rHex(applied.accentColor, p.ring);
    const iCol = rHex(applied.accentColor, p.inlay);
    if (matByName.mat_pin_wood_main) matByName.mat_pin_wood_main.color.set(p.woodMain);
    if (matByName.mat_pin_wood_dark) matByName.mat_pin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pastry_board) matByName.mat_pastry_board.color.set(p.boardWood);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_thickness_ring) matByName.mat_thickness_ring.color.set(rCol);
    if (matByName.mat_hang_leather) matByName.mat_hang_leather.color.set(p.leather);
    if (matByName.mat_pastry_dough) matByName.mat_pastry_dough.color.set(p.dough);
    if (matByName.mat_flour_dust) matByName.mat_flour_dust.color.set(p.flour);
    if (matByName.mat_handle_inlay) {
      matByName.mat_handle_inlay.color.set(iCol);
      setDayEmissive(matByName.mat_handle_inlay, iCol, 0.12);
      setNightEmissive(matByName.mat_handle_inlay, iCol, 1.25);
    }
  });

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.pinCenterY, L.pinZ], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const barrelGeo = makeLatheProfile([
    [0, -L.halfBarrel],
    [L.rBarrel * 0.72, -L.halfBarrel],
    [L.rBarrel * 0.94, -L.halfBarrel + 0.008 * S],
    [L.rBarrel, -L.halfBarrel + 0.020 * S],
    [L.rBarrel * 1.025, 0],
    [L.rBarrel, L.halfBarrel - 0.020 * S],
    [L.rBarrel * 0.94, L.halfBarrel - 0.008 * S],
    [L.rBarrel * 0.72, L.halfBarrel],
    [0, L.halfBarrel]
  ], 22);
  const barrelMesh = markNamedPart(makeMesh('rolling_pin_barrel', barrelGeo, matWoodMain));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(barrelMesh);
  barrelGeo.dispose();

  const endCapPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBarrel * 0.66, 0],
    [L.rBarrel * 0.62, 0.005 * S],
    [0, 0.005 * S]
  ], 16));
  const inlayBandGeo = makeLatheProfile([
    [L.rBarrel * 0.985, -0.007 * S],
    [L.rBarrel * 1.032, -0.005 * S],
    [L.rBarrel * 1.032, 0.005 * S],
    [L.rBarrel * 0.985, 0.007 * S]
  ], 20);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const plate = makeMesh(`barrel_end_plate_${tag}`, endCapPlateGeo, matBrass);
    plate.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    plate.position.set(sx * (L.halfBarrel - 0.001 * S), 0, 0);
    rollerPivot.add(plate);

    const band = makeMesh(`barrel_inlay_band_${tag}`, inlayBandGeo, matWoodDark);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(sx * (L.halfBarrel - 0.036 * S), 0, 0);
    rollerPivot.add(band);
  }
  endCapPlateGeo.dispose();
  inlayBandGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_bakery_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A341B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5A341B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EST. 1892', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('barrel_bakery_decal', barrelMesh, matCrestDecal, [0.105 * S, 0.044 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: rollerPivot
  });

  const flourSpotGeo = makeSmoothBlob(0.015 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.5, scaleY: 0.28, scaleZ: 1.1, seed: 11
  });
  for (const [fi, fx, fang, fsc] of [
    [1, -0.055 * S, 0.35, 1.0],
    [2, 0.048 * S, -0.42, 0.88],
    [3, 0.008 * S, 2.55, 0.94]
  ]) {
    const spot = makeMesh(`barrel_flour_patch_${fi}`, flourSpotGeo, matFlour, false);
    const rSurface = L.rBarrel * 1.005;
    spot.position.set(fx, Math.cos(fang) * rSurface, Math.sin(fang) * rSurface);
    spot.rotation.set(fang, 0, (rand() - 0.5) * 0.25);
    spot.scale.setScalar(fsc);
    rollerPivot.add(spot);
  }
  flourSpotGeo.dispose();

  if (hasThicknessRings) {
    const ringGeo = makeLatheProfile([
      [L.rBarrel - 0.002 * S, -0.0075 * S],
      [L.rRingOuter - 0.002 * S, -0.0075 * S],
      [L.rRingOuter, -0.0045 * S],
      [L.rRingOuter, 0.0045 * S],
      [L.rRingOuter - 0.002 * S, 0.0075 * S],
      [L.rBarrel - 0.002 * S, 0.0075 * S]
    ], 22);
    const retainerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBarrel * 0.96, -0.009 * S],
      [L.rBarrel + 0.0045 * S, -0.009 * S],
      [L.rBarrel + 0.0045 * S, 0.009 * S],
      [L.rBarrel * 0.96, 0.009 * S]
    ], 18));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'r' : 'l';
      const rx = sx * (L.halfBarrel - 0.016 * S);
      const ring = markNamedPart(makeMesh(`thickness_ring_${tag}`, ringGeo, matRing));
      ring.rotation.z = -Math.PI * 0.5;
      ring.position.set(rx, 0, 0);
      rollerPivot.add(ring);

      const ret = makeMesh(`thickness_retainer_${tag}`, retainerGeo, matBrass);
      ret.rotation.z = -Math.PI * 0.5;
      ret.position.set(rx, 0, 0);
      rollerPivot.add(ret);
    }
    ringGeo.dispose();
    retainerGeo.dispose();
  }

  const axleHalfSpan = L.halfBarrel + L.handleLen * 0.68;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfSpan],
    [L.rAxle, -axleHalfSpan],
    [L.rAxle, axleHalfSpan],
    [0, axleHalfSpan]
  ], 12);
  const axleMesh = makeMesh('rolling_pin_axle', axleGeo, matBrass);
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.pinCenterY, L.pinZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFerrule * 1.12, 0],
    [L.rFerrule * 1.12, 0.006 * S],
    [L.rFerrule, 0.011 * S],
    [L.rFerrule * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ], 16));
  const handleGeo = makeLatheProfile([
    [0, 0.016 * S],
    [L.rHandleNeck, 0.016 * S],
    [L.rHandleNeck * 0.92, 0.030 * S],
    [L.rHandleBelly, 0.062 * S],
    [L.rHandleBelly * 0.94, 0.084 * S],
    [L.rHandleNeck * 0.96, L.handleLen - 0.004 * S],
    [0, L.handleLen]
  ], 18);
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleLen - 0.010 * S],
    [L.rHandleNeck * 1.06, L.handleLen - 0.008 * S],
    [L.rHandleNeck * 0.88, L.handleLen + 0.006 * S],
    [0, L.handleLen + 0.009 * S]
  ], 14));
  const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 1)));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const baseX = sx * (L.halfBarrel - 0.003 * S);

    const ferrule = markNamedPart(makeMesh(`handle_ferrule_${tag}`, ferruleGeo, matBrass));
    ferrule.rotation.z = rotZ;
    ferrule.position.set(baseX, L.pinCenterY, L.pinZ);
    animGroup.add(ferrule);

    const handle = markNamedPart(makeMesh(`handle_grip_${tag}`, handleGeo, matWoodDark));
    handle.rotation.z = rotZ;
    handle.position.set(baseX, L.pinCenterY, L.pinZ);
    animGroup.add(handle);

    const pommel = makeMesh(`handle_pommel_${tag}`, pommelGeo, matBrass);
    pommel.rotation.z = rotZ;
    pommel.position.set(baseX, L.pinCenterY, L.pinZ);
    animGroup.add(pommel);

    const inlay = makeMesh(`handle_inlay_${tag}`, inlayGeo, matInlay, false);
    inlay.position.set(baseX + sx * (L.handleLen + 0.008 * S), L.pinCenterY, L.pinZ);
    animGroup.add(inlay);

    for (const [ri, rzSign] of [[1, 1], [2, -1]]) {
      const riv = makeMesh(`handle_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      riv.position.set(baseX + sx * 0.013 * S, L.pinCenterY, L.pinZ + rzSign * (L.rFerrule * 0.95));
      animGroup.add(riv);
    }
  }
  ferruleGeo.dispose();
  handleGeo.dispose();
  pommelGeo.dispose();
  inlayGeo.dispose();
  rivetGeo.dispose();

  const loopAnchorX = -(L.halfBarrel - 0.003 * S + L.handleLen + 0.004 * S);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.011 * S, 0.013 * S, 0.003 * S, 1, 2.6));
  const clasp = makeMesh('handle_loop_clasp', claspGeo, matBrass);
  clasp.position.set(loopAnchorX - 0.004 * S, L.pinCenterY, L.pinZ);
  animGroup.add(clasp);
  claspGeo.dispose();

  const loopPts = [
    [loopAnchorX - 0.002 * S, L.pinCenterY, L.pinZ + 0.003 * S],
    [loopAnchorX - 0.022 * S, L.pinCenterY - 0.004 * S, L.pinZ + 0.016 * S],
    [loopAnchorX - 0.044 * S, Math.max(0.014 * S, L.pinCenterY - 0.010 * S), L.pinZ],
    [loopAnchorX - 0.022 * S, L.pinCenterY - 0.004 * S, L.pinZ - 0.016 * S],
    [loopAnchorX - 0.002 * S, L.pinCenterY, L.pinZ - 0.003 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 16, 8, { profile: 'strap', aspect: 0.55 });
  const loopMesh = markNamedPart(makeMesh('handle_hang_loop', loopGeo, matLeather));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  let boardMesh = null;
  if (hasPastryBoard) {
    const boardGeo = makeRoundedBox(L.innerBoardW, L.boardH, L.boardD, 0.008 * S, 2, 2.4);
    boardMesh = markNamedPart(makeMesh('pastry_board_base', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardFootH + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const endCapGeo = makeRoundedBox(L.endCapW, L.boardH, L.boardD, 0.007 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`pastry_board_end_${sx > 0 ? 'r' : 'l'}`, endCapGeo, matWoodDark);
      cap.position.set(sx * (L.innerBoardW * 0.5 + L.endCapW * 0.5), L.boardFootH + L.boardH * 0.5, 0);
      animGroup.add(cap);
    }
    endCapGeo.dispose();

    const footGeo = makeRoundedBox(0.036 * S, L.boardFootH + 0.004 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`pastry_board_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
        foot.position.set(
          sx * (L.boardW * 0.5 - 0.038 * S),
          (L.boardFootH + 0.004 * S) * 0.5,
          sz * (L.boardD * 0.5 - 0.038 * S)
        );
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const matBoardDecal = makeCanvasDecal('mat_board_brand_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6A3F21';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#6A3F21';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARTISAN', w * 0.5, h * 0.38, w - 28);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('PASTRY', w * 0.5, h * 0.72, w - 28);
    }, { width: 192, height: 96, roughness: 0.80, metalness: 0.02 });
    mountSurfaceDecal('pastry_board_brand_decal', boardMesh, matBoardDecal, [0.092 * S, 0.040 * S], {
      face: '+y',
      offsetUV: [-(L.innerBoardW * 0.5 - 0.062 * S), -(L.boardD * 0.5 - 0.036 * S)],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const doughThick = L.doughTopY - L.boardTopY + 0.004 * S;
    const doughGeo = makeSmoothBlob(1.0, {
      wSeg: 18, hSeg: 12, amp: 0.065, freq: 2.6,
      scaleX: L.doughRx, scaleY: doughThick * 0.55, scaleZ: L.doughRz, seed: 23
    });
    const doughMesh = markNamedPart(makeMesh('rolled_dough_sheet', doughGeo, matDough));
    doughMesh.position.set(-0.014 * S, L.boardTopY + doughThick * 0.42, 0.018 * S);
    doughMesh.rotation.y = 0.08;
    animGroup.add(doughMesh);
    doughGeo.dispose();

    const flourGeo = makeSmoothBlob(L.rFlour, {
      wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.34, scaleZ: 0.95, seed: 37
    });
    const flourMound = markNamedPart(makeMesh('dough_flour_mound', flourGeo, matFlour));
    flourMound.position.set(-(L.boardW * 0.5 - 0.072 * S), L.boardTopY + 0.006 * S, -(L.boardD * 0.5 - 0.056 * S));
    flourMound.rotation.y = 0.42;
    animGroup.add(flourMound);
    flourGeo.dispose();

    const starOuter = [];
    const starInner = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rOut = i % 2 === 0 ? L.rCutter : L.rCutter * 0.48;
      const rIn = rOut - 0.005 * S;
      starOuter.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
      starInner.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    const cutterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starOuter, 0.022 * S, 0.002 * S, {
      axis: 'y', holes: [starInner], cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const cutterX = L.boardW * 0.5 - 0.068 * S;
    const cutterZ = L.boardD * 0.5 - 0.062 * S;
    const cutterMesh = markNamedPart(makeMesh('cookie_cutter_star', cutterGeo, matBrass));
    cutterMesh.position.set(cutterX, L.boardTopY + 0.010 * S, cutterZ);
    cutterMesh.rotation.y = 0.32;
    animGroup.add(cutterMesh);
    cutterGeo.dispose();

    const cutoutGeo = makeBeveledExtrude(starInner, 0.010 * S, 0.0025 * S, {
      axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
    });
    const cutoutMesh = makeMesh('dough_cutout_star', cutoutGeo, matDough);
    cutoutMesh.position.set(cutterX - 0.068 * S, L.boardTopY + 0.004 * S, cutterZ + 0.014 * S);
    cutoutMesh.rotation.y = -0.22;
    animGroup.add(cutoutMesh);
    cutoutGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.pinCenterY, L.pinZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip_l', animGroup, [-(L.halfBarrel + L.handleLen * 0.52), L.pinCenterY, L.pinZ], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('grip_r', animGroup, [L.halfBarrel + L.handleLen * 0.52, L.pinCenterY, L.pinZ], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(rollerPivot, {
    name: 'col_rolling_pin',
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