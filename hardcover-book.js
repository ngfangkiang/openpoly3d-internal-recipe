// Asset: hardcover_book | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hardcover_book',
  name: 'Hardcover Book',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['book', 'hardcover', 'tome', 'library', 'study', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open page spread for floating runes, bookmarks, or small relics',
    top_stack: 'Top center of the front cover for stacking candles, spectacles, or smaller books'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cloth',
      options: ['crimson_cloth', 'royal_navy', 'forest_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bookThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.072,
      min: 0.048,
      max: 0.112,
      step: 0.008
    },
    hasBrassClasp: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Cloth Hardcover',
      values: { colorway: 'crimson_cloth', accentColor: '', bookThickness: 0.072, hasBrassClasp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Pocket Edition',
      values: { colorway: 'royal_navy', accentColor: '', bookThickness: 0.048, hasBrassClasp: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Leather Folio',
      values: { colorway: 'forest_leather', accentColor: '', bookThickness: 0.112, hasBrassClasp: true, openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Illuminated Midnight Tome',
      values: { colorway: 'royal_navy', accentColor: '#00E5FF', bookThickness: 0.080, hasBrassClasp: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Unclasped Chronicle',
      values: { colorway: 'crimson_cloth', accentColor: '#FF9E2C', bookThickness: 0.096, hasBrassClasp: false, openAmount: 0.4, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wax_sealed_scroll',
    'brass_reading_lamp',
    'quill_and_inkwell',
    'wooden_bookstand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cloth', 'royal_navy', 'forest_leather'], 'crimson_cloth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookThickness = clamp(options.bookThickness, 0.048, 0.112, 0.072);
  const hasBrassClasp = options.hasBrassClasp !== undefined ? Boolean(options.hasBrassClasp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookThickness, hasBrassClasp, openAmount, nightMode, scale: scaleVal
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
    crimson_cloth:  { cover: '#8E2832', coverDark: '#611921', paper: '#F3E8D2', brass: '#D4A24C', bronze: '#5A432C', ribbon: '#C93B4B', gem: '#FF9E2C' },
    royal_navy:     { cover: '#243C68', coverDark: '#172745', paper: '#EFE6D5', brass: '#D8B35A', bronze: '#3F4B5E', ribbon: '#2F6FD6', gem: '#00E5FF' },
    forest_leather: { cover: '#2B593F', coverDark: '#1C3C2A', paper: '#EDE0C6', brass: '#C89844', bronze: '#4A3B28', ribbon: '#A63A3A', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cloth;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const coverW = 0.34 * S;
  const coverD = 0.26 * S;
  const coverT = 0.011 * S;
  const pageH = bookThickness * S;
  const pageW = coverW - 0.018 * S;
  const pageD = coverD - 0.016 * S;
  const backCoverY = coverT * 0.5;
  const pageBlockY = coverT + pageH * 0.5;
  const hingeY = coverT + pageH + coverT * 0.5;
  const hingeZ = -coverD * 0.5;
  const spineBulge = 0.024 * S;
  const L = strictLayout({
    S, coverW, coverD, coverT, pageH, pageW, pageD,
    backCoverY, pageBlockY, hingeY, hingeZ, spineBulge,
    hasBrassClasp
  });

  const coverRough = clamp(roleProfile?.roughnessLadder?.fabricOrWood, 0.66, 0.78, 0.72);
  const metalRough = clamp(roleProfile?.roughnessLadder?.metal, 0.22, 0.30, 0.26);
  const smoothK = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.4);

  const matCover = makeMat('mat_book_cover', 'cloth_accent', {
    color: pal.cover, roughness: coverRough, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.38, weathering: 'subtle'
  });
  const matCoverDark = makeMat('mat_book_cover_dark', 'secondary_trim', {
    color: pal.coverDark, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.32
  });
  const matPaper = makeMat('mat_book_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.22
  });
  const matRibbon = makeMat('mat_book_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.25
  });
  const matBrass = makeMat('mat_book_brass', 'metal_hardware', {
    color: pal.brass, roughness: metalRough, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_book_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGem = makeMat('mat_book_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cloth;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_book_cover) matByName.mat_book_cover.color.set(p.cover);
    if (matByName.mat_book_cover_dark) matByName.mat_book_cover_dark.color.set(p.coverDark);
    if (matByName.mat_book_paper) matByName.mat_book_paper.color.set(p.paper);
    if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(p.ribbon);
    if (matByName.mat_book_brass) matByName.mat_book_brass.color.set(p.brass);
    if (matByName.mat_book_bronze) matByName.mat_book_bronze.color.set(p.bronze);
    if (matByName.mat_book_gem) {
      matByName.mat_book_gem.color.set(gHex);
      setDayEmissive(matByName.mat_book_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_book_gem, gHex, 1.35);
    }
  });

  const backCoverGeo = makeRoundedBox(L.coverW, L.coverT, L.coverD, 0.004 * S, 2, smoothK);
  const backCover = markNamedPart(makeMesh('book_back_cover', backCoverGeo, matCover));
  backCover.position.set(0, L.backCoverY, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const pageBlockGeo = makeRoundedBox(L.pageW, L.pageH + 0.004 * S, L.pageD, 0.003 * S, 2, 2.8);
  const pageBlock = markNamedPart(makeMesh('book_page_block', pageBlockGeo, matPaper));
  pageBlock.position.set(0, L.pageBlockY, 0.002 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  const topLeafGeo = makeRoundedBox(L.pageW - 0.010 * S, 0.004 * S, L.pageD - 0.010 * S, 0.0015 * S, 1, 2.6);
  const topLeaf = markNamedPart(makeMesh('book_top_page_leaf', topLeafGeo, matPaper));
  topLeaf.position.set(0, L.coverT + L.pageH + 0.0015 * S, 0.002 * S);
  animGroup.add(topLeaf);
  topLeafGeo.dispose();

  const matPageDecal = makeCanvasDecal('mat_book_page_spread_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A464';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = '#D8BE8C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#8E2832';
    ctx2d.fillRect(52, 54, 72, 72);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(52, 54, 72, 72);
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', 88, 92, 60);

    ctx2d.fillStyle = '#4A3A28';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CHAPTER I', 142, 76, w - 200);
    ctx2d.font = '18px Georgia, serif';
    ctx2d.fillStyle = '#6A5640';
    ctx2d.fillText('CHRONICLES OF CRAFT', 142, 108, w - 200);

    ctx2d.fillStyle = '#5C4A36';
    for (let i = 0; i < 9; i++) {
      const yPos = 152 + i * 24;
      const lineW = i === 8 ? w * 0.45 : w - 112;
      ctx2d.fillRect(52, yPos, lineW, 6);
    }

    ctx2d.strokeStyle = '#8E2832';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h * 0.76, 44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.72 - 34, h * 0.76);
    ctx2d.lineTo(w * 0.72 + 34, h * 0.76);
    ctx2d.moveTo(w * 0.72, h * 0.76 - 34);
    ctx2d.lineTo(w * 0.72, h * 0.76 + 34);
    ctx2d.stroke();
  }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('book_page_spread_decal', topLeaf, matPageDecal, [L.pageW - 0.022 * S, L.pageD - 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const spinePts = [];
  const spineSegs = 10;
  const totalH = L.coverT * 2 + L.pageH;
  for (let i = 0; i <= spineSegs; i++) {
    const a = -Math.PI * 0.5 + (i / spineSegs) * Math.PI;
    const u = L.hingeZ - Math.cos(a) * L.spineBulge;
    const v = totalH * 0.5 + Math.sin(a) * (totalH * 0.5);
    spinePts.push([u, v]);
  }
  spinePts.push([L.hingeZ + 0.014 * S, totalH - 0.002 * S]);
  spinePts.push([L.hingeZ + 0.014 * S, 0.002 * S]);

  const spineGeo = makeBeveledExtrude(spinePts, L.coverW + 0.006 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  });
  const spineMesh = markNamedPart(makeMesh('book_spine_shell', spineGeo, matCover));
  spineMesh.position.set(0, 0, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const hubPts = [];
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI * 0.5 + (i / 8) * Math.PI;
    const u = L.hingeZ - Math.cos(a) * (L.spineBulge + 0.006 * S);
    const v = totalH * 0.5 + Math.sin(a) * (totalH * 0.5 + 0.003 * S);
    hubPts.push([u, v]);
  }
  hubPts.push([L.hingeZ + 0.004 * S, totalH + 0.001 * S]);
  hubPts.push([L.hingeZ + 0.004 * S, -0.001 * S]);

  const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hubPts, 0.012 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  for (const [hIdx, hxFrac] of [[1, -0.34], [2, -0.115], [3, 0.115], [4, 0.34]]) {
    const hub = makeMesh(`book_spine_hub_${hIdx}`, hubGeo, matCoverDark);
    hub.position.set(hxFrac * L.coverW, 0, 0);
    animGroup.add(hub);
  }
  hubGeo.dispose();

  const spinePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, Math.min(L.pageH * 0.62, 0.044 * S), 0.008 * S, 0.002 * S, 1, 2.8));
  const spinePlaque = markNamedPart(makeMesh('book_spine_plaque', spinePlaqueGeo, matCoverDark));
  spinePlaque.position.set(0, L.pageBlockY, L.hingeZ - L.spineBulge - 0.002 * S);
  animGroup.add(spinePlaque);
  spinePlaqueGeo.dispose();

  const matSpineDecal = makeCanvasDecal('mat_book_spine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C1418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VOL. I', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('book_spine_title_decal', spinePlaque, matSpineDecal, [0.056 * S, Math.min(L.pageH * 0.50, 0.036 * S)], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const headbandGeo = makeRoundedBox(0.008 * S, L.pageH * 0.86, 0.012 * S, 0.0025 * S, 1, 2.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hb = makeMesh(`book_headband_${side}`, headbandGeo, matRibbon);
    hb.position.set(sx * (L.pageW * 0.5 + 0.002 * S), L.pageBlockY, L.hingeZ + 0.008 * S);
    animGroup.add(hb);
  }
  headbandGeo.dispose();

  const ribbonPts = [
    [0.048 * S, L.coverT + L.pageH * 0.52, L.pageD * 0.5 - 0.018 * S],
    [0.052 * S, L.coverT + L.pageH * 0.44, L.coverD * 0.5 + 0.008 * S],
    [0.062 * S, 0.016 * S, L.coverD * 0.5 + 0.028 * S],
    [0.074 * S, 0.005 * S, L.coverD * 0.5 + 0.056 * S],
    [0.068 * S, 0.004 * S, L.coverD * 0.5 + 0.088 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, 0.009 * S, 14, 6, {
    profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
  });
  const bookmarkRibbon = markNamedPart(makeMesh('book_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(bookmarkRibbon);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const bookmarkCharm = makeMesh('book_bookmark_charm', charmGeo, matBrass);
  bookmarkCharm.scale.set(1.0, 0.45, 1.35);
  bookmarkCharm.position.set(0.068 * S, 0.005 * S, L.coverD * 0.5 + 0.094 * S);
  animGroup.add(bookmarkCharm);
  charmGeo.dispose();

  if (L.hasBrassClasp) {
    const cornerBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.042 * S, 0], [0.042 * S, 0.014 * S], [0.014 * S, 0.014 * S], [0.014 * S, 0.042 * S], [0, 0.042 * S]],
      L.coverT + 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    for (const [side, sx, rotY] of [['l', 1, Math.PI], ['r', -1, Math.PI * 0.5]]) {
      const bc = makeMesh(`book_back_corner_${side}`, cornerBackGeo, matBrass);
      bc.rotation.y = rotY;
      bc.position.set(sx * (L.coverW * 0.5 + 0.002 * S), L.backCoverY, L.coverD * 0.5 + 0.002 * S);
      animGroup.add(bc);
    }
    cornerBackGeo.dispose();

    const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026 * S, 0.018 * S], [0.026 * S, 0.018 * S], [0.020 * S, -0.014 * S], [0, -0.022 * S], [-0.020 * S, -0.014 * S]],
      0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const claspCatch = markNamedPart(makeMesh('book_clasp_catch', catchGeo, matBrass));
    claspCatch.position.set(0, L.coverT + L.pageH * 0.34, L.coverD * 0.5 + 0.005 * S);
    animGroup.add(claspCatch);
    catchGeo.dispose();

    const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const claspGem = markNamedPart(makeMesh('book_clasp_gem', claspGemGeo, matGem, false));
    claspGem.position.set(0, L.coverT + L.pageH * 0.36, L.coverD * 0.5 + 0.013 * S);
    animGroup.add(claspGem);
    claspGemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.coverW, L.coverT, L.coverD, 0.004 * S, 2, smoothK);
  const frontCover = markNamedPart(makeMesh('book_front_cover', frontCoverGeo, matCover));
  frontCover.position.set(0, 0, L.coverD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  const frameGeo = makeRecessedPanel(L.coverW - 0.044 * S, 0.006 * S, L.coverD - 0.044 * S, 0.014 * S, 0.003 * S, 0.002 * S, { upAxis: '+y' });
  const coverFrame = markNamedPart(makeMesh('book_cover_border_frame', frameGeo, matCoverDark));
  coverFrame.position.set(0, L.coverT * 0.5 + 0.0015 * S, L.coverD * 0.5);
  lidOffset.add(coverFrame);
  frameGeo.dispose();

  const medPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rOuter = (i % 2 === 0 ? 0.044 : 0.036) * S;
    medPts.push([Math.cos(ang) * rOuter, Math.sin(ang) * rOuter]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.006 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const coverMedallion = markNamedPart(makeMesh('book_cover_medallion', medGeo, matBrass));
  coverMedallion.position.set(0, L.coverT * 0.5 + 0.004 * S, L.coverD * 0.5);
  lidOffset.add(coverMedallion);
  medGeo.dispose();

  const coverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const coverGem = makeMesh('book_cover_gem', coverGemGeo, matGem, false);
  coverGem.scale.set(1.0, 0.52, 1.0);
  coverGem.position.set(0, L.coverT * 0.5 + 0.009 * S, L.coverD * 0.5);
  lidOffset.add(coverGem);
  coverGemGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_book_cover_art_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COMPENDIUM', w * 0.5, 86, w - 96);

    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('MMXXVI', w * 0.5, h - 74, w - 120);
  }, { width: 512, height: 384, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('book_cover_art_decal', frontCover, matCoverDecal, [L.coverW - 0.072 * S, L.coverD - 0.072 * S], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const matEndpaperDecal = makeCanvasDecal('mat_book_endpaper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C7B4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#5A432C';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EX LIBRIS', w * 0.5, h * 0.42, w - 80);
    ctx2d.fillRect(w * 0.25, h * 0.58, w * 0.5, 4);
  }, { width: 256, height: 192, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('book_front_endpaper_decal', frontCover, matEndpaperDecal, [L.pageW - 0.024 * S, L.pageD - 0.024 * S], {
    face: '-y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const kn = makeMesh(`book_hinge_knuckle_${side}`, knuckleGeo, matBronze);
    kn.position.set(sx * (L.coverW * 0.34), 0, 0.004 * S);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  if (L.hasBrassClasp) {
    const cornerFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.044 * S, 0], [0.044 * S, 0.015 * S], [0.015 * S, 0.015 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]],
      L.coverT + 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const corners = [
      ['fl', 1, 1, Math.PI],
      ['fr', -1, 1, Math.PI * 0.5],
      ['bl', 1, 0, -Math.PI * 0.5],
      ['br', -1, 0, 0]
    ];
    for (const [tag, sx, zFlag, rotY] of corners) {
      const cx = sx * (L.coverW * 0.5 + 0.002 * S);
      const cz = zFlag ? L.coverD + 0.002 * S : -0.002 * S;
      const cg = makeMesh(`book_front_corner_${tag}`, cornerFrontGeo, matBrass);
      cg.rotation.y = rotY;
      cg.position.set(cx, 0, cz);
      lidOffset.add(cg);

      const rv = makeMesh(`book_front_rivet_${tag}`, rivetGeo, matBrass);
      rv.position.set(cx - sx * 0.012 * S, L.coverT * 0.5 + 0.0045 * S, cz + (zFlag ? -0.012 * S : 0.012 * S));
      lidOffset.add(rv);
    }
    cornerFrontGeo.dispose();
    rivetGeo.dispose();

    const haspLen = L.pageH * 0.54 + L.coverT * 0.6;
    const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, haspLen, 0.010 * S, 0.003 * S, 1, 2.8));
    const claspHasp = markNamedPart(makeMesh('book_clasp_hasp', haspGeo, matBrass));
    claspHasp.position.set(0, -haspLen * 0.42, L.coverD + 0.005 * S);
    lidOffset.add(claspHasp);
    haspGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.038 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    const claspPin = makeMesh('book_clasp_hinge_pin', pinGeo, matBronze);
    claspPin.position.set(0, 0.002 * S, L.coverD + 0.005 * S);
    lidOffset.add(claspPin);
    pinGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.coverT + L.pageH + 0.008 * S, 0.002 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT * 0.5 + 0.008 * S, L.coverD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_book_body',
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