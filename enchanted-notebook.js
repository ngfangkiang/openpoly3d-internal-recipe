// Asset: enchanted_notebook | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated arcane hardcover notebook with glowing rune pages, brass clasp & optional enchanted quill.

export const meta = {
  id: 'enchanted_notebook',
  name: 'Enchanted Notebook',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['fantasy', 'arcane', 'notebook', 'grimoire', 'magic', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of open rune pages for hovering spell sigils or small arcane pickups',
    top_stack: 'Top center of front cover for stacking candles, inkwells, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_indigo',
      options: ['arcane_indigo', 'crimson_grimoire', 'emerald_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bookWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasArcaneQuill: {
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
      label: 'Arcane Indigo Tome',
      values: { colorway: 'arcane_indigo', accentColor: '', bookWidth: 0.48, hasArcaneQuill: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Journal',
      values: { colorway: 'emerald_alchemist', accentColor: '', bookWidth: 0.38, hasArcaneQuill: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Grimoire',
      values: { colorway: 'crimson_grimoire', accentColor: '', bookWidth: 0.62, hasArcaneQuill: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Awakened Spellbook',
      values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', bookWidth: 0.50, hasArcaneQuill: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Scholar Ledger',
      values: { colorway: 'crimson_grimoire', accentColor: '#FF9E2C', bookWidth: 0.56, hasArcaneQuill: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_inkwell_set',
    'crystal_reading_lectern',
    'wax_sealed_scroll',
    'enchanted_candle_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_indigo', 'crimson_grimoire', 'emerald_alchemist'], 'arcane_indigo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookWidth = clamp(options.bookWidth, 0.38, 0.62, 0.48);
  const hasArcaneQuill = options.hasArcaneQuill !== undefined ? Boolean(options.hasArcaneQuill) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookWidth, hasArcaneQuill, openAmount, nightMode, scale: scaleVal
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
    arcane_indigo:     { leather: '#2E3A6B', parchment: '#F3E7CC', brass: '#D8A94E', iron: '#3A4250', ribbon: '#C93B4B', feather: '#DCEBFA', wax: '#B83244', gem: '#00E5FF' },
    crimson_grimoire:  { leather: '#6E2634', parchment: '#F4E5C6', brass: '#E2B552', iron: '#3E383C', ribbon: '#2F6FD6', feather: '#FFF2DC', wax: '#D4A24C', gem: '#FF9E2C' },
    emerald_alchemist: { leather: '#255644', parchment: '#EFE4C8', brass: '#CFA049', iron: '#36413E', ribbon: '#D9822B', feather: '#E6F5EC', wax: '#A83848', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_indigo;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = bookWidth * S;
  const bookD = bookWidth * 0.86 * S;
  const coverThick = 0.026 * S;
  const footH = 0.014 * S;
  const pageBlockW = bookW - 0.044 * S;
  const pageBlockD = bookD - 0.038 * S;
  const pageBlockH = 0.092 * S;
  const baseCoverCenterY = footH + coverThick * 0.5;
  const pageBottomY = footH + coverThick;
  const pageTopY = pageBottomY + pageBlockH;
  const lidHingeY = pageTopY + coverThick * 0.45;
  const lidHingeZ = -bookD * 0.5;
  const rSpine = (pageBlockH + coverThick * 1.9) * 0.5;
  const rStud = 0.020 * S;
  const rRivet = 0.0085 * S;
  const rGem = 0.030 * S;
  const L = strictLayout({
    S, bookW, bookD, coverThick, footH, pageBlockW, pageBlockD, pageBlockH,
    baseCoverCenterY, pageBottomY, pageTopY, lidHingeY, lidHingeZ,
    rSpine, rStud, rRivet, rGem
  });

  const matLeather = makeMat('mat_book_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matParchment = makeMat('mat_book_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_book_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_book_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRibbon = makeMat('mat_book_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFeather = makeMat('mat_book_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.52, metalness: 0.04
  });
  const matWax = makeMat('mat_book_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.44, metalness: 0.04
  });
  const matGem = makeMat('mat_book_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matPageDecal = makeCanvasDecal('mat_book_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EAD0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E7842';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    ctx2d.strokeStyle = '#2B7A9E';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.23, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.16, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 2;
      const px = w * 0.5 + Math.cos(a) * w * 0.22;
      const py = h * 0.48 + Math.sin(a) * w * 0.22;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#4A3624';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA CODEX IV', w * 0.5, 86, w - 120);
    ctx2d.font = 'italic 20px Georgia, serif';
    ctx2d.fillText('LUMINA AETHERIS', w * 0.5, h - 54, w - 120);
  }, {
    width: 512, height: 512, roughness: 0.78, metalness: 0.02,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  const matCoverCrestDecal = makeCanvasDecal('mat_book_cover_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2545';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B856';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, roughness: 0.38, metalness: 0.28, clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_indigo;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.leather);
    if (matByName.mat_book_parchment) matByName.mat_book_parchment.color.set(p.parchment);
    if (matByName.mat_book_brass) matByName.mat_book_brass.color.set(p.brass);
    if (matByName.mat_book_iron) matByName.mat_book_iron.color.set(p.iron);
    if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(p.ribbon);
    if (matByName.mat_book_feather) matByName.mat_book_feather.color.set(p.feather);
    if (matByName.mat_book_wax) matByName.mat_book_wax.color.set(p.wax);
    if (matByName.mat_book_gem) {
      matByName.mat_book_gem.color.set(gHex);
      setDayEmissive(matByName.mat_book_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_book_gem, gHex, 1.4);
    }
    if (matByName.mat_book_page_decal) {
      setDayEmissive(matByName.mat_book_page_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_book_page_decal, gHex, 0.75);
    }
  });

  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStud * 0.72, 0], [L.rStud, L.footH * 0.45], [L.rStud * 0.85, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`book_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      foot.position.set(sx * (L.bookW * 0.5 - 0.055 * S), 0, sz * (L.bookD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  studGeo.dispose();

  const backCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.009 * S, 2, roleProfile.smoothness);
  const backCover = markNamedPart(makeMesh('book_back_cover', backCoverGeo, matLeather));
  backCover.position.set(0, L.baseCoverCenterY, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const cornerPts = [
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.024 * S, 0.024 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
  ];
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cornerPts, L.coverThick + 0.008 * S, 0.0035 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [cx, cz, ry, tag] of [
    [-1, -1, 0, 'r_b'],
    [1, -1, -Math.PI / 2, 'l_b'],
    [1, 1, Math.PI, 'l_f'],
    [-1, 1, Math.PI / 2, 'r_f']
  ]) {
    const cg = makeMesh(`book_bot_corner_${tag}`, cornerGuardGeo, matBrass);
    cg.rotation.y = ry;
    cg.position.set(cx * (L.bookW * 0.5 + 0.004 * S), L.baseCoverCenterY, cz * (L.bookD * 0.5 + 0.004 * S));
    animGroup.add(cg);
  }

  const spineCenterY = L.pageBottomY + L.pageBlockH * 0.5;
  const spineGeo = makeTaperedTube(
    [[-L.bookW * 0.495, spineCenterY, -L.bookD * 0.5 + 0.006 * S], [L.bookW * 0.495, spineCenterY, -L.bookD * 0.5 + 0.006 * S]],
    L.rSpine, 10, 14, { profile: 'round', capEnds: true }
  );
  const spineMesh = markNamedPart(makeMesh('book_spine', spineGeo, matLeather));
  spineMesh.scale.set(1, 1, 0.62);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribRingGeo = makeTaperedTube(
    [[-0.011 * S, spineCenterY, -L.bookD * 0.5 + 0.006 * S], [0.011 * S, spineCenterY, -L.bookD * 0.5 + 0.006 * S]],
    L.rSpine * 1.07, 4, 12, { profile: 'round', capEnds: true }
  );
  for (const [rIdx, frac] of [[-0.36], [-0.18], [0], [0.18], [0.36]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`book_spine_rib_${rIdx}`, ribRingGeo, matLeather);
    rib.position.set(frac * L.bookW, 0, 0);
    rib.scale.set(1, 1, 0.68);
    animGroup.add(rib);

    const stud = makeMesh(`book_spine_stud_${rIdx}`, rivetGeo, matBrass);
    stud.position.set(frac * L.bookW, spineCenterY, -L.bookD * 0.5 - L.rSpine * 0.62);
    animGroup.add(stud);
  }
  ribRingGeo.dispose();

  const pageGeo = makeRecessedPanel(L.pageBlockW, L.pageBlockH, L.pageBlockD, 0.020 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' });
  const pageMesh = markNamedPart(makeMesh('book_page_block', pageGeo, matParchment));
  pageMesh.position.set(0, L.pageBottomY + L.pageBlockH * 0.5, 0.006 * S);
  animGroup.add(pageMesh);
  pageGeo.dispose();

  const gildBandF = makeMesh('book_page_gild_f', makeRoundedBox(L.pageBlockW - 0.016 * S, L.pageBlockH * 0.72, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
  gildBandF.position.set(0, L.pageBottomY + L.pageBlockH * 0.5, 0.006 * S + L.pageBlockD * 0.5 - 0.002 * S);
  animGroup.add(gildBandF);

  for (const sx of [-1, 1]) {
    const gildSide = makeMesh(`book_page_gild_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.pageBlockH * 0.72, L.pageBlockD - 0.018 * S, 0.003 * S, 1, 2.5), matBrass);
    gildSide.position.set(sx * (L.pageBlockW * 0.5 - 0.002 * S), L.pageBottomY + L.pageBlockH * 0.5, 0.006 * S);
    animGroup.add(gildSide);
  }

  mountSurfaceDecal('book_rune_page_decal', pageMesh, matPageDecal, [L.pageBlockW - 0.048 * S, L.pageBlockD - 0.048 * S], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.036 * S], [0.046 * S, 0.036 * S], [0.038 * S, -0.042 * S], [0, -0.056 * S], [-0.038 * S, -0.042 * S]],
    0.018 * S, 0.0045 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspBase = markNamedPart(makeMesh('book_clasp_base', claspPlateGeo, matBrass));
  claspBase.position.set(0, L.pageBottomY + L.pageBlockH * 0.46, L.bookD * 0.5 + 0.004 * S);
  animGroup.add(claspBase);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const claspGem = makeMesh('book_clasp_gem', claspGemGeo, matGem, false);
  claspGem.position.set(0, L.pageBottomY + L.pageBlockH * 0.44, L.bookD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const ribbonX = L.bookW * 0.18;
  const ribbonPts = [
    [ribbonX, L.pageBottomY + L.pageBlockH * 0.55, L.bookD * 0.5 - 0.025 * S],
    [ribbonX, L.pageBottomY + L.pageBlockH * 0.42, L.bookD * 0.5 + 0.018 * S],
    [ribbonX + 0.010 * S, L.footH + 0.018 * S, L.bookD * 0.5 + 0.046 * S],
    [ribbonX + 0.024 * S, 0.008 * S, L.bookD * 0.5 + 0.095 * S],
    [ribbonX + 0.034 * S, 0.007 * S, L.bookD * 0.5 + 0.145 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.015 * S, 0.016 * S, 0.017 * S, 0.018 * S, 0.015 * S], 14, 6, {
    profile: 'ribbon', aspect: 0.16, normalHint: [0, 1, 0], capEnds: true
  });
  const ribbonMesh = markNamedPart(makeMesh('book_ribbon_tail', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const ribbonCharm = makeMesh('book_ribbon_charm', charmGeo, matBrass);
  ribbonCharm.scale.set(1, 0.45, 1.3);
  ribbonCharm.position.set(ribbonX + 0.036 * S, 0.010 * S, L.bookD * 0.5 + 0.158 * S);
  animGroup.add(ribbonCharm);
  charmGeo.dispose();

  if (hasArcaneQuill) {
    const cradleX = L.bookW * 0.5 + 0.014 * S;
    const cradleY = L.baseCoverCenterY + 0.018 * S;
    const loopGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 12);
    for (const [cIdx, cz] of [[1, -L.bookD * 0.22], [2, L.bookD * 0.22]]) {
      const loop = makeMesh(`book_quill_cradle_${cIdx}`, loopGeo, matBrass);
      loop.position.set(cradleX, cradleY, cz);
      animGroup.add(loop);
    }
    loopGeo.dispose();

    const quillPts = [
      [cradleX, cradleY, L.bookD * 0.38],
      [cradleX, cradleY, L.bookD * 0.10],
      [cradleX + 0.006 * S, cradleY + 0.010 * S, -L.bookD * 0.20],
      [cradleX + 0.018 * S, cradleY + 0.032 * S, -L.bookD * 0.48],
      [cradleX + 0.032 * S, cradleY + 0.068 * S, -L.bookD * 0.68]
    ];
    const quillShaftGeo = makeTaperedTube(quillPts, [0.004 * S, 0.0065 * S, 0.007 * S, 0.0055 * S, 0.003 * S], 14, 8, { capEnds: true });
    const quillShaft = markNamedPart(makeMesh('book_quill_shaft', quillShaftGeo, matBrass));
    animGroup.add(quillShaft);
    quillShaftGeo.dispose();

    const nibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.032 * S], [0.008 * S, 0], [0, -0.016 * S], [-0.008 * S, 0]],
      0.004 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const quillNib = makeMesh('book_quill_nib', nibGeo, matIron);
    quillNib.position.set(cradleX, cradleY, L.bookD * 0.40);
    animGroup.add(quillNib);
    nibGeo.dispose();

    const featherGeo = makeFeatherGeo(0.24 * S, 0.068 * S, 0.008 * S, {
      segL: 6, ringPts: 6, droop: 0.016 * S, curveX: 0.018 * S, side: 'l', style: 'avian_organic'
    });
    const quillVane = markNamedPart(makeMesh('book_quill_vane', featherGeo, matFeather));
    quillVane.position.set(cradleX + 0.005 * S, cradleY + 0.012 * S, -L.bookD * 0.14);
    quillVane.rotation.set(0.24, Math.PI - 0.10, 0.18);
    animGroup.add(quillVane);
    featherGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.031 * S, 0.006 * S], [0.025 * S, 0.010 * S], [0, 0.010 * S]
    ], 12));
    const waxSeal = markNamedPart(makeMesh('book_wax_seal', sealGeo, matWax));
    waxSeal.position.set(-L.bookW * 0.24, L.pageBottomY + 0.002 * S, L.bookD * 0.5 - 0.012 * S);
    waxSeal.rotation.x = Math.PI * 0.42;
    animGroup.add(waxSeal);
    sealGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.009 * S, 2, roleProfile.smoothness);
  const frontCover = markNamedPart(makeMesh('book_front_cover', frontCoverGeo, matLeather));
  frontCover.position.set(0, L.coverThick * 0.5, L.bookD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  const frameGeo = makeRecessedPanel(L.bookW * 0.78, 0.014 * S, L.bookD * 0.76, 0.022 * S, 0.008 * S, 0.0045 * S, { upAxis: '+y' });
  const coverFrame = markNamedPart(makeMesh('book_cover_frame', frameGeo, matBrass));
  coverFrame.position.set(0, L.coverThick + 0.003 * S, L.bookD * 0.5);
  lidOffset.add(coverFrame);
  frameGeo.dispose();

  for (const [cx, cz, ry, tag] of [
    [-1, -1, 0, 'r_b'],
    [1, -1, -Math.PI / 2, 'l_b'],
    [1, 1, Math.PI, 'l_f'],
    [-1, 1, Math.PI / 2, 'r_f']
  ]) {
    const cg = makeMesh(`book_top_corner_${tag}`, cornerGuardGeo, matBrass);
    cg.rotation.y = ry;
    cg.position.set(cx * (L.bookW * 0.5 + 0.004 * S), L.coverThick * 0.5, L.bookD * 0.5 + cz * (L.bookD * 0.5 + 0.004 * S));
    lidOffset.add(cg);

    const rv = makeMesh(`book_top_rivet_${tag}`, rivetGeo, matBrass);
    rv.position.set(cx * (L.bookW * 0.5 - 0.022 * S), L.coverThick + 0.006 * S, L.bookD * 0.5 + cz * (L.bookD * 0.5 - 0.022 * S));
    lidOffset.add(rv);
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.010 * S, 0.068 * S, 0.004 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.bookW * 0.28], [2, L.bookW * 0.28]]) {
    const strap = makeMesh(`book_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.coverThick + 0.003 * S, 0.036 * S);
    lidOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  mountSurfaceDecal('book_cover_crest_decal', frontCover, matCoverCrestDecal, [0.165 * S, 0.165 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.034 * S, 0], [0.056 * S, 0], [0.062 * S, 0.007 * S], [0.050 * S, 0.015 * S], [0.032 * S, 0.015 * S], [0.034 * S, 0]
  ], 8));
  const medallionBezel = markNamedPart(makeMesh('book_medallion_ring', bezelGeo, matBrass));
  medallionBezel.position.set(0, L.coverThick + 0.003 * S, L.bookD * 0.5);
  lidOffset.add(medallionBezel);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.coverThick + 0.016 * S, L.bookD * 0.5], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreGem = markNamedPart(makeMesh('book_core_gem', coreGemGeo, matGem, false));
  coreGem.scale.set(1.0, 0.52, 1.32);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.062 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('book_clasp_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.012 * S, L.bookD + 0.008 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.pageTopY + 0.012 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick + 0.032 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_enchanted_notebook',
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