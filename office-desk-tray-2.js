// Asset: office_desk_tray | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Multi-tier architectural office desk organizer with prismatic sliding upper tray, document folders, optional side stationery caddy, and night status LED.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'office_desk_tray',
  name: 'Office Desk Tray',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'sliding_tray', 'document_organizer', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'tray', 'organizer', 'stationery', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top sliding tray deck for stacking notebooks, tablets, or small desk props',
    interior_socket: 'Inside the sliding upper tray cavity for priority documents or small pickups',
    slot_1: 'Lower tray compartment for A4 folders, letters, or stationery items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'matte_graphite', 'nordic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasSideCaddy: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Executive Walnut Dual Tray',
      values: { colorway: 'walnut_brass', accentColor: '', tierCount: 2, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Dual Letter Tray',
      values: { colorway: 'matte_graphite', accentColor: '', tierCount: 2, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Tier Open Organizer',
      values: { colorway: 'nordic_white', accentColor: '', tierCount: 3, hasSideCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Shift Studio Tray',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', tierCount: 3, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall 3-Tier Stacker',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', tierCount: 3, hasSideCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_desk_lamp',
    'office_monitor_stand',
    'office_pen_holder',
    'office_rolling_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'matte_graphite', 'nordic_white'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 3, 2);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, tierCount, hasSideCaddy, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_brass:   { body: '#7A4F2B', trim: '#D4A24C', frame: '#2E343E', folder: '#2F6FD6', folderAlt: '#C93B4B', paper: '#F5F1E6', note: '#F7DC6F', glow: '#FF9E2C' },
    matte_graphite: { body: '#363C46', trim: '#B8C4D0', frame: '#20242B', folder: '#00A8C6', folderAlt: '#E07A38', paper: '#EEF2F7', note: '#FFCA3A', glow: '#00E5FF' },
    nordic_white:   { body: '#E5DFD3', trim: '#C9A86A', frame: '#4A5260', folder: '#3B8C5A', folderAlt: '#2F6FD6', paper: '#FCFBF7', note: '#FFD166', glow: '#66E3FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = 0.34 * S;
  const trayD = 0.26 * S;
  const tierH = 0.050 * S;
  const tierPitch = 0.098 * S;
  const wallT = 0.014 * S;
  const footH = 0.012 * S;
  const topTrayW = trayW - 0.020 * S;
  const topTrayD = trayD - 0.010 * S;
  const slideStroke = 0.14 * S;
  const topTierY = footH + (tierCount - 1) * tierPitch + tierH * 0.5;
  const caddyW = 0.092 * S;
  const caddyD = trayD - 0.020 * S;
  const caddyH = 0.088 * S;
  const caddyX = -(trayW * 0.5 + caddyW * 0.5 + 0.014 * S);
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, trayW, trayD, tierH, tierPitch, wallT, footH,
    topTrayW, topTrayD, slideStroke, topTierY,
    caddyW, caddyD, caddyH, caddyX, tierCount, smoothness
  });

  const matBody = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.body, roughness: 0.70, metalness: 0.03,
    microKind: colorway === 'walnut_brass' ? 'wood' : roleProfile.primaryMicroKind
  });
  const matTrim = makeMat('mat_tray_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_tray_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_tray_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matFolder = makeMat('mat_tray_folder', 'secondary_trim', {
    color: pal.folder, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matFolderAlt = makeMat('mat_tray_folder_alt', 'secondary_trim', {
    color: pal.folderAlt, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matNote = makeMat('mat_tray_note', 'cloth_accent', {
    color: pal.note, roughness: 0.86, metalness: 0.0
  });
  const matGlow = makeMat('mat_tray_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_body) matByName.mat_tray_body.color.set(p.body);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_frame) matByName.mat_tray_frame.color.set(p.frame);
    if (matByName.mat_tray_paper) matByName.mat_tray_paper.color.set(p.paper);
    if (matByName.mat_tray_folder) matByName.mat_tray_folder.color.set(p.folder);
    if (matByName.mat_tray_folder_alt) matByName.mat_tray_folder_alt.color.set(p.folderAlt);
    if (matByName.mat_tray_note) matByName.mat_tray_note.color.set(p.note);
    if (matByName.mat_tray_glow) {
      matByName.mat_tray_glow.color.set(g);
      setDayEmissive(matByName.mat_tray_glow, g, 0.16);
      setNightEmissive(matByName.mat_tray_glow, g, 1.40);
    }
  });

  const makeLabelDecalMat = (name, titleText, bgHex, borderHex, textHex) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = bgHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = borderHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = textHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(titleText, w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.12 });

  const matLabelInbox = makeLabelDecalMat('mat_label_inbox', 'INBOX · 01', '#FAF6EC', '#C8A252', '#262B33');
  const matLabelReview = makeLabelDecalMat('mat_label_review', 'REVIEW · 02', '#FAF6EC', '#C8A252', '#262B33');
  const matLabelPriority = makeLabelDecalMat('mat_label_priority', 'PRIORITY', '#242A33', '#D4A24C', '#F7F3E8');

  // 1. Anti-slip corner feet
  const rFoot = 0.016 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.45], [rFoot * 0.86, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  const footOffsetX = L.trayW * 0.5 - 0.028 * S;
  const footOffsetZ = L.trayD * 0.5 - 0.028 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matFrame);
      foot.position.set(sx * footOffsetX, 0, sz * footOffsetZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Fixed lower & optional middle tiers
  const fixedTierCount = L.tierCount - 1;
  const fixedTrayGeo = makeRecessedPanel(L.trayW, L.tierH, L.trayD, L.wallT, L.tierH * 0.74, 0.005 * S, { upAxis: '+y' });
  const labelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, L.smoothness));
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.36, 0.010 * S, 0.014 * S, 0.003 * S, 1, L.smoothness));
  const paperStackGeo = makeRoundedBox(L.trayW - L.wallT * 2 - 0.024 * S, 0.014 * S, L.trayD - L.wallT * 2 - 0.026 * S, 0.002 * S, 1, 2.8);
  const folderGeo = makeRoundedBox(L.trayW - L.wallT * 2 - 0.036 * S, 0.007 * S, L.trayD - L.wallT * 2 - 0.038 * S, 0.002 * S, 1, 2.8);
  const folderTabGeo = makeRoundedBox(0.068 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.6);

  for (let i = 0; i < fixedTierCount; i++) {
    const idx = i + 1;
    const yCenter = L.footH + i * L.tierPitch + L.tierH * 0.5;
    const cavityFloorY = yCenter - L.tierH * 0.5 + L.tierH * 0.26;

    const shell = markNamedPart(makeMesh(`tray_tier_${idx}_shell`, fixedTrayGeo, matBody));
    shell.position.set(0, yCenter, 0);
    animGroup.add(shell);

    const lip = makeMesh(`tray_tier_${idx}_front_lip`, frontLipGeo, matTrim);
    lip.position.set(0, yCenter + L.tierH * 0.5 - 0.002 * S, L.trayD * 0.5 - 0.002 * S);
    animGroup.add(lip);

    const labelFrame = makeMesh(`tray_tier_${idx}_label_frame`, labelFrameGeo, matTrim);
    labelFrame.position.set(0, yCenter - 0.002 * S, L.trayD * 0.5 + 0.004 * S);
    animGroup.add(labelFrame);

    mountSurfaceDecal(
      `tray_tier_${idx}_label_decal`,
      labelFrame,
      idx === 1 ? matLabelInbox : matLabelReview,
      [0.084 * S, 0.022 * S],
      { face: '+z', surfaceOffset: 0.003 * S, parent: animGroup }
    );

    const papers = makeMesh(`tray_tier_${idx}_paper_stack`, paperStackGeo, matPaper);
    papers.position.set((rand() - 0.5) * 0.006 * S, cavityFloorY + 0.0075 * S, 0.002 * S);
    papers.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(papers);

    const folderMat = idx === 1 ? matFolder : matFolderAlt;
    const folderY = cavityFloorY + 0.0185 * S;
    const folder = makeMesh(`tray_tier_${idx}_folder`, folderGeo, folderMat);
    folder.position.set(0, folderY, -0.004 * S);
    folder.rotation.y = (idx === 1 ? 0.03 : -0.035);
    animGroup.add(folder);

    const tab = makeMesh(`tray_tier_${idx}_folder_tab`, folderTabGeo, folderMat);
    tab.position.set((idx === 1 ? -0.062 : 0.055) * S, folderY, L.trayD * 0.5 - L.wallT - 0.016 * S);
    animGroup.add(tab);
  }
  fixedTrayGeo.dispose(); frontLipGeo.dispose(); paperStackGeo.dispose(); folderGeo.dispose(); folderTabGeo.dispose();

  // 3. Corner riser pillars & side slide rails supporting the sliding upper tier
  const rPillar = 0.0085 * S;
  const pillarSpanH = (L.tierCount - 1) * L.tierPitch + 0.014 * S;
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [rPillar * 1.25, 0],
    [rPillar * 1.25, 0.010 * S],
    [rPillar, 0.016 * S],
    [rPillar, pillarSpanH - 0.016 * S],
    [rPillar * 1.25, pillarSpanH - 0.010 * S],
    [rPillar * 1.25, pillarSpanH],
    [0, pillarSpanH]
  ], 10);

  const pillarX = L.trayW * 0.5 - 0.009 * S;
  const pillarZ = L.trayD * 0.5 - 0.022 * S;
  const pillarBaseY = L.footH + L.tierH * 0.68;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pillar = markNamedPart(makeMesh(`tray_pillar_${tag}`, pillarGeo, matTrim));
      pillar.position.set(sx * pillarX, pillarBaseY, sz * pillarZ);
      animGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.trayD - 0.016 * S, 0.0025 * S, 1, 2.8));
  const railY = L.topTierY - L.tierH * 0.14;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`tray_slide_rail_${tag}`, railGeo, matTrim));
    rail.position.set(sx * (L.trayW * 0.5 - 0.007 * S), railY, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 4. Rear architectural backplate, cable clips & recessed night LED bar (Back 3/4 detail)
  const spineH = (L.tierCount - 1) * L.tierPitch + L.tierH * 0.72;
  const spineY = L.footH + spineH * 0.5 + 0.008 * S;
  const spineGeo = makeRecessedPanel(L.trayW * 0.72, spineH, 0.014 * S, 0.018 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
  const spineMesh = markNamedPart(makeMesh('tray_rear_spine', spineGeo, matBody));
  spineMesh.position.set(0, spineY, -L.trayD * 0.5 - 0.004 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const clipGeo = makeBeveledExtrude(
    [[-0.012 * S, -0.010 * S], [0.012 * S, -0.010 * S], [0.012 * S, 0.010 * S], [-0.012 * S, 0.010 * S]],
    0.016 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`tray_rear_cable_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matFrame);
    clip.position.set(sx * (L.trayW * 0.24), L.footH + 0.036 * S, -L.trayD * 0.5 - 0.013 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.trayW * 0.52, 0.007 * S, 0.008 * S, 0.0025 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('tray_led_strip', ledBarGeo, matGlow, false));
  ledBar.position.set(0, L.footH + spineH - 0.004 * S, -L.trayD * 0.5 - 0.010 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // 5. Prismatic sliding upper tier (Zeroed Rest Pose -> preview slide in offset group)
  const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, L.topTierY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.slideStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.slideStroke] });

  const topShellGeo = makeRecessedPanel(L.topTrayW, L.tierH, L.topTrayD, L.wallT, L.tierH * 0.74, 0.005 * S, { upAxis: '+y' });
  const topShell = markNamedPart(makeMesh('tray_top_shell', topShellGeo, matBody));
  topShell.position.set(0, 0, 0);
  drawerTopOff.add(topShell);
  topShellGeo.dispose();

  const topHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, L.smoothness));
  const topHandle = markNamedPart(makeMesh('tray_top_handle', topHandleGeo, matTrim));
  topHandle.position.set(0, L.tierH * 0.24, L.topTrayD * 0.5 + 0.006 * S);
  drawerTopOff.add(topHandle);
  topHandleGeo.dispose();

  const topLabelFrame = makeMesh('tray_top_label_frame', labelFrameGeo, matTrim);
  topLabelFrame.position.set(0, -0.006 * S, L.topTrayD * 0.5 + 0.004 * S);
  drawerTopOff.add(topLabelFrame);
  mountSurfaceDecal('tray_top_label_decal', topLabelFrame, matLabelPriority, [0.084 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: drawerTopOff
  });
  labelFrameGeo.dispose();

  const topCavityY = -L.tierH * 0.5 + L.tierH * 0.26;
  const topPapersGeo = makeRoundedBox(L.topTrayW - L.wallT * 2 - 0.022 * S, 0.012 * S, L.topTrayD - L.wallT * 2 - 0.024 * S, 0.002 * S, 1, 2.8);
  const topPapers = makeMesh('tray_top_paper_stack', topPapersGeo, matPaper);
  topPapers.position.set(-0.003 * S, topCavityY + 0.0065 * S, 0);
  topPapers.rotation.y = 0.025;
  drawerTopOff.add(topPapers);
  topPapersGeo.dispose();

  const dossierGeo = makeRoundedBox(L.topTrayW * 0.64, 0.008 * S, L.topTrayD * 0.72, 0.0025 * S, 1, 2.6);
  const dossier = markNamedPart(makeMesh('tray_top_dossier', dossierGeo, matFolderAlt));
  dossier.position.set(0.018 * S, topCavityY + 0.017 * S, -0.004 * S);
  dossier.rotation.y = -0.045;
  drawerTopOff.add(dossier);
  dossierGeo.dispose();

  const clipMetalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const binderClip = makeMesh('tray_top_binder_clip', clipMetalGeo, matTrim);
  binderClip.position.set(0.018 * S, topCavityY + 0.022 * S, L.topTrayD * 0.34);
  drawerTopOff.add(binderClip);
  clipMetalGeo.dispose();

  // 6. Optional side stationery caddy (pen cup, sticky notes, desk pens)
  if (hasSideCaddy) {
    const caddyFootY = L.footH;
    const caddyBaseGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD * 0.44, 0.010 * S, L.caddyH * 0.78, 0.004 * S, { upAxis: '+y' });
    const penCup = markNamedPart(makeMesh('caddy_pen_cup', caddyBaseGeo, matBody));
    penCup.position.set(L.caddyX, caddyFootY + L.caddyH * 0.5, -L.caddyD * 0.25);
    animGroup.add(penCup);
    caddyBaseGeo.dispose();

    const noteTrayH = 0.036 * S;
    const noteTrayGeo = makeRecessedPanel(L.caddyW, noteTrayH, L.caddyD * 0.46, 0.010 * S, noteTrayH * 0.70, 0.004 * S, { upAxis: '+y' });
    const noteTray = markNamedPart(makeMesh('caddy_note_tray', noteTrayGeo, matBody));
    noteTray.position.set(L.caddyX, caddyFootY + noteTrayH * 0.5, L.caddyD * 0.24);
    animGroup.add(noteTray);
    noteTrayGeo.dispose();

    // Base plinth uniting pen cup and note tray + flush bridge struts to main tray
    const caddyPlinthGeo = makeRoundedBox(L.caddyW, L.footH, L.caddyD, 0.004 * S, 1, 2.8);
    const caddyPlinth = makeMesh('caddy_base_plinth', caddyPlinthGeo, matFrame);
    caddyPlinth.position.set(L.caddyX, L.footH * 0.5, 0);
    animGroup.add(caddyPlinth);
    caddyPlinthGeo.dispose();

    for (const sz of [-0.075 * S, 0.075 * S]) {
      makeStrutBetween(
        `caddy_bridge_${sz > 0 ? 'f' : 'b'}`,
        [-L.trayW * 0.5 + 0.006 * S, L.footH + 0.018 * S, sz],
        [L.caddyX + L.caddyW * 0.5 - 0.006 * S, L.footH + 0.018 * S, sz],
        0.007 * S,
        matTrim,
        { parent: animGroup, embed: 0.008 * S }
      );
    }

    // Sticky note pad stack
    const notePadGeo = makeRoundedBox(L.caddyW - 0.024 * S, 0.022 * S, L.caddyD * 0.36, 0.002 * S, 1, 2.8);
    const notePad = makeMesh('caddy_sticky_notes', notePadGeo, matNote);
    notePad.position.set(L.caddyX, caddyFootY + noteTrayH * 0.32 + 0.011 * S, L.caddyD * 0.24);
    notePad.rotation.y = 0.04;
    animGroup.add(notePad);
    notePadGeo.dispose();

    // Sculpted pens inside the cup
    const rPen = 0.0055 * S;
    const penLen = 0.135 * S;
    const penGeo = makeLatheProfile([
      [0, 0], [0.0014 * S, 0.004 * S], [rPen, 0.018 * S], [rPen, penLen - 0.014 * S], [rPen * 0.85, penLen], [0, penLen]
    ], 8);
    const penConfigs = [
      { id: '1', dx: -0.014, dz: -0.010, rx: 0.14, rz: -0.10, mat: matFolder },
      { id: '2', dx: 0.015, dz: 0.008, rx: -0.12, rz: 0.12, mat: matTrim },
      { id: '3', dx: 0.002, dz: -0.016, rx: 0.08, rz: 0.15, mat: matFolderAlt }
    ];
    for (const pc of penConfigs) {
      const pen = makeMesh(`caddy_pen_${pc.id}`, penGeo, pc.mat);
      pen.position.set(L.caddyX + pc.dx * S, caddyFootY + 0.022 * S, -L.caddyD * 0.25 + pc.dz * S);
      pen.rotation.set(pc.rx, 0, pc.rz);
      animGroup.add(pen);
    }
    penGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', drawerTopOff, [0, L.tierH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerTopOff, [0, topCavityY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.tierH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tray_main',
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