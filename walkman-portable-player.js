// Asset: walkman_portable_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright retro stereo cassette player with hinged see-through door, spinning tape reels,
// tactile top/side controls, rear belt clip, spec plate, and optional retro foam headphones.

export const meta = {
  id: 'walkman_portable_player',
  name: 'Walkman Portable Cassette Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'audio_player', 'customizable_colorway'],
  sceneTags: ['retro', 'walkman', 'cassette', 'music', '80s', 'portable', 'audio', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cassette bay for swappable mixtapes or status FX',
    top_stack: 'Top control deck anchor for small desk props or status icons',
    slot_1: 'Top 3.5mm audio jack port for external headphones or aux accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cobalt',
      options: ['classic_cobalt', 'sport_yellow', 'stealth_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasHeadphones: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cobalt Stereo',
      values: { colorway: 'classic_cobalt', accentColor: '', bodyWidth: 0.44, hasHeadphones: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Stealth Edition',
      values: { colorway: 'stealth_graphite', accentColor: '', bodyWidth: 0.38, hasHeadphones: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Sport Yellow Open Deck',
      values: { colorway: 'sport_yellow', accentColor: '', bodyWidth: 0.52, hasHeadphones: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Session',
      values: { colorway: 'classic_cobalt', accentColor: '#00E5FF', bodyWidth: 0.46, hasHeadphones: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sport Solo Unit',
      values: { colorway: 'sport_yellow', accentColor: '#FF9E2C', bodyWidth: 0.48, hasHeadphones: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'boombox_stereo_deck',
    'crt_portable_television',
    'vinyl_turntable_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cobalt', 'sport_yellow', 'stealth_graphite'], 'classic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.54, 0.44);
  const hasHeadphones = options.hasHeadphones !== undefined ? Boolean(options.hasHeadphones) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasHeadphones, openAmount, nightMode, scale: scaleVal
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
      body: '#2C5AA0',
      trim: '#C6D0DC',
      dark: '#313742',
      rubber: '#232830',
      accent: '#F06A28',
      tape: '#E8E3D5',
      led: '#FF4B3E'
    },
    sport_yellow: {
      body: '#EAB820',
      trim: '#AEB8C4',
      dark: '#2D323A',
      rubber: '#1E2229',
      accent: '#27B8D6',
      tape: '#3A404B',
      led: '#00E5FF'
    },
    stealth_graphite: {
      body: '#434A56',
      trim: '#B8C2CE',
      dark: '#252932',
      rubber: '#1B1E24',
      accent: '#D93B4E',
      tape: '#D6D2C7',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const footH = 0.022 * S;
  const bodyW = bodyWidth * S;
  const bodyH = 0.62 * S;
  const bodyD = 0.165 * S;
  const wallBorder = 0.042 * S;
  const bayDepth = 0.072 * S;
  const bayCenterY = footH + bodyH * 0.5;
  const fasciaW = 0.095 * S;
  const doorW = bodyW - fasciaW - 0.012 * S;
  const doorH = bodyH - 0.024 * S;
  const doorThick = 0.024 * S;
  const doorHingeX = -bodyW * 0.5 + 0.012 * S;
  const doorHingeZ = bodyD * 0.5;
  const tapeW = Math.min(doorW - 0.048 * S, 0.255 * S);
  const tapeH = 0.405 * S;
  const tapeD = 0.044 * S;
  const tapeCenterX = doorHingeX + doorW * 0.5;
  const rReel = 0.036 * S;
  const reelOffsetY = 0.092 * S;
  const rWheel = 0.038 * S;
  const rJack = 0.018 * S;
  const rEarPad = 0.082 * S;
  const hpCenterX = bodyW * 0.5 + rEarPad * 1.45 + 0.085 * S;
  const hpArchH = 0.36 * S;
  const hpHalfSpan = 0.092 * S;
  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, wallBorder, bayDepth, bayCenterY,
    fasciaW, doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    tapeW, tapeH, tapeD, tapeCenterX, rReel, reelOffsetY, rWheel, rJack,
    rEarPad, hpCenterX, hpArchH, hpHalfSpan
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_walkman_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.52, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_walkman_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_walkman_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.74
  });
  const matRubber = makeMat('mat_walkman_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_walkman_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'cloth_fold'
  });
  const matTape = makeMat('mat_cassette_shell', 'primary_surface', {
    color: pal.tape, roughness: 0.56, metalness: 0.04
  });
  const matReelHub = makeMat('mat_reel_hub', 'secondary_trim', {
    color: '#F2F4F7', roughness: 0.46, metalness: 0.06
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: '#CFEAF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_walkman_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_walkman_body) matByName.mat_walkman_body.color.set(p.body);
    if (matByName.mat_walkman_trim) matByName.mat_walkman_trim.color.set(p.trim);
    if (matByName.mat_walkman_dark) matByName.mat_walkman_dark.color.set(p.dark);
    if (matByName.mat_walkman_rubber) matByName.mat_walkman_rubber.color.set(p.rubber);
    if (matByName.mat_walkman_accent) matByName.mat_walkman_accent.color.set(aHex);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.tape);
    if (matByName.mat_walkman_led) {
      matByName.mat_walkman_led.color.set(lHex);
      setDayEmissive(matByName.mat_walkman_led, lHex, 0.22);
      setNightEmissive(matByName.mat_walkman_led, lHex, 1.55);
    }
  });

  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallBorder, L.bayDepth, 0.014 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('walkman_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.008 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`walkman_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.036 * S, L.bodyD + 0.014 * S, 0.010 * S, 2, smoothVal));
  const botBumper = makeMesh('walkman_bottom_bumper', bumperGeo, matRubber);
  botBumper.position.set(0, L.footH + 0.022 * S, 0);
  animGroup.add(botBumper);
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.028 * S, L.bodyD + 0.010 * S, 0.010 * S, 2, smoothVal));
  const topCap = makeMesh('walkman_top_trim', topCapGeo, matTrim);
  topCap.position.set(0, L.footH + L.bodyH - 0.012 * S, 0);
  animGroup.add(topCap);
  bumperGeo.dispose();
  topCapGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW, L.bodyH - 0.052 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  const fasciaMesh = markNamedPart(makeMesh('walkman_control_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(L.bodyW * 0.5 - L.fasciaW * 0.5 - 0.006 * S, L.bayCenterY, L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const ledBezel = makeMesh('walkman_led_bezel', ledBezelGeo, matDark);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.bodyW * 0.5 - L.fasciaW * 0.5 - 0.006 * S, L.footH + L.bodyH - 0.105 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('walkman_led_lens', ledGeo, matLed, false));
  ledMesh.position.set(L.bodyW * 0.5 - L.fasciaW * 0.5 - 0.006 * S, L.footH + L.bodyH - 0.105 * S, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const matFasciaDecal = makeCanvasDecal('mat_fascia_eq_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BATT', w * 0.5, 42, w - 24);
    ctx2d.fillText('PLAY', w * 0.5, 80, w - 24);
    const barColors = ['#3FB950', '#3FB950', '#EAB820', '#F06A28', '#FF4B3E'];
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(26, 112 + i * 24, w - 52, 14);
    }
    ctx2d.fillStyle = '#C6D0DC';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('AUTO REV', w * 0.5, h - 22, w - 24);
  }, {
    width: 128, height: 256, roughness: 0.30, metalness: 0.15,
    dayEmissive: '#10141C', dayEmissiveIntensity: 0.05,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
  });
  mountSurfaceDecal('walkman_fascia_meter', fasciaMesh, matFasciaDecal, [L.fasciaW * 0.72, L.bodyH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bayBackZ = L.bodyD * 0.5 - L.bayDepth + 0.006 * S;
  const tapeHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const tapeHead = makeMesh('bay_magnetic_head', tapeHeadGeo, matTrim);
  tapeHead.position.set(L.tapeCenterX, L.footH + L.wallBorder + 0.022 * S, bayBackZ + 0.018 * S);
  animGroup.add(tapeHead);
  tapeHeadGeo.dispose();

  const rollerGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.028 * S, 10);
  const roller = makeMesh('bay_pinch_roller', rollerGeo, matRubber);
  roller.rotation.x = Math.PI * 0.5;
  roller.position.set(L.tapeCenterX + 0.068 * S, L.footH + L.wallBorder + 0.026 * S, bayBackZ + 0.022 * S);
  animGroup.add(roller);
  rollerGeo.dispose();

  const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tapeW, L.tapeH, L.tapeD, 0.008 * S, 2, 2.5));
  const tapeMesh = markNamedPart(makeMesh('cassette_shell', tapeGeo, matTape));
  tapeMesh.position.set(L.tapeCenterX, L.bayCenterY + 0.018 * S, bayBackZ + L.tapeD * 0.5 + 0.004 * S);
  animGroup.add(tapeMesh);
  tapeGeo.dispose();

  const tapeBridgeGeo = makeBeveledExtrude([
    [-L.tapeW * 0.34, -0.026 * S],
    [L.tapeW * 0.34, -0.026 * S],
    [L.tapeW * 0.28, 0.026 * S],
    [-L.tapeW * 0.28, 0.026 * S]
  ], L.tapeD + 0.008 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const tapeBridge = makeMesh('cassette_head_bridge', tapeBridgeGeo, matDark);
  tapeBridge.position.set(L.tapeCenterX, L.bayCenterY + 0.018 * S - L.tapeH * 0.5 + 0.022 * S, bayBackZ + L.tapeD * 0.5 + 0.005 * S);
  animGroup.add(tapeBridge);
  tapeBridgeGeo.dispose();

  const matTapeLabel = makeCanvasDecal('mat_cassette_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F2E4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F06A28';
    ctx2d.fillRect(14, 16, w - 28, 34);
    ctx2d.fillStyle = '#EAB820';
    ctx2d.fillRect(14, 54, w - 28, 18);
    ctx2d.fillStyle = '#2C5AA0';
    ctx2d.fillRect(14, 76, w - 28, 12);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIX TAPE C-90', w * 0.5, 42, w - 40);
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(36, 114, w - 72, 162);
    ctx2d.fillStyle = '#555E6B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SIDE A · HIGH BIAS', w * 0.5, h - 24, w - 40);
  }, { width: 256, height: 320, roughness: 0.62, metalness: 0.02 });
  mountSurfaceDecal('cassette_label_decal', tapeMesh, matTapeLabel, [L.tapeW * 0.86, L.tapeH * 0.78], {
    face: '+z',
    offsetUV: [0, 0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const reelZ = bayBackZ + L.tapeD + 0.008 * S;
  const spoolGeo = new THREE.CylinderGeometry(L.rReel * 1.18, L.rReel * 1.18, 0.012 * S, 18);
  const hubGeo = makeBeveledExtrude(makeCogPoints(6, L.rReel * 0.72, L.rReel * 0.46, 0.42), 0.016 * S, 0.002 * S, {
    axis: 'z', bevelSegments: 1
  });
  for (const [rName, dy] of [['reel_top_pivot', L.reelOffsetY], ['reel_bot_pivot', -L.reelOffsetY]]) {
    const rPivot = markNamedPart(mountPivotAtLocal(rName, animGroup, [L.tapeCenterX, L.bayCenterY + 0.028 * S + dy, reelZ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const spool = makeMesh(`${rName}_spool`, spoolGeo, matRubber);
    spool.rotation.x = Math.PI * 0.5;
    rPivot.add(spool);
    const hub = makeMesh(`${rName}_hub`, hubGeo, matReelHub);
    hub.position.set(0, 0, 0.004 * S);
    rPivot.add(hub);
  }
  spoolGeo.dispose();
  hubGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.15, 0] });

  const winW = L.doorW * 0.58;
  const winH = L.doorH * 0.54;
  const winCY = -0.025 * S;
  const doorOuterPts = [
    [0, -L.doorH * 0.5],
    [L.doorW, -L.doorH * 0.5],
    [L.doorW, L.doorH * 0.5],
    [0, L.doorH * 0.5]
  ];
  const winHolePts = [
    [L.doorW * 0.5 - winW * 0.5, winCY - winH * 0.5],
    [L.doorW * 0.5 - winW * 0.5, winCY + winH * 0.5],
    [L.doorW * 0.5 + winW * 0.5, winCY + winH * 0.5],
    [L.doorW * 0.5 + winW * 0.5, winCY - winH * 0.5]
  ];
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorOuterPts, L.doorThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [winHolePts]
  }));
  const doorFrame = markNamedPart(makeMesh('cassette_door_frame', doorFrameGeo, matBody));
  doorFrame.position.set(0, 0, L.doorThick * 0.5);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const glassGeo = makeRoundedBox(winW + 0.008 * S, winH + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('cassette_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, winCY, L.doorThick * 0.5);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  const headerH = 0.095 * S;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.028 * S, headerH, 0.012 * S, 0.004 * S, 1, 2.6));
  const headerPlate = makeMesh('door_header_plate', headerGeo, matTrim);
  headerPlate.position.set(L.doorW * 0.5, L.doorH * 0.5 - headerH * 0.5 - 0.018 * S, L.doorThick + 0.004 * S);
  doorOffset.add(headerPlate);
  headerGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_door_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F06A28';
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('STEREO', 24, 54, w - 140);
    ctx2d.fillStyle = '#A9B8C8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PORTABLE CASSETTE', 24, 86, w - 48);
    ctx2d.fillStyle = '#F06A28';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('TPS-79', w - 24, 50, 110);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.25 });
  mountSurfaceDecal('door_brand_decal', headerPlate, matBrandDecal, [(L.doorW - 0.044 * S), headerH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const latch = makeMesh('door_latch_clasp', latchGeo, matTrim);
  latch.position.set(L.doorW - 0.004 * S, 0.012 * S, L.doorThick * 0.5);
  doorOffset.add(latch);
  latchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 10);
  for (const [hTag, hy] of [['top', L.doorH * 0.30], ['bot', -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_${hTag}`, hingeKnuckleGeo, matDark);
    knuckle.position.set(0, hy, 0);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const topDeckY = L.footH + L.bodyH + 0.004 * S;
  const btnSpecs = [
    ['btn_play', -L.bodyW * 0.28, 0.072 * S, 0.036 * S, matAccent],
    ['btn_ff', -L.bodyW * 0.09, 0.056 * S, 0.044 * S, matTrim],
    ['btn_rew', L.bodyW * 0.07, 0.056 * S, 0.044 * S, matTrim],
    ['btn_stop', L.bodyW * 0.23, 0.058 * S, 0.048 * S, matDark]
  ];
  for (const [bName, bx, bw, bh, bMat] of btnSpecs) {
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, 0.072 * S, 0.008 * S, 2, 2.8));
    const bMesh = markNamedPart(makeMesh(bName, bGeo, bMat));
    bMesh.position.set(bx, topDeckY + bh * 0.5 - 0.008 * S, -0.012 * S);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.016 * S], [L.rJack * 0.72, 0.020 * S], [0, 0.020 * S]
  ], 14);
  for (const [jTag, jx] of [['a', L.bodyW * 0.37], ['b', L.bodyW * 0.37 - 0.048 * S]]) {
    const jack = makeMesh(`jack_phones_${jTag}`, jackGeo, matTrim);
    jack.position.set(jx, topDeckY - 0.004 * S, 0.036 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('volume_dial_pivot', animGroup, [L.bodyW * 0.5 + 0.002 * S, L.footH + L.bodyH * 0.68, 0], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-150, 150] }
  }));
  const wheelGeo = makeBeveledExtrude(makeCogPoints(16, L.rWheel, L.rWheel * 0.84, 0.45), 0.026 * S, 0.003 * S, {
    axis: 'x', bevelSegments: 1
  });
  const wheelMesh = makeMesh('volume_dial_wheel', wheelGeo, matDark);
  dialPivot.add(wheelMesh);
  wheelGeo.dispose();

  const eqBayGeo = makeRecessedPanel(0.026 * S, 0.165 * S, 0.088 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
  const eqBay = makeMesh('side_eq_bay', eqBayGeo, matDark);
  eqBay.position.set(L.bodyW * 0.5 + 0.004 * S, L.footH + L.bodyH * 0.36, 0);
  animGroup.add(eqBay);
  eqBayGeo.dispose();

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  for (const [sIdx, sz, syOff] of [[1, -0.022 * S, 0.024 * S], [2, 0, -0.014 * S], [3, 0.022 * S, 0.018 * S]]) {
    const cap = makeMesh(`eq_slider_${sIdx}`, sliderGeo, sIdx === 2 ? matAccent : matTrim);
    cap.position.set(L.bodyW * 0.5 + 0.012 * S, L.footH + L.bodyH * 0.36 + syOff, sz);
    animGroup.add(cap);
  }
  sliderGeo.dispose();

  const backDoorGeo = makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.32, 0.014 * S, 0.006 * S, 1, 2.6);
  const backDoor = markNamedPart(makeMesh('back_battery_door', backDoorGeo, matDark));
  backDoor.position.set(0, L.footH + L.bodyH * 0.24, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(backDoor);
  backDoorGeo.dispose();

  const ribGeo = makeRoundedBox(L.bodyW * 0.42, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`back_grip_rib_${ri + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.footH + L.bodyH * 0.29 - ri * 0.022 * S, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_back_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C2CE';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL RP-790 STEREO', 28, 56, w - 56);
    ctx2d.fillStyle = '#A4B0BE';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('DC 3V (AA x 2) · PHONES 32 OHM', 28, 96, w - 56);
    ctx2d.fillText('OPENPOLY RETRO TECH SERIES', 28, 130, w - 56);
    ctx2d.fillStyle = '#F06A28';
    ctx2d.fillRect(28, 152, w - 56, 10);
  }, { width: 512, height: 192, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('back_spec_plate', chassisMesh, matSpecDecal, [L.bodyW * 0.72, L.bodyH * 0.20], {
    face: '-z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const clipBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const clipBoss = makeMesh('belt_clip_boss', clipBossGeo, matDark);
  clipBoss.position.set(0, L.footH + L.bodyH * 0.78, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(clipBoss);
  clipBossGeo.dispose();

  const clipPts = [
    [0, L.footH + L.bodyH * 0.79, -L.bodyD * 0.5 - 0.006 * S],
    [0, L.footH + L.bodyH * 0.79, -L.bodyD * 0.5 - 0.044 * S],
    [0, L.footH + L.bodyH * 0.62, -L.bodyD * 0.5 - 0.048 * S],
    [0, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.032 * S],
    [0, L.footH + L.bodyH * 0.38, -L.bodyD * 0.5 - 0.050 * S]
  ];
  const clipGeo = makeTaperedTube(clipPts, [0.024 * S, 0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S], 18, 8, {
    profile: 'strap', aspect: 0.28, widthHint: [1, 0, 0]
  });
  const clipMesh = markNamedPart(makeMesh('back_belt_clip', clipGeo, matTrim));
  animGroup.add(clipMesh);
  clipGeo.dispose();

  let hpGroup = null;
  if (hasHeadphones) {
    hpGroup = markNamedPart(makeGroup('retro_headphones'));
    animGroup.add(hpGroup);

    const padCenterY = L.rEarPad + 0.006 * S;
    const archPts = [];
    const archSteps = 14;
    for (let i = 0; i <= archSteps; i++) {
      const t = i / archSteps;
      const ang = Math.PI * (1 - t);
      const ax = L.hpCenterX + Math.cos(ang) * L.hpHalfSpan * 1.12;
      const ay = padCenterY + Math.sin(ang) * (L.hpArchH - padCenterY);
      archPts.push([ax, ay, 0]);
    }
    const bandGeo = makeTaperedTube(archPts, 0.014 * S, 24, 8, {
      profile: 'strap', aspect: 0.35, widthHint: [0, 0, 1]
    });
    const bandMesh = makeMesh('hp_headband', bandGeo, matTrim);
    hpGroup.add(bandMesh);
    bandGeo.dispose();

    const cupShellGeo = makeLatheProfile([
      [0, 0], [L.rEarPad * 0.72, 0], [L.rEarPad * 0.78, 0.014 * S],
      [L.rEarPad * 0.56, 0.032 * S], [0, 0.034 * S]
    ], 18);
    const padGeo = new THREE.TorusGeometry(L.rEarPad * 0.62, L.rEarPad * 0.36, 10, 20);
    const padCoreGeo = new THREE.CylinderGeometry(L.rEarPad * 0.58, L.rEarPad * 0.58, 0.026 * S, 16);

    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const cx = L.hpCenterX + sx * L.hpHalfSpan;
      const cup = makeMesh(`hp_cup_${sideTag}`, cupShellGeo, matDark);
      cup.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cup.position.set(cx + sx * 0.012 * S, padCenterY, 0);
      hpGroup.add(cup);

      const pad = makeMesh(`hp_foam_${sideTag}`, padGeo, matAccent);
      pad.rotation.y = Math.PI * 0.5;
      pad.position.set(cx - sx * 0.008 * S, padCenterY, 0);
      hpGroup.add(pad);

      const core = makeMesh(`hp_driver_${sideTag}`, padCoreGeo, matAccent);
      core.rotation.z = Math.PI * 0.5;
      core.position.set(cx - sx * 0.006 * S, padCenterY, 0);
      hpGroup.add(core);
    }
    cupShellGeo.dispose();
    padGeo.dispose();
    padCoreGeo.dispose();

    const plugGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.014 * S, 0.044 * S], [0.009 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const plug = makeMesh('hp_audio_plug', plugGeo, matRubber);
    plug.position.set(L.bodyW * 0.37, topDeckY + 0.004 * S, 0.036 * S);
    hpGroup.add(plug);
    plugGeo.dispose();

    const cablePts = [
      [L.bodyW * 0.37, topDeckY + 0.052 * S, 0.036 * S],
      [L.bodyW * 0.48, topDeckY + 0.115 * S, 0.052 * S],
      [L.bodyW * 0.5 + 0.065 * S, L.footH + L.bodyH * 0.58, 0.068 * S],
      [L.bodyW * 0.5 + 0.058 * S, L.footH + L.bodyH * 0.18, 0.054 * S],
      [L.hpCenterX - L.hpHalfSpan - 0.012 * S, padCenterY - 0.032 * S, 0.022 * S],
      [L.hpCenterX - L.hpHalfSpan, padCenterY, 0]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0085 * S, 28, 8, { profile: 'round' });
    const cableMesh = makeMesh('hp_audio_cable', cableGeo, matRubber);
    hpGroup.add(cableMesh);
    cableGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.tapeCenterX, L.bayCenterY + 0.018 * S, bayBackZ + L.tapeD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topDeckY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.37, topDeckY + 0.018 * S, 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh, doorFrame], {
    name: 'col_walkman_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hpGroup) {
    addAutoCollider(hpGroup, {
      name: 'col_retro_headphones',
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