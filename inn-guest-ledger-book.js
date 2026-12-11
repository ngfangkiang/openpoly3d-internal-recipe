// Asset: inn_guest_ledger_book | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Top-bound leather inn guest ledger on carved oak desk tray with hinged cover, ruled parchment spread, and writing set.

export const meta = {
  id: 'inn_guest_ledger_book',
  name: 'Inn Guest Ledger Book',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'readable_prop', 'customizable_colorway'],
  sceneTags: ['inn', 'tavern', 'ledger', 'book', 'quill', 'inkwell', 'fantasy', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open parchment ledger page surface for room keys, coins, or quest markers',
    top_stack: 'Top center of the hinged leather cover for stacking wax seals or small props',
    slot_1: 'Right desk blotter corner slot for an extra mug, candle, or tavern key'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_leather',
      options: ['hearth_leather', 'royal_burgundy', 'guild_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ledgerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.40,
      max: 0.64,
      step: 0.04
    },
    hasWritingSet: {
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
      label: 'Hearth Inn Ledger',
      values: { colorway: 'hearth_leather', accentColor: '', ledgerWidth: 0.50, hasWritingSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Guild Register',
      values: { colorway: 'guild_emerald', accentColor: '', ledgerWidth: 0.40, hasWritingSet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Folio',
      values: { colorway: 'royal_burgundy', accentColor: '', ledgerWidth: 0.64, hasWritingSet: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Check-In',
      values: { colorway: 'hearth_leather', accentColor: '#FF9E2C', ledgerWidth: 0.52, hasWritingSet: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Burgundy Tome',
      values: { colorway: 'royal_burgundy', accentColor: '#00E5FF', ledgerWidth: 0.56, hasWritingSet: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tavern_room_key_rack',
    'brass_innkeeper_bell',
    'wax_seal_stamp_kit',
    'wooden_tavern_tankard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_leather', 'royal_burgundy', 'guild_emerald'], 'hearth_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ledgerWidth = clamp(options.ledgerWidth, 0.40, 0.64, 0.50);
  const hasWritingSet = options.hasWritingSet !== undefined ? Boolean(options.hasWritingSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ledgerWidth, hasWritingSet, openAmount, nightMode, scale: scaleVal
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
    hearth_leather: { leather: '#6B3E26', wood: '#8C5B34', parchment: '#F3E5C8', brass: '#D4A24C', ribbon: '#B8333D', quill: '#F6F0E4', ink: '#1E2438', gem: '#FF9E2C' },
    royal_burgundy: { leather: '#6E2331', wood: '#5E3B24', parchment: '#F7ECD5', brass: '#E2B659', ribbon: '#2F6FD6', quill: '#FFF5E1', ink: '#1A1C2E', gem: '#FF3B6B' },
    guild_emerald:  { leather: '#28523E', wood: '#7D5432', parchment: '#EFE2C4', brass: '#C9A452', ribbon: '#C93B4B', quill: '#EDE7D9', ink: '#18282A', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_leather;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const bookW = ledgerWidth * S;
  const bookD = 0.38 * S;
  const backCoverH = 0.018 * S;
  const pageH = 0.064 * S;
  const lidThick = 0.020 * S;
  const trayFootH = 0.012 * S;
  const trayH = 0.026 * S;
  const trayTopY = trayFootH + trayH;
  const wingExtraW = hasWritingSet ? 0.21 * S : 0.0;
  const trayW = bookW + 0.09 * S + wingExtraW;
  const trayD = bookD + 0.08 * S;
  const bookX = hasWritingSet ? -wingExtraW * 0.46 : 0.0;
  const bookZ = 0.006 * S;
  const bookBaseY = trayTopY - 0.002 * S;
  const pageW = bookW - 0.030 * S;
  const pageD = bookD - 0.028 * S;
  const pageBaseY = bookBaseY + backCoverH;
  const pageRecessD = 0.012 * S;
  const pageSurfaceY = pageBaseY + pageH - pageRecessD + 0.004 * S;
  const lidHingeY = pageBaseY + pageH;
  const lidHingeZ = bookZ - bookD * 0.5;
  const rSpine = (backCoverH + pageH + lidThick) * 0.54;
  const rInkwell = 0.044 * S;
  const rBell = 0.042 * S;
  const writingCenterX = bookX + bookW * 0.5 + 0.042 * S + rInkwell;
  const inkwellZ = bookZ - 0.072 * S;
  const bellZ = bookZ + 0.082 * S;
  const slotX = hasWritingSet ? writingCenterX : (bookX + bookW * 0.5 + 0.02 * S);

  const L = strictLayout({
    S, smooth, bookW, bookD, backCoverH, pageH, lidThick,
    trayFootH, trayH, trayTopY, wingExtraW, trayW, trayD,
    bookX, bookZ, bookBaseY, pageW, pageD, pageBaseY, pageRecessD, pageSurfaceY,
    lidHingeY, lidHingeZ, rSpine, rInkwell, rBell,
    writingCenterX, inkwellZ, bellZ, slotX, hasWritingSet
  });

  const matLeather = makeMat('mat_ledger_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matWood = makeMat('mat_ledger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matParchment = makeMat('mat_ledger_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.22
  });
  const matBrass = makeMat('mat_ledger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_ledger_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
  });
  const matQuill = makeMat('mat_ledger_quill', 'cloth_accent', {
    color: pal.quill, roughness: 0.62, metalness: 0.02
  });
  const matInk = makeMat('mat_ledger_ink', 'secondary_trim', {
    color: pal.ink, roughness: 0.14, metalness: 0.08
  });
  const matGlass = makeMat('mat_ledger_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGem = makeMat('mat_ledger_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_leather;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_ledger_leather) matByName.mat_ledger_leather.color.set(p.leather);
    if (matByName.mat_ledger_wood) matByName.mat_ledger_wood.color.set(p.wood);
    if (matByName.mat_ledger_parchment) matByName.mat_ledger_parchment.color.set(p.parchment);
    if (matByName.mat_ledger_brass) matByName.mat_ledger_brass.color.set(p.brass);
    if (matByName.mat_ledger_ribbon) matByName.mat_ledger_ribbon.color.set(p.ribbon);
    if (matByName.mat_ledger_quill) matByName.mat_ledger_quill.color.set(p.quill);
    if (matByName.mat_ledger_ink) matByName.mat_ledger_ink.color.set(p.ink);
    if (matByName.mat_ledger_gem) {
      matByName.mat_ledger_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ledger_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_ledger_gem, gHex, 1.35);
    }
  });

  // 1. Carved oak desk blotter plinth & brass feet
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.010 * S, 2, L.smooth, 0.96));
  const trayMesh = markNamedPart(makeMesh('ledger_desk_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.trayFootH + 0.004 * S, 0.052 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), (L.trayFootH + 0.004 * S) * 0.5, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  trayFootGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.04 * S, 0.007 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const [ti, sz] of [[1, -1], [2, 1]]) {
    const rail = makeMesh(`tray_brass_inlay_${ti}`, trimRailGeo, matBrass);
    rail.position.set(0, L.trayTopY + 0.002 * S, sz * (L.trayD * 0.5 - 0.018 * S));
    animGroup.add(rail);
  }
  trimRailGeo.dispose();

  // 2. Lower leather back cover, recessed gilded page block & open parchment spread
  const backCoverGeo = makeRoundedBox(L.bookW, L.backCoverH, L.bookD, 0.007 * S, 2, L.smooth);
  const backCoverMesh = markNamedPart(makeMesh('ledger_back_cover', backCoverGeo, matLeather));
  backCoverMesh.position.set(L.bookX, L.bookBaseY + L.backCoverH * 0.5, L.bookZ);
  animGroup.add(backCoverMesh);
  backCoverGeo.dispose();

  const pageBlockGeo = makeRecessedPanel(L.pageW, L.pageH, L.pageD, 0.018 * S, L.pageRecessD, 0.005 * S, { upAxis: '+y' });
  const pageBlockMesh = markNamedPart(makeMesh('ledger_page_block', pageBlockGeo, matParchment));
  pageBlockMesh.position.set(L.bookX, L.pageBaseY + L.pageH * 0.5, L.bookZ);
  animGroup.add(pageBlockMesh);
  pageBlockGeo.dispose();

  // Gilded page-edge bands around front & sides
  const pageStripFrontGeo = makeRoundedBox(L.pageW + 0.004 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  for (let pi = 0; pi < 3; pi++) {
    const py = L.pageBaseY + L.pageH * (0.24 + pi * 0.25);
    const strip = makeMesh(`page_gild_band_${pi + 1}`, pageStripFrontGeo, matBrass);
    strip.position.set(L.bookX, py, L.bookZ + L.pageD * 0.5 + 0.001 * S);
    animGroup.add(strip);
  }
  pageStripFrontGeo.dispose();

  // Inner ruled parchment page slab seated inside recessed top well
  const openPageW = L.pageW - 0.044 * S;
  const openPageD = L.pageD - 0.044 * S;
  const openPageGeo = makeRoundedBox(openPageW, 0.007 * S, openPageD, 0.002 * S, 1, 2.4);
  const openPageMesh = markNamedPart(makeMesh('ledger_open_page', openPageGeo, matParchment));
  openPageMesh.position.set(L.bookX, L.pageSurfaceY - 0.0035 * S, L.bookZ);
  animGroup.add(openPageMesh);
  openPageGeo.dispose();

  const matPageDecal = makeCanvasDecal('mat_ledger_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E7CA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E6E3A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#C99B5A';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = '#3B2314';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INN GUEST LEDGER', w * 0.5, 76, w - 96);

    ctx2d.strokeStyle = '#7A4F2B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(44, 96);
    ctx2d.lineTo(w - 44, 96);
    ctx2d.stroke();

    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = '#5A3820';
    ctx2d.fillText('GUEST', 54, 126, 160);
    ctx2d.fillText('ROOM', 246, 126, 95);
    ctx2d.fillText('COIN', 366, 126, 90);

    const rows = [
      ['E. Thorne', 'Rm 02', '4 gp'],
      ['M. Vance', 'Rm 05', '6 gp'],
      ['K. Ashwood', 'Rm 07', '3 gp'],
      ['S. Lind', 'Rm 09', '5 gp'],
      ['R. Calder', 'Rm 12', '8 gp']
    ];
    ctx2d.font = 'italic 22px Georgia, serif';
    for (let i = 0; i < rows.length; i++) {
      const ry = 172 + i * 54;
      ctx2d.strokeStyle = 'rgba(130, 92, 54, 0.45)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(44, ry + 12);
      ctx2d.lineTo(w - 44, ry + 12);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B1D14';
      ctx2d.fillText(rows[i][0], 54, ry, 175);
      ctx2d.fillText(rows[i][1], 246, ry, 100);
      ctx2d.fillText(rows[i][2], 366, ry, 90);
    }

    // Crimson wax stamp in lower-right corner
    ctx2d.fillStyle = '#A82632';
    ctx2d.beginPath();
    ctx2d.arc(w - 86, h - 66, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w - 86, h - 66, 17, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02 });

  mountSurfaceDecal('ledger_page_entries', openPageMesh, matPageDecal, [openPageW * 0.94, openPageD * 0.94], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Silk ribbon bookmark draped over front edge with brass aglet tip
  const ribbonX = L.bookX + L.bookW * 0.22;
  const ribbonGeo = makeTaperedTube([
    [ribbonX, L.pageSurfaceY + 0.002 * S, L.bookZ + L.pageD * 0.16],
    [ribbonX + 0.006 * S, L.pageSurfaceY + 0.004 * S, L.bookZ + L.pageD * 0.46],
    [ribbonX + 0.012 * S, L.pageBaseY + L.pageH * 0.48, L.bookZ + L.bookD * 0.51],
    [ribbonX + 0.016 * S, L.trayTopY + 0.006 * S, L.bookZ + L.bookD * 0.545]
  ], 0.011 * S, 12, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] });
  const ribbonMesh = markNamedPart(makeMesh('ledger_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const ribbonTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  const ribbonTip = makeMesh('ledger_bookmark_tip', ribbonTipGeo, matBrass);
  ribbonTip.position.set(ribbonX + 0.016 * S, L.trayTopY + 0.006 * S, L.bookZ + L.bookD * 0.552);
  animGroup.add(ribbonTip);
  ribbonTipGeo.dispose();

  // 3. Sculpted Rear Spine (-Z), Raised Spine Ribs & Brass Hinge Knuckles (Back-3/4 Hero Detail)
  const spineGeo = makeLatheProfile([
    [0, -L.bookW * 0.5],
    [L.rSpine * 0.88, -L.bookW * 0.5],
    [L.rSpine, -L.bookW * 0.46],
    [L.rSpine, L.bookW * 0.46],
    [L.rSpine * 0.88, L.bookW * 0.5],
    [0, L.bookW * 0.5]
  ], 14, [1.0, 1.0, 0.62]);
  const spineMesh = markNamedPart(makeMesh('ledger_spine', spineGeo, matLeather));
  spineMesh.rotation.z = -Math.PI * 0.5;
  spineMesh.position.set(L.bookX, L.bookBaseY + (L.backCoverH + L.pageH + L.lidThick) * 0.48, L.lidHingeZ + 0.008 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = makeLatheProfile([
    [0, -0.009 * S],
    [L.rSpine * 1.12, -0.008 * S],
    [L.rSpine * 1.16, 0],
    [L.rSpine * 1.12, 0.008 * S],
    [0, 0.009 * S]
  ], 12, [1.0, 1.0, 0.66]);
  for (let ri = 0; ri < 5; ri++) {
    const rx = L.bookX + (-0.38 + ri * 0.19) * L.bookW;
    const rib = makeMesh(`ledger_spine_rib_${ri + 1}`, ribGeo, matBrass);
    rib.rotation.z = -Math.PI * 0.5;
    rib.position.set(rx, L.bookBaseY + (L.backCoverH + L.pageH + L.lidThick) * 0.48, L.lidHingeZ + 0.007 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [ki, sx] of [[1, -1], [2, 1]]) {
    const knuckle = makeMesh(`ledger_hinge_knuckle_${ki}`, knuckleGeo, matBrass);
    knuckle.position.set(L.bookX + sx * L.bookW * 0.28, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Front brass clasp escutcheon & glowing wax-seal gem on lower book front (+Z)
  const claspBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.026 * S], [0.036 * S, 0.026 * S], [0.028 * S, -0.024 * S], [0, -0.036 * S], [-0.028 * S, -0.024 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspBase = markNamedPart(makeMesh('ledger_clasp_plate', claspBaseGeo, matBrass));
  claspBase.position.set(L.bookX, L.pageBaseY + L.pageH * 0.52, L.bookZ + L.bookD * 0.5 + 0.002 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const claspGem = markNamedPart(makeMesh('ledger_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(L.bookX, L.pageBaseY + L.pageH * 0.52, L.bookZ + L.bookD * 0.5 + 0.013 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // 4. Hinged Top Leather Cover (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bookX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const coverGeo = makeRecessedPanel(L.bookW, L.lidThick, L.bookD, 0.034 * S, 0.005 * S, 0.006 * S, { upAxis: '+y' });
  const coverMesh = markNamedPart(makeMesh('ledger_front_cover', coverGeo, matLeather));
  coverMesh.position.set(0, L.lidThick * 0.5, L.bookD * 0.5);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  // Inner parchment endpaper lining on underside of hinged cover
  const endpaperGeo = makeRoundedBox(L.pageW - 0.02 * S, 0.004 * S, L.pageD - 0.02 * S, 0.001 * S, 1, 2.2);
  const endpaper = makeMesh('ledger_cover_endpaper', endpaperGeo, matParchment);
  endpaper.position.set(0, 0.0025 * S, L.bookD * 0.5);
  lidOffset.add(endpaper);
  endpaperGeo.dispose();

  // Embossed leather title plaque & gold-foil cover decal on top (+Y) of hinged cover
  const coverPlaqueW = L.bookW * 0.68;
  const coverPlaqueD = L.bookD * 0.58;
  const coverPlaqueGeo = makeRoundedBox(coverPlaqueW, 0.006 * S, coverPlaqueD, 0.003 * S, 1, 2.5);
  const coverPlaque = markNamedPart(makeMesh('ledger_cover_plaque', coverPlaqueGeo, matLeather));
  coverPlaque.position.set(0, L.lidThick - 0.001 * S, L.bookD * 0.5);
  lidOffset.add(coverPlaque);
  coverPlaqueGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_ledger_cover_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    // Ornate diamond emblem
    ctx2d.fillStyle = '#E2B659';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 62);
    ctx2d.lineTo(w * 0.5 + 24, 88);
    ctx2d.lineTo(w * 0.5, 114);
    ctx2d.lineTo(w * 0.5 - 24, 88);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#F8DC94';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GUEST LEDGER', w * 0.5, 182, w - 108);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'italic 26px Georgia, serif';
    ctx2d.fillText('The Golden Hearth Inn', w * 0.5, 228, w - 116);

    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(96, 256);
    ctx2d.lineTo(w - 96, 256);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8C678';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('VOL. IV', w * 0.5, 294, w - 160);
  }, { width: 512, height: 340, roughness: 0.42, metalness: 0.32 });

  mountSurfaceDecal('ledger_cover_title', coverPlaque, matCoverDecal, [coverPlaqueW * 0.94, coverPlaqueD * 0.92], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 4 chunky brass corner guards + domed rivets on hinged cover
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.lidThick + 0.008 * S, 0.056 * S, 0.007 * S, 1, 2.8));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.bookW * 0.5 - 0.022 * S);
      const cz = L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.022 * S);
      const guard = makeMesh(`cover_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      guard.position.set(cx, L.lidThick * 0.5 + 0.001 * S, cz);
      lidOffset.add(guard);

      const rivet = makeMesh(`cover_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(cx - sx * 0.008 * S, L.lidThick + 0.006 * S, cz - sz * 0.008 * S);
      lidOffset.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Hinged cover brass front hasp strap
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const haspMesh = markNamedPart(makeMesh('ledger_cover_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.006 * S, L.bookD + 0.006 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // 5. Optional Innkeeper's Writing Set (Glass Inkwell, Feather Quill & Brass Call Bell)
  if (L.hasWritingSet) {
    // Faceted glass inkwell (closed watertight lathe) + dark ink core + brass neck collar
    const inkwellGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rInkwell * 0.88, 0],
      [L.rInkwell, 0.012 * S],
      [L.rInkwell * 0.94, 0.056 * S],
      [L.rInkwell * 0.44, 0.072 * S],
      [L.rInkwell * 0.48, 0.092 * S],
      [L.rInkwell * 0.36, 0.092 * S],
      [0, 0.088 * S]
    ], 12);
    const inkwellGlass = markNamedPart(makeMesh('ledger_inkwell_glass', inkwellGlassGeo, matGlass, false));
    inkwellGlass.position.set(L.writingCenterX, L.trayTopY - 0.002 * S, L.inkwellZ);
    animGroup.add(inkwellGlass);
    inkwellGlassGeo.dispose();

    const inkCoreGeo = makeLatheProfile([
      [0, 0.006 * S],
      [L.rInkwell * 0.76, 0.006 * S],
      [L.rInkwell * 0.80, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const inkCore = makeMesh('ledger_ink_liquid', inkCoreGeo, matInk);
    inkCore.position.set(L.writingCenterX, L.trayTopY - 0.002 * S, L.inkwellZ);
    animGroup.add(inkCore);
    inkCoreGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0.068 * S],
      [L.rInkwell * 0.54, 0.068 * S],
      [L.rInkwell * 0.58, 0.088 * S],
      [L.rInkwell * 0.42, 0.096 * S],
      [0, 0.092 * S]
    ], 12);
    const collar = makeMesh('ledger_inkwell_collar', collarGeo, matBrass);
    collar.position.set(L.writingCenterX, L.trayTopY - 0.002 * S, L.inkwellZ);
    animGroup.add(collar);
    collarGeo.dispose();

    // Feather quill pen rising cleanly from inkwell
    const quillTilt = 0.04 * (rand() - 0.5);
    const quillShaftGeo = makeTaperedTube([
      [L.writingCenterX, L.trayTopY + 0.032 * S, L.inkwellZ],
      [L.writingCenterX + 0.022 * S, L.trayTopY + 0.14 * S, L.inkwellZ - 0.016 * S],
      [L.writingCenterX + 0.058 * S, L.trayTopY + 0.27 * S, L.inkwellZ - 0.042 * S]
    ], [0.003 * S, 0.0055 * S, 0.0025 * S], 12, 6);
    const quillShaft = markNamedPart(makeMesh('ledger_quill_shaft', quillShaftGeo, matBrass));
    animGroup.add(quillShaft);
    quillShaftGeo.dispose();

    const featherGeo = makeFeatherGeo(0.20 * S, 0.062 * S, 0.007 * S, {
      droop: 0.022 * S, curveX: 0.014 * S, side: 'r', style: 'avian_organic'
    });
    const quillVane = markNamedPart(makeMesh('ledger_quill_feather', featherGeo, matQuill));
    quillVane.position.set(L.writingCenterX + 0.016 * S, L.trayTopY + 0.115 * S, L.inkwellZ - 0.010 * S);
    quillVane.rotation.set(-1.32 + quillTilt, 0.35, -0.22);
    animGroup.add(quillVane);
    featherGeo.dispose();

    // Miniature turned brass innkeeper's call bell on front-right of tray
    const bellBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBell * 1.08, 0],
      [L.rBell * 1.02, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const bellBase = makeMesh('ledger_bell_base', bellBaseGeo, matWood);
    bellBase.position.set(L.writingCenterX, L.trayTopY - 0.002 * S, L.bellZ);
    animGroup.add(bellBase);
    bellBaseGeo.dispose();

    const bellDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.010 * S],
      [L.rBell * 0.96, 0.010 * S],
      [L.rBell * 0.90, 0.028 * S],
      [L.rBell * 0.62, 0.046 * S],
      [L.rBell * 0.18, 0.054 * S],
      [L.rBell * 0.16, 0.064 * S],
      [L.rBell * 0.28, 0.068 * S],
      [0, 0.072 * S]
    ], 16));
    const bellDome = markNamedPart(makeMesh('ledger_call_bell', bellDomeGeo, matBrass));
    bellDome.position.set(L.writingCenterX, L.trayTopY - 0.002 * S, L.bellZ);
    animGroup.add(bellDome);
    bellDomeGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.bookX, L.pageSurfaceY + 0.004 * S, L.bookZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.slotX, L.trayTopY + 0.002 * S, L.bookZ + 0.13 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ledger_desk',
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