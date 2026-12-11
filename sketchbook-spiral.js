// Asset: sketchbook_spiral | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
export const meta = {
  id: 'sketchbook_spiral',
  name: 'Spiral Sketchbook',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['sketchbook', 'spiral', 'notebook', 'art', 'studio', 'stationery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open drawing page surface for resting studio tools, erasers, or small props',
    top_stack: 'Top center of closed cover for stacking pencils, rulers, or small stationery'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_atelier',
      options: ['kraft_atelier', 'cobalt_studio', 'crimson_folio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bookWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasStudioKit: {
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
      label: 'Kraft Atelier Sketchbook',
      values: { colorway: 'kraft_atelier', accentColor: '', bookWidth: 0.42, hasStudioKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Pad',
      values: { colorway: 'cobalt_studio', accentColor: '', bookWidth: 0.32, hasStudioKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Folio',
      values: { colorway: 'crimson_folio', accentColor: '', bookWidth: 0.56, hasStudioKit: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Desk Clip-Light',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', bookWidth: 0.44, hasStudioKit: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Sketchpad',
      values: { colorway: 'crimson_folio', accentColor: '#FF9E2C', bookWidth: 0.50, hasStudioKit: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_artist_easel',
    'ceramic_brush_jar',
    'watercolor_paint_tin',
    'drafting_compass_set'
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

  const colorway = pick(options.colorway, ['kraft_atelier', 'cobalt_studio', 'crimson_folio'], 'kraft_atelier');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookWidth = clamp(options.bookWidth, 0.32, 0.56, 0.42);
  const hasStudioKit = options.hasStudioKit !== undefined ? Boolean(options.hasStudioKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookWidth, hasStudioKit, openAmount, nightMode, scale: scaleVal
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
    kraft_atelier: { cover: '#A87C52', coverDark: '#755233', paper: '#FFF6E5', wire: '#3A414A', brass: '#D4A24C', strap: '#C93B4B', pencil: '#D99B38', led: '#FF9E2C' },
    cobalt_studio: { cover: '#2F5DA8', coverDark: '#1E3C70', paper: '#FBF7EE', wire: '#B8C4D0', brass: '#D9A74A', strap: '#2A3342', pencil: '#3B8C5A', led: '#00E5FF' },
    crimson_folio: { cover: '#9E3240', coverDark: '#6A1F2A', paper: '#FFF4E0', wire: '#343A42', brass: '#E0B254', strap: '#42362E', pencil: '#C93B4B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_atelier;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const coverW = bookWidth * S;
  const coverD = bookWidth * 0.74 * S;
  const coverT = 0.011 * S;
  const pageW = coverW - 0.018 * S;
  const pageD = coverD - 0.018 * S;
  const pageH = 0.036 * S;
  const hingeY = coverT + pageH + coverT * 0.5;
  const hingeZ = -coverD * 0.5;
  const rCoil = (pageH + coverT * 2) * 0.56;
  const rWire = 0.0036 * S;
  const coilCount = Math.max(9, Math.min(13, Math.round(9 + (bookWidth - 0.32) * 16)));
  const pencilLen = coverD * 0.88;
  const rPencil = 0.0095 * S;
  const pencilX = coverW * 0.5 + rPencil + 0.022 * S;
  const eraserW = 0.044 * S;
  const eraserH = 0.016 * S;
  const eraserD = 0.068 * S;
  const eraserX = pencilX + rPencil + eraserW * 0.5 + 0.016 * S;

  const L = strictLayout({
    S, coverW, coverD, coverT, pageW, pageD, pageH,
    hingeY, hingeZ, rCoil, rWire, coilCount,
    pencilLen, rPencil, pencilX, eraserW, eraserH, eraserD, eraserX
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matCover = makeMat('mat_sketch_cover', 'cloth_accent', {
    color: pal.cover, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCoverDark = makeMat('mat_sketch_cover_dark', 'secondary_trim', {
    color: pal.coverDark, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matPaper = makeMat('mat_sketch_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matWire = makeMat('mat_sketch_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sketch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStrap = makeMat('mat_sketch_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_sketch_wood', 'wood_natural', {
    color: '#D8B184', roughness: 0.72, metalness: 0.02
  });
  const matPencilBody = makeMat('mat_sketch_pencil', 'secondary_trim', {
    color: pal.pencil, roughness: 0.42, metalness: 0.04
  });
  const matGraphite = makeMat('mat_sketch_graphite', 'stone_mineral', {
    color: '#2B3038', roughness: 0.48, metalness: 0.18
  });
  const matEraser = makeMat('mat_sketch_eraser', 'organic_skin', {
    color: '#F29CA3', roughness: 0.56, metalness: 0.0
  });
  const matLed = makeMat('mat_sketch_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_atelier;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sketch_cover) matByName.mat_sketch_cover.color.set(p.cover);
    if (matByName.mat_sketch_cover_dark) matByName.mat_sketch_cover_dark.color.set(p.coverDark);
    if (matByName.mat_sketch_paper) matByName.mat_sketch_paper.color.set(p.paper);
    if (matByName.mat_sketch_wire) matByName.mat_sketch_wire.color.set(p.wire);
    if (matByName.mat_sketch_brass) matByName.mat_sketch_brass.color.set(p.brass);
    if (matByName.mat_sketch_strap) matByName.mat_sketch_strap.color.set(p.strap);
    if (matByName.mat_sketch_pencil) matByName.mat_sketch_pencil.color.set(p.pencil);
    if (matByName.mat_sketch_led) {
      matByName.mat_sketch_led.color.set(gHex);
      setDayEmissive(matByName.mat_sketch_led, gHex, 0.16);
      setNightEmissive(matByName.mat_sketch_led, gHex, 1.45);
    }
  });

  const backCoverGeo = makeRoundedBox(L.coverW, L.coverT, L.coverD, 0.004 * S, { segments: 2, smoothness: smoothVal });
  const backCover = markNamedPart(makeMesh('sketchbook_back_cover', backCoverGeo, matCover));
  backCover.position.set(0, L.coverT * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const paperBlockGeo = makeRoundedBox(L.pageW, L.pageH, L.pageD, 0.0025 * S, { segments: 2, smoothness: 2.5 });
  const paperBlock = markNamedPart(makeMesh('sketchbook_paper_block', paperBlockGeo, matPaper));
  paperBlock.position.set(0, L.coverT + L.pageH * 0.5 - 0.0015 * S, 0.004 * S);
  animGroup.add(paperBlock);
  paperBlockGeo.dispose();

  const tabGeo = makeRoundedBox(0.018 * S, 0.0028 * S, 0.036 * S, 0.001 * S, { segments: 1, smoothness: 2.4 });
  for (const [idx, ty, tz, tMat] of [
    [1, L.coverT + L.pageH * 0.34, -L.pageD * 0.16, matStrap],
    [2, L.coverT + L.pageH * 0.66, L.pageD * 0.14, matBrass]
  ]) {
    const tab = makeMesh(`sketchbook_index_tab_${idx}`, tabGeo, tMat);
    tab.position.set(L.pageW * 0.5 + 0.004 * S, ty, tz);
    animGroup.add(tab);
  }
  tabGeo.dispose();

  const matPageArt = makeCanvasDecal('mat_sketch_page_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 155, 185, 0.25)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 24);
      ctx2d.lineTo(gx, h - 24);
      ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(24, gy);
      ctx2d.lineTo(w - 24, gy);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.54, 72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36 - 92, h * 0.54);
    ctx2d.lineTo(w * 0.36 + 92, h * 0.54);
    ctx2d.moveTo(w * 0.36, h * 0.54 - 92);
    ctx2d.lineTo(w * 0.36, h * 0.54 + 92);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.58, h * 0.72);
    ctx2d.lineTo(w * 0.72, h * 0.34);
    ctx2d.lineTo(w * 0.86, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STUDY 04 // SPIRAL', 44, 68, w - 88);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.76, h * 0.24, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 384, roughness: 0.88, metalness: 0.0 });

  mountSurfaceDecal('sketchbook_page_art', paperBlock, matPageArt, [L.pageW * 0.90, L.pageD * 0.86], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const coilGeo = new THREE.TorusGeometry(L.rCoil, L.rWire, 8, 16);
  const punchGeo = new THREE.CylinderGeometry(0.0052 * S, 0.0052 * S, L.pageH + L.coverT * 2 + 0.004 * S, 8);
  const coilSpan = L.pageW * 0.86;
  const coilY = L.coverT + L.pageH * 0.5 + 0.002 * S;
  const coilZ = -L.coverD * 0.5 - 0.004 * S;

  for (let i = 0; i < L.coilCount; i++) {
    const t = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
    const cx = -coilSpan * 0.5 + t * coilSpan;
    const coil = makeMesh(`sketchbook_coil_${i + 1}`, coilGeo, matWire);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.set(cx, coilY, coilZ);
    animGroup.add(coil);

    const punch = makeMesh(`sketchbook_punch_${i + 1}`, punchGeo, matCoverDark, false);
    punch.position.set(cx, coilY, -L.coverD * 0.5 + 0.012 * S);
    animGroup.add(punch);
  }
  coilGeo.dispose();
  punchGeo.dispose();

  const spineBarGeo = makeTaperedTube(
    [[-coilSpan * 0.52, coilY, coilZ - L.rCoil], [coilSpan * 0.52, coilY, coilZ - L.rCoil]],
    L.rWire * 0.9, 12, 8
  );
  const spineBar = markNamedPart(makeMesh('sketchbook_spine_rod', spineBarGeo, matWire));
  animGroup.add(spineBar);
  spineBarGeo.dispose();

  const cornerPts = [
    [-0.022 * S, -0.022 * S], [0.022 * S, -0.022 * S], [0.022 * S, -0.006 * S],
    [-0.006 * S, -0.006 * S], [-0.006 * S, 0.022 * S], [-0.022 * S, 0.022 * S]
  ];
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.coverT + 0.004 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const rRivet = 0.0042 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const rearGuard = makeMesh(`sketchbook_back_corner_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matBrass);
    rearGuard.position.set(sx * (L.coverW * 0.5 - 0.014 * S), L.coverT * 0.5, L.coverD * 0.5 - 0.014 * S);
    rearGuard.rotation.y = sx > 0 ? Math.PI : -Math.PI * 0.5;
    animGroup.add(rearGuard);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.coverW, L.coverT, L.coverD, 0.004 * S, { segments: 2, smoothness: smoothVal });
  const frontCover = markNamedPart(makeMesh('sketchbook_front_cover', frontCoverGeo, matCover));
  frontCover.position.set(0, 0, L.coverD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const zPos = sz === 1 ? L.coverD - 0.014 * S : 0.014 * S;
      const guard = makeMesh(`sketchbook_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.coverW * 0.5 - 0.014 * S), 0, zPos);
      guard.rotation.y = sz === 1 ? (sx > 0 ? Math.PI : -Math.PI * 0.5) : (sx > 0 ? Math.PI * 0.5 : 0);
      lidOffset.add(guard);

      const rivet = makeMesh(`sketchbook_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.coverW * 0.5 - 0.018 * S), L.coverT * 0.5 + 0.002 * S, sz === 1 ? L.coverD - 0.018 * S : 0.018 * S);
      lidOffset.add(rivet);
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const plaqueW = L.coverW * 0.56;
  const plaqueD = L.coverD * 0.32;
  const plaqueGeo = makeRecessedPanel(plaqueW, 0.008 * S, plaqueD, 0.012 * S, 0.003 * S, 0.0025 * S, { upAxis: '+y' });
  const coverPlaque = markNamedPart(makeMesh('sketchbook_cover_plaque', plaqueGeo, matCoverDark));
  coverPlaque.position.set(0, L.coverT * 0.5 + 0.002 * S, L.coverD * 0.44);
  lidOffset.add(coverPlaque);
  plaqueGeo.dispose();

  const matCoverLabel = makeCanvasDecal('mat_sketch_cover_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SKETCHBOOK', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = '#755233';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ATELIER EDITION · 180 GSM', w * 0.5, h * 0.76, w - 56);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.05 });

  mountSurfaceDecal('sketchbook_cover_label', coverPlaque, matCoverLabel, [plaqueW * 0.86, plaqueD * 0.82], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.003 * S,
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const pocketPts = [
    [-L.coverW * 0.40, 0], [L.coverW * 0.16, 0], [-L.coverW * 0.40, L.coverD * 0.36]
  ];
  const pocketGeo = makeBeveledExtrude(pocketPts, 0.0035 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.004 * S });
  const innerPocket = makeMesh('sketchbook_inner_pocket', pocketGeo, matCoverDark);
  innerPocket.position.set(0, -L.coverT * 0.5 - 0.0015 * S, L.coverD * 0.58);
  lidOffset.add(innerPocket);
  pocketGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.044 * S, 0.004 * S, { segments: 2, smoothness: 2.3 }));
  const clipHousing = markNamedPart(makeMesh('sketchbook_clip_light', clipGeo, matBrass));
  clipHousing.position.set(-L.coverW * 0.30, L.coverT * 0.5 + 0.004 * S, L.coverD - 0.014 * S);
  lidOffset.add(clipHousing);
  clipGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const clipLed = markNamedPart(makeMesh('sketchbook_clip_led', ledGeo, matLed, false));
  clipLed.position.set(-L.coverW * 0.30, L.coverT * 0.5 + 0.014 * S, L.coverD - 0.008 * S);
  lidOffset.add(clipLed);
  ledGeo.dispose();

  if (hasStudioKit) {
    const strapX = L.coverW * 0.34;
    const strapPts = [
      [strapX, L.coverT * 0.5 + 0.002 * S, 0.018 * S],
      [strapX, L.coverT * 0.5 + 0.002 * S, L.coverD - 0.004 * S],
      [strapX, -L.coverT * 0.5 - 0.002 * S, L.coverD - 0.004 * S],
      [strapX, -L.coverT * 0.5 - 0.002 * S, 0.018 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 24, 6, { profile: 'strap', closed: true, aspect: 0.35 });
    const elasticBand = markNamedPart(makeMesh('sketchbook_elastic_band', strapGeo, matStrap));
    lidOffset.add(elasticBand);
    strapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.018 * S, 0.002 * S, { segments: 1, smoothness: 2.4 }));
    const strapClasp = makeMesh('sketchbook_strap_clasp', claspGeo, matBrass);
    strapClasp.position.set(strapX, L.coverT * 0.5 + 0.003 * S, L.coverD * 0.68);
    lidOffset.add(strapClasp);
    claspGeo.dispose();

    const ribbonPts = [
      [-L.coverW * 0.10, L.coverT + L.pageH * 0.5, L.pageD * 0.48],
      [-L.coverW * 0.11, L.coverT + L.pageH * 0.18, L.coverD * 0.5 + 0.016 * S],
      [-L.coverW * 0.13, 0.004 * S, L.coverD * 0.5 + 0.044 * S],
      [-L.coverW * 0.08, 0.003 * S, L.coverD * 0.5 + 0.078 * S]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.008 * S, 0.0085 * S, 0.009 * S, 0.0075 * S], 18, 6, {
      profile: 'ribbon', aspect: 0.18, normalHint: [0, 1, 0]
    });
    const ribbonMesh = markNamedPart(makeMesh('sketchbook_bookmark_ribbon', ribbonGeo, matStrap));
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.004 * S, 0.016 * S, 0.002 * S, { segments: 1, smoothness: 2.3 }));
    const ribbonCharm = makeMesh('sketchbook_ribbon_charm', charmGeo, matBrass);
    ribbonCharm.position.set(-L.coverW * 0.08, 0.003 * S, L.coverD * 0.5 + 0.084 * S);
    ribbonCharm.rotation.y = 0.45;
    animGroup.add(ribbonCharm);
    charmGeo.dispose();

    const pencilGroup = new THREE.Group();
    pencilGroup.name = 'sketchbook_pencil_group';
    pencilGroup.position.set(L.pencilX, L.rPencil, 0.01 * S);
    pencilGroup.rotation.y = -0.05;
    animGroup.add(pencilGroup);

    const barrelGeo = makeLatheProfile([
      [0, -L.pencilLen * 0.42],
      [L.rPencil, -L.pencilLen * 0.42],
      [L.rPencil, L.pencilLen * 0.34],
      [0, L.pencilLen * 0.34]
    ], 6);
    const pencilBarrel = markNamedPart(makeMesh('sketchbook_pencil_barrel', barrelGeo, matPencilBody));
    pencilBarrel.rotation.x = Math.PI * 0.5;
    pencilGroup.add(pencilBarrel);
    barrelGeo.dispose();

    const coneGeo = makeLatheProfile([
      [0, L.pencilLen * 0.33],
      [L.rPencil * 0.98, L.pencilLen * 0.33],
      [L.rPencil * 0.34, L.pencilLen * 0.46],
      [0, L.pencilLen * 0.46]
    ], 12);
    const pencilCone = makeMesh('sketchbook_pencil_cone', coneGeo, matWood);
    pencilCone.rotation.x = Math.PI * 0.5;
    pencilGroup.add(pencilCone);
    coneGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, L.pencilLen * 0.45],
      [L.rPencil * 0.35, L.pencilLen * 0.45],
      [0, L.pencilLen * 0.52]
    ], 10);
    const pencilTip = makeMesh('sketchbook_pencil_tip', tipGeo, matGraphite);
    pencilTip.rotation.x = Math.PI * 0.5;
    pencilGroup.add(pencilTip);
    tipGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -L.pencilLen * 0.50],
      [L.rPencil * 1.04, -L.pencilLen * 0.50],
      [L.rPencil * 1.09, -L.pencilLen * 0.46],
      [L.rPencil * 1.04, -L.pencilLen * 0.41],
      [0, -L.pencilLen * 0.41]
    ], 12);
    const pencilFerrule = makeMesh('sketchbook_pencil_ferrule', ferruleGeo, matBrass);
    pencilFerrule.rotation.x = Math.PI * 0.5;
    pencilGroup.add(pencilFerrule);
    ferruleGeo.dispose();

    const pEraserGeo = makeLatheProfile([
      [0, -L.pencilLen * 0.56],
      [L.rPencil * 0.78, -L.pencilLen * 0.56],
      [L.rPencil * 0.98, -L.pencilLen * 0.54],
      [L.rPencil * 0.98, -L.pencilLen * 0.495],
      [0, -L.pencilLen * 0.495]
    ], 12);
    const pencilEraser = makeMesh('sketchbook_pencil_eraser', pEraserGeo, matEraser);
    pencilEraser.rotation.x = Math.PI * 0.5;
    pencilGroup.add(pencilEraser);
    pEraserGeo.dispose();

    const eraserGeo = makeRoundedBox(L.eraserW, L.eraserH, L.eraserD, 0.003 * S, { segments: 2, smoothness: 2.3 });
    const eraserBlock = markNamedPart(makeMesh('sketchbook_eraser_block', eraserGeo, matEraser));
    eraserBlock.position.set(L.eraserX, L.eraserH * 0.5, L.coverD * 0.24);
    eraserBlock.rotation.y = 0.14;
    animGroup.add(eraserBlock);
    eraserGeo.dispose();

    const sleeveGeo = makeRoundedBox(L.eraserW + 0.003 * S, L.eraserH + 0.003 * S, L.eraserD * 0.58, 0.002 * S, { segments: 1, smoothness: 2.4 });
    const eraserSleeve = makeMesh('sketchbook_eraser_sleeve', sleeveGeo, matCover);
    eraserSleeve.position.set(L.eraserX, L.eraserH * 0.5, L.coverD * 0.24 - 0.006 * S);
    eraserSleeve.rotation.y = 0.14;
    animGroup.add(eraserSleeve);
    sleeveGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.coverT + L.pageH, 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT * 0.5 + 0.006 * S, L.coverD * 0.5], [0, 0, 0], {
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