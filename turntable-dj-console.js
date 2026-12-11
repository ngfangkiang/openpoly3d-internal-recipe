// Asset: turntable_dj_console | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Dual-deck vinyl DJ workstation with spinning platters, slide-out record drawer, mixer telemetry, and optional studio monitors.
// Rig: hinge_mechanism (drawer_vinyl_pivot, platter_l_pivot, platter_r_pivot, crossfader_pivot) | Align: bottom-only

export const meta = {
  id: 'turntable_dj_console',
  name: 'Turntable DJ Console',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.96,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['dj', 'turntable', 'console', 'music', 'stage', 'mixer', 'vinyl', 'club'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center mixer deck surface for laptops, audio interfaces, or small stage props',
    interior_socket: 'Inside slide-out vinyl record drawer for storing extra LPs or cables',
    top_stack: 'Rear deck ledge for mounting a laptop stand, mic arm, or stage light'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'club_obsidian',
      options: ['club_obsidian', 'vinyl_walnut', 'neon_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.28,
      max: 1.68,
      step: 0.10
    },
    hasMonitorSpeakers: {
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
      min: 0.90,
      max: 1.08,
      step: 0.06
    }
  },
  presets: {
    default_hero: {
      label: 'Club Obsidian Rig',
      values: { colorway: 'club_obsidian', accentColor: '', consoleWidth: 1.48, hasMonitorSpeakers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lounge Deck',
      values: { colorway: 'vinyl_walnut', accentColor: '', consoleWidth: 1.28, hasMonitorSpeakers: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Festival Pro Booth',
      values: { colorway: 'neon_cyber', accentColor: '', consoleWidth: 1.68, hasMonitorSpeakers: true, openAmount: 0.8, nightMode: false, scale: 1.08 }
    },
    night_or_state: {
      label: 'Afterhours Club Set',
      values: { colorway: 'club_obsidian', accentColor: '#FF3B6B', consoleWidth: 1.58, hasMonitorSpeakers: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Warm Walnut Hi-Fi',
      values: { colorway: 'vinyl_walnut', accentColor: '#FF9E2C', consoleWidth: 1.38, hasMonitorSpeakers: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_subwoofer_stack',
    'dj_studio_headphones',
    'vinyl_record_crate',
    'stage_truss_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['club_obsidian', 'vinyl_walnut', 'neon_cyber'], 'club_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 1.28, 1.68, 1.48);
  const hasMonitorSpeakers = options.hasMonitorSpeakers !== undefined ? Boolean(options.hasMonitorSpeakers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.90, 1.08, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasMonitorSpeakers, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    club_obsidian: { body: '#282D36', trim: '#5E4430', metal: '#B8C4D0', frame: '#2E3440', rubber: '#1F232A', vinyl: '#171A20', glow: '#00E5FF', glowAlt: '#FF3B6B', label: '#FF9E2C' },
    vinyl_walnut:  { body: '#3A322C', trim: '#8B5A32', metal: '#D4A24C', frame: '#3B342E', rubber: '#26221F', vinyl: '#18181B', glow: '#FF9E2C', glowAlt: '#3FB950', label: '#C93B4B' },
    neon_cyber:    { body: '#232838', trim: '#3D4866', metal: '#C6D4E2', frame: '#1C202E', rubber: '#191D26', vinyl: '#141720', glow: '#FF3B6B', glowAlt: '#00E5FF', label: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.club_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);
  const glowAltHex = pal.glowAlt;

  const deskW = consoleWidth * S;
  const deskH = 0.78 * S;
  const deskD = 0.68 * S;
  const topThick = 0.068 * S;
  const apronH = 0.16 * S;
  const legH = deskH - topThick;
  const deckH = 0.032 * S;
  const deckTopY = deskH + deckH;
  const platterOffsetX = deskW * 0.31;
  const platterZ = 0.03 * S;
  const rPlatter = Math.min(0.185 * S, deskW * 0.135);
  const rVinyl = rPlatter * 0.94;
  const rLabel = rVinyl * 0.34;
  const mixerW = Math.max(0.32 * S, deskW * 0.24);
  const mixerD = deskD * 0.72;
  const drawerW = Math.min(0.46 * S, deskW * 0.34);
  const drawerH = 0.125 * S;
  const drawerD = 0.50 * S;
  const drawerStroke = 0.28 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, deskW, deskH, deskD, topThick, apronH, legH, deckH, deckTopY,
    platterOffsetX, platterZ, rPlatter, rVinyl, rLabel,
    mixerW, mixerD, drawerW, drawerH, drawerD, drawerStroke, smooth
  });

  const matBody = makeMat('mat_dj_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_dj_trim', 'wood_natural', {
    color: pal.trim, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_dj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_dj_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_dj_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_dj_vinyl', 'secondary_trim', {
    color: pal.vinyl, roughness: 0.16, metalness: 0.14, clearcoat: 0.35
  });
  const matGlow = makeMat('mat_dj_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlowAlt = makeMat('mat_dj_glow_alt', 'emissive_core', {
    color: glowAltHex, roughness: 0.14, metalness: 0.08,
    emissive: glowAltHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowAltHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowAltHex, nightEmissiveIntensity: 1.45
  });
  const matSleeveA = makeMat('mat_dj_sleeve_a', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.62, metalness: 0.02
  });
  const matSleeveB = makeMat('mat_dj_sleeve_b', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.62, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.club_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dj_body) matByName.mat_dj_body.color.set(p.body);
    if (matByName.mat_dj_trim) matByName.mat_dj_trim.color.set(p.trim);
    if (matByName.mat_dj_metal) matByName.mat_dj_metal.color.set(p.metal);
    if (matByName.mat_dj_frame) matByName.mat_dj_frame.color.set(p.frame);
    if (matByName.mat_dj_rubber) matByName.mat_dj_rubber.color.set(p.rubber);
    if (matByName.mat_dj_glow) {
      matByName.mat_dj_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dj_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_dj_glow, gHex, 1.55);
    }
    if (matByName.mat_dj_glow_alt) {
      matByName.mat_dj_glow_alt.color.set(p.glowAlt);
      setDayEmissive(matByName.mat_dj_glow_alt, p.glowAlt, 0.20);
      setNightEmissive(matByName.mat_dj_glow_alt, p.glowAlt, 1.45);
    }
  });

  // 1. Primary Console Chassis, Side Cheeks, Aprons & Structural Frame
  const topSlab = markNamedPart(makeMesh('console_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, L.smooth)), matBody));
  topSlab.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(topSlab);

  const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.topThick + L.apronH + 0.024 * S, L.deskD + 0.014 * S, 0.014 * S, 2, L.smooth));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`console_side_cheek_${tag}`, cheekGeo, matTrim));
    cheek.position.set(sgn * (L.deskW * 0.5 + 0.014 * S), L.deskH - (L.topThick + L.apronH) * 0.5 + 0.006 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Front recessed stage fascia (split around center drawer bay) & LED accent strip
  const frontSideW = (L.deskW - L.drawerW - 0.14 * S) * 0.5;
  const sideFasciaGeo = makeRecessedPanel(frontSideW, L.apronH, 0.042 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fascia = makeMesh(`console_front_fascia_${tag}`, sideFasciaGeo, matBody);
    fascia.position.set(sgn * (L.drawerW * 0.5 + frontSideW * 0.5 + 0.025 * S), apronY, L.deskD * 0.5 - 0.036 * S);
    animGroup.add(fascia);
  }
  sideFasciaGeo.dispose();

  const frontLedStrip = makeMesh('console_front_led_strip', makeRoundedBox(L.deskW - 0.08 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6), matGlow, false);
  frontLedStrip.position.set(0, L.deskH - L.topThick * 0.5, L.deskD * 0.5 + 0.004 * S);
  animGroup.add(frontLedStrip);

  // Front stage crest plaque mounted proud of right fascia
  const plaqueHost = makeMesh('console_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.082 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matMetal);
  plaqueHost.position.set(-L.deskW * 0.34, apronY, L.deskD * 0.5 - 0.006 * S);
  animGroup.add(plaqueHost);

  const matStageDecal = makeCanvasDecal('mat_dj_stage_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-IV PRO', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.2, transparent: false });
  mountSurfaceDecal('console_front_logo_decal', plaqueHost, matStageDecal, [0.21 * S, 0.066 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear service apron, I/O jack bay & cable tray (-Z back_34 detail)
  const rearApron = markNamedPart(makeMesh('console_rear_service_panel', makeRecessedPanel(L.deskW - 0.10 * S, L.apronH + 0.04 * S, 0.046 * S, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }), matBody));
  rearApron.rotation.y = Math.PI;
  rearApron.position.set(0, apronY - 0.01 * S, -L.deskD * 0.5 + 0.042 * S);
  animGroup.add(rearApron);

  const cableTray = markNamedPart(makeMesh('console_rear_cable_tray', makeRecessedPanel(L.deskW * 0.62, 0.075 * S, 0.095 * S, 0.012 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
  cableTray.position.set(0, apronY - L.apronH * 0.5 - 0.045 * S, -L.deskD * 0.5 + 0.10 * S);
  animGroup.add(cableTray);

  const xlrGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.018 * S], [0.008 * S, 0.018 * S], [0, 0.012 * S]], 10);
  for (let i = 0; i < 4; i++) {
    const jx = (-0.15 + i * 0.10) * S;
    const jack = makeMesh(`console_rear_xlr_${i + 1}`, xlrGeo, i < 2 ? matMetal : matGlowAlt);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, apronY, -L.deskD * 0.5 + 0.026 * S);
    animGroup.add(jack);
  }
  xlrGeo.dispose();

  const ventGeo = makeRoundedBox(0.18 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    for (let vi = 0; vi < 3; vi++) {
      const slat = makeMesh(`console_rear_vent_${sgn > 0 ? 'l' : 'r'}_${vi + 1}`, ventGeo, matFrame);
      slat.position.set(sgn * (L.deskW * 0.34), apronY + (vi - 1) * 0.028 * S, -L.deskD * 0.5 + 0.022 * S);
      animGroup.add(slat);
    }
  }
  ventGeo.dispose();

  // Heavy studio legs with anti-vibration rubber feet & truss crossbars
  const legGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.032 * S], [0.024 * S, 0.042 * S],
    [0.034 * S, L.legH], [0, L.legH]
  ], 12);
  const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.038 * S, 0.028 * S], [0, 0.028 * S]], 12);
  const legX = L.deskW * 0.5 - 0.085 * S;
  const legZ = L.deskD * 0.5 - 0.085 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = markNamedPart(makeMesh(`console_leg_${tag}`, legGeo, matFrame));
      leg.position.set(sx * legX, 0, sz * legZ);
      const foot = makeMesh(`console_foot_pad_${tag}`, footGeo, matRubber);
      foot.position.set(sx * legX, 0, sz * legZ);
      animGroup.add(leg, foot);
    }
    makeStrutBetween(`console_side_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.20 * S, -legZ], [sx * legX, 0.20 * S, legZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
  }
  makeStrutBetween('console_rear_crossbar', [-legX, 0.22 * S, -legZ], [legX, 0.22 * S, -legZ], 0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
  makeStrutBetween('console_rear_diag_l', [legX, 0.22 * S, -legZ], [legX * 0.35, apronY - 0.03 * S, -legZ], 0.013 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('console_rear_diag_r', [-legX, 0.22 * S, -legZ], [-legX * 0.35, apronY - 0.03 * S, -legZ], 0.013 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
  legGeo.dispose(); footGeo.dispose();

  // 2. Slide-Out Vinyl Record Drawer (prismatic_slide + zeroed rest pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_vinyl_pivot', animGroup, [0, apronY, L.deskD * 0.5 - 0.04 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh('console_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('console_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, L.smooth)), matTrim);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('console_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matMetal);
  drawerPull.position.set(0, 0, 0.024 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Stacked vinyl LP sleeves inside drawer cavity
  const sleeveGeo = makeRoundedBox(0.31 * S, 0.010 * S, 0.31 * S, 0.003 * S, 1, 2.5);
  const sleeveMats = [matSleeveA, matSleeveB, matTrim];
  for (let si = 0; si < 3; si++) {
    const lp = makeMesh(`drawer_vinyl_sleeve_${si + 1}`, sleeveGeo, sleeveMats[si]);
    lp.position.set((rand() - 0.5) * 0.02 * S, -L.drawerH * 0.24 + si * 0.013 * S, -L.drawerD * 0.52 + (rand() - 0.5) * 0.018 * S);
    lp.rotation.y = (rand() - 0.5) * 0.08;
    drawerOff.add(lp);
  }
  sleeveGeo.dispose();

  // 3. Dual Spinning Turntable Decks (platter_l_pivot, platter_r_pivot)
  const deckW = (L.deskW - L.mixerW - 0.12 * S) * 0.5;
  const deckD = L.deskD * 0.78;
  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.deckH, deckD, 0.012 * S, 2, L.smooth));
  const platterGeo = makeLatheProfile([
    [0, 0], [L.rPlatter, 0], [L.rPlatter * 0.98, 0.018 * S], [L.rPlatter * 0.94, 0.022 * S], [0, 0.022 * S]
  ], 24);
  const vinylGeo = makeLatheProfile([
    [0, 0], [L.rVinyl, 0], [L.rVinyl, 0.006 * S], [L.rLabel, 0.007 * S], [0, 0.007 * S]
  ], 24);
  const spindleGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.024 * S], [0, 0.028 * S]], 10);
  const strobeRingGeo = new THREE.TorusGeometry(L.rPlatter * 0.99, 0.0055 * S, 8, 28);
  const gimbalGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 12);
  const headshellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4));
  const pitchSlotGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.12 * S, 0.002 * S, 1, 2.4);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const startBtnGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.5);

  const matVinylLabel = makeCanvasDecal('mat_dj_vinyl_label', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#181C24';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIDE A', cx, cy - 34, w * 0.65);
    ctx2d.fillText('33 RPM', cx, cy + 38, w * 0.65);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.05 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dx = sgn * L.platterOffsetX;
    const deckPlate = markNamedPart(makeMesh(`turntable_deck_${tag}`, deckPlateGeo, matMetal));
    deckPlate.position.set(dx, L.deskH + L.deckH * 0.5 - 0.004 * S, L.platterZ);
    animGroup.add(deckPlate);

    const platterPivot = markNamedPart(mountPivotAtLocal(`platter_${tag}_pivot`, animGroup, [dx - sgn * 0.025 * S, L.deckTopY - 0.002 * S, L.platterZ + 0.01 * S], {
      role: 'turntable_platter',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
    }));

    const platterMesh = makeMesh(`platter_disc_${tag}`, platterGeo, matMetal);
    const strobeRing = makeMesh(`platter_strobe_${tag}`, strobeRingGeo, matGlow, false);
    strobeRing.rotation.x = Math.PI * 0.5;
    strobeRing.position.set(0, 0.011 * S, 0);
    const vinylDisc = markNamedPart(makeMesh(`vinyl_record_${tag}`, vinylGeo, matVinyl));
    vinylDisc.position.set(0, 0.022 * S, 0);
    const spindle = makeMesh(`platter_spindle_${tag}`, spindleGeo, matMetal);
    spindle.position.set(0, 0.022 * S, 0);
    platterPivot.add(platterMesh, strobeRing, vinylDisc, spindle);

    mountSurfaceDecal(`vinyl_label_${tag}`, vinylDisc, matVinylLabel, [L.rLabel * 1.80, L.rLabel * 1.80], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: platterPivot
    });

    // Tonearm gimbal + S-curved tonearm + headshell
    const gx = dx + sgn * (deckW * 0.36);
    const gz = L.platterZ - deckD * 0.28;
    const gimbal = makeMesh(`tonearm_gimbal_${tag}`, gimbalGeo, matFrame);
    gimbal.position.set(gx, L.deckTopY - 0.004 * S, gz);
    animGroup.add(gimbal);

    const armPts = [
      [gx, L.deckTopY + 0.026 * S, gz - 0.032 * S],
      [gx, L.deckTopY + 0.028 * S, gz + 0.01 * S],
      [gx - sgn * 0.018 * S, L.deckTopY + 0.030 * S, gz + 0.11 * S],
      [gx - sgn * 0.068 * S, L.deckTopY + 0.030 * S, gz + 0.20 * S],
      [gx - sgn * 0.105 * S, L.deckTopY + 0.028 * S, gz + 0.25 * S]
    ];
    const tonearmGeo = makeTaperedTube(armPts, 0.0055 * S, 16, 8);
    const tonearm = markNamedPart(makeMesh(`tonearm_tube_${tag}`, tonearmGeo, matMetal));
    animGroup.add(tonearm);
    tonearmGeo.dispose();

    const headshell = makeMesh(`tonearm_headshell_${tag}`, headshellGeo, matRubber);
    headshell.position.set(gx - sgn * 0.112 * S, L.deckTopY + 0.026 * S, gz + 0.268 * S);
    headshell.rotation.y = sgn * 0.42;
    animGroup.add(headshell);

    // Pitch fader & illuminated Start/Stop button
    const pitchX = dx + sgn * (deckW * 0.41);
    const pitchSlot = makeMesh(`pitch_slot_${tag}`, pitchSlotGeo, matRubber);
    pitchSlot.position.set(pitchX, L.deckTopY, L.platterZ + 0.08 * S);
    const pitchCap = makeMesh(`pitch_fader_${tag}`, faderCapGeo, matMetal);
    pitchCap.position.set(pitchX, L.deckTopY + 0.008 * S, L.platterZ + (sgn > 0 ? 0.065 : 0.095) * S);
    const startBtn = makeMesh(`start_stop_btn_${tag}`, startBtnGeo, sgn > 0 ? matGlow : matGlowAlt, false);
    startBtn.position.set(dx - sgn * (deckW * 0.36), L.deckTopY + 0.003 * S, L.platterZ + deckD * 0.38);
    animGroup.add(pitchSlot, pitchCap, startBtn);
  }
  deckPlateGeo.dispose(); platterGeo.dispose(); vinylGeo.dispose(); spindleGeo.dispose();
  strobeRingGeo.dispose(); gimbalGeo.dispose(); headshellGeo.dispose(); pitchSlotGeo.dispose(); startBtnGeo.dispose();

  // 4. Central 2-Channel DJ Mixer, Telemetry OLED Screen, EQ Knobs & Crossfader
  const mixerBody = markNamedPart(makeMesh('dj_mixer_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.mixerW, L.deckH + 0.008 * S, L.mixerD, 0.012 * S, 2, L.smooth)), matFrame));
  mixerBody.position.set(0, L.deskH + (L.deckH + 0.008 * S) * 0.5 - 0.004 * S, L.platterZ);
  animGroup.add(mixerBody);
  const mixerTopY = L.deskH + L.deckH + 0.004 * S;

  // Recessed OLED waveform/VU screen
  const screenW = L.mixerW * 0.78;
  const screenD = 0.092 * S;
  const screenFrame = makeMesh('mixer_oled_frame', makeRoundedBox(screenW, 0.010 * S, screenD, 0.004 * S, 1, 2.5), matRubber);
  screenFrame.position.set(0, mixerTopY + 0.003 * S, L.platterZ - L.mixerD * 0.34);
  animGroup.add(screenFrame);

  const matMixerScreen = makeCanvasDecal('mat_dj_mixer_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A55';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('128.0 BPM', 18, 42, w * 0.55);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SYNC ON', w - 18, 42, w * 0.40);
    // Stereo VU meter bars
    for (let b = 0; b < 14; b++) {
      ctx2d.fillStyle = b < 8 ? '#3FB950' : (b < 11 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(18 + b * 15, 62, 11, 20);
      ctx2d.fillRect(18 + b * 15, 88, 11, 20);
    }
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.1,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.30,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('mixer_oled_display', screenFrame, matMixerScreen, [screenW * 0.90, screenD * 0.84], {
    face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 2x3 EQ Rotary Knobs + Channel Faders
  const knobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.020 * S], [0, 0.022 * S]], 12);
  const chanSlotGeo = makeRoundedBox(0.014 * S, 0.005 * S, 0.088 * S, 0.002 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const chTag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * (L.mixerW * 0.25);
    for (let row = 0; row < 3; row++) {
      const knob = makeMesh(`mixer_eq_knob_${chTag}_${row + 1}`, knobGeo, row === 0 ? matMetal : matRubber);
      knob.position.set(cx, mixerTopY, L.platterZ - 0.07 * S + row * 0.044 * S);
      animGroup.add(knob);
    }
    const chSlot = makeMesh(`mixer_chan_slot_${chTag}`, chanSlotGeo, matRubber);
    chSlot.position.set(cx, mixerTopY + 0.001 * S, L.platterZ + 0.095 * S);
    const chCap = makeMesh(`mixer_chan_fader_${chTag}`, faderCapGeo, matMetal);
    chCap.position.set(cx, mixerTopY + 0.008 * S, L.platterZ + 0.085 * S);
    animGroup.add(chSlot, chCap);
  }
  knobGeo.dispose(); chanSlotGeo.dispose();

  // Performance Cue Pads (4 illuminated pads)
  const padGeo = makeRoundedBox(0.032 * S, 0.009 * S, 0.026 * S, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    for (let pi = 0; pi < 2; pi++) {
      const pad = makeMesh(`mixer_cue_pad_${sgn > 0 ? 'l' : 'r'}_${pi + 1}`, padGeo, pi === 0 ? matGlow : matGlowAlt, false);
      pad.position.set(sgn * (L.mixerW * 0.34), mixerTopY + 0.003 * S, L.platterZ + 0.165 * S + pi * 0.034 * S);
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  // Articulated Crossfader (prismatic_slide along X)
  const xfSlot = makeMesh('mixer_crossfader_slot', makeRoundedBox(0.11 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.4), matRubber);
  xfSlot.position.set(0, mixerTopY + 0.001 * S, L.platterZ + L.mixerD * 0.38);
  animGroup.add(xfSlot);

  const crossfaderPivot = markNamedPart(mountPivotAtLocal('crossfader_pivot', animGroup, [0, mixerTopY + 0.008 * S, L.platterZ + L.mixerD * 0.38], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-0.042 * S, 0.042 * S] }
  }));
  const xfKnob = makeMesh('mixer_crossfader_cap', faderCapGeo, matMetal);
  xfKnob.rotation.y = Math.PI * 0.5;
  crossfaderPivot.add(xfKnob);
  faderCapGeo.dispose();

  // 5. Optional Studio Monitor Speakers & Side-Hung DJ Headphones (hasMonitorSpeakers)
  if (hasMonitorSpeakers) {
    const spkW = 0.21 * S, spkH = 0.29 * S, spkD = 0.20 * S;
    const spkBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(spkW, spkH, spkD, 0.016 * S, 2, L.smooth));
    const spkBaffleGeo = makeRecessedPanel(spkW * 0.86, spkH * 0.86, 0.024 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
    const wooferGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.016 * S], [0.022 * S, 0.004 * S], [0, 0.014 * S]], 16);
    const wooferRingGeo = new THREE.TorusGeometry(0.068 * S, 0.0055 * S, 8, 22);
    const tweeterGeo = new THREE.SphereGeometry(0.024 * S, 12, 8);
    const plateGeo = makeRoundedBox(spkW * 0.92, 0.016 * S, spkD * 0.92, 0.005 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * (L.deskW * 0.44);
      const sz = -L.deskD * 0.36;
      const standTopY = L.deskH + 0.26 * S;

      makeStrutBetween(`monitor_stand_post_${tag}`, [sx, L.deskH - 0.01 * S, sz], [sx, standTopY, sz], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
      const standPlate = makeMesh(`monitor_stand_plate_${tag}`, plateGeo, matFrame);
      standPlate.position.set(sx, standTopY, sz);
      animGroup.add(standPlate);

      const spkGroup = K.makeGroup(`studio_monitor_${tag}`);
      spkGroup.position.set(sx, standTopY + spkH * 0.5 + 0.006 * S, sz);
      spkGroup.rotation.y = -sgn * 0.26;
      animGroup.add(spkGroup);

      const spkBody = markNamedPart(makeMesh(`monitor_cabinet_${tag}`, spkBodyGeo, matBody));
      const spkBaffle = makeMesh(`monitor_baffle_${tag}`, spkBaffleGeo, matRubber);
      spkBaffle.position.set(0, 0, spkD * 0.5 - 0.006 * S);
      const woofer = makeMesh(`monitor_woofer_${tag}`, wooferGeo, matRubber);
      woofer.rotation.x = Math.PI * 0.5;
      woofer.position.set(0, -0.048 * S, spkD * 0.5 + 0.002 * S);
      const wooferRing = makeMesh(`monitor_woofer_ring_${tag}`, wooferRingGeo, matGlow, false);
      wooferRing.position.set(0, -0.048 * S, spkD * 0.5 + 0.012 * S);
      const tweeter = makeMesh(`monitor_tweeter_${tag}`, tweeterGeo, matMetal);
      tweeter.position.set(0, 0.072 * S, spkD * 0.5 + 0.002 * S);
      spkGroup.add(spkBody, spkBaffle, woofer, wooferRing, tweeter);
    }
    spkBodyGeo.dispose(); spkBaffleGeo.dispose(); wooferGeo.dispose();
    wooferRingGeo.dispose(); tweeterGeo.dispose(); plateGeo.dispose();

    // Side headphone hanger + chunky DJ headphones on left cheek (+X)
    const hx = L.deskW * 0.5 + 0.036 * S;
    const hy = L.deskH - 0.06 * S;
    const hz = 0.08 * S;
    makeStrutBetween('headphone_hook_peg', [L.deskW * 0.5 + 0.01 * S, hy, hz], [hx + 0.045 * S, hy - 0.01 * S, hz], 0.009 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
    const bandGeo = makeTaperedTube([
      [hx + 0.025 * S, hy - 0.14 * S, hz - 0.065 * S],
      [hx + 0.025 * S, hy - 0.03 * S, hz - 0.055 * S],
      [hx + 0.025 * S, hy + 0.002 * S, hz],
      [hx + 0.025 * S, hy - 0.03 * S, hz + 0.055 * S],
      [hx + 0.025 * S, hy - 0.14 * S, hz + 0.065 * S]
    ], 0.012 * S, 14, 8);
    const hpBand = markNamedPart(makeMesh('dj_headphone_band', bandGeo, matRubber));
    animGroup.add(hpBand);
    bandGeo.dispose();

    const cupGeo = makeRoundedBox(0.042 * S, 0.082 * S, 0.066 * S, 0.018 * S, 2, 2.2);
    for (const sz of [-1, 1]) {
      const cup = makeMesh(`dj_headphone_cup_${sz > 0 ? 'f' : 'b'}`, cupGeo, matMetal);
      cup.position.set(hx + 0.025 * S, hy - 0.155 * S, hz + sz * 0.062 * S);
      animGroup.add(cup);
    }
    cupGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.50], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY + 0.006 * S, -L.deskD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_console_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_drawer_vinyl',
    type: 'box',
    parentNode: drawerOff,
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