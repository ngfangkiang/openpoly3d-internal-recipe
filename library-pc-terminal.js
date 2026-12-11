// Asset: library_pc_terminal | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'library_pc_terminal',
  name: 'Library PC Terminal',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'interactive_terminal', 'sliding_keyboard_tray', 'customizable_colorway'],
  sceneTags: ['library', 'campus', 'computer', 'terminal', 'kiosk', 'opac', 'desk', 'workstation', 'school'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary desktop surface in front of the monitor for books, notebooks, or study props',
    monitor_slot: 'Top center of the monitor bezel for clip-on webcam, status beacon, or signage',
    interior_socket: 'Sliding keyboard tray surface for compact input devices or library cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_oak',
      options: ['campus_oak', 'modern_birch', 'archive_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.90,
      max: 1.26,
      step: 0.06
    },
    hasPrivacyCarrel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campus Oak OPAC Terminal',
      values: { colorway: 'campus_oak', accentColor: '', widthSpan: 1.06, hasPrivacyCarrel: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Catalog Desk',
      values: { colorway: 'modern_birch', accentColor: '', widthSpan: 0.90, hasPrivacyCarrel: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Wide Archive Research Carrel',
      values: { colorway: 'archive_slate', accentColor: '', widthSpan: 1.26, hasPrivacyCarrel: true, openAmount: 0.9, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Late Night Library Study',
      values: { colorway: 'archive_slate', accentColor: '#00E5FF', widthSpan: 1.12, hasPrivacyCarrel: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Birch Quick-Search Station',
      values: { colorway: 'modern_birch', accentColor: '#FF9E2C', widthSpan: 1.02, hasPrivacyCarrel: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'library_study_chair',
    'library_book_return_cart',
    'library_wooden_bookshelf',
    'campus_checkout_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_oak', 'modern_birch', 'archive_slate'], 'campus_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.90, 1.26, 1.06);
  const hasPrivacyCarrel = options.hasPrivacyCarrel !== undefined ? Boolean(options.hasPrivacyCarrel) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasPrivacyCarrel, openAmount, nightMode, scale: scaleVal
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
    campus_oak: {
      wood: '#9C6B3F',
      acoustic: '#3A5A52',
      chassis: '#DCE2E8',
      trim: '#B8C4D0',
      darkMetal: '#323842',
      keycap: '#2B3038',
      bookA: '#C93B4B',
      bookB: '#2F6FD6',
      glow: '#00E5FF',
      lampGlow: '#FF9E2C'
    },
    modern_birch: {
      wood: '#D6B990',
      acoustic: '#4A6FA5',
      chassis: '#EEF2F6',
      trim: '#C4CFD9',
      darkMetal: '#3E4652',
      keycap: '#363D47',
      bookA: '#3B8C5A',
      bookB: '#D4A24C',
      glow: '#38BDF8',
      lampGlow: '#FFF0B8'
    },
    archive_slate: {
      wood: '#5A4A3E',
      acoustic: '#3B4252',
      chassis: '#4B5563',
      trim: '#D4A24C',
      darkMetal: '#252A33',
      keycap: '#1F242B',
      bookA: '#9E3240',
      bookB: '#2E6F40',
      glow: '#00E5FF',
      lampGlow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const lampHex = resolveHex(accentColor, pal.lampGlow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const deskW = widthSpan * S;
  const deskH = 0.78 * S;
  const deskD = 0.70 * S;
  const topThick = 0.048 * S;
  const legW = 0.052 * S;
  const footH = 0.038 * S;
  const carrelH = 0.44 * S;
  const carrelThick = 0.036 * S;
  const trayW = Math.min(deskW - 0.34 * S, 0.62 * S);
  const trayD = 0.28 * S;
  const trayY = deskH - topThick - 0.068 * S;
  const trayStroke = 0.22 * S;
  const monW = 0.50 * S;
  const monH = 0.33 * S;
  const monD = 0.054 * S;
  const monPivotY = deskH + 0.28 * S;
  const monPivotZ = -deskD * 0.22;
  const towerW = 0.16 * S;
  const towerH = 0.36 * S;
  const towerD = 0.34 * S;

  const L = strictLayout({
    S, smooth, deskW, deskH, deskD, topThick, legW, footH,
    carrelH, carrelThick, trayW, trayD, trayY, trayStroke,
    monW, monH, monD, monPivotY, monPivotZ, towerW, towerH, towerD
  });

  const matWood = makeMat('mat_lib_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matAcoustic = makeMat('mat_lib_acoustic', 'cloth_accent', {
    color: pal.acoustic, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matChassis = makeMat('mat_pc_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_lib_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_lib_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matKeycap = makeMat('mat_pc_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matBookA = makeMat('mat_lib_book_a', 'cloth_accent', {
    color: pal.bookA, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matBookB = makeMat('mat_lib_book_b', 'cloth_accent', {
    color: pal.bookB, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matPaper = makeMat('mat_lib_paper', 'secondary_trim', {
    color: '#F5EFE0', roughness: 0.86, metalness: 0.01
  });
  const matGlow = makeMat('mat_pc_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLampGlow = makeMat('mat_lib_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.05,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matOpacScreen = makeCanvasDecal('mat_opac_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1B2D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillRect(0, 50, w, 4);

    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIBRARY OPAC CATALOG', 22, 27, w - 160);

    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('TERM-04', w - 22, 27, 110);

    ctx2d.fillStyle = '#16263D';
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 3;
    ctx2d.fillRect(24, 72, w - 140, 42);
    ctx2d.strokeRect(24, 72, w - 140, 42);

    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = '18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('Q: Digital Architecture & 3D', 38, 93, w - 180);

    ctx2d.fillStyle = '#0EA5E9';
    ctx2d.fillRect(w - 106, 72, 82, 42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIND', w - 65, 93, 72);

    const rows = [
      ['QA76.73', 'Procedural 3D Systems', 'SHELF A-12'],
      ['Z665.2', 'Modern Library Informatics', 'SHELF B-04'],
      ['TK5105', 'Campus Network Design', 'SHELF C-08']
    ];
    rows.forEach((row, idx) => {
      const ry = 132 + idx * 54;
      ctx2d.fillStyle = idx % 2 === 0 ? '#15243A' : '#192B44';
      ctx2d.fillRect(24, ry, w - 48, 44);
      ctx2d.fillStyle = '#38BDF8';
      ctx2d.font = 'bold 15px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(row[0], 34, ry + 22, 92);

      ctx2d.fillStyle = '#F1F5F9';
      ctx2d.font = '16px sans-serif';
      ctx2d.fillText(row[1], 132, ry + 22, 230);

      ctx2d.fillStyle = '#166534';
      ctx2d.fillRect(w - 134, ry + 9, 100, 26);
      ctx2d.fillStyle = '#86EFAC';
      ctx2d.font = 'bold 13px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(row[2], w - 84, ry + 22, 92);
    });

    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, h - 26, w, 26);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '13px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TAP LIBRARY CARD TO RESERVE  |  F1 HELP', 22, h - 13, w - 44);
  }, {
    width: 512,
    height: 320,
    transparent: false,
    roughness: 0.16,
    metalness: 0.04,
    dayEmissive: '#8FD3F4',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#A5F3FC',
    nightEmissiveIntensity: 1.05
  });

  const matPlaqueDecal = makeCanvasDecal('mat_lib_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CATALOG TERMINAL 04', w * 0.5, h * 0.5, w - 32);
  }, { width: 320, height: 64, transparent: false, roughness: 0.32, metalness: 0.20 });

  const matRfidDecal = makeCanvasDecal('mat_rfid_pad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F2937';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAP CARD', w * 0.5, h * 0.80, w - 18);
  }, { width: 128, height: 128, transparent: false, roughness: 0.28, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.lampGlow);
    if (matByName.mat_lib_wood) matByName.mat_lib_wood.color.set(p.wood);
    if (matByName.mat_lib_acoustic) matByName.mat_lib_acoustic.color.set(p.acoustic);
    if (matByName.mat_pc_chassis) matByName.mat_pc_chassis.color.set(p.chassis);
    if (matByName.mat_lib_trim) matByName.mat_lib_trim.color.set(p.trim);
    if (matByName.mat_lib_dark_metal) matByName.mat_lib_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_pc_keycap) matByName.mat_pc_keycap.color.set(p.keycap);
    if (matByName.mat_lib_book_a) matByName.mat_lib_book_a.color.set(p.bookA);
    if (matByName.mat_lib_book_b) matByName.mat_lib_book_b.color.set(p.bookB);
    if (matByName.mat_pc_glow) {
      matByName.mat_pc_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pc_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_pc_glow, gHex, 1.45);
    }
    if (matByName.mat_lib_lamp_glow) {
      matByName.mat_lib_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_lib_lamp_glow, lHex, 0.18);
      setNightEmissive(matByName.mat_lib_lamp_glow, lHex, 1.55);
    }
    if (matByName.mat_opac_screen_decal) {
      setDayEmissive(matByName.mat_opac_screen_decal, '#8FD3F4', 0.28);
      setNightEmissive(matByName.mat_opac_screen_decal, '#A5F3FC', 1.05);
    }
  });

  // 1. Primary Desk Structure & Floor-Contact Legs
  const topGeo = makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smooth);
  const topMesh = markNamedPart(makeMesh('terminal_tabletop', topGeo, matWood));
  topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const legH = L.deskH - L.topThick - L.footH + 0.012 * S;
  const sidePanelGeo = makeRoundedBox(L.legW, legH, L.deskD - 0.08 * S, 0.012 * S, 2, L.smooth);
  const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, L.footH * 0.55], [0.020 * S, L.footH], [0, L.footH]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideX = sgn * (L.deskW * 0.5 - L.legW * 0.5 - 0.028 * S);
    const sidePanel = markNamedPart(makeMesh(`terminal_leg_panel_${tag}`, sidePanelGeo, matWood));
    sidePanel.position.set(sideX, L.footH + legH * 0.5 - 0.004 * S, 0);
    animGroup.add(sidePanel);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`terminal_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(sideX, 0, sz * (L.deskD * 0.5 - 0.11 * S));
      animGroup.add(foot);
    }
  }
  sidePanelGeo.dispose();
  footGeo.dispose();

  // Rear Recessed Modesty Panel & Cable Management Channel (BACK 3/4 Polish)
  const modestyW = L.deskW - L.legW * 2 - 0.044 * S;
  const modestyH = 0.42 * S;
  const modestyY = L.deskH - L.topThick - modestyH * 0.5 + 0.008 * S;
  const modestyGeo = makeRecessedPanel(modestyW, modestyH, 0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const modestyMesh = markNamedPart(makeMesh('terminal_rear_modesty', modestyGeo, matWood));
  modestyMesh.position.set(0, modestyY, -L.deskD * 0.5 + 0.085 * S);
  animGroup.add(modestyMesh);
  modestyGeo.dispose();

  const cableTrayGeo = makeRecessedPanel(modestyW * 0.72, 0.085 * S, 0.095 * S, 0.012 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' });
  const cableTray = markNamedPart(makeMesh('terminal_rear_cable_tray', cableTrayGeo, matDarkMetal));
  cableTray.position.set(0, L.deskH - L.topThick - 0.10 * S, -L.deskD * 0.5 + 0.14 * S);
  animGroup.add(cableTray);
  cableTrayGeo.dispose();

  makeStrutBetween(
    'terminal_lower_stretcher',
    [-(L.deskW * 0.5 - 0.055 * S), 0.16 * S, -L.deskD * 0.5 + 0.12 * S],
    [(L.deskW * 0.5 - 0.055 * S), 0.16 * S, -L.deskD * 0.5 + 0.12 * S],
    0.018 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S }
  );

  const grommetGeo = makeLatheProfile([[0.014 * S, 0], [0.028 * S, 0], [0.028 * S, 0.010 * S], [0.016 * S, 0.010 * S], [0.016 * S, 0.003 * S], [0.014 * S, 0.003 * S]], 12);
  const grommet = makeMesh('terminal_cable_grommet', grommetGeo, matDarkMetal);
  grommet.position.set(-L.deskW * 0.30, L.deskH, -L.deskD * 0.28);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 2. Under-Desk PC Tower Cradle & Tower Unit (-X side)
  const towerX = -(L.deskW * 0.5 - L.legW - L.towerW * 0.5 - 0.052 * S);
  const towerY = 0.22 * S + L.towerH * 0.5;
  const towerZ = -0.04 * S;

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.028 * S, 0.022 * S, L.towerD + 0.02 * S, 0.006 * S, 1, 2.5));
  const cradleMesh = makeMesh('pc_tower_cradle', cradleGeo, matDarkMetal);
  cradleMesh.position.set(towerX, towerY - L.towerH * 0.5 - 0.010 * S, towerZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `pc_cradle_hanger_${sz > 0 ? 'f' : 'b'}`,
      [towerX, L.deskH - L.topThick, towerZ + sz * (L.towerD * 0.34)],
      [towerX, towerY - L.towerH * 0.5, towerZ + sz * (L.towerD * 0.34)],
      0.010 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S }
    );
  }

  const towerGeo = makeRecessedPanel(L.towerW, L.towerH, L.towerD, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const towerMesh = markNamedPart(makeMesh('pc_tower_chassis', towerGeo, matChassis));
  towerMesh.position.set(towerX, towerY, towerZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const driveSlotGeo = makeRoundedBox(L.towerW * 0.68, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const driveSlot = makeMesh('pc_tower_drive_bay', driveSlotGeo, matDarkMetal);
  driveSlot.position.set(towerX, towerY + L.towerH * 0.28, towerZ + L.towerD * 0.5 - 0.004 * S);
  animGroup.add(driveSlot);
  driveSlotGeo.dispose();

  const powerLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const towerLed = makeMesh('pc_tower_power_led', powerLedGeo, matGlow, false);
  towerLed.position.set(towerX + L.towerW * 0.22, towerY + L.towerH * 0.14, towerZ + L.towerD * 0.5 + 0.002 * S);
  animGroup.add(towerLed);

  const rearVentGeo = makeRoundedBox(L.towerW * 0.72, L.towerH * 0.26, 0.014 * S, 0.004 * S, 1, 2.5);
  const rearVent = makeMesh('pc_tower_rear_vent', rearVentGeo, matDarkMetal);
  rearVent.position.set(towerX, towerY + L.towerH * 0.16, towerZ - L.towerD * 0.5 - 0.003 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // 3. Sliding Keyboard Tray (Prismatic Slide Joint)
  const trayX = 0.08 * S;
  const keyboardPivot = markNamedPart(mountPivotAtLocal('drawer_keyboard_pivot', animGroup, [trayX, L.trayY, L.deskD * 0.5 - 0.15 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const keyboardOffset = makeOffsetGroup(keyboardPivot, 'keyboard_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayDeckGeo = makeRoundedBox(L.trayW, 0.022 * S, L.trayD, 0.008 * S, 2, L.smooth);
  const trayDeck = markNamedPart(makeMesh('keyboard_tray_deck', trayDeckGeo, matWood));
  trayDeck.position.set(0, 0, 0);
  keyboardOffset.add(trayDeck);
  trayDeckGeo.dispose();

  const railGeo = makeRoundedBox(0.018 * S, 0.024 * S, L.trayD * 0.92, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`keyboard_slide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sgn * (L.trayW * 0.5 + 0.008 * S), 0.006 * S, 0);
    keyboardOffset.add(rail);
  }
  railGeo.dispose();

  const kbW = Math.min(L.trayW * 0.64, 0.38 * S);
  const kbD = 0.135 * S;
  const kbBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW, 0.018 * S, kbD, 0.006 * S, 2, 2.5));
  const kbBase = markNamedPart(makeMesh('terminal_keyboard_body', kbBaseGeo, matChassis));
  kbBase.position.set(-L.trayW * 0.13, 0.020 * S, 0.01 * S);
  kbBase.rotation.x = 0.07;
  keyboardOffset.add(kbBase);
  kbBaseGeo.dispose();

  const keyRowGeo = makeRoundedBox(kbW * 0.88, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.5);
  for (let kr = 0; kr < 3; kr++) {
    const kRow = makeMesh(`terminal_key_bank_${kr + 1}`, keyRowGeo, matKeycap);
    kRow.position.set(-L.trayW * 0.13, 0.031 * S - kr * 0.002 * S, -0.026 * S + kr * 0.032 * S);
    kRow.rotation.x = 0.07;
    keyboardOffset.add(kRow);
  }
  keyRowGeo.dispose();

  const mousePadGeo = makeRoundedBox(0.15 * S, 0.006 * S, 0.17 * S, 0.003 * S, 1, 2.4);
  const mousePad = makeMesh('terminal_mouse_pad', mousePadGeo, matAcoustic);
  mousePad.position.set(L.trayW * 0.32, 0.014 * S, 0.01 * S);
  keyboardOffset.add(mousePad);
  mousePadGeo.dispose();

  const mouseGeo = makeRoundedBox(0.058 * S, 0.026 * S, 0.095 * S, 0.012 * S, 2, 2.2);
  const mouseMesh = markNamedPart(makeMesh('terminal_mouse', mouseGeo, matChassis));
  mouseMesh.position.set(L.trayW * 0.32, 0.028 * S, 0.012 * S);
  keyboardOffset.add(mouseMesh);
  mouseGeo.dispose();

  // 4. Articulated Monitor Stand & Library OPAC Screen
  const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.022 * S, 0.19 * S, 0.010 * S, 2, 2.4));
  const standBase = markNamedPart(makeMesh('monitor_stand_base', standBaseGeo, matDarkMetal));
  standBase.position.set(0, L.deskH + 0.011 * S, L.monPivotZ - 0.01 * S);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  makeStrutBetween(
    'monitor_stand_neck',
    [0, L.deskH + 0.016 * S, L.monPivotZ - 0.045 * S],
    [0, L.monPivotY, L.monPivotZ - 0.025 * S],
    [0.024 * S, 0.020 * S], matTrim, { parent: animGroup, embed: 0.012 * S }
  );

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_pivot', animGroup, [0, L.monPivotY, L.monPivotZ], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 12] }
  }));
  const monitorOffset = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.08, 0, 0] });

  const monBezelGeo = makeRecessedPanel(L.monW, L.monH, L.monD, 0.026 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' });
  const monBezel = markNamedPart(makeMesh('monitor_bezel', monBezelGeo, matChassis));
  monBezel.position.set(0, 0, 0.018 * S);
  monitorOffset.add(monBezel);
  monBezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.monW - 0.056 * S, L.monH - 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const screenBack = markNamedPart(makeMesh('monitor_screen_panel', screenBackGeo, matDarkMetal));
  screenBack.position.set(0, 0, 0.018 * S + L.monD * 0.5 - 0.019 * S);
  monitorOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('monitor_opac_display', screenBack, matOpacScreen, [L.monW - 0.064 * S, L.monH - 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: monitorOffset
  });

  const vesaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const vesaMesh = makeMesh('monitor_rear_vesa', vesaGeo, matDarkMetal);
  vesaMesh.position.set(0, 0, -L.monD * 0.5 + 0.012 * S);
  monitorOffset.add(vesaMesh);
  vesaGeo.dispose();

  const monLed = makeMesh('monitor_status_led', powerLedGeo, matGlow, false);
  monLed.position.set(L.monW * 0.42, -L.monH * 0.46, 0.018 * S + L.monD * 0.5 + 0.002 * S);
  monitorOffset.add(monLed);
  powerLedGeo.dispose();

  // 5. Library Peripherals: Barcode Scanner, RFID Card Pad & Reference Books
  const scanX = L.deskW * 0.34;
  const scanZ = 0.04 * S;
  const scanBaseGeo = makeRoundedBox(0.088 * S, 0.020 * S, 0.105 * S, 0.008 * S, 2, 2.4);
  const scanBase = markNamedPart(makeMesh('barcode_scanner_cradle', scanBaseGeo, matDarkMetal));
  scanBase.position.set(scanX, L.deskH + 0.010 * S, scanZ);
  animGroup.add(scanBase);
  scanBaseGeo.dispose();

  makeStrutBetween(
    'barcode_scanner_handle',
    [scanX, L.deskH + 0.018 * S, scanZ - 0.01 * S],
    [scanX, L.deskH + 0.125 * S, scanZ + 0.032 * S],
    [0.016 * S, 0.014 * S], matChassis, { parent: animGroup, embed: 0.010 * S }
  );

  const scanHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.078 * S, 0.010 * S, 2, 2.3));
  const scanHead = markNamedPart(makeMesh('barcode_scanner_head', scanHeadGeo, matChassis));
  scanHead.position.set(scanX, L.deskH + 0.135 * S, scanZ + 0.052 * S);
  scanHead.rotation.x = 0.32;
  animGroup.add(scanHead);
  scanHeadGeo.dispose();

  const scanLensGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const scanLens = makeMesh('barcode_scanner_laser', scanLensGeo, matGlow, false);
  scanLens.position.set(scanX, L.deskH + 0.122 * S, scanZ + 0.088 * S);
  scanLens.rotation.x = 0.32;
  animGroup.add(scanLens);
  scanLensGeo.dispose();

  const rfidX = -L.deskW * 0.33;
  const rfidZ = 0.15 * S;
  const rfidGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.11 * S, 0.008 * S, 2, 2.4);
  const rfidPad = markNamedPart(makeMesh('library_rfid_reader', rfidGeo, matDarkMetal));
  rfidPad.position.set(rfidX, L.deskH + 0.009 * S, rfidZ);
  animGroup.add(rfidPad);
  rfidGeo.dispose();

  mountSurfaceDecal('rfid_tap_decal', rfidPad, matRfidDecal, [0.088 * S, 0.088 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bookX = -L.deskW * 0.34;
  const bookZ = -0.10 * S;
  const bookGeoA = makeRoundedBox(0.16 * S, 0.034 * S, 0.22 * S, 0.006 * S, 1, 2.5);
  const bookA = markNamedPart(makeMesh('library_ref_book_1', bookGeoA, matBookA));
  bookA.position.set(bookX, L.deskH + 0.017 * S, bookZ);
  bookA.rotation.y = 0.12;
  animGroup.add(bookA);
  bookGeoA.dispose();

  const bookGeoB = makeRoundedBox(0.145 * S, 0.028 * S, 0.20 * S, 0.005 * S, 1, 2.5);
  const bookB = makeMesh('library_ref_book_2', bookGeoB, matBookB);
  bookB.position.set(bookX + 0.008 * S, L.deskH + 0.048 * S, bookZ - 0.004 * S);
  bookB.rotation.y = -0.06;
  animGroup.add(bookB);
  bookGeoB.dispose();

  const pageGeo = makeRoundedBox(0.148 * S, 0.022 * S, 0.208 * S, 0.002 * S, 1, 2.5);
  const pageBlock = makeMesh('library_ref_book_pages', pageGeo, matPaper);
  pageBlock.position.set(bookX + 0.004 * S, L.deskH + 0.017 * S, bookZ);
  pageBlock.rotation.y = 0.12;
  animGroup.add(pageBlock);
  pageGeo.dispose();

  // 6. Optional Privacy Study Carrel Hood, Overhead Shelf, Plaque & Task Lamp
  if (hasPrivacyCarrel) {
    const carrelY = L.deskH + L.carrelH * 0.5 - 0.008 * S;
    const backWallGeo = makeRecessedPanel(L.deskW, L.carrelH, L.carrelThick, 0.034 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
    const backWall = markNamedPart(makeMesh('carrel_back_wall', backWallGeo, matWood));
    backWall.position.set(0, carrelY, -L.deskD * 0.5 + L.carrelThick * 0.5);
    animGroup.add(backWall);
    backWallGeo.dispose();

    const acousticBackGeo = makeRoundedBox(L.deskW - 0.09 * S, L.carrelH - 0.09 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    const acousticBack = makeMesh('carrel_acoustic_insert', acousticBackGeo, matAcoustic);
    acousticBack.position.set(0, carrelY, -L.deskD * 0.5 + L.carrelThick - 0.004 * S);
    animGroup.add(acousticBack);
    acousticBackGeo.dispose();

    const sideCarrelD = L.deskD * 0.72;
    const sideCarrelGeo = makeRoundedBox(L.carrelThick, L.carrelH, sideCarrelD, 0.012 * S, 2, L.smooth);
    for (const sgn of [-1, 1]) {
      const sideCarrel = markNamedPart(makeMesh(`carrel_side_wall_${sgn > 0 ? 'l' : 'r'}`, sideCarrelGeo, matWood));
      sideCarrel.position.set(
        sgn * (L.deskW * 0.5 - L.carrelThick * 0.5),
        carrelY,
        -L.deskD * 0.5 + sideCarrelD * 0.5
      );
      animGroup.add(sideCarrel);
    }
    sideCarrelGeo.dispose();

    const headerD = 0.22 * S;
    const headerThick = 0.036 * S;
    const headerY = L.deskH + L.carrelH - headerThick * 0.5 - 0.008 * S;
    const headerGeo = makeRoundedBox(L.deskW - L.carrelThick * 2 + 0.012 * S, headerThick, headerD, 0.010 * S, 2, L.smooth);
    const headerShelf = markNamedPart(makeMesh('carrel_top_shelf', headerGeo, matWood));
    headerShelf.position.set(0, headerY, -L.deskD * 0.5 + headerD * 0.5 + 0.012 * S);
    animGroup.add(headerShelf);
    headerGeo.dispose();

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const plaqueFrame = markNamedPart(makeMesh('carrel_terminal_plaque', plaqueFrameGeo, matTrim));
    mountOnBounds(plaqueFrame, headerShelf, '+z', 0.002 * S, [0, 0.018 * S, 0], animGroup);
    plaqueFrameGeo.dispose();

    mountSurfaceDecal('carrel_plaque_text', plaqueFrame, matPlaqueDecal, [0.34 * S, 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lightBarGeo = makeRoundedBox(L.deskW * 0.54, 0.016 * S, 0.032 * S, 0.006 * S, 1, 2.4);
    const lightBar = markNamedPart(makeMesh('carrel_task_light_bar', lightBarGeo, matLampGlow, false));
    lightBar.position.set(0, headerY - headerThick * 0.5 - 0.008 * S, -L.deskD * 0.5 + headerD * 0.55);
    animGroup.add(lightBar);
    lightBarGeo.dispose();
  } else {
    const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.058 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const frontPlaque = markNamedPart(makeMesh('desk_front_plaque', frontPlaqueGeo, matTrim));
    frontPlaque.position.set(0, L.deskH - L.topThick * 0.5, L.deskD * 0.5 + 0.006 * S);
    animGroup.add(frontPlaque);
    frontPlaqueGeo.dispose();

    mountSurfaceDecal('desk_plaque_text', frontPlaque, matPlaqueDecal, [0.29 * S, 0.048 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('monitor_slot', monitorOffset, [0, L.monH * 0.5 + 0.008 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', keyboardOffset, [0, 0.014 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_library_terminal',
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