// Asset: magazine_file_holder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Multi-bay sloped desktop magazine file holder with brass label frames, finger-pull grommets, recessed rear panel, and optional tilted magazines/folders.

export const meta = {
  id: 'magazine_file_holder',
  name: 'Magazine File Holder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desktop_organizer', 'storage_slots', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'magazine', 'file_holder', 'organizer', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Interior floor center of primary magazine bay 1 for upright files or props',
    slot_2: 'Interior floor center of magazine bay 2 (when slotCount >= 2)',
    slot_3: 'Interior floor center of magazine bay 3 (when slotCount >= 3)',
    top_stack: 'Top center rim of the front spine for small clips or desk signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_cream', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasMagazines: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    holderDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.22,
      max: 0.30,
      step: 0.02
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
      label: 'Walnut Twin Organizer',
      values: { colorway: 'walnut_brass', accentColor: '', slotCount: 2, hasMagazines: true, holderDepth: 0.26, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Empty Holder',
      values: { colorway: 'nordic_cream', accentColor: '', slotCount: 1, hasMagazines: false, holderDepth: 0.22, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Triple Studio Archive',
      values: { colorway: 'studio_slate', accentColor: '', slotCount: 3, hasMagazines: true, holderDepth: 0.30, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Desk LED Accent',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', slotCount: 2, hasMagazines: true, holderDepth: 0.28, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Triple Empty Nordic',
      values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', slotCount: 3, hasMagazines: false, holderDepth: 0.24, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desktop_pen_caddy',
    'desk_inbox_tray',
    'architect_desk_lamp',
    'spiral_desk_calendar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_cream', 'studio_slate'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = clampInt(options.slotCount, 1, 3, 2);
  const hasMagazines = options.hasMagazines !== undefined ? Boolean(options.hasMagazines) : true;
  const holderDepth = clamp(options.holderDepth, 0.22, 0.30, 0.26);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, slotCount, hasMagazines, holderDepth, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass: { body: '#8B5A32', trim: '#D4A24C', dark: '#363C45', liner: '#3B6353', glow: '#FF9E2C', cardBg: '#FFF6E5', cardInk: '#3A281A' },
    nordic_cream: { body: '#E8DFCF', trim: '#B8C4D0', dark: '#4A5260', liner: '#2F6FD6', glow: '#FF9E2C', cardBg: '#FFFFFF', cardInk: '#2E3440' },
    studio_slate: { body: '#434A56', trim: '#C2CDD8', dark: '#23272F', liner: '#C93B4B', glow: '#00E5FF', cardBg: '#F4F7FA', cardInk: '#1F242D' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallT = 0.014 * S;
  const divT = 0.010 * S;
  const slotInnerW = 0.092 * S;
  const totalW = slotCount * slotInnerW + 2 * wallT + (slotCount - 1) * divT;
  const holderD = holderDepth * S;
  const halfD = holderD * 0.5;
  const footH = 0.012 * S;
  const baseH = 0.022 * S;
  const baseTopY = footH + baseH;
  const frontH = 0.31 * S;
  const rearH = 0.145 * S;
  const labelW = 0.068 * S;
  const labelH = 0.036 * S;
  const labelY = baseTopY + frontH * 0.72;
  const pullY = baseTopY + frontH * 0.34;
  const rFoot = 0.016 * S;
  const rRing = 0.018 * S;
  const rRivet = 0.0042 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, slotCount, wallT, divT, slotInnerW, totalW, holderD, halfD,
    footH, baseH, baseTopY, frontH, rearH, labelW, labelH, labelY, pullY,
    rFoot, rRing, rRivet, smooth
  });

  const bodySlot = colorway === 'walnut_brass' ? 'wood_natural' : 'primary_surface';
  const matBody = makeMat('mat_holder_body', bodySlot, {
    color: pal.body, roughness: colorway === 'walnut_brass' ? 0.74 : 0.68, metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_holder_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_holder_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_holder_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCard = makeMat('mat_holder_card', 'primary_surface', {
    color: pal.cardBg, roughness: 0.78, metalness: 0.0
  });
  const matPaper = makeMat('mat_mag_paper', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.82, metalness: 0.0
  });
  const matMagRed = makeMat('mat_mag_red', 'secondary_trim', { color: '#C93B4B', roughness: 0.38, metalness: 0.04 });
  const matMagBlue = makeMat('mat_mag_blue', 'secondary_trim', { color: '#2F6FD6', roughness: 0.36, metalness: 0.04 });
  const matMagGreen = makeMat('mat_mag_green', 'secondary_trim', { color: '#3B8C5A', roughness: 0.40, metalness: 0.04 });
  const matFolder = makeMat('mat_manila_folder', 'primary_surface', { color: '#E2C285', roughness: 0.76, metalness: 0.0 });
  const matGlow = makeMat('mat_holder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holder_body) matByName.mat_holder_body.color.set(p.body);
    if (matByName.mat_holder_trim) matByName.mat_holder_trim.color.set(p.trim);
    if (matByName.mat_holder_dark) matByName.mat_holder_dark.color.set(p.dark);
    if (matByName.mat_holder_liner) matByName.mat_holder_liner.color.set(p.liner);
    if (matByName.mat_holder_card) matByName.mat_holder_card.color.set(p.cardBg);
    if (matByName.mat_holder_glow) {
      matByName.mat_holder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_holder_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_holder_glow, gHex, 1.45);
    }
  });

  // 1. Base plinth + 4 non-slip rubberized feet
  const baseGeo = makeRoundedBox(L.totalW + 0.014 * S, L.baseH, L.holderD + 0.014 * S, 0.006 * S, 2, L.smooth);
  const baseMesh = markNamedPart(makeMesh('holder_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.86, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.90, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  const footInsetX = Math.max(L.totalW * 0.5 - 0.022 * S, 0.026 * S);
  const footInsetZ = L.halfD - 0.028 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`holder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * footInsetX, 0, sz * footInsetZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sloped outer side walls (beveled extrude along X; u -> +Z, v -> +Y)
  const sidePts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [L.halfD * 0.16, L.frontH],
    [-L.halfD, L.rearH]
  ];
  const sideGeo = makeBeveledExtrude(sidePts, L.wallT, 0.0035 * S, {
    axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2
  });
  for (const sgn of [-1, 1]) {
    const sideWall = markNamedPart(makeMesh(`holder_side_wall_${sgn > 0 ? 'l' : 'r'}`, sideGeo, matBody));
    sideWall.position.set(sgn * (L.totalW * 0.5 - L.wallT * 0.5), L.baseTopY - 0.005 * S, 0);
    animGroup.add(sideWall);
  }
  sideGeo.dispose();

  // 3. Tall front spine (+Z) & lower rear retaining wall (-Z)
  const innerSpanW = L.totalW - L.wallT * 1.4;
  const frontSpineGeo = makeRoundedBox(innerSpanW, L.frontH + 0.005 * S, L.wallT, 0.004 * S, 2, L.smooth);
  const frontSpine = markNamedPart(makeMesh('holder_front_spine', frontSpineGeo, matBody));
  frontSpine.position.set(0, L.baseTopY + L.frontH * 0.5 - 0.0025 * S, L.halfD - L.wallT * 0.5);
  animGroup.add(frontSpine);
  frontSpineGeo.dispose();

  const rearWallGeo = makeRoundedBox(innerSpanW, L.rearH + 0.005 * S, L.wallT, 0.004 * S, 2, L.smooth);
  const rearWall = markNamedPart(makeMesh('holder_rear_wall', rearWallGeo, matBody));
  rearWall.position.set(0, L.baseTopY + L.rearH * 0.5 - 0.0025 * S, -L.halfD + L.wallT * 0.5);
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  // 4. Back 3/4 polish: recessed rear panel + twin vertical brass reinforcement straps
  const rearPanelW = Math.max(L.totalW - L.wallT * 2.4, 0.055 * S);
  const rearPanelH = L.rearH - 0.030 * S;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.014 * S, 0.014 * S, 0.006 * S, 0.003 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('holder_rear_panel', rearPanelGeo, matBody));
  rearPanel.position.set(0, L.baseTopY + L.rearH * 0.5, -L.halfD - 0.003 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.rearH - 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (const [idx, sgn] of [[1, -1], [2, 1]]) {
    const strap = makeMesh(`holder_rear_strap_${idx}`, rearStrapGeo, matTrim);
    strap.position.set(sgn * (L.totalW * 0.5 - L.wallT - 0.012 * S), L.baseTopY + L.rearH * 0.5, -L.halfD - 0.004 * S);
    animGroup.add(strap);
  }
  rearStrapGeo.dispose();

  // 5. Front metallic top/bottom trims, corner bumpers & recessed LED status bar
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.008 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.5));
  const topTrim = markNamedPart(makeMesh('holder_front_trim_top', trimBarGeo, matTrim));
  topTrim.position.set(0, L.baseTopY + L.frontH - 0.002 * S, L.halfD - L.wallT * 0.35);
  const botTrim = makeMesh('holder_front_trim_bot', trimBarGeo, matTrim);
  botTrim.position.set(0, L.baseTopY + 0.004 * S, L.halfD + 0.002 * S);
  animGroup.add(topTrim, botTrim);
  trimBarGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const guard = makeMesh(`holder_corner_guard_${sgn > 0 ? 'l' : 'r'}`, cornerGuardGeo, matTrim);
    guard.position.set(sgn * (L.totalW * 0.5 + 0.002 * S), L.baseTopY + 0.014 * S, L.halfD - 0.002 * S);
    animGroup.add(guard);
  }
  cornerGuardGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.totalW * 0.62, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('holder_status_bar', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.footH + L.baseH * 0.5, L.halfD + 0.006 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 6. Internal sloped dividers (when slotCount >= 2)
  if (L.slotCount > 1) {
    const divPts = [
      [-L.halfD + L.wallT * 0.6, 0],
      [L.halfD - L.wallT * 0.6, 0],
      [L.halfD - L.wallT * 0.6, L.frontH - 0.006 * S],
      [L.halfD * 0.16, L.frontH - 0.006 * S],
      [-L.halfD + L.wallT * 0.6, L.rearH - 0.004 * S]
    ];
    const divGeo = makeBeveledExtrude(divPts, L.divT, 0.0025 * S, {
      axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 1
    });
    const divCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.divT + 0.004 * S, L.frontH - 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.5));
    for (let d = 1; d < L.slotCount; d++) {
      const dx = -L.totalW * 0.5 + L.wallT + d * L.slotInnerW + (d - 0.5) * L.divT;
      const divMesh = markNamedPart(makeMesh(`holder_divider_${d}`, divGeo, matBody));
      divMesh.position.set(dx, L.baseTopY - 0.005 * S, 0);
      const divCap = makeMesh(`holder_divider_cap_${d}`, divCapGeo, matTrim);
      divCap.position.set(dx, L.baseTopY + L.frontH * 0.5, L.halfD + 0.002 * S);
      animGroup.add(divMesh, divCap);
    }
    divGeo.dispose();
    divCapGeo.dispose();
  }

  // 7. Per-slot brass label frames, 256px canvas decals, finger-pull grommets, rivets, floor pads & optional magazines
  const SLOT_LABELS = ['DESIGN', 'PROJECTS', 'ARCHIVE'];
  const SLOT_CODES = ['01', '02', '03'];
  const labelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.labelW, L.labelH, 0.012 * S, 0.007 * S, 0.005 * S, 0.0025 * S, { face: '+z' }));
  const cardGeo = makeRoundedBox(L.labelW - 0.016 * S, L.labelH - 0.016 * S, 0.004 * S, 0.001 * S, 1, 2.4);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0044 * S, 8, 16);
  const grommetBackGeo = new THREE.CylinderGeometry(L.rRing * 0.92, L.rRing * 0.92, 0.006 * S, 12);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const linerGeo = makeRoundedBox(L.slotInnerW - 0.008 * S, 0.008 * S, L.holderD - L.wallT * 2.2, 0.003 * S, 1, 2.4);
  const magMats = [matMagRed, matMagBlue, matMagGreen];

  for (let i = 0; i < L.slotCount; i++) {
    const slotNum = i + 1;
    const slotX = -L.totalW * 0.5 + L.wallT + i * (L.slotInnerW + L.divT) + L.slotInnerW * 0.5;

    const frame = markNamedPart(makeMesh(`slot_label_frame_${slotNum}`, labelFrameGeo, matTrim));
    frame.position.set(slotX, L.labelY, L.halfD + 0.004 * S);
    animGroup.add(frame);

    const cardMesh = makeMesh(`slot_label_card_${slotNum}`, cardGeo, matCard);
    cardMesh.position.set(slotX, L.labelY, L.halfD + 0.006 * S);
    animGroup.add(cardMesh);

    const labelText = SLOT_LABELS[i % SLOT_LABELS.length];
    const codeText = SLOT_CODES[i % SLOT_CODES.length];
    const matLabelDecal = makeCanvasDecal(`mat_slot_label_${slotNum}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cardBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.liner;
      ctx2d.fillRect(16, 16, 46, h - 32);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(codeText, 39, h * 0.5, 40);
      ctx2d.fillStyle = pal.cardInk;
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(labelText, 74, h * 0.5, w - 92);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02 });

    mountSurfaceDecal(`slot_label_decal_${slotNum}`, cardMesh, matLabelDecal, [L.labelW - 0.018 * S, L.labelH - 0.018 * S], {
      face: '+z',
      surfaceOffset: 0.0022 * S,
      parent: animGroup
    });

    for (const rx of [-1, 1]) {
      const riv = makeMesh(`slot_rivet_${slotNum}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
      riv.position.set(slotX + rx * (L.labelW * 0.5 + 0.006 * S), L.labelY, L.halfD + 0.002 * S);
      animGroup.add(riv);
    }

    const grommetBack = makeMesh(`slot_pull_recess_${slotNum}`, grommetBackGeo, matDark);
    grommetBack.rotation.x = Math.PI * 0.5;
    grommetBack.position.set(slotX, L.pullY, L.halfD + 0.001 * S);
    const pullRing = markNamedPart(makeMesh(`slot_pull_ring_${slotNum}`, ringGeo, matTrim));
    pullRing.position.set(slotX, L.pullY, L.halfD + 0.005 * S);
    animGroup.add(grommetBack, pullRing);

    const floorPad = makeMesh(`slot_floor_pad_${slotNum}`, linerGeo, matLiner);
    floorPad.position.set(slotX, L.baseTopY + 0.003 * S, 0);
    animGroup.add(floorPad);

    if (hasMagazines) {
      const magD = L.holderD - L.wallT * 2.6;
      const magConfigs = [
        { ox: -0.024 * S, thick: 0.016 * S, h: 0.285 * S, mat: magMats[i % 3], isFolder: false },
        { ox: 0.002 * S, thick: 0.014 * S, h: 0.260 * S, mat: magMats[(i + 1) % 3], isFolder: false },
        { ox: 0.026 * S, thick: 0.012 * S, h: 0.242 * S, mat: matFolder, isFolder: true }
      ];
      for (let m = 0; m < magConfigs.length; m++) {
        const mc = magConfigs[m];
        const tiltZ = (rand() - 0.5) * 0.05;
        const magX = slotX + mc.ox;
        const magY = L.baseTopY + 0.005 * S + mc.h * 0.5;
        const coverGeo = makeRoundedBox(mc.thick, mc.h, magD, 0.0025 * S, 1, 2.5);
        const cover = makeMesh(`slot_${slotNum}_item_${m + 1}`, coverGeo, mc.mat);
        cover.position.set(magX, magY, -0.002 * S);
        cover.rotation.z = tiltZ;
        animGroup.add(cover);
        coverGeo.dispose();

        if (!mc.isFolder) {
          const pagesGeo = makeRoundedBox(mc.thick * 0.72, mc.h - 0.008 * S, magD - 0.008 * S, 0.0015 * S, 1, 2.4);
          const pages = makeMesh(`slot_${slotNum}_pages_${m + 1}`, pagesGeo, matPaper);
          pages.position.set(magX, magY + 0.005 * S, -0.004 * S);
          pages.rotation.z = tiltZ;
          animGroup.add(pages);
          pagesGeo.dispose();
        } else {
          const tabGeo = makeRoundedBox(mc.thick * 0.55, 0.022 * S, 0.056 * S, 0.002 * S, 1, 2.4);
          const tab = makeMesh(`slot_${slotNum}_folder_tab`, tabGeo, matFolder);
          tab.position.set(magX, L.baseTopY + 0.005 * S + mc.h + 0.006 * S, -0.045 * S + (i - 1) * 0.028 * S);
          tab.rotation.z = tiltZ;
          animGroup.add(tab);
          tabGeo.dispose();
        }
      }
    }

    addSocket(`slot_${slotNum}`, animGroup, [slotX, L.baseTopY + 0.008 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'tome', 'pickup']
    });
  }

  labelFrameGeo.dispose();
  cardGeo.dispose();
  ringGeo.dispose();
  grommetBackGeo.dispose();
  rivetGeo.dispose();
  linerGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.baseTopY + L.frontH + 0.004 * S, L.halfD - L.wallT * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_magazine_file_holder',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}