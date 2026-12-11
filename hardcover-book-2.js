// Asset: hardcover_book | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Hardcover leather-bound scholar book with hinged front cover, layered parchment pages,
// silk bookmark tassel, optional brass clasp/corner guards, and illuminated page decals.

export const meta = {
  id: 'hardcover_book',
  name: 'Hardcover Scholar Book',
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
  affordances: ['placeable_floor', 'openable_container', 'readable_prop', 'customizable_colorway'],
  sceneTags: ['book', 'tome', 'library', 'scholar', 'dungeon', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open parchment page for placing bookmarks, runes, or small relics',
    top_stack: 'Top center of the closed front cover for stacking candles, quills, or teacups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'emerald_scholar', 'midnight_grimoire']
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
      min: 0.34,
      max: 0.58,
      step: 0.02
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
      label: 'Royal Crimson Tome',
      values: { colorway: 'royal_crimson', accentColor: '', bookWidth: 0.44, hasBrassClasp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Journal',
      values: { colorway: 'emerald_scholar', accentColor: '', bookWidth: 0.34, hasBrassClasp: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Archive Folio',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', bookWidth: 0.58, hasBrassClasp: true, openAmount: 0.5, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Arcane Night Grimoire',
      values: { colorway: 'midnight_grimoire', accentColor: '#00E5FF', bookWidth: 0.48, hasBrassClasp: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unclasped Codex',
      values: { colorway: 'emerald_scholar', accentColor: '#FF3B6B', bookWidth: 0.54, hasBrassClasp: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_reading_lectern',
    'brass_inkwell_quill',
    'stacked_library_books',
    'wax_sealed_scroll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'emerald_scholar', 'midnight_grimoire'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookWidth = clamp(options.bookWidth, 0.34, 0.58, 0.44);
  const hasBrassClasp = options.hasBrassClasp !== undefined ? Boolean(options.hasBrassClasp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookWidth, hasBrassClasp, openAmount, nightMode, scale: scaleVal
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
    royal_crimson:     { leather: '#8F2936', trim: '#D4A24C', paper: '#F5E9D3', ribbon: '#2F6FD6', gem: '#FF9E2C' },
    emerald_scholar:   { leather: '#2C6B4F', trim: '#CFA052', paper: '#F3E8D0', ribbon: '#C93B4B', gem: '#FF3B6B' },
    midnight_grimoire: { leather: '#2C3754', trim: '#B8C4D0', paper: '#EAE1CE', ribbon: '#8C3B9C', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const coverW = bookWidth * S;
  const coverD = coverW * 0.76;
  const coverThick = 0.018 * S;
  const pageH = 0.072 * S;
  const pageW = coverW - 0.028 * S;
  const pageD = coverD - 0.024 * S;
  const spineBulge = 0.032 * S;
  const totalH = coverThick * 2 + pageH - 0.006 * S;
  const hingeY = totalH - coverThick * 0.5;
  const hingeZ = -coverD * 0.5;
  const L = strictLayout({
    S, coverW, coverD, coverThick, pageH, pageW, pageD, spineBulge, totalH, hingeY, hingeZ
  });

  const smoothness = roleProfile.smoothness || 2.35;

  const matLeather = makeMat('mat_book_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matPaper = makeMat('mat_book_parchment', 'secondary_trim', {
    color: pal.paper, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.25
  });
  const matRibbon = makeMat('mat_book_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matBrass = makeMat('mat_book_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_book_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.leather);
    if (matByName.mat_book_parchment) matByName.mat_book_parchment.color.set(p.paper);
    if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(p.ribbon);
    if (matByName.mat_book_brass) matByName.mat_book_brass.color.set(p.trim);
    if (matByName.mat_book_gem) {
      matByName.mat_book_gem.color.set(gHex);
      setDayEmissive(matByName.mat_book_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_book_gem, gHex, 1.35);
    }
  });

  // Back cover resting flat on y = 0
  const backCoverGeo = makeRoundedBox(L.coverW, L.coverThick, L.coverD, 0.005 * S, {
    segments: 2, smoothness, flatY: true
  });
  const backCover = markNamedPart(makeMesh('book_back_cover', backCoverGeo, matLeather));
  backCover.position.set(0, L.coverThick * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  // Curved leather spine along rear -Z edge
  const spinePts = [
    [0.012 * S, L.totalH * 0.5],
    [-L.spineBulge * 0.62, L.totalH * 0.44],
    [-L.spineBulge, 0],
    [-L.spineBulge * 0.62, -L.totalH * 0.44],
    [0.012 * S, -L.totalH * 0.5]
  ];
  const spineGeo = makeBeveledExtrude(spinePts, L.coverW, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const spineMesh = markNamedPart(makeMesh('book_spine_shell', spineGeo, matLeather));
  spineMesh.position.set(0, L.totalH * 0.5, -L.coverD * 0.5);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Raised spine ribs (4 decorative bands for back-3/4 silhouette detail)
  const ribPts = [
    [0.004 * S, L.totalH * 0.46],
    [-L.spineBulge * 0.72 - 0.006 * S, L.totalH * 0.40],
    [-L.spineBulge - 0.008 * S, 0],
    [-L.spineBulge * 0.72 - 0.006 * S, -L.totalH * 0.40],
    [0.004 * S, -L.totalH * 0.46]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.016 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const ribXs = [-L.coverW * 0.34, -L.coverW * 0.12, L.coverW * 0.12, L.coverW * 0.34];
  for (const [idx, rx] of ribXs.entries()) {
    const rib = makeMesh(`book_spine_band_${idx + 1}`, ribGeo, matBrass);
    rib.position.set(rx, L.totalH * 0.5, -L.coverD * 0.5);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Woven cloth headbands tucked at left and right spine ends
  const headbandGeo = makeRoundedBox(0.014 * S, L.pageH * 0.86, 0.016 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const hb = makeMesh(`book_headband_${sx > 0 ? 'l' : 'r'}`, headbandGeo, matRibbon);
    hb.position.set(sx * (L.pageW * 0.5 + 0.002 * S), L.coverThick + L.pageH * 0.5 - 0.003 * S, -L.pageD * 0.5 + 0.006 * S);
    animGroup.add(hb);
  }
  headbandGeo.dispose();

  // Stepped 3-tier parchment page signatures (zero coplanar Z-fighting)
  const tierH = L.pageH / 3;
  const pageConfigs = [
    { name: 'book_page_tier_bot', dw: 0.0, dd: 0.0, yOff: 0 },
    { name: 'book_page_tier_mid', dw: -0.006 * S, dd: -0.006 * S, yOff: tierH },
    { name: 'book_page_tier_top', dw: -0.002 * S, dd: -0.002 * S, yOff: tierH * 2 }
  ];
  let pageTopMesh = null;
  for (const cfg of pageConfigs) {
    const pGeo = makeRoundedBox(L.pageW + cfg.dw, tierH + 0.003 * S, L.pageD + cfg.dd, 0.003 * S, {
      segments: 1, smoothness: 2.2, flatY: true
    });
    const pMesh = markNamedPart(makeMesh(cfg.name, pGeo, matPaper));
    pMesh.position.set(0, L.coverThick - 0.003 * S + cfg.yOff + tierH * 0.5, 0.004 * S);
    animGroup.add(pMesh);
    pGeo.dispose();
    if (cfg.name === 'book_page_tier_top') pageTopMesh = pMesh;
  }

  // Illuminated manuscript page decal revealed when front cover opens
  const matPageDecal = makeCanvasDecal('mat_book_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7ECD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8F2936';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#6E232C';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CODEX ARCANUM', w * 0.5, 56, w - 64);
    ctx2d.strokeStyle = '#3E3328';
    ctx2d.lineWidth = 2.5;
    for (let i = 0; i < 6; i++) {
      const ly = 84 + i * 16;
      ctx2d.beginPath();
      ctx2d.moveTo(40, ly);
      ctx2d.lineTo(w - 40 - (i === 5 ? 46 : 0), ly);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.74, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.74, 16, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.02 });
  mountSurfaceDecal('book_open_page_decal', pageTopMesh, matPageDecal, [L.pageW * 0.86, L.pageD * 0.84], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Silk bookmark ribbon emerging from fore-edge + sculpted tassel resting on floor
  const ribStartX = L.coverW * 0.14;
  const ribPts3D = [
    [ribStartX, L.coverThick + L.pageH * 0.52, L.pageD * 0.25],
    [ribStartX + 0.005 * S, L.coverThick + L.pageH * 0.48, L.pageD * 0.52],
    [ribStartX + 0.012 * S, L.coverThick + L.pageH * 0.22, L.coverD * 0.5 + 0.028 * S],
    [ribStartX + 0.020 * S, 0.007 * S, L.coverD * 0.5 + 0.068 * S],
    [ribStartX + 0.026 * S, 0.006 * S, L.coverD * 0.5 + 0.115 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribPts3D, 0.012 * S, 16, 8, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0]
  });
  const ribbonMesh = markNamedPart(makeMesh('book_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const tasselProfile = [
    [0, 0],
    [0.008 * S, 0.002 * S],
    [0.011 * S, 0.014 * S],
    [0.006 * S, 0.026 * S],
    [0.009 * S, 0.032 * S],
    [0.005 * S, 0.038 * S],
    [0, 0.040 * S]
  ];
  const tasselGeo = makeLatheProfile(tasselProfile, 10);
  const tasselMesh = markNamedPart(makeMesh('book_bookmark_tassel', tasselGeo, matBrass));
  tasselMesh.rotation.x = -Math.PI * 0.5;
  tasselMesh.position.set(ribStartX + 0.026 * S, 0.011 * S, L.coverD * 0.5 + 0.145 * S);
  animGroup.add(tasselMesh);
  tasselGeo.dispose();

  // Hinged Front Cover Pivot (upper-rear spine crease, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.coverW, L.coverThick, L.coverD, 0.005 * S, {
    segments: 2, smoothness, flatY: true
  });
  const frontCover = markNamedPart(makeMesh('book_front_cover', frontCoverGeo, matLeather));
  frontCover.position.set(0, 0, L.coverD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  // Raised recessed gilded border frame on top of front cover
  const borderFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.coverW * 0.84, 0.008 * S, L.coverD * 0.80,
    0.018 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }
  ));
  const borderFrame = markNamedPart(makeMesh('book_cover_border_frame', borderFrameGeo, matBrass));
  borderFrame.position.set(0, L.coverThick * 0.5 + 0.002 * S, L.coverD * 0.5);
  lidOffset.add(borderFrame);
  borderFrameGeo.dispose();

  // Cover gold-leaf title decal inside the recessed border
  const matCoverDecal = makeCanvasDecal('mat_book_cover_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5D68A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LIBER', w * 0.5, 58, w - 44);
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('SAPIENTIA', w * 0.5, h - 32, w - 44);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('book_cover_title_decal', frontCover, matCoverDecal, [L.coverW * 0.68, L.coverD * 0.64], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Centerpiece medallion + faceted glowing gem on front cover
  const rMed = 0.042 * S;
  const medPts = [
    [0, rMed],
    [rMed * 0.72, rMed * 0.55],
    [rMed * 0.92, 0],
    [rMed * 0.72, -rMed * 0.55],
    [0, -rMed],
    [-rMed * 0.72, -rMed * 0.55],
    [-rMed * 0.92, 0],
    [-rMed * 0.72, rMed * 0.55]
  ];
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.010 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const medMesh = markNamedPart(makeMesh('book_cover_medallion', medGeo, matBrass));
  medMesh.position.set(0, L.coverThick * 0.5 + 0.004 * S, L.coverD * 0.5);
  lidOffset.add(medMesh);
  medGeo.dispose();

  const rGem = 0.020 * S;
  const coverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  const coverGem = markNamedPart(makeMesh('book_cover_gem', coverGemGeo, matGem, false));
  coverGem.scale.set(1.0, 0.52, 1.15);
  coverGem.position.set(0, L.coverThick * 0.5 + 0.011 * S, L.coverD * 0.5);
  lidOffset.add(coverGem);
  coverGemGeo.dispose();

  // Optional brass corner guards, rivets, and fore-edge locking clasp
  if (hasBrassClasp) {
    const cornerSize = 0.056 * S;
    const cornerPts = [
      [0, 0],
      [cornerSize, 0],
      [cornerSize, 0.018 * S],
      [0.018 * S, 0.018 * S],
      [0.018 * S, cornerSize],
      [0, cornerSize]
    ];
    const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.coverThick + 0.008 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const rRivet = 0.0055 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

    const frontCorners = [
      { tag: 'fl', x: L.coverW * 0.5 + 0.003 * S, z: L.coverD + 0.003 * S, rotY: Math.PI },
      { tag: 'fr', x: -L.coverW * 0.5 - 0.003 * S, z: L.coverD + 0.003 * S, rotY: Math.PI * 0.5 },
      { tag: 'bl', x: L.coverW * 0.5 + 0.003 * S, z: -0.003 * S, rotY: -Math.PI * 0.5 },
      { tag: 'br', x: -L.coverW * 0.5 - 0.003 * S, z: -0.003 * S, rotY: 0 }
    ];
    for (const c of frontCorners) {
      const cMesh = makeMesh(`book_corner_${c.tag}`, cornerGeo, matBrass);
      cMesh.position.set(c.x, 0, c.z);
      cMesh.rotation.y = c.rotY;
      lidOffset.add(cMesh);

      const rv = makeMesh(`book_corner_rivet_${c.tag}`, rivetGeo, matBrass);
      rv.position.set(
        c.x - Math.sign(c.x) * 0.012 * S,
        L.coverThick * 0.5 + 0.005 * S,
        c.z + (c.z > L.coverD * 0.5 ? -0.012 * S : 0.012 * S)
      );
      lidOffset.add(rv);
    }

    // Matching front fore-edge corner protectors on the back cover
    for (const [bTag, bx, bRot] of [
      ['bot_fl', L.coverW * 0.5 + 0.003 * S, Math.PI],
      ['bot_fr', -L.coverW * 0.5 - 0.003 * S, Math.PI * 0.5]
    ]) {
      const bc = makeMesh(`book_corner_${bTag}`, cornerGeo, matBrass);
      bc.position.set(bx, L.coverThick * 0.5, L.coverD * 0.5 + 0.003 * S);
      bc.rotation.y = bRot;
      animGroup.add(bc);
    }

    // Fore-edge clasp base plate on back cover + mating hasp tongue on hinged front cover
    const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.pageH * 0.65, 0.016 * S, 0.004 * S, 1, 2.5));
    const claspBase = markNamedPart(makeMesh('book_clasp_base_plate', claspBaseGeo, matBrass));
    claspBase.position.set(0, L.coverThick + L.pageH * 0.30, L.coverD * 0.5 + 0.004 * S);
    animGroup.add(claspBase);
    claspBaseGeo.dispose();

    const claspHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const claspHasp = markNamedPart(makeMesh('book_clasp_hasp', claspHaspGeo, matBrass));
    claspHasp.position.set(0, -0.016 * S, L.coverD + 0.009 * S);
    lidOffset.add(claspHasp);
    claspHaspGeo.dispose();

    const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const claspGem = makeMesh('book_clasp_gem', claspGemGeo, matGem, false);
    claspGem.position.set(0, -0.016 * S, L.coverD + 0.016 * S);
    lidOffset.add(claspGem);
    claspGemGeo.dispose();

    cornerGeo.dispose();
    rivetGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.coverThick + L.pageH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick * 0.5 + 0.015 * S, L.coverD * 0.5], [0, 0, 0], {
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