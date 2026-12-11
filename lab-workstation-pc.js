// Asset: lab_workstation_pc | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Ergonomic lab workstation bench with dual-screen telemetry rig, windowed PC tower, and sliding equipment drawer.
// Rig: hinge_mechanism (drawer_lab_pivot prismatic_slide + monitor_tilt_pivot rigid_pivot), bottom-only alignment.

export const meta = {
  id: 'lab_workstation_pc',
  name: 'Lab Workstation PC',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'interactive_terminal', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['lab', 'workstation', 'pc', 'computer', 'desk', 'monitor', 'office', 'science', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary desk work surface for small lab instruments, notebooks, or peripherals',
    interior_socket: 'Inside sliding under-desk equipment drawer for calibration tools or drives',
    top_stack: 'Flat top chassis of the workstation PC tower for external drives or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'carbon_lab', 'retro_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.20,
      max: 1.70,
      step: 0.05
    },
    dualMonitor: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Dual-Screen Lab',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.45, dualMonitor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Monitor Bench',
      values: { colorway: 'retro_sage', accentColor: '', widthSpan: 1.20, dualMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Wide Carbon Research Rig',
      values: { colorway: 'carbon_lab', accentColor: '', widthSpan: 1.70, dualMonitor: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Shift Telemetry Rig',
      values: { colorway: 'carbon_lab', accentColor: '#00E5FF', widthSpan: 1.50, dualMonitor: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Screen Console',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', widthSpan: 1.60, dualMonitor: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_lab_chair',
    'dual_channel_oscilloscope',
    'modular_server_rack',
    'smart_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'carbon_lab', 'retro_sage'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
  const dualMonitor = options.dualMonitor !== undefined ? Boolean(options.dualMonitor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, dualMonitor, openAmount, nightMode, scale: S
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
    clinical_white: {
      shell: '#E6ECEF', top: '#CBD4DC', frame: '#AEB9C4', dark: '#2F3640',
      matPad: '#39424E', mug: '#F2F5F7', glow: '#00E5FF', screenBg: '#0B1626'
    },
    carbon_lab: {
      shell: '#353C47', top: '#282D36', frame: '#7D8794', dark: '#1D2129',
      matPad: '#222730', mug: '#C93B4B', glow: '#FF9E2C', screenBg: '#0E1420'
    },
    retro_sage: {
      shell: '#CFD4C5', top: '#B6BDA8', frame: '#6A7368', dark: '#383E3A',
      matPad: '#49544C', mug: '#E6B84C', glow: '#3FB950', screenBg: '#0C1A16'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deskW = widthSpan * S;
  const deskH = 0.75 * S;
  const deskD = 0.74 * S;
  const topThick = 0.048 * S;
  const legH = deskH - topThick;
  const towerW = 0.22 * S;
  const towerH = 0.44 * S;
  const towerD = 0.44 * S;
  const towerX = deskW * 0.5 - towerW * 0.5 - 0.055 * S;
  const towerZ = -0.05 * S;
  const monW = 0.58 * S;
  const monH = 0.34 * S;
  const mon1X = -0.08 * S;
  const mon1Y = deskH + 0.33 * S;
  const mon1Z = -deskD * 0.25;
  const mon2W = 0.24 * S;
  const mon2H = 0.37 * S;
  const drawerW = 0.44 * S;
  const drawerH = 0.11 * S;
  const drawerD = 0.46 * S;
  const drawerX = -deskW * 0.5 + drawerW * 0.5 + 0.15 * S;
  const drawerY = deskH - topThick - drawerH * 0.5 - 0.016 * S;
  const drawerStroke = 0.28 * S;

  const L = strictLayout({
    S, deskW, deskH, deskD, topThick, legH,
    towerW, towerH, towerD, towerX, towerZ,
    monW, monH, mon1X, mon1Y, mon1Z, mon2W, mon2H,
    drawerW, drawerH, drawerD, drawerX, drawerY, drawerStroke,
    smooth: roleProfile.smoothness || 2.55
  });

  const matShell = makeMat('mat_lab_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTop = makeMat('mat_lab_top', 'secondary_trim', {
    color: pal.top, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_lab_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_lab_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
  });
  const matPad = makeMat('mat_lab_deskpad', 'secondary_trim', {
    color: pal.matPad, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMug = makeMat('mat_lab_mug', 'cloth_accent', {
    color: pal.mug, roughness: 0.32, metalness: 0.04
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMainScreen = makeCanvasDecal('mat_lab_main_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.18)';
    ctx2d.lineWidth = 1;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 36); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 48; gy < h - 16; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#152840';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LAB-OS v4.2 // TELEMETRY CORE', 16, 23, w - 130);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('ONLINE', w - 88, 23, 76);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = 22 + (i / 40) * (w * 0.56);
      const y = h * 0.48 + Math.sin(i * 0.55) * 34 + Math.cos(i * 1.1) * 14;
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = 22 + (i / 40) * (w * 0.56);
      const y = h * 0.76 + Math.sin(i * 0.35 + 1.2) * 18;
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    const barX0 = Math.floor(w * 0.65);
    ctx2d.fillStyle = '#122238';
    ctx2d.fillRect(barX0, 48, w - barX0 - 18, h - 68);
    const bars = [0.78, 0.54, 0.91, 0.66, 0.42];
    bars.forEach((val, idx) => {
      const bx = barX0 + 14 + idx * 28;
      const bh = Math.floor(val * 120);
      ctx2d.fillStyle = idx === 2 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, h - 38 - bh, 18, bh);
    });
    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('TEMP 38.4C | 12.1V', barX0 + 12, 68, w - barX0 - 34);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matSideScreen = makeCanvasDecal('mat_lab_side_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#152840';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('NODE // LOGS', 14, 22, w - 28);
    const lines = [
      '> INIT KERNEL_01',
      '> SENSOR_BUS: OK',
      '> SPECTRO: 98.4%',
      '> COOLANT: 24.1C',
      '> GPU_0: 42% LOAD',
      '> GPU_1: 39% LOAD',
      '> SYNC: LOCKED',
      '> PACKET: 0 LOSS',
      '> CALIBRATION OK',
      '> READY_'
    ];
    ctx2d.font = '13px monospace';
    lines.forEach((ln, idx) => {
      ctx2d.fillStyle = idx % 3 === 0 ? '#00E5FF' : '#B8D4E8';
      ctx2d.fillText(ln, 14, 64 + idx * 36, w - 28);
    });
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, h - 76, w - 28, 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('DIAGNOSTIC PASS', 24, h - 42, w - 48);
  }, {
    width: 256, height: 512, transparent: false, roughness: 0.14, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.82 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.82
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lab_shell) matByName.mat_lab_shell.color.set(p.shell);
    if (matByName.mat_lab_top) matByName.mat_lab_top.color.set(p.top);
    if (matByName.mat_lab_frame) matByName.mat_lab_frame.color.set(p.frame);
    if (matByName.mat_lab_dark) matByName.mat_lab_dark.color.set(p.dark);
    if (matByName.mat_lab_deskpad) matByName.mat_lab_deskpad.color.set(p.matPad);
    if (matByName.mat_lab_mug) matByName.mat_lab_mug.color.set(p.mug);
    if (matByName.mat_lab_glow) {
      matByName.mat_lab_glow.color.set(g);
      setDayEmissive(matByName.mat_lab_glow, g, 0.24);
      setNightEmissive(matByName.mat_lab_glow, g, 1.45);
    }
    if (matByName.mat_lab_main_screen) {
      setDayEmissive(matByName.mat_lab_main_screen, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_lab_main_screen, '#FFFFFF', 0.85);
    }
    if (matByName.mat_lab_side_screen) {
      setDayEmissive(matByName.mat_lab_side_screen, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_lab_side_screen, '#FFFFFF', 0.82);
    }
  });

  // ---- 1. Ergonomic Lab Bench Structure (Tabletop, Steel C-Frame Legs, Rear Cable Spine) ----
  const topGeo = makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.014 * S, 2, L.smooth);
  const topMesh = markNamedPart(makeMesh('workstation_tabletop', topGeo, matTop));
  topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const grommetGeo = makeRecessedPanel(0.22 * S, 0.016 * S, 0.068 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const grommet = makeMesh('desk_cable_grommet', grommetGeo, matDark);
  grommet.position.set(0.16 * S, L.deskH + 0.002 * S, -L.deskD * 0.36);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.legH - 0.012 * S, 0.078 * S, 0.012 * S, 2, L.smooth));
  const footSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.032 * S, L.deskD - 0.08 * S, 0.010 * S, 2, L.smooth));
  const topBrkGeo = makeRoundedBox(0.068 * S, 0.032 * S, L.deskD - 0.14 * S, 0.008 * S, 1, L.smooth);
  const padGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.014 * S], [0, 0.014 * S]], 10);

  const legX = L.deskW * 0.5 - 0.095 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const col = markNamedPart(makeMesh(`bench_leg_${tag}`, colGeo, matFrame));
    col.position.set(sgn * legX, 0.024 * S + (L.legH - 0.012 * S) * 0.5, -0.05 * S);

    const skid = makeMesh(`bench_foot_skid_${tag}`, footSkidGeo, matFrame);
    skid.position.set(sgn * legX, 0.012 * S + 0.016 * S, 0);

    const topBrk = makeMesh(`bench_top_bracket_${tag}`, topBrkGeo, matDark);
    topBrk.position.set(sgn * legX, L.deskH - L.topThick - 0.014 * S, 0);

    animGroup.add(col, skid, topBrk);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const footPad = makeMesh(`bench_foot_pad_${tag}_${fTag}`, padGeo, matDark);
      footPad.position.set(sgn * legX, 0, sz * (L.deskD * 0.5 - 0.11 * S));
      animGroup.add(footPad);
    }
  }
  colGeo.dispose(); footSkidGeo.dispose(); topBrkGeo.dispose(); padGeo.dispose();

  makeStrutBetween('bench_lower_crossbar', [-legX, 0.22 * S, -0.05 * S], [legX, 0.22 * S, -0.05 * S], 0.020 * S, matFrame, { parent: animGroup, embed: 0.020 * S });
  makeStrutBetween('bench_upper_beam', [-legX, L.deskH - L.topThick - 0.022 * S, -0.05 * S], [legX, L.deskH - L.topThick - 0.022 * S, -0.05 * S], 0.022 * S, matDark, { parent: animGroup, embed: 0.020 * S });

  // Rear modesty panel & cable management trough (BACK 3/4 detail)
  const rearPanelW = L.deskW - 0.24 * S;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, 0.21 * S, 0.032 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('desk_rear_modesty', rearPanelGeo, matShell));
  rearPanel.position.set(0, L.deskH - L.topThick - 0.115 * S, -L.deskD * 0.5 + 0.075 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(rearPanelW * 0.56, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`desk_rear_louver_${i + 1}`, louverGeo, matFrame);
    slat.position.set(0, L.deskH - L.topThick - 0.08 * S - i * 0.034 * S, -L.deskD * 0.5 + 0.056 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const cableTrayGeo = makeRecessedPanel(L.deskW * 0.58, 0.068 * S, 0.086 * S, 0.010 * S, 0.054 * S, 0.004 * S, { upAxis: '+y' });
  const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', cableTrayGeo, matDark));
  cableTray.position.set(0, L.deskH - L.topThick - 0.16 * S, -L.deskD * 0.5 + 0.135 * S);
  animGroup.add(cableTray);
  cableTrayGeo.dispose();

  // ---- 2. Sliding Under-Desk Lab Equipment Drawer (prismatic_slide) ----
  const drawerShellGeo = makeRecessedPanel(L.drawerW + 0.034 * S, L.drawerH + 0.032 * S, L.drawerD + 0.024 * S, 0.015 * S, L.drawerD * 0.94, 0.006 * S, { upAxis: '+z' });
  const drawerShell = makeMesh('drawer_lab_housing', drawerShellGeo, matDark);
  drawerShell.position.set(L.drawerX, L.drawerY, L.deskD * 0.5 - 0.065 * S - L.drawerD * 0.5);
  animGroup.add(drawerShell);
  drawerShellGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_lab_pivot', animGroup, [L.drawerX, L.drawerY, L.deskD * 0.5 - 0.055 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_lab_box', drawerBoxGeo, matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const drawerFront = makeMesh('drawer_lab_front', drawerFrontGeo, matShell);
  drawerFront.position.set(0, 0, 0.008 * S);

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, L.smooth));
  const drawerPull = makeMesh('drawer_lab_handle', drawerPullGeo, matFrame);
  drawerPull.position.set(0, 0, 0.025 * S);

  const calDriveGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.5);
  const calDrive1 = makeMesh('drawer_cal_drive_1', calDriveGeo, matDark);
  calDrive1.position.set(-0.08 * S, -0.024 * S, -L.drawerD * 0.42);
  const calDrive2 = makeMesh('drawer_cal_drive_2', calDriveGeo, matFrame);
  calDrive2.position.set(0.08 * S, -0.024 * S, -L.drawerD * 0.48);
  calDrive2.rotation.y = 0.08;
  drawerOff.add(drawerBox, drawerFront, drawerPull, calDrive1, calDrive2);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose(); calDriveGeo.dispose();

  // ---- 3. Hero Lab Workstation PC Tower (Right Side of Tabletop) ----
  const towerGrp = makeGroup('pc_tower_assembly');
  towerGrp.position.set(L.towerX, L.deskH, L.towerZ);
  animGroup.add(towerGrp);

  const tFootH = 0.016 * S;
  const tFootGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, tFootH], [0, tFootH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tf = makeMesh(`pc_tower_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tFootGeo, matDark);
      tf.position.set(sx * (L.towerW * 0.36), 0, sz * (L.towerD * 0.38));
      towerGrp.add(tf);
    }
  }
  tFootGeo.dispose();

  const towerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.016 * S, 2, L.smooth));
  const towerBody = markNamedPart(makeMesh('pc_tower_chassis', towerBodyGeo, matShell));
  towerBody.position.set(0, tFootH + L.towerH * 0.5, 0);
  towerGrp.add(towerBody);
  towerBodyGeo.dispose();

  // Front intake bay, louvers, LED bar, and power button (+Z face)
  const frontBayGeo = makeRecessedPanel(L.towerW * 0.78, L.towerH * 0.58, 0.022 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('pc_front_intake', frontBayGeo, matDark));
  frontBay.position.set(0, tFootH + L.towerH * 0.42, L.towerD * 0.5 + 0.003 * S);
  towerGrp.add(frontBay);
  frontBayGeo.dispose();

  const tLouverGeo = makeRoundedBox(L.towerW * 0.62, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`pc_front_louver_${i + 1}`, tLouverGeo, matFrame);
    lv.position.set(0, tFootH + L.towerH * 0.24 + i * 0.056 * S, L.towerD * 0.5 + 0.005 * S);
    towerGrp.add(lv);
  }
  tLouverGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.010 * S, L.towerH * 0.76, 0.010 * S, 0.003 * S, 1, 2.4);
  const ledStrip = makeMesh('pc_front_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(-L.towerW * 0.42, tFootH + L.towerH * 0.50, L.towerD * 0.5 + 0.006 * S);
  const pwrRing = makeMesh('pc_power_button', new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 16), matGlow, false);
  pwrRing.position.set(0.048 * S, tFootH + L.towerH * 0.84, L.towerD * 0.5 + 0.006 * S);
  const ioBar = makeMesh('pc_front_io_bar', makeRoundedBox(0.072 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.4), matDark);
  ioBar.position.set(-0.022 * S, tFootH + L.towerH * 0.84, L.towerD * 0.5 + 0.004 * S);
  towerGrp.add(ledStrip, pwrRing, ioBar);
  ledStripGeo.dispose();

  // Tempered glass inner side window (-X face facing the user) + visible internal hardware
  const winFrameGeo = makeRecessedPanel(0.020 * S, L.towerH * 0.72, L.towerD * 0.74, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' });
  const winFrame = makeMesh('pc_side_window_frame', winFrameGeo, matDark);
  winFrame.position.set(-L.towerW * 0.5 - 0.002 * S, tFootH + L.towerH * 0.52, -0.01 * S);
  const gpuBlock = makeMesh('pc_internal_gpu', makeRoundedBox(0.010 * S, 0.042 * S, L.towerD * 0.54, 0.004 * S, 1, 2.4), matFrame);
  gpuBlock.position.set(-L.towerW * 0.5 - 0.003 * S, tFootH + L.towerH * 0.42, -0.02 * S);
  const cpuRing = makeMesh('pc_internal_cooler_ring', new THREE.TorusGeometry(0.036 * S, 0.006 * S, 8, 18), matGlow, false);
  cpuRing.rotation.y = Math.PI / 2;
  cpuRing.position.set(-L.towerW * 0.5 - 0.004 * S, tFootH + L.towerH * 0.64, -0.04 * S);
  const glassGeo = makeRoundedBox(0.006 * S, L.towerH * 0.66, L.towerD * 0.68, 0.002 * S, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('pc_tempered_glass', glassGeo, matGlass, false));
  glassPane.position.set(-L.towerW * 0.5 - 0.010 * S, tFootH + L.towerH * 0.52, -0.01 * S);
  towerGrp.add(winFrame, gpuBlock, cpuRing, glassPane);
  winFrameGeo.dispose(); glassGeo.dispose();

  // Top exhaust vent (+Y) and Rear I/O panel (-Z) for TOP DOWN & BACK 3/4 views
  const topVentGeo = makeRecessedPanel(L.towerW * 0.72, 0.016 * S, L.towerD * 0.66, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const topVent = makeMesh('pc_top_vent', topVentGeo, matDark);
  topVent.position.set(0, tFootH + L.towerH + 0.002 * S, -0.02 * S);
  const rearIoGeo = makeRecessedPanel(L.towerW * 0.76, L.towerH * 0.74, 0.018 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearIo = makeMesh('pc_rear_io_bay', rearIoGeo, matDark);
  rearIo.position.set(0, tFootH + L.towerH * 0.48, -L.towerD * 0.5 - 0.002 * S);
  towerGrp.add(topVent, rearIo);
  topVentGeo.dispose(); rearIoGeo.dispose();

  makeStrutBetween('pc_wifi_antenna_1', [-0.04 * S, tFootH + L.towerH * 0.76, -L.towerD * 0.5], [-0.06 * S, tFootH + L.towerH * 0.96, -L.towerD * 0.5 - 0.03 * S], [0.006 * S, 0.004 * S], matDark, { parent: towerGrp });
  makeStrutBetween('pc_wifi_antenna_2', [0.04 * S, tFootH + L.towerH * 0.76, -L.towerD * 0.5], [0.06 * S, tFootH + L.towerH * 0.96, -L.towerD * 0.5 - 0.03 * S], [0.006 * S, 0.004 * S], matDark, { parent: towerGrp });

  // Power & telemetry cable routing from PC tower rear into desk cable grommet
  const cableGeo = makeTaperedTube([
    [L.towerX, L.deskH + 0.14 * S, L.towerZ - L.towerD * 0.5],
    [L.towerX - 0.08 * S, L.deskH + 0.08 * S, -L.deskD * 0.42],
    [0.16 * S, L.deskH + 0.02 * S, -L.deskD * 0.36],
    [0.16 * S, L.deskH - 0.04 * S, -L.deskD * 0.36]
  ], 0.008 * S, 12, 8);
  const cableMesh = makeMesh('pc_rear_power_cable', cableGeo, matDark);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- 4. Articulated Monitor Clamp, Primary Widescreen Display & Optional Vertical Monitor ----
  const postX = L.mon1X - 0.04 * S;
  const postZ = -L.deskD * 0.5 + 0.055 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.095 * S, 0.010 * S, 2, L.smooth));
  const clampMesh = markNamedPart(makeMesh('monitor_desk_clamp', clampGeo, matDark));
  clampMesh.position.set(postX, L.deskH - 0.005 * S, postZ);
  const rColumn = 0.020 * S;
  const colPostGeo = makeLatheProfile([[0, 0], [rColumn, 0], [rColumn, 0.42 * S], [0, 0.42 * S]], 12);
  const colPost = markNamedPart(makeMesh('monitor_stand_post', colPostGeo, matFrame));
  colPost.position.set(postX, L.deskH + 0.02 * S, postZ);
  animGroup.add(clampMesh, colPost);
  clampGeo.dispose(); colPostGeo.dispose();

  makeStrutBetween('monitor_main_arm', [postX, L.mon1Y, postZ], [L.mon1X, L.mon1Y, L.mon1Z - 0.022 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

  const monitorTiltPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [L.mon1X, L.mon1Y, L.mon1Z], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 22] },
    defaultOpenRatio: openAmount
  }));
  const mon1Off = makeOffsetGroup(monitorTiltPivot, 'monitor_tilt_offset', { rot: [-0.04 + openAmount * 0.14, 0, 0] });

  const mon1BodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, 0.030 * S, 0.012 * S, 2, L.smooth));
  const mon1Body = markNamedPart(makeMesh('monitor_main_chassis', mon1BodyGeo, matDark));
  const mon1Vesa = makeMesh('monitor_main_vesa', makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.006 * S, 1, 2.5), matFrame);
  mon1Vesa.position.set(0, 0, -0.020 * S);
  const mon1ScreenPlate = makeMesh('monitor_main_plate', makeRoundedBox(L.monW - 0.028 * S, L.monH - 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5), matDark);
  mon1ScreenPlate.position.set(0, 0, 0.015 * S);
  const mon1Led = makeMesh('monitor_main_status_led', makeRoundedBox(0.022 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
  mon1Led.position.set(L.monW * 0.40, -L.monH * 0.47, 0.016 * S);
  mon1Off.add(mon1Body, mon1Vesa, mon1ScreenPlate, mon1Led);
  mon1BodyGeo.dispose();

  mountSurfaceDecal('monitor_main_screen', mon1ScreenPlate, matMainScreen, [L.monW - 0.042 * S, L.monH - 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: mon1Off
  });

  if (dualMonitor) {
    // Overhead monitor task lightbar + secondary vertical portrait telemetry monitor
    const lightBar = markNamedPart(makeMesh('monitor_task_lightbar', makeRoundedBox(0.32 * S, 0.020 * S, 0.028 * S, 0.008 * S, 1, 2.5), matDark));
    lightBar.position.set(0, L.monH * 0.5 + 0.014 * S, 0.014 * S);
    const lightStrip = makeMesh('monitor_lightbar_diffuser', makeRoundedBox(0.28 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4), matGlow, false);
    lightStrip.position.set(0, L.monH * 0.5 + 0.004 * S, 0.020 * S);
    mon1Off.add(lightBar, lightStrip);

    const mon2X = L.mon1X - L.monW * 0.5 - L.mon2W * 0.5 - 0.042 * S;
    const mon2Z = L.mon1Z + 0.055 * S;
    makeStrutBetween('monitor_side_arm', [postX, L.mon1Y + 0.02 * S, postZ], [mon2X, L.mon1Y, mon2Z - 0.022 * S], 0.013 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

    const mon2Grp = makeGroup('monitor_side_assembly');
    mon2Grp.position.set(mon2X, L.mon1Y, mon2Z);
    mon2Grp.rotation.y = 0.28;
    animGroup.add(mon2Grp);

    const mon2BodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mon2W, L.mon2H, 0.028 * S, 0.010 * S, 2, L.smooth));
    const mon2Body = markNamedPart(makeMesh('monitor_side_chassis', mon2BodyGeo, matDark));
    const mon2Vesa = makeMesh('monitor_side_vesa', makeRoundedBox(0.095 * S, 0.095 * S, 0.020 * S, 0.005 * S, 1, 2.5), matFrame);
    mon2Vesa.position.set(0, 0, -0.018 * S);
    const mon2Plate = makeMesh('monitor_side_plate', makeRoundedBox(L.mon2W - 0.024 * S, L.mon2H - 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.5), matDark);
    mon2Plate.position.set(0, 0, 0.014 * S);
    mon2Grp.add(mon2Body, mon2Vesa, mon2Plate);
    mon2BodyGeo.dispose();

    mountSurfaceDecal('monitor_side_screen', mon2Plate, matSideScreen, [L.mon2W - 0.036 * S, L.mon2H - 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: mon2Grp
    });
  }

  // ---- 5. Desktop Peripherals (Anti-Static Mat, Mechanical Keyboard, Mouse, Lab Dock, Mug) ----
  const padMesh = makeMesh('workstation_desk_mat', makeRoundedBox(0.68 * S, 0.006 * S, 0.30 * S, 0.003 * S, 1, 2.6), matPad);
  padMesh.position.set(L.mon1X + 0.02 * S, L.deskH + 0.003 * S, 0.14 * S);
  animGroup.add(padMesh);

  const kbGrp = makeGroup('lab_keyboard_assembly');
  kbGrp.position.set(L.mon1X - 0.04 * S, L.deskH + 0.006 * S, 0.15 * S);
  animGroup.add(kbGrp);

  const kbBase = markNamedPart(makeMesh('lab_keyboard_chassis', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.018 * S, 0.13 * S, 0.006 * S, 1, 2.5)), matFrame));
  kbBase.position.set(0, 0.009 * S, 0);
  const kbKeysMain = makeMesh('lab_keyboard_keys_main', makeRoundedBox(0.24 * S, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.4), matDark);
  kbKeysMain.position.set(-0.045 * S, 0.020 * S, 0.004 * S);
  const kbKeysNum = makeMesh('lab_keyboard_keys_num', makeRoundedBox(0.068 * S, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.4), matShell);
  kbKeysNum.position.set(0.125 * S, 0.020 * S, 0.004 * S);
  const kbEscKey = makeMesh('lab_keyboard_esc', makeRoundedBox(0.018 * S, 0.011 * S, 0.018 * S, 0.003 * S, 1, 2.4), matGlow, false);
  kbEscKey.position.set(-0.152 * S, 0.021 * S, -0.036 * S);
  kbGrp.add(kbBase, kbKeysMain, kbKeysNum, kbEscKey);

  const mouseBody = markNamedPart(makeMesh('lab_wireless_mouse', makeRoundedBox(0.066 * S, 0.030 * S, 0.108 * S, 0.016 * S, 2, 2.2), matShell));
  mouseBody.position.set(L.mon1X + 0.23 * S, L.deskH + 0.021 * S, 0.16 * S);
  mouseBody.rotation.y = -0.10;
  const mouseWheel = makeMesh('lab_mouse_wheel', new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 12), matDark);
  mouseWheel.rotation.y = Math.PI / 2;
  mouseWheel.position.set(L.mon1X + 0.23 * S, L.deskH + 0.034 * S, 0.132 * S);
  animGroup.add(mouseBody, mouseWheel);

  // Compact lab diagnostic USB-C interface dock
  const dockX = L.mon1X - 0.34 * S;
  const dockZ = 0.06 * S;
  const dockBox = markNamedPart(makeMesh('lab_diagnostic_dock', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.040 * S, 0.11 * S, 0.008 * S, 2, L.smooth)), matDark));
  dockBox.position.set(dockX, L.deskH + 0.020 * S, dockZ);
  const rKnob = 0.014 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob, 0.014 * S], [rKnob * 0.85, 0.018 * S], [0, 0.018 * S]], 10);
  const dockKnob1 = makeMesh('lab_dock_knob_1', knobGeo, matFrame);
  dockKnob1.rotation.x = Math.PI / 2;
  dockKnob1.position.set(dockX - 0.032 * S, L.deskH + 0.022 * S, dockZ + 0.052 * S);
  const dockKnob2 = makeMesh('lab_dock_knob_2', knobGeo, matFrame);
  dockKnob2.rotation.x = Math.PI / 2;
  dockKnob2.position.set(dockX + 0.028 * S, L.deskH + 0.022 * S, dockZ + 0.052 * S);
  const dockLed = makeMesh('lab_dock_led', makeRoundedBox(0.016 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
  dockLed.position.set(dockX, L.deskH + 0.032 * S, dockZ + 0.054 * S);
  animGroup.add(dockBox, dockKnob1, dockKnob2, dockLed);
  knobGeo.dispose();

  // Lab coffee mug near front-left corner
  const mugX = -L.deskW * 0.5 + 0.14 * S;
  const mugZ = L.deskD * 0.28;
  const mugGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.088 * S],
    [0.035 * S, 0.092 * S], [0.031 * S, 0.086 * S], [0.029 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const mugMesh = makeMesh('lab_coffee_mug', mugGeo, matMug);
  mugMesh.position.set(mugX, L.deskH, mugZ);
  const mugHandle = makeMesh('lab_mug_handle', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12, Math.PI), matMug);
  mugHandle.rotation.z = -Math.PI / 2;
  mugHandle.rotation.y = 0.45;
  mugHandle.position.set(mugX + 0.036 * S, L.deskH + 0.048 * S, mugZ);
  animGroup.add(mugMesh, mugHandle);
  mugGeo.dispose();

  // ---- 6. Sockets, Colliders & Finalize ----
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.towerX, L.deskH + tFootH + L.towerH + 0.008 * S, L.towerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_workstation_main',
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