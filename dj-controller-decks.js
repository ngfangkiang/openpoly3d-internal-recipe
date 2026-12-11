// Asset: dj_controller_decks | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Dual-platter pro DJ controller console on an ergonomic booth rig with spinning jog wheels, crossfader, and sliding cue drawer.
// Rig: hinge_mechanism (drawer_gear_pivot, jog_l_pivot, jog_r_pivot, crossfader_pivot) | PBR: vinyl_chibi studio ladder

export const meta = {
  id: 'dj_controller_decks',
  name: 'DJ Controller Decks',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'workstation_desk',
    'openable_drawer',
    'music_equipment',
    'interactive_controls',
    'customizable_colorway'
  ],
  sceneTags: ['music_stage', 'dj', 'controller', 'decks', 'turntable', 'mixer', 'club', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center surface of the DJ booth console for laptops, stands, or stage props',
    interior_socket: 'Inside the sliding under-deck cue drawer for headphones, USB drives, or cables',
    monitor_slot: 'Rear center riser mount for a DJ laptop or stage telemetry monitor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'club_obsidian',
      options: ['club_obsidian', 'studio_silver', 'neon_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.04,
      max: 1.56,
      step: 0.04
    },
    hasLaptopRiser: {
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
      label: 'Club Obsidian Rig',
      values: { colorway: 'club_obsidian', accentColor: '', deckWidth: 1.28, hasLaptopRiser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'studio_silver', accentColor: '', deckWidth: 1.04, hasLaptopRiser: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Festival Headliner Booth',
      values: { colorway: 'club_obsidian', accentColor: '#FF9E2C', deckWidth: 1.56, hasLaptopRiser: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Afterhours Neon Set',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', deckWidth: 1.32, hasLaptopRiser: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Vinyl Console',
      values: { colorway: 'studio_silver', accentColor: '#FF3B6B', deckWidth: 1.40, hasLaptopRiser: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_line_array_speaker',
    'dj_studio_headphones',
    'club_moving_head_light',
    'stage_monitor_wedge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['club_obsidian', 'studio_silver', 'neon_cyber'], 'club_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 1.04, 1.56, 1.28);
  const hasLaptopRiser = options.hasLaptopRiser !== undefined ? Boolean(options.hasLaptopRiser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasLaptopRiser, openAmount, nightMode, scale: S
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
    club_obsidian: {
      chassis: '#262B34', booth: '#353C48', metal: '#B8C4D0', darkMetal: '#20242C',
      rubber: '#1C2026', glowA: '#00E5FF', glowB: '#FF3B6B'
    },
    studio_silver: {
      chassis: '#AEB8C4', booth: '#525964', metal: '#DCE4EC', darkMetal: '#383F4B',
      rubber: '#2B3038', glowA: '#FF9E2C', glowB: '#2F6FD6'
    },
    neon_cyber: {
      chassis: '#1E2232', booth: '#2B2F44', metal: '#A6B6CC', darkMetal: '#171A26',
      rubber: '#181B24', glowA: '#00E5FF', glowB: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.club_obsidian;
  const glowAHex = resolveHex(accentColor, pal.glowA);
  const glowBHex = pal.glowB;

  const deskW = deckWidth * S;
  const deskH = 0.78 * S;
  const deskD = 0.64 * S;
  const topThick = 0.056 * S;
  const apronH = 0.125 * S;
  const legH = deskH - topThick;
  const ctrlW = deskW * 0.84;
  const ctrlH = 0.070 * S;
  const ctrlD = deskD * 0.76;
  const ctrlY = deskH + ctrlH * 0.5 - 0.008 * S;
  const ctrlTopY = deskH + ctrlH - 0.008 * S;
  const rJog = Math.min(ctrlW * 0.162, ctrlD * 0.31);
  const jogOffsetX = ctrlW * 0.305;
  const jogCenterZ = -0.015 * S;
  const drawerW = Math.min(0.46 * S, deskW * 0.40);
  const drawerH = 0.102 * S;
  const drawerD = deskD * 0.68;
  const drawerStroke = 0.28 * S;
  const crossfaderStroke = 0.048 * S;
  const sm = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, deskW, deskH, deskD, topThick, apronH, legH,
    ctrlW, ctrlH, ctrlD, ctrlY, ctrlTopY,
    rJog, jogOffsetX, jogCenterZ,
    drawerW, drawerH, drawerD, drawerStroke, crossfaderStroke,
    hasLaptopRiser
  });

  const matChassis = makeMat('mat_dj_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.18,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBooth = makeMat('mat_dj_booth', 'secondary_trim', {
    color: pal.booth, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_dj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_dj_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_dj_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_dj_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
  });
  const matGlowA = makeMat('mat_dj_glow_a', 'emissive_core', {
    color: glowAHex, roughness: 0.14, metalness: 0.08,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlowB = makeMat('mat_dj_glow_b', 'emissive_core', {
    color: glowBHex, roughness: 0.16, metalness: 0.08,
    emissive: glowBHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: glowBHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowBHex, nightEmissiveIntensity: 1.25
  });

  const matJogDial = makeCanvasDecal('mat_dj_jog_dial', (ctx, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx.fillStyle = '#141820';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = glowAHex;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.84, -Math.PI * 0.65, Math.PI * 0.85);
    ctx.stroke();
    ctx.strokeStyle = glowBHex;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.68, Math.PI * 0.2, Math.PI * 1.1);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx - 4, cy - r * 0.88, 8, r * 0.28);
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('128.0', cx, cy - 8, w * 0.62);
    ctx.fillStyle = '#8FA4BC';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('BPM · SYNC', cx, cy + 32, w * 0.58);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.10,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matOledScreen = makeCanvasDecal('mat_dj_oled_screen', (ctx, w, h) => {
    ctx.fillStyle = '#0D111A';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2B384E';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    for (let i = 0; i < 42; i++) {
      const bx = 22 + i * ((w - 44) / 42);
      const hA = 14 + Math.abs(Math.sin(i * 0.45)) * 44;
      const hB = 12 + Math.abs(Math.cos(i * 0.38)) * 40;
      ctx.fillStyle = glowAHex;
      ctx.fillRect(bx, h * 0.34 - hA * 0.5, 6, hA);
      ctx.fillStyle = glowBHex;
      ctx.fillRect(bx, h * 0.70 - hB * 0.5, 6, hB);
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(w * 0.5 - 2, 18, 4, h - 36);
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('DECK A · 128.0', 22, 34, w * 0.44);
    ctx.textAlign = 'right';
    ctx.fillText('DECK B · 4A', w - 22, 34, w * 0.44);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matRearIO = makeCanvasDecal('mat_dj_rear_io', (ctx, w, h) => {
    ctx.fillStyle = '#1B2028';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#6B7788';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#DCE4EC';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MASTER XLR L/R   ·   BOOTH OUT   ·   USB-C   ·   DC 12V', w * 0.5, h * 0.58, w - 28);
  }, { width: 512, height: 96, transparent: false, roughness: 0.48, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.club_obsidian;
    const gA = rHex(applied.accentColor, p.glowA);
    if (matByName.mat_dj_chassis) matByName.mat_dj_chassis.color.set(p.chassis);
    if (matByName.mat_dj_booth) matByName.mat_dj_booth.color.set(p.booth);
    if (matByName.mat_dj_metal) matByName.mat_dj_metal.color.set(p.metal);
    if (matByName.mat_dj_dark_metal) matByName.mat_dj_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_dj_rubber) matByName.mat_dj_rubber.color.set(p.rubber);
    if (matByName.mat_dj_glow_a) {
      matByName.mat_dj_glow_a.color.set(gA);
      setDayEmissive(matByName.mat_dj_glow_a, gA, 0.28);
      setNightEmissive(matByName.mat_dj_glow_a, gA, 1.45);
    }
    if (matByName.mat_dj_glow_b) {
      matByName.mat_dj_glow_b.color.set(p.glowB);
      setDayEmissive(matByName.mat_dj_glow_b, p.glowB, 0.22);
      setNightEmissive(matByName.mat_dj_glow_b, p.glowB, 1.25);
    }
    if (matByName.mat_dj_jog_dial) {
      setDayEmissive(matByName.mat_dj_jog_dial, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_dj_jog_dial, '#FFFFFF', 0.85);
    }
    if (matByName.mat_dj_oled_screen) {
      setDayEmissive(matByName.mat_dj_oled_screen, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_dj_oled_screen, '#FFFFFF', 0.92);
    }
  });

  // --- 1. Pro DJ Booth Tabletop, Apron, Rear Cable Tray & Stage Legs ---
  const topGeo = makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, sm);
  const topMesh = markNamedPart(makeMesh('dj_booth_tabletop', topGeo, matBooth));
  topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const frontLightStrip = makeMesh(
    'dj_booth_front_led',
    makeRoundedBox(L.deskW * 0.72, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matGlowA, false
  );
  frontLightStrip.position.set(0, L.deskH - L.topThick * 0.5, L.deskD * 0.5 + 0.003 * S);
  animGroup.add(frontLightStrip);

  const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
  const rearApron = markNamedPart(makeMesh(
    'dj_booth_rear_apron',
    makeRecessedPanel(L.deskW - 0.12 * S, L.apronH, 0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S),
    matBooth
  ));
  rearApron.rotation.y = Math.PI;
  rearApron.position.set(0, apronY, -L.deskD * 0.5 + 0.055 * S);

  const cableTray = markNamedPart(makeMesh(
    'dj_rear_cable_tray',
    makeRecessedPanel(L.deskW * 0.58, 0.072 * S, 0.088 * S, 0.012 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }),
    matDarkMetal
  ));
  cableTray.position.set(0, apronY - 0.052 * S, -L.deskD * 0.5 + 0.098 * S);
  animGroup.add(rearApron, cableTray);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideApron = makeMesh(
      `dj_booth_side_apron_${tag}`,
      makeRoundedBox(0.034 * S, L.apronH, L.deskD - 0.14 * S, 0.007 * S, 1, 2.5),
      matBooth
    );
    sideApron.position.set(sgn * (L.deskW * 0.5 - 0.075 * S), apronY, 0);
    animGroup.add(sideApron);
  }

  const legSeg = lodSeg(10, 8);
  const legGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.04 * S], [0.024 * S, 0.05 * S],
    [0.032 * S, L.legH], [0, L.legH]
  ], legSeg);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.024 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
  ], legSeg);
  const legX = L.deskW * 0.5 - 0.085 * S;
  const legZ = L.deskD * 0.5 - 0.085 * S;

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const tag = `${sTag}_${sz > 0 ? 'f' : 'b'}`;
      const leg = markNamedPart(makeMesh(`dj_stand_leg_${tag}`, legGeo, matDarkMetal));
      leg.position.set(sx * legX, 0, sz * legZ);
      const foot = makeMesh(`dj_stand_foot_${tag}`, footPadGeo, matRubber);
      foot.position.set(sx * legX, 0, sz * legZ);
      animGroup.add(leg, foot);
    }
    makeStrutBetween(
      `dj_stand_side_brace_${sTag}`,
      [sx * legX, 0.18 * S, -legZ],
      [sx * legX, 0.18 * S, legZ],
      0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
      `dj_stand_diag_brace_${sTag}`,
      [sx * legX, 0.18 * S, -legZ],
      [sx * legX, L.legH - 0.08 * S, legZ],
      0.011 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S }
    );
  }
  makeStrutBetween(
    'dj_stand_rear_stretcher',
    [-legX, 0.22 * S, -legZ],
    [legX, 0.22 * S, -legZ],
    0.016 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S }
  );
  legGeo.dispose();
  footPadGeo.dispose();

  // --- 2. Sliding Under-Deck Cue / Headphone Utility Drawer ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, apronY, L.deskD * 0.5 - 0.055 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh(
    'dj_cue_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matDarkMetal
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'dj_cue_drawer_face',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
    matChassis
  );
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh(
    'dj_cue_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
    matMetal
  );
  drawerPull.position.set(0, 0, 0.024 * S);
  const cueCableCoil = makeMesh(
    'dj_drawer_cable_coil',
    new THREE.TorusGeometry(0.058 * S, 0.010 * S, 8, 16),
    matRubber
  );
  cueCableCoil.rotation.x = Math.PI * 0.5;
  cueCableCoil.position.set(-L.drawerW * 0.22, -L.drawerH * 0.22, -L.drawerD * 0.48);
  const usbStick = makeMesh(
    'dj_drawer_usb_drive',
    makeRoundedBox(0.020 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.4),
    matMetal
  );
  usbStick.position.set(L.drawerW * 0.18, -L.drawerH * 0.26, -L.drawerD * 0.42);
  usbStick.rotation.y = 0.28;
  drawerOff.add(drawerBox, drawerFace, drawerPull, cueCableCoil, usbStick);

  // --- 3. Hero Dual-Platter DJ Controller Deck Chassis ---
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.016 * S, 2, sm, 0.96));
  const ctrlMesh = markNamedPart(makeMesh('dj_controller_body', ctrlGeo, matChassis));
  ctrlMesh.position.set(0, L.ctrlY, 0.01 * S);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = makeMesh(
      `dj_controller_cheek_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.ctrlH * 0.88, L.ctrlD * 0.94, 0.008 * S, 1, 2.5)),
      matMetal
    );
    cheek.position.set(sgn * (L.ctrlW * 0.5 - 0.004 * S), L.ctrlY, 0.01 * S);
    animGroup.add(cheek);
  }

  // Rear I/O Jack Plate & Silkscreen Decal
  const rearIOPlate = markNamedPart(makeMesh(
    'dj_rear_io_plate',
    makeRoundedBox(L.ctrlW * 0.56, L.ctrlH * 0.58, 0.016 * S, 0.004 * S, 1, 2.4),
    matDarkMetal
  ));
  rearIOPlate.position.set(0, L.ctrlY, 0.01 * S - L.ctrlD * 0.5 - 0.002 * S);
  animGroup.add(rearIOPlate);
  mountSurfaceDecal('dj_rear_io_labels', rearIOPlate, matRearIO, [L.ctrlW * 0.50, L.ctrlH * 0.42], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const xlrGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]], 8);
  for (const [ji, jx] of [-0.14 * S, -0.09 * S, 0.09 * S, 0.14 * S].entries()) {
    const jack = makeMesh(`dj_rear_xlr_${ji + 1}`, xlrGeo, matMetal);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.ctrlY, 0.01 * S - L.ctrlD * 0.5 - 0.008 * S);
    animGroup.add(jack);
  }
  xlrGeo.dispose();

  // --- 4. Twin Spinning Jog Wheels (jog_l_pivot & jog_r_pivot) ---
  const jogSeg = lodSeg(20, 14);
  const jogRimGeo = makeLatheProfile([
    [0, 0], [L.rJog * 1.02, 0], [L.rJog * 1.02, 0.016 * S],
    [L.rJog * 0.96, 0.024 * S], [L.rJog * 0.86, 0.026 * S], [0, 0.026 * S]
  ], jogSeg);
  const jogDiscGeo = makeLatheProfile([
    [0, 0], [L.rJog * 0.86, 0], [L.rJog * 0.84, 0.010 * S], [0, 0.010 * S]
  ], jogSeg);
  const jogRingGeo = new THREE.TorusGeometry(L.rJog * 0.99, 0.0055 * S, 8, jogSeg);
  const padGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const btnGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 10);
  const tempoSlotGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.115 * S, 0.003 * S, 1, 2.4);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const deckX = sgn * L.jogOffsetX;

    const jogPivot = markNamedPart(mountPivotAtLocal(`jog_${tag}_pivot`, animGroup, [deckX, L.ctrlTopY, L.jogCenterZ], {
      role: 'turntable_platter',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
    }));

    const jogRim = makeMesh(`dj_jog_rim_${tag}`, jogRimGeo, matRubber);
    jogRim.position.set(0, -0.004 * S, 0);
    const jogDisc = markNamedPart(makeMesh(`dj_jog_platter_${tag}`, jogDiscGeo, matMetal));
    jogDisc.position.set(0, 0.020 * S, 0);
    const jogRing = makeMesh(`dj_jog_led_ring_${tag}`, jogRingGeo, sgn > 0 ? matGlowA : matGlowB, false);
    jogRing.rotation.x = Math.PI * 0.5;
    jogRing.position.set(0, 0.014 * S, 0);
    jogPivot.add(jogRim, jogDisc, jogRing);

    mountSurfaceDecal(`dj_jog_dial_${tag}`, jogDisc, matJogDial, [L.rJog * 1.12, L.rJog * 1.12], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: jogPivot
    });

    // 2x4 Backlit Performance Pads in front of each jog wheel
    const padBaseZ = L.jogCenterZ + L.rJog + 0.032 * S;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const px = deckX + (col - 1.5) * 0.036 * S;
        const pz = padBaseZ + row * 0.032 * S;
        const pMat = (row + col) % 2 === 0 ? matGlowA : matGlowB;
        const pad = makeMesh(`dj_pad_${tag}_${row}_${col}`, padGeo, pMat, false);
        pad.position.set(px, L.ctrlTopY + 0.004 * S, pz);
        animGroup.add(pad);
      }
    }

    // Play & Cue Transport Buttons
    const cueBtn = makeMesh(`dj_btn_cue_${tag}`, btnGeo, matGlowB, false);
    cueBtn.position.set(deckX + sgn * (L.rJog * 0.88), L.ctrlTopY + 0.002 * S, padBaseZ - 0.006 * S);
    const playBtn = makeMesh(`dj_btn_play_${tag}`, btnGeo, matGlowA, false);
    playBtn.position.set(deckX + sgn * (L.rJog * 0.88), L.ctrlTopY + 0.002 * S, padBaseZ + 0.032 * S);
    animGroup.add(cueBtn, playBtn);

    // Tempo Pitch Fader on outer deck wing
    const tempoX = deckX + sgn * (L.rJog + 0.044 * S);
    const tempoSlot = makeMesh(`dj_tempo_slot_${tag}`, tempoSlotGeo, matDarkMetal);
    tempoSlot.position.set(tempoX, L.ctrlTopY + 0.002 * S, L.jogCenterZ - 0.015 * S);
    const tempoCap = makeMesh(`dj_tempo_cap_${tag}`, faderCapGeo, matMetal);
    tempoCap.position.set(tempoX, L.ctrlTopY + 0.010 * S, L.jogCenterZ - 0.015 * S + sgn * 0.016 * S);
    animGroup.add(tempoSlot, tempoCap);
  }
  jogRimGeo.dispose(); jogDiscGeo.dispose(); jogRingGeo.dispose();
  padGeo.dispose(); btnGeo.dispose(); tempoSlotGeo.dispose();

  // --- 5. Center 4-Channel Mixer Section, OLED Waveform Display & Crossfader ---
  const mixerW = L.ctrlW * 0.26;
  const mixerPlate = markNamedPart(makeMesh(
    'dj_mixer_faceplate',
    makeRoundedBox(mixerW, 0.010 * S, L.ctrlD * 0.88, 0.004 * S, 1, 2.5),
    matDarkMetal
  ));
  mixerPlate.position.set(0, L.ctrlTopY + 0.003 * S, 0.01 * S);
  animGroup.add(mixerPlate);

  // Top-center OLED Waveform Screen + Protective FrontSide Glass
  const oledW = mixerW * 0.86;
  const oledD = 0.072 * S;
  const oledZ = -L.ctrlD * 0.30;
  const oledBezel = markNamedPart(makeMesh(
    'dj_oled_bezel',
    makeRoundedBox(oledW + 0.014 * S, 0.016 * S, oledD + 0.012 * S, 0.005 * S, 1, 2.5),
    matChassis
  ));
  oledBezel.position.set(0, L.ctrlTopY + 0.010 * S, oledZ);
  animGroup.add(oledBezel);
  mountSurfaceDecal('dj_oled_waveform', oledBezel, matOledScreen, [oledW, oledD], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });
  const oledGlass = makeMesh(
    'dj_oled_glass',
    makeRoundedBox(oledW, 0.003 * S, oledD, 0.001 * S, 1, 2.4),
    matGlass, false
  );
  oledGlass.position.set(0, L.ctrlTopY + 0.024 * S, oledZ);
  animGroup.add(oledGlass);

  // Rotary EQ Knobs (2 columns x 3 rows) + Dual VU Meter LED Bars
  const rKnob = 0.0125 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob, 0.016 * S], [rKnob * 0.84, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const knobCapGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.72, 0], [rKnob * 0.72, 0.004 * S], [0, 0.004 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const colTag = sgn > 0 ? 'l' : 'r';
    const kx = sgn * (mixerW * 0.30);
    for (let r = 0; r < 3; r++) {
      const kz = -0.068 * S + r * 0.044 * S;
      const knob = makeMesh(`dj_eq_knob_${colTag}_${r + 1}`, knobGeo, matRubber);
      knob.position.set(kx, L.ctrlTopY + 0.008 * S, kz);
      const cap = makeMesh(`dj_eq_cap_${colTag}_${r + 1}`, knobCapGeo, matMetal);
      cap.position.set(kx, L.ctrlTopY + 0.029 * S, kz);
      animGroup.add(knob, cap);
    }

    // Channel Volume Fader
    const fz = 0.095 * S;
    const chSlot = makeMesh(`dj_ch_slot_${colTag}`, makeRoundedBox(0.012 * S, 0.006 * S, 0.088 * S, 0.002 * S, 1, 2.4), matRubber);
    chSlot.position.set(kx, L.ctrlTopY + 0.008 * S, fz);
    const chCap = makeMesh(`dj_ch_fader_${colTag}`, faderCapGeo, matMetal);
    chCap.position.set(kx, L.ctrlTopY + 0.016 * S, fz - 0.012 * S * sgn);
    animGroup.add(chSlot, chCap);

    // VU Meter LED Strip
    const vuBar = makeMesh(`dj_vu_meter_${colTag}`, makeRoundedBox(0.010 * S, 0.006 * S, 0.095 * S, 0.002 * S, 1, 2.4), sgn > 0 ? matGlowA : matGlowB, false);
    vuBar.position.set(sgn * 0.016 * S, L.ctrlTopY + 0.009 * S, -0.024 * S);
    animGroup.add(vuBar);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  // Articulated Crossfader (prismatic_slide along X)
  const cfZ = L.ctrlD * 0.38;
  const cfSlot = makeMesh('dj_crossfader_slot', makeRoundedBox(0.125 * S, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.4), matRubber);
  cfSlot.position.set(0, L.ctrlTopY + 0.008 * S, cfZ);
  animGroup.add(cfSlot);

  const crossfaderPivot = markNamedPart(mountPivotAtLocal('crossfader_pivot', animGroup, [0, L.ctrlTopY + 0.016 * S, cfZ], {
    role: 'crossfader_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.crossfaderStroke, L.crossfaderStroke] }
  }));
  const cfCap = markNamedPart(makeMesh('dj_crossfader_cap', faderCapGeo, matMetal));
  cfCap.rotation.y = Math.PI * 0.5;
  crossfaderPivot.add(cfCap);
  faderCapGeo.dispose();

  // --- 6. Optional Rear Laptop Riser & Twin Stage Monitor Pods (Structure Knob) ---
  const riserTopY = L.deskH + 0.25 * S;
  const riserZ = -L.deskD * 0.34;
  if (hasLaptopRiser) {
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const postX = sx * 0.13 * S;
      const foot = makeMesh(`dj_riser_foot_${sTag}`, makeRoundedBox(0.044 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, 2.4), matDarkMetal);
      foot.position.set(postX, L.deskH + 0.004 * S, riserZ);
      animGroup.add(foot);
      makeStrutBetween(
        `dj_riser_post_${sTag}`,
        [postX, L.deskH + 0.006 * S, riserZ - 0.02 * S],
        [postX, riserTopY, riserZ + 0.02 * S],
        0.012 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const tray = markNamedPart(makeMesh(
      'dj_laptop_tray',
      makeRoundedBox(0.36 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.5),
      matDarkMetal
    ));
    tray.position.set(0, riserTopY, riserZ + 0.02 * S);
    tray.rotation.x = 0.22;
    animGroup.add(tray);

    const laptopBase = markNamedPart(makeMesh(
      'dj_laptop_base',
      bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.014 * S, 0.21 * S, 0.005 * S, 1, 2.5)),
      matMetal
    ));
    laptopBase.position.set(0, riserTopY + 0.014 * S, riserZ + 0.022 * S);
    laptopBase.rotation.x = 0.22;
    animGroup.add(laptopBase);

    const laptopLid = markNamedPart(makeMesh(
      'dj_laptop_lid',
      bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.205 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
      matMetal
    ));
    laptopLid.position.set(0, riserTopY + 0.112 * S, riserZ - 0.095 * S);
    laptopLid.rotation.x = -0.14;
    animGroup.add(laptopLid);

    mountSurfaceDecal('dj_laptop_screen', laptopLid, matOledScreen, [0.29 * S, 0.175 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const lidBadge = makeMesh('dj_laptop_rear_badge', makeRoundedBox(0.036 * S, 0.036 * S, 0.006 * S, 0.003 * S, 1, 2.4), matGlowA, false);
    lidBadge.position.set(0, riserTopY + 0.115 * S, riserZ - 0.102 * S);
    lidBadge.rotation.x = -0.14;
    animGroup.add(lidBadge);

    // Twin Compact Stage Monitor Speakers on Rear Wings
    const wooferGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const tweeterGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.015 * S, 0.008 * S], [0, 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const mx = sx * (L.deskW * 0.42);
      const mz = -L.deskD * 0.34;
      makeStrutBetween(
        `dj_mon_stand_${sTag}`,
        [mx, L.deskH - 0.006 * S, mz],
        [mx, L.deskH + 0.16 * S, mz],
        0.014 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S }
      );
      const monBox = markNamedPart(makeMesh(
        `dj_stage_monitor_${sTag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.21 * S, 0.155 * S, 0.012 * S, 2, 2.5)),
        matBooth
      ));
      monBox.position.set(mx, L.deskH + 0.25 * S, mz);
      monBox.rotation.y = -sx * 0.26;
      const woofer = makeMesh(`dj_mon_woofer_${sTag}`, wooferGeo, matRubber);
      woofer.rotation.x = Math.PI * 0.5;
      woofer.position.set(0, -0.036 * S, 0.074 * S);
      const tweeter = makeMesh(`dj_mon_tweeter_${sTag}`, tweeterGeo, matMetal);
      tweeter.rotation.x = Math.PI * 0.5;
      tweeter.position.set(0, 0.048 * S, 0.075 * S);
      const monLed = makeMesh(`dj_mon_led_${sTag}`, makeRoundedBox(0.016 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlowA, false);
      monLed.position.set(0, 0.082 * S, 0.077 * S);
      monBox.add(woofer, tweeter, monLed);
      animGroup.add(monBox);
    }
    wooferGeo.dispose();
    tweeterGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [0, hasLaptopRiser ? riserTopY + 0.02 * S : L.deskH, riserZ], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_dj_booth_main',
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