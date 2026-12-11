// Asset: bowyer_tiller_tree | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan bowyer's tillering tree with flexing bow stave, notched post, calibrated grid board, ratchet winch lever, and hanging workshop lantern.

export const meta = {
  id: 'bowyer_tiller_tree',
  name: 'Bowyer Tiller Tree',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['crafting', 'workshop', 'bowyer', 'archery', 'woodworking', 'medieval', 'tiller'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top leather-padded cradle holding the bow stave riser',
    slot_2: 'Side cantilevered tool tray for spokeshaves, scrapers, or beeswax pots',
    interior_socket: 'Lower trestle crossbeam shelf for spare bow staves or draw weights',
    top_stack: 'Top crown of the tiller post for small hanging gauges or markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_yew',
      options: ['aged_yew', 'ash_workshop', 'elven_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasGridBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawTension: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Yew Tiller Tree',
      values: { colorway: 'aged_yew', accentColor: '', postHeight: 1.62, hasGridBoard: true, drawTension: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Tiller Post',
      values: { colorway: 'ash_workshop', accentColor: '', postHeight: 1.35, hasGridBoard: false, drawTension: 0.10, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Master Bowyer Rig (Full Draw)',
      values: { colorway: 'elven_walnut', accentColor: '', postHeight: 1.95, hasGridBoard: true, drawTension: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Workshop Tiller',
      values: { colorway: 'aged_yew', accentColor: '#FF9E2C', postHeight: 1.68, hasGridBoard: true, drawTension: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Walnut Tiller Stand',
      values: { colorway: 'elven_walnut', accentColor: '#00E5FF', postHeight: 1.50, hasGridBoard: false, drawTension: 0.55, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bowyer_shaving_horse',
    'fletching_jig_stand',
    'seasoned_yew_stave_rack',
    'archery_target_butt'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_yew', 'ash_workshop', 'elven_walnut'], 'aged_yew');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.35, 1.95, 1.62);
  const hasGridBoard = options.hasGridBoard !== undefined ? Boolean(options.hasGridBoard) : true;
  const drawTension = clamp(options.drawTension, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasGridBoard, drawTension, nightMode, scale: scaleVal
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
    aged_yew:     { timber: '#8D5B34', darkWood: '#5D391F', stave: '#C48A47', leather: '#5A3620', iron: '#3A414A', brass: '#D4A24C', board: '#E6D6B8', cord: '#D8C8A8', flame: '#FF9E2C' },
    ash_workshop: { timber: '#B08A5E', darkWood: '#7A5B3A', stave: '#D9B684', leather: '#6C4328', iron: '#434A54', brass: '#C99B49', board: '#EFE5D1', cord: '#E5DCC8', flame: '#FFAE3B' },
    elven_walnut: { timber: '#5C3C28', darkWood: '#3B2518', stave: '#A86D3A', leather: '#3F281A', iron: '#313842', brass: '#E2B454', board: '#DDD2BE', cord: '#CFC3AB', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_yew;
  const flameHex = resolveHex(accentColor, pal.flame);
  const sm = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const skidW = 0.115 * S;
  const skidH = 0.082 * S;
  const skidL = 0.74 * S;
  const skidHalfX = 0.34 * S;
  const beamW = (skidHalfX * 2 + skidW + 0.04 * S);
  const beamH = 0.086 * S;
  const beamD = 0.165 * S;
  const beamBaseY = skidH - 0.012 * S;
  const beamTopY = beamBaseY + beamH;

  const postW = 0.118 * S;
  const postD = 0.118 * S;
  const postTopY = postHeight * S;
  const postH = postTopY - (beamTopY - 0.024 * S);

  const bowZ = postD * 0.5 + 0.056 * S;
  const bowRiserY = postTopY + 0.042 * S;
  const notchCount = 6;
  const notchTopY = postTopY - 0.24 * S;
  const notchBotY = Math.max(beamTopY + 0.38 * S, postTopY - 0.86 * S);
  const pulleyY = beamTopY + 0.22 * S;
  const trayY = beamTopY + 0.44 * S;
  const boardW = 1.24 * S;
  const boardH = 0.68 * S;
  const boardD = 0.036 * S;
  const boardY = postTopY - 0.30 * S;
  const boardZ = -postD * 0.5 - boardD * 0.5 + 0.008 * S;

  const L = strictLayout({
    S, skidW, skidH, skidL, skidHalfX,
    beamW, beamH, beamD, beamBaseY, beamTopY,
    postW, postD, postTopY, postH,
    bowZ, bowRiserY, notchCount, notchTopY, notchBotY,
    pulleyY, trayY, boardW, boardH, boardD, boardY, boardZ,
    hasGridBoard, drawTension
  });

  const matTimber = makeMat('mat_tiller_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_tiller_darkwood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matStave = makeMat('mat_bow_stave', 'wood_natural', {
    color: pal.stave, roughness: 0.56, metalness: 0.03
  });
  const matLeather = makeMat('mat_tiller_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matIron = makeMat('mat_tiller_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tiller_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBoard = makeMat('mat_tiller_board', 'primary_surface', {
    color: pal.board, roughness: 0.84, metalness: 0.01
  });
  const matCord = makeMat('mat_bowstring_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHorn = makeMat('mat_bow_horn', 'organic_skin', {
    color: '#EFE4CE', roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_yew;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_tiller_timber) matByName.mat_tiller_timber.color.set(p.timber);
    if (matByName.mat_tiller_darkwood) matByName.mat_tiller_darkwood.color.set(p.darkWood);
    if (matByName.mat_bow_stave) matByName.mat_bow_stave.color.set(p.stave);
    if (matByName.mat_tiller_leather) matByName.mat_tiller_leather.color.set(p.leather);
    if (matByName.mat_tiller_iron) matByName.mat_tiller_iron.color.set(p.iron);
    if (matByName.mat_tiller_brass) matByName.mat_tiller_brass.color.set(p.brass);
    if (matByName.mat_tiller_board) matByName.mat_tiller_board.color.set(p.board);
    if (matByName.mat_bowstring_cord) matByName.mat_bowstring_cord.color.set(p.cord);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.16);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.45);
    }
  });

  // 1. Heavy H-Frame Trestle Base & Diagonal Knee Braces
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.014 * S, 2, sm, 0.94);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.014 * S, L.skidH * 0.62, 0.068 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`trestle_skid_${tag}`, skidGeo, matTimber));
    skid.position.set(sx * L.skidHalfX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`skid_shoe_${tag}_${zTag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.skidHalfX, L.skidH * 0.34, sz * (L.skidL * 0.5 - 0.036 * S));
      animGroup.add(shoe);

      const brace = makeStrutBetween(
        `knee_brace_${tag}_${zTag}`,
        [sx * (L.skidHalfX - 0.01 * S), L.skidH * 0.72, sz * (L.skidL * 0.34)],
        [sx * (L.postW * 0.36), L.beamTopY + 0.34 * S, sz * (L.postD * 0.36)],
        [0.026 * S, 0.022 * S],
        matDarkWood,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      brace.userData.isStructuralBrace = true;
    }
  }
  skidGeo.dispose();
  footShoeGeo.dispose();

  const crossBeamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.014 * S, 2, sm, 0.96);
  const crossBeam = markNamedPart(makeMesh('trestle_crossbeam', crossBeamGeo, matDarkWood));
  crossBeam.position.set(0, L.beamBaseY + L.beamH * 0.5, 0);
  animGroup.add(crossBeam);
  crossBeamGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.048 * S, L.postD + 0.032 * S, 0.009 * S, 1, 2.8));
  const postCollar = makeMesh('post_base_collar', collarGeo, matIron);
  postCollar.position.set(0, L.beamTopY + 0.020 * S, 0);
  animGroup.add(postCollar);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.postW * 0.5 + 0.015 * S), L.beamTopY + 0.022 * S, sz * (L.postD * 0.5 + 0.006 * S));
      animGroup.add(rv);
    }
  }

  // 2. Main Vertical Notched Tiller Post & Leather Bow Cradle
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.015 * S, 2, sm, 0.93);
  const postMesh = markNamedPart(makeMesh('tiller_main_post', postGeo, matTimber));
  postMesh.position.set(0, L.beamTopY - 0.024 * S + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  // Carved tiller notches along +Z front face
  const notchPts = [
    [-0.016 * S, -0.024 * S],
    [0.034 * S, 0.004 * S],
    [0.030 * S, 0.020 * S],
    [0.004 * S, 0.022 * S],
    [-0.016 * S, 0.022 * S]
  ];
  const notchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(notchPts, L.postW * 0.56, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const notchLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.60, 0.008 * S, 0.026 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < L.notchCount; i++) {
    const u = i / Math.max(1, L.notchCount - 1);
    const ny = L.notchTopY - u * (L.notchTopY - L.notchBotY);
    const notch = makeMesh(`tiller_notch_${i + 1}`, notchGeo, matDarkWood);
    notch.position.set(0, ny, L.postD * 0.5 - 0.002 * S);
    animGroup.add(notch);

    const lip = makeMesh(`tiller_notch_lip_${i + 1}`, notchLipGeo, matBrass);
    lip.position.set(0, ny - 0.006 * S, L.postD * 0.5 + 0.016 * S);
    animGroup.add(lip);
  }
  notchGeo.dispose();
  notchLipGeo.dispose();

  // Top U-shaped oak bow cradle + leather cushion pad
  const cradlePts = [
    [-0.095 * S, -0.026 * S],
    [0.095 * S, -0.026 * S],
    [0.105 * S, 0.072 * S],
    [0.068 * S, 0.076 * S],
    [0.056 * S, 0.018 * S],
    [-0.056 * S, 0.018 * S],
    [-0.068 * S, 0.076 * S],
    [-0.105 * S, 0.072 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.postD + 0.064 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const cradleMesh = markNamedPart(makeMesh('bow_cradle_yoke', cradleGeo, matDarkWood));
  cradleMesh.position.set(0, L.postTopY, 0.024 * S);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const padGeo = makeRoundedBox(0.118 * S, 0.028 * S, L.postD + 0.078 * S, 0.009 * S, 2, 2.2);
  const cradlePad = markNamedPart(makeMesh('bow_cradle_leather_pad', padGeo, matLeather));
  cradlePad.position.set(0, L.postTopY + 0.022 * S, 0.024 * S);
  animGroup.add(cradlePad);
  padGeo.dispose();

  // 3. Optional Calibrated Tillering Grid Board (Structure Knob)
  if (L.hasGridBoard) {
    const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.4);
    const gridBoard = markNamedPart(makeMesh('tiller_grid_board', boardGeo, matBoard));
    gridBoard.position.set(0, L.boardY, L.boardZ);
    animGroup.add(gridBoard);
    boardGeo.dispose();

    const hRailGeo = makeRoundedBox(L.boardW + 0.036 * S, 0.044 * S, L.boardD + 0.020 * S, 0.008 * S, 1, 2.6);
    for (const sy of [-1, 1]) {
      const rail = makeMesh(`grid_frame_rail_${sy > 0 ? 'top' : 'bot'}`, hRailGeo, matDarkWood);
      rail.position.set(0, L.boardY + sy * (L.boardH * 0.5 + 0.014 * S), L.boardZ);
      animGroup.add(rail);
    }
    hRailGeo.dispose();

    const vRailGeo = makeRoundedBox(0.042 * S, L.boardH + 0.004 * S, L.boardD + 0.016 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const stile = makeMesh(`grid_frame_stile_${sx > 0 ? 'l' : 'r'}`, vRailGeo, matDarkWood);
      stile.position.set(sx * (L.boardW * 0.5 + 0.014 * S), L.boardY, L.boardZ);
      animGroup.add(stile);
    }
    vRailGeo.dispose();

    // Rear iron battens for back_34 structural polish
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.86, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    for (const sy of [-1, 1]) {
      const batten = makeMesh(`grid_back_batten_${sy > 0 ? 'top' : 'bot'}`, battenGeo, matIron);
      batten.position.set(0, L.boardY + sy * (L.boardH * 0.28), L.boardZ - L.boardD * 0.5 - 0.006 * S);
      animGroup.add(batten);
    }
    battenGeo.dispose();

    // Unobstructed Left & Right Limb Symmetry Calibration Decals
    const drawWingChart = (sideLabel) => (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE3C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4C2E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);

      ctx2d.strokeStyle = 'rgba(92, 62, 36, 0.42)';
      ctx2d.lineWidth = 2;
      for (let gx = 32; gx < w - 16; gx += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(gx, 16);
        ctx2d.lineTo(gx, h - 16);
        ctx2d.stroke();
      }
      for (let gy = 36; gy < h - 16; gy += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(16, gy);
        ctx2d.lineTo(w - 16, gy);
        ctx2d.stroke();
      }

      ctx2d.strokeStyle = '#B84B32';
      ctx2d.lineWidth = 3;
      ctx2d.setLineDash([8, 6]);
      ctx2d.beginPath();
      ctx2d.moveTo(18, 46);
      ctx2d.quadraticCurveTo(w * 0.52, 54, w - 18, h - 38);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      ctx2d.fillStyle = '#3E2716';
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(sideLabel, w * 0.5, 32, w - 36);
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText('28" DRAW · SYMMETRY', w * 0.5, h - 18, w - 36);
    };

    const matChartL = makeCanvasDecal('mat_tiller_chart_l', drawWingChart('UPPER LIMB'), {
      width: 256, height: 256, roughness: 0.78, metalness: 0.02
    });
    const matChartR = makeCanvasDecal('mat_tiller_chart_r', drawWingChart('LOWER LIMB'), {
      width: 256, height: 256, roughness: 0.78, metalness: 0.02
    });
    mountSurfaceDecal('tiller_chart_decal_l', gridBoard, matChartL, [L.boardW * 0.38, L.boardH * 0.80], {
      face: '+z', offsetUV: [L.boardW * 0.27, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('tiller_chart_decal_r', gridBoard, matChartR, [L.boardW * 0.38, L.boardH * 0.80], {
      face: '+z', offsetUV: [-L.boardW * 0.27, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 4. Flexing Wooden Bow Stave, Leather Grip, Horn Nocks & Dynamic Bowstring
  const bowHalfSpan = (0.66 - 0.11 * L.drawTension) * S;
  const bowTipDrop = (0.14 + 0.30 * L.drawTension) * S;
  const bowPts = [];
  const bowRadii = [];
  const bowSegs = 12;
  for (let i = 0; i <= bowSegs; i++) {
    const u = (i / bowSegs) * 2 - 1;
    const au = Math.abs(u);
    const bx = u * bowHalfSpan;
    const recurveLift = au > 0.78 ? Math.pow((au - 0.78) / 0.22, 1.4) * 0.022 * S : 0;
    const by = L.bowRiserY - bowTipDrop * Math.pow(au, 1.85) + recurveLift;
    const bz = L.bowZ + Math.sin(au * Math.PI) * 0.012 * S;
    bowPts.push([bx, by, bz]);
    bowRadii.push((0.022 - 0.011 * Math.pow(au, 1.35)) * S);
  }
  const bowGeo = makeTaperedTube(bowPts, bowRadii, 28, 10, {
    profile: 'd_trim', normalHint: [0, 0, 1], aspect: 0.74
  });
  const bowMesh = markNamedPart(makeMesh('tiller_bow_stave', bowGeo, matStave));
  animGroup.add(bowMesh);
  bowGeo.dispose();

  const gripGeo = makeRoundedBox(0.112 * S, 0.044 * S, 0.036 * S, 0.012 * S, 2, 2.2);
  const bowGrip = markNamedPart(makeMesh('bow_riser_grip', gripGeo, matLeather));
  bowGrip.position.set(0, L.bowRiserY, L.bowZ);
  animGroup.add(bowGrip);
  gripGeo.dispose();

  // Horn tip nocks at both ends of the bow
  const nockGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0.004 * S],
    [0.011 * S, 0.028 * S],
    [0.006 * S, 0.046 * S],
    [0, 0.052 * S]
  ], 10);
  const tipL = bowPts[bowSegs];
  const tipR = bowPts[0];
  for (const [tag, tip, prev] of [['l', tipL, bowPts[bowSegs - 1]], ['r', tipR, bowPts[1]]]) {
    const nock = makeMesh(`bow_horn_nock_${tag}`, nockGeo, matHorn);
    nock.position.set(tip[0], tip[1], tip[2]);
    const dir = new THREE.Vector3(tip[0] - prev[0], tip[1] - prev[1], tip[2] - prev[2]).normalize();
    nock.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    animGroup.add(nock);
  }
  nockGeo.dispose();

  // Bowstring pulled down onto the active tiller notch + draw hook + pulley rope
  const activeNotchY = L.notchTopY - L.drawTension * (L.notchTopY - L.notchBotY);
  const hookPos = [0, activeNotchY, L.bowZ - 0.012 * S];
  const rString = 0.0042 * S;

  const strL = makeTaperedTube([tipL, hookPos], [rString, rString], 10, 6);
  animGroup.add(makeMesh('bowstring_left', strL, matCord, false));
  strL.dispose();

  const strR = makeTaperedTube([tipR, hookPos], [rString, rString], 10, 6);
  animGroup.add(makeMesh('bowstring_right', strR, matCord, false));
  strR.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const drawHook = markNamedPart(makeMesh('tiller_draw_hook', hookGeo, matBrass));
  drawHook.position.set(hookPos[0], hookPos[1], hookPos[2]);
  animGroup.add(drawHook);
  hookGeo.dispose();

  const pullCord = makeTaperedTube(
    [hookPos, [0, L.pulleyY + 0.028 * S, L.bowZ - 0.014 * S], [0, L.pulleyY - 0.022 * S, L.postD * 0.5 + 0.018 * S]],
    [0.0052 * S, 0.0052 * S, 0.0052 * S],
    12, 6
  );
  animGroup.add(makeMesh('winch_pull_cord', pullCord, matCord, false));
  pullCord.dispose();

  // 5. Lower Pulley Block & Articulated Winch Lever (hinge_mechanism: lever_pivot)
  const pulleyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.074 * S, 0.008 * S, 1, 2.8));
  const pulleyBracket = markNamedPart(makeMesh('pulley_mount_bracket', pulleyBracketGeo, matIron));
  pulleyBracket.position.set(0, L.pulleyY, L.postD * 0.5 + 0.024 * S);
  animGroup.add(pulleyBracket);
  pulleyBracketGeo.dispose();

  const rPulley = 0.036 * S;
  const pulleyWheelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [rPulley, -0.014 * S],
    [rPulley * 0.78, 0],
    [rPulley, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const pulleyWheel = markNamedPart(makeMesh('tiller_pulley_wheel', pulleyWheelGeo, matBrass));
  pulleyWheel.rotation.z = Math.PI * 0.5;
  pulleyWheel.position.set(0, L.pulleyY, L.postD * 0.5 + 0.044 * S);
  animGroup.add(pulleyWheel);
  pulleyWheelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.postW * 0.5 - 0.028 * S,
    L.pulleyY,
    0.012 * S
  ], {
    role: 'winch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 110] },
    defaultOpenRatio: L.drawTension
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tension_offset', {
    rot: [L.drawTension * 1.25, 0, 0]
  });

  const cogPts = makeCogPoints(10, 0.064 * S, 0.048 * S, 0.48);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.022 * S, 0.004 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const ratchetWheel = markNamedPart(makeMesh('winch_ratchet_gear', ratchetGeo, matIron));
  ratchetWheel.position.set(0.012 * S, 0, 0);
  leverOffset.add(ratchetWheel);
  ratchetGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.165 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const crankArm = makeMesh('winch_crank_arm', crankArmGeo, matBrass);
  crankArm.position.set(-0.014 * S, 0.068 * S, 0);
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankHandleGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0.006 * S],
    [0.020 * S, 0.042 * S],
    [0.017 * S, 0.088 * S],
    [0.012 * S, 0.102 * S],
    [0, 0.106 * S]
  ], 12);
  const crankHandle = markNamedPart(makeMesh('winch_crank_handle', crankHandleGeo, matDarkWood));
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.022 * S, 0.132 * S, 0);
  leverOffset.add(crankHandle);
  crankHandleGeo.dispose();

  // 6. Cantilevered Side Tool Tray (+X) with Spokeshave & Beeswax Pot
  const trayW = 0.24 * S;
  const trayH = 0.026 * S;
  const trayD = 0.18 * S;
  const trayCenterX = L.postW * 0.5 + trayW * 0.5 - 0.010 * S;
  const trayGeo = makeRoundedBox(trayW, trayH, trayD, 0.006 * S, 2, sm);
  const toolTray = markNamedPart(makeMesh('side_tool_tray', trayGeo, matDarkWood));
  toolTray.position.set(trayCenterX, L.trayY, 0);
  animGroup.add(toolTray);
  trayGeo.dispose();

  makeStrutBetween(
    'tool_tray_brace',
    [L.postW * 0.42, L.trayY - 0.14 * S, 0],
    [trayCenterX + 0.05 * S, L.trayY - 0.006 * S, 0],
    [0.016 * S, 0.014 * S],
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  // Beeswax pot & miniature spokeshave resting on tray
  const waxPotGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.002 * S],
    [0.036 * S, 0.026 * S],
    [0.028 * S, 0.048 * S],
    [0.031 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 12);
  const waxPot = makeMesh('bowyer_beeswax_pot', waxPotGeo, matBrass);
  waxPot.position.set(trayCenterX + 0.046 * S, L.trayY + trayH * 0.5 - 0.003 * S, -0.028 * S);
  animGroup.add(waxPot);
  waxPotGeo.dispose();

  const shaveGeo = makeRoundedBox(0.14 * S, 0.020 * S, 0.032 * S, 0.006 * S, 1, 2.4);
  const spokeshave = makeMesh('bowyer_spokeshave', shaveGeo, matStave);
  spokeshave.position.set(trayCenterX - 0.012 * S, L.trayY + trayH * 0.5 + 0.008 * S, 0.042 * S);
  spokeshave.rotation.y = 0.18 + (rand() - 0.5) * 0.08;
  animGroup.add(spokeshave);
  shaveGeo.dispose();

  // 7. Hanging Workshop Oil Lantern (-X) with Day/Night Emissive Flame
  const lanternX = -L.postW * 0.5 - 0.20 * S;
  const hookBaseY = L.postTopY - 0.58 * S;
  const lanternHookY = hookBaseY + 0.14 * S;
  const hookArmGeo = makeTaperedTube([
    [-L.postW * 0.42, hookBaseY, 0.01 * S],
    [-L.postW * 0.5 - 0.09 * S, hookBaseY + 0.09 * S, 0.01 * S],
    [lanternX, lanternHookY, 0.01 * S],
    [lanternX, lanternHookY - 0.035 * S, 0.01 * S]
  ], [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8);
  animGroup.add(makeMesh('lantern_iron_bracket', hookArmGeo, matIron));
  hookArmGeo.dispose();

  const lanternTopY = lanternHookY - 0.042 * S;
  const lanternBodyH = 0.145 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0.004 * S],
    [0.044 * S, 0.026 * S],
    [0.022 * S, 0.042 * S],
    [0, 0.046 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('lantern_brass_hood', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.040 * S, 0.01 * S);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0.006 * S],
    [0.056 * S, 0.028 * S],
    [0.044 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.040 * S - lanternBodyH, 0.01 * S);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlobeGeo = makeLatheProfile([
    [0.036 * S, 0],
    [0.045 * S, lanternBodyH * 0.45],
    [0.036 * S, lanternBodyH * 0.85]
  ], 12);
  const lanternGlobe = makeMesh('lantern_glass_globe', lanternGlobeGeo, matGlass, false);
  lanternGlobe.position.set(lanternX, lanternTopY - 0.040 * S - lanternBodyH + 0.024 * S, 0.01 * S);
  animGroup.add(lanternGlobe);
  lanternGlobeGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0.014 * S],
    [0.011 * S, 0.036 * S],
    [0, 0.052 * S]
  ], 10);
  const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  lanternFlame.position.set(lanternX, lanternTopY - 0.040 * S - lanternBodyH + 0.042 * S, 0.01 * S);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  // Rear spare bowstring coil on brass peg for back_34 richness
  const pegGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.052 * S, 0.005 * S, 1, 2.6);
  const backPeg = makeMesh('rear_string_peg', pegGeo, matBrass);
  backPeg.position.set(0, L.trayY + 0.06 * S, -L.postD * 0.5 - 0.020 * S);
  animGroup.add(backPeg);
  pegGeo.dispose();

  const spareCoil = makeMesh('spare_bowstring_coil', new THREE.TorusGeometry(0.052 * S, 0.008 * S, 8, 16), matCord);
  spareCoil.position.set(0, L.trayY + 0.018 * S, -L.postD * 0.5 - 0.032 * S);
  animGroup.add(spareCoil);

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.bowRiserY, L.bowZ], [0, 0, 0], {
    accepts: ['weapon_ranged', 'tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [trayCenterX, L.trayY + trayH * 0.5, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.beamTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.postTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tiller_stand',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}