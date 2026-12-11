// Asset: retro_cassette_walkman | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic stylized portable cassette player with hinged viewing door, spinning reels, mixtape & optional foam headphones.

export const meta = {
  id: 'retro_cassette_walkman',
  name: 'Retro Cassette Walkman',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'walkman', 'cassette', 'music', 'audio', '80s', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cassette deck bay for mixtapes or status FX',
    top_stack: 'Top deck center for stacking small retro props or stickers',
    slot_1: 'Top 3.5mm PHONES A jack for audio cables or equalizer FX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_blue',
      options: ['classic_blue', 'sport_yellow', 'stealth_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.54,
      max: 0.72,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Blue Walkman',
      values: { colorway: 'classic_blue', accentColor: '', bodyWidth: 0.62, hasHeadphones: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Slim Player',
      values: { colorway: 'stealth_chrome', accentColor: '', bodyWidth: 0.54, hasHeadphones: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Sport Edition Open Deck',
      values: { colorway: 'sport_yellow', accentColor: '', bodyWidth: 0.72, hasHeadphones: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Mixtape Glow',
      values: { colorway: 'stealth_chrome', accentColor: '#00E5FF', bodyWidth: 0.64, hasHeadphones: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Studio Deck',
      values: { colorway: 'sport_yellow', accentColor: '#FF5E3A', bodyWidth: 0.68, hasHeadphones: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'retro_boombox_stereo',
    'vintage_crt_monitor',
    'floppy_disk_storage_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_blue', 'sport_yellow', 'stealth_chrome'], 'classic_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.54, 0.72, 0.62);
  const hasHeadphones = options.hasHeadphones !== undefined ? Boolean(options.hasHeadphones) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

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
    classic_blue:   { body: '#2F63A8', trim: '#C6D0DB', dark: '#2E343E', foam: '#FF6A2B', tape: '#F2E7D0', led: '#FF5E3A' },
    sport_yellow:   { body: '#E8B828', trim: '#3B424D', dark: '#232830', foam: '#2F6FD6', tape: '#FFF6E5', led: '#00E5FF' },
    stealth_chrome: { body: '#3C434F', trim: '#B8C4D0', dark: '#22262E', foam: '#FF7A2F', tape: '#E6EBF2', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_blue;
  const ledHex = resolveHex(accentColor, pal.led);
  const foamHex = resolveHex(accentColor, pal.foam);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.86 * S;
  const bodyD = 0.28 * S;
  const footH = 0.024 * S;
  const frameBorder = 0.052 * S;
  const recessD = 0.096 * S;
  const topDeckY = footH + bodyH;
  const centerY = footH + bodyH * 0.5;
  const doorW = bodyW - 0.088 * S;
  const doorH = bodyH - 0.068 * S;
  const doorThick = 0.026 * S;
  const doorHingeX = -bodyW * 0.5 + 0.022 * S;
  const doorTopH = 0.064 * S;
  const doorBotH = 0.145 * S;
  const doorSideW = 0.054 * S;
  const tapeW = bodyW - 0.16 * S;
  const tapeH = 0.56 * S;
  const tapeD = 0.048 * S;
  const rReel = 0.056 * S;
  const reelOffsetY = 0.135 * S;
  const rJack = 0.022 * S;
  const rEar = 0.135 * S;
  const cupThick = 0.064 * S;
  const cupX = bodyW * 0.5 + cupThick * 0.5 + 0.012 * S;
  const cupY = centerY + 0.03 * S;
  const bandZ = -0.018 * S;
  const bandTopY = topDeckY + 0.22 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, frameBorder, recessD, topDeckY, centerY,
    doorW, doorH, doorThick, doorHingeX, doorTopH, doorBotH, doorSideW,
    tapeW, tapeH, tapeD, rReel, reelOffsetY, rJack,
    rEar, cupThick, cupX, cupY, bandZ, bandTopY,
    hasHeadphones
  });

  const smoothVal = roleProfile.smoothness || 2.45;

  const matBody = makeMat('mat_walkman_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78,
    weathering: 'subtle', microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_walkman_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matDark = makeMat('mat_walkman_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.64, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_walkman_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_walkman_foam', 'cloth_accent', {
    color: foamHex, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTapeShell = makeMat('mat_walkman_tape', 'primary_surface', {
    color: pal.tape, roughness: 0.48, metalness: 0.04
  });
  const matReelHub = makeMat('mat_walkman_reel', 'secondary_trim', {
    color: '#EEF2F7', roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_walkman_glass', 'glass_clear', {
    color: '#CFE9F7', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_walkman_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_blue;
    const lHex = rHex(applied.accentColor, p.led);
    const fHex = rHex(applied.accentColor, p.foam);
    if (matByName.mat_walkman_body) matByName.mat_walkman_body.color.set(p.body);
    if (matByName.mat_walkman_trim) matByName.mat_walkman_trim.color.set(p.trim);
    if (matByName.mat_walkman_dark) matByName.mat_walkman_dark.color.set(p.dark);
    if (matByName.mat_walkman_foam) matByName.mat_walkman_foam.color.set(fHex);
    if (matByName.mat_walkman_tape) matByName.mat_walkman_tape.color.set(p.tape);
    if (matByName.mat_walkman_led) {
      matByName.mat_walkman_led.color.set(lHex);
      setDayEmissive(matByName.mat_walkman_led, lHex, 0.24);
      setNightEmissive(matByName.mat_walkman_led, lHex, 1.45);
    }
  });

  // 1. Primary Chassis with true front hollow cassette bay
  const chassisGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.frameBorder, L.recessD, 0.018 * S,
    { upAxis: '+z' }
  );
  const chassisMesh = markNamedPart(makeMesh('walkman_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.centerY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Rubber bumper feet
  const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.088 * S, 0.008 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`walkman_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.bodyW * 0.5 - 0.072 * S),
        L.footH * 0.5,
        sz * (L.bodyD * 0.5 - 0.064 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Right-side (+X) iconic brushed aluminum control strip & faders
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.056 * S, L.bodyD * 0.78, 0.010 * S, 2, 2.5));
  const sidePlate = markNamedPart(makeMesh('walkman_side_plate', sidePlateGeo, matTrim));
  sidePlate.position.set(L.bodyW * 0.5 + 0.006 * S, L.centerY, 0);
  animGroup.add(sidePlate);
  sidePlateGeo.dispose();

  const sliderTrackGeo = makeRoundedBox(0.014 * S, 0.22 * S, 0.032 * S, 0.004 * S, 1, 2.4);
  const sliderKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.042 * S, 0.006 * S, 1, 2.5));
  for (const [idx, dz, ky] of [[1, 0.046 * S, 0.04 * S], [2, -0.046 * S, -0.02 * S]]) {
    const track = makeMesh(`walkman_vol_track_${idx}`, sliderTrackGeo, matDark);
    track.position.set(L.bodyW * 0.5 + 0.022 * S, L.centerY + 0.14 * S, dz);
    animGroup.add(track);
    const knob = makeMesh(`walkman_vol_knob_${idx}`, sliderKnobGeo, matDark);
    knob.position.set(L.bodyW * 0.5 + 0.030 * S, L.centerY + 0.14 * S + ky, dz);
    animGroup.add(knob);
  }
  sliderTrackGeo.dispose();
  sliderKnobGeo.dispose();

  const toneSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.046 * S, 0.007 * S, 1, 2.5));
  const toneSwitch = makeMesh('walkman_tone_switch', toneSwitchGeo, matFoam);
  toneSwitch.position.set(L.bodyW * 0.5 + 0.026 * S, L.centerY - 0.14 * S, 0);
  animGroup.add(toneSwitch);
  toneSwitchGeo.dispose();

  // DC 3V jack collar on lower +X side
  const dcJackGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const dcJack = makeMesh('walkman_dc_jack', dcJackGeo, matTrim);
  dcJack.rotation.z = -Math.PI * 0.5;
  dcJack.position.set(L.bodyW * 0.5 + 0.016 * S, L.footH + 0.12 * S, 0);
  animGroup.add(dcJack);
  dcJackGeo.dispose();

  // 2. Interior Recessed Deck, Magnetic Head, Spinning Reels & Cassette Tape
  const deckBackZ = L.bodyD * 0.5 - L.recessD + 0.008 * S;
  const deckPlateGeo = makeRoundedBox(L.bodyW - L.frameBorder * 2.15, L.bodyH - L.frameBorder * 2.15, 0.014 * S, 0.006 * S, 1, 2.4);
  const deckPlate = markNamedPart(makeMesh('walkman_deck_plate', deckPlateGeo, matDark));
  deckPlate.position.set(0, L.centerY, deckBackZ);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  // Magnetic read head & pinch roller at bottom of bay
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const readHead = makeMesh('walkman_tape_head', headGeo, matTrim);
  readHead.position.set(0, L.footH + L.frameBorder + 0.048 * S, deckBackZ + 0.024 * S);
  animGroup.add(readHead);
  headGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, -0.022 * S], [0.024 * S, -0.022 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const pinchRoller = makeMesh('walkman_pinch_roller', rollerGeo, matRubber);
  pinchRoller.rotation.x = Math.PI * 0.5;
  pinchRoller.position.set(0.11 * S, L.footH + L.frameBorder + 0.052 * S, deckBackZ + 0.028 * S);
  animGroup.add(pinchRoller);
  rollerGeo.dispose();

  // Cassette Tape Body inside bay
  const tapeZ = deckBackZ + L.tapeD * 0.5 + 0.008 * S;
  const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tapeW, L.tapeH, L.tapeD, 0.012 * S, 2, 2.4));
  const tapeMesh = markNamedPart(makeMesh('walkman_cassette_tape', tapeGeo, matTapeShell));
  tapeMesh.position.set(0, L.centerY + 0.02 * S, tapeZ);
  animGroup.add(tapeMesh);
  tapeGeo.dispose();

  // Lower cassette trapezoid head bridge
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.tapeW * 0.34, 0], [L.tapeW * 0.34, 0], [L.tapeW * 0.28, 0.068 * S], [-L.tapeW * 0.28, 0.068 * S]],
    L.tapeD + 0.008 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const tapeBridge = makeMesh('walkman_cassette_bridge', bridgeGeo, matDark);
  tapeBridge.position.set(0, L.centerY + 0.02 * S - L.tapeH * 0.5 + 0.004 * S, tapeZ);
  animGroup.add(tapeBridge);
  bridgeGeo.dispose();

  // Mixtape 512px label decal on cassette front
  const matTapeLabel = makeCanvasDecal('mat_walkman_tape_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF5E3A';
    ctx2d.fillRect(0, 0, w, h * 0.26);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, h * 0.26, w, h * 0.14);
    ctx2d.fillStyle = '#2F63A8';
    ctx2d.fillRect(0, h * 0.40, w, h * 0.10);
    ctx2d.strokeStyle = '#2E343E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SIDE A  90', 26, h * 0.19, w * 0.55);
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYNTHWAVE MIX', w * 0.5, h * 0.78, w - 44);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.04, transparent: false });

  mountSurfaceDecal('cassette_label_decal', tapeMesh, matTapeLabel, [L.tapeW * 0.84, L.tapeH * 0.34], {
    face: '+z',
    offsetUV: [0, L.tapeH * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Two spinning tape reels (top & bottom vertical orientation like a real Walkman!)
  const cogPts = makeCogPoints(6, L.rReel, L.rReel * 0.68, 0.48);
  const reelCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.022 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const tapeRollGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rReel * 1.48, -0.012 * S], [L.rReel * 1.48, 0.012 * S], [0, 0.012 * S]
  ], 18);

  for (const [tag, dy, rollScale] of [['l', L.reelOffsetY, 1.0], ['r', -L.reelOffsetY, 0.82]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${tag}_pivot`, animGroup, [
      0, L.centerY + 0.02 * S + dy, tapeZ + L.tapeD * 0.5 + 0.006 * S
    ], {
      role: 'reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const rollMesh = makeMesh(`walkman_tape_roll_${tag}`, tapeRollGeo, matRubber);
    rollMesh.rotation.x = Math.PI * 0.5;
    rollMesh.scale.set(rollScale, 1, rollScale);
    rollMesh.position.set(0, 0, -0.010 * S);
    reelPivot.add(rollMesh);

    const cogMesh = makeMesh(`walkman_reel_hub_${tag}`, reelCogGeo, matReelHub);
    reelPivot.add(cogMesh);
  }
  reelCogGeo.dispose();
  tapeRollGeo.dispose();

  // 3. Hinged Front Cassette Door (viewer-left hinge at -X, swings outward toward +Z via -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    L.doorHingeX, L.centerY, L.bodyD * 0.5 + 0.006 * S
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.15, 0] });

  const winW = L.doorW - L.doorSideW * 2;
  const winH = L.doorH - L.doorTopH - L.doorBotH;
  const winCenterY = (L.doorBotH - L.doorTopH) * 0.5;

  const doorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorTopH, L.doorThick, 0.008 * S, 2, 2.4));
  const doorTop = makeMesh('walkman_door_top', doorTopGeo, matBody);
  doorTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorTopH * 0.5, L.doorThick * 0.5);
  doorOffset.add(doorTop);
  doorTopGeo.dispose();

  const doorBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorBotH, L.doorThick, 0.008 * S, 2, 2.4));
  const doorBot = markNamedPart(makeMesh('walkman_door_bottom', doorBotGeo, matBody));
  doorBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorBotH * 0.5, L.doorThick * 0.5);
  doorOffset.add(doorBot);
  doorBotGeo.dispose();

  const doorSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorSideW, winH + 0.012 * S, L.doorThick, 0.007 * S, 2, 2.4));
  const doorSideL = makeMesh('walkman_door_side_l', doorSideGeo, matBody);
  doorSideL.position.set(L.doorSideW * 0.5, winCenterY, L.doorThick * 0.5);
  doorOffset.add(doorSideL);

  const doorSideR = makeMesh('walkman_door_side_r', doorSideGeo, matTrim);
  doorSideR.position.set(L.doorW - L.doorSideW * 0.5, winCenterY, L.doorThick * 0.5);
  doorOffset.add(doorSideR);
  doorSideGeo.dispose();

  // Clear acrylic viewing window inside door frame
  const glassGeo = makeRoundedBox(winW + 0.008 * S, winH + 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('walkman_door_window', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, winCenterY, L.doorThick * 0.48);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  // Twin metallic hinge knuckles bridging door to chassis
  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S], [0.014 * S, -0.024 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [kIdx, ky] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`walkman_hinge_knuckle_${kIdx}`, knuckleGeo, matTrim);
    knuckle.position.set(0.004 * S, ky, -0.004 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Glowing EQ/Power strip on lower door bezel
  const vuBarGeo = makeRoundedBox(L.doorW * 0.32, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const vuBar = markNamedPart(makeMesh('walkman_vu_led_bar', vuBarGeo, matLed, false));
  vuBar.position.set(L.doorW * 0.74, -L.doorH * 0.5 + L.doorBotH * 0.76, L.doorThick + 0.002 * S);
  doorOffset.add(vuBar);
  vuBarGeo.dispose();

  // Front Walkman typography badge decal on lower door bezel
  const matFrontBadge = makeCanvasDecal('mat_walkman_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6D0DB';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SOUNDMAN', 26, h * 0.54, w * 0.62);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('STEREO CASSETTE · TPS-80', 26, h * 0.82, w - 48);
  }, { width: 512, height: 144, roughness: 0.28, metalness: 0.35, transparent: false });

  mountSurfaceDecal('walkman_front_badge', doorBot, matFrontBadge, [L.doorW * 0.80, L.doorBotH * 0.58], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 4. Top Deck Transport Buttons, Hinged Orange Lever, Twin 3.5mm Jacks & Power LED
  const topBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, 0.026 * S, L.bodyD * 0.74, 0.008 * S, 2, 2.5));
  const topBezel = markNamedPart(makeMesh('walkman_top_bezel', topBezelGeo, matTrim));
  topBezel.position.set(0, L.topDeckY + 0.008 * S, 0);
  animGroup.add(topBezel);
  topBezelGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.088 * S, 0.010 * S, 2, 2.5));
  for (const [bName, bx, bMat] of [
    ['btn_stop', 0.02 * S, matTrim],
    ['btn_rew', 0.105 * S, matDark],
    ['btn_ff', 0.190 * S, matDark]
  ]) {
    const btn = makeMesh(`walkman_${bName}`, btnGeo, bMat);
    btn.position.set(bx, L.topDeckY + 0.036 * S, -0.01 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Articulated orange PLAY / HOTLINE lever button
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -0.075 * S, L.topDeckY + 0.018 * S, -0.055 * S
  ], {
    role: 'play_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 0] }
  }));
  const playBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.064 * S, 0.105 * S, 0.012 * S, 2, 2.5));
  const playBtn = makeMesh('walkman_btn_play', playBtnGeo, matFoam);
  playBtn.position.set(0, 0.024 * S, 0.048 * S);
  leverPivot.add(playBtn);
  playBtnGeo.dispose();

  // Twin 3.5mm Headphone Jacks (PHONES A / B) on top viewer-left (-X)
  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.024 * S], [L.rJack * 0.72, 0.028 * S], [0, 0.028 * S]
  ], 14);
  for (const [jTag, jx] of [['a', -L.bodyW * 0.34], ['b', -L.bodyW * 0.24]]) {
    const jack = makeMesh(`walkman_jack_${jTag}`, jackGeo, matTrim);
    jack.position.set(jx, L.topDeckY + 0.012 * S, 0.024 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // Top Power LED Dome
  const ledDomeGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const ledDome = makeMesh('walkman_power_led', ledDomeGeo, matLed, false);
  ledDome.position.set(-L.bodyW * 0.34, L.topDeckY + 0.022 * S, -0.048 * S);
  animGroup.add(ledDome);
  ledDomeGeo.dispose();

  // 5. Back Face Detail (Belt Clip, Battery Door, Spec Plate, Screws)
  const clipPts = [
    [-0.012 * S, 0.14 * S], [0.024 * S, 0.14 * S], [0.056 * S, 0.11 * S],
    [0.058 * S, -0.14 * S], [0.036 * S, -0.17 * S], [0.022 * S, -0.14 * S],
    [0.036 * S, -0.11 * S], [0.036 * S, 0.095 * S], [-0.012 * S, 0.105 * S]
  ];
  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.11 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const beltClip = markNamedPart(makeMesh('walkman_belt_clip', clipGeo, matTrim));
  beltClip.rotation.y = Math.PI;
  beltClip.position.set(0, L.centerY + 0.16 * S, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(beltClip);
  clipGeo.dispose();

  const battDoorGeo = makeRoundedBox(L.bodyW * 0.68, L.bodyH * 0.30, 0.016 * S, 0.007 * S, 2, 2.4);
  const battDoor = markNamedPart(makeMesh('walkman_battery_door', battDoorGeo, matDark));
  battDoor.position.set(0, L.centerY - 0.20 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_walkman_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL TPS-80 · STEREO PLAYER', 22, 48, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('DC 3V (2x AA BATTERIES) · 4.75 CM/S', 22, 92, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('SER. NO. 1979-0701 · OPENPOLY3D', 22, 134, w - 44);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.25, transparent: false });

  mountSurfaceDecal('walkman_rear_spec', battDoor, matRearSpec, [L.bodyW * 0.60, L.bodyH * 0.22], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screwGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`walkman_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matTrim);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), L.centerY + sy * (L.bodyH * 0.5 - 0.052 * S), -L.bodyD * 0.5 - 0.002 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 6. Optional Retro Orange-Foam Headphones & Coiled Plug (structure knob)
  if (L.hasHeadphones) {
    const bandPts = [
      [-L.cupX, L.cupY, L.bandZ],
      [-L.cupX - 0.02 * S, L.topDeckY + 0.04 * S, L.bandZ],
      [-L.bodyW * 0.34, L.bandTopY - 0.02 * S, L.bandZ],
      [0, L.bandTopY, L.bandZ],
      [L.bodyW * 0.34, L.bandTopY - 0.02 * S, L.bandZ],
      [L.cupX + 0.02 * S, L.topDeckY + 0.04 * S, L.bandZ],
      [L.cupX, L.cupY, L.bandZ]
    ];
    const bandGeo = makeTaperedTube(bandPts, 0.014 * S, {
      tubularSeg: 28, radialSeg: 10, profile: 'strap', aspect: 2.6, widthHint: [0, 0, 1]
    });
    const headband = markNamedPart(makeMesh('walkman_headband', bandGeo, matTrim));
    animGroup.add(headband);
    bandGeo.dispose();

    const cupShellGeo = makeLatheProfile([
      [0, 0], [L.rEar * 0.68, 0], [L.rEar * 0.86, 0.018 * S],
      [L.rEar * 0.92, 0.036 * S], [0, 0.036 * S]
    ], 18);
    const foamPadGeo = makeLatheProfile([
      [0, 0], [L.rEar * 0.94, 0], [L.rEar * 1.02, 0.018 * S],
      [L.rEar * 0.96, L.cupThick * 0.68], [L.rEar * 0.72, L.cupThick * 0.78], [0, L.cupThick * 0.78]
    ], 18);

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
      const shell = markNamedPart(makeMesh(`walkman_earcup_shell_${sideTag}`, cupShellGeo, matDark));
      shell.rotation.z = sgn * Math.PI * 0.5;
      shell.position.set(sgn * (L.cupX + L.cupThick * 0.26), L.cupY, L.bandZ);
      animGroup.add(shell);

      const foam = markNamedPart(makeMesh(`walkman_earcup_foam_${sideTag}`, foamPadGeo, matFoam));
      foam.rotation.z = sgn * Math.PI * 0.5;
      foam.position.set(sgn * (L.cupX + L.cupThick * 0.08), L.cupY, L.bandZ);
      animGroup.add(foam);
    }
    cupShellGeo.dispose();
    foamPadGeo.dispose();

    // Plug body in PHONES A + curved audio cord to left ear-cup
    const plugGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.016 * S, 0.056 * S], [0.010 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const audioPlug = makeMesh('walkman_audio_plug', plugGeo, matDark);
    audioPlug.position.set(-L.bodyW * 0.34, L.topDeckY + 0.022 * S, 0.024 * S);
    animGroup.add(audioPlug);
    plugGeo.dispose();

    const cordPts = [
      [-L.bodyW * 0.34, L.topDeckY + 0.082 * S, 0.024 * S],
      [-L.bodyW * 0.44, L.topDeckY + 0.115 * S, 0.018 * S],
      [-L.cupX - 0.055 * S, L.topDeckY - 0.04 * S, 0.005 * S],
      [-L.cupX - 0.052 * S, L.cupY - L.rEar * 0.65, L.bandZ],
      [-L.cupX - 0.010 * S, L.cupY - L.rEar * 0.52, L.bandZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0085 * S, { tubularSeg: 20, radialSeg: 8, profile: 'round' });
    const audioCord = makeMesh('walkman_audio_cord', cordGeo, matRubber);
    animGroup.add(audioCord);
    cordGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.centerY, tapeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.34, L.topDeckY + 0.036 * S, 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_walkman_body',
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