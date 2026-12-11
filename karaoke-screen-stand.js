// Asset: karaoke_screen_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Mobile KTV display stand with articulated tilt head, soundbar, sliding tray & optional dual mic cradles.
// Rig: hinge_mechanism (drawer_tray_pivot prismatic_slide + screen_tilt_pivot rigid_pivot)

export const meta = {
  id: 'karaoke_screen_stand',
  name: 'Karaoke Screen Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_kiosk', 'tiltable_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['karaoke', 'ktv', 'music', 'stage', 'screen', 'stand', 'microphone', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Mid-height console shelf for drinks, songbooks, or small stage props',
    interior_socket: 'Inside sliding accessory tray for KTV remotes or wireless mic receivers',
    monitor_slot: 'Top center of screen bezel for clip-on lights or stage cameras'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_ktv',
      options: ['neon_ktv', 'retro_arcade', 'studio_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.25,
      max: 1.72,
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
      label: 'Neon KTV Stand',
      values: { colorway: 'neon_ktv', accentColor: '', standHeight: 1.48, hasMicCradles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lounge Stand',
      values: { colorway: 'studio_chrome', accentColor: '', standHeight: 1.25, hasMicCradles: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Stage Pro KTV Rig',
      values: { colorway: 'retro_arcade', accentColor: '', standHeight: 1.72, hasMicCradles: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight KTV Club',
      values: { colorway: 'neon_ktv', accentColor: '#FF3B6B', standHeight: 1.52, hasMicCradles: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Monitor Kiosk',
      values: { colorway: 'studio_chrome', accentColor: '#00E5FF', standHeight: 1.40, hasMicCradles: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wireless_karaoke_mic',
    'stage_floor_monitor',
    'disco_mirror_ball',
    'dj_mixer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_ktv', 'retro_arcade', 'studio_chrome'], 'neon_ktv');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.25, 1.72, 1.48);
  const hasMicCradles = options.hasMicCradles !== undefined ? Boolean(options.hasMicCradles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasMicCradles, openAmount, nightMode, scale: S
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
    neon_ktv:      { body: '#2B3040', frame: '#3A4254', metal: '#B8C4D0', rubber: '#22262E', grille: '#383E4C', accent: '#00E5FF', altGlow: '#FF3B6B' },
    retro_arcade:  { body: '#3C2A4D', frame: '#2E233A', metal: '#D4A24C', rubber: '#231D2B', grille: '#4A385C', accent: '#FF9E2C', altGlow: '#FF3B6B' },
    studio_chrome: { body: '#DCE3EC', frame: '#485262', metal: '#C6D1DC', rubber: '#2E333B', grille: '#4A5260', accent: '#2F6FD6', altGlow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_ktv;
  const accentHex = resolveHex(accentColor, pal.accent);

  const totalH = standHeight * S;
  const rWheel = 0.034 * S;
  const baseY = rWheel * 2 + 0.022 * S;
  const baseThick = 0.044 * S;
  const baseW = 0.68 * S;
  const baseD = 0.56 * S;
  const colZ = -0.08 * S;
  const colW = 0.11 * S;
  const colD = 0.082 * S;
  const shelfY = Math.min(0.80 * S, totalH * 0.54);
  const shelfW = 0.44 * S;
  const shelfD = 0.28 * S;
  const shelfH = 0.036 * S;
  const shelfZ = colZ + colD * 0.5 + shelfD * 0.5 - 0.014 * S;
  const trayW = 0.34 * S;
  const trayH = 0.068 * S;
  const trayD = 0.22 * S;
  const trayStroke = 0.18 * S;
  const scrW = 0.78 * S;
  const scrH = 0.46 * S;
  const scrD = 0.056 * S;
  const scrBorder = 0.034 * S;
  const scrInnerW = scrW - scrBorder * 2.15;
  const scrInnerH = scrH - scrBorder * 2.15;
  const vesaY = totalH - scrH * 0.5 - 0.045 * S;
  const screenMountZ = colZ + colD * 0.5 + 0.042 * S;

  const L = strictLayout({
    S, totalH, rWheel, baseY, baseThick, baseW, baseD,
    colZ, colW, colD, shelfY, shelfW, shelfD, shelfH, shelfZ,
    trayW, trayH, trayD, trayStroke,
    scrW, scrH, scrD, scrBorder, scrInnerW, scrInnerH,
    vesaY, screenMountZ, hasMicCradles: hasMicCradles ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matBody = makeMat('mat_ktv_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.28, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_ktv_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matMetal = makeMat('mat_ktv_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ktv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGrille = makeMat('mat_ktv_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_ktv_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matAccentGlow = makeMat('mat_ktv_glow', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matAltGlow = makeMat('mat_ktv_alt_glow', 'emissive_core', {
    color: pal.altGlow, roughness: 0.14, metalness: 0.08,
    emissive: pal.altGlow, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: pal.altGlow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.altGlow, nightEmissiveIntensity: 1.35
  });

  const matScreenDecal = makeCanvasDecal('mat_ktv_screen_ui', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#121832');
    bg.addColorStop(0.55, '#1D1840');
    bg.addColorStop(1, '#0F1324');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.14)';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NOW SINGING  •  STARLIGHT POP', 26, 37, w - 140);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(w - 102, 20, 76, 22);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('98 PTS', w - 64, 36, 68);

    const barColors = ['#00E5FF', '#00E5FF', '#FF9E2C', '#FF3B6B', '#00E5FF', '#FF9E2C', '#00E5FF'];
    const barY = [92, 80, 102, 74, 88, 98, 78];
    for (let i = 0; i < barColors.length; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(28 + i * 64, barY[i], 48, 12);
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SHINE ON STAGE TONIGHT', w * 0.5, 166, w - 44);

    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('FEEL THE RHYTHM IN THE LIGHTS', w * 0.5, 202, w - 60);

    ctx2d.fillStyle = '#2B3556';
    ctx2d.fillRect(28, h - 28, w - 56, 10);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(28, h - 28, (w - 56) * 0.64, 10);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.04,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_ktv;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ktv_body) matByName.mat_ktv_body.color.set(p.body);
    if (matByName.mat_ktv_frame) matByName.mat_ktv_frame.color.set(p.frame);
    if (matByName.mat_ktv_metal) matByName.mat_ktv_metal.color.set(p.metal);
    if (matByName.mat_ktv_rubber) matByName.mat_ktv_rubber.color.set(p.rubber);
    if (matByName.mat_ktv_grille) matByName.mat_ktv_grille.color.set(p.grille);
    if (matByName.mat_ktv_glow) {
      matByName.mat_ktv_glow.color.set(aHex);
      setDayEmissive(matByName.mat_ktv_glow, aHex, 0.22);
      setNightEmissive(matByName.mat_ktv_glow, aHex, 1.40);
    }
    if (matByName.mat_ktv_alt_glow) {
      matByName.mat_ktv_alt_glow.color.set(p.altGlow);
      setDayEmissive(matByName.mat_ktv_alt_glow, p.altGlow, 0.20);
      setNightEmissive(matByName.mat_ktv_alt_glow, p.altGlow, 1.35);
    }
    if (matByName.mat_ktv_screen_ui) {
      setDayEmissive(matByName.mat_ktv_screen_ui, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_ktv_screen_ui, '#FFFFFF', 1.10);
    }
  });

  // 1. Wheeled Rolling Base & Casters
  const baseHub = markNamedPart(makeMesh(
    'stand_base_hub',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, L.baseThick, L.baseD * 0.56, 0.014 * S, 2, smooth)),
    matBody
  ));
  baseHub.position.set(0, L.baseY, L.colZ + 0.03 * S);
  animGroup.add(baseHub);

  const legBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.baseThick * 0.84, L.baseD, 0.012 * S, 2, smooth));
  const bumperGeo = makeRoundedBox(0.082 * S, L.baseThick * 0.90, 0.044 * S, 0.010 * S, 1, 2.5);
  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel, -0.016 * S], [L.rWheel, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const yokeGeo = makeRoundedBox(0.048 * S, 0.046 * S, 0.044 * S, 0.008 * S, 1, 2.5);
  const stemGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.038 * S, 8);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const legX = sx * (L.baseW * 0.5 - 0.042 * S);
    const legBar = markNamedPart(makeMesh(`stand_base_leg_${sideTag}`, legBarGeo, matFrame));
    legBar.position.set(legX, L.baseY - 0.003 * S, 0);
    animGroup.add(legBar);

    makeStrutBetween(
      `stand_base_bridge_${sideTag}`,
      [sx * 0.08 * S, L.baseY - 0.002 * S, L.colZ + 0.03 * S],
      [legX, L.baseY - 0.003 * S, L.colZ + 0.03 * S],
      0.024 * S, matFrame, { parent: animGroup, embed: 0.016 * S }
    );

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.baseD * 0.5 - 0.055 * S);

      const bumper = makeMesh(`stand_bumper_${sideTag}_${fbTag}`, bumperGeo, matRubber);
      bumper.position.set(legX, L.baseY - 0.003 * S, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(bumper);

      const wheel = makeMesh(`stand_caster_wheel_${sideTag}_${fbTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(legX, L.rWheel, cz);
      animGroup.add(wheel);

      const yoke = makeMesh(`stand_caster_yoke_${sideTag}_${fbTag}`, yokeGeo, matMetal);
      yoke.position.set(legX, L.rWheel + 0.024 * S, cz);
      animGroup.add(yoke);

      const stem = makeMesh(`stand_caster_stem_${sideTag}_${fbTag}`, stemGeo, matMetal);
      stem.position.set(legX, L.baseY - L.baseThick * 0.5, cz);
      animGroup.add(stem);
    }
  }
  legBarGeo.dispose(); bumperGeo.dispose(); wheelGeo.dispose(); yokeGeo.dispose(); stemGeo.dispose();

  // 2. Central Mast, Twin Guide Rails & Rear Cable Spine
  const collarH = 0.064 * S;
  const collarGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.092 * S, 0.018 * S], [0.072 * S, collarH], [0, collarH]
  ], 14);
  const baseCollar = markNamedPart(makeMesh('stand_base_collar', collarGeo, matMetal));
  baseCollar.position.set(0, L.baseY + L.baseThick * 0.5 - 0.008 * S, L.colZ);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const colBotY = L.baseY + L.baseThick * 0.5;
  const colTopY = L.vesaY + 0.055 * S;
  const colH = colTopY - colBotY;
  const mainCol = markNamedPart(makeMesh(
    'stand_main_column',
    bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.016 * S, 2, smooth)),
    matBody
  ));
  mainCol.position.set(0, colBotY + colH * 0.5, L.colZ);
  animGroup.add(mainCol);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stand_guide_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.colW * 0.5 + 0.018 * S), colBotY + 0.01 * S, L.colZ],
      [sx * (L.colW * 0.5 + 0.018 * S), colTopY - 0.02 * S, L.colZ],
      0.013 * S, matMetal, { parent: animGroup, embed: 0.016 * S }
    );
  }

  const heightClamp = makeMesh(
    'stand_height_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.056 * S, 0.058 * S, L.colD + 0.028 * S, 0.010 * S, 2, smooth)),
    matFrame
  );
  heightClamp.position.set(0, L.shelfY + 0.16 * S, L.colZ);
  animGroup.add(heightClamp);

  const clampLever = makeMesh('stand_clamp_lever', makeRoundedBox(0.068 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matAltGlow);
  clampLever.position.set(-(L.colW * 0.5 + 0.048 * S), L.shelfY + 0.16 * S, L.colZ + 0.010 * S);
  clampLever.rotation.z = 0.22;
  animGroup.add(clampLever);

  // Rear (-Z) cable channel, power box & coiled power cord
  const cableChannel = markNamedPart(makeMesh(
    'stand_rear_cable_channel',
    makeRecessedPanel(0.056 * S, colH * 0.82, 0.026 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }),
    matFrame
  ));
  cableChannel.position.set(0, colBotY + colH * 0.46, L.colZ - L.colD * 0.5 - 0.008 * S);
  animGroup.add(cableChannel);

  const powerBox = markNamedPart(makeMesh(
    'stand_rear_power_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.056 * S, 0.010 * S, 2, smooth)),
    matFrame
  ));
  powerBox.position.set(0, colBotY + 0.24 * S, L.colZ - L.colD * 0.5 - 0.022 * S);
  animGroup.add(powerBox);

  const powerLed = makeMesh('stand_power_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matAccentGlow, false);
  powerLed.position.set(0.042 * S, colBotY + 0.265 * S, L.colZ - L.colD * 0.5 - 0.050 * S);
  animGroup.add(powerLed);

  const cordGeo = makeTaperedTube([
    [0, colBotY + 0.19 * S, L.colZ - L.colD * 0.5 - 0.024 * S],
    [-0.03 * S, colBotY + 0.11 * S, L.colZ - L.colD * 0.5 - 0.055 * S],
    [0.02 * S, colBotY + 0.04 * S, L.colZ - L.colD * 0.5 - 0.045 * S],
    [0, L.baseY + 0.01 * S, L.colZ - 0.06 * S]
  ], 0.009 * S, 12, 8);
  const powerCord = makeMesh('stand_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 3. Ergonomic Console Shelf & Prismatic Sliding Songbook/Remote Tray
  const shelfDeck = markNamedPart(makeMesh(
    'stand_console_shelf',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.012 * S, 2, smooth)),
    matBody
  ));
  shelfDeck.position.set(0, L.shelfY, L.shelfZ);
  animGroup.add(shelfDeck);

  const shelfPad = makeMesh(
    'stand_shelf_pad',
    makeRoundedBox(L.shelfW - 0.06 * S, 0.008 * S, L.shelfD - 0.07 * S, 0.004 * S, 1, 2.5),
    matRubber
  );
  shelfPad.position.set(0, L.shelfY + L.shelfH * 0.5 + 0.002 * S, L.shelfZ - 0.010 * S);
  animGroup.add(shelfPad);

  for (const [bIdx, bx] of [[-0.07 * S, 0], [0, 1], [0.07 * S, 2]].map(([x, i]) => [i, x])) {
    const btn = makeMesh(
      `stand_console_btn_${bIdx + 1}`,
      makeRoundedBox(0.036 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4),
      bIdx === 1 ? matAccentGlow : matMetal
    );
    btn.position.set(bx, L.shelfY + L.shelfH * 0.5 + 0.004 * S, L.shelfZ + L.shelfD * 0.5 - 0.024 * S);
    animGroup.add(btn);
  }

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stand_shelf_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.colW * 0.42), L.shelfY - 0.16 * S, L.colZ + L.colD * 0.35],
      [sx * (L.shelfW * 0.36), L.shelfY - 0.01 * S, L.shelfZ + L.shelfD * 0.18],
      0.014 * S, matMetal, { parent: animGroup, embed: 0.014 * S }
    );
  }

  const trayHousingY = L.shelfY - L.shelfH * 0.5 - L.trayH * 0.5 - 0.008 * S;
  const trayHousing = makeMesh(
    'stand_tray_housing',
    makeRoundedBox(L.trayW + 0.036 * S, L.trayH + 0.022 * S, L.trayD + 0.018 * S, 0.010 * S, 2, smooth),
    matFrame
  );
  trayHousing.position.set(0, trayHousingY, L.shelfZ - 0.012 * S);
  animGroup.add(trayHousing);

  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_tray_pivot', animGroup,
    [0, trayHousingY, L.shelfZ + L.trayD * 0.5 - 0.008 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.trayStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', {
    pos: [0, 0, openAmount * L.trayStroke]
  });

  const trayBox = markNamedPart(makeMesh(
    'stand_drawer_box',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.76, 0.005 * S, { upAxis: '+y' }),
    matBody
  ));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  const trayFront = makeMesh(
    'stand_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.024 * S, L.trayH + 0.014 * S, 0.020 * S, 0.007 * S, 2, smooth)),
    matBody
  );
  trayFront.position.set(0, 0, 0.006 * S);
  const trayPull = makeMesh(
    'stand_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
    matMetal
  );
  trayPull.position.set(0, 0, 0.022 * S);
  const ktvRemote = makeMesh(
    'stand_ktv_remote',
    makeRoundedBox(0.056 * S, 0.018 * S, 0.145 * S, 0.006 * S, 1, 2.5),
    matRubber
  );
  ktvRemote.position.set(-0.045 * S, -L.trayH * 0.18, -L.trayD * 0.52);
  ktvRemote.rotation.y = 0.14;
  drawerOffset.add(trayBox, trayFront, trayPull, ktvRemote);

  // 4. Optional Dual Wireless Microphone Cradles & Handheld Mics
  if (hasMicCradles) {
    const micHandleGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.017 * S, 0.09 * S], [0.020 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const micHeadGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
    const micRingGeo = new THREE.TorusGeometry(0.022 * S, 0.004 * S, 8, 16);
    const cradleRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const micX = sx * (L.shelfW * 0.5 + 0.052 * S);
      const micY = L.shelfY - 0.010 * S;
      const micZ = L.shelfZ + 0.015 * S;

      makeStrutBetween(
        `stand_mic_arm_${sideTag}`,
        [sx * (L.shelfW * 0.5 - 0.012 * S), micY, micZ],
        [micX - sx * 0.018 * S, micY, micZ],
        0.010 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
      );

      const cradle = markNamedPart(makeMesh(`stand_mic_cradle_${sideTag}`, cradleRingGeo, matFrame));
      cradle.rotation.x = Math.PI * 0.5;
      cradle.position.set(micX, micY, micZ);
      animGroup.add(cradle);

      const micHandle = markNamedPart(makeMesh(`stand_mic_handle_${sideTag}`, micHandleGeo, matRubber));
      micHandle.position.set(micX, micY - 0.115 * S, micZ);
      micHandle.rotation.z = -sx * 0.08;
      animGroup.add(micHandle);

      const micLedRing = makeMesh(
        `stand_mic_ring_${sideTag}`,
        micRingGeo,
        sx > 0 ? matAccentGlow : matAltGlow,
        false
      );
      micLedRing.rotation.x = Math.PI * 0.5;
      micLedRing.position.set(micX + sx * 0.003 * S, micY + 0.028 * S, micZ);
      animGroup.add(micLedRing);

      const micHead = makeMesh(`stand_mic_head_${sideTag}`, micHeadGeo, matGrille);
      micHead.position.set(micX + sx * 0.006 * S, micY + 0.068 * S, micZ);
      animGroup.add(micHead);
    }
    micHandleGeo.dispose(); micHeadGeo.dispose(); micRingGeo.dispose(); cradleRingGeo.dispose();
  }

  // 5. Articulated Screen Tilt Head, Widescreen Display & Soundbar
  const vesaHub = markNamedPart(makeMesh(
    'stand_vesa_hub',
    bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, 0.072 * S, 0.012 * S, 2, smooth)),
    matFrame
  ));
  vesaHub.position.set(0, L.vesaY, L.colZ + 0.026 * S);
  animGroup.add(vesaHub);

  const knobGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`stand_tilt_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matMetal);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * 0.078 * S, L.vesaY, L.screenMountZ - 0.012 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const screenTiltPivot = markNamedPart(mountPivotAtLocal(
    'screen_tilt_pivot', animGroup,
    [0, L.vesaY, L.screenMountZ],
    {
      role: 'screen_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-18, 22] },
      defaultOpenRatio: openAmount
    }
  ));
  const screenTiltOffset = makeOffsetGroup(screenTiltPivot, 'screen_tilt_offset', {
    rot: [-0.06 - openAmount * 0.14, 0, 0]
  });

  const vesaPlate = makeMesh(
    'screen_vesa_plate',
    makeRoundedBox(0.24 * S, 0.18 * S, 0.026 * S, 0.008 * S, 1, 2.5),
    matFrame
  );
  vesaPlate.position.set(0, 0, 0.014 * S);
  screenTiltOffset.add(vesaPlate);

  const screenHousing = markNamedPart(makeMesh(
    'karaoke_screen_bezel',
    makeRecessedPanel(L.scrW, L.scrH, L.scrD, L.scrBorder, 0.024 * S, 0.012 * S, { upAxis: '+z' }),
    matBody
  ));
  screenHousing.position.set(0, 0.015 * S, 0.048 * S);
  screenTiltOffset.add(screenHousing);

  // Rear cooling vent ribs on monitor back (-Z)
  for (let i = -2; i <= 2; i++) {
    const vent = makeMesh(
      `screen_rear_vent_${i + 3}`,
      makeRoundedBox(0.18 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4),
      matFrame
    );
    vent.position.set(i < 0 ? -0.22 * S : 0.22 * S, 0.015 * S + (i % 3) * 0.032 * S, 0.020 * S);
    screenTiltOffset.add(vent);
  }

  // Full-bleed karaoke UI screen recessed inside bezel + protective glass
  const screenPanel = markNamedPart(makeMesh(
    'karaoke_screen_panel',
    makeRoundedBox(L.scrInnerW, L.scrInnerH, 0.010 * S, 0.003 * S, 1, 2.4),
    matRubber
  ));
  screenPanel.position.set(0, 0.015 * S, 0.056 * S);
  screenTiltOffset.add(screenPanel);

  mountSurfaceDecal('karaoke_screen_ui', screenPanel, matScreenDecal, [L.scrInnerW * 0.98, L.scrInnerH * 0.98], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: screenTiltOffset
  });

  const screenGlass = makeMesh(
    'karaoke_screen_glass',
    makeRoundedBox(L.scrInnerW, L.scrInnerH, 0.005 * S, 0.003 * S, 1, 2.4),
    matGlass,
    false
  );
  screenGlass.position.set(0, 0.015 * S, 0.068 * S);
  screenTiltOffset.add(screenGlass);

  // Localized LED cheek strips on bezel sides (<= 10% emissive area)
  for (const sx of [-1, 1]) {
    const ledStrip = makeMesh(
      `screen_led_strip_${sx > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.012 * S, L.scrH * 0.62, 0.014 * S, 0.004 * S, 1, 2.4),
      matAccentGlow,
      false
    );
    ledStrip.position.set(sx * (L.scrW * 0.5 + 0.004 * S), 0.015 * S, 0.050 * S);
    screenTiltOffset.add(ledStrip);
  }

  // Top pitch-tracking camera bar
  const camBar = markNamedPart(makeMesh(
    'screen_camera_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, smooth)),
    matFrame
  ));
  camBar.position.set(0, 0.015 * S + L.scrH * 0.5 + 0.014 * S, 0.050 * S);
  const camLens = makeMesh('screen_camera_lens', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 10), matGlass, false);
  camLens.rotation.x = Math.PI * 0.5;
  camLens.position.set(0, 0.015 * S + L.scrH * 0.5 + 0.014 * S, 0.068 * S);
  screenTiltOffset.add(camBar, camLens);

  // Under-screen KTV soundbar
  const sbY = 0.015 * S - L.scrH * 0.5 - 0.058 * S;
  const sbW = L.scrW * 0.84;
  const soundbar = markNamedPart(makeMesh(
    'karaoke_soundbar',
    bakeConvexEdgeHighlight(makeRoundedBox(sbW, 0.078 * S, 0.086 * S, 0.016 * S, 2, smooth)),
    matBody
  ));
  soundbar.position.set(0, sbY, 0.056 * S);
  const sbGrille = makeMesh(
    'karaoke_soundbar_grille',
    makeRoundedBox(sbW - 0.056 * S, 0.052 * S, 0.014 * S, 0.006 * S, 1, 2.4),
    matGrille
  );
  sbGrille.position.set(0, sbY, 0.096 * S);
  const sbVuBar = makeMesh(
    'karaoke_soundbar_vu',
    makeRoundedBox(sbW * 0.36, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4),
    matAltGlow,
    false
  );
  sbVuBar.position.set(0, sbY + 0.028 * S, 0.100 * S);
  screenTiltOffset.add(soundbar, sbGrille, sbVuBar);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `soundbar_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (sbW * 0.30), 0.015 * S - L.scrH * 0.5 + 0.008 * S, 0.050 * S],
      [sx * (sbW * 0.30), sbY + 0.032 * S, 0.054 * S],
      0.011 * S, matMetal, { parent: screenTiltOffset, embed: 0.010 * S }
    );
  }

  // 6. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.shelfY + L.shelfH * 0.5, L.shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -0.01 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', screenTiltOffset, [0, 0.015 * S + L.scrH * 0.5 + 0.030 * S, 0.050 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_karaoke_stand_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(screenTiltOffset, {
    name: 'col_karaoke_screen_head',
    type: 'box',
    parentNode: screenTiltOffset,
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