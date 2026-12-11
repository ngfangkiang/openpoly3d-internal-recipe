// Asset: spellbook | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'spellbook',
  name: 'Arcane Spellbook',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['dungeon', 'spellbook', 'grimoire', 'tome', 'magic', 'prop', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open illuminated spell pages for floating runes or small arcane relics',
    top_stack: 'Top center of the front cover for stacking candles, inkwells, or small props',
    pickup_center: 'Grab center for carrying or equipping the grimoire as a tome'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_indigo',
      options: ['arcane_indigo', 'crimson_grimoire', 'emerald_codex']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tomeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.15,
      min: 0.10,
      max: 0.22,
      step: 0.02
    },
    hasOrnateFittings: {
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
      label: 'Arcane Indigo Grimoire',
      values: { colorway: 'arcane_indigo', accentColor: '', tomeThickness: 0.15, hasOrnateFittings: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Codex',
      values: { colorway: 'emerald_codex', accentColor: '', tomeThickness: 0.10, hasOrnateFittings: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Compendium',
      values: { colorway: 'crimson_grimoire', accentColor: '', tomeThickness: 0.22, hasOrnateFittings: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Summoning Tome',
      values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', tomeThickness: 0.16, hasOrnateFittings: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unbound Apprentice Tome',
      values: { colorway: 'crimson_grimoire', accentColor: '#FF9E2C', tomeThickness: 0.18, hasOrnateFittings: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_lectern_stand',
    'alchemist_inkwell_quill',
    'floating_mana_crystal',
    'melted_tallow_candle_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_indigo', 'crimson_grimoire', 'emerald_codex'], 'arcane_indigo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tomeThickness = clamp(options.tomeThickness, 0.10, 0.22, 0.15);
  const hasOrnateFittings = options.hasOrnateFittings !== undefined ? Boolean(options.hasOrnateFittings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tomeThickness, hasOrnateFittings, openAmount, nightMode, scale: scaleVal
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
    arcane_indigo:    { leather: '#2E3B6E', parchment: '#F2E5C8', brass: '#D4A24C', iron: '#3A414A', ribbon: '#C93B4B', gem: '#00E5FF' },
    crimson_grimoire: { leather: '#7A2332', parchment: '#EFE0BE', brass: '#E2B44F', iron: '#3E363B', ribbon: '#2F6FD6', gem: '#FF3B6B' },
    emerald_codex:    { leather: '#265947', parchment: '#F3E8CE', brass: '#CFA052', iron: '#34403C', ribbon: '#D97B29', gem: '#5CE68A' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_indigo;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = 0.58 * S;
  const bookD = 0.68 * S;
  const coverT = 0.032 * S;
  const footPadH = 0.014 * S;
  const pageH = tomeThickness * S;
  const pageW = bookW - 0.048 * S;
  const pageD = bookD - 0.044 * S;
  const backCoverY = footPadH + coverT * 0.5;
  const pageBotY = footPadH + coverT - 0.004 * S;
  const pageTopY = footPadH + coverT + pageH;
  const lidHingeY = pageTopY + 0.008 * S + coverT * 0.5;
  const lidHingeZ = -bookD * 0.5;
  const spineH = (lidHingeY + coverT * 0.5) - footPadH;
  const spineMidY = footPadH + spineH * 0.5;
  const rMedallion = 0.132 * S;
  const rGem = 0.056 * S;
  const rRivet = 0.010 * S;

  const L = strictLayout({
    S, bookW, bookD, coverT, footPadH, pageH, pageW, pageD,
    backCoverY, pageBotY, pageTopY, lidHingeY, lidHingeZ,
    spineH, spineMidY, rMedallion, rGem, rRivet, hasOrnateFittings
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matLeather = makeMat('mat_book_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matParchment = makeMat('mat_book_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_book_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_book_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matRibbon = makeMat('mat_book_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_book_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPageDecal = makeCanvasDecal('mat_book_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4E8CD';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#9C7338';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    const cx = w * 0.5;
    const cy = h * 0.44;
    const rOuter = w * 0.26;
    ctx2d.strokeStyle = '#3B6FD6';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 2;
      const b = ((i + 2) * Math.PI) / 3 - Math.PI / 2;
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.96, cy + Math.sin(a) * rOuter * 0.96);
      ctx2d.lineTo(cx + Math.cos(b) * rOuter * 0.96, cy + Math.sin(b) * rOuter * 0.96);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA MAGNA', cx, h * 0.14, w - 96);

    ctx2d.fillStyle = '#6E4B2A';
    for (let row = 0; row < 4; row++) {
      const ly = h * 0.76 + row * 24;
      const lineW = row === 3 ? w * 0.44 : w * 0.66;
      ctx2d.fillRect(cx - lineW * 0.5, ly, lineW, 6);
    }
  }, {
    width: 512, height: 512, roughness: 0.78, metalness: 0.04,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_indigo;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.leather);
    if (matByName.mat_book_parchment) matByName.mat_book_parchment.color.set(p.parchment);
    if (matByName.mat_book_brass) matByName.mat_book_brass.color.set(p.brass);
    if (matByName.mat_book_iron) matByName.mat_book_iron.color.set(p.iron);
    if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(p.ribbon);
    if (matByName.mat_book_gem) {
      matByName.mat_book_gem.color.set(gHex);
      setDayEmissive(matByName.mat_book_gem, gHex, 0.28);
      setNightEmissive(matByName.mat_book_gem, gHex, 1.45);
    }
    if (matByName.mat_book_page_decal) {
      setDayEmissive(matByName.mat_book_page_decal, gHex, 0.0);
      setNightEmissive(matByName.mat_book_page_decal, gHex, 0.55);
    }
  });

  // Back cover board & 4 low brass feet
  const backCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.011 * S, 2, smoothVal);
  const backCoverMesh = markNamedPart(makeMesh('book_back_cover', backCoverGeo, matLeather));
  backCoverMesh.position.set(0, L.backCoverY, 0);
  animGroup.add(backCoverMesh);
  backCoverGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, L.footPadH * 0.72], [0.028 * S, L.footPadH + 0.005 * S], [0, L.footPadH + 0.005 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`book_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.bookW * 0.5 - 0.068 * S), 0, sz * (L.bookD * 0.5 - 0.072 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Layered parchment page block + illuminated arcane page decal
  const pageBlockH = L.pageTopY - L.pageBotY;
  const pageGeo = makeRoundedBox(L.pageW, pageBlockH, L.pageD, 0.008 * S, 1, 2.8);
  const pageMesh = markNamedPart(makeMesh('book_page_block', pageGeo, matParchment));
  pageMesh.position.set(0, L.pageBotY + pageBlockH * 0.5, 0.006 * S);
  animGroup.add(pageMesh);
  pageGeo.dispose();

  for (let ti = 1; ti <= 2; ti++) {
    const inset = ti * 0.007 * S;
    const tierY = L.pageBotY + pageBlockH * (ti === 1 ? 0.34 : 0.68);
    const tierGeo = makeRoundedBox(L.pageW + 0.008 * S - inset * 0.4, 0.012 * S, L.pageD + 0.008 * S - inset * 0.4, 0.004 * S, 1, 2.8);
    const tierMesh = makeMesh(`book_page_tier_${ti}`, tierGeo, matParchment);
    tierMesh.position.set(0, tierY, 0.008 * S);
    animGroup.add(tierMesh);
    tierGeo.dispose();
  }

  mountSurfaceDecal('book_page_rune_decal', pageMesh, matPageDecal, [L.pageW * 0.88, L.pageD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Curved leather spine along -Z + 5 raised binding ribs
  const spineHalfH = L.spineH * 0.5;
  const spinePts = [
    [0.022 * S, -spineHalfH],
    [0.022 * S, spineHalfH],
    [-0.014 * S, spineHalfH * 0.94],
    [-0.044 * S, spineHalfH * 0.58],
    [-0.056 * S, 0],
    [-0.044 * S, -spineHalfH * 0.58],
    [-0.014 * S, -spineHalfH * 0.94]
  ];
  const spineGeo = makeBeveledExtrude(spinePts, L.bookW + 0.006 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const spineMesh = markNamedPart(makeMesh('book_spine_shell', spineGeo, matLeather));
  spineMesh.position.set(0, L.spineMidY, -L.bookD * 0.5);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribPts = [
    [0.016 * S, -spineHalfH * 0.92],
    [0.016 * S, spineHalfH * 0.92],
    [-0.020 * S, spineHalfH * 0.96],
    [-0.054 * S, spineHalfH * 0.56],
    [-0.068 * S, 0],
    [-0.054 * S, -spineHalfH * 0.56],
    [-0.020 * S, -spineHalfH * 0.96]
  ];
  const ribGeo = makeBeveledExtrude(ribPts, 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  for (let ri = 0; ri < 5; ri++) {
    const rx = (-0.38 + ri * 0.19) * L.bookW;
    const rib = makeMesh(`book_spine_rib_${ri + 1}`, ribGeo, matLeather);
    rib.position.set(rx, L.spineMidY, -L.bookD * 0.5);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Velvet bookmark ribbon draping off-center over +Z fore-edge + brass charm
  const ribbonPts = [
    [0.08 * S, L.pageTopY - 0.012 * S, L.pageD * 0.5 - 0.06 * S],
    [0.085 * S, L.pageTopY - 0.008 * S, L.pageD * 0.5 + 0.014 * S],
    [0.092 * S, L.pageBotY + pageBlockH * 0.45, L.bookD * 0.5 + 0.024 * S],
    [0.105 * S, 0.014 * S, L.bookD * 0.5 + 0.072 * S],
    [0.118 * S, 0.010 * S, L.bookD * 0.5 + 0.140 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.016 * S, 0.018 * S, 0.019 * S, 0.020 * S, 0.022 * S], 14, 6, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('book_bookmark_ribbon', ribbonGeo, matRibbon)));
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.026 * S], [0.020 * S, 0], [0, -0.026 * S], [-0.020 * S, 0]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const charmMesh = makeMesh('book_bookmark_charm', charmGeo, matBrass);
  charmMesh.position.set(0.120 * S, 0.012 * S, L.bookD * 0.5 + 0.156 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // Front catch plate mounted on lower fore-edge
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.coverT + 0.018 * S, 0.022 * S, 0.005 * S, 1, 3.0));
  const catchMesh = markNamedPart(makeMesh('book_front_catch_base', catchGeo, matIron));
  catchMesh.position.set(0, L.backCoverY + 0.008 * S, L.bookD * 0.5 + 0.006 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  // Articulated Front Cover Lid Pivot (Zeroed Rest Pose at rear spine hinge)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.011 * S, 2, smoothVal);
  const frontCoverMesh = markNamedPart(makeMesh('book_front_cover', frontCoverGeo, matLeather));
  frontCoverMesh.position.set(0, 0, L.bookD * 0.5);
  lidOffset.add(frontCoverMesh);
  frontCoverGeo.dispose();

  // Raised recessed border frame on front cover
  const coverFrameGeo = makeRecessedPanel(L.bookW * 0.84, 0.016 * S, L.bookD * 0.84, 0.042 * S, 0.009 * S, 0.005 * S, { upAxis: '+y' });
  const coverFrameMesh = markNamedPart(makeMesh('book_cover_frame', coverFrameGeo, matLeather));
  coverFrameMesh.position.set(0, L.coverT * 0.5 + 0.004 * S, L.bookD * 0.5);
  lidOffset.add(coverFrameMesh);
  coverFrameGeo.dispose();

  // Sculpted brass medallion bezel & 4 cardinal filigree bars on front cover
  const medRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rMedallion * 0.58, 0], [L.rMedallion, 0], [L.rMedallion * 0.96, 0.018 * S],
    [L.rMedallion * 0.64, 0.022 * S], [L.rMedallion * 0.58, 0.008 * S]
  ], 16));
  const medRingMesh = markNamedPart(makeMesh('book_medallion_ring', medRingGeo, matBrass));
  medRingMesh.position.set(0, L.coverT * 0.5 + 0.004 * S, L.bookD * 0.5);
  lidOffset.add(medRingMesh);
  medRingGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.095 * S, 0.004 * S, 1, 3.0));
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) * 0.5;
    const dist = L.rMedallion + 0.036 * S;
    const bar = makeMesh(`book_medallion_bar_${bi + 1}`, barGeo, matBrass);
    bar.position.set(Math.sin(ang) * dist, L.coverT * 0.5 + 0.010 * S, L.bookD * 0.5 + Math.cos(ang) * dist);
    bar.rotation.y = ang;
    lidOffset.add(bar);
  }
  barGeo.dispose();

  // Core Pivot (Energy Core) holding faceted arcane crystal + 4 brass prongs
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.coverT * 0.5 + 0.026 * S, L.bookD * 0.5], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreGemMesh = markNamedPart(makeMesh('book_core_gem', coreGemGeo, matGem, false));
  coreGemMesh.scale.set(1.0, 0.62, 1.0);
  corePivot.add(coreGemMesh);
  coreGemGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 3.0));
  for (let pi = 0; pi < 4; pi++) {
    const ang = (pi * 0.5 + 0.25) * Math.PI;
    const prong = makeMesh(`book_gem_prong_${pi + 1}`, prongGeo, matBrass);
    prong.position.set(Math.cos(ang) * (L.rGem * 0.94), L.coverT * 0.5 + 0.022 * S, L.bookD * 0.5 + Math.sin(ang) * (L.rGem * 0.94));
    prong.rotation.y = -ang;
    lidOffset.add(prong);
  }
  prongGeo.dispose();

  // Structure Knob: Ornate brass corner filigree brackets, domed rivets, spine studs & front clasp
  if (L.hasOrnateFittings) {
    const cornerPts = [
      [0, 0], [0.105 * S, 0], [0.105 * S, 0.034 * S],
      [0.038 * S, 0.038 * S], [0.034 * S, 0.105 * S], [0, 0.105 * S]
    ];
    const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.coverT + 0.014 * S, 0.005 * S, {
      axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const corners = [
      ['l_f', 1, 1, Math.PI],
      ['r_f', -1, 1, Math.PI * 0.5],
      ['l_b', 1, -1, -Math.PI * 0.5],
      ['r_b', -1, -1, 0]
    ];
    for (const [cTag, sx, sz, rotY] of corners) {
      const cx = sx * (L.bookW * 0.5 + 0.004 * S);
      const czLocal = L.bookD * 0.5 + sz * (L.bookD * 0.5 + 0.004 * S);
      const topCorner = makeMesh(`book_top_corner_${cTag}`, cornerGeo, matBrass);
      topCorner.position.set(cx, 0, czLocal);
      topCorner.rotation.y = rotY;
      lidOffset.add(topCorner);

      const botCorner = makeMesh(`book_bot_corner_${cTag}`, cornerGeo, matBrass);
      botCorner.position.set(cx, L.backCoverY, sz * (L.bookD * 0.5 + 0.004 * S));
      botCorner.rotation.y = rotY;
      animGroup.add(botCorner);

      const topRivet = makeMesh(`book_top_rivet_${cTag}`, rivetGeo, matBrass);
      topRivet.position.set(sx * (L.bookW * 0.5 - 0.022 * S), L.coverT * 0.5 + 0.010 * S, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.022 * S));
      lidOffset.add(topRivet);

      const sideRivet = makeMesh(`book_bot_rivet_${cTag}`, rivetGeo, matBrass);
      sideRivet.position.set(sx * (L.bookW * 0.5 - 0.022 * S), L.backCoverY + L.coverT * 0.5 + 0.006 * S, sz * (L.bookD * 0.5 - 0.022 * S));
      animGroup.add(sideRivet);
    }

    for (let si = 0; si < 5; si++) {
      const sxPos = (-0.38 + si * 0.19) * L.bookW;
      const spineStud = makeMesh(`book_spine_stud_${si + 1}`, rivetGeo, matBrass);
      spineStud.position.set(sxPos, L.spineMidY, -L.bookD * 0.5 - 0.068 * S);
      animGroup.add(spineStud);
    }

    const claspDropH = Math.min(L.pageH + L.coverT * 0.9, 0.19 * S);
    const claspStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, claspDropH, 0.018 * S, 0.005 * S, 1, 3.0));
    const claspStrap = markNamedPart(makeMesh('book_front_clasp_strap', claspStrapGeo, matBrass));
    claspStrap.position.set(0, -claspDropH * 0.5 + L.coverT * 0.45, L.bookD + 0.010 * S);
    lidOffset.add(claspStrap);
    claspStrapGeo.dispose();

    const claspRing = makeMesh('book_front_clasp_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12), matBrass);
    claspRing.position.set(0, -claspDropH + L.coverT * 0.48, L.bookD + 0.020 * S);
    lidOffset.add(claspRing);

    cornerGeo.dispose();
    rivetGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.pageTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT * 0.5 + 0.056 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.spineMidY, 0], [0, 0, 0], {
    provides: 'tome'
  });

  addAutoCollider(animGroup, {
    name: 'col_spellbook_body',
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