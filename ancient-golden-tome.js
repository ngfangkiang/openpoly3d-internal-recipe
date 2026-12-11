// Asset: ancient_golden_tome | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged golden grimoire with gilded page block, ribbed leather spine, brass clasps, illuminated page decal, and toggleable floating arcane sigil.
export const meta = {
  id: 'ancient_golden_tome',
  name: 'Ancient Golden Tome',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'lore_readable'],
  sceneTags: ['dungeon', 'tome', 'grimoire', 'golden', 'ancient', 'magic', 'book', 'relic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open page spread center for floating arcane glyphs or small relic pickups',
    top_stack: 'Top center of front cover for stacking candles, crystals, or seals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_gold',
      options: ['sun_gold', 'obsidian_gilt', 'ivory_celestial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tomeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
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
      label: 'Sun Gold Grimoire',
      values: { colorway: 'sun_gold', accentColor: '', tomeWidth: 0.56, hasArcaneSigil: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Celestial Codex',
      values: { colorway: 'ivory_celestial', accentColor: '', tomeWidth: 0.42, hasArcaneSigil: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Illuminated Archive',
      values: { colorway: 'sun_gold', accentColor: '', tomeWidth: 0.74, hasArcaneSigil: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Obsidian Tome',
      values: { colorway: 'obsidian_gilt', accentColor: '#00E5FF', tomeWidth: 0.60, hasArcaneSigil: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sealed Scholar Ledger',
      values: { colorway: 'obsidian_gilt', accentColor: '#FF9E2C', tomeWidth: 0.68, hasArcaneSigil: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_lectern_stand',
    'gilded_wax_seal_kit',
    'floating_rune_candle',
    'velvet_relic_cushion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_gold', 'obsidian_gilt', 'ivory_celestial'], 'sun_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tomeWidth = clamp(options.tomeWidth, 0.42, 0.74, 0.56);
  const hasArcaneSigil = options.hasArcaneSigil !== undefined ? Boolean(options.hasArcaneSigil) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tomeWidth, hasArcaneSigil, openAmount, nightMode, scale: scaleVal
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
    sun_gold:        { leather: '#7A232E', gold: '#E5B44A', bronze: '#8C6234', parchment: '#F3E5C8', gilt: '#D4A24C', ribbon: '#B8293D', gem: '#FF9E2C' },
    obsidian_gilt:   { leather: '#282C36', gold: '#D9A742', bronze: '#52493D', parchment: '#E8DEC6', gilt: '#C7963A', ribbon: '#2F6FD6', gem: '#00E5FF' },
    ivory_celestial: { leather: '#DED4C3', gold: '#ECC258', bronze: '#9E7D47', parchment: '#FAF3E3', gilt: '#DFB14F', ribbon: '#C93B4B', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const coverW = tomeWidth * S;
  const coverD = Math.max(0.36 * S, coverW * 0.76);
  const footH = 0.022 * S;
  const backThick = 0.026 * S;
  const frontThick = 0.028 * S;
  const pageH = 0.098 * S;
  const pageW = coverW - 0.044 * S;
  const pageD = coverD - 0.034 * S;
  const pageBotY = footH + backThick;
  const pageTopY = pageBotY + pageH;
  const lidHingeY = pageTopY + frontThick * 0.5 + 0.002 * S;
  const lidHingeZ = -coverD * 0.5;
  const rSpine = (pageH + backThick + frontThick) * 0.52;
  const rMedallion = Math.min(coverW, coverD) * 0.22;
  const rGem = rMedallion * 0.44;
  const rRivet = 0.0085 * S;
  const rKnuckle = 0.015 * S;
  const rSigilRing = rMedallion * 1.18;

  const L = strictLayout({
    S, coverW, coverD, footH, backThick, frontThick,
    pageH, pageW, pageD, pageBotY, pageTopY,
    lidHingeY, lidHingeZ, rSpine, rMedallion, rGem, rRivet, rKnuckle, rSigilRing
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matLeather = makeMat('mat_tome_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.35
  });
  const matGold = makeMat('mat_tome_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_tome_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matParchment = makeMat('mat_tome_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.22
  });
  const matGiltEdge = makeMat('mat_tome_gilt_edge', 'metal_hardware', {
    color: pal.gilt, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRibbon = makeMat('mat_tome_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.25
  });
  const matGem = makeMat('mat_tome_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tome_leather) matByName.mat_tome_leather.color.set(p.leather);
    if (matByName.mat_tome_gold) matByName.mat_tome_gold.color.set(p.gold);
    if (matByName.mat_tome_bronze) matByName.mat_tome_bronze.color.set(p.bronze);
    if (matByName.mat_tome_parchment) matByName.mat_tome_parchment.color.set(p.parchment);
    if (matByName.mat_tome_gilt_edge) matByName.mat_tome_gilt_edge.color.set(p.gilt);
    if (matByName.mat_tome_ribbon) matByName.mat_tome_ribbon.color.set(p.ribbon);
    if (matByName.mat_tome_gem) {
      matByName.mat_tome_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tome_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_tome_gem, gHex, 1.45);
    }
  });

  // Back cover board and four sculpted corner brass bosses
  const backCoverGeo = makeRoundedBox(L.coverW, L.backThick, L.coverD, 0.010 * S, 2, smoothVal);
  const backCover = markNamedPart(makeMesh('tome_back_cover', backCoverGeo, matLeather));
  backCover.position.set(0, L.footH + L.backThick * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH + 0.006 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tome_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBronze);
      foot.position.set(
        sx * (L.coverW * 0.5 - 0.044 * S),
        L.footH * 0.5 + 0.002 * S,
        sz * (L.coverD * 0.5 - 0.044 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Gilded page block with stepped striation bands
  const pageBlockGeo = makeRoundedBox(L.pageW, L.pageH + 0.006 * S, L.pageD, 0.008 * S, 2, 2.6);
  const pageBlock = markNamedPart(makeMesh('tome_page_block', pageBlockGeo, matParchment));
  pageBlock.position.set(0, L.pageBotY + L.pageH * 0.5 - 0.002 * S, 0.006 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  const pageTrimGeo = makeRoundedBox(L.pageW + 0.006 * S, 0.012 * S, L.pageD + 0.006 * S, 0.004 * S, 1, 2.8);
  for (const [idx, yFrac] of [[1, 0.28], [2, 0.68]]) {
    const band = makeMesh(`tome_page_gilt_band_${idx}`, pageTrimGeo, matGiltEdge);
    band.position.set(0, L.pageBotY + L.pageH * yFrac, 0.006 * S);
    animGroup.add(band);
  }
  pageTrimGeo.dispose();

  // Illuminated manuscript page spread decal on top of page block
  const matPageDecal = makeCanvasDecal('mat_tome_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C48F2D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#8C2D38';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    // Center fold shadow
    const grad = ctx2d.createLinearGradient(w * 0.46, 0, w * 0.54, 0);
    grad.addColorStop(0, 'rgba(90,60,30,0)');
    grad.addColorStop(0.5, 'rgba(90,60,30,0.22)');
    grad.addColorStop(1, 'rgba(90,60,30,0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(w * 0.45, 24, w * 0.10, h - 48);

    // Left page arcane astrolabe circle
    const lx = w * 0.26;
    const cy = h * 0.50;
    ctx2d.strokeStyle = '#B88328';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(lx, cy, 74, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(lx, cy, 48, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(lx + Math.cos(a) * 20, cy + Math.sin(a) * 20);
      ctx2d.lineTo(lx + Math.cos(a) * 74, cy + Math.sin(a) * 74);
      ctx2d.stroke();
    }

    // Right page illuminated text lines and header
    ctx2d.fillStyle = '#8C2D38';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CODEX AUREUS', w * 0.74, 78, w * 0.36);

    ctx2d.fillStyle = '#4A3623';
    for (let row = 0; row < 8; row++) {
      const yPos = 112 + row * 28;
      const lineW = row === 7 ? w * 0.22 : w * 0.32;
      ctx2d.fillRect(w * 0.58, yPos, lineW, 7);
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.74, h - 62, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 384, roughness: 0.78, metalness: 0.08, transparent: false });

  mountSurfaceDecal('tome_page_spread_decal', pageBlock, matPageDecal, [L.pageW * 0.90, L.pageD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Draped silk bookmark ribbon emerging from front page edge
  const ribbonPts = [
    [L.coverW * 0.14, L.pageBotY + L.pageH * 0.56, L.pageD * 0.36],
    [L.coverW * 0.14, L.pageBotY + L.pageH * 0.52, L.coverD * 0.5 + 0.012 * S],
    [L.coverW * 0.15, L.footH + L.backThick * 0.8, L.coverD * 0.5 + 0.044 * S],
    [L.coverW * 0.17, 0.010 * S, L.coverD * 0.5 + 0.095 * S],
    [L.coverW * 0.18, 0.008 * S, L.coverD * 0.5 + 0.145 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, [0.022 * S, 0.022 * S, 0.023 * S, 0.024 * S, 0.020 * S], 14, 6, {
    profile: 'ribbon',
    aspect: 0.22,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const ribbonMesh = markNamedPart(makeMesh('tome_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const tasselGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const tasselMesh = makeMesh('tome_bookmark_tassel', tasselGeo, matGold);
  tasselMesh.scale.set(0.85, 0.55, 1.35);
  tasselMesh.position.set(L.coverW * 0.18, 0.012 * S, L.coverD * 0.5 + 0.156 * S);
  animGroup.add(tasselMesh);
  tasselGeo.dispose();

  // Rear ribbed spine assembly along -Z for full 360-degree back_34 polish
  const spineGeo = new THREE.CylinderGeometry(L.rSpine, L.rSpine, L.coverW - 0.012 * S, 16, 1, false, Math.PI, Math.PI);
  spineGeo.rotateZ(Math.PI * 0.5);
  const spineMesh = markNamedPart(makeMesh('tome_spine_body', spineGeo, matLeather));
  spineMesh.position.set(0, L.pageBotY + L.pageH * 0.5, L.lidHingeZ + 0.012 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const spineRibGeo = new THREE.TorusGeometry(L.rSpine + 0.005 * S, 0.010 * S, 8, 16, Math.PI);
  for (let i = 0; i < 5; i++) {
    const frac = -0.38 + i * 0.19;
    const rib = makeMesh(`tome_spine_rib_${i + 1}`, spineRibGeo, matGold);
    rib.rotation.y = -Math.PI * 0.5;
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(L.coverW * frac, L.pageBotY + L.pageH * 0.5, L.lidHingeZ + 0.012 * S);
    animGroup.add(rib);
  }
  spineRibGeo.dispose();

  // Twin rear brass hinge knuckles bridging spine and front cover
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.068 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`tome_hinge_knuckle_${side}`, knuckleGeo, matBronze);
    knuckle.position.set(sx * L.coverW * 0.28, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Lower front clasp catch mounted on back cover front rim (+Z)
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.036 * S, -0.022 * S], [0, -0.034 * S], [-0.036 * S, -0.022 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspCatch = markNamedPart(makeMesh('tome_clasp_catch', catchGeo, matGold));
  claspCatch.position.set(0, L.pageBotY + L.pageH * 0.26, L.coverD * 0.5 + 0.006 * S);
  animGroup.add(claspCatch);
  catchGeo.dispose();

  // Hinged front cover pivot at upper-rear rim (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const frontCoverGeo = makeRecessedPanel(
    L.coverW, L.frontThick, L.coverD,
    0.042 * S, L.frontThick * 0.34, 0.008 * S,
    { upAxis: '+y' }
  );
  const frontCover = markNamedPart(makeMesh('tome_front_cover', frontCoverGeo, matLeather));
  frontCover.position.set(0, 0, L.coverD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  // Raised golden filigree border frame stepped cleanly above front cover
  const borderGeo = makeRecessedPanel(
    L.coverW - 0.056 * S, 0.010 * S, L.coverD - 0.056 * S,
    0.018 * S, 0.008 * S, 0.003 * S,
    { upAxis: '+y' }
  );
  const borderFrame = makeMesh('tome_cover_gold_border', borderGeo, matGold);
  borderFrame.position.set(0, L.frontThick * 0.5 + 0.003 * S, L.coverD * 0.5);
  lidOffset.add(borderFrame);
  borderGeo.dispose();

  // Four ornate chamfered golden corner guards + domed rivets on front cover
  const cornerPts = [
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S],
    [0.032 * S, 0.032 * S], [0.032 * S, 0.095 * S], [0, 0.095 * S]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cornerPts, 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const cornerConfigs = [
    ['fl', -1,  1,  0],
    ['fr',  1,  1, -Math.PI * 0.5],
    ['br',  1, -1,  Math.PI],
    ['bl', -1, -1,  Math.PI * 0.5]
  ];
  for (const [tag, sx, sz, ry] of cornerConfigs) {
    const guard = makeMesh(`tome_cover_corner_${tag}`, cornerGeo, matGold);
    guard.rotation.y = ry;
    guard.position.set(
      sx * (L.coverW * 0.5 + 0.004 * S),
      L.frontThick * 0.5 + 0.005 * S,
      L.coverD * 0.5 + sz * (L.coverD * 0.5 + 0.004 * S)
    );
    lidOffset.add(guard);

    const rivet = makeMesh(`tome_cover_rivet_${tag}`, rivetGeo, matBronze);
    rivet.position.set(
      sx * (L.coverW * 0.5 - 0.022 * S),
      L.frontThick * 0.5 + 0.014 * S,
      L.coverD * 0.5 + sz * (L.coverD * 0.5 - 0.022 * S)
    );
    lidOffset.add(rivet);
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Central octagonal golden sun medallion bezel + faceted arcane focal gem
  const medPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    medPts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const medallion = markNamedPart(makeMesh('tome_cover_medallion', medGeo, matGold));
  medallion.position.set(0, L.frontThick * 0.5 + 0.008 * S, L.coverD * 0.5);
  lidOffset.add(medallion);
  medGeo.dispose();

  const coverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coverGem = markNamedPart(makeMesh('tome_cover_gem', coverGemGeo, matGem, false));
  coverGem.scale.set(1.0, 0.55, 1.0);
  coverGem.position.set(0, L.frontThick * 0.5 + 0.024 * S, L.coverD * 0.5);
  lidOffset.add(coverGem);
  coverGemGeo.dispose();

  // Front hinged brass clasp hasp overhanging the front rim (+Z)
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const claspHasp = markNamedPart(makeMesh('tome_clasp_hasp', haspGeo, matGold));
  claspHasp.position.set(0, -0.032 * S, L.coverD + 0.010 * S);
  lidOffset.add(claspHasp);
  haspGeo.dispose();

  // Structure knob: toggleable arcane sigil filigree, twin side clasps, and levitating core_pivot
  if (hasArcaneSigil) {
    const sideStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.034 * S, 0.006 * S, 1, 2.8));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const strap = makeMesh(`tome_side_clasp_${side}`, sideStrapGeo, matBronze);
      strap.position.set(sx * (L.coverW * 0.5 + 0.006 * S), -0.026 * S, L.coverD * 0.5);
      lidOffset.add(strap);
    }
    sideStrapGeo.dispose();

    const arcGeo = new THREE.TorusGeometry(L.rMedallion * 1.28, 0.007 * S, 8, 16, Math.PI * 0.65);
    for (const [side, rotY] of [['l', Math.PI * 0.18], ['r', Math.PI * 1.18]]) {
      const arc = makeMesh(`tome_filigree_arc_${side}`, arcGeo, matGold);
      arc.rotation.x = Math.PI * 0.5;
      arc.rotation.z = rotY;
      arc.position.set(0, L.frontThick * 0.5 + 0.010 * S, L.coverD * 0.5);
      lidOffset.add(arc);
    }
    arcGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (const [si, ax, az] of [[1, 0, -1], [2, 0, 1], [3, -1, 0], [4, 1, 0]]) {
      const stud = makeMesh(`tome_cardinal_stud_${si}`, studGeo, matGold);
      stud.scale.set(1.0, 0.6, 1.0);
      stud.position.set(
        ax * (L.rMedallion * 1.32),
        L.frontThick * 0.5 + 0.012 * S,
        L.coverD * 0.5 + az * (L.rMedallion * 1.15)
      );
      lidOffset.add(stud);
    }
    studGeo.dispose();

    // Levitating arcane energy core registered as core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.frontThick * 0.5 + 0.072 * S, L.coverD * 0.5], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));

    const sigilRingGeo = new THREE.TorusGeometry(L.rSigilRing, 0.0065 * S, 8, 24);
    const sigilRing = markNamedPart(makeMesh('tome_arcane_ring', sigilRingGeo, matGold, false));
    sigilRing.rotation.x = Math.PI * 0.5;
    sigilRing.userData.allowFloat = true;
    corePivot.add(sigilRing);
    sigilRingGeo.dispose();

    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const prism = makeMesh('tome_arcane_prism', prismGeo, matGem, false);
    prism.scale.set(0.8, 1.45, 0.8);
    prism.userData.allowFloat = true;
    corePivot.add(prism);
    prismGeo.dispose();

    const pipGeo = new THREE.OctahedronGeometry(0.009 * S, 0);
    for (const [pi, sx] of [[1, -1], [2, 1]]) {
      const pip = makeMesh(`tome_arcane_pip_${pi}`, pipGeo, matGem, false);
      pip.position.set(sx * L.rSigilRing, 0, 0);
      pip.userData.allowFloat = true;
      corePivot.add(pip);
    }
    pipGeo.dispose();
  }

  // Standard sockets & analytical box collider
  addSocket('interior_socket', animGroup, [0, L.pageTopY + 0.018 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.frontThick * 0.5 + 0.028 * S, L.coverD * 0.5], [0, 0, 0], {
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