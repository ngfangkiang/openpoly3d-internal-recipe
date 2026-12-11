// Asset: office_laser_printer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Persona: apple_minimal_saas

export const meta = {
  id: 'office_laser_printer',
  name: 'Office Laser Printer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_equipment', 'openable_scanner_lid', 'sliding_paper_tray', 'customizable_colorway'],
  sceneTags: ['office', 'printer', 'laser', 'scanner', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of closed scanner lid or ADF hood for stacking folders or small office props',
    interior_socket: 'Inside sliding primary paper cassette for paper reams or pickups',
    slot_1: 'Recessed front output catch bay for printed documents or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_white',
      options: ['studio_white', 'graphite_pro', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasAutoFeeder: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio White Pro MFP',
      values: { colorway: 'studio_white', accentColor: '', trayTiers: 2, hasAutoFeeder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desktop Laser',
      values: { colorway: 'studio_white', accentColor: '', trayTiers: 1, hasAutoFeeder: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Enterprise 3-Tier Copier',
      values: { colorway: 'graphite_pro', accentColor: '', trayTiers: 3, hasAutoFeeder: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Scan Standby',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', trayTiers: 2, hasAutoFeeder: false, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Print Tower',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', trayTiers: 3, hasAutoFeeder: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_paper_shredder',
    'ergonomic_office_desk',
    'dual_monitor_workstation',
    'rolling_file_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_white', 'graphite_pro', 'retro_beige'], 'studio_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayTiers = clampInt(options.trayTiers, 1, 3, 2);
  const hasAutoFeeder = options.hasAutoFeeder !== undefined ? Boolean(options.hasAutoFeeder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayTiers, hasAutoFeeder, openAmount, nightMode, scale: S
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
    studio_white: { body: '#EAEFF4', trim: '#3B424D', metal: '#BAC5D0', rubber: '#262A30', glow: '#00E5FF', paper: '#F8F6F0' },
    graphite_pro: { body: '#434A55', trim: '#252A32', metal: '#A8B5C4', rubber: '#1C1F24', glow: '#38E8A0', paper: '#F5F4EE' },
    retro_beige:  { body: '#DDD3BE', trim: '#5B5347', metal: '#B8AD9E', rubber: '#2F2B26', glow: '#FF9E2C', paper: '#FAF7EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smooth = roleProfile.smoothness || 2.5;

  const baseW = 0.58 * S;
  const baseD = 0.54 * S;
  const footH = 0.032 * S;
  const plinthH = 0.036 * S;
  const tierH = 0.132 * S;
  const trayStackH = trayTiers * tierH;
  const engineH = 0.245 * S;
  const scannerH = 0.068 * S;
  const lidH = 0.044 * S;
  const trayBaseY = footH + plinthH;
  const engineBaseY = trayBaseY + trayStackH;
  const scannerBaseY = engineBaseY + engineH;
  const lidHingeY = scannerBaseY + scannerH;
  const lidHingeZ = -baseD * 0.5 + 0.022 * S;
  const drawerW = baseW - 0.088 * S;
  const drawerH = tierH - 0.016 * S;
  const drawerD = baseD - 0.075 * S;
  const drawerStroke = 0.24 * S;
  const bayW = baseW * 0.68;
  const bayH = engineH * 0.56;
  const bayD = baseD * 0.64;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, tierH, trayStackH, engineH, scannerH, lidH,
    trayBaseY, engineBaseY, scannerBaseY, lidHingeY, lidHingeZ,
    drawerW, drawerH, drawerD, drawerStroke, bayW, bayH, bayD,
    trayTiers, hasAutoFeeder
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.06
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#9ED8F5', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_printer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matBtnStart = makeMat('mat_printer_btn_start', 'emissive_core', {
    color: '#2FB968', roughness: 0.32, metalness: 0.06,
    emissive: '#2FB968', emissiveIntensity: nightMode ? 0.65 : 0.10,
    dayEmissive: '#2FB968', dayEmissiveIntensity: 0.10,
    nightEmissive: '#2FB968', nightEmissiveIntensity: 0.65
  });
  const matBtnStop = makeMat('mat_printer_btn_stop', 'cloth_accent', {
    color: '#D64545', roughness: 0.38, metalness: 0.04
  });

  const matScreenDecal = makeCanvasDecal('mat_printer_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#182638';
    ctx2d.fillRect(14, 14, w - 28, 52);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(44, 40, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('READY · A4 LASER', 70, 49, w - 160);
    ctx2d.fillStyle = '#38E8A0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('01', w - 68, 48, 48);

    const bars = [
      { label: 'C', color: '#00C8FF', fill: 0.84 },
      { label: 'M', color: '#FF3B8D', fill: 0.72 },
      { label: 'Y', color: '#FFD23F', fill: 0.90 },
      { label: 'K', color: '#9AA8B8', fill: 0.64 }
    ];
    bars.forEach((b, idx) => {
      const bx = 24 + idx * 116;
      ctx2d.fillStyle = '#1C2A3B';
      ctx2d.fillRect(bx, 94, 96, 26);
      ctx2d.fillStyle = b.color;
      ctx2d.fillRect(bx + 4, 98, Math.round(88 * b.fill), 18);
      ctx2d.fillStyle = '#CBD7E6';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(b.label, bx + 40, 144, 24);
    });

    ctx2d.fillStyle = '#1B2D42';
    ctx2d.fillRect(24, 170, 210, 62);
    ctx2d.fillRect(256, 170, 232, 62);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('COPY / PRINT', 42, 209, 176);
    ctx2d.fillText('SCAN TO PDF', 276, 209, 192);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    dayEmissive: '#6EC8E8', dayEmissiveIntensity: 0.24,
    nightEmissive: '#8CE6FF', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_printer_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0F5FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('LASER PRO 800', 22, 54, w - 44);
    ctx2d.fillStyle = '#7FD4F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DUPLEX · 60 PPM · A4', 24, 94, w - 48);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_paper) matByName.mat_printer_paper.color.set(p.paper);
    if (matByName.mat_printer_glow) {
      matByName.mat_printer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_printer_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_printer_glow, gHex, 1.50);
    }
    if (matByName.mat_printer_screen) {
      setDayEmissive(matByName.mat_printer_screen, '#6EC8E8', 0.24);
      setNightEmissive(matByName.mat_printer_screen, '#8CE6FF', 1.15);
    }
  });

  // ---- 1. Rubber Leveling Feet & Chassis Plinth ----
  const rFoot = 0.030 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, 0.008 * S],
    [rFoot * 0.86, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.baseW * 0.5 - 0.068 * S), 0, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.024 * S, L.plinthH, L.baseD - 0.024 * S, 0.010 * S, 2, smooth));
  const plinth = markNamedPart(makeMesh('printer_plinth', plinthGeo, matTrim));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  // ---- 2. Lower Paper Tray Stack Chassis + Active Prismatic Paper Drawer ----
  const trayShellGeo = makeRecessedPanel(L.baseW, L.trayStackH, L.baseD, 0.036 * S, L.baseD * 0.72, 0.014 * S, { upAxis: '+z' });
  const trayShell = markNamedPart(makeMesh('printer_tray_chassis', trayShellGeo, matBody));
  trayShell.position.set(0, L.trayBaseY + L.trayStackH * 0.5, 0);
  animGroup.add(trayShell);
  trayShellGeo.dispose();

  // Top-most paper tier is the active articulated prismatic_slide drawer
  const activeTierIdx = L.trayTiers - 1;
  const activeTierY = L.trayBaseY + (activeTierIdx + 0.5) * L.tierH;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, activeTierY, L.baseD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH - 0.010 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('printer_tray_box_active', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const paperReamGeo = makeRoundedBox(L.drawerW - 0.068 * S, L.drawerH * 0.44, L.drawerD - 0.072 * S, 0.004 * S, 1, 2.8);
  const paperReam = markNamedPart(makeMesh('printer_tray_paper_ream', paperReamGeo, matPaper));
  paperReam.position.set(0, -L.drawerH * 0.06, -L.drawerD * 0.5);
  drawerOff.add(paperReam);
  paperReamGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH, 0.026 * S, 0.008 * S, 2, smooth));
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const gaugeGeo = makeRoundedBox(0.014 * S, L.drawerH * 0.46, 0.008 * S, 0.003 * S, 1, 2.6);

  const activeFascia = markNamedPart(makeMesh('printer_tray_fascia_active', fasciaGeo, matBody));
  activeFascia.position.set(0, 0, 0.010 * S);
  const activePull = makeMesh('printer_tray_pull_active', pullGeo, matMetal);
  activePull.position.set(0, 0.016 * S, 0.026 * S);
  const activeGauge = makeMesh('printer_tray_gauge_active', gaugeGeo, matTrim);
  activeGauge.position.set(-L.drawerW * 0.36, 0, 0.023 * S);
  drawerOff.add(activeFascia, activePull, activeGauge);

  // Additional lower static paper cassettes (when trayTiers >= 2)
  for (let ti = 0; ti < L.trayTiers - 1; ti++) {
    const ty = L.trayBaseY + (ti + 0.5) * L.tierH;
    const fMesh = makeMesh(`printer_tray_fascia_${ti + 1}`, fasciaGeo, matBody);
    fMesh.position.set(0, ty, L.baseD * 0.5 + 0.004 * S);
    const pMesh = makeMesh(`printer_tray_pull_${ti + 1}`, pullGeo, matMetal);
    pMesh.position.set(0, ty + 0.016 * S, L.baseD * 0.5 + 0.020 * S);
    const gMesh = makeMesh(`printer_tray_gauge_${ti + 1}`, gaugeGeo, matTrim);
    gMesh.position.set(-L.drawerW * 0.36, ty, L.baseD * 0.5 + 0.017 * S);
    animGroup.add(fMesh, pMesh, gMesh);
  }
  fasciaGeo.dispose(); pullGeo.dispose(); gaugeGeo.dispose();

  // ---- 3. Mid-Section Print Engine & Recessed Output Catch Bay ----
  const sideWallW = (L.baseW - L.bayW) * 0.5;
  const sidePillarGeo = makeRoundedBox(sideWallW, L.engineH, L.baseD, 0.014 * S, 2, smooth);
  for (const sgn of [-1, 1]) {
    const pillar = markNamedPart(makeMesh(`printer_engine_pillar_${sgn > 0 ? 'l' : 'r'}`, sidePillarGeo, matBody));
    pillar.position.set(sgn * (L.baseW * 0.5 - sideWallW * 0.5), L.engineBaseY + L.engineH * 0.5, 0);
    animGroup.add(pillar);
  }
  sidePillarGeo.dispose();

  const rearEngineD = L.baseD - L.bayD;
  const rearEngineGeo = makeRoundedBox(L.bayW + 0.016 * S, L.engineH, rearEngineD, 0.012 * S, 2, smooth);
  const rearEngine = markNamedPart(makeMesh('printer_engine_rear', rearEngineGeo, matBody));
  rearEngine.position.set(0, L.engineBaseY + L.engineH * 0.5, -L.baseD * 0.5 + rearEngineD * 0.5);
  animGroup.add(rearEngine);
  rearEngineGeo.dispose();

  const bayFloorH = L.engineH * 0.24;
  const bayFloorGeo = makeRoundedBox(L.bayW + 0.012 * S, bayFloorH, L.bayD + 0.012 * S, 0.010 * S, 2, smooth);
  const bayFloor = makeMesh('printer_output_deck', bayFloorGeo, matTrim);
  bayFloor.position.set(0, L.engineBaseY + bayFloorH * 0.5, L.baseD * 0.5 - L.bayD * 0.5 - 0.008 * S);
  animGroup.add(bayFloor);
  bayFloorGeo.dispose();

  const bayTopH = L.engineH * 0.20;
  const bayTopGeo = makeRoundedBox(L.bayW + 0.012 * S, bayTopH, L.bayD + 0.008 * S, 0.010 * S, 2, smooth);
  const bayTop = markNamedPart(makeMesh('printer_output_brow', bayTopGeo, matBody));
  bayTop.position.set(0, L.scannerBaseY - bayTopH * 0.5, L.baseD * 0.5 - L.bayD * 0.5 - 0.006 * S);
  animGroup.add(bayTop);
  bayTopGeo.dispose();

  // Exit rollers & printed A4 sheets inside recessed output bay
  const rRoller = 0.014 * S;
  const rollerGeo = makeLatheProfile([
    [0, -0.042 * S], [rRoller, -0.042 * S], [rRoller, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const exitY = L.engineBaseY + bayFloorH + 0.048 * S;
  const exitZ = -L.baseD * 0.5 + rearEngineD + 0.016 * S;
  makeStrutBetween('printer_exit_axle', [-L.bayW * 0.44, exitY, exitZ], [L.bayW * 0.44, exitY, exitZ], 0.006 * S, matMetal, { parent: animGroup });
  for (const [ri, rx] of [[1, -0.085 * S], [2, 0.085 * S]]) {
    const rol = makeMesh(`printer_exit_roller_${ri}`, rollerGeo, matRubber);
    rol.rotation.z = Math.PI * 0.5;
    rol.position.set(rx, exitY, exitZ);
    animGroup.add(rol);
  }
  rollerGeo.dispose();

  const sheetGeo = makeRoundedBox(0.21 * S, 0.005 * S, 0.27 * S, 0.002 * S, 1, 2.8);
  for (const [si, sy, sz, rotY] of [
    [1, L.engineBaseY + bayFloorH + 0.006 * S, 0.065 * S, (rand() - 0.5) * 0.05],
    [2, L.engineBaseY + bayFloorH + 0.013 * S, 0.082 * S, (rand() - 0.5) * 0.08]
  ]) {
    const sh = makeMesh(`printer_output_sheet_${si}`, sheetGeo, matPaper);
    sh.position.set(0, sy, sz);
    sh.rotation.set(0.05, rotY, 0);
    animGroup.add(sh);
  }
  sheetGeo.dispose();

  // Output stopper lip at front edge of output deck
  const stopperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const stopper = makeMesh('printer_output_stopper', stopperGeo, matMetal);
  stopper.position.set(0, L.engineBaseY + bayFloorH + 0.010 * S, L.baseD * 0.5 - 0.028 * S);
  stopper.rotation.x = -0.35;
  animGroup.add(stopper);
  stopperGeo.dispose();

  // Front model badge mounted on upper output brow
  mountSurfaceDecal('printer_front_badge', bayTop, matBadgeDecal, [0.16 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [-L.bayW * 0.24, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Status LED strip recessed cleanly on the front brow
  const ledGeo = makeRoundedBox(0.095 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('printer_status_led', ledGeo, matGlow, false));
  ledBar.position.set(L.bayW * 0.28, L.scannerBaseY - bayTopH * 0.5, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(ledBar);
  ledGeo.dispose();

  // ---- 4. Asymmetric Hero Control Panel Wing (Right Front +Z / -X Side) ----
  const panelW = 0.21 * S;
  const panelH = 0.095 * S;
  const panelD = 0.036 * S;
  const panelHost = makeOffsetGroup(animGroup, 'printer_control_panel_host', {
    pos: [-L.baseW * 0.27, L.scannerBaseY - 0.008 * S, L.baseD * 0.5 + 0.028 * S],
    rot: [-0.56, 0, 0]
  });
  const panelBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, panelD, 0.010 * S, 2, smooth));
  const panelBody = markNamedPart(makeMesh('printer_control_panel', panelBodyGeo, matTrim));
  panelHost.add(panelBody);
  panelBodyGeo.dispose();

  mountSurfaceDecal('printer_lcd_screen', panelBody, matScreenDecal, [panelW * 0.62, panelH * 0.72], {
    face: '+z',
    offsetUV: [-panelW * 0.14, 0],
    surfaceOffset: 0.0045 * S,
    parent: panelHost
  });

  const rBtn = 0.012 * S;
  const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn * 0.92, 0.008 * S], [0, 0.008 * S]], 10);
  const btnStart = makeMesh('printer_btn_start', btnGeo, matBtnStart);
  btnStart.rotation.x = Math.PI * 0.5;
  btnStart.position.set(panelW * 0.34, 0.018 * S, panelD * 0.5);
  const btnStop = makeMesh('printer_btn_stop', btnGeo, matBtnStop);
  btnStop.rotation.x = Math.PI * 0.5;
  btnStop.position.set(panelW * 0.34, -0.018 * S, panelD * 0.5);
  panelHost.add(btnStart, btnStop);
  btnGeo.dispose();

  // ---- 5. Flatbed Scanner Deck (True Hollow +Y Optical Cavity + Glass + Scan Bar) ----
  const scanDeckGeo = makeRecessedPanel(L.baseW, L.scannerH, L.baseD, 0.044 * S, L.scannerH * 0.68, 0.012 * S, { upAxis: '+y' });
  const scanDeck = markNamedPart(makeMesh('printer_scanner_deck', scanDeckGeo, matBody));
  scanDeck.position.set(0, L.scannerBaseY + L.scannerH * 0.5, 0);
  animGroup.add(scanDeck);
  scanDeckGeo.dispose();

  const innerScanY = L.scannerBaseY + L.scannerH * 0.44;
  makeStrutBetween('printer_scan_rail_f', [-L.baseW * 0.40, innerScanY, L.baseD * 0.34], [L.baseW * 0.40, innerScanY, L.baseD * 0.34], 0.005 * S, matMetal, { parent: animGroup });
  makeStrutBetween('printer_scan_rail_b', [-L.baseW * 0.40, innerScanY, -L.baseD * 0.34], [L.baseW * 0.40, innerScanY, -L.baseD * 0.34], 0.005 * S, matMetal, { parent: animGroup });

  const scanCarriageGeo = makeRoundedBox(0.036 * S, 0.016 * S, L.baseD - 0.11 * S, 0.004 * S, 1, 2.6);
  const scanCarriage = markNamedPart(makeMesh('printer_scan_carriage', scanCarriageGeo, matTrim));
  scanCarriage.position.set(0.08 * S, innerScanY + 0.006 * S, 0);
  const scanLampGeo = makeRoundedBox(0.012 * S, 0.008 * S, L.baseD - 0.14 * S, 0.003 * S, 1, 2.6);
  const scanLamp = makeMesh('printer_scan_lamp', scanLampGeo, matGlow, false);
  scanLamp.position.set(0.08 * S, innerScanY + 0.016 * S, 0);
  animGroup.add(scanCarriage, scanLamp);
  scanCarriageGeo.dispose(); scanLampGeo.dispose();

  const glassGeo = makeRoundedBox(L.baseW - 0.086 * S, 0.006 * S, L.baseD - 0.086 * S, 0.002 * S, 1, 2.6);
  const glassMesh = markNamedPart(makeMesh('printer_scanner_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidHingeY - 0.008 * S, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // ---- 6. Hinged Scanner Lid (lid_pivot -> lid_open_offset) & Optional ADF Hood ----
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.034 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`printer_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    kn.position.set(sx * (L.baseW * 0.34), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.96, 0, 0] });

  const lidCenterZ = L.baseD * 0.5 - 0.022 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.lidH, L.baseD, 0.014 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('printer_scanner_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidPadGeo = makeRoundedBox(L.baseW - 0.10 * S, 0.008 * S, L.baseD - 0.10 * S, 0.003 * S, 1, 2.8);
  const lidPad = makeMesh('printer_lid_foam_pad', lidPadGeo, matPaper);
  lidPad.position.set(0, -0.003 * S, lidCenterZ);
  lidOffset.add(lidPad);
  lidPadGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const lidLip = makeMesh('printer_lid_handle', lidLipGeo, matMetal);
  lidLip.position.set(0.06 * S, L.lidH * 0.42, L.baseD - 0.016 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  let topStackY = L.lidH;
  if (L.hasAutoFeeder) {
    const adfH = 0.062 * S;
    const adfW = L.baseW * 0.56;
    const adfD = L.baseD * 0.80;
    const adfGeo = bakeConvexEdgeHighlight(makeRoundedBox(adfW, adfH, adfD, 0.016 * S, 2, smooth, 0.92));
    const adfHood = markNamedPart(makeMesh('printer_adf_hood', adfGeo, matBody));
    adfHood.position.set(L.baseW * 0.16, L.lidH + adfH * 0.5 - 0.006 * S, lidCenterZ - 0.012 * S);
    lidOffset.add(adfHood);
    adfGeo.dispose();

    const adfSlotGeo = makeRoundedBox(0.032 * S, 0.014 * S, adfD * 0.72, 0.004 * S, 1, 2.8);
    const adfSlot = makeMesh('printer_adf_intake', adfSlotGeo, matTrim);
    adfSlot.position.set(L.baseW * 0.16 - adfW * 0.5 + 0.006 * S, L.lidH + adfH * 0.45, lidCenterZ - 0.012 * S);
    lidOffset.add(adfSlot);
    adfSlotGeo.dispose();

    const feedTrayGeo = makeRoundedBox(L.baseW * 0.38, 0.012 * S, adfD * 0.74, 0.005 * S, 1, 2.8);
    const feedTray = markNamedPart(makeMesh('printer_adf_tray', feedTrayGeo, matTrim));
    feedTray.position.set(-L.baseW * 0.24, L.lidH + 0.022 * S, lidCenterZ - 0.012 * S);
    feedTray.rotation.z = -0.14;
    lidOffset.add(feedTray);
    feedTrayGeo.dispose();

    const adfSheetGeo = makeRoundedBox(L.baseW * 0.30, 0.008 * S, adfD * 0.62, 0.003 * S, 1, 2.8);
    const adfSheet = makeMesh('printer_adf_pages', adfSheetGeo, matPaper);
    adfSheet.position.set(-L.baseW * 0.22, L.lidH + 0.032 * S, lidCenterZ - 0.012 * S);
    adfSheet.rotation.set(0, 0.03, -0.14);
    lidOffset.add(adfSheet);
    adfSheetGeo.dispose();

    topStackY = L.lidH + adfH - 0.006 * S;
  }

  // ---- 7. Back-3/4 & Side Mechanical Polish (Service Door, Louvers, Ports, Carry Grips) ----
  const rearDoorH = L.engineH * 0.78;
  const rearDoorGeo = makeRecessedPanel(L.baseW * 0.68, rearDoorH, 0.026 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearDoor = markNamedPart(makeMesh('printer_rear_duplex_door', rearDoorGeo, matTrim));
  rearDoor.position.set(0, L.engineBaseY + L.engineH * 0.5, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const louverGeo = makeRoundedBox(0.14 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  for (let li = 0; li < 4; li++) {
    const luv = makeMesh(`printer_rear_louver_${li + 1}`, louverGeo, matBody);
    luv.position.set(-L.baseW * 0.14, L.engineBaseY + L.engineH * 0.32 + li * 0.026 * S, -L.baseD * 0.5 - 0.016 * S);
    animGroup.add(luv);
  }
  louverGeo.dispose();

  const ioBayGeo = makeRecessedPanel(0.12 * S, 0.078 * S, 0.024 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('printer_rear_io_bay', ioBayGeo, matRubber));
  ioBay.position.set(L.baseW * 0.24, L.trayBaseY + L.trayStackH * 0.55, -L.baseD * 0.5 - 0.006 * S);
  const powerPlugGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  const powerPlug = makeMesh('printer_power_socket', powerPlugGeo, matMetal);
  powerPlug.position.set(L.baseW * 0.24, L.trayBaseY + L.trayStackH * 0.55, -L.baseD * 0.5 - 0.014 * S);
  animGroup.add(ioBay, powerPlug);
  ioBayGeo.dispose(); powerPlugGeo.dispose();

  // Side recessed carry grips (+X and -X)
  for (const sgn of [-1, 1]) {
    const face = sgn > 0 ? '+x' : '-x';
    const gripGeo = makeRecessedPanel(0.022 * S, 0.056 * S, 0.16 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: face });
    const grip = makeMesh(`printer_side_grip_${sgn > 0 ? 'l' : 'r'}`, gripGeo, matTrim);
    grip.position.set(sgn * (L.baseW * 0.5 + 0.004 * S), L.engineBaseY + L.engineH * 0.36, 0);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('top_stack', lidOffset, [0, topStackY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.015 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.engineBaseY + bayFloorH + 0.022 * S, 0.075 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinth, trayShell, rearEngine, scanDeck], {
    name: 'col_printer_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_printer_lid',
    type: 'box',
    parentNode: lidOffset,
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