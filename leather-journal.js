// Asset: leather_journal | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Explorer's stitched leather field journal with hinged cover, embossed compass medallion,
// gilded page block, silk bookmark ribbon, brass corner fittings, and optional feather quill.

export const meta = {
  id: 'leather_journal',
  name: 'Leather Journal',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'readable_prop', 'customizable_colorway'],
  sceneTags: ['journal', 'leather', 'book', 'diary', 'camping', 'explorer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open parchment page surface for placing a quill, pressed leaf, or small trinket',
    top_stack: 'Top center of the closed leather cover for stacking a compass, candle, or spectacles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saddle_brown',
      options: ['saddle_brown', 'forest_ranger', 'midnight_ink']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    journalThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.075,
      min: 0.045,
      max: 0.115,
      step: 0.005
    },
    hasQuillAndFittings: {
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
      label: 'Saddle Leather Explorer Journal',
      values: { colorway: 'saddle_brown', accentColor: '', journalThickness: 0.075, hasQuillAndFittings: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Field Pocketbook',
      values: { colorway: 'forest_ranger', accentColor: '', journalThickness: 0.045, hasQuillAndFittings: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Expedition Chronicle',
      values: { colorway: 'saddle_brown', accentColor: '', journalThickness: 0.115, hasQuillAndFittings: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern-Lit Midnight Grimoire',
      values: { colorway: 'midnight_ink', accentColor: '#FF9E2C', journalThickness: 0.085, hasQuillAndFittings: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Ranger Sketchbook',
      values: { colorway: 'forest_ranger', accentColor: '#00E5FF', journalThickness: 0.100, hasQuillAndFittings: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_pocket_compass',
    'vintage_inkwell',
    'explorer_field_lantern',
    'rolled_trail_map'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saddle_brown', 'forest_ranger', 'midnight_ink'], 'saddle_brown');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const journalThickness = clamp(options.journalThickness, 0.045, 0.115, 0.075);
  const hasQuillAndFittings = options.hasQuillAndFittings !== undefined ? Boolean(options.hasQuillAndFittings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, journalThickness, hasQuillAndFittings, openAmount, nightMode, scale: scaleVal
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
    saddle_brown:  { leather: '#7A4628', leatherDark: '#4D2B17', parchment: '#F3E5C8', brass: '#D4A24C', ribbon: '#B83240', quill: '#F8F2E4', gem: '#FF9E2C' },
    forest_ranger: { leather: '#355E43', leatherDark: '#213D2B', parchment: '#EFE3C6', brass: '#C99B48', ribbon: '#C96A2B', quill: '#F5EFE0', gem: '#3FB950' },
    midnight_ink:  { leather: '#2C384E', leatherDark: '#1C2434', parchment: '#E8DFC8', brass: '#B8C4D0', ribbon: '#7D3C98', quill: '#EEF4FA', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.saddle_brown;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = 0.34 * S;
  const bookD = 0.44 * S;
  const coverThick = 0.016 * S;
  const pageH = journalThickness * S;
  const pageW = bookW - 0.028 * S;
  const pageD = bookD - 0.026 * S;
  const coverGap = 0.006 * S;
  const backCoverY = coverThick * 0.5;
  const pageBaseY = coverThick + 0.001 * S;
  const pageTopY = pageBaseY + pageH;
  const lidHingeY = pageTopY + coverGap + coverThick * 0.5;
  const lidHingeZ = -bookD * 0.5;
  const rSpine = (lidHingeY + coverThick * 0.5) * 0.46;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, bookW, bookD, coverThick, pageH, pageW, pageD, coverGap,
    backCoverY, pageBaseY, pageTopY, lidHingeY, lidHingeZ, rSpine, smoothVal,
    hasQuillAndFittings
  });

  const matLeather = makeMat('mat_journal_leather', 'primary_surface', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matLeatherDark = makeMat('mat_journal_leather_dark', 'secondary_trim', {
    color: pal.leatherDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matParchment = makeMat('mat_journal_parchment', 'cloth_accent', {
    color: pal.parchment,
    roughness: 0.88,
    metalness: 0.0,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_journal_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matRibbon = makeMat('mat_journal_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matQuill = makeMat('mat_journal_quill', 'organic_skin', {
    color: pal.quill,
    roughness: 0.48,
    metalness: 0.02
  });
  const matGem = makeMat('mat_journal_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saddle_brown;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_journal_leather) matByName.mat_journal_leather.color.set(p.leather);
    if (matByName.mat_journal_leather_dark) matByName.mat_journal_leather_dark.color.set(p.leatherDark);
    if (matByName.mat_journal_parchment) matByName.mat_journal_parchment.color.set(p.parchment);
    if (matByName.mat_journal_brass) matByName.mat_journal_brass.color.set(p.brass);
    if (matByName.mat_journal_ribbon) matByName.mat_journal_ribbon.color.set(p.ribbon);
    if (matByName.mat_journal_quill) matByName.mat_journal_quill.color.set(p.quill);
    if (matByName.mat_journal_gem) {
      matByName.mat_journal_gem.color.set(gHex);
      setDayEmissive(matByName.mat_journal_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_journal_gem, gHex, 1.35);
    }
  });

  // --- Primary Base: Back Cover & Sculpted Spine ---
  const backCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.007 * S, 2, L.smoothVal);
  const backCover = markNamedPart(makeMesh('journal_back_cover', backCoverGeo, matLeather));
  backCover.position.set(0, L.backCoverY, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const spinePts = [
    [-L.bookW * 0.502, L.rSpine + 0.002 * S, L.lidHingeZ - 0.004 * S],
    [0, L.rSpine + 0.002 * S, L.lidHingeZ - 0.008 * S],
    [L.bookW * 0.502, L.rSpine + 0.002 * S, L.lidHingeZ - 0.004 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, L.rSpine * 0.92, 12, 12, {
    profile: 'd_trim',
    aspect: 0.68,
    normalHint: [0, 0, -1],
    capEnds: true
  });
  const spineMesh = markNamedPart(makeMesh('journal_spine_wrap', spineGeo, matLeatherDark));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribXPositions = [-L.bookW * 0.36, -L.bookW * 0.13, L.bookW * 0.13, L.bookW * 0.36];
  for (const [idx, rx] of ribXPositions.entries()) {
    const ribArc = [
      [rx, L.coverThick * 0.65, L.lidHingeZ + 0.010 * S],
      [rx, L.rSpine * 0.48, L.lidHingeZ - L.rSpine * 0.56],
      [rx, L.rSpine * 1.05, L.lidHingeZ - L.rSpine * 0.72],
      [rx, L.rSpine * 1.62, L.lidHingeZ - L.rSpine * 0.56],
      [rx, L.lidHingeY + L.coverThick * 0.25, L.lidHingeZ + 0.010 * S]
    ];
    const ribGeo = makeTaperedTube(ribArc, 0.0095 * S, 10, 8, { profile: 'strap', aspect: 1.55, capEnds: true });
    const ribMesh = makeMesh(`journal_spine_rib_${idx + 1}`, ribGeo, matLeather);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const spineCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rSpine * 1.42, 0.036 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`journal_spine_cap_${sx > 0 ? 'l' : 'r'}`, spineCapGeo, matBrass);
    cap.position.set(sx * (L.bookW * 0.5 - 0.004 * S), L.rSpine + 0.002 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(cap);
  }
  spineCapGeo.dispose();

  // --- Parchment Page Block & Surface Decals ---
  const pageGeo = makeRoundedBox(L.pageW, L.pageH, L.pageD, 0.004 * S, 2, 2.55);
  const pageBlock = markNamedPart(makeMesh('journal_page_block', pageGeo, matParchment));
  pageBlock.position.set(0, L.pageBaseY + L.pageH * 0.5, 0.004 * S);
  animGroup.add(pageBlock);
  pageGeo.dispose();

  const matPageSpreadDecal = makeCanvasDecal('mat_journal_page_spread', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E8CD';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 92, 54, 0.38)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = 'rgba(120, 88, 56, 0.28)';
    ctx2d.lineWidth = 2;
    for (let y = 78; y < h - 42; y += 26) {
      ctx2d.beginPath();
      ctx2d.moveTo(34, y);
      ctx2d.lineTo(w - 34, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#4A2F1D';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('FIELD LOG · NORTH RIDGE', 34, 56, w - 68);
    ctx2d.strokeStyle = '#6B4226';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h * 0.66, 54, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.72, h * 0.66 - 46);
    ctx2d.lineTo(w * 0.72 + 12, h * 0.66);
    ctx2d.lineTo(w * 0.72, h * 0.66 + 46);
    ctx2d.lineTo(w * 0.72 - 12, h * 0.66);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('journal_page_spread_decal', pageBlock, matPageSpreadDecal, [L.pageW * 0.88, L.pageD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  const matPageEdgeDecal = makeCanvasDecal('mat_journal_page_edges', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAD8B4';
    ctx2d.fillRect(0, 0, w, h);
    for (let y = 6; y < h; y += 8) {
      ctx2d.fillStyle = y % 16 === 0 ? 'rgba(138, 102, 58, 0.36)' : 'rgba(186, 152, 104, 0.24)';
      ctx2d.fillRect(0, y, w, 2);
    }
  }, { width: 256, height: 128, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('journal_page_edge_decal', pageBlock, matPageEdgeDecal, [L.pageW * 0.92, L.pageH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- Front Clasp Catch & Silk Bookmark Ribbon ---
  const claspBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.018 * S], [0.028 * S, 0.018 * S], [0.022 * S, -0.022 * S], [0, -0.030 * S], [-0.022 * S, -0.022 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const claspBase = markNamedPart(makeMesh('journal_clasp_base', claspBaseGeo, matBrass));
  claspBase.position.set(0, L.pageBaseY + L.pageH * 0.42, L.bookD * 0.5 - 0.002 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const rStud = 0.011 * S;
  const studGeo = makeLatheProfile([
    [0, 0], [rStud, 0], [rStud * 0.85, 0.007 * S], [rStud * 1.12, 0.011 * S], [rStud * 0.72, 0.016 * S], [0, 0.017 * S]
  ], 12);
  const claspStud = makeMesh('journal_clasp_stud', studGeo, matBrass);
  claspStud.rotation.x = Math.PI * 0.5;
  claspStud.position.set(0, L.pageBaseY + L.pageH * 0.42, L.bookD * 0.5 + 0.004 * S);
  animGroup.add(claspStud);
  studGeo.dispose();

  const ribbonPts = [
    [-0.068 * S, L.pageBaseY + L.pageH * 0.55, L.pageD * 0.42],
    [-0.072 * S, L.pageBaseY + L.pageH * 0.48, L.bookD * 0.5 + 0.012 * S],
    [-0.082 * S, 0.022 * S, L.bookD * 0.5 + 0.036 * S],
    [-0.098 * S, 0.008 * S, L.bookD * 0.5 + 0.078 * S],
    [-0.112 * S, 0.007 * S, L.bookD * 0.5 + 0.118 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, 0.0055 * S, 16, 8, {
    profile: 'ribbon',
    aspect: 2.8,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const bookmarkRibbon = markNamedPart(makeMesh('journal_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(bookmarkRibbon);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const bookmarkCharm = makeMesh('journal_bookmark_charm', charmGeo, matGem, false);
  bookmarkCharm.scale.set(1.0, 0.55, 1.35);
  bookmarkCharm.position.set(-0.114 * S, 0.009 * S, L.bookD * 0.5 + 0.126 * S);
  bookmarkCharm.rotation.y = 0.25;
  animGroup.add(bookmarkCharm);
  charmGeo.dispose();

  // --- Hinged Front Cover (Zeroed Rest Pose on lid_pivot) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.007 * S, 2, L.smoothVal);
  const frontCover = markNamedPart(makeMesh('journal_front_cover', frontCoverGeo, matLeather));
  frontCover.position.set(0, 0, L.bookD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  const frameH = 0.007 * S;
  const frameGeo = makeRecessedPanel(L.bookW * 0.84, frameH, L.bookD * 0.84, 0.020 * S, frameH * 0.55, 0.0025 * S, { upAxis: '+y' });
  const coverFrame = makeMesh('journal_cover_frame', frameGeo, matLeatherDark);
  coverFrame.position.set(0, L.coverThick * 0.5 + frameH * 0.35, L.bookD * 0.5);
  lidOffset.add(coverFrame);
  frameGeo.dispose();

  const medPts = [];
  const rMed = 0.048 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    medPts.push([Math.cos(ang) * rMed, Math.sin(ang) * rMed]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.009 * S, 0.003 * S, {
    axis: 'y',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  const coverMedallion = markNamedPart(makeMesh('journal_cover_medallion', medGeo, matBrass));
  coverMedallion.position.set(0, L.coverThick * 0.5 + 0.005 * S, L.bookD * 0.5);
  lidOffset.add(coverMedallion);
  medGeo.dispose();

  const coverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const coverGem = markNamedPart(makeMesh('journal_cover_gem', coverGemGeo, matGem, false));
  coverGem.scale.set(1.0, 0.52, 1.0);
  coverGem.position.set(0, L.coverThick * 0.5 + 0.013 * S, L.bookD * 0.5);
  lidOffset.add(coverGem);
  coverGemGeo.dispose();

  const matCoverFoil = makeCanvasDecal('mat_journal_cover_foil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);
    ctx2d.fillStyle = '#E6BD68';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIELD JOURNAL', w * 0.5, 86, w - 96);
    ctx2d.font = '18px Georgia, serif';
    ctx2d.fillText('VOL. IV · EXPEDITION', w * 0.5, h - 54, w - 96);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.45 });
  mountSurfaceDecal('journal_cover_decal', frontCover, matCoverFoil, [L.bookW * 0.72, L.bookD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0052 * S,
    parent: lidOffset
  });

  // Closure strap anchored to hinged front cover so it opens cleanly with the lid
  const strapPts = [
    [0, L.coverThick * 0.5 + 0.002 * S, L.bookD - 0.068 * S],
    [0, L.coverThick * 0.42, L.bookD + 0.004 * S],
    [0, -L.coverThick * 0.85, L.bookD + 0.014 * S],
    [0, -L.pageH * 0.52, L.bookD + 0.012 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 12, 8, {
    profile: 'strap',
    aspect: 2.6,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  const claspStrap = markNamedPart(makeMesh('journal_clasp_strap', strapGeo, matLeatherDark));
  lidOffset.add(claspStrap);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const claspBuckle = makeMesh('journal_clasp_buckle', buckleGeo, matBrass);
  claspBuckle.position.set(0, -L.pageH * 0.48, L.bookD + 0.016 * S);
  lidOffset.add(claspBuckle);
  buckleGeo.dispose();

  // --- Structure Knob: Brass Corner Protectors, Leather Pen Loop & Feather Quill ---
  if (L.hasQuillAndFittings) {
    const cornerPts = [
      [0, 0], [0.056 * S, 0], [0.056 * S, 0.016 * S], [0.018 * S, 0.018 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
    ];
    const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.coverThick + 0.006 * S, 0.0025 * S, {
      axis: 'y',
      cornerRadius: 0.003 * S,
      bevelSegments: 1
    }));
    const rRivet = 0.0055 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

    const cornerSpecs = [
      ['fl', -L.bookW * 0.5 - 0.002 * S, L.bookD + 0.002 * S, 0],
      ['fr', L.bookW * 0.5 + 0.002 * S, L.bookD + 0.002 * S, Math.PI * 0.5],
      ['br', L.bookW * 0.5 + 0.002 * S, -0.002 * S, Math.PI],
      ['bl', -L.bookW * 0.5 - 0.002 * S, -0.002 * S, -Math.PI * 0.5]
    ];
    for (const [tag, cx, cz, rotY] of cornerSpecs) {
      const corner = makeMesh(`journal_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(cx, 0, cz);
      corner.rotation.y = rotY;
      lidOffset.add(corner);

      const rivet = makeMesh(`journal_corner_rivet_${tag}`, rivetGeo, matBrass);
      const rOffX = cx < 0 ? 0.018 * S : -0.018 * S;
      const rOffZ = cz > L.bookD * 0.5 ? -0.018 * S : 0.018 * S;
      rivet.position.set(cx + rOffX, L.coverThick * 0.5 + 0.005 * S, cz + rOffZ);
      lidOffset.add(rivet);
    }
    cornerGeo.dispose();
    rivetGeo.dispose();

    const loopPts = [
      [L.bookW * 0.5 - 0.012 * S, L.coverThick * 0.8, 0.02 * S],
      [L.bookW * 0.5 + 0.024 * S, L.coverThick * 0.9, 0.02 * S],
      [L.bookW * 0.5 + 0.032 * S, L.coverThick * 1.9, 0.02 * S],
      [L.bookW * 0.5 + 0.022 * S, L.coverThick * 2.7, 0.02 * S],
      [L.bookW * 0.5 - 0.012 * S, L.coverThick * 2.4, 0.02 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0048 * S, 14, 8, {
      profile: 'strap',
      aspect: 2.2,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const penLoop = markNamedPart(makeMesh('journal_pen_loop', loopGeo, matLeatherDark));
    animGroup.add(penLoop);
    loopGeo.dispose();

    const quillX = L.bookW * 0.5 + 0.019 * S;
    const quillY = L.coverThick * 1.72;
    const shaftPts = [
      [quillX, quillY - 0.004 * S, 0.14 * S],
      [quillX, quillY, 0.02 * S],
      [quillX + 0.006 * S, quillY + 0.012 * S, -0.10 * S],
      [quillX + 0.016 * S, quillY + 0.032 * S, -0.22 * S]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.0032 * S, 0.0046 * S, 0.0042 * S, 0.0018 * S], 14, 8, { capEnds: true });
    const quillShaft = markNamedPart(makeMesh('journal_quill_shaft', shaftGeo, matQuill));
    animGroup.add(quillShaft);
    shaftGeo.dispose();

    const rNib = 0.0042 * S;
    const nibGeo = makeLatheProfile([
      [0, 0], [rNib, 0], [rNib * 0.72, 0.018 * S], [rNib * 0.18, 0.034 * S], [0, 0.036 * S]
    ], 8);
    const quillNib = makeMesh('journal_quill_nib', nibGeo, matBrass);
    quillNib.rotation.x = Math.PI * 0.5;
    quillNib.position.set(quillX, quillY - 0.004 * S, 0.136 * S);
    animGroup.add(quillNib);
    nibGeo.dispose();

    const vanePts = [
      [quillX + 0.002 * S, quillY + 0.005 * S, -0.02 * S],
      [quillX + 0.008 * S, quillY + 0.016 * S, -0.10 * S],
      [quillX + 0.015 * S, quillY + 0.029 * S, -0.18 * S],
      [quillX + 0.019 * S, quillY + 0.038 * S, -0.25 * S]
    ];
    const vaneGeo = makeTaperedTube(vanePts, [0.004 * S, 0.014 * S, 0.012 * S, 0.003 * S], 14, 8, {
      profile: 'ribbon',
      aspect: 0.22,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const quillVane = makeMesh('journal_quill_vane', vaneGeo, matQuill);
    animGroup.add(quillVane);
    vaneGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.pageTopY + 0.004 * S, 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick * 0.5 + 0.010 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_leather_journal',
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