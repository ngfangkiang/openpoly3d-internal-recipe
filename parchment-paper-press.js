// Asset: parchment_paper_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized wooden screw press with recessed drawer, descending platen, turning crossbar, parchment stack & scribe lantern.

export const meta = {
  id: 'parchment_paper_press',
  name: 'Parchment Paper Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'parchment', 'paper', 'press', 'workshop', 'medieval', 'bookbinding', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Press bed center under the platen for parchment sheets, books, or botanical specimens',
    top_stack: 'Top center of the upper crossbeam for small weights or workshop props',
    slot_1: 'Right-flank artisan caddy slot for inkwells, wax stamps, or drying scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_oak',
      options: ['atelier_oak', 'royal_scriptorium', 'alchemist_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pressWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.05
    },
    hasParchmentStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Atelier Oak Press',
      values: { colorway: 'atelier_oak', accentColor: '', pressWidth: 0.92, hasParchmentStack: true, pressAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Press',
      values: { colorway: 'alchemist_iron', accentColor: '', pressWidth: 0.72, hasParchmentStack: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Scriptorium Press',
      values: { colorway: 'royal_scriptorium', accentColor: '', pressWidth: 1.18, hasParchmentStack: true, pressAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Scribe Press',
      values: { colorway: 'royal_scriptorium', accentColor: '#FF9E2C', pressWidth: 0.96, hasParchmentStack: true, pressAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Iron Press',
      values: { colorway: 'alchemist_iron', accentColor: '#00E5FF', pressWidth: 1.10, hasParchmentStack: false, pressAmount: 0.15, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'parchment_drying_rack',
    'scribe_inkwell_desk',
    'pulp_soaking_vat',
    'wax_seal_stamp_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_oak', 'royal_scriptorium', 'alchemist_iron'], 'atelier_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pressWidth = clamp(options.pressWidth, 0.72, 1.18, 0.92);
  const hasParchmentStack = options.hasParchmentStack !== undefined ? Boolean(options.hasParchmentStack) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pressWidth, hasParchmentStack, pressAmount, nightMode, scale: scaleVal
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
    atelier_oak:       { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', paper: '#F3E5C8', ribbon: '#C93B4B', glow: '#FF9E2C' },
    royal_scriptorium: { wood: '#7D4B2A', woodDark: '#4F2D19', iron: '#333944', brass: '#E3B452', paper: '#F8EED8', ribbon: '#2F6FD6', glow: '#FFB84D' },
    alchemist_iron:    { wood: '#5E4B3C', woodDark: '#3E3128', iron: '#2F3640', brass: '#B8C4D0', paper: '#E8DEC3', ribbon: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = pressWidth * S;
  const frameD = 0.56 * S;
  const footH = 0.048 * S;
  const baseH = 0.27 * S;
  const bedSlabH = 0.052 * S;
  const bedSurfaceY = footH + baseH + bedSlabH;
  const postW = 0.112 * S;
  const postD = 0.138 * S;
  const postX = frameW * 0.5 - postW * 0.68;
  const innerSpanW = postX * 2 - postW;
  const postH = 0.68 * S;
  const beamH = 0.136 * S;
  const beamW = frameW + 0.10 * S;
  const beamD = 0.168 * S;
  const beamBaseY = bedSurfaceY + postH - 0.018 * S;
  const beamTopY = beamBaseY + beamH;

  const boardThick = 0.024 * S;
  const fullStackH = 0.135 * S;
  const compressMax = 0.052 * S;
  const openGap = 0.115 * S;
  const platenThick = 0.050 * S;
  const platenW = innerSpanW - 0.024 * S;
  const platenD = frameD * 0.78;
  const pressTravel = openGap + compressMax;
  const platenBotRestY = bedSurfaceY + boardThick + fullStackH + boardThick + openGap;
  const platenRestY = platenBotRestY + platenThick * 0.5;
  const platenBotNowY = platenBotRestY - pressAmount * pressTravel;
  const contactTopY = bedSurfaceY + boardThick + fullStackH + boardThick;
  const activePaperH = platenBotNowY < contactTopY
    ? Math.max(fullStackH - compressMax, platenBotNowY - bedSurfaceY - boardThick * 2 + 0.004 * S)
    : fullStackH;

  const rScrew = 0.044 * S;
  const screwLen = 0.62 * S;
  const leverLocalY = screwLen + platenThick * 0.5 + 0.036 * S;
  const leverHalfW = Math.max(0.32 * S, frameW * 0.44);
  const drawerW = frameW - 0.155 * S;
  const drawerH = baseH - 0.135 * S;
  const drawerD = frameD * 0.60;
  const drawerCenterY = footH + baseH * 0.5;
  const drawerSlidePreview = 0.038 * S;

  const L = strictLayout({
    S, frameW, frameD, footH, baseH, bedSlabH, bedSurfaceY,
    postW, postD, postX, innerSpanW, postH,
    beamH, beamW, beamD, beamBaseY, beamTopY,
    boardThick, fullStackH, compressMax, openGap, platenThick,
    platenW, platenD, pressTravel, platenBotRestY, platenRestY,
    activePaperH, rScrew, screwLen, leverLocalY, leverHalfW,
    drawerW, drawerH, drawerD, drawerCenterY, drawerSlidePreview
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_press_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_press_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_press_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_parchment_sheet', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_wax_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_press_wood) matByName.mat_press_wood.color.set(p.wood);
    if (matByName.mat_press_wood_dark) matByName.mat_press_wood_dark.color.set(p.woodDark);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
    if (matByName.mat_parchment_sheet) matByName.mat_parchment_sheet.color.set(p.paper);
    if (matByName.mat_wax_ribbon) matByName.mat_wax_ribbon.color.set(p.ribbon);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.frameW, L.baseH, L.frameD, 0.062 * S, L.frameD * 0.66, 0.016 * S, { face: '+z' });
  const baseMesh = markNamedPart(makeMesh('press_base_body', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.014 * S, 2, smoothVal, 0.88));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.008 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`press_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.frameW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.frameD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const strap = makeMesh(`press_base_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.frameW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.frameD * 0.5 - 0.016 * S));
      animGroup.add(strap);

      for (const ry of [0.26, 0.74]) {
        const rv = makeMesh(`press_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.frameW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.frameD * 0.5 + 0.012 * S));
        animGroup.add(rv);
      }
    }
  }
  footGeo.dispose();
  cornerStrapGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.72, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const backStrap = makeMesh('press_back_iron_strap', backStrapGeo, matIron);
  backStrap.position.set(0, L.footH + L.baseH * 0.5, -L.frameD * 0.5 - 0.004 * S);
  animGroup.add(backStrap);
  backStrapGeo.dispose();

  const bedSlabGeo = makeRoundedBox(L.frameW + 0.044 * S, L.bedSlabH, L.frameD + 0.044 * S, 0.016 * S, 2, smoothVal);
  const bedSlab = markNamedPart(makeMesh('press_bed_slab', bedSlabGeo, matWoodDark));
  bedSlab.position.set(0, L.footH + L.baseH + L.bedSlabH * 0.5 - 0.004 * S, 0);
  animGroup.add(bedSlab);
  bedSlabGeo.dispose();

  const bedPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platenW + 0.036 * S, 0.016 * S, L.platenD + 0.036 * S, 0.006 * S, 1, 2.6));
  const bedPad = makeMesh('press_bed_iron_pad', bedPadGeo, matIron);
  bedPad.position.set(0, L.bedSurfaceY + 0.002 * S, 0);
  animGroup.add(bedPad);
  bedPadGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerCenterY, L.frameD * 0.5 - L.drawerD * 0.5 - 0.014 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: 0.18
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, L.drawerSlidePreview] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('press_supply_drawer', drawerBoxGeo, matWoodDark));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.008 * S, 2, smoothVal);
  const drawerFace = makeMesh('press_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = makeTaperedTube(
    [[-0.068 * S, 0, 0], [-0.056 * S, 0, 0.032 * S], [0.056 * S, 0, 0.032 * S], [0.068 * S, 0, 0]],
    0.010 * S, 12, 8, { profile: 'round' }
  );
  const drawerPull = makeMesh('press_drawer_handle', pullGeo, matBrass);
  drawerPull.position.set(0, 0, L.drawerD * 0.5 + 0.014 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const drawerScrollGeo = makeLatheProfile([
    [0, -L.drawerW * 0.34], [0.024 * S, -L.drawerW * 0.34], [0.026 * S, 0], [0.024 * S, L.drawerW * 0.34], [0, L.drawerW * 0.34]
  ], 12);
  const drawerScroll = makeMesh('press_drawer_scroll', drawerScrollGeo, matPaper);
  drawerScroll.rotation.z = Math.PI * 0.5;
  drawerScroll.position.set(-0.02 * S, 0.006 * S, 0.03 * S);
  drawerOffset.add(drawerScroll);
  drawerScrollGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH + 0.032 * S, L.postD, 0.018 * S, 2, smoothVal, 0.94);
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.056 * S, L.postD + 0.028 * S, 0.010 * S, 1, 2.8));
  const gussetPts = [
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.024 * S], [0.024 * S, 0.135 * S], [0, 0.135 * S]
  ];
  const gussetGeo = makeBeveledExtrude(gussetPts, 0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`press_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.bedSurfaceY + L.postH * 0.5 - 0.012 * S, 0);
    animGroup.add(post);

    const botCollar = makeMesh(`press_post_collar_bot_${tag}`, postCollarGeo, matIron);
    botCollar.position.set(sx * L.postX, L.bedSurfaceY + 0.026 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`press_post_collar_top_${tag}`, postCollarGeo, matBrass);
    topCollar.position.set(sx * L.postX, L.beamBaseY - 0.020 * S, 0);
    animGroup.add(topCollar);

    const gusset = makeMesh(`press_post_gusset_${tag}`, gussetGeo, matWoodDark);
    gusset.position.set(sx * (L.postX + L.postW * 0.44), L.bedSurfaceY - 0.006 * S, 0);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  postGeo.dispose();
  postCollarGeo.dispose();
  gussetGeo.dispose();

  const bwHalf = L.beamW * 0.5;
  const beamPts = [
    [-bwHalf, 0], [bwHalf, 0], [bwHalf * 0.96, L.beamH * 0.76],
    [bwHalf * 0.48, L.beamH * 0.92], [bwHalf * 0.24, L.beamH * 1.18],
    [-bwHalf * 0.24, L.beamH * 1.18], [-bwHalf * 0.48, L.beamH * 0.92], [-bwHalf * 0.96, L.beamH * 0.76]
  ];
  const beamGeo = makeBeveledExtrude(beamPts, L.beamD, 0.016 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
  const beamMesh = markNamedPart(makeMesh('press_crossbeam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamBaseY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const beamBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.beamH * 0.94, L.beamD + 0.024 * S, 0.008 * S, 1, 2.8));
  const tenonPegGeo = makeRoundedBox(0.036 * S, 0.036 * S, L.beamD + 0.052 * S, 0.007 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const band = makeMesh(`press_beam_band_${tag}`, beamBandGeo, matIron);
    band.position.set(sx * (L.postX - 0.010 * S), L.beamBaseY + L.beamH * 0.46, 0);
    animGroup.add(band);

    const peg = makeMesh(`press_tenon_peg_${tag}`, tenonPegGeo, matWoodDark);
    peg.position.set(sx * L.postX, L.beamBaseY + L.beamH * 0.46, 0);
    animGroup.add(peg);
  }
  beamBandGeo.dispose();
  tenonPegGeo.dispose();

  const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.105 * S, 0.026 * S], [0.082 * S, 0.038 * S],
    [0.076 * S, 0.092 * S], [0.088 * S, 0.108 * S], [0.088 * S, 0.126 * S], [0, 0.126 * S]
  ], 14));
  const nutMesh = markNamedPart(makeMesh('press_bronze_nut', nutGeo, matBrass));
  nutMesh.position.set(0, L.beamBaseY + L.beamH * 1.12, 0);
  animGroup.add(nutMesh);
  nutGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`press_nut_bolt_${i + 1}`, rivetGeo, matIron);
    bolt.position.set(Math.cos(ang) * 0.086 * S, L.beamBaseY + L.beamH * 1.12 + 0.030 * S, Math.sin(ang) * 0.086 * S);
    animGroup.add(bolt);
  }

  const matCrestDecal = makeCanvasDecal('mat_press_guild_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F3E5C8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCRIPTORIUM', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px serif';
    ctx2d.fillText('EST. MCCCCL', w * 0.5, h * 0.72, w - 64);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('press_beam_plaque_front', beamMesh, matCrestDecal, [0.26 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('press_beam_plaque_back', beamMesh, matCrestDecal, [0.24 * S, 0.076 * S], {
    face: '-z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const platenSlidePivot = markNamedPart(mountPivotAtLocal('platen_slide_pivot', animGroup, [0, L.platenRestY, 0], {
    role: 'platen_press',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const platenOffset = makeOffsetGroup(platenSlidePivot, 'platen_slide_offset', { rot: [0, 0, 0], pos: [0, -pressAmount * L.pressTravel, 0] });

  const platenGeo = makeRoundedBox(L.platenW, L.platenThick, L.platenD, 0.012 * S, 2, smoothVal);
  const platenMesh = markNamedPart(makeMesh('press_platen_board', platenGeo, matWoodDark));
  platenOffset.add(platenMesh);
  platenGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platenW - 0.02 * S, 0.028 * S, 0.044 * S, 0.007 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`press_platen_bar_${sz > 0 ? 'f' : 'b'}`, barGeo, matIron);
    bar.position.set(0, L.platenThick * 0.5 + 0.010 * S, sz * (L.platenD * 0.32));
    platenOffset.add(bar);
  }
  barGeo.dispose();

  const guideShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.078 * S, L.postD + 0.022 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const shoe = makeMesh(`press_platen_guide_${sx > 0 ? 'l' : 'r'}`, guideShoeGeo, matIron);
    shoe.position.set(sx * (L.platenW * 0.5 - 0.006 * S), 0.012 * S, 0);
    platenOffset.add(shoe);
  }
  guideShoeGeo.dispose();

  const thrustGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.092 * S, 0.022 * S], [0.068 * S, 0.038 * S], [0.068 * S, 0.056 * S], [0, 0.056 * S]
  ], 14));
  const thrustCollar = makeMesh('press_thrust_collar', thrustGeo, matBrass);
  thrustCollar.position.set(0, L.platenThick * 0.5 - 0.004 * S, 0);
  platenOffset.add(thrustCollar);
  thrustGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', platenOffset, [0, L.leverLocalY, 0], {
    role: 'screw_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_spin_offset', { rot: [0, pressAmount * Math.PI * 1.35, 0] });

  const screwPts = [[0, -L.screwLen]];
  const threadRings = 11;
  for (let i = 0; i <= threadRings; i++) {
    const yBase = -L.screwLen + (i / threadRings) * (L.screwLen - 0.032 * S);
    const yMid = yBase + (0.5 / threadRings) * (L.screwLen - 0.032 * S);
    screwPts.push([L.rScrew * 0.80, yBase]);
    if (i < threadRings) {
      screwPts.push([L.rScrew * 1.04, yMid]);
    }
  }
  screwPts.push([L.rScrew * 0.92, -0.024 * S], [0.072 * S, -0.012 * S], [0.078 * S, 0.048 * S], [0.064 * S, 0.074 * S], [0, 0.074 * S]);
  const screwGeo = makeLatheProfile(screwPts, 14);
  const screwMesh = markNamedPart(makeMesh('press_screw_spindle', screwGeo, matBrass));
  leverOffset.add(screwMesh);
  screwGeo.dispose();

  const barCoreGeo = makeLatheProfile([
    [0, -L.leverHalfW], [0.018 * S, -L.leverHalfW], [0.022 * S, -L.leverHalfW * 0.45],
    [0.026 * S, 0], [0.022 * S, L.leverHalfW * 0.45], [0.018 * S, L.leverHalfW], [0, L.leverHalfW]
  ], 12);
  const leverBar = markNamedPart(makeMesh('press_lever_bar', barCoreGeo, matIron));
  leverBar.rotation.z = Math.PI * 0.5;
  leverBar.position.set(0, 0.022 * S, 0);
  leverOffset.add(leverBar);
  barCoreGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.034 * S, 0.055 * S], [0.030 * S, 0.125 * S], [0.042 * S, 0.148 * S], [0.046 * S, 0.172 * S], [0.030 * S, 0.194 * S], [0, 0.198 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`press_lever_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matWoodDark);
    grip.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    grip.position.set(sx * (L.leverHalfW - 0.14 * S), 0.022 * S, 0);
    leverOffset.add(grip);

    const finial = makeMesh(`press_lever_finial_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.038 * S, 12, 10), matBrass);
    finial.position.set(sx * (L.leverHalfW + 0.058 * S), 0.022 * S, 0);
    leverOffset.add(finial);
  }
  gripGeo.dispose();

  const hubGem = makeMesh('press_hub_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGlow, false);
  hubGem.position.set(0, 0.094 * S, 0);
  leverOffset.add(hubGem);

  const lanternMountX = L.postX + L.postW * 0.5 + 0.115 * S;
  const lanternMountY = L.beamBaseY - 0.045 * S;
  const bracketTop = makeStrutBetween('press_lantern_arm_top', [L.postX + L.postW * 0.35, lanternMountY, 0.02 * S], [lanternMountX, lanternMountY, 0.02 * S], 0.012 * S, matIron, { parent: animGroup });
  makeStrutBetween('press_lantern_arm_brace', [L.postX + L.postW * 0.35, lanternMountY - 0.11 * S, 0.02 * S], [lanternMountX - 0.02 * S, lanternMountY, 0.02 * S], 0.010 * S, matIron, { parent: animGroup });
  if (bracketTop) bracketTop.castShadow = true;

  const lanternCapY = lanternMountY - 0.042 * S;
  makeStrutBetween('press_lantern_chain', [lanternMountX, lanternMountY, 0.02 * S], [lanternMountX, lanternCapY, 0.02 * S], 0.008 * S, matBrass, { parent: animGroup });

  const lanternTopGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.014 * S], [0.034 * S, 0.042 * S], [0.014 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('press_scribe_lantern_cap', lanternTopGeo, matBrass));
  lanternCap.position.set(lanternMountX, lanternCapY - 0.048 * S, 0.02 * S);
  animGroup.add(lanternCap);
  lanternTopGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.056 * S, 0.018 * S], [0.056 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const lanternBase = makeMesh('press_scribe_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternMountX, lanternCapY - 0.172 * S, 0.02 * S);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.052 * S, 0.052 * S], [0.046 * S, 0.104 * S], [0, 0.104 * S]
  ], 12);
  const lanternGlass = makeMesh('press_scribe_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternMountX, lanternCapY - 0.146 * S, 0.02 * S);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.008 * S], [0.024 * S, 0.032 * S], [0.014 * S, 0.062 * S], [0, 0.076 * S]
  ], 10);
  const lanternCore = makeMesh('press_scribe_lantern_flame', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(lanternMountX, lanternCapY - 0.132 * S, 0.02 * S);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  if (hasParchmentStack) {
    const pressBoardGeo = makeRoundedBox(L.platenW - 0.036 * S, L.boardThick, L.platenD - 0.036 * S, 0.007 * S, 1, 2.4);
    const botBoard = markNamedPart(makeMesh('press_board_lower', pressBoardGeo, matWood));
    botBoard.position.set(0, L.bedSurfaceY + L.boardThick * 0.5 + 0.004 * S, 0);
    animGroup.add(botBoard);

    const sheetCount = 5;
    const sheetH = L.activePaperH / sheetCount;
    const sheetGeo = makeRoundedBox(L.platenW - 0.068 * S, Math.max(0.010 * S, sheetH * 0.94), L.platenD - 0.068 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < sheetCount; i++) {
      const sheet = makeMesh(`parchment_sheet_${i + 1}`, sheetGeo, matPaper);
      const jitterYaw = (rand() - 0.5) * 0.075;
      const jitterX = (rand() - 0.5) * 0.014 * S;
      const jitterZ = (rand() - 0.5) * 0.014 * S;
      sheet.position.set(jitterX, L.bedSurfaceY + L.boardThick + 0.004 * S + (i + 0.5) * sheetH, jitterZ);
      sheet.rotation.y = jitterYaw;
      animGroup.add(sheet);
    }
    sheetGeo.dispose();

    const topBoard = markNamedPart(makeMesh('press_board_upper', pressBoardGeo, matWood));
    topBoard.position.set(0, L.bedSurfaceY + L.boardThick + L.activePaperH + L.boardThick * 0.5 + 0.004 * S, 0);
    animGroup.add(topBoard);
    pressBoardGeo.dispose();

    const sealRibbonGeo = makeRoundedBox(0.032 * S, L.activePaperH + 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const sealRibbon = makeMesh('parchment_bookmark_ribbon', sealRibbonGeo, matRibbon);
    sealRibbon.position.set(L.platenW * 0.24, L.bedSurfaceY + L.boardThick + L.activePaperH * 0.5, L.platenD * 0.5 - 0.032 * S);
    animGroup.add(sealRibbon);
    sealRibbonGeo.dispose();

    const caddyX = -(L.frameW * 0.5 + 0.092 * S);
    const caddyY = L.bedSurfaceY - 0.06 * S;
    const caddyGeo = makeRecessedPanel(0.165 * S, 0.072 * S, 0.28 * S, 0.018 * S, 0.048 * S, 0.008 * S, { upAxis: '+y' });
    const caddy = markNamedPart(makeMesh('press_side_scroll_caddy', caddyGeo, matWoodDark));
    caddy.position.set(caddyX, caddyY, 0.02 * S);
    animGroup.add(caddy);
    caddyGeo.dispose();

    makeStrutBetween('press_caddy_brace_f', [-(L.frameW * 0.5 - 0.01 * S), caddyY - 0.11 * S, 0.09 * S], [caddyX - 0.04 * S, caddyY - 0.028 * S, 0.09 * S], 0.011 * S, matIron, { parent: animGroup });
    makeStrutBetween('press_caddy_brace_b', [-(L.frameW * 0.5 - 0.01 * S), caddyY - 0.11 * S, -0.05 * S], [caddyX - 0.04 * S, caddyY - 0.028 * S, -0.05 * S], 0.011 * S, matIron, { parent: animGroup });

    const rolledGeo = makeLatheProfile([
      [0, -0.11 * S], [0.024 * S, -0.11 * S], [0.026 * S, 0], [0.024 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const tieGeo = makeLatheProfile([
      [0, -0.014 * S], [0.029 * S, -0.014 * S], [0.029 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const [idx, ox, oz, tiltZ] of [[1, -0.028 * S, -0.02 * S, 0.16], [2, 0.026 * S, 0.04 * S, -0.10]]) {
      const sc = makeMesh(`caddy_scroll_${idx}`, rolledGeo, matPaper);
      sc.position.set(caddyX + ox, caddyY + 0.095 * S, oz);
      sc.rotation.set(0.08 * idx, 0.2 * idx, tiltZ);
      animGroup.add(sc);

      const tie = makeMesh(`caddy_scroll_tie_${idx}`, tieGeo, matRibbon);
      tie.position.copy(sc.position);
      tie.rotation.copy(sc.rotation);
      animGroup.add(tie);
    }
    rolledGeo.dispose();
    tieGeo.dispose();

    const inkGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.030 * S, 0.024 * S], [0.018 * S, 0.048 * S], [0.022 * S, 0.058 * S], [0, 0.058 * S]
    ], 10);
    const inkwell = makeMesh('caddy_inkwell', inkGeo, matIron);
    inkwell.position.set(caddyX + 0.01 * S, caddyY + 0.012 * S, 0.105 * S);
    animGroup.add(inkwell);
    inkGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.bedSurfaceY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamBaseY + L.beamH * 1.18, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.frameW * 0.5 + 0.092 * S), L.bedSurfaceY - 0.03 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([baseMesh, bedSlab], {
    name: 'col_press_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([beamMesh, nutMesh], {
    name: 'col_press_upper_frame',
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