// Asset: music_stage_drum_riser | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Modular touring drum riser with telescopic truss legs, slide-out gear drawer, rear cable hatch, safety rail & stage wedges.

export const meta = {
  id: 'music_stage_drum_riser',
  name: 'Music Stage Drum Riser',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'openable_drawer', 'stage_platform'],
  sceneTags: ['music_stage', 'concert', 'drum_riser', 'stage', 'platform', 'pro_audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Drummer throne position on the center-rear drum rug',
    top_stack: 'Primary deck center for mounting a drum kit or percussion rig',
    interior_socket: 'Inside the under-deck slide-out gear and stick drawer',
    slot_1: 'Front-left deck anchor for cymbal stand or stage light',
    slot_2: 'Front-right deck anchor for cymbal stand or stage light'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'stadium_crimson', 'studio_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 2.00,
      max: 2.80,
      step: 0.20
    },
    stageSetup: {
      type: 'select',
      group: 'structure',
      default: 'full_concert',
      options: ['full_concert', 'rail_only', 'bare_platform']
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
      label: 'Touring Concert Riser',
      values: { colorway: 'tour_obsidian', accentColor: '', widthSpan: 2.40, stageSetup: 'full_concert', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'studio_birch', accentColor: '', widthSpan: 2.00, stageSetup: 'bare_platform', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Arena Wide Open Rig',
      values: { colorway: 'stadium_crimson', accentColor: '', widthSpan: 2.80, stageSetup: 'full_concert', openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Encore Night Stage',
      values: { colorway: 'tour_obsidian', accentColor: '#00E5FF', widthSpan: 2.40, stageSetup: 'full_concert', openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crimson Guardrail Deck',
      values: { colorway: 'stadium_crimson', accentColor: '#FF9E2C', widthSpan: 2.60, stageSetup: 'rail_only', openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'acoustic_drum_kit',
    'stage_truss_spotlight',
    'concert_line_array_speaker',
    'dj_mixer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'stadium_crimson', 'studio_birch'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 2.00, 2.80, 2.40);
  const stageSetup = pick(options.stageSetup, ['full_concert', 'rail_only', 'bare_platform'], 'full_concert');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, stageSetup, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    tour_obsidian:   { deck: '#2B303A', rug: '#3C4658', wood: '#4A3A2E', frame: '#B8C4D0', steel: '#363D48', brass: '#D4A24C', glow: '#00E5FF' },
    stadium_crimson: { deck: '#2A2D34', rug: '#8E2B38', wood: '#6E4726', frame: '#C4CFD9', steel: '#30353F', brass: '#E0AE4E', glow: '#FF3B6B' },
    studio_birch:    { deck: '#474E5A', rug: '#355A7A', wood: '#C59A6B', frame: '#B5C0CC', steel: '#464F5C', brass: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const hasRail = stageSetup === 'full_concert' || stageSetup === 'rail_only';
  const hasMonitors = stageSetup === 'full_concert';

  const deckW = widthSpan * S;
  const deckD = 1.85 * S;
  const deckY = 0.48 * S;
  const deckThick = 0.095 * S;
  const apronH = 0.145 * S;
  const legInsetX = 0.14 * S;
  const legInsetZ = 0.14 * S;
  const legH = deckY - deckThick + 0.020 * S;
  const drawerW = 0.72 * S;
  const drawerH = 0.125 * S;
  const drawerD = 0.54 * S;
  const drawerStroke = 0.38 * S;
  const railH = 0.60 * S;
  const stairW = 0.38 * S;
  const stairD = 0.64 * S;
  const stairZ = 0.30 * S;
  const rRug = Math.min(deckW, deckD) * 0.39;
  const rLeg = 0.032 * S;
  const rRail = 0.017 * S;

  const L = strictLayout({
    S, deckW, deckD, deckY, deckThick, apronH, legInsetX, legInsetZ, legH,
    drawerW, drawerH, drawerD, drawerStroke, railH, stairW, stairD, stairZ,
    rRug, rLeg, rRail, hasRail, hasMonitors
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matDeck = makeMat('mat_riser_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.78, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matRug = makeMat('mat_riser_rug', 'cloth_accent', {
    color: pal.rug, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_riser_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matFrame = makeMat('mat_riser_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_riser_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_riser_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_riser_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_riser_deck) matByName.mat_riser_deck.color.set(p.deck);
    if (matByName.mat_riser_rug) matByName.mat_riser_rug.color.set(p.rug);
    if (matByName.mat_riser_wood) matByName.mat_riser_wood.color.set(p.wood);
    if (matByName.mat_riser_frame) matByName.mat_riser_frame.color.set(p.frame);
    if (matByName.mat_riser_steel) matByName.mat_riser_steel.color.set(p.steel);
    if (matByName.mat_riser_brass) matByName.mat_riser_brass.color.set(p.brass);
    if (matByName.mat_riser_glow) {
      matByName.mat_riser_glow.color.set(g);
      setDayEmissive(matByName.mat_riser_glow, g, 0.22);
      setNightEmissive(matByName.mat_riser_glow, g, 1.45);
    }
  });

  // 1. Primary Deck Platform & Aluminum Perimeter Extrusion
  const deckGeo = makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.018 * S, 2, smoothVal);
  const deckMesh = markNamedPart(makeMesh('riser_deck_platform', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY - L.deckThick * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const edgeBarFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.018 * S, 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const edgeBar = makeMesh(`riser_edge_rail_${sz > 0 ? 'f' : 'b'}`, edgeBarFrontGeo, matFrame);
    edgeBar.position.set(0, L.deckY - 0.024 * S, sz * (L.deckD * 0.5 + 0.004 * S));
    animGroup.add(edgeBar);
  }
  edgeBarFrontGeo.dispose();

  const edgeBarSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, L.deckD - 0.028 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const sideBar = makeMesh(`riser_edge_rail_${sx > 0 ? 'l' : 'r'}`, edgeBarSideGeo, matFrame);
    sideBar.position.set(sx * (L.deckW * 0.5 + 0.004 * S), L.deckY - 0.024 * S, 0);
    animGroup.add(sideBar);
  }
  edgeBarSideGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.deckThick + 0.014 * S, 0.095 * S, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`riser_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matSteel);
      bumper.position.set(sx * (L.deckW * 0.5 - 0.024 * S), L.deckY - L.deckThick * 0.5, sz * (L.deckD * 0.5 - 0.024 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Front LED edge lightbars (localized <= 10% accent) & touring nameplate
  const ledStripGeo = makeRoundedBox(L.deckW * 0.30, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`riser_front_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matGlow, false);
    led.position.set(sx * (L.deckW * 0.28), L.deckY - L.deckThick * 0.72, L.deckD * 0.5 + 0.008 * S);
    animGroup.add(led);
  }
  ledStripGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.064 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('riser_front_plaque', plaqueGeo, matBrass));
  mountOnBounds(plaqueFrame, deckMesh, '+z', 0.002 * S, [0, -0.006 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_riser_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE A · DRUM RISER', w * 0.5, h * 0.52, w - 36);
  }, { width: 512, height: 96, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('riser_front_plaque_decal', plaqueFrame, matPlaqueDecal, [0.40 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Top Braided Circular Drum Rug & Center Positioning Decal
  const rugGeo = makeLatheProfile([
    [0, 0], [L.rRug, 0], [L.rRug, 0.009 * S], [L.rRug - 0.025 * S, 0.013 * S], [0, 0.013 * S]
  ], 24);
  const rugMesh = markNamedPart(makeMesh('riser_drum_rug', rugGeo, matRug));
  rugMesh.position.set(0, L.deckY - 0.003 * S, -0.04 * S);
  animGroup.add(rugMesh);
  rugGeo.dispose();

  const matRugDecal = makeCanvasDecal('mat_riser_rug_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.55)';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([18, 12]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.70)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.16, cy);
    ctx2d.lineTo(cx + r * 0.16, cy);
    ctx2d.moveTo(cx, cy - r * 0.16);
    ctx2d.lineTo(cx, cy + r * 0.16);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.86, metalness: 0.02 });
  mountSurfaceDecal('riser_rug_markings', rugMesh, matRugDecal, [L.rRug * 1.72, L.rRug * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Under-Deck Structural Apron, Recessed Fascia Panels, Legs & Truss Bracing
  const apronY = L.deckY - L.deckThick - L.apronH * 0.5 + 0.010 * S;
  const frontPanelW = Math.max(0.32 * S, (L.deckW - L.drawerW - 0.36 * S) * 0.5);
  const frontPanelGeo = makeRecessedPanel(frontPanelW, L.apronH, 0.036 * S, 0.024 * S, 0.016 * S, 0.006 * S, { face: '+z' });
  for (const sx of [-1, 1]) {
    const px = sx * (L.drawerW * 0.5 + frontPanelW * 0.5 + 0.04 * S);
    const panel = makeMesh(`riser_front_fascia_${sx > 0 ? 'l' : 'r'}`, frontPanelGeo, matWood);
    panel.position.set(px, apronY, L.deckD * 0.5 - 0.075 * S);
    animGroup.add(panel);
  }
  frontPanelGeo.dispose();

  const rearApronGeo = makeRecessedPanel(L.deckW - 0.34 * S, L.apronH, 0.038 * S, 0.026 * S, 0.018 * S, 0.006 * S, { face: '-z' });
  const rearApron = markNamedPart(makeMesh('riser_rear_fascia', rearApronGeo, matWood));
  rearApron.position.set(0, apronY, -L.deckD * 0.5 + 0.075 * S);
  animGroup.add(rearApron);
  rearApronGeo.dispose();

  const sideApronGeo = makeRoundedBox(0.036 * S, L.apronH, L.deckD - 0.32 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sideApron = makeMesh(`riser_side_apron_${sx > 0 ? 'l' : 'r'}`, sideApronGeo, matWood);
    sideApron.position.set(sx * (L.deckW * 0.5 - 0.08 * S), apronY, 0);
    animGroup.add(sideApron);
  }
  sideApronGeo.dispose();

  // Telescopic Touring Legs (4 Corners + 2 Rear/Center Load Columns)
  const legGeo = makeLatheProfile([
    [0, 0], [L.rLeg * 1.45, 0], [L.rLeg * 1.45, 0.022 * S],
    [L.rLeg * 0.88, 0.032 * S], [L.rLeg * 0.88, L.legH * 0.48],
    [L.rLeg * 1.18, L.legH * 0.50], [L.rLeg * 1.18, L.legH * 0.56],
    [L.rLeg, L.legH * 0.58], [L.rLeg, L.legH], [0, L.legH]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rLeg * 1.32, 0], [L.rLeg * 1.32, 0.036 * S], [0, 0.036 * S]
  ], 12);

  const legCoords = [
    ['lf',  L.deckW * 0.5 - L.legInsetX,  L.deckD * 0.5 - L.legInsetZ],
    ['rf', -L.deckW * 0.5 + L.legInsetX,  L.deckD * 0.5 - L.legInsetZ],
    ['lb',  L.deckW * 0.5 - L.legInsetX, -L.deckD * 0.5 + L.legInsetZ],
    ['rb', -L.deckW * 0.5 + L.legInsetX, -L.deckD * 0.5 + L.legInsetZ],
    ['cb',  0,                           -L.deckD * 0.5 + L.legInsetZ],
    ['cc',  0,                           -0.14 * S]
  ];
  for (const [tag, lx, lz] of legCoords) {
    const leg = markNamedPart(makeMesh(`riser_leg_${tag}`, legGeo, matSteel));
    leg.position.set(lx, 0, lz);
    const collar = makeMesh(`riser_leg_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(lx, L.legH * 0.49, lz);
    animGroup.add(leg, collar);
  }
  legGeo.dispose();
  collarGeo.dispose();

  // Aluminum Under-Deck Box Truss Cross-Braces (Sides & Rear)
  const lxOuter = L.deckW * 0.5 - L.legInsetX;
  const lzOuter = L.deckD * 0.5 - L.legInsetZ;
  const braceLowY = 0.08 * S;
  const braceHighY = L.legH - 0.05 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`riser_side_brace_a_${tag}`, [sx * lxOuter, braceLowY, -lzOuter], [sx * lxOuter, braceHighY, lzOuter], 0.013 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween(`riser_side_brace_b_${tag}`, [sx * lxOuter, braceHighY, -lzOuter], [sx * lxOuter, braceLowY, lzOuter], 0.013 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween(`riser_side_tie_${tag}`, [sx * lxOuter, braceLowY, -lzOuter], [sx * lxOuter, braceLowY, lzOuter], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
  }
  makeStrutBetween('riser_rear_tie_l', [0, braceLowY, -lzOuter], [lxOuter, braceLowY, -lzOuter], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('riser_rear_tie_r', [0, braceLowY, -lzOuter], [-lxOuter, braceLowY, -lzOuter], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('riser_rear_diag_l', [0, braceHighY, -lzOuter], [lxOuter, braceLowY, -lzOuter], 0.012 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('riser_rear_diag_r', [0, braceHighY, -lzOuter], [-lxOuter, braceLowY, -lzOuter], 0.012 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('riser_center_spine', [0, braceHighY, -lzOuter], [0, braceHighY, -0.14 * S], 0.016 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

  // 4. Slide-Out Under-Deck Gear & Stick Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, apronY - 0.008 * S, L.deckD * 0.5 - 0.065 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('riser_gear_drawer_box', drawerBoxGeo, matSteel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const drawerFront = makeMesh('riser_gear_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerFrontGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const drawerHandle = makeMesh('riser_gear_drawer_handle', handleGeo, matBrass);
  drawerHandle.position.set(0, 0, 0.026 * S);
  handleGeo.dispose();

  // Spare drumsticks inside gear drawer
  const stickGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.006 * S, 0.34 * S], [0.009 * S, 0.36 * S], [0, 0.37 * S]], 8);
  for (const [idx, sxOff, yaw] of [[1, -0.14 * S, 0.14], [2, -0.09 * S, -0.08], [3, 0.12 * S, 0.06]]) {
    const stick = makeMesh(`riser_drawer_stick_${idx}`, stickGeo, matBrass);
    stick.rotation.set(Math.PI * 0.5, 0, yaw);
    stick.position.set(sxOff, -L.drawerH * 0.20, -L.drawerD * 0.78);
    drawerOff.add(stick);
  }
  stickGeo.dispose();
  drawerOff.add(drawerBox, drawerFront, drawerHandle);

  // 5. Rear Cable-Snake Junction Box & Hinged Hatch (Back 3/4 Detail)
  const jboxW = 0.44 * S, jboxH = 0.12 * S, jboxD = 0.16 * S;
  const jboxY = apronY - 0.01 * S;
  const jboxZ = -L.deckD * 0.5 - jboxD * 0.5 + 0.015 * S;
  const jboxGeo = makeRecessedPanel(jboxW, jboxH, jboxD, 0.020 * S, jboxH * 0.74, 0.006 * S, { upAxis: '+y' });
  const jboxMesh = markNamedPart(makeMesh('riser_rear_junction_box', jboxGeo, matSteel));
  jboxMesh.position.set(0, jboxY, jboxZ);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const xlrGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (let i = 0; i < 4; i++) {
    const xlr = makeMesh(`riser_xlr_port_${i + 1}`, xlrGeo, i === 0 ? matGlow : matBrass, false);
    xlr.position.set((-0.12 + i * 0.08) * S, jboxY - 0.012 * S, jboxZ);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, jboxY + jboxH * 0.5, jboxZ - jboxD * 0.48], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(jboxW + 0.014 * S, 0.020 * S, jboxD + 0.012 * S, 0.006 * S, 1, 2.5));
  const hatchMesh = markNamedPart(makeMesh('riser_cable_hatch_lid', hatchGeo, matFrame));
  hatchMesh.position.set(0, 0.010 * S, jboxD * 0.48);
  lidOff.add(hatchMesh);
  hatchGeo.dispose();

  const snakeGeo = makeTaperedTube([
    [0.12 * S, jboxY - 0.02 * S, jboxZ - jboxD * 0.42],
    [0.24 * S, jboxY - 0.09 * S, jboxZ - jboxD * 0.72],
    [0.34 * S, 0.04 * S, jboxZ - jboxD * 0.56],
    [0.18 * S, 0.024 * S, jboxZ - jboxD * 0.22]
  ], 0.018 * S, 16, 8);
  const snakeMesh = makeMesh('riser_rear_cable_snake', snakeGeo, matDeck);
  animGroup.add(snakeMesh);
  snakeGeo.dispose();

  // 6. Asymmetric 2-Step Side Access Stairs (-X Stage-Right Side)
  const stairGroup = makeGroup('riser_access_stairs');
  const step1H = L.deckY * 0.34;
  const step2H = L.deckY * 0.68;
  const step1Geo = makeRoundedBox(L.stairW * 0.50, step1H, L.stairD - 0.016 * S, 0.010 * S, 1, 2.5);
  const step1 = markNamedPart(makeMesh('riser_stair_step_1', step1Geo, matSteel));
  step1.position.set(-L.deckW * 0.5 - L.stairW * 0.75 + 0.012 * S, step1H * 0.5, L.stairZ);
  step1Geo.dispose();

  const step2Geo = makeRoundedBox(L.stairW * 0.52, step2H, L.stairD, 0.010 * S, 1, 2.5);
  const step2 = markNamedPart(makeMesh('riser_stair_step_2', step2Geo, matSteel));
  step2.position.set(-L.deckW * 0.5 - L.stairW * 0.24 + 0.015 * S, step2H * 0.5, L.stairZ);
  step2Geo.dispose();

  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairW * 0.46, 0.016 * S, L.stairD - 0.036 * S, 0.005 * S, 1, 2.5));
  const tread1 = makeMesh('riser_stair_tread_1', treadGeo, matFrame);
  tread1.position.set(-L.deckW * 0.5 - L.stairW * 0.75 + 0.012 * S, step1H + 0.006 * S, L.stairZ);
  const tread2 = makeMesh('riser_stair_tread_2', treadGeo, matFrame);
  tread2.position.set(-L.deckW * 0.5 - L.stairW * 0.24 + 0.015 * S, step2H + 0.006 * S, L.stairZ);
  treadGeo.dispose();

  stairGroup.add(step1, step2, tread1, tread2);
  animGroup.add(stairGroup);

  // 7. Rear & Side-Return Safety Guardrail (Conditional Structure)
  let railGroup = null;
  if (L.hasRail) {
    railGroup = makeGroup('riser_safety_rail_group');
    const rz = -L.deckD * 0.5 + 0.065 * S;
    const rxMax = L.deckW * 0.5 - 0.075 * S;
    const returnZ = rz + 0.58 * S;
    const postXs = [-rxMax, -rxMax * 0.34, rxMax * 0.34, rxMax];
    const flangeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.018 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]], 10);

    for (const [idx, px] of postXs.entries()) {
      makeStrutBetween(`riser_rail_post_back_${idx + 1}`, [px, L.deckY - 0.01 * S, rz], [px, L.deckY + L.railH, rz], L.rRail, matFrame, { parent: railGroup, embed: 0.01 * S });
      const fl = makeMesh(`riser_rail_flange_back_${idx + 1}`, flangeGeo, matBrass);
      fl.position.set(px, L.deckY - 0.002 * S, rz);
      railGroup.add(fl);
    }
    makeStrutBetween('riser_rail_top_back', [-rxMax, L.deckY + L.railH, rz], [rxMax, L.deckY + L.railH, rz], L.rRail * 1.05, matFrame, { parent: railGroup, embed: 0.012 * S });
    makeStrutBetween('riser_rail_mid_back', [-rxMax, L.deckY + L.railH * 0.52, rz], [rxMax, L.deckY + L.railH * 0.52, rz], L.rRail * 0.85, matSteel, { parent: railGroup, embed: 0.012 * S });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * rxMax;
      makeStrutBetween(`riser_rail_post_side_${tag}`, [px, L.deckY - 0.01 * S, returnZ], [px, L.deckY + L.railH, returnZ], L.rRail, matFrame, { parent: railGroup, embed: 0.01 * S });
      const fl = makeMesh(`riser_rail_flange_side_${tag}`, flangeGeo, matBrass);
      fl.position.set(px, L.deckY - 0.002 * S, returnZ);
      railGroup.add(fl);
      makeStrutBetween(`riser_rail_top_side_${tag}`, [px, L.deckY + L.railH, rz], [px, L.deckY + L.railH, returnZ], L.rRail * 1.05, matFrame, { parent: railGroup, embed: 0.012 * S });
      makeStrutBetween(`riser_rail_mid_side_${tag}`, [px, L.deckY + L.railH * 0.52, rz], [px, L.deckY + L.railH * 0.52, returnZ], L.rRail * 0.85, matSteel, { parent: railGroup, embed: 0.012 * S });
    }
    flangeGeo.dispose();
    animGroup.add(railGroup);
  }

  // 8. Twin Concert Floor Wedge Monitors & Asymmetric Drummer Power Distro (Conditional Structure)
  if (L.hasMonitors) {
    const wedgeW = 0.46 * S, wedgeH = 0.28 * S, wedgeD = 0.34 * S;
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-wedgeD * 0.5, 0], [wedgeD * 0.5, 0], [wedgeD * 0.5, wedgeH * 0.34],
      [-wedgeD * 0.14, wedgeH], [-wedgeD * 0.5, wedgeH * 0.86]
    ], wedgeW, 0.012 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }));
    const grilleGeo = makeRoundedBox(wedgeW * 0.84, 0.016 * S, wedgeD * 0.72, 0.005 * S, 1, 2.5);
    const ledDotGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const monGroup = makeGroup(`riser_stage_monitor_${tag}`);
      monGroup.position.set(sx * (L.deckW * 0.35), L.deckY - 0.004 * S, L.deckD * 0.33);
      monGroup.rotation.y = sx > 0 ? -0.52 : 0.52;

      const body = markNamedPart(makeMesh(`riser_monitor_cab_${tag}`, wedgeGeo, matWood));
      monGroup.add(body);

      const grille = makeMesh(`riser_monitor_grille_${tag}`, grilleGeo, matSteel);
      grille.position.set(0, wedgeH * 0.64, wedgeD * 0.17);
      grille.rotation.x = 0.68;
      monGroup.add(grille);

      const dot = makeMesh(`riser_monitor_led_${tag}`, ledDotGeo, matGlow, false);
      dot.position.set(sx * wedgeW * 0.36, wedgeH * 0.22, wedgeD * 0.50);
      monGroup.add(dot);

      animGroup.add(monGroup);
    }
    wedgeGeo.dispose();
    grilleGeo.dispose();
    ledDotGeo.dispose();

    // Asymmetric Rear-Left Drummer Sub-Distro Amp Rack
    const ampW = 0.38 * S, ampH = 0.24 * S, ampD = 0.28 * S;
    const ampGeo = makeRecessedPanel(ampW, ampH, ampD, 0.022 * S, 0.022 * S, 0.010 * S, { face: '+z' });
    const ampMesh = markNamedPart(makeMesh('riser_sub_distro_rack', ampGeo, matSteel));
    ampMesh.position.set(L.deckW * 0.33, L.deckY + ampH * 0.5 - 0.004 * S, -L.deckD * 0.26);
    ampMesh.rotation.y = -0.34;
    animGroup.add(ampMesh);
    ampGeo.dispose();

    const matVuDecal = makeCanvasDecal('mat_riser_vu_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121720';
      ctx2d.fillRect(0, 0, w, h);
      const bars = ['#3FB950', '#3FB950', '#3FB950', '#FF9E2C', '#FF9E2C', '#FF3B6B'];
      for (let i = 0; i < bars.length; i++) {
        ctx2d.fillStyle = bars[i];
        ctx2d.fillRect(20 + i * 36, 26, 26, h - 52);
      }
    }, {
      width: 256, height: 96, transparent: false, roughness: 0.16, metalness: 0.10,
      dayEmissive: '#3FB950', dayEmissiveIntensity: 0.28,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('riser_sub_distro_vu', ampMesh, matVuDecal, [ampW * 0.72, ampH * 0.38], {
      face: '+z', insideRecess: true, recessDepth: 0.022 * S, offsetUV: [0, 0.024 * S], parent: animGroup
    });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.deckY, -0.18 * S], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.deckY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.deckW * 0.34, L.deckY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.deckW * 0.34, L.deckY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([deckMesh, rearApron, stairGroup], {
    name: 'col_riser_platform',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (railGroup) {
    addAutoCollider(railGroup, {
      name: 'col_riser_guardrail',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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