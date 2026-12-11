// Asset: cardboard_magazine_file | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cardboard_magazine_file',
  name: 'Cardboard Magazine File',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desktop_organizer', 'prismatic_file_pull', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'cardboard', 'magazine', 'file', 'organizer', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside magazine file channel for loose folders, notebooks, or slim tablets',
    top_stack: 'Top of pulled hero dossier or divider tab for bookmark clips or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_classic',
      options: ['kraft_classic', 'charcoal_studio', 'sage_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.11,
      max: 0.20,
      step: 0.01
    },
    fillLevel: {
      type: 'select',
      group: 'structure',
      default: 'standard',
      options: ['empty', 'standard', 'packed']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Kraft File',
      values: { colorway: 'kraft_classic', accentColor: '', slotWidth: 0.14, fillLevel: 'standard', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Empty Holder',
      values: { colorway: 'charcoal_studio', accentColor: '', slotWidth: 0.11, fillLevel: 'empty', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Packed Archive',
      values: { colorway: 'sage_archive', accentColor: '', slotWidth: 0.20, fillLevel: 'packed', openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart Desk Night File',
      values: { colorway: 'charcoal_studio', accentColor: '#00E5FF', slotWidth: 0.15, fillLevel: 'packed', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Kraft Box',
      values: { colorway: 'kraft_classic', accentColor: '#FF9E2C', slotWidth: 0.18, fillLevel: 'empty', openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_pen_organizer',
    'stacked_ring_binders',
    'minimalist_desk_tray',
    'wooden_monitor_riser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_classic', 'charcoal_studio', 'sage_archive'], 'kraft_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotWidth = clamp(options.slotWidth, 0.11, 0.20, 0.14);
  const fillLevel = pick(options.fillLevel, ['empty', 'standard', 'packed'], 'standard');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, slotWidth, fillLevel, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    kraft_classic:   { board: '#C49A6C', inner: '#9E774D', metal: '#D4A24C', magA: '#2F6FD6', magB: '#C93B4B', magC: '#3B8C5A', glow: '#FF9E2C' },
    charcoal_studio: { board: '#4B5058', inner: '#363A42', metal: '#B8C4D0', magA: '#E07A38', magB: '#2F6FD6', magC: '#D4A24C', glow: '#00E5FF' },
    sage_archive:    { board: '#7B9382', inner: '#5D7364', metal: '#D4A24C', magA: '#C93B4B', magB: '#E2A83B', magC: '#2F6FD6', glow: '#52E5A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.007 * S;
  const fileW = slotWidth * S;
  const fileH = 0.32 * S;
  const lowBackH = 0.135 * S;
  const fileD = 0.26 * S;
  const wallT = 0.0085 * S;
  const innerW = fileW - wallT * 2;
  const innerD = fileD - wallT * 2;
  const topFlatLen = 0.072 * S;
  const rHole = 0.0145 * S;
  const holeY = footH + 0.095 * S;
  const labelW = Math.min(innerW - 0.012 * S, 0.088 * S);
  const labelH = 0.056 * S;
  const labelY = footH + 0.225 * S;
  const pullStroke = 0.11 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, footH, fileW, fileH, lowBackH, fileD, wallT,
    innerW, innerD, topFlatLen, rHole, holeY,
    labelW, labelH, labelY, pullStroke, smooth
  });

  const matBoard = makeMat('mat_file_board', 'primary_surface', {
    color: pal.board, roughness: 0.86, metalness: 0.02, microKind: 'cork', weathering: 'subtle'
  });
  const matInner = makeMat('mat_file_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.84, metalness: 0.02, microKind: 'cork'
  });
  const matMetal = makeMat('mat_file_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_file_rubber', 'secondary_trim', {
    color: '#2B2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_file_paper', 'primary_surface', {
    color: '#F5EEDB', roughness: 0.88, metalness: 0.01
  });
  const matManila = makeMat('mat_file_manila', 'secondary_trim', {
    color: '#E5C687', roughness: 0.80, metalness: 0.02
  });
  const matMagA = makeMat('mat_file_mag_a', 'cloth_accent', {
    color: pal.magA, roughness: 0.34, metalness: 0.04
  });
  const matMagB = makeMat('mat_file_mag_b', 'cloth_accent', {
    color: pal.magB, roughness: 0.38, metalness: 0.04
  });
  const matMagC = makeMat('mat_file_mag_c', 'cloth_accent', {
    color: pal.magC, roughness: 0.42, metalness: 0.04
  });
  const matSticky = makeMat('mat_file_sticky', 'cloth_accent', {
    color: '#FFE066', roughness: 0.72, metalness: 0.01
  });
  const matLed = makeMat('mat_file_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_classic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_file_board) matByName.mat_file_board.color.set(p.board);
    if (matByName.mat_file_inner) matByName.mat_file_inner.color.set(p.inner);
    if (matByName.mat_file_metal) matByName.mat_file_metal.color.set(p.metal);
    if (matByName.mat_file_mag_a) matByName.mat_file_mag_a.color.set(p.magA);
    if (matByName.mat_file_mag_b) matByName.mat_file_mag_b.color.set(p.magB);
    if (matByName.mat_file_mag_c) matByName.mat_file_mag_c.color.set(p.magC);
    if (matByName.mat_file_led) {
      matByName.mat_file_led.color.set(g);
      setDayEmissive(matByName.mat_file_led, g, 0.16);
      setNightEmissive(matByName.mat_file_led, g, 1.35);
    }
  });

  const halfW = L.fileW * 0.5;
  const halfD = L.fileD * 0.5;

  // Primary: Slanted side walls (full depth, beveled G2 silhouette)
  const sidePts = [
    [halfD, 0],
    [halfD, L.fileH],
    [halfD - L.topFlatLen, L.fileH],
    [-halfD, L.lowBackH],
    [-halfD, 0]
  ];
  const sideWallGeo = makeBeveledExtrude(sidePts, L.wallT, 0.0022 * S, {
    axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wall = markNamedPart(makeMesh(`file_side_wall_${tag}`, sideWallGeo, matBoard));
    wall.position.set(sgn * (halfW - L.wallT * 0.5), L.footH, 0);
    animGroup.add(wall);
  }
  sideWallGeo.dispose();

  // Primary: Front spine with true die-cut circular finger-pull hole
  const frontW = L.innerW + 0.003 * S;
  const frontPts = [
    [-frontW * 0.5, 0],
    [frontW * 0.5, 0],
    [frontW * 0.5, L.fileH - 0.002 * S],
    [-frontW * 0.5, L.fileH - 0.002 * S]
  ];
  const holePts = [];
  const holeSegs = 16;
  const holeLocalY = L.holeY - L.footH;
  for (let i = 0; i < holeSegs; i++) {
    const ang = -(i / holeSegs) * Math.PI * 2;
    holePts.push([Math.cos(ang) * L.rHole, holeLocalY + Math.sin(ang) * L.rHole]);
  }
  const frontGeo = makeBeveledExtrude(frontPts, L.wallT, 0.002 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2, holes: [holePts]
  });
  const frontSpine = markNamedPart(makeMesh('file_front_spine', frontGeo, matBoard));
  frontSpine.position.set(0, L.footH, halfD - L.wallT * 0.5);
  animGroup.add(frontSpine);
  frontGeo.dispose();

  // Primary: Low back wall & reinforced floor slab (inset between side walls)
  const backWall = markNamedPart(makeMesh('file_back_wall',
    makeRoundedBox(L.innerW + 0.003 * S, L.lowBackH - 0.003 * S, L.wallT, 0.0025 * S, 2, L.smooth),
    matBoard
  ));
  backWall.position.set(0, L.footH + (L.lowBackH - 0.003 * S) * 0.5, -halfD + L.wallT * 0.5);
  animGroup.add(backWall);

  const floorSlab = markNamedPart(makeMesh('file_bottom_floor',
    makeRoundedBox(L.innerW + 0.003 * S, L.wallT * 1.15, L.innerD + 0.003 * S, 0.002 * S, 1, L.smooth),
    matInner
  ));
  floorSlab.position.set(0, L.footH + L.wallT * 0.575, 0);
  animGroup.add(floorSlab);

  // Secondary: Non-slip rubber desk pads seated on y = 0
  const rFoot = 0.011 * S;
  const footGeo = new THREE.CylinderGeometry(rFoot, rFoot * 1.08, L.footH + 0.002 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`file_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      pad.position.set(sx * (halfW - 0.022 * S), (L.footH + 0.002 * S) * 0.5, sz * (halfD - 0.028 * S));
      animGroup.add(pad);
    }
  }
  footGeo.dispose();

  // Secondary: Metal finger-pull grommet eyelet + inner collar
  const grommetRing = markNamedPart(makeMesh('file_grommet_ring',
    new THREE.TorusGeometry(L.rHole + 0.0025 * S, 0.0042 * S, 10, 20),
    matMetal
  ));
  grommetRing.position.set(0, L.holeY, halfD + 0.0012 * S);
  animGroup.add(grommetRing);

  const grommetBack = makeMesh('file_grommet_inner',
    new THREE.TorusGeometry(L.rHole + 0.002 * S, 0.0032 * S, 8, 16),
    matMetal
  );
  grommetBack.position.set(0, L.holeY, halfD - L.wallT - 0.0008 * S);
  animGroup.add(grommetBack);

  // Secondary: Recessed metal label holder + 4 brass rivets + NFC status strip + index decal
  const labelFrame = markNamedPart(makeMesh('file_label_frame',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.labelW, L.labelH, 0.007 * S, 0.0065 * S, 0.0035 * S, 0.0015 * S, { upAxis: '+z' })),
    matMetal
  ));
  labelFrame.position.set(0, L.labelY, halfD + 0.0032 * S);
  animGroup.add(labelFrame);

  const rivetGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`file_label_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
      rv.position.set(sx * (L.labelW * 0.5 - 0.0035 * S), L.labelY + sy * (L.labelH * 0.5 - 0.0035 * S), halfD + 0.0068 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const ledStrip = markNamedPart(makeMesh('file_nfc_led_strip',
    makeRoundedBox(L.labelW * 0.58, 0.005 * S, 0.0055 * S, 0.0015 * S, 1, 2.5),
    matLed, false
  ));
  ledStrip.position.set(0, L.labelY + L.labelH * 0.5 + 0.009 * S, halfD + 0.002 * S);
  animGroup.add(ledStrip);

  const matLabelDecal = makeCanvasDecal('mat_file_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF5E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#FAF5E8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCH-04 // STUDIO', w * 0.5, h * 0.145, w - 24);
    ctx2d.strokeStyle = '#C8BDA8';
    ctx2d.lineWidth = 3;
    for (const ry of [0.54, 0.78]) {
      ctx2d.beginPath();
      ctx2d.moveTo(22, h * ry);
      ctx2d.lineTo(w - 22, h * ry);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#262A30';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('DESIGN & TECH', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#5B6270';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('Q4 VOL. 12 — 2026', w * 0.5, h * 0.68, w - 32);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });
  mountSurfaceDecal('file_front_label_card', labelFrame, matLabelDecal, [L.labelW - 0.015 * S, L.labelH - 0.015 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.0032 * S, surfaceOffset: 0.0012 * S, parent: animGroup
  });

  // Secondary: 4 brass corner guard clips + folded side/rear cardboard tuck tabs
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`file_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matMetal);
      guard.position.set(sx * (halfW - 0.005 * S), L.footH + 0.011 * S, sz * (halfD - 0.007 * S));
      animGroup.add(guard);
    }
    const sideTab = makeMesh(`file_side_fold_tab_${sx > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.004 * S, 0.036 * S, 0.048 * S, 0.0012 * S, 1, 2.6),
      matInner
    );
    sideTab.position.set(sx * (halfW + 0.0012 * S), L.footH + 0.058 * S, -halfD + 0.046 * S);
    animGroup.add(sideTab);
  }
  cornerGeo.dispose();

  // Rear interlocking cardboard tuck flap & spec stencil decal (back_34 detail)
  const rearTab = markNamedPart(makeMesh('file_rear_lock_tab',
    makeRoundedBox(L.innerW * 0.46, 0.024 * S, 0.005 * S, 0.0015 * S, 1, 2.6),
    matInner
  ));
  rearTab.position.set(0, L.footH + L.lowBackH * 0.68, -halfD - 0.0016 * S);
  animGroup.add(rearTab);

  const matRearDecal = makeCanvasDecal('mat_file_rear_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2D1F';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#3B2D1F';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('E-FLUTE KRAFT', w * 0.5, h * 0.36, w - 40);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('100% RECYCLED', w * 0.5, h * 0.60, w - 40);
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(46 + b * 12, h * 0.70, (b % 3 === 0 ? 6 : 3), h * 0.16);
    }
  }, { width: 256, height: 192, roughness: 0.85, metalness: 0.01 });
  mountSurfaceDecal('file_rear_spec_stamp', backWall, matRearDecal, [Math.min(L.innerW * 0.72, 0.075 * S), 0.052 * S], {
    face: '-z', offsetUV: [0, -0.024 * S], surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // Articulated Prismatic Pull-Out Pivot (Hero Dossier when filled, Corrugated Divider when empty)
  const floorTopY = L.footH + L.wallT * 1.15;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_hero_pivot', animGroup, [0, floorTopY, 0], {
    role: 'file_pull_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.pullStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_hero_offset', { pos: [0, openAmount * L.pullStroke, 0] });

  if (fillLevel === 'empty') {
    const divH = 0.23 * S;
    const divD = L.innerD * 0.86;
    const divBody = markNamedPart(makeMesh('file_divider_card',
      makeRoundedBox(0.005 * S, divH, divD, 0.0015 * S, 1, 2.5),
      matInner
    ));
    divBody.position.set(0, divH * 0.5, 0);
    const divTab = makeMesh('file_divider_tab',
      makeRoundedBox(0.005 * S, 0.024 * S, 0.068 * S, 0.002 * S, 1, 2.5),
      matManila
    );
    divTab.position.set(0, divH + 0.009 * S, 0.02 * S);
    drawerOff.add(divBody, divTab);
  } else {
    // Hero pull-out glossy magazine + page block + sticky bookmark tab
    const heroT = 0.018 * S;
    const heroH = 0.295 * S;
    const heroD = L.innerD * 0.90;
    const heroCover = markNamedPart(makeMesh('hero_magazine_cover',
      makeRoundedBox(heroT, heroH, heroD, 0.0028 * S, 2, 2.5),
      matMagA
    ));
    heroCover.position.set(0, heroH * 0.5, 0.004 * S);
    const heroPages = makeMesh('hero_magazine_pages',
      makeRoundedBox(heroT - 0.004 * S, heroH - 0.008 * S, heroD - 0.006 * S, 0.0015 * S, 1, 2.6),
      matPaper
    );
    heroPages.position.set(0, heroH * 0.5, -0.003 * S);
    const heroBand = makeMesh('hero_magazine_spine_band',
      makeRoundedBox(heroT + 0.002 * S, 0.042 * S, 0.016 * S, 0.0015 * S, 1, 2.6),
      matPaper
    );
    heroBand.position.set(0, heroH * 0.72, -heroD * 0.5 + 0.006 * S);
    const stickyTab = makeMesh('hero_magazine_bookmark',
      makeRoundedBox(0.003 * S, 0.032 * S, 0.026 * S, 0.001 * S, 1, 2.6),
      matSticky
    );
    stickyTab.position.set(0.003 * S, heroH + 0.012 * S, -0.025 * S);
    stickyTab.rotation.z = -0.06;
    drawerOff.add(heroCover, heroPages, heroBand, stickyTab);

    // Static companion magazines & staggered manila folders packed inside innerW
    const magSpecs = fillLevel === 'packed'
      ? [
          { xFrac: -0.36, thick: 0.016, h: 0.285, d: 0.88, mat: matMagB, hasTab: false, tabZ: 0 },
          { xFrac: -0.19, thick: 0.011, h: 0.265, d: 0.85, mat: matManila, hasTab: true, tabZ: 0.035 },
          { xFrac: 0.18, thick: 0.015, h: 0.290, d: 0.88, mat: matMagC, hasTab: false, tabZ: 0 },
          { xFrac: 0.34, thick: 0.010, h: 0.260, d: 0.84, mat: matManila, hasTab: true, tabZ: -0.045 }
        ]
      : [
          { xFrac: -0.28, thick: 0.016, h: 0.280, d: 0.86, mat: matMagB, hasTab: false, tabZ: 0 },
          { xFrac: 0.27, thick: 0.011, h: 0.262, d: 0.84, mat: matManila, hasTab: true, tabZ: -0.025 }
        ];

    const usableW = L.innerW - 0.014 * S;
    magSpecs.forEach((spec, idx) => {
      const mT = Math.min(spec.thick * S, usableW * 0.19);
      const mH = spec.h * S;
      const mD = L.innerD * spec.d;
      const mx = spec.xFrac * usableW;
      const tiltZ = (rand() - 0.5) * 0.025;
      const item = makeMesh(`file_doc_item_${idx + 1}`,
        makeRoundedBox(mT, mH, mD, 0.0022 * S, 1, 2.5),
        spec.mat
      );
      item.position.set(mx, floorTopY + mH * 0.5, -0.004 * S);
      item.rotation.z = tiltZ;
      animGroup.add(item);

      const pageInset = makeMesh(`file_doc_pages_${idx + 1}`,
        makeRoundedBox(mT * 0.72, mH - 0.008 * S, mD - 0.006 * S, 0.0012 * S, 1, 2.6),
        matPaper
      );
      pageInset.position.set(mx, floorTopY + mH * 0.5, -0.008 * S);
      pageInset.rotation.z = tiltZ;
      animGroup.add(pageInset);

      if (spec.hasTab) {
        const fTab = makeMesh(`file_folder_tab_${idx + 1}`,
          makeRoundedBox(0.004 * S, 0.022 * S, 0.056 * S, 0.0015 * S, 1, 2.5),
          matManila
        );
        fTab.position.set(mx, floorTopY + mH + 0.008 * S, spec.tabZ * S);
        fTab.rotation.z = tiltZ;
        animGroup.add(fTab);
      }
    });
  }

  addSocket('interior_socket', animGroup, [0, floorTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('top_stack', drawerOff, [0, fillLevel === 'empty' ? 0.25 * S : 0.30 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_magazine_file_body',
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