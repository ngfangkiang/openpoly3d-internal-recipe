// Asset: enchanted_spellbook | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'enchanted_spellbook',
  name: 'Enchanted Spellbook',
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
  affordances: ['placeable_floor', 'openable_container', 'arcane_tome', 'customizable_colorway'],
  sceneTags: ['dungeon', 'spellbook', 'magic', 'grimoire', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open parchment pages for spell VFX, runes, or floating relics',
    top_stack: 'Top center of the closed front cover for candles, crystals, or small props',
    slot_1: 'Front-right alcove beside the wax seal for a small quill or talisman'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_violet',
      options: ['arcane_violet', 'crimson_pyromancer', 'emerald_druid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bookWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasArcaneRelics: {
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
      label: 'Arcane Violet Grimoire',
      values: { colorway: 'arcane_violet', accentColor: '', bookWidth: 0.78, hasArcaneRelics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Druid Codex',
      values: { colorway: 'emerald_druid', accentColor: '', bookWidth: 0.58, hasArcaneRelics: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pyromancer Tome',
      values: { colorway: 'crimson_pyromancer', accentColor: '', bookWidth: 1.04, hasArcaneRelics: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Astral Spellbook',
      values: { colorway: 'arcane_violet', accentColor: '#00E5FF', bookWidth: 0.82, hasArcaneRelics: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unadorned Folio',
      values: { colorway: 'emerald_druid', accentColor: '#FF9E2C', bookWidth: 0.94, hasArcaneRelics: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_crystal_staff',
    'alchemist_potion_flask',
    'wizard_candle_candelabra',
    'floating_rune_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_violet', 'crimson_pyromancer', 'emerald_druid'], 'arcane_violet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bookWidth = clamp(options.bookWidth, 0.58, 1.04, 0.78);
  const hasArcaneRelics = options.hasArcaneRelics !== undefined ? Boolean(options.hasArcaneRelics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bookWidth, hasArcaneRelics, openAmount, nightMode, scale: scaleVal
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
    arcane_violet: {
      leather: '#3E2A5C',
      parchment: '#F1E4C8',
      brass: '#D8A64A',
      iron: '#343A46',
      ribbon: '#B83354',
      gem: '#00E5FF'
    },
    crimson_pyromancer: {
      leather: '#6B242B',
      parchment: '#EFE0BE',
      brass: '#E0AE4C',
      iron: '#3A3236',
      ribbon: '#D97B29',
      gem: '#FF9E2C'
    },
    emerald_druid: {
      leather: '#294D3B',
      parchment: '#EDE3C7',
      brass: '#CFA052',
      iron: '#343D38',
      ribbon: '#8C3B4A',
      gem: '#4CE88A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_violet;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = bookWidth * S;
  const bookD = 0.58 * S;
  const footH = 0.024 * S;
  const coverT = 0.036 * S;
  const pageH = 0.148 * S;
  const pageW = bookW - 0.056 * S;
  const pageD = bookD - 0.052 * S;
  const backCoverY = footH + coverT * 0.5;
  const pageBaseY = footH + coverT;
  const lidHingeY = pageBaseY + pageH + coverT * 0.5;
  const lidHingeZ = -bookD * 0.5;
  const rHinge = 0.020 * S;
  const rGem = 0.034 * S;
  const rSeal = 0.034 * S;
  const rHalo = 0.105 * S;

  const L = strictLayout({
    S, bookW, bookD, footH, coverT, pageH, pageW, pageD,
    backCoverY, pageBaseY, lidHingeY, lidHingeZ,
    rHinge, rGem, rSeal, rHalo
  });

  const matLeather = makeMat('mat_book_leather', 'primary_surface', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matParchment = makeMat('mat_book_parchment', 'cloth_accent', {
    color: pal.parchment,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBrass = makeMat('mat_book_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_book_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matRibbon = makeMat('mat_book_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_book_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCoverSigilDecal = makeCanvasDecal('mat_cover_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(28, 18, 46, 0.82)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B856';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const aNext = ((i + 3) * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.70, cy + Math.sin(a) * rad * 0.70);
      ctx2d.lineTo(cx + Math.cos(aNext) * rad * 0.70, cy + Math.sin(aNext) * rad * 0.70);
      ctx2d.stroke();

      ctx2d.fillStyle = '#E6B856';
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.82, cy + Math.sin(a) * rad * 0.82, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.24,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matPageDecal = makeCanvasDecal('mat_page_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E6CA';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.strokeStyle = '#9C7C52';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.stroke();

    const lcx = w * 0.27;
    const lcy = h * 0.52;
    const lrad = h * 0.24;
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(lcx, lcy, lrad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(lcx, lcy, lrad * 0.64, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const a2 = ((i + 2) * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(lcx + Math.cos(a) * lrad, lcy + Math.sin(a) * lrad);
      ctx2d.lineTo(lcx + Math.cos(a2) * lrad, lcy + Math.sin(a2) * lrad);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#4B3423';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA', w * 0.27, 74, w * 0.36);
    ctx2d.fillText('GRIMOIRE', w * 0.73, 74, w * 0.36);

    ctx2d.strokeStyle = '#5D432C';
    ctx2d.lineWidth = 4;
    for (let row = 0; row < 9; row++) {
      const ry = 112 + row * 34;
      const lineLen = (row % 3 === 2) ? w * 0.28 : w * 0.35;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.55, ry);
      ctx2d.lineTo(w * 0.55 + lineLen, ry);
      ctx2d.stroke();
    }
  }, {
    width: 512,
    height: 448,
    roughness: 0.78,
    metalness: 0.04,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_violet;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.leather);
    if (matByName.mat_book_parchment) matByName.mat_book_parchment.color.set(p.parchment);
    if (matByName.mat_book_brass) matByName.mat_book_brass.color.set(p.brass);
    if (matByName.mat_book_iron) matByName.mat_book_iron.color.set(p.iron);
    if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(p.ribbon);
    if (matByName.mat_book_gem) {
      matByName.mat_book_gem.color.set(gHex);
      setDayEmissive(matByName.mat_book_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_book_gem, gHex, 1.45);
    }
    if (matByName.mat_cover_sigil_decal) {
      setDayEmissive(matByName.mat_cover_sigil_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_cover_sigil_decal, gHex, 0.95);
    }
    if (matByName.mat_page_rune_decal) {
      setDayEmissive(matByName.mat_page_rune_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_page_rune_decal, gHex, 0.65);
    }
  });

  // --- Primary Lower Assembly: Back Cover, Feet, Spine & Layered Pages ---
  const backCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.014 * S, 2, 2.35);
  const backCover = markNamedPart(makeMesh('spellbook_back_cover', backCoverGeo, matLeather));
  backCover.position.set(0, L.backCoverY, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, L.footH + 0.008 * S, 0.086 * S, 0.012 * S, 1, 2.6));
  const lowerCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.coverT + 0.012 * S, 0.082 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`book_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.bookW * 0.5 - 0.064 * S), L.footH * 0.5 + 0.004 * S, sz * (L.bookD * 0.5 - 0.064 * S));
      animGroup.add(foot);

      const corner = makeMesh(`back_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lowerCornerGeo, matBrass);
      corner.position.set(sx * (L.bookW * 0.5 - 0.030 * S), L.backCoverY, sz * (L.bookD * 0.5 - 0.030 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  lowerCornerGeo.dispose();

  const spineGeo = makeRoundedBox(L.bookW + 0.014 * S, L.pageH + L.coverT * 1.82, 0.066 * S, 0.028 * S, 2, 2.2);
  const spineMesh = markNamedPart(makeMesh('spellbook_spine', spineGeo, matLeather));
  spineMesh.position.set(0, L.pageBaseY + L.pageH * 0.5, L.lidHingeZ - 0.012 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.pageH + L.coverT * 1.92, 0.078 * S, 0.012 * S, 1, 2.6));
  const spineStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [ri, rxFrac] of [[-0.36], [-0.12], [0.12], [0.36]].entries()) {
    const rx = rxFrac[0] * L.bookW;
    const rib = makeMesh(`spine_rib_${ri + 1}`, ribGeo, matBrass);
    rib.position.set(rx, L.pageBaseY + L.pageH * 0.5, L.lidHingeZ - 0.014 * S);
    animGroup.add(rib);

    const stud = makeMesh(`spine_stud_${ri + 1}`, spineStudGeo, matIron);
    stud.position.set(rx, L.pageBaseY + L.pageH * 0.5, L.lidHingeZ - 0.052 * S);
    animGroup.add(stud);
  }
  ribGeo.dispose();
  spineStudGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.052 * S],
    [L.rHinge * 0.85, -0.052 * S],
    [L.rHinge, -0.044 * S],
    [L.rHinge, 0.044 * S],
    [L.rHinge * 0.85, 0.052 * S],
    [0, 0.052 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`spine_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bookW * 0.25, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeBarrelGeo.dispose();

  const pageBlockGeo = makeRecessedPanel(L.pageW, L.pageH, L.pageD, 0.034 * S, 0.016 * S, 0.008 * S, { upAxis: '+y' });
  const pageBlock = markNamedPart(makeMesh('spellbook_pages', pageBlockGeo, matParchment));
  pageBlock.position.set(0, L.pageBaseY + L.pageH * 0.5, 0.006 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  for (let tier = 0; tier < 3; tier++) {
    const tFrac = (tier + 1) / 4;
    const inset = (tier % 2 === 0 ? 0.006 : 0.012) * S;
    const bandGeo = makeRoundedBox(L.pageW + 0.008 * S - inset, 0.014 * S, L.pageD + 0.008 * S - inset, 0.004 * S, 1, 2.4);
    const band = makeMesh(`page_signature_band_${tier + 1}`, bandGeo, matBrass);
    band.position.set(0, L.pageBaseY + L.pageH * tFrac, 0.006 * S);
    animGroup.add(band);
    bandGeo.dispose();
  }

  const innerSheetGeo = makeRoundedBox(L.pageW - 0.042 * S, 0.012 * S, L.pageD - 0.042 * S, 0.004 * S, 1, 2.2);
  const innerSheet = markNamedPart(makeMesh('spellbook_open_spread', innerSheetGeo, matParchment));
  innerSheet.position.set(0, L.pageBaseY + L.pageH - 0.012 * S, 0.006 * S);
  animGroup.add(innerSheet);
  innerSheetGeo.dispose();

  mountSurfaceDecal('spellbook_page_runes', innerSheet, matPageDecal, [L.pageW - 0.072 * S, L.pageD - 0.072 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const catchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.056 * S, 0.048 * S],
    [0.056 * S, 0.048 * S],
    [0.044 * S, -0.044 * S],
    [0, -0.068 * S],
    [-0.044 * S, -0.044 * S]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
  const catchPlate = markNamedPart(makeMesh('spellbook_clasp_catch', catchPlateGeo, matBrass));
  catchPlate.position.set(0, L.pageBaseY + L.pageH * 0.45, L.bookD * 0.5 + 0.006 * S);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  // --- Articulated Front Cover (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const topCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.014 * S, 2, 2.35);
  const topCover = markNamedPart(makeMesh('spellbook_front_cover', topCoverGeo, matLeather));
  topCover.position.set(0, 0, L.bookD * 0.5);
  lidOffset.add(topCover);
  topCoverGeo.dispose();

  const coverFrameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bookW * 0.84, 0.016 * S, L.bookD * 0.80, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' })
  );
  const coverFrame = markNamedPart(makeMesh('cover_ornate_frame', coverFrameGeo, matBrass));
  coverFrame.position.set(0, L.coverT * 0.5 + 0.004 * S, L.bookD * 0.5);
  lidOffset.add(coverFrame);
  coverFrameGeo.dispose();

  const innerEndpaperGeo = makeRoundedBox(L.pageW - 0.04 * S, 0.008 * S, L.pageD - 0.04 * S, 0.003 * S, 1, 2.2);
  const innerEndpaper = makeMesh('cover_inner_endpaper', innerEndpaperGeo, matParchment);
  innerEndpaper.position.set(0, -L.coverT * 0.5 - 0.001 * S, L.bookD * 0.5);
  lidOffset.add(innerEndpaper);
  innerEndpaperGeo.dispose();

  const topCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.coverT + 0.014 * S, 0.088 * S, 0.011 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const cz = sz === 0 ? 0.032 * S : L.bookD - 0.032 * S;
      const cap = makeMesh(`cover_corner_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, topCornerGeo, matBrass);
      cap.position.set(sx * (L.bookW * 0.5 - 0.032 * S), 0.002 * S, cz);
      lidOffset.add(cap);

      const rv = makeMesh(`cover_rivet_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, rivetGeo, matIron);
      rv.position.set(sx * (L.bookW * 0.5 - 0.046 * S), L.coverT * 0.5 + 0.011 * S, sz === 1 ? L.bookD - 0.046 * S : 0.046 * S);
      lidOffset.add(rv);
    }
  }
  topCornerGeo.dispose();
  rivetGeo.dispose();

  const medallionRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.148 * S, 0],
    [0.156 * S, 0.008 * S],
    [0.144 * S, 0.018 * S],
    [0.118 * S, 0.018 * S],
    [0.110 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 20));
  const medallionRing = markNamedPart(makeMesh('cover_medallion_ring', medallionRingGeo, matBrass));
  medallionRing.position.set(0, L.coverT * 0.5 + 0.006 * S, L.bookD * 0.5);
  lidOffset.add(medallionRing);
  medallionRingGeo.dispose();

  mountSurfaceDecal('cover_arcane_sigil', topCover, matCoverSigilDecal, [0.22 * S, 0.22 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.016 * S,
    parent: lidOffset
  });

  // --- Standard Energy Core Pivot (core_pivot) mounted in cover medallion ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.coverT * 0.5 + 0.026 * S, L.bookD * 0.5], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreGem = markNamedPart(makeMesh('arcane_core_gem', coreGemGeo, matGem, false));
  coreGem.scale.set(1.15, 0.68, 1.15);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const claspStrapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.032 * S],
    [0.036 * S, 0.032 * S],
    [0.028 * S, -0.072 * S],
    [0, -0.096 * S],
    [-0.028 * S, -0.072 * S]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const claspStrap = markNamedPart(makeMesh('cover_clasp_strap', claspStrapGeo, matBrass));
  claspStrap.position.set(0, -0.018 * S, L.bookD + 0.014 * S);
  lidOffset.add(claspStrap);
  claspStrapGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const claspGem = makeMesh('cover_clasp_gem', claspGemGeo, matGem, false);
  claspGem.position.set(0, -0.056 * S, L.bookD + 0.028 * S);
  lidOffset.add(claspGem);
  claspGemGeo.dispose();

  // --- Structure Knob: hasArcaneRelics (Bookmark, Wax Seal, Filigree, Floating Halo) ---
  if (hasArcaneRelics) {
    const ribbonPts = [
      [L.bookW * 0.18, L.pageBaseY + L.pageH * 0.62, L.pageD * 0.42],
      [L.bookW * 0.21, L.pageBaseY + L.pageH * 0.52, L.bookD * 0.50],
      [L.bookW * 0.23, L.pageBaseY + L.pageH * 0.18, L.bookD * 0.55],
      [L.bookW * 0.26, 0.016 * S, L.bookD * 0.62],
      [L.bookW * 0.30, 0.010 * S, L.bookD * 0.72]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.022 * S, 0.024 * S, 0.024 * S, 0.026 * S, 0.020 * S], 18, 6, {
      profile: 'ribbon',
      aspect: 0.22,
      normalHint: [0, 1, 0]
    });
    const ribbonMesh = markNamedPart(makeMesh('arcane_bookmark_ribbon', ribbonGeo, matRibbon));
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const sealGeo = makeLatheProfile([
      [0, 0],
      [L.rSeal, 0],
      [L.rSeal * 1.04, 0.008 * S],
      [L.rSeal * 0.88, 0.016 * S],
      [L.rSeal * 0.74, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const sealMesh = markNamedPart(makeMesh('bookmark_wax_seal', sealGeo, matRibbon));
    sealMesh.position.set(L.bookW * 0.27, 0.004 * S, L.bookD * 0.65);
    sealMesh.rotation.y = (rand() - 0.5) * 0.24;
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const filigreeGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [0, 0, 0],
      [0.065 * S, 0.008 * S, 0.012 * S],
      [0.110 * S, 0.004 * S, 0.048 * S]
    ], [0.011 * S, 0.009 * S, 0.006 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const scroll = makeMesh(`cover_filigree_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, filigreeGeo, matBrass);
        scroll.position.set(sx * (L.bookW * 0.5 - 0.070 * S), L.coverT * 0.5 + 0.007 * S, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.070 * S));
        scroll.rotation.y = Math.atan2(-sz, -sx);
        lidOffset.add(scroll);
      }
    }
    filigreeGeo.dispose();

    const sideCharmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    for (const sx of [-1, 1]) {
      const charm = makeMesh(`cover_side_gem_${sx > 0 ? 'l' : 'r'}`, sideCharmGeo, matGem, false);
      charm.position.set(sx * (L.bookW * 0.34), L.coverT * 0.5 + 0.018 * S, L.bookD * 0.5);
      lidOffset.add(charm);
    }
    sideCharmGeo.dispose();

    if (openAmount >= 0.35) {
      const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.008 * S, 8, 24);
      const haloMesh = markNamedPart(makeMesh('floating_rune_halo', haloGeo, matGem, false));
      haloMesh.position.set(0, L.pageBaseY + L.pageH + 0.078 * S, 0.06 * S);
      haloMesh.rotation.set(Math.PI * 0.44, 0.18, 0.12);
      haloMesh.userData.allowFloat = true;
      animGroup.add(haloMesh);
      haloGeo.dispose();

      const floatCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
      const floatCrystal = markNamedPart(makeMesh('floating_spell_crystal', floatCrystalGeo, matGem, false));
      floatCrystal.position.set(0, L.pageBaseY + L.pageH + 0.088 * S, 0.06 * S);
      floatCrystal.scale.set(0.85, 1.45, 0.85);
      floatCrystal.userData.allowFloat = true;
      animGroup.add(floatCrystal);
      floatCrystalGeo.dispose();
    }
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.pageBaseY + L.pageH + 0.01 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT * 0.5 + 0.038 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bookW * 0.34, L.footH + 0.01 * S, L.bookD * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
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