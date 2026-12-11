// Asset: magnetic_whiteboard | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Rolling double-sided magnetic dry-erase whiteboard with tilt pivot, marker tray, magnets, and LED task bar.

export const meta = {
  id: 'magnetic_whiteboard',
  name: 'Rolling Magnetic Whiteboard',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_display', 'tiltable_board', 'magnetic_surface', 'rolling_stand'],
  sceneTags: ['whiteboard', 'office', 'school', 'meeting', 'magnetic', 'furniture', 'presentation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    tabletop_center: 'Center of the front marker tray for placing dry-erase markers, erasers, or small office props',
    top_stack: 'Top center of the reversible board frame for attaching clip-on cameras, charts, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'slate_pro', 'warm_campus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 1.00,
      max: 1.60,
      step: 0.10
    },
    hasAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Silver Board',
      values: { colorway: 'studio_silver', accentColor: '', boardWidth: 1.30, hasAccessories: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clean Board',
      values: { colorway: 'warm_campus', accentColor: '', boardWidth: 1.00, hasAccessories: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Slate Pro',
      values: { colorway: 'slate_pro', accentColor: '', boardWidth: 1.60, hasAccessories: true, tiltAmount: 0.3, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Sprint',
      values: { colorway: 'slate_pro', accentColor: '#00E5FF', boardWidth: 1.30, hasAccessories: true, tiltAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tilted Campus Bare',
      values: { colorway: 'warm_campus', accentColor: '#FF9E2C', boardWidth: 1.50, hasAccessories: false, tiltAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_mesh_office_chair',
    'conference_meeting_table',
    'desktop_monitor_workstation',
    'office_storage_credenza'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'slate_pro', 'warm_campus'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.00, 1.60, 1.30);
  const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, boardWidth, hasAccessories, tiltAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    studio_silver: {
      surface: '#F6F8FB',
      frame: '#C2CCD6',
      stand: '#3D4552',
      corner: '#4E5868',
      accent: '#2F6FD6',
      glow: '#FFF6E0'
    },
    slate_pro: {
      surface: '#F2F5F9',
      frame: '#495260',
      stand: '#262B34',
      corner: '#353C48',
      accent: '#00B8D9',
      glow: '#00E5FF'
    },
    warm_campus: {
      surface: '#FAF8F2',
      frame: '#C9A474',
      stand: '#4F5A50',
      corner: '#6E4F32',
      accent: '#D95D39',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    boardW: boardWidth * S,
    boardH: 0.92 * S,
    frameThick: 0.044 * S,
    frameD: 0.042 * S,
    coreD: 0.024 * S,
    pivotY: 1.34 * S,
    postX: boardWidth * 0.5 * S + 0.056 * S,
    rPost: 0.022 * S,
    rWheel: 0.032 * S,
    wheelW: 0.024 * S,
    footLen: 0.62 * S,
    footH: 0.044 * S,
    footW: 0.052 * S,
    footY: 0.098 * S,
    crossbarY: 0.28 * S,
    trayY: 0.78 * S,
    trayZ: 0.095 * S,
    trayD: 0.092 * S,
    trayH: 0.034 * S,
    rKnob: 0.032 * S,
    rMagnet: 0.017 * S,
    rMarker: 0.009 * S,
    maxTiltRad: Math.PI * 0.25,
    smooth: roleProfile.smoothness || 2.45
  });

  const matSurface = makeMat('mat_wb_surface', 'primary_surface', {
    color: pal.surface, roughness: 0.14, metalness: 0.04, surfaceFinish: 'glossy'
  });
  const matFrame = makeMat('mat_wb_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matStand = makeMat('mat_wb_stand', 'secondary_trim', {
    color: pal.stand, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62
  });
  const matCorner = makeMat('mat_wb_corner', 'secondary_trim', {
    color: pal.corner, roughness: 0.48, metalness: 0.06
  });
  const matRubber = makeMat('mat_wb_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_wb_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.38, metalness: 0.05
  });
  const matNoteYellow = makeMat('mat_wb_note_yellow', 'cloth_accent', {
    color: '#FFE066', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matNoteMint = makeMat('mat_wb_note_mint', 'cloth_accent', {
    color: '#7AE5C2', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matNoteCoral = makeMat('mat_wb_note_coral', 'cloth_accent', {
    color: '#FF8A80', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMarkerRed = makeMat('mat_wb_marker_red', 'cloth_accent', {
    color: '#D9434E', roughness: 0.36, metalness: 0.04
  });
  const matMarkerDark = makeMat('mat_wb_marker_dark', 'secondary_trim', {
    color: '#2F3640', roughness: 0.42, metalness: 0.06
  });
  const matLed = makeMat('mat_wb_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wb_surface) matByName.mat_wb_surface.color.set(p.surface);
    if (matByName.mat_wb_frame) matByName.mat_wb_frame.color.set(p.frame);
    if (matByName.mat_wb_stand) matByName.mat_wb_stand.color.set(p.stand);
    if (matByName.mat_wb_corner) matByName.mat_wb_corner.color.set(p.corner);
    if (matByName.mat_wb_accent) matByName.mat_wb_accent.color.set(aHex);
    if (matByName.mat_wb_led) {
      matByName.mat_wb_led.color.set(gHex);
      setDayEmissive(matByName.mat_wb_led, gHex, 0.18);
      setNightEmissive(matByName.mat_wb_led, gHex, 1.45);
    }
  });

  // ---- 1. Rolling H-Frame Stand & Lockable Casters ----
  const standGroup = animGroup;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footLen, 0.012 * S, 2, L.smooth));
  const footCapGeo = makeRoundedBox(L.footW + 0.008 * S, L.footH + 0.006 * S, 0.036 * S, 0.010 * S, 2, 2.3);
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.86, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.86, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -(L.wheelW * 0.5 + 0.004 * S)],
    [L.rWheel * 0.44, -(L.wheelW * 0.5 + 0.004 * S)],
    [L.rWheel * 0.44, L.wheelW * 0.5 + 0.004 * S],
    [0, L.wheelW * 0.5 + 0.004 * S]
  ], 10);
  const forkGeo = makeRoundedBox(L.wheelW + 0.016 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.5);
  const brakeGeo = makeRoundedBox(0.020 * S, 0.009 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.0, L.pivotY - L.footY + 0.02 * S, L.rPost * 2.3, 0.009 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.018 * S, 0.046 * S, 0.072 * S, 0.010 * S, 2, 2.4));
  const trunnionGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.3);
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.52, 0],
    [L.rKnob * 0.56, 0.014 * S],
    [L.rKnob, 0.020 * S],
    [L.rKnob, 0.044 * S],
    [L.rKnob * 0.78, 0.052 * S],
    [0, 0.052 * S]
  ], 12);

  const casterZ = L.footLen * 0.5 - 0.068 * S;
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const foot = markNamedPart(makeMesh(`stand_foot_${side}`, footGeo, matStand));
    foot.position.set(px, L.footY, 0);
    standGroup.add(foot);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cz = sz * casterZ;

      const cap = makeMesh(`stand_foot_cap_${side}_${zTag}`, footCapGeo, matCorner);
      cap.position.set(px, L.footY, sz * (L.footLen * 0.5 - 0.012 * S));
      standGroup.add(cap);

      const wheel = makeMesh(`caster_wheel_${side}_${zTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(px, L.rWheel, cz);
      standGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${side}_${zTag}`, hubGeo, matFrame);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(px, L.rWheel, cz);
      standGroup.add(hub);

      const fork = makeMesh(`caster_fork_${side}_${zTag}`, forkGeo, matFrame);
      fork.position.set(px, L.rWheel + 0.036 * S, cz);
      standGroup.add(fork);

      const brake = makeMesh(`caster_brake_${side}_${zTag}`, brakeGeo, matAccent);
      brake.position.set(px, L.rWheel + 0.026 * S, cz + sz * 0.028 * S);
      brake.rotation.x = sz * 0.25;
      standGroup.add(brake);
    }

    const baseCollar = makeMesh(`stand_collar_${side}`, collarGeo, matCorner);
    baseCollar.position.set(px, L.footY + L.footH * 0.5 + 0.012 * S, 0);
    standGroup.add(baseCollar);

    const post = markNamedPart(makeMesh(`stand_post_${side}`, postGeo, matStand));
    post.position.set(px, (L.footY + L.pivotY) * 0.5, 0);
    standGroup.add(post);

    const trunnion = markNamedPart(makeMesh(`stand_trunnion_${side}`, trunnionGeo, matCorner));
    trunnion.position.set(px, L.pivotY, 0);
    standGroup.add(trunnion);

    const knob = markNamedPart(makeMesh(`stand_lock_knob_${side}`, knobGeo, matAccent));
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(px + sgn * 0.026 * S, L.pivotY, 0);
    standGroup.add(knob);
  }
  footGeo.dispose(); footCapGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose();
  forkGeo.dispose(); brakeGeo.dispose(); postGeo.dispose(); collarGeo.dispose();
  trunnionGeo.dispose(); knobGeo.dispose();

  // Horizontal H-frame lower crossbar & gusset brackets
  const crossbarSpan = L.postX * 2.0 - 0.01 * S;
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossbarSpan, 0.042 * S, 0.042 * S, 0.009 * S, 2, L.smooth));
  const crossbar = markNamedPart(makeMesh('stand_crossbar', crossbarGeo, matStand));
  crossbar.position.set(0, L.crossbarY, 0);
  standGroup.add(crossbar);
  crossbarGeo.dispose();

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `stand_gusset_${side}`,
      [sgn * (L.postX - 0.14 * S), L.crossbarY, 0],
      [sgn * L.postX, L.crossbarY + 0.14 * S, 0],
      0.012 * S,
      matFrame,
      { parent: standGroup, embed: 0.014 * S }
    );
  }

  // ---- 2. Cantilevered Front Marker Tray (Cleared Below Full 45° Board Sweep) ----
  const trayW = L.boardW * 0.86;
  const trayGeo = makeRecessedPanel(trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.62, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('marker_tray', trayGeo, matFrame));
  trayMesh.position.set(0, L.trayY, L.trayZ);
  standGroup.add(trayMesh);
  trayGeo.dispose();

  const trayEndGeo = makeRoundedBox(0.018 * S, L.trayH + 0.004 * S, L.trayD + 0.006 * S, 0.006 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const endCap = makeMesh(`marker_tray_cap_${side}`, trayEndGeo, matCorner);
    endCap.position.set(sgn * (trayW * 0.5 + 0.004 * S), L.trayY, L.trayZ);
    standGroup.add(endCap);

    makeStrutBetween(
      `marker_tray_bracket_${side}`,
      [sgn * L.postX, L.trayY - 0.025 * S, 0],
      [sgn * (trayW * 0.44), L.trayY - 0.012 * S, L.trayZ - 0.010 * S],
      0.013 * S,
      matStand,
      { parent: standGroup, embed: 0.015 * S }
    );
  }
  trayEndGeo.dispose();

  // ---- 3. Reversible Magnetic Board Pivot & Tilt Offset (Zeroed Rest Pose) ----
  const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', standGroup, [0, L.pivotY, 0], {
    role: 'board_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: tiltAmount
  }));
  const boardOffset = makeOffsetGroup(boardPivot, 'board_tilt_offset', {
    rot: [-tiltAmount * L.maxTiltRad, 0, 0]
  });

  // Side trunnion axles bridging board frame into stand trunnions
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `board_axle_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.boardW * 0.5 - 0.02 * S), 0, 0],
      [sgn * (L.postX + 0.01 * S), 0, 0],
      0.014 * S,
      matFrame,
      { parent: boardOffset, embed: 0.015 * S }
    );
  }

  // Inner magnetic porcelain-enamel core (recessed cleanly inside outer frame on both +Z and -Z)
  const coreW = L.boardW - L.frameThick * 1.65;
  const coreH = L.boardH - L.frameThick * 1.65;
  const coreGeo = makeRoundedBox(coreW, coreH, L.coreD, 0.006 * S, 1, 2.5);
  const coreMesh = markNamedPart(makeMesh('board_magnetic_core', coreGeo, matSurface));
  boardOffset.add(coreMesh);
  coreGeo.dispose();

  // 4 Outer Chamfered Frame Rails + 4 Chunky Corner Guards
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - L.frameThick * 0.8, L.frameThick, L.frameD, 0.009 * S, 2, L.smooth));
  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.boardH - L.frameThick * 0.8, L.frameD, 0.009 * S, 2, L.smooth));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick * 1.24, L.frameThick * 1.24, L.frameD + 0.008 * S, 0.012 * S, 2, 2.3));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  const railTop = markNamedPart(makeMesh('board_frame_top', railHGeo, matFrame));
  railTop.position.set(0, L.boardH * 0.5 - L.frameThick * 0.5, 0);
  const railBot = markNamedPart(makeMesh('board_frame_bottom', railHGeo, matFrame));
  railBot.position.set(0, -(L.boardH * 0.5 - L.frameThick * 0.5), 0);
  const railL = markNamedPart(makeMesh('board_frame_l', railVGeo, matFrame));
  railL.position.set(L.boardW * 0.5 - L.frameThick * 0.5, 0, 0);
  const railR = markNamedPart(makeMesh('board_frame_r', railVGeo, matFrame));
  railR.position.set(-(L.boardW * 0.5 - L.frameThick * 0.5), 0, 0);
  boardOffset.add(railTop, railBot, railL, railR);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const cx = sx * (L.boardW * 0.5 - L.frameThick * 0.48);
      const cy = sy * (L.boardH * 0.5 - L.frameThick * 0.48);
      const corner = makeMesh(`board_corner_${cTag}`, cornerGeo, matCorner);
      corner.position.set(cx, cy, 0);
      boardOffset.add(corner);

      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`board_rivet_${cTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matFrame);
        rivet.position.set(cx, cy, sz * (L.frameD * 0.5 + 0.004 * S));
        boardOffset.add(rivet);
      }
    }
  }
  railHGeo.dispose(); railVGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // ---- 4. Front (+Z) & Rear (-Z) High-Res Dry-Erase Graphics ----
  const matFrontDecal = makeCanvasDecal('mat_wb_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle magnetic alignment dot grid
    ctx2d.fillStyle = 'rgba(120, 140, 165, 0.22)';
    for (let gx = 28; gx < w - 20; gx += 32) {
      for (let gy = 28; gy < h - 20; gy += 32) {
        ctx2d.beginPath();
        ctx2d.arc(gx, gy, 1.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    // Header bar
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(28, 26, 210, 8);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SPRINT ROADMAP', 28, 66, w - 56);

    // 3 Kanban columns
    const colTitles = ['TO DO', 'IN PROGRESS', 'DONE'];
    const colColors = ['#D95D39', '#2F6FD6', '#2E8B57'];
    const colW = 140;
    for (let c = 0; c < 3; c++) {
      const cx = 28 + c * 158;
      ctx2d.strokeStyle = colColors[c];
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(cx, 88, colW, 195);
      ctx2d.fillStyle = colColors[c];
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText(colTitles[c], cx + 10, 112, colW - 20);

      // Sketch task lines
      ctx2d.strokeStyle = '#475569';
      ctx2d.lineWidth = 2.5;
      for (let r = 0; r < 3; r++) {
        const ry = 138 + r * 42;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + 14, ry);
        ctx2d.lineTo(cx + colW - 22 - (r * 10), ry);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx + 14, ry + 12);
        ctx2d.lineTo(cx + colW - 44, ry + 12);
        ctx2d.stroke();
      }
    }

    // Bottom flow diagram arrows
    ctx2d.strokeStyle = '#0096C7';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(36, 316);
    ctx2d.lineTo(190, 316);
    ctx2d.lineTo(240, 300);
    ctx2d.lineTo(420, 300);
    ctx2d.stroke();
    ctx2d.fillStyle = '#0096C7';
    ctx2d.beginPath();
    ctx2d.moveTo(432, 300);
    ctx2d.lineTo(414, 291);
    ctx2d.lineTo(414, 309);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 360, roughness: 0.16, metalness: 0.02 });

  mountSurfaceDecal('wb_front_graphic', coreMesh, matFrontDecal, [coreW * 0.94, coreH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  const matRearDecal = makeCanvasDecal('mat_wb_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#334155';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('IDEAS & SCHEDULE', 28, 52, w - 56);

    // Calendar grid on left
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 2;
    for (let r = 0; r <= 4; r++) {
      ctx2d.beginPath();
      ctx2d.moveTo(28, 76 + r * 58);
      ctx2d.lineTo(288, 76 + r * 58);
      ctx2d.stroke();
    }
    for (let c = 0; c <= 4; c++) {
      ctx2d.beginPath();
      ctx2d.moveTo(28 + c * 65, 76);
      ctx2d.lineTo(28 + c * 65, 308);
      ctx2d.stroke();
    }

    // Mind map sketch on right
    ctx2d.strokeStyle = '#D95D39';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(400, 185, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    const nodes = [[340, 115], [462, 122], [352, 265], [456, 258]];
    for (const [nx, ny] of nodes) {
      ctx2d.beginPath();
      ctx2d.moveTo(400, 185);
      ctx2d.lineTo(nx, ny);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.beginPath();
      ctx2d.arc(nx, ny, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 360, roughness: 0.16, metalness: 0.02 });

  mountSurfaceDecal('wb_rear_graphic', coreMesh, matRearDecal, [coreW * 0.94, coreH * 0.92], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  // ---- 5. Overhead Clamp-On LED Task Lightbar (Localized Night Accent) ----
  const lampW = Math.min(L.boardW * 0.44, 0.56 * S);
  const lampY = L.boardH * 0.5 + 0.095 * S;
  const lampZ = 0.095 * S;
  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.024 * S, 0.048 * S, 0.008 * S, 2, 2.4));
  const lampHood = markNamedPart(makeMesh('wb_lightbar_hood', lampHoodGeo, matStand));
  lampHood.position.set(0, lampY, lampZ);
  lampHood.rotation.x = 0.22;
  boardOffset.add(lampHood);
  lampHoodGeo.dispose();

  const lampStripGeo = makeRoundedBox(lampW - 0.036 * S, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  const lampStrip = markNamedPart(makeMesh('wb_lightbar_led', lampStripGeo, matLed, false));
  lampStrip.position.set(0, lampY - 0.011 * S, lampZ + 0.003 * S);
  lampStrip.rotation.x = 0.22;
  boardOffset.add(lampStrip);
  lampStripGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `wb_lightbar_arm_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (lampW * 0.34), L.boardH * 0.5 - 0.01 * S, 0],
      [sgn * (lampW * 0.34), lampY + 0.002 * S, lampZ - 0.012 * S],
      0.008 * S,
      matFrame,
      { parent: boardOffset, embed: 0.012 * S }
    );
  }

  // ---- 6. Magnetic Accessories, Sticky Notes, Dry-Erase Markers & Eraser ----
  if (hasAccessories) {
    const faceZ = L.coreD * 0.5;
    const noteGeo = makeRoundedBox(0.115 * S, 0.115 * S, 0.004 * S, 0.0015 * S, 1, 2.4);
    const magnetGeo = makeLatheProfile([
      [0, 0],
      [L.rMagnet, 0],
      [L.rMagnet, 0.008 * S],
      [L.rMagnet * 0.80, 0.014 * S],
      [0, 0.014 * S]
    ], 12);

    const frontNotes = [
      { name: 'sticky_note_1', x: -coreW * 0.34, y: coreH * 0.26, rotZ: 0.05, mat: matNoteYellow, magMat: matAccent },
      { name: 'sticky_note_2', x: -coreW * 0.21, y: coreH * 0.24, rotZ: -0.04, mat: matNoteMint, magMat: matMarkerRed },
      { name: 'sticky_note_3', x: coreW * 0.33, y: -coreH * 0.22, rotZ: 0.06, mat: matNoteCoral, magMat: matAccent }
    ];
    for (const [idx, n] of frontNotes.entries()) {
      const note = makeMesh(n.name, noteGeo, n.mat);
      note.position.set(n.x, n.y, faceZ + 0.006 * S);
      note.rotation.z = n.rotZ;
      boardOffset.add(note);

      const mag = makeMesh(`wb_magnet_f_${idx + 1}`, magnetGeo, n.magMat);
      mag.rotation.x = Math.PI * 0.5;
      mag.position.set(n.x, n.y + 0.042 * S, faceZ + 0.007 * S);
      boardOffset.add(mag);
    }

    // Extra spare magnet on front right corner + rear memo sheet with twin magnets for 360° polish
    const spareMag = makeMesh('wb_magnet_f_4', magnetGeo, matMarkerRed);
    spareMag.rotation.x = Math.PI * 0.5;
    spareMag.position.set(coreW * 0.36, coreH * 0.32, faceZ + 0.005 * S);
    boardOffset.add(spareMag);

    const rearMemoGeo = makeRoundedBox(0.22 * S, 0.28 * S, 0.004 * S, 0.0015 * S, 1, 2.4);
    const rearMemo = makeMesh('wb_rear_memo', rearMemoGeo, matNoteYellow);
    rearMemo.position.set(coreW * 0.28, coreH * 0.10, -(faceZ + 0.006 * S));
    rearMemo.rotation.z = -0.03;
    boardOffset.add(rearMemo);
    rearMemoGeo.dispose();

    for (const [ri, rx] of [-0.065, 0.065].entries()) {
      const rMag = makeMesh(`wb_magnet_b_${ri + 1}`, magnetGeo, matAccent);
      rMag.rotation.x = -Math.PI * 0.5;
      rMag.position.set(coreW * 0.28 + rx * S, coreH * 0.10 + 0.115 * S, -(faceZ + 0.007 * S));
      boardOffset.add(rMag);
    }
    noteGeo.dispose();
    magnetGeo.dispose();

    // 3 Dry-Erase Markers resting in the front marker tray
    const markerBodyGeo = makeLatheProfile([
      [0, -0.055 * S],
      [L.rMarker, -0.055 * S],
      [L.rMarker, 0.035 * S],
      [0, 0.035 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
      [0, 0.032 * S],
      [L.rMarker * 1.08, 0.032 * S],
      [L.rMarker * 1.04, 0.072 * S],
      [0, 0.072 * S]
    ], 10);
    const markerSpecs = [
      { id: 'blue', x: -trayW * 0.28, zOff: -0.012 * S, capMat: matAccent },
      { id: 'red', x: -trayW * 0.08, zOff: 0.006 * S, capMat: matMarkerRed },
      { id: 'black', x: trayW * 0.12, zOff: -0.006 * S, capMat: matMarkerDark }
    ];
    for (const m of markerSpecs) {
      const tiltY = (rand() - 0.5) * 0.12;
      const body = makeMesh(`wb_marker_body_${m.id}`, markerBodyGeo, matSurface);
      body.rotation.set(0, tiltY, -Math.PI * 0.5);
      body.position.set(m.x, L.trayY + L.rMarker * 0.45, L.trayZ + m.zOff);
      const cap = makeMesh(`wb_marker_cap_${m.id}`, markerCapGeo, m.capMat);
      cap.rotation.set(0, tiltY, -Math.PI * 0.5);
      cap.position.set(m.x, L.trayY + L.rMarker * 0.45, L.trayZ + m.zOff);
      standGroup.add(body, cap);
    }
    markerBodyGeo.dispose();
    markerCapGeo.dispose();

    // Ergonomic Magnetic Felt Eraser on right side of tray
    const eraserX = trayW * 0.34;
    const eraserPadGeo = makeRoundedBox(0.135 * S, 0.016 * S, 0.052 * S, 0.004 * S, 1, 2.4);
    const eraserGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.130 * S, 0.026 * S, 0.048 * S, 0.010 * S, 2, 2.3));
    const eraserPad = markNamedPart(makeMesh('wb_eraser_pad', eraserPadGeo, matRubber));
    eraserPad.position.set(eraserX, L.trayY + 0.008 * S, L.trayZ);
    const eraserGrip = makeMesh('wb_eraser_grip', eraserGripGeo, matAccent);
    eraserGrip.position.set(eraserX, L.trayY + 0.025 * S, L.trayZ);
    standGroup.add(eraserPad, eraserGrip);
    eraserPadGeo.dispose();
    eraserGripGeo.dispose();
  }

  // ---- 7. Sockets & Colliders ----
  addSocket('tabletop_center', standGroup, [0, L.trayY + L.trayH * 0.35, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', boardOffset, [0, L.boardH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([crossbar, trayMesh], {
    name: 'col_whiteboard_stand',
    type: 'box',
    parentNode: standGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider([coreMesh, railTop, railBot, railL, railR], {
    name: 'col_whiteboard_panel',
    type: 'box',
    parentNode: boardOffset,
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