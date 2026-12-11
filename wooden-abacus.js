// Asset: wooden_abacus | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted desktop abacus with parametric columns, brass reset lever, and pull-out drawer.

export const meta = {
  id: 'wooden_abacus',
  name: 'Stylized Wooden Abacus',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'desktop_prop', 'customizable_colorway'],
  sceneTags: ['abacus', 'retro_tech', 'calculator', 'wood', 'brass', 'prop', 'education', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of abacus frame rail for stacking small desk weights or coins',
    interior_socket: 'Inside pull-out front drawer tray for spare beads, stylus, or tokens',
    slot_1: 'Right plinth deck accent slot for miniature inkwell or seal stamp'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_brass',
      options: ['rosewood_brass', 'bamboo_jade', 'ebony_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columnCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 7,
      max: 13,
      step: 2
    },
    hasDrawer: {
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
      label: 'Rosewood & Brass Abacus',
      values: { colorway: 'rosewood_brass', accentColor: '', columnCount: 9, hasDrawer: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Travel Abacus',
      values: { colorway: 'bamboo_jade', accentColor: '', columnCount: 7, hasDrawer: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ebony Ledger Abacus',
      values: { colorway: 'ebony_gilded', accentColor: '', columnCount: 13, hasDrawer: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Illuminated Master Abacus',
      values: { colorway: 'ebony_gilded', accentColor: '#00E5FF', columnCount: 9, hasDrawer: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bamboo Open-Deck Abacus',
      values: { colorway: 'bamboo_jade', accentColor: '#FF9E2C', columnCount: 11, hasDrawer: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_brass_scale',
    'mechanical_cash_register',
    'wooden_calligraphy_desk',
    'antique_pocket_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_brass', 'bamboo_jade', 'ebony_gilded'], 'rosewood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawCols = clampInt(options.columnCount, 7, 13, 9);
  const columnCount = rawCols % 2 === 0 ? Math.min(13, rawCols + 1) : rawCols;
  const hasDrawer = options.hasDrawer !== undefined ? Boolean(options.hasDrawer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, columnCount, hasDrawer, openAmount, nightMode, scale: scaleVal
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
    rosewood_brass: {
      wood: '#7A3E28',
      woodDark: '#4F2719',
      beadTop: '#C94B3B',
      beadBot: '#D9A05B',
      brass: '#D4A24C',
      rod: '#B8C4D0',
      velvet: '#2E5446',
      gem: '#FF9E2C',
      plaqueBg: '#3A2318'
    },
    bamboo_jade: {
      wood: '#B8894A',
      woodDark: '#7D5B2E',
      beadTop: '#3B8C5A',
      beadBot: '#E2C285',
      brass: '#C99B44',
      rod: '#A8B4BF',
      velvet: '#4A2C2A',
      gem: '#00E5FF',
      plaqueBg: '#4E381C'
    },
    ebony_gilded: {
      wood: '#3A3438',
      woodDark: '#252126',
      beadTop: '#D4A24C',
      beadBot: '#9C4A3A',
      brass: '#E6B84C',
      rod: '#C2CCD6',
      velvet: '#4B2138',
      gem: '#00E5FF',
      plaqueBg: '#201C22'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const colPitch = 0.056 * S;
  const innerW = columnCount * colPitch + 0.024 * S;
  const railThick = 0.042 * S;
  const frameW = innerW + railThick * 2;
  const frameD = 0.068 * S;
  const stileD = frameD + 0.008 * S;
  const upperDeckH = 0.105 * S;
  const lowerDeckH = 0.235 * S;
  const barH = 0.030 * S;
  const barD = frameD - 0.010 * S;
  const innerH = upperDeckH + barH + lowerDeckH;
  const frameH = innerH + railThick * 2;

  const footH = 0.024 * S;
  const plinthW = frameW + 0.072 * S;
  const plinthH = 0.092 * S;
  const plinthD = 0.23 * S;
  const plinthCenterY = footH + plinthH * 0.5;
  const plinthTopY = footH + plinthH;

  const frameZ = -0.012 * S;
  const frameBaseY = plinthTopY - 0.012 * S;
  const bottomRailY = frameBaseY + railThick * 0.5;
  const lowerDeckBotY = frameBaseY + railThick;
  const dividerY = lowerDeckBotY + lowerDeckH + barH * 0.5;
  const upperDeckBotY = dividerY + barH * 0.5;
  const topRailY = upperDeckBotY + upperDeckH + railThick * 0.5;
  const frameTopY = topRailY + railThick * 0.5;
  const frameCenterY = (frameBaseY + frameTopY) * 0.5;

  const rRod = 0.0052 * S;
  const rBead = 0.0225 * S;
  const beadH = 0.032 * S;
  const rRivet = 0.0068 * S;
  const drawerBorder = 0.026 * S;
  const drawerBayW = plinthW - drawerBorder * 2;
  const drawerBayH = plinthH - drawerBorder * 1.8;
  const drawerW = drawerBayW - 0.008 * S;
  const drawerH = drawerBayH - 0.008 * S;
  const drawerD = plinthD * 0.62;
  const drawerSlideMax = drawerD * 0.68;

  const L = strictLayout({
    S, columnCount, colPitch, innerW, railThick, frameW, frameD, stileD,
    upperDeckH, lowerDeckH, barH, barD, innerH, frameH,
    footH, plinthW, plinthH, plinthD, plinthCenterY, plinthTopY,
    frameZ, frameBaseY, bottomRailY, lowerDeckBotY, dividerY, upperDeckBotY,
    topRailY, frameTopY, frameCenterY,
    rRod, rBead, beadH, rRivet,
    drawerBorder, drawerBayW, drawerBayH, drawerW, drawerH, drawerD, drawerSlideMax
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_abacus_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_abacus_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBeadTop = makeMat('mat_abacus_bead_top', 'primary_surface', {
    color: pal.beadTop, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matBeadBot = makeMat('mat_abacus_bead_bot', 'secondary_trim', {
    color: pal.beadBot, roughness: 0.46, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matBrass = makeMat('mat_abacus_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRod = makeMat('mat_abacus_rod', 'metal_hardware', {
    color: pal.rod, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_abacus_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_abacus_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_abacus_wood) matByName.mat_abacus_wood.color.set(p.wood);
    if (matByName.mat_abacus_wood_dark) matByName.mat_abacus_wood_dark.color.set(p.woodDark);
    if (matByName.mat_abacus_bead_top) matByName.mat_abacus_bead_top.color.set(p.beadTop);
    if (matByName.mat_abacus_bead_bot) matByName.mat_abacus_bead_bot.color.set(p.beadBot);
    if (matByName.mat_abacus_brass) matByName.mat_abacus_brass.color.set(p.brass);
    if (matByName.mat_abacus_rod) matByName.mat_abacus_rod.color.set(p.rod);
    if (matByName.mat_abacus_velvet) matByName.mat_abacus_velvet.color.set(p.velvet);
    if (matByName.mat_abacus_gem) {
      matByName.mat_abacus_gem.color.set(gHex);
      setDayEmissive(matByName.mat_abacus_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_abacus_gem, gHex, 1.35);
    }
  });

  // 1. Pedestal Plinth & Bun Feet
  const plinthGeo = hasDrawer
    ? makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, L.drawerBorder, L.drawerD + 0.012 * S, 0.012 * S, { upAxis: '+z' })
    : makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, smoothVal, 0.96);
  const plinthMesh = markNamedPart(makeMesh('abacus_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthCenterY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, L.footH * 0.45],
    [0.025 * S, L.footH * 0.92],
    [0.022 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  const footShoeGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.030 * S, L.footH * 0.28],
    [0, L.footH * 0.28]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.052 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.044 * S);
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const shoe = makeMesh(`plinth_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matBrass);
      shoe.position.set(fx, 0.001 * S, fz);
      animGroup.add(shoe);
    }
  }
  footGeo.dispose();
  footShoeGeo.dispose();

  // Rear maker's plaque decal on plinth (-Z)
  const matRearPlaque = makeCanvasDecal('mat_abacus_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUANPAN · NO.09', w * 0.5, h * 0.38, w - 44);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('MASTER LEDGER INSTRUMENT', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('abacus_rear_plaque', plinthMesh, matRearPlaque, [0.22 * S, 0.056 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Pull-Out Front Drawer (when hasDrawer) or Front Ledger Nameplate
  let drawerSlideOffset = null;
  if (hasDrawer) {
    const drawerBaseZ = L.plinthD * 0.5 - L.drawerD * 0.5 - 0.006 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.plinthCenterY, drawerBaseZ], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['z'],
      slideAxis: [0, 0, 1],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: openAmount
    }));
    drawerSlideOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

    const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.68, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('abacus_drawer_tray', trayGeo, matWood));
    drawerSlideOffset.add(trayMesh);
    trayGeo.dispose();

    const feltGeo = makeRoundedBox(L.drawerW - 0.036 * S, 0.006 * S, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.2);
    const feltMesh = makeMesh('drawer_velvet_liner', feltGeo, matVelvet);
    feltMesh.position.set(0, -L.drawerH * 0.16, 0);
    drawerSlideOffset.add(feltMesh);
    feltGeo.dispose();

    const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.009 * S, 0.004 * S, 1, 2.6));
    const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
    pullPlate.position.set(0, 0, L.drawerD * 0.5 + 0.003 * S);
    drawerSlideOffset.add(pullPlate);
    pullPlateGeo.dispose();

    const pullHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const pullHandle = makeMesh('drawer_pull_handle', pullHandleGeo, matBrass);
    pullHandle.position.set(0, 0, L.drawerD * 0.5 + 0.015 * S);
    drawerSlideOffset.add(pullHandle);
    pullHandleGeo.dispose();

    // Counting stylus + 3 stacked brass ledger tokens inside drawer
    const stylusLen = Math.min(L.drawerW * 0.54, 0.16 * S);
    const stylusGeo = makeLatheProfile([
      [0, -stylusLen * 0.5],
      [0.007 * S, -stylusLen * 0.45],
      [0.006 * S, stylusLen * 0.25],
      [0.002 * S, stylusLen * 0.5],
      [0, stylusLen * 0.5]
    ], lodSeg(10, 8));
    const stylusMesh = markNamedPart(makeMesh('drawer_counting_stylus', stylusGeo, matBrass));
    stylusMesh.rotation.z = Math.PI * 0.5;
    stylusMesh.rotation.y = 0.08;
    stylusMesh.position.set(-L.drawerW * 0.14, -L.drawerH * 0.06, 0.008 * S);
    drawerSlideOffset.add(stylusMesh);
    stylusGeo.dispose();

    const tokenGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.016 * S, 0.005 * S],
      [0.014 * S, 0.006 * S],
      [0, 0.006 * S]
    ], lodSeg(12, 8));
    for (let ti = 0; ti < 3; ti++) {
      const tok = makeMesh(`drawer_token_${ti + 1}`, tokenGeo, matBrass);
      tok.position.set(L.drawerW * 0.24 + (ti - 1) * 0.006 * S, -L.drawerH * 0.12 + ti * 0.0065 * S, -0.008 * S + (ti % 2) * 0.008 * S);
      drawerSlideOffset.add(tok);
    }
    tokenGeo.dispose();
  } else {
    const matFrontBadge = makeCanvasDecal('mat_abacus_front_badge', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 30px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('COUNTING FRAME', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('abacus_front_badge', plinthMesh, matFrontBadge, [0.22 * S, 0.052 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Outer Wooden Abacus Frame (Top/Bottom Rails, Left/Right Stiles, Reckoning Bar)
  const hRailGeo = makeRoundedBox(L.frameW, L.railThick, L.frameD, 0.011 * S, 2, smoothVal);
  const bottomRail = markNamedPart(makeMesh('abacus_rail_bottom', hRailGeo, matWood));
  bottomRail.position.set(0, L.bottomRailY, L.frameZ);
  animGroup.add(bottomRail);

  const topRail = markNamedPart(makeMesh('abacus_rail_top', hRailGeo, matWood));
  topRail.position.set(0, L.topRailY, L.frameZ);
  animGroup.add(topRail);
  hRailGeo.dispose();

  const stileGeo = makeRoundedBox(L.railThick, L.frameH + 0.004 * S, L.stileD, 0.012 * S, 2, smoothVal);
  const stileL = markNamedPart(makeMesh('abacus_stile_l', stileGeo, matWood));
  stileL.position.set(L.frameW * 0.5 - L.railThick * 0.5, L.frameCenterY, L.frameZ);
  animGroup.add(stileL);

  const stileR = markNamedPart(makeMesh('abacus_stile_r', stileGeo, matWood));
  stileR.position.set(-(L.frameW * 0.5 - L.railThick * 0.5), L.frameCenterY, L.frameZ);
  animGroup.add(stileR);
  stileGeo.dispose();

  const dividerGeo = makeRoundedBox(L.innerW + 0.020 * S, L.barH, L.barD, 0.007 * S, 2, smoothVal);
  const dividerBar = markNamedPart(makeMesh('abacus_reckoning_bar', dividerGeo, matWoodDark));
  dividerBar.position.set(0, L.dividerY, L.frameZ);
  animGroup.add(dividerBar);
  dividerGeo.dispose();

  // Rear sculpted buttress struts anchoring frame to plinth (back_34 detail)
  const gussetPts = [
    [0, 0],
    [0.078 * S, 0],
    [0.068 * S, 0.018 * S],
    [0.016 * S, 0.14 * S],
    [0, 0.155 * S]
  ];
  const gussetGeo = makeBeveledExtrude(gussetPts, 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  for (const sx of [-1, 1]) {
    const gx = sx * (L.frameW * 0.5 - L.railThick * 0.5);
    const gusset = makeMesh(`abacus_rear_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matWoodDark);
    gusset.rotation.y = Math.PI;
    gusset.position.set(gx, L.plinthTopY - 0.008 * S, L.frameZ - L.stileD * 0.5 + 0.008 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 4. Corner Brass L-Brackets & 1.5x Domed Rivets (front & back)
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, L.stileD + 0.012 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [tagY, cy] of [['bot', L.bottomRailY], ['top', L.topRailY]]) {
      const cx = sx * (L.frameW * 0.5 - L.railThick * 0.45);
      const cap = makeMesh(`frame_corner_brass_${sx > 0 ? 'l' : 'r'}_${tagY}`, cornerCapGeo, matBrass);
      cap.position.set(cx, cy, L.frameZ);
      animGroup.add(cap);
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`frame_rivet_${sx > 0 ? 'l' : 'r'}_${tagY}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(cx, cy, L.frameZ + sz * (L.stileD * 0.5 + 0.008 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // 5. Vertical Brass Rods, Stylized Biconical Beads & Reckoning Bar Unit Pips
  const rodLen = L.innerH + 0.024 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodLen * 0.5],
    [L.rRod, -rodLen * 0.5],
    [L.rRod, rodLen * 0.5],
    [0, rodLen * 0.5]
  ], lodSeg(10, 8));

  const halfBH = L.beadH * 0.5;
  const beadGeo = makeLatheProfile([
    [0, -halfBH],
    [L.rBead * 0.48, -halfBH],
    [L.rBead * 0.88, -halfBH * 0.48],
    [L.rBead, 0],
    [L.rBead * 0.88, halfBH * 0.48],
    [L.rBead * 0.48, halfBH],
    [0, halfBH]
  ], lodSeg(12, 8));

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));

  // Deterministic active bead pattern encoding a rich visual wave across columns
  const beadPatterns = [
    [1, 3], [0, 2], [1, 4], [0, 1], [1, 2], [0, 4], [1, 1],
    [0, 3], [1, 2], [0, 4], [1, 3], [0, 1], [1, 4]
  ];
  const centerIdx = Math.floor(L.columnCount * 0.5);

  for (let c = 0; c < L.columnCount; c++) {
    const rx = (c - (L.columnCount - 1) * 0.5) * L.colPitch;
    const rod = makeMesh(`abacus_rod_${c + 1}`, rodGeo, matRod);
    rod.position.set(rx, L.frameCenterY, L.frameZ);
    animGroup.add(rod);

    const [topActive, botActiveCount] = beadPatterns[c % beadPatterns.length];

    // Upper heaven bead (1 per rod)
    const topRestY = L.upperDeckBotY + L.upperDeckH - halfBH - 0.005 * S;
    const topActY = L.upperDeckBotY + halfBH + 0.005 * S;
    const topBead = makeMesh(`bead_top_${c + 1}`, beadGeo, matBeadTop);
    topBead.position.set(rx, topActive ? topActY : topRestY, L.frameZ);
    animGroup.add(topBead);

    // Lower earth beads (4 per rod)
    for (let b = 0; b < 4; b++) {
      const isUp = b < botActiveCount;
      let by;
      if (isUp) {
        by = (L.dividerY - L.barH * 0.5) - halfBH - 0.005 * S - b * (L.beadH + 0.002 * S);
      } else {
        const downRank = 3 - b;
        by = L.lowerDeckBotY + halfBH + 0.005 * S + downRank * (L.beadH + 0.002 * S);
      }
      const botBead = makeMesh(`bead_bot_${c + 1}_${b + 1}`, beadGeo, matBeadBot);
      botBead.position.set(rx, by, L.frameZ);
      animGroup.add(botBead);
    }

    // Inlaid unit-marker pips on reckoning bar (center + every 3rd column, front & back)
    if (Math.abs(c - centerIdx) % 3 === 0) {
      for (const sz of [-1, 1]) {
        const pip = makeMesh(`bar_unit_pip_${c + 1}_${sz > 0 ? 'f' : 'b'}`, pipGeo, matGem, false);
        pip.position.set(rx, L.dividerY, L.frameZ + sz * (L.barD * 0.5 + 0.003 * S));
        animGroup.add(pip);
      }
    }
  }
  rodGeo.dispose();
  beadGeo.dispose();
  pipGeo.dispose();

  // 6. Articulated Brass Quick-Reset Lever (right stile, hinge_mechanism)
  const leverOriginX = -(L.frameW * 0.5 + 0.006 * S);
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverOriginX, L.dividerY, L.frameZ], {
    role: 'reset_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.52, 0, 0] });

  const bossGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.018 * S, -0.018 * S],
    [0.020 * S, 0.014 * S],
    [0.014 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  const leverBoss = makeMesh('reset_lever_boss', bossGeo, matBrass);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverBoss.position.set(0.004 * S, 0, 0);
  leverOffset.add(leverBoss);
  bossGeo.dispose();

  const armEnd = [-0.026 * S, 0.088 * S, 0.024 * S];
  makeStrutBetween('reset_lever_arm', [-0.006 * S, 0, 0], armEnd, [0.0075 * S, 0.0065 * S], matBrass, {
    embedA: 0.010 * S, embedB: 0.008 * S, radialSeg: 10, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.013 * S, -0.014 * S],
    [0.018 * S, 0],
    [0.014 * S, 0.015 * S],
    [0, 0.019 * S]
  ], lodSeg(12, 8));
  const leverKnob = markNamedPart(makeMesh('reset_lever_knob', knobGeo, matWood));
  leverKnob.position.set(armEnd[0], armEnd[1] + 0.010 * S, armEnd[2] + 0.004 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  const knobGem = makeMesh('reset_lever_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0))), matGem, false);
  knobGem.position.set(armEnd[0], armEnd[1] + 0.029 * S, armEnd[2] + 0.004 * S);
  leverOffset.add(knobGem);

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.frameTopY, L.frameZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerSlideOffset || animGroup, drawerSlideOffset ? [0, -L.drawerH * 0.08, 0] : [0, L.plinthTopY, L.plinthD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.36, L.plinthTopY, L.plinthD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh], {
    name: 'col_abacus_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bottomRail, topRail, stileL, stileR], {
    name: 'col_abacus_frame',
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