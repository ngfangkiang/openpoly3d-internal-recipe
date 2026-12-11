// Asset: stack_of_books | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi stack of hardcover books with alternating spines, raised ribs, gilded decals, silk bookmark, and hinged top cover (lid_pivot).

export const meta = {
  id: 'stack_of_books',
  name: 'Stack of Books',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['books', 'library', 'study', 'tome', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the uppermost book cover for stacking candles, spectacles, or small props',
    interior_socket: 'Open top book page spread for placing a quill, charm, or glowing relic'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_library',
      options: ['classic_library', 'arcane_grimoire', 'vintage_scholar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bookCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasBrassClasps: {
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
      label: 'Classic Library Stack',
      values: { colorway: 'classic_library', accentColor: '', bookCount: 4, hasBrassClasps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Trio',
      values: { colorway: 'vintage_scholar', accentColor: '', bookCount: 3, hasBrassClasps: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcane Tower',
      values: { colorway: 'arcane_grimoire', accentColor: '', bookCount: 6, hasBrassClasps: true, openAmount: 0.3, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Glowing Grimoire Stack',
      values: { colorway: 'arcane_grimoire', accentColor: '#00E5FF', bookCount: 5, hasBrassClasps: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Scholar Folio',
      values: { colorway: 'vintage_scholar', accentColor: '#FF9E2C', bookCount: 5, hasBrassClasps: false, openAmount: 0.5, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wooden_reading_desk',
    'brass_table_lantern',
    'feather_quill_inkwell',
    'wooden_bookshelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_library', 'arcane_grimoire', 'vintage_scholar'], 'classic_library');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookCount = clampInt(options.bookCount, 3, 6, 4);
  const hasBrassClasps = options.hasBrassClasps !== undefined ? Boolean(options.hasBrassClasps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookCount, hasBrassClasps, openAmount, nightMode, scale: scaleVal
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
    classic_library: {
      coverA: '#9E2F3B',
      coverB: '#2A4E7C',
      coverC: '#2F684A',
      pages: '#F3E7CC',
      brass: '#D4A24C',
      ribbon: '#C93B4B',
      gem: '#FF9E2C'
    },
    arcane_grimoire: {
      coverA: '#4A2C6B',
      coverB: '#1E3A5F',
      coverC: '#3B2848',
      pages: '#EADEC6',
      brass: '#E2B454',
      ribbon: '#7B3FE4',
      gem: '#00E5FF'
    },
    vintage_scholar: {
      coverA: '#7A4B2A',
      coverB: '#4E5D46',
      coverC: '#8E6238',
      pages: '#EFE2C4',
      brass: '#C59648',
      ribbon: '#A84232',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_library;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boardT = 0.011 * S;
  const pageInset = 0.014 * S;
  const spineThick = 0.030 * S;
  const ribW = 0.015 * S;
  const rRivet = 0.0065 * S;
  const rCharm = 0.019 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const BOOK_SPECS = [
    { w: 0.42 * S, d: 0.32 * S, h: 0.082 * S, yaw: 0.00, flipSpine: false, dx: 0.000 * S, dz: 0.000 * S, matIdx: 0 },
    { w: 0.38 * S, d: 0.29 * S, h: 0.068 * S, yaw: 0.14, flipSpine: true,  dx: 0.008 * S, dz: -0.006 * S, matIdx: 1 },
    { w: 0.36 * S, d: 0.28 * S, h: 0.074 * S, yaw: -0.11, flipSpine: false, dx: -0.006 * S, dz: 0.005 * S, matIdx: 2 },
    { w: 0.34 * S, d: 0.26 * S, h: 0.064 * S, yaw: 0.09, flipSpine: true,  dx: 0.005 * S, dz: -0.004 * S, matIdx: 0 },
    { w: 0.32 * S, d: 0.25 * S, h: 0.066 * S, yaw: -0.08, flipSpine: false, dx: -0.004 * S, dz: 0.004 * S, matIdx: 1 },
    { w: 0.31 * S, d: 0.24 * S, h: 0.060 * S, yaw: 0.00, flipSpine: false, dx: 0.000 * S, dz: 0.000 * S, matIdx: 2 }
  ];

  const activeSpecs = [];
  let runningY = 0;
  for (let i = 0; i < bookCount; i++) {
    const src = BOOK_SPECS[i];
    const isTop = i === bookCount - 1;
    const spec = {
      index: i,
      w: src.w,
      d: src.d,
      h: src.h,
      yBot: runningY,
      yTop: runningY + src.h,
      yaw: isTop ? 0.0 : src.yaw,
      flipSpine: isTop ? false : src.flipSpine,
      dx: isTop ? 0.0 : src.dx,
      dz: isTop ? 0.0 : src.dz,
      matIdx: src.matIdx,
      isTop
    };
    activeSpecs.push(spec);
    runningY += src.h;
  }

  const topSpec = activeSpecs[activeSpecs.length - 1];
  const totalH = runningY;
  const lidHingeY = topSpec.yTop - boardT * 0.5;
  const lidHingeZ = -topSpec.d * 0.5;

  const L = strictLayout({
    S,
    bookCount,
    boardT,
    pageInset,
    spineThick,
    ribW,
    rRivet,
    rCharm,
    smooth,
    totalH,
    topW: topSpec.w,
    topD: topSpec.d,
    topH: topSpec.h,
    topYBot: topSpec.yBot,
    topYTop: topSpec.yTop,
    lidHingeY,
    lidHingeZ
  });

  const matCoverA = makeMat('mat_book_cover_a', 'primary_surface', {
    color: pal.coverA, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matCoverB = makeMat('mat_book_cover_b', 'cloth_accent', {
    color: pal.coverB, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCoverC = makeMat('mat_book_cover_c', 'wood_natural', {
    color: pal.coverC, roughness: 0.64, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matPages = makeMat('mat_book_pages', 'stone_mineral', {
    color: pal.pages, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_book_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_book_ribbon', 'secondary_trim', {
    color: pal.ribbon, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_book_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const coverMats = [matCoverA, matCoverB, matCoverC];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_library;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.coverA);
    if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.coverB);
    if (matByName.mat_book_cover_c) matByName.mat_book_cover_c.color.set(p.coverC);
    if (matByName.mat_book_pages) matByName.mat_book_pages.color.set(p.pages);
    if (matByName.mat_book_brass) matByName.mat_book_brass.color.set(p.brass);
    if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(p.ribbon);
    if (matByName.mat_book_gem) {
      matByName.mat_book_gem.color.set(gHex);
      setDayEmissive(matByName.mat_book_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_book_gem, gHex, 1.35);
    }
  });

  const matCoverEmblemDecal = makeCanvasDecal('mat_book_cover_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.strokeStyle = '#F2CF7E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.beginPath();
    for (let k = 0; k < 8; k++) {
      const ang = (k * Math.PI) / 4;
      const rad = k % 2 === 0 ? 32 : 13;
      const px = w * 0.5 + Math.cos(ang) * rad;
      const py = h * 0.44 + Math.sin(ang) * rad;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#F6D98E';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVA', w * 0.5, h * 0.78, w - 76);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.42 });

  const matPageSpreadDecal = makeCanvasDecal('mat_book_page_spread', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EAD0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4A46A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#A83232';
    ctx2d.fillRect(42, 46, 56, 56);
    ctx2d.fillStyle = '#F6E2A8';
    ctx2d.font = 'bold 40px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', 70, 76, 48);

    ctx2d.fillStyle = '#4B3A2A';
    for (let row = 0; row < 11; row++) {
      const y = 56 + row * 34;
      const xStart = row < 2 ? 114 : 44;
      const lineW = row === 10 ? 150 : (w * 0.54 - xStart);
      ctx2d.fillRect(xStart, y, Math.max(40, lineW), 6);
    }

    ctx2d.strokeStyle = '#3B5978';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.76, h * 0.42, 68, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.76, h * 0.42, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C9963B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.76, h * 0.42, 12, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#5A4634';
    ctx2d.font = 'italic 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIG. IV · COMPENDIUM', w * 0.76, h * 0.72, 170);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

  const matSpineLabelDecal = makeCanvasDecal('mat_book_spine_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5D688';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VOL. III', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.32 });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  let topPageMesh = null;

  for (const spec of activeSpecs) {
    const idx = spec.index + 1;
    const matCover = coverMats[spec.matIdx % coverMats.length];
    const bookGroup = makeGroup(`book_${idx}_group`);
    bookGroup.position.set(spec.dx, spec.yBot, spec.dz);
    bookGroup.rotation.y = spec.yaw + (spec.flipSpine ? Math.PI : 0);
    animGroup.add(bookGroup);

    const pageH = spec.h - L.boardT * 2;
    const pageW = spec.w - L.pageInset * 2;
    const pageD = spec.d - L.pageInset - 0.008 * S;

    const botBoardGeo = makeRoundedBox(spec.w, L.boardT, spec.d, 0.004 * S, 1, L.smooth);
    const botBoard = markNamedPart(makeMesh(`book_${idx}_bottom_cover`, botBoardGeo, matCover));
    botBoard.position.set(0, L.boardT * 0.5, 0);
    bookGroup.add(botBoard);

    const pageGeo = makeRoundedBox(pageW, pageH + 0.004 * S, pageD, 0.003 * S, 1, 2.5);
    const pageMesh = markNamedPart(makeMesh(`book_${idx}_pages`, pageGeo, matPages));
    pageMesh.position.set(0, spec.h * 0.5, -0.004 * S);
    bookGroup.add(pageMesh);
    pageGeo.dispose();

    if (spec.isTop) {
      topPageMesh = pageMesh;
    } else {
      const topBoard = markNamedPart(makeMesh(`book_${idx}_top_cover`, botBoardGeo, matCover));
      topBoard.position.set(0, spec.h - L.boardT * 0.5, 0);
      bookGroup.add(topBoard);
    }
    botBoardGeo.dispose();

    const spineGeo = makeRoundedBox(spec.w - 0.012 * S, spec.h - 0.012 * S, L.spineThick, 0.012 * S, 2, 2.2);
    const spineMesh = markNamedPart(makeMesh(`book_${idx}_spine`, spineGeo, matCover));
    spineMesh.position.set(0, spec.h * 0.5, -spec.d * 0.5 - 0.004 * S);
    bookGroup.add(spineMesh);
    spineGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW, spec.h + 0.004 * S, 0.026 * S, 0.005 * S, 1, 2.4));
    for (const [rIdx, rxFrac] of [-0.36, -0.14, 0.14, 0.36].entries()) {
      const rib = makeMesh(`book_${idx}_spine_rib_${rIdx + 1}`, ribGeo, hasBrassClasps && (rIdx === 0 || rIdx === 3) ? matBrass : matCover);
      rib.position.set(rxFrac * spec.w, spec.h * 0.5, -spec.d * 0.5 - 0.010 * S);
      bookGroup.add(rib);
    }
    ribGeo.dispose();

    if (spec.flipSpine) {
      mountSurfaceDecal(`book_${idx}_spine_decal`, spineMesh, matSpineLabelDecal, [spec.w * 0.24, spec.h * 0.54], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: bookGroup
      });
    }

    if (hasBrassClasps) {
      const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.boardT + 0.008 * S, 0.042 * S, 0.006 * S, 1, 2.8));
      for (const sx of [-1, 1]) {
        const cBot = makeMesh(`book_${idx}_corner_bot_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matBrass);
        cBot.position.set(sx * (spec.w * 0.5 - 0.014 * S), L.boardT * 0.5, spec.d * 0.5 - 0.014 * S);
        bookGroup.add(cBot);

        if (!spec.isTop) {
          const cTop = makeMesh(`book_${idx}_corner_top_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matBrass);
          cTop.position.set(sx * (spec.w * 0.5 - 0.014 * S), spec.h - L.boardT * 0.5, spec.d * 0.5 - 0.014 * S);
          bookGroup.add(cTop);

          const rv = makeMesh(`book_${idx}_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
          rv.position.set(sx * (spec.w * 0.5 - 0.018 * S), spec.h + 0.004 * S, spec.d * 0.5 - 0.018 * S);
          bookGroup.add(rv);
        }
      }
      cornerGeo.dispose();

      if (spec.index === 0 || spec.index === 2) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, spec.h + 0.006 * S, 0.018 * S, 0.005 * S, 1, 2.6));
        const clasp = makeMesh(`book_${idx}_fore_clasp`, claspGeo, matBrass);
        clasp.position.set(0, spec.h * 0.5, spec.d * 0.5 + 0.004 * S);
        bookGroup.add(clasp);
        claspGeo.dispose();
      }
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const topCoverMat = coverMats[topSpec.matIdx % coverMats.length];
  const topCoverGeo = makeRoundedBox(L.topW, L.boardT, L.topD, 0.004 * S, 1, L.smooth);
  const topCoverMesh = markNamedPart(makeMesh('top_book_front_cover', topCoverGeo, topCoverMat));
  topCoverMesh.position.set(0, 0, L.topD * 0.5);
  lidOffset.add(topCoverMesh);
  topCoverGeo.dispose();

  mountSurfaceDecal('top_book_cover_emblem', topCoverMesh, matCoverEmblemDecal, [L.topW * 0.72, L.topD * 0.72], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  if (topPageMesh) {
    const topPW = L.topW - L.pageInset * 2;
    const topPD = L.topD - L.pageInset - 0.008 * S;
    mountSurfaceDecal('top_book_page_decal', topPageMesh, matPageSpreadDecal, [topPW * 0.88, topPD * 0.86], {
      face: '+y',
      surfaceOffset: 0.0038 * S,
      parent: animGroup
    });
  }

  if (hasBrassClasps) {
    const topCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boardT + 0.009 * S, 0.044 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const tc = makeMesh(`top_cover_corner_${sx > 0 ? 'l' : 'r'}`, topCornerGeo, matBrass);
      tc.position.set(sx * (L.topW * 0.5 - 0.015 * S), 0, L.topD - 0.015 * S);
      lidOffset.add(tc);

      const trv = makeMesh(`top_cover_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      trv.position.set(sx * (L.topW * 0.5 - 0.018 * S), L.boardT * 0.5 + 0.004 * S, L.topD - 0.018 * S);
      lidOffset.add(trv);
    }
    topCornerGeo.dispose();

    const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.6));
    const lidLatch = markNamedPart(makeMesh('top_cover_clasp_latch', lidLatchGeo, matBrass));
    lidLatch.position.set(0, -0.004 * S, L.topD + 0.008 * S);
    lidOffset.add(lidLatch);
    lidLatchGeo.dispose();

    const lidGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const lidGem = makeMesh('top_cover_clasp_gem', lidGemGeo, matGem, false);
    lidGem.position.set(0, 0.009 * S, L.topD + 0.012 * S);
    lidOffset.add(lidGem);
    lidGemGeo.dispose();
  }
  rivetGeo.dispose();

  const ribStartY = L.topYBot + L.topH * 0.56;
  const ribOutZ = L.topD * 0.5 + 0.018 * S;
  const ribEndY = Math.max(0.055 * S, L.totalH * 0.34);
  const ribEndZ = BOOK_SPECS[0].d * 0.5 + 0.034 * S;
  const ribbonPts = [
    [0.055 * S, ribStartY, L.topD * 0.25],
    [0.062 * S, ribStartY, ribOutZ],
    [0.068 * S, (ribStartY + ribEndY) * 0.55, Math.max(ribOutZ, ribEndZ) + 0.012 * S],
    [0.074 * S, ribEndY, ribEndZ]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.012 * S, 0.013 * S, 0.014 * S, 0.011 * S], 18, 6, {
    profile: 'ribbon',
    aspect: 0.24,
    normalHint: [0, 0, 1]
  });
  const ribbonMesh = markNamedPart(makeMesh('bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const charmFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const charmFrame = markNamedPart(makeMesh('bookmark_charm_frame', charmFrameGeo, matBrass));
  charmFrame.position.set(0.074 * S, ribEndY - 0.014 * S, ribEndZ);
  animGroup.add(charmFrame);
  charmFrameGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCharm * 0.72, 0)));
  const charmGem = markNamedPart(makeMesh('bookmark_rune_gem', charmGemGeo, matGem, false));
  charmGem.position.set(0.074 * S, ribEndY - 0.014 * S, ribEndZ + 0.008 * S);
  animGroup.add(charmGem);
  charmGemGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.topYTop - L.boardT, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.boardT * 0.5, L.topD * 0.5], [0, 0, 0], {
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