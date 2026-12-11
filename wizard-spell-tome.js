// Asset: wizard_spell_tome | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wizard_spell_tome',
  name: 'Wizard Spell Tome',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['dungeon', 'wizard', 'spellbook', 'tome', 'grimoire', 'magic', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open illuminated spell pages for floating runes or focus crystals',
    top_stack: 'Top center of the closed tome cover for stacking small relics or candles',
    slot_1: 'Front-right table spot beside the bookmark tassel for small potion vials or scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'astral_indigo',
      options: ['astral_indigo', 'crimson_grimoire', 'emerald_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tomeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Astral Indigo Grimoire',
      values: { colorway: 'astral_indigo', accentColor: '', tomeWidth: 0.68, hasArcaneRelics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Crimson Spellbook',
      values: { colorway: 'crimson_grimoire', accentColor: '', tomeWidth: 0.54, hasArcaneRelics: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Alchemist Codex',
      values: { colorway: 'emerald_alchemist', accentColor: '', tomeWidth: 0.86, hasArcaneRelics: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Arcane Ritual',
      values: { colorway: 'astral_indigo', accentColor: '#00E5FF', tomeWidth: 0.72, hasArcaneRelics: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Crimson Folio',
      values: { colorway: 'crimson_grimoire', accentColor: '#FF9E2C', tomeWidth: 0.80, hasArcaneRelics: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wizard_oak_lectern',
    'alchemist_mana_potion',
    'arcane_crystal_orb',
    'enchanted_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFeatherGeo,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['astral_indigo', 'crimson_grimoire', 'emerald_alchemist'], 'astral_indigo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tomeWidth = clamp(options.tomeWidth, 0.54, 0.86, 0.68);
  const hasArcaneRelics = options.hasArcaneRelics !== undefined ? Boolean(options.hasArcaneRelics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tomeWidth, hasArcaneRelics, openAmount, nightMode, scale: scaleVal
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
    astral_indigo:     { leather: '#2A335C', leatherDark: '#1C2240', velvet: '#5A2A5E', brass: '#D9A84E', iron: '#3A414E', parchment: '#F3E5C8', wax: '#FFF2D6', seal: '#C93B4B', gem: '#00E5FF', ink: '#1E2448', feather: '#E6F1FF' },
    crimson_grimoire:  { leather: '#6B2430', leatherDark: '#471720', velvet: '#3A1D3D', brass: '#E0AF52', iron: '#3C3A42', parchment: '#F5E4C3', wax: '#FBEBD0', seal: '#9E2A2B', gem: '#FF3B6B', ink: '#2B1622', feather: '#FFE4C4' },
    emerald_alchemist: { leather: '#234B3A', leatherDark: '#173328', velvet: '#4A3122', brass: '#CFA049', iron: '#35403B', parchment: '#EFE3C4', wax: '#FFF5DC', seal: '#B84A27', gem: '#3FB950', ink: '#163029', feather: '#E8F7EE' }
  };
  const pal = PALETTES[colorway] || PALETTES.astral_indigo;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = tomeWidth * S;
  const bookD = 0.50 * S;
  const footH = 0.030 * S;
  const coverThick = 0.032 * S;
  const pageH = 0.118 * S;
  const pageW = bookW - 0.056 * S;
  const pageD = bookD - 0.044 * S;
  const lidHingeY = footH + coverThick + pageH;
  const lidHingeZ = -bookD * 0.5;
  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.35);
  const rMedallion = Math.min(bookW, bookD) * 0.24;
  const rCandleBase = 0.072 * S;
  const rInkwell = 0.046 * S;
  const rScroll = 0.026 * S;

  const L = strictLayout({
    S, bookW, bookD, footH, coverThick, pageH, pageW, pageD,
    lidHingeY, lidHingeZ, smooth, rMedallion, rCandleBase, rInkwell, rScroll,
    hasArcaneRelics
  });

  const matLeather = makeMat('mat_tome_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matLeatherDark = makeMat('mat_tome_spine', 'secondary_trim', {
    color: pal.leatherDark, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_tome_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matParchment = makeMat('mat_tome_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tome_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGoldEdge = makeMat('mat_tome_gold_edge', 'metal_hardware', {
    color: '#E8BD5A', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_tome_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.44, metalness: 0.02
  });
  const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.seal, roughness: 0.42, metalness: 0.04
  });
  const matFeather = makeMat('mat_quill_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.62, metalness: 0.02
  });
  const matInk = makeMat('mat_ink_liquid', 'organic_skin', {
    color: pal.ink, roughness: 0.12, metalness: 0.10
  });
  const matGlass = makeMat('mat_inkwell_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGem = makeMat('mat_tome_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: '#FFAE38', roughness: 0.14, metalness: 0.04,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.55,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
    if (matByName.mat_tome_spine) matByName.mat_tome_spine.color.set(p.leatherDark);
    if (matByName.mat_tome_velvet) matByName.mat_tome_velvet.color.set(p.velvet);
    if (matByName.mat_tome_parchment) matByName.mat_tome_parchment.color.set(p.parchment);
    if (matByName.mat_tome_brass) matByName.mat_tome_brass.color.set(p.brass);
    if (matByName.mat_tome_iron) matByName.mat_tome_iron.color.set(p.iron);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_quill_feather) matByName.mat_quill_feather.color.set(p.feather);
    if (matByName.mat_ink_liquid) matByName.mat_ink_liquid.color.set(p.ink);
    if (matByName.mat_tome_gem) {
      matByName.mat_tome_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tome_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_tome_gem, gHex, 1.45);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, '#FF9E2C', 0.55);
      setNightEmissive(matByName.mat_candle_flame, '#FF9E2C', 1.85);
    }
  });

  // 1. Brass bun feet resting at y = 0
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.032 * S, 0.008 * S], [0.034 * S, 0.018 * S],
    [0.026 * S, L.footH], [0.022 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tome_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.bookW * 0.5 - 0.056 * S), 0, sz * (L.bookD * 0.5 - 0.056 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower leather cover
  const lowerCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.011 * S, 2, L.smooth);
  const lowerCover = markNamedPart(makeMesh('tome_lower_cover', lowerCoverGeo, matLeather));
  lowerCover.position.set(0, L.footH + L.coverThick * 0.5, 0);
  animGroup.add(lowerCover);
  lowerCoverGeo.dispose();

  // Lower brass corner brackets & rivets
  const cornerLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.024 * S],
    [0.028 * S, 0.024 * S], [0.028 * S, 0.088 * S], [0, 0.088 * S]
  ], L.coverThick + 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`tome_lower_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerLGeo, matBrass);
      const rotY = sx > 0 ? (sz > 0 ? Math.PI : -Math.PI * 0.5) : (sz > 0 ? Math.PI * 0.5 : 0);
      brk.rotation.y = rotY;
      brk.position.set(sx * (L.bookW * 0.5 + 0.006 * S), L.footH + L.coverThick * 0.5, sz * (L.bookD * 0.5 + 0.006 * S));
      animGroup.add(brk);

      const rv = makeMesh(`tome_lower_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGoldEdge);
      rv.position.set(sx * (L.bookW * 0.5 - 0.014 * S), L.footH + L.coverThick * 0.5, sz * (L.bookD * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }
  }

  // 3. Recessed gilded page block (+Y hollow folio cavity)
  const pageBlockGeo = makeRecessedPanel(L.pageW, L.pageH, L.pageD, 0.022 * S, 0.016 * S, 0.007 * S, { upAxis: '+y' });
  const pageBlock = markNamedPart(makeMesh('tome_page_block', pageBlockGeo, matParchment));
  pageBlock.position.set(0, L.footH + L.coverThick + L.pageH * 0.5 - 0.004 * S, 0.006 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  // Gilded page-edge bands (subtle stepped strips along front & side edges)
  const gildedBandFrontGeo = makeRoundedBox(L.pageW - 0.016 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const gildedBandSideGeo = makeRoundedBox(0.010 * S, 0.008 * S, L.pageD - 0.016 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const bandY = L.footH + L.coverThick + L.pageH * (0.24 + i * 0.25);
    const fBand = makeMesh(`tome_gild_front_${i + 1}`, gildedBandFrontGeo, matGoldEdge);
    fBand.position.set(0, bandY, 0.006 * S + L.pageD * 0.5 + 0.001 * S);
    animGroup.add(fBand);
    for (const sx of [-1, 1]) {
      const sBand = makeMesh(`tome_gild_side_${sx > 0 ? 'l' : 'r'}_${i + 1}`, gildedBandSideGeo, matGoldEdge);
      sBand.position.set(sx * (L.pageW * 0.5 + 0.001 * S), bandY, 0.006 * S);
      animGroup.add(sBand);
    }
  }
  gildedBandFrontGeo.dispose();
  gildedBandSideGeo.dispose();

  // Open illuminated parchment spread seated inside recessed page cavity
  const spreadW = L.pageW - 0.056 * S;
  const spreadD = L.pageD - 0.056 * S;
  const spreadGeo = makeRoundedBox(spreadW, 0.012 * S, spreadD, 0.004 * S, 2, 2.4);
  const spreadMesh = markNamedPart(makeMesh('tome_open_spread', spreadGeo, matParchment));
  spreadMesh.position.set(0, L.lidHingeY - 0.014 * S, 0.006 * S);
  animGroup.add(spreadMesh);
  spreadGeo.dispose();

  // 512x512 Illuminated arcane spell page decal on +Y of open spread
  const matSpellPageDecal = makeCanvasDecal('mat_spell_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle aged parchment vignette & center gutter shadow
    const gutterGrad = ctx2d.createLinearGradient(w * 0.45, 0, w * 0.55, 0);
    gutterGrad.addColorStop(0, 'rgba(90, 62, 34, 0)');
    gutterGrad.addColorStop(0.5, 'rgba(72, 46, 22, 0.42)');
    gutterGrad.addColorStop(1, 'rgba(90, 62, 34, 0)');
    ctx2d.fillStyle = gutterGrad;
    ctx2d.fillRect(w * 0.44, 0, w * 0.12, h);

    // Dual illuminated borders
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(18, 20, w * 0.44, h - 40);
    ctx2d.strokeRect(w * 0.525, 20, w * 0.44, h - 40);

    // Left page: Arcane astrolabe magic circle
    const lx = w * 0.255;
    const ly = h * 0.48;
    const lr = Math.min(w, h) * 0.175;
    ctx2d.strokeStyle = '#2B3A6B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(lx, ly, lr, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath(); ctx2d.arc(lx, ly, lr * 0.78, 0, Math.PI * 2); ctx2d.stroke();

    // 8-point arcane star
    ctx2d.beginPath();
    for (let k = 0; k < 8; k++) {
      const a1 = (k * Math.PI) / 4;
      const a2 = a1 + Math.PI / 8;
      const x1 = lx + Math.cos(a1) * lr * 0.78;
      const y1 = ly + Math.sin(a1) * lr * 0.78;
      const x2 = lx + Math.cos(a2) * lr * 0.34;
      const y2 = ly + Math.sin(a2) * lr * 0.34;
      if (k === 0) ctx2d.moveTo(x1, y1); else ctx2d.lineTo(x1, y1);
      ctx2d.lineTo(x2, y2);
    }
    ctx2d.closePath();
    ctx2d.strokeStyle = '#009BB5';
    ctx2d.lineWidth = 3;
    ctx2d.stroke();

    // Glowing rune core dot
    ctx2d.fillStyle = '#00B8D4';
    ctx2d.beginPath(); ctx2d.arc(lx, ly, 10, 0, Math.PI * 2); ctx2d.fill();

    // Left page header & footer rune label
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA CELESTIS', lx, 56, w * 0.38);
    ctx2d.font = 'italic 16px Georgia, serif';
    ctx2d.fillText('IX · LUMEN ASTRA', lx, h - 40, w * 0.38);

    // Right page: Illuminated drop cap & script lines
    const rx0 = w * 0.56;
    ctx2d.fillStyle = '#9E2A2B';
    ctx2d.fillRect(rx0, 44, 54, 54);
    ctx2d.strokeStyle = '#D9A84E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(rx0, 44, 54, 54);
    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('A', rx0 + 27, 84, 44);

    ctx2d.fillStyle = '#3E2C1E';
    for (let row = 0; row < 8; row++) {
      const yLine = 54 + row * 24;
      const xStart = row < 3 ? rx0 + 66 : rx0;
      const lineLen = (row < 3 ? w * 0.24 : w * 0.36) * (row === 7 ? 0.65 : 1.0);
      ctx2d.fillRect(xStart, yLine, lineLen, 5);
    }

    // Lunar phases diagram at bottom of right page
    const moonY = h * 0.72;
    for (let m = 0; m < 5; m++) {
      const mx = rx0 + 24 + m * 36;
      ctx2d.fillStyle = m === 2 ? '#D9A84E' : '#2E3A5C';
      ctx2d.beginPath(); ctx2d.arc(mx, moonY, 10, 0, Math.PI * 2); ctx2d.fill();
    }

    // Crimson wax stamp on bottom right
    ctx2d.fillStyle = '#B8333E';
    ctx2d.beginPath(); ctx2d.arc(w * 0.86, h * 0.84, 18, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#E0AF52';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.arc(w * 0.86, h * 0.84, 13, 0, Math.PI * 2); ctx2d.stroke();
  }, { width: 512, height: 384, roughness: 0.78, metalness: 0.08 });

  mountSurfaceDecal('tome_spell_pages_decal', spreadMesh, matSpellPageDecal, [spreadW * 0.96, spreadD * 0.94], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Ribbed leather spine at -Z (hero back_34 detail)
  const spineH = L.coverThick * 2 + L.pageH;
  const spineCenterY = L.footH + spineH * 0.5 - 0.004 * S;
  const spineGeo = makeRoundedBox(L.bookW - 0.012 * S, spineH, 0.056 * S, 0.022 * S, 2, 2.3);
  const spineMesh = markNamedPart(makeMesh('tome_spine', spineGeo, matLeatherDark));
  spineMesh.position.set(0, spineCenterY, L.lidHingeZ - 0.010 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 4 Raised leather spine ribs + brass spine studs
  const ribGeo = makeRoundedBox(0.026 * S, spineH + 0.012 * S, 0.068 * S, 0.010 * S, 2, 2.4);
  for (let i = 0; i < 4; i++) {
    const rx = (-0.36 + i * 0.24) * L.bookW;
    const rib = makeMesh(`tome_spine_rib_${i + 1}`, ribGeo, matBrass);
    rib.position.set(rx, spineCenterY, L.lidHingeZ - 0.014 * S);
    animGroup.add(rib);

    const boss = makeMesh(`tome_spine_boss_${i + 1}`, rivetGeo, matGoldEdge);
    boss.position.set(rx, spineCenterY, L.lidHingeZ - 0.048 * S);
    animGroup.add(boss);
  }
  ribGeo.dispose();

  // Twin brass hinge knuckles at upper rear rim
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S], [0.016 * S, -0.042 * S], [0.018 * S, -0.036 * S],
    [0.018 * S, 0.036 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`tome_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bookW * 0.24, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 5. Velvet bookmark ribbon draping out the front-right edge with brass tassel
  const ribbonX = L.bookW * 0.16;
  const ribbonPts = [
    [ribbonX, L.lidHingeY - 0.012 * S, L.pageD * 0.35],
    [ribbonX + 0.010 * S, L.lidHingeY - 0.016 * S, L.bookD * 0.5 + 0.016 * S],
    [ribbonX + 0.022 * S, L.footH + L.coverThick + 0.032 * S, L.bookD * 0.5 + 0.042 * S],
    [ribbonX + 0.034 * S, 0.014 * S, L.bookD * 0.5 + 0.072 * S],
    [ribbonX + 0.052 * S, 0.010 * S, L.bookD * 0.5 + 0.135 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.018 * S, 0.020 * S, 0.022 * S, 0.024 * S, 0.026 * S], 18, 8, {
    profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
  });
  const ribbonMesh = markNamedPart(makeMesh('tome_bookmark_ribbon', ribbonGeo, matVelvet));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, 0.014 * S], [0.007 * S, 0.024 * S], [0.010 * S, 0.032 * S], [0, 0.036 * S]
  ], 10));
  const tassel = makeMesh('tome_bookmark_tassel', tasselGeo, matBrass);
  tassel.rotation.x = Math.PI * 0.5;
  tassel.position.set(ribbonX + 0.054 * S, 0.015 * S, L.bookD * 0.5 + 0.135 * S);
  animGroup.add(tassel);
  tasselGeo.dispose();

  // 6. Front brass clasp lock plate + glowing faceted arcane lock gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.064 * S, 0.044 * S], [0.064 * S, 0.044 * S],
    [0.052 * S, -0.042 * S], [0, -0.068 * S], [-0.052 * S, -0.042 * S]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
  const lockPlate = markNamedPart(makeMesh('tome_clasp_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.footH + L.coverThick + L.pageH * 0.48, L.bookD * 0.5 + 0.006 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lockGem = markNamedPart(makeMesh('tome_clasp_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.footH + L.coverThick + L.pageH * 0.48, L.bookD * 0.5 + 0.022 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // 7. Articulated Hinged Upper Cover (lid_pivot -> lid_open_offset, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  // Upper leather cover slab
  const upperCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.011 * S, 2, L.smooth);
  const upperCover = markNamedPart(makeMesh('tome_upper_cover', upperCoverGeo, matLeather));
  upperCover.position.set(0, L.coverThick * 0.5, L.bookD * 0.5);
  lidOffset.add(upperCover);
  upperCoverGeo.dispose();

  // Inner velvet endpaper lining (finished interior when open)
  const liningGeo = makeRoundedBox(L.bookW - 0.072 * S, 0.008 * S, L.bookD - 0.072 * S, 0.003 * S, 1, 2.4);
  const liningMesh = makeMesh('tome_inner_lining', liningGeo, matVelvet);
  liningMesh.userData.aoOccluder = false;
  liningMesh.position.set(0, 0.002 * S, L.bookD * 0.5);
  lidOffset.add(liningMesh);
  liningGeo.dispose();

  // Upper brass corner filigree brackets & rivets
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const uBrk = makeMesh(`tome_upper_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerLGeo, matBrass);
      const rotY = sx > 0 ? (sz > 0 ? Math.PI : -Math.PI * 0.5) : (sz > 0 ? Math.PI * 0.5 : 0);
      uBrk.rotation.y = rotY;
      uBrk.position.set(sx * (L.bookW * 0.5 + 0.006 * S), L.coverThick * 0.5, L.bookD * 0.5 + sz * (L.bookD * 0.5 + 0.006 * S));
      lidOffset.add(uBrk);

      const uRv = makeMesh(`tome_upper_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGoldEdge);
      uRv.position.set(sx * (L.bookW * 0.5 - 0.028 * S), L.coverThick + 0.006 * S, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.028 * S));
      lidOffset.add(uRv);
    }
  }
  cornerLGeo.dispose();
  rivetGeo.dispose();

  // Raised ornate brass border frame on upper cover
  const borderXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW - 0.14 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const borderZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, L.bookD - 0.14 * S, 0.003 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const bx = makeMesh(`tome_border_x_${sz > 0 ? 'f' : 'b'}`, borderXGeo, matBrass);
    bx.position.set(0, L.coverThick + 0.004 * S, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.068 * S));
    lidOffset.add(bx);
  }
  for (const sx of [-1, 1]) {
    const bz = makeMesh(`tome_border_z_${sx > 0 ? 'l' : 'r'}`, borderZGeo, matBrass);
    bz.position.set(sx * (L.bookW * 0.5 - 0.068 * S), L.coverThick + 0.004 * S, L.bookD * 0.5);
    lidOffset.add(bz);
  }
  borderXGeo.dispose();
  borderZGeo.dispose();

  // Upper clasp hasp strap wrapping down from front edge of lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.088 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  const haspMesh = markNamedPart(makeMesh('tome_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.018 * S, L.bookD + 0.012 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // 8. Centerpiece Arcane Astrolabe Medallion & Spinning Core (core_pivot on lidOffset)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion * 1.10, 0.008 * S],
    [L.rMedallion * 0.98, 0.016 * S], [L.rMedallion * 0.88, 0.012 * S], [0, 0.012 * S]
  ], 24));
  const bezelMesh = markNamedPart(makeMesh('tome_cover_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, L.coverThick - 0.002 * S, L.bookD * 0.5);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Circular 256px Arcane Crest Decal on the flat bezel interior
  const matMedallionDecal = makeCanvasDecal('mat_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1B223D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AF52';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2); ctx2d.stroke();
    for (let k = 0; k < 12; k++) {
      const a = (k * Math.PI) / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * w * 0.32);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.43, cy + Math.sin(a) * w * 0.43);
      ctx2d.strokeStyle = '#E0AF52';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  const medalDiam = L.rMedallion * 1.62;
  mountSurfaceDecal('tome_medallion_crest', bezelMesh, matMedallionDecal, [medalDiam, medalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // core_pivot: spinning arcane focus gem & brass starburst
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.coverThick + 0.018 * S, L.bookD * 0.5], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreGem = markNamedPart(makeMesh('tome_core_crystal', coreGemGeo, matGem, false));
  coreGem.scale.set(1.0, 0.72, 1.0);
  coreGem.position.set(0, 0.012 * S, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rMedallion * 0.56, 0.007 * S, 8, 20);
  const coreRing = makeMesh('tome_core_ring', coreRingGeo, matGoldEdge);
  coreRing.rotation.x = Math.PI * 0.5;
  coreRing.position.set(0, 0.006 * S, 0);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // 9. Companion Arcane Relics (hasArcaneRelics === true, strict sum-of-radii spacing, y >= 0)
  if (L.hasArcaneRelics) {
    // Left Flank (+X): Brass saucer candlestick + melted wax pillar + glowing flame
    const candleX = L.bookW * 0.5 + L.rCandleBase + 0.055 * S;
    const candleZ = -0.04 * S;

    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCandleBase * 0.78, 0], [L.rCandleBase, 0.014 * S],
      [L.rCandleBase * 0.94, 0.024 * S], [L.rCandleBase * 0.52, 0.014 * S],
      [0.036 * S, 0.034 * S], [0.042 * S, 0.042 * S], [0, 0.042 * S]
    ], 18));
    const saucer = markNamedPart(makeMesh('relic_candle_holder', saucerGeo, matBrass));
    saucer.position.set(candleX, 0, candleZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const handleRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
    const saucerHandle = makeMesh('relic_candle_handle', handleRingGeo, matBrass);
    saucerHandle.position.set(candleX + L.rCandleBase + 0.012 * S, 0.024 * S, candleZ);
    animGroup.add(saucerHandle);
    handleRingGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0.036 * S], [0.034 * S, 0.036 * S], [0.035 * S, 0.115 * S],
      [0.032 * S, 0.175 * S], [0.026 * S, 0.184 * S], [0.014 * S, 0.176 * S], [0, 0.174 * S]
    ], 14);
    const waxMesh = markNamedPart(makeMesh('relic_candle_wax', waxGeo, matWax));
    waxMesh.position.set(candleX, 0, candleZ);
    waxMesh.rotation.y = (rand() - 0.5) * 0.5;
    animGroup.add(waxMesh);
    waxGeo.dispose();

    // Melted wax drip trails
    for (const [dIdx, ang, len] of [[1, 0.4, 0.068], [2, 2.3, 0.052], [3, 4.6, 0.060]]) {
      const dx = Math.cos(ang) * 0.033 * S;
      const dz = Math.sin(ang) * 0.033 * S;
      const dripGeo = makeTaperedTube([
        [candleX + dx, 0.178 * S, candleZ + dz],
        [candleX + dx * 1.06, (0.178 - len * 0.5) * S, candleZ + dz * 1.06],
        [candleX + dx * 1.04, (0.178 - len) * S, candleZ + dz * 1.04]
      ], [0.0055 * S, 0.0045 * S, 0.0068 * S], 8, 6);
      animGroup.add(makeMesh(`relic_wax_drip_${dIdx}`, dripGeo, matWax));
      dripGeo.dispose();
    }

    const wickGeo = makeRoundedBox(0.004 * S, 0.018 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    const wick = makeMesh('relic_candle_wick', wickGeo, matIron);
    wick.position.set(candleX, 0.184 * S, candleZ);
    animGroup.add(wick);
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0.006 * S], [0.014 * S, 0.018 * S],
      [0.010 * S, 0.036 * S], [0.004 * S, 0.050 * S], [0, 0.058 * S]
    ], 10);
    const flame = markNamedPart(makeMesh('relic_candle_flame', flameGeo, matFlame, false));
    flame.position.set(candleX, 0.190 * S, candleZ);
    animGroup.add(flame);
    flameGeo.dispose();

    // Right Flank (-X): Faceted glass inkwell + feather quill + wax-sealed scroll
    const inkX = -(L.bookW * 0.5 + L.rInkwell + 0.060 * S);
    const inkZ = -0.05 * S;

    const inkCoreGeo = makeLatheProfile([
      [0, 0.008 * S], [L.rInkwell * 0.80, 0.008 * S], [L.rInkwell * 0.82, 0.048 * S],
      [L.rInkwell * 0.58, 0.062 * S], [0, 0.062 * S]
    ], 8);
    const inkCore = makeMesh('relic_ink_core', inkCoreGeo, matInk);
    inkCore.position.set(inkX, 0, inkZ);
    animGroup.add(inkCore);
    inkCoreGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rInkwell * 0.92, 0], [L.rInkwell, 0.012 * S],
      [L.rInkwell, 0.056 * S], [L.rInkwell * 0.48, 0.078 * S],
      [L.rInkwell * 0.48, 0.098 * S], [L.rInkwell * 0.56, 0.104 * S], [0, 0.104 * S]
    ], 8);
    const bottle = markNamedPart(makeMesh('relic_inkwell_glass', bottleGeo, matGlass, false));
    bottle.position.set(inkX, 0, inkZ);
    animGroup.add(bottle);
    bottleGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rInkwell * 0.44, 0.082 * S], [L.rInkwell * 0.58, 0.082 * S],
      [L.rInkwell * 0.60, 0.098 * S], [L.rInkwell * 0.44, 0.098 * S]
    ], 12));
    const neckCollar = makeMesh('relic_inkwell_collar', neckCollarGeo, matBrass);
    neckCollar.position.set(inkX, 0, inkZ);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // Sculpted wizard feather quill resting in inkwell (angled outward away from book)
    const quillShaftPts = [
      [inkX, 0.055 * S, inkZ],
      [inkX - 0.018 * S, 0.135 * S, inkZ - 0.014 * S],
      [inkX - 0.054 * S, 0.235 * S, inkZ - 0.036 * S],
      [inkX - 0.095 * S, 0.315 * S, inkZ - 0.052 * S]
    ];
    const quillShaftGeo = makeTaperedTube(quillShaftPts, [0.003 * S, 0.005 * S, 0.004 * S, 0.002 * S], 12, 6);
    const quillShaft = markNamedPart(makeMesh('relic_quill_shaft', quillShaftGeo, matBrass));
    animGroup.add(quillShaft);
    quillShaftGeo.dispose();

    const vaneGeo = makeFeatherGeo(0.185 * S, 0.056 * S, 0.006 * S, {
      segL: 6, ringPts: 6, droop: 0.018 * S, side: 'r', style: 'avian_organic'
    });
    const quillVane = makeMesh('relic_quill_vane', vaneGeo, matFeather);
    quillVane.position.set(inkX - 0.026 * S, 0.155 * S, inkZ - 0.018 * S);
    quillVane.rotation.set(-1.12, 0.42, 0.38);
    animGroup.add(quillVane);
    vaneGeo.dispose();

    // Rolled wax-sealed parchment scroll beside the inkwell (non-overlapping sum-of-radii)
    const scrollX = -(L.bookW * 0.5 + L.rScroll + 0.068 * S);
    const scrollZ = 0.115 * S;
    const scrollGeo = makeLatheProfile([
      [0, -0.105 * S], [L.rScroll, -0.105 * S], [L.rScroll * 0.94, 0],
      [L.rScroll, 0.105 * S], [0, 0.105 * S]
    ], 14);
    const scrollMesh = markNamedPart(makeMesh('relic_sealed_scroll', scrollGeo, matParchment));
    scrollMesh.rotation.z = Math.PI * 0.5;
    scrollMesh.rotation.y = 0.35 + (rand() - 0.5) * 0.12;
    scrollMesh.position.set(scrollX, L.rScroll, scrollZ);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const sealDiscGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.020 * S, 0.006 * S], [0.015 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const waxSeal = makeMesh('relic_scroll_seal', sealDiscGeo, matSeal);
    waxSeal.position.set(scrollX, L.rScroll * 2.0 - 0.003 * S, scrollZ);
    animGroup.add(waxSeal);
    sealDiscGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.006 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick + 0.042 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bookW * 0.30, 0.010 * S, L.bookD * 0.5 + 0.11 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([lowerCover, pageBlock, spineMesh], {
    name: 'col_tome_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperCover, {
    name: 'col_tome_lid',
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