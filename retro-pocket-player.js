// Asset: retro_pocket_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_pocket_player',
  name: 'Retro Pocket Cassette Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retro_audio_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'cassette', 'pocket_player', 'walkman', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cassette deck bay for mixtapes or glowing audio pickups',
    top_stack: 'Top center of player deck for small props or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walkman_cobalt',
      options: ['walkman_cobalt', 'solar_sport', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.15,
      min: 0.12,
      max: 0.20,
      step: 0.02
    },
    hasHeadphonesAndClip: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Stereo Classic',
      values: { colorway: 'walkman_cobalt', accentColor: '', bodyThickness: 0.15, hasHeadphonesAndClip: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Graphite Deck',
      values: { colorway: 'studio_graphite', accentColor: '', bodyThickness: 0.12, hasHeadphonesAndClip: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Solar Sport Edition',
      values: { colorway: 'solar_sport', accentColor: '', bodyThickness: 0.20, hasHeadphonesAndClip: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Backlit Deck',
      values: { colorway: 'walkman_cobalt', accentColor: '#00E5FF', bodyThickness: 0.16, hasHeadphonesAndClip: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Sport Bare Deck',
      values: { colorway: 'solar_sport', accentColor: '#FF6B2C', bodyThickness: 0.18, hasHeadphonesAndClip: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'vintage_boombox_stereo',
    'crt_desktop_monitor',
    'handheld_game_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walkman_cobalt', 'solar_sport', 'studio_graphite'], 'walkman_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyThickness = clamp(options.bodyThickness, 0.12, 0.20, 0.15);
  const hasHeadphonesAndClip = options.hasHeadphonesAndClip !== undefined ? Boolean(options.hasHeadphonesAndClip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyThickness, hasHeadphonesAndClip, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    walkman_cobalt:  { body: '#2F6FD6', trim: '#282E38', metal: '#C4CFD9', foam: '#FF6B2C', tape: '#F2EAD8', glow: '#00E5FF' },
    solar_sport:     { body: '#E6B422', trim: '#2A2F38', metal: '#B8C4D0', foam: '#FF5A36', tape: '#343A44', glow: '#FF9E2C' },
    studio_graphite: { body: '#3F4754', trim: '#1E232B', metal: '#D0D8E2', foam: '#E04848', tape: '#EAE2D2', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.walkman_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const bodyW = 0.42 * S;
  const bodyH = 0.56 * S;
  const bodyD = bodyThickness * S;
  const coreD = bodyD * 0.64;
  const coreCenterZ = -bodyD * 0.18;
  const frontPanelD = bodyD * 0.42;
  const frontPanelZ = bodyD * 0.5 - frontPanelD * 0.5;
  const bayRecess = frontPanelD * 0.58;
  const bayBackZ = bodyD * 0.5 - bayRecess;
  const chassisCenterY = footH + bodyH * 0.5;
  const tapeW = bodyW * 0.68;
  const tapeH = bodyH * 0.56;
  const tapeD = 0.028 * S;
  const doorThick = 0.022 * S;
  const doorW = bodyW * 0.88;
  const doorH = bodyH * 0.86;
  const doorHingeX = doorW * 0.5;
  const doorHingeZ = bodyD * 0.5 + doorThick * 0.5 + 0.004 * S;
  const rSpool = 0.036 * S;
  const rWheel = 0.030 * S;
  const rEar = 0.072 * S;
  const rJack = 0.014 * S;
  const rRoller = 0.015 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, coreD, coreCenterZ, frontPanelD, frontPanelZ,
    bayRecess, bayBackZ, chassisCenterY, tapeW, tapeH, tapeD,
    doorThick, doorW, doorH, doorHingeX, doorHingeZ,
    rSpool, rWheel, rEar, rJack, rRoller,
    hasHeadphonesAndClip
  });

  const matBody = makeMat('mat_player_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.34, hdrMetalness: 0.72, hdrClearcoat: 0.45
  });
  const matTrim = makeMat('mat_player_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_player_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_player_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matTape = makeMat('mat_cassette_shell', 'secondary_trim', {
    color: pal.tape, roughness: 0.46, metalness: 0.04
  });
  const matTapeDark = makeMat('mat_cassette_ribbon', 'secondary_trim', {
    color: '#2A1D16', roughness: 0.34, metalness: 0.12
  });
  const matGlass = makeMat('mat_player_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matGlow = makeMat('mat_player_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matCassetteDecal = makeCanvasDecal('mat_cassette_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF6B2C';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#E6B422';
    ctx2d.fillRect(0, h * 0.28, w, h * 0.10);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, h * 0.38, w, h * 0.08);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SIDE A  ·  HI-FI C-90', 26, h * 0.20, w - 52);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('STEREO MIXTAPE 1986', 26, h * 0.88, w - 52);
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.04 });

  const matLcdDecal = makeCanvasDecal('mat_player_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#102420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('04:28  PLAY', 18, h * 0.56, w - 36);
    for (let i = 0; i < 8; i++) {
      const barH = 14 + ((i * 11) % 24);
      ctx2d.fillRect(20 + i * 26, h - 16 - barH, 16, barH);
    }
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.20, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  const matBackSpecDecal = makeCanvasDecal('mat_player_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('STEREO POCKET DECK', 20, 44, w - 40);
    ctx2d.font = '20px monospace';
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.fillText('DC 3V  ·  AUTO-REVERSE', 20, 82, w - 40);
    ctx2d.fillText('SN: RP-1986-0042', 20, 110, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.44, metalness: 0.16 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walkman_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_player_body) matByName.mat_player_body.color.set(p.body);
    if (matByName.mat_player_trim) matByName.mat_player_trim.color.set(p.trim);
    if (matByName.mat_player_metal) matByName.mat_player_metal.color.set(p.metal);
    if (matByName.mat_player_foam) matByName.mat_player_foam.color.set(p.foam);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.tape);
    if (matByName.mat_player_glow) {
      matByName.mat_player_glow.color.set(gHex);
      setDayEmissive(matByName.mat_player_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_player_glow, gHex, 1.50);
    }
    if (matByName.mat_player_lcd_decal) {
      setDayEmissive(matByName.mat_player_lcd_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_player_lcd_decal, gHex, 1.35);
    }
  });

  // 1. Primary Chassis Core + Recessed Cassette Bay
  const coreGeo = makeRoundedBox(L.bodyW, L.bodyH, L.coreD, 0.030 * S, 3, roleProfile.smoothness);
  const coreMesh = markNamedPart(makeMesh('player_chassis_core', coreGeo, matBody));
  coreMesh.position.set(0, L.chassisCenterY, L.coreCenterZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bodyW * 0.94, L.bodyH * 0.94, L.frontPanelD, 0.036 * S, L.bayRecess, 0.010 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('player_cassette_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.chassisCenterY, L.frontPanelZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Four Rubber Feet (Grounded cleanly at y = 0)
  const footGeo = makeRoundedBox(0.068 * S, L.footH, 0.056 * S, 0.008 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`player_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.34), L.footH * 0.5, sz * (L.bodyD * 0.26));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Side Metallic Trim Rails + Grip Ribs
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.88, L.coreD * 0.72, 0.006 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`player_side_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.chassisCenterY, L.coreCenterZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const ribGeo = makeRoundedBox(0.016 * S, 0.012 * S, L.coreD * 0.44, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`player_grip_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(L.bodyW * 0.5 + 0.006 * S, L.chassisCenterY - 0.14 * S + i * 0.032 * S, L.coreCenterZ);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Interior Cassette Mechanism + Spinning Reels
  const tapeZ = L.bayBackZ + L.tapeD * 0.5 + 0.004 * S;
  const tapeGeo = makeRoundedBox(L.tapeW, L.tapeH, L.tapeD, 0.008 * S, 2, 2.4);
  const tapeMesh = markNamedPart(makeMesh('cassette_body', tapeGeo, matTape));
  tapeMesh.position.set(0, L.chassisCenterY + 0.012 * S, tapeZ);
  animGroup.add(tapeMesh);
  tapeGeo.dispose();

  mountSurfaceDecal('cassette_label_decal', tapeMesh, matCassetteDecal, [L.tapeW * 0.86, L.tapeH * 0.56], {
    face: '+z', offsetUV: [0, 0.042 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const bridgeGeo = makeRoundedBox(L.tapeW * 0.68, 0.056 * S, L.tapeD + 0.010 * S, 0.006 * S, 2, 2.4);
  const bridgeMesh = makeMesh('cassette_head_bridge', bridgeGeo, matTrim);
  bridgeMesh.position.set(0, L.chassisCenterY - L.tapeH * 0.5 + 0.026 * S, tapeZ + 0.003 * S);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const cogGeo = makeBeveledExtrude(makeCogPoints(6, L.rSpool * 0.62, L.rSpool * 0.38), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const tapeRingGeo = new THREE.TorusGeometry(L.rSpool * 1.15, 0.013 * S, 8, 18);
  const spoolY = L.chassisCenterY + 0.012 * S;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${side}_pivot`, animGroup, [sx * (L.tapeW * 0.24), spoolY, tapeZ + L.tapeD * 0.5 + 0.002 * S], {
      role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
      idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    reelPivot.add(makeMesh(`cassette_reel_hub_${side}`, cogGeo, matMetal));
    const ribbon = makeMesh(`cassette_tape_wind_${side}`, tapeRingGeo, matTapeDark);
    ribbon.position.z = -0.005 * S;
    reelPivot.add(ribbon);
  }
  cogGeo.dispose();
  tapeRingGeo.dispose();

  const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, 0.024 * S, 12);
  rollerGeo.rotateX(Math.PI / 2);
  const rollerMesh = makeMesh('tape_pinch_roller', rollerGeo, matTrim);
  rollerMesh.position.set(-0.075 * S, L.chassisCenterY - L.tapeH * 0.5 - 0.020 * S, tapeZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  const headMesh = makeMesh('tape_read_head', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
  headMesh.position.set(0.025 * S, L.chassisCenterY - L.tapeH * 0.5 - 0.020 * S, tapeZ);
  animGroup.add(headMesh);

  // 3. Articulated Front Cassette Door (Hinged at +X Left Edge)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.chassisCenterY, L.doorHingeZ], {
    role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-85, 0] }, defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.15, 0] });

  const railTopH = 0.095 * S;
  const railBotH = 0.068 * S;
  const railSideW = 0.044 * S;
  const doorTop = markNamedPart(makeMesh('cassette_door_top', makeRoundedBox(L.doorW, railTopH, L.doorThick, 0.008 * S, 2, 2.5), matBody));
  doorTop.position.set(-L.doorW * 0.5, L.doorH * 0.5 - railTopH * 0.5, 0);
  const doorBot = makeMesh('cassette_door_bot', makeRoundedBox(L.doorW, railBotH, L.doorThick, 0.008 * S, 2, 2.5), matBody);
  doorBot.position.set(-L.doorW * 0.5, -L.doorH * 0.5 + railBotH * 0.5, 0);
  const winH = L.doorH - railTopH - railBotH;
  const winCenterY = (railBotH - railTopH) * 0.5;
  const doorSideGeo = makeRoundedBox(railSideW, winH + 0.012 * S, L.doorThick, 0.007 * S, 2, 2.5);
  const doorLeft = makeMesh('cassette_door_side_l', doorSideGeo, matBody);
  doorLeft.position.set(-railSideW * 0.5, winCenterY, 0);
  const doorRight = makeMesh('cassette_door_side_r', doorSideGeo, matBody);
  doorRight.position.set(-L.doorW + railSideW * 0.5, winCenterY, 0);
  doorSideGeo.dispose();

  const winW = L.doorW - railSideW * 2;
  const doorGlass = markNamedPart(makeMesh('cassette_door_glass', makeRoundedBox(winW + 0.010 * S, winH + 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlass, false));
  doorGlass.position.set(-L.doorW * 0.5, winCenterY, 0);

  const latchTab = makeMesh('cassette_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
  latchTab.position.set(-L.doorW - 0.004 * S, 0.02 * S, 0);

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 10);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const kn = makeMesh(`door_hinge_knuckle_${hi}`, hingeKnuckleGeo, matMetal);
    kn.position.set(0, hy, -0.004 * S);
    doorOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const lcdBezel = markNamedPart(makeMesh('door_lcd_bezel', makeRoundedBox(0.19 * S, 0.058 * S, 0.016 * S, 0.005 * S, 2, 2.5), matTrim));
  lcdBezel.position.set(-L.doorW * 0.5 - 0.032 * S, L.doorH * 0.5 - railTopH * 0.5, L.doorThick * 0.5 + 0.004 * S);
  const statusLed = makeMesh('player_status_led', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
  statusLed.position.set(-L.doorW * 0.16, L.doorH * 0.5 - railTopH * 0.5, L.doorThick * 0.5 + 0.006 * S);

  doorOffset.add(doorTop, doorBot, doorLeft, doorRight, doorGlass, latchTab, lcdBezel, statusLed);
  mountSurfaceDecal('door_lcd_screen', lcdBezel, matLcdDecal, [0.168 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: doorOffset
  });

  // 4. Top Transport Deck Buttons & Right Side Controls
  const topY = L.footH + L.bodyH;
  const deckTray = markNamedPart(makeMesh('top_control_tray', makeRoundedBox(L.bodyW * 0.80, 0.020 * S, L.coreD * 0.72, 0.006 * S, 2, 2.5), matTrim));
  deckTray.position.set(0, topY + 0.006 * S, L.coreCenterZ);
  animGroup.add(deckTray);

  const btnSpecs = [
    ['btn_play', -0.115 * S, 0.056 * S, 0.034 * S, matFoam],
    ['btn_stop', -0.052 * S, 0.046 * S, 0.026 * S, matMetal],
    ['btn_rew',   0.004 * S, 0.044 * S, 0.028 * S, matMetal],
    ['btn_ff',    0.058 * S, 0.044 * S, 0.028 * S, matMetal],
    ['btn_eject', 0.116 * S, 0.050 * S, 0.024 * S, matMetal]
  ];
  for (const [bName, bx, bw, bh, bMat] of btnSpecs) {
    const btn = markNamedPart(makeMesh(bName, bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, L.coreD * 0.52, 0.006 * S, 1, 2.5)), bMat));
    btn.position.set(bx, topY + 0.012 * S + bh * 0.5, L.coreCenterZ);
    animGroup.add(btn);
  }

  // Right Side (-X): Knurled Volume Wheel, Bass Switch, Headphone Jack
  const volPivot = markNamedPart(mountPivotAtLocal('volume_wheel_pivot', animGroup, [-L.bodyW * 0.5 - 0.004 * S, L.chassisCenterY + 0.08 * S, L.coreCenterZ], {
    role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
  }));
  const volGeo = makeBeveledExtrude(makeCogPoints(12, L.rWheel, L.rWheel * 0.82), 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
  volPivot.add(makeMesh('volume_wheel_mesh', volGeo, matMetal));
  volGeo.dispose();

  const bassSwitch = makeMesh('bass_boost_switch', makeRoundedBox(0.020 * S, 0.054 * S, 0.026 * S, 0.005 * S, 1, 2.5), matFoam);
  bassSwitch.position.set(-L.bodyW * 0.5 - 0.008 * S, L.chassisCenterY - 0.04 * S, L.coreCenterZ);
  animGroup.add(bassSwitch);

  const jackY = L.chassisCenterY - 0.15 * S;
  const jackCollarGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.018 * S], [L.rJack * 0.55, 0.022 * S], [0, 0.022 * S]], 12);
  jackCollarGeo.rotateZ(Math.PI * 0.5);
  const jackCollar = makeMesh('headphone_jack_collar', jackCollarGeo, matMetal);
  jackCollar.position.set(-L.bodyW * 0.5, jackY, L.coreCenterZ);
  animGroup.add(jackCollar);
  jackCollarGeo.dispose();

  // 5. Rear Back-3/4 Polish: Battery Door, Spec Plate & Screws
  const rearZ = L.coreCenterZ - L.coreD * 0.5;
  const batteryDoor = markNamedPart(makeMesh('rear_battery_door', makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.34, 0.018 * S, 0.008 * S, 2, 2.5), matTrim));
  batteryDoor.position.set(0, L.chassisCenterY - L.bodyH * 0.22, rearZ - 0.004 * S);
  animGroup.add(batteryDoor);

  mountSurfaceDecal('rear_spec_decal', coreMesh, matBackSpecDecal, [L.bodyW * 0.62, L.bodyH * 0.24], {
    face: '-z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
  screwGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.position.set(sx * (L.bodyW * 0.41), L.chassisCenterY + sy * (L.bodyH * 0.41), rearZ - 0.002 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 6. Optional Structure: Rear Steel Belt Clip + Plugged-In Retro Orange-Foam Headphones
  if (L.hasHeadphonesAndClip) {
    const clipPts = [
      [0, 0.13 * S], [0.022 * S, 0.13 * S], [0.044 * S, 0.09 * S],
      [0.042 * S, -0.10 * S], [0.056 * S, -0.14 * S], [0.034 * S, -0.145 * S],
      [0.022 * S, -0.09 * S], [0.022 * S, 0.08 * S], [0, 0.09 * S]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.082 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const clipMesh = markNamedPart(makeMesh('rear_belt_clip', clipGeo, matMetal));
    clipMesh.rotation.y = Math.PI;
    clipMesh.position.set(0, L.chassisCenterY + 0.04 * S, rearZ + 0.004 * S);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // Retro Headphones resting cleanly on floor beside -X side (zero floor lift, zero door-sweep clip)
    const hpCenterX = -L.bodyW * 0.5 - 0.22 * S;
    const hpCenterZ = -0.02 * S;
    const hpHalfSpan = 0.105 * S;
    const hpArchPts = [
      [hpCenterX - hpHalfSpan, L.rEar, hpCenterZ],
      [hpCenterX - hpHalfSpan * 0.96, L.rEar + 0.11 * S, hpCenterZ],
      [hpCenterX - hpHalfSpan * 0.55, L.rEar + 0.20 * S, hpCenterZ],
      [hpCenterX, L.rEar + 0.23 * S, hpCenterZ],
      [hpCenterX + hpHalfSpan * 0.55, L.rEar + 0.20 * S, hpCenterZ],
      [hpCenterX + hpHalfSpan * 0.96, L.rEar + 0.11 * S, hpCenterZ],
      [hpCenterX + hpHalfSpan, L.rEar, hpCenterZ]
    ];
    const hpBandGeo = makeTaperedTube(hpArchPts, 0.011 * S, 20, 8, { profile: 'strap', aspect: 2.2, widthHint: [0, 0, 1] });
    const hpBand = markNamedPart(makeMesh('headphones_band', hpBandGeo, matMetal));
    animGroup.add(hpBand);
    hpBandGeo.dispose();

    const cupShellGeo = makeLatheProfile([[0, 0], [L.rEar * 0.88, 0], [L.rEar * 0.94, 0.018 * S], [L.rEar * 0.72, 0.032 * S], [0, 0.032 * S]], 16);
    const cupFoamGeo = makeLatheProfile([[0, 0], [L.rEar * 0.96, 0.004 * S], [L.rEar, 0.018 * S], [L.rEar * 0.92, 0.030 * S], [0, 0.030 * S]], 16);
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const cx = hpCenterX + sx * hpHalfSpan;
      const shell = makeMesh(`headphone_cup_${side}`, cupShellGeo, matTrim);
      shell.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      shell.position.set(cx + sx * 0.006 * S, L.rEar, hpCenterZ);
      const foam = makeMesh(`headphone_foam_${side}`, cupFoamGeo, matFoam);
      foam.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      foam.position.set(cx + sx * 0.008 * S, L.rEar, hpCenterZ);
      animGroup.add(shell, foam);
    }
    cupShellGeo.dispose();
    cupFoamGeo.dispose();

    // Plugged-in Audio Cable from -X Jack to Right Earcup
    const plugMesh = makeMesh('headphone_jack_plug', makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
    plugMesh.position.set(-L.bodyW * 0.5 - 0.024 * S, jackY, L.coreCenterZ);
    animGroup.add(plugMesh);

    const cablePts = [
      [-L.bodyW * 0.5 - 0.036 * S, jackY, L.coreCenterZ],
      [-L.bodyW * 0.5 - 0.085 * S, jackY * 0.52, L.coreCenterZ + 0.02 * S],
      [-L.bodyW * 0.5 - 0.115 * S, 0.016 * S, hpCenterZ + 0.04 * S],
      [hpCenterX + hpHalfSpan, 0.026 * S, hpCenterZ + 0.01 * S],
      [hpCenterX + hpHalfSpan, L.rEar * 0.62, hpCenterZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0065 * S, 18, 8);
    const cableMesh = makeMesh('headphone_cable', cableGeo, matTrim);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    addAutoCollider([hpBand], { name: 'col_headphones', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

  addSocket('interior_socket', animGroup, [0, L.chassisCenterY, tapeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topY + 0.048 * S, L.coreCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider([coreMesh, bayMesh], {
    name: 'col_player_body', type: 'box', parentNode: animGroup, layer: 'prop'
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