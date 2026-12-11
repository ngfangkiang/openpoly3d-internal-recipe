// Asset: leather_bound_grimoire | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'leather_bound_grimoire',
  name: 'Leather-Bound Grimoire',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'arcane_tome', 'customizable_colorway'],
  sceneTags: ['dungeon', 'grimoire', 'spellbook', 'tome', 'magic', 'leather', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open parchment spread center for arcane spell effects, quills, or floating sigils',
    top_stack: 'Top center of closed front cover for stacking candles, crystals, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_arcane',
      options: ['crimson_arcane', 'obsidian_necro', 'emerald_eldritch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tomeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.13,
      min: 0.09,
      max: 0.19,
      step: 0.01
    },
    hasLockClasp: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Arcane Grimoire',
      values: { colorway: 'crimson_arcane', accentColor: '', tomeThickness: 0.13, hasLockClasp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Field Spellbook',
      values: { colorway: 'emerald_eldritch', accentColor: '', tomeThickness: 0.09, hasLockClasp: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Archmage Tome',
      values: { colorway: 'crimson_arcane', accentColor: '', tomeThickness: 0.19, hasLockClasp: true, openAmount: 0.5, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Awakened Necro Codex',
      values: { colorway: 'obsidian_necro', accentColor: '#00E5FF', tomeThickness: 0.15, hasLockClasp: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unclasped Ritual Codex',
      values: { colorway: 'obsidian_necro', accentColor: '#FF9E2C', tomeThickness: 0.12, hasLockClasp: false, openAmount: 0.4, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'arcane_wooden_lectern',
    'brass_wax_candle_cluster',
    'feather_inkwell_set',
    'glowing_rune_crystal_orb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_arcane', 'obsidian_necro', 'emerald_eldritch'], 'crimson_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tomeThickness = clamp(options.tomeThickness, 0.09, 0.19, 0.13);
  const hasLockClasp = options.hasLockClasp !== undefined ? Boolean(options.hasLockClasp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, tomeThickness, hasLockClasp, openAmount, nightMode, scale: scaleVal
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
    crimson_arcane:   { leather: '#6A2328', trim: '#44161A', parchment: '#EFE3C8', brass: '#D4A24C', iron: '#3A414A', ribbon: '#A61F33', gem: '#FF3B6B' },
    obsidian_necro:   { leather: '#2E2B36', trim: '#1E1B24', parchment: '#E5DCC5', brass: '#A9B2BE', iron: '#282E36', ribbon: '#5E2B7A', gem: '#00E5FF' },
    emerald_eldritch: { leather: '#234C38', trim: '#183326', parchment: '#F0E6CE', brass: '#CFA34E', iron: '#353F3B', ribbon: '#8C2D3C', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_arcane;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = 0.44 * S;
  const bookD = 0.56 * S;
  const coverT = 0.024 * S;
  const pageH = tomeThickness * S;
  const pageW = bookW - 0.044 * S;
  const pageD = bookD - 0.036 * S;
  const totalH = coverT * 2 + pageH;
  const backCoverY = coverT * 0.5;
  const pageBlockY = coverT + pageH * 0.5;
  const hingeY = coverT + pageH + coverT * 0.5;
  const hingeZ = -bookD * 0.5;
  const rSpine = totalH * 0.52;
  const rRivet = 0.0075 * S;
  const rGem = 0.036 * S;
  const rMedallion = 0.088 * S;
  const L = strictLayout({
    S, bookW, bookD, coverT, pageH, pageW, pageD, totalH,
    backCoverY, pageBlockY, hingeY, hingeZ,
    rSpine, rRivet, rGem, rMedallion, hasLockClasp
  });

  const matLeather = makeMat('mat_grimoire_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matLeatherTrim = makeMat('mat_grimoire_leather_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matParchment = makeMat('mat_grimoire_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_grimoire_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_grimoire_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRibbon = makeMat('mat_grimoire_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_grimoire_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRuneGlow = makeMat('mat_grimoire_rune_glow', 'emissive_core', {
    color: gemHex, roughness: 0.18, metalness: 0.22,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.20 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_arcane;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
    if (matByName.mat_grimoire_leather_trim) matByName.mat_grimoire_leather_trim.color.set(p.trim);
    if (matByName.mat_grimoire_parchment) matByName.mat_grimoire_parchment.color.set(p.parchment);
    if (matByName.mat_grimoire_brass) matByName.mat_grimoire_brass.color.set(p.brass);
    if (matByName.mat_grimoire_iron) matByName.mat_grimoire_iron.color.set(p.iron);
    if (matByName.mat_grimoire_ribbon) matByName.mat_grimoire_ribbon.color.set(p.ribbon);
    if (matByName.mat_grimoire_gem) {
      matByName.mat_grimoire_gem.color.set(gHex);
      setDayEmissive(matByName.mat_grimoire_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_grimoire_gem, gHex, 1.45);
    }
    if (matByName.mat_grimoire_rune_glow) {
      matByName.mat_grimoire_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grimoire_rune_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_grimoire_rune_glow, gHex, 1.20);
    }
  });

  // Back cover board
  const backCoverGeo = makeRoundedBox(L.bookW, L.coverT, L.bookD, 0.008 * S, 2, roleProfile.smoothness);
  const backCoverMesh = markNamedPart(makeMesh('grimoire_back_cover', backCoverGeo, matLeather));
  backCoverMesh.position.set(0, L.backCoverY, 0);
  animGroup.add(backCoverMesh);
  backCoverGeo.dispose();

  // Curved leather spine along rear -Z edge (extruded along X)
  const spinePts = [];
  const spineSteps = 10;
  for (let i = 0; i <= spineSteps; i++) {
    const a = -Math.PI * 0.5 + (i / spineSteps) * Math.PI;
    const u = -Math.cos(a) * L.rSpine * 0.55;
    const v = Math.sin(a) * (L.totalH * 0.5);
    spinePts.push([u, v]);
  }
  spinePts.push([0.018 * S, L.totalH * 0.5]);
  spinePts.push([0.018 * S, -L.totalH * 0.5]);
  const spineGeo = makeBeveledExtrude(spinePts, L.bookW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  });
  const spineMesh = markNamedPart(makeMesh('grimoire_spine', spineGeo, matLeatherTrim));
  spineMesh.position.set(0, L.totalH * 0.5, L.hingeZ);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 5 raised spine binding ribs wrapping around the curved spine
  const ribArcPts = [];
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI * 0.44 + (i / 8) * (Math.PI * 0.88);
    const rz = L.hingeZ - Math.cos(a) * (L.rSpine * 0.55 + 0.005 * S);
    const ry = L.totalH * 0.5 + Math.sin(a) * (L.totalH * 0.5 + 0.003 * S);
    ribArcPts.push([0, ry, rz]);
  }
  const ribGeo = makeTaperedTube(ribArcPts, 0.011 * S, 12, 8, {
    profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, -1]
  });
  for (let i = 0; i < 5; i++) {
    const rx = (-0.38 + i * 0.19) * L.bookW;
    const rib = makeMesh(`grimoire_spine_rib_${i + 1}`, ribGeo, i === 0 || i === 4 ? matBrass : matLeather);
    rib.position.set(rx, 0, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Rear brass hinge knuckles bridging spine to cover hinge line
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  for (const [tag, hx] of [['l', L.bookW * 0.28], ['r', -L.bookW * 0.28]]) {
    const knuckle = makeMesh(`grimoire_hinge_${tag}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.hingeY, L.hingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Sculpted parchment page block with stepped signature relief layers
  const pageBlockGeo = makeRoundedBox(L.pageW, L.pageH, L.pageD, 0.006 * S, 2, 2.3);
  const pageBlockMesh = markNamedPart(makeMesh('grimoire_page_block', pageBlockGeo, matParchment));
  pageBlockMesh.position.set(0, L.pageBlockY, 0.006 * S);
  animGroup.add(pageBlockMesh);
  pageBlockGeo.dispose();

  for (let s = 0; s < 3; s++) {
    const frac = (s + 1) / 4;
    const inset = (s % 2 === 0 ? 0.003 : -0.002) * S;
    const sigGeo = makeRoundedBox(L.pageW + inset, 0.008 * S, L.pageD + inset, 0.002 * S, 1, 2.4);
    const sigMesh = makeMesh(`grimoire_page_signature_${s + 1}`, sigGeo, matParchment);
    sigMesh.position.set(0, L.coverT + L.pageH * frac, 0.006 * S);
    animGroup.add(sigMesh);
    sigGeo.dispose();
  }

  // Top illuminated manuscript sheet (visible when grimoire is opened)
  const topPageGeo = makeRoundedBox(L.pageW - 0.012 * S, 0.006 * S, L.pageD - 0.012 * S, 0.002 * S, 1, 2.2);
  const topPageMesh = markNamedPart(makeMesh('grimoire_top_page', topPageGeo, matParchment));
  topPageMesh.position.set(0, L.coverT + L.pageH + 0.001 * S, 0.006 * S);
  animGroup.add(topPageMesh);
  topPageGeo.dispose();

  const matPageDecal = makeCanvasDecal('mat_grimoire_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E7CC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4D2A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = '#C4913B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    // Arcane astrolabe circle on upper half of page
    const cx = w * 0.5;
    const cy = h * 0.36;
    ctx2d.strokeStyle = '#8F2B34';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.15, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 6; k++) {
      const a0 = (k / 6) * Math.PI * 2;
      const a1 = ((k + 2) / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * w * 0.21, cy + Math.sin(a0) * w * 0.21);
      ctx2d.lineTo(cx + Math.cos(a1) * w * 0.21, cy + Math.sin(a1) * w * 0.21);
      ctx2d.stroke();
    }

    // Illuminated script header & spell lines
    ctx2d.fillStyle = '#52261E';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA CODEX', w * 0.5, h * 0.66, w - 96);
    ctx2d.fillStyle = '#4B3624';
    for (let row = 0; row < 5; row++) {
      const ly = h * (0.72 + row * 0.045);
      const lw = row === 4 ? w * 0.42 : w * 0.68;
      ctx2d.fillRect(w * 0.5 - lw * 0.5, ly, lw, 5);
    }
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02, transparent: false });

  mountSurfaceDecal('grimoire_page_manuscript', topPageMesh, matPageDecal, [L.pageW * 0.86, L.pageD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Flowing satin bookmark ribbon emerging from front fore-edge + weighted gold charm
  const ribbonPts = [
    [L.bookW * 0.14, L.coverT + L.pageH * 0.52, L.pageD * 0.25],
    [L.bookW * 0.15, L.coverT + L.pageH * 0.48, L.pageD * 0.50 + 0.010 * S],
    [L.bookW * 0.16, L.coverT + L.pageH * 0.22, L.bookD * 0.5 + 0.022 * S],
    [L.bookW * 0.18, 0.014 * S, L.bookD * 0.5 + 0.048 * S],
    [L.bookW * 0.20, 0.008 * S, L.bookD * 0.5 + 0.095 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, 0.020 * S, 16, 6, {
    profile: 'ribbon', aspect: 0.16, normalHint: [0, 1, 0]
  });
  const ribbonMesh = markNamedPart(makeMesh('grimoire_bookmark_ribbon', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.018 * S], [0.014 * S, 0], [0, -0.018 * S], [-0.014 * S, 0]],
    0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const charmMesh = makeMesh('grimoire_bookmark_charm', charmGeo, matBrass);
  charmMesh.position.set(L.bookW * 0.20, 0.008 * S, L.bookD * 0.5 + 0.104 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // Shared L-shaped brass corner guard & domed rivet geometry
  const cOuter = 0.072 * S;
  const cInner = 0.026 * S;
  const cornerPts = [
    [0, 0], [cOuter, 0], [cOuter, cInner],
    [cInner, cInner], [cInner, cOuter], [0, cOuter]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, 0.010 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  // 4 back cover corner guards
  for (const [cx, cz, ry, tag] of [
    [-L.bookW * 0.5 - 0.003 * S, -L.bookD * 0.5 - 0.003 * S, 0, 'br'],
    [ L.bookW * 0.5 + 0.003 * S, -L.bookD * 0.5 - 0.003 * S, -Math.PI * 0.5, 'bl'],
    [ L.bookW * 0.5 + 0.003 * S,  L.bookD * 0.5 + 0.003 * S, Math.PI, 'fl'],
    [-L.bookW * 0.5 - 0.003 * S,  L.bookD * 0.5 + 0.003 * S, Math.PI * 0.5, 'fr']
  ]) {
    const cg = makeMesh(`grimoire_back_corner_${tag}`, cornerGeo, matBrass);
    cg.position.set(cx, L.backCoverY - 0.002 * S, cz);
    cg.rotation.y = ry;
    animGroup.add(cg);
  }

  // Optional lower lock catch & glowing lock crystal on front +Z edge
  if (L.hasLockClasp) {
    const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.034 * S, -0.026 * S], [0, -0.042 * S], [-0.034 * S, -0.026 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const catchMesh = markNamedPart(makeMesh('grimoire_clasp_catch', catchGeo, matIron));
    catchMesh.position.set(0, L.coverT + L.pageH * 0.42, L.bookD * 0.5 + 0.004 * S);
    animGroup.add(catchMesh);
    catchGeo.dispose();

    const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const lockGem = markNamedPart(makeMesh('grimoire_clasp_gem', lockGemGeo, matGem, false));
    lockGem.position.set(0, L.coverT + L.pageH * 0.44, L.bookD * 0.5 + 0.018 * S);
    animGroup.add(lockGem);
    lockGemGeo.dispose();

    for (const sx of [-1, 1]) {
      const cr = makeMesh(`grimoire_clasp_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      cr.position.set(sx * 0.028 * S, L.coverT + L.pageH * 0.54, L.bookD * 0.5 + 0.013 * S);
      animGroup.add(cr);
    }
  }

  // ---- Zeroed Hinged Front Cover (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.85, 0, 0] });

  const frontCoverGeo = makeRecessedPanel(L.bookW, L.coverT, L.bookD, 0.044 * S, L.coverT * 0.30, 0.007 * S, { upAxis: '+y' });
  const frontCoverMesh = markNamedPart(makeMesh('grimoire_front_cover', frontCoverGeo, matLeather));
  frontCoverMesh.position.set(0, 0, L.bookD * 0.5);
  lidOffset.add(frontCoverMesh);
  frontCoverGeo.dispose();

  // Recessed dark leather inlay tablet inside the front cover frame
  const inlayGeo = makeRoundedBox(L.bookW - 0.10 * S, 0.006 * S, L.bookD - 0.10 * S, 0.004 * S, 1, 2.4);
  const inlayMesh = markNamedPart(makeMesh('grimoire_cover_inlay', inlayGeo, matLeatherTrim));
  inlayMesh.position.set(0, L.coverT * 0.24, L.bookD * 0.5);
  lidOffset.add(inlayMesh);
  inlayGeo.dispose();

  // Circular gold-leaf arcane seal decal on cover inlay
  const matCoverDecal = makeCanvasDecal('mat_grimoire_cover_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();

    // 8-pointed arcane compass star
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2;
      const a1 = ((i + 3) / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * w * 0.36, cy + Math.sin(a0) * w * 0.36);
      ctx2d.lineTo(cx + Math.cos(a1) * w * 0.36, cy + Math.sin(a1) * w * 0.36);
      ctx2d.stroke();
    }

    // Cardinal rune dots
    ctx2d.fillStyle = '#FFE08A';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * w * 0.41, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.32, metalness: 0.35, clipCircle: true });

  const sealDia = Math.min(L.bookW - 0.13 * S, L.bookD - 0.13 * S);
  mountSurfaceDecal('grimoire_cover_seal', inlayMesh, matCoverDecal, [sealDia, sealDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Standard `core_pivot` energy core medallion on front cover center
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.coverT * 0.5 + 0.006 * S, L.bookD * 0.5], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.014 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const bezelMesh = markNamedPart(makeMesh('grimoire_medallion_frame', bezelGeo, matBrass));
  bezelMesh.position.set(0, 0.002 * S, 0);
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const runeRingGeo = new THREE.TorusGeometry(L.rMedallion * 0.68, 0.0055 * S, 8, 24);
  const runeRingMesh = makeMesh('grimoire_rune_ring', runeRingGeo, matRuneGlow, false);
  runeRingMesh.rotation.x = Math.PI * 0.5;
  runeRingMesh.position.set(0, 0.011 * S, 0);
  corePivot.add(runeRingMesh);
  runeRingGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  coreGemGeo.scale(0.95, 0.58, 1.15);
  const coreGemMesh = markNamedPart(makeMesh('grimoire_core_gem', coreGemGeo, matGem, false));
  coreGemMesh.position.set(0, 0.018 * S, 0);
  corePivot.add(coreGemMesh);
  coreGemGeo.dispose();

  // 4 ornate brass front cover corner guards + domed rivets
  for (const [cx, cz, ry, rxSign, rzSign, tag] of [
    [-L.bookW * 0.5 - 0.003 * S, -0.003 * S, 0,  1,  1, 'br'],
    [ L.bookW * 0.5 + 0.003 * S, -0.003 * S, -Math.PI * 0.5, -1,  1, 'bl'],
    [ L.bookW * 0.5 + 0.003 * S,  L.bookD + 0.003 * S, Math.PI, -1, -1, 'fl'],
    [-L.bookW * 0.5 - 0.003 * S,  L.bookD + 0.003 * S, Math.PI * 0.5,  1, -1, 'fr']
  ]) {
    const fcg = makeMesh(`grimoire_front_corner_${tag}`, cornerGeo, matBrass);
    fcg.position.set(cx, L.coverT * 0.5 + 0.001 * S, cz);
    fcg.rotation.y = ry;
    lidOffset.add(fcg);

    const rv1 = makeMesh(`grimoire_front_rivet_${tag}_1`, rivetGeo, matIron);
    rv1.position.set(cx + rxSign * 0.048 * S, L.coverT * 0.5 + 0.009 * S, cz + rzSign * 0.016 * S);
    lidOffset.add(rv1);

    const rv2 = makeMesh(`grimoire_front_rivet_${tag}_2`, rivetGeo, matIron);
    rv2.position.set(cx + rxSign * 0.016 * S, L.coverT * 0.5 + 0.009 * S, cz + rzSign * 0.048 * S);
    lidOffset.add(rv2);
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Upper hinged clasp strap & tongue (moves with front cover when opened)
  if (L.hasLockClasp) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.8));
    const strapMesh = markNamedPart(makeMesh('grimoire_clasp_strap', strapGeo, matBrass));
    strapMesh.position.set(0, L.coverT * 0.5 + 0.005 * S, L.bookD - 0.022 * S);
    lidOffset.add(strapMesh);
    strapGeo.dispose();

    const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.pageH * 0.42, 0.016 * S, 0.004 * S, 1, 2.8));
    const tongueMesh = markNamedPart(makeMesh('grimoire_clasp_tongue', tongueGeo, matBrass));
    tongueMesh.position.set(0, -L.pageH * 0.16, L.bookD + 0.010 * S);
    lidOffset.add(tongueMesh);
    tongueGeo.dispose();
  }

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.coverT + L.pageH + 0.008 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT * 0.5 + 0.032 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_grimoire_body',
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