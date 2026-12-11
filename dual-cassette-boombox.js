// Asset: dual_cassette_boombox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Dual-deck 80s stereo boombox with hinged cassette doors, VU tuner dial, EQ sliders, handle & whip antenna.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dual_cassette_boombox',
  name: 'Dual Cassette Boombox',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'audio_player', 'customizable_colorway'],
  sceneTags: ['retro', 'boombox', 'cassette', 'audio', 'stereo', '80s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Deck A cassette bay slot for audio tapes or small pickups',
    slot_1: 'Deck B cassette bay slot for secondary audio tapes',
    top_stack: 'Top deck center surface for small props or stickers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'midnight_graphite', 'sunset_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.60,
      max: 0.88,
      step: 0.04
    },
    hasCassetteTapes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deckOpenAmount: {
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
      label: 'Classic Silver Stereo',
      values: { colorway: 'classic_silver', accentColor: '', bodyWidth: 0.72, hasCassetteTapes: true, deckOpenAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Deck',
      values: { colorway: 'midnight_graphite', accentColor: '', bodyWidth: 0.60, hasCassetteTapes: false, deckOpenAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Oversized Street Blaster',
      values: { colorway: 'sunset_coral', accentColor: '', bodyWidth: 0.88, hasCassetteTapes: true, deckOpenAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Synthwave Night',
      values: { colorway: 'midnight_graphite', accentColor: '#00E5FF', bodyWidth: 0.76, hasCassetteTapes: true, deckOpenAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Studio Unit',
      values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', bodyWidth: 0.84, hasCassetteTapes: false, deckOpenAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_cassette_tape_stack',
    'portable_cassette_player',
    'vinyl_turntable_deck',
    'crt_desktop_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'midnight_graphite', 'sunset_coral'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.60, 0.88, 0.72);
  const hasCassetteTapes = options.hasCassetteTapes !== undefined ? Boolean(options.hasCassetteTapes) : true;
  const deckOpenAmount = clamp(options.deckOpenAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCassetteTapes, deckOpenAmount, nightMode, scale: scaleVal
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
    classic_silver:    { body: '#A7B1BC', trim: '#2E343D', chrome: '#CFD8E3', grille: '#252A32', accent: '#E84855', tapeA: '#FF9E2C', tapeB: '#2F6FD6', led: '#00E5FF' },
    midnight_graphite: { body: '#3A414C', trim: '#1F242B', chrome: '#B8C4D0', grille: '#191D24', accent: '#00E5FF', tapeA: '#FF3B6B', tapeB: '#F2B83B', led: '#00E5FF' },
    sunset_coral:      { body: '#E46A56', trim: '#322B38', chrome: '#E2D8C8', grille: '#28222E', accent: '#FFCA3A', tapeA: '#FFF6E5', tapeB: '#3B8C5A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.21 * S;
  const footH = 0.022 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const centerBayW = bodyW * 0.44;
  const speakerX = bodyW * 0.355;
  const speakerY = footH + bodyH * 0.44;
  const rWoofer = Math.min(bodyW * 0.125, bodyH * 0.31);
  const rTweeter = rWoofer * 0.34;
  const deckW = centerBayW * 0.455;
  const deckH = 0.118 * S;
  const deckBayD = 0.040 * S;
  const deckBayZ = frontZ + 0.008 * S;
  const deckOffsetX = deckW * 0.5 + 0.008 * S;
  const deckY = footH + bodyH * 0.34;
  const deckBotY = deckY - deckH * 0.5;
  const deckDoorZ = deckBayZ + deckBayD * 0.5 + 0.004 * S;
  const tunerW = centerBayW * 0.94;
  const tunerH = 0.068 * S;
  const tunerY = footH + bodyH * 0.77;
  const handleSpanX = bodyW * 0.31;
  const handleH = 0.095 * S;
  const rFoot = 0.024 * S;
  const rKnob = 0.020 * S;
  const rAntennaBase = 0.012 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, frontZ, rearZ,
    centerBayW, speakerX, speakerY, rWoofer, rTweeter,
    deckW, deckH, deckBayD, deckBayZ, deckOffsetX, deckY, deckBotY, deckDoorZ,
    tunerW, tunerH, tunerY, handleSpanX, handleH, rFoot, rKnob, rAntennaBase,
    hasCassetteTapes: hasCassetteTapes ? 1 : 0
  });

  const matBody = makeMat('mat_boombox_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_boombox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_boombox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGrille = makeMat('mat_boombox_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.86, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matAccent = makeMat('mat_boombox_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.40, metalness: 0.06
  });
  const matTapeA = makeMat('mat_boombox_tape_a', 'secondary_trim', {
    color: pal.tapeA, roughness: 0.48, metalness: 0.04
  });
  const matTapeB = makeMat('mat_boombox_tape_b', 'secondary_trim', {
    color: pal.tapeB, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_boombox_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_boombox_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matTunerDecal = makeCanvasDecal('mat_boombox_tuner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4859';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('FM', 18, 36, 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('AM', 18, 66, 48);

    const freqs = ['88', '92', '96', '100', '104', '108'];
    ctx2d.strokeStyle = '#C9D6E4';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 42);
    ctx2d.lineTo(w - 22, 42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F1FA';
    ctx2d.font = 'bold 16px monospace';
    for (let i = 0; i < freqs.length; i++) {
      const x = 74 + i * ((w - 116) / (freqs.length - 1));
      ctx2d.beginPath();
      ctx2d.moveTo(x, 34);
      ctx2d.lineTo(x, 50);
      ctx2d.stroke();
      ctx2d.fillText(freqs[i], x - 12, 28, 34);
    }

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(w * 0.56, 14, 5, 58);

    const segCount = 14;
    const barW = (w - 92) / segCount;
    for (let i = 0; i < segCount; i++) {
      const bx = 68 + i * barW;
      ctx2d.fillStyle = i < 9 ? '#3FB950' : (i < 12 ? '#FFCA3A' : '#FF3B6B');
      ctx2d.fillRect(bx, 84, barW - 5, 13);
      if (i < 11) ctx2d.fillRect(bx, 102, barW - 5, 13);
    }
    ctx2d.fillStyle = '#8FA2B8';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('VU', 18, 106, 42);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.08,
    transparent: false,
    dayEmissive: '#4CE0FF', dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_boombox_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('RX-88 DUAL STEREO', 18, 36, w - 36);
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('DC 12V · 8x D-CELL · 40W', 18, 66, w - 36);
    ctx2d.fillText('HI-SPEED DUBBING · CE', 18, 92, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.20, transparent: false });

  const matTapeLabelA = makeCanvasDecal('mat_boombox_tape_label_a', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E84855';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SIDE A · MIX 86', 14, 21, w - 28);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('CHROME 90 MIN', 14, 52, w - 28);
  }, { width: 256, height: 64, roughness: 0.52, metalness: 0.02, transparent: false });

  const matTapeLabelB = makeCanvasDecal('mat_boombox_tape_label_b', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SIDE B · SYNTH', 14, 21, w - 28);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('HI-BIAS 60 MIN', 14, 52, w - 28);
  }, { width: 256, height: 64, roughness: 0.52, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_boombox_body) matByName.mat_boombox_body.color.set(p.body);
    if (matByName.mat_boombox_trim) matByName.mat_boombox_trim.color.set(p.trim);
    if (matByName.mat_boombox_chrome) matByName.mat_boombox_chrome.color.set(p.chrome);
    if (matByName.mat_boombox_grille) matByName.mat_boombox_grille.color.set(p.grille);
    if (matByName.mat_boombox_accent) matByName.mat_boombox_accent.color.set(aHex);
    if (matByName.mat_boombox_tape_a) matByName.mat_boombox_tape_a.color.set(p.tapeA);
    if (matByName.mat_boombox_tape_b) matByName.mat_boombox_tape_b.color.set(p.tapeB);
    if (matByName.mat_boombox_led) {
      matByName.mat_boombox_led.color.set(lHex);
      setDayEmissive(matByName.mat_boombox_led, lHex, 0.25);
      setNightEmissive(matByName.mat_boombox_led, lHex, 1.35);
    }
    if (matByName.mat_boombox_tuner_decal) {
      setDayEmissive(matByName.mat_boombox_tuner_decal, '#4CE0FF', 0.22);
      setNightEmissive(matByName.mat_boombox_tuner_decal, lHex, 1.25);
    }
  });

  // ---- Primary Chassis, Top Deck Cap, Lower Plinth & Rubber Feet ----
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH, L.bodyD, 0.024 * S,
    { segments: 3, smoothness: roleProfile.smoothness, taper: 0.96, taperAnchor: 'bottom' }
  ));
  const chassisMesh = markNamedPart(makeMesh('boombox_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.92, 0.018 * S, L.bodyD * 0.84, 0.008 * S, { segments: 2, smoothness: 2.4 }
  ));
  const topDeckMesh = markNamedPart(makeMesh('boombox_top_deck', topDeckGeo, matTrim));
  topDeckMesh.position.set(0, L.bodyTopY + 0.004 * S, 0);
  animGroup.add(topDeckMesh);
  topDeckGeo.dispose();

  const lowerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.95, 0.026 * S, L.bodyD * 0.96, 0.010 * S, { segments: 2, smoothness: 2.4 }
  ));
  const lowerBumperMesh = makeMesh('boombox_lower_bumper', lowerBumperGeo, matTrim);
  lowerBumperMesh.position.set(0, L.footH + 0.010 * S, 0);
  animGroup.add(lowerBumperMesh);
  lowerBumperGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.86, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`boombox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.42), 0, sz * (L.bodyD * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- Twin Front Woofers, Tweeters & Corner Hardware ----
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rWoofer * 1.08, 0], [L.rWoofer * 1.12, 0.010 * S],
    [L.rWoofer * 1.05, 0.022 * S], [L.rWoofer * 0.92, 0.022 * S],
    [L.rWoofer * 0.86, 0.010 * S], [0, 0.010 * S]
  ], lodSeg(24, 16)));
  const grilleGeo = makeLatheProfile([
    [0, 0], [L.rWoofer * 0.89, 0], [L.rWoofer * 0.89, 0.008 * S],
    [L.rWoofer * 0.56, 0.012 * S], [L.rWoofer * 0.32, 0.007 * S], [0, 0.007 * S]
  ], lodSeg(20, 14));
  const dustCapGeo = makeLatheProfile([
    [0, 0], [L.rWoofer * 0.30, 0], [L.rWoofer * 0.24, 0.014 * S],
    [L.rWoofer * 0.12, 0.022 * S], [0, 0.024 * S]
  ], lodSeg(16, 12));
  const tweeterGeo = makeLatheProfile([
    [0, 0], [L.rTweeter * 1.08, 0], [L.rTweeter * 1.04, 0.014 * S],
    [L.rTweeter * 0.62, 0.018 * S], [0, 0.016 * S]
  ], lodSeg(14, 10));
  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 6);

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const spkGroup = makeGroup(`speaker_unit_${tag}`);
    spkGroup.position.set(sx * L.speakerX, L.speakerY, L.frontZ - 0.004 * S);
    animGroup.add(spkGroup);

    const bezel = markNamedPart(makeMesh(`woofer_bezel_${tag}`, bezelGeo, matChrome));
    bezel.rotation.x = Math.PI * 0.5;
    spkGroup.add(bezel);

    const grille = makeMesh(`woofer_grille_${tag}`, grilleGeo, matGrille);
    grille.rotation.x = Math.PI * 0.5;
    grille.position.z = 0.008 * S;
    spkGroup.add(grille);

    const cap = makeMesh(`woofer_dustcap_${tag}`, dustCapGeo, matChrome);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.z = 0.013 * S;
    spkGroup.add(cap);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`woofer_bolt_${tag}_${bi + 1}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(Math.cos(ang) * L.rWoofer * 1.02, Math.sin(ang) * L.rWoofer * 1.02, 0.021 * S);
      spkGroup.add(bolt);
    }

    const tweeter = makeMesh(`tweeter_dome_${tag}`, tweeterGeo, matChrome);
    tweeter.rotation.x = Math.PI * 0.5;
    tweeter.position.set(sx * (L.speakerX - L.rWoofer * 0.52), L.tunerY + 0.006 * S, L.frontZ - 0.004 * S);
    animGroup.add(tweeter);
  }
  bezelGeo.dispose(); grilleGeo.dispose(); dustCapGeo.dispose(); tweeterGeo.dispose(); boltGeo.dispose();

  // ---- Center Upper Tuner & VU Meter Bay ----
  const tunerFrameGeo = makeRecessedPanel(L.tunerW, L.tunerH, 0.028 * S, 0.009 * S, 0.014 * S, 0.004 * S, { face: '+z' });
  const tunerFrame = markNamedPart(makeMesh('tuner_display_frame', tunerFrameGeo, matTrim));
  tunerFrame.position.set(0, L.tunerY, L.frontZ + 0.006 * S);
  animGroup.add(tunerFrame);
  tunerFrameGeo.dispose();

  const tunerBackGeo = makeRoundedBox(L.tunerW - 0.020 * S, L.tunerH - 0.020 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const tunerBack = makeMesh('tuner_dial_back', tunerBackGeo, matGrille, false);
  tunerBack.position.set(0, L.tunerY, L.frontZ + 0.007 * S);
  animGroup.add(tunerBack);
  tunerBackGeo.dispose();

  mountSurfaceDecal('tuner_dial_graphic', tunerBack, matTunerDecal, [L.tunerW - 0.024 * S, L.tunerH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const tunerGlassGeo = makeRoundedBox(L.tunerW - 0.016 * S, L.tunerH - 0.016 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const tunerGlass = makeMesh('tuner_glass_window', tunerGlassGeo, matGlass, false);
  tunerGlass.position.set(0, L.tunerY, L.frontZ + 0.018 * S);
  animGroup.add(tunerGlass);
  tunerGlassGeo.dispose();

  const powerLedGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const powerLed = markNamedPart(makeMesh('boombox_power_led', powerLedGeo, matLed, false));
  powerLed.position.set(L.centerBayW * 0.43, L.tunerY + L.tunerH * 0.72, L.frontZ + 0.004 * S);
  animGroup.add(powerLed);

  const stereoLed = makeMesh('boombox_stereo_led', powerLedGeo, matLed, false);
  stereoLed.position.set(-L.centerBayW * 0.43, L.tunerY + L.tunerH * 0.72, L.frontZ + 0.004 * S);
  animGroup.add(stereoLed);
  powerLedGeo.dispose();

  // ---- 5-Band Graphic Equalizer Sliders ----
  const eqY = L.tunerY - L.tunerH * 0.5 - 0.028 * S;
  const eqTrackGeo = makeRoundedBox(0.008 * S, 0.032 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const eqCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const eqOffsets = [0.009, -0.004, -0.008, 0.003, 0.010];
  for (let i = 0; i < 5; i++) {
    const ex = (i - 2) * (L.centerBayW * 0.175);
    const track = makeMesh(`eq_track_${i + 1}`, eqTrackGeo, matGrille);
    track.position.set(ex, eqY, L.frontZ + 0.004 * S);
    animGroup.add(track);

    const cap = makeMesh(`eq_slider_${i + 1}`, eqCapGeo, i === 0 || i === 4 ? matAccent : matChrome);
    cap.position.set(ex, eqY + eqOffsets[i] * S, L.frontZ + 0.013 * S);
    animGroup.add(cap);
  }
  eqTrackGeo.dispose(); eqCapGeo.dispose();

  // ---- Dual Recessed Cassette Bays, Tapes & Hinged Doors (door_l_pivot / door_r_pivot) ----
  const bayGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckBayD, 0.011 * S, 0.022 * S, 0.004 * S, { face: '+z' });
  const spindleGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.006 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const headBlockGeo = makeRoundedBox(L.deckW * 0.34, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const tapeShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.78, L.deckH * 0.64, 0.013 * S, 0.003 * S, 1, 2.4));
  const doorFrameGeo = makeRecessedPanel(L.deckW, L.deckH, 0.014 * S, 0.015 * S, 0.009 * S, 0.003 * S, { face: '+z' });
  const doorGlassGeo = makeRoundedBox(L.deckW - 0.026 * S, L.deckH - 0.028 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const doorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.72, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4));

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const dx = sx * L.deckOffsetX;

    const bayMesh = markNamedPart(makeMesh(`cassette_bay_${tag}`, bayGeo, matTrim));
    bayMesh.position.set(dx, L.deckY, L.deckBayZ);
    animGroup.add(bayMesh);

    const bayBackZ = L.deckBayZ + L.deckBayD * 0.5 - 0.022 * S;
    for (const spx of [-1, 1]) {
      const sp = makeMesh(`deck_${tag}_spindle_${spx > 0 ? 'l' : 'r'}`, spindleGeo, matChrome);
      sp.rotation.x = Math.PI * 0.5;
      sp.position.set(dx + spx * L.deckW * 0.21, L.deckY + 0.006 * S, bayBackZ + 0.001 * S);
      animGroup.add(sp);
    }

    const headBlock = makeMesh(`deck_${tag}_head`, headBlockGeo, matChrome);
    headBlock.position.set(dx, L.deckBotY + 0.020 * S, bayBackZ + 0.008 * S);
    animGroup.add(headBlock);

    if (hasCassetteTapes) {
      const tapeMat = sx > 0 ? matTapeA : matTapeB;
      const tapeLabelMat = sx > 0 ? matTapeLabelA : matTapeLabelB;
      const tape = markNamedPart(makeMesh(`cassette_tape_${tag}`, tapeShellGeo, tapeMat));
      tape.position.set(dx, L.deckY + 0.004 * S, bayBackZ + 0.011 * S);
      animGroup.add(tape);

      mountSurfaceDecal(`cassette_label_${tag}`, tape, tapeLabelMat, [L.deckW * 0.68, L.deckH * 0.24], {
        face: '+z',
        offsetUV: [0, L.deckH * 0.14],
        surfaceOffset: 0.002 * S,
        parent: animGroup
      });
    }

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [dx, L.deckBotY, L.deckDoorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 48] },
      defaultOpenRatio: deckOpenAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [deckOpenAmount * 0.72, 0, 0] });

    const doorFrame = markNamedPart(makeMesh(`cassette_door_frame_${tag}`, doorFrameGeo, matBody));
    doorFrame.position.set(0, L.deckH * 0.5, 0.007 * S);
    doorOffset.add(doorFrame);

    const doorGlass = makeMesh(`cassette_door_glass_${tag}`, doorGlassGeo, matGlass, false);
    doorGlass.position.set(0, L.deckH * 0.5, 0.008 * S);
    doorOffset.add(doorGlass);

    const doorLip = makeMesh(`cassette_door_lip_${tag}`, doorLipGeo, matChrome);
    doorLip.position.set(0, L.deckH - 0.010 * S, 0.015 * S);
    doorOffset.add(doorLip);
  }
  bayGeo.dispose(); spindleGeo.dispose(); headBlockGeo.dispose();
  tapeShellGeo.dispose(); doorFrameGeo.dispose(); doorGlassGeo.dispose(); doorLipGeo.dispose();

  // ---- Top Deck Piano-Key Transport Buttons & Rotary Knobs ----
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.018 * S, 0.030 * S, 0.004 * S, 1, 2.4));
  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let ki = 0; ki < 5; ki++) {
      const kx = sx * L.deckOffsetX + (ki - 2) * (L.deckW * 0.19);
      const isRec = sx > 0 && ki === 0;
      const key = makeMesh(`transport_key_${tag}_${ki + 1}`, keyGeo, isRec ? matAccent : matChrome);
      key.position.set(kx, L.bodyTopY + 0.018 * S, L.bodyD * 0.20);
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rKnob * 1.10, 0], [L.rKnob * 1.04, 0.012 * S],
    [L.rKnob * 0.96, 0.030 * S], [L.rKnob * 0.82, 0.034 * S], [0, 0.034 * S]
  ], lodSeg(18, 12)));
  for (const [kName, kx] of [['volume', -L.bodyW * 0.40], ['tuning', L.bodyW * 0.40]]) {
    const knob = markNamedPart(makeMesh(`rotary_knob_${kName}`, knobGeo, matChrome));
    knob.position.set(kx, L.bodyTopY + 0.008 * S, L.bodyD * 0.14);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // ---- Hinged Top Carry Handle (handle_pivot) ----
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bodyTopY + 0.008 * S, -0.006 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 90] }
  }));
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.4));
  for (const sx of [1, -1]) {
    const hMount = makeMesh(`handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matTrim);
    hMount.position.set(sx * L.handleSpanX, L.bodyTopY + 0.008 * S, -0.006 * S);
    animGroup.add(hMount);
  }
  handleMountGeo.dispose();

  const handleArchGeo = makeTaperedTube([
    [-L.handleSpanX, 0, 0],
    [-L.handleSpanX, L.handleH * 0.84, 0],
    [-L.handleSpanX * 0.88, L.handleH, 0],
    [L.handleSpanX * 0.88, L.handleH, 0],
    [L.handleSpanX, L.handleH * 0.84, 0],
    [L.handleSpanX, 0, 0]
  ], 0.015 * S, 24, 10, { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] });
  const handleArch = markNamedPart(makeMesh('boombox_carry_handle', handleArchGeo, matChrome));
  handlePivot.add(handleArch);
  handleArchGeo.dispose();

  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpanX * 1.05, 0.026 * S, 0.032 * S, 0.009 * S, 2, 2.4));
  const handleGrip = makeMesh('boombox_handle_grip', handleGripGeo, matTrim);
  handleGrip.position.set(0, L.handleH, 0);
  handlePivot.add(handleGrip);
  handleGripGeo.dispose();

  // ---- Telescoping Chrome Whip Antenna (antenna_pivot) ----
  const antBaseX = L.bodyW * 0.38;
  const antBaseZ = -L.bodyD * 0.30;
  const antCollarGeo = makeLatheProfile([
    [0, 0], [L.rAntennaBase * 1.45, 0], [L.rAntennaBase * 1.25, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const antCollar = makeMesh('antenna_base_collar', antCollarGeo, matTrim);
  antCollar.position.set(antBaseX, L.bodyTopY + 0.004 * S, antBaseZ);
  animGroup.add(antCollar);
  antCollarGeo.dispose();

  const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [antBaseX, L.bodyTopY + 0.016 * S, antBaseZ], {
    role: 'antenna_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-75, 15] }
  }));
  const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_tilt_offset', { rot: [0, 0, -0.32] });

  const antMastGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.008 * S, -0.010 * S], [0.008 * S, 0.11 * S],
    [0.006 * S, 0.112 * S], [0.006 * S, 0.22 * S],
    [0.0042 * S, 0.222 * S], [0.0042 * S, 0.33 * S],
    [0.009 * S, 0.336 * S], [0.009 * S, 0.348 * S], [0, 0.352 * S]
  ], 12);
  const antMast = markNamedPart(makeMesh('boombox_whip_antenna', antMastGeo, matChrome));
  antennaOffset.add(antMast);
  antMastGeo.dispose();

  // ---- Rear Face Polish: Battery Bay, Cooling Louvers, Spec Plate & RCA Jacks ----
  const battDoorGeo = makeRecessedPanel(L.bodyW * 0.42, L.bodyH * 0.34, 0.020 * S, 0.010 * S, 0.008 * S, 0.003 * S, { face: '-z' });
  const battDoor = markNamedPart(makeMesh('rear_battery_door', battDoorGeo, matTrim));
  battDoor.position.set(0, L.footH + L.bodyH * 0.28, L.rearZ - 0.002 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  const rearPlateGeo = makeRoundedBox(L.bodyW * 0.34, L.bodyH * 0.24, 0.008 * S, 0.003 * S, 1, 2.2);
  const rearPlate = makeMesh('rear_spec_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.footH + L.bodyH * 0.68, L.rearZ - 0.005 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', rearPlate, matRearPlateDecal, [L.bodyW * 0.31, L.bodyH * 0.20], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const louverGeo = makeRoundedBox(L.bodyW * 0.16, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (const sx of [1, -1]) {
    for (let li = 0; li < 4; li++) {
      const louver = makeMesh(`rear_louver_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matGrille);
      louver.position.set(sx * L.bodyW * 0.34, L.footH + L.bodyH * (0.34 + li * 0.11), L.rearZ - 0.005 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0.005 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  for (const [jIdx, jx, jMat] of [[1, -L.bodyW * 0.30, matAccent], [2, -L.bodyW * 0.36, matChrome], [3, L.bodyW * 0.34, matTrim]]) {
    const jack = makeMesh(`rear_audio_jack_${jIdx}`, jackGeo, jMat);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.footH + L.bodyH * 0.18, L.rearZ - 0.001 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // ---- Sockets & Analytical Collider ----
  addSocket('interior_socket', animGroup, [L.deckOffsetX, L.deckY, L.deckBayZ + 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.deckOffsetX, L.deckY, L.deckBayZ + 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh, topDeckMesh, lowerBumperMesh], {
    name: 'col_boombox_body',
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