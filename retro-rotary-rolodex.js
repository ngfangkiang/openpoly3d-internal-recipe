// Asset: retro_rotary_rolodex | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic drawer + rotary card drum)
// Stylized vinyl_chibi desktop rotary card index with knurled knobs, A-Z tabs, and optional side caddy.

export const meta = {
  id: 'retro_rotary_rolodex',
  name: 'Retro Rotary Rolodex',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'rotary_index', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'desk', 'rolodex', 'organizer', 'prop', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside front pull-out spare-card drawer for small desk pickups or notes',
    top_stack: 'Top crown of the Rolodex cradle for stacking lightweight desk props',
    slot_1: 'Right-side desk accessory mount for pens or memo tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'executive_charcoal',
      options: ['executive_charcoal', 'midcentury_mint', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasSideCaddy: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Executive Charcoal Rolodex',
      values: { colorway: 'executive_charcoal', accentColor: '', drumWidth: 0.30, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Desk Index',
      values: { colorway: 'midcentury_mint', accentColor: '', drumWidth: 0.24, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Walnut & Brass Rolodex',
      values: { colorway: 'walnut_brass', accentColor: '', drumWidth: 0.38, hasSideCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Index',
      values: { colorway: 'executive_charcoal', accentColor: '#FF9E2C', drumWidth: 0.32, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Mint Rolodex',
      values: { colorway: 'midcentury_mint', accentColor: '#00E5FF', drumWidth: 0.34, hasSideCaddy: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rotary_desk_telephone',
    'vintage_mechanical_typewriter',
    'bankers_brass_desk_lamp',
    'retro_desktop_calculator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['executive_charcoal', 'midcentury_mint', 'walnut_brass'], 'executive_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumWidth = clamp(options.drumWidth, 0.24, 0.38, 0.30);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumWidth, hasSideCaddy, openAmount, nightMode, scale: scaleVal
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
    executive_charcoal: {
      body: '#3C434E', trim: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30',
      paper: '#F7F1E1', caddy: '#4A5260', pen: '#C93B4B', glow: '#FF9E2C',
      tabs: ['#C93B4B', '#E59A38', '#3B8C5A', '#2F6FD6', '#8E5AD1']
    },
    midcentury_mint: {
      body: '#6FB5A6', trim: '#D8E2E8', brass: '#D8AA54', rubber: '#323840',
      paper: '#FFF8EA', caddy: '#5A9E90', pen: '#2F6FD6', glow: '#00E5FF',
      tabs: ['#E05A47', '#F2B83B', '#2F6FD6', '#C93B4B', '#4B9E68']
    },
    walnut_brass: {
      body: '#7A4E2D', trim: '#C6A365', brass: '#E2B44F', rubber: '#2D241E',
      paper: '#F4EAD5', caddy: '#623D22', pen: '#2E6F40', glow: '#FF9E2C',
      tabs: ['#B83B44', '#D4943A', '#357A52', '#2E5E9E', '#8C4D3E']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.executive_charcoal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drumW = drumWidth * S;
  const footH = 0.014 * S;
  const baseW = drumW + 0.056 * S;
  const baseH = 0.068 * S;
  const baseD = 0.224 * S;
  const baseWall = 0.013 * S;
  const drawerDepth = 0.138 * S;
  const drawerW = baseW - baseWall * 2 - 0.008 * S;
  const drawerH = baseH - baseWall * 2 - 0.008 * S;
  const drawerY = footH + baseH * 0.5;
  const drawerZ = baseD * 0.5 - drawerDepth * 0.5;
  const drawerSlideMax = 0.088 * S;
  const yokeThick = 0.020 * S;
  const yokeH = 0.132 * S;
  const yokeSpanX = baseW * 0.5 - yokeThick * 0.5 - 0.004 * S;
  const axleY = footH + baseH + 0.094 * S;
  const axleZ = -0.010 * S;
  const rAxle = 0.012 * S;
  const rHub = 0.036 * S;
  const rCard = 0.074 * S;
  const cardW = drumW - 0.026 * S;
  const cardH = 0.068 * S;
  const cardThick = 0.0028 * S;
  const rKnob = 0.044 * S;
  const knobLen = 0.036 * S;
  const knobOffsetX = baseW * 0.5 + 0.010 * S;
  const caddyW = 0.082 * S;
  const caddyH = 0.098 * S;
  const caddyD = 0.118 * S;
  const rPen = 0.0085 * S;
  const rFoot = 0.018 * S;

  const L = strictLayout({
    S, drumW, footH, baseW, baseH, baseD, baseWall,
    drawerDepth, drawerW, drawerH, drawerY, drawerZ, drawerSlideMax,
    yokeThick, yokeH, yokeSpanX, axleY, axleZ,
    rAxle, rHub, rCard, cardW, cardH, cardThick,
    rKnob, knobLen, knobOffsetX, caddyW, caddyH, caddyD, rPen, rFoot
  });

  const bodyMicro = colorway === 'walnut_brass' ? 'wood' : 'panel_lines';
  const bodyRough = colorway === 'walnut_brass' ? 0.72 : 0.48;

  const matBody = makeMat('mat_rolodex_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: 0.06,
    microTexture: true, microKind: bodyMicro, weathering: roleProfile.weatheringPreset
  });
  const matCaddy = makeMat('mat_rolodex_caddy', 'secondary_trim', {
    color: pal.caddy, roughness: bodyRough + 0.04, metalness: 0.06,
    microTexture: true, microKind: bodyMicro
  });
  const matChrome = makeMat('mat_rolodex_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rolodex_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rolodex_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matPaper = makeMat('mat_rolodex_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matPen = makeMat('mat_rolodex_pen', 'primary_surface', {
    color: pal.pen, roughness: 0.34, metalness: 0.12
  });
  const matSticky = makeMat('mat_rolodex_sticky', 'cloth_accent', {
    color: '#FFE066', roughness: 0.82, metalness: 0.0
  });
  const matGlow = makeMat('mat_rolodex_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const tabMats = pal.tabs.map((hex, idx) =>
    makeMat(`mat_rolodex_tab_${idx}`, 'cloth_accent', { color: hex, roughness: 0.44, metalness: 0.04 })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.executive_charcoal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rolodex_body) matByName.mat_rolodex_body.color.set(p.body);
    if (matByName.mat_rolodex_caddy) matByName.mat_rolodex_caddy.color.set(p.caddy);
    if (matByName.mat_rolodex_chrome) matByName.mat_rolodex_chrome.color.set(p.trim);
    if (matByName.mat_rolodex_brass) matByName.mat_rolodex_brass.color.set(p.brass);
    if (matByName.mat_rolodex_rubber) matByName.mat_rolodex_rubber.color.set(p.rubber);
    if (matByName.mat_rolodex_paper) matByName.mat_rolodex_paper.color.set(p.paper);
    if (matByName.mat_rolodex_pen) matByName.mat_rolodex_pen.color.set(p.pen);
    for (let i = 0; i < p.tabs.length; i++) {
      const tm = matByName[`mat_rolodex_tab_${i}`];
      if (tm) tm.color.set(p.tabs[i]);
    }
    if (matByName.mat_rolodex_glow) {
      matByName.mat_rolodex_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rolodex_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rolodex_glow, gHex, 1.35);
    }
  });

  // 1. Weighted Desk Cradle Base (true hollow front drawer recess)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.baseWall, L.drawerDepth, 0.008 * S, { face: '+z' });
  const baseMesh = markNamedPart(makeMesh('rolodex_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber bumper feet at 4 corners
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, L.footH * 0.65], [L.rFoot * 0.85, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rolodex_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Sculpted front-top reading apron & illuminated reading strip
  const apronW = L.baseW - L.yokeThick * 2 - 0.012 * S;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronW, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.3));
  const apronMesh = markNamedPart(makeMesh('rolodex_front_apron', apronGeo, matCaddy));
  apronMesh.position.set(0, L.footH + L.baseH + 0.006 * S, L.baseD * 0.5 - 0.024 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const ledStripGeo = makeRoundedBox(apronW * 0.62, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('rolodex_reading_led', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.footH + L.baseH + 0.017 * S, L.baseD * 0.5 - 0.012 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const jewelGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.004 * S], [0.005 * S, 0.008 * S], [0, 0.009 * S]
  ], 10);
  const jewel = makeMesh('rolodex_status_jewel', jewelGeo, matGlow, false);
  jewel.rotation.x = Math.PI * 0.5;
  jewel.position.set(apronW * 0.42, L.footH + L.baseH + 0.007 * S, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(jewel);
  jewelGeo.dispose();

  // Front brass nameplate badge + canvas decal
  const matBadgeDecal = makeCanvasDecal('mat_rolodex_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROLODEX · A-Z', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('rolodex_front_badge', apronMesh, matBadgeDecal, [apronW * 0.56, 0.016 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Back-3/4 polish: rear serial spec plate + vent ribs
  const matSerialDecal = makeCanvasDecal('mat_rolodex_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL RD-500 · PAT. 1958', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('SERIAL NO. 04-8821-B', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('rolodex_rear_spec_plate', baseMesh, matSerialDecal, [L.baseW * 0.44, L.baseH * 0.54], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Curved lower card-cradle trough & rear retaining rail
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronW + 0.016 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const rearBar = makeMesh('rolodex_rear_rail', rearBarGeo, matChrome);
  rearBar.position.set(0, L.footH + L.baseH + 0.006 * S, -L.baseD * 0.5 + 0.024 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const cardRestBar = makeStrutBetween(
    'rolodex_card_rest_bar',
    [-L.yokeSpanX, L.footH + L.baseH + 0.044 * S, L.baseD * 0.5 - 0.022 * S],
    [L.yokeSpanX, L.footH + L.baseH + 0.044 * S, L.baseD * 0.5 - 0.022 * S],
    0.0055 * S,
    matChrome,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(cardRestBar);

  // 2. Twin Sculpted Side A-Frame Yokes (beveled extrusions along X)
  const yokeProfile = [
    [-0.082 * S, -0.012 * S],
    [0.088 * S, -0.012 * S],
    [0.074 * S, 0.048 * S],
    [0.032 * S, L.yokeH],
    [-0.046 * S, L.yokeH],
    [-0.074 * S, 0.056 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, L.yokeThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const bossGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const yoke = markNamedPart(makeMesh(`rolodex_yoke_${tag}`, yokeGeo, matBody));
    yoke.position.set(sx * L.yokeSpanX, L.footH + L.baseH, L.axleZ);
    animGroup.add(yoke);

    const boss = makeMesh(`rolodex_bearing_boss_${tag}`, bossGeo, matBrass);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.yokeSpanX + L.yokeThick * 0.5 - 0.002 * S), L.axleY, L.axleZ);
    animGroup.add(boss);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`rolodex_yoke_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.yokeSpanX + L.yokeThick * 0.5 + 0.002 * S), L.footH + L.baseH + 0.024 * S, L.axleZ + sz * 0.052 * S);
      animGroup.add(rv);
    }
  }
  yokeGeo.dispose(); bossGeo.dispose(); rivetGeo.dispose();

  // 3. Front Pull-Out Spare-Card Drawer (Prismatic Slide Rig Contract)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.drawerY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerDepth, 0.008 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('rolodex_drawer_box', drawerBoxGeo, matCaddy));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const pullMesh = markNamedPart(makeMesh('rolodex_drawer_pull', pullGeo, matBrass));
  pullMesh.position.set(0, 0, L.drawerDepth * 0.5 + 0.006 * S);
  drawerOffset.add(pullMesh);
  pullGeo.dispose();

  const spareStackGeo = makeRoundedBox(L.drawerW * 0.74, L.drawerH * 0.42, L.drawerDepth * 0.62, 0.002 * S, 1, 2.2);
  const spareStack = makeMesh('rolodex_spare_cards', spareStackGeo, matPaper);
  spareStack.position.set(0, -L.drawerH * 0.12, 0);
  drawerOffset.add(spareStack);
  spareStackGeo.dispose();

  // 4. Rotating Card Drum, Twin Knurled Knobs & Fanned Index Cards
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'card_drum_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [openAmount * 0.55, 0, 0] });

  const axleSpan = (L.knobOffsetX + L.knobLen * 0.5) * 2;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5], [L.rAxle, -axleSpan * 0.5], [L.rAxle, axleSpan * 0.5], [0, axleSpan * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('rolodex_axle', axleGeo, matChrome));
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorOffset.add(axleMesh);
  axleGeo.dispose();

  // Inner hub track flanges
  const hubGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.007 * S], [L.rHub * 0.72, 0.011 * S], [0, 0.011 * S]
  ], 18);
  for (const sx of [-1, 1]) {
    const hub = makeMesh(`rolodex_hub_flange_${sx > 0 ? 'l' : 'r'}`, hubGeo, matChrome);
    hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hub.position.set(sx * (L.cardW * 0.5 + 0.002 * S), 0, 0);
    rotorOffset.add(hub);
  }
  hubGeo.dispose();

  // Twin chunky knurled side rotary knobs + brass endcaps
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.72, 0],
    [L.rKnob, 0.005 * S],
    [L.rKnob, L.knobLen - 0.006 * S],
    [L.rKnob * 0.86, L.knobLen],
    [0, L.knobLen]
  ], 20);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.52, 0], [L.rKnob * 0.46, 0.006 * S], [0, 0.007 * S]
  ], 16);
  const fluteGeo = makeRoundedBox(L.knobLen * 0.72, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knob = markNamedPart(makeMesh(`rolodex_knob_${tag}`, knobGeo, matRubber));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * L.knobOffsetX, 0, 0);
    rotorOffset.add(knob);

    const cap = makeMesh(`rolodex_knob_cap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.knobOffsetX + L.knobLen - 0.001 * S), 0, 0);
    rotorOffset.add(cap);

    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const flute = makeMesh(`rolodex_knob_flute_${tag}_${k}`, fluteGeo, matBrass);
      flute.position.set(
        sx * (L.knobOffsetX + L.knobLen * 0.5),
        Math.cos(a) * (L.rKnob - 0.001 * S),
        Math.sin(a) * (L.rKnob - 0.001 * S)
      );
      flute.rotation.x = -a;
      rotorOffset.add(flute);
    }
  }
  knobGeo.dispose(); capGeo.dispose(); fluteGeo.dispose();

  // Radial index cards + hero printed contact card + 5 staggered A-Z colored divider tabs
  const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.0012 * S, 1, 2.2);
  const tabEarW = L.cardW * 0.17;
  const tabEarH = 0.015 * S;
  const tabEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabEarW, tabEarH, L.cardThick * 1.35, 0.0016 * S, 1, 2.2));

  const matCardDecal = makeCanvasDecal('mat_rolodex_contact_card', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FCF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(18, 46, w - 36, 5);
    ctx2d.fillStyle = '#7AA7D9';
    for (let row = 0; row < 4; row++) {
      ctx2d.fillRect(18, 86 + row * 36, w - 36, 2);
    }
    ctx2d.fillStyle = '#252B34';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CHEN, MAYA  ·  STUDIO', 22, 34, w - 44);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('TEL: (415) 555-0194', 22, 78, w - 44);
    ctx2d.fillText('EXT: 402  ·  DESK 12B', 22, 114, w - 44);
    ctx2d.fillText('NOTES: Q4 PROTOTYPE', 22, 150, w - 44);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w - 138, h - 66, 114, 42);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VIP', w - 81, h - 38, 96);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0 });

  const totalCards = 22;
  const tabSlotMap = { 2: 0, 5: 1, 8: 2, 11: 3, 14: 4 };
  const tabLabels = ['A-E', 'F-J', 'K-O', 'P-T', 'U-Z'];

  for (let i = 0; i < totalCards; i++) {
    const frac = i / totalCards;
    const ang = 0.42 + frac * Math.PI * 2;
    const isHero = i === 0;
    const isTab = Object.prototype.hasOwnProperty.call(tabSlotMap, i);
    const tabIdx = isTab ? tabSlotMap[i] : -1;
    const cardMat = isTab ? tabMats[tabIdx] : matPaper;

    const card = makeMesh(isHero ? 'rolodex_card_hero' : `rolodex_card_${i}`, cardGeo, cardMat);
    const rCenter = L.rHub * 0.72 + L.cardH * 0.5;
    card.position.set(0, Math.cos(ang) * rCenter, Math.sin(ang) * rCenter);
    card.rotation.x = ang;
    if (isHero) markNamedPart(card);
    rotorOffset.add(card);

    if (isHero) {
      mountSurfaceDecal('rolodex_hero_card_print', card, matCardDecal, [L.cardW * 0.92, L.cardH * 0.88], {
        face: '+z',
        surfaceOffset: 0.0018 * S,
        parent: card
      });
    }

    if (isTab) {
      const earX = -L.cardW * 0.38 + tabIdx * (L.cardW * 0.19);
      const ear = makeMesh(`rolodex_tab_${tabLabels[tabIdx]}`, tabEarGeo, tabMats[tabIdx]);
      ear.position.set(earX, L.cardH * 0.5 + tabEarH * 0.36, 0);
      card.add(ear);
    }
  }
  cardGeo.dispose(); tabEarGeo.dispose();

  // 5. Optional Asymmetric Side Pen & Memo Caddy (Structure Knob)
  if (hasSideCaddy) {
    const caddyX = L.baseW * 0.5 + L.caddyW * 0.5 - 0.006 * S;
    const caddyZ = -0.012 * S;
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.010 * S, L.caddyH * 0.74, 0.006 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('rolodex_side_caddy', caddyGeo, matCaddy));
    caddyMesh.position.set(caddyX, L.footH + L.caddyH * 0.5, caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, L.caddyD * 0.76, 0.004 * S, 1, 2.4));
    const bridge = makeMesh('rolodex_caddy_bridge', bridgeGeo, matBrass);
    bridge.position.set(L.baseW * 0.5, L.footH + L.baseH * 0.52, caddyZ);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const caddyFootGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.85, 0], [L.rFoot * 0.85, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 10);
    for (const sz of [-1, 1]) {
      const cf = makeMesh(`rolodex_caddy_foot_${sz > 0 ? 'f' : 'b'}`, caddyFootGeo, matRubber);
      cf.position.set(caddyX + L.caddyW * 0.14, 0, caddyZ + sz * (L.caddyD * 0.32));
      animGroup.add(cf);
    }
    caddyFootGeo.dispose();

    // Sculpted fountain pen resting tilted inside caddy well
    const penBodyGeo = makeLatheProfile([
      [0, 0], [L.rPen * 0.28, 0.016 * S], [L.rPen, 0.036 * S],
      [L.rPen * 1.06, 0.128 * S], [L.rPen * 0.78, 0.144 * S], [0, 0.148 * S]
    ], 12);
    const pen = markNamedPart(makeMesh('rolodex_desk_pen', penBodyGeo, matPen));
    pen.position.set(caddyX + 0.006 * S, L.footH + 0.026 * S, caddyZ - 0.014 * S);
    pen.rotation.set(-0.18, 0.25, -0.22);
    animGroup.add(pen);
    penBodyGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.004 * S, 0.044 * S, 0.006 * S, 0.0012 * S, 1, 2.2));
    const clip = makeMesh('rolodex_pen_clip', clipGeo, matBrass);
    clip.position.set(0, 0.108 * S, L.rPen + 0.002 * S);
    pen.add(clip);
    clipGeo.dispose();

    const memoGeo = makeRoundedBox(L.caddyW * 0.62, 0.024 * S, L.caddyD * 0.42, 0.002 * S, 1, 2.2);
    const memo = makeMesh('rolodex_memo_pad', memoGeo, matSticky);
    memo.position.set(caddyX - 0.004 * S, L.footH + 0.036 * S, caddyZ + 0.024 * S);
    memo.rotation.y = 0.08;
    animGroup.add(memo);
    memoGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', drawerOffset, [0, L.drawerH * 0.18, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.axleY + L.rCard + 0.012 * S, L.axleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasSideCaddy ? L.baseW * 0.5 + L.caddyW * 0.5 : L.baseW * 0.5 + 0.04 * S, L.footH + L.baseH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rolodex_body',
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