// Asset: vr_station | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism
// Features: Sit-stand VR workstation, sliding haptic drawer, hinged dock lid, HMD stand, PC tower, optional overhead tether gantry

export const meta = {
  id: 'vr_station',
  name: 'VR Simulation Station',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['vr', 'workstation', 'office', 'tech', 'gaming', 'desk', 'simulator', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of VR desk surface for haptic props, controllers, or tabletop accessories',
    interior_socket: 'Inside sliding VR accessory & controller charging drawer',
    monitor_slot: 'Upper display rail mount for telemetry cams or secondary status props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_slate',
      options: ['cyber_slate', 'arctic_lab', 'creator_graphite']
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
      step: 0.10
    },
    hasOverheadGantry: {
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
      label: 'Cyber Slate VR Rig',
      values: { colorway: 'cyber_slate', accentColor: '', widthSpan: 1.45, hasOverheadGantry: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Desk',
      values: { colorway: 'arctic_lab', accentColor: '', widthSpan: 1.20, hasOverheadGantry: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Creator Studio Rig',
      values: { colorway: 'creator_graphite', accentColor: '', widthSpan: 1.70, hasOverheadGantry: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Telemetry Night',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', widthSpan: 1.50, hasOverheadGantry: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Arctic Console',
      values: { colorway: 'arctic_lab', accentColor: '#FF3B6B', widthSpan: 1.40, hasOverheadGantry: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vr_haptic_chair',
    'vr_treadmill_pad',
    'studio_audio_console',
    'rgb_gaming_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_slate', 'arctic_lab', 'creator_graphite'], 'cyber_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
  const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasOverheadGantry, openAmount, nightMode, scale: S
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
    cyber_slate: {
      body: '#2E3440', surface: '#3B4252', frame: '#8E99A8', darkMetal: '#222731',
      rubber: '#1E222A', hmd: '#DCE4EE', glow: '#00E5FF'
    },
    arctic_lab: {
      body: '#E4EBF2', surface: '#CBD5E1', frame: '#64748B', darkMetal: '#334155',
      rubber: '#2A323D', hmd: '#F8FAFC', glow: '#2F6FD6'
    },
    creator_graphite: {
      body: '#353942', surface: '#494E5A', frame: '#B8C4D0', darkMetal: '#252830',
      rubber: '#23262C', hmd: '#CFD8E3', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_slate;
  const glowHex = resolveHex(accentColor, pal.glow);
  const sm = roleProfile.smoothness || 2.5;

  const deskW = widthSpan * S;
  const deskH = 0.76 * S;
  const deskD = 0.78 * S;
  const topThick = 0.048 * S;
  const apronH = 0.125 * S;
  const legX = deskW * 0.5 - 0.10 * S;
  const legColH = deskH - topThick - 0.024 * S;
  const drawerW = Math.min(0.48 * S, deskW * 0.34);
  const drawerH = 0.105 * S;
  const drawerD = 0.52 * S;
  const drawerStroke = 0.28 * S;
  const drawerX = deskW * 0.22;
  const dockW = 0.28 * S;
  const dockH = 0.095 * S;
  const dockD = 0.24 * S;
  const dockX = -deskW * 0.30;
  const dockZ = 0.04 * S;
  const monW = Math.min(0.84 * S, deskW * 0.62);
  const monH = 0.36 * S;
  const monD = 0.046 * S;
  const monY = deskH + 0.36 * S;
  const monZ = -deskD * 0.28;
  const gantryH = 1.98 * S;
  const gantryPostX = deskW * 0.5 - 0.065 * S;
  const gantryPostZ = -deskD * 0.5 + 0.07 * S;
  const towerW = 0.21 * S;
  const towerH = 0.44 * S;
  const towerD = 0.44 * S;
  const towerX = -legX + 0.155 * S;
  const towerY = 0.31 * S;

  const L = strictLayout({
    S, deskW, deskH, deskD, topThick, apronH, legX, legColH,
    drawerW, drawerH, drawerD, drawerStroke, drawerX,
    dockW, dockH, dockD, dockX, dockZ,
    monW, monH, monD, monY, monZ,
    gantryH, gantryPostX, gantryPostZ,
    towerW, towerH, towerD, towerX, towerY
  });

  const matBody = makeMat('mat_vr_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
  });
  const matSurface = makeMat('mat_vr_surface', 'secondary_trim', {
    color: pal.surface, roughness: 0.52, metalness: 0.06, microKind: 'carbon_weave'
  });
  const matFrame = makeMat('mat_vr_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_vr_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_vr_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matHmd = makeMat('mat_vr_hmd', 'primary_surface', {
    color: pal.hmd, roughness: 0.38, metalness: 0.06
  });
  const matGlass = makeMat('mat_vr_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vr_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_vr_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.32, h * 0.52, 54, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.32, h * 0.52, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('VR-OS TELEMETRY', w * 0.52, h * 0.30, w * 0.42);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('TRACKING: 120 HZ LOCK', w * 0.52, h * 0.46, w * 0.42);
    ctx2d.fillText('HMD LINK: 98% OPTIMAL', w * 0.52, h * 0.58, w * 0.42);
    ctx2d.fillText('PLAYZONE: 2.5M CALIB', w * 0.52, h * 0.70, w * 0.42);
    ctx2d.fillStyle = glowHex;
    for (let bi = 0; bi < 6; bi++) {
      const bh = 18 + ((bi * 17) % 34);
      ctx2d.fillRect(w * 0.52 + bi * 28, h * 0.86 - bh, 18, bh);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matBadgeDecal = makeCanvasDecal('mat_vr_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('XR-01', 22, h * 0.62, w - 44);
  }, { width: 160, height: 64, transparent: false, roughness: 0.28, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vr_body) matByName.mat_vr_body.color.set(p.body);
    if (matByName.mat_vr_surface) matByName.mat_vr_surface.color.set(p.surface);
    if (matByName.mat_vr_frame) matByName.mat_vr_frame.color.set(p.frame);
    if (matByName.mat_vr_dark_metal) matByName.mat_vr_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_vr_rubber) matByName.mat_vr_rubber.color.set(p.rubber);
    if (matByName.mat_vr_hmd) matByName.mat_vr_hmd.color.set(p.hmd);
    if (matByName.mat_vr_glow) {
      matByName.mat_vr_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vr_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_vr_glow, gHex, 1.45);
    }
    if (matByName.mat_vr_screen_decal) {
      setDayEmissive(matByName.mat_vr_screen_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_vr_screen_decal, '#FFFFFF', 0.95);
    }
  });

  // 1. Primary Tabletop & Ergonomic Mat
  const topGeo = makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, sm);
  const topMesh = markNamedPart(makeMesh('vr_desk_tabletop', topGeo, matSurface));
  topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const edgeStripGeo = makeRoundedBox(L.deskW - 0.14 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const frontStrip = makeMesh('vr_desk_front_led', edgeStripGeo, matGlow, false);
  frontStrip.position.set(0, L.deskH - L.topThick * 0.5, L.deskD * 0.5 + 0.002 * S);
  animGroup.add(frontStrip);
  edgeStripGeo.dispose();

  const deskPadGeo = makeRoundedBox(L.deskW * 0.44, 0.008 * S, L.deskD * 0.46, 0.004 * S, 1, 2.5);
  const deskPad = makeMesh('vr_desk_rubber_mat', deskPadGeo, matRubber);
  deskPad.position.set(L.deskW * 0.06, L.deskH + 0.004 * S, 0.10 * S);
  animGroup.add(deskPad);
  deskPadGeo.dispose();

  // Low-profile wireless haptic keyboard on mat
  const kbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.018 * S, 0.125 * S, 0.005 * S, 1, 2.6));
  const kbMesh = markNamedPart(makeMesh('vr_haptic_keyboard', kbGeo, matBody));
  kbMesh.position.set(L.deskW * 0.06, L.deskH + 0.016 * S, 0.13 * S);
  kbMesh.rotation.x = 0.06;
  const kbKeysGeo = makeRoundedBox(0.31 * S, 0.008 * S, 0.098 * S, 0.003 * S, 1, 2.4);
  const kbKeys = makeMesh('vr_keyboard_keys', kbKeysGeo, matRubber);
  kbKeys.position.set(0, 0.010 * S, 0);
  kbMesh.add(kbKeys);
  animGroup.add(kbMesh);
  kbGeo.dispose(); kbKeysGeo.dispose();

  // 2. Sit-Stand Aluminum T-Legs, Crossbar & Rear Service Apron
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, L.deskD - 0.06 * S, 0.012 * S, 2, 2.5));
  const colOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.legColH * 0.56, 0.086 * S, 0.010 * S, 2, 2.5));
  const colInnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.legColH * 0.52, 0.068 * S, 0.008 * S, 2, 2.5));
  const topBracketGeo = makeRoundedBox(0.086 * S, 0.028 * S, L.deskD - 0.14 * S, 0.008 * S, 1, 2.5);
  const footPadGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.010 * S], [0, 0.010 * S]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * L.legX;
    const skid = markNamedPart(makeMesh(`vr_leg_skid_${tag}`, skidGeo, matDarkMetal));
    skid.position.set(lx, 0.024 * S, 0);
    const colLow = markNamedPart(makeMesh(`vr_leg_col_low_${tag}`, colOuterGeo, matFrame));
    colLow.position.set(lx, 0.032 * S + L.legColH * 0.28, -0.04 * S);
    const colHigh = makeMesh(`vr_leg_col_high_${tag}`, colInnerGeo, matDarkMetal);
    colHigh.position.set(lx, 0.032 * S + L.legColH * 0.74, -0.04 * S);
    const topBrk = makeMesh(`vr_leg_bracket_${tag}`, topBracketGeo, matDarkMetal);
    topBrk.position.set(lx, L.deskH - L.topThick - 0.012 * S, 0);
    animGroup.add(skid, colLow, colHigh, topBrk);

    for (const sz of [-1, 1]) {
      const fPad = makeMesh(`vr_foot_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      fPad.position.set(lx, 0, sz * (L.deskD * 0.5 - 0.09 * S));
      animGroup.add(fPad);
    }
  }
  skidGeo.dispose(); colOuterGeo.dispose(); colInnerGeo.dispose(); topBracketGeo.dispose(); footPadGeo.dispose();

  makeStrutBetween('vr_frame_crossbar_low', [-L.legX, 0.16 * S, -0.04 * S], [L.legX, 0.16 * S, -0.04 * S], 0.020 * S, matDarkMetal, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('vr_frame_crossbar_up', [-L.legX, L.deskH - L.topThick - 0.05 * S, -0.04 * S], [L.legX, L.deskH - L.topThick - 0.05 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

  // Rear Modesty Panel, Louvers & Cable Management Tray (BACK 3/4 Detail)
  const rearApronY = L.deskH - L.topThick - L.apronH * 0.5 - 0.01 * S;
  const rearApronGeo = makeRecessedPanel(L.deskW - 0.24 * S, L.apronH + 0.08 * S, 0.038 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearApron = markNamedPart(makeMesh('vr_rear_service_panel', rearApronGeo, matBody));
  rearApron.position.set(0, rearApronY - 0.04 * S, -L.deskD * 0.5 + 0.065 * S);
  animGroup.add(rearApron);
  rearApronGeo.dispose();

  const cableTrayGeo = makeRecessedPanel(L.deskW * 0.52, 0.075 * S, 0.095 * S, 0.012 * S, 0.060 * S, 0.005 * S, { upAxis: '+y' });
  const cableTray = markNamedPart(makeMesh('vr_rear_cable_tray', cableTrayGeo, matDarkMetal));
  cableTray.position.set(0, rearApronY - 0.02 * S, -L.deskD * 0.5 + 0.125 * S);
  animGroup.add(cableTray);
  cableTrayGeo.dispose();

  // 3. Sliding VR Accessory Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_vr_pivot', animGroup, [L.drawerX, rearApronY, L.deskD * 0.5 - 0.055 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_vr_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('vr_drawer_box', drawerBoxGeo, matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5));
  const drawerFront = makeMesh('vr_drawer_front', drawerFrontGeo, matSurface);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const drawerPull = makeMesh('vr_drawer_pull', drawerPullGeo, matFrame);
  drawerPull.position.set(0, 0, 0.025 * S);
  const drawerPadGeo = makeRoundedBox(L.drawerW - 0.052 * S, 0.010 * S, L.drawerD - 0.052 * S, 0.004 * S, 1, 2.4);
  const drawerPad = makeMesh('vr_drawer_foam', drawerPadGeo, matRubber);
  drawerPad.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5);
  drawerOff.add(drawerBox, drawerFront, drawerPull, drawerPad);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose(); drawerPadGeo.dispose();

  // Twin Stowed Haptic Controllers inside Drawer
  const rRing = 0.036 * S;
  const ctrlGripGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.005 * S], [0.018 * S, 0.088 * S], [0, 0.095 * S]], 10);
  const ctrlRingGeo = new THREE.TorusGeometry(rRing, 0.007 * S, 8, 16);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const grip = makeMesh(`vr_ctrl_grip_${tag}`, ctrlGripGeo, matHmd);
    grip.position.set(sgn * 0.09 * S, -L.drawerH * 0.20, -L.drawerD * 0.48);
    grip.rotation.set(Math.PI * 0.48, 0, sgn * 0.14);
    const ring = makeMesh(`vr_ctrl_ring_${tag}`, ctrlRingGeo, matDarkMetal);
    ring.position.set(0, 0.085 * S, 0.018 * S);
    ring.rotation.x = 0.35;
    grip.add(ring);
    drawerOff.add(grip);
  }
  ctrlGripGeo.dispose(); ctrlRingGeo.dispose();

  // 4. Right-Side Under-Desk VR Compute Tower (Asymmetric Hero Anchor)
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.044 * S, 0.020 * S, L.towerD + 0.030 * S, 0.006 * S, 1, 2.5));
  const towerCradle = makeMesh('vr_pc_cradle', cradleGeo, matDarkMetal);
  towerCradle.position.set(L.towerX, L.towerY - L.towerH * 0.5 - 0.008 * S, -0.02 * S);
  animGroup.add(towerCradle);
  cradleGeo.dispose();

  makeStrutBetween('vr_pc_strap_f', [L.towerX, L.towerY + L.towerH * 0.45, 0.14 * S], [L.towerX, L.deskH - L.topThick, 0.14 * S], 0.012 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('vr_pc_strap_b', [L.towerX, L.towerY + L.towerH * 0.45, -0.18 * S], [L.towerX, L.deskH - L.topThick, -0.18 * S], 0.012 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S });

  const towerBodyGeo = makeRecessedPanel(L.towerW, L.towerH, L.towerD, 0.022 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const towerBody = markNamedPart(makeMesh('vr_pc_tower', towerBodyGeo, matBody));
  towerBody.position.set(L.towerX, L.towerY, -0.02 * S);
  animGroup.add(towerBody);
  towerBodyGeo.dispose();

  const towerGlassGeo = makeRoundedBox(0.010 * S, L.towerH - 0.07 * S, L.towerD - 0.08 * S, 0.003 * S, 1, 2.4);
  const towerGlass = makeMesh('vr_pc_window', towerGlassGeo, matGlass, false);
  towerGlass.position.set(L.towerX + L.towerW * 0.5 + 0.003 * S, L.towerY, -0.02 * S);
  animGroup.add(towerGlass);
  towerGlassGeo.dispose();

  const fanRingGeo = new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 16);
  for (const [fi, fy] of [[1, 0.085], [2, -0.065]]) {
    const fan = makeMesh(`vr_pc_fan_${fi}`, fanRingGeo, matGlow, false);
    fan.position.set(L.towerX, L.towerY + fy * S, L.towerD * 0.5 - 0.032 * S);
    animGroup.add(fan);
  }
  fanRingGeo.dispose();

  mountSurfaceDecal('vr_pc_badge', towerBody, matBadgeDecal, [0.11 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Desktop Sculpted VR Headset (HMD) on Charging Stand (Left-Front)
  const standX = L.deskW * 0.33;
  const standZ = -0.04 * S;
  const standBaseGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.088 * S, 0.020 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]], 14);
  const standBase = markNamedPart(makeMesh('vr_hmd_stand_base', standBaseGeo, matDarkMetal));
  standBase.position.set(standX, L.deskH, standZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  makeStrutBetween('vr_hmd_stand_neck', [standX, L.deskH + 0.02 * S, standZ], [standX, L.deskH + 0.21 * S, standZ - 0.02 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

  const hmdShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.096 * S, 0.105 * S, 0.028 * S, 2, 2.3));
  const hmdShell = markNamedPart(makeMesh('vr_headset_body', hmdShellGeo, matHmd));
  hmdShell.position.set(standX, L.deskH + 0.22 * S, standZ + 0.02 * S);
  hmdShell.rotation.y = -0.26;
  const hmdVisorGeo = makeRoundedBox(0.168 * S, 0.072 * S, 0.022 * S, 0.016 * S, 2, 2.3);
  const hmdVisor = makeMesh('vr_headset_visor', hmdVisorGeo, matDarkMetal);
  hmdVisor.position.set(0, 0, 0.048 * S);
  const hmdLedGeo = makeRoundedBox(0.068 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const hmdLed = makeMesh('vr_headset_led', hmdLedGeo, matGlow, false);
  hmdLed.position.set(0, 0.014 * S, 0.058 * S);
  const hmdFoamGeo = makeRoundedBox(0.166 * S, 0.084 * S, 0.030 * S, 0.018 * S, 2, 2.4);
  const hmdFoam = makeMesh('vr_headset_cushion', hmdFoamGeo, matRubber);
  hmdFoam.position.set(0, 0, -0.050 * S);
  const strapPts = [
    [0.082 * S, 0, -0.02 * S],
    [0.095 * S, 0.015 * S, -0.11 * S],
    [0, 0.025 * S, -0.175 * S],
    [-0.095 * S, 0.015 * S, -0.11 * S],
    [-0.082 * S, 0, -0.02 * S]
  ];
  const hmdStrapGeo = makeTaperedTube(strapPts, 0.013 * S, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
  const hmdStrap = makeMesh('vr_headset_strap', hmdStrapGeo, matRubber);
  hmdShell.add(hmdVisor, hmdLed, hmdFoam, hmdStrap);
  animGroup.add(hmdShell);
  hmdShellGeo.dispose(); hmdVisorGeo.dispose(); hmdLedGeo.dispose(); hmdFoamGeo.dispose(); hmdStrapGeo.dispose();

  // 6. Hinged VR Charging & Link Dock (Right Desktop, Hinge Mechanism)
  const dockBaseGeo = makeRecessedPanel(L.dockW, L.dockH, L.dockD, 0.020 * S, L.dockH * 0.72, 0.008 * S, { upAxis: '+y' });
  const dockBase = markNamedPart(makeMesh('vr_link_dock_base', dockBaseGeo, matBody));
  dockBase.position.set(L.dockX, L.deskH + L.dockH * 0.5, L.dockZ);
  animGroup.add(dockBase);
  dockBaseGeo.dispose();

  const dockCoreGeo = makeRoundedBox(L.dockW * 0.56, 0.022 * S, L.dockD * 0.45, 0.006 * S, 1, 2.4);
  const dockCore = makeMesh('vr_link_dock_core', dockCoreGeo, matGlow, false);
  dockCore.position.set(L.dockX, L.deskH + L.dockH * 0.42, L.dockZ);
  animGroup.add(dockCore);
  dockCoreGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.dockX, L.deskH + L.dockH, L.dockZ - L.dockD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const lidFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW + 0.006 * S, 0.020 * S, L.dockD + 0.006 * S, 0.007 * S, 2, 2.5));
  const lidFrame = markNamedPart(makeMesh('vr_link_dock_lid', lidFrameGeo, matFrame));
  lidFrame.position.set(0, 0.010 * S, L.dockD * 0.5);
  const lidWindowGeo = makeRoundedBox(L.dockW * 0.74, 0.010 * S, L.dockD * 0.64, 0.004 * S, 1, 2.4);
  const lidWindow = makeMesh('vr_link_dock_glass', lidWindowGeo, matGlass, false);
  lidWindow.position.set(0, 0.019 * S, L.dockD * 0.5);
  const lidTabGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const lidTab = makeMesh('vr_link_dock_tab', lidTabGeo, matDarkMetal);
  lidTab.position.set(0, 0.006 * S, L.dockD + 0.008 * S);
  lidOff.add(lidFrame, lidWindow, lidTab);
  lidFrameGeo.dispose(); lidWindowGeo.dispose(); lidTabGeo.dispose();

  // 7. Articulated Ultrawide Telemetry Monitor + Rear VESA Mount
  const monClampGeo = makeRoundedBox(0.11 * S, 0.040 * S, 0.10 * S, 0.008 * S, 1, 2.5);
  const monClamp = makeMesh('vr_monitor_clamp', monClampGeo, matDarkMetal);
  monClamp.position.set(0, L.deskH + 0.016 * S, -L.deskD * 0.5 + 0.075 * S);
  animGroup.add(monClamp);
  monClampGeo.dispose();

  makeStrutBetween('vr_monitor_riser', [0, L.deskH + 0.02 * S, -L.deskD * 0.5 + 0.075 * S], [0, L.monY, L.monZ - 0.03 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.monY, L.monZ - 0.025 * S], {
    role: 'display_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 12] }
  }));
  const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.05, 0, 0] });

  const monGeo = makeRecessedPanel(L.monW, L.monH, L.monD, 0.022 * S, 0.014 * S, 0.010 * S, { upAxis: '+z' });
  const monMesh = markNamedPart(makeMesh('vr_telemetry_monitor', monGeo, matBody));
  monMesh.position.set(0, 0, 0.025 * S);
  monitorOff.add(monMesh);
  monGeo.dispose();

  const vesaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const vesaMesh = makeMesh('vr_monitor_vesa', vesaGeo, matDarkMetal);
  vesaMesh.position.set(0, 0, -0.004 * S);
  monitorOff.add(vesaMesh);
  vesaGeo.dispose();

  mountSurfaceDecal('vr_monitor_hud_screen', monMesh, matScreenDecal, [L.monW - 0.052 * S, L.monH - 0.052 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: monitorOff
  });

  // 8. Optional Overhead VR Tether Gantry & Dual Lighthouse Sensors (Structure Knob)
  if (hasOverheadGantry) {
    const postH = L.gantryH - L.deskH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, postH, 0.044 * S, 0.009 * S, 2, 2.5));
    const clampBaseGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.072 * S, 0.010 * S, 1, 2.5);
    const sensorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.078 * S, 0.068 * S, 0.012 * S, 2, 2.4));
    const rLens = 0.016 * S;
    const lensGeo = new THREE.SphereGeometry(rLens, 10, 8);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.gantryPostX;
      const gClamp = makeMesh(`vr_gantry_clamp_${tag}`, clampBaseGeo, matDarkMetal);
      gClamp.position.set(px, L.deskH + 0.022 * S, L.gantryPostZ);
      const gPost = markNamedPart(makeMesh(`vr_gantry_post_${tag}`, postGeo, matFrame));
      gPost.position.set(px, L.deskH + postH * 0.5, L.gantryPostZ);
      animGroup.add(gClamp, gPost);

      const sensor = markNamedPart(makeMesh(`vr_lighthouse_${tag}`, sensorGeo, matBody));
      sensor.position.set(px - sgn * 0.02 * S, L.gantryH - 0.08 * S, L.gantryPostZ + 0.055 * S);
      sensor.rotation.set(0.32, -sgn * 0.36, 0);
      const lens = makeMesh(`vr_lighthouse_lens_${tag}`, lensGeo, matGlow, false);
      lens.position.set(0, 0, 0.030 * S);
      sensor.add(lens);
      animGroup.add(sensor);
    }
    postGeo.dispose(); clampBaseGeo.dispose(); sensorGeo.dispose(); lensGeo.dispose();

    const archPts = [
      [-L.gantryPostX, L.gantryH - 0.02 * S, L.gantryPostZ],
      [-L.gantryPostX * 0.55, L.gantryH + 0.06 * S, L.gantryPostZ + 0.04 * S],
      [0, L.gantryH + 0.08 * S, L.gantryPostZ + 0.06 * S],
      [L.gantryPostX * 0.55, L.gantryH + 0.06 * S, L.gantryPostZ + 0.04 * S],
      [L.gantryPostX, L.gantryH - 0.02 * S, L.gantryPostZ]
    ];
    const archGeo = makeTaperedTube(archPts, 0.022 * S, 18, 10, { profile: 'rect', aspect: 1.1, normalHint: [0, 1, 0] });
    const archMesh = markNamedPart(makeMesh('vr_gantry_arch', archGeo, matFrame));
    animGroup.add(archMesh);
    archGeo.dispose();

    // Overhead Tether Pulley Boom
    makeStrutBetween('vr_tether_boom', [0, L.gantryH + 0.07 * S, L.gantryPostZ + 0.06 * S], [0, L.gantryH + 0.04 * S, 0.32 * S], 0.015 * S, matDarkMetal, { parent: animGroup, embed: 0.02 * S });

    const rPulley = 0.030 * S;
    const pulleyGeo = makeLatheProfile([[0, 0], [rPulley, 0], [rPulley, 0.036 * S], [0, 0.036 * S]], 12);
    const pulley = makeMesh('vr_tether_pulley', pulleyGeo, matBody);
    pulley.position.set(0, L.gantryH + 0.005 * S, 0.30 * S);
    const tetherPts = [
      [0, L.gantryH + 0.01 * S, 0.30 * S],
      [0.02 * S, L.gantryH - 0.14 * S, 0.28 * S],
      [-0.02 * S, L.gantryH - 0.26 * S, 0.32 * S],
      [0, L.gantryH - 0.36 * S, 0.29 * S]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.007 * S, 12, 8, { profile: 'round' });
    const tether = makeMesh('vr_tether_cable', tetherGeo, matRubber);
    const tetherHook = makeMesh('vr_tether_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matGlow, false);
    tetherHook.position.set(0, L.gantryH - 0.37 * S, 0.29 * S);
    animGroup.add(pulley, tether, tetherHook);
    pulleyGeo.dispose(); tetherGeo.dispose();
  }

  // 9. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', monitorOff, [0, L.monH * 0.5 + 0.006 * S, 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vr_station_main',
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