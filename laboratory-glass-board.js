// Asset: laboratory_glass_board | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Rolling tempered-glass laboratory formula board with tilting trunnion axle, LED edge bar & sliding supply drawer
export const meta = {
  id: 'laboratory_glass_board',
  name: 'Laboratory Glass Board',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tilting_glass_board', 'sliding_supply_tray', 'customizable_colorway'],
  sceneTags: ['laboratory', 'science', 'glass', 'whiteboard', 'campus', 'research', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tray_surface: 'Full-width front aluminum marker tray for markers, erasers, or small lab tools',
    interior_socket: 'Sliding lower lab supply drawer cavity for spare markers, notes, or reagent bottles',
    top_stack: 'Top aluminum header rail for clip-on lab lamps, cameras, or status sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'anodized_slate', 'bio_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.15,
      max: 1.90,
      step: 0.05
    },
    hasSupplyCabinet: {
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
      label: 'Clinical Lab Glass Board',
      values: { colorway: 'clinical_white', accentColor: '', boardWidth: 1.50, hasSupplyCabinet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Frame Board',
      values: { colorway: 'anodized_slate', accentColor: '', boardWidth: 1.15, hasSupplyCabinet: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Research Board',
      values: { colorway: 'bio_emerald', accentColor: '', boardWidth: 1.90, hasSupplyCabinet: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Edge-Lit Night Lab Board',
      values: { colorway: 'anodized_slate', accentColor: '#00E5FF', boardWidth: 1.55, hasSupplyCabinet: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Tilted Easel',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', boardWidth: 1.65, hasSupplyCabinet: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_workbench_table',
    'chemistry_glassware_rack',
    'rolling_lab_stool',
    'digital_microscope_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'anodized_slate', 'bio_emerald'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.15, 1.90, 1.50);
  const hasSupplyCabinet = options.hasSupplyCabinet !== undefined ? Boolean(options.hasSupplyCabinet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasSupplyCabinet, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway,
    roleHint: 'clinical_lab_pro'
  });

  const PALETTES = {
    clinical_white: {
      shell: '#E8EEF3',
      aluminum: '#C4CFD9',
      steel: '#3C444F',
      glass: '#8FD8F0',
      rubber: '#262B33',
      accent: '#00B8D9',
      glow: '#00E5FF'
    },
    anodized_slate: {
      shell: '#434C59',
      aluminum: '#A9B6C4',
      steel: '#262C34',
      glass: '#7CC6E8',
      rubber: '#1E2229',
      accent: '#FF9E2C',
      glow: '#00E5FF'
    },
    bio_emerald: {
      shell: '#DDE8E3',
      aluminum: '#B9C7C2',
      steel: '#2F3D39',
      glass: '#86DFCE',
      rubber: '#222A28',
      accent: '#2FA87C',
      glow: '#42F5B3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.02 * S;
  const frameBar = 0.042 * S;
  const frameDepth = 0.036 * S;
  const glassW = boardW - frameBar * 1.8;
  const glassH = boardH - frameBar * 1.8;
  const glassThick = 0.012 * S;
  const rWheel = 0.036 * S;
  const casterH = rWheel * 2.0 + 0.032 * S;
  const footH = 0.052 * S;
  const footD = 0.62 * S;
  const footW = 0.072 * S;
  const uprightW = 0.056 * S;
  const uprightD = 0.068 * S;
  const trunnionGap = 0.034 * S;
  const uprightX = boardW * 0.5 + trunnionGap + uprightW * 0.5;
  const boardCenterY = 1.36 * S;
  const uprightTopY = boardCenterY + 0.10 * S;
  const uprightBaseY = casterH + footH * 0.5;
  const uprightH = uprightTopY - uprightBaseY;
  const crossbarY = 0.34 * S;
  const cabinetW = Math.min(boardW * 0.72, (uprightX - uprightW * 0.5) * 2.0 - 0.08 * S);
  const cabinetH = 0.16 * S;
  const cabinetD = 0.34 * S;
  const cabinetY = crossbarY + cabinetH * 0.5 + 0.024 * S;
  const drawerStroke = 0.24 * S;
  const trayW = boardW * 0.86;
  const trayH = 0.034 * S;
  const trayD = 0.105 * S;

  const L = strictLayout({
    S, boardW, boardH, frameBar, frameDepth, glassW, glassH, glassThick,
    rWheel, casterH, footH, footD, footW, uprightW, uprightD, trunnionGap,
    uprightX, boardCenterY, uprightTopY, uprightBaseY, uprightH,
    crossbarY, cabinetW, cabinetH, cabinetD, cabinetY, drawerStroke,
    trayW, trayH, trayD, smooth: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_lab_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.08, weathering: 'none'
  });
  const matAluminum = makeMat('mat_lab_aluminum', 'metal_hardware', {
    color: pal.aluminum, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_lab_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.36, metalness: 0.12
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matMarkerCyan = makeMat('mat_marker_cyan', 'cloth_accent', { color: '#00B8D9', roughness: 0.42, metalness: 0.04 });
  const matMarkerMagenta = makeMat('mat_marker_magenta', 'cloth_accent', { color: '#E03E6D', roughness: 0.42, metalness: 0.04 });
  const matMarkerAmber = makeMat('mat_marker_amber', 'cloth_accent', { color: '#F29F38', roughness: 0.42, metalness: 0.04 });
  const matBottleBody = makeMat('mat_cleaner_bottle', 'primary_surface', { color: '#EEF5FB', roughness: 0.34, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_lab_shell) matByName.mat_lab_shell.color.set(p.shell);
    if (matByName.mat_lab_aluminum) matByName.mat_lab_aluminum.color.set(p.aluminum);
    if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
    if (matByName.mat_lab_rubber) matByName.mat_lab_rubber.color.set(p.rubber);
    if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
    if (matByName.mat_lab_accent) matByName.mat_lab_accent.color.set(aHex);
    if (matByName.mat_lab_glow) {
      matByName.mat_lab_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lab_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lab_glow, gHex, 1.55);
    }
  });

  // 1. Mobile H-Frame Base: 4 Locking Casters + T-Base Feet + Gussets + Uprights
  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rWheel * 0.88, -0.015 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.88, 0.015 * S], [0, 0.015 * S]
  ], 14);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.017 * S], [L.rWheel * 0.44, -0.017 * S], [L.rWheel * 0.44, 0.017 * S], [0, 0.017 * S]
  ], 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.048 * S, 0.006 * S, 1, 2.5));
  const brakeGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.4);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2, L.smooth));
  const footCapGeo = makeRoundedBox(L.footW + 0.006 * S, L.footH * 0.82, 0.026 * S, 0.006 * S, 1, 2.4);
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, L.uprightH, L.uprightD, 0.010 * S, 2, L.smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0], [0.16 * S, 0], [0.022 * S, 0.16 * S], [-0.012 * S, 0.16 * S]],
    0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.014 * S], [0.028 * S, 0.032 * S],
    [0.020 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const trunnionCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.018 * S, 0.11 * S, L.uprightD + 0.018 * S, 0.010 * S, 2, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ux = sx * L.uprightX;

    const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matShell));
    foot.position.set(ux, L.casterH + L.footH * 0.5, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const fzTag = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.footD * 0.5 - 0.075 * S);

      const cap = makeMesh(`foot_bumper_${tag}_${fzTag}`, footCapGeo, matRubber);
      cap.position.set(ux, L.casterH + L.footH * 0.5, sz * (L.footD * 0.5 + 0.004 * S));
      animGroup.add(cap);

      const wheel = makeMesh(`caster_wheel_${tag}_${fzTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(ux, L.rWheel, cz);
      const hub = makeMesh(`caster_hub_${tag}_${fzTag}`, wheelHubGeo, matAluminum);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(ux, L.rWheel, cz);
      const fork = makeMesh(`caster_fork_${tag}_${fzTag}`, forkGeo, matSteel);
      fork.position.set(ux, L.rWheel + 0.036 * S, cz);
      const brake = makeMesh(`caster_brake_${tag}_${fzTag}`, brakeGeo, matAccent);
      brake.position.set(ux, L.rWheel + 0.032 * S, cz + sz * 0.028 * S);
      brake.rotation.x = sz * 0.25;
      animGroup.add(wheel, hub, fork, brake);

      const gusset = makeMesh(`upright_gusset_${tag}_${fzTag}`, gussetGeo, matSteel);
      gusset.position.set(ux, L.casterH + L.footH - 0.008 * S, sz * (L.uprightD * 0.5 - 0.008 * S));
      if (sz < 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }

    const upright = markNamedPart(makeMesh(`stand_upright_${tag}`, uprightGeo, matShell));
    upright.position.set(ux, L.uprightBaseY + L.uprightH * 0.5, 0);
    animGroup.add(upright);

    const collar = markNamedPart(makeMesh(`trunnion_housing_${tag}`, trunnionCollarGeo, matAluminum));
    collar.position.set(ux, L.boardCenterY, 0);
    animGroup.add(collar);

    const knob = makeMesh(`trunnion_knob_${tag}`, knobGeo, matSteel);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(ux + sx * (L.uprightW * 0.5 + 0.008 * S), L.boardCenterY, 0);
    animGroup.add(knob);

    makeStrutBetween(
      `trunnion_axle_${tag}`,
      [ux - sx * (L.uprightW * 0.5), L.boardCenterY, 0],
      [sx * (L.boardW * 0.5 - 0.01 * S), L.boardCenterY, 0],
      0.014 * S,
      matSteel,
      { parent: animGroup, embed: 0.014 * S }
    );

    const topCap = makeMesh(`upright_cap_${tag}`, makeRoundedBox(L.uprightW + 0.008 * S, 0.020 * S, L.uprightD + 0.008 * S, 0.006 * S, 1, 2.4), matSteel);
    topCap.position.set(ux, L.uprightTopY + 0.006 * S, 0);
    animGroup.add(topCap);
  }
  wheelGeo.dispose(); wheelHubGeo.dispose(); forkGeo.dispose(); brakeGeo.dispose();
  footGeo.dispose(); footCapGeo.dispose(); uprightGeo.dispose(); gussetGeo.dispose();
  knobGeo.dispose(); trunnionCollarGeo.dispose();

  // Power status indicator LED on right trunnion housing + rear cable channel
  const statusLed = makeMesh('power_status_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
  statusLed.position.set(-L.uprightX, L.boardCenterY + 0.032 * S, L.uprightD * 0.5 + 0.010 * S);
  animGroup.add(statusLed);

  const cableChannel = makeMesh(
    'rear_cable_conduit',
    makeRoundedBox(0.022 * S, L.uprightH * 0.78, 0.018 * S, 0.005 * S, 1, 2.4),
    matSteel
  );
  cableChannel.position.set(-L.uprightX, L.uprightBaseY + L.uprightH * 0.44, -L.uprightD * 0.5 - 0.007 * S);
  animGroup.add(cableChannel);

  // Lower Horizontal Crossbar Stretcher Beam
  const crossbarLen = L.uprightX * 2.0 - L.uprightW * 0.6;
  const crossbar = markNamedPart(makeMesh(
    'stand_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(crossbarLen, 0.048 * S, 0.052 * S, 0.008 * S, 2, L.smooth)),
    matAluminum
  ));
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);

  // Rear Lab ID Plaque on Crossbar (-Z back view detail)
  const matRearPlaque = makeCanvasDecal('mat_lab_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7FB6D9';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8F4FA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('R&D LAB // GLASS-04', w * 0.5, 34, w - 24);
    ctx2d.fillStyle = '#8FD8F0';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('TEMPERED OPTI-CLEAR 12MM', w * 0.5, 56, w - 24);
  }, { width: 256, height: 72, roughness: 0.34, metalness: 0.20, transparent: false });
  mountSurfaceDecal('rear_spec_plaque', crossbar, matRearPlaque, [0.24 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Optional Lower Sliding Lab Supply Cabinet & Drawer (hasSupplyCabinet)
  let interiorSocketParent = animGroup;
  let interiorSocketPos = [0, L.crossbarY + 0.03 * S, 0];

  if (hasSupplyCabinet) {
    const cabShell = markNamedPart(makeMesh(
      'supply_cabinet_shell',
      makeRecessedPanel(L.cabinetW, L.cabinetH, L.cabinetD, 0.022 * S, L.cabinetD * 0.82, 0.008 * S, { upAxis: '+z' }),
      matShell
    ));
    cabShell.position.set(0, L.cabinetY, 0);
    animGroup.add(cabShell);

    // Rear louvered vent slats on -Z back of cabinet for rich Back 3/4 view
    const louverGeo = makeRoundedBox(L.cabinetW * 0.62, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (let li = 0; li < 3; li++) {
      const slat = makeMesh(`cabinet_rear_louver_${li + 1}`, louverGeo, matSteel);
      slat.position.set(0, L.cabinetY + (li - 1) * 0.032 * S, -L.cabinetD * 0.5 - 0.004 * S);
      animGroup.add(slat);
    }
    louverGeo.dispose();

    // Sliding Lab Supply Drawer (prismatic_slide)
    const drawerW = L.cabinetW - 0.056 * S;
    const drawerH = L.cabinetH - 0.048 * S;
    const drawerD = L.cabinetD - 0.036 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.cabinetY, L.cabinetD * 0.5 - 0.012 * S], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
      'supply_drawer_box',
      makeRecessedPanel(drawerW, drawerH, drawerD, 0.016 * S, drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
      matAluminum
    ));
    drawerBox.position.set(0, 0, -drawerD * 0.5);
    const drawerFront = makeMesh(
      'supply_drawer_front',
      bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.018 * S, drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
      matShell
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerHandle = makeMesh(
      'supply_drawer_handle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
      matSteel
    );
    drawerHandle.position.set(0, 0.004 * S, 0.024 * S);
    const drawerAccentStrip = makeMesh(
      'supply_drawer_accent',
      makeRoundedBox(drawerW * 0.36, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.2),
      matAccent
    );
    drawerAccentStrip.position.set(0, -drawerH * 0.30, 0.018 * S);

    // Interior lab props seated cleanly inside the recessed drawer floor
    const floorY = -drawerH * 0.22;
    const noteStack = makeMesh('drawer_lab_notebook', makeRoundedBox(0.15 * S, 0.026 * S, 0.18 * S, 0.004 * S, 1, 2.4), matBottleBody);
    noteStack.position.set(-drawerW * 0.24, floorY + 0.013 * S, -drawerD * 0.48);
    noteStack.rotation.y = (rand() - 0.5) * 0.08;

    const spareBox = makeMesh('drawer_marker_box', makeRoundedBox(0.14 * S, 0.032 * S, 0.10 * S, 0.005 * S, 1, 2.4), matAccent);
    spareBox.position.set(drawerW * 0.20, floorY + 0.016 * S, -drawerD * 0.52);
    spareBox.rotation.y = (rand() - 0.5) * 0.09;

    drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerAccentStrip, noteStack, spareBox);

    interiorSocketParent = drawerOff;
    interiorSocketPos = [0, floorY + 0.02 * S, -drawerD * 0.45];
  }

  // 3. Pivoting Glass Board Assembly (board_tilt_pivot -> board_tilt_offset)
  const boardTiltPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.boardCenterY, 0], {
    role: 'board_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const boardOffset = makeOffsetGroup(boardTiltPivot, 'board_tilt_offset', { rot: [-openAmount * 0.42, 0, 0] });

  // Perimeter Brushed Aluminum Frame Rails (Top, Bottom, Left, Right) + 4 Corner Blocks
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - L.frameBar * 1.4, L.frameBar, L.frameDepth, 0.007 * S, 2, L.smooth));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameBar, L.boardH - L.frameBar * 1.4, L.frameDepth, 0.007 * S, 2, L.smooth));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameBar * 1.24, L.frameBar * 1.24, L.frameDepth + 0.008 * S, 0.008 * S, 2, 2.4));

  const topRail = markNamedPart(makeMesh('board_frame_top', hRailGeo, matAluminum));
  topRail.position.set(0, L.boardH * 0.5 - L.frameBar * 0.5, 0);
  const botRail = markNamedPart(makeMesh('board_frame_bottom', hRailGeo, matAluminum));
  botRail.position.set(0, -L.boardH * 0.5 + L.frameBar * 0.5, 0);
  const leftRail = markNamedPart(makeMesh('board_frame_left', vRailGeo, matAluminum));
  leftRail.position.set(L.boardW * 0.5 - L.frameBar * 0.5, 0, 0);
  const rightRail = markNamedPart(makeMesh('board_frame_right', vRailGeo, matAluminum));
  rightRail.position.set(-L.boardW * 0.5 + L.frameBar * 0.5, 0, 0);
  boardOffset.add(topRail, botRail, leftRail, rightRail);

  const standoffGeo = makeLatheProfile([
    [0, -0.022 * S], [0.015 * S, -0.022 * S], [0.015 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const corner = makeMesh(`board_corner_${cTag}`, cornerGeo, matSteel);
      corner.position.set(sx * (L.boardW * 0.5 - L.frameBar * 0.5), sy * (L.boardH * 0.5 - L.frameBar * 0.5), 0);
      boardOffset.add(corner);

      const standoff = makeMesh(`glass_standoff_${cTag}`, standoffGeo, matAluminum);
      standoff.rotation.x = Math.PI * 0.5;
      standoff.position.set(sx * (L.glassW * 0.5 - 0.045 * S), sy * (L.glassH * 0.5 - 0.045 * S), 0);
      boardOffset.add(standoff);
    }
  }
  hRailGeo.dispose(); vRailGeo.dispose(); cornerGeo.dispose(); standoffGeo.dispose();

  // Tempered Laboratory Glass Sheet + Scientific Formula & Molecular Canvas Decal
  const glassMesh = markNamedPart(makeMesh(
    'board_glass_pane',
    makeRoundedBox(L.glassW, L.glassH, L.glassThick, 0.004 * S, 1, 2.4),
    matGlass,
    false
  ));
  boardOffset.add(glassMesh);

  const matFormulaDecal = makeCanvasDecal('mat_lab_formula_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    // Subtle calibrated lab grid corners
    ctx2d.strokeStyle = 'rgba(180, 235, 255, 0.32)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    // Header bar
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LAB-04 // ORGANIC SYNTHESIS & KINETICS', 32, 46, w - 64);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.65)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(32, 58);
    ctx2d.lineTo(w - 32, 58);
    ctx2d.stroke();

    // Left panel: Benzene ring molecule diagram
    const cx = 115, cy = 148, rHex = 42;
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const px = cx + Math.cos(a) * rHex;
      const py = cy + Math.sin(a) * rHex;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rHex * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();

    // Substituent bonds
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rHex);
    ctx2d.lineTo(cx, cy - rHex - 22);
    ctx2d.moveTo(cx + rHex * 0.866, cy + rHex * 0.5);
    ctx2d.lineTo(cx + rHex * 0.866 + 22, cy + rHex * 0.5 + 12);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('OH', cx - 10, cy - rHex - 26, 48);
    ctx2d.fillStyle = '#FF5C8A';
    ctx2d.fillText('NH2', cx + rHex * 0.866 + 24, cy + rHex * 0.5 + 18, 52);

    // Center equations
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('dG = dH - T * dS', 208, 112, 190);
    ctx2d.fillStyle = '#7FFFD4';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('k = A * exp(-Ea/RT)', 208, 148, 195);
    ctx2d.fillStyle = '#FFCE54';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('pH = 7.42  |  310.15 K', 208, 184, 195);

    // Right panel: Reaction kinetics curve graph
    const gx = 418, gy = 204, gw = 72, gh = 110;
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(gx, gy - gh);
    ctx2d.lineTo(gx, gy);
    ctx2d.lineTo(gx + gw, gy);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF5C8A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(gx + 4, gy - 8);
    ctx2d.quadraticCurveTo(gx + gw * 0.35, gy - gh * 0.92, gx + gw - 4, gy - gh * 0.45);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(235, 248, 255, 0.88)';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('YIELD %', gx - 2, gy - gh - 8, 76);
  }, { width: 512, height: 256, roughness: 0.24, metalness: 0.04, transparent: true, alphaTest: 0.16, doubleSide: true });

  mountSurfaceDecal('glass_formula_decal', glassMesh, matFormulaDecal, [L.glassW * 0.92, L.glassH * 0.86], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: boardOffset
  });

  // Top Edge-Lit LED Light Bar (localized <= 10% emissive accent)
  const ledHousing = markNamedPart(makeMesh(
    'board_led_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.76, 0.026 * S, 0.048 * S, 0.006 * S, 2, 2.4)),
    matSteel
  ));
  ledHousing.position.set(0, L.boardH * 0.5 + 0.012 * S, 0.008 * S);
  const ledDiffuser = markNamedPart(makeMesh(
    'board_led_strip',
    makeRoundedBox(L.boardW * 0.72, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.2),
    matGlow,
    false
  ));
  ledDiffuser.position.set(0, L.boardH * 0.5 - 0.002 * S, 0.022 * S);
  boardOffset.add(ledHousing, ledDiffuser);

  // Full-Width Front Aluminum Marker & Lab Tool Tray
  const trayMesh = markNamedPart(makeMesh(
    'board_marker_tray',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010 * S, L.trayH * 0.62, 0.004 * S, { upAxis: '+y' }),
    matAluminum
  ));
  const trayY = -L.boardH * 0.5 + 0.014 * S;
  const trayZ = L.frameDepth * 0.5 + L.trayD * 0.5 - 0.008 * S;
  trayMesh.position.set(0, trayY, trayZ);
  boardOffset.add(trayMesh);

  // Tray Props: 3 Dry-Erase Markers + Magnetic Felt Eraser + Spray Cleaner Bottle
  const rMarker = 0.009 * S;
  const markerBarrelGeo = makeLatheProfile([
    [0, -0.055 * S], [rMarker, -0.055 * S], [rMarker, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const markerCapGeo = makeLatheProfile([
    [0, 0.034 * S], [rMarker * 1.12, 0.034 * S], [rMarker * 1.06, 0.068 * S], [0, 0.068 * S]
  ], 10);
  const markerSpecs = [
    { name: 'cyan', x: -L.trayW * 0.30, z: 0.006 * S, mat: matMarkerCyan },
    { name: 'magenta', x: -L.trayW * 0.14, z: -0.008 * S, mat: matMarkerMagenta },
    { name: 'amber', x: 0.02 * S, z: 0.008 * S, mat: matMarkerAmber }
  ];
  for (const ms of markerSpecs) {
    const yaw = (rand() - 0.5) * 0.10;
    const barrel = makeMesh(`lab_marker_${ms.name}`, markerBarrelGeo, matBottleBody);
    barrel.rotation.set(0, yaw, Math.PI * 0.5);
    barrel.position.set(ms.x, trayY + rMarker + 0.002 * S, trayZ + ms.z);
    const cap = makeMesh(`lab_marker_cap_${ms.name}`, markerCapGeo, ms.mat);
    cap.rotation.set(0, yaw, Math.PI * 0.5);
    cap.position.set(ms.x, trayY + rMarker + 0.002 * S, trayZ + ms.z);
    boardOffset.add(barrel, cap);
  }
  markerBarrelGeo.dispose(); markerCapGeo.dispose();

  const eraserBody = makeMesh(
    'board_eraser_body',
    bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.026 * S, 0.052 * S, 0.006 * S, 2, 2.4)),
    matSteel
  );
  eraserBody.position.set(L.trayW * 0.24, trayY + 0.020 * S, trayZ);
  const eraserFelt = makeMesh(
    'board_eraser_felt',
    makeRoundedBox(0.126 * S, 0.010 * S, 0.048 * S, 0.002 * S, 1, 2.2),
    matRubber
  );
  eraserFelt.position.set(L.trayW * 0.24, trayY + 0.004 * S, trayZ);
  boardOffset.add(eraserBody, eraserFelt);

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.026 * S, 0.088 * S],
    [0.016 * S, 0.112 * S], [0.014 * S, 0.128 * S], [0, 0.128 * S]
  ], 12);
  const sprayBottle = makeMesh('glass_cleaner_bottle', bottleGeo, matBottleBody);
  sprayBottle.position.set(L.trayW * 0.41, trayY + 0.002 * S, trayZ);
  const sprayNozzle = makeMesh('glass_cleaner_nozzle', makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.005 * S, 1, 2.4), matAccent);
  sprayNozzle.position.set(L.trayW * 0.41, trayY + 0.138 * S, trayZ + 0.006 * S);
  boardOffset.add(sprayBottle, sprayNozzle);
  bottleGeo.dispose();

  // Sockets & Analytical Physics Collider
  addSocket('tray_surface', boardOffset, [0, trayY + 0.018 * S, trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', interiorSocketParent, interiorSocketPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', boardOffset, [0, L.boardH * 0.5 + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lab_glass_board',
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