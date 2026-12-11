// Asset: sketchbook | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Top-Hinged Artist Sketchbook

export const meta = {
  id: 'sketchbook',
  name: 'Artist Sketchbook',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['sketchbook', 'art', 'studio', 'drawing', 'notebook', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of active drawing page when the sketchbook cover is open',
    top_stack: 'Top center of the closed front cover for stacking small stationery or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_leather',
      options: ['studio_leather', 'linen_canvas', 'kraft_field']
    },
    bookWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    bindingStyle: {
      type: 'select',
      group: 'structure',
      default: 'twin_spiral',
      options: ['twin_spiral', 'sewn_hardcover']
    },
    hasDrawingTools: {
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
      step: 0.05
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
      label: 'Studio Leather Spiral',
      values: {
        colorway: 'studio_leather',
        bookWidth: 0.36,
        bindingStyle: 'twin_spiral',
        hasDrawingTools: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Pocket Field Hardcover',
      values: {
        colorway: 'kraft_field',
        bookWidth: 0.26,
        bindingStyle: 'sewn_hardcover',
        hasDrawingTools: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Linen Atelier Pad',
      values: {
        colorway: 'linen_canvas',
        bookWidth: 0.44,
        bindingStyle: 'twin_spiral',
        hasDrawingTools: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Folio',
      values: {
        colorway: 'studio_leather',
        bookWidth: 0.38,
        bindingStyle: 'sewn_hardcover',
        hasDrawingTools: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Linen Spiral Study',
      values: {
        colorway: 'linen_canvas',
        bookWidth: 0.32,
        bindingStyle: 'twin_spiral',
        hasDrawingTools: false,
        openAmount: 0.40,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'wooden_paint_palette',
    'ceramic_brush_jar',
    'drafting_compass_case',
    'tabletop_art_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_leather', 'linen_canvas', 'kraft_field'], 'studio_leather');
  const bookWidth = clamp(options.bookWidth, 0.26, 0.44, 0.36);
  const bindingStyle = pick(options.bindingStyle, ['twin_spiral', 'sewn_hardcover'], 'twin_spiral');
  const hasDrawingTools = options.hasDrawingTools !== undefined ? Boolean(options.hasDrawingTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, bookWidth, bindingStyle, hasDrawingTools, openAmount, nightMode, scale: scaleVal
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
    studio_leather: {
      cover: '#4E3426',
      coverInner: '#6A4936',
      page: '#F7EFE0',
      pageEdge: '#E8DAC2',
      ribbon: '#C93B4B',
      brass: '#D4A24C',
      wire: '#3A414A',
      wood: '#C8844A',
      pencilCoat: '#2F6FD6',
      eraser: '#F29DA0',
      glow: '#FF9E2C'
    },
    linen_canvas: {
      cover: '#3A586E',
      coverInner: '#52738B',
      page: '#FAF6EC',
      pageEdge: '#EAE2D2',
      ribbon: '#E07A38',
      brass: '#C9A85C',
      wire: '#4B5563',
      wood: '#B87A45',
      pencilCoat: '#3B8C5A',
      eraser: '#F5B5B8',
      glow: '#FFE082'
    },
    kraft_field: {
      cover: '#9C7348',
      coverInner: '#B48B5E',
      page: '#F4EAD5',
      pageEdge: '#DFCEAF',
      ribbon: '#2E6F40',
      brass: '#B8893D',
      wire: '#343A42',
      wood: '#A86A38',
      pencilCoat: '#C93B4B',
      eraser: '#EBA09E',
      glow: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_leather;

  const S = scaleVal;
  const bookW = bookWidth * S;
  const bookD = bookWidth * 0.74 * S;
  const coverT = 0.013 * S;
  const padH = 0.036 * S;
  const padW = bookW - 0.024 * S;
  const padD = bookD - 0.022 * S;
  const footH = 0.0045 * S;
  const backCoverY = footH + coverT * 0.5;
  const padBaseY = footH + coverT;
  const padTopY = padBaseY + padH;
  const hingeY = padTopY + coverT * 0.5;
  const hingeZ = -bookD * 0.5;
  const rSpiral = (coverT + padH * 0.5) * 0.76;
  const rPencil = 0.0082 * S;
  const pencilLen = bookD * 0.86;
  const openRad = openAmount * 1.62;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, bookW, bookD, coverT, padH, padW, padD, footH,
    backCoverY, padBaseY, padTopY, hingeY, hingeZ,
    rSpiral, rPencil, pencilLen, openRad, smooth
  });

  const matCover = makeMat('mat_sketch_cover', 'primary_surface', {
    color: pal.cover,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: colorway === 'linen_canvas' ? 'cloth_fold' : 'leather',
    normalScale: 0.45
  });
  const matCoverInner = makeMat('mat_sketch_cover_inner', 'secondary_trim', {
    color: pal.coverInner,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.3
  });
  const matPage = makeMat('mat_sketch_page', 'primary_surface', {
    color: pal.page,
    roughness: 0.88,
    metalness: 0.0
  });
  const matPageEdge = makeMat('mat_sketch_page_edge', 'secondary_trim', {
    color: pal.pageEdge,
    roughness: 0.86,
    metalness: 0.0
  });
  const matRibbon = makeMat('mat_sketch_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.56,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matBrass = makeMat('mat_sketch_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWire = makeMat('mat_sketch_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_sketch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.02
  });
  const matPencilCoat = makeMat('mat_sketch_pencil_coat', 'cloth_accent', {
    color: pal.pencilCoat,
    roughness: 0.42,
    metalness: 0.06
  });
  const matEraser = makeMat('mat_sketch_eraser', 'secondary_trim', {
    color: pal.eraser,
    roughness: 0.50,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.25
  });
  const matGlow = makeMat('mat_sketch_lamp_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.12,
    metalness: 0.12,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.65 : 0.14,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_leather;
    if (matByName.mat_sketch_cover) matByName.mat_sketch_cover.color.set(p.cover);
    if (matByName.mat_sketch_cover_inner) matByName.mat_sketch_cover_inner.color.set(p.coverInner);
    if (matByName.mat_sketch_page) matByName.mat_sketch_page.color.set(p.page);
    if (matByName.mat_sketch_page_edge) matByName.mat_sketch_page_edge.color.set(p.pageEdge);
    if (matByName.mat_sketch_ribbon) matByName.mat_sketch_ribbon.color.set(p.ribbon);
    if (matByName.mat_sketch_brass) matByName.mat_sketch_brass.color.set(p.brass);
    if (matByName.mat_sketch_wire) matByName.mat_sketch_wire.color.set(p.wire);
    if (matByName.mat_sketch_wood) matByName.mat_sketch_wood.color.set(p.wood);
    if (matByName.mat_sketch_pencil_coat) matByName.mat_sketch_pencil_coat.color.set(p.pencilCoat);
    if (matByName.mat_sketch_eraser) matByName.mat_sketch_eraser.color.set(p.eraser);
    if (matByName.mat_sketch_lamp_glow) {
      matByName.mat_sketch_lamp_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_sketch_lamp_glow, p.glow, 0.14);
      setNightEmissive(matByName.mat_sketch_lamp_glow, p.glow, 1.65);
    }
  });

  // --- Primary Base: Back Cover, Corner Feet & Hardware ---
  const coverBoardGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.005 * S, 2, L.smooth);
  const backCoverMesh = markNamedPart(makeMesh('sketchbook_back_cover', coverBoardGeo, matCover));
  backCoverMesh.position.set(0, L.backCoverY, 0);
  animGroup.add(backCoverMesh);

  const footGeo = makeLatheProfile(
    [[0, 0], [0.011 * S, 0], [0.012 * S, L.footH * 0.65], [0.009 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]],
    10
  );
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.036 * S, 0], [0.036 * S, 0.009 * S], [0.009 * S, 0.009 * S], [0.009 * S, 0.036 * S], [0, 0.036 * S]],
    L.coverT + 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`back_foot_${tag}`, footGeo, matWire);
      foot.position.set(sx * (L.bookW * 0.5 - 0.028 * S), 0, sz * (L.bookD * 0.5 - 0.028 * S));
      animGroup.add(foot);

      const corner = makeMesh(`back_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(
        sx * (L.bookW * 0.5 + 0.002 * S),
        L.backCoverY,
        sz * (L.bookD * 0.5 + 0.002 * S)
      );
      if (sx > 0 && sz > 0) corner.rotation.y = Math.PI;
      else if (sx > 0 && sz < 0) corner.rotation.y = -Math.PI * 0.5;
      else if (sx < 0 && sz > 0) corner.rotation.y = Math.PI * 0.5;
      animGroup.add(corner);
    }
  }
  footGeo.dispose();

  // --- Secondary: Recessed Paper Block, Stepped Signatures & Illustrated Active Sheet ---
  const lowerSigGeo = makeRoundedBox(L.padW + 0.004 * S, L.padH * 0.44, L.padD + 0.004 * S, 0.0025 * S, 1, 2.5);
  const lowerSig = makeMesh('sketchbook_page_sig_lower', lowerSigGeo, matPageEdge);
  lowerSig.position.set(0, L.padBaseY + L.padH * 0.22, 0.003 * S);
  animGroup.add(lowerSig);
  lowerSigGeo.dispose();

  const pageBlockGeo = makeRecessedPanel(L.padW, L.padH * 0.62, L.padD, 0.011 * S, 0.009 * S, 0.0025 * S, { upAxis: '+y' });
  const pageBlock = markNamedPart(makeMesh('sketchbook_page_block', pageBlockGeo, matPage));
  pageBlock.position.set(0, L.padBaseY + L.padH * 0.69, 0.003 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  const activeSheetGeo = makeRoundedBox(L.padW - 0.026 * S, 0.005 * S, L.padD - 0.026 * S, 0.0012 * S, 1, 2.6);
  const activeSheet = markNamedPart(makeMesh('sketchbook_active_sheet', activeSheetGeo, matPage));
  activeSheet.position.set(0, L.padTopY - 0.006 * S, 0.003 * S);
  animGroup.add(activeSheet);
  activeSheetGeo.dispose();

  const matPageArt = makeCanvasDecal('mat_sketch_page_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF4E6';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(130, 115, 95, 0.24)';
    ctx2d.lineWidth = 1.5;
    for (let x = 28; x < w - 20; x += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 22); ctx2d.lineTo(x, h - 22); ctx2d.stroke();
    }
    for (let y = 28; y < h - 20; y += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(22, y); ctx2d.lineTo(w - 22, y); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#3B342E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    // Architectural & botanical ink sketch study
    ctx2d.strokeStyle = '#2B2622';
    ctx2d.lineWidth = 2.6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.50, 74, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.50, 52, 0, Math.PI * 2);
    ctx2d.stroke();

    // Compass star inside circle
    ctx2d.fillStyle = '#3B342E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.50 - 68);
    ctx2d.lineTo(w * 0.34 + 14, h * 0.50);
    ctx2d.lineTo(w * 0.34, h * 0.50 + 68);
    ctx2d.lineTo(w * 0.34 - 14, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();

    // Botanical leaf sprig on right side
    ctx2d.strokeStyle = '#2E5A3B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.64, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.70, h * 0.48, w * 0.78, h * 0.28);
    ctx2d.stroke();
    for (const [lx, ly, ang] of [[0.67, 0.60, -0.6], [0.71, 0.48, 0.55], [0.74, 0.38, -0.5]]) {
      ctx2d.save();
      ctx2d.translate(w * lx, h * ly);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(24, 0, 24, 11, 0, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.restore();
    }

    // Margin notes with explicit maxWidth
    ctx2d.fillStyle = '#4A4036';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('STUDY NO. 14 — PROPORTIONS', 36, 54, w - 72);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('SCALE 1:2.5  |  INK & GRAPHITE', 36, h - 34, w - 72);
  }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0 });

  mountSurfaceDecal('sketchbook_page_art', activeSheet, matPageArt, [L.padW * 0.84, L.padD * 0.80], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // --- Ribbon Bookmark Emerging from Front-Right Page Stack ---
  const ribX = L.padW * 0.24;
  const ribZ0 = L.padD * 0.5 - 0.012 * S;
  const ribbonGeo = makeTaperedTube(
    [
      [ribX, L.padBaseY + L.padH * 0.55, ribZ0 - 0.015 * S],
      [ribX + 0.004 * S, L.padBaseY + L.padH * 0.48, ribZ0 + 0.016 * S],
      [ribX + 0.012 * S, L.footH + 0.010 * S, ribZ0 + 0.044 * S],
      [ribX + 0.024 * S, 0.0035 * S, ribZ0 + 0.078 * S],
      [ribX + 0.032 * S, 0.0030 * S, ribZ0 + 0.112 * S]
    ],
    [0.009 * S, 0.0095 * S, 0.010 * S, 0.010 * S, 0.008 * S],
    14, 8,
    { profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0] }
  );
  const ribbonMesh = markNamedPart(makeMesh('sketchbook_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.006 * S, 0.003 * S], [0.007 * S, 0.008 * S], [0.004 * S, 0.012 * S], [0, 0.013 * S]],
    10
  ));
  const charmMesh = makeMesh('sketchbook_ribbon_charm', charmGeo, matBrass);
  charmMesh.position.set(ribX + 0.033 * S, 0.005 * S, ribZ0 + 0.114 * S);
  charmMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // --- Structure Knob 1: Binding Style (Twin-Wire Spiral vs Sewn Ribbed Hardcover) ---
  if (bindingStyle === 'twin_spiral') {
    const spineBarGeo = makeRoundedBox(L.bookW * 0.90, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.6);
    const spineBar = markNamedPart(makeMesh('sketchbook_spiral_bar', spineBarGeo, matWire));
    spineBar.position.set(0, L.padBaseY + L.padH * 0.5, L.hingeZ - 0.004 * S);
    animGroup.add(spineBar);
    spineBarGeo.dispose();

    const ringCount = 9;
    const ringGeo = new THREE.TorusGeometry(L.rSpiral, 0.0034 * S, 8, 16);
    for (let i = 0; i < ringCount; i++) {
      const t = i / (ringCount - 1);
      const rx = (-0.40 + 0.80 * t) * L.bookW;
      const ring = makeMesh(`spiral_ring_${i + 1}`, ringGeo, matWire);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, L.padBaseY + L.padH * 0.52, L.hingeZ - 0.002 * S);
      animGroup.add(ring);
    }
    ringGeo.dispose();
  } else {
    const spineH = L.coverT * 2 + L.padH + 0.004 * S;
    const spineGeo = makeRoundedBox(L.bookW - 0.008 * S, spineH, 0.020 * S, 0.007 * S, 2, 2.25);
    const spineMesh = markNamedPart(makeMesh('sketchbook_sewn_spine', spineGeo, matCover));
    spineMesh.position.set(0, L.footH + spineH * 0.5 - 0.002 * S, L.hingeZ - 0.005 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, spineH + 0.004 * S, 0.025 * S, 0.004 * S, 1, 2.5));
    for (const [idx, fx] of [[1, -0.34], [2, -0.12], [3, 0.12], [4, 0.34]]) {
      const rib = makeMesh(`spine_rib_${idx}`, ribGeo, matBrass);
      rib.position.set(fx * L.bookW, L.footH + spineH * 0.5 - 0.002 * S, L.hingeZ - 0.006 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const headbandGeo = makeRoundedBox(0.016 * S, L.padH * 0.85, 0.014 * S, 0.003 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const hb = makeMesh(`spine_headband_${sx > 0 ? 'l' : 'r'}`, headbandGeo, matRibbon);
      hb.position.set(sx * (L.padW * 0.5 - 0.004 * S), L.padBaseY + L.padH * 0.5, L.hingeZ + 0.006 * S);
      animGroup.add(hb);
    }
    headbandGeo.dispose();
  }

  // --- Articulated Front Cover (`lid_pivot` -> `lid_open_offset`) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const frontCoverMesh = markNamedPart(makeMesh('sketchbook_front_cover', coverBoardGeo, matCover));
  frontCoverMesh.position.set(0, 0, L.bookD * 0.5);
  lidOffset.add(frontCoverMesh);
  coverBoardGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fCorner = makeMesh(`front_corner_${tag}`, cornerGeo, matBrass);
      fCorner.position.set(
        sx * (L.bookW * 0.5 + 0.002 * S),
        0,
        L.bookD * 0.5 + sz * (L.bookD * 0.5 + 0.002 * S)
      );
      if (sx > 0 && sz > 0) fCorner.rotation.y = Math.PI;
      else if (sx > 0 && sz < 0) fCorner.rotation.y = -Math.PI * 0.5;
      else if (sx < 0 && sz > 0) fCorner.rotation.y = Math.PI * 0.5;
      lidOffset.add(fCorner);
    }
  }
  cornerGeo.dispose();

  // Inner front-cover leather pocket & tucked reference card (visible when open)
  const pocketGeo = makeRoundedBox(L.bookW * 0.44, 0.003 * S, L.bookD * 0.62, 0.0012 * S, 1, 2.5);
  const innerPocket = makeMesh('front_cover_inner_pocket', pocketGeo, matCoverInner);
  innerPocket.position.set(-L.bookW * 0.22, -L.coverT * 0.5 - 0.0015 * S, L.bookD * 0.5);
  lidOffset.add(innerPocket);
  pocketGeo.dispose();

  const refCardGeo = makeRoundedBox(L.bookW * 0.34, 0.0022 * S, L.bookD * 0.44, 0.001 * S, 1, 2.5);
  const refCard = makeMesh('front_cover_ref_card', refCardGeo, matPageEdge);
  refCard.position.set(-L.bookW * 0.14, -L.coverT * 0.5 - 0.0038 * S, L.bookD * 0.46);
  refCard.rotation.y = 0.08;
  lidOffset.add(refCard);
  refCardGeo.dispose();

  // Embossed front cover nameplate decal
  const matCoverTitle = makeCanvasDecal('mat_sketch_cover_title', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(28, 20, 15, 0.72)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.55)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('SKETCHBOOK', w * 0.5, h * 0.48, w - 88);
    ctx2d.font = '22px Georgia, serif';
    ctx2d.fillText('ATELIER EDITION · NO. 04', w * 0.5, h * 0.72, w - 88);
  }, { width: 512, height: 256, roughness: 0.40, metalness: 0.28 });

  mountSurfaceDecal('sketchbook_cover_title', frontCoverMesh, matCoverTitle, [L.bookW * 0.56, L.bookD * 0.36], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  // Elastic closure strap resting cleanly along right front cover
  const strapGeo = makeRoundedBox(0.016 * S, L.coverT + 0.005 * S, L.bookD + 0.005 * S, 0.002 * S, 1, 2.6);
  const elasticStrap = markNamedPart(makeMesh('sketchbook_elastic_strap', strapGeo, matRibbon));
  elasticStrap.position.set(L.bookW * 0.36, 0, L.bookD * 0.5);
  lidOffset.add(elasticStrap);
  strapGeo.dispose();

  // Miniature Brass Clip-On Studio Book Light (mounted on front lip of lidOffset; zero sweep collision)
  const lampX = -L.bookW * 0.24;
  const lampZ = L.bookD - 0.010 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.coverT + 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  const lampClamp = markNamedPart(makeMesh('book_lamp_clamp', clampGeo, matBrass));
  lampClamp.position.set(lampX, 0.002 * S, lampZ);
  lidOffset.add(lampClamp);
  clampGeo.dispose();

  const lampNeckGeo = makeTaperedTube(
    [
      [lampX, L.coverT * 0.5 + 0.005 * S, lampZ],
      [lampX, L.coverT * 0.5 + 0.034 * S, lampZ + 0.006 * S],
      [lampX, L.coverT * 0.5 + 0.044 * S, lampZ - 0.018 * S]
    ],
    [0.0042 * S, 0.0036 * S, 0.0034 * S],
    10, 8
  );
  const lampNeck = makeMesh('book_lamp_neck', lampNeckGeo, matWire);
  lidOffset.add(lampNeck);
  lampNeckGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.011 * S, 0.022 * S, 0.0035 * S, 1, 2.5));
  const lampHood = markNamedPart(makeMesh('book_lamp_hood', hoodGeo, matBrass));
  lampHood.position.set(lampX, L.coverT * 0.5 + 0.044 * S, lampZ - 0.028 * S);
  lampHood.rotation.x = 0.22;
  lidOffset.add(lampHood);
  hoodGeo.dispose();

  const lensGeo = makeRoundedBox(0.038 * S, 0.004 * S, 0.015 * S, 0.0015 * S, 1, 2.6);
  const lampLens = markNamedPart(makeMesh('book_lamp_lens', lensGeo, matGlow, false));
  lampLens.position.set(lampX, L.coverT * 0.5 + 0.038 * S, lampZ - 0.029 * S);
  lampLens.rotation.x = 0.22;
  lidOffset.add(lampLens);
  lensGeo.dispose();

  // --- Structure Knob 2: Drawing Tools Cluster (Sum-of-Radii Spaced on +X Desk Surface) ---
  if (hasDrawingTools) {
    // Side elastic pen loop attached cleanly to +X edge of back cover
    const loopGeo = new THREE.TorusGeometry(L.rPencil + 0.004 * S, 0.0032 * S, 8, 14);
    const penLoop = markNamedPart(makeMesh('sketchbook_pen_loop', loopGeo, matRibbon));
    penLoop.position.set(L.bookW * 0.5 + L.rPencil + 0.002 * S, L.backCoverY + 0.004 * S, -L.bookD * 0.16);
    animGroup.add(penLoop);
    loopGeo.dispose();

    // Hexagonal Artist Graphite Pencil resting cleanly on y = L.rPencil
    const pencilGroup = markNamedPart(makeOffsetGroup(animGroup, 'artist_pencil_group', {
      rot: [0, (rand() - 0.5) * 0.09, 0],
      pos: [L.bookW * 0.5 + L.rPencil + 0.034 * S, L.rPencil, 0.012 * S]
    }));

    const shaftLen = L.pencilLen * 0.72;
    const shaftGeo = makeLatheProfile(
      [[0, -shaftLen * 0.5], [L.rPencil, -shaftLen * 0.5], [L.rPencil, shaftLen * 0.5], [0, shaftLen * 0.5]],
      6
    );
    const pencilShaft = markNamedPart(makeMesh('artist_pencil_shaft', shaftGeo, matPencilCoat));
    pencilShaft.rotation.x = Math.PI * 0.5;
    pencilGroup.add(pencilShaft);
    shaftGeo.dispose();

    const coneLen = L.pencilLen * 0.15;
    const coneGeo = makeLatheProfile(
      [[0, 0], [L.rPencil, 0], [L.rPencil * 0.30, coneLen], [0, coneLen]],
      10
    );
    const pencilCone = makeMesh('artist_pencil_cone', coneGeo, matWood);
    pencilCone.rotation.x = Math.PI * 0.5;
    pencilCone.position.set(0, 0, shaftLen * 0.5 - 0.001 * S);
    pencilGroup.add(pencilCone);
    coneGeo.dispose();

    const leadLen = L.pencilLen * 0.055;
    const leadGeo = makeLatheProfile(
      [[0, 0], [L.rPencil * 0.32, 0], [0.0008 * S, leadLen], [0, leadLen]],
      8
    );
    const pencilLead = makeMesh('artist_pencil_lead', leadGeo, matWire);
    pencilLead.rotation.x = Math.PI * 0.5;
    pencilLead.position.set(0, 0, shaftLen * 0.5 + coneLen - 0.002 * S);
    pencilGroup.add(pencilLead);
    leadGeo.dispose();

    const ferruleLen = L.pencilLen * 0.08;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [L.rPencil * 1.04, 0], [L.rPencil * 1.06, ferruleLen * 0.5], [L.rPencil * 1.04, ferruleLen], [0, ferruleLen]],
      12
    ));
    const pencilFerrule = makeMesh('artist_pencil_ferrule', ferruleGeo, matBrass);
    pencilFerrule.rotation.x = -Math.PI * 0.5;
    pencilFerrule.position.set(0, 0, -shaftLen * 0.5 + 0.001 * S);
    pencilGroup.add(pencilFerrule);
    ferruleGeo.dispose();

    const tipEraserLen = L.pencilLen * 0.055;
    const tipEraserGeo = makeLatheProfile(
      [[0, 0], [L.rPencil * 0.96, 0], [L.rPencil * 0.94, tipEraserLen * 0.72], [L.rPencil * 0.65, tipEraserLen], [0, tipEraserLen]],
      12
    );
    const pencilEraser = makeMesh('artist_pencil_eraser', tipEraserGeo, matEraser);
    pencilEraser.rotation.x = -Math.PI * 0.5;
    pencilEraser.position.set(0, 0, -shaftLen * 0.5 - ferruleLen + 0.002 * S);
    pencilGroup.add(pencilEraser);
    tipEraserGeo.dispose();

    // Vinyl Block Eraser with paper sleeve resting on y = 0 beside the pencil
    const erW = 0.028 * S;
    const erH = 0.014 * S;
    const erD = 0.052 * S;
    const eraserX = L.bookW * 0.5 + L.rPencil * 2 + erW * 0.5 + 0.054 * S;
    const eraserZ = L.bookD * 0.22;
    const eraserGroup = markNamedPart(makeOffsetGroup(animGroup, 'artist_eraser_group', {
      rot: [0, -0.14 + (rand() - 0.5) * 0.06, 0],
      pos: [eraserX, erH * 0.5, eraserZ]
    }));

    const erBlockGeo = makeRoundedBox(erW, erH, erD, 0.003 * S, 2, 2.3);
    const erBlock = markNamedPart(makeMesh('artist_eraser_block', erBlockGeo, matEraser));
    eraserGroup.add(erBlock);
    erBlockGeo.dispose();

    const sleeveGeo = makeRoundedBox(erW + 0.003 * S, erH + 0.0025 * S, erD * 0.58, 0.002 * S, 1, 2.5);
    const erSleeve = makeMesh('artist_eraser_sleeve', sleeveGeo, matCoverInner);
    erSleeve.position.set(0, 0, -erD * 0.14);
    eraserGroup.add(erSleeve);
    sleeveGeo.dispose();
  }

  // --- Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.padTopY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT * 0.5 + 0.002 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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