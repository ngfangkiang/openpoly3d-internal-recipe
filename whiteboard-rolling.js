// Asset: whiteboard_rolling | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'whiteboard_rolling',
  name: 'Rolling Double-Sided Whiteboard',
  pack: 'school_campus',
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
  affordances: [
    'campus_presentation',
    'reversible_board',
    'openable_drawer',
    'surface_placement'
  ],
  sceneTags: ['whiteboard', 'rolling', 'school', 'campus', 'office', 'furniture', 'presentation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of lower storage caddy deck for stacking books, markers, or small props',
    interior_socket: 'Inside sliding marker drawer tray for pens, erasers, or pickup items',
    slot_1: 'Left marker ledge slot for dry-erase accessories or small items',
    slot_2: 'Right marker ledge slot for dry-erase erasers or small items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_classic',
      options: ['campus_classic', 'nordic_oak', 'studio_dark']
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
      min: 1.15,
      max: 1.75,
      step: 0.10
    },
    hasTopLightAndAccessoryKit: {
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
      label: 'Campus Rolling Whiteboard',
      values: {
        colorway: 'campus_classic',
        accentColor: '',
        widthSpan: 1.45,
        hasTopLightAndAccessoryKit: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Huddle Board',
      values: {
        colorway: 'nordic_oak',
        accentColor: '',
        widthSpan: 1.15,
        hasTopLightAndAccessoryKit: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Lecture Hall Board',
      values: {
        colorway: 'studio_dark',
        accentColor: '',
        widthSpan: 1.75,
        hasTopLightAndAccessoryKit: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Late Night Sprint Session',
      values: {
        colorway: 'studio_dark',
        accentColor: '#00E5FF',
        widthSpan: 1.55,
        hasTopLightAndAccessoryKit: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Nordic Workshop Board',
      values: {
        colorway: 'nordic_oak',
        accentColor: '#FF9E2C',
        widthSpan: 1.35,
        hasTopLightAndAccessoryKit: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'ergonomic_mesh_office_chair',
    'classroom_teacher_lectern',
    'mobile_projector_cart',
    'modular_student_study_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_classic', 'nordic_oak', 'studio_dark'], 'campus_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.15, 1.75, 1.45);
  const hasTopLightAndAccessoryKit = options.hasTopLightAndAccessoryKit !== undefined ? Boolean(options.hasTopLightAndAccessoryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    widthSpan,
    hasTopLightAndAccessoryKit,
    openAmount,
    nightMode,
    scale: S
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
    campus_classic: {
      frame: '#3A414A',
      wood: '#9C6B3F',
      trim: '#B8C4D0',
      brass: '#D4A24C',
      boardBg: '#F7FAFC',
      rubber: '#2E333B',
      felt: '#2F6FD6',
      accent: '#C93B4B',
      glow: '#00E5FF'
    },
    nordic_oak: {
      frame: '#525964',
      wood: '#D8B98E',
      trim: '#C8D2DC',
      brass: '#D4A24C',
      boardBg: '#FFFDF9',
      rubber: '#3A414A',
      felt: '#3B8C5A',
      accent: '#2F6FD6',
      glow: '#FF9E2C'
    },
    studio_dark: {
      frame: '#262B33',
      wood: '#6E4726',
      trim: '#8A96A6',
      brass: '#E2B04A',
      boardBg: '#EEF5FB',
      rubber: '#1E2229',
      felt: '#C93B4B',
      accent: '#FF9E2C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_classic;
  const glowHex = resolveHex(accentColor, pal.glow);
  const sm = roleProfile.smoothness || 2.45;

  const boardW = widthSpan * S;
  const boardH = 0.94 * S;
  const boardD = 0.056 * S;
  const postX = boardW * 0.5 + 0.058 * S;
  const frameSpanW = postX * 2;
  const rCaster = 0.044 * S;
  const casterW = 0.036 * S;
  const runnerY = rCaster * 2 + 0.032 * S;
  const runnerL = 0.66 * S;
  const runnerW = 0.058 * S;
  const runnerH = 0.048 * S;
  const postW = 0.054 * S;
  const postD = 0.064 * S;
  const postTopY = 1.62 * S;
  const postH = postTopY - runnerY;
  const caddyY = 0.72 * S;
  const caddyW = boardW - 0.04 * S;
  const caddyH = 0.044 * S;
  const caddyD = 0.34 * S;
  const drawerW = 0.44 * S;
  const drawerH = 0.088 * S;
  const drawerD = 0.28 * S;
  const drawerStroke = 0.20 * S;
  const trunnionY = 1.28 * S;
  const ledgeY = trunnionY - boardH * 0.5 - 0.065 * S;
  const ledgeW = boardW * 0.86;
  const ledgeH = 0.042 * S;
  const ledgeD = 0.13 * S;

  const L = strictLayout({
    S,
    boardW,
    boardH,
    boardD,
    postX,
    frameSpanW,
    rCaster,
    casterW,
    runnerY,
    runnerL,
    runnerW,
    runnerH,
    postW,
    postD,
    postTopY,
    postH,
    caddyY,
    caddyW,
    caddyH,
    caddyD,
    drawerW,
    drawerH,
    drawerD,
    drawerStroke,
    trunnionY,
    ledgeY,
    ledgeW,
    ledgeH,
    ledgeD,
    hasTopLightAndAccessoryKit,
    openAmount
  });

  const matFrame = makeMat('mat_wb_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_wb_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_wb_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_wb_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03
  });
  const matBoard = makeMat('mat_wb_surface', 'primary_surface', {
    color: pal.boardBg,
    roughness: 0.14,
    metalness: 0.06,
    surfaceFinish: 'glossy'
  });
  const matRubber = makeMat('mat_wb_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber',
    aoAxis: 'radial_y'
  });
  const matFelt = makeMat('mat_wb_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_wb_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.42,
    metalness: 0.08
  });
  const matGlow = makeMat('mat_wb_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFrontDecal = makeCanvasDecal('mat_wb_front_decal', (ctx, w, h) => {
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#DCE4EE';
    ctx.lineWidth = 2;
    for (let gx = 48; gx < w; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, 16);
      ctx.lineTo(gx, h - 16);
      ctx.stroke();
    }
    for (let gy = 48; gy < h; gy += 48) {
      ctx.beginPath();
      ctx.moveTo(16, gy);
      ctx.lineTo(w - 16, gy);
      ctx.stroke();
    }

    ctx.fillStyle = '#2F6FD6';
    ctx.fillRect(28, 22, w - 56, 38);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('LEVEL DESIGN & GAMEPLAY FLOW', 42, 41, w - 180);

    ctx.fillStyle = '#E8F1FC';
    ctx.strokeStyle = '#2F6FD6';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 86, 170, 92);
    ctx.fillRect(36, 86, 170, 92);
    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('1. SPAWN HUB', 50, 114, 142);
    ctx.font = '14px sans-serif';
    ctx.fillText('Safe Zone & Shop', 50, 144, 142);

    ctx.strokeStyle = '#C93B4B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(208, 132);
    ctx.lineTo(258, 132);
    ctx.stroke();

    ctx.fillStyle = '#FFF4E6';
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 4;
    ctx.strokeRect(262, 86, 180, 92);
    ctx.fillRect(262, 86, 180, 92);
    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('2. PUZZLE ARENA', 276, 114, 152);
    ctx.font = '14px sans-serif';
    ctx.fillText('Rolling Props & Keys', 276, 144, 152);

    ctx.fillStyle = '#EAFBF0';
    ctx.strokeStyle = '#3B8C5A';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 204, 230, 84);
    ctx.fillRect(36, 204, 230, 84);
    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('SPRINT GOALS: 94% PASS', 50, 232, 200);
    ctx.fillStyle = '#3B8C5A';
    ctx.fillRect(50, 252, 176, 16);

    ctx.save();
    ctx.translate(415, 235);
    ctx.rotate(-0.08);
    ctx.fillStyle = '#FFE066';
    ctx.fillRect(-48, -42, 96, 84);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 3;
    ctx.strokeRect(-48, -42, 96, 84);
    ctx.fillStyle = '#2E333B';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SHIP V1.0!', 0, -8, 80);
    ctx.fillText('QA READY', 0, 16, 80);
    ctx.restore();
  }, { width: 512, height: 320, roughness: 0.16, metalness: 0.04, transparent: false });

  const matBackDecal = makeCanvasDecal('mat_wb_back_decal', (ctx, w, h) => {
    ctx.fillStyle = '#F4F7FA';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#525964';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.fillStyle = '#3A414A';
    ctx.fillRect(18, 18, w - 36, 44);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WEEKLY SCHEDULE & KANBAN MATRIX', w * 0.5, 40, w - 64);

    const cols = 4;
    const colW = (w - 56) / cols;
    const headers = ['BACKLOG', 'IN PROGRESS', 'REVIEW', 'DONE'];
    const colors = ['#C93B4B', '#D4A24C', '#2F6FD6', '#3B8C5A'];
    for (let i = 0; i < cols; i++) {
      const cx = 28 + i * colW;
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx + 4, 72, colW - 8, h - 102);
      ctx.fillStyle = colors[i];
      ctx.fillRect(cx + 8, 76, colW - 16, 26);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(headers[i], cx + colW * 0.5, 89, colW - 24);

      for (let r = 0; r < 2; r++) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(cx + 12, 114 + r * 72, colW - 24, 56);
        ctx.strokeStyle = '#94A3B8';
        ctx.strokeRect(cx + 12, 114 + r * 72, colW - 24, 56);
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`TASK #${i * 2 + r + 10}`, cx + colW * 0.5, 142 + r * 72, colW - 34);
      }
    }
  }, { width: 512, height: 320, roughness: 0.18, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_classic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wb_frame) matByName.mat_wb_frame.color.set(p.frame);
    if (matByName.mat_wb_wood) matByName.mat_wb_wood.color.set(p.wood);
    if (matByName.mat_wb_trim) matByName.mat_wb_trim.color.set(p.trim);
    if (matByName.mat_wb_brass) matByName.mat_wb_brass.color.set(p.brass);
    if (matByName.mat_wb_surface) matByName.mat_wb_surface.color.set(p.boardBg);
    if (matByName.mat_wb_rubber) matByName.mat_wb_rubber.color.set(p.rubber);
    if (matByName.mat_wb_felt) matByName.mat_wb_felt.color.set(p.felt);
    if (matByName.mat_wb_accent) matByName.mat_wb_accent.color.set(p.accent);
    if (matByName.mat_wb_glow) {
      matByName.mat_wb_glow.color.set(g);
      setDayEmissive(matByName.mat_wb_glow, g, 0.24);
      setNightEmissive(matByName.mat_wb_glow, g, 1.55);
    }
  });

  // 1. Base Rolling Stand Pillars, Foot Runners, Crossbars & 4 Locking Casters
  const wheelGeo = makeLatheProfile([
    [0, -L.casterW * 0.5],
    [L.rCaster * 0.85, -L.casterW * 0.5],
    [L.rCaster, -L.casterW * 0.32],
    [L.rCaster, L.casterW * 0.32],
    [L.rCaster * 0.85, L.casterW * 0.5],
    [0, L.casterW * 0.5]
  ], 14);
  wheelGeo.rotateZ(-Math.PI * 0.5);

  const hubGeo = makeLatheProfile([
    [0, -L.casterW * 0.58],
    [L.rCaster * 0.44, -L.casterW * 0.58],
    [L.rCaster * 0.44, L.casterW * 0.58],
    [0, L.casterW * 0.58]
  ], 10);
  hubGeo.rotateZ(-Math.PI * 0.5);

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, L.runnerL, 0.012 * S, 2, sm));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.012 * S, 2, sm));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.012 * S, 0.14 * S, 0.18 * S, 0.010 * S, 2, sm, 0.65));
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.casterW + 0.018 * S, L.rCaster * 1.15, L.rCaster * 1.10, 0.008 * S, 1, sm));
  const brakeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, sm));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const runner = markNamedPart(makeMesh(`wb_base_runner_${sideTag}`, runnerGeo, matFrame));
    runner.position.set(px, L.runnerY + L.runnerH * 0.5, 0);
    animGroup.add(runner);

    const post = markNamedPart(makeMesh(`wb_upright_post_${sideTag}`, postGeo, matFrame));
    post.position.set(px, L.runnerY + L.postH * 0.5, 0);
    animGroup.add(post);

    const gusset = makeMesh(`wb_post_gusset_${sideTag}`, gussetGeo, matTrim);
    gusset.position.set(px, L.runnerY + L.runnerH + 0.055 * S, 0);
    animGroup.add(gusset);

    const capTop = makeMesh(
      `wb_post_cap_${sideTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.032 * S, L.postD + 0.014 * S, 0.008 * S, 1, sm)),
      matBrass
    );
    capTop.position.set(px, L.postTopY + 0.010 * S, 0);
    animGroup.add(capTop);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.runnerL * 0.5 - 0.075 * S);

      const casterFork = makeMesh(`wb_caster_fork_${sideTag}_${fbTag}`, forkGeo, matTrim);
      casterFork.position.set(px, L.rCaster * 1.35, cz);
      animGroup.add(casterFork);

      const wheel = markNamedPart(makeMesh(`wb_caster_wheel_${sideTag}_${fbTag}`, wheelGeo, matRubber));
      wheel.position.set(px, L.rCaster, cz);
      const hub = makeMesh(`wb_caster_hub_${sideTag}_${fbTag}`, hubGeo, matBrass);
      hub.position.set(px, L.rCaster, cz);
      const brakeTab = makeMesh(`wb_caster_brake_${sideTag}_${fbTag}`, brakeTabGeo, matAccent);
      brakeTab.position.set(px, L.rCaster * 1.48, cz + sz * 0.034 * S);
      brakeTab.rotation.x = sz * 0.32;
      animGroup.add(wheel, hub, brakeTab);
    }
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  runnerGeo.dispose();
  postGeo.dispose();
  gussetGeo.dispose();
  forkGeo.dispose();
  brakeTabGeo.dispose();

  // Lower Structural Stretcher & Storage Caddy Deck
  const lowStretcher = markNamedPart(makeMesh(
    'wb_lower_stretcher_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameSpanW + 0.02 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, sm)),
    matFrame
  ));
  lowStretcher.position.set(0, L.runnerY + L.runnerH * 0.5, 0);
  animGroup.add(lowStretcher);

  const caddyDeck = markNamedPart(makeMesh(
    'wb_caddy_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.06 * S, L.caddyH, L.caddyD, 0.012 * S, 2, sm)),
    matWood
  ));
  caddyDeck.position.set(0, L.caddyY - L.caddyH * 0.5, 0);
  animGroup.add(caddyDeck);

  // Rear perforated modesty louver panel on -Z for 360° back-3/4 visual richness
  const rearModesty = markNamedPart(makeMesh(
    'wb_rear_modesty_panel',
    makeRecessedPanel(L.caddyW * 0.88, 0.16 * S, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearModesty.position.set(0, L.caddyY - L.caddyH - 0.072 * S, -L.caddyD * 0.5 + 0.022 * S);
  animGroup.add(rearModesty);

  // Fixed Marker Ledge below the board
  const markerLedge = markNamedPart(makeMesh(
    'wb_marker_ledge',
    makeRecessedPanel(L.ledgeW, L.ledgeH, L.ledgeD, 0.016 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
    matTrim
  ));
  markerLedge.position.set(0, L.ledgeY, 0);
  animGroup.add(markerLedge);

  for (const sx of [-1, 1]) {
    const bTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `wb_ledge_strut_${bTag}`,
      [sx * (L.ledgeW * 0.42), L.ledgeY, 0],
      [sx * L.postX, L.ledgeY - 0.045 * S, 0],
      0.014 * S,
      matFrame,
      { parent: animGroup, embed: 0.016 * S }
    );
  }

  // 2. Sliding Supply Drawer under Caddy Deck (prismatic_slide)
  const drawerY = L.caddyY - L.caddyH - L.drawerH * 0.5 + 0.006 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, drawerY, L.caddyD * 0.5 - 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  const drawerBox = markNamedPart(makeMesh(
    'wb_supply_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
    matFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFront = makeMesh(
    'wb_supply_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, sm)),
    matWood
  );
  drawerFront.position.set(0, 0, 0.006 * S);

  const drawerPull = makeMesh(
    'wb_supply_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, sm)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.022 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // 3. Articulated Reversible Double-Sided Whiteboard Assembly (lid_pivot on X axis)
  for (const sx of [-1, 1]) {
    const trTag = sx > 0 ? 'l' : 'r';
    const trunnionClamp = makeMesh(
      `wb_trunnion_clamp_${trTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.076 * S, 0.082 * S, 0.012 * S, 2, sm)),
      matBrass
    );
    trunnionClamp.position.set(sx * (L.boardW * 0.5 + 0.028 * S), L.trunnionY, 0);
    animGroup.add(trunnionClamp);
  }

  const boardPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'board_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] },
    defaultOpenRatio: openAmount
  }));
  const boardTiltRad = -openAmount * 0.22;
  const boardOff = makeOffsetGroup(boardPivot, 'lid_open_offset', {
    rot: [boardTiltRad, 0, 0]
  });

  // Main Double-Sided Recessed Board Frame (+Z front cavity & -Z rear cavity)
  const boardFrameFront = markNamedPart(makeMesh(
    'wb_panel_frame_front',
    makeRecessedPanel(L.boardW, L.boardH, L.boardD * 0.55, 0.038 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }),
    matTrim
  ));
  boardFrameFront.position.set(0, 0, L.boardD * 0.25);

  const boardFrameBack = markNamedPart(makeMesh(
    'wb_panel_frame_back',
    makeRecessedPanel(L.boardW, L.boardH, L.boardD * 0.55, 0.038 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' }),
    matTrim
  ));
  boardFrameBack.position.set(0, 0, -L.boardD * 0.25);

  const innerW = L.boardW - 0.082 * S;
  const innerH = L.boardH - 0.082 * S;
  const surfacePlateFront = markNamedPart(makeMesh(
    'wb_surface_front',
    makeRoundedBox(innerW, innerH, 0.012 * S, 0.003 * S, 1, sm),
    matBoard
  ));
  surfacePlateFront.position.set(0, 0, L.boardD * 0.5 - 0.016 * S);

  const surfacePlateBack = markNamedPart(makeMesh(
    'wb_surface_back',
    makeRoundedBox(innerW, innerH, 0.012 * S, 0.003 * S, 1, sm),
    matBoard
  ));
  surfacePlateBack.position.set(0, 0, -L.boardD * 0.5 + 0.016 * S);

  boardOff.add(boardFrameFront, boardFrameBack, surfacePlateFront, surfacePlateBack);

  // Corner bumper protectors (1.5x chunky vinyl hardware)
  const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.boardD + 0.018 * S, 0.012 * S, 2, sm));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`wb_corner_bumper_${cTag}`, cornerBumperGeo, matFrame);
      bumper.position.set(sx * (L.boardW * 0.5 - 0.022 * S), sy * (L.boardH * 0.5 - 0.022 * S), 0);
      boardOff.add(bumper);
    }
  }
  cornerBumperGeo.dispose();

  // Mount high-contrast 512px diagram & Kanban decals on front and back board surfaces
  mountSurfaceDecal('wb_front_diagram_decal', surfacePlateFront, matFrontDecal, [innerW * 0.94, innerH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: boardOff
  });
  mountSurfaceDecal('wb_back_kanban_decal', surfacePlateBack, matBackDecal, [innerW * 0.94, innerH * 0.92], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: boardOff
  });

  // Tactile 3D Magnetic Buttons on the front board
  const magGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.012 * S],
    [0.016 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10);
  magGeo.rotateX(Math.PI * 0.5);
  const magPositions = [
    [-innerW * 0.36, innerH * 0.34, matAccent],
    [-innerW * 0.28, innerH * 0.34, matFelt],
    [innerW * 0.32, -innerH * 0.18, matBrass]
  ];
  for (const [mIdx, [mx, my, mMat]] of magPositions.entries()) {
    const mag = makeMesh(`wb_magnet_pin_${mIdx + 1}`, magGeo, mMat);
    mag.position.set(mx, my, L.boardD * 0.5 - 0.008 * S);
    boardOff.add(mag);
  }
  magGeo.dispose();

  // 4. Structure Knob: Overhead Presentation Light Bar & Marker/Eraser Kit
  if (hasTopLightAndAccessoryKit) {
    const armRiseY = L.boardH * 0.5 + 0.095 * S;
    const hoodZ = 0.14 * S;
    for (const sx of [-1, 1]) {
      const aTag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `wb_light_arm_${aTag}`,
        [sx * (L.boardW * 0.28), L.boardH * 0.5 - 0.01 * S, 0],
        [sx * (L.boardW * 0.28), armRiseY, hoodZ],
        0.012 * S,
        matBrass,
        { parent: boardOff, embed: 0.015 * S }
      );
    }

    const lightHood = markNamedPart(makeMesh(
      'wb_top_light_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.68, 0.036 * S, 0.068 * S, 0.010 * S, 2, sm)),
      matFrame
    ));
    lightHood.position.set(0, armRiseY, hoodZ);

    const lightDiffuser = markNamedPart(makeMesh(
      'wb_top_light_diffuser',
      makeRoundedBox(L.boardW * 0.62, 0.016 * S, 0.044 * S, 0.004 * S, 1, sm),
      matGlow,
      false
    ));
    lightDiffuser.position.set(0, armRiseY - 0.014 * S, hoodZ);
    boardOff.add(lightHood, lightDiffuser);

    // Dry-erase block eraser & colorful markers resting in the lower marker ledge
    const eraserBody = makeMesh(
      'wb_ledge_eraser_body',
      bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.034 * S, 0.056 * S, 0.008 * S, 2, sm)),
      matWood
    );
    eraserBody.position.set(L.ledgeW * 0.26, L.ledgeY + 0.014 * S, 0.01 * S);
    eraserBody.rotation.y = 0.06;

    const eraserFelt = makeMesh(
      'wb_ledge_eraser_felt',
      makeRoundedBox(0.126 * S, 0.012 * S, 0.054 * S, 0.003 * S, 1, sm),
      matFelt
    );
    eraserFelt.position.set(L.ledgeW * 0.26, L.ledgeY - 0.004 * S, 0.01 * S);
    eraserFelt.rotation.y = 0.06;
    animGroup.add(eraserBody, eraserFelt);

    const markerGeo = makeLatheProfile([
      [0, -0.068 * S],
      [0.011 * S, -0.068 * S],
      [0.011 * S, 0.046 * S],
      [0.008 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 10);
    markerGeo.rotateZ(-Math.PI * 0.5);

    const markerSpecs = [
      [-L.ledgeW * 0.26, -0.014 * S, 0.04, matAccent],
      [-L.ledgeW * 0.08, 0.012 * S, -0.05, matFelt]
    ];
    for (const [mIdx, [mx, mz, mYaw, mMat]] of markerSpecs.entries()) {
      const marker = makeMesh(`wb_ledge_marker_${mIdx + 1}`, markerGeo, mMat);
      marker.position.set(mx, L.ledgeY + 0.006 * S, mz);
      marker.rotation.y = mYaw;
      animGroup.add(marker);
    }
    markerGeo.dispose();
  }

  // 5. Standard Sockets & Physics Colliders
  addSocket('tabletop_center', animGroup, [0, L.caddyY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.ledgeW * 0.32, L.ledgeY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.ledgeW * 0.32, L.ledgeY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_whiteboard_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardOff, {
    name: 'col_whiteboard_panel',
    type: 'box',
    parentNode: boardOff,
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