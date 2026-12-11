// Asset: studio_paint_board | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Ergonomic tilting artist paint board workstation with sliding supply drawer,
// stretched painted canvas, kidney palette, brush jar, and clip-on studio lamp.

export const meta = {
  id: 'studio_paint_board',
  name: 'Studio Paint Board',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'tilting_paint_board', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'easel', 'paint_board', 'drafting', 'furniture', 'creator', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Side tool ledge surface for mugs, palette knives, or small studio props',
    interior_socket: 'Inside sliding front supply drawer for paint tubes, brushes, or sketchbooks',
    slot_1: 'Center of the tilting paint board surface for mounting extra reference cards or clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beech_atelier',
      options: ['beech_atelier', 'walnut_classic', 'slate_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasStudioLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Beech Atelier Paint Board',
      values: { colorway: 'beech_atelier', accentColor: '', boardWidth: 1.05, hasStudioLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sketching Board',
      values: { colorway: 'slate_studio', accentColor: '', boardWidth: 0.85, hasStudioLamp: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Walnut Easel Desk',
      values: { colorway: 'walnut_classic', accentColor: '', boardWidth: 1.30, hasStudioLamp: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Painting Studio',
      values: { colorway: 'walnut_classic', accentColor: '#FF9E2C', boardWidth: 1.10, hasStudioLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Daylight Paint Board',
      values: { colorway: 'beech_atelier', accentColor: '#00E5FF', boardWidth: 1.20, hasStudioLamp: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artist_wooden_stool',
    'studio_paint_caddy_cart',
    'framed_gallery_canvas',
    'ceramic_brush_wash_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beech_atelier', 'walnut_classic', 'slate_studio'], 'beech_atelier');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.85, 1.30, 1.05);
  const hasStudioLamp = options.hasStudioLamp !== undefined ? Boolean(options.hasStudioLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasStudioLamp, openAmount, nightMode, scale: S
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
    beech_atelier:  { wood: '#C89B67', trim: '#8F6238', metal: '#D4A24C', iron: '#383E48', canvas: '#FAF4E8', ceramic: '#EEF2F6', glow: '#FFAE42' },
    walnut_classic: { wood: '#7B4E2D', trim: '#4F301A', metal: '#D8A94E', iron: '#2A2F38', canvas: '#F8F0DF', ceramic: '#DCE6DF', glow: '#FF9E2C' },
    slate_studio:   { wood: '#555E6B', trim: '#3B424D', metal: '#B8C4D0', iron: '#232830', canvas: '#F4F7FA', ceramic: '#E8EDF2', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.beech_atelier;
  const glowHex = resolveHex(accentColor, pal.glow);

  const sideLedgeW = 0.34 * S;
  const boardW = boardWidth * S;
  const deskW = boardW + sideLedgeW + 0.06 * S;
  const deskH = 0.76 * S;
  const deskD = 0.74 * S;
  const topThick = 0.044 * S;
  const apronH = 0.125 * S;
  const legH = deskH - topThick;
  const boardD = 0.64 * S;
  const boardThick = 0.028 * S;
  const canvasW = boardW * 0.80;
  const canvasD = boardD * 0.78;
  const canvasThick = 0.018 * S;
  const boardCenterX = sideLedgeW * 0.5;
  const sideLedgeX = -deskW * 0.5 + sideLedgeW * 0.5 + 0.02 * S;
  const boardFrontZ = deskD * 0.5 - 0.05 * S;
  const boardTiltRad = 0.38 + openAmount * 0.40;
  const drawerW = Math.min(boardW * 0.58, 0.58 * S);
  const drawerH = 0.098 * S;
  const drawerD = 0.48 * S;
  const drawerStroke = 0.28 * S;
  const shelfY = 0.21 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, sideLedgeW, boardW, deskW, deskH, deskD, topThick, apronH, legH,
    boardD, boardThick, canvasW, canvasD, canvasThick,
    boardCenterX, sideLedgeX, boardFrontZ, boardTiltRad,
    drawerW, drawerH, drawerD, drawerStroke, shelfY, smoothness
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matTrim = makeMat('mat_board_trim', 'wood_natural', { color: pal.trim, roughness: 0.78, metalness: 0.02 });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
  const matCanvas = makeMat('mat_canvas_cloth', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matCeramic = makeMat('mat_ceramic_jar', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.06 });
  const matPaintRed = makeMat('mat_paint_red', 'primary_surface', { color: '#D93B4A', roughness: 0.18, metalness: 0.04 });
  const matPaintBlue = makeMat('mat_paint_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.18, metalness: 0.04 });
  const matPaintYellow = makeMat('mat_paint_yellow', 'primary_surface', { color: '#F2B83B', roughness: 0.18, metalness: 0.04 });
  const matPaintGreen = makeMat('mat_paint_green', 'primary_surface', { color: '#3B8C5A', roughness: 0.18, metalness: 0.04 });
  const matPaintCream = makeMat('mat_paint_cream', 'primary_surface', { color: '#FFF6E5', roughness: 0.20, metalness: 0.03 });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beech_atelier;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_canvas_cloth) matByName.mat_canvas_cloth.color.set(p.canvas);
    if (matByName.mat_ceramic_jar) matByName.mat_ceramic_jar.color.set(p.ceramic);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(g);
      setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, g, 1.45);
    }
  });

  // 1. Primary Underframe: Side Ledge Deck, Support Frame & Aprons
  const sideDeck = markNamedPart(makeMesh('side_tool_ledge', makeRoundedBox(L.sideLedgeW, L.topThick, L.deskD, 0.014 * S, 2, L.smoothness), matWood));
  sideDeck.position.set(L.sideLedgeX, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(sideDeck);

  const subDeckW = L.boardW + 0.04 * S;
  const subDeck = markNamedPart(makeMesh('board_sub_frame', makeRoundedBox(subDeckW, L.topThick * 0.85, L.deskD - 0.04 * S, 0.012 * S, 2, L.smoothness), matTrim));
  subDeck.position.set(L.boardCenterX, L.deskH - L.topThick * 0.55, 0);
  animGroup.add(subDeck);

  const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
  const apronBack = markNamedPart(makeMesh('apron_back_panel', makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S), matTrim));
  apronBack.rotation.y = Math.PI;
  apronBack.position.set(0, apronY, -L.deskD * 0.5 + 0.06 * S);
  animGroup.add(apronBack);

  const rearRail = makeMesh('rear_cable_brace', makeRoundedBox(L.deskW - 0.20 * S, 0.045 * S, 0.024 * S, 0.006 * S, 1, 2.5), matIron);
  rearRail.position.set(0, apronY - L.apronH * 0.52, -L.deskD * 0.5 + 0.075 * S);
  animGroup.add(rearRail);

  for (const sgn of [-1, 1]) {
    const sideApron = makeMesh(`apron_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, L.apronH, L.deskD - 0.14 * S, 0.008 * S, 1, 2.5), matTrim);
    sideApron.position.set(sgn * (L.deskW * 0.5 - 0.075 * S), apronY, 0);
    animGroup.add(sideApron);
  }

  // 4 Turned Legs, Brass Ferrules, H-Stretchers & Lower Storage Shelf
  const legGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.021 * S, 0.05 * S], [0.032 * S, L.legH], [0, L.legH]], 10);
  const ferruleGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.023 * S, 0.058 * S], [0, 0.058 * S]], 10);
  const legX = L.deskW * 0.5 - 0.08 * S;
  const legZ = L.deskD * 0.5 - 0.08 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = markNamedPart(makeMesh(`studio_leg_${tag}`, legGeo, matWood));
      leg.position.set(sx * legX, 0, sz * legZ);
      const fer = makeMesh(`studio_ferrule_${tag}`, ferruleGeo, matMetal);
      fer.position.set(sx * legX, 0, sz * legZ);
      animGroup.add(leg, fer);
    }
    makeStrutBetween(`stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legX, L.shelfY, -legZ], [sx * legX, L.shelfY, legZ], 0.016 * S, matTrim, { parent: animGroup, embed: 0.016 * S });
  }
  legGeo.dispose();
  ferruleGeo.dispose();

  makeStrutBetween('stretcher_rear', [-legX, L.shelfY, -legZ], [legX, L.shelfY, -legZ], 0.016 * S, matTrim, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('stretcher_front_brace', [-legX, L.shelfY, -legZ * 0.25], [legX, L.shelfY, -legZ * 0.25], 0.015 * S, matTrim, { parent: animGroup, embed: 0.016 * S });

  const lowerShelf = markNamedPart(makeMesh('lower_storage_shelf', makeRoundedBox(L.deskW - 0.20 * S, 0.026 * S, L.deskD * 0.44, 0.008 * S, 1, 2.5), matWood));
  lowerShelf.position.set(0, L.shelfY + 0.018 * S, -L.deskD * 0.22);
  animGroup.add(lowerShelf);

  // Spare canvases & pigment box on lower storage shelf
  const spareCanvasGeo = makeRoundedBox(0.42 * S, 0.018 * S, 0.28 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 2; i++) {
    const sc = makeMesh(`spare_canvas_${i + 1}`, spareCanvasGeo, matCanvas);
    sc.position.set(0.16 * S, L.shelfY + 0.040 * S + i * 0.020 * S, -L.deskD * 0.22);
    sc.rotation.y = (i === 0 ? 0.04 : -0.06) + (rand() - 0.5) * 0.04;
    animGroup.add(sc);
  }
  spareCanvasGeo.dispose();

  const pigmentBox = makeMesh('lower_pigment_box', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.072 * S, 0.19 * S, 0.008 * S, 1, 2.5)), matTrim);
  pigmentBox.position.set(-L.deskW * 0.26, L.shelfY + 0.067 * S, -L.deskD * 0.22);
  pigmentBox.rotation.y = 0.08;
  const pigmentClasp = makeMesh('lower_pigment_clasp', makeRoundedBox(0.032 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.5), matMetal);
  pigmentClasp.position.set(-L.deskW * 0.26 + 0.008 * S, L.shelfY + 0.072 * S, -L.deskD * 0.22 + 0.098 * S);
  animGroup.add(pigmentBox, pigmentClasp);

  // 2. Sliding Front Supply Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [L.boardCenterX, apronY, L.deskD * 0.5 - 0.06 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('supply_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matMetal);
  drawerPull.position.set(0, 0, 0.024 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Paint tubes nestled inside hollow supply drawer
  const rTube = 0.013 * S;
  const tubeGeo = makeLatheProfile([[0, 0], [rTube * 0.45, 0], [rTube * 0.45, 0.014 * S], [rTube, 0.024 * S], [rTube, 0.095 * S], [0, 0.105 * S]], 8);
  const tubeMats = [matPaintRed, matPaintBlue, matPaintYellow];
  for (let i = 0; i < 3; i++) {
    const tube = makeMesh(`drawer_paint_tube_${i + 1}`, tubeGeo, tubeMats[i]);
    tube.rotation.z = Math.PI * 0.5;
    tube.rotation.y = (i - 1) * 0.08;
    tube.position.set(-0.08 * S + i * 0.09 * S, -L.drawerH * 0.24, -0.14 * S - i * 0.04 * S);
    drawerOff.add(tube);
  }
  tubeGeo.dispose();

  // Rear Notched Tilt Support Rack on Sub-Frame (visible in Back 3/4)
  const tiltRack = markNamedPart(makeMesh('rear_tilt_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.5)), matMetal));
  tiltRack.position.set(L.boardCenterX, L.deskH - 0.002 * S, -L.deskD * 0.5 + 0.11 * S);
  animGroup.add(tiltRack);

  // 3. Hinged Tilting Paint Board Assembly (Zeroed Rest Pose)
  const boardPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [L.boardCenterX, L.deskH, L.boardFrontZ], {
    role: 'board_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [L.boardTiltRad, 0, 0] });

  const paintBoardMesh = markNamedPart(makeMesh('paint_board_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardThick, L.boardD, 0.012 * S, 2, L.smoothness)), matWood));
  paintBoardMesh.position.set(0, L.boardThick * 0.5, -L.boardD * 0.5);
  boardOff.add(paintBoardMesh);

  // Front Brass Piano Hinges
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -L.boardW * 0.32], [2, L.boardW * 0.32]]) {
    const hinge = makeMesh(`board_hinge_${hIdx}`, hingeGeo, matMetal);
    hinge.position.set(hx, 0.006 * S, -0.006 * S);
    boardOff.add(hinge);
  }
  hingeGeo.dispose();

  // Bottom Catch Lip for Brushes & Chalk
  const catchLip = markNamedPart(makeMesh('board_catch_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.94, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.5)), matTrim));
  catchLip.position.set(0, L.boardThick + 0.010 * S, -0.024 * S);
  boardOff.add(catchLip);

  // Resting Brush on the Catch Lip
  makeStrutBetween('lip_brush_handle', [-0.14 * S, L.boardThick + 0.018 * S, -0.048 * S], [0.10 * S, L.boardThick + 0.018 * S, -0.044 * S], [0.005 * S, 0.007 * S], matTrim, { parent: boardOff, embed: 0.004 * S });
  makeStrutBetween('lip_brush_ferrule', [0.095 * S, L.boardThick + 0.018 * S, -0.044 * S], [0.135 * S, L.boardThick + 0.018 * S, -0.043 * S], 0.007 * S, matMetal, { parent: boardOff, embed: 0.004 * S });
  makeStrutBetween('lip_brush_tip', [0.132 * S, L.boardThick + 0.018 * S, -0.043 * S], [0.165 * S, L.boardThick + 0.018 * S, -0.042 * S], [0.007 * S, 0.002 * S], matPaintBlue, { parent: boardOff, embed: 0.004 * S });

  // Rear Stiffening Battens & Prop Struts on Underside of Paint Board (Back 3/4 Detail)
  const battenGeo = makeRoundedBox(0.036 * S, 0.022 * S, L.boardD * 0.78, 0.005 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const batten = makeMesh(`board_rear_batten_${tag}`, battenGeo, matTrim);
    batten.position.set(sgn * L.boardW * 0.30, -0.008 * S, -L.boardD * 0.50);
    boardOff.add(batten);

    makeStrutBetween(
      `board_prop_strut_${tag}`,
      [sgn * L.boardW * 0.30, -0.012 * S, -L.boardD * 0.68],
      [sgn * L.boardW * 0.30, -0.18 * S, -L.boardD * 0.42],
      0.009 * S, matIron, { parent: boardOff, embed: 0.012 * S }
    );
  }
  battenGeo.dispose();

  // Stretched Cotton Canvas Panel & Brass Bulldog Clips
  const canvasMesh = markNamedPart(makeMesh('stretched_canvas', makeRoundedBox(L.canvasW, L.canvasThick, L.canvasD, 0.006 * S, 1, 2.6), matCanvas));
  canvasMesh.position.set(0, L.boardThick + L.canvasThick * 0.5 + 0.002 * S, -L.boardD * 0.52);
  boardOff.add(canvasMesh);

  const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.6));
  const clipWireGeo = new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 6, 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.canvasW * 0.34;
    const cz = -L.boardD * 0.52 - L.canvasD * 0.48;
    const clip = makeMesh(`canvas_clip_${tag}`, clipBodyGeo, matMetal);
    clip.position.set(cx, L.boardThick + L.canvasThick + 0.007 * S, cz);
    const wire = makeMesh(`canvas_clip_wire_${tag}`, clipWireGeo, matMetal);
    wire.position.set(cx, L.boardThick + L.canvasThick + 0.018 * S, cz - 0.014 * S);
    wire.rotation.x = Math.PI * 0.35;
    boardOff.add(clip, wire);
  }
  clipBodyGeo.dispose();
  clipWireGeo.dispose();

  // 512x384 Stylized Landscape Artwork Canvas Decal
  const matArtwork = makeCanvasDecal('mat_canvas_artwork', (ctx2d, w, h) => {
    const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, '#58A6E8');
    sky.addColorStop(0.55, '#F9C97C');
    sky.addColorStop(1, '#FF8E6E');
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, w, h);

    // Sun disc
    ctx2d.fillStyle = '#FFF3C4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.30, h * 0.13, 0, Math.PI * 2);
    ctx2d.fill();

    // Distant stylized mountain ridge
    ctx2d.fillStyle = '#536A96';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.68);
    ctx2d.lineTo(w * 0.24, h * 0.34);
    ctx2d.lineTo(w * 0.48, h * 0.56);
    ctx2d.lineTo(w * 0.74, h * 0.38);
    ctx2d.lineTo(w, h * 0.64);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Rolling foreground hills
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.56, w * 0.62, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.85, h * 0.82, w, h * 0.68);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Painterly path & blossom accents
    ctx2d.strokeStyle = '#F2C572';
    ctx2d.lineWidth = 18;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.96);
    ctx2d.quadraticCurveTo(w * 0.46, h * 0.80, w * 0.54, h * 0.68);
    ctx2d.stroke();

    const blooms = [[0.22, 0.78, '#FF5C77'], [0.30, 0.83, '#FFD166'], [0.76, 0.82, '#FF5C77'], [0.84, 0.77, '#FFF6E5']];
    for (const [bx, by, col] of blooms) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(w * bx, h * by, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Subtle canvas border & artist studio stamp
    ctx2d.strokeStyle = '#FAF4E8';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#2B3340';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ATELIER 01', w - 26, h - 22, w * 0.45);
  }, { width: 512, height: 384, roughness: 0.76, metalness: 0.02, transparent: false });

  mountSurfaceDecal('canvas_painting_decal', canvasMesh, matArtwork, [L.canvasW * 0.94, L.canvasD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: boardOff
  });

  // 4. Side Ledge Artist Palette, Glossy Paint Dabs & Ceramic Brush Jar
  const rPalette = 0.125 * S;
  const palettePts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const lobe = 1.0 + 0.14 * Math.cos(a) - 0.16 * Math.exp(-Math.pow(a - 4.5, 2) * 2.5);
    palettePts.push([Math.cos(a) * rPalette * 1.12 * lobe, Math.sin(a) * rPalette * 0.86 * lobe]);
  }
  const thumbHole = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    thumbHole.push([0.055 * S + Math.cos(a) * 0.020 * S, -0.042 * S + Math.sin(a) * 0.017 * S]);
  }
  const paletteGeo = makeBeveledExtrude(palettePts, 0.012 * S, 0.003 * S, { axis: 'y', bevelSegments: 1, holes: [thumbHole] });
  const paletteMesh = markNamedPart(makeMesh('artist_paint_palette', paletteGeo, matWood));
  const palX = L.sideLedgeX;
  const palZ = 0.14 * S;
  paletteMesh.position.set(palX, L.deskH + 0.006 * S, palZ);
  paletteMesh.rotation.y = 0.25;
  animGroup.add(paletteMesh);
  paletteGeo.dispose();

  const dabGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.1, scaleY: 0.45, scaleZ: 1.0, seed: 3 });
  const dabDefs = [
    [1, -0.068, -0.025, matPaintRed],
    [2, -0.052, 0.032, matPaintYellow],
    [3, -0.004, 0.058, matPaintGreen],
    [4, 0.048, 0.044, matPaintBlue],
    [5, -0.018, -0.058, matPaintCream]
  ];
  for (const [dIdx, dx, dz, dMat] of dabDefs) {
    const dab = makeMesh(`palette_paint_dab_${dIdx}`, dabGeo, dMat);
    dab.position.set(palX + dx * S, L.deskH + 0.014 * S, palZ + dz * S);
    animGroup.add(dab);
  }
  dabGeo.dispose();

  // Turned Ceramic Brush Jar + 4 Angled Paintbrushes
  const jarX = L.sideLedgeX - 0.02 * S;
  const jarZ = -0.17 * S;
  const rJar = 0.048 * S;
  const jarGeo = makeLatheProfile([
    [0, 0], [rJar * 0.82, 0], [rJar, 0.035 * S], [rJar * 0.96, 0.115 * S],
    [rJar * 1.04, 0.128 * S], [rJar * 0.84, 0.128 * S], [rJar * 0.80, 0.030 * S], [0, 0.025 * S]
  ], 12);
  const brushJar = markNamedPart(makeMesh('ceramic_brush_jar', jarGeo, matCeramic));
  brushJar.position.set(jarX, L.deskH, jarZ);
  animGroup.add(brushJar);
  jarGeo.dispose();

  const brushConfigs = [
    [1, -0.022, -0.014, -0.048, -0.026, 0.22, matPaintRed],
    [2, 0.018, -0.018, 0.044, -0.034, 0.24, matPaintBlue],
    [3, -0.012, 0.020, -0.030, 0.046, 0.20, matPaintYellow],
    [4, 0.020, 0.016, 0.042, 0.034, 0.23, matPaintGreen]
  ];
  for (const [bIdx, bx0, bz0, bx1, bz1, bh, tipMat] of brushConfigs) {
    const p0 = [jarX + bx0 * S, L.deskH + 0.03 * S, jarZ + bz0 * S];
    const pMid = [jarX + bx1 * S * 0.82, L.deskH + bh * 0.84 * S, jarZ + bz1 * S * 0.82];
    const pTip = [jarX + bx1 * S, L.deskH + bh * S, jarZ + bz1 * S];
    makeStrutBetween(`jar_brush_handle_${bIdx}`, p0, pMid, [0.0045 * S, 0.0065 * S], matTrim, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween(`jar_brush_tip_${bIdx}`, pMid, pTip, [0.0065 * S, 0.002 * S], tipMat, { parent: animGroup, embed: 0.005 * S });
  }

  // 5. Optional Clip-On Articulated Studio Lamp (Mounted to Top Edge of Paint Board)
  if (hasStudioLamp) {
    const lx = -L.boardW * 0.36;
    const lz = -L.boardD + 0.016 * S;
    const lampClamp = markNamedPart(makeMesh('studio_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.056 * S, 0.008 * S, 1, 2.5)), matIron));
    lampClamp.position.set(lx, L.boardThick * 0.55, lz);
    boardOff.add(lampClamp);

    const pBase = [lx, L.boardThick + 0.018 * S, lz];
    const pElbow = [lx - 0.05 * S, L.boardThick + 0.20 * S, lz - 0.04 * S];
    const pHead = [lx + 0.14 * S, L.boardThick + 0.29 * S, lz + 0.11 * S];
    makeStrutBetween('studio_lamp_arm_lower', pBase, pElbow, 0.009 * S, matMetal, { parent: boardOff, embed: 0.010 * S });
    makeStrutBetween('studio_lamp_arm_upper', pElbow, pHead, 0.008 * S, matMetal, { parent: boardOff, embed: 0.010 * S });

    const jointKnob = makeMesh('studio_lamp_elbow', new THREE.SphereGeometry(0.016 * S, 8, 6), matMetal);
    jointKnob.position.set(pElbow[0], pElbow[1], pElbow[2]);
    boardOff.add(jointKnob);

    const shadeGeo = makeLatheProfile([
      [0, 0.095 * S], [0.026 * S, 0.095 * S], [0.078 * S, 0], [0.070 * S, 0], [0.020 * S, 0.086 * S], [0, 0.086 * S]
    ], 12);
    const lampShade = markNamedPart(makeMesh('studio_lamp_shade', shadeGeo, matIron));
    lampShade.position.set(pHead[0] + 0.02 * S, pHead[1] - 0.055 * S, pHead[2] + 0.02 * S);
    lampShade.rotation.set(0.32, 0, -0.30);
    boardOff.add(lampShade);
    shadeGeo.dispose();

    const rBulb = 0.026 * S;
    const lampBulb = makeMesh('studio_lamp_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
    lampBulb.position.set(pHead[0] + 0.032 * S, pHead[1] - 0.034 * S, pHead[2] + 0.034 * S);
    boardOff.add(lampBulb);
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [L.sideLedgeX, L.deskH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', boardOff, [0, L.boardThick + L.canvasThick + 0.004 * S, -L.boardD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_paint_board_base',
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