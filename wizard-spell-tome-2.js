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
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'arcane_relic', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'wizard', 'spellbook', 'tome', 'grimoire', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open parchment center for floating spell effects, quills, or arcane relics',
    top_stack: 'Top center of closed tome cover for stacking candles, crystals, or potions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_sapphire',
      options: ['arcane_sapphire', 'crimson_grimoire', 'emerald_druidic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tomeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasArcaneSeal: {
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
      label: 'Arcane Sapphire Grimoire',
      values: { colorway: 'arcane_sapphire', accentColor: '', tomeWidth: 0.62, hasArcaneSeal: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Druidic Codex',
      values: { colorway: 'emerald_druidic', accentColor: '', tomeWidth: 0.48, hasArcaneSeal: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Folio',
      values: { colorway: 'crimson_grimoire', accentColor: '', tomeWidth: 0.80, hasArcaneSeal: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Spell Tome',
      values: { colorway: 'arcane_sapphire', accentColor: '#00E5FF', tomeWidth: 0.66, hasArcaneSeal: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unsealed Scholar Tome',
      values: { colorway: 'crimson_grimoire', accentColor: '#FF9E2C', tomeWidth: 0.72, hasArcaneSeal: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_wooden_lectern',
    'glowing_mana_potion',
    'wizard_crystal_staff',
    'floating_candle_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_sapphire', 'crimson_grimoire', 'emerald_druidic'], 'arcane_sapphire');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tomeWidth = clamp(options.tomeWidth, 0.48, 0.80, 0.62);
  const hasArcaneSeal = options.hasArcaneSeal !== undefined ? Boolean(options.hasArcaneSeal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tomeWidth, hasArcaneSeal, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    arcane_sapphire:  { leather: '#243B6E', spineDark: '#1A2B52', parchment: '#F2E6C9', brass: '#D4A24C', iron: '#3A414A', ribbon: '#C93B4B', gem: '#00E5FF' },
    crimson_grimoire: { leather: '#6E2230', spineDark: '#4D1620', parchment: '#EFE0BE', brass: '#E2B14B', iron: '#36323B', ribbon: '#2F6FD6', gem: '#FF3B6B' },
    emerald_druidic:  { leather: '#23533C', spineDark: '#173A29', parchment: '#EAE0C2', brass: '#CCA04E', iron: '#3D443E', ribbon: '#D97B29', gem: '#5CE67A' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_sapphire;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = tomeWidth * S;
  const bookD = 0.46 * S;
  const footH = 0.020 * S;
  const coverH = 0.036 * S;
  const pageH = 0.118 * S;
  const pageW = bookW - 0.056 * S;
  const pageD = bookD - 0.044 * S;
  const lidHingeY = footH + coverH + pageH;
  const lidHingeZ = -bookD * 0.5;
  const rSpine = (coverH + pageH) * 0.52;
  const rRivet = 0.0085 * S;
  const rAstrolabe = Math.min(bookW, bookD) * 0.24;
  const rGem = 0.036 * S;

  const L = strictLayout({
    S, bookW, bookD, footH, coverH, pageH, pageW, pageD,
    lidHingeY, lidHingeZ, rSpine, rRivet, rAstrolabe, rGem
  });

  const matLeather = makeMat('mat_tome_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.45,
    weathering: roleProfile.weatheringPreset
  });
  const matSpineDark = makeMat('mat_tome_spine_dark', 'primary_surface', {
    color: pal.spineDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.4
  });
  const matParchment = makeMat('mat_tome_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.88, metalness: 0.0
  });
  const matBrass = makeMat('mat_tome_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tome_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRibbon = makeMat('mat_tome_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_tome_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matClaspSealDecal = makeCanvasDecal('mat_clasp_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1E2538';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const x = cx + Math.cos(a) * (r * 0.62);
      const y = cy + Math.sin(a) * (r * 0.62);
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.25,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matPageRuneDecal = makeCanvasDecal('mat_page_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E6C9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B683B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    const cx = w * 0.5;
    const cy = h * 0.52;
    const rad = Math.min(w, h) * 0.28;
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let t = 0; t < 2; t++) {
      ctx2d.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + (t * Math.PI) - Math.PI * 0.5;
        const px = cx + Math.cos(a) * (rad * 0.78);
        const py = cy + Math.sin(a) * (rad * 0.78);
        if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#4B3522';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA · IV', cx, 66, w - 84);

    ctx2d.fillStyle = '#6E5236';
    for (let row = 0; row < 3; row++) {
      const yLine = h - 88 + row * 18;
      ctx2d.fillRect(64, yLine, w - 128 - (row === 2 ? 60 : 0), 4);
    }
  }, {
    width: 512, height: 512, roughness: 0.84, metalness: 0.02,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_sapphire;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
    if (matByName.mat_tome_spine_dark) matByName.mat_tome_spine_dark.color.set(p.spineDark);
    if (matByName.mat_tome_parchment) matByName.mat_tome_parchment.color.set(p.parchment);
    if (matByName.mat_tome_brass) matByName.mat_tome_brass.color.set(p.brass);
    if (matByName.mat_tome_iron) matByName.mat_tome_iron.color.set(p.iron);
    if (matByName.mat_tome_ribbon) matByName.mat_tome_ribbon.color.set(p.ribbon);
    if (matByName.mat_tome_gem) {
      matByName.mat_tome_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tome_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_tome_gem, gHex, 1.45);
    }
    if (matByName.mat_clasp_seal_decal) {
      setDayEmissive(matByName.mat_clasp_seal_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_clasp_seal_decal, gHex, 0.95);
    }
    if (matByName.mat_page_rune_decal) {
      setDayEmissive(matByName.mat_page_rune_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_page_rune_decal, gHex, 0.85);
    }
  });

  // --- Bottom Cover & Corner Feet ---
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, L.footH * 0.45], [0.018 * S, L.footH], [0, L.footH]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tome_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.bookW * 0.5 - 0.055 * S), 0, sz * (L.bookD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseCoverGeo = makeRoundedBox(L.bookW, L.coverH, L.bookD, 0.010 * S, 2, 2.4);
  const baseCoverMesh = markNamedPart(makeMesh('tome_base_cover', baseCoverGeo, matLeather));
  baseCoverMesh.position.set(0, L.footH + L.coverH * 0.5, 0);
  animGroup.add(baseCoverMesh);
  baseCoverGeo.dispose();

  // --- Stacked Parchment Page Block & Gilded Page Tiers ---
  const pageBlockGeo = makeRoundedBox(L.pageW, L.pageH, L.pageD, 0.008 * S, 2, 2.5);
  const pageBlockMesh = markNamedPart(makeMesh('tome_page_block', pageBlockGeo, matParchment));
  pageBlockMesh.position.set(0, L.footH + L.coverH + L.pageH * 0.5, 0.008 * S);
  animGroup.add(pageBlockMesh);
  pageBlockGeo.dispose();

  const pageGrooveGeo = makeRoundedBox(L.pageW + 0.008 * S, 0.007 * S, L.pageD + 0.008 * S, 0.002 * S, 1, 2.8);
  for (const [idx, frac] of [0.24, 0.52, 0.78].entries()) {
    const tier = makeMesh(`tome_page_tier_${idx + 1}`, pageGrooveGeo, matBrass);
    tier.position.set(0, L.footH + L.coverH + L.pageH * frac, 0.008 * S);
    animGroup.add(tier);
  }
  pageGrooveGeo.dispose();

  if (openAmount > 0.05) {
    mountSurfaceDecal('tome_page_spell_decal', pageBlockMesh, matPageRuneDecal, [L.pageW * 0.84, L.pageD * 0.82], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Sculpted Rear Spine & Raised Ribs (Back-3/4 Hero Detail) ---
  const spineCenterY = L.footH + (L.coverH + L.pageH) * 0.5;
  const spineGeo = makeTaperedTube(
    [[-L.bookW * 0.495, spineCenterY, L.lidHingeZ], [L.bookW * 0.495, spineCenterY, L.lidHingeZ]],
    L.rSpine, 12, 12, { profile: 'round', capEnds: true }
  );
  const spineMesh = markNamedPart(makeMesh('tome_spine_shell', spineGeo, matSpineDark));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[-0.014 * S, spineCenterY, L.lidHingeZ], [0.014 * S, spineCenterY, L.lidHingeZ]],
    L.rSpine + 0.011 * S, 6, 12, { profile: 'round', capEnds: true }
  ));
  for (const [rIdx, xFrac] of [-0.36, -0.13, 0.13, 0.36].entries()) {
    const rib = makeMesh(`tome_spine_rib_${rIdx + 1}`, ribGeo, rIdx === 1 || rIdx === 2 ? matBrass : matLeather);
    rib.position.set(xFrac * L.bookW, 0, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // --- Bottom Cover Corner Protectors ---
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.coverH + 0.012 * S, 0.082 * S, 0.009 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`tome_base_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.bookW * 0.5 - 0.032 * S), L.footH + L.coverH * 0.5, sz * (L.bookD * 0.5 - 0.032 * S));
      animGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  // --- Front Clasp Plate & Unobstructed Circular Rune Seal (+Z) ---
  const claspPts = [
    [-0.062 * S, 0.048 * S], [0.062 * S, 0.048 * S],
    [0.052 * S, -0.038 * S], [0, -0.064 * S], [-0.052 * S, -0.038 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  const claspMesh = markNamedPart(makeMesh('tome_front_clasp_base', claspGeo, matIron));
  claspMesh.position.set(0, L.footH + L.coverH + L.pageH * 0.48, L.bookD * 0.5 + 0.004 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  mountSurfaceDecal('tome_front_seal_decal', claspMesh, matClaspSealDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Asymmetric Silk Bookmark Ribbon & Brass Pendant ---
  const ribbonX = L.bookW * 0.24;
  const ribbonStartY = L.footH + L.coverH + L.pageH * 0.52;
  const ribbonPts = [
    [ribbonX, ribbonStartY, L.pageD * 0.35],
    [ribbonX + 0.008 * S, ribbonStartY - 0.012 * S, L.bookD * 0.5 + 0.022 * S],
    [ribbonX + 0.018 * S, L.footH + 0.042 * S, L.bookD * 0.5 + 0.044 * S],
    [ribbonX + 0.026 * S, L.footH + 0.012 * S, L.bookD * 0.5 + 0.062 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.018 * S, 0.020 * S, 0.022 * S, 0.019 * S], 14, 8, {
    profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0], capEnds: true
  });
  const ribbonMesh = markNamedPart(makeMesh('tome_ribbon_tail', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const pendantGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const pendantMesh = makeMesh('tome_ribbon_tip', pendantGeo, matBrass);
  pendantMesh.position.set(ribbonX + 0.028 * S, L.footH + 0.014 * S, L.bookD * 0.5 + 0.070 * S);
  pendantMesh.scale.set(0.85, 0.55, 1.35);
  animGroup.add(pendantMesh);
  pendantGeo.dispose();

  // --- Hinged Top Cover (`lid_pivot` -> `lid_open_offset`) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidCoverGeo = makeRecessedPanel(L.bookW, L.coverH, L.bookD, 0.052 * S, 0.011 * S, 0.008 * S, { upAxis: '+y' });
  const lidCoverMesh = markNamedPart(makeMesh('tome_lid_cover', lidCoverGeo, matLeather));
  lidCoverMesh.position.set(0, L.coverH * 0.5, L.bookD * 0.5);
  lidOffset.add(lidCoverMesh);
  lidCoverGeo.dispose();

  // Rear Hinge Knuckles bridging lid to spine
  const knuckleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[-0.032 * S, 0, 0], [0.032 * S, 0, 0]], 0.018 * S, 6, 10, { profile: 'round', capEnds: true }
  ));
  for (const [kIdx, kx] of [-L.bookW * 0.28, L.bookW * 0.28].entries()) {
    const knuckle = makeMesh(`tome_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(kx, 0.004 * S, 0.006 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Top Cover Corner Protectors & Domed Rivets
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, L.coverH + 0.012 * S, 0.086 * S, 0.009 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * (L.bookW * 0.5 - 0.034 * S);
      const lz = L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.034 * S);
      const cMesh = makeMesh(`tome_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      cMesh.position.set(lx, L.coverH * 0.5, lz);
      lidOffset.add(cMesh);

      const rMesh = makeMesh(`tome_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rMesh.position.set(lx - sx * 0.014 * S, L.coverH + 0.007 * S, lz - sz * 0.014 * S);
      lidOffset.add(rMesh);
    }
  }
  lidCornerGeo.dispose();
  rivetGeo.dispose();

  // Top Cover Front Hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const haspMesh = makeMesh('tome_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, -0.004 * S, L.bookD + 0.010 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // --- Optional Structure: Ornate Brass Astrolabe Crest & Faceted Arcane Core ---
  if (hasArcaneSeal) {
    const sealCenterZ = L.bookD * 0.5;
    const sealBaseY = L.coverH - 0.008 * S;

    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * L.rAstrolabe, Math.sin(a) * L.rAstrolabe]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.016 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const plaqueMesh = markNamedPart(makeMesh('tome_seal_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(0, sealBaseY + 0.008 * S, sealCenterZ);
    lidOffset.add(plaqueMesh);
    plaqueGeo.dispose();

    const outerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rAstrolabe * 0.84, 0.010 * S, 8, 24));
    const outerRing = makeMesh('tome_astrolabe_outer_ring', outerRingGeo, matBrass);
    outerRing.rotation.x = Math.PI * 0.5;
    outerRing.position.set(0, sealBaseY + 0.019 * S, sealCenterZ);
    lidOffset.add(outerRing);
    outerRingGeo.dispose();

    const innerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rAstrolabe * 0.48, 0.008 * S, 8, 18));
    const innerRing = makeMesh('tome_astrolabe_inner_ring', innerRingGeo, matBrass);
    innerRing.rotation.x = Math.PI * 0.5;
    innerRing.position.set(0, sealBaseY + 0.022 * S, sealCenterZ);
    lidOffset.add(innerRing);
    innerRingGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, L.rAstrolabe * 0.62, 0.004 * S, 1, 3.0));
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2;
      const spike = makeMesh(`tome_seal_ray_${i + 1}`, spikeGeo, matBrass);
      spike.position.set(Math.sin(ang) * L.rAstrolabe * 0.92, sealBaseY + 0.017 * S, sealCenterZ + Math.cos(ang) * L.rAstrolabe * 0.92);
      spike.rotation.y = ang;
      lidOffset.add(spike);
    }
    spikeGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pip = makeMesh(`tome_rune_pip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pipGeo, matGem, false);
        pip.position.set(sx * L.rAstrolabe * 0.66, sealBaseY + 0.022 * S, sealCenterZ + sz * L.rAstrolabe * 0.66);
        lidOffset.add(pip);
      }
    }
    pipGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, sealBaseY + 0.028 * S, sealCenterZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const coreGemMesh = markNamedPart(makeMesh('tome_arcane_core_gem', coreGemGeo, matGem, false));
    coreGemMesh.scale.set(1.0, 0.68, 1.0);
    corePivot.add(coreGemMesh);
    coreGemGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.lidHingeY + 0.008 * S, 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverH + (hasArcaneSeal ? 0.044 * S : 0.004 * S), L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tome_body',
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