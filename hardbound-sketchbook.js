// Asset: hardbound_sketchbook | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Hardbound landscape artist sketchbook with hinged cover, illustrated sketch page, brass corners, and side pencil loop.

export const meta = {
  id: 'hardbound_sketchbook',
  name: 'Hardbound Sketchbook',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'crafting_station'],
  sceneTags: ['sketchbook', 'book', 'art', 'studio', 'crafting', 'stationery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open sketch page surface for resting drawing tools, ink bottles, or reference cards',
    top_stack: 'Top center of front cover for stacking pencils, erasers, or small art supplies',
    slot_1: 'Right-side elastic pen loop for holding a sketching pencil or stylus'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_linen',
      options: ['artisan_linen', 'midnight_leather', 'botanical_cloth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bookWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.32,
      max: 0.58,
      step: 0.02
    },
    hasSketchPencil: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Linen Sketchbook',
      values: { colorway: 'artisan_linen', accentColor: '', bookWidth: 0.44, hasSketchPencil: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Notebook',
      values: { colorway: 'botanical_cloth', accentColor: '', bookWidth: 0.32, hasSketchPencil: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Studio Folio',
      values: { colorway: 'midnight_leather', accentColor: '', bookWidth: 0.58, hasSketchPencil: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Illuminated Folio',
      values: { colorway: 'midnight_leather', accentColor: '#FF9E2C', bookWidth: 0.46, hasSketchPencil: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Botanical Album',
      values: { colorway: 'botanical_cloth', accentColor: '#00E5FF', bookWidth: 0.50, hasSketchPencil: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artist_easel_stand',
    'wooden_paint_palette',
    'brass_desk_lamp',
    'ink_bottle_quill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_linen', 'midnight_leather', 'botanical_cloth'], 'artisan_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookWidth = clamp(options.bookWidth, 0.32, 0.58, 0.44);
  const hasSketchPencil = options.hasSketchPencil !== undefined ? Boolean(options.hasSketchPencil) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookWidth, hasSketchPencil, openAmount, nightMode, scale: scaleVal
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
    artisan_linen:    { cover: '#8C4E32', spine: '#5A311E', endpaper: '#D9C2A3', ribbon: '#C93B4B', pencil: '#D98A3C', brass: '#D4A24C', gem: '#FF9E2C' },
    midnight_leather: { cover: '#2B3548', spine: '#1C2230', endpaper: '#49566E', ribbon: '#D4A24C', pencil: '#3B6EA5', brass: '#E2B857', gem: '#00E5FF' },
    botanical_cloth:  { cover: '#3B6E52', spine: '#264A36', endpaper: '#C8D6B9', ribbon: '#C95B3B', pencil: '#B87333', brass: '#CFA34A', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_linen;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const coverW = bookWidth * S;
  const coverD = coverW * 0.74;
  const boardT = 0.015 * S;
  const boardBevel = 0.0045 * S;
  const pageInsetX = 0.014 * S;
  const pageInsetZ = 0.014 * S;
  const pageW = coverW - pageInsetX * 2;
  const pageD = coverD - pageInsetZ * 1.6;
  const pageH = 0.044 * S;
  const pageBottomY = boardT;
  const pageTopY = boardT + pageH;
  const lidHingeY = pageTopY + 0.002 * S;
  const lidHingeZ = -coverD * 0.5;
  const spineT = 0.018 * S;
  const spineH = boardT * 2 + pageH + 0.004 * S;
  const rPencil = 0.011 * S;
  const rRivet = 0.0042 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, coverW, coverD, boardT, boardBevel,
    pageInsetX, pageInsetZ, pageW, pageD, pageH,
    pageBottomY, pageTopY, lidHingeY, lidHingeZ,
    spineT, spineH, rPencil, rRivet, smoothness
  });

  const matCover = makeMat('mat_sketch_cover', 'primary_surface', {
    color: pal.cover, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: colorway === 'midnight_leather' ? 'leather' : 'cloth_fold'
  });
  const matSpine = makeMat('mat_sketch_spine', 'cloth_accent', {
    color: pal.spine, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matPages = makeMat('mat_sketch_pages', 'secondary_trim', {
    color: '#F5EDE0', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matPageEdge = makeMat('mat_sketch_page_edge', 'secondary_trim', {
    color: '#E6DAC6', roughness: 0.90, metalness: 0.0
  });
  const matEndpaper = makeMat('mat_sketch_endpaper', 'cloth_accent', {
    color: pal.endpaper, roughness: 0.82, metalness: 0.0
  });
  const matRibbon = makeMat('mat_sketch_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.52, metalness: 0.04
  });
  const matBrass = makeMat('mat_sketch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_sketch_dark_metal', 'metal_hardware', {
    color: '#343A42', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matPencilWood = makeMat('mat_pencil_wood', 'wood_natural', {
    color: pal.pencil, roughness: 0.66, metalness: 0.02
  });
  const matPencilCone = makeMat('mat_pencil_cone', 'wood_natural', {
    color: '#E5C39C', roughness: 0.74, metalness: 0.01
  });
  const matEraser = makeMat('mat_pencil_eraser', 'organic_skin', {
    color: '#E88C8C', roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_linen;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_sketch_cover) matByName.mat_sketch_cover.color.set(p.cover);
    if (matByName.mat_sketch_spine) matByName.mat_sketch_spine.color.set(p.spine);
    if (matByName.mat_sketch_endpaper) matByName.mat_sketch_endpaper.color.set(p.endpaper);
    if (matByName.mat_sketch_ribbon) matByName.mat_sketch_ribbon.color.set(p.ribbon);
    if (matByName.mat_sketch_brass) matByName.mat_sketch_brass.color.set(p.brass);
    if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.pencil);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  // 1. Back Hardcover Board & Curved Spine
  const backCoverGeo = makeRoundedBox(L.coverW, L.boardT, L.coverD, L.boardBevel, 2, L.smoothness);
  const backCoverMesh = markNamedPart(makeMesh('sketchbook_back_cover', backCoverGeo, matCover));
  backCoverMesh.position.set(0, L.boardT * 0.5, 0);
  animGroup.add(backCoverMesh);
  backCoverGeo.dispose();

  const spineGeo = makeRoundedBox(L.coverW + 0.004 * S, L.spineH, L.spineT, 0.007 * S, 2, 2.2);
  const spineMesh = markNamedPart(makeMesh('sketchbook_spine', spineGeo, matSpine));
  spineMesh.position.set(0, L.spineH * 0.5, -L.coverD * 0.5 - L.spineT * 0.25);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Raised bookbinding spine ribs (4 along X) + woven endbands for back-3/4 richness
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.spineH + 0.006 * S, L.spineT + 0.007 * S, 0.004 * S, 1, 2.4));
  for (const [idx, frac] of [-0.36, -0.12, 0.12, 0.36].entries()) {
    const rib = makeMesh(`spine_rib_${idx + 1}`, ribGeo, matSpine);
    rib.position.set(L.coverW * frac, L.spineH * 0.5, -L.coverD * 0.5 - L.spineT * 0.28);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const endbandGeo = makeRoundedBox(0.012 * S, L.pageH + 0.004 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const band = makeMesh(`spine_endband_${sx > 0 ? 'l' : 'r'}`, endbandGeo, matRibbon);
    band.position.set(sx * (L.pageW * 0.5 + 0.002 * S), L.pageBottomY + L.pageH * 0.5, -L.coverD * 0.5 + 0.008 * S);
    animGroup.add(band);
  }
  endbandGeo.dispose();

  // 2. Cream Sketch Paper Block & Layered Deckled Page Signatures
  const pageBlockGeo = makeRoundedBox(L.pageW, L.pageH, L.pageD, 0.003 * S, 1, 2.6, { flatAxes: ['y'] });
  const pageBlockMesh = markNamedPart(makeMesh('sketchbook_page_block', pageBlockGeo, matPages));
  pageBlockMesh.position.set(0, L.pageBottomY + L.pageH * 0.5, L.pageInsetZ * 0.2);
  animGroup.add(pageBlockMesh);
  pageBlockGeo.dispose();

  const frontEdgeGeo = makeRoundedBox(L.pageW - 0.008 * S, L.pageH * 0.30, 0.005 * S, 0.0015 * S, 1, 2.6);
  const sideEdgeGeo = makeRoundedBox(0.005 * S, L.pageH * 0.30, L.pageD - 0.008 * S, 0.0015 * S, 1, 2.6);
  for (const [tier, yFrac] of [0.28, 0.72].entries()) {
    const yPos = L.pageBottomY + L.pageH * yFrac;
    const fEdge = makeMesh(`page_edge_front_${tier + 1}`, frontEdgeGeo, matPageEdge);
    fEdge.position.set(0, yPos, L.pageInsetZ * 0.2 + L.pageD * 0.5 + 0.0015 * S);
    animGroup.add(fEdge);

    for (const sx of [-1, 1]) {
      const sEdge = makeMesh(`page_edge_${sx > 0 ? 'l' : 'r'}_${tier + 1}`, sideEdgeGeo, matPageEdge);
      sEdge.position.set(sx * (L.pageW * 0.5 + 0.0015 * S), yPos, L.pageInsetZ * 0.2);
      animGroup.add(sEdge);
    }
  }
  frontEdgeGeo.dispose();
  sideEdgeGeo.dispose();

  // Illustrated top sketch page decal (visible when cover opens)
  const matPageDecal = makeCanvasDecal('mat_sketch_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF3E6';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle drafting grid
    ctx2d.strokeStyle = 'rgba(130, 115, 95, 0.18)';
    ctx2d.lineWidth = 1.5;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }

    // Outer ink frame
    ctx2d.strokeStyle = '#3C322A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    // Left study: botanical leaf & geometric compass
    ctx2d.strokeStyle = '#2E2620';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.48, 72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30 - 92, h * 0.48); ctx2d.lineTo(w * 0.30 + 92, h * 0.48);
    ctx2d.moveTo(w * 0.30, h * 0.48 - 92); ctx2d.lineTo(w * 0.30, h * 0.48 + 92);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(59, 110, 82, 0.28)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.30, h * 0.48, 30, 56, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    // Right study: faceted crystal elevation + notes
    ctx2d.strokeStyle = '#3A2E25';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.70, h * 0.24);
    ctx2d.lineTo(w * 0.80, h * 0.44);
    ctx2d.lineTo(w * 0.75, h * 0.68);
    ctx2d.lineTo(w * 0.65, h * 0.68);
    ctx2d.lineTo(w * 0.60, h * 0.44);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.70, h * 0.24); ctx2d.lineTo(w * 0.70, h * 0.68);
    ctx2d.moveTo(w * 0.60, h * 0.44); ctx2d.lineTo(w * 0.80, h * 0.44);
    ctx2d.stroke();

    // Handwritten-style caption
    ctx2d.fillStyle = '#3C322A';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIELD STUDY · FOLIO IV', w * 0.5, h - 42, w - 80);
  }, { width: 512, height: 384, roughness: 0.88, metalness: 0.0 });

  mountSurfaceDecal('sketch_page_art', pageBlockMesh, matPageDecal, [L.pageW * 0.90, L.pageD * 0.88], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Silk Bookmark Ribbon & Brass Charm (draped neatly to floor >= 0.004*S)
  const ribbonPts = [
    [-L.coverW * 0.16, L.pageBottomY + L.pageH * 0.62, L.pageInsetZ * 0.2 + L.pageD * 0.5 - 0.015 * S],
    [-L.coverW * 0.16, L.pageBottomY + L.pageH * 0.56, L.coverD * 0.5 + 0.010 * S],
    [-L.coverW * 0.15, L.boardT + 0.006 * S, L.coverD * 0.5 + 0.028 * S],
    [-L.coverW * 0.13, 0.005 * S, L.coverD * 0.5 + 0.068 * S],
    [-L.coverW * 0.11, 0.004 * S, L.coverD * 0.5 + 0.102 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.013 * S, 0.013 * S, 0.014 * S, 0.014 * S, 0.012 * S], 14, 8, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0]
  });
  const ribbonMesh = markNamedPart(makeMesh('bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.014 * S], [0.010 * S, 0], [0, -0.014 * S], [-0.010 * S, 0]],
    0.0045 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const charmMesh = makeMesh('bookmark_charm', charmGeo, matBrass);
  charmMesh.position.set(-L.coverW * 0.11, 0.005 * S, L.coverD * 0.5 + 0.106 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // 4. Lower Clasp Catch Plate & Back Cover Brass Corner Guards
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boardT + 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  const catchPlate = markNamedPart(makeMesh('clasp_catch_plate', catchGeo, matBrass));
  catchPlate.position.set(0, L.boardT * 0.5 + 0.005 * S, L.coverD * 0.5 + 0.004 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  const cornerPts = [
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.013 * S],
    [0.013 * S, 0.013 * S], [0.013 * S, 0.044 * S], [0, 0.044 * S]
  ];
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.boardT + 0.006 * S, 0.0025 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const bc = makeMesh(`back_corner_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matBrass);
    bc.position.set(sx * (L.coverW * 0.5 + 0.002 * S), L.boardT * 0.5, L.coverD * 0.5 + 0.002 * S);
    bc.rotation.y = sx > 0 ? Math.PI : -Math.PI * 0.5;
    animGroup.add(bc);
  }

  // 5. Articulated Front Hardcover (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.coverW, L.boardT, L.coverD, L.boardBevel, 2, L.smoothness);
  const frontCoverMesh = markNamedPart(makeMesh('sketchbook_front_cover', frontCoverGeo, matCover));
  frontCoverMesh.position.set(0, L.boardT * 0.5, L.coverD * 0.5);
  lidOffset.add(frontCoverMesh);
  frontCoverGeo.dispose();

  // Contrasting endpaper lining on underside of front cover (stepped cleanly inside)
  const endpaperGeo = makeRoundedBox(L.coverW - 0.032 * S, 0.004 * S, L.coverD - 0.032 * S, 0.0012 * S, 1, 2.6);
  const endpaperMesh = makeMesh('front_endpaper', endpaperGeo, matEndpaper);
  endpaperMesh.position.set(0, 0.001 * S, L.coverD * 0.5);
  lidOffset.add(endpaperMesh);
  endpaperGeo.dispose();

  // Raised brass-framed title plaque on front cover
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW * 0.54, 0.006 * S, L.coverD * 0.34, 0.002 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('front_title_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.boardT + 0.002 * S, L.coverD * 0.44);
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_cover_title_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.55)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SKETCHBOOK', w * 0.5, h * 0.44, w - 64);

    ctx2d.fillStyle = '#CFA34A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ARCHIVAL · 180 GSM', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('front_cover_decal', plaqueMesh, matCoverDecal, [L.coverW * 0.48, L.coverD * 0.28], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 4 Front Cover Brass Corner Protectors + Chunky Rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const corners = [
    ['fl', 1, 1, Math.PI, L.coverW * 0.5 - 0.016 * S, L.coverD - 0.016 * S],
    ['fr', -1, 1, -Math.PI * 0.5, -L.coverW * 0.5 + 0.016 * S, L.coverD - 0.016 * S],
    ['bl', 1, -1, Math.PI * 0.5, L.coverW * 0.5 - 0.016 * S, 0.016 * S],
    ['br', -1, -1, 0, -L.coverW * 0.5 + 0.016 * S, 0.016 * S]
  ];
  for (const [tag, sx, sz, rotY, rx, rz] of corners) {
    const cg = makeMesh(`front_corner_${tag}`, cornerGuardGeo, matBrass);
    cg.position.set(sx * (L.coverW * 0.5 + 0.002 * S), L.boardT * 0.5, sz > 0 ? L.coverD + 0.002 * S : -0.002 * S);
    cg.rotation.y = rotY;
    lidOffset.add(cg);

    const rv = makeMesh(`front_rivet_${tag}`, rivetGeo, matDarkMetal);
    rv.position.set(rx, L.boardT + 0.003 * S, rz);
    lidOffset.add(rv);
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Hinged Front Clasp Strap + Focal Emissive Cabochon Gem (affordance & night accent)
  const claspStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.068 * S, 0.003 * S, 1, 2.6));
  const claspStrap = markNamedPart(makeMesh('clasp_strap', claspStrapGeo, matSpine));
  claspStrap.position.set(0, L.boardT + 0.002 * S, L.coverD - 0.022 * S);
  lidOffset.add(claspStrap);
  claspStrapGeo.dispose();

  const claspBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const claspBezel = makeMesh('clasp_bezel', claspBezelGeo, matBrass);
  claspBezel.position.set(0, -0.006 * S, L.coverD + 0.008 * S);
  lidOffset.add(claspBezel);
  claspBezelGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const claspGem = markNamedPart(makeMesh('clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, -0.006 * S, L.coverD + 0.018 * S);
  lidOffset.add(claspGem);
  claspGemGeo.dispose();

  // 6. Optional Structure: Side Elastic Pen Loop & Sculpted Graphite Sketching Pencil
  if (hasSketchPencil) {
    const pX = L.coverW * 0.5 + L.rPencil + 0.005 * S;
    const pY = L.boardT + L.pageH * 0.52;
    const pLen = L.coverD * 0.80;

    const loopPts = [
      [L.coverW * 0.5 - 0.012 * S, pY + L.rPencil * 0.9, 0],
      [pX, pY + L.rPencil * 1.15, 0],
      [pX + L.rPencil * 1.18, pY, 0],
      [pX, pY - L.rPencil * 1.15, 0],
      [L.coverW * 0.5 - 0.012 * S, pY - L.rPencil * 0.9, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.014 * S, 14, 8, {
      profile: 'strap', aspect: 0.25, normalHint: [0, 0, 1]
    });
    const penLoop = markNamedPart(makeMesh('pen_loop', loopGeo, matSpine));
    animGroup.add(penLoop);
    loopGeo.dispose();

    const barrelLen = pLen * 0.72;
    const barrelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rPencil, L.rPencil, barrelLen, 6)));
    const barrelMesh = markNamedPart(makeMesh('pencil_barrel', barrelGeo, matPencilWood));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(pX, pY, -pLen * 0.04);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const ferruleLen = pLen * 0.11;
    const ferruleGeo = makeLatheProfile([
      [0, -ferruleLen * 0.5],
      [L.rPencil * 1.04, -ferruleLen * 0.5],
      [L.rPencil * 1.08, -ferruleLen * 0.2],
      [L.rPencil * 1.02, 0],
      [L.rPencil * 1.08, ferruleLen * 0.2],
      [L.rPencil * 1.04, ferruleLen * 0.5],
      [0, ferruleLen * 0.5]
    ], 12);
    const ferruleMesh = makeMesh('pencil_ferrule', ferruleGeo, matBrass);
    ferruleMesh.rotation.x = Math.PI * 0.5;
    ferruleMesh.position.set(pX, pY, -pLen * 0.04 - barrelLen * 0.5 - ferruleLen * 0.45);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const eraserLen = pLen * 0.08;
    const eraserGeo = makeLatheProfile([
      [0, -eraserLen * 0.5],
      [L.rPencil * 0.96, -eraserLen * 0.5],
      [L.rPencil * 0.96, eraserLen * 0.25],
      [L.rPencil * 0.72, eraserLen * 0.48],
      [0, eraserLen * 0.5]
    ], 12);
    const eraserMesh = makeMesh('pencil_eraser', eraserGeo, matEraser);
    eraserMesh.rotation.x = -Math.PI * 0.5;
    eraserMesh.position.set(pX, pY, -pLen * 0.04 - barrelLen * 0.5 - ferruleLen - eraserLen * 0.42);
    animGroup.add(eraserMesh);
    eraserGeo.dispose();

    const coneLen = pLen * 0.14;
    const coneGeo = makeLatheProfile([
      [0, 0],
      [L.rPencil * 0.96, 0],
      [L.rPencil * 0.34, coneLen],
      [0, coneLen]
    ], 10);
    const coneMesh = makeMesh('pencil_cone', coneGeo, matPencilCone);
    coneMesh.rotation.x = Math.PI * 0.5;
    coneMesh.position.set(pX, pY, -pLen * 0.04 + barrelLen * 0.5 - 0.002 * S);
    animGroup.add(coneMesh);
    coneGeo.dispose();

    const tipLen = pLen * 0.055;
    const tipGeo = makeLatheProfile([
      [0, 0],
      [L.rPencil * 0.35, 0],
      [0, tipLen]
    ], 8);
    const tipMesh = makeMesh('pencil_tip', tipGeo, matDarkMetal);
    tipMesh.rotation.x = Math.PI * 0.5;
    tipMesh.position.set(pX, pY, -pLen * 0.04 + barrelLen * 0.5 + coneLen - 0.004 * S);
    animGroup.add(tipMesh);
    tipGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0045 * S, 0.006 * S, pLen * 0.24, 0.0012 * S, 1, 2.4));
    const clipMesh = makeMesh('pencil_pocket_clip', clipGeo, matBrass);
    clipMesh.position.set(pX + L.rPencil * 1.05, pY, -pLen * 0.04 - barrelLen * 0.34);
    animGroup.add(clipMesh);
    clipGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.pageTopY + 0.004 * S, L.pageInsetZ * 0.2], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.boardT + 0.004 * S, L.coverD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.coverW * 0.5 + L.rPencil + 0.005 * S, L.boardT + L.pageH * 0.52, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sketchbook_body',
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