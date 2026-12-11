// Asset: artist_sketch_book | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Top-bound interactive artist sketchbook with hinged cover, twin-wire spiral, sketch decal & drawing tools.

export const meta = {
  id: 'artist_sketch_book',
  name: 'Artist Sketch Book',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['sketchbook', 'art', 'drawing', 'notebook', 'stationery', 'studio', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open sketchbook page for placing stamps, charcoal sticks, or reference cards',
    top_stack: 'Top center of the closed front cover for stacking small stationery props or paint tins',
    slot_1: 'Side workspace slot beside the sketchbook for resting drawing tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_linen',
      options: ['atelier_linen', 'midnight_leather', 'craft_kraft']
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
      max: 0.56,
      step: 0.04
    },
    hasSketchTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Atelier Linen Sketchbook',
      values: { colorway: 'atelier_linen', accentColor: '', bookWidth: 0.44, hasSketchTools: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Pad',
      values: { colorway: 'craft_kraft', accentColor: '', bookWidth: 0.32, hasSketchTools: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Folio Pad',
      values: { colorway: 'midnight_leather', accentColor: '', bookWidth: 0.56, hasSketchTools: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Studio Sketchbook',
      values: { colorway: 'midnight_leather', accentColor: '#FF9E2C', bookWidth: 0.48, hasSketchTools: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Kraft Portfolio',
      values: { colorway: 'craft_kraft', accentColor: '#00E5FF', bookWidth: 0.52, hasSketchTools: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_paint_palette',
    'ceramic_brush_jar',
    'tabletop_drafting_lamp',
    'watercolor_tin_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_linen', 'midnight_leather', 'craft_kraft'], 'atelier_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookWidth = clamp(options.bookWidth, 0.32, 0.56, 0.44);
  const hasSketchTools = options.hasSketchTools !== undefined ? Boolean(options.hasSketchTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookWidth, hasSketchTools, openAmount, nightMode, scale: scaleVal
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
    atelier_linen:    { cover: '#3A5A6B', paper: '#F7EFE0', ribbon: '#C93B4B', metal: '#D4A24C', dark: '#2E343D', wood: '#C88D48', eraser: '#F0A8A0', gem: '#FF9E2C' },
    midnight_leather: { cover: '#2B3142', paper: '#F3EBDC', ribbon: '#2F6FD6', metal: '#C6B07B', dark: '#1E222B', wood: '#B87B3B', eraser: '#8EC5E8', gem: '#00E5FF' },
    craft_kraft:      { cover: '#9C6B3F', paper: '#FAF2E1', ribbon: '#3B8C5A', metal: '#B8C4D0', dark: '#3A322C', wood: '#D69E4E', eraser: '#E69B8B', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_linen;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = bookWidth * S;
  const bookD = Math.max(0.26 * S, bookW * 0.74);
  const footH = 0.006 * S;
  const coverT = 0.014 * S;
  const pageW = bookW - 0.022 * S;
  const pageD = bookD - 0.020 * S;
  const pageH = 0.038 * S;
  const lidHingeY = footH + coverT + pageH;
  const lidHingeZ = -bookD * 0.5;
  const rCoil = 0.022 * S;
  const rPencil = 0.0085 * S;
  const pencilLen = bookD * 0.78;
  const L = strictLayout({
    S, bookW, bookD, footH, coverT, pageW, pageD, pageH,
    lidHingeY, lidHingeZ, rCoil, rPencil, pencilLen
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const matCover = makeMat('mat_sketch_cover', 'primary_surface', {
    color: pal.cover, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: colorway === 'midnight_leather' ? 'leather' : 'cloth_fold'
  });
  const matPaper = makeMat('mat_sketch_paper', 'secondary_trim', {
    color: pal.paper, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matRibbon = makeMat('mat_sketch_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_sketch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_sketch_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.50, metalness: 0.14,
    microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_sketch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matEraser = makeMat('mat_sketch_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.58, metalness: 0.01
  });
  const matGlow = makeMat('mat_sketch_glow', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_linen;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_sketch_cover) matByName.mat_sketch_cover.color.set(p.cover);
    if (matByName.mat_sketch_paper) matByName.mat_sketch_paper.color.set(p.paper);
    if (matByName.mat_sketch_ribbon) matByName.mat_sketch_ribbon.color.set(p.ribbon);
    if (matByName.mat_sketch_metal) matByName.mat_sketch_metal.color.set(p.metal);
    if (matByName.mat_sketch_dark) matByName.mat_sketch_dark.color.set(p.dark);
    if (matByName.mat_sketch_wood) matByName.mat_sketch_wood.color.set(p.wood);
    if (matByName.mat_sketch_eraser) matByName.mat_sketch_eraser.color.set(p.eraser);
    if (matByName.mat_sketch_glow) {
      matByName.mat_sketch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sketch_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_sketch_glow, gHex, 1.35);
    }
  });

  // Back cover board + 4 subtle rubber corner pads resting on y = 0
  const backCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.005 * S, 2, smoothVal);
  const backCover = markNamedPart(makeMesh('sketch_back_cover', backCoverGeo, matCover));
  backCover.position.set(0, L.footH + L.coverT * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const footGeo = makeRoundedBox(0.026 * S, L.footH + 0.003 * S, 0.026 * S, 0.003 * S, 1, 2.4);
  const backCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.coverT + 0.004 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`sketch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.bookW * 0.5 - 0.030 * S), (L.footH + 0.003 * S) * 0.5, sz * (L.bookD * 0.5 - 0.030 * S));
      animGroup.add(foot);

      const corner = makeMesh(`back_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, backCornerGeo, matMetal);
      corner.position.set(sx * (L.bookW * 0.5 - 0.014 * S), L.footH + L.coverT * 0.5, sz * (L.bookD * 0.5 - 0.014 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  backCornerGeo.dispose();

  // Heavyweight cartridge paper block with recessed top folio tray + stepped sheet edge striations
  const pageBlockGeo = makeRecessedPanel(L.pageW, L.pageH, L.pageD, 0.012 * S, 0.004 * S, 0.003 * S, { upAxis: '+y' });
  const pageBlock = markNamedPart(makeMesh('sketch_page_block', pageBlockGeo, matPaper));
  pageBlock.position.set(0, L.footH + L.coverT + L.pageH * 0.5 - 0.001 * S, 0.003 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const tY = L.footH + L.coverT + L.pageH * (0.24 + i * 0.25);
    const bandW = L.pageW + 0.003 * S;
    const bandD = L.pageD + 0.003 * S;
    const bandGeo = makeRoundedBox(bandW, 0.0028 * S, bandD, 0.001 * S, 1, 2.2);
    const band = makeMesh(`sketch_page_rib_${i + 1}`, bandGeo, matPaper);
    band.position.set(0, tY, 0.003 * S);
    animGroup.add(band);
    bandGeo.dispose();
  }

  // Hand-drawn 512x384 botanical & architectural sketch decal on top sheet
  const matSketchDecal = makeCanvasDecal('mat_sketch_page_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle drafting grid
    ctx2d.strokeStyle = 'rgba(130, 145, 160, 0.22)';
    ctx2d.lineWidth = 1;
    for (let x = 24; x < w - 20; x += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 20); ctx2d.lineTo(x, h - 20); ctx2d.stroke();
    }
    for (let y = 24; y < h - 20; y += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(20, y); ctx2d.lineTo(w - 20, y); ctx2d.stroke();
    }

    // Outer drafting frame
    ctx2d.strokeStyle = '#6E6254';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    // Left: isometric lighthouse/tower pencil sketch
    ctx2d.strokeStyle = '#3B3630';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(110, 290); ctx2d.lineTo(132, 120); ctx2d.lineTo(188, 120); ctx2d.lineTo(210, 290); ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(122, 120); ctx2d.lineTo(160, 68); ctx2d.lineTo(198, 120); ctx2d.closePath();
    ctx2d.stroke();
    // Window & hatching lines
    ctx2d.strokeRect(148, 155, 24, 38);
    ctx2d.lineWidth = 1.6;
    for (let k = 0; k < 6; k++) {
      ctx2d.beginPath();
      ctx2d.moveTo(125 + k * 4, 215 + k * 10);
      ctx2d.lineTo(195 - k * 2, 205 + k * 10);
      ctx2d.stroke();
    }

    // Right: botanical leaf study + color swatches
    ctx2d.strokeStyle = '#3B3630';
    ctx2d.lineWidth = 2.6;
    ctx2d.beginPath();
    ctx2d.moveTo(310, 265);
    ctx2d.quadraticCurveTo(355, 165, 420, 95);
    ctx2d.stroke();
    for (const [lx, ly, rx, ry, rot] of [[345, 215, 24, 11, -0.5], [372, 172, 26, 12, 0.45], [392, 132, 20, 10, -0.4]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(lx, ly, rx, ry, rot, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    // Swatch dots
    const swatches = ['#C93B4B', '#D4A24C', '#3A5A6B', '#3B8C5A'];
    swatches.forEach((hex, idx) => {
      ctx2d.fillStyle = hex;
      ctx2d.beginPath();
      ctx2d.arc(312 + idx * 36, 305, 11, 0, Math.PI * 2);
      ctx2d.fill();
    });

    // Title block text with explicit maxWidth
    ctx2d.fillStyle = '#4A4238';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FIELD STUDY NO. 04', 288, 62, 185);
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('SCALE 1:20  |  INK & GRAPHITE', 288, 344, 190);
  }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0 });

  mountSurfaceDecal('sketch_page_art', pageBlock, matSketchDecal, [L.pageW * 0.86, L.pageD * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.004 * S,
    parent: animGroup
  });

  // Rear spine bar + 9 twin-wire spiral binding coils along -Z edge
  const spineBarGeo = makeRoundedBox(L.bookW - 0.036 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const spineBar = markNamedPart(makeMesh('sketch_spine_bar', spineBarGeo, matDark));
  spineBar.position.set(0, L.footH + L.coverT + L.pageH * 0.5, L.lidHingeZ - 0.005 * S);
  animGroup.add(spineBar);
  spineBarGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.0042 * S, 8, 16);
  const coilCount = 9;
  for (let i = 0; i < coilCount; i++) {
    const u = coilCount > 1 ? i / (coilCount - 1) - 0.5 : 0;
    const cx = u * (L.pageW * 0.84);
    const coil = makeMesh(`spiral_coil_${i + 1}`, coilGeo, matMetal);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.set(cx, L.footH + L.coverT + L.pageH * 0.56, L.lidHingeZ - 0.004 * S);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  // Front clasp base + glowing cabochon affordance on +Z edge
  const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const claspBase = markNamedPart(makeMesh('sketch_clasp_base', claspBaseGeo, matMetal));
  claspBase.position.set(0, L.footH + L.coverT + L.pageH * 0.55, L.bookD * 0.5 + 0.004 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
  const claspGem = markNamedPart(makeMesh('sketch_clasp_gem', claspGemGeo, matGlow, false));
  claspGem.position.set(0, L.footH + L.coverT + L.pageH * 0.55, L.bookD * 0.5 + 0.013 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Draped satin bookmark ribbon emerging from +Z page block with brass tip charm
  const ribX = -L.bookW * 0.22;
  const ribPts = [
    [ribX, L.footH + L.coverT + L.pageH * 0.72, L.pageD * 0.30],
    [ribX, L.footH + L.coverT + L.pageH * 0.68, L.bookD * 0.5 + 0.006 * S],
    [ribX - 0.008 * S, L.footH + L.coverT * 1.1, L.bookD * 0.5 + 0.024 * S],
    [ribX - 0.018 * S, 0.0035 * S, L.bookD * 0.5 + 0.056 * S],
    [ribX - 0.024 * S, 0.0035 * S, L.bookD * 0.5 + 0.095 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribPts, 0.011 * S, 14, 6, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0], capEnds: true
  });
  const ribbonMesh = markNamedPart(makeMesh('sketch_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, 0.010 * S], [0.010 * S, 0.010 * S], [0, -0.014 * S]],
    0.004 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const charmMesh = makeMesh('sketch_bookmark_charm', charmGeo, matMetal);
  charmMesh.position.set(ribX - 0.024 * S, 0.004 * S, L.bookD * 0.5 + 0.102 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // Zeroed hinge pivot at upper-rear rim (Z <= baseCenter.z, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Hinged front cover board + brass corners + clasp tab + elastic band + cover emblem decal
  const frontCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.005 * S, 2, smoothVal);
  const frontCover = markNamedPart(makeMesh('sketch_front_cover', frontCoverGeo, matCover));
  frontCover.position.set(0, L.coverT * 0.5, L.bookD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  const frontCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.coverT + 0.004 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const fc = makeMesh(`front_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, frontCornerGeo, matMetal);
      fc.position.set(sx * (L.bookW * 0.5 - 0.014 * S), L.coverT * 0.5, sz === 0 ? 0.014 * S : L.bookD - 0.014 * S);
      lidOffset.add(fc);
    }
  }
  frontCornerGeo.dispose();

  // Recessed brass title plaque on front cover
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW * 0.48, 0.005 * S, L.bookD * 0.28, 0.003 * S, 1, 2.6));
  const plaque = markNamedPart(makeMesh('sketch_cover_plaque', plaqueGeo, matMetal));
  plaque.position.set(-L.bookW * 0.06, L.coverT + 0.0015 * S, L.bookD * 0.52);
  lidOffset.add(plaque);
  plaqueGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_sketch_cover_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E343D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SKETCHBOOK', w * 0.5, h * 0.48, w - 36);
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('ATELIER EDITION · 240 GSM', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('sketch_cover_emblem', plaque, matCoverDecal, [L.bookW * 0.43, L.bookD * 0.23], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Asymmetric vertical elastic keeper band + brass slider bead on front cover
  const bandX = L.bookW * 0.34;
  const elasticGeo = makeRoundedBox(0.018 * S, L.coverT + 0.005 * S, L.bookD + 0.006 * S, 0.003 * S, 1, 2.4);
  const elasticBand = markNamedPart(makeMesh('sketch_elastic_band', elasticGeo, matDark));
  elasticBand.position.set(bandX, L.coverT * 0.5, L.bookD * 0.5);
  lidOffset.add(elasticBand);
  elasticGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.8));
  const bead = makeMesh('sketch_band_bead', beadGeo, matMetal);
  bead.position.set(bandX, L.coverT + 0.003 * S, L.bookD * 0.72);
  lidOffset.add(bead);
  beadGeo.dispose();

  // Front cover clasp tongue
  const claspTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  const claspTab = makeMesh('sketch_cover_clasp_tab', claspTabGeo, matMetal);
  claspTab.position.set(0, L.coverT * 0.25, L.bookD + 0.006 * S);
  lidOffset.add(claspTab);
  claspTabGeo.dispose();

  // Optional resting artist tools spaced cleanly beside the book (sum-of-radii clearance)
  if (hasSketchTools) {
    const pencilX = L.bookW * 0.5 + 0.046 * S;
    const pencilYaw = (rand() - 0.5) * 0.14;
    const pencilGroup = new THREE.Group();
    pencilGroup.name = 'sketch_pencil_assembly';
    pencilGroup.position.set(pencilX, L.rPencil, 0.01 * S);
    pencilGroup.rotation.y = pencilYaw;
    animGroup.add(pencilGroup);

    const shaftLen = L.pencilLen * 0.72;
    const shaftGeo = makeLatheProfile([
      [0, -shaftLen * 0.5], [L.rPencil, -shaftLen * 0.5],
      [L.rPencil, shaftLen * 0.5], [0, shaftLen * 0.5]
    ], 6);
    const shaft = markNamedPart(makeMesh('sketch_pencil_body', shaftGeo, matWood));
    shaft.rotation.x = Math.PI * 0.5;
    pencilGroup.add(shaft);
    shaftGeo.dispose();

    const coneLen = L.pencilLen * 0.16;
    const coneGeo = makeLatheProfile([
      [0, 0], [L.rPencil * 0.96, 0], [L.rPencil * 0.34, coneLen], [0, coneLen]
    ], 10);
    const cone = makeMesh('sketch_pencil_cone', coneGeo, matPaper);
    cone.rotation.x = Math.PI * 0.5;
    cone.position.z = shaftLen * 0.5 - 0.002 * S;
    pencilGroup.add(cone);
    coneGeo.dispose();

    const leadLen = L.pencilLen * 0.06;
    const leadGeo = makeLatheProfile([
      [0, 0], [L.rPencil * 0.35, 0], [0.0006 * S, leadLen], [0, leadLen]
    ], 8);
    const lead = makeMesh('sketch_pencil_lead', leadGeo, matDark);
    lead.rotation.x = Math.PI * 0.5;
    lead.position.z = shaftLen * 0.5 + coneLen - 0.003 * S;
    pencilGroup.add(lead);
    leadGeo.dispose();

    const ferruleLen = 0.018 * S;
    const ferruleGeo = makeLatheProfile([
      [0, 0], [L.rPencil * 1.04, 0], [L.rPencil * 1.04, ferruleLen], [0, ferruleLen]
    ], 12);
    const ferrule = makeMesh('sketch_pencil_ferrule', ferruleGeo, matMetal);
    ferrule.rotation.x = -Math.PI * 0.5;
    ferrule.position.z = -shaftLen * 0.5 + 0.002 * S;
    pencilGroup.add(ferrule);
    ferruleGeo.dispose();

    const tipEraserLen = 0.014 * S;
    const tipEraserGeo = makeLatheProfile([
      [0, 0], [L.rPencil * 0.94, 0], [L.rPencil * 0.88, tipEraserLen * 0.85], [0, tipEraserLen]
    ], 10);
    const tipEraser = makeMesh('sketch_pencil_eraser', tipEraserGeo, matEraser);
    tipEraser.rotation.x = -Math.PI * 0.5;
    tipEraser.position.z = -shaftLen * 0.5 - ferruleLen + 0.003 * S;
    pencilGroup.add(tipEraser);
    tipEraserGeo.dispose();

    // Block vinyl eraser with paper sleeve
    const eraserX = L.bookW * 0.5 + 0.105 * S;
    const eraserZ = -L.bookD * 0.18;
    const eraserH = 0.018 * S;
    const eraserGeo = makeRoundedBox(0.034 * S, eraserH, 0.064 * S, 0.004 * S, 2, 2.3);
    const eraserCore = markNamedPart(makeMesh('sketch_eraser_core', eraserGeo, matEraser));
    eraserCore.position.set(eraserX, eraserH * 0.5, eraserZ);
    eraserCore.rotation.y = 0.12;
    animGroup.add(eraserCore);
    eraserGeo.dispose();

    const sleeveGeo = makeRoundedBox(0.038 * S, eraserH + 0.003 * S, 0.038 * S, 0.003 * S, 1, 2.4);
    const eraserSleeve = makeMesh('sketch_eraser_sleeve', sleeveGeo, matRibbon);
    eraserSleeve.position.set(eraserX - 0.001 * S, (eraserH + 0.003 * S) * 0.5, eraserZ - 0.008 * S);
    eraserSleeve.rotation.y = 0.12;
    animGroup.add(eraserSleeve);
    sleeveGeo.dispose();

    // Brass wedge pencil sharpener
    const sharpX = L.bookW * 0.5 + 0.102 * S;
    const sharpZ = L.bookD * 0.18;
    const sharpH = 0.020 * S;
    const sharpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, -0.014 * S], [0.016 * S, -0.014 * S], [0.013 * S, 0.014 * S], [-0.013 * S, 0.014 * S]],
      sharpH, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const sharpener = markNamedPart(makeMesh('sketch_sharpener_body', sharpGeo, matMetal));
    sharpener.position.set(sharpX, sharpH * 0.5, sharpZ);
    sharpener.rotation.y = -0.22;
    animGroup.add(sharpener);
    sharpGeo.dispose();

    const bladeGeo = makeRoundedBox(0.008 * S, 0.003 * S, 0.022 * S, 0.001 * S, 1, 2.4);
    const sharpBlade = makeMesh('sketch_sharpener_blade', bladeGeo, matDark);
    sharpBlade.position.set(sharpX, sharpH + 0.001 * S, sharpZ);
    sharpBlade.rotation.y = -0.22;
    animGroup.add(sharpBlade);
    bladeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.coverT + L.pageH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT + 0.005 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bookW * 0.5 + 0.055 * S, 0.006 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([backCover, pageBlock], {
    name: 'col_sketchbook_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frontCover, {
    name: 'col_sketchbook_cover',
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