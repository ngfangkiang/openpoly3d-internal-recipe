// Asset: spellbook_floating_pages | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Role: Interactive arcane grimoire with hinged cover, illuminated pages, and orbiting floating pages

export const meta = {
  id: 'spellbook_floating_pages',
  name: 'Arcane Spellbook with Floating Pages',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['dungeon', 'spellbook', 'grimoire', 'magic', 'floating_pages', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open grimoire center for summoning sigils, relics, or arcane VFX',
    top_stack: 'Top center of front cover when closed for candles or small charms',
    arcane_orb_slot: 'Floating arcane core focus point above the open pages'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_arcane',
      options: ['royal_arcane', 'crimson_grimoire', 'emerald_druid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tomeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    hasFloatingPages: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Royal Arcane Tome',
      values: { colorway: 'royal_arcane', accentColor: '', tomeWidth: 0.58, hasFloatingPages: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Pocket Grimoire',
      values: { colorway: 'crimson_grimoire', accentColor: '', tomeWidth: 0.44, hasFloatingPages: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Elder Codex',
      values: { colorway: 'emerald_druid', accentColor: '', tomeWidth: 0.76, hasFloatingPages: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Ritual Codex',
      values: { colorway: 'royal_arcane', accentColor: '#00E5FF', tomeWidth: 0.62, hasFloatingPages: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Half-Open Study Folio',
      values: { colorway: 'crimson_grimoire', accentColor: '#FF9E2C', tomeWidth: 0.68, hasFloatingPages: false, openAmount: 0.45, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'arcane_lectern_stand',
    'alchemist_potion_rack',
    'floating_crystal_lantern',
    'enchanted_quill_inkwell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSubdividedSheet, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeShockwaveRingGeo, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_arcane', 'crimson_grimoire', 'emerald_druid'], 'royal_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tomeWidth = clamp(options.tomeWidth, 0.44, 0.76, 0.58);
  const hasFloatingPages = options.hasFloatingPages !== undefined ? Boolean(options.hasFloatingPages) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tomeWidth, hasFloatingPages, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_arcane:     { leather: '#2A3F7A', stone: '#58606E', brass: '#D9A84E', parchment: '#F6EBD2', ribbon: '#C93B4B', magic: '#00E5FF' },
    crimson_grimoire: { leather: '#6B2231', stone: '#4E4B56', brass: '#E2B45A', parchment: '#F4E4C8', ribbon: '#2F6FD6', magic: '#FF3B6B' },
    emerald_druid:    { leather: '#245842', stone: '#646B66', brass: '#D4A24C', parchment: '#F2E8CE', ribbon: '#D97B29', magic: '#5CE68A' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_arcane;
  const magicHex = resolveHex(accentColor, pal.magic);

  const S = scaleVal;
  const bookW = tomeWidth * S;
  const bookD = bookW * 0.76;
  const coverThick = 0.032 * S;
  const pageBlockH = 0.105 * S;
  const footH = 0.036 * S;
  const plinthH = 0.088 * S;
  const plinthW = bookW * 1.12;
  const plinthD = bookD * 1.12;
  const bookBaseY = footH + plinthH;
  const lidHingeY = bookBaseY + coverThick + pageBlockH;
  const lidHingeZ = -bookD * 0.5;
  const rRivet = 0.009 * S;
  const rGem = 0.026 * S;
  const rCore = 0.048 * S;
  const rOrbit = bookW * 0.44;
  const pageW = 0.145 * S;
  const pageH = 0.195 * S;

  const L = strictLayout({
    S, bookW, bookD, coverThick, pageBlockH, footH, plinthH, plinthW, plinthD,
    bookBaseY, lidHingeY, lidHingeZ, rRivet, rGem, rCore, rOrbit, pageW, pageH
  });

  const matLeather = makeMat('mat_tome_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matParchment = makeMat('mat_tome_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matPlinth = makeMat('mat_tome_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_tome_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_tome_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matMagic = makeMat('mat_tome_magic', 'emissive_core', {
    color: magicHex, roughness: 0.12, metalness: 0.16,
    emissive: magicHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: magicHex, dayEmissiveIntensity: 0.35,
    nightEmissive: magicHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matMagic, { pulseHz: 0.95, pulseAmpRange: [0.75, 1.35] });

  const matOpenPageDecal = makeCanvasDecal('mat_tome_open_page', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EBD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#6E502A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 18);
    ctx2d.lineTo(w * 0.5, h - 18);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B5E8C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.26, h * 0.48, w * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.26, h * 0.48, w * 0.08, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26 + Math.cos(a) * w * 0.08, h * 0.48 + Math.sin(a) * w * 0.08);
      ctx2d.lineTo(w * 0.26 + Math.cos(a) * w * 0.14, h * 0.48 + Math.sin(a) * w * 0.14);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#4B3624';
    for (let row = 0; row < 9; row++) {
      const y = 70 + row * 40;
      const lineW = row % 3 === 2 ? w * 0.26 : w * 0.34;
      ctx2d.fillRect(w * 0.56, y, lineW, 8);
    }
    ctx2d.fillStyle = '#B8893A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA', w * 0.26, 68, w * 0.36);
  }, {
    width: 512, height: 384, roughness: 0.84, metalness: 0.04, transparent: false,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: magicHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
  });

  const matCoverCrest = makeCanvasDecal('mat_tome_cover_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = i % 2 === 0 ? w * 0.24 : w * 0.10;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.5 + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.32, metalness: 0.42, alphaTest: 0.25,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: magicHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
  });

  const matFloatPage = makeCanvasDecal('mat_tome_float_page', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7ECD4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B44';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#2B5E8C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4B3624';
    for (let i = 0; i < 5; i++) {
      ctx2d.fillRect(28, h * 0.62 + i * 16, (i === 4 ? 0.52 : 0.72) * (w - 56), 6);
    }
  }, {
    width: 256, height: 320, roughness: 0.84, metalness: 0.02,
    transparent: false, doubleSide: true,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: magicHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_arcane;
    const mHex = rHex(applied.accentColor, p.magic);
    if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
    if (matByName.mat_tome_parchment) matByName.mat_tome_parchment.color.set(p.parchment);
    if (matByName.mat_tome_plinth) matByName.mat_tome_plinth.color.set(p.stone);
    if (matByName.mat_tome_brass) matByName.mat_tome_brass.color.set(p.brass);
    if (matByName.mat_tome_ribbon) matByName.mat_tome_ribbon.color.set(p.ribbon);
    if (matByName.mat_tome_magic) {
      matByName.mat_tome_magic.color.set(mHex);
      setDayEmissive(matByName.mat_tome_magic, mHex, 0.35);
      setNightEmissive(matByName.mat_tome_magic, mHex, 1.45);
    }
    if (matByName.mat_tome_open_page) {
      setDayEmissive(matByName.mat_tome_open_page, '#000000', 0.0);
      setNightEmissive(matByName.mat_tome_open_page, mHex, 0.32);
    }
    if (matByName.mat_tome_cover_crest) {
      setDayEmissive(matByName.mat_tome_cover_crest, '#000000', 0.0);
      setNightEmissive(matByName.mat_tome_cover_crest, mHex, 0.45);
    }
    if (matByName.mat_tome_float_page) {
      setDayEmissive(matByName.mat_tome_float_page, '#000000', 0.0);
      setNightEmissive(matByName.mat_tome_float_page, mHex, 0.42);
    }
  });

  // 1. Stone Pedestal & Brass Scroll Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('tome_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.96, 0.018 * S, L.plinthD * 0.96, 0.006 * S, 1, 2.5));
  const plinthTrim = makeMesh('tome_plinth_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.footH + L.plinthH * 0.52, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.012 * S, 0.088 * S, 0.014 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tome_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Cover, Spine & Page Block
  const lowerCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.010 * S, 2, 2.3));
  const lowerCover = markNamedPart(makeMesh('book_lower_cover', lowerCoverGeo, matLeather));
  lowerCover.position.set(0, L.bookBaseY + L.coverThick * 0.5, 0);
  animGroup.add(lowerCover);
  lowerCoverGeo.dispose();

  const spineH = L.coverThick * 2 + L.pageBlockH;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW + 0.012 * S, spineH, 0.048 * S, 0.016 * S, 2, 2.2));
  const spineMesh = markNamedPart(makeMesh('book_spine', spineGeo, matLeather));
  spineMesh.position.set(0, L.bookBaseY + spineH * 0.5, -L.bookD * 0.5 - 0.008 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, spineH + 0.008 * S, 0.056 * S, 0.007 * S, 1, 2.4));
  for (let i = 0; i < 5; i++) {
    const rx = (-0.40 + i * 0.20) * L.bookW;
    const rib = makeMesh(`book_spine_rib_${i + 1}`, spineRibGeo, matBrass);
    rib.position.set(rx, L.bookBaseY + spineH * 0.5, -L.bookD * 0.5 - 0.010 * S);
    animGroup.add(rib);
  }
  spineRibGeo.dispose();

  const pageBlockGeo = makeRoundedBox(L.bookW - 0.052 * S, L.pageBlockH, L.bookD - 0.044 * S, 0.008 * S, 2, 2.5);
  const pageBlock = markNamedPart(makeMesh('book_page_block', pageBlockGeo, matParchment));
  pageBlock.position.set(0, L.bookBaseY + L.coverThick + L.pageBlockH * 0.5, 0.006 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  mountSurfaceDecal('book_open_page_decal', pageBlock, matOpenPageDecal, [L.bookW - 0.082 * S, L.bookD - 0.072 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Lower brass corners & clasp plate
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.088 * S, 0], [0.088 * S, 0.024 * S], [0.024 * S, 0.024 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]],
    L.coverThick + 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const cornerDefs = [
    ['lf', 1, 1, Math.PI],
    ['rf', -1, 1, -Math.PI / 2],
    ['lb', 1, -1, Math.PI / 2],
    ['rb', -1, -1, 0]
  ];
  for (const [tag, sx, sz, ry] of cornerDefs) {
    const cLow = makeMesh(`book_lower_corner_${tag}`, cornerGeo, matBrass);
    cLow.position.set(sx * (L.bookW * 0.5 + 0.005 * S), L.bookBaseY + L.coverThick * 0.5, sz * (L.bookD * 0.5 + 0.005 * S));
    cLow.rotation.y = ry;
    animGroup.add(cLow);
  }

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.036 * S, -0.042 * S], [0, -0.060 * S], [-0.036 * S, -0.042 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('book_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.bookBaseY + L.coverThick + L.pageBlockH * 0.45, L.bookD * 0.5 - 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGem = makeMesh('book_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.72, 0))), matMagic, false);
  claspGem.position.set(0, L.bookBaseY + L.coverThick + L.pageBlockH * 0.46, L.bookD * 0.5 + 0.010 * S);
  animGroup.add(claspGem);

  // Draped cloth bookmark ribbon
  const ribbonPts = [
    [L.bookW * 0.16, L.lidHingeY - 0.004 * S, L.bookD * 0.34],
    [L.bookW * 0.18, L.lidHingeY - 0.006 * S, L.bookD * 0.50],
    [L.bookW * 0.19, L.bookBaseY + L.pageBlockH * 0.45, L.bookD * 0.525],
    [L.bookW * 0.21, L.bookBaseY + 0.018 * S, L.bookD * 0.545],
    [L.bookW * 0.23, L.footH + 0.014 * S, L.bookD * 0.62]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, 0.016 * S, 14, 6, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0], capEnds: true
  });
  const ribbonMesh = markNamedPart(makeMesh('book_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  // 3. Hinged Front Cover (lid_pivot — Zeroed Rest Pose, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.58, 0, 0] });

  const frontCoverGeo = makeRecessedPanel(L.bookW, L.coverThick, L.bookD, 0.044 * S, 0.010 * S, 0.008 * S, { upAxis: '+y' });
  const frontCover = markNamedPart(makeMesh('book_front_cover', frontCoverGeo, matLeather));
  frontCover.position.set(0, L.coverThick * 0.5, L.bookD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  mountSurfaceDecal('book_cover_crest_decal', frontCover, matCoverCrest, [L.bookW * 0.54, L.bookD * 0.66], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.055 * S], [0.046 * S, 0], [0, -0.055 * S], [-0.046 * S, 0]],
    0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const coverBezel = makeMesh('book_cover_bezel', bezelGeo, matBrass);
  coverBezel.position.set(0, L.coverThick + 0.006 * S, L.bookD * 0.5);
  lidOffset.add(coverBezel);
  bezelGeo.dispose();

  const coverGem = markNamedPart(makeMesh('book_cover_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))), matMagic, false));
  coverGem.position.set(0, L.coverThick + 0.020 * S, L.bookD * 0.5);
  coverGem.scale.set(0.9, 0.55, 1.15);
  lidOffset.add(coverGem);

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [tag, sx, sz, ry] of cornerDefs) {
    const cTop = makeMesh(`book_front_corner_${tag}`, cornerGeo, matBrass);
    cTop.position.set(sx * (L.bookW * 0.5 + 0.005 * S), L.coverThick * 0.5, L.bookD * 0.5 + sz * (L.bookD * 0.5 + 0.005 * S));
    cTop.rotation.y = ry;
    lidOffset.add(cTop);

    const rv = makeMesh(`book_cover_rivet_${tag}`, rivetGeo, matBrass);
    rv.position.set(sx * (L.bookW * 0.5 - 0.022 * S), L.coverThick + 0.008 * S, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.022 * S));
    lidOffset.add(rv);
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 4. Arcane Energy Core & Orbiting Floating Pages (hasFloatingPages structure knob)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY + 0.24 * S, 0.04 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.9 }
  }));

  if (hasFloatingPages) {
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreCrystal = markNamedPart(makeMesh('arcane_core_crystal', coreGeo, matMagic, false));
    coreCrystal.scale.set(0.72, 1.45, 0.72);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const ringGeo = makeShockwaveRingGeo(L.bookW * 0.24, L.bookW * 0.29, 0.012 * S, {
      radialSeg: 28, ringSeg: 2, waveCount: 6, waveAmp: 0.006 * S
    });
    const runeRing = markNamedPart(makeMesh('arcane_rune_ring', ringGeo, matMagic, false));
    runeRing.position.set(0, -0.075 * S, 0);
    runeRing.userData.allowFloat = true;
    corePivot.add(runeRing);
    ringGeo.dispose();

    const pagesPivot = markNamedPart(mountPivotAtLocal('pages_orbit_pivot', animGroup, [0, L.lidHingeY + 0.14 * S, 0.04 * S], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.7 }
    }));

    const pageCount = 5;
    for (let i = 0; i < pageCount; i++) {
      const u = i / pageCount;
      const az = -0.35 + u * Math.PI * 1.65;
      const rad = L.rOrbit * (0.72 + (i % 2) * 0.22);
      const py = 0.04 * S + u * 0.28 * S + (rand() - 0.5) * 0.02 * S;
      const sheetGeo = makeSubdividedSheet(L.pageW, L.pageH, 0.004 * S, {
        segX: 6, segY: 8,
        curveZ: (0.018 + (i % 2) * 0.010) * S,
        wrapCurvX: 1.4 + (i % 3) * 0.35,
        pleatAmp: 0.005 * S,
        pleatCount: 2,
        centered: true
      });
      const pageMesh = markNamedPart(makeMesh(`floating_page_${i + 1}`, sheetGeo, matFloatPage, true));
      pageMesh.position.set(Math.cos(az) * rad, py, Math.sin(az) * rad * 0.78);
      pageMesh.rotation.set(
        -0.28 + (i % 3) * 0.14,
        -az + Math.PI * 0.5 + (rand() - 0.5) * 0.22,
        (i % 2 === 0 ? 0.18 : -0.18) + (rand() - 0.5) * 0.12
      );
      pageMesh.userData.allowFloat = true;
      pagesPivot.add(pageMesh);
      sheetGeo.dispose();
    }

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (let m = 0; m < 4; m++) {
      const ma = (m / 4) * Math.PI * 2 + 0.4;
      const mote = makeMesh(`arcane_mote_${m + 1}`, moteGeo, matMagic, false);
      mote.position.set(Math.cos(ma) * L.rOrbit * 0.56, 0.12 * S + (m % 2) * 0.14 * S, Math.sin(ma) * L.rOrbit * 0.45);
      mote.rotation.set(0.5 * m, 0.9 * m, 0.3 * m);
      mote.userData.allowFloat = true;
      pagesPivot.add(mote);
    }
    moteGeo.dispose();
  }

  // 5. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.lidHingeY + 0.02 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'tome']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick + 0.025 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('arcane_orb_slot', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([plinthMesh, lowerCover, pageBlock], {
    name: 'col_spellbook_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frontCover, {
    name: 'col_spellbook_cover',
    type: 'box',
    parentNode: lidOffset,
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