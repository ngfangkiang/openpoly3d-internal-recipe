// Asset: karaoke_monitor_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Stylized KTV rolling karaoke monitor stand with articulated tilt display, sliding remote tray, and twin mic cradles.

export const meta = {
  id: 'karaoke_monitor_stand',
  name: 'Karaoke Monitor Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_monitor', 'karaoke_display', 'mic_dock', 'customizable_colorway'],
  sceneTags: ['karaoke', 'monitor', 'stand', 'music_stage', 'stage', 'audio', 'neon', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of mid-column control shelf for tablets, songbooks, or small drinks',
    interior_socket: 'Inside sliding accessory tray for KTV remotes or wireless receivers',
    monitor_slot: 'Front-center anchor on the articulated monitor screen head',
    slot_1: 'Left microphone cradle dock for handheld wireless microphone',
    slot_2: 'Right microphone cradle dock for handheld wireless microphone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_club',
      options: ['neon_club', 'retro_chrome', 'velvet_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasMicCradles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Neon Club KTV Stand',
      values: { colorway: 'neon_club', accentColor: '', standHeight: 1.36, hasMicCradles: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Monitor',
      values: { colorway: 'retro_chrome', accentColor: '', standHeight: 1.10, hasMicCradles: false, openAmount: 0.15, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand VIP Lounge Stand',
      values: { colorway: 'velvet_gold', accentColor: '', standHeight: 1.65, hasMicCradles: true, openAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon Karaoke',
      values: { colorway: 'neon_club', accentColor: '#FF3B6B', standHeight: 1.40, hasMicCradles: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Clean Stage Display',
      values: { colorway: 'retro_chrome', accentColor: '#00E5FF', standHeight: 1.50, hasMicCradles: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_wireless_microphone',
    'karaoke_disco_ball_light',
    'velvet_lounge_barstool',
    'dj_mixer_console_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_club', 'retro_chrome', 'velvet_gold'], 'neon_club');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.10, 1.65, 1.36);
  const hasMicCradles = options.hasMicCradles !== undefined ? Boolean(options.hasMicCradles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasMicCradles, openAmount, nightMode, scale: scaleVal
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
    neon_club:    { body: '#2B3140', trim: '#1F232C', metal: '#B8C4D0', darkMetal: '#394150', speaker: '#252A36', glow: '#00E5FF', glowAlt: '#FF3B6B' },
    retro_chrome: { body: '#D9DDE4', trim: '#3A414A', metal: '#C6D2DE', darkMetal: '#525964', speaker: '#404754', glow: '#FF9E2C', glowAlt: '#00E5FF' },
    velvet_gold:  { body: '#4A2032', trim: '#291720', metal: '#D4A24C', darkMetal: '#463832', speaker: '#331A26', glow: '#FFCA3A', glowAlt: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_club;
  const glowHex = resolveHex(accentColor, pal.glow);
  const glowAltHex = pal.glowAlt;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const S = scaleVal;
  const totalH = standHeight * S;
  const rWheel = 0.024 * S;
  const casterClearH = 0.056 * S;
  const baseW = 0.56 * S;
  const baseD = 0.48 * S;
  const baseH = 0.072 * S;
  const mastZ = -0.045 * S;
  const lowerMastTopY = Math.min(totalH * 0.62, 0.86 * S);
  const shelfY = Math.min(totalH * 0.56, 0.78 * S);
  const shelfW = 0.44 * S;
  const shelfD = 0.28 * S;
  const shelfThick = 0.036 * S;
  const shelfZ = 0.085 * S;
  const trayW = 0.30 * S;
  const trayH = 0.054 * S;
  const trayD = 0.21 * S;
  const trayStroke = 0.14 * S;
  const monW = 0.64 * S;
  const monH = 0.40 * S;
  const monD = 0.082 * S;
  const monRecess = 0.024 * S;
  const headPivotY = totalH - monH * 0.45;
  const headPivotZ = mastZ + 0.095 * S;
  const monCenterZ = monD * 0.5 + 0.016 * S;

  const L = strictLayout({
    S, totalH, rWheel, casterClearH, baseW, baseD, baseH, mastZ,
    lowerMastTopY, shelfY, shelfW, shelfD, shelfThick, shelfZ,
    trayW, trayH, trayD, trayStroke, monW, monH, monD, monRecess,
    headPivotY, headPivotZ, monCenterZ
  });

  const matBody = makeMat('mat_ktv_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_ktv_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ktv_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_ktv_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matSpeaker = makeMat('mat_ktv_speaker', 'cloth_accent', {
    color: pal.speaker, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_ktv_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ktv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlowAlt = makeMat('mat_ktv_glow_alt', 'emissive_core', {
    color: glowAltHex, roughness: 0.16, metalness: 0.08,
    emissive: glowAltHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowAltHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowAltHex, nightEmissiveIntensity: 1.35
  });

  const matScreenDecal = makeCanvasDecal('mat_ktv_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#101935');
    grad.addColorStop(0.55, '#1B1642');
    grad.addColorStop(1, '#0C1226');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.fillRect(16, 14, w - 32, 34);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 14, w - 32, 34);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('KTV LIVE  #042', 28, 37, 220);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SCORE 98', w - 28, 37, 150);

    const eqHeights = [26, 46, 62, 38, 72, 54, 80, 48, 66, 36, 58, 74, 42, 50, 30, 64, 44, 32];
    const barW = 18;
    const startX = 32;
    for (let i = 0; i < eqHeights.length; i++) {
      const bh = eqHeights[i];
      const bx = startX + i * 25;
      const by = 142 - bh;
      ctx2d.fillStyle = i % 3 === 0 ? '#FF3B6B' : (i % 2 === 0 ? '#00E5FF' : '#9B6BFF');
      ctx2d.fillRect(bx, by, barW, bh);
    }

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx2d.fillRect(24, 156, w - 48, 44);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SING IT LOUD TONIGHT', w * 0.5, 186, w - 68);

    ctx2d.fillStyle = '#A8C7FA';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('NEXT: STARLIGHT ENCORE  •  KEY +0', w * 0.5, 228, w - 68);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.04,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.92 : 0.24,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_club;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ktv_body) matByName.mat_ktv_body.color.set(p.body);
    if (matByName.mat_ktv_trim) matByName.mat_ktv_trim.color.set(p.trim);
    if (matByName.mat_ktv_metal) matByName.mat_ktv_metal.color.set(p.metal);
    if (matByName.mat_ktv_dark_metal) matByName.mat_ktv_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_ktv_speaker) matByName.mat_ktv_speaker.color.set(p.speaker);
    if (matByName.mat_ktv_glow) {
      matByName.mat_ktv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ktv_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_ktv_glow, gHex, 1.45);
    }
    if (matByName.mat_ktv_glow_alt) {
      matByName.mat_ktv_glow_alt.color.set(p.glowAlt);
      setDayEmissive(matByName.mat_ktv_glow_alt, p.glowAlt, 0.22);
      setNightEmissive(matByName.mat_ktv_glow_alt, p.glowAlt, 1.35);
    }
    if (matByName.mat_ktv_screen_decal) {
      setDayEmissive(matByName.mat_ktv_screen_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_ktv_screen_decal, '#FFFFFF', 0.92);
    }
  });

  // 1. Weighted Rolling Base & 4 Swivel Casters
  const baseGroup = [];
  const basePlinth = markNamedPart(makeMesh(
    'stand_base_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, { segments: 2, smoothness: sm, taper: 0.92 })),
    matBody
  ));
  basePlinth.position.set(0, L.casterClearH + L.baseH * 0.5, 0);
  animGroup.add(basePlinth);
  baseGroup.push(basePlinth);

  const baseBumper = makeMesh(
    'stand_base_bumper',
    makeRoundedBox(L.baseW + 0.016 * S, 0.022 * S, L.baseD + 0.016 * S, 0.010 * S, { segments: 2, smoothness: sm }),
    matTrim
  );
  baseBumper.position.set(0, L.casterClearH + 0.018 * S, 0);
  animGroup.add(baseBumper);
  baseGroup.push(baseBumper);

  const baseGlowStrip = makeMesh(
    'stand_base_glow_strip',
    makeRoundedBox(L.baseW * 0.62, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  baseGlowStrip.position.set(0, L.casterClearH + L.baseH * 0.52, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(baseGlowStrip);

  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  const casterWheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWheel * 0.85, -0.014 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const casterHubGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.48, -0.016 * S], [L.rWheel * 0.48, 0.016 * S], [0, 0.016 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - 0.078 * S);
      const cz = sz * (L.baseD * 0.5 - 0.072 * S);

      const fork = makeMesh(`caster_fork_${tag}`, casterForkGeo, matDarkMetal);
      fork.position.set(cx, L.rWheel + 0.022 * S, cz);

      const wheel = makeMesh(`caster_wheel_${tag}`, casterWheelGeo, matTrim);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);

      const hub = makeMesh(`caster_hub_${tag}`, casterHubGeo, matMetal);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);

      animGroup.add(fork, wheel, hub);
      baseGroup.push(fork, wheel);
    }
  }
  casterForkGeo.dispose();
  casterWheelGeo.dispose();
  casterHubGeo.dispose();

  // 2. Central Telescoping Mast, Collar Clamp & Rear Cable Spine
  const columnNodes = [];
  const baseFlangeGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.090 * S, 0.022 * S], [0.068 * S, 0.054 * S], [0, 0.054 * S]
  ], 16);
  const baseFlange = markNamedPart(makeMesh('mast_base_flange', baseFlangeGeo, matDarkMetal));
  baseFlange.position.set(0, L.casterClearH + L.baseH - 0.008 * S, L.mastZ);
  animGroup.add(baseFlange);
  baseFlangeGeo.dispose();

  const lowerMastH = Math.max(0.22 * S, L.lowerMastTopY - (L.casterClearH + L.baseH) + 0.02 * S);
  const lowerMast = markNamedPart(makeMesh(
    'mast_lower_sleeve',
    bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, lowerMastH, 0.088 * S, 0.018 * S, { segments: 2, smoothness: sm })),
    matBody
  ));
  lowerMast.position.set(0, L.lowerMastTopY - lowerMastH * 0.5, L.mastZ);
  animGroup.add(lowerMast);
  columnNodes.push(lowerMast);

  const clampCollar = markNamedPart(makeMesh(
    'mast_height_clamp',
    bakeConvexEdgeHighlight(makeRoundedBox(0.114 * S, 0.058 * S, 0.106 * S, 0.014 * S, { segments: 2, smoothness: sm })),
    matDarkMetal
  ));
  clampCollar.position.set(0, L.lowerMastTopY, L.mastZ);
  animGroup.add(clampCollar);

  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.020 * S], [0.026 * S, 0.024 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const clampKnob = makeMesh('mast_clamp_knob', knobGeo, matMetal);
  clampKnob.rotation.x = -Math.PI * 0.5;
  clampKnob.position.set(0, L.lowerMastTopY, L.mastZ - 0.048 * S);
  animGroup.add(clampKnob);
  knobGeo.dispose();

  const upperPostBotY = L.lowerMastTopY - 0.03 * S;
  const upperPostH = Math.max(0.16 * S, L.headPivotY - upperPostBotY + 0.012 * S);
  const upperPost = markNamedPart(makeMesh(
    'mast_upper_post',
    makeRoundedBox(0.064 * S, upperPostH, 0.062 * S, 0.014 * S, { segments: 2, smoothness: sm }),
    matMetal
  ));
  upperPost.position.set(0, upperPostBotY + upperPostH * 0.5, L.mastZ);
  animGroup.add(upperPost);
  columnNodes.push(upperPost);

  // Rear cable routing channel, clips & coiled power/audio line (back_34 detail)
  const cableChannelH = lowerMastH * 0.78;
  const cableChannel = markNamedPart(makeMesh(
    'mast_rear_cable_channel',
    makeRecessedPanel(0.048 * S, cableChannelH, 0.026 * S, 0.009 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }),
    matDarkMetal
  ));
  cableChannel.position.set(0, L.lowerMastTopY - lowerMastH * 0.52, L.mastZ - 0.046 * S);
  animGroup.add(cableChannel);

  const clipGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.5);
  for (let ci = 0; ci < 3; ci++) {
    const cy = L.casterClearH + L.baseH + 0.12 * S + ci * (cableChannelH * 0.34);
    const clip = makeMesh(`mast_cable_clip_${ci + 1}`, clipGeo, matTrim);
    clip.position.set(0, cy, L.mastZ - 0.054 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const cablePts = [
    [0.016 * S, L.headPivotY - 0.04 * S, L.mastZ - 0.022 * S],
    [0.032 * S, L.lowerMastTopY + 0.08 * S, L.mastZ - 0.068 * S],
    [0.008 * S, L.lowerMastTopY - 0.06 * S, L.mastZ - 0.062 * S],
    [0.004 * S, L.casterClearH + L.baseH + 0.08 * S, L.mastZ - 0.058 * S],
    [0.002 * S, L.casterClearH + L.baseH - 0.004 * S, L.mastZ - 0.042 * S]
  ];
  const cableMesh = makeMesh('mast_rear_power_cable', makeTaperedTube(cablePts, 0.008 * S, 16, 8), matTrim);
  animGroup.add(cableMesh);

  // 3. Mid-Column Ergonomic Control Shelf & Prismatic Sliding Accessory Tray
  const shelfDeck = markNamedPart(makeMesh(
    'control_shelf_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.012 * S, { segments: 2, smoothness: sm })),
    matBody
  ));
  shelfDeck.position.set(0, L.shelfY, L.shelfZ);
  animGroup.add(shelfDeck);
  columnNodes.push(shelfDeck);

  const shelfPad = makeMesh(
    'control_shelf_mat',
    makeRoundedBox(L.shelfW - 0.048 * S, 0.008 * S, L.shelfD - 0.062 * S, 0.004 * S, 1, 2.5),
    matTrim
  );
  shelfPad.position.set(0, L.shelfY + L.shelfThick * 0.5 + 0.003 * S, L.shelfZ - 0.006 * S);
  animGroup.add(shelfPad);

  const shelfLedBar = makeMesh(
    'control_shelf_led_bar',
    makeRoundedBox(L.shelfW * 0.44, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5),
    matGlowAlt,
    false
  );
  shelfLedBar.position.set(-L.shelfW * 0.14, L.shelfY, L.shelfZ + L.shelfD * 0.5 + 0.004 * S);
  animGroup.add(shelfLedBar);

  const dialGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  for (let di = 0; di < 3; di++) {
    const dial = makeMesh(`shelf_audio_dial_${di + 1}`, dialGeo, di === 0 ? matMetal : matDarkMetal);
    dial.position.set(L.shelfW * 0.18 + di * 0.040 * S, L.shelfY + L.shelfThick * 0.5 - 0.002 * S, L.shelfZ + L.shelfD * 0.5 - 0.028 * S);
    animGroup.add(dial);
  }
  dialGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `shelf_gusset_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.032 * S, L.shelfY - 0.14 * S, L.mastZ + 0.025 * S],
      [sgn * (L.shelfW * 0.34), L.shelfY - L.shelfThick * 0.45, L.shelfZ + L.shelfD * 0.28],
      0.012 * S,
      matDarkMetal,
      { parent: animGroup, embed: 0.014 * S }
    );
  }

  const trayPivotY = L.shelfY - L.shelfThick * 0.5 - L.trayH * 0.5 - 0.008 * S;
  const trayPivotZ = L.shelfZ + L.shelfD * 0.5 - 0.016 * S;
  const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, trayPivotY, trayPivotZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBox = markNamedPart(makeMesh(
    'accessory_tray_box',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }),
    matDarkMetal
  ));
  trayBox.position.set(0, 0, -L.trayD * 0.5);

  const trayFront = makeMesh(
    'accessory_tray_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.014 * S, L.trayH + 0.008 * S, 0.018 * S, 0.006 * S, 2, sm)),
    matBody
  );
  trayFront.position.set(0, 0, 0.006 * S);

  const trayPull = makeMesh(
    'accessory_tray_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6)),
    matMetal
  );
  trayPull.position.set(0, 0, 0.020 * S);

  const remoteBody = makeMesh(
    'ktv_remote_body',
    makeRoundedBox(0.058 * S, 0.016 * S, 0.132 * S, 0.006 * S, 1, 2.5),
    matTrim
  );
  remoteBody.position.set(0.03 * S, -0.006 * S, -L.trayD * 0.5);
  remoteBody.rotation.y = 0.14;

  const remotePad = makeMesh(
    'ktv_remote_button_pad',
    makeRoundedBox(0.040 * S, 0.006 * S, 0.044 * S, 0.002 * S, 1, 2.5),
    matGlow,
    false
  );
  remotePad.position.set(0.03 * S, 0.003 * S, -L.trayD * 0.5 + 0.026 * S);
  remotePad.rotation.y = 0.14;

  trayOffset.add(trayBox, trayFront, trayPull, remoteBody, remotePad);

  // 4. VESA Neck Bridge & Articulated Monitor Head (screen_tilt_pivot)
  makeStrutBetween(
    'vesa_neck_bridge',
    [0, L.headPivotY, L.mastZ],
    [0, L.headPivotY, L.headPivotZ + 0.010 * S],
    0.026 * S,
    matDarkMetal,
    { parent: animGroup, embed: 0.015 * S }
  );

  const vesaKnuckle = markNamedPart(makeMesh(
    'vesa_tilt_knuckle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, sm)),
    matDarkMetal
  ));
  vesaKnuckle.position.set(0, L.headPivotY, L.headPivotZ - 0.020 * S);
  animGroup.add(vesaKnuckle);

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', animGroup, [0, L.headPivotY, L.headPivotZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] },
    defaultOpenRatio: openAmount
  }));
  const screenOffset = makeOffsetGroup(screenPivot, 'screen_tilt_offset', {
    rot: [-(0.08 + openAmount * 0.34), 0, 0]
  });

  const monBody = markNamedPart(makeMesh(
    'monitor_bezel_chassis',
    makeRecessedPanel(L.monW, L.monH, L.monD, 0.036 * S, L.monRecess, 0.014 * S, { upAxis: '+z' }),
    matBody
  ));
  monBody.position.set(0, 0, L.monCenterZ);
  screenOffset.add(monBody);

  mountSurfaceDecal(
    'monitor_lyric_screen',
    monBody,
    matScreenDecal,
    [L.monW - 0.084 * S, L.monH - 0.084 * S],
    {
      face: '+z',
      insideRecess: true,
      recessDepth: L.monRecess - 0.002 * S,
      surfaceOffset: 0.003 * S,
      parent: screenOffset
    }
  );

  const monGlass = makeMesh(
    'monitor_protective_glass',
    makeRoundedBox(L.monW - 0.078 * S, L.monH - 0.078 * S, 0.006 * S, 0.002 * S, 1, 2.5),
    matGlass,
    false
  );
  monGlass.position.set(0, 0, L.monCenterZ + L.monD * 0.5 - 0.008 * S);
  screenOffset.add(monGlass);

  const topAccent = makeMesh(
    'monitor_neon_top_bar',
    makeRoundedBox(L.monW * 0.68, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  topAccent.position.set(0, L.monH * 0.5 + 0.005 * S, L.monCenterZ + 0.006 * S);

  const botAccent = makeMesh(
    'monitor_neon_bot_bar',
    makeRoundedBox(L.monW * 0.42, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5),
    matGlowAlt,
    false
  );
  botAccent.position.set(0, -L.monH * 0.5 - 0.004 * S, L.monCenterZ + 0.010 * S);
  screenOffset.add(topAccent, botAccent);

  // Twin side monitor speakers
  const spkPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.monH * 0.72, L.monD * 0.86, 0.014 * S, { segments: 2, smoothness: sm }));
  const spkGrilleGeo = makeRoundedBox(0.044 * S, L.monH * 0.60, 0.012 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const spkX = sgn * (L.monW * 0.5 + 0.024 * S);
    const spkPod = markNamedPart(makeMesh(`monitor_speaker_${tag}`, spkPodGeo, matDarkMetal));
    spkPod.position.set(spkX, 0, L.monCenterZ - 0.004 * S);

    const spkGrille = makeMesh(`monitor_speaker_grille_${tag}`, spkGrilleGeo, matSpeaker);
    spkGrille.position.set(spkX, 0, L.monCenterZ + L.monD * 0.43);
    screenOffset.add(spkPod, spkGrille);
  }
  spkPodGeo.dispose();
  spkGrilleGeo.dispose();

  // Rear VESA plate, cooling louvers & grab handle (back_34 detail)
  const vesaPlate = makeMesh(
    'monitor_rear_vesa_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.6)),
    matDarkMetal
  );
  vesaPlate.position.set(0, 0, L.monCenterZ - L.monD * 0.5 - 0.006 * S);
  screenOffset.add(vesaPlate);

  const louverGeo = makeRoundedBox(0.16 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    for (let li = 0; li < 3; li++) {
      const louver = makeMesh(`monitor_rear_louver_${sgn > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matTrim);
      louver.position.set(sgn * (L.monW * 0.28), 0.065 * S - li * 0.032 * S, L.monCenterZ - L.monD * 0.5 - 0.004 * S);
      screenOffset.add(louver);
    }
  }
  louverGeo.dispose();

  const handlePts = [
    [-0.12 * S, L.monH * 0.34, L.monCenterZ - L.monD * 0.5 + 0.008 * S],
    [-0.10 * S, L.monH * 0.34, L.monCenterZ - L.monD * 0.5 - 0.044 * S],
    [0.10 * S, L.monH * 0.34, L.monCenterZ - L.monD * 0.5 - 0.044 * S],
    [0.12 * S, L.monH * 0.34, L.monCenterZ - L.monD * 0.5 + 0.008 * S]
  ];
  const rearHandle = markNamedPart(makeMesh('monitor_rear_grab_handle', makeTaperedTube(handlePts, 0.011 * S, 14, 8), matMetal));
  screenOffset.add(rearHandle);

  // 5. Optional Side Microphone Cradles & Docked Wireless Mics (Structure Knob)
  if (hasMicCradles) {
    const micCollarY = L.headPivotY - L.monH * 0.5 - 0.075 * S;
    const micCollar = markNamedPart(makeMesh(
      'mic_mount_collar',
      bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.046 * S, 0.088 * S, 0.012 * S, 2, sm)),
      matDarkMetal
    ));
    micCollar.position.set(0, micCollarY, L.mastZ);
    animGroup.add(micCollar);

    const cradlePts = [
      [-0.028 * S, 0.026 * S], [-0.018 * S, 0.026 * S], [-0.016 * S, -0.008 * S],
      [0.016 * S, -0.008 * S], [0.018 * S, 0.026 * S], [0.028 * S, 0.026 * S],
      [0.026 * S, -0.022 * S], [-0.026 * S, -0.022 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.026 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const micBodyGeo = makeLatheProfile([
      [0, -0.105 * S], [0.013 * S, -0.105 * S], [0.016 * S, -0.045 * S],
      [0.021 * S, 0.045 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const micHeadGeo = makeLatheProfile([
      [0, 0.048 * S], [0.022 * S, 0.058 * S], [0.029 * S, 0.082 * S],
      [0.025 * S, 0.104 * S], [0.012 * S, 0.114 * S], [0, 0.116 * S]
    ], 14);
    const micRingGeo = new THREE.TorusGeometry(0.021 * S, 0.0045 * S, 8, 16);

    for (const [mIdx, sgn] of [[1, 1], [2, -1]]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const armEndX = sgn * (L.monW * 0.5 + 0.055 * S);
      const armEndY = micCollarY + 0.042 * S;
      const armEndZ = L.mastZ + 0.068 * S;

      makeStrutBetween(
        `mic_arm_${tag}`,
        [sgn * 0.036 * S, micCollarY, L.mastZ],
        [armEndX, armEndY, armEndZ],
        0.010 * S,
        matMetal,
        { parent: animGroup, embed: 0.012 * S }
      );

      const cradle = markNamedPart(makeMesh(`mic_cradle_${tag}`, cradleGeo, matTrim));
      cradle.position.set(armEndX, armEndY, armEndZ);
      animGroup.add(cradle);

      const micTiltZ = -sgn * 0.08;
      const micTiltX = 0.06;

      const micBody = makeMesh(`docked_mic_body_${tag}`, micBodyGeo, matDarkMetal);
      micBody.position.set(armEndX, armEndY + 0.012 * S, armEndZ);
      micBody.rotation.set(micTiltX, 0, micTiltZ);

      const micHead = makeMesh(`docked_mic_head_${tag}`, micHeadGeo, matMetal);
      micHead.position.set(armEndX, armEndY + 0.012 * S, armEndZ);
      micHead.rotation.set(micTiltX, 0, micTiltZ);

      const micRing = makeMesh(`docked_mic_ring_${tag}`, micRingGeo, mIdx === 1 ? matGlow : matGlowAlt, false);
      micRing.rotation.set(Math.PI * 0.5 + micTiltX, 0, micTiltZ);
      micRing.position.set(armEndX - sgn * 0.004 * S, armEndY + 0.058 * S, armEndZ + 0.003 * S);

      animGroup.add(micBody, micHead, micRing);

      addSocket(`slot_${mIdx}`, animGroup, [armEndX, armEndY + 0.015 * S, armEndZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tool']
      });
    }
    cradleGeo.dispose();
    micBodyGeo.dispose();
    micHeadGeo.dispose();
    micRingGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.shelfY + L.shelfThick * 0.5 + 0.006 * S, L.shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', trayOffset, [0, -0.005 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', screenOffset, [0, 0, L.monCenterZ + L.monD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(columnNodes, {
    name: 'col_stand_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monBody, {
    name: 'col_monitor_head',
    type: 'box',
    parentNode: screenOffset,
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