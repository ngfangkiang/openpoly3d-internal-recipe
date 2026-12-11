// Asset: stylized_book_stack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Interactive stacked hardcover book tower with hinged openable top tome, recessed illuminated page spread, brass clasp, and optional desk scroll.

export const meta = {
  id: 'stylized_book_stack',
  name: 'Stylized Book Stack',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'readable_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'library', 'book', 'stack', 'tome', 'study', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed open page spread inside the top tome for runes, bookmarks, or small pickups',
    top_stack: 'Top center of the closed upper book cover for stacking candles, spectacles, or small props',
    slot_1: 'Side desk-level anchor beside the book stack for an inkwell, quill, or potion vial'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'scholar_crimson',
      options: ['scholar_crimson', 'arcane_indigo', 'alchemist_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasDeskExtras: {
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
      label: 'Scholar Crimson Stack',
      values: { colorway: 'scholar_crimson', accentColor: '', stackCount: 4, hasDeskExtras: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Leather Trio',
      values: { colorway: 'alchemist_leather', accentColor: '', stackCount: 3, hasDeskExtras: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Archivist Tower',
      values: { colorway: 'scholar_crimson', accentColor: '#FF9E2C', stackCount: 6, hasDeskExtras: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Grimoire Stack',
      values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', stackCount: 5, hasDeskExtras: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Indigo Volumes',
      values: { colorway: 'arcane_indigo', accentColor: '#FF3B6B', stackCount: 5, hasDeskExtras: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_desk_candle_holder',
    'wooden_scholar_lectern',
    'glass_inkwell_and_quill',
    'rolled_parchment_scroll_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['scholar_crimson', 'arcane_indigo', 'alchemist_leather'], 'scholar_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackCount = clampInt(options.stackCount, 3, 6, 4);
  const hasDeskExtras = options.hasDeskExtras !== undefined ? Boolean(options.hasDeskExtras) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackCount, hasDeskExtras, openAmount, nightMode, scale: scaleVal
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
    scholar_crimson:   { coverA: '#8E2A36', coverB: '#2E5A47', coverC: '#3B4D70', pages: '#F2E6CD', brass: '#D4A24C', ribbon: '#C93B4B', wax: '#B8323F', gem: '#FF9E2C' },
    arcane_indigo:     { coverA: '#313B72', coverB: '#5B346E', coverC: '#2A5966', pages: '#EDE4D3', brass: '#C4B38A', ribbon: '#4F7BE8', wax: '#7C3AED', gem: '#00E5FF' },
    alchemist_leather: { coverA: '#784A2A', coverB: '#4A5D3B', coverC: '#5E3828', pages: '#EFE0BE', brass: '#CC9A42', ribbon: '#B85D3B', wax: '#9E3A2E', gem: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.scholar_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.35;
  const boardT = 0.014 * S;
  const overhang = 0.014 * S;
  const topBookW = 0.34 * S;
  const topBookD = 0.26 * S;
  const topPageH = 0.056 * S;
  const topPageRecess = 0.022 * S;
  const rRivet = 0.0065 * S;
  const rGem = 0.015 * S;
  const rScroll = 0.028 * S;
  const scrollLen = 0.25 * S;

  const lowerSpecs = [
    { w: 0.44 * S, d: 0.33 * S, h: 0.072 * S, yaw: -0.14, dx: 0.0,       dz: 0.0,       matIdx: 0, hasCorners: true  },
    { w: 0.40 * S, d: 0.30 * S, h: 0.064 * S, yaw:  0.19, dx: -0.010 * S, dz:  0.008 * S, matIdx: 1, hasCorners: false },
    { w: 0.38 * S, d: 0.28 * S, h: 0.058 * S, yaw: -0.22, dx:  0.012 * S, dz: -0.006 * S, matIdx: 2, hasCorners: true  },
    { w: 0.37 * S, d: 0.28 * S, h: 0.062 * S, yaw:  0.12, dx: -0.006 * S, dz:  0.005 * S, matIdx: 1, hasCorners: false },
    { w: 0.35 * S, d: 0.27 * S, h: 0.054 * S, yaw: -0.09, dx:  0.005 * S, dz: -0.004 * S, matIdx: 0, hasCorners: true  }
  ];
  const lowerCount = stackCount - 1;
  let stackTopY = 0;
  for (let i = 0; i < lowerCount; i++) {
    stackTopY += lowerSpecs[i].h + boardT * 2 - 0.002 * S;
  }

  const topBookBaseY = stackTopY;
  const lidHingeY = topBookBaseY + boardT + topPageH + boardT * 0.5;
  const lidHingeZ = -topBookD * 0.5 + 0.010 * S;
  const maxBookHalfDiag = Math.hypot(lowerSpecs[0].w * 0.5, lowerSpecs[0].d * 0.5);
  const scrollX = maxBookHalfDiag + rScroll + 0.022 * S;

  const L = strictLayout({
    S, smoothness, boardT, overhang, topBookW, topBookD, topPageH, topPageRecess,
    rRivet, rGem, rScroll, scrollLen, lowerCount, topBookBaseY, lidHingeY, lidHingeZ,
    maxBookHalfDiag, scrollX
  });

  const matCoverA = makeMat('mat_book_cover_a', 'primary_surface', {
    color: pal.coverA, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCoverB = makeMat('mat_book_cover_b', 'cloth_accent', {
    color: pal.coverB, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCoverC = makeMat('mat_book_cover_c', 'secondary_trim', {
    color: pal.coverC, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matPages = makeMat('mat_book_pages', 'secondary_trim', {
    color: pal.pages, roughness: 0.88, metalness: 0.0
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_ribbon_silk', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'cloth'
  });
  const matWax = makeMat('mat_wax_seal', 'primary_surface', {
    color: pal.wax, roughness: 0.36, metalness: 0.05
  });
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
    color: '#6E4726', roughness: 0.72, metalness: 0.03
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const coverMats = [matCoverA, matCoverB, matCoverC];

  const matPageDecal = makeCanvasDecal('mat_page_spread_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EBD4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6994B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#D9C6A3';
    ctx2d.fillRect(w * 0.5 - 3, 16, 6, h - 32);

    ctx2d.fillStyle = '#523B26';
    for (let row = 0; row < 9; row++) {
      const ly = 56 + row * 24;
      ctx2d.fillRect(34, ly, w * 0.38, 6);
    }
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillStyle = '#8E2A36';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CODEX ARCANUM', w * 0.26, 40, w * 0.38);

    const cx = w * 0.74;
    const cy = h * 0.52;
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 40, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
      ctx2d.lineTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60);
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 320, roughness: 0.84, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  const matCoverCrestDecal = makeCanvasDecal('mat_cover_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    const cx = w * 0.5;
    const cy = h * 0.48;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 38);
    ctx2d.lineTo(cx + 12, cy - 12);
    ctx2d.lineTo(cx + 38, cy);
    ctx2d.lineTo(cx + 12, cy + 12);
    ctx2d.lineTo(cx, cy + 38);
    ctx2d.lineTo(cx - 12, cy + 12);
    ctx2d.lineTo(cx - 38, cy);
    ctx2d.lineTo(cx - 12, cy - 12);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TOME IV', cx, h - 40, w - 80);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.scholar_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.coverA);
    if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.coverB);
    if (matByName.mat_book_cover_c) matByName.mat_book_cover_c.color.set(p.coverC);
    if (matByName.mat_book_pages) matByName.mat_book_pages.color.set(p.pages);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_ribbon_silk) matByName.mat_ribbon_silk.color.set(p.ribbon);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
    if (matByName.mat_page_spread_decal) {
      setDayEmissive(matByName.mat_page_spread_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_page_spread_decal, gHex, 0.28);
    }
  });

  // 1. Build lower stacked volumes (closed hardcover books with curved spines & ribs)
  let yCursor = 0;
  for (let i = 0; i < L.lowerCount; i++) {
    const sp = lowerSpecs[i];
    const bookMat = coverMats[sp.matIdx % coverMats.length];
    const totalH = sp.h + L.boardT * 2;
    const bkGroup = markNamedPart(makeGroup(`book_vol_${i + 1}`));
    bkGroup.position.set(sp.dx, yCursor, sp.dz);
    bkGroup.rotation.y = sp.yaw;
    animGroup.add(bkGroup);

    const coverGeo = makeRoundedBox(sp.w, L.boardT, sp.d, 0.004 * S, 2, L.smoothness);
    const botBoard = makeMesh(`book_${i + 1}_bot_board`, coverGeo, bookMat);
    botBoard.position.set(0, L.boardT * 0.5, 0);
    bkGroup.add(botBoard);

    const topBoard = makeMesh(`book_${i + 1}_top_board`, coverGeo, bookMat);
    topBoard.position.set(0, L.boardT + sp.h + L.boardT * 0.5, 0);
    bkGroup.add(topBoard);
    coverGeo.dispose();

    const pageW = sp.w - L.overhang * 2;
    const pageD = sp.d - L.overhang;
    const pageGeo = makeRoundedBox(pageW, sp.h + 0.004 * S, pageD, 0.004 * S, 2, 2.8);
    const pageMesh = makeMesh(`book_${i + 1}_pages`, pageGeo, matPages);
    pageMesh.position.set(0, L.boardT + sp.h * 0.5, L.overhang * 0.5);
    bkGroup.add(pageMesh);
    pageGeo.dispose();

    const spineThick = 0.022 * S;
    const spineGeo = makeRoundedBox(sp.w + 0.004 * S, totalH + 0.002 * S, spineThick, 0.008 * S, 2, 2.2);
    const spineMesh = makeMesh(`book_${i + 1}_spine`, spineGeo, bookMat);
    spineMesh.position.set(0, totalH * 0.5, -sp.d * 0.5 + spineThick * 0.35);
    bkGroup.add(spineMesh);
    spineGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, totalH + 0.006 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const ribMat = (i % 2 === 0) ? matBrass : bookMat;
    for (const [rIdx, rxFrac] of [[1, -0.34], [2, 0.0], [3, 0.34]]) {
      const rib = makeMesh(`book_${i + 1}_spine_rib_${rIdx}`, ribGeo, ribMat);
      rib.position.set(sp.w * rxFrac, totalH * 0.5, -sp.d * 0.5 - 0.002 * S);
      bkGroup.add(rib);
    }
    ribGeo.dispose();

    if (sp.hasCorners && hasDeskExtras) {
      const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boardT + 0.006 * S, 0.036 * S, 0.005 * S, 1, 3.0));
      for (const sx of [-1, 1]) {
        const cap = makeMesh(`book_${i + 1}_corner_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sx * (sp.w * 0.5 - 0.016 * S), L.boardT + sp.h + L.boardT * 0.5, sp.d * 0.5 - 0.016 * S);
        bkGroup.add(cap);
      }
      capGeo.dispose();
    }

    yCursor += totalH - 0.002 * S;
  }

  // 2. Top Hero Openable Tome (Base board, recessed page block with illuminated decal, rear spine)
  const topBotGeo = makeRoundedBox(L.topBookW, L.boardT, L.topBookD, 0.004 * S, 2, L.smoothness);
  const topBotBoard = markNamedPart(makeMesh('tome_bottom_cover', topBotGeo, matCoverA));
  topBotBoard.position.set(0, L.topBookBaseY + L.boardT * 0.5, 0);
  animGroup.add(topBotBoard);
  topBotGeo.dispose();

  const topPageW = L.topBookW - L.overhang * 2;
  const topPageD = L.topBookD - L.overhang;
  const topPageGeo = makeRecessedPanel(topPageW, L.topPageH, topPageD, 0.018 * S, L.topPageRecess, 0.005 * S, { upAxis: '+y' });
  const topPageBlock = markNamedPart(makeMesh('tome_page_block', topPageGeo, matPages));
  topPageBlock.position.set(0, L.topBookBaseY + L.boardT + L.topPageH * 0.5, L.overhang * 0.5);
  animGroup.add(topPageBlock);
  topPageGeo.dispose();

  mountSurfaceDecal('tome_illuminated_pages', topPageBlock, matPageDecal, [topPageW - 0.044 * S, topPageD - 0.044 * S], {
    face: '+y',
    insideRecess: true,
    recessDepth: L.topPageRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const topTotalH = L.topPageH + L.boardT * 2;
  const topSpineGeo = makeRoundedBox(L.topBookW + 0.006 * S, topTotalH + 0.002 * S, 0.026 * S, 0.009 * S, 2, 2.2);
  const topSpine = markNamedPart(makeMesh('tome_spine', topSpineGeo, matCoverA));
  topSpine.position.set(0, L.topBookBaseY + topTotalH * 0.5, -L.topBookD * 0.5 + 0.008 * S);
  animGroup.add(topSpine);
  topSpineGeo.dispose();

  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, topTotalH + 0.008 * S, 0.015 * S, 0.004 * S, 1, 2.8));
  for (const [rIdx, rxFrac] of [[1, -0.36], [2, -0.12], [3, 0.12], [4, 0.36]]) {
    const rib = makeMesh(`tome_spine_rib_${rIdx}`, topRibGeo, matBrass);
    rib.position.set(L.topBookW * rxFrac, L.topBookBaseY + topTotalH * 0.5, -L.topBookD * 0.5 - 0.003 * S);
    animGroup.add(rib);
  }
  topRibGeo.dispose();

  const baseClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.topPageH * 0.72, 0.018 * S, 0.005 * S, 1, 3.0));
  const baseClasp = makeMesh('tome_base_clasp', baseClaspGeo, matBrass);
  baseClasp.position.set(0, L.topBookBaseY + L.boardT + L.topPageH * 0.45, L.topBookD * 0.5 - 0.002 * S);
  animGroup.add(baseClasp);
  baseClaspGeo.dispose();

  // 3. Hinged Upper Cover (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidCoverGeo = makeRoundedBox(L.topBookW, L.boardT, L.topBookD, 0.004 * S, 2, L.smoothness);
  const lidCoverMesh = markNamedPart(makeMesh('tome_upper_cover', lidCoverGeo, matCoverA));
  lidCoverMesh.position.set(0, 0, L.topBookD * 0.5 - 0.010 * S);
  lidOffset.add(lidCoverMesh);
  lidCoverGeo.dispose();

  mountSurfaceDecal('tome_cover_crest', lidCoverMesh, matCoverCrestDecal, [L.topBookW * 0.62, L.topBookD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boardT + 0.007 * S, 0.044 * S, 0.005 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [czIdx, czLocal] of [[0, 0.014 * S], [1, L.topBookD - 0.032 * S]]) {
      const corner = makeMesh(`tome_lid_corner_${sx > 0 ? 'l' : 'r'}_${czIdx}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.topBookW * 0.5 - 0.018 * S), 0.001 * S, czLocal);
      lidOffset.add(corner);

      const rivet = makeMesh(`tome_lid_rivet_${sx > 0 ? 'l' : 'r'}_${czIdx}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.topBookW * 0.5 - 0.022 * S), L.boardT * 0.5 + 0.005 * S, czLocal);
      lidOffset.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const haspTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.046 * S, 0.005 * S, 1, 3.0));
  const haspTop = markNamedPart(makeMesh('tome_clasp_strap', haspTopGeo, matBrass));
  haspTop.position.set(0, L.boardT * 0.5 + 0.004 * S, L.topBookD - 0.022 * S);
  lidOffset.add(haspTop);
  haspTopGeo.dispose();

  const haspDropGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 3.0));
  const haspDrop = makeMesh('tome_clasp_drop', haspDropGeo, matBrass);
  haspDrop.position.set(0, -0.014 * S, L.topBookD - 0.004 * S);
  lidOffset.add(haspDrop);
  haspDropGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const claspGem = markNamedPart(makeMesh('tome_clasp_gem', gemGeo, matGem, false));
  claspGem.position.set(0, -0.014 * S, L.topBookD + 0.009 * S);
  lidOffset.add(claspGem);
  gemGeo.dispose();

  // 4. Optional Desk Extras: Trailing Silk Bookmark Ribbon + Wax-Sealed Parchment Scroll
  if (hasDeskExtras) {
    const ribbonPts = [
      [0.055 * S, L.topBookBaseY + L.boardT + L.topPageH - 0.008 * S, 0.02 * S],
      [0.068 * S, L.topBookBaseY + L.boardT + L.topPageH - 0.004 * S, L.topBookD * 0.5 + 0.006 * S],
      [0.075 * S, L.topBookBaseY + L.boardT - 0.010 * S, L.topBookD * 0.5 + 0.016 * S],
      [0.088 * S, L.topBookBaseY - 0.055 * S, L.topBookD * 0.5 + 0.022 * S],
      [0.098 * S, Math.max(0.018 * S, L.topBookBaseY - 0.098 * S), L.topBookD * 0.5 + 0.032 * S]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, 0.011 * S, 16, 8, {
      profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1]
    });
    const ribbonMesh = markNamedPart(makeMesh('tome_bookmark_ribbon', ribbonGeo, matRibbon));
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const ribbonTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.8));
    const ribbonTip = makeMesh('tome_bookmark_tip', ribbonTipGeo, matBrass);
    ribbonTip.position.set(0.098 * S, Math.max(0.018 * S, L.topBookBaseY - 0.098 * S), L.topBookD * 0.5 + 0.032 * S);
    ribbonTip.rotation.z = -0.18;
    animGroup.add(ribbonTip);
    ribbonTipGeo.dispose();

    const scrollGroup = markNamedPart(makeGroup('desk_parchment_scroll'));
    scrollGroup.position.set(L.scrollX, L.rScroll, 0.02 * S);
    scrollGroup.rotation.y = 0.28;
    animGroup.add(scrollGroup);

    const scrollBodyGeo = makeLatheProfile([
      [0, -L.scrollLen * 0.5],
      [L.rScroll * 0.94, -L.scrollLen * 0.5],
      [L.rScroll, -L.scrollLen * 0.44],
      [L.rScroll * 0.96, 0],
      [L.rScroll, L.scrollLen * 0.44],
      [L.rScroll * 0.94, L.scrollLen * 0.5],
      [0, L.scrollLen * 0.5]
    ], 16, null, 35);
    const scrollBody = makeMesh('scroll_parchment_roll', scrollBodyGeo, matPages);
    scrollBody.rotation.x = Math.PI * 0.5;
    scrollGroup.add(scrollBody);
    scrollBodyGeo.dispose();

    const dowelGeo = makeLatheProfile([
      [0, -L.scrollLen * 0.58],
      [0.011 * S, -L.scrollLen * 0.58],
      [0.013 * S, -L.scrollLen * 0.53],
      [0.008 * S, -L.scrollLen * 0.48],
      [0.008 * S, L.scrollLen * 0.48],
      [0.013 * S, L.scrollLen * 0.53],
      [0.011 * S, L.scrollLen * 0.58],
      [0, L.scrollLen * 0.58]
    ], 12, null, 30);
    const dowelMesh = makeMesh('scroll_wooden_dowel', dowelGeo, matWood);
    dowelMesh.rotation.x = Math.PI * 0.5;
    scrollGroup.add(dowelMesh);
    dowelGeo.dispose();

    const tieGeo = makeLatheProfile([
      [L.rScroll * 0.94, -0.014 * S],
      [L.rScroll + 0.005 * S, -0.012 * S],
      [L.rScroll + 0.005 * S, 0.012 * S],
      [L.rScroll * 0.94, 0.014 * S]
    ], 16, null, 25);
    const tieMesh = makeMesh('scroll_ribbon_tie', tieGeo, matRibbon);
    tieMesh.rotation.x = Math.PI * 0.5;
    scrollGroup.add(tieMesh);
    tieGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.008 * S, 12);
    const sealMesh = makeMesh('scroll_wax_seal', sealGeo, matWax);
    sealMesh.position.set(0, L.rScroll + 0.003 * S, 0);
    scrollGroup.add(sealMesh);
    sealGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.topBookBaseY + L.boardT + L.topPageH - L.topPageRecess + 0.006 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.boardT * 0.5 + 0.004 * S, L.topBookD * 0.5 - 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.maxBookHalfDiag - 0.06 * S, 0, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_book_stack',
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