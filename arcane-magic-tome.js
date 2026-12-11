// Asset: arcane_magic_tome | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arcane_magic_tome',
  name: 'Arcane Magic Tome',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_glow'],
  sceneTags: ['dungeon', 'tome', 'grimoire', 'magic', 'spellbook', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of open spellbook pages for floating arcane sigils or spell VFX',
    top_stack: 'Top center of closed tome cover for stacking candles, crystals, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_grimoire',
      options: ['royal_grimoire', 'emerald_alchemist', 'obsidian_necromancer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tomeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.09,
      max: 0.21,
      step: 0.01
    },
    hasArcaneSigil: {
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
      label: 'Royal Arcane Grimoire',
      values: { colorway: 'royal_grimoire', accentColor: '', tomeThickness: 0.14, hasArcaneSigil: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Compendium',
      values: { colorway: 'emerald_alchemist', accentColor: '', tomeThickness: 0.09, hasArcaneSigil: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Archmage Codex',
      values: { colorway: 'royal_grimoire', accentColor: '#FF9E2C', tomeThickness: 0.21, hasArcaneSigil: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Awakened Midnight Tome',
      values: { colorway: 'obsidian_necromancer', accentColor: '#00E5FF', tomeThickness: 0.16, hasArcaneSigil: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Thick Herbalist Ledger',
      values: { colorway: 'emerald_alchemist', accentColor: '#FF3B6B', tomeThickness: 0.18, hasArcaneSigil: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_lectern_stand',
    'arcane_crystal_orb',
    'wax_sealed_scroll',
    'brass_candle_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_grimoire', 'emerald_alchemist', 'obsidian_necromancer'], 'royal_grimoire');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tomeThickness = clamp(options.tomeThickness, 0.09, 0.21, 0.14);
  const hasArcaneSigil = options.hasArcaneSigil !== undefined ? Boolean(options.hasArcaneSigil) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tomeThickness, hasArcaneSigil, openAmount, nightMode, scale: scaleVal
  });

  const role = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_grimoire:       { leather: '#3B2556', parchment: '#EFE0BE', brass: '#D4A24C', iron: '#3A414A', ribbon: '#B82E3F', gem: '#FF3B6B', ink: '#4A2B18' },
    emerald_alchemist:    { leather: '#1F4D3D', parchment: '#E8DFC2', brass: '#C99746', iron: '#363E44', ribbon: '#D17A22', gem: '#3FB950', ink: '#2B3A2A' },
    obsidian_necromancer: { leather: '#282A38', parchment: '#D9CEB8', brass: '#9CA8BA', iron: '#2A2F3A', ribbon: '#7B3FA0', gem: '#00E5FF', ink: '#2B2338' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_grimoire;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = 0.56 * S;
  const bookD = 0.44 * S;
  const coverThick = 0.032 * S;
  const pageBlockH = tomeThickness * S;
  const pageBlockW = bookW - 0.056 * S;
  const pageBlockD = bookD - 0.048 * S;
  const footH = 0.016 * S;
  const bottomCoverY = footH + coverThick * 0.5;
  const pageBlockY = footH + coverThick + pageBlockH * 0.5;
  const lidHingeY = footH + coverThick + pageBlockH;
  const lidHingeZ = -bookD * 0.5 + 0.008 * S;
  const spineD = 0.068 * S;
  const spineH = pageBlockH + coverThick * 1.92;
  const openAng = openAmount * 1.65;
  const L = strictLayout({
    S, bookW, bookD, coverThick, pageBlockH, pageBlockW, pageBlockD,
    footH, bottomCoverY, pageBlockY, lidHingeY, lidHingeZ, spineD, spineH, openAng
  });

  const matLeather = makeMat('mat_tome_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matParchment = makeMat('mat_tome_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tome_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tome_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRibbon = makeMat('mat_tome_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_tome_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPageDecal = makeCanvasDecal('mat_tome_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.strokeStyle = 'rgba(90, 56, 28, 0.32)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.stroke();

    const cx = w * 0.27;
    const cy = h * 0.5;
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * 86;
      const py = cy + Math.sin(a) * 86;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = pal.ribbon;
    ctx2d.fillRect(w * 0.56, 56, 54, 54);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', w * 0.56 + 27, 84, 44);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ARCANA', w * 0.70, 74, 118);
    ctx2d.fillText('CODEX IV', w * 0.70, 100, 118);

    ctx2d.fillStyle = 'rgba(74, 43, 24, 0.72)';
    for (let row = 0; row < 11; row++) {
      const y = 138 + row * 28;
      const lineW = row % 3 === 2 ? w * 0.28 : w * 0.35;
      ctx2d.fillRect(w * 0.56, y, lineW, 7);
    }
  }, {
    width: 512, height: 512, roughness: 0.78, metalness: 0.04,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.04,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  const matCoverDecal = makeCanvasDecal('mat_tome_cover_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);

    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 134, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 86, cy + Math.sin(a) * 86);
      ctx2d.lineTo(cx + Math.cos(a) * 156, cy + Math.sin(a) * 156);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIBER ARCANUM', cx, 66, w - 120);
    ctx2d.fillText('MMXXVI', cx, h - 64, w - 120);
  }, {
    width: 512, height: 512, roughness: 0.32, metalness: 0.42,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.36 : 0.03,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.03,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.36,
    nightUseAccent: true
  });

  const matSpineDecal = makeCanvasDecal('mat_tome_spine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.36 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_grimoire;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
    if (matByName.mat_tome_parchment) matByName.mat_tome_parchment.color.set(p.parchment);
    if (matByName.mat_tome_brass) matByName.mat_tome_brass.color.set(p.brass);
    if (matByName.mat_tome_iron) matByName.mat_tome_iron.color.set(p.iron);
    if (matByName.mat_tome_ribbon) matByName.mat_tome_ribbon.color.set(p.ribbon);
    if (matByName.mat_tome_gem) {
      matByName.mat_tome_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tome_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_tome_gem, gHex, 1.45);
    }
    if (matByName.mat_tome_page_decal) {
      setDayEmissive(matByName.mat_tome_page_decal, gHex, 0.04);
      setNightEmissive(matByName.mat_tome_page_decal, gHex, 0.42);
    }
    if (matByName.mat_tome_cover_decal) {
      setDayEmissive(matByName.mat_tome_cover_decal, gHex, 0.03);
      setNightEmissive(matByName.mat_tome_cover_decal, gHex, 0.36);
    }
  });

  const botCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.010 * S, { segments: 2, smoothness: role.smoothness });
  const botCover = markNamedPart(makeMesh('tome_bottom_cover', botCoverGeo, matLeather));
  botCover.position.set(0, L.bottomCoverY, 0);
  animGroup.add(botCover);
  botCoverGeo.dispose();

  const rFoot = 0.024 * S;
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rFoot * 0.72, 0], [rFoot, L.footH * 0.45], [rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tome_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.bookW * 0.5 - 0.068 * S), 0, sz * (L.bookD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const spineGeo = makeRoundedBox(L.bookW + 0.008 * S, L.spineH, L.spineD, 0.024 * S, { segments: 2, smoothness: 2.3 });
  const spineMesh = markNamedPart(makeMesh('tome_spine', spineGeo, matLeather));
  spineMesh.position.set(0, L.pageBlockY, -L.bookD * 0.5 - 0.006 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.spineH + 0.014 * S, L.spineD + 0.016 * S, 0.009 * S, { segments: 1, smoothness: 2.4 }));
  for (const [idx, rx] of [-0.36, -0.14, 0.14, 0.36].entries()) {
    const rib = makeMesh(`tome_spine_rib_${idx + 1}`, ribGeo, matBrass);
    rib.position.set(rx * L.bookW, L.pageBlockY, -L.bookD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rHinge = 0.015 * S;
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [rHinge, -0.028 * S], [rHinge * 1.15, 0], [rHinge, 0.028 * S], [0, 0.028 * S]
  ], 10));
  for (const [idx, hx] of [-0.25 * L.bookW, 0.25 * L.bookW].entries()) {
    const knuckle = makeMesh(`tome_spine_hinge_${idx === 0 ? 'r' : 'l'}`, hingeGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, -L.bookD * 0.5 - 0.022 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  mountSurfaceDecal('tome_spine_plaque', spineMesh, matSpineDecal, [0.14 * S, 0.044 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pageGeo = makeRecessedPanel(L.pageBlockW, L.pageBlockH, L.pageBlockD, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
  const pageBlock = markNamedPart(makeMesh('tome_page_block', pageGeo, matParchment));
  pageBlock.position.set(0, L.pageBlockY, 0.006 * S);
  animGroup.add(pageBlock);
  pageGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const tierY = L.footH + L.coverThick + L.pageBlockH * (0.24 + i * 0.26);
    const tierGeo = makeRoundedBox(L.pageBlockW + 0.008 * S, 0.006 * S, L.pageBlockD + 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.6 });
    const tier = makeMesh(`tome_page_gild_${i + 1}`, tierGeo, matBrass, false);
    tier.position.set(0, tierY, 0.008 * S);
    animGroup.add(tier);
    tierGeo.dispose();
  }

  mountSurfaceDecal('tome_page_spread_decal', pageBlock, matPageDecal, [L.pageBlockW * 0.88, L.pageBlockD * 0.84], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const curledPageGeo = makeSubdividedSheet(L.pageBlockW * 0.40, L.pageBlockD * 0.72, 0.003 * S, {
    segX: 6, segY: 6, curveZ: 0.014 * S, slopeZ: 0.005 * S, centered: true
  });
  const curledPage = markNamedPart(makeMesh('tome_curled_page', curledPageGeo, matParchment, false));
  curledPage.rotation.x = -Math.PI * 0.5;
  curledPage.position.set(L.pageBlockW * 0.21, L.lidHingeY - 0.009 * S, 0.014 * S);
  animGroup.add(curledPage);
  curledPageGeo.dispose();

  const ribbonPts = [
    [0.095 * S, L.lidHingeY - 0.011 * S, 0.04 * S],
    [0.105 * S, L.lidHingeY - 0.012 * S, L.bookD * 0.5 - 0.012 * S],
    [0.118 * S, L.pageBlockY * 0.62, L.bookD * 0.5 + 0.022 * S],
    [0.132 * S, 0.020 * S, L.bookD * 0.5 + 0.064 * S],
    [0.145 * S, 0.012 * S, L.bookD * 0.5 + 0.118 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.014 * S, 0.015 * S, 0.016 * S, 0.017 * S, 0.015 * S], 14, 6, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0]
  });
  const ribbonMesh = markNamedPart(makeMesh('tome_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0.008 * S], [0.015 * S, 0.022 * S], [0.008 * S, 0.036 * S], [0, 0.038 * S]
  ], 10));
  const tasselMesh = makeMesh('tome_bookmark_tassel', tasselGeo, matBrass);
  tasselMesh.rotation.x = Math.PI * 0.5;
  tasselMesh.position.set(0.145 * S, 0.014 * S, L.bookD * 0.5 + 0.112 * S);
  animGroup.add(tasselMesh);
  tasselGeo.dispose();

  const cornerPts = [
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.024 * S], [0.024 * S, 0.024 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, 0.016 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const botCorner = makeMesh(`tome_bot_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      botCorner.position.set(sx * (L.bookW * 0.5 + 0.005 * S), L.bottomCoverY, sz * (L.bookD * 0.5 + 0.005 * S));
      const yaw = (sx > 0 && sz > 0) ? Math.PI : (sx < 0 && sz > 0) ? -Math.PI * 0.5 : (sx < 0 && sz < 0) ? 0 : Math.PI * 0.5;
      botCorner.rotation.y = yaw;
      animGroup.add(botCorner);
    }
  }

  const catchPts = [
    [-0.036 * S, 0.026 * S], [0.036 * S, 0.026 * S], [0.028 * S, -0.024 * S], [0, -0.036 * S], [-0.028 * S, -0.024 * S]
  ];
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(catchPts, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const claspCatch = markNamedPart(makeMesh('tome_clasp_catch', catchGeo, matBrass));
  claspCatch.position.set(0, L.bottomCoverY + 0.012 * S, L.bookD * 0.5 + 0.006 * S);
  animGroup.add(claspCatch);
  catchGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAng, 0, 0] });

  const coverCenterZ = L.bookD * 0.5 - 0.008 * S;
  const topCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.010 * S, { segments: 2, smoothness: role.smoothness });
  const topCover = markNamedPart(makeMesh('tome_top_cover', topCoverGeo, matLeather));
  topCover.position.set(0, L.coverThick * 0.5, coverCenterZ);
  lidOffset.add(topCover);
  topCoverGeo.dispose();

  const frameGeo = makeRecessedPanel(L.bookW * 0.78, 0.016 * S, L.bookD * 0.76, 0.022 * S, 0.009 * S, 0.004 * S, { upAxis: '+y' });
  const coverFrame = markNamedPart(makeMesh('tome_cover_frame', frameGeo, matBrass));
  coverFrame.position.set(0, L.coverThick + 0.004 * S, coverCenterZ);
  lidOffset.add(coverFrame);
  frameGeo.dispose();

  const innerPlateGeo = makeRoundedBox(L.bookW * 0.84, 0.006 * S, L.bookD * 0.82, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const innerPlate = makeMesh('tome_inner_cover_liner', innerPlateGeo, matParchment, false);
  innerPlate.position.set(0, 0.002 * S, coverCenterZ);
  lidOffset.add(innerPlate);
  innerPlateGeo.dispose();

  mountSurfaceDecal('tome_cover_crest_decal', topCover, matCoverDecal, [L.bookW * 0.70, L.bookD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0085 * S,
    parent: lidOffset
  });

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.012 * S], [0.056 * S, 0.022 * S], [0.044 * S, 0.018 * S], [0, 0.012 * S]
  ], 8));
  const coverBezel = markNamedPart(makeMesh('tome_cover_bezel', bezelGeo, matBrass));
  coverBezel.position.set(0, L.coverThick + 0.002 * S, coverCenterZ);
  lidOffset.add(coverBezel);
  bezelGeo.dispose();

  const rGem = 0.044 * S;
  const coverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  const coverGem = markNamedPart(makeMesh('tome_cover_gem', coverGemGeo, matGem, false));
  coverGem.scale.set(1.0, 0.56, 1.0);
  coverGem.position.set(0, L.coverThick + 0.024 * S, coverCenterZ);
  lidOffset.add(coverGem);
  coverGemGeo.dispose();

  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const topCorner = makeMesh(`tome_top_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      topCorner.position.set(sx * (L.bookW * 0.5 + 0.005 * S), L.coverThick * 0.5 + 0.006 * S, coverCenterZ + sz * (L.bookD * 0.5 + 0.005 * S));
      const yaw = (sx > 0 && sz > 0) ? Math.PI : (sx < 0 && sz > 0) ? -Math.PI * 0.5 : (sx < 0 && sz < 0) ? 0 : Math.PI * 0.5;
      topCorner.rotation.y = yaw;
      lidOffset.add(topCorner);

      const rivet = makeMesh(`tome_cover_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.bookW * 0.5 - 0.018 * S), L.coverThick + 0.012 * S, coverCenterZ + sz * (L.bookD * 0.5 - 0.018 * S));
      lidOffset.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.pageBlockH * 0.58 + L.coverThick, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const claspHasp = markNamedPart(makeMesh('tome_clasp_hasp', haspGeo, matBrass));
  claspHasp.position.set(0, -L.pageBlockH * 0.28 + L.coverThick * 0.45, L.bookD + 0.001 * S);
  lidOffset.add(claspHasp);
  haspGeo.dispose();

  const haspStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const haspStud = makeMesh('tome_clasp_gem', haspStudGeo, matGem, false);
  haspStud.position.set(0, -L.pageBlockH * 0.36, L.bookD + 0.013 * S);
  lidOffset.add(haspStud);
  haspStudGeo.dispose();

  if (hasArcaneSigil) {
    const rRing = 0.118 * S;
    const astroRingGeo = new THREE.TorusGeometry(rRing, 0.009 * S, 10, 28);
    const astroRing = markNamedPart(makeMesh('tome_cover_astrolabe', astroRingGeo, matBrass));
    astroRing.rotation.x = Math.PI * 0.5;
    astroRing.position.set(0, L.coverThick + 0.015 * S, coverCenterZ);
    lidOffset.add(astroRing);
    astroRingGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.046 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
    const miniGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const prong = makeMesh(`tome_sigil_prong_${i + 1}`, prongGeo, matIron);
      prong.position.set(Math.sin(ang) * (rRing * 0.86), L.coverThick + 0.015 * S, coverCenterZ + Math.cos(ang) * (rRing * 0.86));
      prong.rotation.y = ang;
      lidOffset.add(prong);

      const miniGem = makeMesh(`tome_sigil_gem_${i + 1}`, miniGemGeo, matGem, false);
      miniGem.position.set(Math.sin(ang) * rRing, L.coverThick + 0.022 * S, coverCenterZ + Math.cos(ang) * rRing);
      lidOffset.add(miniGem);
    }
    prongGeo.dispose();
    miniGemGeo.dispose();

    const sideStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, 0.064 * S, 0.005 * S, { segments: 1, smoothness: 2.4 }));
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`tome_side_clasp_${sx > 0 ? 'l' : 'r'}`, sideStrapGeo, matIron);
      strap.position.set(sx * (L.bookW * 0.5 + 0.006 * S), L.coverThick * 0.42, coverCenterZ);
      lidOffset.add(strap);
    }
    sideStrapGeo.dispose();

    if (openAmount >= 0.3) {
      const hoverY = L.lidHingeY + Math.min(0.072 * S, (L.bookD * 0.5 * Math.sin(L.openAng)) * 0.46);
      const rCrystal = 0.028 * S;
      const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
      const crystal = markNamedPart(makeMesh('tome_arcane_crystal', crystalGeo, matGem, false));
      crystal.scale.set(0.75, 1.35, 0.75);
      crystal.position.set(0, hoverY, 0.02 * S);
      crystal.userData.allowFloat = true;
      animGroup.add(crystal);
      crystalGeo.dispose();

      const haloGeo = new THREE.TorusGeometry(0.068 * S, 0.005 * S, 8, 24);
      const halo = markNamedPart(makeMesh('tome_arcane_halo', haloGeo, matGem, false));
      halo.rotation.x = Math.PI * 0.5;
      halo.position.set(0, hoverY - 0.012 * S, 0.02 * S);
      halo.userData.allowFloat = true;
      animGroup.add(halo);
      haloGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.lidHingeY + 0.004 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick + 0.024 * S, coverCenterZ], [0, 0, 0], {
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