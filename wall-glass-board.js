// Asset: wall_glass_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Architectural wall-mounted tempered glass dry-erase board with standoffs, marker tray, sticky notes & LED bias light

export const meta = {
  id: 'wall_glass_board',
  name: 'Wall Glass Board',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'back-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'writing_surface', 'customizable_colorway', 'ambient_backlight'],
  sceneTags: ['whiteboard', 'glass_board', 'office', 'meeting_room', 'classroom', 'wall_mount', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush at the back plane',
    slot_1: 'Marker tray slot for additional dry-erase tools or small desk props',
    slot_2: 'Magnetic glass surface zone for pinned notes or small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frost_silver',
      options: ['frost_silver', 'obsidian_brass', 'mint_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.10,
      max: 2.20,
      step: 0.10
    },
    hasMarkerTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStickyNotes: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Frost Silver Meeting Board',
      values: { colorway: 'frost_silver', accentColor: '', boardWidth: 1.60, hasMarkerTray: true, hasStickyNotes: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Glass Panel',
      values: { colorway: 'mint_studio', accentColor: '', boardWidth: 1.10, hasMarkerTray: false, hasStickyNotes: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Obsidian Board',
      values: { colorway: 'obsidian_brass', accentColor: '', boardWidth: 2.20, hasMarkerTray: true, hasStickyNotes: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Backlit Night Studio Board',
      values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', boardWidth: 1.60, hasMarkerTray: true, hasStickyNotes: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Pin-Up Studio Board',
      values: { colorway: 'mint_studio', accentColor: '#FF9E2C', boardWidth: 1.80, hasMarkerTray: false, hasStickyNotes: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'standing_mobile_whiteboard',
    'conference_meeting_table',
    'wall_acoustic_panel_set',
    'office_desk_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frost_silver', 'obsidian_brass', 'mint_studio'], 'frost_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.10, 2.20, 1.60);
  const hasMarkerTray = options.hasMarkerTray !== undefined ? Boolean(options.hasMarkerTray) : true;
  const hasStickyNotes = options.hasStickyNotes !== undefined ? Boolean(options.hasStickyNotes) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasMarkerTray, hasStickyNotes, nightMode, scale: S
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
    frost_silver: {
      backing: '#EEF4F7',
      glassTint: '#D8EEF6',
      hardware: '#C4CED8',
      frame: '#3B424D',
      tray: '#B8C4D0',
      glow: '#00E5FF',
      inkPrimary: '#233044',
      inkAccent: '#2F6FD6',
      inkWarm: '#D94B4B'
    },
    obsidian_brass: {
      backing: '#252A32',
      glassTint: '#9EC5DC',
      hardware: '#D4A24C',
      frame: '#1C2026',
      tray: '#2F3540',
      glow: '#FF9E2C',
      inkPrimary: '#EEF4F9',
      inkAccent: '#00E5FF',
      inkWarm: '#FF9E2C'
    },
    mint_studio: {
      backing: '#E4F1EC',
      glassTint: '#CBECE2',
      hardware: '#B4C2CE',
      frame: '#3E524E',
      tray: '#C6D4D0',
      glow: '#4BE3B5',
      inkPrimary: '#243C38',
      inkAccent: '#2F8A68',
      inkWarm: '#E06B50'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.frost_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = boardWidth * S;
  const boardH = clamp(boardWidth * 0.62, 0.78, 1.24, 1.00) * S;
  const standoffDepth = 0.032 * S;
  const backingThick = 0.008 * S;
  const glassThick = 0.012 * S;
  const glassFrontZ = standoffDepth + glassThick;
  const trayW = Math.min(boardW * 0.56, 0.88 * S);
  const trayD = 0.088 * S;
  const trayH = 0.028 * S;
  const rStandoff = 0.017 * S;
  const rMarker = 0.009 * S;
  const rMagnet = 0.014 * S;

  const L = strictLayout({
    S,
    boardW,
    boardH,
    standoffDepth,
    backingThick,
    glassThick,
    glassFrontZ,
    trayW,
    trayD,
    trayH,
    rStandoff,
    rMarker,
    rMagnet,
    hasMarkerTray: hasMarkerTray ? 1 : 0,
    hasStickyNotes: hasStickyNotes ? 1 : 0
  });

  const matBacking = makeMat('mat_board_backing', 'primary_surface', {
    color: pal.backing,
    roughness: 0.36,
    metalness: 0.08,
    weathering: 'none'
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: pal.glassTint,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matHardware = makeMat('mat_board_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_board_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.42,
    metalness: 0.44,
    hdrMetalness: 0.78,
    microKind: 'panel_lines'
  });
  const matTray = makeMat('mat_board_tray', 'metal_hardware', {
    color: pal.tray,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: '#3F4652',
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matMarkerBody = makeMat('mat_marker_body', 'primary_surface', {
    color: '#F5F7FA',
    roughness: 0.38,
    metalness: 0.04
  });
  const matCapBlue = makeMat('mat_cap_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.32, metalness: 0.06 });
  const matCapRed = makeMat('mat_cap_red', 'cloth_accent', { color: '#D64550', roughness: 0.32, metalness: 0.06 });
  const matCapDark = makeMat('mat_cap_dark', 'secondary_trim', { color: '#2B313B', roughness: 0.34, metalness: 0.06 });
  const matNoteYellow = makeMat('mat_note_yellow', 'cloth_accent', { color: '#FFE37A', roughness: 0.82, metalness: 0.0 });
  const matNoteCoral = makeMat('mat_note_coral', 'cloth_accent', { color: '#FF9A8B', roughness: 0.82, metalness: 0.0 });
  const matNoteMint = makeMat('mat_note_mint', 'cloth_accent', { color: '#8DE4C4', roughness: 0.82, metalness: 0.0 });
  const matNoteSky = makeMat('mat_note_sky', 'cloth_accent', { color: '#8FD3F4', roughness: 0.82, metalness: 0.0 });
  const matGlow = makeMat('mat_board_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frost_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_backing) matByName.mat_board_backing.color.set(p.backing);
    if (matByName.mat_board_glass) matByName.mat_board_glass.color.set(p.glassTint);
    if (matByName.mat_board_hardware) matByName.mat_board_hardware.color.set(p.hardware);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_tray) matByName.mat_board_tray.color.set(p.tray);
    if (matByName.mat_board_led) {
      matByName.mat_board_led.color.set(gHex);
      setDayEmissive(matByName.mat_board_led, gHex, 0.08);
      setNightEmissive(matByName.mat_board_led, gHex, 1.40);
    }
  });

  // 1. Rear French-cleat wall mounting rails, subframe & cable channel (Back 3/4 polish)
  const railW = L.boardW * 0.72;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.048 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const railTop = markNamedPart(makeMesh('wall_cleat_top', railGeo, matFrame));
  railTop.position.set(0, L.boardH * 0.30, 0.010 * S);
  const railBot = markNamedPart(makeMesh('wall_cleat_bot', railGeo, matFrame));
  railBot.position.set(0, -L.boardH * 0.30, 0.010 * S);
  animGroup.add(railTop, railBot);
  railGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.boardH * 0.66, 0.022 * S, 0.006 * S, 1, 2.6));
  const rearSpine = markNamedPart(makeMesh('rear_cable_spine', spineGeo, matFrame));
  rearSpine.position.set(0, 0, 0.012 * S);
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const rearJunction = markNamedPart(makeMesh('rear_power_junction', jboxGeo, matFrame));
  rearJunction.position.set(0, -L.boardH * 0.12, 0.013 * S);
  animGroup.add(rearSpine, rearJunction);
  spineGeo.dispose();
  jboxGeo.dispose();

  const subW = L.boardW - 0.18 * S;
  const subH = L.boardH - 0.18 * S;
  const subBarH = 0.026 * S;
  const subHorizGeo = makeRoundedBox(subW, subBarH, 0.016 * S, 0.004 * S, 1, 2.5);
  const subVertGeo = makeRoundedBox(subBarH, subH - subBarH * 2, 0.016 * S, 0.004 * S, 1, 2.5);
  const subTop = makeMesh('rear_subframe_top', subHorizGeo, matFrame);
  subTop.position.set(0, subH * 0.5 - subBarH * 0.5, L.standoffDepth - L.backingThick - 0.008 * S);
  const subBot = makeMesh('rear_subframe_bot', subHorizGeo, matFrame);
  subBot.position.set(0, -subH * 0.5 + subBarH * 0.5, L.standoffDepth - L.backingThick - 0.008 * S);
  const subL = makeMesh('rear_subframe_l', subVertGeo, matFrame);
  subL.position.set(subW * 0.5 - subBarH * 0.5, 0, L.standoffDepth - L.backingThick - 0.008 * S);
  const subR = makeMesh('rear_subframe_r', subVertGeo, matFrame);
  subR.position.set(-subW * 0.5 + subBarH * 0.5, 0, L.standoffDepth - L.backingThick - 0.008 * S);
  animGroup.add(subTop, subBot, subL, subR);
  subHorizGeo.dispose();
  subVertGeo.dispose();

  // Localized LED bias-backlight strips seated along subframe perimeter
  const ledHorizGeo = makeRoundedBox(subW * 0.88, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.4);
  const ledTop = markNamedPart(makeMesh('led_strip_top', ledHorizGeo, matGlow, false));
  ledTop.position.set(0, subH * 0.5 + 0.004 * S, L.standoffDepth - L.backingThick - 0.006 * S);
  const ledBot = markNamedPart(makeMesh('led_strip_bot', ledHorizGeo, matGlow, false));
  ledBot.position.set(0, -subH * 0.5 - 0.004 * S, L.standoffDepth - L.backingThick - 0.006 * S);
  animGroup.add(ledTop, ledBot);
  ledHorizGeo.dispose();

  // 2. Magnetic Painted Steel Backing + Tempered Glass Panel
  const backingGeo = makeRoundedBox(L.boardW - 0.012 * S, L.boardH - 0.012 * S, L.backingThick, 0.006 * S, 1, 2.6);
  const backingMesh = markNamedPart(makeMesh('glass_backing_panel', backingGeo, matBacking));
  backingMesh.position.set(0, 0, L.standoffDepth - L.backingThick * 0.5);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const glassGeo = makeRoundedBox(L.boardW, L.boardH, L.glassThick, 0.007 * S, 2, roleProfile.smoothness || 2.55);
  const glassMesh = markNamedPart(makeMesh('glass_front_pane', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.standoffDepth + L.glassThick * 0.5);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 3. Dry-Erase Diagram Decal on Front Glass Surface (512x320)
  const matWritingDecal = makeCanvasDecal('mat_board_writing_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.inkPrimary;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 22, w - 48, h - 44);

    // Header bar
    ctx2d.fillStyle = pal.inkAccent;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('Q4 PRODUCT ROADMAP', 40, 56, 280);
    ctx2d.fillStyle = pal.inkWarm;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SPRINT 14', w - 132, 54, 96);

    ctx2d.beginPath();
    ctx2d.moveTo(34, 70);
    ctx2d.lineTo(w - 34, 70);
    ctx2d.stroke();

    // 3 Kanban columns
    const colW = (w - 92) / 3;
    const titles = ['DISCOVERY', 'IN PROGRESS', 'SHIPPED'];
    for (let i = 0; i < 3; i++) {
      const cx = 36 + i * (colW + 10);
      ctx2d.strokeStyle = pal.inkPrimary;
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(cx, 84, colW, h - 118);
      ctx2d.fillStyle = i === 1 ? pal.inkAccent : pal.inkPrimary;
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(titles[i], cx + 10, 106, colW - 20);

      // Hand-drawn checklist lines
      ctx2d.lineWidth = 2.5;
      for (let r = 0; r < 3; r++) {
        const ly = 132 + r * 38;
        ctx2d.strokeStyle = r === 0 && i === 2 ? pal.inkAccent : pal.inkPrimary;
        ctx2d.strokeRect(cx + 12, ly - 10, 12, 12);
        ctx2d.beginPath();
        ctx2d.moveTo(cx + 32, ly - 4);
        ctx2d.lineTo(cx + colW - 18 - r * 12, ly - 4);
        ctx2d.stroke();
      }
    }

    // Flow arrow accent
    ctx2d.strokeStyle = pal.inkWarm;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(174, 178);
    ctx2d.lineTo(202, 178);
    ctx2d.lineTo(194, 170);
    ctx2d.moveTo(202, 178);
    ctx2d.lineTo(194, 186);
    ctx2d.stroke();
  }, { width: 512, height: 320, roughness: 0.25, metalness: 0.0, transparent: true, alphaTest: 0.08 });

  mountSurfaceDecal('board_writing_decal', glassMesh, matWritingDecal, [L.boardW * 0.84, L.boardH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Machined Cylindrical Standoff Mounts (4 corners + optional center pair for wide boards)
  const standoffXList = boardWidth >= 1.80
    ? [-L.boardW * 0.5 + 0.062 * S, 0, L.boardW * 0.5 - 0.062 * S]
    : [-L.boardW * 0.5 + 0.062 * S, L.boardW * 0.5 - 0.062 * S];
  const standoffYList = [-L.boardH * 0.5 + 0.062 * S, L.boardH * 0.5 - 0.062 * S];

  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rStandoff * 1.18, 0],
    [L.rStandoff * 1.18, 0.006 * S],
    [L.rStandoff * 0.86, 0.008 * S],
    [L.rStandoff * 0.86, L.standoffDepth + 0.004 * S],
    [0, L.standoffDepth + 0.004 * S]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rStandoff * 1.05, 0],
    [L.rStandoff * 1.05, 0.009 * S],
    [L.rStandoff * 0.90, 0.013 * S],
    [0, 0.014 * S]
  ], 14);
  const washerGeo = makeLatheProfile([
    [0, 0],
    [L.rStandoff * 1.12, 0],
    [L.rStandoff * 1.12, 0.003 * S],
    [0, 0.003 * S]
  ], 12);

  let stIdx = 0;
  for (const sx of standoffXList) {
    for (const sy of standoffYList) {
      stIdx++;
      const barrel = markNamedPart(makeMesh(`standoff_barrel_${stIdx}`, barrelGeo, matHardware));
      barrel.rotation.x = Math.PI * 0.5;
      barrel.position.set(sx, sy, 0);

      const washer = makeMesh(`standoff_washer_${stIdx}`, washerGeo, matRubber);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(sx, sy, L.glassFrontZ - 0.001 * S);

      const cap = markNamedPart(makeMesh(`standoff_cap_${stIdx}`, capGeo, matHardware));
      cap.rotation.x = Math.PI * 0.5;
      cap.position.set(sx, sy, L.glassFrontZ + 0.002 * S);

      animGroup.add(barrel, washer, cap);
    }
  }
  barrelGeo.dispose();
  capGeo.dispose();
  washerGeo.dispose();

  // 5. Optional Full-Width Extruded Aluminum Marker Tray + Markers + Felt Eraser
  if (hasMarkerTray) {
    const trayY = -L.boardH * 0.5 - 0.012 * S;
    const trayZ = L.glassFrontZ + 0.002 * S;
    const trayProfile = [
      [0, L.trayH * 0.85],
      [0.010 * S, L.trayH * 0.85],
      [0.010 * S, 0.010 * S],
      [L.trayD - 0.010 * S, 0.010 * S],
      [L.trayD - 0.010 * S, L.trayH * 0.58],
      [L.trayD, L.trayH * 0.58],
      [L.trayD, 0],
      [0, 0]
    ];
    const trayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trayProfile, L.trayW, 0.0025 * S, {
      axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const trayMesh = markNamedPart(makeMesh('marker_tray_body', trayGeo, matTray));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.trayH * 0.92, L.trayD + 0.004 * S, 0.004 * S, 1, 2.6));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, L.standoffDepth + 0.022 * S, 0.005 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const cap = makeMesh(`tray_endcap_${tag}`, endCapGeo, matFrame);
      cap.position.set(sgn * (L.trayW * 0.5 + 0.004 * S), trayY + L.trayH * 0.44, trayZ + L.trayD * 0.5);
      const brk = makeMesh(`tray_mount_bracket_${tag}`, bracketGeo, matFrame);
      brk.position.set(sgn * (L.trayW * 0.36), trayY + 0.028 * S, (L.standoffDepth + 0.010 * S) * 0.5);
      animGroup.add(cap, brk);
    }
    endCapGeo.dispose();
    bracketGeo.dispose();

    const padGeo = makeRoundedBox(L.trayW - 0.024 * S, 0.005 * S, L.trayD - 0.024 * S, 0.002 * S, 1, 2.4);
    const trayPad = makeMesh('tray_rubber_pad', padGeo, matRubber);
    trayPad.position.set(0, trayY + 0.012 * S, trayZ + L.trayD * 0.5);
    animGroup.add(trayPad);
    padGeo.dispose();

    // 3 Dry-Erase Markers resting on the tray mat
    const markerLen = 0.135 * S;
    const barrelMarkerGeo = makeLatheProfile([
      [0, 0], [L.rMarker * 0.92, 0], [L.rMarker, 0.008 * S],
      [L.rMarker, markerLen * 0.68], [0, markerLen * 0.68]
    ], 10);
    const capMarkerGeo = makeLatheProfile([
      [0, 0], [L.rMarker * 1.06, 0], [L.rMarker * 1.04, markerLen * 0.30],
      [L.rMarker * 0.85, markerLen * 0.34], [0, markerLen * 0.34]
    ], 10);

    const markerSpecs = [
      { id: 'blue', x: -L.trayW * 0.28, zOff: 0.032 * S, matCap: matCapBlue },
      { id: 'red', x: -L.trayW * 0.05, zOff: 0.050 * S, matCap: matCapRed },
      { id: 'black', x: L.trayW * 0.16, zOff: 0.036 * S, matCap: matCapDark }
    ];
    for (const ms of markerSpecs) {
      const yawJitter = (rand() - 0.5) * 0.09;
      const mGroup = new THREE.Group();
      mGroup.name = `marker_${ms.id}_group`;
      mGroup.position.set(ms.x, trayY + 0.014 * S + L.rMarker, trayZ + ms.zOff);
      mGroup.rotation.y = yawJitter;

      const mBody = markNamedPart(makeMesh(`marker_${ms.id}_body`, barrelMarkerGeo, matMarkerBody));
      mBody.rotation.z = -Math.PI * 0.5;
      mBody.position.set(-markerLen * 0.5, 0, 0);

      const mCap = makeMesh(`marker_${ms.id}_cap`, capMarkerGeo, ms.matCap);
      mCap.rotation.z = -Math.PI * 0.5;
      mCap.position.set(markerLen * 0.17, 0, 0);

      mGroup.add(mBody, mCap);
      animGroup.add(mGroup);
    }
    barrelMarkerGeo.dispose();
    capMarkerGeo.dispose();

    // Magnetic Felt Whiteboard Eraser resting on right side of tray
    const eraserX = L.trayW * 0.37;
    const eraserY = trayY + 0.014 * S;
    const eraserZ = trayZ + L.trayD * 0.52;
    const feltGeo = makeRoundedBox(0.118 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.5);
    const eraserFelt = markNamedPart(makeMesh('board_eraser_felt', feltGeo, matFelt));
    eraserFelt.position.set(eraserX, eraserY + 0.007 * S, eraserZ);
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.122 * S, 0.022 * S, 0.054 * S, 0.008 * S, 2, 2.4));
    const eraserGrip = markNamedPart(makeMesh('board_eraser_grip', gripGeo, matFrame));
    eraserGrip.position.set(eraserX, eraserY + 0.022 * S, eraserZ);
    animGroup.add(eraserFelt, eraserGrip);
    feltGeo.dispose();
    gripGeo.dispose();
  }

  // 6. Optional Sticky Notes & Domed Magnetic Pins on Front Glass Surface
  if (hasStickyNotes) {
    const noteGeo = makeRoundedBox(0.088 * S, 0.088 * S, 0.003 * S, 0.001 * S, 1, 2.4);
    const magnetGeo = makeLatheProfile([
      [0, 0],
      [L.rMagnet, 0],
      [L.rMagnet, 0.006 * S],
      [L.rMagnet * 0.78, 0.011 * S],
      [0, 0.012 * S]
    ], 12);

    const notes = [
      { id: 1, x: L.boardW * 0.34, y: L.boardH * 0.24, roll: 0.05, mat: matNoteYellow },
      { id: 2, x: L.boardW * 0.36, y: L.boardH * 0.08, roll: -0.06, mat: matNoteCoral },
      { id: 3, x: -L.boardW * 0.36, y: -L.boardH * 0.22, roll: 0.04, mat: matNoteMint },
      { id: 4, x: -L.boardW * 0.27, y: -L.boardH * 0.24, roll: -0.05, mat: matNoteSky }
    ];
    for (const n of notes) {
      const noteMesh = markNamedPart(makeMesh(`sticky_note_${n.id}`, noteGeo, n.mat));
      noteMesh.position.set(n.x, n.y, L.glassFrontZ + 0.0018 * S);
      noteMesh.rotation.z = n.roll;
      animGroup.add(noteMesh);

      const magMesh = makeMesh(`magnet_pin_${n.id}`, magnetGeo, matHardware);
      magMesh.rotation.x = Math.PI * 0.5;
      magMesh.position.set(n.x, n.y + 0.028 * S, L.glassFrontZ + 0.0028 * S);
      animGroup.add(magMesh);
    }
    noteGeo.dispose();
    magnetGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'wall_mount'
  });
  addSocket('slot_1', animGroup, [0, -L.boardH * 0.5 + 0.015 * S, L.glassFrontZ + (hasMarkerTray ? L.trayD * 0.5 : 0.015 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [0, L.boardH * 0.12, L.glassFrontZ + 0.005 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_glass_board_main',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}