// Asset: retro_music_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Top-Loading Retro Portable Music Player (Hinged Deck Lid + Cassette Reels + Backlit EQ + Dock)

export const meta = {
  id: 'retro_music_player',
  name: 'Retro Portable Music Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro', 'music_player', 'cassette', 'audio', 'walkman', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top cassette bay for audio cartridges or glowing media pickups',
    top_stack: 'Top center of closed deck lid for stacking headphones or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cobalt',
      options: ['classic_cobalt', 'sunburst_amber', 'midnight_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.98,
      step: 0.04
    },
    hasDockAndHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    buttonCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cobalt Walk-Deck',
      values: { colorway: 'classic_cobalt', accentColor: '', bodyWidth: 0.78, hasDockAndHandle: true, buttonCount: 5, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Studio Player',
      values: { colorway: 'midnight_studio', accentColor: '', bodyWidth: 0.64, hasDockAndHandle: false, buttonCount: 3, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Sunburst Hi-Fi Console',
      values: { colorway: 'sunburst_amber', accentColor: '', bodyWidth: 0.98, hasDockAndHandle: true, buttonCount: 5, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Synthwave Night Deck',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', bodyWidth: 0.82, hasDockAndHandle: true, buttonCount: 4, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Cassette Deck',
      values: { colorway: 'sunburst_amber', accentColor: '#FF3B6B', bodyWidth: 0.90, hasDockAndHandle: false, buttonCount: 4, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_stereo_headphones',
    'cassette_tape_pack',
    'retro_boombox_speaker',
    'vinyl_turntable_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cobalt', 'sunburst_amber', 'midnight_studio'], 'classic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.64, 0.98, 0.78);
  const hasDockAndHandle = options.hasDockAndHandle !== undefined ? Boolean(options.hasDockAndHandle) : true;
  const buttonCount = clampInt(options.buttonCount, 3, 5, 5);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasDockAndHandle, buttonCount, openAmount, nightMode, scale: scaleVal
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
    classic_cobalt: {
      body: '#2F6FD6', trim: '#D9E2EC', rubber: '#2B3038', metal: '#B8C4D0',
      brass: '#D4A24C', tape: '#323842', glow: '#00E5FF', rec: '#FF3B6B'
    },
    sunburst_amber: {
      body: '#D97B29', trim: '#FFF1D6', rubber: '#3A2E28', metal: '#C6CDD6',
      brass: '#E2B14C', tape: '#42352C', glow: '#FF9E2C', rec: '#E63946'
    },
    midnight_studio: {
      body: '#363E4A', trim: '#566070', rubber: '#22262E', metal: '#A8B5C4',
      brass: '#CFA049', tape: '#242932', glow: '#00E5FF', rec: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const bodyW = bodyWidth * S;
  const bodyH = 0.44 * S;
  const bodyD = 0.42 * S;
  const footH = 0.032 * S;
  const dockH = hasDockAndHandle ? 0.095 * S : 0;
  const baseY = hasDockAndHandle ? dockH : footH;
  const wallBorder = 0.052 * S;
  const cavityDepth = 0.135 * S;
  const cavityFloorY = baseY + bodyH - cavityDepth;
  const lidH = 0.056 * S;
  const lidRailW = 0.068 * S;
  const lidRailD = 0.062 * S;
  const lidHingeY = baseY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const screenW = bodyW * 0.46;
  const screenH = bodyH * 0.44;
  const bezelD = 0.026 * S;
  const dialX = bodyW * 0.34;
  const dialY = baseY + bodyH * 0.62;
  const rDial = 0.058 * S;
  const rReel = 0.048 * S;
  const rJack = 0.020 * S;
  const rPort = 0.036 * S;
  const rAntenna = 0.014 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyH, bodyD, footH, dockH, baseY, wallBorder,
    cavityDepth, cavityFloorY, lidH, lidRailW, lidRailD, lidHingeY, lidHingeZ,
    screenW, screenH, bezelD, dialX, dialY, rDial, rReel, rJack, rPort, rAntenna,
    hasDockAndHandle, buttonCount
  });

  const matBody = makeMat('mat_player_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_player_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.08
  });
  const matRubber = makeMat('mat_player_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matMetal = makeMat('mat_player_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.30
  });
  const matBrass = makeMat('mat_player_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTape = makeMat('mat_player_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.62, metalness: 0.05
  });
  const matGlass = makeMat('mat_player_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_player_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matRec = makeMat('mat_player_rec', 'emissive_core', {
    color: pal.rec, roughness: 0.18, metalness: 0.10,
    emissive: pal.rec, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: pal.rec, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.rec, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_player_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E344C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('TRACK 04  HI-FI STEREO', 24, 46, w - 48);
    ctx2d.fillStyle = '#9BD8F5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('02:48 / 04:12   DOLBY-B', 24, 82, w - 48);

    const bars = [0.42, 0.78, 0.92, 0.64, 0.85, 0.52, 0.96, 0.72, 0.48, 0.66, 0.88, 0.58];
    const barGap = 8;
    const barW = (w - 56 - barGap * (bars.length - 1)) / bars.length;
    const maxH = h - 126;
    for (let i = 0; i < bars.length; i++) {
      const bh = Math.round(maxH * bars[i]);
      const bx = 28 + i * (barW + barGap);
      const by = h - 26 - bh;
      ctx2d.fillStyle = bars[i] > 0.85 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, by, barW, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matBackSpecDecal = makeCanvasDecal('mat_player_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('OPENPOLY AUDIO · MODEL OP-84', 24, 52, w - 48);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('DC 6V · 4 OHM · STEREO CASSETTE DECK', 24, 92, w - 48);
    ctx2d.fillText('SERIAL NO. 1984-0428-MY', 24, 126, w - 48);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_player_body) matByName.mat_player_body.color.set(p.body);
    if (matByName.mat_player_trim) matByName.mat_player_trim.color.set(p.trim);
    if (matByName.mat_player_rubber) matByName.mat_player_rubber.color.set(p.rubber);
    if (matByName.mat_player_metal) matByName.mat_player_metal.color.set(p.metal);
    if (matByName.mat_player_brass) matByName.mat_player_brass.color.set(p.brass);
    if (matByName.mat_player_tape) matByName.mat_player_tape.color.set(p.tape);
    if (matByName.mat_player_glow) {
      matByName.mat_player_glow.color.set(gHex);
      setDayEmissive(matByName.mat_player_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_player_glow, gHex, 1.40);
    }
    if (matByName.mat_player_rec) {
      matByName.mat_player_rec.color.set(p.rec);
      setDayEmissive(matByName.mat_player_rec, p.rec, 0.20);
      setNightEmissive(matByName.mat_player_rec, p.rec, 1.15);
    }
    if (matByName.mat_player_screen_decal) {
      setDayEmissive(matByName.mat_player_screen_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_player_screen_decal, gHex, 1.10);
    }
  });

  // 1. Primary Chassis (hollow upward-opening cassette bay)
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallBorder, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('player_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.baseY + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Horizontal brushed aluminum accent belt around mid-lower chassis
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, 0.026 * S, L.bodyD + 0.014 * S, 0.008 * S, 2, L.smooth));
  const beltMesh = markNamedPart(makeMesh('player_waist_trim', beltGeo, matMetal));
  beltMesh.position.set(0, L.baseY + L.bodyH * 0.26, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  // 2. Feet OR Desktop Charging Cradle Dock + Retractable Antenna
  if (L.hasDockAndHandle) {
    const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.085 * S, L.dockH, L.bodyD + 0.075 * S, 0.018 * S, 2, L.smooth, 0.94));
    const dockMesh = markNamedPart(makeMesh('player_dock_base', dockGeo, matRubber));
    dockMesh.position.set(0, L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.115 * S, L.bodyD * 0.62, 0.010 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`player_dock_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.dockH + 0.042 * S, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const ledBarGeo = makeRoundedBox(L.bodyW * 0.34, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const ledBar = markNamedPart(makeMesh('player_dock_led', ledBarGeo, matGlow, false));
    ledBar.position.set(0, L.dockH * 0.48, (L.bodyD + 0.075 * S) * 0.5 + 0.002 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.022 * S, 8);
    for (const px of [-0.055 * S, 0, 0.055 * S]) {
      const pin = makeMesh(`player_dock_pin_${px === 0 ? 'c' : px > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
      pin.position.set(px, L.dockH + 0.006 * S, L.bodyD * 0.5 + 0.018 * S);
      animGroup.add(pin);
    }
    pinGeo.dispose();

    // Side-rear retractable telescopic antenna (strictly outside lid width so zero hinge clip)
    const antX = L.bodyW * 0.5 + 0.026 * S;
    const antZ = -L.bodyD * 0.34;
    const antBaseGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.052 * S, 0.010 * S, 2, L.smooth);
    const antBase = markNamedPart(makeMesh('player_antenna_mount', antBaseGeo, matRubber));
    antBase.position.set(antX - 0.010 * S, L.baseY + L.bodyH * 0.72, antZ);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antCollarGeo = makeLatheProfile([
      [0, 0], [L.rAntenna * 1.45, 0], [L.rAntenna * 1.45, 0.04 * S], [L.rAntenna * 1.1, 0.05 * S], [0, 0.05 * S]
    ], 12);
    const antCollar = makeMesh('player_antenna_collar', antCollarGeo, matBrass);
    antCollar.position.set(antX, L.baseY + L.bodyH * 0.78, antZ);
    animGroup.add(antCollar);
    antCollarGeo.dispose();

    const mast1Geo = new THREE.CylinderGeometry(L.rAntenna * 0.85, L.rAntenna, 0.22 * S, 10);
    const mast1 = markNamedPart(makeMesh('player_antenna_mast_1', mast1Geo, matMetal));
    mast1.position.set(antX, L.baseY + L.bodyH * 0.78 + 0.14 * S, antZ);
    animGroup.add(mast1);
    mast1Geo.dispose();

    const mast2Geo = new THREE.CylinderGeometry(L.rAntenna * 0.55, L.rAntenna * 0.75, 0.18 * S, 10);
    const mast2 = makeMesh('player_antenna_mast_2', mast2Geo, matMetal);
    mast2.position.set(antX, L.baseY + L.bodyH * 0.78 + 0.32 * S, antZ);
    animGroup.add(mast2);
    mast2Geo.dispose();

    const tipGeo = new THREE.SphereGeometry(L.rAntenna * 1.15, 10, 8);
    const tip = makeMesh('player_antenna_tip', tipGeo, matBrass);
    tip.position.set(antX, L.baseY + L.bodyH * 0.78 + 0.42 * S, antZ);
    animGroup.add(tip);
    tipGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, L.footH * 0.45], [0.042 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`player_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.bodyW * 0.5 - 0.08 * S), 0, sz * (L.bodyD * 0.5 - 0.075 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 3. Interior Cassette Tape Cartridge & Spinning Tape Reels
  const tapeW = L.bodyW - L.wallBorder * 2 - 0.045 * S;
  const tapeH = 0.072 * S;
  const tapeD = L.bodyD - L.wallBorder * 2 - 0.045 * S;
  const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.012 * S, 2, L.smooth));
  const tapeMesh = markNamedPart(makeMesh('cassette_cartridge', tapeGeo, matTape));
  tapeMesh.position.set(0, L.cavityFloorY + tapeH * 0.5 + 0.006 * S, 0);
  animGroup.add(tapeMesh);
  tapeGeo.dispose();

  const labelStripGeo = makeRoundedBox(tapeW * 0.84, 0.010 * S, tapeD * 0.30, 0.004 * S, 1, 2.4);
  const labelStrip = makeMesh('cassette_label_strip', labelStripGeo, matTrim);
  labelStrip.position.set(0, L.cavityFloorY + tapeH + 0.008 * S, -tapeD * 0.28);
  animGroup.add(labelStrip);
  labelStripGeo.dispose();

  const reelHubGeo = makeLatheProfile([
    [0, 0], [L.rReel, 0], [L.rReel, 0.016 * S], [L.rReel * 0.62, 0.018 * S],
    [L.rReel * 0.55, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const toothGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.2);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${sideTag}_pivot`, animGroup, [
      sx * (tapeW * 0.24),
      L.cavityFloorY + tapeH + 0.006 * S,
      tapeD * 0.08
    ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const hub = makeMesh(`cassette_reel_hub_${sideTag}`, reelHubGeo, matMetal);
    reelPivot.add(hub);
    for (let ti = 0; ti < 3; ti++) {
      const ang = (ti * Math.PI * 2) / 3;
      const tooth = makeMesh(`cassette_reel_tooth_${sideTag}_${ti}`, toothGeo, matBrass);
      tooth.position.set(Math.cos(ang) * L.rReel * 0.34, 0.022 * S, Math.sin(ang) * L.rReel * 0.34);
      tooth.rotation.y = -ang;
      reelPivot.add(tooth);
    }
  }
  reelHubGeo.dispose();
  toothGeo.dispose();

  // 4. Front Face (+Z): Backlit EQ Screen, Speaker Grille, Knurled Volume Dial, Transport Buttons
  const frontZ = L.bodyD * 0.5;
  const screenX = -L.bodyW * 0.18;
  const screenY = L.baseY + L.bodyH * 0.64;
  const screenBezelGeo = makeRecessedPanel(L.screenW, L.screenH, L.bezelD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('player_screen_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(screenX, screenY, frontZ + L.bezelD * 0.5 - 0.006 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('player_eq_display', screenBezel, matScreenDecal, [L.screenW - 0.042 * S, L.screenH - 0.042 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Speaker grille panel to the right of screen
  const spkW = L.bodyW * 0.16;
  const spkH = L.screenH * 0.92;
  const spkX = L.bodyW * 0.15;
  const spkBezelGeo = makeRecessedPanel(spkW, spkH, 0.020 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const spkBezel = markNamedPart(makeMesh('player_speaker_grille', spkBezelGeo, matTrim));
  spkBezel.position.set(spkX, screenY, frontZ + 0.006 * S);
  animGroup.add(spkBezel);
  spkBezelGeo.dispose();

  const slatGeo = makeRoundedBox(spkW - 0.034 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let si = 0; si < 5; si++) {
    const sy = screenY + (si - 2) * (spkH * 0.155);
    const slat = makeMesh(`player_speaker_slat_${si}`, slatGeo, matRubber);
    slat.position.set(spkX, sy, frontZ + 0.012 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Knurled Volume Dial on front-right
  const dialPivot = markNamedPart(mountPivotAtLocal('volume_knob_pivot', animGroup, [
    L.dialX, L.dialY, frontZ + 0.004 * S
  ], {
    role: 'volume_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-140, 140] }
  }));
  const dialCollarGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.16, 0], [L.rDial * 1.16, 0.016 * S], [L.rDial * 1.04, 0.020 * S], [0, 0.020 * S]
  ], 18);
  const dialCollar = makeMesh('player_volume_collar', dialCollarGeo, matRubber);
  dialCollar.rotation.x = Math.PI * 0.5;
  dialCollar.position.set(L.dialX, L.dialY, frontZ - 0.004 * S);
  animGroup.add(dialCollar);
  dialCollarGeo.dispose();

  const dialKnobGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.044 * S], [L.rDial * 0.86, 0.054 * S], [0, 0.054 * S]
  ], 18);
  const dialKnob = makeMesh('player_volume_knob', dialKnobGeo, matMetal);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialPipGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const dialPip = makeMesh('player_volume_pip', dialPipGeo, matGlow, false);
  dialPip.position.set(0, L.rDial * 0.52, 0.052 * S);
  dialPivot.add(dialPip);
  dialPipGeo.dispose();

  // Power indicator LED below volume dial
  const pwrLedGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const pwrLed = markNamedPart(makeMesh('player_power_led', pwrLedGeo, matGlow, false));
  pwrLed.position.set(L.dialX, L.baseY + L.bodyH * 0.42, frontZ + 0.006 * S);
  animGroup.add(pwrLed);
  pwrLedGeo.dispose();

  // Front-Lower Tactile Transport Button Bank (3..5 keys)
  const bankW = L.bodyW * 0.64;
  const bankH = 0.088 * S;
  const bankY = L.baseY + L.bodyH * 0.16;
  const bankX = -L.bodyW * 0.08;
  const bankFrameGeo = makeRecessedPanel(bankW, bankH, 0.026 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const bankFrame = markNamedPart(makeMesh('player_button_bank', bankFrameGeo, matRubber));
  bankFrame.position.set(bankX, bankY, frontZ + 0.008 * S);
  animGroup.add(bankFrame);
  bankFrameGeo.dispose();

  const innerBankW = bankW - 0.038 * S;
  const keyGap = 0.012 * S;
  const keyW = (innerBankW - keyGap * (L.buttonCount - 1)) / L.buttonCount;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, bankH - 0.030 * S, 0.032 * S, 0.007 * S, 2, L.smooth));
  const pipGeo = makeRoundedBox(keyW * 0.38, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);

  for (let bi = 0; bi < L.buttonCount; bi++) {
    const kx = bankX - innerBankW * 0.5 + keyW * 0.5 + bi * (keyW + keyGap);
    const isPlay = bi === 1;
    const isRec = L.buttonCount === 5 && bi === 4;
    const keyMesh = makeMesh(`player_key_${bi + 1}`, keyGeo, isPlay ? matMetal : matTrim);
    keyMesh.position.set(kx, bankY, frontZ + 0.022 * S);
    animGroup.add(keyMesh);

    if (isPlay || isRec) {
      const pip = makeMesh(`player_key_pip_${bi + 1}`, pipGeo, isRec ? matRec : matGlow, false);
      pip.position.set(kx, bankY, frontZ + 0.036 * S);
      animGroup.add(pip);
    }
  }
  keyGeo.dispose();
  pipGeo.dispose();

  // 5. Side Details: 3.5mm Brass Headphone Jack (+X or -X) & Grip Bumpers
  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.016 * S], [L.rJack, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const jackMesh = markNamedPart(makeMesh('player_headphone_jack', jackGeo, matBrass));
  jackMesh.rotation.z = Math.PI * 0.5;
  jackMesh.position.set(-L.bodyW * 0.5 + 0.004 * S, L.baseY + L.bodyH * 0.68, L.bodyD * 0.14);
  animGroup.add(jackMesh);
  jackGeo.dispose();

  const jackHoleGeo = new THREE.CylinderGeometry(L.rJack * 0.45, L.rJack * 0.45, 0.010 * S, 10);
  const jackHole = makeMesh('player_headphone_bore', jackHoleGeo, matRubber);
  jackHole.rotation.z = Math.PI * 0.5;
  jackHole.position.set(-L.bodyW * 0.5 - 0.018 * S, L.baseY + L.bodyH * 0.68, L.bodyD * 0.14);
  animGroup.add(jackHole);
  jackHoleGeo.dispose();

  const toneSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  const toneSwitch = makeMesh('player_tone_slider', toneSwitchGeo, matMetal);
  toneSwitch.position.set(-L.bodyW * 0.5 - 0.006 * S, L.baseY + L.bodyH * 0.44, L.bodyD * 0.14);
  animGroup.add(toneSwitch);
  toneSwitchGeo.dispose();

  // 6. Back Face (-Z) Polish: Battery Bay, Bass-Reflex Ports, Spec Plate, Hinge Knuckles
  const backZ = -L.bodyD * 0.5;
  const battW = L.bodyW * 0.48;
  const battH = L.bodyH * 0.48;
  const battGeo = makeRecessedPanel(battW, battH, 0.022 * S, 0.016 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const battMesh = markNamedPart(makeMesh('player_battery_cover', battGeo, matTrim));
  battMesh.position.set(-L.bodyW * 0.18, L.baseY + L.bodyH * 0.48, backZ - 0.006 * S);
  animGroup.add(battMesh);
  battGeo.dispose();

  mountSurfaceDecal('player_back_spec_plate', chassisMesh, matBackSpecDecal, [L.bodyW * 0.42, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [L.bodyW * 0.22, -L.bodyH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const portGeo = makeLatheProfile([
    [0, 0], [L.rPort, 0], [L.rPort, 0.020 * S], [L.rPort * 0.72, 0.022 * S], [0, 0.022 * S]
  ], 14);
  for (const [pi, px] of [[1, L.bodyW * 0.16], [2, L.bodyW * 0.30]]) {
    const port = makeMesh(`player_bass_port_${pi}`, portGeo, matRubber);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, L.baseY + L.bodyH * 0.68, backZ + 0.004 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  // 7. Articulated Top-Rear Hinged Deck Lid (Zeroed Rest Pose + Clear Acrylic Window)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidRailW, L.lidH, L.bodyD, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`player_lid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBody);
    rail.position.set(sx * (L.bodyW * 0.5 - L.lidRailW * 0.5), L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(rail);
  }
  sideRailGeo.dispose();

  const innerRailW = L.bodyW - L.lidRailW * 2 - 0.004 * S;
  const endRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerRailW, L.lidH - 0.004 * S, L.lidRailD, 0.010 * S, 2, L.smooth));
  const rearRail = makeMesh('player_lid_rail_back', endRailGeo, matBody);
  rearRail.position.set(0, L.lidH * 0.5, L.lidRailD * 0.5);
  lidOffset.add(rearRail);
  const frontRail = markNamedPart(makeMesh('player_lid_rail_front', endRailGeo, matBody));
  frontRail.position.set(0, L.lidH * 0.5, L.bodyD - L.lidRailD * 0.5);
  lidOffset.add(frontRail);
  endRailGeo.dispose();

  const winW = L.bodyW - L.lidRailW * 2 + 0.016 * S;
  const winD = L.bodyD - L.lidRailD * 2 + 0.016 * S;
  const glassGeo = makeRoundedBox(winW, 0.012 * S, winD, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('player_lid_window', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidH * 0.52, L.bodyD * 0.5);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  // Front lid clasp latch & rear metal hinge knuckles
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const claspMesh = markNamedPart(makeMesh('player_lid_clasp', claspGeo, matMetal));
  claspMesh.position.set(0, L.lidH * 0.42, L.bodyD + 0.008 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`player_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bodyW * 0.30), 0, -0.006 * S);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_player_body',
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