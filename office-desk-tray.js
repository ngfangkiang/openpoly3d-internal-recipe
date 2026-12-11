// Asset: office_desk_tray | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Tiered desktop document tray with sliding prismatic trays, brushed metal rails, rear cable spine, and stationery kit.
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
  affordances: ['desktop_organizer', 'sliding_document_tray', 'customizable_colorway', 'surface_placement'],
  sceneTags: ['office', 'desk', 'tray', 'organizer', 'stationery', 'workstation', 'office_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside uppermost sliding tray for documents, tablets, or small office pickups',
    top_stack: 'Top rim of uppermost tray for stacking additional trays or desk accessories',
    slot_1: 'Inside lower base tray cavity for folders or mail bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'anodized_silver',
      options: ['anodized_silver', 'walnut_brass', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasStationeryKit: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Anodized 3-Tier Organizer',
      values: { colorway: 'anodized_silver', accentColor: '', trayWidth: 0.34, tierCount: 3, hasStationeryKit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2-Tier Empty Tray',
      values: { colorway: 'matte_obsidian', accentColor: '', trayWidth: 0.26, tierCount: 2, hasStationeryKit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Executive Walnut Open Tray',
      values: { colorway: 'walnut_brass', accentColor: '', trayWidth: 0.40, tierCount: 3, hasStationeryKit: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Desk Obsidian Tray',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', trayWidth: 0.34, tierCount: 3, hasStationeryKit: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Walnut 2-Tier Loaded',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', trayWidth: 0.30, tierCount: 2, hasStationeryKit: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'office_desk_lamp',
    'office_monitor_stand',
    'office_pen_cup',
    'office_filing_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['anodized_silver', 'walnut_brass', 'matte_obsidian'], 'anodized_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.26, 0.40, 0.34);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasStationeryKit = options.hasStationeryKit !== undefined ? Boolean(options.hasStationeryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trayWidth, tierCount, hasStationeryKit, openAmount, nightMode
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
    anodized_silver: {
      body: '#C6D0DA', frame: '#4C5664', trim: '#D8E0E8', felt: '#4A5568',
      rubber: '#262B33', folder: '#2F6FD6', note: '#F7D154', pen: '#C93B4B', glow: '#00E5FF',
      bodyRough: 0.30, bodyMetal: 0.54, bodyHdrMetal: 0.88
    },
    walnut_brass: {
      body: '#8B5A32', frame: '#4F341D', trim: '#D4A24C', felt: '#3D5245',
      rubber: '#2B241E', folder: '#C93B4B', note: '#FFE07A', pen: '#2F6FD6', glow: '#FF9E2C',
      bodyRough: 0.72, bodyMetal: 0.02, bodyHdrMetal: 0.04
    },
    matte_obsidian: {
      body: '#323842', frame: '#21252C', trim: '#9AA6B4', felt: '#3F4856',
      rubber: '#191C22', folder: '#3B8C5A', note: '#FF9E2C', pen: '#D4A24C', glow: '#00E5FF',
      bodyRough: 0.44, bodyMetal: 0.18, bodyHdrMetal: 0.28
    }
  };
  const pal = PALETTES[colorway] || PALETTES.anodized_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.65, 2.5);
  const footH = 0.012;
  const plinthH = 0.020;
  const plinthTopY = footH + plinthH;
  const trayD = 0.255;
  const trayH = 0.042;
  const tierPitch = 0.070;
  const rPost = 0.0085;
  const frameW = trayWidth + 0.026;
  const frameD = trayD + 0.016;
  const innerTrayW = trayWidth - 0.016;
  const topTierBotY = plinthTopY + (tierCount - 1) * tierPitch;
  const totalPostH = topTierBotY + trayH + 0.010;
  const slideStroke = 0.125;

  const L = strictLayout({
    trayWidth, tierCount, smooth, footH, plinthH, plinthTopY,
    trayD, trayH, tierPitch, rPost, frameW, frameD, innerTrayW,
    topTierBotY, totalPostH, slideStroke
  });

  const matBody = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal
  });
  const matFrame = makeMat('mat_tray_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
  });
  const matTrim = makeMat('mat_tray_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_tray_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_tray_paper', 'primary_surface', {
    color: '#F7F3E9', roughness: 0.84, metalness: 0.0
  });
  const matFolder = makeMat('mat_tray_folder', 'cloth_accent', {
    color: pal.folder, roughness: 0.68, metalness: 0.02, microKind: 'leather'
  });
  const matNote = makeMat('mat_tray_note', 'cloth_accent', {
    color: pal.note, roughness: 0.80, metalness: 0.0
  });
  const matPen = makeMat('mat_tray_pen', 'metal_hardware', {
    color: pal.pen, roughness: 0.26, metalness: 0.45, hdrMetalness: 0.72
  });
  const matGlow = makeMat('mat_tray_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.anodized_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.body);
      setBasePbr(matByName.mat_tray_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_tray_frame) matByName.mat_tray_frame.color.set(p.frame);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_felt) matByName.mat_tray_felt.color.set(p.felt);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_tray_folder) matByName.mat_tray_folder.color.set(p.folder);
    if (matByName.mat_tray_note) matByName.mat_tray_note.color.set(p.note);
    if (matByName.mat_tray_pen) matByName.mat_tray_pen.color.set(p.pen);
    if (matByName.mat_tray_glow) {
      matByName.mat_tray_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tray_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_tray_glow, gHex, 1.40);
    }
  });

  // 1. Base Plinth, Anti-Slip Feet & Front Status Indicator
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.plinthH, L.frameD, 0.006, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('tray_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.015, 0], [0.016, 0.006], [0.013, L.footH + 0.003], [0, L.footH + 0.003]], 12);
  const ferruleGeo = makeLatheProfile([[0, 0.005], [0.0168, 0.005], [0.015, L.footH + 0.002], [0, L.footH + 0.002]], 12);
  const postGeo = makeLatheProfile([[0, 0], [L.rPost, 0], [L.rPost, L.totalPostH - L.footH], [0, L.totalPostH - L.footH]], 12);
  const finialGeo = makeLatheProfile([[0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.18, 0.005], [L.rPost * 0.72, 0.011], [0, 0.012]], 12);
  const collarGeo = makeLatheProfile([[0, 0], [L.rPost * 1.32, 0], [L.rPost * 1.32, 0.009], [0, 0.009]], 12);

  const postX = L.frameW * 0.5 - L.rPost * 1.25;
  const postZ = L.frameD * 0.5 - L.rPost * 1.25;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.frameW * 0.5 - 0.026);
      const fz = sz * (L.frameD * 0.5 - 0.024);

      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const ferrule = makeMesh(`tray_foot_ferrule_${tag}`, ferruleGeo, matTrim);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(foot, ferrule);

      const px = sx * postX;
      const pz = sz * postZ;
      const post = markNamedPart(makeMesh(`tray_post_${tag}`, postGeo, matFrame));
      post.position.set(px, L.footH + 0.004, pz);
      const finial = makeMesh(`tray_post_finial_${tag}`, finialGeo, matTrim);
      finial.position.set(px, L.totalPostH + 0.002, pz);
      animGroup.add(post, finial);

      for (let ti = 0; ti < L.tierCount; ti++) {
        const collar = makeMesh(`tray_collar_${tag}_${ti + 1}`, collarGeo, matTrim);
        collar.position.set(px, L.plinthTopY + ti * L.tierPitch - 0.003, pz);
        animGroup.add(collar);
      }
    }

    // Side Slide Rails & Structural Diagonal Braces
    const sideTag = sx > 0 ? 'l' : 'r';
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011, 0.010, L.frameD - 0.016, 0.003, 1, 2.4));
    for (let ti = 1; ti < L.tierCount; ti++) {
      const railY = L.plinthTopY + ti * L.tierPitch - 0.004;
      const rail = markNamedPart(makeMesh(`tray_slide_rail_${sideTag}_${ti}`, railGeo, matTrim));
      rail.position.set(sx * (postX - 0.005), railY, 0);
      animGroup.add(rail);
    }
    railGeo.dispose();

    makeStrutBetween(
      `tray_side_brace_${sideTag}`,
      [sx * postX, L.plinthTopY + 0.008, -postZ],
      [sx * postX, L.topTierBotY + 0.008, postZ],
      0.0042,
      matFrame,
      { parent: animGroup, embed: 0.006 }
    );
  }
  footGeo.dispose(); ferruleGeo.dispose(); postGeo.dispose(); finialGeo.dispose(); collarGeo.dispose();

  // Front Plinth Bezel, Glowing Inbox Indicator & Nameplate Decal
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.011, 0.008, 0.003, 1, 2.4));
  const ledBezel = markNamedPart(makeMesh('tray_front_led_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(-L.frameW * 0.28, L.footH + L.plinthH * 0.5, L.frameD * 0.5 + 0.002);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.052, 0.0045, 0.005, 0.0018, 1, 2.2);
  const ledStrip = makeMesh('tray_front_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(-L.frameW * 0.28, L.footH + L.plinthH * 0.5, L.frameD * 0.5 + 0.0055);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const nameplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.014, 0.006, 0.002, 1, 2.4));
  const nameplate = markNamedPart(makeMesh('tray_front_nameplate', nameplateGeo, matTrim));
  nameplate.position.set(L.frameW * 0.24, L.footH + L.plinthH * 0.5, L.frameD * 0.5 + 0.002);
  animGroup.add(nameplate);
  nameplateGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_tray_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INBOX · DESK', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.20, transparent: false });
  mountSurfaceDecal('tray_label_decal', nameplate, matLabelDecal, [0.082, 0.011], {
    face: '+z',
    surfaceOffset: 0.0025,
    parent: animGroup
  });

  // 2. Rear Backstop Spine, Ventilation Louvers & Cable Clip (Back-3/4 Polish)
  const backH = L.totalPostH - L.plinthTopY - 0.012;
  const backPanelGeo = makeRecessedPanel(L.frameW - 0.022, backH, 0.014, 0.018, 0.007, 0.004, { upAxis: '-z' });
  const backPanel = markNamedPart(makeMesh('tray_rear_backstop', backPanelGeo, matFrame));
  backPanel.position.set(0, L.plinthTopY + backH * 0.5 + 0.002, -postZ);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.56, 0.008, 0.007, 0.0025, 1, 2.4));
  for (let li = 0; li < 3; li++) {
    const ly = L.plinthTopY + backH * (0.26 + li * 0.24);
    const louver = makeMesh(`tray_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, ly, -postZ - 0.006);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cableClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.016, 0.014, 0.004, 1, 2.4));
  const cableClip = markNamedPart(makeMesh('tray_rear_cable_clip', cableClipGeo, matRubber));
  cableClip.position.set(-L.frameW * 0.24, L.footH + L.plinthH * 0.5, -L.frameD * 0.5 - 0.005);
  animGroup.add(cableClip);
  cableClipGeo.dispose();

  const cableRingGeo = new THREE.TorusGeometry(0.009, 0.0026, 8, 12);
  const cableRing = makeMesh('tray_rear_cable_loop', cableRingGeo, matTrim);
  cableRing.position.set(-L.frameW * 0.24, L.footH + L.plinthH * 0.5, -L.frameD * 0.5 - 0.012);
  animGroup.add(cableRing);
  cableRingGeo.dispose();

  // 3. Shared Tray Builder (Hollow Upward Cavity + Felt Mat + Pull Handle + Label Clip)
  const buildTrayUnit = (tierIdx, hostNode, localY) => {
    const tNum = tierIdx + 1;
    const trayGeo = makeRecessedPanel(L.innerTrayW, L.trayH, L.trayD, 0.013, L.trayH * 0.78, 0.005, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh(`desk_tray_tier_${tNum}`, trayGeo, matBody));
    trayMesh.position.set(0, localY + L.trayH * 0.5, 0);
    hostNode.add(trayMesh);
    trayGeo.dispose();

    const floorY = localY + L.trayH * 0.24;
    const feltGeo = makeRoundedBox(L.innerTrayW - 0.032, 0.0035, L.trayD - 0.032, 0.0015, 1, 2.4);
    const feltMesh = makeMesh(`desk_tray_felt_${tNum}`, feltGeo, matFelt);
    feltMesh.position.set(0, floorY + 0.002, 0);
    hostNode.add(feltMesh);
    feltGeo.dispose();

    const pullW = Math.min(0.115, L.innerTrayW * 0.42);
    const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(pullW, 0.010, 0.011, 0.004, 1, 2.4));
    const pullBar = markNamedPart(makeMesh(`desk_tray_pull_${tNum}`, pullBarGeo, matTrim));
    pullBar.position.set(0, localY + L.trayH * 0.52, L.trayD * 0.5 + 0.011);
    hostNode.add(pullBar);
    pullBarGeo.dispose();

    const brkGeo = makeRoundedBox(0.010, 0.011, 0.016, 0.0025, 1, 2.4);
    for (const bs of [-1, 1]) {
      const brk = makeMesh(`desk_tray_pull_brk_${tNum}_${bs > 0 ? 'l' : 'r'}`, brkGeo, matFrame);
      brk.position.set(bs * (pullW * 0.42), localY + L.trayH * 0.52, L.trayD * 0.5 + 0.004);
      hostNode.add(brk);
    }
    brkGeo.dispose();

    const runnerGeo = makeRoundedBox(0.007, 0.008, L.trayD - 0.024, 0.002, 1, 2.4);
    for (const rs of [-1, 1]) {
      const runner = makeMesh(`desk_tray_runner_${tNum}_${rs > 0 ? 'l' : 'r'}`, runnerGeo, matFrame);
      runner.position.set(rs * (L.innerTrayW * 0.5 + 0.001), localY + 0.007, 0);
      hostNode.add(runner);
    }
    runnerGeo.dispose();

    return { trayMesh, floorTopY: floorY + 0.004 };
  };

  // Tier 1: Stationary Base Tray
  const tier1 = buildTrayUnit(0, animGroup, L.plinthTopY - 0.003);

  // Tier 2: Prismatic Sliding Middle Tray
  const tier2BaseY = L.plinthTopY + L.tierPitch;
  const midSlideRatio = L.tierCount === 3 ? 0.52 : 1.0;
  const drawerMidPivot = markNamedPart(mountPivotAtLocal('drawer_mid_pivot', animGroup, [0, tier2BaseY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.slideStroke] },
    defaultOpenRatio: openAmount * midSlideRatio
  }));
  const drawerMidOffset = makeOffsetGroup(drawerMidPivot, 'drawer_mid_offset', {
    pos: [0, 0, openAmount * L.slideStroke * midSlideRatio]
  });
  const tier2 = buildTrayUnit(1, drawerMidOffset, 0);

  let topTrayHost = drawerMidOffset;
  let topTrayFloorY = tier2.floorTopY;

  // Tier 3: Optional Prismatic Sliding Top Tray
  if (L.tierCount >= 3) {
    const tier3BaseY = L.plinthTopY + 2 * L.tierPitch;
    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, tier3BaseY, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.slideStroke] },
      defaultOpenRatio: openAmount
    }));
    const drawerTopOffset = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', {
      pos: [0, 0, openAmount * L.slideStroke]
    });
    const tier3 = buildTrayUnit(2, drawerTopOffset, 0);
    topTrayHost = drawerTopOffset;
    topTrayFloorY = tier3.floorTopY;
  }

  // 4. Optional Stationery Kit (Papers, Folder, Memo Notebook, Sticky Notes, Pens & Side Caddy)
  if (hasStationeryKit) {
    const sheetW = L.innerTrayW - 0.056;
    const sheetD = L.trayD - 0.064;
    const sheetGeo = makeRoundedBox(sheetW, 0.005, sheetD, 0.0012, 1, 2.4);
    for (let si = 0; si < 3; si++) {
      const sheet = makeMesh(`tray_doc_sheet_${si + 1}`, sheetGeo, matPaper);
      sheet.position.set((rand() - 0.5) * 0.008, tier1.floorTopY + 0.0025 + si * 0.0052, (rand() - 0.5) * 0.006);
      sheet.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(sheet);
    }
    sheetGeo.dispose();

    const folderTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-sheetW * 0.48, -sheetD * 0.46], [sheetW * 0.48, -sheetD * 0.46], [sheetW * 0.48, sheetD * 0.40], [sheetW * 0.14, sheetD * 0.40], [sheetW * 0.08, sheetD * 0.48], [-sheetW * 0.48, sheetD * 0.48]],
      0.004, 0.001, { axis: 'y', cornerRadius: 0.004, bevelSegments: 1 }
    ));
    const folderMesh = markNamedPart(makeMesh('tray_file_folder', folderTabGeo, matFolder));
    folderMesh.position.set(0.004, tier1.floorTopY + 0.020, 0.002);
    folderMesh.rotation.y = 0.03;
    animGroup.add(folderMesh);
    folderTabGeo.dispose();

    // Top-Tray Memo Notebook + Sticky Notes + Executive Pen (moves with top sliding tray!)
    const nbW = Math.min(0.115, L.innerTrayW * 0.42);
    const nbD = 0.155;
    const nbGeo = bakeConvexEdgeHighlight(makeRoundedBox(nbW, 0.014, nbD, 0.0035, 1, 2.4));
    const nbMesh = markNamedPart(makeMesh('tray_memo_notebook', nbGeo, matFolder));
    nbMesh.position.set(-L.innerTrayW * 0.18, topTrayFloorY + 0.007, -0.006);
    nbMesh.rotation.y = -0.06;
    topTrayHost.add(nbMesh);
    nbGeo.dispose();

    const matNbDecal = makeCanvasDecal('mat_tray_nb_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F3E9';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A4556';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#262E3A';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NOTES', w * 0.5, h * 0.36, w - 26);
      ctx2d.fillStyle = '#7A8699';
      ctx2d.fillRect(24, h * 0.58, w - 48, 4);
      ctx2d.fillRect(24, h * 0.72, w - 64, 4);
    }, { width: 128, height: 128, roughness: 0.65, metalness: 0.02, transparent: false });
    mountSurfaceDecal('tray_notebook_label', nbMesh, matNbDecal, [nbW * 0.62, nbW * 0.62], {
      face: '+y',
      surfaceOffset: 0.002,
      parent: topTrayHost
    });

    const stickyGeo = makeRoundedBox(0.068, 0.011, 0.068, 0.002, 1, 2.4);
    const stickyMesh = makeMesh('tray_sticky_notes', stickyGeo, matNote);
    stickyMesh.position.set(L.innerTrayW * 0.22, topTrayFloorY + 0.0055, -0.032);
    stickyMesh.rotation.y = 0.09;
    topTrayHost.add(stickyMesh);
    stickyGeo.dispose();

    const penGeo = makeLatheProfile([
      [0, 0], [0.0012, 0.002], [0.0046, 0.018], [0.0052, 0.118], [0.0042, 0.128], [0, 0.130]
    ], 10);
    const deskPen = markNamedPart(makeMesh('tray_executive_pen', penGeo, matPen));
    deskPen.rotation.set(0, 0.14, -Math.PI * 0.5);
    deskPen.position.set(L.innerTrayW * 0.06, topTrayFloorY + 0.0052, 0.056);
    topTrayHost.add(deskPen);

    // Hero Asymmetric Side Clip-On Pen Caddy on +X Frame Rail
    const caddyW = 0.042;
    const caddyH = 0.072;
    const caddyD = 0.056;
    const caddyX = L.frameW * 0.5 + caddyW * 0.5 - 0.004;
    const caddyY = L.plinthTopY + caddyH * 0.5 + 0.008;
    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.006, caddyH * 0.80, 0.003, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('tray_side_pen_caddy', caddyGeo, matFrame));
    caddyMesh.position.set(caddyX, caddyY, 0.025);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const clipBridgeGeo = makeRoundedBox(0.016, 0.018, 0.032, 0.003, 1, 2.4);
    const clipBridge = makeMesh('tray_caddy_clip', clipBridgeGeo, matTrim);
    clipBridge.position.set(L.frameW * 0.5 - 0.002, caddyY + caddyH * 0.28, 0.025);
    animGroup.add(clipBridge);
    clipBridgeGeo.dispose();

    const uprightPen1 = makeMesh('tray_caddy_pen_1', penGeo, matPen);
    uprightPen1.position.set(caddyX - 0.006, L.plinthTopY + 0.022, 0.018);
    uprightPen1.rotation.set(0.10, 0, -0.14);
    const uprightPen2 = makeMesh('tray_caddy_pen_2', penGeo, matTrim);
    uprightPen2.position.set(caddyX + 0.006, L.plinthTopY + 0.022, 0.032);
    uprightPen2.rotation.set(-0.08, 0, 0.12);
    animGroup.add(uprightPen1, uprightPen2);
    penGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('interior_socket', topTrayHost, [0, topTrayFloorY + 0.004, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', topTrayHost, [0, L.trayH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, tier1.floorTopY + 0.004, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_desk_tray_body',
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